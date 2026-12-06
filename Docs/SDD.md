# Tài liệu Đặc tả Thiết kế Phần mềm


---


## Trang bìa


| Thuộc tính | Chi tiết |
| :--- | :--- |
| **Tên hệ thống** | Hệ thống Thư viện số – C-Libary (C-Lib) |
| **Mã tài liệu** | `SDD-CLIB-001` |
| **Phiên bản** | `1.1` |
| **Ngày phát hành** | `06/12/2026` |
| **Nhóm biên soạn** | Nhóm Kiến trúc & Phát triển Hệ thống C-Libary |
| **Tài liệu tham chiếu** | `BRS-CLIB-001` (Đặc tả Yêu cầu Nghiệp vụ – Phiên bản `1.0`), `UIS-CLIB-001` (Đặc tả Giao diện Người dùng) |
| **Ngăn xếp Công nghệ** | React `18.3.1` + TypeScript `5.5.4` + Vite `5.4.2` (Client SPA), Express `5.3.0` + TypeScript `7.0.2` (REST API Server), MongoDB + Mongoose `9.13.2` (ODM), ExcelJS `4.4.0` / Multer `2.5.0` & `read-excel-file` / `write-excel-file`, Vercel Multi-Service (`vercel.json`) |


---


## Lịch sử sửa đổi


| Phiên bản | Ngày | Nội dung | Người thực hiện |
| :--- | :--- | :--- | :--- |
| `0.9` | `02/12/2026` | Khởi tạo đặc tả kiến trúc dựa trên `BRS-CLIB-001` v1.0 và phiên bản Demo Frontend (`localStorage`) | Kiến trúc sư Hệ thống |
| `1.0` | `05/12/2026` | Hoàn thiện đặc tả kiến trúc Fullstack (React 18 SPA Dual-Mode Live/Demo, Express 5 Modular API, MongoDB + Mongoose ODM, ExcelJS/Multer I/O, Vercel Multi-Service), rà soát đối chiếu 100% với Source Code thực tế | Nhóm Kiến trúc & Phát triển C-Libary |
| `1.1` | `06/12/2026` | Việt hóa toàn bộ tài liệu, chuẩn hóa viết hoa chữ cái đầu cho thuật ngữ kỹ thuật, bổ sung Bảng thuật ngữ cuối tài liệu, nâng cấp tiêu đề `# Mục lục` và giãn cách 2 dòng trống | Anh Minh |


---


# Mục lục


- **4. Thiết kế Kiến trúc Phần mềm**
  - **4.1. Giới thiệu**
  - **4.2. Tổng quan Hệ thống**
    - 4.2.1. Lựa chọn Thiết kế Kiến trúc Hệ thống
    - 4.2.2. Lựa chọn Thiết kế Kiến trúc Client
    - 4.2.3. Lựa chọn Thiết kế Kiến trúc Server
  - **4.3. Kiến trúc Hệ thống và Thiết kế Kiến trúc**
    - 4.3.1. Góc nhìn Logic
    - 4.3.2. Kiến trúc Phần mềm
      - 4.3.2.1. Kiến trúc Client
        - 4.3.2.1.1. Tổng quan Kiến trúc Client
      - 4.3.2.2. Kiến trúc Application Server
        - 4.3.2.2.1. Các tầng Giao tiếp và Xử lý
        - 4.3.2.2.2. Cấu trúc Cơ bản của Application Server
      - 4.3.2.3. Các Dịch vụ Chuyên biệt và Phụ trợ
    - 4.3.3. Kiến trúc Giao tiếp
      - 4.3.3.1. Giao tiếp giữa Client và Application Server
        - 4.3.3.1.1. Giao tiếp HTTP GET
        - 4.3.3.1.2. Giao tiếp HTTP POST/PATCH
      - 4.3.3.2. Các Dịch vụ Phụ trợ, Nhập/Xuất Tệp Excel và Giao tiếp Cơ sở dữ liệu
    - 4.3.4. Kiến trúc Dữ liệu
      - 4.3.4.1. Biểu đồ Lớp Thực thể - Quan hệ
  - **4.4. Thiết kế Hệ thống**
    - 4.4.1. Thiết kế Cơ sở dữ liệu
      - 4.4.1.1. Thiết kế Cơ sở dữ liệu Vận hành
        - 4.4.1.1.1. Biểu đồ Quan hệ
        - 4.4.1.1.2. Thiết kế Chi tiết Bảng
    - 4.4.2. Thiết kế Cơ sở dữ liệu Phân tích, Báo cáo và Kiểm toán
      - 4.4.2.1. Biểu đồ Quan hệ
      - 4.4.2.2. Đặc tả Truy vấn và Tổng hợp Dữ liệu
      - 4.4.2.3. Thiết kế Chi tiết Bảng
  - **4.5. Kịch bản Vận hành**
    - 4.5.1. Vận hành phía Client
      - 4.5.1.1. Kịch bản Yêu cầu HTTP GET, POST và PATCH
      - 4.5.1.2. Các Kịch bản Nghiệp vụ Đặc thù phía Client
      - 4.5.1.3. Biểu đồ Hoạt động Quy trình Nghiệp vụ Đầu cuối
    - 4.5.2. Vận hành phía Server
      - 4.5.2.1. Kịch bản Xử lý Yêu cầu HTTP GET
      - 4.5.2.2. Kịch bản Xử lý Yêu cầu HTTP POST và PATCH
  - **4.6. Thiết kế Chi tiết**
    - 4.6.1. Thiết kế phía Client
      - 4.6.1.1. Biểu đồ Gói phía Client
      - 4.6.1.2. Biểu đồ Lớp và Thiết kế Chi tiết phía Client
        - 4.6.1.2.1. Xác thực, Đăng ký và Gửi lại Hồ sơ
        - 4.6.1.2.2. Nghiệp vụ Người mượn: Tra cứu Danh mục, Mượn/Trả và Lịch sử
        - 4.6.1.2.3. Nghiệp vụ Nhân viên Thư viện: Quản lý Sách, Phê duyệt Mượn/Trả, Phê duyệt Thành viên và Nhập/Xuất Excel
        - 4.6.1.2.4. Quản trị Hệ thống, Khung Ứng dụng, Tầng Giao vận API và Bộ Ánh xạ DTO
    - 4.6.2. Thiết kế phía Application Server
      - 4.6.2.1. Biểu đồ Gói phía Server
      - 4.6.2.2. Biểu đồ Lớp và Thiết kế Chi tiết phía Server
        - 4.6.2.2.1. Gói Mô hình Miền và Lược đồ Mongoose
        - 4.6.2.2.2. Gói Hạ tầng, Middleware và Tiện ích Dùng chung
        - 4.6.2.2.3. Gói Dịch vụ Nghiệp vụ
        - 4.6.2.2.4. Gói Bộ điều khiển RESTful và Các Điểm cuối API
- **Bảng thuật ngữ**


---


## 4. Thiết kế Kiến trúc Phần mềm


Phần này trình bày đặc tả thiết kế kiến trúc phần mềm đầy đủ cho **Hệ thống Thư viện số – C-Libary (C-Lib)**, chuyển hóa các yêu cầu nghiệp vụ trong `BRS-CLIB-001` (`BR-01` đến `BR-37`, `UC-01` đến `UC-16`, `SCR-01` đến `SCR-18`) thành bản thiết kế kỹ thuật thống nhất từ góc nhìn Kiến trúc Đa tầng, Giao tiếp Mạng, Cơ sở dữ liệu Vận hành và Cơ sở dữ liệu Phân tích/Kiểm toán, đến đặc tả chi tiết từng Package, Class, Method phía Client (`frontend/`) và phía Application Server (`backend/`). Toàn bộ thiết kế phản ánh trung thực hệ thống đang vận hành với Dual-Mode (`live` kết nối REST API + MongoDB và `demo` giả lập cục bộ trên Browser qua `localStorage`), đáp ứng đồng thời nhu cầu triển khai Production trên Vercel Multi-Service và kiểm thử UAT độc lập.


---


### 4.1. Giới thiệu


Tài liệu `SDD-CLIB-001` được xây dựng nhằm cung cấp bức tranh kiến trúc toàn diện và đặc tả kỹ thuật chi tiết cho đội ngũ kỹ sư Frontend, Backend, QA/Tester và bộ phận vận hành triển khai hệ thống **C-Libary**. Tài liệu đóng vai trò cầu nối trực tiếp giữa tài liệu yêu cầu nghiệp vụ (`BRS-CLIB-001`) và Source Code thực tế trong Repository `c:\Clib`.


Các nội dung trọng tâm được trình bày xuyên suốt Mục `4` bao gồm:


- **Tổng quan Hệ thống**: Phân tích lý do lựa chọn Kiến trúc Đa tầng trên nền tảng Vercel Multi-Service (`vercel.json`), kiến trúc Client React SPA dựa trên Component hỗ trợ Dual-Mode (`live` / `demo`), và kiến trúc Server theo mô hình Kiến trúc Phân lớp Mô-đun trên nền Express 5 + TypeScript.
- **Kiến trúc Hệ thống, Phần mềm & Giao tiếp**: Mô tả Góc nhìn Logic giữa các Domain Module (`auth`, `accounts`, `catalog`, `loans`, `notifications`, `audit`), cấu trúc phân lớp ứng dụng, các Dịch vụ Phụ trợ (Audit Log, In-App Notification, nhập/xuất Excel `.xlsx`, Bộ tổng hợp Tồn kho Thời gian thực), và các luồng giao tiếp HTTP `GET`/`POST`/`PATCH` cùng giao tiếp dữ liệu với MongoDB.
- **Thiết kế Dữ liệu & Cơ sở dữ liệu**: Mô tả Biểu đồ Lớp Thực thể - Quan hệ, biểu đồ quan hệ cho Cơ sở dữ liệu Vận hành trên MongoDB (`users`, `books`, `loans`) và các nguồn dữ liệu In-App Notification, báo cáo tổng hợp, Audit Log (`notifications`, `auditevents`, cùng các Aggregation Pipeline thời gian thực).
- **Kịch bản Vận hành & Thiết kế Chi tiết**: Trình bày luồng hoạt động đầu cuối theo Role (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`), Biểu đồ Gói, Biểu đồ Lớp, đặc tả chi tiết chữ ký Method bằng TypeScript phía Client (`frontend/src/`) và phía Server (`backend/src/`), cùng đặc tả đầy đủ 34 điểm cuối RESTful API.


---


### 4.2. Tổng quan Hệ thống


#### 4.2.1. Lựa chọn Thiết kế Kiến trúc Hệ thống


Hệ thống **C-Libary** phục vụ đồng thời 7 Role người dùng thuộc hai nhóm chính: nhóm **Người mượn** (`HSSV` – Học sinh sinh viên, `CB` – Cán bộ, `NV` – Nhân viên, `GV` – Giảng viên) và nhóm **Nhân viên Thư viện & Quản trị** (`TT` – Thủ thư, `PHT` – Phó hiệu trưởng, `AD` – Admin). Để đảm bảo tính tách biệt trách nhiệm, khả năng mở rộng độc lập giữa UI và nghiệp vụ xử lý Transaction mượn/trả có ràng buộc đồng thời cao, hệ thống áp dụng **Kiến trúc Đa tầng** kết hợp mô hình triển khai **Vercel Multi-Service (`vercel.json`)**.


Cụ thể, hệ thống được chia thành các tầng chính cùng Tầng Định tuyến Biên và nhánh dữ liệu Demo cục bộ:


1. **Tầng Định tuyến Biên (`vercel.json`)**: Tại môi trường triển khai Vercel, mọi Request đến `/api/(.*)` được định tuyến nội bộ sang Service `backend` (`root: "backend"`, `framework: "express"`, `entrypoint: "src/index.ts"`), trong khi các Route còn lại `/(.*)` được định tuyến sang Service `frontend` (`root: "frontend"`, `framework: "vite"`, `outputDirectory: "dist"`). Cơ chế Same-Origin này giúp Session Cookie `HttpOnly` (`clib_session`) hoạt động an toàn mà không gặp rào cản Cross-Origin Cookie trên Browser hiện đại.
2. **Tầng Trình bày (Frontend SPA)**: Xây dựng bằng **React `18.3.1`**, **TypeScript `5.5.4`**, **React Router DOM `6.26.2`** và **Vite `5.4.2`**. Client hoạt động như một SPA, kiểm soát điều hướng theo Role bằng `RequireRole` và tự động thích ứng theo biến môi trường `VITE_APP_MODE` (`live` hoặc `demo`). Khi ở chế độ `demo`, Client tách khỏi Application Server để đọc/ghi trực tiếp vào `localStorage` của Browser (`clib_demo_state`) kèm công cụ `DemoPanel` giả lập ngày hệ thống (`state.today`).
3. **Tầng Logic Ứng dụng (Backend REST API)**: Xây dựng trên **Node.js + Express `5.3.0`** với **TypeScript `7.0.2`**. Tầng này tiếp nhận toàn bộ HTTP Request qua `/api/v1/*`, thực thi lớp bảo mật (`helmet`, `cors`, `express-rate-limit`), xác thực JWT qua Cookie `clib_session` (`authenticate`), phân quyền RBAC (`authorize`), kiểm định Schema bằng **Zod `4.6.7`** (`validate`), xử lý tải lên tệp Excel qua **Multer `2.5.0`** (`uploadExcelSingle`) và **ExcelJS `4.4.0`**, đồng thời điều phối các quy tắc nghiệp vụ `BR-01`..`BR-37`.
4. **Tầng Dữ liệu (MongoDB + Mongoose ODM)**: Lưu trữ bền vững trên **MongoDB** thông qua **Mongoose `9.13.2`**. Tầng này quản lý 5 Collection (`users`, `books`, `loans`, `notifications`, `auditevents`), hỗ trợ ACID Transaction (`session.withTransaction`) khi tạo phiếu mượn để chống tranh chấp tồn kho (`NO_COPIES_AVAILABLE`) và tính toán số bản sách khả dụng thời gian thực bằng Aggregation Pipeline.


| Tầng kiến trúc | Thành phần / Dịch vụ thực tế | Công nghệ lõi & Phiên bản | Trách nhiệm chính |
| :--- | :--- | :--- | :--- |
| **Tầng Biên & Định tuyến Triển khai** | `vercel.json` (`services.frontend`, `services.backend`, `rewrites`) | Nền tảng Vercel Multi-Service | Định tuyến `/api/(.*)` tới `backend`, `/(.*)` tới `frontend`; đảm bảo Same-Origin cho Cookie `HttpOnly` |
| **Tầng Trình bày (Chế độ Live)** | `frontend/src/` (`App.tsx`, `pages/`, `components/`, `store/`, `lib/api.ts`) | React `18.3.1`, React Router `6.26.2`, Vite `5.4.2`, TypeScript `5.5.4` | Hiển thị giao diện theo Role (`SCR-01`..`SCR-18`), thực hiện Validation biểu mẫu phía Client, gọi REST API với `credentials: 'include'` |
| **Tầng Trình bày (Chế độ Demo)** | `frontend/src/store/store.tsx`, `frontend/src/lib/excel.ts`, `frontend/src/data/seed.ts` | Browser `localStorage` (`clib_demo_state`), `read-excel-file` `9.3.20`, `write-excel-file` `4.1.1` | Vận hành độc lập không cần Backend, hỗ trợ `DemoPanel` giả lập ngày hệ thống và nhập/xuất Excel trực tiếp trên Browser |
| **Tầng Logic Ứng dụng** | `backend/src/` (`index.ts`, `middleware/`, `modules/`, `shared/`) | Express `5.3.0`, TypeScript `7.0.2`, Zod `4.6.7`, JWT (`jsonwebtoken` `9.0.3`), `bcryptjs` `3.0.3`, `helmet` `8.3.0`, `express-rate-limit` `8.7.5` | Xử lý REST API `/api/v1/*`, xác thực/phân quyền RBAC, Transaction mượn/trả, duyệt hàng loạt (`bulk-review`), ghi nhận Audit Log và In-App Notification |
| **Bộ xử lý Excel Phụ trợ (Server)** | `backend/src/middleware/upload.ts`, `backend/src/shared/excel.ts` | Multer `2.5.0` (`memoryStorage`), ExcelJS `4.4.0` | Tiếp nhận tệp `.xlsx` qua `multipart/form-data` (tối đa 10 MB), chuẩn hóa Header tiếng Việt/Anh, tạo Workbook `.xlsx` xuất báo cáo/tệp mẫu |
| **Tầng Dữ liệu** | `backend/src/config/db.ts`, `*.model.ts`, `backend/src/scripts/seed.ts` | MongoDB, Mongoose `9.13.2` | Kết nối DB trì hoãn có bộ nhớ đệm (`connectionPromise`), lưu trữ 5 Collection, thực thi Transaction & tổng hợp tồn kho sách |


```mermaid
flowchart TD
    User["Người dùng (HSSV, CB, NV, GV, TT, PHT, AD)"]
    Browser["Trình duyệt Web (React 18 + Vite SPA)"]
    Vercel["Bộ định tuyến Biên Vercel (vercel.json)"]
    FE["Dịch vụ Frontend (frontend/dist - React Router 6)"]
    DemoLS["Kho Demo trên LocalStorage (clib_demo_state + read/write-excel-file)"]
    BE["Dịch vụ Backend (backend/src/index.ts - Express 5 API)"]
    MW["Chuỗi Middleware (helmet, cors, connectDB, authenticate, authorize, validate, uploadExcelSingle)"]
    Mod["6 Mô-đun Nghiệp vụ (auth, accounts, catalog, loans, notifications, audit)"]
    ExcelSrv["Bộ xử lý Excel trên Server (ExcelJS + Multer memoryStorage)"]
    DB["Cơ sở dữ liệu MongoDB (Mongoose 9 ODM: users, books, loans, notifications, auditevents)"]

    User -->|"Truy cập HTTPS"| Browser
    Browser -->|"GET /... hoặc /api/v1/..."| Vercel
    Vercel -->|"/(.*)"| FE
    Vercel -->|"/api/(.*)"| BE
    FE -->|"VITE_APP_MODE = live (fetch credentials: include)"| Vercel
    FE -->|"VITE_APP_MODE = demo (DemoPanel)"| DemoLS
    BE --> MW
    MW --> Mod
    Mod --> ExcelSrv
    Mod -->|"Mongoose ODM & Transaction"| DB
```
**Hình 4.1:** Kiến trúc Đa tầng Tổng thể và Định tuyến Vercel Multi-Service của C-Libary


---


#### 4.2.2. Lựa chọn Thiết kế Kiến trúc Client


Phía Client (`frontend/src/`) được thiết kế theo mô hình **SPA dựa trên Component React** kết hợp **Kho lưu trữ Ngữ cảnh Tập trung (`StoreProvider`)** và **Bộ điều hợp Dữ liệu Dual-Mode (`APP_MODE = 'live' | 'demo'`)**. Kiến trúc này được lựa chọn dựa trên ba yêu cầu thực tiễn của dự án C-Libary:


1. **Tách biệt rõ ràng giữa Giao diện, Quản lý State và Tầng Giao vận / Bộ điều hợp**:
   - Toàn bộ Page Component (`pages/auth.tsx`, `pages/borrower.tsx`, `pages/librarian.tsx`, `pages/approvals.tsx`, `pages/admin.tsx`, `pages/profile.tsx`) không gọi trực tiếp `fetch` hay truy cập `localStorage`, mà tương tác thông qua Custom Hook `useStore()` do `StoreProvider` (`store/store.tsx`) cung cấp.
   - Tầng giao vận `lib/api.ts` đóng gói toàn bộ quy ước REST (`api.get`, `api.post`, `api.patch`, `api.upload`, `api.download`), tự động đính kèm `credentials: 'include'` để gửi Session Cookie `clib_session`, và ánh xạ mã lỗi nghiệp vụ từ Server (`BORROWER_INELIGIBLE`, `LOAN_LIMIT_REACHED`, `OVERDUE_LOAN_BLOCKS_BORROWING`, `DUPLICATE_OPEN_LOAN`, `NO_COPIES_AVAILABLE`, `BOOK_HAS_OPEN_LOANS`, `TOTAL_BELOW_OPEN_LOANS`, v.v.) sang thông điệp hiển thị tiếng Việt qua từ điển `ERROR_MESSAGES_VI` và lớp `ApiError`.
2. **Hỗ trợ Dual-Mode (`VITE_APP_MODE`) trên cùng một Source Code UI**:
   - Biến `APP_MODE` trong `lib/api.ts` quyết định luồng thực thi bên trong `StoreProvider`: ở chế độ `live` (mặc định khi `VITE_APP_MODE !== 'demo'`), dữ liệu được nạp từ `/api/v1/*` và chuyển đổi từ DTO Backend sang Model Frontend qua `lib/mappers.ts` (`mapUser`, `mapBook`, `mapLoan`, `mapNotification`, `mapAudit`).
   - Ở chế độ `demo` (`VITE_APP_MODE === 'demo'`), `StoreProvider` khởi tạo từ Seed Data (`SEED_USERS`, `SEED_BOOKS`, `SEED_LOANS`, `SEED_NOTIFICATIONS`, `SEED_LOGS` trong `data/seed.ts`), lưu bền vững vào `localStorage` (`clib_demo_state`), xử lý Excel hoàn toàn trên Browser bằng `lib/excel.ts` (`read-excel-file` và `write-excel-file`), và hiển thị `DemoPanel` trong `App.tsx` để giả lập ngày hệ thống (`state.today`) phục vụ kiểm thử quá hạn.
3. **Định tuyến RBAC Khai báo Tập trung**:
   - `App.tsx` định nghĩa đầy đủ bảng định tuyến ứng dụng (`/dang-nhap`, `/dang-ky`, `/`, `/thu-vien`, `/muon-tra`, `/lich-su`, `/quan-ly-sach`, `/phe-duyet`, `/thanh-vien`, `/sach-xem`, `/nhat-ky`, `/phan-quyen`, `/ho-so`) bọc trong `ToastProvider` và `AppShellWithDemo`.
   - Component `RequireRole` (`components/shell.tsx`) chặn truy cập trái phép theo Role (theo `BR-37`), tự động chuyển hướng về `/dang-nhap` nếu chưa xác thực hoặc về `/` nếu không đủ quyền.


---


#### 4.2.3. Lựa chọn Thiết kế Kiến trúc Server


Phía Application Server (`backend/src/`) áp dụng **Kiến trúc Phân lớp Mô-đun** trên nền tảng **Express 5 + TypeScript**. Lý do lựa chọn kiến trúc này gồm:


1. **Mô-đun hóa theo Miền nghiệp vụ**: Source Code nghiệp vụ được tổ chức thành 6 Domain Module độc lập dưới `backend/src/modules/`: `auth`, `accounts`, `catalog`, `loans`, `notifications`, và `audit`. Mỗi Module tự quản lý tệp định tuyến (`*.routes.ts`), Controller (`*.controller.ts`), Service (`*.service.ts`) và Mongoose Model (`*.model.ts`, nếu có), giúp dễ dàng bảo trì và kiểm soát phạm vi thay đổi.
2. **Phân lớp Nghiêm ngặt trên từng Request**:
   - **Tầng Định tuyến & Middleware**: Áp dụng chuỗi Middleware chuẩn gồm `helmet()`, `cors({ origin, credentials: true })`, `express.json({ limit: '10mb' })`, `cookieParser()`, kết nối DB trì hoãn (`connectDB()`), Rate Limiting cho đăng nhập (`loginLimiter` – tối đa 20 lần/15 phút), xác thực JWT (`authenticate`), phân quyền RBAC (`authorize(...roles)`), kiểm định Zod Schema (`validate(schema)`), và tải lên tệp Excel (`uploadExcelSingle`).
   - **Tầng Controller**: Chịu trách nhiệm trích xuất `req.body`, `req.query`, `req.params`, `req.user`, `req.file`, thiết lập Cookie `clib_session` hoặc HTTP Header `Content-Disposition` cho tệp `.xlsx`, gọi Service tương ứng và chuyển tiếp ngoại lệ sang `errorHandler` qua `next(err)`.
   - **Tầng Service**: Chứa toàn bộ logic nghiệp vụ (`BR-01`..`BR-37`), bao gồm băm mật khẩu (`bcryptjs`), băm CCCD bằng SHA-256 (`hashCccd`), quy tắc gửi lại hồ sơ của người mượn bị từ chối (`authService.updateProfile`), duyệt hàng loạt kèm kiểm tra lý do tối thiểu 10 ký tự (`accountsService.bulkReviewAccounts`), nhập/xuất Excel (`accountsService`, `catalogService`), tính hạn trả nhảy qua cuối tuần (`computeDueDate`), và Transaction nguyên tử mượn/trả dùng Mongoose Session (`loansService`).
   - **Tầng Model/ODM**: Định nghĩa Mongoose Schema (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`), Index cơ sở dữ liệu (`index`), và kiểm soát đồng thời lạc quan (`version` trên `LoanModel`).
3. **Tương thích cả Serverless (Vercel) và Server Độc lập (Cục bộ/Docker)**: Trong `backend/src/index.ts`, ứng dụng kiểm tra biến môi trường `process.env.VERCEL`: khi chạy cục bộ (`!process.env.VERCEL`), Server kết nối MongoDB trước rồi gọi `app.listen(PORT)`; khi chạy trên Vercel Serverless, `index.ts` xuất mặc định Instance `app` và kết nối DB theo từng Request thông qua Middleware `app.use('/api', ...)` sử dụng cơ chế bộ nhớ đệm `connectionPromise` trong `config/db.ts`.


---


### 4.3. Kiến trúc Hệ thống và Thiết kế Kiến trúc


#### 4.3.1. Góc nhìn Logic


Từ góc nhìn Logic, hệ thống C-Libary vận hành theo mô hình luồng xử lý khép kín từ Browser của người dùng đi qua Cổng API / Chuỗi Middleware tới 6 Domain Module lõi và Tầng Dữ liệu MongoDB. Toàn bộ tương tác người dùng được chuẩn hóa thành hai nhóm luồng:


- **Luồng Chế độ Live**: Browser SPA gửi Request RESTful JSON hoặc `multipart/form-data` tới `/api/v1/*`. Middleware đảm bảo kết nối DB (`connectDB`), giải mã JWT Cookie (`authenticate`), kiểm tra RBAC (`authorize`) và kiểm định dữ liệu (`validate`/`uploadExcelSingle`) trước khi chuyển vào một trong 6 Domain Module. Mọi thay đổi State quan trọng đều đồng thời kích hoạt `auditService` (ghi Audit Log bất biến vào `auditevents`) và `notificationService` (tạo In-App Notification vào `notifications`).
- **Luồng Dữ liệu Liên mô-đun**: Module `catalog` truy vấn chéo `LoanModel` (`OPEN_LOAN_STATUSES`) để tính `availableCopies` theo thời gian thực; Module `loans` truy vấn `UserModel` (kiểm tra trạng thái `APPROVED` và `!isLocked`) và `BookModel` (kiểm tra `active` và `totalCopies`) trong cùng một MongoDB Transaction; Module `auth` truy vấn các tài khoản `PHT` đang hoạt động để gửi thông báo mỗi khi người mượn bị từ chối thực hiện gửi lại hồ sơ (`ACCOUNT_RESUBMITTED`).


```mermaid
flowchart LR
    subgraph ClientTier["Tầng Trình bày (React 18 SPA)"]
        Pages["Các Trang & AppShell (SCR-01..SCR-18)"]
        Store["StoreProvider & Bộ ánh xạ DTO"]
        ApiClient["Tầng Giao vận API (lib/api.ts)"]
        Pages --> Store
        Store --> ApiClient
    end

    subgraph SecurityLayer["Cổng API & Chuỗi Middleware"]
        CorsHelmet["helmet + cors + json + cookieParser"]
        DbGuard["Middleware Lazy connectDB"]
        AuthN["authenticate (Cookie JWT clib_session)"]
        AuthZ["authorize (RBAC: HSSV/CB/NV/GV/TT/PHT/AD)"]
        ZodMulter["validate (Zod) / uploadExcelSingle (Multer)"]
        CorsHelmet --> DbGuard --> AuthN --> AuthZ --> ZodMulter
    end

    subgraph DomainModules["6 Mô-đun Nghiệp vụ Backend"]
        MAuth["auth (Đăng ký, Đăng nhập, Gửi lại Hồ sơ, Mật khẩu)"]
        MAccounts["accounts (Duyệt, Duyệt hàng loạt, Tài khoản Admin, Excel)"]
        MCatalog["catalog (CRUD Sách, Tồn kho Khả dụng, Excel)"]
        MLoans["loans (Transaction Mượn/Trả, Duyệt/Từ chối, Hủy)"]
        MNotify["notifications (Chuông Thông báo & Trạng thái Đã đọc)"]
        MAudit["audit (Nhật ký Kiểm toán Bất biến cho Admin)"]
    end

    subgraph DataTier["Tầng Dữ liệu MongoDB (Mongoose 9)"]
        ColUsers[("users")]
        ColBooks[("books")]
        ColLoans[("loans")]
        ColNotifs[("notifications")]
        ColAudit[("auditevents")]
    end

    ApiClient -->|"HTTPS /api/v1/* (credentials: include)"| CorsHelmet
    ZodMulter --> MAuth
    ZodMulter --> MAccounts
    ZodMulter --> MCatalog
    ZodMulter --> MLoans
    ZodMulter --> MNotify
    ZodMulter --> MAudit

    MAuth --> ColUsers
    MAccounts --> ColUsers
    MCatalog --> ColBooks
    MCatalog --> ColLoans
    MLoans --> ColLoans
    MLoans --> ColBooks
    MLoans --> ColUsers
    MNotify --> ColNotifs
    MAudit --> ColAudit

    MAuth -.->|"Ghi nhật ký & báo PHT"| MAudit
    MAuth -.-> MNotify
    MAccounts -.->|"insertMany"| MAudit
    MAccounts -.->|"insertMany"| MNotify
    MCatalog -.-> MAudit
    MLoans -.-> MAudit
    MLoans -.-> MNotify
```
**Hình 4.2:** Góc nhìn Logic Tổng thể của C-Libary


---


#### 4.3.2. Kiến trúc Phần mềm


##### 4.3.2.1. Kiến trúc Client


###### 4.3.2.1.1. Tổng quan Kiến trúc Client


Ứng dụng Client (`frontend/src/`) được tổ chức thành các Package chuyên biệt nhằm bảo đảm khả năng tái sử dụng UI Component và kiểm soát nhất quán luồng dữ liệu một chiều từ `StoreProvider` xuống cây React Component:


- **`main.tsx` và `App.tsx`**: Entrypoint khởi tạo ứng dụng, bọc `BrowserRouter`, `StoreProvider`, `ToastProvider`, cấu hình Router theo Role với `RequireRole` và hiển thị `DemoPanel` khi `APP_MODE === 'demo'`.
- **`pages/`**: Gồm 6 Page Module theo nhóm Role nghiệp vụ: `auth.tsx` (`LoginPage`, `RegisterPage`), `borrower.tsx` (`BorrowerDashboard`, `LibraryPage`, `BorrowReturnPage`, `HistoryPage`), `librarian.tsx` (`LibrarianDashboard`, `BooksPage`, `BookCatalogSection`), `approvals.tsx` (`ApprovalsPage`, `MembersPage`), `admin.tsx` (`PhtDashboard`, `AdminDashboard`, `LogsPage`, `PermissionsPage`), và `profile.tsx` (`ProfilePage`).
- **`components/`**: Chứa khung ứng dụng dùng chung `shell.tsx` (`AppShell`, `RequireRole`, `ToastProvider`, danh mục `NAV`, chuông thông báo), thư viện UI Component tái sử dụng `ui.tsx` (`Button`, `Badge`, `Card`, `Modal`, `Pagination`, `EmptyState`, v.v.), và hộp thoại nhập Excel dùng chung `ExcelImportDialog.tsx`.
- **`store/store.tsx`**: Trung tâm quản lý State phía Client (`State`, `StoreProvider`, `useStore`), thực hiện nạp dữ liệu ban đầu (`refresh`), điều phối mọi Action nghiệp vụ (đăng nhập, đăng ký, gửi lại hồ sơ, duyệt hàng loạt, mượn/trả, CRUD sách, nhập/xuất Excel, quản trị người dùng), đồng thời cung cấp các hàm Selector thuần túy (`openCount`, `available`, `lateDays`, `isOverdue`, `isDueSoon`, `userHasOverdue`, `userOpenLoans`, `canBorrow`).
- **`lib/`**: Tập hợp các Utility Module kỹ thuật không phụ thuộc React UI: `api.ts` (HTTP Client & `APP_MODE`), `mappers.ts` (ánh xạ DTO Backend sang Model Frontend `User`, `Book`, `Loan`, `Notification`, `LogEntry`), `excel.ts` (bộ xử lý Excel trên Browser cho chế độ Demo), `validation.ts` (Validation CCCD 12 số, SĐT 10 số bắt đầu bằng 0, ảnh JPG/PNG, mật khẩu, lý do từ chối), `date.ts` (`todayISO`, `addDays`, `nextWorkday`, `diffDays`, `fmtDate`), và `text.ts` (`norm`).
- **`data/seed.ts` & `types.ts`**: Khai báo toàn bộ Domain Type (`Role`, `BorrowerRole`, `AccountStatus`, `User`, `Book`, `Loan`, `LoanStatus`, `Notification`, `LogEntry`, `OPEN_LOAN_STATUSES`) và bộ Seed Data phục vụ chế độ `demo`.


| Gói / Tệp nguồn (`frontend/src/`) | Vai trò kiến trúc | Thành phần chính | Phụ thuộc chính |
| :--- | :--- | :--- | :--- |
| `App.tsx`, `main.tsx` | Điểm khởi tạo & Bộ định tuyến Ứng dụng | `App`, `Home`, `AppShellWithDemo`, `DemoPanel`, `MembersPageRoute`, `BooksViewRoute` | `react-router-dom`, `store.tsx`, `components/shell.tsx`, `pages/*` |
| `pages/*` | Các màn hình Trình bày (`SCR-01`..`SCR-18`) | `LoginPage`, `RegisterPage`, `BorrowerDashboard`, `LibraryPage`, `BooksPage`, `ApprovalsPage`, `MembersPage`, `LogsPage`, `PermissionsPage`, `ProfilePage` | `store.tsx`, `components/ui.tsx`, `components/ExcelImportDialog.tsx`, `lib/validation.ts` |
| `components/*` | Giao diện Dùng chung & Khung Điều hướng | `AppShell`, `RequireRole`, `ToastProvider`, `ExcelImportDialog`, `ui.tsx` | `store.tsx`, `types.ts`, `lib/date.ts` |
| `store/store.tsx` | Quản lý State Tập trung & Bộ điều hợp Dual-Mode | `StoreProvider`, `useStore`, `openCount`, `available`, `lateDays`, `isOverdue`, `canBorrow` | `lib/api.ts`, `lib/mappers.ts`, `lib/excel.ts`, `data/seed.ts` |
| `lib/*` | Giao vận, Ánh xạ & Tiện ích | `api`, `ApiError`, `APP_MODE`, `mapUser`/`mapBook`/`mapLoan`, `exportBooksExcelDemo`, `validateCCCD` | `fetch` API, `read-excel-file`, `write-excel-file` |
| `types.ts`, `data/seed.ts` | Kiểu Miền nghiệp vụ & Dữ liệu mẫu Demo | `Role`, `AccountStatus`, `LoanStatus`, `OPEN_LOAN_STATUSES`, `SEED_USERS`, `SEED_BOOKS` | Không có |


---


##### 4.3.2.2. Kiến trúc Application Server


###### 4.3.2.2.1. Các tầng Giao tiếp và Xử lý


Application Server (`backend/src/`) được thiết kế theo mô hình phân lớp nghiêm ngặt từ ngoài vào trong nhằm đảm bảo mọi HTTP Request đều đi qua đầy đủ các cổng kiểm tra bảo mật và toàn vẹn dữ liệu trước khi chạm tới Cơ sở dữ liệu:


1. **Tầng Đỉnh & Middleware Bảo mật**: Tiếp nhận kết nối qua Express 5, áp dụng `helmet()` để thiết lập các HTTP Security Header, `cors()` giới hạn Origin (`CORS_ORIGIN` mặc định `http://localhost:5173`) với `credentials: true`, `express.json({ limit: '10mb' })` cho phép nhận Payload ảnh chân dung Base64 khi đăng ký hoặc gửi lại hồ sơ, `cookieParser()` để đọc Cookie `clib_session`, và Middleware kết nối DB trì hoãn `/api` (`connectDB()`).
2. **Tầng Định tuyến, Xác thực/Phân quyền & Kiểm định Đầu vào**: Mỗi Domain Module khai báo `Router()` riêng gắn dưới tiền tố `/api/v1`. Tại đây các Route Middleware được gắn tuần tự: `loginLimiter` (Rate Limiting cho đăng nhập), `authenticate` (giải mã JWT từ Cookie `clib_session` hoặc Header `Authorization: Bearer ...` và gán `req.user`), `authorize(...allowedRoles)` (phân quyền RBAC), `validate(zodSchema)` (Validation `body`, `query`, `params`), hoặc `uploadExcelSingle` (đọc tệp `.xlsx` vào Memory Buffer).
3. **Tầng Controller**: Chuyển đổi ngữ cảnh HTTP (`req`, `res`, `next`) thành lời gọi Service, thiết lập Cookie `clib_session` (`httpOnly: true`, `sameSite: 'lax'`, `secure` ở Production, `maxAge: 7 ngày`) khi đăng nhập hoặc thiết lập Header `Content-Type` và `Content-Disposition` khi xuất tệp Excel.
4. **Tầng Service Nghiệp vụ**: Thực thi các quy tắc nghiệp vụ, quản lý MongoDB Transaction (`mongoose.startSession()` + `session.withTransaction()`), ghi nhận Audit Log (`auditService`) và phát sinh In-App Notification (`notificationService`).
5. **Tầng ODM Dữ liệu & Bộ xử lý Lỗi Toàn cục**: Tương tác MongoDB qua các Mongoose Model (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`). Mọi ngoại lệ nghiệp vụ (`AppError` từ `Errors.*`) hoặc lỗi chưa xử lý đều đổ về `errorHandler` ở cuối chuỗi Middleware để trả về JSON chuẩn kèm `correlationId`.


###### 4.3.2.2.2. Cấu trúc Cơ bản của Application Server


Tệp `backend/src/index.ts` đóng vai trò Bootstrapper trung tâm của Application Server:


- Nạp biến môi trường qua `dotenv.config()`.
- Đăng ký các Middleware toàn cục (`helmet`, `cors`, `express.json`, `cookieParser`, `/api` lazy `connectDB`).
- Đăng ký hai điểm cuối hệ thống: `GET /api/health` (trả về trạng thái tiến trình và trạng thái kết nối Mongoose `readyState === 1`) và `GET /api/v1/openapi.json` (trả về đặc tả `openApiSpec`).
- Gắn lần lượt 6 Domain Router dưới tiền tố `/api/v1`: `authRouter`, `accountsRouter`, `catalogRouter`, `loansRouter`, `notificationRouter`, `auditRouter`.
- Gắn `errorHandler` làm Middleware cuối cùng.
- Phân nhánh khởi chạy: nếu chạy trực tiếp ngoài Vercel (`!process.env.VERCEL`), thực hiện `connectDB()` rồi mở cổng `PORT` (mặc định `5000`) bằng `app.listen`; nếu chạy trên Vercel Serverless, xuất mặc định `export default app` để Vercel Runtime gọi trực tiếp Express App Instance.


```mermaid
flowchart TD
    Req["HTTP Request (/api/*)"]
    GlobalMW["Middleware Toàn cục (helmet -> cors -> express.json 10mb -> cookieParser)"]
    LazyDB["Middleware DB Trì hoãn (/api -> connectDB với connectionPromise)"]
    SysRoutes["Điểm cuối Hệ thống (GET /api/health, GET /api/v1/openapi.json)"]
    Routers["Router Nghiệp vụ (/api/v1: auth, accounts, catalog, loans, notifications, audit)"]
    RouteMW["Middleware Tuyến (loginLimiter -> authenticate -> authorize -> validate / uploadExcelSingle)"]
    Controllers["Controller (authController, accountsController, catalogController, loansController, notificationController, auditController)"]
    Services["Service Nghiệp vụ (authService, accountsService, catalogService, loansService, notificationService, auditService)"]
    Shared["Hạ tầng Dùng chung (AppError/Errors, shared/excel.ts, getJwtSecret)"]
    Models["Tầng Mongoose ODM (UserModel, BookModel, LoanModel, NotificationModel, AuditEventModel)"]
    Mongo[("Cụm MongoDB")]
    ErrHandler["Bộ xử lý Lỗi Toàn cục errorHandler (AppError -> 4xx JSON + correlationId | Không xác định -> 500)"]

    Req --> GlobalMW --> LazyDB
    LazyDB --> SysRoutes
    LazyDB --> Routers
    Routers --> RouteMW --> Controllers --> Services
    Services --> Shared
    Services --> Models --> Mongo
    RouteMW -.->|"next(AppError)"| ErrHandler
    Controllers -.->|"next(err)"| ErrHandler
    Services -.->|"throw AppError"| ErrHandler
```
**Hình 4.3:** Cấu trúc Phân lớp của Application Server


---


##### 4.3.2.3. Các Dịch vụ Chuyên biệt và Phụ trợ


Bên cạnh các luồng CRUD nghiệp vụ thông thường, hệ thống C-Libary tích hợp 4 dịch vụ xuyên suốt và phụ trợ trên toàn hệ thống:


1. **Dịch vụ Nhật ký Kiểm toán (`auditService` -> `AuditEventModel`)**:
   - Mọi sự kiện thay đổi State quan trọng (đăng ký `USER_REGISTER`, gửi lại hồ sơ `ACCOUNT_RESUBMITTED`, duyệt/từ chối tài khoản `ACCOUNT_APPROVED`/`ACCOUNT_REJECTED`, đổi mật khẩu `PASSWORD_CHANGED`, thêm/sửa/xóa sách, tạo/duyệt/từ chối/hủy/trả phiếu mượn, nhập/xuất Excel, thao tác Admin) đều được ghi vào Collection `auditevents` thông qua `auditService.log(...)` hoặc `AuditEventModel.insertMany(...)` (khi duyệt hàng loạt).
   - Dữ liệu Audit Log được thiết kế bất biến, chỉ cho phép Admin (`AD`) truy vấn chỉ đọc với Cursor Pagination (`GET /api/v1/admin/audit-events`).
2. **Dịch vụ Thông báo Trong ứng dụng (`notificationService` -> `NotificationModel`)**:
   - Phục vụ chuông thông báo trên thanh `AppShell` cho mọi người dùng (`BR-27`..`BR-29`). Khi `PHT`/`AD` duyệt hoặc từ chối tài khoản, khi Thủ thư duyệt/từ chối mượn hoặc trả, hoặc khi người mượn bị từ chối thực hiện gửi lại hồ sơ (`ACCOUNT_RESUBMITTED` gửi tới toàn bộ `PHT` không bị khóa), `notificationService.notify(...)` lưu thông báo kèm trường `targetResource` (`loans`, `approvals`, `account`, `history`, `books`, `none`) để Deep-Link điều hướng nhanh khi người dùng nhấp vào thông báo.
3. **Bộ xử lý Nhập/Xuất Excel Đa môi trường (`shared/excel.ts` & `uploadExcelSingle` phía Server; `lib/excel.ts` phía Client Demo)**:
   - Phía Server: `uploadExcelSingle` dùng `multer.memoryStorage()` giới hạn 10 MB và lọc phần mở rộng tệp `.xlsx`; `shared/excel.ts` dùng `EXCELJS` để tạo Workbook được định dạng Header/kiểu dữ liệu (`numFmt: '@'` cho SĐT và CCCD tránh mất số 0 đầu) qua `buildWorkbookBuffer()`, và phân tích Worksheet đầu tiên qua `parseFirstSheet()` kết hợp `normalizeHeader()` khử dấu tiếng Việt để khớp cột linh hoạt giữa tiếng Việt và tiếng Anh.
   - Với chế độ Demo phía Client: `frontend/src/lib/excel.ts` sử dụng `read-excel-file/browser` và `write-excel-file/browser` để thực thi cùng quy tắc Validation từng dòng (`ImportSummary`: `totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors`) trực tiếp trên Browser.
4. **Bộ tổng hợp Tồn kho Thời gian thực (`LoanModel.aggregate` trong `catalogService`)**:
   - Để ngăn ngừa sai lệch giữa số bản sách vật lý và số lượng đang lưu hành, `BookModel` chỉ lưu `totalCopies`, còn số lượng khả dụng (`availableCopies`) không lưu cứng mà được tính động mỗi lần truy vấn danh mục (`catalogService.listBooks`) thông qua `LoanModel.aggregate` lọc theo `bookId: { $in: bookIds }` và `status: { $in: OPEN_LOAN_STATUSES }` (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`), từ đó tính `availableCopies = Math.max(0, book.totalCopies - openCount)`.


| Dịch vụ phụ trợ | Thành phần triển khai (`SOURCE CODE`) | Cơ chế hoạt động & Ràng buộc chính | Điểm tích hợp |
| :--- | :--- | :--- | :--- |
| **Dịch vụ Nhật ký Kiểm toán** | `backend/src/modules/audit/audit.service.ts`, `audit.model.ts` | Ghi nhận `actorId`, `actorRole`, `action`, `targetType`, `targetId`, `reason`, `timestamp`; truy vấn chỉ đọc cho Role `AD` với Cursor Pagination | Gọi từ `authService`, `accountsService`, `catalogService`, `loansService` |
| **Dịch vụ Thông báo Trong ứng dụng** | `backend/src/modules/notifications/notification.service.ts`, `notification.model.ts` | Tạo thông báo gắn `recipientId`, `type`, `message`, `targetResource`, `readAt`; hỗ trợ đánh dấu đã đọc từng mục hoặc tất cả (`id = 'all'`) | Gọi từ `authService` (gửi `PHT` khi gửi lại hồ sơ), `accountsService`, `loansService` |
| **Bộ xử lý Excel phía Server** | `backend/src/shared/excel.ts`, `backend/src/middleware/upload.ts` | Multer `memoryStorage` (<= 10 MB, `.xlsx`); ExcelJS tạo `.xlsx` (`buildWorkbookBuffer`) và đọc Worksheet đầu (`parseFirstSheet`, `normalizeHeader`, `cellToString`) | `accountsRouter` (`/staff/accounts/export`, `/import`), `catalogRouter` (`/staff/books/export`, `/import`) |
| **Bộ xử lý Excel Demo phía Client** | `frontend/src/lib/excel.ts` | Dùng `read-excel-file/browser` & `write-excel-file/browser` xử lý tệp `.xlsx` trực tiếp trên Browser trong chế độ `APP_MODE === 'demo'` | `StoreProvider` (`exportBooksExcel`, `importBooksExcel`, `exportAccountsExcel`, `importAccountsExcel`) |
| **Bộ tổng hợp Tồn kho Thời gian thực** | `catalogService.listBooks` + `LoanModel.aggregate` | Đếm giao dịch mở (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`) theo `bookId`, tính `availableCopies = max(0, totalCopies - openLoans)` | `GET /api/v1/books`, `GET /api/v1/staff/books`, và kiểm tra `NO_COPIES_AVAILABLE` trong `loansService.createRequest` |


---


#### 4.3.3. Kiến trúc Giao tiếp


##### 4.3.3.1. Giao tiếp giữa Client và Application Server


Mọi giao tiếp giữa Browser SPA (`frontend`) và Application Server (`backend`) ở chế độ `live` đều sử dụng giao thức **HTTPS / RESTful JSON** (ngoại trừ điểm cuối nhập/xuất Excel dùng `multipart/form-data` và `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`). Tầng giao vận `frontend/src/lib/api.ts` luôn truyền tùy chọn `credentials: 'include'` trong `fetch()` để Browser tự động gửi kèm Session Cookie `clib_session` (`HttpOnly`, `SameSite=Lax`, thời hạn 7 ngày) trên mọi Request đã xác thực.


###### 4.3.3.1.1. Giao tiếp HTTP GET


Các HTTP `GET` Request phục vụ tải hồ sơ Session hiện tại (`/auth/me`), tra cứu danh mục (`/books`, `/staff/books`), danh sách hồ sơ tài khoản (`/staff/accounts`, `/admin/users`), danh sách phiếu mượn (`/loans/me`, `/staff/loans`), danh sách thông báo (`/notifications`), và Audit Log (`/admin/audit-events`). Các danh sách lớn hỗ trợ tham số Query cho Cursor Pagination (`limit`, `cursor`) và bộ lọc (`search`, `status`).


Luồng xử lý một HTTP `GET` Request chuẩn diễn ra như sau:
1. Người dùng mở màn hình hoặc `StoreProvider.refresh()` kích hoạt `api.get(...)`.
2. `api.ts` gửi `GET /api/v1/...` kèm Cookie `clib_session`.
3. Chuỗi Express Middleware thực thi: `helmet` -> `cors` -> `connectDB()` -> `authenticate` (giải mã JWT từ `req.cookies.clib_session` gán vào `req.user`) -> `authorize(...roles)` (nếu là Route được bảo vệ nội bộ/quản trị).
4. Controller gọi Service truy vấn MongoDB (với `GET /books` và `GET /staff/books`, `catalogService.listBooks` chạy thêm `LoanModel.aggregate` để gắn trường `availableCopies` vào từng bản ghi).
5. Server trả về JSON dạng `{ data, nextCursor? }` với mã trạng thái `200 OK`. `mappers.ts` chuyển đổi DTO sang cấu trúc Frontend và cập nhật React State. Nếu Session hết hạn hoặc thiếu quyền, `errorHandler` trả `401`/`403` và `api.ts` ném `ApiError` với thông điệp tiếng Việt.


```mermaid
sequenceDiagram
    actor U as "Người dùng"
    participant UI as "Trang React / StoreProvider"
    participant API as "lib/api.ts (api.get)"
    participant MW as "Express Middleware (connectDB, authenticate, authorize)"
    participant Ctrl as "Controller Nghiệp vụ"
    participant Svc as "Service Nghiệp vụ"
    participant DB as "MongoDB (Mongoose)"

    U->>UI: "Mở màn hình hoặc tìm kiếm / phân trang"
    UI->>API: "api.get('/books?search=...&limit=50')"
    API->>MW: "GET /api/v1/books (Cookie: clib_session)"
    MW->>MW: "connectDB() -> jwt.verify(clib_session) -> kiểm tra Role"
    alt TOKEN không hợp lệ hoặc không đủ quyền
        MW-->>API: "401 Unauthorized / 403 Forbidden (JSON + correlationId)"
        API-->>UI: "throw ApiError -> Hiển thị thông báo lỗi"
    else REQUEST hợp lệ
        MW->>Ctrl: "Chuyển tiếp req (req.user = AuthPayload)"
        Ctrl->>Svc: "listBooks({ search, activeOnly, limit, cursor })"
        Svc->>DB: "BookModel.find(query).sort({_id: -1}).limit(limit+1)"
        DB-->>Svc: "Danh sách Sách"
        Svc->>DB: "LoanModel.aggregate([$match OPEN_LOAN_STATUSES, $group])"
        DB-->>Svc: "Số phiếu mượn đang mở theo bookId"
        Svc-->>Ctrl: "{ data: booksWithAvailability, nextCursor }"
        Ctrl-->>API: "200 OK JSON { data, nextCursor }"
        API-->>UI: "Trả về DTO -> mapBook() -> Cập nhật State React"
        UI-->>U: "Hiển thị danh mục & số bản khả dụng"
    end
```
**Hình 4.4:** Biểu đồ Tuần tự Giao tiếp HTTP GET giữa Client và Application Server


---


###### 4.3.3.1.2. Giao tiếp HTTP POST/PATCH


Các HTTP `POST` và `PATCH` Request thực hiện các thao tác làm thay đổi State hệ thống như: đăng nhập (`POST /auth/login`), đăng ký (`POST /auth/register`), gửi lại hồ sơ (`PATCH /me/profile`), duyệt hàng loạt (`POST /staff/accounts/bulk-review`), tạo phiếu mượn (`POST /loans`), hoặc phê duyệt/từ chối mượn trả (`POST /staff/loans/:id/approve`, `reject`, `return/approve`, `return/reject`).


Luồng giao tiếp `POST`/`PATCH` có thêm tầng kiểm định Zod Schema (`validate(schema)`), Rate Limiting (như `loginLimiter` cho đăng nhập), Transaction nguyên tử / khóa lạc quan (`LoanModel.version`) và ghi nhận Audit Log + thông báo đồng thời:


1. Component gọi Action trên `StoreProvider` (ví dụ `createLoanRequest`, `bulkRejectAccounts`, `resubmitAccount`), gửi JSON Payload thông qua `api.post(...)` hoặc `api.patch(...)`.
2. Trên Server, sau `connectDB()`, `authenticate` và `authorize`, Middleware `validate(schema)` phân tích `req.body`, `req.query`, `req.params`. Nếu sai định dạng (ví dụ Payload ảnh không phải JPG/PNG Base64, thiếu trường bắt buộc), Server trả ngay `400 VALIDATION_ERROR`.
3. Controller gọi Service thực thi các quy tắc nghiệp vụ:
   - Với `POST /loans`, `loansService.createRequest` mở `mongoose.startSession()` và `session.withTransaction()` kiểm tra tài khoản hợp lệ (`BORROWER_INELIGIBLE`), giới hạn tối đa 2 phiếu mở (`LOAN_LIMIT_REACHED`), không có sách quá hạn (`OVERDUE_LOAN_BLOCKS_BORROWING`), không mượn trùng tựa sách (`DUPLICATE_OPEN_LOAN`), và còn bản khả dụng (`NO_COPIES_AVAILABLE`) trước khi tạo Document `PENDING_BORROW`.
   - Với `POST /staff/accounts/bulk-review`, `accountsService.bulkReviewAccounts` kiểm tra lý do từ chối tối thiểu 10 ký tự, cập nhật đồng loạt các hồ sơ `PENDING` của người mượn bằng `UserModel.updateMany`, đồng thời ghi nhận hàng loạt qua `AuditEventModel.insertMany` và `NotificationModel.insertMany`.
   - Với `PATCH /me/profile`, `authService.updateProfile` chỉ cho phép người mượn có trạng thái `REJECTED` thay đổi ảnh chân dung (`avatarRef`), SĐT, CCCD và đặt lại `status = 'PENDING'` (`resubmit !== false`), đồng thời gửi thông báo `ACCOUNT_RESUBMITTED` tới các tài khoản `PHT`.
4. Nếu có xung đột nghiệp vụ, Service ném `AppError` (`409 Conflict`, `403 Forbidden`, `404 Not Found`); `errorHandler` gắn `correlationId` và trả JSON lỗi để `api.ts` ánh xạ qua `ERROR_MESSAGES_VI`. Nếu thành công, Server trả `200 OK` hoặc `201 Created`, Client cập nhật lại State qua `refresh()` và hiển thị thông báo Toast.


```mermaid
sequenceDiagram
    actor U as "Người dùng (Borrower / PHT / TT)"
    participant UI as "Component React & StoreProvider"
    participant API as "lib/api.ts (api.post / api.patch)"
    participant MW as "Middleware (authenticate, authorize, validate Zod)"
    participant Ctrl as "Controller"
    participant Svc as "Service (loansService / accountsService / authService)"
    participant DB as "MongoDB (Session / Model / Audit / Notify)"

    U->>UI: "Kích hoạt thao tác (Mượn sách / Từ chối hàng loạt / Gửi lại hồ sơ)"
    UI->>API: "api.post(path, payload) hoặc api.patch(path, payload)"
    API->>MW: "HTTP POST/PATCH JSON (Cookie: clib_session)"
    MW->>MW: "Xác thực JWT -> Kiểm tra RBAC -> schema.safeParse()"
    alt Lỗi AUTHN / AUTHZ / Kiểm định SCHEMA ZOD
        MW-->>API: "400 / 401 / 403 JSON + correlationId"
        API-->>UI: "throw ApiError -> Hiển thị Toast lỗi"
    else PAYLOAD đầu vào hợp lệ
        MW->>Ctrl: "Chuyển tiếp req đã kiểm định"
        Ctrl->>Svc: "Gọi phương thức Service nghiệp vụ"
        Svc->>DB: "Thực thi truy vấn / Transaction + cập nhật State"
        alt Vi phạm quy tắc nghiệp vụ (BR-xx)
            Svc-->>MW: "throw AppError (409 / 400 / 403)"
            MW-->>API: "JSON lỗi { code, message, correlationId }"
            API-->>UI: "throw ApiError -> ERROR_MESSAGES_VI[code]"
        else Thành công
            Svc->>DB: "Ghi AuditEventModel + NotificationModel"
            DB-->>Svc: "Xác nhận Commit"
            Svc-->>Ctrl: "Kết quả đã làm sạch"
            Ctrl-->>API: "200 OK / 201 Created JSON { data }"
            API-->>UI: "Cập nhật State / refresh() & Toast thành công"
            UI-->>U: "Cập nhật giao diện"
        end
    end
```
**Hình 4.5:** Biểu đồ Tuần tự Giao tiếp HTTP POST/PATCH và Kiểm định Nghiệp vụ


---


##### 4.3.3.2. Các Dịch vụ Phụ trợ, Nhập/Xuất Tệp Excel và Giao tiếp Cơ sở dữ liệu


Giao tiếp giữa Application Server với MongoDB và dịch vụ xử lý tệp Excel có các đặc điểm kỹ thuật riêng biệt để tối ưu hiệu năng trong môi trường Serverless và bảo đảm an toàn dữ liệu bảng tính:


1. **Kết nối Cơ sở dữ liệu Trì hoãn Có bộ nhớ đệm (`backend/src/config/db.ts`)**:
   - Hàm `connectDB()` kiểm tra trạng thái `mongoose.connection.readyState === 1`; nếu đã kết nối thì trả về ngay mà không mở kết nối mới.
   - Khi chưa kết nối, biến toàn cục cấp Module `connectionPromise` lưu giữ `Promise` của `mongoose.connect(uri)` nhằm gộp các Request đồng thời khi khởi động lạnh trên Vercel vào chung một Connection Pool; nếu kết nối thất bại, `connectionPromise` được đặt lại `null` để cho phép thử lại ở Request kế tiếp.
2. **Giao tiếp Nhập Excel (`POST /api/v1/staff/books/import` và `POST /api/v1/staff/accounts/import`)**:
   - Client gửi `FormData` chứa tệp `.xlsx` qua `api.upload()` (không đặt thủ công `Content-Type: application/json` để Browser tự sinh `multipart/form-data; boundary=...`).
   - Middleware `uploadExcelSingle` (`middleware/upload.ts`) dùng `multer.memoryStorage()` đọc trực tiếp luồng nhị phân vào RAM (`req.file.buffer`), giới hạn tối đa `10 MB` và kiểm tra phần mở rộng `.xlsx` hoặc kiểu MIME hợp lệ.
   - Service (`catalogService.importBooksExcel` / `accountsService.importAccountsExcel`) gọi `parseFirstSheet(req.file.buffer)` dùng `EXCELJS` để trích xuất dữ liệu, chuẩn hóa Header qua `normalizeHeader()`, thực hiện Validation từng dòng, ghi dữ liệu hợp lệ vào `BookModel`/`UserModel`, ghi Audit Log vào `AuditEventModel`, và trả về JSON tóm tắt `ImportSummary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors[]`).
3. **Giao tiếp Xuất Excel (`GET /api/v1/staff/books/export` và `GET /api/v1/staff/accounts/export`)**:
   - Service truy vấn dữ liệu hiện hành (hoặc tạo tệp mẫu khi `?template=true`), gọi `buildWorkbookBuffer()` (`shared/excel.ts`) sinh `Buffer` `.xlsx`, và Controller gửi phản hồi nhị phân với Header `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` cùng `Content-Disposition: attachment; filename="..."`.
   - Phía Client, `api.download()` đọc luồng phản hồi dưới dạng `Blob`, trích xuất tên tệp từ `Content-Disposition`, tạo Object URL tạm `URL.createObjectURL(blob)` và kích hoạt tải xuống tự động trên Browser.


```mermaid
sequenceDiagram
    actor Staff as "Thủ thư / PHT / Admin"
    participant FE as "ExcelImportDialog & lib/api.ts"
    participant Upload as "uploadExcelSingle (Multer memoryStorage)"
    participant Ctrl as "accountsController / catalogController"
    participant Svc as "accountsService / catalogService"
    participant Excel as "shared/excel.ts (ExcelJS)"
    participant DB as "config/db.ts -> MongoDB"

    Note over Staff,DB: Luồng 1 - Nhập bản ghi từ tệp EXCEL (.xlsx)
    Staff->>FE: "Chọn tệp .xlsx và xác nhận nhập"
    FE->>Upload: "POST /api/v1/staff/.../import (multipart/form-data)"
    Upload->>Upload: "Kiểm định MIME/.xlsx & dung lượng <= 10MB -> req.file.buffer"
    Upload->>Ctrl: "Chuyển tiếp req.file"
    Ctrl->>Svc: "importBooksExcel / importAccountsExcel(buffer, actor)"
    Svc->>Excel: "parseFirstSheet(buffer) + normalizeHeader()"
    Excel-->>Svc: "{ headers, rows }"
    Svc->>DB: "connectDB() -> Kiểm tra trùng lặp & Thêm/Cập nhật từng dòng"
    DB-->>Svc: "Lưu kết quả & AuditEventModel"
    Svc-->>Ctrl: "ImportSummary { totalRows, createdCount, updatedCount, skippedCount, errors }"
    Ctrl-->>FE: "200 OK JSON ImportSummary"
    FE-->>Staff: "Hiển thị số dòng thành công & chi tiết lỗi"

    Note over Staff,DB: Luồng 2 - Xuất tệp EXCEL / Tải tệp mẫu (.xlsx)
    Staff->>FE: "Nhấn Xuất Excel hoặc Tải tệp mẫu"
    FE->>Ctrl: "GET /api/v1/staff/.../export?template=..."
    Ctrl->>Svc: "exportBooksExcel / exportAccountsExcel(options)"
    Svc->>DB: "Truy vấn bản ghi (nếu không phải tệp mẫu)"
    DB-->>Svc: "Bản ghi Sách / Tài khoản"
    Svc->>Excel: "buildWorkbookBuffer(sheetName, columns, rows)"
    Excel-->>Svc: "Buffer .xlsx"
    Svc-->>Ctrl: "Buffer + ghi AuditEvent"
    Ctrl-->>FE: "200 OK Binary (.xlsx) + Content-Disposition"
    FE->>FE: "res.blob() -> URL.createObjectURL() -> Tự động tải xuống"
    FE-->>Staff: "Trình duyệt tải tệp .xlsx về máy"
```
**Hình 4.6:** Biểu đồ Tuần tự Các Dịch vụ Phụ trợ, Nhập/Xuất Tệp Excel và Giao tiếp MongoDB


---


#### 4.3.4 Kiến trúc dữ liệu


Kiến trúc dữ liệu của hệ thống **Thư viện số C-Libary (C-Lib)** được thiết kế trên nền tảng Document Database **MongoDB** thông qua **Mongoose ODM**, kết hợp giữa mô hình Reference Normalization qua `ObjectId` và kỹ thuật Controlled Denormalization cho các Transaction History Snapshot. Toàn bộ dữ liệu tác nghiệp, In-App Notification và Audit Log được tổ chức thành **5 Collection cốt lõi**: `users`, `books`, `loans`, `notifications` và `auditevents`.


Các nguyên tắc thiết kế dữ liệu trọng tâm của C-Libary bao gồm:
1. **Băm PII & Sanitization**: Số CCCD 12 chữ số (`BR-04`) không lưu dạng Plaintext trong MongoDB mà được băm một chiều bằng `SHA-256` (`hashCccd()`) lưu vào Field `cccdHash` có Unique Index (`unique`), đồng thời `passwordHash` (Hash `bcryptjs` với Cost Factor `10`) và `cccdHash` luôn bị loại bỏ trước khi trả về tầng Controller/API.
2. **Tham chiếu ảnh đại diện Base64 nội tuyến**: Field `avatarRef` trong `users` lưu trực tiếp chuỗi Data URL (`data:image/jpeg;base64,...` hoặc `data:image/png;base64,...`, tối đa Payload 7.5 MB trên API tương ứng ảnh gốc ≤ 5 MB theo `BR-07`), cho phép triển khai đồng nhất trên môi trường Serverless Vercel mà không phụ thuộc Object Storage bên ngoài.
3. **Snapshot bất biến cho giao dịch mượn trả (`BR-32`)**: Collection `loans` lưu kèm `bookTitleSnapshot` và `bookLocationSnapshot` tại thời điểm gửi yêu cầu mượn (`createRequest`), đảm bảo lịch sử mượn/trả vẫn hiển thị đầy đủ tên sách và vị trí kệ ngay cả khi đầu sách được chỉnh sửa hoặc Soft Delete (`active: false`).
4. **Optimistic Concurrency Control & ACID Transaction (`BR-15`–`BR-20`, `BR-36`)**: Collection `loans` sử dụng Field `version` kết hợp lọc trạng thái tiên quyết trong `findOneAndUpdate` (ví dụ `{ _id: loanId, status: 'PENDING_BORROW' }`) để ngăn chặn xử lý trùng lặp, đồng thời `loansService.createRequest()` thực thi bên trong MongoDB Transaction (`session.withTransaction`) nhằm bảo đảm giới hạn 2 Open Loan/người và tồn kho khả dụng không âm dưới tải đồng thời.


##### 4.3.4.1 Biểu đồ lớp thực thể quan hệ


**Hình 4.7** trình bày biểu đồ lớp thực thể miền nghiệp vụ của C-Libary, thể hiện thuộc tính, kiểu dữ liệu, các Enum (`Role`, `AccountStatus`, `BookType`, `LoanStatus`, `NotificationTarget`) và bội số quan hệ giữa 5 thực thể cốt lõi.


```mermaid
classDiagram
    class User {
        +ObjectId _id
        +String legacyId
        +String name
        +String phone
        +String cccdHash
        +String passwordHash
        +Role role
        +AccountStatus status
        +Boolean isLocked
        +String className
        +Number birthYear
        +String department
        +String avatarRef
        +String rejectReason
        +Date consentAt
        +Boolean mustChangePassword
        +Date createdAt
        +Date updatedAt
    }

    class Book {
        +ObjectId _id
        +String legacyId
        +String code
        +String column
        +String title
        +BookType type
        +String location
        +Number totalCopies
        +String note
        +Boolean active
        +Date createdAt
        +Date updatedAt
    }

    class Loan {
        +ObjectId _id
        +String legacyId
        +ObjectId borrowerId
        +ObjectId bookId
        +String bookTitleSnapshot
        +String bookLocationSnapshot
        +LoanStatus status
        +Date requestedAt
        +Date borrowedAt
        +Date dueAt
        +Date returnRequestedAt
        +Date returnedAt
        +ObjectId approvedBy
        +ObjectId rejectedBy
        +ObjectId returnApprovedBy
        +ObjectId returnRejectedBy
        +String rejectReason
        +String returnRejectReason
        +Number version
        +Date createdAt
        +Date updatedAt
    }

    class Notification {
        +ObjectId _id
        +String legacyId
        +ObjectId recipientId
        +String type
        +String message
        +NotificationTarget targetResource
        +Date readAt
        +Date createdAt
        +Date updatedAt
    }

    class AuditEvent {
        +ObjectId _id
        +ObjectId actorId
        +RoleOrSystem actorRole
        +String action
        +String targetType
        +String targetId
        +Date timestamp
        +String reason
        +String correlationId
    }

    User "1" --> "0..*" Loan : "mượn (borrowerId)"
    User "0..1" --> "0..*" Loan : "duyệt hoặc từ chối (TT)"
    Book "0..1" --> "0..*" Loan : "được tham chiếu bởi (bookId)"
    User "1" --> "0..*" Notification : "nhận (recipientId)"
    User "0..1" --> "0..*" AuditEvent : "kích hoạt (actorId)"
```


**Hình 4.7:** Biểu đồ lớp thực thể quan hệ miền nghiệp vụ của C-Libary (`User`, `Book`, `Loan`, `Notification`, `AuditEvent`).


Các mối quan hệ chính trong Hình 4.7:
- **`User` ↔ `Loan`**: Một người mượn (`HSSV`, `CB`, `NV`, `GV`) có thể sở hữu `0..*` phiếu mượn thông qua `borrowerId`, nhưng tại một thời điểm chỉ tối đa 2 phiếu ở trạng thái mở (`OPEN_LOAN_STATUSES`: `PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`) theo `BR-15`. Ngoài ra, các Field `approvedBy`, `rejectedBy`, `returnApprovedBy`, `returnRejectedBy` tham chiếu tới `User` có Role Thủ thư (`TT`).
- **`Book` ↔ `Loan`**: Một đầu sách có thể xuất hiện trong `0..*` giao dịch mượn trả qua `bookId` (có thể `null` trong Schema). Nhờ `bookTitleSnapshot` và `bookLocationSnapshot`, lịch sử giao dịch độc lập với việc sửa/xóa đầu sách (`BR-32`).
- **`User` ↔ `Notification`**: Mỗi In-App Notification gắn với duy nhất 1 người nhận (`recipientId`) và điều hướng người dùng tới tài nguyên đích qua `targetResource` (`loans`, `approvals`, `account`, `history`, `books`, `none`).
- **`User` ↔ `AuditEvent`**: Mọi hành động nhạy cảm (đăng ký, phê duyệt/Mass Decline, gửi duyệt lại hồ sơ, tạo/sửa/xóa sách, nhập/xuất Excel, mượn/trả, thao tác Admin) đều sinh bản ghi bất biến gắn `actorId` (hoặc `null` nếu Actor là `SYSTEM`) và `actorRole`.


---


### 4.4 Thiết kế hệ thống


Mục `4.4` đặc tả chi tiết thiết kế cơ sở dữ liệu tác nghiệp (`4.4.1`) và mô hình truy vấn báo cáo, tổng hợp tồn kho thời gian thực cùng Audit Log (`4.4.2`) của hệ thống C-Libary trên MongoDB.


#### 4.4.1 Thiết kế cơ sở dữ liệu


##### 4.4.1.1 Thiết kế cơ sở dữ liệu tác nghiệp


Cơ sở dữ liệu tác nghiệp của C-Libary phục vụ trực tiếp các nghiệp vụ đọc/ghi có tính nhất quán cao: đăng ký và phê duyệt thành viên (`BR-01`–`BR-14`), quản lý danh mục sách (`BR-28`–`BR-32`) và vòng đời mượn trả (`BR-15`–`BR-27`). Trong MongoDB, Mongoose tự động ánh xạ tên Model sang tên Collection dạng chữ thường số nhiều (`User` → `users`, `Book` → `books`, `Loan` → `loans`, `Notification` → `notifications`, `AuditEvent` → `auditevents`).


###### 4.4.1.1.1 Biểu đồ quan hệ


**Hình 4.8** mô tả biểu đồ thực thể quan hệ vật lý (Collection MongoDB) cho cơ sở dữ liệu tác nghiệp và các Collection liên kết trong cùng MongoDB Cluster.


```mermaid
erDiagram
    users ||--o{ loans : "borrowerId"
    users |o--o{ loans : "approvedBy / rejectedBy"
    users |o--o{ loans : "returnApprovedBy / returnRejectedBy"
    books |o--o{ loans : "bookId"
    users ||--o{ notifications : "recipientId"
    users |o--o{ auditevents : "actorId"

    users {
        ObjectId _id PK
        string legacyId
        string name
        string phone UK
        string cccdHash UK
        string passwordHash
        string role
        string status
        boolean isLocked
        string className
        number birthYear
        string department
        string avatarRef
        string rejectReason
        Date consentAt
        boolean mustChangePassword
        Date createdAt
        Date updatedAt
    }

    books {
        ObjectId _id PK
        string legacyId
        string code
        string column
        string title
        string type
        string location
        number totalCopies
        string note
        boolean active
        Date createdAt
        Date updatedAt
    }

    loans {
        ObjectId _id PK
        string legacyId
        ObjectId borrowerId FK
        ObjectId bookId FK
        string bookTitleSnapshot
        string bookLocationSnapshot
        string status
        Date requestedAt
        Date borrowedAt
        Date dueAt
        Date returnRequestedAt
        Date returnedAt
        ObjectId approvedBy FK
        ObjectId rejectedBy FK
        ObjectId returnApprovedBy FK
        ObjectId returnRejectedBy FK
        string rejectReason
        string returnRejectReason
        number version
        Date createdAt
        Date updatedAt
    }

    notifications {
        ObjectId _id PK
        string legacyId
        ObjectId recipientId FK
        string type
        string message
        string targetResource
        Date readAt
        Date createdAt
        Date updatedAt
    }

    auditevents {
        ObjectId _id PK
        ObjectId actorId FK
        string actorRole
        string action
        string targetType
        string targetId
        Date timestamp
        string reason
        string correlationId
    }
```


**Hình 4.8:** Biểu đồ quan hệ cơ sở dữ liệu tác nghiệp MongoDB của C-Libary.


###### 4.4.1.1.2 Thiết kế chi tiết bảng


###### 4.4.1.1.2.1 Ghi chú


Các bảng đặc tả Collection trong mục `4.4.1.1.2` và `4.4.2.3` sử dụng quy ước ký hiệu chuẩn hóa như sau:


| Ký hiệu trường | Ý nghĩa trong Schema MongoDB / Mongoose |
| :--- | :--- |
| ***`field_name`*** (Đậm nghiêng) | Primary Key (`_id` kiểu `ObjectId`, tự động tạo và đánh Unique Index bởi MongoDB) |
| **`field_name`** (Đậm) | Field có ràng buộc Unique (`unique: true`) hoặc Index (`index: true` / Compound Index) |
| `field_name` (Thường) | Field tiêu chuẩn không đánh Index riêng |


###### 4.4.1.1.2.2 Bảng `users` (`UserModel` — `backend/src/modules/accounts/user.model.ts`)


Collection `users` lưu trữ toàn bộ tài khoản người mượn (`HSSV`, `CB`, `NV`, `GV`) và nhân sự nội bộ (`TT`, `PHT`, `AD`), hỗ trợ quy trình Bulk Review / Mass Decline của `PHT` (`BR-11`, `BR-12`), lưu lý do từ chối (`rejectReason`) và cho phép người mượn bị từ chối cập nhật ảnh chân dung (`avatarRef`) để thực hiện Resubmission (`BR-14`).


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | Không | `ObjectId()` (Primary Key tự động sinh) |
| **`legacyId`** | `String` | Có | `undefined` (Sparse Index) |
| `name` | `String` | Không | `N/A` (`required: true, trim: true`) |
| **`phone`** | `String` | Không | `N/A` (`required: true, unique: true, trim: true`, 10 số theo `BR-05`) |
| **`cccdHash`** | `String` | Không | `N/A` (`required: true, unique: true`, SHA-256 hex 64 ký tự từ CCCD 12 số `BR-04`) |
| `passwordHash` | `String` | Không | `N/A` (`required: true`, BcryptJS Hash) |
| `role` | `String` (`Enum: 'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD'`) | Không | `N/A` (`required: true`) |
| **`status`** | `String` (`Enum: 'PENDING' \| 'APPROVED' \| 'REJECTED'`) | Không | `'PENDING'` (`index: true`) |
| **`isLocked`** | `Boolean` | Không | `false` (`index: true`) |
| `className` | `String` | Có | `undefined` (`trim: true`, bắt buộc với `HSSV` theo `BR-02`) |
| `birthYear` | `Number` | Có | `undefined` (bắt buộc 4 chữ số với `HSSV` theo `BR-02`) |
| `department` | `String` | Có | `undefined` (`trim: true`, bắt buộc với `CB`/`NV`/`GV` theo `BR-03`) |
| `avatarRef` | `String` | Có | `null` (Data URL `data:image/jpeg\|png;base64,...`, `BR-07` & `BR-14`) |
| `rejectReason` | `String` | Có | `undefined` (`trim: true`, tối thiểu 10 ký tự khi từ chối `BR-12`, xóa khi Resubmission `BR-14`) |
| `consentAt` | `Date` | Không | `() => new Date()` (`required: true`) |
| `mustChangePassword` | `Boolean` | Không | `false` (`true` khi Admin tạo mới hoặc đặt lại mật khẩu, hoặc nhập Excel không kèm mật khẩu) |
| `createdAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |
| `updatedAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |


*Các Index trên `users`*:
- `_id_`: Unique Primary Index.
- `phone_1`: Unique Index.
- `cccdHash_1`: Unique Index.
- `legacyId_1`: Sparse Index (hỗ trợ đối chiếu ID cũ khi nhập Excel).
- `status_1`: Single-Field Index (tối ưu truy vấn hàng đợi duyệt của `PHT`).
- `isLocked_1`: Single-Field Index (tối ưu lọc tài khoản hoạt động / gửi Notification tới `PHT`).


###### 4.4.1.1.2.3 Bảng `books` (`BookModel` — `backend/src/modules/catalog/book.model.ts`)


Collection `books` lưu trữ danh mục sách chuẩn hóa của thư viện theo Schema `code`, `column`, `title`, `type`, `totalCopies`, `note`, `active` (`BR-28`–`BR-32`), phục vụ tra cứu, quản lý tồn kho và nhập/xuất Excel.


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | Không | `ObjectId()` (Primary Key tự động sinh) |
| **`legacyId`** | `String` | Có | `undefined` (Sparse Index) |
| **`code`** | `String` | Không | `N/A` (`required: true, trim: true, index: true`, duy nhất trên tập `active: true`) |
| **`column`** | `String` | Không | `N/A` (`required: true, trim: true, index: true`, mã cột/kệ sách) |
| **`title`** | `String` | Không | `N/A` (`required: true, trim: true, index: true`, tên đầu sách) |
| **`type`** | `String` (`Enum: 'TEXTBOOK' \| 'REFERENCE' \| 'NOVEL' \| 'OTHER'`) | Không | `N/A` (`required: true, index: true`) |
| `location` | `String` | Không | `''` (`trim: true`, đồng bộ với `column` để tương thích ngược) |
| `totalCopies` | `Number` | Không | `N/A` (`required: true, min: 0`, không được nhỏ hơn số Open Loan `BR-30`) |
| `note` | `String` | Không | `''` (`trim: true`, ghi chú đầu sách) |
| **`active`** | `Boolean` | Không | `true` (`index: true`, đặt `false` khi Soft Delete đầu sách không còn Open Loan `BR-32`) |
| `createdAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |
| `updatedAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |


*Các Index trên `books`*:
- `_id_`: Unique Primary Index.
- `legacyId_1`: Sparse Index.
- `code_1`, `column_1`, `title_1`, `type_1`, `active_1`: Single-Field Index phục vụ tìm kiếm Regex đa trường trong `catalogService.listBooks()` và kiểm tra trùng mã sách đang hoạt động.


###### 4.4.1.1.2.4 Bảng `loans` (`LoanModel` — `backend/src/modules/loans/loan.model.ts`)


Collection `loans` theo dõi toàn bộ vòng đời mượn trả gồm 6 trạng thái (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, `RETURNED`, `BORROW_REJECTED`, `CANCELLED`), trong đó 3 trạng thái đầu tạo thành hằng số `OPEN_LOAN_STATUSES` dùng để tính giữ chỗ và `availableCopies` (`BR-19`).


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | Không | `ObjectId()` (Primary Key tự động sinh) |
| **`legacyId`** | `String` | Có | `undefined` (Sparse Index) |
| **`borrowerId`** | `ObjectId` (Tham chiếu `User`) | Không | `N/A` (`required: true`, trường dẫn của Compound Index `{ borrowerId: 1, status: 1 }`) |
| **`bookId`** | `ObjectId` (Tham chiếu `Book`) | Có | `null` (trường dẫn của Compound Index `{ bookId: 1, status: 1 }`) |
| `bookTitleSnapshot` | `String` | Không | `N/A` (`required: true`, Snapshot tên sách theo `BR-32`) |
| `bookLocationSnapshot` | `String` | Không | `N/A` (`required: true`, Snapshot vị trí sách theo `BR-32`) |
| **`status`** | `String` (`Enum: 'PENDING_BORROW' \| 'BORROWED' \| 'PENDING_RETURN' \| 'RETURNED' \| 'BORROW_REJECTED' \| 'CANCELLED'`) | Không | `'PENDING_BORROW'` (`required: true`, tham gia 3 Compound Index) |
| **`requestedAt`** | `Date` | Không | `() => new Date()` (`required: true`, thành phần của Compound Index `{ status: 1, requestedAt: -1 }`) |
| `borrowedAt` | `Date` | Có | `null` (được gán khi Thủ thư gọi `approveBorrow`) |
| `dueAt` | `Date` | Có | `null` (`computeDueDate(now)`: +7 ngày và tự dời Thứ 7/CN sang Thứ 2, `BR-17`) |
| `returnRequestedAt` | `Date` | Có | `null` (được gán khi người mượn gọi `requestReturn`) |
| `returnedAt` | `Date` | Có | `null` (được gán khi Thủ thư gọi `approveReturn`, `BR-23`) |
| `approvedBy` | `ObjectId` (Tham chiếu `User`) | Có | `undefined` (ID Thủ thư duyệt mượn) |
| `rejectedBy` | `ObjectId` (Tham chiếu `User`) | Có | `undefined` (ID Thủ thư từ chối mượn) |
| `returnApprovedBy` | `ObjectId` (Tham chiếu `User`) | Có | `undefined` (ID Thủ thư duyệt trả) |
| `returnRejectedBy` | `ObjectId` (Tham chiếu `User`) | Có | `undefined` (ID Thủ thư từ chối trả) |
| `rejectReason` | `String` | Có | `undefined` (lý do từ chối mượn) |
| `returnRejectReason` | `String` | Có | `undefined` (lý do từ chối trả) |
| `version` | `Number` | Không | `0` (`required: true`, tăng `$inc: { version: 1 }` sau mỗi chuyển đổi trạng thái) |
| `createdAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |
| `updatedAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |


*Các Index trên `loans`*:
- `{ borrowerId: 1, status: 1 }`: Tối ưu kiểm tra giới hạn 2 Open Loan (`BR-15`), kiểm tra quá hạn (`BR-21`), kiểm tra mượn trùng đầu sách (`BR-16`) và tải lịch sử của người mượn.
- `{ status: 1, requestedAt: -1 }`: Tối ưu hàng đợi phê duyệt mượn/trả của Thủ thư (`listForStaff`).
- `{ bookId: 1, status: 1 }`: Tối ưu **Aggregation Pipeline** tính `openLoans` và `availableCopies` cho danh mục sách (`catalogService.listBooks`, `catalogService.exportBooksExcel`) và kiểm tra ràng buộc `BR-30`, `BR-32`.


---


#### 4.4.2 Thiết kế cơ sở dữ liệu phân tích, báo cáo và kiểm toán


Thay vì tách một Data Warehouse phân tích riêng biệt, C-Libary thực hiện phân tích, báo cáo Dashboard và kiểm toán bằng **Real-Time Analytical Projection** thông qua **MongoDB Aggregation Pipeline**, **Cursor Pagination**, cùng hai Collection chuyên biệt là `notifications` và `auditevents`. Thiết kế này bảo đảm số liệu `availableCopies`, danh sách hồ sơ chờ duyệt, cảnh báo quá hạn và Audit Log (`BR-35`) luôn đồng bộ tức thì với Transaction tác nghiệp mà không có độ trễ ETL.


##### 4.4.2.1 Biểu đồ quan hệ báo cáo và kiểm toán


**Hình 4.9** minh họa mối liên kết giữa các Collection tác nghiệp (`users`, `books`, `loans`), các Collection hỗ trợ Notification/Audit (`notifications`, `auditevents`) và các Projection dẫn xuất phục vụ Dashboard, xuất Excel và trang kiểm toán.


```mermaid
erDiagram
    books ||--o{ BookAvailabilityProjection : "chiếu tồn kho thời gian thực"
    loans }o--|| BookAvailabilityProjection : "tổng hợp OPEN_LOAN_STATUSES"
    users ||--o{ notifications : "nhận thông báo"
    users |o--o{ auditevents : "actorId ghi nhận hành động"
    books |o--o{ auditevents : "targetType Book"
    loans |o--o{ auditevents : "targetType Loan"
    users |o--o{ BulkReviewResult : "lô bulk-review"
    books |o--o{ ImportSummary : "importBooksExcel"
    users |o--o{ ImportSummary : "importAccountsExcel"

    notifications {
        ObjectId _id PK
        ObjectId recipientId FK
        string type
        string message
        string targetResource
        Date readAt
        Date createdAt
    }

    auditevents {
        ObjectId _id PK
        ObjectId actorId FK
        string actorRole
        string action
        string targetType
        string targetId
        Date timestamp
        string reason
        string correlationId
    }

    BookAvailabilityProjection {
        ObjectId _id
        string code
        string column
        string title
        number totalCopies
        number openLoans
        number availableCopies
    }

    ImportSummary {
        number totalRows
        number createdCount
        number updatedCount
        number skippedCount
        array errors
    }

    BulkReviewResult {
        number updatedCount
        number skippedCount
        array updatedIds
    }
```


**Hình 4.9:** Biểu đồ quan hệ báo cáo, thông báo, kiểm toán và tổng hợp phân tích thời gian thực.


##### 4.4.2.2 Đặc tả truy vấn và tổng hợp dữ liệu


Các bảng đặc tả dưới đây trình bày chi tiết các truy vấn và **Aggregation Pipeline** trọng yếu đang vận hành trong `accountsService`, `auditService`, `catalogService` và `loansService`, cũng như các Projection thống kê trên Dashboard theo Role (`BR-33`).


###### 4.4.2.2.1 Truy vấn thống kê cho PHT và Admin


**1. Danh sách và thống kê phân bổ tài khoản theo trạng thái và Role (`accountsService.listForReview` & Dashboard `PHT`/`AD`)**


| Thành phần | Đặc tả |
| :--- | :--- |
| **Tham số** | `status?: AccountStatus` (`PENDING` \| `APPROVED` \| `REJECTED`), `limit: number = 50` (tối đa `500`), `cursor?: string` (`ObjectId` của Record cuối trang trước) |
| **Mô tả kết quả** | Truy vấn danh sách tài khoản (đã loại bỏ `passwordHash` và `cccdHash`) theo thứ tự mới nhất (`createdAt: -1, _id: -1`) hoặc tổng hợp số lượng tài khoản theo `status`, `role` và `isLocked` cho Dashboard `PHT` (`UC-03`, `UC-11`) và `AD` (`UC-16`). |
| **Truy vấn** | `// 1a. Cursor Pagination Query in accountsService.listForReview:`<br/>`UserModel.find(status ? { status, _id: { $lt: cursor } } : {}).select('-passwordHash -cccdHash').sort({ createdAt: -1, _id: -1 }).limit(limit + 1).lean()`<br/><br/>`// 1b. Aggregation Pipeline summarizing distribution by status/role/isLocked (PHT/AD Dashboard):`<br/>`UserModel.aggregate([{ $group: { _id: { role: '$role', status: '$status', isLocked: '$isLocked' }, total: { $sum: 1 } } }, { $sort: { '_id.status': 1, '_id.role': 1 } }])` |
| **Kết quả mẫu** | Xem bảng kết quả mẫu bên dưới (dữ liệu từ `scripts/seed.ts`): |


| `_id.role` | `_id.status` | `_id.isLocked` | `total` |
| :--- | :--- | :--- | :--- |
| `AD` | `APPROVED` | `false` | `1` |
| `PHT` | `APPROVED` | `false` | `1` |
| `TT` | `APPROVED` | `false` | `1` |
| `HSSV` | `APPROVED` | `false` | `1` |
| `GV` | `APPROVED` | `false` | `1` |
| `CB` | `PENDING` | `false` | `1` |
| `NV` | `REJECTED` | `false` | `1` |


**2. Truy vấn nhật ký kiểm toán bất biến cho Admin (`auditService.list` — `UC-15`, `BR-35`)**


| Thành phần | Đặc tả |
| :--- | :--- |
| **Tham số** | `limit: number = 50` (API giới hạn tối đa `100`), `cursor?: string` (`_id` cuối của trang trước) |
| **Mô tả kết quả** | Trả về danh sách `AuditEvent` sắp xếp giảm dần theo thời gian thực thi (`timestamp: -1, _id: -1`) kèm `nextCursor` để tải tiếp tránh trùng lặp Record khi có Log mới chèn vào. |
| **Truy vấn** | `AuditEventModel.find(cursor ? { _id: { $lt: cursor } } : {}).sort({ timestamp: -1, _id: -1 }).limit(limit + 1).lean()` |
| **Kết quả mẫu** | Xem bảng kết quả mẫu bên dưới: |


| `_id` | `actorRole` | `action` | `targetType` | `targetId` | `reason` | `timestamp` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `67a1...02` | `AD` | `DEV_SEED` | `System` | `seed` | `null` | `2026-12-05T09:00:00.000Z` |
| `67a1...01` | `PHT` | `ACCOUNT_REJECTED` | `User` | `67a0...99` | `Ảnh thẻ CCCD bị mờ, vui lòng cập nhật lại.` | `2026-12-02T09:00:00.000Z` |


###### 4.4.2.2.2 Truy vấn tác nghiệp và tồn kho cho Thủ thư và Người mượn


**1. Aggregation Pipeline tính số phiếu đang mở và bản sao khả dụng (`catalogService.listBooks` & `catalogService.exportBooksExcel` — `BR-18`, `BR-19`)**


| Thành phần | Đặc tả |
| :--- | :--- |
| **Tham số** | `search?: string` (Regex không phân biệt hoa thường trên `title`, `code`, `column`, `location`, `note`), `activeOnly?: boolean`, `limit: number = 50`, `cursor?: string` |
| **Mô tả kết quả** | Lấy danh sách đầu sách từ `BookModel`, sau đó chạy `LoanModel.aggregate` nhóm theo `bookId` chỉ tính các giao dịch có `status` thuộc `OPEN_LOAN_STATUSES` (`['PENDING_BORROW', 'BORROWED', 'PENDING_RETURN']`) để tính `availableCopies = Math.max(0, b.totalCopies - openLoans)`. |
| **Truy vấn** | `LoanModel.aggregate([ { $match: { bookId: { $in: bookIds }, status: { $in: ['PENDING_BORROW', 'BORROWED', 'PENDING_RETURN'] } } }, { $group: { _id: '$bookId', count: { $sum: 1 } } } ])` |
| **Kết quả mẫu** | Xem bảng kết quả mẫu khi đối chiếu với dữ liệu `scripts/seed.ts`: |


| `code` | `column` | `title` | `totalCopies` | `openLoans` (Tổng hợp) | `availableCopies` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GT-001` | `Cột A1` | `Giải tích 12` | `5` | `1` (`l-1`: `PENDING_BORROW`) | `4` |
| `TK-001` | `Cột B2` | `Lập trình TypeScript hiện đại` | `3` | `1` (`l-2`: `PENDING_BORROW`) | `2` |
| `GT-002` | `Cột B1` | `Cấu trúc dữ liệu và giải thuật` | `4` | `1` (`l-3`: `BORROWED`) | `3` |
| `TT-001` | `Cột C3` | `Nhà giả kim` | `2` | `1` (`l-4`: `PENDING_RETURN`) | `1` |
| `TK-002` | `Cột B4` | `Thiết kế hệ thống phân tán` | `2` | `0` (`l-5`: `RETURNED` không tính mở) | `2` |


**2. Truy vấn theo dõi trạng thái mượn và phát hiện quá hạn (`loansService.listForStaff` & `loansService.createRequest` — `BR-21`, `BR-25`, `BR-26`)**


| Thành phần | Đặc tả |
| :--- | :--- |
| **Tham số** | `status?: LoanStatus`, `limit: number = 50`, `cursor?: string`; đối với kiểm tra quá hạn sử dụng mốc thời gian `now = new Date()`. |
| **Mô tả kết quả** | Truy vấn danh sách giao dịch mượn/trả phục vụ hàng đợi Thủ thư hoặc kiểm tra điều kiện chặn mượn mới khi người mượn có giao dịch `BORROWED` với `dueAt < now` (`OVERDUE_LOAN_BLOCKS_BORROWING`). |
| **Truy vấn** | `// 2a. Staff Loan Queue Query (loansService.listForStaff):`<br/>`LoanModel.find(status ? { status, _id: { $lt: cursor } } : {}).sort({ requestedAt: -1, _id: -1 }).limit(limit + 1).lean()`<br/><br/>`// 2b. Open Overdue Loan Check Query (BR-21, BR-25):`<br/>`LoanModel.find({ status: { $in: ['BORROWED', 'PENDING_RETURN'] }, dueAt: { $lt: new Date() } }).sort({ dueAt: 1 }).lean()` |
| **Kết quả mẫu** | Xem bảng kết quả mẫu bên dưới: |


| `legacyId` | `bookTitleSnapshot` | `status` | `borrowedAt` | `dueAt` | Trạng thái quá hạn (`BR-25`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `l-3` | `Cấu trúc dữ liệu và giải thuật` | `BORROWED` | `T - 3 ngày` | `T + 4 ngày` | Đúng hạn (`dueAt >= now`) |
| `l-4` | `Nhà giả kim` | `PENDING_RETURN` | `T - 10 ngày` | `T - 2 ngày` | Quá hạn trả 2 ngày (`dueAt < now`) |


---


##### 4.4.2.3 Thiết kế chi tiết Collection báo cáo, thông báo và kiểm toán


###### 4.4.2.3.1 Bảng `notifications` (`NotificationModel` — `backend/src/modules/notifications/notification.model.ts`)


Collection `notifications` lưu trữ In-App Notification (`BR-13`) gửi đến từng người dùng khi có sự kiện duyệt/từ chối tài khoản, Resubmission hồ sơ bị từ chối hoặc duyệt/từ chối mượn/trả sách.


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | Không | `ObjectId()` (Primary Key tự động sinh) |
| **`legacyId`** | `String` | Có | `undefined` (Sparse Index) |
| **`recipientId`** | `ObjectId` (Tham chiếu `User`) | Không | `N/A` (`required: true`, trường dẫn của Compound Index `{ recipientId: 1, createdAt: -1 }`) |
| `type` | `String` | Không | `N/A` (`required: true`, ví dụ `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, `ACCOUNT_RESUBMITTED`, `LOAN_APPROVED`, `LOAN_REJECTED`, `LOAN_RETURN_APPROVED`, `LOAN_RETURN_REJECTED`) |
| `message` | `String` | Không | `N/A` (`required: true`, nội dung hiển thị tiếng Việt, kèm lý do khi bị từ chối theo `BR-13`) |
| `targetResource` | `String` (`Enum: 'loans' \| 'approvals' \| 'account' \| 'history' \| 'books' \| 'none'`) | Không | `'none'` (điều hướng ngữ cảnh khi nhấp vào thông báo) |
| `readAt` | `Date` | Có | `null` (cập nhật thành `new Date()` qua `notificationService.markRead()`) |
| **`createdAt`** | `Date` | Không | `Date.now()` (`timestamps: true`, tham gia Index `{ recipientId: 1, createdAt: -1 }`) |
| `updatedAt` | `Date` | Không | `Date.now()` (`timestamps: true`) |


###### 4.4.2.3.2 Bảng `auditevents` (`AuditEventModel` — `backend/src/modules/audit/audit.model.ts`)


Collection `auditevents` là Append-Only Audit Log, ghi nhận đầy đủ 5 yếu tố theo `BR-35`: ai (`actorId`, `actorRole`), hành động (`action`), đối tượng (`targetType`, `targetId`), thời điểm (`timestamp`) và lý do (`reason`).


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | Không | `ObjectId()` (Primary Key tự động sinh) |
| **`actorId`** | `ObjectId` (Tham chiếu `User`) | Có | `null` (tham gia Compound Index `{ actorId: 1, timestamp: -1 }`) |
| `actorRole` | `String` (`Enum: 'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD' \| 'SYSTEM'`) | Không | `N/A` (`required: true`) |
| `action` | `String` | Không | `N/A` (`required: true`, ví dụ `USER_REGISTER`, `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, `ACCOUNT_RESUBMITTED`, `BOOK_CREATED`, `BOOKS_IMPORTED`, `ACCOUNTS_IMPORTED`, `LOAN_REQUESTED`, `LOAN_APPROVED`, `ADMIN_CREATE_USER`) |
| **`targetType`** | `String` | Không | `N/A` (`required: true`, ví dụ `'User'`, `'Book'`, `'Loan'`, `'System'`; tham gia Index `{ targetType: 1, targetId: 1 }`) |
| **`targetId`** | `String` | Không | `N/A` (`required: true`, ID đối tượng hoặc chuỗi tổng hợp như `total:15`, `count:20`) |
| **`timestamp`** | `Date` | Không | `() => new Date()` (`required: true`, Index `{ timestamp: -1 }`) |
| `reason` | `String` | Có | `undefined` (lý do từ chối hoặc tóm tắt kết quả nhập Excel) |
| `correlationId` | `String` | Có | `undefined` (Correlation ID truy vết HTTP Request nếu có) |


###### 4.4.2.3.3 Schema báo cáo dẫn xuất và tổng hợp


Các cấu trúc sau không lưu thành Collection riêng mà được tính toán động bởi tầng Service để trả về cho Client trong các nghiệp vụ tồn kho, nhập Excel hàng loạt (`shared/excel.ts`) và Bulk Review tài khoản (`accountsService.bulkReviewAccounts`).


**1. `BookAvailabilityProjection` (DTO trả về từ `catalogService.listBooks`)**


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | Không | Sao chép từ `BookModel._id` |
| `code` | `String` | Không | `b.code \|\| b.legacyId \|\| String(b._id).slice(-6).toUpperCase()` |
| `column` | `String` | Không | `b.column \|\| b.location \|\| ''` |
| `title` | `String` | Không | Sao chép từ `BookModel.title` |
| `type` | `BookType` | Không | Sao chép từ `BookModel.type` |
| `totalCopies` | `Number` | Không | Sao chép từ `BookModel.totalCopies` |
| `availableCopies` | `Number` | Không | `Math.max(0, b.totalCopies - openLoans)` (tính từ `LoanModel.aggregate`) |
| `note` | `String` | Không | `b.note ?? ''` |
| `active` | `Boolean` | Không | `true` / `false` |


**2. `ImportSummary` & `ImportRowError` (DTO trả về từ `importBooksExcel` và `importAccountsExcel`)**


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| `totalRows` | `Number` | Không | Tổng số dòng dữ liệu đọc được từ Worksheet đầu tiên của `.xlsx` |
| `createdCount` | `Number` | Không | `0` (số Record tạo mới thành công) |
| `updatedCount` | `Number` | Không | `0` (số Record khớp ID/`code`/`phone`/`cccdHash` được cập nhật) |
| `skippedCount` | `Number` | Không | `0` (số dòng bỏ qua do vi phạm định dạng, `BR-04`, `BR-05`, `BR-30`, v.v.) |
| `errors` | `Array<ImportRowError>` | Không | `[]` (mỗi phần tử gồm `{ row: Number, message: String }`) |


**3. `BulkReviewResult` (DTO trả về từ `accountsService.bulkReviewAccounts`)**


| Cột | Kiểu dữ liệu | Cho phép NULL? | Mặc định |
| :--- | :--- | :--- | :--- |
| `updatedCount` | `Number` | Không | Số tài khoản khớp điều kiện (`status: 'PENDING'` và `role` thuộc `HSSV \| CB \| NV \| GV`) đã cập nhật |
| `skippedCount` | `Number` | Không | `uniqueIds.length - matchedIds.length` (số ID không hợp lệ hoặc không còn ở trạng thái `PENDING`) |
| `updatedIds` | `Array<String>` | Không | `[]` (danh sách `String(_id)` các tài khoản đã được phê duyệt/từ chối thành công) |


---


### 4.5 Kịch bản vận hành


#### 4.5.1 Vận hành phía Client


##### 4.5.1.1 Kịch bản yêu cầu HTTP GET / POST / PATCH


Phía Client sử dụng kiến trúc **Single-Page Application (React 18 + Vite)** với State Provider tập trung tại `StoreProvider` (`frontend/src/store/store.tsx`) và tầng truyền tải chuẩn hóa `api` (`frontend/src/lib/api.ts`). Mọi Request tới Backend đều tự động đính kèm JWT Cookie `clib_session` (`credentials: 'include'`), ánh xạ DTO thô (`Backend*Dto`) sang UI Model qua `mappers.ts`, và kích hoạt đồng bộ lại State (`loadForUser(meUser)`) sau mỗi Mutation thành công qua `runMutation()`.


```mermaid
sequenceDiagram
    actor User as "Người dùng (Browser)"
    participant View as "React Page Component"
    participant Store as "StoreProvider (store.tsx)"
    participant API as "api Client (api.ts)"
    participant Mapper as "DTO Mapper (mappers.ts)"
    participant Server as "Express 5 Backend (/api/v1)"

    Note over View,Server: "Luồng 1: Tải dữ liệu phiên làm việc (HTTP GET)"
    User->>View: "Mở ứng dụng / làm mới trang"
    View->>Store: "useEffect -> refresh()"
    Store->>API: "api.get('/auth/me')"
    API->>Server: "GET /api/v1/auth/me (Cookie: clib_session)"
    Server-->>API: "200 OK { data: BackendUserDto }"
    API-->>Store: "BackendUserDto"
    Store->>Mapper: "mapUser(dto)"
    Mapper-->>Store: "User (UI Model)"
    Store->>API: "Promise.all([books, notifications, loans, accounts, audit])"
    API->>Server: "GET /api/v1/books, /notifications, /loans/me..."
    Server-->>API: "200 OK { data: [...], nextCursor }"
    API-->>Store: "Mảng DTO"
    Store->>Mapper: "mapBook / mapLoan / mapNotification / mapAudit"
    Mapper-->>Store: "State chuẩn hóa"
    Store-->>View: "Cập nhật State & kết xuất giao diện"

    Note over View,Server: "Luồng 2: Gửi thao tác ghi (HTTP POST / PATCH)"
    User->>View: "Nhấn Mượn sách / Duyệt / Lưu chỉnh sửa"
    View->>Store: "Gọi Action (vd: createLoanRequest / approveLoan)"
    Store->>Store: "Kiểm tra busyRef.current chống bấm trùng"
    Store->>API: "api.post('/loans', { bookId }) hoặc api.patch(...)"
    API->>Server: "POST /api/v1/loans (JSON + Cookie)"
    alt "Thành công (2xx)"
        Server-->>API: "201 Created / 200 OK { data }"
        API-->>Store: "Response thành công"
        Store->>Store: "loadForUser(meUser) đồng bộ State mới nhất"
        Store-->>View: "return { ok: true } -> Toast thông báo thành công"
    else "Lỗi nghiệp vụ / xác thực (4xx / 5xx)"
        Server-->>API: "4xx/5xx { error: { code, message, correlationId } }"
        API->>API: "Ánh xạ ERROR_MESSAGES_VI[code] -> throw ApiError"
        API-->>Store: "Catch ApiError -> toErrorMessage(err)"
        Store-->>View: "return { ok: false, error } -> Hiển thị Banner lỗi"
    end
```


**Hình 4.10:** Biểu đồ tuần tự kịch bản yêu cầu HTTP GET / POST / PATCH phía Client.


##### 4.5.1.2 Kịch bản nghiệp vụ đặc thù phía Client (Nhập/xuất Excel và gửi duyệt lại tài khoản)


Kịch bản dưới đây mô tả hai luồng nghiệp vụ đặc thù ở phía Client:
1. **Nhập/xuất Excel qua `ExcelImportDialog`** (`frontend/src/components/ExcelImportDialog.tsx`): Tự động phân nhánh Dual-Mode theo `APP_MODE` (`'live'` gọi `api.download`/`api.upload` với `multipart/form-data`, còn `'demo'` xử lý trực tiếp trên trình duyệt bằng `read-excel-file` và `write-excel-file` trong `lib/excel.ts` và lưu `localStorage`), sau đó hiển thị bảng tóm tắt `ImportSummary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors[]`).
2. **Gửi duyệt lại tài khoản (`BR-14`)**: Người mượn có trạng thái `REJECTED` (`Bị từ chối`) mở `ProfilePage`, chọn ảnh chân dung JPG/PNG mới (Validation kích thước ≤ 5 MB qua `validateImage()` và mã hóa Base64 qua `readAsDataURL()`), chỉnh sửa SĐT/CCCD/Lớp/Khoa nếu cần, rồi gọi `resubmitAccount()` gửi `PATCH /api/v1/me/profile` kèm `resubmit: true`.


```mermaid
sequenceDiagram
    actor Actor as "Thủ thư / PHT / Người mượn"
    participant Dialog as "ExcelImportDialog / ProfilePage"
    participant Valid as "validation.ts"
    participant Store as "StoreProvider (store.tsx)"
    participant ExcelClient as "lib/excel.ts (Demo Mode)"
    participant API as "api.ts (Live Mode)"
    participant Server as "Express 5 Backend"

    Note over Actor,Server: "Kịch bản A: Tải mẫu và Nhập tệp Excel (.xlsx)"
    Actor->>Dialog: "Nhấn Tải file mẫu (.xlsx)"
    Dialog->>Store: "exportBooksExcel({ template: true }) / exportAccountsExcel"
    alt "APP_MODE === 'live'"
        Store->>API: "api.download('/staff/books/export?template=true')"
        API->>Server: "GET /api/v1/staff/books/export?template=true"
        Server-->>API: "Binary .xlsx (ExcelJS Buffer)"
        API-->>Dialog: "Kích hoạt tải xuống Blob -> Toast OK"
    else "APP_MODE === 'demo'"
        Store->>ExcelClient: "exportBooksExcelDemo(books, available, true)"
        ExcelClient-->>Dialog: "write-excel-file tải xuống .xlsx"
    end

    Actor->>Dialog: "Chọn tệp .xlsx và nhấn Nhập dữ liệu"
    Dialog->>Store: "importBooksExcel(file) / importAccountsExcel(file)"
    alt "APP_MODE === 'live'"
        Store->>API: "api.upload('/staff/books/import', FormData)"
        API->>Server: "POST multipart/form-data (Multer + ExcelJS)"
        Server-->>API: "200 OK { data: ImportSummary }"
        API-->>Store: "loadForUser(meUser) -> return { ok: true, summary }"
    else "APP_MODE === 'demo'"
        Store->>ExcelClient: "importBooksExcelDemo(file, state.books, openCount)"
        ExcelClient-->>Store: "Cập nhật State + Log + LocalStorage -> summary"
    end
    Store-->>Dialog: "Hiển thị createdCount, updatedCount, skippedCount, errors[]"

    Note over Actor,Server: "Kịch bản B: Người mượn bị từ chối gửi lại hồ sơ (BR-14)"
    Actor->>Dialog: "Chọn ảnh JPG/PNG mới trên ProfilePage"
    Dialog->>Valid: "validateImage(file) && readAsDataURL(file)"
    Valid-->>Dialog: "Data URL Base64 (<= 5 MB)"
    Actor->>Dialog: "Cập nhật thông tin và nhấn Gửi duyệt lại"
    Dialog->>Store: "resubmitAccount(userId, { avatar, phone, cccd, ... })"
    Store->>API: "api.patch('/me/profile', { avatarRef, ..., resubmit: true })"
    API->>Server: "PATCH /api/v1/me/profile"
    Server-->>API: "200 OK { data: User (status='Pending', rejectReason=null) }"
    API-->>Store: "setMeUser(updatedUser) & loadForUser(updatedUser)"
    Store-->>Dialog: "Hiển thị trạng thái Chờ duyệt và thông báo tới PHT"
```


**Hình 4.11:** Biểu đồ tuần tự kịch bản nhập/xuất Excel phía Client và gửi duyệt lại tài khoản bị từ chối.


##### 4.5.1.3 Biểu đồ hoạt động quy trình nghiệp vụ đầu cuối


**Biểu đồ hoạt động Swimlane** dưới đây mô tả trọn vẹn chuỗi nghiệp vụ liên thông giữa **Người mượn (`HSSV`/`CB`/`NV`/`GV`)**, **Phó hiệu trưởng (`PHT`)**, **Thủ thư (`TT`)** và **Hệ thống C-Libary** từ lúc đăng ký tài khoản, `PHT` duyệt hoặc Mass Decline, người mượn thực hiện Resubmission, tới quy trình mượn/trả sách và hoàn trả `availableCopies`.


```mermaid
flowchart TD
    subgraph SG_BORROWER["Người mượn (HSSV / CB / NV / GV)"]
        B_START(["Bắt đầu"]) --> B_REG["Đăng ký tài khoản (BR-01..BR-07)"]
        B_FIX["Cập nhật ảnh CCCD/chân dung và gửi duyệt lại (BR-14)"]
        B_SEARCH["Tra cứu danh mục sách và kiểm tra tồn kho khả dụng"]
        B_BORROW["Gửi yêu cầu mượn sách"]
        B_WAIT["Theo dõi phiếu Chờ duyệt mượn (có thể Hủy BR-22)"]
        B_READ["Đang mượn sách (hạn tối đa 7 ngày BR-17)"]
        B_RET["Gửi yêu cầu trả sách"]
    end

    subgraph SG_SYS["Hệ thống C-Libary (Validation, tồn kho & Audit)"]
        S_PENDING["Lưu User status = Pending và thông báo PHT"]
        S_CHK{"Kiểm tra BR-10, BR-15..BR-21"}
        S_HOLD["Tạo Loan PENDING_BORROW (giữ chỗ khả dụng BR-19)"]
        S_NOTIFY_REJ["Ghi AuditEvent + Thông báo lý do từ chối (BR-13)"]
        S_ACTIVATE["Chuyển Borrowed, tính dueAt, ghi Audit"]
        S_RELEASE["Chuyển Returned / BORROW_REJECTED / Cancelled, hoàn khả dụng"]
    end

    subgraph SG_PHT["Phó hiệu trưởng (PHT)"]
        P_QUEUE["Xem danh sách hồ sơ Pending (BR-11)"]
        P_DEC{"Duyệt đơn lẻ hay Từ chối hàng loạt (bulk-review)?"}
        P_APP["Phê duyệt tài khoản (Approved)"]
        P_MASS_REJ["Từ chối hàng loạt với lý do >= 10 ký tự (BR-12)"]
    end

    subgraph SG_TT["Thủ thư (TT)"]
        T_BORROW_Q["Xem hàng đợi PENDING_BORROW"]
        T_B_DEC{"Duyệt mượn?"}
        T_RET_Q["Xem hàng đợi PENDING_RETURN"]
        T_R_DEC{"Sách nguyên vẹn?"}
    end

    B_REG --> S_PENDING
    S_PENDING --> P_QUEUE
    P_QUEUE --> P_DEC
    P_DEC -->|"Phê duyệt"| P_APP
    P_DEC -->|"Từ chối / Mass Decline"| P_MASS_REJ
    P_MASS_REJ --> S_NOTIFY_REJ
    S_NOTIFY_REJ --> B_FIX
    B_FIX --> S_PENDING

    P_APP --> B_SEARCH
    B_SEARCH --> B_BORROW
    B_BORROW --> S_CHK
    S_CHK -->|"Không đạt BR"| B_SEARCH
    S_CHK -->|"Hợp lệ"| S_HOLD
    S_HOLD --> B_WAIT
    S_HOLD --> T_BORROW_Q
    T_BORROW_Q --> T_B_DEC
    T_B_DEC -->|"Từ chối kèm lý do"| S_RELEASE
    T_B_DEC -->|"Phê duyệt (BR-20)"| S_ACTIVATE
    S_ACTIVATE --> B_READ
    B_READ --> B_RET
    B_RET --> T_RET_Q
    T_RET_Q --> T_R_DEC
    T_R_DEC -->|"Từ chối trả (BR-24)"| B_READ
    T_R_DEC -->|"Xác nhận đã trả (BR-23)"| S_RELEASE
    S_RELEASE --> B_END(["Kết thúc giao dịch"])
```


**Hình 4.12:** Biểu đồ hoạt động Swimlane quy trình nghiệp vụ đầu cuối.


Song song với luồng hoạt động tổng thể trên, **biểu đồ máy trạng thái (`stateDiagram-v2`)** dưới đây đặc tả chính xác máy trạng thái 6 pha của thực thể `Loan` (`loan.model.ts` & `loans.service.ts`):


```mermaid
stateDiagram-v2
    [*] --> PENDING_BORROW : "Người mượn gửi yêu cầu (createRequest, version=0)"
    PENDING_BORROW --> CANCELLED : "Người mượn hủy (cancelPending, BR-22, version+1)"
    PENDING_BORROW --> BORROW_REJECTED : "Thủ thư từ chối (rejectBorrow, BR-12, version+1)"
    PENDING_BORROW --> BORROWED : "Thủ thư duyệt mượn (approveBorrow, gán dueAt, BR-17/20)"
    BORROWED --> PENDING_RETURN : "Người mượn gửi yêu cầu trả (requestReturn, version+1)"
    PENDING_RETURN --> BORROWED : "Thủ thư từ chối trả (rejectReturn, BR-24, version+1)"
    PENDING_RETURN --> RETURNED : "Thủ thư duyệt trả (approveReturn, hoàn khả dụng, BR-23)"
    CANCELLED --> [*]
    BORROW_REJECTED --> [*]
    RETURNED --> [*]
```


**Hình 4.13:** Biểu đồ máy trạng thái của thực thể `Loan`.


---


#### 4.5.2 Vận hành phía Server


##### 4.5.2.1 Kịch bản xử lý yêu cầu HTTP GET


Mọi yêu cầu `HTTP GET` tới `/api/v1/*` đều đi qua Pipeline Middleware bảo mật và hạ tầng trong `backend/src/index.ts` gồm `helmet()`, `cors({ credentials: true })`, `cookieParser()`, Middleware Lazy Connection (`connectDB()`), xác thực JWT (`authenticate`), phân quyền theo vai trò RBAC (`authorize(...)`), sau đó tới Controller, Service và Mongoose ODM. Nếu phát sinh lỗi (`AppError` hoặc lỗi hệ thống), Middleware cuối cùng `errorHandler` sẽ chuẩn hóa JSON Response kèm `correlationId`.


```mermaid
sequenceDiagram
    participant Client as "Client SPA / Browser"
    participant Express as "Express 5 Pipeline (helmet, cors, cookieParser)"
    participant DBGate as "connectDB Middleware (config/db.ts)"
    participant Auth as "authenticate & authorize"
    participant Ctrl as "Controller (vd: catalogController)"
    participant Svc as "Service (vd: catalogService)"
    participant Mongo as "MongoDB (BookModel / LoanModel)"
    participant ErrH as "errorHandler Middleware"

    Client->>Express: "GET /api/v1/books?search=...&limit=50 (Cookie: clib_session)"
    Express->>DBGate: "next()"
    DBGate->>DBGate: "Kiểm tra readyState === 1 hoặc await connectionPromise"
    DBGate->>Auth: "next()"
    Auth->>Auth: "jwt.verify(cookieToken || bearerToken, getJwtSecret())"
    alt "Token thiếu / hết hạn hoặc sai Role"
        Auth->>ErrH: "next(Errors.unauthorized() / Errors.forbidden())"
        ErrH-->>Client: "401 / 403 { error: { code, message, correlationId } }"
    else "Xác thực & phân quyền hợp lệ"
        Auth->>Ctrl: "req.user = { userId, role } -> listPublic(req, res, next)"
        Ctrl->>Svc: "catalogService.listBooks({ search, activeOnly: true, limit, cursor })"
        Svc->>Mongo: "BookModel.find(query).sort({ _id: -1 }).limit(limit + 1).lean()"
        Mongo-->>Svc: "Danh sách đầu sách"
        Svc->>Mongo: "LoanModel.aggregate([$match OPEN_LOAN_STATUSES, $group sum])"
        Mongo-->>Svc: "Số lượng đang mở theo bookId"
        Svc->>Svc: "Tính availableCopies = max(0, totalCopies - openLoans)"
        Svc-->>Ctrl: "{ data, nextCursor }"
        Ctrl-->>Client: "200 OK JSON { data, nextCursor }"
    end
```


**Hình 4.14:** Biểu đồ tuần tự kịch bản xử lý yêu cầu HTTP GET trên máy chủ ứng dụng.


##### 4.5.2.2 Kịch bản xử lý yêu cầu HTTP POST / PATCH (Transaction nguyên tử và kiểm toán)


Kịch bản phía Server cho các Write Request (`POST`/`PATCH`) tập trung vào hai luồng trọng yếu đòi hỏi tính toàn vẹn dữ liệu và khả năng kiểm toán cao:
1. **Tạo yêu cầu mượn sách (`POST /api/v1/loans`)**: Sử dụng `validate(createLoanSchema)` bằng Zod, mở `mongoose.startSession()` và `session.withTransaction(...)` để kiểm tra nguyên tử các quy tắc `BR-15` (tối đa 2 Open Loan), `BR-21` (không có sách quá hạn), `BR-16` (không mượn trùng đầu sách), `BR-18` (`availableCopies >= 1`), tạo `Loan` kèm Snapshot sách (`BR-32`), và ghi `AuditEventModel`.
2. **Bulk Review / Mass Decline của `PHT` (`POST /api/v1/staff/accounts/bulk-review`)**: Kiểm tra ủy quyền `authorize('PHT', 'AD')`, Validation độ dài lý do từ chối ≥ 10 ký tự (`BR-12`), lọc các hồ sơ `PENDING` thuộc nhóm người mượn, cập nhật hàng loạt bằng `UserModel.updateMany()`, chèn Bulk Audit Log bằng `AuditEventModel.insertMany()` và gửi Bulk Notification kèm lý do bằng `NotificationModel.insertMany()` (`BR-13`, `BR-35`).


```mermaid
sequenceDiagram
    participant Client as "Client SPA"
    participant Route as "Router + authenticate + authorize + validate(Zod)"
    participant Ctrl as "loansController / accountsController"
    participant Svc as "loansService / accountsService"
    participant Mongo as "MongoDB (Models & Transaction Session)"
    participant AuditNotif as "AuditEventModel & NotificationModel"

    Note over Client,AuditNotif: "Luồng A: POST /api/v1/loans (Giao dịch nguyên tử ACID)"
    Client->>Route: "POST /api/v1/loans { bookId }"
    Route->>Ctrl: "Đã qua Zod validate(createLoanSchema) -> loansController.create"
    Ctrl->>Svc: "loansService.createRequest(req.user.userId, bookId)"
    Svc->>Mongo: "UserModel.findById & BookModel.findOne({ _id: bookId, active: true })"
    Svc->>Mongo: "session.withTransaction()"
    Mongo-->>Svc: "LoanModel.find(openLoans) + countDocuments(bookOpenCount)"
    alt "Vi phạm BR-15 / BR-16 / BR-18 / BR-21"
        Svc-->>Ctrl: "Hủy Transaction -> throw Errors.conflict(...)"
        Ctrl-->>Client: "409 Conflict { error: { code, message, correlationId } }"
    else "Hợp lệ"
        Svc->>Mongo: "LoanModel.create([{ borrowerId, bookId, snapshots, status:'PENDING_BORROW' }], { session })"
        Svc->>AuditNotif: "auditService.log({ action: 'LOAN_REQUESTED', targetType: 'Loan' })"
        Svc-->>Ctrl: "createdLoan"
        Ctrl-->>Client: "201 Created { data: createdLoan }"
    end

    Note over Client,AuditNotif: "Luồng B: POST /api/v1/staff/accounts/bulk-review (Mass Decline của PHT)"
    Client->>Route: "POST /api/v1/staff/accounts/bulk-review { userIds, decision: 'Reject', reason }"
    Route->>Ctrl: "authorize('PHT','AD') + validate(bulkReviewSchema) -> bulkReview"
    Ctrl->>Svc: "accountsService.bulkReviewAccounts(userIds, 'Reject', reason, actorId, actorRole)"
    Svc->>Svc: "Kiểm tra cleanReason.length >= 10 (BR-12)"
    Svc->>Mongo: "UserModel.find({ _id: {$in: validObjectIds}, status:'Pending', role: {$in: BORROWER_ROLES} })"
    Svc->>Mongo: "UserModel.updateMany({ _id: {$in: matchedIds} }, { $set: { status:'Rejected', rejectReason } })"
    Svc->>AuditNotif: "AuditEventModel.insertMany(...) & NotificationModel.insertMany(...)"
    Svc-->>Ctrl: "{ updatedCount, skippedCount, updatedIds }"
    Ctrl-->>Client: "200 OK { data: BulkReviewResult }"
```


**Hình 4.15:** Biểu đồ tuần tự kịch bản xử lý yêu cầu HTTP POST / PATCH trên máy chủ ứng dụng (Transaction nguyên tử và kiểm toán).


---


## 4.6 Thiết kế chi tiết


Phần 4.6 trình bày đặc tả thiết kế chi tiết ở mức Package, Class/Module, UI Component và Method Contract cho cả hai phía **Client (Frontend React + TypeScript SPA)** tại mục `4.6.1` và **Application Server (Backend Express 5 + TypeScript)** tại mục `4.6.2`. Mọi cấu trúc dữ liệu, Method Signature, luồng xử lý Dual-Mode (`APP_MODE = 'live' | 'demo'`) và quy tắc Validation đều ánh xạ trực tiếp từ mã nguồn thực tế trong `frontend/src/` và `backend/src/`, bảo đảm tính nhất quán với các kịch bản vận hành ở mục `4.5` và ràng buộc nghiệp vụ `BR-01`–`BR-37` của tài liệu `BRS-CLIB-001`.


### 4.6.1 Thiết kế phía Client


Ứng dụng phía Client của C-Libary được xây dựng dưới dạng SPA bằng **React 18**, **TypeScript**, **React Router (`HashRouter`)** và **Vite**. Kiến trúc mã nguồn trong thư mục `frontend/src/` được tổ chức tách biệt rõ ràng giữa tầng giao diện (`pages/`, `components/`), tầng quản lý State tập trung (`store/`), tầng Transport và tiện ích Domain thuần (`lib/`), tầng dữ liệu mẫu Demo (`data/`), và tầng định nghĩa kiểu Domain (`types.ts`).


#### 4.6.1.1 Sơ đồ gói phía Client


Sơ đồ dưới đây mô tả cấu trúc các Package trong `frontend/src/` và quan hệ Dependency một chiều từ Entrypoint (`main.tsx`, `App.tsx`) xuống các tầng giao diện, State, thư viện tiện ích và định nghĩa kiểu Domain:


```mermaid
flowchart TD
  Main["main.tsx - Điểm khởi chạy và HashRouter"] --> App["App.tsx - Tuyến đường, Trang chủ và DemoPanel"]
  Main --> Store["store/ - store.tsx: StoreProvider và các Selector"]

  App --> Pages["pages/ - Giao diện và Dashboard theo vai trò"]
  App --> Components["components/ - AppShell, Bộ UI và ExcelImportDialog"]
  App --> Store
  App --> LibApi["lib/api.ts - APP_MODE và HTTP Client"]
  App --> DataSeed["data/seed.ts - SEED_USERS, SEED_BOOKS, SEED_LOANS"]
  App --> Types["types.ts - Mô hình Domain và hằng số vai trò"]

  Pages --> Components
  Pages --> Store
  Pages --> LibUtils["lib/ - validation.ts, date.ts, text.ts"]
  Pages --> Types

  Components --> Store
  Components --> LibExcel["lib/excel.ts - Bộ xử lý Excel Demo và ImportSummary"]
  Components --> LibDate["lib/date.ts - fmtDate, fmtDateTime"]
  Components --> Types

  Store --> LibApi
  Store --> LibMappers["lib/mappers.ts - Bộ chuyển đổi DTO và Domain"]
  Store --> LibExcel
  Store --> LibDate
  Store --> DataSeed
  Store --> Types

  LibExcel --> LibVal["lib/validation.ts - BR-04..BR-07, MIN_REASON"]
  LibExcel --> DataSeed
  LibExcel --> Types

  LibMappers --> Types
```


**Hình 4.16:** Sơ đồ gói kiến trúc phía Client (`frontend/src/`)


**Tóm tắt các gói phía Client:**


| Gói / Tệp | Đường dẫn thực tế | Trách nhiệm chính |
| :--- | :--- | :--- |
| Điểm khởi chạy và định tuyến | `frontend/src/main.tsx`, `frontend/src/App.tsx` | Khởi tạo `HashRouter`, bọc `StoreProvider` và `ToastProvider`, khai báo toàn bộ Route theo vai trò qua `RequireRole`, điều phối `Home` và hiển thị `DemoPanel` khi `APP_MODE === 'demo'`. |
| Định nghĩa kiểu Domain | `frontend/src/types.ts` | Khai báo các kiểu `Role`, `BorrowerRole`, `AccountStatus`, `User`, `Book`, `BookInput`, `LoanStatus`, `Loan`, `Notification`, `LogEntry` và các hằng số `ROLE_LABEL`, `BORROWER_ROLES`, `OPEN_LOAN_STATUSES`. |
| Quản lý State tập trung | `frontend/src/store/store.tsx` | Cung cấp `StoreProvider` và Hook `useStore()`, quản lý Global `State`, Concurrency Lock (`busyRef`), chuyển nhánh tự động giữa Live API và Demo LocalStorage (`clib_demo_state`), cùng các nghiệp vụ Selector (`available`, `openCount`, `lateDays`, `canBorrow`). |
| Các trang nghiệp vụ | `frontend/src/pages/` (`auth.tsx`, `profile.tsx`, `borrower.tsx`, `librarian.tsx`, `approvals.tsx`, `admin.tsx`) | Hiện thực các màn hình `SCR-01`..`SCR-42`: Authentication, đăng ký, hồ sơ cá nhân và Resubmission, Dashboard theo 4 nhóm vai trò, danh mục sách cố định cột (`BookCatalogSection`), mượn/trả, phê duyệt và quản trị tài khoản/Audit Log. |
| Component dùng chung | `frontend/src/components/` (`shell.tsx`, `ui.tsx`, `ExcelImportDialog.tsx`) | Cung cấp `AppShell` (Sidebar, Topbar, Notification Bell), `RequireRole`, `ToastProvider`, bộ Atomic UI Kit (`Button`, `PasswordInput`, `Badge`, `Dialog`, `Tabs`, `Field`, `ReasonInput`, `Pager`, `PageHeader`, `Kpi`) và `ExcelImportDialog`. |
| Thư viện Transport và tiện ích | `frontend/src/lib/` (`api.ts`, `mappers.ts`, `excel.ts`, `validation.ts`, `date.ts`, `text.ts`) | Đóng gói `fetch` với `credentials: 'include'`, chuẩn hóa thông báo lỗi tiếng Việt (`ERROR_MESSAGES_VI`), ánh xạ Backend DTO sang Frontend Domain Model, xử lý Import/Export `.xlsx` phía Client ở Demo Mode, Validation theo `BR-04`–`BR-07`/`BR-12`, xử lý múi giờ `UTC+7` và tìm kiếm không dấu. |
| Dữ liệu mẫu Demo | `frontend/src/data/seed.ts` | Cung cấp `SEED_PASSWORD`, `SEED_USERS`, `SEED_BOOKS`, `SEED_LOANS`, `SEED_NOTIFICATIONS`, `SEED_LOGS` cho Demo Mode và tính năng đăng nhập nhanh trên `LoginPage`. |


---


#### 4.6.1.2 Sơ đồ lớp và thiết kế chi tiết phía Client


Do đặc thù React Function Component kết hợp TypeScript Module, mỗi màn hình, Component tái sử dụng, Utility Module và Context `StoreProvider` được mô hình hóa như một Class/Module logic với các State/Props và Handler/Selector/Action. Thiết kế chi tiết được chia thành 4 nhóm nghiệp vụ từ `4.6.1.2.1` đến `4.6.1.2.4`.


---


##### 4.6.1.2.1 Xác thực, Đăng ký và Gửi duyệt lại hồ sơ


###### 4.6.1.2.1.1 Tổng quan


Nhóm này đảm nhiệm luồng Authentication người dùng bằng CCCD và mật khẩu (`BR-08`), tự đăng ký 4 vai trò người mượn (`BR-01`–`BR-07`), xem thông tin cá nhân, đổi mật khẩu và chỉnh sửa hồ sơ kèm thay thế Avatar để thực hiện Resubmission khi tài khoản ở trạng thái `'Bị từ chối'` (`BR-14`).


```mermaid
classDiagram
  class AuthLayout {
    +children: ReactNode
    +render() JSX
  }

  class LoginPage {
    -cccd: string
    -pw: string
    -err: string
    -fieldErr: FieldErrors
    +submit(e) Promise~void~
    +quick(id) void
  }

  class RegisterPage {
    -f: RegisterFormState
    -file: File
    -preview: string
    -avatar: string
    -errs: FormErrors
    -busy: boolean
    -done: string
    +set(key, value) void
    +validate() FormErrors
    +onFile(file) Promise~void~
    +submit(e) void
  }

  class ProfilePage {
    +render() JSX
  }

  class PasswordForm {
    -oldPw: string
    -newPw: string
    -conf: string
    -errs: Record
    +submit(e) Promise~void~
  }

  class ResubmitForm {
    -cccd: string
    -phone: string
    -className: string
    -dept: string
    -birth: string
    -file: File
    -avatar: string
    -errs: Record
    -busy: boolean
    +onFile(file) Promise~void~
    +clearNewImage() void
    +submit(e) Promise~void~
  }

  class StoreAuthSlice {
    +login(cccd, password) Promise~Result~
    +logout() Promise~void~
    +registerAccount(data) Promise~RegisterResult~
    +resubmitAccount(userId, patch) Promise~Result~
    +changePassword(oldPw, newPw) Promise~Result~
  }

  class ValidationModule {
    +MIN_REASON: number
    +validateReason(s) string
    +validateCCCD(s) string
    +validatePhone(s) string
    +validatePassword(s) string
    +validateName(s) string
    +validateBirthYear(s, now) string
    +validateImage(file) string
    +readAsDataURL(file) Promise~string~
  }

  LoginPage --> AuthLayout : bao bọc
  RegisterPage --> AuthLayout : bao bọc
  LoginPage --> StoreAuthSlice : gọi login
  LoginPage --> ValidationModule : gọi validateCCCD
  RegisterPage --> StoreAuthSlice : gọi registerAccount
  RegisterPage --> ValidationModule : kiểm tra đầu vào và ảnh
  ProfilePage *-- PasswordForm : hiển thị
  ProfilePage *-- ResubmitForm : hiển thị khi bị từ chối
  PasswordForm --> StoreAuthSlice : gọi changePassword
  PasswordForm --> ValidationModule : gọi validatePassword
  ResubmitForm --> StoreAuthSlice : gọi resubmitAccount
  ResubmitForm --> ValidationModule : gọi validateImage và readAsDataURL
```


**Hình 4.17:** Sơ đồ lớp phía Client — Xác thực, Đăng ký và Gửi duyệt lại hồ sơ


###### 4.6.1.2.1.2 Chi tiết lớp và phương thức


###### `StoreProvider.login()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `login(cccd: string, password: string): Promise<Result>` |
| **Mô tả** | Thực hiện Authentication đăng nhập theo `BR-08`. Trong Demo Mode, tìm tài khoản trong `state.users` khớp `cccd` hoặc `phone` và `password`; từ chối nếu trạng thái là `'Bị khóa'`. Trong Live Mode, gọi `POST /api/v1/auth/login` với Payload `{ identifier: cccd, password }`, ánh xạ `BackendUserDto` qua `mapUser()`, cập nhật `meUser` và gọi `loadForUser(user)` để tải dữ liệu Session theo vai trò. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`cccd` \| `string` \| Số CCCD (12 chữ số) hoặc SĐT định danh đăng nhập.<br>`password` \| `string` \| Mật khẩu dạng Plain Text gửi qua HTTPS (`POST /auth/login`). |
| **Giá trị trả về** | `Promise<Result>` (`{ ok: true } \| { ok: false; error: string }`): trả về thành công hoặc thông báo lỗi tiếng Việt (bao gồm lỗi khóa tạm do `TOO_MANY_REQUESTS` theo `BR-09`). |


###### `StoreProvider.logout()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `logout(): Promise<void>` |
| **Mô tả** | Đăng xuất Session hiện tại. Ở Demo Mode, xóa `meUser` và đặt `sessionUserId = null` (đồng bộ vào LocalStorage). Ở Live Mode, gọi `POST /api/v1/auth/logout` để xóa HttpOnly Cookie `clib_session`, sau đó luôn đặt `meUser = null` và gọi `loadForUser(null)` trong khối `finally` để làm sạch toàn bộ In-Memory Cache. |
| **Tham số** | Không có |
| **Giá trị trả về** | `Promise<void>`: hoàn tất quá trình dọn dẹp Session. |


###### `StoreProvider.registerAccount()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `registerAccount(data: Omit<User, 'id' \| 'status' \| 'createdAt' \| 'consentAt' \| 'avatar' \| 'password'> & { password: string; avatar: string \| null }): Promise<Result & { id?: string }>` |
| **Mô tả** | Tạo hồ sơ đăng ký mới cho 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`) theo `BR-01`–`BR-07`, `BR-10`. Ở Demo Mode, kiểm tra trùng `phone` hoặc `cccd`, tạo `User` với trạng thái `'Chờ duyệt'` và phát Notification `target: 'approvals'` cho tất cả tài khoản `PHT`. Ở Live Mode, gửi `POST /api/v1/auth/register` kèm `department: data.dept` và `avatarRef: data.avatar` (Data URL). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`data` \| `RegisterAccountPayload` \| Đối tượng chứa `name`, `phone`, `cccd`, `password`, `role`, `className?`, `birthYear?`, `dept?`, `avatar`. |
| **Giá trị trả về** | `Promise<Result & { id?: string }>`: trả về `{ ok: true, id }` khi tạo hồ sơ thành công hoặc `{ ok: false, error }` khi trùng CCCD/SĐT hoặc lỗi Validation. |


###### `StoreProvider.resubmitAccount()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `resubmitAccount(userId: string, patch: Partial<Pick<User, 'avatar' \| 'className' \| 'dept' \| 'birthYear' \| 'phone' \| 'cccd'>>): Promise<Result>` |
| **Mô tả** | Thực thi quy tắc `BR-14` cho phép người mượn bị từ chối chỉnh sửa hồ sơ (bao gồm **thay thế Avatar mới** hoặc giữ Avatar cũ, cập nhật SĐT, CCCD, Lớp/Năm sinh hoặc Khoa/Đơn vị) và thực hiện Resubmission. Ở Demo Mode, kiểm tra tài khoản đang có `status === 'Bị từ chối'`, kiểm tra trùng `phone`/`cccd`, chuyển `status` về `'Chờ duyệt'`, xóa `rejectReason`, tạo Notification cho `PHT` và ghi Audit Log `'Gửi duyệt lại hồ sơ'`. Ở Live Mode, áp dụng Concurrency Lock `busyRef`, gọi `PATCH /api/v1/me/profile` với `{ avatarRef: patch.avatar, phone: patch.phone, ...(patch.cccd ? { cccd: patch.cccd } : {}), className: patch.className, department: patch.dept, birthYear: patch.birthYear, resubmit: true }`, cập nhật `meUser` bằng `mapUser(res.data)` và tải lại dữ liệu qua `loadForUser(updatedUser)`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`userId` \| `string` \| Mã định danh tài khoản người mượn đang bị từ chối.<br>`patch` \| `Partial<Pick<User, 'avatar' \| 'className' \| 'dept' \| 'birthYear' \| 'phone' \| 'cccd'>>` \| Tập trường cần cập nhật; từ `ResubmitForm` truyền `avatar: avatar ?? me.avatar` để hỗ trợ thay thế Avatar mới hoặc giữ nguyên ảnh hiện có. |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` khi hồ sơ chuyển lại `'Chờ duyệt'`, hoặc `{ ok: false, error }` nếu trạng thái không hợp lệ hoặc trùng SĐT/CCCD. |


###### `StoreProvider.changePassword()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `changePassword(oldPw: string, newPw: string): Promise<Result>` |
| **Mô tả** | Đổi mật khẩu của người dùng hiện tại thông qua `runMutation`. Gửi `PATCH /api/v1/me/password` với `{ currentPassword: oldPw, newPassword: newPw }`, sau đó đồng bộ lại Session State qua `loadForUser(meUser)`. Được sử dụng tại `PasswordForm` trong `ProfilePage` cho người mượn, Thủ thư (`TT`) và Phó hiệu trưởng (`PHT`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`oldPw` \| `string` \| Mật khẩu hiện tại của người dùng.<br>`newPw` \| `string` \| Mật khẩu mới thỏa mãn `validatePassword` (`BR-06`). |
| **Giá trị trả về** | `Promise<Result>`: kết quả đổi mật khẩu (`{ ok: true }` hoặc thông báo lỗi mật khẩu cũ không đúng). |


###### `ValidationModule.validateCCCD()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `validateCCCD(s: string): string \| null` |
| **Mô tả** | Thực hiện Validation định dạng số CCCD gồm đúng 12 chữ số theo `BR-04` (`/^\d{12}$/`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `string` \| Chuỗi số CCCD cần kiểm tra. |
| **Giá trị trả về** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về `'Số CCCD gồm đúng 12 chữ số (BR-04)'`. |


###### `ValidationModule.validatePhone()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `validatePhone(s: string): string \| null` |
| **Mô tả** | Thực hiện Validation số điện thoại gồm đúng 10 chữ số và bắt đầu bằng `'0'` theo `BR-05` (`/^0\d{9}$/`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `string` \| Chuỗi SĐT cần kiểm tra. |
| **Giá trị trả về** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về `'SĐT gồm 10 chữ số, bắt đầu bằng 0 (BR-05)'`. |


###### `ValidationModule.validatePassword()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `validatePassword(s: string): string \| null` |
| **Mô tả** | Thực hiện Validation mật khẩu có tối thiểu 8 ký tự, chứa ít nhất một chữ cái Latin (`/[A-Za-z]/`) và một chữ số (`/\d/`) theo `BR-06`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `string` \| Chuỗi mật khẩu cần kiểm tra. |
| **Giá trị trả về** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về `'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)'`. |


###### `ValidationModule.validateImage()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `validateImage(file: File \| null): string \| null` |
| **Mô tả** | Thực hiện Validation tệp Avatar khi đăng ký (`RegisterPage`) hoặc Resubmission (`ResubmitForm`) theo `BR-07`: bắt buộc có tệp, MIME Type thuộc `image/jpeg` hoặc `image/png`, và dung lượng không vượt quá `5 * 1024 * 1024` byte (5 MB). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`file` \| `File \| null` \| Đối tượng `File` người dùng chọn từ `<input type="file">`. |
| **Giá trị trả về** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về thông báo lỗi tương ứng. |


###### `ValidationModule.readAsDataURL()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `readAsDataURL(file: File): Promise<string>` |
| **Mô tả** | Đọc tệp ảnh hợp lệ bằng `FileReader.readAsDataURL()` để tạo chuỗi Base64 Data URL dùng cho Preview và gửi lên Server dưới dạng `avatarRef` (hoặc lưu trong Demo LocalStorage). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`file` \| `File` \| Tệp ảnh JPG/PNG đã vượt qua `validateImage()`. |
| **Giá trị trả về** | `Promise<string>`: chuỗi Data URL (`data:image/...;base64,...`). |


###### `ValidationModule.validateReason()`, `validateName()` và `validateBirthYear()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `validateReason(s: string): string \| null`<br>`validateName(s: string): string \| null`<br>`validateBirthYear(s: string, now?: number): string \| null` |
| **Mô tả** | `validateReason` kiểm tra lý do từ chối có ít nhất `MIN_REASON = 10` ký tự sau khi `.trim()` (`BR-12`). `validateName` kiểm tra họ tên 2–100 ký tự. `validateBirthYear` kiểm tra năm sinh gồm 4 chữ số và không lớn hơn năm hiện tại. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `string` \| Giá trị chuỗi đầu vào cần kiểm tra.<br>`now` \| `number` \| Năm tham chiếu (mặc định `new Date().getFullYear()`). |
| **Giá trị trả về** | `string \| null`: `null` nếu hợp lệ, hoặc chuỗi thông báo lỗi chi tiết. |


---


##### 4.6.1.2.2 Thư viện người mượn, Mượn trả và Lịch sử


###### 4.6.1.2.2.1 Tổng quan


Nhóm này phục vụ 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`) tại các màn hình `SCR-10` (`BorrowerDashboard`), `SCR-11` (`LibraryPage`), `SCR-12` (`BorrowReturnPage`) và `SCR-13` (`HistoryPage`), đồng thời sử dụng chung bảng danh mục `BookCatalogSection` với cấu trúc 6 cột chuẩn và các Selector tính toán khả dụng/quá hạn từ `store.tsx`.


```mermaid
classDiagram
  class BorrowerDashboard {
    +render() JSX
  }

  class AccountNotice {
    +me: User
    +render() JSX
  }

  class LibraryPage {
    -pick: Book
    -busy: boolean
    +confirm() Promise~void~
  }

  class BorrowSlip {
    +user: User
    +book: Book
    +today: string
    +render() JSX
  }

  class BorrowReturnPage {
    -tab: string
    -returnPick: Loan
    -q: string
    -page: number
    +match(q) Predicate
    +confirmReturn() Promise~void~
  }

  class HistoryPage {
    -status: string
    -from: string
    -to: string
    -page: number
    +render() JSX
  }

  class BorrowerHelpers {
    +loanStatusBadge(s, l) JSX
    +borrowBlockReason(s, u, book) string
  }

  class StoreLoanSlice {
    +openCount(s, bookId) number
    +available(s, bookId) number
    +lateDays(s, loan) number
    +isOverdue(s, loan) boolean
    +isDueSoon(s, loan) boolean
    +userHasOverdue(s, userId) boolean
    +userOpenLoans(s, userId) LoanList
    +canBorrow(u) boolean
    +createLoanRequest(bookId) Promise~Result~
    +cancelLoanRequest(loanId) Promise~Result~
    +requestReturn(loanId) Promise~Result~
  }

  class BookCatalogSection {
    +renderActions(book, avail) ReactNode
  }

  BorrowerDashboard *-- AccountNotice : hiển thị thông báo trạng thái
  BorrowerDashboard --> StoreLoanSlice : đọc phiếu mượn và trạng thái quá hạn
  BorrowerDashboard --> BorrowerHelpers : gọi loanStatusBadge
  LibraryPage *-- BookCatalogSection : hiển thị danh mục
  LibraryPage *-- BorrowSlip : hiển thị trong DIALOG xác nhận
  LibraryPage --> BorrowerHelpers : gọi borrowBlockReason
  LibraryPage --> StoreLoanSlice : gọi createLoanRequest
  BorrowReturnPage --> StoreLoanSlice : gọi cancelLoanRequest và requestReturn
  BorrowReturnPage --> BorrowerHelpers : gọi loanStatusBadge
  HistoryPage --> StoreLoanSlice : gọi lateDays
  HistoryPage --> BorrowerHelpers : gọi loanStatusBadge
  BookCatalogSection --> StoreLoanSlice : gọi available
```


**Hình 4.18:** Sơ đồ lớp phía Client — Thư viện người mượn, Mượn trả và Lịch sử


###### 4.6.1.2.2.2 Chi tiết lớp và phương thức


###### `StoreProvider.createLoanRequest()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `createLoanRequest(bookId: string): Promise<Result>` |
| **Mô tả** | Gửi yêu cầu mượn một đầu sách mới (`BR-15`–`BR-21`). Ở Demo Mode, kiểm tra đã đăng nhập, tồn tại sách và `available(state, bookId) >= 1`, sau đó thêm phiếu `Loan` trạng thái `'Chờ duyệt mượn'` (`borrowDate: null`, `dueDate: null`, `bookLocation: book.column`) vào đầu `state.loans`. Ở Live Mode, gọi `runMutation` gửi `POST /api/v1/loans` với `{ bookId }`; Server thực thi Atomic Transaction để kiểm tra giới hạn 2 phiếu mở, quá hạn, trùng đầu sách và tồn kho khả dụng. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`bookId` \| `string` \| Mã định danh đầu sách (`Book.id`) được chọn từ `LibraryPage`. |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` hoặc `{ ok: false, error }` (ánh xạ từ các Error Code như `LOAN_LIMIT_REACHED`, `OVERDUE_LOAN_BLOCKS_BORROWING`, `DUPLICATE_OPEN_LOAN`, `NO_COPIES_AVAILABLE`). |


###### `StoreProvider.cancelLoanRequest()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `cancelLoanRequest(loanId: string): Promise<Result>` |
| **Mô tả** | Hủy yêu cầu mượn đang ở trạng thái `'Chờ duyệt mượn'` theo `BR-22`. Gọi `runMutation` thực thi `POST /api/v1/loans/${loanId}/cancel` và tải lại danh sách phiếu mượn cùng tồn kho sách khả dụng. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`loanId` \| `string` \| Mã phiếu mượn cần hủy. |
| **Giá trị trả về** | `Promise<Result>`: kết quả chuyển trạng thái sang `'Đã hủy'`. |


###### `StoreProvider.requestReturn()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `requestReturn(loanId: string): Promise<Result>` |
| **Mô tả** | Người mượn gửi yêu cầu trả sách cho phiếu đang ở trạng thái `'Đang mượn'` (`BR-23`). Gọi `runMutation` thực thi `POST /api/v1/loans/${loanId}/return-request` để chuyển phiếu sang `'Chờ duyệt trả'` và gửi Notification cho Thủ thư đối chiếu. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`loanId` \| `string` \| Mã phiếu đang mượn cần trả. |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` khi gửi yêu cầu trả thành công hoặc thông báo lỗi chuyển trạng thái. |


###### `StoreSelectors.openCount()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `openCount(s: State, bookId: string): number` |
| **Mô tả** | Tính số giao dịch đang mở của một đầu sách (`BR-19`). Khi `APP_MODE === 'live'` và `book.availableCopies` được Server trả về sẵn, tính trực tiếp `Math.max(0, b.total - b.availableCopies)` để bảo đảm chính xác ngay cả khi người mượn chỉ tải phiếu của riêng mình. Ngược lại (ở Demo Mode), đếm số phiếu trong `s.loans` có `bookId` khớp và trạng thái thuộc `OPEN_LOAN_STATUSES` (`'Chờ duyệt mượn'`, `'Đang mượn'`, `'Chờ duyệt trả'`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `State` \| Global `State` hiện tại của ứng dụng.<br>`bookId` \| `string` \| Mã đầu sách cần tính số giao dịch đang mở. |
| **Giá trị trả về** | `number`: số lượng giao dịch mở (`>= 0`). |


###### `StoreSelectors.available()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `available(s: State, bookId: string): number` |
| **Mô tả** | Tính số bản sách khả dụng hiện còn có thể giữ chỗ (`BR-18`, `BR-19`). Nếu sách không tồn tại trả về `0`; ở Live Mode ưu tiên dùng `b.availableCopies` do Backend tổng hợp; ở Demo Mode tính `Math.max(0, b.total - openCount(s, bookId))`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `State` \| Global `State`.<br>`bookId` \| `string` \| Mã đầu sách cần kiểm tra tồn kho khả dụng. |
| **Giá trị trả về** | `number`: số bản khả dụng (`>= 0`). |


###### `StoreSelectors.lateDays()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `lateDays(s: State, loan: Loan): number` |
| **Mô tả** | Tính số ngày trễ hạn theo `BR-25`: trả về `0` nếu chưa có `dueDate`; nếu `'Đang mượn'` tính `Math.max(0, diffDays(dueDate, s.today))`; nếu `'Chờ duyệt trả'` tính theo `returnRequestedAt` (không bị tính thêm ngày trễ trong lúc chờ Thủ thư duyệt); nếu `'Đã trả'` tính theo `returnedAt`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `State` \| `State` chứa `today` (ngày hệ thống).<br>`loan` \| `Loan` \| Giao dịch mượn/trả cần tính ngày trễ. |
| **Giá trị trả về** | `number`: số ngày quá hạn (`0` nếu đúng hạn hoặc chưa đến hạn). |


###### `StoreSelectors.isOverdue()`, `isDueSoon()` và `userHasOverdue()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `isOverdue(s: State, loan: Loan): boolean`<br>`isDueSoon(s: State, loan: Loan): boolean`<br>`userHasOverdue(s: State, userId: string): boolean` |
| **Mô tả** | `isOverdue` trả về `true` khi phiếu ở trạng thái `'Đang mượn'` hoặc `'Chờ duyệt trả'` và `lateDays(s, loan) > 0` (`BR-25`). `isDueSoon` trả về `true` khi phiếu `'Đang mượn'` còn `0 <= diffDays(s.today, dueDate) <= 2` ngày tới hạn (`BR-27`). `userHasOverdue` kiểm tra người dùng có bất kỳ phiếu nào đang `isOverdue` hay không (`BR-21`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `State` \| `State` ứng dụng.<br>`loan` \| `Loan` \| Đối tượng phiếu mượn.<br>`userId` \| `string` \| Mã người mượn cần kiểm tra. |
| **Giá trị trả về** | `boolean`: Flag đánh dấu quá hạn / sắp đến hạn. |


###### `StoreSelectors.canBorrow()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `canBorrow(u: User \| null): boolean` |
| **Mô tả** | Xác định điều kiện tài khoản được phép thực hiện thao tác mượn sách theo `BR-10`: người dùng đã đăng nhập, `status === 'Đã duyệt'` và `role` thuộc `['HSSV', 'CB', 'NV', 'GV']`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`u` \| `User \| null` \| Hồ sơ người dùng hiện tại. |
| **Giá trị trả về** | `boolean`: `true` nếu đủ tư cách mượn sách. |


###### `BorrowerHelpers.loanStatusBadge()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `loanStatusBadge(s: State, l: Loan): JSX.Element` |
| **Mô tả** | Render Status Badge tuân thủ quy tắc hiển thị `BRS 8.1`: ưu tiên hiển thị `Quá hạn N ngày` (màu cảnh báo đỏ) nếu `isOverdue`, tiếp theo `Còn N ngày` (màu xanh dương) nếu `Đang mượn` và `isDueSoon`, mặc định hiển thị nguyên trạng thái `l.status`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `State` \| `State` hệ thống.<br>`l` \| `Loan` \| Phiếu mượn cần hiển thị `Badge`. |
| **Giá trị trả về** | `JSX.Element`: phần tử `<Badge>` tương ứng. |


###### `BorrowerHelpers.borrowBlockReason()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `borrowBlockReason(s: State, u: User, book: Book): string \| null` |
| **Mô tả** | Tổng hợp lý do khóa nút `'Mượn'` trên từng dòng sách tại `LibraryPage` (`SCR-11`, `UC-05 E1–E5`) theo thứ tự ưu tiên: (1) chưa được duyệt (`!canBorrow(u)` -> phân biệt `'Hồ sơ bị từ chối — sửa và gửi lại'` với `'Tài khoản đang chờ duyệt'`), (2) đang có sách quá hạn (`BR-21`), (3) đạt giới hạn 2 phiếu mở (`BR-15`), (4) đang giữ đầu sách này (`BR-16`), (5) hết bản khả dụng (`BR-18`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`s` \| `State` \| `State` hệ thống.<br>`u` \| `User` \| Tài khoản người mượn.<br>`book` \| `Book` \| Đầu sách đang xét trên bảng danh mục. |
| **Giá trị trả về** | `string \| null`: chuỗi lý do khóa nút mượn hoặc `null` nếu hợp lệ để mượn. |


---


##### 4.6.1.2.3 Danh mục sách nhân viên, Phê duyệt, Duyệt thành viên và Excel


###### 4.6.1.2.3.1 Tổng quan


Nhóm này bao phủ các nghiệp vụ vận hành của **Thủ thư (`TT`)** và **Phó hiệu trưởng (`PHT`)**:
- Bảng danh mục sách cố định cột `BookCatalogSection` (dùng chung tại `LibraryPage` cho người mượn, `BooksPage` có chỉnh sửa cho `TT`, và `BooksPage` ở Read-Only Mode kèm Excel cho `PHT`, Read-Only Mode cho `AD`) với đúng 6 cột dữ liệu chuẩn: **`column`** (`'Cột'`), **`code`** (`'Mã'`), **`title`** (`'Tên'`), **`type`** (`'Loại'`), **`total`** (`'Số lượng'` hiển thị `Còn av/total` hoặc `0/total (Hết)`), và **`note`** (`'Ghi chú'`).
- CRUD đầu sách (`BookForm`, `BR-28`–`BR-32`), phê duyệt/từ chối mượn và trả (`ApprovalsPage`, `BR-12`, `BR-20`, `BR-23`, `BR-24`).
- Duyệt/từ chối từng hồ sơ hoặc **Bulk Rejection (`bulkRejectAccounts`)** với lý do chung tối thiểu 10 ký tự tại `MembersPage` cho `PHT` (`BR-11`–`BR-13`).
- `ExcelImportDialog` tái sử dụng và bộ xử lý Excel Demo `lib/excel.ts` (`read-excel-file/browser` + `write-excel-file/browser`).


```mermaid
classDiagram
  class LibrarianDashboard {
    +render() JSX
  }

  class BookCatalogSection {
    -q: string
    -type: string
    -col: string
    -page: number
    +renderActions(book, avail) ReactNode
    +columns: stringList
    +rows: BookList
  }

  class BooksPage {
    +editable: boolean
    +canExcel: boolean
    -editing: BookOrNew
    -del: Book
    -importOpen: boolean
    -exportBusy: boolean
    +handleExport() Promise~void~
  }

  class BookForm {
    -column: string
    -code: string
    -title: string
    -type: BookType
    -total: string
    -note: string
    -errs: Record
    +submit(e) Promise~void~
  }

  class ApprovalsPage {
    -q: string
    -role: string
    -from: string
    -to: string
    -page: number
    -sel: Set~string~
    -open: Loan
    -mode: string
    -reason: string
    +approve(loan) Promise~void~
    +doReject() Promise~void~
    +bulkApprove() Promise~void~
  }

  class MembersPage {
    +canApprove: boolean
    -tab: string
    -sel: Set~string~
    -bulkOpen: boolean
    -bulkReason: string
    -bulkBusy: boolean
    -importOpen: boolean
    +doApprove() Promise~void~
    +doReject() Promise~void~
    +doBulkReject() Promise~void~
    +handleExport() Promise~void~
  }

  class ExcelImportDialog {
    +open: boolean
    +title: string
    +description: string
    +columnsHint: string
    -file: File
    -busy: boolean
    -downloading: boolean
    -error: string
    -summary: ImportSummary
    +resetAndClose() void
    +handleTemplate() Promise~void~
    +handleImport() Promise~void~
  }

  class ExcelClientLib {
    +normalizeHeader(value) string
    +exportBooksExcelDemo(books, availableFn, template) Promise~void~
    +importBooksExcelDemo(file, existingBooks, openCountFn) Promise~BooksImportOut~
    +exportAccountsExcelDemo(users, template) Promise~void~
    +importAccountsExcelDemo(file, existingUsers, today) Promise~UsersImportOut~
  }

  class StoreStaffSlice {
    +addBook(b) Promise~Result~
    +updateBook(id, b) Promise~Result~
    +deleteBook(id) Promise~Result~
    +approveLoan(loanId) Promise~Result~
    +rejectLoan(loanId, reason) Promise~Result~
    +approveReturn(loanId) Promise~Result~
    +rejectReturn(loanId, reason) Promise~Result~
    +approveAccount(userId) Promise~Result~
    +rejectAccount(userId, reason) Promise~Result~
    +bulkRejectAccounts(userIds, reason) Promise~BulkResult~
    +exportBooksExcel(options) Promise~Result~
    +importBooksExcel(file) Promise~ImportResult~
    +exportAccountsExcel(options) Promise~Result~
    +importAccountsExcel(file) Promise~ImportResult~
  }

  BooksPage *-- BookCatalogSection : hiển thị danh mục 6 cột cố định
  BooksPage *-- BookForm : mở DIALOG thêm hoặc sửa
  BooksPage *-- ExcelImportDialog : mở khi canExcel
  MembersPage *-- ExcelImportDialog : mở khi canApprove
  BooksPage --> StoreStaffSlice : gọi thao tác sách và EXCEL
  ApprovalsPage --> StoreStaffSlice : gọi thao tác phê duyệt mượn trả
  MembersPage --> StoreStaffSlice : gọi duyệt, từ chối hàng loạt và EXCEL
  StoreStaffSlice --> ExcelClientLib : ủy quyền khi APP_MODE là demo
```


**Hình 4.19:** Sơ đồ lớp phía Client — Danh mục sách nhân viên, Phê duyệt, Duyệt thành viên và Excel


###### 4.6.1.2.3.2 Chi tiết lớp và phương thức


###### `BookCatalogSection` (Component danh mục 6 cột cố định và Logic lọc)


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `BookCatalogSection({ renderActions }: { renderActions?: (book: Book, avail: number) => ReactNode }): JSX.Element` |
| **Mô tả** | Component hiển thị danh mục sách dùng chung (`frontend/src/pages/librarian.tsx`) với **6 cột cố định**: `'Cột'` (`column`), `'Mã'` (`code`), `'Tên'` (`title`), `'Loại'` (`type`), `'Số lượng'` (`Còn av/b.total` hoặc `0/b.total (Hết)`), và `'Ghi chú'` (`note`), cộng thêm cột `'Thao tác'` tùy chọn khi truyền `renderActions`. Hỗ trợ lọc kết hợp theo từ khóa không dấu (`normalize`), cột kệ (`columns` trích xuất động và sắp xếp theo `'vi'`) và loại sách (`BOOK_TYPES`), Pagination với `PAGE_SIZE = 10`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`renderActions` \| `(book: Book, avail: number) => ReactNode` (tùy chọn) \| Callback Render cột thao tác theo ngữ cảnh (nút `'Mượn'` ở `LibraryPage`, nút `'Sửa'`/`'Xóa'` ở `BooksPage` của Thủ thư, hoặc bỏ qua ở Read-Only Mode của `PHT`/`ADMIN`). |
| **Giá trị trả về** | `JSX.Element`: Filter Toolbar + bảng danh mục sách chuẩn hóa 6 cột + `Pager`. |


###### `StoreProvider.addBook()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `addBook(b: BookInput): Promise<Result>` |
| **Mô tả** | Thêm đầu sách mới với đầy đủ 6 trường danh mục (`code`, `column`, `title`, `type`, `total`, `note`) theo `BR-28`, `BR-29`. Ở Demo Mode, kiểm tra trùng `code` (không phân biệt hoa/thường) và thêm đầu sách vào đầu `state.books`. Ở Live Mode, gọi `runMutation` gửi `POST /api/v1/staff/books`, chuyển đổi `type` sang API Enum qua `BOOK_TYPE_TO_API[b.type]` và ánh xạ `total` thành `totalCopies`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`b` \| `BookInput` \| Đối tượng gồm `{ code, column, title, type, total, note }`. |
| **Giá trị trả về** | `Promise<Result>`: kết quả thêm sách hoặc lỗi `DUPLICATE_BOOK_CODE`. |


###### `StoreProvider.updateBook()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `updateBook(id: string, b: BookInput): Promise<Result>` |
| **Mô tả** | Cập nhật đầu sách theo `BR-28`–`BR-30`. Kiểm tra `code` không trùng với đầu sách khác và `b.total >= openCount(state, id)` (`BR-30`). Ở Live Mode, gửi `PATCH /api/v1/staff/books/${id}` với `{ code, column, title, type: BOOK_TYPE_TO_API[b.type], totalCopies: b.total, note }`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`id` \| `string` \| Mã định danh đầu sách cần sửa.<br>`b` \| `BookInput` \| Dữ liệu cập nhật 6 trường chuẩn hóa. |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` hoặc thông báo lỗi `DUPLICATE_BOOK_CODE` / `TOTAL_BELOW_OPEN_LOANS`. |


###### `StoreProvider.deleteBook()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `deleteBook(id: string): Promise<Result>` |
| **Mô tả** | Xóa đầu sách khỏi danh mục (`BR-31`, `BR-32`). Ở Demo Mode, chặn xóa nếu `openCount(state, id) > 0` (`BR-32`), ngược lại lọc bỏ khỏi `state.books`. Ở Live Mode, gửi `PATCH /api/v1/staff/books/${id}` với `{ active: false }` (Soft Delete phía API và Backend từ chối `BOOK_HAS_OPEN_LOANS` nếu còn giao dịch mở). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`id` \| `string` \| Mã định danh đầu sách cần xóa. |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` hoặc lỗi `BOOK_HAS_OPEN_LOANS`. |


###### `StoreProvider.approveLoan()`, `rejectLoan()`, `approveReturn()` và `rejectReturn()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `approveLoan(loanId: string): Promise<Result>`<br>`rejectLoan(loanId: string, reason: string): Promise<Result>`<br>`approveReturn(loanId: string): Promise<Result>`<br>`rejectReturn(loanId: string, reason: string): Promise<Result>` |
| **Mô tả** | Bộ 4 phương thức xử lý phê duyệt mượn/trả cho Thủ thư qua `runMutation`: `approveLoan` gọi `POST /api/v1/staff/loans/${loanId}/approve` (`BR-20`); `rejectLoan` gọi `POST /api/v1/staff/loans/${loanId}/reject` kèm `{ reason }` (`BR-12`); `approveReturn` gọi `POST /api/v1/staff/loans/${loanId}/return/approve` hoàn lại tồn kho khả dụng (`BR-23`); `rejectReturn` gọi `POST /api/v1/staff/loans/${loanId}/return/reject` đưa phiếu về `'Đang mượn'` (`BR-24`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`loanId` \| `string` \| Mã phiếu mượn/trả cần xử lý.<br>`reason` \| `string` \| Lý do từ chối tối thiểu 10 ký tự (dành cho `rejectLoan` và `rejectReturn`). |
| **Giá trị trả về** | `Promise<Result>`: kết quả thực thi và tải lại danh sách phiếu cùng tồn kho sách. |


###### `StoreProvider.approveAccount()` và `rejectAccount()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `approveAccount(userId: string): Promise<Result>`<br>`rejectAccount(userId: string, reason: string): Promise<Result>` |
| **Mô tả** | Duyệt hoặc từ chối từng hồ sơ đăng ký bởi Phó hiệu trưởng (`BR-11`–`BR-13`, `BR-36`). Ở Demo Mode, cập nhật `status`, `rejectReason`, tạo `Notification` (`target: 'account'`) và ghi `LogEntry`. Ở Live Mode, gọi `POST /api/v1/staff/accounts/${userId}/review` với `{ decision: 'APPROVE' }` hoặc `{ decision: 'REJECT', reason }`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`userId` \| `string` \| Mã hồ sơ người mượn đang ở trạng thái `'Chờ duyệt'`.<br>`reason` \| `string` \| Lý do từ chối tối thiểu 10 ký tự (cho `rejectAccount`). |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` hoặc thông báo lỗi. |


###### `StoreProvider.bulkRejectAccounts()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `bulkRejectAccounts(userIds: string[], reason: string): Promise<Result & { updatedCount?: number; skippedCount?: number }>` |
| **Mô tả** | Thực thi nghiệp vụ **Bulk Rejection** đối với các hồ sơ chờ duyệt dành cho `PHT` trên `MembersPage`. Trước tiên chuẩn hóa `clean = reason.trim()` và từ chối ngay nếu `clean.length < 10` (`BR-12`). Ở Demo Mode, loại trùng `userIds`, lọc các hồ sơ có `status === 'Chờ duyệt'` và vai trò thuộc `borrowerRoles`, chuyển sang `'Bị từ chối'` kèm `rejectReason: clean`, phát `Notification` hàng loạt và ghi `LogEntry` `'Từ chối hàng loạt tài khoản'`. Ở Live Mode, áp dụng Concurrency Lock `busyRef` và gọi `POST /api/v1/staff/accounts/bulk-review` với `{ userIds, decision: 'REJECT', reason: clean }`, nhận về `updatedCount` và `skippedCount`, rồi gọi `loadForUser(meUser)`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`userIds` \| `string[]` \| Danh sách ID các tài khoản người mượn được `PHT` chọn.<br>`reason` \| `string` \| Lý do từ chối chung (tối thiểu 10 ký tự sau khi `.trim()`). |
| **Giá trị trả về** | `Promise<Result & { updatedCount?: number; skippedCount?: number }>`: trả về số hồ sơ đã từ chối (`updatedCount`) và số hồ sơ bỏ qua do không hợp lệ/đã xử lý (`skippedCount`). |


###### `StoreProvider.exportBooksExcel()` và `importBooksExcel()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `exportBooksExcel(options?: { template?: boolean }): Promise<Result>`<br>`importBooksExcel(file: File): Promise<Result & { summary?: ImportSummary }>` |
| **Mô tả** | Import/Export danh mục sách `.xlsx` cho `PHT` (`BooksPage` với `canExcel = true`). Khi `APP_MODE === 'demo'`, ủy quyền cho `exportBooksExcelDemo()` và `importBooksExcelDemo()` rồi ghi Audit Log thao tác. Khi `APP_MODE === 'live'`, `exportBooksExcel` gọi `api.download('/staff/books/export' + (options?.template ? '?template=true' : ''), ...)` để tải xuống `mau-nhap-sach-clib.xlsx` hoặc `danh-muc-sach-clib.xlsx`; `importBooksExcel` đóng gói `FormData` (`file`) gửi qua `api.upload('/staff/books/import', formData)` và tải lại dữ liệu. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`options` \| `{ template?: boolean }` (tùy chọn) \| `template: true` để tải xuống Template File nhập sách.<br>`file` \| `File` \| Tệp `.xlsx` được chọn từ `ExcelImportDialog`. |
| **Giá trị trả về** | `Promise<Result>` / `Promise<Result & { summary?: ImportSummary }>`: kết quả Download hoặc bản tóm tắt `ImportSummary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors`). |


###### `StoreProvider.exportAccountsExcel()` và `importAccountsExcel()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `exportAccountsExcel(options?: { status?: string; template?: boolean }): Promise<Result>`<br>`importAccountsExcel(file: File): Promise<Result & { summary?: ImportSummary }>` |
| **Mô tả** | Import/Export danh sách tài khoản người mượn `.xlsx` cho `PHT` trên `MembersPage`. Khi `APP_MODE === 'demo'`, gọi `exportAccountsExcelDemo()` và `importAccountsExcelDemo()`. Khi `APP_MODE === 'live'`, `exportAccountsExcel` xây dựng `URLSearchParams` (`template`, `status`) gọi `api.download('/staff/accounts/export...', ...)`; `importAccountsExcel` gửi `FormData` tới `api.upload('/staff/accounts/import', formData)` và gọi `loadForUser(meUser)`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`options` \| `{ status?: string; template?: boolean }` \| Tùy chọn lọc theo trạng thái hoặc tải Template File `mau-nhap-tai-khoan-clib.xlsx`.<br>`file` \| `File` \| Tệp `.xlsx` chứa danh sách tài khoản người mượn. |
| **Giá trị trả về** | `Promise<Result>` / `Promise<Result & { summary?: ImportSummary }>`: kết quả Export hoặc đối tượng `ImportSummary` kèm lỗi từng dòng. |


###### `ExcelImportDialog` (`handleTemplate()`, `handleImport()`, `resetAndClose()`)


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `ExcelImportDialog(props: { open: boolean; title: string; description: string; columnsHint: string; onClose: () => void; onDownloadTemplate: () => Promise<{ ok: boolean; error?: string }>; onImport: (file: File) => Promise<{ ok: boolean; error?: string; summary?: ImportSummary }> }): JSX.Element` |
| **Mô tả** | Component `Dialog` tái sử dụng cho cả Import sách (`BooksPage`) và Import tài khoản (`MembersPage`). `handleTemplate` gọi `onDownloadTemplate` và bật Toast Notification; `handleImport` khóa nút khi `busy`, gọi `onImport(file)`, hiển thị Banner `summary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`) và danh sách cuộn từng lỗi `Dòng {err.row}: {err.message}`; `resetAndClose` đặt lại `file`, `error`, `summary`, xóa giá trị `<input type="file">` qua `inputRef` rồi gọi `onClose()`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`open` \| `boolean` \| Điều khiển đóng/mở `Dialog`.<br>`title`, `description`, `columnsHint` \| `string` \| Tiêu đề, mô tả và gợi ý cột bắt buộc hiển thị trong `Dialog`.<br>`onDownloadTemplate` \| `() => Promise<{ ok: boolean; error?: string }>` \| Callback tải xuống Template File `.xlsx`.<br>`onImport` \| `(file: File) => Promise<{ ok: boolean; error?: string; summary?: ImportSummary }>` \| Callback thực hiện Upload và Import dữ liệu. |
| **Giá trị trả về** | `JSX.Element`: Dialog Import Excel hoàn chỉnh. |


###### `ExcelClientLib.normalizeHeader()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `normalizeHeader(value: unknown): string` |
| **Mô tả** | Chuẩn hóa tiêu đề cột và giá trị Enum trong `frontend/src/lib/excel.ts`: ép chuỗi, phân rã Unicode `NFD`, loại bỏ dấu thanh tiếng Việt (`[\u0300-\u036f]`), chuyển `đ`/`Đ` thành `d`, chuyển chữ thường, thay chuỗi ký tự không phải chữ-số thành một khoảng trắng và `.trim()`. Cho phép đối chiếu linh hoạt các tên cột tiếng Việt có dấu, không dấu và tiếng Anh (ví dụ `'Cột'` / `'cot'` / `'column'`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`value` \| `unknown` \| Giá trị ô tiêu đề đọc từ Sheet Excel. |
| **Giá trị trả về** | `string`: khóa tiêu đề đã chuẩn hóa (ASCII chữ thường). |


###### `ExcelClientLib.exportBooksExcelDemo()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `exportBooksExcelDemo(books: Book[], availableFn: (bookId: string) => number, template?: boolean): Promise<void>` |
| **Mô tả** | Dùng `writeXlsxFile` (`write-excel-file/browser`) thực hiện Export tệp `.xlsx` phía Client ở Demo Mode. Khi `template = true`, tạo Sheet `'Sach'` với 6 cột (`'Cột'`, `'Mã sách'`, `'Tên sách'`, `'Loại sách'`, `'Số lượng'`, `'Ghi chú'`) và 2 dòng mẫu rồi tải về `mau-nhap-sach-clib.xlsx`. Khi `template = false`, Export 8 cột (`'ID'`, `'Cột'`, `'Mã sách'`, `'Tên sách'`, `'Loại sách'`, `'Số lượng'`, `'Khả dụng'`, `'Ghi chú'`) ra tệp `danh-muc-sach-clib.xlsx`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`books` \| `Book[]` \| Danh sách đầu sách hiện có trong Store.<br>`availableFn` \| `(bookId: string) => number` \| Callback tính số bản khả dụng từng đầu sách.<br>`template` \| `boolean` (mặc định `false`) \| `true` để Export Template File. |
| **Giá trị trả về** | `Promise<void>`: kích hoạt trình duyệt Download tệp `.xlsx`. |


###### `ExcelClientLib.importBooksExcelDemo()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `importBooksExcelDemo(file: File, existingBooks: Book[], openCountFn: (bookId: string) => number): Promise<{ books: Book[]; summary: ImportSummary }>` |
| **Mô tả** | Dùng `readSheet` (`read-excel-file/browser`) đọc Sheet đầu tiên, kiểm tra đủ 5 cột bắt buộc (`'Cột'`, `'Mã sách'`, `'Tên sách'`, `'Loại sách'`, `'Số lượng'`). Duyệt từng dòng: kiểm tra không rỗng, phân tích `parseBookType()`, kiểm tra số nguyên `>= 0`. Tìm bản ghi khớp theo `'ID'` hoặc `'Mã sách'` (không phân biệt hoa/thường): nếu tồn tại thì kiểm tra không trùng `code` với sách khác và `total >= openCountFn(target.id)` (`BR-30`) rồi cập nhật; nếu chưa có thì tạo `Book` mới. Các dòng lỗi được ghi vào `summary.errors` và cộng `skippedCount` mà không làm hỏng các dòng hợp lệ khác. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`file` \| `File` \| Tệp `.xlsx` người dùng Upload.<br>`existingBooks` \| `Book[]` \| Danh mục sách hiện tại.<br>`openCountFn` \| `(bookId: string) => number` \| Callback lấy số giao dịch mở để kiểm tra `BR-30`. |
| **Giá trị trả về** | `Promise<{ books: Book[]; summary: ImportSummary }>`: danh sách sách mới sau Upsert và `ImportSummary`. |


###### `ExcelClientLib.exportAccountsExcelDemo()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `exportAccountsExcelDemo(users: User[], template?: boolean): Promise<void>` |
| **Mô tả** | Export danh sách tài khoản người mượn (`BORROWER_ROLES`) hoặc Template File nhập tài khoản ở Demo Mode bằng `writeXlsxFile`. Các ô `'SĐT'` và `'Số CCCD'` được định dạng chuỗi (`{ type: String, format: '@' }`) để tránh mất số `0` ở đầu trong Excel. Xuất tệp `mau-nhap-tai-khoan-clib.xlsx` (kèm cột `'Mật khẩu'`) khi `template = true`, hoặc `tai-khoan-clib.xlsx` khi `template = false`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`users` \| `User[]` \| Toàn bộ danh sách người dùng trong Store.<br>`template` \| `boolean` (mặc định `false`) \| `true` để Export Template File. |
| **Giá trị trả về** | `Promise<void>`: kích hoạt Download tệp `.xlsx`. |


###### `ExcelClientLib.importAccountsExcelDemo()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `importAccountsExcelDemo(file: File, existingUsers: User[], today: string): Promise<{ users: User[]; summary: ImportSummary }>` |
| **Mô tả** | Đọc tệp `.xlsx` tài khoản và thực hiện Upsert ở Demo Mode: bắt buộc có 3 cột `'Họ tên'`, `'SĐT'`, `'Vai trò'`; chuẩn hóa SĐT (`normalizePhoneCell`) và CCCD 12 số (`normalizeCccdCell`); chỉ cho phép 4 vai trò người mượn (`parseBorrowerRole` chặn `TT`/`PHT`/`AD`); chặn đặt trạng thái `'Bị khóa'` (`parseAccountStatus`); bắt buộc `'Lý do từ chối'` `>= 10` ký tự nếu trạng thái là `'Bị từ chối'`; bắt buộc `'Lớp'` + `'Năm sinh'` cho `HSSV` và `'Khoa/Đơn vị'` cho `CB`/`NV`/`GV`. Khi tạo mới bắt buộc có CCCD hợp lệ, nếu bỏ trống mật khẩu sẽ gán `SEED_PASSWORD` (`'demo1234'`) với `mustChangePassword = true`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`file` \| `File` \| Tệp `.xlsx` danh sách tài khoản.<br>`existingUsers` \| `User[]` \| Danh sách người dùng hiện có.<br>`today` \| `string` \| Ngày hệ thống ISO để gán `createdAt`/`consentAt`. |
| **Giá trị trả về** | `Promise<{ users: User[]; summary: ImportSummary }>`: danh sách người dùng cập nhật và `ImportSummary` kèm lỗi theo dòng. |


---


##### 4.6.1.2.4 Quản trị Admin, `AppShell`, API Client và Mapper


###### 4.6.1.2.4.1 Tổng quan


Nhóm này bao gồm các trang điều hành của `PHT` (`PhtDashboard`) và `ADMIN` (`AdminDashboard`, `LogsPage`, `PermissionsPage`, `CreateInternal`), Layout khung ứng dụng (`AppShell`, `RequireRole`, `ToastProvider`, `DemoPanel`), lớp HTTP Transport (`api.ts`), lớp DTO Mapping (`mappers.ts`) và các tiện ích ngày giờ (`date.ts`).


```mermaid
classDiagram
  class AppShell {
    -bellOpen: boolean
    +onLogout() void
    +pendingRoute(n) string
  }

  class RequireRole {
    +roles: RoleList
    +children: ReactNode
  }

  class ToastProvider {
    -t: ToastState
    +show(msg, kind) void
  }

  class PhtDashboard {
    +render() JSX
  }

  class AdminDashboard {
    +render() JSX
  }

  class LogsPage {
    -action: string
    -from: string
    -to: string
    -page: number
    +render() JSX
  }

  class PermissionsPage {
    -q: string
    -page: number
    -create: boolean
    -pick: string
    -roleTo: Role
    -confirm: LockConfirm
    -pwFor: string
    +runConfirm() Promise~void~
    +savePassword(e) Promise~void~
  }

  class StoreAdminSlice {
    +refresh() Promise~void~
    +setAccountLock(userId, locked) Promise~Result~
    +createInternalUser(u) Promise~Result~
    +setRole(userId, role) Promise~Result~
    +resetPassword(userId) Promise~Result~
    +adminSetPassword(userId, newPw) Promise~Result~
    +markRead(id) Promise~void~
    +markAllRead() Promise~void~
  }

  class ApiClient {
    +APP_MODE: AppMode
    +get(path) Promise~T~
    +post(path, body) Promise~T~
    +patch(path, body) Promise~T~
    +upload(path, formData) Promise~T~
    +download(path, fallbackFilename) Promise~void~
  }

  class MappersModule {
    +BOOK_TYPE_TO_API: Record
    +mapUser(u) User
    +mapBook(b) Book
    +mapLoan(l) Loan
    +mapNotification(n) Notification
    +mapAudit(a) LogEntry
  }

  class DateUtils {
    +todayISO() string
    +addDays(iso, days) string
    +nextWorkday(iso) string
    +diffDays(from, to) number
    +fmtDate(iso) string
    +fmtDateTime(iso) string
  }

  AppShell --> StoreAdminSlice : gọi logout, markRead, markAllRead
  AppShell --> DateUtils : định dạng ngày hiện tại và giờ NOTIFICATION
  RequireRole --> StoreAdminSlice : kiểm tra me.role
  PermissionsPage --> StoreAdminSlice : gọi khóa, vai trò, mật khẩu và createInternalUser
  LogsPage --> DateUtils : định dạng dấu thời gian AUDIT LOG
  StoreAdminSlice --> ApiClient : gửi HTTP REQUEST kèm COOKIE
  StoreAdminSlice --> MappersModule : ánh xạ BACKEND DTO sang DOMAIN
  StoreAdminSlice --> DateUtils : xử lý todayISO và diffDays
```


**Hình 4.20:** Sơ đồ lớp phía Client — Quản trị Admin, `AppShell`, API Client và Mapper


###### 4.6.1.2.4.2 Chi tiết lớp và phương thức


###### `StoreProvider.refresh()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `refresh(): Promise<void>` |
| **Mô tả** | Khởi tạo hoặc làm mới toàn bộ Session State ở Live Mode. Gọi `GET /api/v1/auth/me` để xác thực Session Cookie `clib_session`: nếu hợp lệ thì ánh xạ `BackendUserDto` qua `mapUser()`, gán `meUser` và gọi `loadForUser(user)` để tải song song (`Promise.all`) danh mục sách, Notification, phiếu mượn, tài khoản và Audit Log đúng theo quyền hạn vai trò; nếu gặp lỗi `401` thì đặt `meUser = null` và làm sạch `State`. |
| **Tham số** | Không có |
| **Giá trị trả về** | `Promise<void>`: hoàn tất nạp dữ liệu Session từ Server. |


###### `StoreProvider.setAccountLock()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `setAccountLock(userId: string, locked: boolean): Promise<Result>` |
| **Mô tả** | Khóa hoặc mở khóa tài khoản người dùng từ `PermissionsPage` (`ADMIN`) thông qua `runMutation`, gửi `PATCH /api/v1/admin/users/${userId}` với `{ isLocked: locked }`. Server từ chối khóa nếu người dùng còn giao dịch mượn đang mở hoặc tự khóa chính mình. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`userId` \| `string` \| Mã tài khoản cần khóa/mở khóa.<br>`locked` \| `boolean` \| `true` để khóa, `false` để mở khóa. |
| **Giá trị trả về** | `Promise<Result>`: kết quả cập nhật trạng thái khóa. |


###### `StoreProvider.createInternalUser()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `createInternalUser(u: { name: string; phone: string; cccd: string; role: Role }): Promise<Result>` |
| **Mô tả** | Tạo tài khoản nhân sự nội bộ (`TT`, `PHT`, `AD`) từ Dialog `CreateInternal` trên `PermissionsPage`. Gọi `runMutation` gửi `POST /api/v1/admin/users` kèm mật khẩu tạm mặc định `'tam1234'` để buộc đổi mật khẩu ở lần đăng nhập đầu tiên (`mustChangePassword`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`u` \| `{ name: string; phone: string; cccd: string; role: Role }` \| Thông tin định danh và vai trò nội bộ của nhân sự mới. |
| **Giá trị trả về** | `Promise<Result>`: `{ ok: true }` hoặc lỗi trùng CCCD/SĐT. |


###### `StoreProvider.setRole()`, `resetPassword()` và `adminSetPassword()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `setRole(userId: string, role: Role): Promise<Result>`<br>`resetPassword(userId: string): Promise<Result>`<br>`adminSetPassword(userId: string, newPw: string): Promise<Result>` |
| **Mô tả** | Bộ phương thức quản trị tài khoản của `AD`: `setRole` gửi `PATCH /api/v1/admin/users/${userId}` với `{ role }`; `adminSetPassword` gửi `{ resetPassword: newPw }` để Admin đặt lại mật khẩu cụ thể (không ghi mật khẩu vào Audit Log); `resetPassword` đặt lại về mật khẩu tạm `'tam1234'`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`userId` \| `string` \| Mã tài khoản mục tiêu.<br>`role` \| `Role` \| Vai trò mới được gán.<br>`newPw` \| `string` \| Mật khẩu mới thỏa mãn `BR-06`. |
| **Giá trị trả về** | `Promise<Result>`: kết quả thực thi và tải lại danh sách người dùng. |


###### `StoreProvider.markRead()` và `markAllRead()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `markRead(id: string): Promise<void>`<br>`markAllRead(): Promise<void>` |
| **Mô tả** | Đánh dấu đã đọc một Notification hoặc toàn bộ Notification chưa đọc trong danh sách của Notification Bell tại `AppShell`. Gọi `PATCH /api/v1/notifications/${id}` (hoặc `Promise.all` cho các mục `!n.read`) và thực hiện Optimistic Update `read: true` trong `state.notifications`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`id` \| `string` \| Mã Notification cần đánh dấu đã đọc (`markRead`). |
| **Giá trị trả về** | `Promise<void>`: hoàn tất cập nhật trạng thái Notification. |


###### `ApiClient.get()`, `post()` và `patch()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `api.get<T>(path: string): Promise<T>`<br>`api.post<T>(path: string, body?: unknown): Promise<T>`<br>`api.patch<T>(path: string, body?: unknown): Promise<T>` |
| **Mô tả** | Bộ phương thức gọi JSON REST API chuẩn hóa trên hàm nội bộ `request<T>(path, options)` trong `frontend/src/lib/api.ts`. Tự động gắn tiền tố `API_BASE` (`/api/v1` hoặc `VITE_API_BASE_URL`), Header `'Content-Type': 'application/json'`, tùy chọn `credentials: 'include'` để đính kèm HttpOnly Cookie `clib_session`. Nếu `res.status === 204` trả về `undefined`; nếu `!res.ok` tra cứu `body.error?.code` trong Mapping Dictionary `ERROR_MESSAGES_VI` và ném `ApiError(res.status, code, friendlyMessage)`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`path` \| `string` \| Đường dẫn tương đối sau `/api/v1` (ví dụ `'/books?limit=500'`).<br>`body` \| `unknown` (tùy chọn) \| Dữ liệu JSON được Serialize bằng `JSON.stringify(body)` (với `post` và `patch`). |
| **Giá trị trả về** | `Promise<T>`: JSON Response từ Server (`{ data, nextCursor? }`). |


###### `ApiClient.upload()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `api.upload<T>(path: string, formData: FormData): Promise<T>` |
| **Mô tả** | Gửi HTTP `POST` Request dạng `multipart/form-data` (không đặt thủ công `Content-Type` để trình duyệt tự sinh `boundary`) kèm `credentials: 'include'`, phục vụ Upload tệp `.xlsx` lên `/staff/books/import` và `/staff/accounts/import`. Xử lý Error Code qua `ERROR_MESSAGES_VI` và ném `ApiError` nếu thất bại. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`path` \| `string` \| Đường dẫn Endpoint nhận tệp Upload.<br>`formData` \| `FormData` \| Đối tượng `FormData` chứa trường `'file'`. |
| **Giá trị trả về** | `Promise<T>`: JSON Response chứa `ImportSummary` từ Server. |


###### `ApiClient.download()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `api.download(path: string, fallbackFilename: string): Promise<void>` |
| **Mô tả** | Download luồng nhị phân tệp `.xlsx` (`GET` với `credentials: 'include'`). Nếu `!res.ok` đọc JSON lỗi và ném `ApiError`; nếu thành công đọc `res.blob()`, trích xuất tên tệp từ Header `Content-Disposition` qua `parseFilename()`, tạo URL tạm (`URL.createObjectURL`), kích hoạt thẻ `<a download>` ẩn để trình duyệt lưu tệp và giải phóng bộ nhớ bằng `URL.revokeObjectURL()`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`path` \| `string` \| Đường dẫn API Export Excel (ví dụ `'/staff/books/export?template=true'`).<br>`fallbackFilename` \| `string` \| Tên tệp mặc định nếu Response không có Header `Content-Disposition`. |
| **Giá trị trả về** | `Promise<void>`: hoàn tất quá trình Download tệp xuống máy người dùng. |


###### `Mappers.mapUser()`, `mapBook()`, `mapLoan()`, `mapNotification()` và `mapAudit()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `mapUser(u: BackendUserDto): User`<br>`mapBook(b: BackendBookDto): Book`<br>`mapLoan(l: BackendLoanDto): Loan`<br>`mapNotification(n: BackendNotificationDto): Notification`<br>`mapAudit(a: BackendAuditDto): LogEntry` |
| **Mô tả** | Tầng DTO Mapping từ cấu trúc MongoDB/Express (`_id`, `totalCopies`, `department`, `avatarRef`, `borrowerId`, `bookTitleSnapshot`, `bookLocationSnapshot`, `borrowedAt`, `dueAt`, `recipientId`, `targetResource`, `timestamp`) sang Domain Model giao diện tiếng Việt (`id`, `total`, `dept`, `avatar`, `userId`, `bookTitle`, `bookLocation`, `borrowDate`, `dueDate`, `read`, `text`). Đặc biệt: `mapUser` ưu tiên `u.isLocked ? 'Bị khóa' : ACCOUNT_STATUS_MAP[u.status]` và giữ `cccd: ''`, `password: ''`; `mapBook` ánh xạ `code` Fallback `b._id.slice(-6).toUpperCase()`, `column` Fallback `b.location \|\| ''` và giữ `availableCopies`; `mapLoan` ánh xạ 6 trạng thái `BackendLoanDto['status']` sang `LoanStatus`. |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`u` / `b` / `l` / `n` / `a` \| `Backend*Dto` \| Đối tượng JSON nhận từ API `/api/v1/*`. |
| **Giá trị trả về** | `User` / `Book` / `Loan` / `Notification` / `LogEntry`: Domain Entity chuẩn hóa dùng trong `StoreProvider` và React Component. |


###### `DateUtils.addDays()`, `nextWorkday()` và `diffDays()`


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `addDays(iso: string, days: number): string`<br>`nextWorkday(iso: string): string`<br>`diffDays(from: string, to: string): number` |
| **Mô tả** | Các hàm tính toán ngày lịch theo chuẩn ISO `yyyy-MM-dd` trên UTC nhằm tránh lệch múi giờ DST (`NFR-11`). `addDays` cộng `days` ngày (dùng để dự kiến hạn trả +7 ngày trên `BorrowSlip` theo `BR-17`); `nextWorkday` bỏ qua Thứ Bảy (`6`) và Chủ Nhật (`0`); `diffDays` tính số ngày chênh lệch từ `from` đến `to` (âm nếu `to` trước `from`, dùng cho `lateDays` và `isDueSoon`). |
| **Tham số** | **Tên** \| **Kiểu** \| **Mô tả**<br>`iso`, `from`, `to` \| `string` \| Chuỗi ngày dạng `yyyy-MM-dd`.<br>`days` \| `number` \| Số ngày cần cộng thêm. |
| **Giá trị trả về** | `string` (với `addDays`, `nextWorkday`) hoặc `number` (với `diffDays`). |


---


### 4.6.2 Thiết kế Application Server


Tầng **Application Server** của hệ thống **Thư viện số C-Libary (C-Lib)** được xây dựng bằng **Node.js**, **Express 5** (`express ^5.3.0`), **TypeScript** và **MongoDB / Mongoose ODM** (`mongoose ^9.13.2`), đặt tại thư mục `backend/src/`. Kiến trúc máy chủ được tổ chức theo mô hình **Modular Layered Architecture**, tách bạch rõ ràng giữa lớp khởi tạo hạ tầng (`index.ts`, `config/db.ts`), lớp `MIDDLEWARE` (`middleware/`), lớp tiện ích dùng chung (`shared/`), và 6 **Module** nghiệp vụ độc lập trong `modules/` (`auth`, `accounts`, `catalog`, `loans`, `notifications`, `audit`).


**Entry Point** duy nhất của ứng dụng máy chủ là tệp `backend/src/index.ts`, đảm nhiệm hai chế độ vận hành song song:
1. **Chế độ Serverless trên Vercel (`process.env.VERCEL` được thiết lập)**: Module xuất mặc định thực thể Express `app` (`export default app`) để Vercel Serverless Functions tiếp nhận các **HTTP Requests** định tuyến từ `/api/(.*)`. Với mọi yêu cầu đi qua tiền tố `/api`, một **Middleware** kết nối theo yêu cầu (`app.use('/api', ...)`) gọi `await connectDB()` trước khi chuyển tiếp xuống **Business Router**.
2. **Chế độ Local Server / Standalone Node (`!process.env.VERCEL`)**: Máy chủ chủ động gọi `connectDB()` khi khởi động và chỉ mở cổng lắng nghe HTTP (`app.listen(PORT)`) sau khi kết nối MongoDB thành công (mặc định `PORT = process.env.PORT || 5000`).


Thứ tự chuỗi xử lý **Middleware Pipeline** toàn cục trong `backend/src/index.ts` được cấu hình chặt chẽ từ trên xuống dưới:
- `helmet()`: Thiết lập các **HTTP Security Headers** bảo vệ chống **XSS**, **Clickjacking** và rò rỉ thông tin **Header**.
- `cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', credentials: true })`: Cho phép **Frontend SPA** gửi kèm **HttpOnly Cookie** phiên đăng nhập (`clib_session`) qua **CORS**.
- `express.json({ limit: '10mb' })`: Giải mã **JSON Payload** với giới hạn `10mb` để hỗ trợ tải lên ảnh chân dung mã hóa **Base64 Data URL** (`avatarRef`) trong luồng đăng ký (`POST /api/v1/auth/register`) và gửi lại hồ sơ bị từ chối (`PATCH /api/v1/me/profile`).
- `cookieParser()`: Phân tích **Cookie** từ Header `Cookie` vào `req.cookies` để **Middleware** `authenticate` đọc `clib_session`.
- `app.use('/api', ...)`: Đảm bảo kết nối **Database** thông qua `connectDB()`.
- Các **System Endpoints**: `GET /api/health` (kiểm tra trạng thái máy chủ và `mongoose.connection.readyState === 1`) và `GET /api/v1/openapi.json` (trả về đặc tả `openApiSpec`).
- Gắn 6 **Business Routers** dưới tiền tố `/api/v1`: `authRouter`, `accountsRouter`, `catalogRouter`, `loansRouter`, `notificationRouter`, `auditRouter`.
- `app.use(errorHandler)`: **Middleware** xử lý lỗi tập trung ở cuối chuỗi, chuẩn hóa mọi `AppError` và lỗi không mong muốn kèm `correlationId`.


---


#### 4.6.2.1 Sơ đồ Package phía Server


Cấu trúc mã nguồn phía Server tại `backend/src/` được phân chia thành các **Packages** chức năng với hướng phụ thuộc một chiều rõ ràng từ tầng truyền tải HTTP (`index`, `*.routes.ts`, `*.controller.ts`) xuống tầng dịch vụ nghiệp vụ (`*.service.ts`), tầng mô hình miền (`*.model.ts`), và tầng hạ tầng / tiện ích dùng chung (`config`, `middleware`, `shared`).


```mermaid
flowchart TD
    INDEX["index.ts (Điểm khởi chạy Express App)"] --> CONFIG["config/ (db.ts)"]
    INDEX --> OPENAPI["openapi.ts (openApiSpec)"]
    INDEX --> MW["middleware/ (authenticate, authorize, validate, upload, errorHandler)"]

    INDEX --> MOD_AUTH["modules/auth/ (routes, controller, service)"]
    INDEX --> MOD_ACC["modules/accounts/ (routes, controller, service, user.model)"]
    INDEX --> MOD_CAT["modules/catalog/ (routes, controller, service, book.model)"]
    INDEX --> MOD_LOAN["modules/loans/ (routes, controller, service, loan.model)"]
    INDEX --> MOD_NOTIF["modules/notifications/ (routes, controller, service, notification.model)"]
    INDEX --> MOD_AUDIT["modules/audit/ (routes, controller, service, audit.model)"]

    MOD_AUTH --> MW
    MOD_AUTH --> SHARED["shared/ (errors.ts, excel.ts)"]
    MOD_AUTH --> MOD_ACC
    MOD_AUTH --> MOD_NOTIF
    MOD_AUTH --> MOD_AUDIT

    MOD_ACC --> MW
    MOD_ACC --> SHARED
    MOD_ACC --> MOD_AUTH
    MOD_ACC --> MOD_NOTIF
    MOD_ACC --> MOD_AUDIT

    MOD_CAT --> MW
    MOD_CAT --> SHARED
    MOD_CAT --> MOD_LOAN
    MOD_CAT --> MOD_AUDIT
    MOD_CAT --> MOD_ACC

    MOD_LOAN --> MW
    MOD_LOAN --> SHARED
    MOD_LOAN --> MOD_CAT
    MOD_LOAN --> MOD_ACC
    MOD_LOAN --> MOD_NOTIF
    MOD_LOAN --> MOD_AUDIT

    MOD_NOTIF --> MW
    MOD_NOTIF --> SHARED

    MOD_AUDIT --> MW
    MOD_AUDIT --> MOD_ACC

    MW --> SHARED

    SCRIPTS["scripts/seed.ts (Công cụ Seed CLI)"] --> CONFIG
    SCRIPTS --> MOD_ACC
    SCRIPTS --> MOD_CAT
    SCRIPTS --> MOD_LOAN
    SCRIPTS --> MOD_NOTIF
    SCRIPTS --> MOD_AUDIT
    SCRIPTS --> MOD_AUTH
```


**Hình 4.21:** Sơ đồ Package của Application Server (`backend/src/`)


Bảng dưới đây tóm tắt vai trò, thành phần thực tế và quan hệ phụ thuộc của từng **Package** trong mã nguồn `backend/src/`:


| Package | Đường dẫn | Thành phần chính | Phụ thuộc chính |
| :--- | :--- | :--- | :--- |
| **Điểm khởi chạy ứng dụng & Hợp đồng API** | `backend/src/` | `index.ts`, `openapi.ts` | `config`, `middleware`, 6 Router của các Module, `express`, `helmet`, `cors`, `cookie-parser`, `mongoose` |
| **Cấu hình Database** | `backend/src/config/` | `db.ts` (`connectDB`) | `mongoose`, `process.env.MONGODB_URI` |
| **Middleware** | `backend/src/middleware/` | `authenticate.ts`, `authorize.ts`, `validate.ts`, `upload.ts`, `error-handler.ts` | `shared/errors.ts`, `jsonwebtoken`, `zod`, `multer`, `crypto` |
| **Tiện ích dùng chung** | `backend/src/shared/` | `errors.ts` (`AppError`, `Errors`), `excel.ts` (`ExcelSharedEngine`) | `exceljs` |
| **Module Xác thực** | `backend/src/modules/auth/` | `auth.routes.ts`, `auth.controller.ts`, `auth.service.ts` | `UserModel`, `auditService`, `notificationService`, `middleware`, `shared/errors`, `bcryptjs`, `jsonwebtoken`, `express-rate-limit` |
| **Module Tài khoản** | `backend/src/modules/accounts/` | `accounts.routes.ts`, `accounts.controller.ts`, `accounts.service.ts`, `user.model.ts` | `hashCccd`, `auditService`/`AuditEventModel`, `notificationService`/`NotificationModel`, `middleware`, `shared/errors`, `shared/excel` |
| **Module Danh mục sách** | `backend/src/modules/catalog/` | `catalog.routes.ts`, `catalog.controller.ts`, `catalog.service.ts`, `book.model.ts` | `LoanModel` (`OPEN_LOAN_STATUSES`), `auditService`, `Role`, `middleware`, `shared/errors`, `shared/excel` |
| **Module Mượn/Trả sách** | `backend/src/modules/loans/` | `loans.routes.ts`, `loans.controller.ts`, `loans.service.ts`, `loan.model.ts` | `BookModel`, `UserModel`, `notificationService`, `auditService`, `middleware`, `shared/errors` |
| **Module Thông báo** | `backend/src/modules/notifications/` | `notification.routes.ts`, `notification.controller.ts`, `notification.service.ts`, `notification.model.ts` | `middleware/authenticate`, `shared/errors` |
| **Module Kiểm toán** | `backend/src/modules/audit/` | `audit.routes.ts`, `audit.controller.ts`, `audit.service.ts`, `audit.model.ts` | `Role` (`user.model.ts`), `middleware/authenticate`, `middleware/authorize` |
| **Script Seed dữ liệu CLI** | `backend/src/scripts/` | `seed.ts` (`runSeed`) | `connectDB`, 5 Mongoose Models, `hashCccd`, `bcryptjs`, `dotenv` |


---


#### 4.6.2.2 Sơ đồ lớp và thiết kế chi tiết phía Server


Thiết kế chi tiết tầng **Application Server** được chia thành bốn **Packages** chức năng theo cấu trúc phân lớp từ dữ liệu cốt lõi đến giao diện **RESTful API**:
1. **`4.6.2.2.1` Package Domain Models & Schemas**: Đặc tả 5 mô hình thực thể (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`), các kiểu định danh trạng thái/vai trò, ràng buộc dữ liệu, **MongoDB Indexes** và các phương thức truy vấn/cập nhật **ODM**.
2. **`4.6.2.2.2` Package Infrastructure, Middleware & Shared Utilities**: Đặc tả quản lý kết nối `connectDB()`, chuỗi **Middleware** bảo mật/**Authentication**/**Authorization**/**Validation**/tải tệp Excel/**Error Handling**, bộ xử lý Excel phía Server (`shared/excel.ts`), đặc tả `openApiSpec` và công cụ `SEED` dữ liệu mẫu `seed.ts`.
3. **`4.6.2.2.3` Package Business Services**: Đặc tả chi tiết 6 lớp dịch vụ thực thi các quy tắc nghiệp vụ `BR-01`..`BR-37` và **MongoDB Transaction** (trình bày tại mục `4.6.2.2.3`).
4. **`4.6.2.2.4` Package RESTful Controllers & API Endpoints**: Đặc tả đầy đủ 34 **RESTful Endpoints** kèm **Zod Validation Schema** và ma trận phân quyền **RBAC** (trình bày tại mục `4.6.2.2.4`).


---


##### 4.6.2.2.1 Package Domain Models & Schemas


###### 4.6.2.2.1.1 Tổng quan Package Domain Models


**Package Models** định nghĩa toàn bộ **MongoDB Schema** thông qua Mongoose `Schema<T>` và `mongoose.model<T>()`. Các kiểu TypeScript (`BorrowerRole`, `Role`, `AccountStatus`, `BookType`, `LoanStatus`, `NotificationTarget`) được đồng bộ trực tiếp với ràng buộc `enum` ở tầng cơ sở dữ liệu, giúp đảm bảo **Type Safety** từ tầng **Controller**/**Service** đến tầng lưu trữ bền vững.


```mermaid
classDiagram
    namespace Models {
        class Role {
            <<enumeration>>
            HSSV
            CB
            NV
            GV
            TT
            PHT
            AD
        }

        class AccountStatus {
            <<enumeration>>
            PENDING
            APPROVED
            REJECTED
        }

        class BookType {
            <<enumeration>>
            TEXTBOOK
            REFERENCE
            NOVEL
            OTHER
        }

        class LoanStatus {
            <<enumeration>>
            PENDING_BORROW
            BORROWED
            PENDING_RETURN
            RETURNED
            BORROW_REJECTED
            CANCELLED
        }

        class NotificationTarget {
            <<enumeration>>
            loans
            approvals
            account
            history
            books
            none
        }

        class UserModel {
            +ObjectId _id
            +String legacyId
            +String name
            +String phone
            +String cccdHash
            +String passwordHash
            +Role role
            +AccountStatus status
            +Boolean isLocked
            +String className
            +Number birthYear
            +String department
            +String avatarRef
            +String rejectReason
            +Date consentAt
            +Boolean mustChangePassword
            +Date createdAt
            +Date updatedAt
        }

        class BookModel {
            +ObjectId _id
            +String legacyId
            +String code
            +String column
            +String title
            +BookType type
            +String location
            +Number totalCopies
            +String note
            +Boolean active
            +Date createdAt
            +Date updatedAt
        }

        class LoanModel {
            +ObjectId _id
            +String legacyId
            +ObjectId borrowerId
            +ObjectId bookId
            +String bookTitleSnapshot
            +String bookLocationSnapshot
            +LoanStatus status
            +Date requestedAt
            +Date borrowedAt
            +Date dueAt
            +Date returnRequestedAt
            +Date returnedAt
            +ObjectId approvedBy
            +ObjectId rejectedBy
            +ObjectId returnApprovedBy
            +ObjectId returnRejectedBy
            +String rejectReason
            +String returnRejectReason
            +Number version
            +Date createdAt
            +Date updatedAt
            +OPEN_LOAN_STATUSES LoanStatus[]
        }

        class NotificationModel {
            +ObjectId _id
            +String legacyId
            +ObjectId recipientId
            +String type
            +String message
            +NotificationTarget targetResource
            +Date readAt
            +Date createdAt
            +Date updatedAt
        }

        class AuditEventModel {
            +ObjectId _id
            +ObjectId actorId
            +String actorRole
            +String action
            +String targetType
            +String targetId
            +Date timestamp
            +String reason
            +String correlationId
        }
    }

    UserModel --> Role : "role"
    UserModel --> AccountStatus : "status"
    BookModel --> BookType : "type"
    LoanModel --> LoanStatus : "status"
    LoanModel --> UserModel : "borrowerId / nhân viên duyệt"
    LoanModel --> BookModel : "bookId (có thể NULL sau khi xóa)"
    NotificationModel --> UserModel : "recipientId"
    NotificationModel --> NotificationTarget : "targetResource"
    AuditEventModel --> UserModel : "actorId (có thể NULL cho System)"
```


**Hình 4.22:** Sơ đồ lớp Package Domain Models & Mongoose Schemas (`Models`)


---


###### 4.6.2.2.1.2 Chi tiết lớp `UserModel` (`IUser` & `userSchema`)


- **Tệp mã nguồn**: `backend/src/modules/accounts/user.model.ts`
- **MongoDB Collection**: `users` (tùy chọn `{ timestamps: true }`)
- **Kiểu dữ liệu hỗ trợ**:
  - `BorrowerRole = 'HSSV' | 'CB' | 'NV' | 'GV'`
  - `Role = BorrowerRole | 'TT' | 'PHT' | 'AD'`
  - `AccountStatus = 'PENDING' | 'APPROVED' | 'REJECTED'`


**Các trường Schema & Indexes (`userSchema`)**:


| Trường | Kiểu TypeScript / Mongoose | Bắt buộc | Mặc định, Ràng buộc & Indexes |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | **Primary Key** tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` (mã tham chiếu dữ liệu **Seed** / **Migration**) |
| `name` | `String` | Có | `trim: true` |
| `phone` | `String` | Có | `unique: true, trim: true` (SĐT 10 chữ số theo `BR-05`) |
| `cccdHash` | `String` | Có | `unique: true` (**SHA-256 Hash** của số CCCD 12 chữ số theo `BR-04`, `BR-08`) |
| `passwordHash` | `String` | Có | **BcryptJS Hash** (hệ số 10) |
| `role` | `String` (`Role`) | Có | `enum: ['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD']` |
| `status` | `String` (`AccountStatus`) | Không | `enum: ['PENDING', 'APPROVED', 'REJECTED']`, `default: 'PENDING'`, `index: true` |
| `isLocked` | `Boolean` | Không | `default: false`, `index: true` |
| `className` | `String` | Không | `trim: true` (dành cho `HSSV` theo `BR-02`) |
| `birthYear` | `Number` | Không | Năm sinh (dành cho `HSSV` theo `BR-02`) |
| `department` | `String` | Không | `trim: true` (dành cho `CB`, `NV`, `GV` theo `BR-03`) |
| `avatarRef` | `String \| null` | Không | `default: null` (lưu **Base64 Data URL** ảnh chân dung `BR-07`) |
| `rejectReason` | `String` | Không | `trim: true` (lý do từ chối tối thiểu 10 ký tự theo `BR-12`) |
| `consentAt` | `Date` | Có | `default: () => new Date()` (thời điểm đồng ý xử lý dữ liệu cá nhân) |
| `mustChangePassword` | `Boolean` | Không | `default: false` (bật `true` khi quản trị viên tạo tài khoản nội bộ hoặc đặt lại mật khẩu) |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |


**Chi tiết phương thức (`UserModel`)**:


**`UserModel.findOne()`**
- **Chữ ký hàm**: `UserModel.findOne(filter: FilterQuery<IUser>, projection?: ProjectionType<IUser>): Query<IUser | null, IUser>`
- **Mô tả**: Tìm một **Document** người dùng theo điều kiện duy nhất như `cccdHash` (khi đăng nhập `BR-08` hoặc kiểm tra trùng CCCD `BR-04`), `phone` (kiểm tra trùng SĐT `BR-05`), hoặc tổ hợp `{ _id, status }`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IUser>` | Bộ lọc tìm kiếm (ví dụ `{ cccdHash }` hoặc `{ phone }`) |
  | `projection` | `ProjectionType<IUser>` | Tùy chọn trường trả về (tùy chọn) |
- **Giá trị trả về**: `Query<IUser | null, IUser>` — Trả về **Document** `IUser` đầu tiên khớp hoặc `null`.


**`UserModel.create()`**
- **Chữ ký hàm**: `UserModel.create(docs: Partial<IUser> | Partial<IUser>[]): Promise<IUser | IUser[]>`
- **Mô tả**: Khởi tạo và lưu một hoặc nhiều bản ghi người dùng mới vào **Collection** `users`, thực thi **Schema Validation** (`enum`, `required`) và ràng buộc duy nhất (`phone`, `cccdHash`). Được sử dụng trong `authService.register()`, `accountsService.adminCreateUser()`, `accountsService.importAccountsExcel()`, và `seed.ts`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `docs` | `Partial<IUser> \| Partial<IUser>[]` | Dữ liệu tài khoản mới hoặc mảng tài khoản cần chèn |
- **Giá trị trả về**: `Promise<IUser | IUser[]>` — **Document** `IUser` đã được gán `_id` và `createdAt`/`updatedAt`.


**`UserModel.findOneAndUpdate()`**
- **Chữ ký hàm**: `UserModel.findOneAndUpdate(filter: FilterQuery<IUser>, update: UpdateQuery<IUser>, options?: QueryOptions<IUser>): Query<IUser | null, IUser>`
- **Mô tả**: Thực hiện cập nhật nguyên tử trên bản ghi người dùng khi khớp điều kiện lọc, đảm bảo `BR-36` (mỗi hồ sơ `PENDING` chỉ được PHT duyệt/từ chối một lần bằng bộ lọc `{ _id, status: 'PENDING' }`) hoặc cập nhật hồ sơ gửi lại (`BR-14`) khi `{ _id, status: 'REJECTED' }`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IUser>` | Điều kiện khớp nguyên tử (ví dụ `{ _id: id, status: 'PENDING' }`) |
  | `update` | `UpdateQuery<IUser>` | Các trường cần cập nhật (ví dụ `{ $set: { status: 'APPROVED' } }`) |
  | `options` | `QueryOptions<IUser>` | Tùy chọn như `{ new: true, runValidators: true }` |
- **Giá trị trả về**: `Query<IUser | null, IUser>` — Trả về bản ghi sau cập nhật nếu khớp hoặc `null` nếu trạng thái đã thay đổi trước đó.


**`UserModel.updateMany()`**
- **Chữ ký hàm**: `UserModel.updateMany(filter: FilterQuery<IUser>, update: UpdateQuery<IUser>): Query<UpdateResult, IUser>`
- **Mô tả**: Cập nhật hàng loạt nhiều hồ sơ người dùng đang ở trạng thái `PENDING` trong thao tác `bulkReviewAccounts()` của PHT (`POST /api/v1/staff/accounts/bulk-review`), chuyển trạng thái sang `APPROVED` hoặc `REJECTED` kèm `rejectReason`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IUser>` | Bộ lọc danh sách `_id` và `status: 'PENDING'` |
  | `update` | `UpdateQuery<IUser>` | Dữ liệu trạng thái mới và lý do từ chối (nếu có) |
- **Giá trị trả về**: `Query<UpdateResult, IUser>` — Kết quả chứa `modifiedCount` số lượng hồ sơ đã cập nhật thành công.


---


###### 4.6.2.2.1.3 Chi tiết lớp `BookModel` (`IBook` & `bookSchema`)


- **Tệp mã nguồn**: `backend/src/modules/catalog/book.model.ts`
- **MongoDB Collection**: `books` (tùy chọn `{ timestamps: true }`)
- **Kiểu dữ liệu hỗ trợ**: `BookType = 'TEXTBOOK' | 'REFERENCE' | 'NOVEL' | 'OTHER'`


**Các trường Schema & Indexes (`bookSchema`)**:


| Trường | Kiểu TypeScript / Mongoose | Bắt buộc | Mặc định, Ràng buộc & Indexes |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | **Primary Key** tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` |
| `code` | `String` | Có | `trim: true, index: true` (mã sách chuẩn hóa, ví dụ `GT-001`) |
| `column` | `String` | Có | `trim: true, index: true` (vị trí cột/kệ lưu trữ) |
| `title` | `String` | Có | `trim: true, index: true` (tên đầu sách theo `BR-29`) |
| `type` | `String` (`BookType`) | Có | `enum: ['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER']`, `index: true` |
| `location` | `String` | Không | `trim: true, default: ''` (đồng bộ với `column` khi tạo/sửa) |
| `totalCopies` | `Number` | Có | `min: 0` (tổng số bản sách vật lý theo `BR-29`, `BR-30`) |
| `note` | `String` | Không | `trim: true, default: ''` |
| `active` | `Boolean` | Không | `default: true, index: true` |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |


**Chi tiết phương thức (`BookModel`)**:


**`BookModel.find()`**
- **Chữ ký hàm**: `BookModel.find(filter?: FilterQuery<IBook>): Query<IBook[], IBook>`
- **Mô tả**: Truy vấn danh mục đầu sách theo điều kiện tìm kiếm (`title`/`code`/`column` qua **Regex** đã thoát ký tự đặc biệt), lọc theo `type` và `active` (người mượn chỉ thấy `active: true`; nhân viên xem toàn bộ danh mục và thực hiện **Export** Excel).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IBook>` | Điều kiện lọc danh mục sách |
- **Giá trị trả về**: `Query<IBook[], IBook>` — Danh sách các **Document** `IBook` khớp điều kiện.


**`BookModel.findById()`**
- **Chữ ký hàm**: `BookModel.findById(id: string | Types.ObjectId): Query<IBook | null, IBook>`
- **Mô tả**: Lấy thông tin chi tiết một đầu sách theo `_id` để kiểm tra tính khả dụng (`BR-18`) khi tạo yêu cầu mượn, kiểm tra `totalCopies >= openLoans` (`BR-30`) khi cập nhật sách, hoặc lấy **Snapshot** tiêu đề/vị trí sách.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `id` | `string \| Types.ObjectId` | Định danh **ObjectId** của đầu sách |
- **Giá trị trả về**: `Query<IBook | null, IBook>` — **Document** `IBook` hoặc `null` nếu không tồn tại.


**`BookModel.create()`**
- **Chữ ký hàm**: `BookModel.create(doc: Partial<IBook> | Partial<IBook>[]): Promise<IBook | IBook[]>`
- **Mô tả**: Tạo mới đầu sách sau khi kiểm tra ràng buộc `totalCopies >= 0` (`BR-29`) trong `catalogService.createBook()`, **Import** hàng loạt từ Excel (`importBooksExcel()`), hoặc nạp dữ liệu mẫu trong `seed.ts`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `doc` | `Partial<IBook> \| Partial<IBook>[]` | Dữ liệu đầu sách cần thêm mới |
- **Giá trị trả về**: `Promise<IBook | IBook[]>` — Bản ghi đầu sách vừa tạo.


**`BookModel.findByIdAndUpdate()`**
- **Chữ ký hàm**: `BookModel.findByIdAndUpdate(id: string | Types.ObjectId, update: UpdateQuery<IBook>, options?: QueryOptions<IBook>): Query<IBook | null, IBook>`
- **Mô tả**: Cập nhật thông tin đầu sách (`code`, `column`, `title`, `type`, `totalCopies`, `note`, `active`) hoặc cập nhật khi **Import** đè qua Excel theo mã `code`, sau khi đã xác minh `BR-30` (`totalCopies >= openLoans`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `id` | `string \| Types.ObjectId` | Định danh đầu sách cần cập nhật |
  | `update` | `UpdateQuery<IBook>` | Dữ liệu thay đổi |
  | `options` | `QueryOptions<IBook>` | Tùy chọn truy vấn (`new: true`, `runValidators: true`) |
- **Giá trị trả về**: `Query<IBook | null, IBook>` — **Document** sau cập nhật hoặc `null`.


---


###### 4.6.2.2.1.4 Chi tiết lớp `LoanModel` (`ILoan`, `loanSchema` & `OPEN_LOAN_STATUSES`)


- **Tệp mã nguồn**: `backend/src/modules/loans/loan.model.ts`
- **MongoDB Collection**: `loans` (tùy chọn `{ timestamps: true }`)
- **Kiểu và hằng số xuất khẩu**:
  - `LoanStatus = 'PENDING_BORROW' | 'BORROWED' | 'PENDING_RETURN' | 'RETURNED' | 'BORROW_REJECTED' | 'CANCELLED'`
  - `OPEN_LOAN_STATUSES: LoanStatus[] = ['PENDING_BORROW', 'BORROWED', 'PENDING_RETURN']` (dùng chung ở `catalogService` và `loansService` để tính số bản khả dụng theo `BR-19` và giới hạn mượn theo `BR-15`, `BR-16`).
- **Compound Indexes (`loanSchema.index`)**:
  1. `{ borrowerId: 1, status: 1 }`: Tối ưu kiểm tra số giao dịch mở của người mượn (`BR-15`), kiểm tra trùng đầu sách (`BR-16`) và lọc lịch sử cá nhân (`BR-37`).
  2. `{ status: 1, requestedAt: -1 }`: Tối ưu hàng đợi phê duyệt mượn/trả của Thủ thư theo thứ tự thời gian giảm dần.
  3. `{ bookId: 1, status: 1 }`: Tối ưu **Aggregation** đếm số giao dịch mở trên từng đầu sách (`BR-18`, `BR-19`, `BR-30`, `BR-32`).


**Các trường Schema & Indexes (`loanSchema`)**:


| Trường | Kiểu TypeScript / Mongoose | Bắt buộc | Mặc định, Ràng buộc & Indexes |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | **Primary Key** tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` |
| `borrowerId` | `Schema.Types.ObjectId` | Có | `ref: 'User'`, nằm trong **Compound Index** `{ borrowerId: 1, status: 1 }` |
| `bookId` | `Schema.Types.ObjectId \| null` | Không | `ref: 'Book', default: null`, nằm trong **Compound Index** `{ bookId: 1, status: 1 }` |
| `bookTitleSnapshot` | `String` | Có | **Snapshot** tên sách tại thời điểm mượn (`BR-32`) |
| `bookLocationSnapshot` | `String` | Có | **Snapshot** vị trí sách tại thời điểm mượn (`BR-32`) |
| `status` | `String` (`LoanStatus`) | Có | `enum` 6 trạng thái, `default: 'PENDING_BORROW'`, nằm trong 3 **Compound Indexes** |
| `requestedAt` | `Date` | Có | `default: () => new Date()` |
| `borrowedAt` | `Date \| null` | Không | `default: null` (gán khi Thủ thư duyệt mượn `BR-17`, `BR-20`) |
| `dueAt` | `Date \| null` | Không | `default: null` (`borrowedAt + 7 ngày` theo `BR-17`) |
| `returnRequestedAt` | `Date \| null` | Không | `default: null` (gán khi người mượn gửi yêu cầu trả) |
| `returnedAt` | `Date \| null` | Không | `default: null` (gán khi Thủ thư xác nhận đã trả `BR-23`) |
| `approvedBy` | `Schema.Types.ObjectId` | Không | `ref: 'User'` (Thủ thư duyệt mượn) |
| `rejectedBy` | `Schema.Types.ObjectId` | Không | `ref: 'User'` (Thủ thư từ chối mượn) |
| `returnApprovedBy` | `Schema.Types.ObjectId` | Không | `ref: 'User'` (Thủ thư duyệt trả) |
| `returnRejectedBy` | `Schema.Types.ObjectId` | Không | `ref: 'User'` (Thủ thư từ chối trả) |
| `rejectReason` | `String` | Không | Lý do từ chối yêu cầu mượn (`BR-12`) |
| `returnRejectReason` | `String` | Không | Lý do từ chối yêu cầu trả (`BR-12`) |
| `version` | `Number` | Có | `default: 0` (**Optimistic Concurrency Control** tránh xử lý trùng `BR-36`) |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |


**Chi tiết phương thức (`LoanModel`)**:


**`LoanModel.aggregate()`**
- **Chữ ký hàm**: `LoanModel.aggregate<T>(pipeline: PipelineStage[], options?: AggregateOptions): Aggregate<T[]>`
- **Mô tả**: Thực thi **Aggregation Pipeline** trên **Collection** `loans` nhằm nhóm theo `bookId` các giao dịch có `status` thuộc `OPEN_LOAN_STATUSES` để tính toán `openLoans` và `availableCopies = Math.max(0, totalCopies - openLoans)` theo thời gian thực (`BR-19`), phục vụ `catalogService.listBooks()`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `pipeline` | `PipelineStage[]` | Chuỗi các bước `$match`, `$group` đếm giao dịch mở theo `bookId` |
  | `options` | `AggregateOptions` | Tùy chọn tổng hợp (ví dụ gắn `session` khi chạy trong **Transaction**) |
- **Giá trị trả về**: `Aggregate<T[]>` — Mảng đối tượng `{ _id: ObjectId, count: number }`.


**`LoanModel.countDocuments()`**
- **Chữ ký hàm**: `LoanModel.countDocuments(filter: FilterQuery<ILoan>, options?: QueryOptions): Query<number, ILoan>`
- **Mô tả**: Đếm số giao dịch mở của người mượn (`BR-15`: tối đa 2 quyển), kiểm tra trùng đầu sách đang mở (`BR-16`), hoặc đếm số giao dịch mở của một đầu sách trước khi cập nhật số lượng (`BR-30`) hay xóa sách (`BR-32`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<ILoan>` | Bộ lọc đếm (ví dụ `{ borrowerId, status: { $in: OPEN_LOAN_STATUSES } }`) |
  | `options` | `QueryOptions` | Tùy chọn **Transaction Session** `{ session }` |
- **Giá trị trả về**: `Query<number, ILoan>` — Tổng số bản ghi giao dịch khớp điều kiện.


**`LoanModel.findOneAndUpdate()`**
- **Chữ ký hàm**: `LoanModel.findOneAndUpdate(filter: FilterQuery<ILoan>, update: UpdateQuery<ILoan>, options?: QueryOptions<ILoan>): Query<ILoan | null, ILoan>`
- **Mô tả**: Chuyển trạng thái phiếu mượn theo cơ chế **Optimistic Concurrency Control** (`version`) và ràng buộc trạng thái hiện tại (`BR-36`), đồng thời tăng `version` bằng `$inc: { version: 1 }` trong các thao tác hủy yêu cầu (`BR-22`), gửi yêu cầu trả, và duyệt/từ chối mượn/trả (`BR-20`, `BR-23`, `BR-24`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<ILoan>` | Bộ lọc nguyên tử gồm `{ _id, status, version }` (tùy luồng) |
  | `update` | `UpdateQuery<ILoan>` | Trạng thái mới, mốc thời gian, người duyệt, `$inc: { version: 1 }` |
  | `options` | `QueryOptions<ILoan>` | Tùy chọn `{ new: true, session }` |
- **Giá trị trả về**: `Query<ILoan | null, ILoan>` — Phiếu mượn sau chuyển trạng thái hoặc `null` nếu có xung đột đồng thời (`409`).


---


###### 4.6.2.2.1.5 Chi tiết lớp `NotificationModel` (`INotification` & `notificationSchema`)


- **Tệp mã nguồn**: `backend/src/modules/notifications/notification.model.ts`
- **MongoDB Collection**: `notifications` (tùy chọn `{ timestamps: true }`)
- **Kiểu dữ liệu hỗ trợ**: `NotificationTarget = 'loans' | 'approvals' | 'account' | 'history' | 'books' | 'none'`
- **Compound Index**: `{ recipientId: 1, createdAt: -1 }` giúp truy vấn danh sách thông báo mới nhất của từng người dùng với tốc độ cao.


**Các trường Schema & Indexes (`notificationSchema`)**:


| Trường | Kiểu TypeScript / Mongoose | Bắt buộc | Mặc định, Ràng buộc & Indexes |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | **Primary Key** tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` |
| `recipientId` | `Schema.Types.ObjectId` | Có | `ref: 'User'`, nằm trong **Compound Index** `{ recipientId: 1, createdAt: -1 }` |
| `type` | `String` | Có | Mã loại sự kiện thông báo (ví dụ `WELCOME`, `NEW_LOAN_REQUEST`, `PENDING_ACCOUNT`, `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, ...) |
| `message` | `String` | Có | Nội dung thông báo tiếng Việt hiển thị trên **UI** (`BR-13`) |
| `targetResource` | `String` (`NotificationTarget`) | Không | `enum: ['loans', 'approvals', 'account', 'history', 'books', 'none']`, `default: 'none'` |
| `readAt` | `Date \| null` | Không | `default: null` (`null` = chưa đọc; gán `Date` khi đánh dấu đã đọc) |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }`, nằm trong **Compound Index** `{ recipientId: 1, createdAt: -1 }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |


**Chi tiết phương thức (`NotificationModel`)**:


**`NotificationModel.create()` & `NotificationModel.insertMany()`**
- **Chữ ký hàm**: `NotificationModel.create(doc: Partial<INotification>): Promise<INotification>` / `NotificationModel.insertMany(docs: Partial<INotification>[]): Promise<INotification[]>`
- **Mô tả**: Tạo mới một thông báo đơn lẻ (khi duyệt/từ chối đơn lẻ hoặc duyệt mượn/trả) hoặc chèn hàng loạt nhiều thông báo trong luồng PHT `bulkReviewAccounts()` (`BR-13`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `doc` / `docs` | `Partial<INotification>` \| `Partial<INotification>[]` | Thông báo chứa `recipientId`, `type`, `message`, `targetResource` |
- **Giá trị trả về**: `Promise<INotification>` / `Promise<INotification[]>` — Bản ghi thông báo đã lưu.


**`NotificationModel.find()` & `NotificationModel.findOneAndUpdate()`**
- **Chữ ký hàm**: `NotificationModel.find(filter: FilterQuery<INotification>): Query<INotification[], INotification>` / `NotificationModel.findOneAndUpdate(filter: FilterQuery<INotification>, update: UpdateQuery<INotification>, options?: QueryOptions): Query<INotification | null, INotification>`
- **Mô tả**: Truy vấn danh sách thông báo theo `recipientId` sắp xếp giảm dần theo `createdAt` (tận dụng **Compound Index** `{ recipientId: 1, createdAt: -1 }`), và cập nhật `readAt` khi người dùng đánh dấu đã đọc với điều kiện kiểm tra quyền sở hữu `{ _id, recipientId }`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<INotification>` | Bộ lọc theo `recipientId` (và `_id` khi đánh dấu đã đọc) |
  | `update` | `UpdateQuery<INotification>` | `{ $set: { readAt: new Date() } }` |
- **Giá trị trả về**: Danh sách `INotification[]` hoặc **Document** `INotification` đã cập nhật.


---


###### 4.6.2.2.1.6 Chi tiết lớp `AuditEventModel` (`IAuditEvent` & `auditEventSchema`)


- **Tệp mã nguồn**: `backend/src/modules/audit/audit.model.ts`
- **MongoDB Collection**: `auditevents` (**Append-Only Schema** theo `BR-35`, không sử dụng `{ timestamps: true }` mà lưu trường `timestamp` riêng biệt)
- **Indexes (`auditEventSchema.index`)**:
  1. `{ timestamp: -1 }`: Tối ưu truy vấn **Audit Log** mới nhất theo **Cursor Pagination**.
  2. `{ actorId: 1, timestamp: -1 }`: Tối ưu lọc **Audit Log** theo người thực hiện.
  3. `{ targetType: 1, targetId: 1 }`: Tối ưu truy vết lịch sử tác động lên một thực thể cụ thể (`User`, `Book`, `Loan`, `System`).


**Các trường Schema & Indexes (`auditEventSchema`)**:


| Trường | Kiểu TypeScript / Mongoose | Bắt buộc | Mặc định, Ràng buộc & Indexes |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | **Primary Key** tự sinh bởi MongoDB |
| `actorId` | `Schema.Types.ObjectId \| null` | Không | `ref: 'User', default: null` (`null` đối với tác nhân `'SYSTEM'`), **Compound Index** `{ actorId: 1, timestamp: -1 }` |
| `actorRole` | `String` (`Role \| 'SYSTEM'`) | Có | `enum: ['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD', 'SYSTEM']` |
| `action` | `String` | Có | Mã hành động kiểm toán (ví dụ `ACCOUNT_REJECTED`, `LOAN_APPROVED`, `DEV_SEED`, ...) |
| `targetType` | `String` | Có | Loại đối tượng chịu tác động (`User`, `Book`, `Loan`, `System`), **Compound Index** `{ targetType: 1, targetId: 1 }` |
| `targetId` | `String` | Có | Định danh đối tượng dưới dạng chuỗi, **Compound Index** `{ targetType: 1, targetId: 1 }` |
| `timestamp` | `Date` | Có | `default: () => new Date()`, **Index** `{ timestamp: -1 }` |
| `reason` | `String` | Không | Lý do kèm theo (bắt buộc khi từ chối `BR-12`, `BR-35`) |
| `correlationId` | `String` | Không | **Correlation ID** liên kết với **System Log** |


**Chi tiết phương thức (`AuditEventModel`)**:


**`AuditEventModel.create()` & `AuditEventModel.insertMany()`**
- **Chữ ký hàm**: `AuditEventModel.create(doc: Partial<IAuditEvent>): Promise<IAuditEvent>` / `AuditEventModel.insertMany(docs: Partial<IAuditEvent>[]): Promise<IAuditEvent[]>`
- **Mô tả**: Ghi nhận sự kiện kiểm toán bất biến (`BR-35`) cho các hành động đăng ký, duyệt/từ chối tài khoản (đơn lẻ và hàng loạt `bulk-review`), quản trị sách, và luồng mượn/trả sách.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `doc` / `docs` | `Partial<IAuditEvent>` \| `Partial<IAuditEvent>[]` | Sự kiện kiểm toán gồm `actorId`, `actorRole`, `action`, `targetType`, `targetId`, `reason` |
- **Giá trị trả về**: `Promise<IAuditEvent>` / `Promise<IAuditEvent[]>` — Bản ghi **Audit Log** đã lưu.


**`AuditEventModel.find()`**
- **Chữ ký hàm**: `AuditEventModel.find(filter: FilterQuery<IAuditEvent>): Query<IAuditEvent[], IAuditEvent>`
- **Mô tả**: Truy vấn danh sách **Audit Log** chỉ đọc dành riêng cho vai trò quản trị viên (`AD`) qua `GET /api/v1/admin/audit-events`, hỗ trợ lọc theo `actorId`, `action`, `targetType` và sắp xếp `{ timestamp: -1, _id: -1 }`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IAuditEvent>` | Bộ lọc **Audit Log** và điều kiện **Cursor Pagination** |
- **Giá trị trả về**: `Query<IAuditEvent[], IAuditEvent>` — Danh sách sự kiện kiểm toán giảm dần theo thời gian.


---


##### 4.6.2.2.2 Package Infrastructure, Middleware & Shared Utilities


###### 4.6.2.2.2.1 Tổng quan Infrastructure, Middleware & Shared Utilities


**Package** này tập hợp các thành phần xử lý xuyên suốt nhiều tầng bảo đảm tính ổn định kết nối **Database** trong môi trường **Serverless**, an toàn **JWT**/**RBAC**, kiểm tra dữ liệu đầu vào bằng Zod, xử lý tải tệp `.xlsx` trực tiếp trên bộ nhớ **RAM**, chuẩn hóa định dạng lỗi **HTTP JSON**, bộ xử lý Excel dùng chung và công cụ khởi tạo đặc tả/dữ liệu mẫu.


```mermaid
classDiagram
    class DatabaseConfig {
        -Promise connectionPromise
        +connectDB() Promise~void~
    }

    class AuthPayload {
        +String userId
        +String role
    }

    class AuthMiddleware {
        +getJwtSecret() String
        +authenticate(req, res, next) void
    }

    class AuthorizeMiddleware {
        +authorize(...allowedRoles) RequestHandler
    }

    class ValidateMiddleware {
        +validate(schema) RequestHandler
    }

    class UploadMiddleware {
        -String XLSX_MIME
        -StorageEngine storage
        -Multer upload
        +uploadExcelSingle(req, res, next) void
    }

    class ErrorHandler {
        +errorHandler(err, req, res, next) void
    }

    class AppError {
        +Number statusCode
        +String code
        +Record details
        +constructor(statusCode, code, message, details)
    }

    class Errors {
        +validation(message, details) AppError
        +unauthorized(message) AppError
        +forbidden(message) AppError
        +notFound(resource) AppError
        +conflict(code, message, details) AppError
    }

    class ExcelSharedEngine {
        +normalizeHeader(value) String
        +cellToString(value) String
        +buildWorkbookBuffer(sheetName, columns, rows) Promise~Buffer~
        +parseFirstSheet(buffer) Promise~Object~
    }

    class OpenApiSpec {
        +String openapi
        +Object info
        +Array servers
        +Object paths
    }

    class SeedScript {
        +runSeed() Promise~void~
    }

    AuthMiddleware ..> AuthPayload : "gắn req.user"
    AuthMiddleware ..> Errors : "ném lỗi 401"
    AuthorizeMiddleware ..> Errors : "ném lỗi 401 / 403"
    ValidateMiddleware ..> Errors : "ném lỗi 400"
    UploadMiddleware ..> Errors : "ném lỗi 400"
    Errors ..> AppError : "khởi tạo"
    ErrorHandler ..> AppError : "định dạng JSON + correlationId"
    SeedScript ..> DatabaseConfig : "gọi connectDB()"
```


**Hình 4.23:** Sơ đồ lớp Package Infrastructure, Middleware & Shared Utilities (`Infrastructure, Middleware & Shared`)


---


###### 4.6.2.2.2.2 Chi tiết `DatabaseConfig` (`connectDB()`)


- **Tệp mã nguồn**: `backend/src/config/db.ts`
- **Cơ chế kỹ thuật**: Sử dụng biến cấp Module `connectionPromise: Promise<typeof mongoose> | null = null` để chia sẻ một **Singleton Connection Promise** giữa các lần gọi đồng thời trên môi trường **Serverless** (Vercel) và tránh mở thừa kết nối MongoDB. Nếu `mongoose.connection.readyState === 1`, hàm trả về ngay lập tức; nếu `MONGODB_URI` chưa được cấu hình, hàm ghi cảnh báo và bỏ qua kết nối an toàn; nếu `mongoose.connect(uri)` thất bại, khối `.catch()` đặt lại `connectionPromise = null` để các yêu cầu sau có thể thử kết nối lại.


**`connectDB()`**
- **Chữ ký hàm**: `export async function connectDB(): Promise<void>`
- **Mô tả**: Khởi tạo hoặc tái sử dụng kết nối Mongoose tới MongoDB từ biến môi trường `process.env.MONGODB_URI`. Được gọi bởi **Middleware** `/api` trong `index.ts`, tiến trình khởi động **Local Server**, và Script `seed.ts`.
- **Tham số**: Không có
- **Giá trị trả về**: `Promise<void>` — Hoàn tất khi kết nối đã ở trạng thái `readyState === 1` (hoặc thoát êm nếu thiếu `MONGODB_URI`), ném lỗi kết nối nếu MongoDB không thể truy cập.


---


###### 4.6.2.2.2.3 Chi tiết `AuthMiddleware` & `AuthorizeMiddleware`


- **Tệp mã nguồn**: `backend/src/middleware/authenticate.ts`, `backend/src/middleware/authorize.ts`
- **Mở rộng kiểu toàn cục**: Tệp `authenticate.ts` mở rộng `Express.Request` qua `declare global { namespace Express { interface Request { user?: AuthPayload; } } }` với `AuthPayload = { userId: string; role: string }`.


**`getJwtSecret()`**
- **Chữ ký hàm**: `export function getJwtSecret(): string`
- **Mô tả**: Trả về **Secret Key** dùng để ký và xác minh **Session JWT** từ biến môi trường `process.env.JWT_SECRET`, dự phòng bằng giá trị phát triển `'dev-clib-secret-change-in-prod'` khi chưa cấu hình biến môi trường.
- **Tham số**: Không có
- **Giá trị trả về**: `string` — Chuỗi **JWT Secret Key**.


**`authenticate()`**
- **Chữ ký hàm**: `export function authenticate(req: Request, _res: Response, next: NextFunction): void`
- **Mô tả**: **Authentication Middleware** trên các **Protected Routes**. Ưu tiên đọc **Token** từ **HttpOnly Cookie** `req.cookies?.clib_session`, sau đó mới dự phòng bằng **Header** `Authorization: Bearer <token>`. Xác minh **Token** bằng `jwt.verify(token, getJwtSecret())`; nếu hợp lệ thì gán `req.user = payload` và gọi `next()`, ngược lại chuyển tiếp `Errors.unauthorized()` (`401 UNAUTHORIZED`) nếu thiếu **Token** hoặc `'Invalid or expired session'` nếu **Token** sai/hết hạn.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `req` | `Request` | Yêu cầu HTTP Express chứa **Cookies** hoặc **Header** `Authorization` |
  | `_res` | `Response` | Đối tượng **Response** của Express (không sử dụng trực tiếp) |
  | `next` | `NextFunction` | Hàm chuyển tiếp **Middleware** hoặc chuyển lỗi tới `errorHandler` |
- **Giá trị trả về**: `void`


**`authorize()`**
- **Chữ ký hàm**: `export function authorize(...allowedRoles: string[]): (req: Request, _res: Response, next: NextFunction) => void`
- **Mô tả**: **Middleware Factory** kiểm soát truy cập **RBAC** thực thi quy tắc phân quyền phía máy chủ (`BR-11`, `BR-28`, `BR-34`, `BR-37`). Kiểm tra sự tồn tại của `req.user` (nếu thiếu trả `401 UNAUTHORIZED`) và đối chiếu `allowedRoles.includes(req.user.role)` (nếu không thuộc tập vai trò cho phép thì chuyển tiếp `Errors.forbidden()` với HTTP `403 FORBIDDEN`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `...allowedRoles` | `string[]` | Danh sách mã vai trò hợp lệ được phép truy cập **Endpoint** (ví dụ `'TT'`, `'PHT'`, `'AD'`) |
- **Giá trị trả về**: `(req: Request, _res: Response, next: NextFunction) => void` — Express **Middleware** kiểm tra vai trò.


---


###### 4.6.2.2.2.4 Chi tiết `ValidateMiddleware` & `UploadMiddleware`


- **Tệp mã nguồn**: `backend/src/middleware/validate.ts`, `backend/src/middleware/upload.ts`


**`validate()`**
- **Chữ ký hàm**: `export function validate(schema: ZodSchema): (req: Request, _res: Response, next: NextFunction) => void`
- **Mô tả**: **Middleware Factory** sử dụng thư viện `zod` để thực hiện **Input Validation** trên đồng thời `{ body: req.body, query: req.query, params: req.params }` thông qua `schema.safeParse(...)`. Khi không hợp lệ, **Middleware** chuyển tiếp `Errors.validation('Request validation failed', { issues: result.error.issues })` (`400 VALIDATION_ERROR`) xuống `errorHandler`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `schema` | `ZodSchema` | **Zod Schema** định nghĩa cấu trúc `body`, `query` và `params` của **Endpoint** |
- **Giá trị trả về**: `(req: Request, _res: Response, next: NextFunction) => void` — Express **Middleware** kiểm tra đầu vào.


**`uploadExcelSingle()`**
- **Chữ ký hàm**: `export function uploadExcelSingle(req: Request, res: Response, next: NextFunction): void`
- **Mô tả**: **Middleware** tiếp nhận một tệp bảng tính `.xlsx` duy nhất dưới tên trường biểu mẫu `file` thông qua `multer.memoryStorage()` (phù hợp với **Read-Only Filesystem** trên Vercel Serverless). Giới hạn kích thước tối đa `10 * 1024 * 1024` Byte (`10 MB`), kiểm tra phần mở rộng `.xlsx` hoặc **MIME Type** `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` / `application/octet-stream`. Các lỗi `LIMIT_FILE_SIZE`, sai định dạng, hoặc thiếu `req.file` đều được chuẩn hóa thành `Errors.validation(...)` (`400 VALIDATION_ERROR`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `req` | `Request` | Yêu cầu `multipart/form-data` chứa trường `file`; sau khi qua **Middleware** sẽ có `req.file.buffer` |
  | `res` | `Response` | Đối tượng **Response** của Express |
  | `next` | `NextFunction` | Hàm chuyển tiếp hoặc báo lỗi |
- **Giá trị trả về**: `void`


---


###### 4.6.2.2.2.5 Chi tiết `ErrorHandling` (`AppError`, `Errors.*`, `errorHandler()`)


- **Tệp mã nguồn**: `backend/src/shared/errors.ts`, `backend/src/middleware/error-handler.ts`


**`AppError` (`constructor`)**
- **Chữ ký hàm**: `constructor(statusCode: number, code: string, message: string, details?: Record<string, unknown>)`
- **Mô tả**: Lớp lỗi nghiệp vụ tùy chỉnh kế thừa `Error` chuẩn của **JavaScript** (thiết lập `Object.setPrototypeOf(this, AppError.prototype)` để phép kiểm tra `err instanceof AppError` hoạt động chính xác sau khi biên dịch TypeScript). Lưu trữ **HTTP Status Code** (`statusCode`), mã lỗi định danh máy (`code`), thông điệp (`message`) và chi tiết mở rộng (`details`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `statusCode` | `number` | **HTTP Status Code** (`400`, `401`, `403`, `404`, `409`) |
  | `code` | `string` | Mã lỗi chuẩn hóa (ví dụ `VALIDATION_ERROR`, `UNAUTHORIZED`, `CONFLICT`) |
  | `message` | `string` | Thông điệp mô tả lỗi |
  | `details` | `Record<string, unknown>` | Thông tin bổ sung như `issues` từ Zod (tùy chọn) |
- **Giá trị trả về**: `AppError`


**`Errors` (Các hàm khởi tạo mẫu)**
- **Chữ ký hàm**:
  - `Errors.validation(message: string, details?: Record<string, unknown>): AppError`
  - `Errors.unauthorized(message?: string): AppError`
  - `Errors.forbidden(message?: string): AppError`
  - `Errors.notFound(resource?: string): AppError`
  - `Errors.conflict(code: string, message: string, details?: Record<string, unknown>): AppError`
- **Mô tả**: Tập hợp các **Factory Methods** khởi tạo nhanh `AppError` theo đúng mã HTTP chuẩn: `validation` -> `400 VALIDATION_ERROR`; `unauthorized` -> `401 UNAUTHORIZED` (mặc định `'Authentication required'`); `forbidden` -> `403 FORBIDDEN` (mặc định `'Insufficient permissions'`); `notFound` -> `404 NOT_FOUND` (mặc định `'${resource} not found'`); `conflict` -> `409` kèm mã `code` đặc thù nghiệp vụ (như trùng CCCD/SĐT, hết sách khả dụng, thao tác trùng `BR-36`).
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `message` / `resource` / `code` | `string` | Thông điệp lỗi, tên tài nguyên hoặc mã xung đột nghiệp vụ |
  | `details` | `Record<string, unknown>` | Chi tiết bổ sung cho lỗi `400` hoặc `409` (tùy chọn) |
- **Giá trị trả về**: `AppError`


**`errorHandler()`**
- **Chữ ký hàm**: `export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void`
- **Mô tả**: **Error Handling Middleware** cuối cùng của Express trong `index.ts`. Lấy `correlationId` từ **Header** `x-correlation-id` hoặc tự sinh `crypto.randomUUID()`. Nếu `err instanceof AppError`, trả **JSON** `{ error: { code, message, details, correlationId } }` với HTTP `err.statusCode`. Với mọi lỗi chưa được xử lý khác, ghi `console.error` kèm `correlationId` và trả HTTP `500` `{ error: { code: 'INTERNAL_SERVER_ERROR', message: 'An unexpected error occurred', correlationId } }`, không để lộ **Stack Trace** ra **Client**.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `err` | `Error` | Đối tượng lỗi được ném từ **Route**, **Controller**, **Service** hoặc **Middleware** |
  | `req` | `Request` | Yêu cầu HTTP (dùng để đọc `x-correlation-id`) |
  | `res` | `Response` | Đối tượng **JSON Error Response** chuẩn |
  | `_next` | `NextFunction` | Tham số bắt buộc đủ 4 đối số của Express **Middleware** xử lý lỗi |
- **Giá trị trả về**: `void`


---


###### 4.6.2.2.2.6 Chi tiết `ExcelSharedEngine` (`shared/excel.ts`)


- **Tệp mã nguồn**: `backend/src/shared/excel.ts`
- **Kiểu dữ liệu xuất khẩu**:
  - `ImportRowError`: `{ row: number; message: string }`
  - `ImportSummary`: `{ totalRows: number; createdCount: number; updatedCount: number; skippedCount: number; errors: ImportRowError[] }`
  - `ExcelColumnDef`: `{ header: string; key: string; width: number; numFmt?: string }`


**`normalizeHeader()`**
- **Chữ ký hàm**: `export function normalizeHeader(value: unknown): string`
- **Mô tả**: Chuẩn hóa tiêu đề cột Excel thành chuỗi chữ thường không dấu (dùng `normalize('NFD')`, loại bỏ dấu thanh tiếng Việt, chuyển `đ/Đ` thành `d`, thay thế ký tự không phải chữ-số bằng khoảng trắng và cắt khoảng trắng thừa) nhằm nhận diện linh hoạt cả tiêu đề tiếng Việt lẫn tiếng Anh khi **Import** tệp `.xlsx`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `value` | `unknown` | Giá trị thô đọc từ ô tiêu đề dòng 1 của **Worksheet** |
- **Giá trị trả về**: `string` — Khóa tiêu đề đã chuẩn hóa (ví dụ `'Mã sách'` -> `'ma sach'`).


**`cellToString()`**
- **Chữ ký hàm**: `export function cellToString(value: ExcelJS.CellValue): string`
- **Mô tả**: Trích xuất chuỗi văn bản thuần từ mọi kiểu ô của thư viện `exceljs`: chuỗi, số, Boolean, `Date` (định dạng `YYYY-MM-DD`), đối tượng `richText`, ô công thức có `result` (gọi đệ quy `cellToString`), hoặc liên kết siêu văn bản có `text`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `value` | `ExcelJS.CellValue` | Giá trị ô dữ liệu bất kỳ trong ExcelJS |
- **Giá trị trả về**: `string` — Chuỗi đã cắt khoảng trắng hai đầu (`''` nếu ô rỗng).


**`buildWorkbookBuffer()`**
- **Chữ ký hàm**: `export async function buildWorkbookBuffer(sheetName: string, columns: ExcelColumnDef[], rows: Record<string, unknown>[]): Promise<Buffer>`
- **Mô tả**: Tạo tệp `.xlsx` trực tiếp trong bộ nhớ **RAM** bằng `ExcelJS.Workbook`, định kiểu hàng tiêu đề (chữ đậm, nền xám `#FFEFEFEF`, viền dưới mỏng `#FFC8C8CC`), đổ các dòng dữ liệu, áp dụng định dạng `numFmt` (như `'@'` giữ số 0 đầu cho SĐT và CCCD) và xuất ra **Binary Buffer** phục vụ **Response** tải xuống tại `GET /api/v1/staff/books/export` và `GET /api/v1/staff/accounts/export`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `sheetName` | `string` | Tên **Worksheet** |
  | `columns` | `ExcelColumnDef[]` | Định nghĩa tiêu đề, khóa ánh xạ, độ rộng và định dạng số |
  | `rows` | `Record<string, unknown>[]` | Danh sách đối tượng dữ liệu từng dòng |
- **Giá trị trả về**: `Promise<Buffer>` — **Binary Buffer** tệp `.xlsx`.


**`parseFirstSheet()`**
- **Chữ ký hàm**: `export async function parseFirstSheet(buffer: Buffer): Promise<{ headers: string[]; rows: Array<{ rowNumber: number; values: Record<string, string> }> }>`
- **Mô tả**: Nạp **Buffer** `.xlsx` bằng `workbook.xlsx.load(...)`, đọc **Worksheet** đầu tiên (`worksheets[0]`), chuẩn hóa hàng tiêu đề dòng 1 bằng `normalizeHeader(cellToString(...))`, sau đó duyệt từ dòng 2 đến `sheet.rowCount`, bỏ qua các dòng hoàn toàn trống và trả về mảng dòng kèm số thứ tự dòng gốc (`rowNumber`) để báo lỗi chính xác từng dòng trong `ImportSummary`.
- **Tham số**:
  | Tên | Kiểu | Mô tả |
  | :--- | :--- | :--- |
  | `buffer` | `Buffer` | **Binary Buffer** tệp `.xlsx` do `uploadExcelSingle` nạp vào **RAM** |
- **Giá trị trả về**: `Promise<{ headers: string[]; rows: Array<{ rowNumber: number; values: Record<string, string> }> }>` — Danh sách tiêu đề đã chuẩn hóa và các dòng dữ liệu hợp lệ kèm `rowNumber`.


---


###### 4.6.2.2.2.7 Chi tiết `SeedScriptAndOpenApi` (`openapi.ts`, `scripts/seed.ts`)


- **Tệp mã nguồn**: `backend/src/openapi.ts`, `backend/src/scripts/seed.ts`


**`openApiSpec`**
- **Chữ ký hàm**: `export const openApiSpec: { openapi: string; info: { title: string; version: string; description: string }; servers: Array<{ url: string }>; paths: Record<string, Record<string, { summary: string }>> }`
- **Mô tả**: Hằng số đặc tả **OpenAPI** `3.0.3` cho hệ thống `C-Libary API` (phiên bản `1.0.0`, đường dẫn gốc Server `/api/v1`), được phục vụ trực tiếp tại **Public Endpoint** `GET /api/v1/openapi.json`. Đặc tả liệt kê đầy đủ 27 đường dẫn (34 **HTTP Operations**) thuộc các phân hệ `/auth/*`, `/me/*`, `/books`, `/staff/books/*`, `/loans/*`, `/staff/loans/*`, `/staff/accounts/*`, `/admin/users/*`, `/notifications/*`, và `/admin/audit-events`.
- **Tham số**: Không có
- **Giá trị trả về**: Đối tượng **JSON** tuân thủ chuẩn **OpenAPI** `3.0.3`.


**`runSeed()`**
- **Chữ ký hàm**: `async function runSeed(): Promise<void>`
- **Mô tả**: Công cụ **CLI** (`npm run seed` trong `backend/package.json`) khởi tạo dữ liệu mẫu phát triển vào MongoDB. Thực thi các bước bảo vệ an toàn:
  1. Từ chối chạy và thoát (`process.exit(1)`) nếu `process.env.NODE_ENV === 'production'`.
  2. Gọi `await connectDB()`; nếu dữ liệu `UserModel` đã tồn tại và không có cờ **CLI** `--force`, dừng an toàn và ngắt kết nối Mongoose.
  3. Khi có cờ `--force`, xóa toàn bộ dữ liệu trên cả 5 **Collections** (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`).
  4. Tạo 7 tài khoản mẫu với mật khẩu `'123456'` (băm bằng `bcryptjs` hệ số 10) và `hashCccd(...)`: `u-ad` (`AD`), `u-pht` (`PHT`), `u-tt` (`TT`), `u-hssv-1` (`HSSV`, `APPROVED`), `u-gv-1` (`GV`, `APPROVED`), `u-cb-1` (`CB`, `PENDING`), `u-nv-1` (`NV`, `REJECTED` kèm `rejectReason`).
  5. Tạo 6 đầu sách mẫu (`b-1`..`b-6`, thuộc các loại `TEXTBOOK`, `REFERENCE`, `NOVEL`, `OTHER`), 5 phiếu mượn mẫu (`l-1`..`l-5`, phủ các trạng thái `PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, `RETURNED` kèm **Snapshot** và `version`), 3 thông báo mẫu (`n-1`..`n-3`), và 2 bản ghi **Audit Log** (`DEV_SEED`, `ACCOUNT_REJECTED`), sau đó ngắt kết nối `mongoose.disconnect()`.
- **Tham số**: Không có (đọc cờ **CLI** `process.argv.includes('--force')` và biến môi trường `NODE_ENV`, `MONGODB_URI`)
- **Giá trị trả về**: `Promise<void>`


---


##### 4.6.2.2.3 Gói Dịch vụ Nghiệp vụ


Gói Dịch vụ Nghiệp vụ đóng vai trò Business Logic Layer trung tâm trên Application Server của hệ thống Thư viện số **C-Libary (C-Lib)**. Tầng này tách biệt hoàn toàn khỏi giao thức HTTP của Controller Layer và đảm nhận việc thực thi các quy tắc nghiệp vụ (`BR-01`–`BR-37`), kiểm soát toàn vẹn dữ liệu, điều phối Atomic Transaction của MongoDB (`mongoose.ClientSession`), phát sinh In-App Notification (`notificationService`), ghi Audit Log (`auditService`), cũng như xử lý Import/Export tệp Excel (`.xlsx`) thông qua các tiện ích dùng chung (`shared/excel.ts`).


Trong mã nguồn `backend/src/modules/`, mỗi miền nghiệp vụ xuất ra một đối tượng Service Singleton cùng các hàm hỗ trợ phạm vi Module:
- `authService` (`backend/src/modules/auth/auth.service.ts`) — Đăng ký tài khoản, xác thực JWT, quản lý hồ sơ, Resubmission đối với tài khoản bị từ chối và đổi mật khẩu.
- `accountsService` (`backend/src/modules/accounts/accounts.service.ts`) — Phê duyệt đơn lẻ và hàng loạt (`bulk-review`) cho Phó hiệu trưởng (`PHT`), quản trị tài khoản nội bộ/khóa tài khoản cho quản trị viên (`AD`), và Import/Export danh sách tài khoản Excel.
- `catalogService` (`backend/src/modules/catalog/catalog.service.ts`) — Quản lý danh mục đầu sách, tính toán số bản khả dụng theo thời gian thực (`availableCopies`) qua Aggregation Pipeline và Import/Export danh mục sách Excel.
- `loansService` (`backend/src/modules/loans/loans.service.ts`) — Quản lý vòng đời phiếu mượn với Atomic Transaction khi tạo yêu cầu và Optimistic Concurrency Control (`version`) khi chuyển trạng thái.
- `notificationService` (`backend/src/modules/notifications/notification.service.ts`) — Khởi tạo, truy vấn theo Cursor Pagination và đánh dấu đã đọc In-App Notification.
- `auditService` (`backend/src/modules/audit/audit.service.ts`) — Ghi nhận và truy xuất Audit Log bất biến (`AuditEventModel`).


---


###### 4.6.2.2.3.1 Tổng quan Gói Dịch vụ Nghiệp vụ


Class Diagram dưới đây mô tả cấu trúc các Service nghiệp vụ trong `backend/src/modules/*/service.ts`, các phương thức công khai chính, cũng như các phụ thuộc sang Gói Model và Gói Tiện ích Dùng chung.


```mermaid
classDiagram
    direction TB

    class authService {
        +hashCccd(cccd) string
        -sanitizeUser(user) Object
        +register(input) Promise~Object~
        +login(identifier, password) Promise~Object~
        +getMe(userId) Promise~Object~
        +updateProfile(userId, updates) Promise~Object~
        +changePassword(userId, currentPassword, newPassword) Promise~void~
    }

    class accountsService {
        -parseBorrowerRole(raw) Object
        -parseAccountStatus(raw) Object
        -normalizePhoneCell(raw) string
        -normalizeCccdCell(raw) string
        -pickField(values, aliases) string
        -hasHeader(headers, aliases) boolean
        -sanitize(user) Object
        +listForReview(status, limit, cursor) Promise~Object~
        +reviewAccount(targetUserId, decision, reason, actorId, actorRole) Promise~Object~
        +bulkReviewAccounts(userIds, decision, reason, actorId, actorRole) Promise~Object~
        +exportAccountsExcel(options) Promise~Buffer~
        +importAccountsExcel(buffer, actorId, actorRole) Promise~ImportSummary~
        +adminCreateUser(input, actorId) Promise~Object~
        +adminUpdateUser(targetUserId, updates, actorId) Promise~Object~
    }

    class catalogService {
        -parseBookType(raw) Object
        -escapeRegex(input) string
        -pickBookField(values, aliases) string
        -hasBookHeader(headers, aliases) boolean
        +listBooks(options) Promise~Object~
        +createBook(input, actorId, actorRole) Promise~IBook~
        +updateBook(bookId, updates, actorId, actorRole) Promise~IBook~
        +exportBooksExcel(options) Promise~Buffer~
        +importBooksExcel(buffer, actorId, actorRole) Promise~ImportSummary~
    }

    class loansService {
        -computeDueDate(from) Date
        +createRequest(borrowerId, bookId) Promise~ILoan~
        +listForBorrower(borrowerId, limit, cursor) Promise~Object~
        +listForStaff(status, limit, cursor) Promise~Object~
        +cancelPending(loanId, borrowerId) Promise~ILoan~
        +requestReturn(loanId, borrowerId) Promise~ILoan~
        +approveBorrow(loanId, staffId) Promise~ILoan~
        +rejectBorrow(loanId, staffId, reason) Promise~ILoan~
        +approveReturn(loanId, staffId) Promise~ILoan~
        +rejectReturn(loanId, staffId, reason) Promise~ILoan~
    }

    class notificationService {
        +notify(recipientId, type, message, targetResource) Promise~INotification~
        +listForUser(recipientId, limit, cursor) Promise~Object~
        +markRead(notificationId, recipientId) Promise~INotification~
    }

    class auditService {
        +log(input) Promise~void~
        +list(limit, cursor) Promise~Object~
    }

    class UserModel
    class BookModel
    class LoanModel
    class NotificationModel
    class AuditEventModel
    class ExcelSharedEngine
    class Errors
    class AuthMiddleware

    authService --> UserModel : "đọc và ghi"
    authService --> auditService : "ghi nhật ký hành động"
    authService --> notificationService : "thông báo PHT khi nộp lại"
    authService ..> Errors : "ném AppError"
    authService ..> AuthMiddleware : "dùng getJwtSecret"

    accountsService --> UserModel : "đọc và ghi"
    accountsService --> AuditEventModel : "chèn hàng loạt bằng insertMany"
    accountsService --> NotificationModel : "chèn hàng loạt bằng insertMany"
    accountsService --> authService : "dùng hashCccd"
    accountsService --> auditService : "ghi nhật ký hành động"
    accountsService --> notificationService : "thông báo người dùng"
    accountsService ..> ExcelSharedEngine : "tạo và phân tích XLSX"
    accountsService ..> Errors : "ném AppError"

    catalogService --> BookModel : "đọc và ghi"
    catalogService --> LoanModel : "tổng hợp phiếu mượn đang mở"
    catalogService --> auditService : "ghi nhật ký hành động"
    catalogService ..> ExcelSharedEngine : "tạo và phân tích XLSX"
    catalogService ..> Errors : "ném AppError"

    loansService --> LoanModel : "Transaction và cập nhật nguyên tử"
    loansService --> BookModel : "kiểm tra sách đang hoạt động"
    loansService --> UserModel : "kiểm tra điều kiện hợp lệ"
    loansService --> auditService : "ghi nhật ký hành động"
    loansService --> notificationService : "thông báo người mượn"
    loansService ..> Errors : "ném AppError"

    notificationService --> NotificationModel : "đọc và ghi"
    notificationService ..> Errors : "ném AppError"

    auditService --> AuditEventModel : "tạo và liệt kê"
```


**Hình 4.24:** Sơ đồ Lớp Gói Dịch vụ Nghiệp vụ


---


###### 4.6.2.2.3.2 Chi tiết Lớp `authService`


Module `backend/src/modules/auth/auth.service.ts` chịu trách nhiệm bảo mật định danh người dùng (Hash CCCD bằng SHA-256, Hash mật khẩu bằng `bcryptjs` với Cost Factor `10`, cấp phát JWT với TTL `7d`), loại bỏ các trường nhạy cảm (`passwordHash`, `cccdHash`) trước khi trả về Controller Layer, và xử lý quy trình Resubmission khi người mượn bị từ chối cập nhật ảnh/thông tin (`BR-14`). Hằng số nội bộ `BORROWER_ROLES: Role[] = ['HSSV', 'CB', 'NV', 'GV']` được dùng để giới hạn quyền tự Resubmission hồ sơ.


**`hashCccd()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `export function hashCccd(cccd: string): string` |
| **Mô tả** | Chuẩn hóa chuỗi số Căn cước công dân (loại bỏ toàn bộ khoảng trắng và cắt khoảng trắng hai đầu) rồi thực hiện One-Way Hash bằng thuật toán SHA-256 ở định dạng `hex` nhằm bảo vệ dữ liệu định danh cá nhân khi lưu trữ và truy vấn (`BR-04`, `BR-08`). Được tái sử dụng bởi `accountsService`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `string` — Chuỗi Hash SHA-256 gồm 64 ký tự `hex`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `cccd` | `string` | Số CCCD thô cần chuẩn hóa và Hash (12 chữ số hợp lệ hoặc chuỗi định danh đầu vào). |


**`sanitizeUser()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function sanitizeUser(user: any): Record<string, unknown>` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Chuyển đổi Document Mongoose (`user.toObject()` nếu có, hoặc sao chép nông `{ ...user }`) và xóa bỏ hai trường nhạy cảm `passwordHash` cùng `cccdHash` trước khi trả dữ liệu người dùng ra bên ngoài Service Layer. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Record<string, unknown>` — Đối tượng người dùng đã làm sạch, không chứa mật khẩu và mã Hash CCCD. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `user` | `any` | Document `IUser` từ Mongoose hoặc đối tượng thuần chứa thông tin tài khoản. |


**`register()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async register(input: { name: string; phone: string; cccd: string; password: string; role: BorrowerRole; className?: string; birthYear?: number; department?: string; avatarRef?: string | null; }): Promise<Record<string, unknown>>` |
| **Mô tả** | Thực hiện đăng ký tài khoản mới cho một trong 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV` theo `BR-01`). Hash CCCD qua `hashCccd()`, kiểm tra trùng lặp `phone` hoặc `cccdHash` trong `UserModel` (`BR-04`, `BR-05`) — nếu đã tồn tại thì ném `Errors.conflict('ACCOUNT_ALREADY_EXISTS', ...)` (HTTP `409`). Hash mật khẩu bằng `bcrypt.hash(input.password, 10)` (`BR-06`), tạo Document mới với `status: 'PENDING'`, `isLocked: false`, `consentAt: new Date()`, `mustChangePassword: false` (`BR-02`, `BR-03`, `BR-10`), ghi Audit Log `USER_REGISTER` qua `auditService.log()` (`BR-35`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng đã được loại bỏ `passwordHash` và `cccdHash` qua `sanitizeUser()`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `input.name` | `string` | Họ và tên người đăng ký. |
| `input.phone` | `string` | Số điện thoại 10 chữ số bắt đầu bằng `0` (`BR-05`). |
| `input.cccd` | `string` | Số CCCD 12 chữ số (`BR-04`). |
| `input.password` | `string` | Mật khẩu gốc tối thiểu 8 ký tự gồm cả chữ và số (`BR-06`). |
| `input.role` | `BorrowerRole` | Vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`). |
| `input.className` | `string \| undefined` | Tên lớp (bắt buộc khi `role === 'HSSV'`, `BR-02`). |
| `input.birthYear` | `number \| undefined` | Năm sinh (áp dụng cho `HSSV`, `BR-02`). |
| `input.department` | `string \| undefined` | Khoa/Đơn vị công tác (áp dụng cho `CB`, `NV`, `GV`, `BR-03`). |
| `input.avatarRef` | `string \| null \| undefined` | Chuỗi Data URL (`BASE64`) ảnh chân dung người dùng (`BR-07`), mặc định `null`. |


**`login()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async login(identifier: string, password: string): Promise<{ token: string; user: Record<string, unknown> }>` |
| **Mô tả** | Thực hiện xác thực theo số CCCD (Hash qua `hashCccd(identifier)`, `BR-08`) hoặc số điện thoại (`identifier.trim()`). Nếu không tìm thấy tài khoản hoặc `bcrypt.compare()` thất bại thì ném `Errors.unauthorized('Invalid credentials')` (HTTP `401`). Nếu `user.isLocked === true` thì ném `Errors.forbidden('Account is locked by administrator')` (HTTP `403`). Khi hợp lệ, ký JWT Token chứa Payload `{ userId, role }` bằng `getJwtSecret()` với TTL `7d`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ token: string; user: Record<string, unknown> }>` — JWT Token phiên đăng nhập và thông tin người dùng đã làm sạch qua `sanitizeUser()`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `identifier` | `string` | Số CCCD (12 chữ số) hoặc số điện thoại đăng nhập. |
| `password` | `string` | Mật khẩu gốc do người dùng nhập. |


**`getMe()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async getMe(userId: string): Promise<Record<string, unknown>>` |
| **Mô tả** | Truy vấn thông tin tài khoản hiện tại theo `userId` từ `UserModel.findById()`. Nếu không tìm thấy Document, ném `Errors.notFound('User')` (HTTP `404`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng hiện tại đã loại bỏ trường nhạy cảm. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `userId` | `string` | Định danh `_id` của tài khoản đã xác thực từ JWT. |


**`updateProfile()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async updateProfile(userId: string, updates: { name?: string; phone?: string; cccd?: string; className?: string; department?: string; birthYear?: number; avatarRef?: string | null; resubmit?: boolean; }): Promise<Record<string, unknown>>` |
| **Mô tả** | Cập nhật hồ sơ cá nhân của người dùng hiện tại. Kiểm tra `isRejectedBorrower = (user.status === 'REJECTED' && BORROWER_ROLES.includes(user.role))`. Nếu Payload có thay đổi `avatarRef`, `phone`, `cccd` hoặc `resubmit` mà không phải người mượn đang ở trạng thái `REJECTED`, ném `Errors.forbidden(...)` (HTTP `403`). Với người mượn bị từ chối (`BR-14`), phương thức thực hiện Validation định dạng/tính duy nhất của `phone` (`/^0\d{9}$/`), `cccd` (`/^\d{12}$/`), cập nhật `avatarRef`, và nếu `updates.resubmit !== false` sẽ chuyển `status` về `'PENDING'`, xóa `rejectReason`, lưu Document, ghi Audit Log `ACCOUNT_RESUBMITTED` (`BR-35`), đồng thời truy vấn toàn bộ `PHT` đang mở khóa (`{ role: 'PHT', isLocked: false }`) để gửi In-App Notification `ACCOUNT_RESUBMITTED` (đích `'approvals'`) thông qua `notificationService.notify()`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng sau khi cập nhật và làm sạch qua `sanitizeUser()`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `userId` | `string` | Định danh `_id` của người dùng đang đăng nhập. |
| `updates.name` | `string \| undefined` | Họ tên mới (được cắt khoảng trắng hai đầu). |
| `updates.phone` | `string \| undefined` | SĐT mới (chỉ cho phép khi người mượn ở trạng thái `REJECTED`; phải khớp `/^0\d{9}$/` và chưa trùng tài khoản khác). |
| `updates.cccd` | `string \| undefined` | Số CCCD mới (chỉ cho phép khi người mượn ở trạng thái `REJECTED`; phải khớp `/^\d{12}$/` và chưa trùng `cccdHash`). |
| `updates.className` | `string \| undefined` | Tên lớp mới. |
| `updates.department` | `string \| undefined` | Khoa/Đơn vị mới. |
| `updates.birthYear` | `number \| undefined` | Năm sinh mới. |
| `updates.avatarRef` | `string \| null \| undefined` | Ảnh chân dung mới (chỉ cho phép khi người mượn ở trạng thái `REJECTED`). |
| `updates.resubmit` | `boolean \| undefined` | Cờ Resubmission hồ sơ (mặc định `resubmit !== false` sẽ tự động chuyển về `PENDING`). |


**`changePassword()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void>` |
| **Mô tả** | Đổi mật khẩu cho người dùng đang đăng nhập. Truy vấn `UserModel.findById()`, đối chiếu `currentPassword` bằng `bcrypt.compare()` — nếu sai ném `Errors.unauthorized('Current password is incorrect')` (HTTP `401`). Hash `newPassword` với Cost Factor `10`, đặt `mustChangePassword = false`, lưu Document và ghi Audit Log `PASSWORD_CHANGED` qua `auditService.log()`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<void>` — Không trả Response Body; hoàn tất cập nhật mật khẩu. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `userId` | `string` | Định danh `_id` của tài khoản đổi mật khẩu. |
| `currentPassword` | `string` | Mật khẩu hiện tại cần xác minh. |
| `newPassword` | `string` | Mật khẩu mới (đã qua Validation ràng buộc độ dài/ký tự ở Middleware kiểm tra `validate`). |


---


###### 4.6.2.2.3.3 Chi tiết Lớp `accountsService`


Module `backend/src/modules/accounts/accounts.service.ts` xử lý các nghiệp vụ quản trị thành viên và người dùng nội bộ: danh sách xét duyệt cho `PHT`/`TT`/`AD`, duyệt hoặc từ chối tài khoản đơn lẻ (`reviewAccount`) và hàng loạt (`bulkReviewAccounts` với lý do từ chối tối thiểu 10 ký tự theo `BR-12`), Export/Import Excel danh sách tài khoản người mượn (`exportAccountsExcel`, `importAccountsExcel`), cũng như tạo và cập nhật tài khoản nhân sự/khóa tài khoản bởi quản trị viên (`adminCreateUser`, `adminUpdateUser`).


**Các hàm hỗ trợ chuẩn hóa dữ liệu Excel:**


**`parseBorrowerRole()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function parseBorrowerRole(raw: string): { role?: BorrowerRole; error?: string }` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Chuẩn hóa chuỗi vai trò từ ô Excel qua `normalizeHeader()`, ánh xạ sang mã `HSSV`, `CB`, `NV`, `GV` (hỗ trợ cả mã viết tắt và tên tiếng Việt không dấu). Từ chối vai trò nội bộ (`TT`, `PHT`, `AD`) khi Import từ Excel vì `PHT` chỉ được Import tài khoản người mượn (`BR-01`, `BR-11`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `{ role?: BorrowerRole; error?: string }` — Đối tượng chứa `role` hợp lệ hoặc thông báo `error`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Vai trò` trong tệp Excel. |


**`parseAccountStatus()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function parseAccountStatus(raw: string): { status?: AccountStatus; error?: string }` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Chuẩn hóa chuỗi trạng thái từ ô Excel qua `normalizeHeader()`, ánh xạ về `'PENDING'` (mặc định nếu ô rỗng), `'APPROVED'` hoặc `'REJECTED'`. Chặn giá trị `'Bị khóa'` / `'Locked'` khi Import từ Excel. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `{ status?: AccountStatus; error?: string }` — Đối tượng chứa `status` hợp lệ hoặc thông báo `error`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Trạng thái` trong tệp Excel. |


**`normalizePhoneCell()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function normalizePhoneCell(raw: string): string` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Loại bỏ mọi ký tự không phải chữ số; nếu chuỗi còn đúng 9 chữ số và không bắt đầu bằng `'0'` (trường hợp Excel tự động cắt số `0` đầu của ô dạng số) thì tự động ghép lại tiền tố `'0'`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `string` — Chuỗi số điện thoại chỉ gồm các chữ số sau chuẩn hóa. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `SĐT` trong Excel. |


**`normalizeCccdCell()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function normalizeCccdCell(raw: string): string` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Cắt khoảng trắng hai đầu và lọc chữ số; nếu chuỗi gốc toàn chữ số và có độ dài từ `1` đến `11` (do Excel mất số `0` ở đầu), tự động đệm thêm `'0'` ở bên trái (`padStart(12, '0')`) để khôi phục đủ 12 chữ số. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `string` — Chuỗi số CCCD đã chuẩn hóa hoặc chuỗi rỗng nếu ô trống. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Số CCCD` trong Excel. |


**`pickField()`, `hasHeader()`, `sanitize()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `pickField(values: Record<string, string>, aliases: string[]): string`; `hasHeader(headers: string[], aliases: string[]): boolean`; `sanitize(user: any): Record<string, unknown>` |
| **Mô tả** | Các hàm hỗ trợ nội bộ phục vụ ánh xạ cột Excel linh hoạt theo danh sách Alias đã chuẩn hóa (`pickField`, `hasHeader`) và loại bỏ `passwordHash`, `cccdHash` khỏi đối tượng `User` (`sanitize`). |
| **Tham số** | `values` (`Record<string, string>`), `headers` (`string[]`), `aliases` (`string[]`), `user` (`any`). |
| **Giá trị trả về** | Giá trị chuỗi đầu tiên khớp Alias (`string`), cờ kiểm tra tồn tại cột (`boolean`), hoặc đối tượng người dùng đã làm sạch. |


**Các phương thức nghiệp vụ của `accountsService`:**


**`listForReview()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async listForReview(status?: AccountStatus, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Mô tả** | Truy vấn danh sách tài khoản phục vụ `PHT` duyệt thành viên (`BR-11`), Thủ thư xem thành viên (`BR-34`) hoặc quản trị viên quản lý người dùng. Lọc tùy chọn theo `status` và áp dụng Cursor Pagination (`_id < cursor`), loại bỏ `passwordHash` và `cccdHash`, sắp xếp giảm dần theo `{ createdAt: -1, _id: -1 }`. Lấy `limit + 1` Document để xác định `nextCursor`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách tài khoản dạng `.lean()` và Next Cursor (`null` nếu hết dữ liệu). |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `status` | `AccountStatus \| undefined` | Trạng thái cần lọc (`PENDING`, `APPROVED`, `REJECTED`). Bỏ qua nếu lấy tất cả. |
| `limit` | `number` | Số Document tối đa trên một trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước cho Cursor Pagination. |


**`reviewAccount()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async reviewAccount(targetUserId: string, decision: 'APPROVE' | 'REJECT', reason: string | undefined, actorId: string, actorRole: Role): Promise<Record<string, unknown>>` |
| **Mô tả** | Xử lý phê duyệt hoặc từ chối một tài khoản đăng ký (`BR-11`). Khi `decision === 'REJECT'`, bắt buộc có `reason` không rỗng (`Errors.validation(...)`, phối hợp Zod Schema tối thiểu 10 ký tự theo `BR-12`). Cập nhật `status` (`APPROVED` hoặc `REJECTED`) và `rejectReason`, lưu `UserModel`, ghi Audit Log `ACCOUNT_APPROVED`/`ACCOUNT_REJECTED` qua `auditService.log()` (`BR-35`), gửi In-App Notification tới `targetUserId` qua `notificationService.notify()` với đích `'account'` (`BR-13`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Tài khoản sau khi xét duyệt đã loại bỏ trường nhạy cảm. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `targetUserId` | `string` | Định danh `_id` của tài khoản được duyệt/từ chối. |
| `decision` | `'APPROVE' \| 'REJECT'` | Quyết định phê duyệt hoặc từ chối. |
| `reason` | `string \| undefined` | Lý do từ chối (bắt buộc khi `decision === 'REJECT'`). |
| `actorId` | `string` | Định danh `_id` của người thực hiện (`PHT`). |
| `actorRole` | `Role` | Vai trò của người thực hiện (`'PHT'`). |


**`bulkReviewAccounts()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async bulkReviewAccounts(userIds: string[], decision: 'APPROVE' | 'REJECT', reason: string | undefined, actorId: string, actorRole: Role): Promise<{ updatedCount: number; skippedCount: number; updatedIds: string[] }>` |
| **Mô tả** | Thực hiện Mass Approve hoặc Mass Decline các hồ sơ người mượn đang ở trạng thái `PENDING` (`BR-11`, `BR-36`). Nếu `decision === 'REJECT'`, kiểm tra bắt buộc `cleanReason.length >= 10` (`BR-12`), ném `Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự')` nếu không đạt. Lọc trùng `userIds` và chỉ giữ `ObjectId` hợp lệ có `status: 'PENDING'` và `role` thuộc `BORROWER_ROLES`. Cập nhật đồng loạt bằng `UserModel.updateMany()` (đặt `APPROVED` + `$unset: { rejectReason: 1 }` hoặc `REJECTED` + `rejectReason`), ghi Bulk Audit Log qua `AuditEventModel.insertMany()` (`BR-35`) và Bulk Notification qua `NotificationModel.insertMany()` (`BR-13`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ updatedCount: number; skippedCount: number; updatedIds: string[] }>` — Số hồ sơ đã cập nhật, số hồ sơ bị bỏ qua (không hợp lệ hoặc không ở trạng thái `PENDING`) và danh sách ID đã cập nhật. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `userIds` | `string[]` | Mảng định danh `_id` của các tài khoản được chọn để xử lý hàng loạt. |
| `decision` | `'APPROVE' \| 'REJECT'` | Quyết định hàng loạt (`APPROVE` hoặc `REJECT`). |
| `reason` | `string \| undefined` | Lý do từ chối chung áp dụng cho tất cả hồ sơ (tối thiểu 10 ký tự khi `REJECT`). |
| `actorId` | `string` | Định danh `_id` của `PHT` thực hiện thao tác. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'PHT'`). |


**`exportAccountsExcel()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async exportAccountsExcel(options: { status?: AccountStatus; template?: boolean; actorId: string; actorRole: Role; }): Promise<Buffer>` |
| **Mô tả** | Tạo tệp Excel `.xlsx` (Sheet `'TaiKhoan'`) gồm 11 cột chuẩn (`Mã tài khoản`, `Họ tên`, `Vai trò`, `Lớp`, `Năm sinh`, `Khoa/Đơn vị`, `SĐT`, `Số CCCD`, `Trạng thái`, `Lý do từ chối`, `Ngày đăng ký`), định dạng văn bản `@` cho cột `SĐT` và `Số CCCD`. Nếu `options.template === true`, bổ sung cột `Mật khẩu` và trả về Template chứa 2 dòng minh họa (`HSSV` và `GV`) không ghi Audit Log. Ngược lại, truy vấn các tài khoản thuộc `BORROWER_ROLES` (lọc theo `status` nếu có), để trống cột `Số CCCD` vì lý do bảo mật, hiển thị `'Bị khóa'` nếu `isLocked === true`, ghi Audit Log `ACCOUNTS_EXPORTED` (`targetId: count:<n>`) và xuất `Buffer` qua `buildWorkbookBuffer()`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Buffer>` — Binary Buffer tệp `.xlsx` sẵn sàng trả về qua HTTP tải xuống. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `options.status` | `AccountStatus \| undefined` | Lọc trạng thái tài khoản khi Export danh sách thực tế. |
| `options.template` | `boolean \| undefined` | `true` để Export tệp Excel Template kèm dòng ví dụ và cột `Mật khẩu`. |
| `options.actorId` | `string` | Định danh `_id` của nhân sự yêu cầu Export tệp. |
| `options.actorRole` | `Role` | Vai trò nhân sự yêu cầu Export tệp. |


**`importAccountsExcel()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async importAccountsExcel(buffer: Buffer, actorId: string, actorRole: Role): Promise<ImportSummary>` |
| **Mô tả** | Phân tích Sheet đầu tiên của tệp Excel qua `parseFirstSheet(buffer)`. Kiểm tra tệp không rỗng và có đủ 3 cột tiêu đề bắt buộc (`Họ tên`, `SĐT`, `Vai trò`). Duyệt từng dòng, thực hiện Validation cho `name` (`2`–`100` ký tự), `phone` (`/^0\d{9}$/`, `BR-05`), `role` (`parseBorrowerRole`), `status` (`parseAccountStatus`), `rejectReason` (`>= 10` ký tự nếu `REJECTED`, `BR-12`), `className` + `birthYear` (`4` chữ số `<= currentYear` cho `HSSV`, `BR-02`) hoặc `department` (`CB`/`NV`/`GV`, `BR-03`), và `cccd` (`12` chữ số nếu có, `BR-04`). Đối chiếu Document hiện hữu theo thứ tự `id` (`ObjectId` hoặc `legacyId`) rồi đến `phone`/`cccdHash`: nếu tồn tại và thuộc `BORROWER_ROLES` thì cập nhật (từ chối ghi đè tài khoản nội bộ `TT`/`PHT`/`AD` và kiểm tra xung đột SĐT/CCCD); nếu tạo mới thì bắt buộc có CCCD 12 số, dùng mật khẩu cung cấp (hoặc mặc định `'clib1234'` kèm `mustChangePassword: true`), Hash bằng `bcrypt` và lưu. Các dòng lỗi được ghi nhận vào `errors[]` và đếm vào `skippedCount` mà không làm gián đoạn dòng hợp lệ. Cuối cùng ghi Audit Log `ACCOUNTS_IMPORTED`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ImportSummary>` — Tổng kết Import dữ liệu gồm `{ totalRows, createdCount, updatedCount, skippedCount, errors }`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `buffer` | `Buffer` | Binary Buffer tệp `.xlsx` tải lên từ `multer` (`req.file.buffer`). |
| `actorId` | `string` | Định danh `_id` của `PHT` thực hiện Import Excel. |
| `actorRole` | `Role` | Vai trò của người thực hiện (`'PHT'`). |


**`adminCreateUser()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async adminCreateUser(input: { name: string; phone: string; cccd: string; password: string; role: Role; className?: string; department?: string; }, actorId: string): Promise<Record<string, unknown>>` |
| **Mô tả** | Tạo tài khoản trực tiếp bởi quản trị viên (bao gồm các vai trò nội bộ `TT`, `PHT`, `AD` hoặc người mượn). Kiểm tra trùng `phone` hoặc `cccdHash` (`409 ACCOUNT_ALREADY_EXISTS`), Hash mật khẩu bằng `bcrypt`, tạo Document với `status: 'APPROVED'`, `isLocked: false`, `mustChangePassword: true`, ghi Audit Log `ADMIN_CREATE_USER` với `actorRole: 'AD'`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Tài khoản mới tạo đã loại bỏ trường nhạy cảm. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `input.name` | `string` | Họ tên người dùng. |
| `input.phone` | `string` | Số điện thoại 10 chữ số duy nhất. |
| `input.cccd` | `string` | Số CCCD 12 chữ số (được Hash bằng `hashCccd`). |
| `input.password` | `string` | Mật khẩu khởi tạo (người dùng bắt buộc đổi ở lần đầu). |
| `input.role` | `Role` | Vai trò được cấp (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`). |
| `input.className` | `string \| undefined` | Tên lớp (nếu có). |
| `input.department` | `string \| undefined` | Khoa/Đơn vị/Phòng ban (nếu có). |
| `actorId` | `string` | Định danh `_id` của quản trị viên thực hiện thao tác. |


**`adminUpdateUser()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async adminUpdateUser(targetUserId: string, updates: { role?: Role; isLocked?: boolean; resetPassword?: string; }, actorId: string): Promise<Record<string, unknown>>` |
| **Mô tả** | Cho phép quản trị viên thay đổi vai trò (`role`), khóa/mở khóa tài khoản (`isLocked`), hoặc đặt lại mật khẩu (`resetPassword`, tự động Hash với `bcrypt` và bật cờ `mustChangePassword = true`). Nếu không tìm thấy tài khoản ném `Errors.notFound('User')` (`404`). Lưu thay đổi và ghi Audit Log `ADMIN_UPDATE_USER` với `actorRole: 'AD'`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng sau cập nhật đã làm sạch qua `sanitize()`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `targetUserId` | `string` | Định danh `_id` của tài khoản mục tiêu. |
| `updates.role` | `Role \| undefined` | Vai trò mới gán cho tài khoản. |
| `updates.isLocked` | `boolean \| undefined` | Trạng thái khóa đăng nhập/mượn sách (`true` = khóa, `false` = mở). |
| `updates.resetPassword` | `string \| undefined` | Mật khẩu đặt lại mới do quản trị viên chỉ định. |
| `actorId` | `string` | Định danh `_id` của quản trị viên thực hiện thao tác. |


---


###### 4.6.2.2.3.4 Chi tiết Lớp `catalogService`


Module `backend/src/modules/catalog/catalog.service.ts` quản lý danh mục đầu sách với Schema gồm 7 trường chuẩn hóa (`code`, `column`, `title`, `type`, `totalCopies`, `note`, `active`), tính toán số bản khả dụng theo thời gian thực bằng Aggregation các phiếu mượn đang mở (`OPEN_LOAN_STATUSES`), bảo vệ các ràng buộc tồn kho `BR-28`–`BR-32`, và cung cấp chức năng Import/Export Excel danh mục sách.


**Các hàm hỗ trợ cấp Module:**


**`parseBookType()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function parseBookType(raw: string): { type?: BookType; error?: string }` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Chuẩn hóa chuỗi loại sách qua `normalizeHeader()`, ánh xạ tiếng Việt/tiếng Anh về 4 giá trị Enum chuẩn: `'TEXTBOOK'` (`Giáo trình`), `'REFERENCE'` (`Tham khảo`), `'NOVEL'` (`Tiểu thuyết`), `'OTHER'` (`Khác`). Trả về thông báo lỗi nếu rỗng hoặc không khớp. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `{ type?: BookType; error?: string }` — Đối tượng chứa `type` hợp lệ hoặc thông báo `error`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Loại sách` trong Excel. |


**`escapeRegex()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function escapeRegex(input: string): string` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Escape toàn bộ ký tự đặc biệt của Regex (`.*+?^${}()|[]\`) trước khi đưa vào truy vấn MongoDB `$regex`, ngăn lỗi cú pháp và tấn công ReDoS khi tìm kiếm hoặc kiểm tra trùng `code`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `string` — Chuỗi an toàn để nhúng vào biểu thức `$regex`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `input` | `string` | Chuỗi từ khóa tìm kiếm hoặc mã sách cần Escape ký tự. |


**`pickBookField()` & `hasBookHeader()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `pickBookField(values: Record<string, string>, aliases: string[]): string`; `hasBookHeader(headers: string[], aliases: string[]): boolean` |
| **Mô tả** | Các hàm hỗ trợ nội bộ phục vụ lấy giá trị ô Excel và kiểm tra cột tiêu đề bắt buộc trong quá trình phân tích bảng Excel danh mục sách theo các Alias tiếng Việt/tiếng Anh. |
| **Tham số** | `values` (`Record<string, string>`), `headers` (`string[]`), `aliases` (`string[]`). |
| **Giá trị trả về** | Giá trị trường tìm thấy (`string`) hoặc cờ kiểm tra tiêu đề (`boolean`). |


**Các phương thức nghiệp vụ của `catalogService`:**


**`listBooks()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async listBooks(options: { search?: string; activeOnly?: boolean; limit?: number; cursor?: string; }): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Mô tả** | Truy vấn danh mục sách có bộ lọc `activeOnly` (đối với người mượn chỉ hiển thị `active: true`), thực hiện tìm kiếm mờ không phân biệt hoa thường trên 5 trường (`title`, `code`, `column`, `location`, `note`) bằng `escapeRegex()`, và Cursor Pagination (`_id < cursor`, sắp xếp `{ _id: -1 }`). Sau khi lấy danh sách `books`, thực hiện `LoanModel.aggregate()` gom nhóm theo `bookId` các giao dịch có `status` nằm trong `OPEN_LOAN_STATUSES` (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`) để tính `availableCopies = Math.max(0, b.totalCopies - openLoans)` (`BR-19`), đồng thời chuẩn hóa các trường `code`, `column`, `location`, `note`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách đầu sách kèm trường dẫn xuất `availableCopies` và Next Cursor. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `options.search` | `string \| undefined` | Từ khóa tìm kiếm theo tên, mã sách, cột/vị trí hoặc ghi chú. |
| `options.activeOnly` | `boolean \| undefined` | `true` để chỉ trả về các đầu sách đang hoạt động (`active: true`). |
| `options.limit` | `number \| undefined` | Số lượng đầu sách tối đa mỗi trang, mặc định `50`. |
| `options.cursor` | `string \| undefined` | Giá trị `_id` của Document cuối trang trước để lấy trang kế tiếp. |


**`createBook()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async createBook(input: { code: string; column: string; title: string; type: BookType; totalCopies: number; note?: string; }, actorId: string, actorRole: Role): Promise<IBook>` |
| **Mô tả** | Thêm đầu sách mới vào danh mục (`BR-28`, `BR-29`). Kiểm tra trùng mã sách `code` (không phân biệt hoa thường) trong tập sách đang hoạt động (`active: true`); nếu trùng ném `Errors.conflict('DUPLICATE_BOOK_CODE', ...)` (HTTP `409`). Khởi tạo Document `BookModel` với `location` đồng bộ bằng `column.trim()` và `active: true`, sau đó ghi Audit Log `BOOK_CREATED` qua `auditService.log()`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<IBook>` — Document đầu sách vừa được tạo trong MongoDB. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `input.code` | `string` | Mã sách duy nhất trong các đầu sách đang hoạt động (ví dụ `GT-101`). |
| `input.column` | `string` | Cột / vị trí kệ sách (được lưu đồng thời vào `column` và `location`). |
| `input.title` | `string` | Tên đầu sách. |
| `input.type` | `BookType` | Thể loại sách (`TEXTBOOK`, `REFERENCE`, `NOVEL`, `OTHER`). |
| `input.totalCopies` | `number` | Tổng số bản sách (số nguyên `>= 0`). |
| `input.note` | `string \| undefined` | Ghi chú bổ sung (tùy chọn, mặc định `''`). |
| `actorId` | `string` | Định danh `_id` của Thủ thư thực hiện thao tác. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'TT'`). |


**`updateBook()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async updateBook(bookId: string, updates: { code?: string; column?: string; title?: string; type?: BookType; totalCopies?: number; note?: string; active?: boolean; }, actorId: string, actorRole: Role): Promise<IBook>` |
| **Mô tả** | Cập nhật thông tin đầu sách hoặc thực hiện Soft Delete (`active: false`) theo `BR-28`–`BR-32`. Tìm đầu sách theo `bookId` (`404` nếu không tồn tại), đếm số giao dịch mở `openLoans` qua `LoanModel.countDocuments()`. Áp dụng hai cơ chế bảo vệ: (1) Nếu `updates.active === false` và `openLoans > 0` thì ném `Errors.conflict('BOOK_HAS_OPEN_LOANS', ...)` (`BR-32`); (2) Nếu `updates.totalCopies < openLoans` thì ném `Errors.conflict('TOTAL_BELOW_OPEN_LOANS', ...)` (`BR-30`). Kiểm tra trùng `code` với các đầu sách `active: true` khác (`409 DUPLICATE_BOOK_CODE`), cập nhật bằng `BookModel.findByIdAndUpdate(..., { new: true })` và ghi Audit Log `BOOK_DELETED` (khi `active === false`) hoặc `BOOK_UPDATED`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<IBook>` — Document đầu sách sau khi cập nhật. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `bookId` | `string` | Định danh `_id` của đầu sách cần cập nhật hoặc ngừng sử dụng. |
| `updates.code` | `string \| undefined` | Mã sách mới (kiểm tra trùng không phân biệt hoa thường). |
| `updates.column` | `string \| undefined` | Cột/vị trí kệ sách mới (cập nhật cả `column` và `location`). |
| `updates.title` | `string \| undefined` | Tên sách mới. |
| `updates.type` | `BookType \| undefined` | Loại sách mới. |
| `updates.totalCopies` | `number \| undefined` | Tổng số bản mới (phải `>= openLoans`). |
| `updates.note` | `string \| undefined` | Ghi chú mới. |
| `updates.active` | `boolean \| undefined` | Đặt `false` để Soft Delete đầu sách khi `openLoans === 0`. |
| `actorId` | `string` | Định danh `_id` của Thủ thư thực hiện. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'TT'`). |


**`exportBooksExcel()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async exportBooksExcel(options: { template?: boolean; actorId: string; actorRole: Role; }): Promise<Buffer>` |
| **Mô tả** | Export tệp Excel `.xlsx` (Sheet `'Sach'`). Khi `options.template === true`, trả về Template 6 cột (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`, `Ghi chú`) với 2 dòng ví dụ (`GT-101`, `TT-102`). Khi Export dữ liệu thật (`template` mang giá trị sai), truy vấn toàn bộ `BookModel` có `active: true`, Aggregation số phiếu mượn đang mở từ `LoanModel.aggregate()`, Export bảng 8 cột (bổ sung `ID` và `Khả dụng`), ghi Audit Log `BOOKS_EXPORTED` (`targetId: count:<n>`) và trả về `Buffer`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Buffer>` — Binary Buffer tệp `.xlsx`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `options.template` | `boolean \| undefined` | `true` để tải tệp Template nhập sách. |
| `options.actorId` | `string` | Định danh `_id` của nhân sự yêu cầu Export. |
| `options.actorRole` | `Role` | Vai trò nhân sự yêu cầu Export. |


**`importBooksExcel()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async importBooksExcel(buffer: Buffer, actorId: string, actorRole: Role): Promise<ImportSummary>` |
| **Mô tả** | Phân tích Sheet đầu tiên từ `buffer` qua `parseFirstSheet()`, yêu cầu tệp không rỗng và có đủ 5 cột bắt buộc (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`). Duyệt từng dòng: kiểm tra không rỗng `column`/`code`/`title`, chuẩn hóa `type` qua `parseBookType()`, thực hiện Validation `totalCopies` là số nguyên `>= 0` (`BR-29`). Tìm đầu sách trùng theo `idRaw` (`ObjectId` hoặc `legacyId`) hoặc theo `code` (`active: true`, không phân biệt hoa thường). Nếu cập nhật: kiểm tra không trùng `code` với đầu sách khác và kiểm tra `totalCopies >= openLoans` (`BR-30`); nếu không đạt ghi lỗi dòng và tăng `skippedCount`. Nếu hợp lệ: cập nhật (và kích hoạt lại `active = true`) hoặc tạo mới `BookModel`. Cuối cùng ghi Audit Log `BOOKS_IMPORTED`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ImportSummary>` — Tổng kết `{ totalRows, createdCount, updatedCount, skippedCount, errors }`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `buffer` | `Buffer` | Binary Buffer tệp `.xlsx` được tải lên. |
| `actorId` | `string` | Định danh `_id` của Thủ thư thực hiện Import sách. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'TT'`). |


---


###### 4.6.2.2.3.5 Chi tiết Lớp `loansService`


Module `backend/src/modules/loans/loans.service.ts` điều phối toàn bộ State Machine của giao dịch mượn/trả (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, `RETURNED`, `BORROW_REJECTED`, `CANCELLED`). Điểm cốt lõi về kỹ thuật là việc sử dụng **Multi-Document Transaction của MongoDB** (`session.withTransaction`) khi tạo yêu cầu mượn mới (tránh Race Condition vượt hạn mức `2` quyển hoặc vượt số bản khả dụng) và sử dụng **cập nhật nguyên tử có điều kiện** kết hợp **Optimistic Concurrency Control** (`LoanModel.findOneAndUpdate` khớp trạng thái nguồn + `$inc: { version: 1 }`) cho mọi thao tác chuyển trạng thái nhằm đảm bảo `BR-36`.


**`computeDueDate()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `function computeDueDate(from: Date): Date` *(Hàm hỗ trợ phạm vi Module)* |
| **Mô tả** | Tính hạn trả sách dựa trên thời điểm duyệt mượn `from`: cộng thêm 7 ngày dương lịch (`7 * 24 * 60 * 60 * 1000` ms theo `BR-17`). Nếu ngày hạn trả rơi vào Thứ Bảy (`getUTCDay() === 6`) thì tịnh tiến thêm `2` ngày sang Thứ Hai; nếu rơi vào Chủ Nhật (`getUTCDay() === 0`) thì tịnh tiến thêm `1` ngày sang Thứ Hai. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Date` — Thời điểm hạn trả (`dueAt`) sau khi điều chỉnh ngày làm việc. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `from` | `Date` | Mốc thời gian bắt đầu tính hạn mượn (thời điểm Thủ thư duyệt mượn). |


**`createRequest()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async createRequest(borrowerId: string, bookId: string): Promise<ILoan>` |
| **Mô tả** | Tạo yêu cầu mượn sách mới cho người mượn. Kiểm tra tài khoản tồn tại (`404`), ở trạng thái `APPROVED` và không bị khóa (`isLocked === false`) theo `BR-10` (nếu không ném `409 BORROWER_INELIGIBLE`), và đầu sách đang hoạt động (`active: true`, `404` nếu thiếu). Mở `mongoose.startSession()` và thực thi `session.withTransaction(...)` kiểm tra tuần tự 4 quy tắc: (1) tổng giao dịch mở `openLoans.length < 2` (`409 LOAN_LIMIT_REACHED`, `BR-15`); (2) không có phiếu `BORROWED` quá hạn `dueAt < now` (`409 OVERDUE_LOAN_BLOCKS_BORROWING`, `BR-21`); (3) không có giao dịch mở trùng `bookId` (`409 DUPLICATE_OPEN_LOAN`, `BR-16`); (4) số giao dịch mở của đầu sách `bookOpenCount < book.totalCopies` (`409 NO_COPIES_AVAILABLE`, `BR-18`, `BR-19`). Khởi tạo `LoanModel` với `status: 'PENDING_BORROW'`, lưu Snapshot `bookTitleSnapshot` và `bookLocationSnapshot` (`BR-32`), `version: 0`. Sau khi Commit Transaction, ghi Audit Log `LOAN_REQUESTED` (`BR-35`) và đóng Session trong khối `finally`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Document phiếu mượn vừa tạo ở trạng thái `PENDING_BORROW`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `borrowerId` | `string` | Định danh `_id` của người mượn đã xác thực. |
| `bookId` | `string` | Định danh `_id` của đầu sách muốn mượn. |


**`listForBorrower()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async listForBorrower(borrowerId: string, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Mô tả** | Truy vấn danh sách giao dịch mượn/trả của chính người mượn đang đăng nhập (`{ borrowerId }`, thực thi Data Isolation `BR-37`), hỗ trợ Cursor Pagination (`_id < cursor`), sắp xếp mới nhất trước theo `{ requestedAt: -1, _id: -1 }`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ data: any[]; nextCursor: string | null }>` — Mảng phiếu mượn của người dùng và Next Cursor. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `borrowerId` | `string` | Định danh `_id` của người mượn hiện tại. |
| `limit` | `number` | Số Document tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước cho Cursor Pagination. |


**`listForStaff()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async listForStaff(status?: LoanStatus, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Mô tả** | Truy vấn toàn bộ danh sách phiếu mượn phục vụ Thủ thư / `PHT` / quản trị viên theo dõi, duyệt mượn/trả và theo dõi quá hạn (`BR-26`). Hỗ trợ lọc tùy chọn theo `status` và Cursor Pagination (`_id < cursor`), sắp xếp theo `{ requestedAt: -1, _id: -1 }`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách phiếu mượn dạng `.lean()` và Next Cursor. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `status` | `LoanStatus \| undefined` | Trạng thái phiếu mượn cần lọc (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, v.v.). |
| `limit` | `number` | Số Document tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước. |


**`cancelPending()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async cancelPending(loanId: string, borrowerId: string): Promise<ILoan>` |
| **Mô tả** | Cho phép người mượn hủy yêu cầu mượn đang chờ duyệt (`BR-22`). Thực hiện Atomic Update `LoanModel.findOneAndUpdate({ _id: loanId, borrowerId, status: 'PENDING_BORROW' }, { $set: { status: 'CANCELLED' }, $inc: { version: 1 } }, { new: true })`. Nếu không khớp (đã được xử lý hoặc không thuộc người mượn), ném `Errors.conflict('INVALID_STATE_TRANSITION', ...)` (`BR-36`). Ghi Audit Log `LOAN_CANCELLED` (`actorRole: 'HSSV'`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang trạng thái `CANCELLED`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu mượn cần hủy. |
| `borrowerId` | `string` | Định danh `_id` của người mượn sở hữu phiếu. |


**`requestReturn()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async requestReturn(loanId: string, borrowerId: string): Promise<ILoan>` |
| **Mô tả** | Người mượn gửi yêu cầu trả sách khi phiếu đang ở trạng thái `BORROWED` (`BR-23`). Thực hiện Atomic Update `findOneAndUpdate({ _id: loanId, borrowerId, status: 'BORROWED' }, { $set: { status: 'PENDING_RETURN', returnRequestedAt: new Date() }, $inc: { version: 1 } }, { new: true })` (mốc `returnRequestedAt` được dùng để đánh giá đúng hạn/quá hạn theo `BR-25`). Nếu không khớp ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi Audit Log `LOAN_RETURN_REQUESTED` (`actorRole: 'HSSV'`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang `PENDING_RETURN`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu đang mượn. |
| `borrowerId` | `string` | Định danh `_id` của người mượn gửi yêu cầu trả. |


**`approveBorrow()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async approveBorrow(loanId: string, staffId: string): Promise<ILoan>` |
| **Mô tả** | Thủ thư phê duyệt yêu cầu mượn (`BR-20`). Tính `dueAt = computeDueDate(now)` (`BR-17`) và thực hiện Atomic Update `findOneAndUpdate({ _id: loanId, status: 'PENDING_BORROW' }, { $set: { status: 'BORROWED', borrowedAt: now, dueAt, approvedBy: staffId }, $inc: { version: 1 } }, { new: true })`. Nếu trạng thái nguồn không phải `PENDING_BORROW`, ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi Audit Log `LOAN_APPROVED` (`actorRole: 'TT'`) và gửi In-App Notification `LOAN_APPROVED` (đích `'loans'`) cho người mượn. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang trạng thái `BORROWED`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu chờ duyệt mượn. |
| `staffId` | `string` | Định danh `_id` của Thủ thư thực hiện phê duyệt. |


**`rejectBorrow()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async rejectBorrow(loanId: string, staffId: string, reason: string): Promise<ILoan>` |
| **Mô tả** | Thủ thư từ chối yêu cầu mượn (`BR-19`, `BR-20`). Kiểm tra lý do từ chối không rỗng (`Errors.validation(...)`, phối hợp Zod Schema tối thiểu 10 ký tự theo `BR-12`). Thực hiện Atomic Update từ `PENDING_BORROW` sang `BORROW_REJECTED` kèm `rejectedBy: staffId`, `rejectReason: reason.trim()` và tăng `version`. Nếu không khớp trạng thái nguồn ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi Audit Log `LOAN_REJECTED` (`actorRole: 'TT'`, kèm `reason`) và gửi In-App Notification `LOAN_REJECTED` (đích `'loans'`) cho người mượn. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang `BORROW_REJECTED`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu chờ duyệt mượn. |
| `staffId` | `string` | Định danh `_id` của Thủ thư từ chối. |
| `reason` | `string` | Lý do từ chối yêu cầu mượn. |


**`approveReturn()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async approveReturn(loanId: string, staffId: string): Promise<ILoan>` |
| **Mô tả** | Thủ thư xác nhận đã nhận lại sách trả từ người mượn (`BR-23`). Thực hiện Atomic Update từ `PENDING_RETURN` sang `RETURNED` (giải phóng hạn mức mượn và hoàn lại `availableCopies`), gán `returnedAt: new Date()`, `returnApprovedBy: staffId` và tăng `version`. Nếu không khớp trạng thái nguồn ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi Audit Log `LOAN_RETURN_APPROVED` (`actorRole: 'TT'`) và gửi In-App Notification `LOAN_RETURN_APPROVED` (đích `'history'`) cho người mượn. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Phiếu mượn sau khi hoàn tất ở trạng thái `RETURNED`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu đang chờ duyệt trả. |
| `staffId` | `string` | Định danh `_id` của Thủ thư xác nhận trả sách. |


**`rejectReturn()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async rejectReturn(loanId: string, staffId: string, reason: string): Promise<ILoan>` |
| **Mô tả** | Thủ thư từ chối yêu cầu trả sách (ví dụ chưa nhận sách vật lý hoặc sách hư hỏng cần xử lý) theo `BR-24`. Kiểm tra `reason` không rỗng (`400 VALIDATION_ERROR`, `BR-12`). Thực hiện Atomic Update từ `PENDING_RETURN` quay trở về `BORROWED`, lưu `returnRejectedBy: staffId`, `returnRejectReason: reason.trim()` và tăng `version`. Nếu không khớp ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi Audit Log `LOAN_RETURN_REJECTED` (`actorRole: 'TT'`, kèm `reason`) và gửi In-App Notification `LOAN_RETURN_REJECTED` (đích `'loans'`) cho người mượn. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<ILoan>` — Phiếu mượn sau khi khôi phục về trạng thái `BORROWED`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu đang ở trạng thái `PENDING_RETURN`. |
| `staffId` | `string` | Định danh `_id` của Thủ thư từ chối trả. |
| `reason` | `string` | Lý do từ chối yêu cầu trả sách. |


---


###### 4.6.2.2.3.6 Chi tiết Lớp `notificationService` & `auditService`


Hai dịch vụ phụ trợ dùng chung xuyên suốt các Module nghiệp vụ (`auth`, `accounts`, `catalog`, `loans`) để đảm bảo In-App Notification cho người dùng (`BR-13`) và lưu vết Audit Log toàn diện mọi thao tác thay đổi trạng thái hệ thống (`BR-35`).


**1. `notificationService` (`backend/src/modules/notifications/notification.service.ts`)**


**`notify()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async notify(recipientId: string, type: string, message: string, targetResource: NotificationTarget = 'none'): Promise<INotification>` |
| **Mô tả** | Tạo một In-App Notification lưu vào Collection `notifications` thông qua `NotificationModel.create()` với trạng thái chưa đọc (`readAt: null`) và đích điều hướng trên UI (`targetResource`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<INotification>` — Document thông báo vừa được tạo. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `recipientId` | `string` | Định danh `_id` của người nhận thông báo. |
| `type` | `string` | Mã loại sự kiện thông báo (ví dụ `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, `ACCOUNT_RESUBMITTED`, `LOAN_APPROVED`, `LOAN_REJECTED`, `LOAN_RETURN_APPROVED`, `LOAN_RETURN_REJECTED`). |
| `message` | `string` | Nội dung thông báo hiển thị cho người dùng (kèm lý do nếu là thông báo từ chối theo `BR-13`). |
| `targetResource` | `NotificationTarget` | Đích điều hướng UI (`'loans' \| 'approvals' \| 'account' \| 'history' \| 'books' \| 'none'`), mặc định `'none'`. |


**`listForUser()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async listForUser(recipientId: string, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Mô tả** | Truy vấn danh sách thông báo của người dùng `recipientId` (`BR-37`), hỗ trợ Cursor Pagination (`_id < cursor`) và sắp xếp mới nhất trước theo `{ createdAt: -1, _id: -1 }`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách thông báo dạng `.lean()` và Next Cursor. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `recipientId` | `string` | Định danh `_id` của người dùng đang đăng nhập. |
| `limit` | `number` | Số Document tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước. |


**`markRead()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async markRead(notificationId: string, recipientId: string): Promise<Record<string, unknown>>` |
| **Mô tả** | Đánh dấu đã đọc một thông báo thuộc đúng sở hữu của `recipientId` bằng `NotificationModel.findOneAndUpdate({ _id: notificationId, recipientId }, { $set: { readAt: new Date() } }, { new: true }).lean()`. Nếu không tìm thấy hoặc không thuộc người nhận, ném `Errors.notFound('Notification')` (HTTP `404`). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<Record<string, unknown>>` — Document thông báo đã cập nhật trường `readAt`. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `notificationId` | `string` | Định danh `_id` của thông báo cần đánh dấu đã đọc. |
| `recipientId` | `string` | Định danh `_id` của người dùng sở hữu thông báo. |


**2. `auditService` (`backend/src/modules/audit/audit.service.ts`)**


Dữ liệu đầu vào của `auditService.log()` được chuẩn hóa bởi Interface `LogAuditInput`:
`{ actorId: string | null; actorRole: Role | 'SYSTEM'; action: string; targetType: string; targetId: string; reason?: string; correlationId?: string; }`.


**`log()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async log(input: LogAuditInput): Promise<void>` |
| **Mô tả** | Ghi một sự kiện kiểm toán Append-Only vào Collection `auditevents` qua `AuditEventModel.create()` với Timestamp `new Date()`, phục vụ `BR-35` (ghi nhận ai, vai trò gì, hành động gì, đối tượng nào, thời điểm nào, lý do từ chối nếu có và `correlationId` nếu được truyền). |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<void>` — Hoàn tất lưu Document nhật ký vào Database. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `input.actorId` | `string \| null` | Định danh `_id` của người thực hiện hành động (hoặc `null` nếu tác vụ hệ thống). |
| `input.actorRole` | `Role \| 'SYSTEM'` | Vai trò tại thời điểm thực hiện (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`, hoặc `SYSTEM`). |
| `input.action` | `string` | Mã hành động chuẩn (ví dụ `USER_REGISTER`, `ACCOUNT_APPROVED`, `BOOK_CREATED`, `LOAN_REQUESTED`, `ADMIN_UPDATE_USER`). |
| `input.targetType` | `string` | Tên thực thể đích (`User`, `Book`, `Loan`). |
| `input.targetId` | `string` | Định danh đối tượng đích hoặc chuỗi tổng hợp (`count:<n>`, `total:<n>`). |
| `input.reason` | `string \| undefined` | Lý do từ chối hoặc chuỗi tóm tắt kết quả Import Excel (tùy chọn). |
| `input.correlationId` | `string \| undefined` | Mã Correlation ID truy vết yêu cầu HTTP (tùy chọn). |


**`list()`**


| Chi tiết phương thức | Đặc tả |
| :--- | :--- |
| **Chữ ký** | `async list(limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Mô tả** | Truy vấn danh sách Audit Log dạng Read-Only phục vụ vai trò quản trị viên (`AD`), hỗ trợ Cursor Pagination (`_id < cursor`), sắp xếp mới nhất trước theo `{ timestamp: -1, _id: -1 }`. Lấy `limit + 1` Document dạng `.lean()` để xác định `nextCursor`. |
| **Tham số** | Xem bảng Tham số bên dưới |
| **Giá trị trả về** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách sự kiện kiểm toán và Next Cursor. |


| Tên | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `limit` | `number` | Số Document tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước cho Cursor Pagination. |


---


##### 4.6.2.2.4 Gói RESTful Controller và API Endpoint


Gói `RESTful Controllers & API Endpoints` chịu trách nhiệm tiếp nhận `HTTP REQUEST` từ tầng định tuyến `EXPRESS` 5 (`backend/src/index.ts`), áp dụng chuỗi `MIDDLEWARE` bảo mật, xác thực (`authenticate`), phân quyền theo vai trò (`authorize`), kiểm tra hợp lệ đầu vào bằng `ZOD` (`validate`), xử lý tải lên tệp `EXCEL` (`uploadExcelSingle`), và điều phối xuống các dịch vụ nghiệp vụ tương ứng (`authService`, `accountsService`, `catalogService`, `loansService`, `notificationService`, `auditService`). Mọi ngoại lệ phát sinh trong `CONTROLLER` được chuyển tiếp qua `next(err)` tới `errorHandler` để chuẩn hóa cấu trúc `JSON` `ERROR RESPONSE` kèm `correlationId`.


Tổng cộng hệ thống `C-Libary` cung cấp **34 RESTful API Endpoint** (gồm **32 Endpoint nghiệp vụ** gắn dưới tiền tố `/api/v1` qua 6 `ROUTER` miền nghiệp vụ và **2 Endpoint hệ thống** `/api/health`, `/api/v1/openapi.json` gắn trực tiếp trên `app`). Ngoài ra, tài liệu đặc tả `OPENAPI` 3.0.3 được khai báo tập trung tại `backend/src/openapi.ts` (`openApiSpec`).


###### 4.6.2.2.4.1 Sơ đồ lớp tổng quan gói Controller và Router


Sơ đồ lớp dưới đây mô tả cấu trúc các thành phần trong gói `Controllers & Routers`, mối quan hệ ủy thác từ `ExpressApp` và các `Router` tới từng `Controller`, chuỗi `Middleware` bảo vệ, cũng như sự phụ thuộc xuống tầng dịch vụ nghiệp vụ.


```mermaid
classDiagram
    class ExpressApp {
        +express.Application app
        +useHelmetCorsJsonCookie() void
        +useLazyConnectDB() void
        +getHealth(req: Request, res: Response) void
        +getOpenApi(req: Request, res: Response) void
        +useErrorHandler() void
    }

    class MiddlewareChain {
        +authenticate(req: Request, res: Response, next: NextFunction) void
        +authorize(allowedRoles: string) RequestHandler
        +validate(schema: ZodSchema) RequestHandler
        +uploadExcelSingle(req: Request, res: Response, next: NextFunction) void
        +loginLimiter RateLimitRequestHandler
        +errorHandler(err: Error, req: Request, res: Response, next: NextFunction) void
    }

    class authRouter {
        +Router router
        +registerSchema ZodObject
        +loginSchema ZodObject
        +profileSchema ZodObject
        +passwordSchema ZodObject
    }

    class authController {
        +register(req: Request, res: Response, next: NextFunction) Promise~void~
        +login(req: Request, res: Response, next: NextFunction) Promise~void~
        +logout(req: Request, res: Response) Promise~void~
        +me(req: Request, res: Response, next: NextFunction) Promise~void~
        +updateProfile(req: Request, res: Response, next: NextFunction) Promise~void~
        +changePassword(req: Request, res: Response, next: NextFunction) Promise~void~
    }

    class accountsRouter {
        +Router router
        +reviewSchema ZodObject
        +bulkReviewSchema ZodObject
        +adminCreateSchema ZodObject
        +adminUpdateSchema ZodObject
    }

    class accountsController {
        +list(req: Request, res: Response, next: NextFunction) Promise~void~
        +review(req: Request, res: Response, next: NextFunction) Promise~void~
        +bulkReview(req: Request, res: Response, next: NextFunction) Promise~void~
        +exportExcel(req: Request, res: Response, next: NextFunction) Promise~void~
        +importExcel(req: Request, res: Response, next: NextFunction) Promise~void~
        +adminCreate(req: Request, res: Response, next: NextFunction) Promise~void~
        +adminUpdate(req: Request, res: Response, next: NextFunction) Promise~void~
    }

    class catalogRouter {
        +Router router
        +createBookSchema ZodObject
        +updateBookSchema ZodObject
    }

    class catalogController {
        +listPublic(req: Request, res: Response, next: NextFunction) Promise~void~
        +listStaff(req: Request, res: Response, next: NextFunction) Promise~void~
        +exportExcel(req: Request, res: Response, next: NextFunction) Promise~void~
        +importExcel(req: Request, res: Response, next: NextFunction) Promise~void~
        +create(req: Request, res: Response, next: NextFunction) Promise~void~
        +update(req: Request, res: Response, next: NextFunction) Promise~void~
    }

    class loansRouter {
        +Router router
        +BORROWER_ROLES List~string~
        +createLoanSchema ZodObject
        +reasonSchema ZodObject
    }

    class loansController {
        +create(req: Request, res: Response, next: NextFunction) Promise~void~
        +listMe(req: Request, res: Response, next: NextFunction) Promise~void~
        +cancel(req: Request, res: Response, next: NextFunction) Promise~void~
        +requestReturn(req: Request, res: Response, next: NextFunction) Promise~void~
        +listStaff(req: Request, res: Response, next: NextFunction) Promise~void~
        +approveBorrow(req: Request, res: Response, next: NextFunction) Promise~void~
        +rejectBorrow(req: Request, res: Response, next: NextFunction) Promise~void~
        +approveReturn(req: Request, res: Response, next: NextFunction) Promise~void~
        +rejectReturn(req: Request, res: Response, next: NextFunction) Promise~void~
    }

    class notificationRouter {
        +Router router
    }

    class notificationController {
        +list(req: Request, res: Response, next: NextFunction) Promise~void~
        +markRead(req: Request, res: Response, next: NextFunction) Promise~void~
    }

    class auditRouter {
        +Router router
    }

    class auditController {
        +list(req: Request, res: Response, next: NextFunction) Promise~void~
    }

    class BusinessServices {
        <<Tầng dịch vụ nghiệp vụ>>
        +authService
        +accountsService
        +catalogService
        +loansService
        +notificationService
        +auditService
    }

    ExpressApp --> authRouter : "gắn /api/v1"
    ExpressApp --> accountsRouter : "gắn /api/v1"
    ExpressApp --> catalogRouter : "gắn /api/v1"
    ExpressApp --> loansRouter : "gắn /api/v1"
    ExpressApp --> notificationRouter : "gắn /api/v1"
    ExpressApp --> auditRouter : "gắn /api/v1"
    ExpressApp ..> MiddlewareChain : "đăng ký các Middleware toàn cục"

    authRouter --> authController : "điều phối"
    accountsRouter --> accountsController : "điều phối"
    catalogRouter --> catalogController : "điều phối"
    loansRouter --> loansController : "điều phối"
    notificationRouter --> notificationController : "điều phối"
    auditRouter --> auditController : "điều phối"

    authRouter ..> MiddlewareChain : "sử dụng"
    accountsRouter ..> MiddlewareChain : "sử dụng"
    catalogRouter ..> MiddlewareChain : "sử dụng"
    loansRouter ..> MiddlewareChain : "sử dụng"
    notificationRouter ..> MiddlewareChain : "sử dụng"
    auditRouter ..> MiddlewareChain : "sử dụng"

    authController --> BusinessServices : "gọi authService"
    accountsController --> BusinessServices : "gọi accountsService"
    catalogController --> BusinessServices : "gọi catalogService"
    loansController --> BusinessServices : "gọi loansService"
    notificationController --> BusinessServices : "gọi notificationService"
    auditController --> BusinessServices : "gọi auditService"
```


**Hình 4.25:** Sơ đồ lớp gói RESTful Controller và Router


**Ma trận phân quyền và tổng hợp 34 RESTful Endpoint:**


| Nhóm Module | Số lượng Endpoint | Tệp Router và Controller | Phạm vi vai trò truy cập |
| :--- | :--- | :--- | :--- |
| Xác thực và Hồ sơ (`auth`) | 6 | `backend/src/modules/auth/auth.routes.ts`, `auth.controller.ts` | Công khai (`register`, `login`), mọi vai trò đã xác thực (`logout`, `me`, `profile`, `password`) |
| Tài khoản và Quản trị (`accounts`) | 8 | `backend/src/modules/accounts/accounts.routes.ts`, `accounts.controller.ts` | `TT`/`PHT`/`AD` (Danh sách), `PHT`/`AD` (Duyệt, Duyệt hàng loạt, `EXCEL`), `AD` (Quản lý người dùng) |
| Danh mục sách (`catalog`) | 6 | `backend/src/modules/catalog/catalog.routes.ts`, `catalog.controller.ts` | Mọi vai trò đã xác thực (`/books`), `TT`/`PHT`/`AD` (`/staff/books`), `PHT`/`TT` (`EXCEL`), `TT` (Tạo mới/Cập nhật/`SOFT DELETE`) |
| Mượn trả (`loans`) | 9 | `backend/src/modules/loans/loans.routes.ts`, `loans.controller.ts` | Người mượn `HSSV`/`CB`/`NV`/`GV` (4 Endpoint), Thủ thư `TT` (5 Endpoint) |
| Thông báo (`notifications`) | 2 | `backend/src/modules/notifications/notification.routes.ts`, `notification.controller.ts` | Mọi vai trò đã xác thực (chỉ dữ liệu của chính người dùng) |
| Nhật ký kiểm toán (`audit`) và Hệ thống | 3 | `backend/src/modules/audit/audit.routes.ts`, `audit.controller.ts`, `backend/src/index.ts`, `openapi.ts` | `AD` (`/admin/audit-events`), Công khai (`/api/health`, `/api/v1/openapi.json`) |


---


###### 4.6.2.2.4.2 Chi tiết `authController` và `authRouter` (6 Endpoint)


Tệp nguồn: `backend/src/modules/auth/auth.routes.ts`, `backend/src/modules/auth/auth.controller.ts`.
Cấu hình `SESSION COOKIE` `clib_session`: `httpOnly: true`, `sameSite: 'lax'`, `secure: process.env.NODE_ENV === 'production'`, `maxAge: 7 * 24 * 60 * 60 * 1000` (7 ngày).


**4.6.2.2.4.2.1 `POST /api/v1/auth/register`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/auth/register` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `authController.register` |
| **Mô tả** | Cho phép người mượn tự đăng ký tài khoản mới ở trạng thái `PENDING` (áp dụng `BR-01`..`BR-07`, `BR-10`, `UC-01`). `ROUTE` không yêu cầu xác thực `JWT`; áp dụng `MIDDLEWARE` `validate(registerSchema)`. Mã `CCCD` được `HASH` bằng `SHA-256` (`hashCccd`), mật khẩu được `HASH` bằng `bcrypt` (cost 10), và ghi `AUDIT LOG` `USER_REGISTER`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `409 ACCOUNT_ALREADY_EXISTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `201 Created`: `{ data: SanitizedUser }` (đối tượng người dùng đã loại bỏ `passwordHash` và `cccdHash`, có `status: "PENDING"`, `isLocked: false`).<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details: { issues }, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "ACCOUNT_ALREADY_EXISTS", message: "Phone or CCCD is already registered", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `name` | `string` (`BODY`) | `N/A` (Bắt buộc) | Họ và tên người đăng ký, tối thiểu 2 ký tự. |
| `phone` | `string` (`BODY`) | `N/A` (Bắt buộc) | Số điện thoại đăng ký, tối thiểu 8 ký tự theo `registerSchema` (duy nhất trong hệ thống). |
| `cccd` | `string` (`BODY`) | `N/A` (Bắt buộc) | Số `CCCD`, tối thiểu 9 ký tự theo `registerSchema` (chuẩn 12 chữ số ở `FRONTEND`, được `HASH` `SHA-256` thành `cccdHash` duy nhất). |
| `password` | `string` (`BODY`) | `N/A` (Bắt buộc) | Mật khẩu thô, tối thiểu 6 ký tự theo `registerSchema`. |
| `role` | `'HSSV' \| 'CB' \| 'NV' \| 'GV'` (`BODY`) | `N/A` (Bắt buộc) | Vai trò người mượn tự đăng ký (`BR-01`). Không chấp nhận `TT`, `PHT`, `AD`. |
| `className` | `string` (`BODY`) | `undefined` | Tên lớp học (dành cho vai trò `HSSV`). |
| `birthYear` | `number (int)` (`BODY`) | `undefined` | Năm sinh dạng số nguyên (dành cho vai trò `HSSV`). |
| `department` | `string` (`BODY`) | `undefined` | Khoa/Đơn vị công tác (dành cho `CB`, `NV`, `GV`). |
| `avatarRef` | `string \| null` (`BODY`) | `null` | Ảnh chân dung dạng `DATA URL` (`^data:image/(jpeg\|png);base64,[A-Za-z0-9+/=]+$`), tối đa 7.500.000 ký tự (~5 `MB`). |


**4.6.2.2.4.2.2 `POST /api/v1/auth/login`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/auth/login` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `authController.login` |
| **Mô tả** | Xác thực người dùng bằng `identifier` (`SĐT` hoặc số `CCCD`) và `password` (`BR-08`, `BR-09`, `UC-02`). Áp dụng `MIDDLEWARE` `loginLimiter` (`RATE LIMITER` tối đa 20 lần thử trong cửa sổ 15 phút) và `validate(loginSchema)`. Khi hợp lệ, tạo `JWT` `{ userId, role }` thời hạn 7 ngày và gắn vào `HTTPONLY COOKIE` `clib_session`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `429 TOO_MANY_REQUESTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: { user: SanitizedUser } }` kèm `HEADER` `Set-Cookie: clib_session=<jwt>; HttpOnly; SameSite=Lax`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message: "Invalid credentials", details: {}, correlationId } }`.<br/>`403 Forbidden`: `{ error: { code: "FORBIDDEN", message: "Account is locked by administrator", details: {}, correlationId } }`.<br/>`429 Too Many Requests`: `{ error: { code: "TOO_MANY_REQUESTS", message: "Too many login attempts, please try again later" } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `identifier` | `string` (`BODY`) | `N/A` (Bắt buộc) | `SĐT` hoặc số `CCCD` của tài khoản, tối thiểu 1 ký tự. |
| `password` | `string` (`BODY`) | `N/A` (Bắt buộc) | Mật khẩu đăng nhập, tối thiểu 1 ký tự. |


**4.6.2.2.4.2.3 `POST /api/v1/auth/logout`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/auth/logout` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `authController.logout` |
| **Mô tả** | Đăng xuất phiên hiện tại (`UC-02`). Yêu cầu `MIDDLEWARE` `authenticate`. Gọi `res.clearCookie('clib_session', COOKIE_OPTIONS)` để xóa `JWT COOKIE` phía trình duyệt. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: { loggedOut: true } }`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `clib_session` / `Authorization` | `string` (`COOKIE` / `BEARER HEADER`) | `N/A` (Bắt buộc) | `JWT` hợp lệ được xác minh bởi `MIDDLEWARE` `authenticate`. |


**4.6.2.2.4.2.4 `GET /api/v1/auth/me`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/auth/me` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `authController.me` |
| **Mô tả** | Truy xuất thông tin hồ sơ người dùng đang đăng nhập dựa trên `req.user.userId` từ `JWT` (`UC-02`). Áp dụng `MIDDLEWARE` `authenticate`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: SanitizedUser }`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message, details: {}, correlationId } }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "User not found", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `clib_session` / `Authorization` | `string` (`COOKIE` / `BEARER HEADER`) | `N/A` (Bắt buộc) | `JWT` hợp lệ được xác minh bởi `MIDDLEWARE` `authenticate`. |


**4.6.2.2.4.2.5 `PATCH /api/v1/me/profile`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/me/profile` |
| **Phương thức RESTful** | `PATCH` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `authController.updateProfile` |
| **Mô tả** | Cập nhật hồ sơ cá nhân của người dùng hiện tại; đặc biệt hỗ trợ luồng **người mượn ở trạng thái `REJECTED` cập nhật ảnh chân dung/`SĐT`/`CCCD` và thực hiện `RESUBMISSION` (`BR-14`)**. Áp dụng `authenticate` và `validate(profileSchema)`. Nếu người dùng không phải người mượn đang ở trạng thái `REJECTED` mà gửi `avatarRef`, `phone`, `cccd` hoặc `resubmit`, hệ thống chặn với `403 FORBIDDEN`. Khi thực hiện `RESUBMISSION` (`resubmit !== false`), hệ thống chuyển `status = 'PENDING'`, xóa `rejectReason`, ghi `AuditEvent` (`ACCOUNT_RESUBMITTED`) và gửi thông báo trong ứng dụng tới tất cả `PHT` đang hoạt động. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 ACCOUNT_ALREADY_EXISTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: SanitizedUser }` với thông tin và trạng thái mới (`PENDING` nếu `RESUBMISSION`).<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details, correlationId } }`.<br/>`403 Forbidden`: `{ error: { code: "FORBIDDEN", message: "Chỉ tài khoản người mượn bị từ chối mới có thể đổi ảnh/thông tin và gửi duyệt lại.", details: {}, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "ACCOUNT_ALREADY_EXISTS", message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `name` | `string` (`BODY`) | `undefined` | Họ tên mới, tối thiểu 2 ký tự. |
| `phone` | `string` (`BODY`) | `undefined` | `SĐT` mới (chỉ cho phép khi là người mượn `REJECTED`, kiểm tra hợp lệ bằng `REGEX` `/^0\d{9}$/` và không trùng tài khoản khác). |
| `cccd` | `string` (`BODY`) | `undefined` | Số `CCCD` mới (chỉ cho phép khi là người mượn `REJECTED`, kiểm tra hợp lệ bằng `REGEX` `/^\d{12}$/` và không trùng `cccdHash`). |
| `className` | `string` (`BODY`) | `undefined` | Lớp học mới (nếu có). |
| `department` | `string` (`BODY`) | `undefined` | Khoa/Đơn vị công tác mới (nếu có). |
| `birthYear` | `number (int)` (`BODY`) | `undefined` | Năm sinh mới (nếu có). |
| `avatarRef` | `string \| null` (`BODY`) | `undefined` | Ảnh chân dung mới định dạng `DATA URL` `JPG/PNG` tối đa 7.500.000 ký tự (chỉ cho phép khi là người mượn `REJECTED`). |
| `resubmit` | `boolean` (`BODY`) | `true` (ngầm định khi `!== false` ở tài khoản `REJECTED`) | Cờ xác nhận `RESUBMISSION` hồ sơ lên `PHT` (`BR-14`). |


**4.6.2.2.4.2.6 `PATCH /api/v1/me/password`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/me/password` |
| **Phương thức RESTful** | `PATCH` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `authController.changePassword` |
| **Mô tả** | Đổi mật khẩu cho tài khoản đang đăng nhập (`UC-02`). Áp dụng `authenticate` và `validate(passwordSchema)`. Kiểm tra `currentPassword` bằng `bcrypt.compare`, cập nhật `passwordHash`, đặt `mustChangePassword = false` và ghi `AUDIT LOG` `PASSWORD_CHANGED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: { updated: true } }`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message: "Current password is incorrect", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `currentPassword` | `string` (`BODY`) | `N/A` (Bắt buộc) | Mật khẩu hiện tại, tối thiểu 1 ký tự. |
| `newPassword` | `string` (`BODY`) | `N/A` (Bắt buộc) | Mật khẩu mới, tối thiểu 6 ký tự theo `passwordSchema`. |


---


###### 4.6.2.2.4.3 Chi tiết `accountsController` và `accountsRouter` (8 Endpoint)


Tệp nguồn: `backend/src/modules/accounts/accounts.routes.ts`, `backend/src/modules/accounts/accounts.controller.ts`.


**4.6.2.2.4.3.1 `GET /api/v1/staff/accounts`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/accounts` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `accountsController.list` |
| **Mô tả** | Lấy danh sách tài khoản phục vụ tra cứu thành viên và phê duyệt hồ sơ (`UC-03`, `UC-13`, `BR-34`). Áp dụng `authenticate` và `authorize('TT', 'PHT', 'AD')`. Sắp xếp giảm dần theo `createdAt, _id` và áp dụng `CURSOR PAGINATION` (`cursor`). Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: SanitizedUser[], nextCursor: string \| null }`.<br/>`401 Unauthorized` / `403 Forbidden`: `{ error: { code, message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING' \| 'APPROVED' \| 'REJECTED'` (`QUERY`) | `undefined` | Lọc theo trạng thái duyệt tài khoản. |
| `limit` | `number` (`QUERY`) | `50` | Số bản ghi tối đa mỗi trang, giới hạn trần `500`. |
| `cursor` | `string` (`QUERY`) | `undefined` | Giá trị `_id` cuối trang trước để truy vấn phần tử tiếp theo (`_id < cursor`). |


**4.6.2.2.4.3.2 `GET /api/v1/staff/accounts/export`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/accounts/export` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `accountsController.exportExcel` |
| **Mô tả** | Xuất danh sách tài khoản người mượn (`HSSV`, `CB`, `NV`, `GV`) hoặc tải tệp mẫu `EXCEL` (`.xlsx`) để nhập hàng loạt. Áp dụng `authenticate` và `authorize('PHT', 'AD')`. Khi `template=true`, trả về `mau-nhap-tai-khoan-clib.xlsx` gồm 2 dòng mẫu và cột `Mật khẩu`; khi xuất dữ liệu thật, trả về `tai-khoan-clib.xlsx` (cột `Số CCCD` để trống bảo mật) và ghi `AUDIT LOG` `ACCOUNTS_EXPORTED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` |
| **Mô tả trả về** | `200 OK`: `BINARY BUFFER` tệp `.xlsx` với `HEADER` `Content-Disposition: attachment; filename="mau-nhap-tai-khoan-clib.xlsx"` hoặc `"tai-khoan-clib.xlsx"`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING' \| 'APPROVED' \| 'REJECTED'` (`QUERY`) | `undefined` | Lọc danh sách người mượn xuất ra theo trạng thái (bỏ qua khi `template=true`). |
| `template` | `'true' \| 'false'` (`QUERY`) | `'false'` | Nếu `'true'`, sinh tệp mẫu nhập tài khoản kèm 2 dòng dữ liệu minh họa. |


**4.6.2.2.4.3.3 `POST /api/v1/staff/accounts/import`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/accounts/import` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `multipart/form-data` |
| **Hàm xử lý** | `accountsController.importExcel` |
| **Mô tả** | Nhập hàng loạt tài khoản người mượn từ tệp `.xlsx`. Áp dụng `authenticate`, `authorize('PHT', 'AD')` và `uploadExcelSingle` (tối đa 10 `MB`, trường `file`). Kiểm tra hợp lệ bắt buộc các cột `Họ tên`, `SĐT`, `Vai trò`; chỉ cho phép 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`), không cho phép cập nhật tài khoản nội bộ (`TT`/`PHT`/`AD`). Nếu tài khoản mới thiếu cột mật khẩu, hệ thống gán mặc định `'clib1234'` và `mustChangePassword: true`. Ghi `AUDIT LOG` `ACCOUNTS_IMPORTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: { totalRows: number, createdCount: number, updatedCount: number, skippedCount: number, errors: Array<{ row: number, message: string }> } }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `file` | `File (.xlsx)` (`FORMDATA`) | `N/A` (Bắt buộc) | Tệp `EXCEL` định dạng `.xlsx` (tối đa 10 `MB`), `WORKSHEET` đầu tiên chứa dữ liệu tài khoản người mượn. |


**4.6.2.2.4.3.4 `POST /api/v1/staff/accounts/bulk-review`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/accounts/bulk-review` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `accountsController.bulkReview` |
| **Mô tả** | Phê duyệt hoặc từ chối hàng loạt tài khoản người mượn đang ở trạng thái `PENDING` (**`MASS DECLINE` / `BULK APPROVE`** cho `PHT`, `UC-03`, `BR-11`, `BR-12`, `BR-13`, `BR-35`, `BR-36`). Áp dụng `authenticate`, `authorize('PHT', 'AD')` và `validate(bulkReviewSchema)`. Khi `decision === 'REJECT'`, bắt buộc `reason` sau khi `trim()` có độ dài `>= 10` ký tự (`BR-12`). Lọc các `userIds` là `OBJECTID` hợp lệ có `status: 'PENDING'` và `role` thuộc `['HSSV', 'CB', 'NV', 'GV']`, sau đó thực hiện `UserModel.updateMany`, `AuditEventModel.insertMany` và `NotificationModel.insertMany`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: { updatedCount: number, skippedCount: number, updatedIds: string[] } }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message: "Lý do từ chối cần tối thiểu 10 ký tự", details, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `userIds` | `string[]` (`BODY`) | `N/A` (Bắt buộc) | Danh sách `OBJECTID` tài khoản cần xử lý hàng loạt, tối thiểu 1 phần tử không rỗng. |
| `decision` | `'APPROVE' \| 'REJECT'` (`BODY`) | `N/A` (Bắt buộc) | Quyết định duyệt hàng loạt hoặc `MASS DECLINE`. |
| `reason` | `string` (`BODY`) | `undefined` | Lý do từ chối chung (bắt buộc tối thiểu 10 ký tự khi `decision === 'REJECT'`). |


**4.6.2.2.4.3.5 `POST /api/v1/staff/accounts/:id/review`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/accounts/:id/review` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `accountsController.review` |
| **Mô tả** | Duyệt hoặc từ chối một tài khoản đơn lẻ (`UC-03`, `BR-11`..`BR-13`). Áp dụng `authenticate`, `authorize('PHT', 'AD')` và `validate(reviewSchema)`. Cập nhật `status`, `rejectReason`, ghi `AuditEvent` (`ACCOUNT_APPROVED` / `ACCOUNT_REJECTED`) và gửi thông báo trong ứng dụng tới tài khoản mục tiêu. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: SanitizedUser }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message: "Rejection reason is required", details, correlationId } }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "User not found", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của tài khoản cần phê duyệt hoặc từ chối. |
| `decision` | `'APPROVE' \| 'REJECT'` (`BODY`) | `N/A` (Bắt buộc) | Quyết định duyệt hoặc từ chối. |
| `reason` | `string` (`BODY`) | `undefined` | Lý do từ chối (bắt buộc khác rỗng khi `decision === 'REJECT'`). |


**4.6.2.2.4.3.6 `GET /api/v1/admin/users`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/admin/users` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `accountsController.list` |
| **Mô tả** | Lấy toàn bộ danh sách tài khoản trong hệ thống dành riêng cho quản trị viên (`UC-16`). Áp dụng `authenticate` và `authorize('AD')`, tái sử dụng hàm xử lý `accountsController.list`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: SanitizedUser[], nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING' \| 'APPROVED' \| 'REJECTED'` (`QUERY`) | `undefined` | Lọc theo trạng thái duyệt tài khoản. |
| `limit` | `number` (`QUERY`) | `50` | Số lượng bản ghi mỗi trang, tối đa `500`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang. |


**4.6.2.2.4.3.7 `POST /api/v1/admin/users`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/admin/users` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `accountsController.adminCreate` |
| **Mô tả** | Quản trị viên tạo mới tài khoản (bao gồm vai trò nội bộ `TT`, `PHT`, `AD` hoặc người mượn) với trạng thái mặc định `APPROVED` và `mustChangePassword: true` (`UC-16`, `BR-35`, `BR-37`). Áp dụng `authenticate`, `authorize('AD')` và `validate(adminCreateSchema)`. Ghi `AUDIT LOG` `ADMIN_CREATE_USER`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 ACCOUNT_ALREADY_EXISTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `201 Created`: `{ data: SanitizedUser }`.<br/>`409 Conflict`: `{ error: { code: "ACCOUNT_ALREADY_EXISTS", message: "Phone or CCCD already exists", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `name` | `string` (`BODY`) | `N/A` (Bắt buộc) | Họ tên tài khoản, tối thiểu 2 ký tự. |
| `phone` | `string` (`BODY`) | `N/A` (Bắt buộc) | `SĐT` duy nhất, tối thiểu 8 ký tự theo `adminCreateSchema`. |
| `cccd` | `string` (`BODY`) | `N/A` (Bắt buộc) | Số `CCCD` duy nhất, tối thiểu 9 ký tự theo `adminCreateSchema`. |
| `password` | `string` (`BODY`) | `N/A` (Bắt buộc) | Mật khẩu khởi tạo, tối thiểu 6 ký tự theo `adminCreateSchema`. |
| `role` | `'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD'` (`BODY`) | `N/A` (Bắt buộc) | Vai trò được gán cho tài khoản mới. |
| `className` | `string` (`BODY`) | `undefined` | Tên lớp (nếu là `HSSV`). |
| `department` | `string` (`BODY`) | `undefined` | Khoa/Đơn vị (nếu là `CB`/`NV`/`GV`/`TT`/`PHT`/`AD`). |


**4.6.2.2.4.3.8 `PATCH /api/v1/admin/users/:id`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/admin/users/:id` |
| **Phương thức RESTful** | `PATCH` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `accountsController.adminUpdate` |
| **Mô tả** | Quản trị viên cập nhật `role`, trạng thái khóa đăng nhập (`isLocked`) hoặc đặt lại mật khẩu (`resetPassword`) cho một tài khoản (`UC-16`, `BR-35`, `BR-37`). Áp dụng `authenticate`, `authorize('AD')` và `validate(adminUpdateSchema)`. Khi có `resetPassword`, mật khẩu được `HASH` mới và đặt `mustChangePassword = true`. Ghi `AUDIT LOG` `ADMIN_UPDATE_USER`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: SanitizedUser }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "User not found", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của người dùng cần cập nhật. |
| `role` | `'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD'` (`BODY`) | `undefined` | Vai trò mới cần gán. |
| `isLocked` | `boolean` (`BODY`) | `undefined` | Khóa (`true`) hoặc mở khóa (`false`) tài khoản. |
| `resetPassword` | `string` (`BODY`) | `undefined` | Mật khẩu mới (tối thiểu 6 ký tự) dùng để đặt lại cho người dùng. |


---


###### 4.6.2.2.4.4 Chi tiết `catalogController` và `catalogRouter` (6 Endpoint)


Tệp nguồn: `backend/src/modules/catalog/catalog.routes.ts`, `backend/src/modules/catalog/catalog.controller.ts`.


**4.6.2.2.4.4.1 `GET /api/v1/books`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/books` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `catalogController.listPublic` |
| **Mô tả** | Tra cứu danh mục sách đang hoạt động (`active: true`) kèm số lượng khả dụng thời gian thực `availableCopies = max(0, totalCopies - openLoans)` (`UC-04`, `BR-19`). Áp dụng `authenticate` cho mọi vai trò đã xác thực. Hỗ trợ tìm kiếm `REGEX` không phân biệt hoa thường trên `title`, `code`, `column`, `location`, `note` và `CURSOR PAGINATION` theo `_id`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: Array<IBook & { availableCopies: number }>, nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `search` | `string` (`QUERY`) | `undefined` | Từ khóa tìm kiếm theo tên sách, mã sách, cột/vị trí hoặc ghi chú. |
| `limit` | `number` (`QUERY`) | `50` | Số đầu sách mỗi trang, giới hạn trần `500`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang (`_id < cursor`). |


**4.6.2.2.4.4.2 `GET /api/v1/staff/books`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/books` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `catalogController.listStaff` |
| **Mô tả** | Truy xuất danh mục sách và số lượng khả dụng cho nhân sự quản lý (`UC-04`, `UC-09`, `BR-28`). Áp dụng `authenticate` và `authorize('TT', 'PHT', 'AD')`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: Array<IBook & { availableCopies: number }>, nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `search` | `string` (`QUERY`) | `undefined` | Từ khóa tìm kiếm đầu sách. |
| `limit` | `number` (`QUERY`) | `50` | Số đầu sách mỗi trang, giới hạn trần `500`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang. |


**4.6.2.2.4.4.3 `GET /api/v1/staff/books/export`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/books/export` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `catalogController.exportExcel` |
| **Mô tả** | Xuất toàn bộ danh mục sách đang hoạt động kèm cột `Khả dụng` (`danh-muc-sach-clib.xlsx`) hoặc tải tệp mẫu nhập sách (`mau-nhap-sach-clib.xlsx`). Áp dụng `authenticate` và `authorize('PHT', 'TT')`. Khi xuất dữ liệu thật (`template !== 'true'`), ghi `AUDIT LOG` `BOOKS_EXPORTED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` |
| **Mô tả trả về** | `200 OK`: `BINARY BUFFER` tệp `.xlsx` với `HEADER` `Content-Disposition: attachment; filename="mau-nhap-sach-clib.xlsx"` hoặc `"danh-muc-sach-clib.xlsx"`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `template` | `'true' \| 'false'` (`QUERY`) | `'false'` | Nếu `'true'`, trả về tệp mẫu `EXCEL` 6 cột (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`, `Ghi chú`) kèm 2 dòng minh họa. |


**4.6.2.2.4.4.4 `POST /api/v1/staff/books/import`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/books/import` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `multipart/form-data` |
| **Hàm xử lý** | `catalogController.importExcel` |
| **Mô tả** | Nhập hàng loạt đầu sách từ tệp `.xlsx`. Áp dụng `authenticate`, `authorize('PHT', 'TT')` và `uploadExcelSingle`. Kiểm tra hợp lệ 5 cột bắt buộc (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`), kiểm tra trùng `code` không phân biệt hoa thường và bảo vệ ràng buộc `totalCopies >= openLoans` (`BR-30`) trên từng dòng. Ghi `AUDIT LOG` `BOOKS_IMPORTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: { totalRows: number, createdCount: number, updatedCount: number, skippedCount: number, errors: Array<{ row: number, message: string }> } }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `file` | `File (.xlsx)` (`FORMDATA`) | `N/A` (Bắt buộc) | Tệp `.xlsx` chứa danh mục sách cần tạo mới/cập nhật (tối đa 10 `MB`). |


**4.6.2.2.4.4.5 `POST /api/v1/staff/books`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/books` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `catalogController.create` |
| **Mô tả** | Thủ thư tạo mới một đầu sách (`UC-09`, `BR-28`, `BR-29`). Áp dụng `authenticate`, `authorize('TT')` và `validate(createBookSchema)`. Kiểm tra trùng `code` đang hoạt động (không phân biệt hoa thường), lưu đồng bộ `column` và `location`, ghi `AUDIT LOG` `BOOK_CREATED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 DUPLICATE_BOOK_CODE`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `201 Created`: `{ data: IBook }`.<br/>`409 Conflict`: `{ error: { code: "DUPLICATE_BOOK_CODE", message: "Book code already exists", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `code` | `string` (`BODY`) | `N/A` (Bắt buộc) | Mã sách duy nhất trong các đầu sách `active: true` (sau `trim()`, tối thiểu 1 ký tự). |
| `column` | `string` (`BODY`) | `N/A` (Bắt buộc) | Cột/Kệ lưu trữ vật lý (tối thiểu 1 ký tự). |
| `title` | `string` (`BODY`) | `N/A` (Bắt buộc) | Tên đầu sách (tối thiểu 1 ký tự). |
| `type` | `'TEXTBOOK' \| 'REFERENCE' \| 'NOVEL' \| 'OTHER'` (`BODY`) | `N/A` (Bắt buộc) | Loại sách chuẩn hóa. |
| `totalCopies` | `number (int)` (`BODY`) | `N/A` (Bắt buộc) | Tổng số bản sách vật lý, số nguyên `>= 0` (`BR-29`). |
| `note` | `string` (`BODY`) | `""` | Ghi chú bổ sung cho đầu sách. |


**4.6.2.2.4.4.6 `PATCH /api/v1/staff/books/:id`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/books/:id` |
| **Phương thức RESTful** | `PATCH` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `catalogController.update` |
| **Mô tả** | Thủ thư cập nhật thông tin đầu sách hoặc vô hiệu hóa bằng `SOFT DELETE` (`active: false`) (`UC-09`, `BR-28`, `BR-30`, `BR-32`). Áp dụng `authenticate`, `authorize('TT')` và `validate(updateBookSchema)`. Chặn xóa (`active: false`) nếu còn giao dịch mở (`BOOK_HAS_OPEN_LOANS`, `BR-32`), chặn giảm `totalCopies < openLoans` (`TOTAL_BELOW_OPEN_LOANS`, `BR-30`), chặn trùng mã sách (`DUPLICATE_BOOK_CODE`), và ghi `AUDIT LOG` `BOOK_DELETED` hoặc `BOOK_UPDATED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 BOOK_HAS_OPEN_LOANS \| TOTAL_BELOW_OPEN_LOANS \| DUPLICATE_BOOK_CODE`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: IBook }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "Book not found", details: {}, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "BOOK_HAS_OPEN_LOANS" \| "TOTAL_BELOW_OPEN_LOANS" \| "DUPLICATE_BOOK_CODE", message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của đầu sách cần cập nhật. |
| `code` | `string` (`BODY`) | `undefined` | Mã sách mới (tối thiểu 1 ký tự). |
| `column` | `string` (`BODY`) | `undefined` | Cột/Kệ mới (tối thiểu 1 ký tự, đồng bộ sang `location`). |
| `title` | `string` (`BODY`) | `undefined` | Tên sách mới (tối thiểu 1 ký tự). |
| `type` | `'TEXTBOOK' \| 'REFERENCE' \| 'NOVEL' \| 'OTHER'` (`BODY`) | `undefined` | Loại sách mới. |
| `totalCopies` | `number (int)` (`BODY`) | `undefined` | Tổng số bản mới (`>= 0` và `>= openLoans`). |
| `note` | `string` (`BODY`) | `undefined` | Ghi chú mới. |
| `active` | `boolean` (`BODY`) | `undefined` | Đặt `false` để `SOFT DELETE` đầu sách (chỉ khi `openLoans === 0`). |


---


###### 4.6.2.2.4.5 Chi tiết `loansController` và `loansRouter` (9 Endpoint)


Tệp nguồn: `backend/src/modules/loans/loans.routes.ts`, `backend/src/modules/loans/loans.controller.ts`.
Hằng số nhóm vai trò người mượn: `BORROWER_ROLES = ['HSSV', 'CB', 'NV', 'GV']`.


**4.6.2.2.4.5.1 `POST /api/v1/loans`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/loans` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `loansController.create` |
| **Mô tả** | Người mượn gửi yêu cầu mượn một bản sách (`UC-05`, `BR-10`, `BR-15`..`BR-21`, `BR-32`). Áp dụng `authenticate`, `authorize('HSSV', 'CB', 'NV', 'GV')` và `validate(createLoanSchema)`. Thực thi trong **`MONGOOSE TRANSACTION`** (`session.withTransaction`) để kiểm tra `ATOMIC` các điều kiện: tài khoản đã duyệt và không khóa, tổng giao dịch mở `< 2`, không có phiếu quá hạn, không trùng đầu sách đang mở, và tồn kho khả dụng `>= 1`. Tạo `DOCUMENT` `PENDING_BORROW` kèm `SNAPSHOT` `bookTitleSnapshot` và `bookLocationSnapshot`, ghi `AUDIT LOG` `LOAN_REQUESTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 BORROWER_INELIGIBLE \| LOAN_LIMIT_REACHED \| OVERDUE_LOAN_BLOCKS_BORROWING \| DUPLICATE_OPEN_LOAN \| NO_COPIES_AVAILABLE`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `201 Created`: `{ data: ILoan }` ở trạng thái `PENDING_BORROW`.<br/>`409 Conflict`: `{ error: { code, message, details: {}, correlationId } }` theo từng quy tắc nghiệp vụ vi phạm. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `bookId` | `string` (`BODY`) | `N/A` (Bắt buộc) | `OBJECTID` của đầu sách đang `active: true` cần mượn, tối thiểu 1 ký tự. |


**4.6.2.2.4.5.2 `GET /api/v1/loans/me`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/loans/me` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `loansController.listMe` |
| **Mô tả** | Người mượn xem danh sách phiếu mượn và lịch sử mượn/trả của chính mình (`UC-12`, `BR-37`). Áp dụng `authenticate` và `authorize('HSSV', 'CB', 'NV', 'GV')`. Lọc cứng theo `borrowerId = req.user.userId`, sắp xếp giảm dần theo `requestedAt, _id`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan[], nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `limit` | `number` (`QUERY`) | `50` | Số phiếu mượn mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang (`_id < cursor`). |


**4.6.2.2.4.5.3 `POST /api/v1/loans/:id/cancel`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/loans/:id/cancel` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `loansController.cancel` |
| **Mô tả** | Người mượn hủy yêu cầu mượn đang chờ duyệt (`BR-22`, `BR-36`). Áp dụng `authenticate` và `authorize('HSSV', 'CB', 'NV', 'GV')`. Thực hiện cập nhật `ATOMIC` `findOneAndUpdate({ _id, borrowerId, status: 'PENDING_BORROW' })` sang `CANCELLED` và tăng `version` lên 1; ghi `AUDIT LOG` `LOAN_CANCELLED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan }` với `status: "CANCELLED"`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan cannot be cancelled in its current state", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của phiếu mượn thuộc chính người dùng đang ở trạng thái `PENDING_BORROW`. |


**4.6.2.2.4.5.4 `POST /api/v1/loans/:id/return-request`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/loans/:id/return-request` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `loansController.requestReturn` |
| **Mô tả** | Người mượn gửi yêu cầu trả sách đối với phiếu đang mượn (`UC-06`, `BR-23`, `BR-25`, `BR-36`). Áp dụng `authenticate` và `authorize('HSSV', 'CB', 'NV', 'GV')`. Thực hiện cập nhật `ATOMIC` `findOneAndUpdate({ _id, borrowerId, status: 'BORROWED' })` sang `PENDING_RETURN`, ghi nhận `returnRequestedAt` và tăng `version`; ghi `AUDIT LOG` `LOAN_RETURN_REQUESTED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan }` với `status: "PENDING_RETURN"`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Return can only be requested for an active borrowed loan", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của phiếu mượn thuộc chính người dùng đang ở trạng thái `BORROWED`. |


**4.6.2.2.4.5.5 `GET /api/v1/staff/loans`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/loans` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `loansController.listStaff` |
| **Mô tả** | Thủ thư xem danh sách toàn bộ yêu cầu mượn/trả và theo dõi phiếu quá hạn (`UC-07`, `UC-08`, `UC-10`, `UC-12`). Áp dụng `authenticate` và `authorize('TT')`. Hỗ trợ lọc theo `status` và `CURSOR PAGINATION` giảm dần theo `requestedAt, _id`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan[], nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING_BORROW' \| 'BORROWED' \| 'PENDING_RETURN' \| 'RETURNED' \| 'BORROW_REJECTED' \| 'CANCELLED'` (`QUERY`) | `undefined` | Lọc danh sách theo trạng thái giao dịch. |
| `limit` | `number` (`QUERY`) | `50` | Số phiếu mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang. |


**4.6.2.2.4.5.6 `POST /api/v1/staff/loans/:id/approve`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/loans/:id/approve` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `loansController.approveBorrow` |
| **Mô tả** | Thủ thư duyệt yêu cầu mượn sách (`UC-07`, `BR-17`, `BR-20`, `BR-36`). Áp dụng `authenticate` và `authorize('TT')`. Tính `dueAt = computeDueDate(now)` (+7 ngày, tự động tịnh tiến sang thứ Hai nếu rơi vào thứ Bảy/Chủ Nhật `UTC`), chuyển trạng thái `ATOMIC` `PENDING_BORROW` -> `BORROWED`, gán `approvedBy`, tăng `version`, ghi `AUDIT LOG` `LOAN_APPROVED` và gửi thông báo `LOAN_APPROVED` cho người mượn. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan }` với `status: "BORROWED"`, `borrowedAt`, `dueAt`, `approvedBy`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan is not in PENDING_BORROW state", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của phiếu mượn ở trạng thái `PENDING_BORROW`. |


**4.6.2.2.4.5.7 `POST /api/v1/staff/loans/:id/reject`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/loans/:id/reject` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `loansController.rejectBorrow` |
| **Mô tả** | Thủ thư từ chối yêu cầu mượn sách kèm lý do (`UC-07`, `BR-12`, `BR-19`, `BR-36`). Áp dụng `authenticate`, `authorize('TT')` và `validate(reasonSchema)`. Chuyển trạng thái `ATOMIC` `PENDING_BORROW` -> `BORROW_REJECTED` (hoàn lại tồn kho khả dụng), gán `rejectedBy`, `rejectReason`, tăng `version`, ghi `AUDIT LOG` `LOAN_REJECTED` và gửi thông báo `LOAN_REJECTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan }` với `status: "BORROW_REJECTED"`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message, details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của phiếu mượn ở trạng thái `PENDING_BORROW`. |
| `reason` | `string` (`BODY`) | `N/A` (Bắt buộc) | Lý do từ chối yêu cầu mượn (tối thiểu 1 ký tự trong `reasonSchema`, khác rỗng sau `trim()`). |


**4.6.2.2.4.5.8 `POST /api/v1/staff/loans/:id/return/approve`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/loans/:id/return/approve` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `loansController.approveReturn` |
| **Mô tả** | Thủ thư xác nhận đã nhận lại sách vật lý và hoàn tất phiếu mượn (`UC-08`, `BR-23`, `BR-36`). Áp dụng `authenticate` và `authorize('TT')`. Chuyển trạng thái `ATOMIC` `PENDING_RETURN` -> `RETURNED` (giải phóng bản sách vào `availableCopies`), gán `returnedAt`, `returnApprovedBy`, tăng `version`, ghi `AUDIT LOG` `LOAN_RETURN_APPROVED` và gửi thông báo `LOAN_RETURN_APPROVED` trỏ tới `history`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan }` với `status: "RETURNED"`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan is not in PENDING_RETURN state", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của phiếu mượn ở trạng thái `PENDING_RETURN`. |


**4.6.2.2.4.5.9 `POST /api/v1/staff/loans/:id/return/reject`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/staff/loans/:id/return/reject` |
| **Phương thức RESTful** | `POST` |
| **Định dạng nhận** | `application/json` |
| **Hàm xử lý** | `loansController.rejectReturn` |
| **Mô tả** | Thủ thư từ chối xác nhận trả sách và đưa giao dịch quay về trạng thái `BORROWED` (`UC-08`, `BR-12`, `BR-24`, `BR-36`). Áp dụng `authenticate`, `authorize('TT')` và `validate(reasonSchema)`. Thực hiện cập nhật `ATOMIC` `PENDING_RETURN` -> `BORROWED`, gán `returnRejectedBy`, `returnRejectReason`, tăng `version`, ghi `AUDIT LOG` `LOAN_RETURN_REJECTED` và gửi thông báo `LOAN_RETURN_REJECTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: ILoan }` với `status: "BORROWED"` và `returnRejectReason`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan is not in PENDING_RETURN state", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của phiếu mượn ở trạng thái `PENDING_RETURN`. |
| `reason` | `string` (`BODY`) | `N/A` (Bắt buộc) | Lý do từ chối trả sách (ví dụ sách rách/sai quyển, khác rỗng sau `trim()`). |


---


###### 4.6.2.2.4.6 Chi tiết `notificationController`, `auditController` và các Endpoint hệ thống (5 Endpoint)


Tệp nguồn: `backend/src/modules/notifications/notification.routes.ts`, `notification.controller.ts`, `backend/src/modules/audit/audit.routes.ts`, `audit.controller.ts`, `backend/src/index.ts`, `backend/src/openapi.ts`.


**4.6.2.2.4.6.1 `GET /api/v1/notifications`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/notifications` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `notificationController.list` |
| **Mô tả** | Lấy danh sách thông báo trong ứng dụng của người dùng đang đăng nhập (`UC-14`, `BR-13`). Áp dụng `authenticate`. Lọc theo `recipientId = req.user.userId`, sắp xếp giảm dần theo `createdAt, _id` và áp dụng `CURSOR PAGINATION`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: INotification[], nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `limit` | `number` (`QUERY`) | `50` | Số lượng thông báo mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang (`_id < cursor`). |


**4.6.2.2.4.6.2 `PATCH /api/v1/notifications/:id`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/notifications/:id` |
| **Phương thức RESTful** | `PATCH` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `notificationController.markRead` |
| **Mô tả** | Đánh dấu một thông báo thuộc sở hữu của người dùng hiện tại là đã đọc (`readAt = new Date()`) (`UC-14`). Áp dụng `authenticate`. Kiểm tra đồng thời `_id` và `recipientId = req.user.userId` để ngăn truy cập chéo tài khoản. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: INotification }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "Notification not found", details: {}, correlationId } }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `id` | `string` (`PATH`) | `N/A` (Bắt buộc) | `OBJECTID` của thông báo thuộc người dùng đang đăng nhập. |


**4.6.2.2.4.6.3 `GET /api/v1/admin/audit-events`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/admin/audit-events` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `auditController.list` |
| **Mô tả** | Truy vấn `AUDIT LOG` chỉ đọc bất biến phục vụ quản trị viên giám sát toàn hệ thống (`UC-15`, `BR-35`). Áp dụng `authenticate` và `authorize('AD')`. Sắp xếp giảm dần theo `timestamp, _id` và áp dụng `CURSOR PAGINATION`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ data: IAuditEvent[], nextCursor: string \| null }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `limit` | `number` (`QUERY`) | `50` | Số sự kiện kiểm toán mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (`QUERY`) | `undefined` | `CURSOR` `_id` phân trang (`_id < cursor`). |


**4.6.2.2.4.6.4 `GET /api/health`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/health` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `ROUTE HANDLER` nội tuyến trong `backend/src/index.ts` |
| **Mô tả** | `ENDPOINT` `HEALTH CHECK` dịch vụ `BACKEND` và trạng thái kết nối `MONGODB` (`mongoose.connection.readyState === 1`). Đi qua chuỗi `MIDDLEWARE` toàn cục `helmet`, `cors` và `connectDB()` trên tiền tố `/api`. Không yêu cầu xác thực `JWT`. Mã lỗi có thể trả về: `500 INTERNAL_SERVER_ERROR` (nếu `connectDB()` ném ngoại lệ). |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: `{ status: "ok", message: "Clib backend is running", db: "connected" \| "disconnected", timestamp: string (ISO-8601) }`. |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `N/A` | `N/A` | `N/A` | `ENDPOINT` không nhận tham số đầu vào. |


**4.6.2.2.4.6.5 `GET /api/v1/openapi.json`**


| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Mẫu URL** | `/api/v1/openapi.json` |
| **Phương thức RESTful** | `GET` |
| **Định dạng nhận** | `N/A` |
| **Hàm xử lý** | `ROUTE HANDLER` nội tuyến trong `backend/src/index.ts` (trả về `openApiSpec` từ `backend/src/openapi.ts`) |
| **Mô tả** | Cung cấp tài liệu đặc tả `OPENAPI` `3.0.3` dạng `JSON` cho toàn bộ 32 `ENDPOINT` nghiệp vụ dưới `/api/v1`. Đi qua `MIDDLEWARE` toàn cục `helmet`, `cors` và `connectDB()`. Không yêu cầu xác thực `JWT`. Mã lỗi có thể trả về: `500 INTERNAL_SERVER_ERROR`. |
| **Kiểu trả về** | `application/json` |
| **Mô tả trả về** | `200 OK`: Đối tượng `openApiSpec` (`{ openapi: "3.0.3", info: { title: "C-Libary API", version: "1.0.0", description }, servers: [{ url: "/api/v1" }], paths: { ... } }`). |


**Tham số:**


| Tên | Kiểu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| `N/A` | `N/A` | `N/A` | `ENDPOINT` không nhận tham số đầu vào. |


---


## Bảng thuật ngữ


| Thuật ngữ | Giải thích |
| :--- | :--- |
| **ACID / ACID Transaction** | Giao dịch cơ sở dữ liệu đảm bảo bốn tính chất: Nguyên tử, Nhất quán, Cô lập và Bền vững. |
| **Activity Diagram** | Biểu đồ hoạt động mô tả luồng xử lý nghiệp vụ từng bước, các nhánh rẽ điều kiện và phân làn trách nhiệm. |
| **AD / Admin** | Quản trị viên hệ thống, phụ trách tài khoản nội bộ, phân quyền vai trò, khóa/mở khóa, đặt lại mật khẩu và xem Audit Log. |
| **Aggregation Pipeline** | Chuỗi các bước xử lý tổng hợp dữ liệu của MongoDB (như `$match`, `$group`) dùng để tính tồn kho khả dụng và thống kê theo thời gian thực. |
| **API / RESTful API** | Giao diện lập trình ứng dụng thiết kế theo kiến trúc REST sử dụng các phương thức HTTP chuẩn và dữ liệu JSON. |
| **API Gateway / Reverse Proxy** | Điểm tiếp nhận và điều hướng lưu lượng mạng vào các dịch vụ tương ứng (Vercel điều hướng `/api/*` tới Backend). |
| **Append-Only** | Cơ chế chỉ cho phép thêm bản ghi mới, không cho phép chỉnh sửa hay xóa dữ liệu cũ (áp dụng cho Audit Log). |
| **Application Server** | Máy chủ ứng dụng xử lý nghiệp vụ, xác thực, phân quyền và giao tiếp cơ sở dữ liệu (Express 5 + TypeScript). |
| **Atomic Update** | Thao tác cập nhật dữ liệu nguyên tử thực hiện trong một lệnh duy nhất có điều kiện kèm theo để tránh xung đột ghi đồng thời. |
| **Audit Log** | Nhật ký kiểm toán ghi nhận bất biến mọi hành động quan trọng của người dùng và hệ thống (`auditevents`). |
| **Authentication / AuthN** | Quá trình xác minh danh tính người dùng thông qua thông tin đăng nhập (CCCD/SĐT + mật khẩu) và Session Token. |
| **Authorization / AuthZ** | Quá trình kiểm tra quyền hạn của người dùng đã xác thực để quyết định có được phép truy cập Endpoint hoặc thao tác hay không. |
| **Base64 / Data URL** | Chuỗi mã hóa dữ liệu nhị phân (như ảnh chân dung JPG/PNG) dưới dạng văn bản `data:image/...;base64,...` để truyền qua JSON. |
| **Bcrypt / BcryptJS** | Thuật toán băm một chiều có yếu tố chi phí dùng để bảo vệ mật khẩu (`passwordHash`). |
| **Binary Buffer / Buffer** | Vùng nhớ chứa dữ liệu nhị phân thô (ví dụ nội dung tệp `.xlsx` đọc/ghi qua Multer và ExcelJS). |
| **BR** | Quy tắc nghiệp vụ chuẩn hóa được định nghĩa trong tài liệu `BRS-CLIB-001` (`BR-01` đến `BR-37`). |
| **Bulk Review / Mass Decline / Mass Approve** | Thao tác xét duyệt hoặc từ chối hàng loạt nhiều tài khoản đang chờ duyệt cùng lúc kèm lý do chung tối thiểu 10 ký tự. |
| **Business Logic Layer** | Tầng xử lý logic nghiệp vụ cốt lõi nằm trong các Service của Backend (`*.service.ts`). |
| **Case-Insensitive Regex** | Biểu thức chính quy tìm kiếm không phân biệt chữ hoa chữ thường (có escape ký tự đặc biệt để chống ReDoS). |
| **CB / NV / GV / HSSV** | Các nhóm vai trò người mượn trong hệ thống: Cán bộ (`CB`), Nhân viên (`NV`), Giảng viên (`GV`) và Học sinh sinh viên (`HSSV`). |
| **Class Diagram** | Biểu đồ lớp UML mô tả cấu trúc các lớp/Module, thuộc tính, phương thức và mối quan hệ phụ thuộc/liên kết giữa chúng. |
| **Client** | Phía trình duyệt người dùng chạy ứng dụng React SPA. |
| **Cold Start** | Độ trễ khởi tạo lần đầu khi hàm Serverless thức dậy sau thời gian không có yêu cầu. |
| **Collection** | Tập hợp các Document trong MongoDB, tương đương khái niệm bảng trong cơ sở dữ liệu quan hệ. |
| **Component** | Thành phần giao diện độc lập và tái sử dụng được trong React. |
| **Compound Index** | Chỉ mục kết hợp trên nhiều trường trong một Collection MongoDB để tối ưu truy vấn phức hợp và sắp xếp. |
| **Concurrency Lock** | Cơ chế khóa chống thao tác trùng lặp khi người dùng gửi yêu cầu liên tiếp (ví dụ `busyRef` ở Frontend). |
| **Connection Pool** | Nhóm các kết nối cơ sở dữ liệu được mở sẵn và tái sử dụng giữa nhiều yêu cầu để tối ưu hiệu năng (`connectDB`). |
| **Controller / Controller Layer** | Tầng tiếp nhận HTTP Request, trích xuất tham số, gọi Service xử lý và trả về HTTP Response. |
| **Correlation ID** | Mã định danh duy nhất gắn cho mỗi yêu cầu lỗi để đối chiếu giữa phản hồi Client và Log trên Server. |
| **CORS** | Cơ chế bảo mật trình duyệt kiểm soát việc gọi API từ nguồn gốc (Origin) khác tên miền. |
| **CRUD** | Bốn thao tác cơ bản đối với dữ liệu: Tạo mới, Đọc, Cập nhật và Xóa. |
| **Cursor Pagination** | Kỹ thuật phân trang dựa trên con trỏ (`_id < cursor`) giúp truy vấn dữ liệu lớn ổn định và nhanh hơn phân trang offset truyền thống. |
| **Dashboard** | Bảng điều khiển tổng quan hiển thị các chỉ số KPI và danh sách việc cần xử lý theo từng vai trò. |
| **Database / Document Database** | Hệ quản trị cơ sở dữ liệu hướng tài liệu (MongoDB) lưu trữ bản ghi BSON/JSON theo Collection. |
| **Derived Projection** | Cấu trúc dữ liệu tính toán dẫn xuất tại thời điểm truy vấn từ các Collection gốc (ví dụ số bản khả dụng `availableCopies`). |
| **Document** | Đơn vị bản ghi dữ liệu định dạng BSON/JSON lưu trữ bên trong một Collection của MongoDB. |
| **DTO** | Đối tượng trung gian chuẩn hóa cấu trúc dữ liệu truyền tải giữa Backend API và Frontend (`Backend*Dto`). |
| **Dual-Mode** | Chế độ vận hành kép của Frontend: `live` kết nối REST API + MongoDB; `demo` chạy giả lập cục bộ bằng LocalStorage. |
| **Endpoint** | Điểm cuối URL cụ thể kết hợp HTTP Method (`GET`, `POST`, `PATCH`) để Client tương tác với REST API. |
| **Enum** | Tập hợp cố định các giá trị hợp lệ cho một trường dữ liệu (như trạng thái tài khoản, loại sách, trạng thái phiếu mượn). |
| **ER Diagram** | Biểu đồ thực thể – quan hệ mô tả cấu trúc các bảng/Collection, khóa và lực lượng liên kết dữ liệu. |
| **Error Handler** | Bộ xử lý ngoại lệ tập trung chuyển đổi các lỗi thành JSON Response thống nhất kèm HTTP Status Code phù hợp. |
| **Excel / Workbook / Worksheet** | Định dạng bảng tính `.xlsx` hoàn chỉnh (Workbook) và từng trang tính bên trong tệp đó (Worksheet). |
| **Export / Import** | Chức năng kết xuất dữ liệu ra tệp Excel (`.xlsx`) và nhập dữ liệu hàng loạt từ tệp Excel vào hệ thống. |
| **Express** | Framework Node.js xây dựng RESTful API và chuỗi Middleware phía Backend. |
| **Foreign Key** | Trường tham chiếu định danh tới khóa chính (`_id`) của một Collection khác. |
| **FormData / Multipart** | Định dạng gói tin HTTP chuyên dùng để tải tệp tin nhị phân (như tệp `.xlsx`) từ trình duyệt lên Server. |
| **Frontend / Backend** | Phân tách hai phần mềm chính: giao diện người dùng trên trình duyệt (Frontend) và máy chủ API/CSDL (Backend). |
| **GET / POST / PATCH** | Các phương thức HTTP chuẩn dùng tương ứng để đọc dữ liệu (`GET`), tạo mới/thực thi tác vụ (`POST`) và cập nhật một phần (`PATCH`). |
| **Hash / SHA-256** | Thuật toán băm một chiều bảo vệ dữ liệu định danh nhạy cảm (dùng `SHA-256` cho tra cứu số CCCD `cccdHash`). |
| **Health Check** | Endpoint kiểm tra tình trạng hoạt động của Server và kết nối cơ sở dữ liệu (`GET /api/health`). |
| **Hook / Custom Hook** | Hàm đặc biệt trong React (như `useState`, `useEffect`, `useContext`, `useStore`) quản lý State và vòng đời Component. |
| **HttpOnly Cookie / Cookie** | Cookie chỉ máy chủ đọc/ghi, trình duyệt tự đính kèm khi gửi Request và JavaScript phía Client không truy cập được (chống XSS). |
| **In-App Notification** | Thông báo hiển thị trực tiếp bên trong giao diện ứng dụng (qua biểu tượng chuông thông báo và Collection `notifications`). |
| **Index** | Cấu trúc chỉ mục trong cơ sở dữ liệu giúp tăng tốc độ tìm kiếm, lọc và đảm bảo tính duy nhất (`unique`). |
| **JWT** | Chuỗi mã thông báo được ký số dùng để duy trì phiên đăng nhập không trạng thái bên trong Cookie `clib_session`. |
| **KPI** | Các chỉ số đo lường tổng hợp hiển thị trên Dashboard theo từng vai trò. |
| **Lazy Connection** | Cơ chế chỉ thiết lập kết nối MongoDB khi có yêu cầu API đầu tiên đi tới Server và lưu Cache dùng chung. |
| **LocalStorage** | Bộ nhớ cục bộ trên trình duyệt dùng để lưu dữ liệu giả lập khi ứng dụng chạy ở chế độ `demo`. |
| **Mapper** | Hàm chuyển đổi cấu trúc dữ liệu từ DTO của Backend sang kiểu dữ liệu Domain của Frontend (`mappers.ts`). |
| **MERN** | Bộ công nghệ ứng dụng web gồm MongoDB, Express, React và Node.js. |
| **Middleware** | Hàm trung gian xử lý Request/Response trước khi tới Controller (xác thực, phân quyền, kiểm tra dữ liệu, tải tệp). |
| **MIME / MIME Type** | Chuỗi định danh loại nội dung tệp tin/dữ liệu truyền qua mạng (ví dụ `application/json`, `.xlsx`). |
| **Model** | Định nghĩa cấu trúc dữ liệu và giao tiếp Collection thông qua Mongoose. |
| **Modular Layered Architecture** | Kiến trúc phân lớp theo từng Module nghiệp vụ độc lập (Router -> Middleware -> Controller -> Service -> Model). |
| **Multi-Tier Architecture** | Kiến trúc phần mềm chia thành nhiều tầng tách biệt (Tầng trình diễn, Tầng xử lý nghiệp vụ, Tầng dữ liệu). |
| **Mutation** | Thao tác làm thay đổi dữ liệu trên hệ thống (thêm, sửa, xóa, duyệt, từ chối). |
| **NFR** | Yêu cầu phi chức năng về bảo mật, hiệu năng, khả năng mở rộng và độ tin cậy của hệ thống. |
| **ObjectId** | Kiểu định danh duy nhất 12-byte mặc định làm khóa chính `_id` trong MongoDB. |
| **ODM / Mongoose** | Thư viện ánh xạ giữa đối tượng TypeScript trong mã nguồn và Document trong MongoDB. |
| **OpenAPI** | Chuẩn đặc tả giao diện lập trình REST API dạng JSON có thể đọc tự động (`/api/v1/openapi.json`). |
| **Optimistic Concurrency Control** | Cơ chế kiểm soát xung đột ghi đồng thời bằng trường `version`, từ chối cập nhật nếu dữ liệu đã bị thay đổi bởi tiến trình khác. |
| **Package / Package Diagram** | Đơn vị tổ chức mã nguồn theo thư mục/Module và biểu đồ thể hiện quan hệ phụ thuộc giữa các gói đó. |
| **Payload** | Phần thân dữ liệu được gửi kèm trong HTTP Request hoặc nhận về trong HTTP Response. |
| **PHT** | Phó hiệu trưởng – vai trò xét duyệt/từ chối hồ sơ tài khoản, nhập/xuất Excel thành viên & sách và từ chối hàng loạt. |
| **PII** | Thông tin định danh cá nhân nhạy cảm (như số CCCD, mật khẩu) được băm hoặc loại bỏ trước khi trả về Client. |
| **Primary Key** | Trường khóa chính định danh duy nhất cho mỗi Document trong Collection (`_id` kiểu `OBJECTID`). |
| **Race Condition** | Tình huống tranh chấp dữ liệu khi nhiều tiến trình cùng đọc và ghi đồng thời một bản ghi. |
| **Rate Limiting / Rate Limiter** | Cơ chế giới hạn tần suất gọi API trong một khoảng thời gian nhằm chống tấn công dò mật khẩu (`loginLimiter`). |
| **RBAC** | Cơ chế phân quyền kiểm soát truy cập dựa trên vai trò người dùng (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`). |
| **ReDoS** | Lỗi từ chối dịch vụ do biểu thức chính quy bị lợi dụng gây treo CPU; được phòng tránh bằng `escapeRegex()`. |
| **Regex** | Biểu thức chính quy dùng để kiểm tra định dạng hoặc tìm kiếm chuỗi ký tự. |
| **Request / Response** | Thông điệp yêu cầu gửi từ Client lên Server và thông điệp phản hồi trả về từ Server. |
| **Resubmission** | Quy trình người mượn có hồ sơ bị từ chối (`REJECTED`) cập nhật lại ảnh chân dung hoặc thông tin cá nhân và gửi duyệt lại (`PENDING`). |
| **Router** | Bộ định tuyến ánh xạ đường dẫn URL (phía Express hoặc phía React Router) tới bộ xử lý tương ứng. |
| **Schema** | Bản thiết kế cấu trúc các trường, kiểu dữ liệu, ràng buộc và giá trị mặc định cho Document hoặc dữ liệu đầu vào (Mongoose / Zod). |
| **SCR** | Mã định danh màn hình giao diện người dùng theo tài liệu đặc tả (`SCR-01` đến `SCR-32`). |
| **Seed Data** | Dữ liệu mẫu khởi tạo sẵn dùng cho môi trường phát triển hoặc chế độ chạy `demo`. |
| **Selector** | Hàm thuần túy tính toán giá trị dẫn xuất từ State của ứng dụng (ví dụ `available`, `openCount`, `lateDays`). |
| **Sequence Diagram** | Biểu đồ tuần tự mô tả trình tự trao đổi thông điệp theo thời gian giữa các tác nhân và thành phần hệ thống. |
| **Server** | Hệ thống máy chủ xử lý nghiệp vụ và dữ liệu phía sau API. |
| **Serverless** | Mô hình thực thi hàm Backend theo yêu cầu trên nền tảng đám mây (Vercel) mà không cần quản lý máy chủ vật lý cố định. |
| **Service / Service Layer** | Tầng chứa các đối tượng/lớp dịch vụ thực thi quy tắc nghiệp vụ và giao tiếp ODM. |
| **Session / Token** | Phiên làm việc của người dùng được duy trì qua mã thông báo ký số JWT. |
| **Snapshot** | Bản sao chụp giá trị dữ liệu tại một thời điểm (ví dụ tên sách và vị trí sách được lưu cứng vào phiếu mượn lúc tạo yêu cầu). |
| **Soft Delete** | Xóa mềm bản ghi bằng cách đánh dấu trạng thái không hoạt động (`active: false`) thay vì xóa vĩnh viễn khỏi cơ sở dữ liệu. |
| **SPA** | Ứng dụng trang đơn chạy trên trình duyệt (React 18 + Vite), cập nhật giao diện linh hoạt không cần tải lại toàn bộ trang. |
| **Sparse Index** | Chỉ mục MongoDB chỉ lập chỉ mục cho các Document có chứa trường đó, bỏ qua các Document không có trường này. |
| **State / State Management** | Trạng thái dữ liệu của ứng dụng tại trình duyệt và cơ chế quản lý tập trung (`StoreProvider`). |
| **State Machine Diagram** | Biểu đồ trạng thái mô tả tất cả các trạng thái hợp lệ và điều kiện chuyển đổi của một thực thể (như vòng đời phiếu mượn `Loan`). |
| **Swimlane** | Làn phân chia trách nhiệm theo từng vai trò/thành phần trong biểu đồ hoạt động. |
| **Toast** | Thông báo ngắn dạng nổi hiển thị tạm thời trên góc màn hình để phản hồi kết quả thao tác của người dùng. |
| **Transaction** | Giao dịch cơ sở dữ liệu nhiều bước đảm bảo toàn vẹn dữ liệu theo nguyên lý tất cả cùng thành công hoặc cùng hoàn tác. |
| **TT** | Thủ thư – vai trò quản lý danh mục sách, duyệt/từ chối yêu cầu mượn và trả sách, xem danh sách thành viên. |
| **TTL** | Thời gian sống tối đa của Token hoặc dữ liệu tạm trước khi hết hạn. |
| **UAT** | Kiểm thử chấp nhận của người dùng cuối đối với các luồng nghiệp vụ thực tế của hệ thống. |
| **UC** | Mã kịch bản sử dụng mô tả tương tác giữa người dùng và hệ thống (`UC-01` đến `UC-16`). |
| **UI / UX** | Giao diện người dùng và trải nghiệm người dùng của ứng dụng web. |
| **Upsert** | Thao tác kết hợp: cập nhật bản ghi nếu đã tồn tại hoặc tạo mới nếu chưa tồn tại (áp dụng khi nhập Excel). |
| **Validation** | Quá trình kiểm tra tính hợp lệ về định dạng, độ dài và ràng buộc của dữ liệu đầu vào ở cả Client và Server (Zod). |
| **Vercel** | Nền tảng triển khai đám mây lưu trữ đồng thời Frontend tĩnh và Backend Serverless qua `vercel.json`. |
| **XSS** | Lỗ hổng chèn mã độc phía trình duyệt; được ngăn chặn một phần bằng HttpOnly Cookie và tiêu đề bảo mật Helmet. |
| **Zod** | Thư viện kiểm tra và xác thực Schema dữ liệu đầu vào viết bằng TypeScript phía Backend. |
