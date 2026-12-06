# C-Libary (C-Lib) — Hệ thống Quản lý Thư viện Số

Ứng dụng web quản lý thư viện số xây dựng theo **MERN Stack + TypeScript** (`MongoDB`, `Express 5`, `React 18`, `Node.js`), hỗ trợ **Dual-Mode** (`live` kết nối REST API + MongoDB và `demo` chạy giả lập hoàn toàn trên trình duyệt bằng `LocalStorage`).

---

## 1. Cách hệ thống hoạt động

### Vai trò người dùng & Luồng nghiệp vụ chính

| Vai trò | Mã | Chức năng chính |
| :--- | :--- | :--- |
| **Người mượn** (HSSV, Cán bộ, Nhân viên, Giảng viên) | `HSSV`, `CB`, `NV`, `GV` | Đăng ký tài khoản (gồm ảnh chân dung JPG/PNG), tra cứu danh mục sách, gửi yêu cầu mượn (tối đa 2 quyển đang mở, chặn khi có sách quá hạn), gửi yêu cầu trả sách, xem lịch sử; nếu hồ sơ bị từ chối có thể đổi ảnh chân dung/thông tin và gửi duyệt lại. |
| **Thủ thư** | `TT` | Quản lý danh mục sách 6 cột (`Cột`, `Mã`, `Tên`, `Loại`, `Số lượng`, `Ghi chú`), chặn giảm số lượng nhỏ hơn số giao dịch mở (BR-30) hoặc xóa sách còn giao dịch mở (BR-32), duyệt/từ chối mượn trả (hàng loạt hoặc từng phiếu), xem danh sách thành viên và sách quá hạn. |
| **Phó hiệu trưởng** | `PHT` | Duyệt hoặc từ chối hồ sơ đăng ký (kèm lý do >= 10 ký tự), **từ chối hàng loạt (Mass Decline)** nhiều hồ sơ chờ duyệt, **nhập/xuất Excel (`.xlsx`)** danh sách tài khoản người mượn và danh mục sách (có file mẫu kiểm tra lỗi từng dòng). |
| **Admin** | `AD` | Tạo tài khoản nội bộ (`TT`, `PHT`, `AD`), đổi vai trò, khóa/mở khóa tài khoản, đặt lại mật khẩu và xem **Audit Log** bất biến (chỉ đọc). |

### Chế độ chạy kép (Dual-Mode)

Biến môi trường `VITE_APP_MODE` trong `frontend/.env.local` quyết định cách Frontend lấy và lưu dữ liệu:

- **`live`** (mặc định khi deploy hoặc nối Backend): Mọi thao tác gọi REST API `/api/v1/*` tới Express 5 Server và lưu trữ trên MongoDB.
- **`demo`** (`VITE_APP_MODE=demo`): Dữ liệu khởi tạo từ `frontend/src/data/seed.ts` và lưu trên `LocalStorage` (`clib_demo_state`), kèm bảng điều khiển **Demo** ở góc dưới trái (giả lập ngày hệ thống, chuyển nhanh tài khoản, reset dữ liệu). Nhập/xuất Excel ở chế độ này chạy trực tiếp trên trình duyệt bằng `read-excel-file` và `write-excel-file`.

---

## 2. Kiến trúc & Cách giao tiếp

```mermaid
flowchart LR
  User["Trình duyệt (React 18 + Vite SPA)"]
  Demo["LocalStorage (Demo Mode)"]
  Proxy["Vite Dev Proxy / Vercel Rewrite (/api/*)"]
  Express["Express 5 REST API (backend/src)"]
  MW["Middleware (Helmet, CORS, 10MB JSON, JWT Cookie, Zod, Multer)"]
  Svc["Service Layer & Mongoose ODM"]
  DB[("MongoDB")]

  User -->|"VITE_APP_MODE = demo"| Demo
  User -->|"VITE_APP_MODE = live (credentials: include)"| Proxy
  Proxy --> Express --> MW --> Svc --> DB
```

### Cơ chế giao tiếp Client – Server

1. **Giao thức & Định dạng**:
   - Giao tiếp qua **RESTful JSON API** với tiền tố `/api/v1` (máy dev: Vite proxy `/api` sang `http://localhost:5000`; production: `vercel.json` rewrite `/api/(.*)` sang service `backend`).
   - Giới hạn thân JSON nâng lên `10mb` (`express.json({ limit: '10mb' })`) để tiếp nhận ảnh chân dung Base64 Data URL (tối đa 5 MB).
   - Tải lên/xuất tệp Excel (`.xlsx`) dùng `multipart/form-data` (`Multer` memory storage tối đa 10 MB) và `ExcelJS` trả về `Binary Buffer` với header `Content-Disposition: attachment`.
2. **Xác thực & Bảo mật**:
   - Đăng nhập (`POST /api/v1/auth/login`) bằng số CCCD (băm SHA-256 thành `cccdHash`) hoặc SĐT và mật khẩu (Bcrypt). Backend ký **JWT** (hạn 7 ngày) và gắn vào **HttpOnly Cookie** (`clib_session`, `SameSite=lax`); Frontend luôn gửi `credentials: 'include'`.
   - Mọi Endpoint đều đi qua chuỗi Middleware: `helmet`, `cors`, lazy `connectDB()`, `authenticate` (giải mã Cookie/Bearer), `authorize(...roles)` (RBAC), `validate(zodSchema)` và `errorHandler` tập trung (trả mã lỗi thống nhất kèm `correlationId`).
   - Giới hạn tốc độ đăng nhập (`loginLimiter`: tối đa 20 lần / 15 phút).
3. **Toàn vẹn dữ liệu**:
   - Tạo phiếu mượn chạy trong **MongoDB Transaction** (`session.withTransaction`); duyệt/hủy/trả phiếu mượn dùng cập nhật nguyên tử kèm `version` (**Optimistic Concurrency Control**).
   - Trạng thái tồn kho khả dụng (`availableCopies`) được tính thời gian thực bằng **Aggregation Pipeline** trên `LoanModel`.

### Các nhóm API chính

| Nhóm | Tiền tố / Endpoint tiêu biểu |
| :--- | :--- |
| **Hệ thống** | `GET /api/health`, `GET /api/v1/openapi.json` |
| **Xác thực & Hồ sơ** | `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`, `PATCH /api/v1/me/profile` (gồm gửi duyệt lại hồ sơ/ảnh bị từ chối), `PATCH /api/v1/me/password` |
| **Tài khoản & Thành viên** | `GET /api/v1/staff/accounts`, `POST /api/v1/staff/accounts/:id/review`, `POST /api/v1/staff/accounts/bulk-review` (từ chối/duyệt hàng loạt), `GET /api/v1/staff/accounts/export`, `POST /api/v1/staff/accounts/import`, `GET/POST /api/v1/admin/users`, `PATCH /api/v1/admin/users/:id` |
| **Danh mục sách** | `GET /api/v1/books`, `GET /api/v1/staff/books`, `POST /api/v1/staff/books`, `PATCH /api/v1/staff/books/:id`, `GET /api/v1/staff/books/export`, `POST /api/v1/staff/books/import` |
| **Mượn / Trả sách** | `POST /api/v1/loans`, `GET /api/v1/loans/me`, `POST /api/v1/loans/:id/cancel`, `POST /api/v1/loans/:id/return-request`, `GET /api/v1/staff/loans`, `POST /api/v1/staff/loans/:id/approve`, `.../reject`, `.../return/approve`, `.../return/reject` |
| **Thông báo & Nhật ký** | `GET /api/v1/notifications`, `PATCH /api/v1/notifications/:id`, `GET /api/v1/admin/audit-events` |

---

## 3. Hướng dẫn cài đặt & Chạy dự án

### Yêu cầu môi trường

- **Node.js** >= 18 và **npm**
- **MongoDB** (Atlas hoặc Local — chỉ bắt buộc khi chạy chế độ `live`)
- *Lưu ý trên Windows PowerShell*: nếu Execution Policy chặn `npm.ps1`, dùng `npm.cmd` thay cho `npm`.

### Bước 1: Cài đặt thư viện

```bash
npm --prefix backend install
npm --prefix frontend install
```

### Bước 2: Cấu hình biến môi trường

**`backend/.env`** (cần khi chạy chế độ `live`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/clib
JWT_SECRET=thay-bang-chuoi-bi-mat-manh
CORS_ORIGIN=http://localhost:5173
```

**`frontend/.env.local`**:

```env
# Chọn "live" để kết nối Backend/MongoDB, hoặc "demo" để chạy giả lập LocalStorage
VITE_APP_MODE=live
VITE_API_BASE_URL=/api/v1
```

### Bước 3: Khởi tạo dữ liệu mẫu & Chạy phát triển

```bash
# (Tùy chọn - chế độ live) Seed dữ liệu mẫu vào MongoDB (thêm --force để xóa và tạo lại ở dev)
npm --prefix backend run seed

# Terminal 1: Chạy Backend (mặc định http://localhost:5000)
npm --prefix backend run dev

# Terminal 2: Chạy Frontend (mặc định http://localhost:5173, proxy /api -> :5000)
npm --prefix frontend run dev
```

- **Tài khoản mẫu chế độ `live` (sau khi seed)**: CCCD `000000000001` (Admin), `000000000002` (PHT), `000000000003` (Thủ thư), `000000000004` (HSSV) — mật khẩu `123456`.
- **Tài khoản mẫu chế độ `demo`**: Đăng nhập nhanh ngay trên màn hình Login (mật khẩu `demo1234`).

### Build & Deploy

```bash
npm --prefix backend run build    # Biên dịch TypeScript -> backend/dist/
npm --prefix frontend run build   # Kiểm tra TypeScript & đóng gói -> frontend/dist/index.html
```

Dự án đã cấu hình sẵn `vercel.json` ở root để triển khai **Vercel Multi-Service** (tự động build `frontend` + serverless `backend` và rewrite `/api/(.*)` -> `backend`).

---

## 4. Cấu trúc tệp & Hệ thống

```text
c:\Clib
├── backend/                          # Express 5 + TypeScript REST API Server
│   ├── package.json
│   └── src/
│       ├── index.ts                  # Entry point Express, Middleware toàn cục & Vercel export
│       ├── openapi.ts                # Đặc tả OpenAPI 3.0.3 (/api/v1/openapi.json)
│       ├── config/db.ts              # Kết nối MongoDB dạng Singleton lazy cache
│       ├── middleware/               # authenticate, authorize, validate (Zod), upload (Multer), error-handler
│       ├── shared/                   # AppError/Errors và engine đọc/ghi Excel (ExcelJS)
│       ├── scripts/seed.ts           # Script khởi tạo dữ liệu mẫu MongoDB
│       └── modules/                  # Tổ chức Modular Layered (model, service, controller, routes)
│           ├── auth/                 # Đăng ký, đăng nhập, hồ sơ & gửi duyệt lại, đổi mật khẩu
│           ├── accounts/             # Duyệt tài khoản, từ chối hàng loạt, Excel tài khoản, Admin user
│           ├── catalog/              # Quản lý đầu sách 6 cột, tính tồn kho, Excel sách
│           ├── loans/                # Mượn/trả sách, transaction, gia hạn/tính ngày làm việc
│           ├── notifications/        # Thông báo In-App
│           └── audit/                # Audit Log bất biến
├── frontend/                         # React 18 + TypeScript + Vite SPA
│   ├── package.json
│   ├── vite.config.ts                # Proxy /api -> localhost:5000 & vite-plugin-singlefile
│   └── src/
│       ├── main.tsx & App.tsx        # Khởi tạo React Router & phân quyền Route (RequireRole)
│       ├── types.ts & styles.css     # Định nghĩa Domain Types & hệ thống CSS variables
│       ├── store/store.tsx           # State Management tập trung (StoreProvider + Dual-Mode live/demo)
│       ├── lib/                      # api.ts, mappers.ts, excel.ts (demo), validation.ts, date.ts, text.ts
│       ├── components/               # shell.tsx (AppShell, Toast), ui.tsx, ExcelImportDialog.tsx
│       ├── pages/                    # auth, borrower, librarian, approvals, admin, profile
│       └── data/seed.ts              # Dữ liệu mẫu cho Demo Mode
├── Docs/                             # Tài liệu dự án
│   ├── SDD.md                        # Đặc tả Thiết kế Phần mềm (Software Design Document)
│   ├── Clib-Brs.docx                 # Đặc tả Yêu cầu Nghiệp vụ (BRS-CLIB-001)
│   ├── Mô tả Giao diện C-Library.docx
│   └── PROJECT_STATE.md
├── src/                              # Bản prototype frontend ban đầu (lưu tham chiếu)
├── package.json                      # Monorepo workspaces (backend, frontend)
└── vercel.json                       # Cấu hình Vercel Multi-Service & API rewrites
```

---

## Tài liệu chi tiết

Xem thêm đặc tả kiến trúc, thiết kế cơ sở dữ liệu, biểu đồ lớp/tuần tự và toàn bộ 34 REST API Endpoint tại [Docs/SDD.md](Docs/SDD.md).
