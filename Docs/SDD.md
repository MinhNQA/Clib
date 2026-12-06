# TÀI LIỆU ĐẶC TẢ THIẾT KẾ PHẦN MỀM (SOFTWARE DESIGN DOCUMENT)

---

## Trang bìa (Document Cover)

| Thuộc tính | Thông tin chi tiết |
| :--- | :--- |
| **Tên hệ thống** | Hệ thống Thư viện số – C-Libary (C-Lib) |
| **Mã tài liệu** | `SDD-CLIB-001` |
| **Phiên bản** | `1.0` |
| **Ngày phát hành** | `05/12/2026` |
| **Nhóm thực hiện** | Nhóm Kiến trúc & Phát triển Hệ thống C-Libary |
| **Tài liệu tham chiếu** | `BRS-CLIB-001` (Tài liệu Yêu cầu Nghiệp vụ – Phiên bản `1.0`), `UIS-CLIB-001` (Đặc tả Giao diện Người dùng) |
| **Phạm vi công nghệ** | React `18.3.1` + TypeScript `5.5.4` + Vite `5.4.2` (Client SPA), Express `5.3.0` + TypeScript `7.0.2` (REST API Server), MongoDB + Mongoose `9.13.2` (ODM), ExcelJS `4.4.0` / Multer `2.5.0` & `read-excel-file` / `write-excel-file`, Vercel Multi-Service (`vercel.json`) |

---

## Lịch sử sửa đổi (Revision History)

| Phiên bản | Ngày | Nội dung | Người thực hiện |
| :--- | :--- | :--- | :--- |
| `0.9` | `02/12/2026` | Khởi tạo đặc tả kiến trúc dựa trên `BRS-CLIB-001` v1.0 và phiên bản Demo Frontend (`localStorage`) | System Architect |
| `1.0` | `05/12/2026` | Hoàn thiện đặc tả kiến trúc Fullstack (React 18 SPA Live/Demo Dual-Mode, Express 5 Modular API, MongoDB + Mongoose ODM, ExcelJS/Multer I/O, Vercel Multi-Service), rà soát đối chiếu 100% với mã nguồn thực tế | Nhóm Kiến trúc & Phát triển C-Libary |

---

## Mục lục (Table of Contents)

- **4. Thiết kế Kiến trúc Phần mềm (Software Architecture Design)**
  - **4.1. Giới thiệu (Introduction)**
  - **4.2. Tổng quan hệ thống (System Overview)**
    - 4.2.1. Lựa chọn thiết kế kiến trúc hệ thống (Choosing system architecture design)
    - 4.2.2. Lựa chọn thiết kế kiến trúc Client (Choosing the client architecture design)
    - 4.2.3. Lựa chọn thiết kế kiến trúc Server (Choosing the server architecture design)
  - **4.3. Kiến trúc hệ thống và Thiết kế kiến trúc (System Architecture and Architecture Design)**
    - 4.3.1. Góc nhìn logic (Logical view)
    - 4.3.2. Kiến trúc phần mềm (Software Architecture)
      - 4.3.2.1. Kiến trúc Client (Client architecture)
        - 4.3.2.1.1. Tổng quan kiến trúc Client (Client architecture overview)
      - 4.3.2.2. Kiến trúc Application Server (Application server architecture)
        - 4.3.2.2.1. Tầng giao tiếp & phân lớp xử lý (Communication and processing layers)
        - 4.3.2.2.2. Cấu trúc cơ bản của Application Server (Application server basic structure)
      - 4.3.2.3. Các dịch vụ chuyên trách và phụ trợ (Dedicated & Auxiliary Services)
    - 4.3.3. Kiến trúc giao tiếp (Communication Architecture)
      - 4.3.3.1. Giao tiếp giữa Client và Application Server (Client and Application Server communication)
        - 4.3.3.1.1. Giao tiếp HTTP GET (HTTP GET communication)
        - 4.3.3.1.2. Giao tiếp HTTP POST/PATCH (HTTP POST/PATCH communication)
      - 4.3.3.2. Giao tiếp với dịch vụ phụ trợ, tệp Excel và Cơ sở dữ liệu (Auxiliary Services, Excel File I/O & Database Communication)
    - 4.3.4. Kiến trúc dữ liệu (Data Architecture)
      - 4.3.4.1. Biểu đồ lớp Thực thể – Quan hệ (Entity Relationship Class diagram)
  - **4.4. Thiết kế hệ thống (System Design)**
    - 4.4.1. Thiết kế Cơ sở dữ liệu (Database Design)
      - 4.4.1.1. Thiết kế cơ sở dữ liệu tác nghiệp (Operational database design)
        - 4.4.1.1.1. Sơ đồ quan hệ (Relation Diagram)
        - 4.4.1.1.2. Thiết kế chi tiết bảng / collection (Table detailed design)
    - 4.4.2. Thiết kế Dữ liệu Phân tích, Báo cáo & Kiểm toán (Analytical, Reporting & Audit Database Design)
      - 4.4.2.1. Sơ đồ quan hệ báo cáo & kiểm toán (Relation diagram)
      - 4.4.2.2. Đặc tả truy vấn tổng hợp và báo cáo (Query / Aggregation specifications)
      - 4.4.2.3. Thiết kế chi tiết các collection hỗ trợ báo cáo, thông báo & kiểm toán (Table detailed design)
  - **4.5. Các kịch bản vận hành (Operational Scenarios)**
    - 4.5.1. Vận hành phía Client (Client Operation)
      - 4.5.1.1. Kịch bản gửi yêu cầu HTTP GET / POST / PATCH
      - 4.5.1.2. Kịch bản nghiệp vụ đặc thù Client (Excel Import/Export & Gửi lại hồ sơ bị từ chối)
      - 4.5.1.3. Biểu đồ hoạt động quy trình nghiệp vụ đầu cuối (End-to-End Business Process Activity Diagram)
    - 4.5.2. Vận hành phía Server (Server Operation)
      - 4.5.2.1. Kịch bản xử lý yêu cầu HTTP GET
      - 4.5.2.2. Kịch bản xử lý yêu cầu HTTP POST / PATCH (Giao dịch nguyên tử & Kiểm toán)
  - **4.6. Thiết kế chi tiết (Detailed Design)**
    - 4.6.1. Thiết kế phía Client (Client Design)
      - 4.6.1.1. Sơ đồ gói phía Client (Client Package Diagram)
      - 4.6.1.2. Sơ đồ lớp và chi tiết phương thức phía Client (Client Class Diagram and Detail Design)
        - 4.6.1.2.1. Nhóm Xác thực, Đăng ký & Gửi duyệt lại hồ sơ
        - 4.6.1.2.2. Nhóm Người mượn: Tra cứu, Mượn/Trả sách & Lịch sử
        - 4.6.1.2.3. Nhóm Nhân viên: Quản lý sách, Phê duyệt mượn/trả, Duyệt thành viên & Excel
        - 4.6.1.2.4. Nhóm Quản trị, Khung ứng dụng, Giao vận API & Ánh xạ DTO
    - 4.6.2. Thiết kế Application Server (Application Server Design)
      - 4.6.2.1. Sơ đồ gói phía Server (Server Package Diagram)
      - 4.6.2.2. Sơ đồ lớp và thiết kế chi tiết phía Server (Server Class Diagram and detailed design)
        - 4.6.2.2.1. Gói Mô hình Dữ liệu & Schema Mongoose (Domain Models & Schemas Package)
        - 4.6.2.2.2. Gói Hạ tầng, Middleware & Tiện ích dùng chung (Infrastructure, Middleware & Shared Utilities Package)
        - 4.6.2.2.3. Gói Dịch vụ Nghiệp vụ (Business Services Package)
        - 4.6.2.2.4. Gói Bộ điều khiển RESTful & Điểm cuối API (RESTful Controllers & API Endpoints Package)

---

## 4. Thiết kế Kiến trúc Phần mềm (Software Architecture Design)

Phần này trình bày đặc tả thiết kế kiến trúc phần mềm đầy đủ cho **Hệ thống Thư viện số – C-Libary (C-Lib)**, chuyển hóa các yêu cầu nghiệp vụ trong `BRS-CLIB-001` (`BR-01` đến `BR-37`, `UC-01` đến `UC-16`, `SCR-01` đến `SCR-18`) thành bản thiết kế kỹ thuật thống nhất từ góc nhìn tổng thể đa tầng, giao tiếp mạng, thiết kế cơ sở dữ liệu tác nghiệp và phân tích/kiểm toán, đến đặc tả chi tiết từng gói, lớp, phương thức phía Client (`frontend/`) và phía Application Server (`backend/`). Toàn bộ thiết kế phản ánh trung thực hệ thống đang vận hành với hai chế độ chạy song song (`live` kết nối REST API + MongoDB và `demo` giả lập cục bộ trên trình duyệt qua `localStorage`), đáp ứng đồng thời nhu cầu triển khai sản phẩm trên Vercel Multi-Service và kiểm thử UAT độc lập.

---

### 4.1. Giới thiệu (Introduction)

Tài liệu Đặc tả Thiết kế Phần mềm (`SDD-CLIB-001`) được xây dựng nhằm cung cấp bức tranh kiến trúc toàn diện và đặc tả kỹ thuật chi tiết cho đội ngũ kỹ sư phát triển Frontend, Backend, kiểm thử viên (QA/Tester) và bộ phận vận hành triển khai hệ thống **C-Libary**. Tài liệu đóng vai trò cầu nối trực tiếp giữa tài liệu yêu cầu nghiệp vụ (`BRS-CLIB-001`) và mã nguồn thực tế trong kho lưu trữ `c:\Clib`.

Các nội dung trọng tâm được trình bày xuyên suốt Mục `4` bao gồm:

- **Tổng quan và lựa chọn kiến trúc hệ thống (System Overview)**: Phân tích lý do lựa chọn Kiến trúc đa tầng (Multi-Tier Architecture) trên nền tảng Vercel Multi-Service (`vercel.json`), kiến trúc Client React Component-Based SPA hỗ trợ Dual-Mode (`live` / `demo`), và kiến trúc Server phân lớp theo Module nghiệp vụ trên nền Express 5 + TypeScript.
- **Kiến trúc hệ thống, phần mềm và giao tiếp (System, Software & Communication Architecture)**: Mô tả góc nhìn logic giữa các phân hệ chức năng (`auth`, `accounts`, `catalog`, `loans`, `notifications`, `audit`), cấu trúc phân lớp ứng dụng, các dịch vụ phụ trợ (nhật ký kiểm toán, thông báo trong ứng dụng, nhập/xuất tệp Excel `.xlsx`, bộ tính toán tồn kho sách khả dụng thời gian thực), và các luồng giao tiếp HTTP `GET`/`POST`/`PATCH` cùng giao tiếp dữ liệu với MongoDB.
- **Thiết kế dữ liệu và cơ sở dữ liệu (Data & Database Design)**: Mô tả biểu đồ lớp thực thể – quan hệ, sơ đồ ERD cho cơ sở dữ liệu tác nghiệp MongoDB (`users`, `books`, `loans`) và các nguồn dữ liệu thông báo, báo cáo tổng hợp, nhật ký kiểm toán (`notifications`, `auditevents`, cùng các truy vấn tổng hợp thời gian thực).
- **Kịch bản vận hành và thiết kế chi tiết (Operational Scenarios & Detailed Design)**: Trình bày luồng hoạt động đầu cuối theo vai trò (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`), sơ đồ gói, sơ đồ lớp, đặc tả chi tiết chữ ký phương thức TypeScript phía Client (`frontend/src/`) và phía Server (`backend/src/`), cùng đặc tả đầy đủ 34 RESTful API endpoints.

---

### 4.2. Tổng quan hệ thống (System Overview)

#### 4.2.1. Lựa chọn thiết kế kiến trúc hệ thống (Choosing system architecture design)

Hệ thống **C-Libary** phục vụ đồng thời 7 vai trò người dùng thuộc hai nhóm chính: nhóm **Người mượn** (`HSSV` – Học sinh sinh viên, `CB` – Cán bộ, `NV` – Nhân viên, `GV` – Giảng viên) và nhóm **Quản trị/Nhân sự thư viện** (`TT` – Thủ thư, `PHT` – Phó hiệu trưởng, `AD` – Admin). Để đảm bảo tính tách biệt trách nhiệm (Separation of Concerns), khả năng mở rộng độc lập giữa giao diện người dùng và nghiệp vụ xử lý giao dịch mượn/trả có ràng buộc đồng thời cao, hệ thống áp dụng **Kiến trúc đa tầng (Multi-Tier Architecture)** kết hợp triển khai **Vercel Multi-Service (`vercel.json`)**.

Cụ thể, hệ thống được chia thành ba tầng chính cùng tầng điều phối biên (Edge Routing) và nhánh dữ liệu Demo cục bộ:

1. **Tầng điều phối biên (Edge Routing Tier – `vercel.json`)**: Tại môi trường triển khai Vercel, mọi truy vấn đến `/api/(.*)` được định tuyến nội bộ sang dịch vụ `backend` (`root: "backend"`, `framework: "express"`, `entrypoint: "src/index.ts"`), trong khi các đường dẫn còn lại `/(.*)` được định tuyến sang dịch vụ `frontend` (`root: "frontend"`, `framework: "vite"`, `outputDirectory: "dist"`). Cơ chế cùng nguồn gốc (Same-Origin) này giúp cookie phiên đăng nhập `HttpOnly` (`clib_session`) hoạt động an toàn mà không gặp rào cản Cross-Origin Cookie trên trình duyệt hiện đại.
2. **Tầng trình diễn (Presentation Tier – Frontend SPA)**: Xây dựng bằng **React `18.3.1`**, **TypeScript `5.5.4`**, **React Router DOM `6.26.2`** và **Vite `5.4.2`**. Client hoạt động như một Single-Page Application (SPA), phân quyền điều hướng bằng `RequireRole` và tự động thích ứng theo biến môi trường `VITE_APP_MODE` (`live` hoặc `demo`). Khi ở chế độ `demo`, Client tách khỏi tầng Application Server để đọc/ghi trực tiếp vào `localStorage` của trình duyệt (`clib_demo_state`) kèm công cụ `DemoPanel` giả lập ngày hệ thống (`state.today`).
3. **Tầng logic ứng dụng (Application Logic Tier – Backend REST API)**: Xây dựng trên **Node.js + Express `5.3.0`** với **TypeScript `7.0.2`**. Tầng này tiếp nhận toàn bộ yêu cầu HTTP qua `/api/v1/*`, thực thi bảo mật (`helmet`, `cors`, `express-rate-limit`), xác thực JWT trong cookie `clib_session` (`authenticate`), phân quyền RBAC (`authorize`), kiểm định lược đồ đầu vào bằng **Zod `4.6.7`** (`validate`), xử lý tải tệp Excel qua **Multer `2.5.0`** (`uploadExcelSingle`) và **ExcelJS `4.4.0`**, đồng thời điều phối các quy tắc nghiệp vụ `BR-01`..`BR-37`.
4. **Tầng dữ liệu (Data Tier – MongoDB + Mongoose ODM)**: Lưu trữ bền vững trên **MongoDB** thông qua **Mongoose `9.13.2`**. Tầng này quản lý 5 collection (`users`, `books`, `loans`, `notifications`, `auditevents`), hỗ trợ phiên giao dịch ACID (`session.withTransaction`) khi tạo phiếu mượn để chống tranh chấp tồn kho (`NO_COPIES_AVAILABLE`) và tổng hợp số bản sách khả dụng thời gian thực bằng Aggregation Pipeline.

| Tầng kiến trúc (Architecture Tier) | Thành phần / Dịch vụ thực tế | Công nghệ & Phiên bản chính | Nhiệm vụ cốt lõi |
| :--- | :--- | :--- | :--- |
| **Edge & Deployment Router** | `vercel.json` (`services.frontend`, `services.backend`, `rewrites`) | Vercel Multi-Service Platform | Định tuyến `/api/(.*)` tới `backend`, `/(.*)` tới `frontend`; đồng nhất origin cho cookie `HttpOnly` |
| **Presentation Tier (Live Mode)** | `frontend/src/` (`App.tsx`, `pages/`, `components/`, `store/`, `lib/api.ts`) | React `18.3.1`, React Router `6.26.2`, Vite `5.4.2`, TypeScript `5.5.4` | Hiển thị giao diện theo vai trò (`SCR-01`..`SCR-18`), kiểm soát hợp lệ biểu mẫu client, gọi REST API với `credentials: 'include'` |
| **Presentation Tier (Demo Mode)** | `frontend/src/store/store.tsx`, `frontend/src/lib/excel.ts`, `frontend/src/data/seed.ts` | Browser `localStorage` (`clib_demo_state`), `read-excel-file` `9.3.20`, `write-excel-file` `4.1.1` | Vận hành độc lập không cần backend, hỗ trợ bảng `DemoPanel` giả lập ngày hệ thống và nhập/xuất Excel trực tiếp trên trình duyệt |
| **Application Logic Tier** | `backend/src/` (`index.ts`, `middleware/`, `modules/`, `shared/`) | Express `5.3.0`, TypeScript `7.0.2`, Zod `4.6.7`, JWT (`jsonwebtoken` `9.0.3`), `bcryptjs` `3.0.3`, `helmet` `8.3.0`, `express-rate-limit` `8.7.5` | Xử lý REST API `/api/v1/*`, xác thực/phân quyền RBAC, xử lý giao dịch mượn/trả, duyệt hồ sơ hàng loạt (`bulk-review`), ghi nhận kiểm toán và thông báo |
| **Auxiliary Excel Engine (Server)** | `backend/src/middleware/upload.ts`, `backend/src/shared/excel.ts` | Multer `2.5.0` (`memoryStorage`), ExcelJS `4.4.0` | Nhận tệp `.xlsx` qua `multipart/form-data` (tối đa 10 MB), chuẩn hóa tiêu đề tiếng Việt/Anh, tạo workbook `.xlsx` xuất báo cáo/biểu mẫu |
| **Data Tier** | `backend/src/config/db.ts`, `*.model.ts`, `backend/src/scripts/seed.ts` | MongoDB, Mongoose `9.13.2` | Kết nối lười có bộ nhớ đệm (`connectionPromise`), lưu trữ 5 collections, thực thi transaction & aggregation tồn kho sách |

```mermaid
flowchart TD
    User["Nguoi dung (HSSV, CB, NV, GV, TT, PHT, AD)"]
    Browser["Trinh duyet Web (React 18 + Vite SPA)"]
    Vercel["Vercel Edge Router (vercel.json)"]
    FE["Frontend Service (frontend/dist - React Router 6)"]
    DemoLS["LocalStorage Demo Store (clib_demo_state + read/write-excel-file)"]
    BE["Backend Service (backend/src/index.ts - Express 5 API)"]
    MW["Middleware Pipeline (helmet, cors, connectDB, authenticate, authorize, validate, uploadExcelSingle)"]
    Mod["6 Domain Modules (auth, accounts, catalog, loans, notifications, audit)"]
    ExcelSrv["Server Excel Engine (ExcelJS + Multer memoryStorage)"]
    DB["MongoDB Database (Mongoose 9 ODM: users, books, loans, notifications, auditevents)"]

    User -->|"Truy cap HTTPS"| Browser
    Browser -->|"GET /... hoac /api/v1/..."| Vercel
    Vercel -->|"/(.*)"| FE
    Vercel -->|"/api/(.*)"| BE
    FE -->|"VITE_APP_MODE = live (fetch credentials: include)"| Vercel
    FE -->|"VITE_APP_MODE = demo (DemoPanel)"| DemoLS
    BE --> MW
    MW --> Mod
    Mod --> ExcelSrv
    Mod -->|"Mongoose ODM & Transactions"| DB
```
*Hình 4.1: Kiến trúc đa tầng tổng thể và cơ chế định tuyến Vercel Multi-Service của C-Libary (Figure 4.1)*

---

#### 4.2.2. Lựa chọn thiết kế kiến trúc Client (Choosing the client architecture design)

Phía Client (`frontend/src/`) được thiết kế theo mô hình **React Component-Based SPA kết hợp Centralized Context Store (`StoreProvider`) và Dual-Mode Data Adapter (`APP_MODE = 'live' | 'demo'`)**. Kiến trúc này được lựa chọn dựa trên ba yêu cầu thực tiễn của dự án C-Libary:

1. **Tách biệt rõ ràng giữa giao diện (View), điều phối trạng thái (State Management) và giao vận dữ liệu (Transport/Adapter)**:
   - Toàn bộ trang màn hình (`pages/auth.tsx`, `pages/borrower.tsx`, `pages/librarian.tsx`, `pages/approvals.tsx`, `pages/admin.tsx`, `pages/profile.tsx`) không gọi trực tiếp `fetch` hay truy cập `localStorage`, mà tương tác thông qua custom hook `useStore()` do `StoreProvider` (`store/store.tsx`) cung cấp.
   - Tầng giao vận `lib/api.ts` đóng gói toàn bộ quy ước REST (`api.get`, `api.post`, `api.patch`, `api.upload`, `api.download`), tự động đính kèm `credentials: 'include'` để gửi cookie phiên `clib_session`, và ánh xạ mã lỗi nghiệp vụ từ server (`BORROWER_INELIGIBLE`, `LOAN_LIMIT_REACHED`, `OVERDUE_LOAN_BLOCKS_BORROWING`, `DUPLICATE_OPEN_LOAN`, `NO_COPIES_AVAILABLE`, `BOOK_HAS_OPEN_LOANS`, `TOTAL_BELOW_OPEN_LOANS`, v.v.) sang thông điệp tiếng Việt qua từ điển `ERROR_MESSAGES_VI` và lớp `ApiError`.
2. **Hỗ trợ song song hai chế độ vận hành (`VITE_APP_MODE`) trên cùng một mã nguồn UI**:
   - Biến `APP_MODE` trong `lib/api.ts` quyết định luồng thực thi bên trong `StoreProvider`: ở chế độ `live` (mặc định khi `VITE_APP_MODE !== 'demo'`), dữ liệu được nạp từ `/api/v1/*` và ánh xạ từ DTO backend sang mô hình hiển thị frontend qua `lib/mappers.ts` (`mapUser`, `mapBook`, `mapLoan`, `mapNotification`, `mapAudit`).
   - Ở chế độ `demo` (`VITE_APP_MODE === 'demo'`), `StoreProvider` khởi tạo từ `SEED_USERS`, `SEED_BOOKS`, `SEED_LOANS`, `SEED_NOTIFICATIONS`, `SEED_LOGS` (`data/seed.ts`), lưu bền vững vào `localStorage` (`clib_demo_state`), xử lý Excel hoàn toàn trên trình duyệt bằng `lib/excel.ts` (`read-excel-file` và `write-excel-file`), và hiển thị `DemoPanel` trong `App.tsx` để giả lập ngày hệ thống (`state.today`) phục vụ kiểm thử quá hạn.
3. **Kiểm soát điều hướng và bảo vệ phân quyền tập trung (Declarative RBAC Routing)**:
   - `App.tsx` định nghĩa đầy đủ bảng định tuyến ứng dụng (`/dang-nhap`, `/dang-ky`, `/`, `/thu-vien`, `/muon-tra`, `/lich-su`, `/quan-ly-sach`, `/phe-duyet`, `/thanh-vien`, `/sach-xem`, `/nhat-ky`, `/phan-quyen`, `/ho-so`) bọc trong `ToastProvider` và `AppShellWithDemo`.
   - Component `RequireRole` (`components/shell.tsx`) chặn truy cập trái phép theo vai trò (theo `BR-37`), tự động chuyển hướng về `/dang-nhap` nếu chưa xác thực hoặc về `/` nếu không đủ quyền.

---

#### 4.2.3. Lựa chọn thiết kế kiến trúc Server (Choosing the server architecture design)

Phía Application Server (`backend/src/`) áp dụng **Kiến trúc phân lớp theo Module nghiệp vụ (Modular Layered Architecture)** trên nền tảng **Express 5 + TypeScript**. Lý do lựa chọn kiến trúc này gồm:

1. **Cô lập miền nghiệp vụ (Domain Modularization)**: Mã nguồn nghiệp vụ được tổ chức thành 6 module độc lập dưới `backend/src/modules/`: `auth`, `accounts`, `catalog`, `loans`, `notifications`, và `audit`. Mỗi module tự quản lý file định tuyến (`*.routes.ts`), bộ điều khiển (`*.controller.ts`), lớp dịch vụ (`*.service.ts`) và mô hình dữ liệu (`*.model.ts`, nếu có), giúp dễ dàng bảo trì và kiểm soát phạm vi thay đổi.
2. **Phân lớp xử lý nhất quán (Strict Layering per Request)**:
   - **Routing & Middleware Layer**: Áp dụng chuỗi middleware chuẩn gồm `helmet()`, `cors({ origin, credentials: true })`, `express.json({ limit: '10mb' })`, `cookieParser()`, kết nối DB lười (`connectDB()`), giới hạn tốc độ đăng nhập (`loginLimiter` – tối đa 20 lần/15 phút), xác thực JWT (`authenticate`), phân quyền vai trò (`authorize(...roles)`), kiểm định lược đồ Zod (`validate(schema)`), và tải tệp Excel (`uploadExcelSingle`).
   - **Controller Layer**: Chịu trách nhiệm trích xuất `req.body`, `req.query`, `req.params`, `req.user`, `req.file`, thiết lập cookie `clib_session` hoặc header `Content-Disposition` cho tệp `.xlsx`, gọi tầng Service tương ứng và chuyển tiếp ngoại lệ sang `errorHandler` qua `next(err)`.
   - **Service Layer**: Chứa toàn bộ logic nghiệp vụ (`BR-01`..`BR-37`), bao gồm băm mật khẩu (`bcryptjs`), băm CCCD bằng SHA-256 (`hashCccd`), quy tắc gửi lại hồ sơ bị từ chối của người mượn (`authService.updateProfile`), duyệt/từ chối hàng loạt có kiểm tra lý do tối thiểu 10 ký tự (`accountsService.bulkReviewAccounts`), nhập/xuất Excel (`accountsService`, `catalogService`), tính hạn trả sách nhảy qua cuối tuần (`computeDueDate`), và giao dịch mượn/trả nguyên tử dùng Mongoose Session (`loansService`).
   - **Model/ODM Layer**: Định nghĩa lược đồ Mongoose (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`), chỉ mục truy vấn (`index`), và khóa kiểm soát đồng thời lạc quan (`version` trên `LoanModel`).
3. **Tương thích cả Serverless (Vercel) và Standalone Server (Local/Docker)**: Trong `backend/src/index.ts`, ứng dụng kiểm tra biến môi trường `process.env.VERCEL`: khi chạy cục bộ (`!process.env.VERCEL`), server kết nối MongoDB trước rồi gọi `app.listen(PORT)`; khi chạy trên Vercel Serverless, `index.ts` xuất mặc định thực thể `app` và kết nối DB theo từng lượt gọi thông qua middleware `app.use('/api', ...)` sử dụng cơ chế cache `connectionPromise` trong `config/db.ts`.

---

### 4.3. Kiến trúc hệ thống và Thiết kế kiến trúc (System Architecture and Architecture Design)

#### 4.3.1. Góc nhìn logic (Logical view)

Từ góc nhìn logic, hệ thống C-Libary vận hành theo mô hình luồng xử lý khép kín từ trình duyệt người dùng đi qua các lớp bảo vệ API Gateway/Middleware tới 6 phân hệ nghiệp vụ lõi và tầng lưu trữ MongoDB. Ở góc nhìn này, toàn bộ tương tác người dùng được chuẩn hóa thành hai nhóm luồng:

- **Luồng trực tuyến (Live Mode)**: Trình duyệt SPA gửi yêu cầu RESTful JSON hoặc `multipart/form-data` tới `/api/v1/*`. Middleware đảm bảo kết nối DB (`connectDB`), giải mã cookie JWT (`authenticate`), kiểm tra vai trò (`authorize`) và hợp lệ hóa dữ liệu (`validate`/`uploadExcelSingle`) trước khi chuyển vào một trong 6 module nghiệp vụ. Mọi thay đổi trạng thái quan trọng đều đồng thời kích hoạt `auditService` (ghi nhật ký bất biến vào `auditevents`) và `notificationService` (tạo thông báo in-app vào `notifications`).
- **Luồng dữ liệu chéo giữa các Module**: Module `catalog` truy vấn chéo `LoanModel` (`OPEN_LOAN_STATUSES`) để tính `availableCopies` theo thời gian thực; module `loans` truy vấn `UserModel` (kiểm tra trạng thái `APPROVED` và `!isLocked`) và `BookModel` (kiểm tra `active` và `totalCopies`) trong cùng một giao dịch MongoDB; module `auth` truy vấn các tài khoản `PHT` đang hoạt động để gửi thông báo mỗi khi người mượn bị từ chối chỉnh sửa và gửi duyệt lại hồ sơ (`ACCOUNT_RESUBMITTED`).

```mermaid
flowchart LR
    subgraph ClientTier["Presentation Tier (React 18 SPA)"]
        Pages["Pages & AppShell (SCR-01..SCR-18)"]
        Store["StoreProvider & Mappers"]
        ApiClient["API Transport (lib/api.ts)"]
        Pages --> Store
        Store --> ApiClient
    end

    subgraph SecurityLayer["API Gateway & Middleware Chain"]
        CorsHelmet["helmet + cors + json + cookieParser"]
        DbGuard["Lazy connectDB Middleware"]
        AuthN["authenticate (JWT Cookie clib_session)"]
        AuthZ["authorize (RBAC: HSSV/CB/NV/GV/TT/PHT/AD)"]
        ZodMulter["validate (Zod) / uploadExcelSingle (Multer)"]
        CorsHelmet --> DbGuard --> AuthN --> AuthZ --> ZodMulter
    end

    subgraph DomainModules["6 Backend Domain Modules"]
        MAuth["auth (Register, Login, Profile Resubmit, Password)"]
        MAccounts["accounts (Review, Bulk-Review, Admin Users, Excel)"]
        MCatalog["catalog (Books CRUD, Availability, Excel)"]
        MLoans["loans (Borrow/Return Tx, Approve/Reject, Cancel)"]
        MNotify["notifications (In-App Bell & Read State)"]
        MAudit["audit (Immutable Admin Audit Trail)"]
    end

    subgraph DataTier["MongoDB Data Tier (Mongoose 9)"]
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

    MAuth -.->|"log & notify PHT"| MAudit
    MAuth -.-> MNotify
    MAccounts -.->|"insertMany"| MAudit
    MAccounts -.->|"insertMany"| MNotify
    MCatalog -.-> MAudit
    MLoans -.-> MAudit
    MLoans -.-> MNotify
```
*Hình 4.2: Góc nhìn logic toàn hệ thống C-Libary (Figure 4.2)*

---

#### 4.3.2. Kiến trúc phần mềm (Software Architecture)

##### 4.3.2.1. Kiến trúc Client (Client architecture)

###### 4.3.2.1.1. Tổng quan kiến trúc Client (Client architecture overview)

Ứng dụng Client (`frontend/src/`) được tổ chức thành các gói chuyên biệt nhằm bảo đảm khả năng tái sử dụng thành phần giao diện và kiểm soát nhất quán luồng dữ liệu một chiều từ `StoreProvider` xuống cây component React:

- **`main.tsx` và `App.tsx`**: Điểm khởi tạo ứng dụng, bọc `BrowserRouter`, `StoreProvider`, `ToastProvider`, cấu hình bảng định tuyến theo vai trò với `RequireRole` và hiển thị `DemoPanel` khi `APP_MODE === 'demo'`.
- **`pages/`**: Gồm 6 tệp trang theo nhóm vai trò nghiệp vụ: `auth.tsx` (`LoginPage`, `RegisterPage`), `borrower.tsx` (`BorrowerDashboard`, `LibraryPage`, `BorrowReturnPage`, `HistoryPage`), `librarian.tsx` (`LibrarianDashboard`, `BooksPage`, `BookCatalogSection`), `approvals.tsx` (`ApprovalsPage`, `MembersPage`), `admin.tsx` (`PhtDashboard`, `AdminDashboard`, `LogsPage`, `PermissionsPage`), và `profile.tsx` (`ProfilePage`).
- **`components/`**: Chứa khung ứng dụng chung `shell.tsx` (`AppShell`, `RequireRole`, `ToastProvider`, menu `NAV`, chuông thông báo), bộ điều khiển giao diện tái sử dụng `ui.tsx` (`Button`, `Badge`, `Card`, `Modal`, `Pagination`, `EmptyState`, v.v.), và hộp thoại nhập Excel dùng chung `ExcelImportDialog.tsx`.
- **`store/store.tsx`**: Trái tim quản lý trạng thái phía Client (`State`, `StoreProvider`, `useStore`), thực hiện nạp dữ liệu ban đầu (`refresh`), điều phối mọi hành động nghiệp vụ (đăng nhập, đăng ký, gửi duyệt lại hồ sơ, duyệt hàng loạt, mượn/trả, CRUD sách, nhập/xuất Excel, quản trị tài khoản), đồng thời cung cấp các hàm dẫn xuất thuần (`openCount`, `available`, `lateDays`, `isOverdue`, `isDueSoon`, `userHasOverdue`, `userOpenLoans`, `canBorrow`).
- **`lib/`**: Tập hợp các module tiện ích kỹ thuật không phụ thuộc React UI: `api.ts` (HTTP client & `APP_MODE`), `mappers.ts` (chuyển đổi DTO Backend sang kiểu Frontend `User`, `Book`, `Loan`, `Notification`, `LogEntry`), `excel.ts` (động cơ Excel phía trình duyệt cho chế độ Demo), `validation.ts` (kiểm tra CCCD 12 số, SĐT 10 số bắt đầu bằng 0, ảnh JPG/PNG, mật khẩu, lý do từ chối), `date.ts` (`todayISO`, `addDays`, `nextWorkday`, `diffDays`, `fmtDate`), và `text.ts` (`norm`).
- **`data/seed.ts` & `types.ts`**: Khai báo toàn bộ kiểu miền dữ liệu (`Role`, `BorrowerRole`, `AccountStatus`, `User`, `Book`, `Loan`, `LoanStatus`, `Notification`, `LogEntry`, `OPEN_LOAN_STATUSES`) và bộ dữ liệu mẫu phục vụ chế độ `demo`.

| Gói / Tệp nguồn (`frontend/src/`) | Vai trò kiến trúc | Thành phần tiêu biểu | Phụ thuộc chính |
| :--- | :--- | :--- | :--- |
| `App.tsx`, `main.tsx` | Application Entry & Router | `App`, `Home`, `AppShellWithDemo`, `DemoPanel`, `MembersPageRoute`, `BooksViewRoute` | `react-router-dom`, `store.tsx`, `components/shell.tsx`, `pages/*` |
| `pages/*` | Presentation Screens (`SCR-01`..`SCR-18`) | `LoginPage`, `RegisterPage`, `BorrowerDashboard`, `LibraryPage`, `BooksPage`, `ApprovalsPage`, `MembersPage`, `LogsPage`, `PermissionsPage`, `ProfilePage` | `store.tsx`, `components/ui.tsx`, `components/ExcelImportDialog.tsx`, `lib/validation.ts` |
| `components/*` | Shared UI & Navigation Shell | `AppShell`, `RequireRole`, `ToastProvider`, `ExcelImportDialog`, `ui.tsx` | `store.tsx`, `types.ts`, `lib/date.ts` |
| `store/store.tsx` | Centralized State & Dual-Mode Adapter | `StoreProvider`, `useStore`, `openCount`, `available`, `lateDays`, `isOverdue`, `canBorrow` | `lib/api.ts`, `lib/mappers.ts`, `lib/excel.ts`, `data/seed.ts` |
| `lib/*` | Transport, Mapping & Utilities | `api`, `ApiError`, `APP_MODE`, `mapUser`/`mapBook`/`mapLoan`, `exportBooksExcelDemo`, `validateCCCD` | `fetch` API, `read-excel-file`, `write-excel-file` |
| `types.ts`, `data/seed.ts` | Domain Types & Demo Fixtures | `Role`, `AccountStatus`, `LoanStatus`, `OPEN_LOAN_STATUSES`, `SEED_USERS`, `SEED_BOOKS` | Không phụ thuộc ngoài |

---

##### 4.3.2.2. Kiến trúc Application Server (Application server architecture)

###### 4.3.2.2.1. Tầng giao tiếp & phân lớp xử lý (Communication and processing layers)

Application Server (`backend/src/`) được thiết kế theo mô hình phân lớp nghiêm ngặt từ ngoài vào trong nhằm đảm bảo mọi yêu cầu HTTP đều đi qua đầy đủ các cổng kiểm tra bảo mật và toàn vẹn dữ liệu trước khi chạm tới cơ sở dữ liệu:

1. **Lớp tiếp nhận & bảo vệ HTTP (Top Tier & Security Middleware)**: Tiếp nhận kết nối qua Express 5, áp dụng `helmet()` để thiết lập các HTTP security headers, `cors()` giới hạn nguồn gốc (`CORS_ORIGIN` mặc định `http://localhost:5173`) với `credentials: true`, `express.json({ limit: '10mb' })` cho phép tải payload ảnh chân dung base64 khi đăng ký/gửi lại hồ sơ, `cookieParser()` để đọc cookie `clib_session`, và middleware kết nối cơ sở dữ liệu `/api` (`connectDB()`).
2. **Lớp định tuyến & kiểm soát truy cập (Routing, AuthN/AuthZ & Input Validation)**: Mỗi module khai báo bộ định tuyến `Router()` riêng gắn dưới tiền tố `/api/v1`. Tại đây các middleware theo yêu cầu tuyến được gắn tuần tự: `loginLimiter` (giới hạn tần suất đăng nhập), `authenticate` (giải mã JWT từ cookie `clib_session` hoặc header `Authorization: Bearer ...` và gán `req.user`), `authorize(...allowedRoles)` (kiểm tra RBAC), `validate(zodSchema)` (xác thực `body`, `query`, `params`), hoặc `uploadExcelSingle` (đọc tệp `.xlsx` vào bộ nhớ đệm).
3. **Lớp điều khiển (Controller Layer)**: Chuyển đổi ngữ cảnh HTTP (`req`, `res`, `next`) thành lời gọi Service, thiết lập cookie `clib_session` (`httpOnly: true`, `sameSite: 'lax'`, `secure` ở production, `maxAge: 7 ngày`) khi đăng nhập hoặc thiết lập header `Content-Type` và `Content-Disposition` khi xuất tệp Excel.
4. **Lớp dịch vụ nghiệp vụ (Business Service Layer)**: Thực thi quy tắc nghiệp vụ, quản lý giao dịch MongoDB (`mongoose.startSession()` + `session.withTransaction()`), ghi nhận nhật ký kiểm toán (`auditService`) và phát sinh thông báo (`notificationService`).
5. **Lớp truy cập dữ liệu & chuẩn hóa lỗi (Data ODM & Global Error Handler)**: Tương tác MongoDB qua Mongoose Models (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`). Mọi lỗi nghiệp vụ (`AppError` từ `Errors.*`) hoặc lỗi hệ thống chưa bắt đều đổ về `errorHandler` ở cuối chuỗi middleware để trả về JSON chuẩn kèm `correlationId`.

###### 4.3.2.2.2. Cấu trúc cơ bản của Application Server (Application server basic structure)

Tệp `backend/src/index.ts` đóng vai trò bộ lắp ráp trung tâm của Application Server:

- Nạp biến môi trường qua `dotenv.config()`.
- Gắn các middleware toàn cục (`helmet`, `cors`, `express.json`, `cookieParser`, `/api` lazy `connectDB`).
- Đăng ký hai endpoint hệ thống: `GET /api/health` (trả về trạng thái tiến trình và trạng thái kết nối Mongoose `readyState === 1`) và `GET /api/v1/openapi.json` (trả về đặc tả `openApiSpec`).
- Gắn lần lượt 6 router miền nghiệp vụ dưới tiền tố `/api/v1`: `authRouter`, `accountsRouter`, `catalogRouter`, `loansRouter`, `notificationRouter`, `auditRouter`.
- Gắn `errorHandler` làm middleware cuối cùng.
- Phân nhánh khởi chạy: nếu chạy trực tiếp ngoài Vercel (`!process.env.VERCEL`), thực hiện `connectDB()` rồi mở cổng `PORT` (mặc định `5000`) bằng `app.listen`; nếu chạy trên Vercel Serverless, xuất mặc định `export default app` để Vercel Runtime gọi trực tiếp hàm xử lý Express.

```mermaid
flowchart TD
    Req["HTTP Request (/api/*)"]
    GlobalMW["Global Middlewares (helmet -> cors -> express.json 10mb -> cookieParser)"]
    LazyDB["Lazy DB Middleware (/api -> connectDB with connectionPromise)"]
    SysRoutes["System Endpoints (GET /api/health, GET /api/v1/openapi.json)"]
    Routers["Domain Routers (/api/v1: auth, accounts, catalog, loans, notifications, audit)"]
    RouteMW["Route Middlewares (loginLimiter -> authenticate -> authorize -> validate / uploadExcelSingle)"]
    Controllers["Controllers (authController, accountsController, catalogController, loansController, notificationController, auditController)"]
    Services["Business Services (authService, accountsService, catalogService, loansService, notificationService, auditService)"]
    Shared["Shared Infrastructure (AppError/Errors, shared/excel.ts, getJwtSecret)"]
    Models["Mongoose ODM Layer (UserModel, BookModel, LoanModel, NotificationModel, AuditEventModel)"]
    Mongo[("MongoDB Cluster")]
    ErrHandler["Global errorHandler (AppError -> 4xx JSON + correlationId | Unknown -> 500)"]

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
*Hình 4.3: Cấu trúc phân lớp của Application Server (Figure 4.3)*

---

##### 4.3.2.3. Các dịch vụ chuyên trách và phụ trợ (Dedicated & Auxiliary Services)

Bên cạnh các luồng CRUD nghiệp vụ thông thường, hệ thống C-Libary tích hợp 4 dịch vụ chuyên trách và phụ trợ cắt ngang toàn hệ thống (Cross-Cutting & Auxiliary Services):

1. **Hệ thống ghi nhận Nhật ký kiểm toán (`auditService` -> `AuditEventModel`)**:
   - Mọi sự kiện thay đổi trạng thái quan trọng (đăng ký `USER_REGISTER`, gửi lại hồ sơ `ACCOUNT_RESUBMITTED`, duyệt/từ chối tài khoản `ACCOUNT_APPROVED`/`ACCOUNT_REJECTED`, đổi mật khẩu `PASSWORD_CHANGED`, thêm/sửa/xóa sách, tạo/duyệt/từ chối/hủy/trả phiếu mượn, nhập/xuất Excel, thao tác quản trị viên) đều được ghi vào collection `auditevents` thông qua `auditService.log(...)` hoặc `AuditEventModel.insertMany(...)` (khi duyệt hàng loạt).
   - Dữ liệu kiểm toán được thiết kế bất biến, chỉ cho phép Admin (`AD`) truy vấn đọc và phân trang con trỏ (`GET /api/v1/admin/audit-events`).
2. **Hệ thống Thông báo trong ứng dụng (`notificationService` -> `NotificationModel`)**:
   - Phục vụ chuông thông báo trên thanh `AppShell` cho mọi người dùng (`BR-27`..`BR-29`). Khi PHT/AD duyệt hoặc từ chối tài khoản, khi Thủ thư duyệt/từ chối mượn hoặc trả, hoặc khi người mượn bị từ chối gửi lại hồ sơ (`ACCOUNT_RESUBMITTED` gửi tới toàn bộ `PHT` không bị khóa), `notificationService.notify(...)` lưu thông báo kèm trường `targetResource` (`loans`, `approvals`, `account`, `history`, `books`, `none`) để điều hướng nhanh khi người dùng nhấp vào thông báo.
3. **Động cơ Nhập/Xuất Excel đa môi trường (`shared/excel.ts` & `uploadExcelSingle` phía Server; `lib/excel.ts` phía Client Demo)**:
   - Phía Server: `uploadExcelSingle` dùng `multer.memoryStorage()` giới hạn 10 MB và lọc định dạng `.xlsx`; `shared/excel.ts` dùng `ExcelJS` để tạo workbook được định dạng tiêu đề/kiểu dữ liệu (`numFmt: '@'` cho SĐT và CCCD tránh mất số 0 đầu) qua `buildWorkbookBuffer()`, và phân tích trang tính đầu tiên qua `parseFirstSheet()` kết hợp `normalizeHeader()` khử dấu tiếng Việt để khớp cột linh hoạt giữa tiếng Việt và tiếng Anh.
   - Phía Client (Demo Mode): `frontend/src/lib/excel.ts` sử dụng `read-excel-file/browser` và `write-excel-file/browser` để thực thi cùng quy tắc kiểm tra từng dòng (`ImportSummary`: `totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors`) trực tiếp trên trình duyệt.
4. **Bộ tính toán tồn kho khả dụng thời gian thực (`LoanModel.aggregate` trong `catalogService`)**:
   - Để ngăn ngừa sai lệch giữa số bản sách vật lý và số lượng đang lưu hành, `BookModel` chỉ lưu `totalCopies` (tổng số bản sở hữu), còn số lượng khả dụng (`availableCopies`) không lưu cứng mà được tính động mỗi lần truy vấn danh mục (`catalogService.listBooks`) thông qua `LoanModel.aggregate` lọc theo `bookId: { $in: bookIds }` và `status: { $in: OPEN_LOAN_STATUSES }` (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`), từ đó tính `availableCopies = Math.max(0, book.totalCopies - openCount)`.

| Dịch vụ phụ trợ | Thành phần thực thi (`Codebase`) | Cơ chế hoạt động & Ràng buộc chính | Điểm tích hợp |
| :--- | :--- | :--- | :--- |
| **Audit Trail Service** | `backend/src/modules/audit/audit.service.ts`, `audit.model.ts` | Ghi nhận `actorId`, `actorRole`, `action`, `targetType`, `targetId`, `reason`, `timestamp`; truy vấn chỉ đọc cho vai trò `AD` với cursor pagination | Gọi từ `authService`, `accountsService`, `catalogService`, `loansService` |
| **In-App Notification Service** | `backend/src/modules/notifications/notification.service.ts`, `notification.model.ts` | Tạo thông báo gắn `recipientId`, `type`, `message`, `targetResource`, `readAt`; hỗ trợ đánh dấu đã đọc từng mục hoặc tất cả (`id = 'all'`) | Gọi từ `authService` (gửi PHT khi resubmit), `accountsService`, `loansService` |
| **Server Excel I/O Engine** | `backend/src/shared/excel.ts`, `backend/src/middleware/upload.ts` | Multer `memoryStorage` (<= 10 MB, `.xlsx`); `ExcelJS` tạo `.xlsx` (`buildWorkbookBuffer`) và đọc sheet đầu (`parseFirstSheet`, `normalizeHeader`, `cellToString`) | `accountsRouter` (`/staff/accounts/export`, `/import`), `catalogRouter` (`/staff/books/export`, `/import`) |
| **Client Demo Excel Engine** | `frontend/src/lib/excel.ts` | Dùng `read-excel-file/browser` & `write-excel-file/browser` xử lý tệp `.xlsx` trực tiếp trên trình duyệt trong chế độ `APP_MODE === 'demo'` | `StoreProvider` (`exportBooksExcel`, `importBooksExcel`, `exportAccountsExcel`, `importAccountsExcel`) |
| **Real-Time Availability Aggregator** | `catalogService.listBooks` + `LoanModel.aggregate` | Đếm giao dịch mở (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`) theo `bookId`, tính `availableCopies = max(0, totalCopies - openLoans)` | `GET /api/v1/books`, `GET /api/v1/staff/books`, và kiểm tra `NO_COPIES_AVAILABLE` trong `loansService.createRequest` |

---

#### 4.3.3. Kiến trúc giao tiếp (Communication Architecture)

##### 4.3.3.1. Giao tiếp giữa Client và Application Server (Client and Application Server communication)

Mọi giao tiếp giữa trình duyệt SPA (`frontend`) và Application Server (`backend`) ở chế độ `live` đều sử dụng giao thức **HTTPS / RESTful JSON** (ngoại trừ endpoint nhập/xuất Excel dùng `multipart/form-data` và `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`). Tầng giao vận `frontend/src/lib/api.ts` luôn truyền tùy chọn `credentials: 'include'` trong `fetch()` để trình duyệt tự động gửi kèm cookie phiên `clib_session` (`HttpOnly`, `SameSite=Lax`, thời hạn 7 ngày) trên mọi yêu cầu đã đăng nhập.

###### 4.3.3.1.1. Giao tiếp HTTP GET (HTTP GET communication)

Các yêu cầu HTTP `GET` phục vụ tải hồ sơ phiên hiện tại (`/auth/me`), tra cứu danh mục sách (`/books`, `/staff/books`), danh sách hồ sơ tài khoản (`/staff/accounts`, `/admin/users`), danh sách phiếu mượn (`/loans/me`, `/staff/loans`), danh sách thông báo (`/notifications`), và nhật ký kiểm toán (`/admin/audit-events`). Các danh sách lớn hỗ trợ tham số phân trang con trỏ (`limit`, `cursor`) và lọc tìm kiếm (`search`, `status`).

Luồng xử lý một yêu cầu `GET` chuẩn diễn ra như sau:
1. Người dùng mở màn hình hoặc `StoreProvider.refresh()` kích hoạt `api.get(...)`.
2. `api.ts` gửi `GET /api/v1/...` kèm cookie `clib_session`.
3. Chuỗi middleware Express thực thi: `helmet` -> `cors` -> `connectDB()` -> `authenticate` (giải mã JWT từ `req.cookies.clib_session` gán vào `req.user`) -> `authorize(...roles)` (nếu là route nội bộ/quản trị).
4. Controller gọi Service truy vấn MongoDB (với `GET /books` và `GET /staff/books`, `catalogService.listBooks` chạy thêm `LoanModel.aggregate` để gắn trường `availableCopies` vào từng sách).
5. Server trả về JSON dạng `{ data, nextCursor? }` với mã `200 OK`. `mappers.ts` chuẩn hóa DTO sang cấu trúc hiển thị Frontend và cập nhật React State. Nếu phiên hết hạn hoặc thiếu quyền, `errorHandler` trả `401`/`403` và `api.ts` ném `ApiError` với thông điệp tiếng Việt.

```mermaid
sequenceDiagram
    actor U as "Nguoi dung"
    participant UI as "React Page / StoreProvider"
    participant API as "lib/api.ts (api.get)"
    participant MW as "Express Middlewares (connectDB, authenticate, authorize)"
    participant Ctrl as "Domain Controller"
    participant Svc as "Domain Service"
    participant DB as "MongoDB (Mongoose)"

    U->>UI: "Mo man hinh hoac tim kiem / phan trang"
    UI->>API: "api.get('/books?search=...&limit=50')"
    API->>MW: "GET /api/v1/books (Cookie: clib_session)"
    MW->>MW: "connectDB() -> jwt.verify(clib_session) -> check role"
    alt "Token khong hop le hoac thieu quyen"
        MW-->>API: "401 UNAUTHORIZED / 403 FORBIDDEN (JSON + correlationId)"
        API-->>UI: "throw ApiError -> Hien thi thong bao loi"
    else "Hop le"
        MW->>Ctrl: "Forward req (req.user = AuthPayload)"
        Ctrl->>Svc: "listBooks({ search, activeOnly, limit, cursor })"
        Svc->>DB: "BookModel.find(query).sort({_id: -1}).limit(limit+1)"
        DB-->>Svc: "Danh sach sach"
        Svc->>DB: "LoanModel.aggregate([$match OPEN_LOAN_STATUSES, $group])"
        DB-->>Svc: "So luong giao dich mo theo bookId"
        Svc-->>Ctrl: "{ data: booksWithAvailability, nextCursor }"
        Ctrl-->>API: "200 OK JSON { data, nextCursor }"
        API-->>UI: "Return DTO -> mapBook() -> Cap nhat React State"
        UI-->>U: "Hien thi danh muc & so ban kha dung"
    end
```
*Hình 4.4: Sơ đồ tuần tự giao tiếp HTTP GET giữa Client và Application Server (Figure 4.4)*

---

###### 4.3.3.1.2. Giao tiếp HTTP POST/PATCH (HTTP POST/PATCH communication)

Các yêu cầu HTTP `POST` và `PATCH` thực hiện các thao tác làm thay đổi trạng thái hệ thống như: đăng nhập (`POST /auth/login`), đăng ký (`POST /auth/register`), cập nhật và gửi lại hồ sơ bị từ chối (`PATCH /me/profile`), duyệt/từ chối hàng loạt tài khoản (`POST /staff/accounts/bulk-review`), tạo phiếu mượn (`POST /loans`), hoặc phê duyệt/từ chối mượn trả (`POST /staff/loans/:id/approve`, `reject`, `return/approve`, `return/reject`).

Luồng giao tiếp `POST`/`PATCH` có thêm tầng kiểm định đầu vào **Zod** (`validate(schema)`), giới hạn tần suất (như `loginLimiter` cho đăng nhập), kiểm soát giao dịch nguyên tử / khóa lạc quan (`LoanModel.version`) và ghi nhận nhật ký + thông báo đồng thời:

1. Component gọi hành động trên `StoreProvider` (ví dụ `createLoanRequest`, `bulkRejectAccounts`, `resubmitAccount`), truyền tải payload JSON thông qua `api.post(...)` hoặc `api.patch(...)`.
2. Trên Server, sau `connectDB()`, `authenticate` và `authorize`, middleware `validate(schema)` phân tích `req.body`, `req.query`, `req.params`. Nếu sai định dạng (ví dụ payload ảnh không phải JPG/PNG base64, thiếu trường bắt buộc), server trả ngay `400 VALIDATION_ERROR`.
3. Controller gọi Service thực thi quy tắc nghiệp vụ:
   - Với `POST /loans`, `loansService.createRequest` mở `mongoose.startSession()` và `session.withTransaction()` kiểm tra tài khoản hợp lệ (`BORROWER_INELIGIBLE`), giới hạn tối đa 2 phiếu mở (`LOAN_LIMIT_REACHED`), không có sách quá hạn (`OVERDUE_LOAN_BLOCKS_BORROWING`), không mượn trùng tựa sách (`DUPLICATE_OPEN_LOAN`), và còn bản khả dụng (`NO_COPIES_AVAILABLE`) trước khi tạo bản ghi `PENDING_BORROW`.
   - Với `POST /staff/accounts/bulk-review`, `accountsService.bulkReviewAccounts` kiểm tra lý do từ chối tối thiểu 10 ký tự, cập nhật đồng loạt các hồ sơ `PENDING` của người mượn bằng `UserModel.updateMany`, đồng thời ghi nhận hàng loạt qua `AuditEventModel.insertMany` và `NotificationModel.insertMany`.
   - Với `PATCH /me/profile`, `authService.updateProfile` chỉ cho phép người mượn có trạng thái `REJECTED` thay đổi ảnh chân dung (`avatarRef`), SĐT, CCCD và đặt lại `status = 'PENDING'` (`resubmit !== false`), đồng thời gửi thông báo `ACCOUNT_RESUBMITTED` tới các tài khoản `PHT`.
4. Nếu có xung đột nghiệp vụ, Service ném `AppError` (`409 Conflict`, `403 Forbidden`, `404 Not Found`); `errorHandler` gắn `correlationId` và trả JSON lỗi để `api.ts` ánh xạ qua `ERROR_MESSAGES_VI`. Nếu thành công, Server trả `200 OK` hoặc `201 Created`, Client cập nhật lại dữ liệu mới qua `refresh()` và hiển thị thông báo Toast.

```mermaid
sequenceDiagram
    actor U as "Nguoi dung (Borrower / PHT / TT)"
    participant UI as "React Component & StoreProvider"
    participant API as "lib/api.ts (api.post / api.patch)"
    participant MW as "Middlewares (authenticate, authorize, validate Zod)"
    participant Ctrl as "Controller"
    participant Svc as "Service (loansService / accountsService / authService)"
    participant DB as "MongoDB (Session / Models / Audit / Notify)"

    U->>UI: "Thuc hien thao tac (Muon sach / Bulk Reject / Gui duyet lai)"
    UI->>API: "api.post(path, payload) hoac api.patch(path, payload)"
    API->>MW: "HTTP POST/PATCH JSON (Cookie: clib_session)"
    MW->>MW: "Xac thuc JWT -> Kiem tra RBAC -> schema.safeParse()"
    alt "Loi xac thuc / phan quyen / Zod schema"
        MW-->>API: "400 / 401 / 403 JSON + correlationId"
        API-->>UI: "throw ApiError -> Toast loi tieng Viet"
    else "Du lieu dau vao hop le"
        MW->>Ctrl: "Chuyen tiep req da kiem dinh"
        Ctrl->>Svc: "Goi phuong thuc nghiep vu"
        Svc->>DB: "Thuc thi truy van / Transaction + cap nhat state"
        alt "Vi pham quy tac nghiep vu (BR-xx)"
            Svc-->>MW: "throw AppError (409 / 400 / 403)"
            MW-->>API: "Error JSON { code, message, correlationId }"
            API-->>UI: "throw ApiError -> ERROR_MESSAGES_VI[code]"
        else "Thanh cong"
            Svc->>DB: "Ghi AuditEventModel + NotificationModel"
            DB-->>Svc: "Xac nhan ghi thanh cong"
            Svc-->>Ctrl: "Ket qua da sanitize"
            Ctrl-->>API: "200 OK / 201 Created JSON { data }"
            API-->>UI: "Cap nhat state / refresh() & Toast thanh cong"
            UI-->>U: "Cap nhat giao dien"
        end
    end
```
*Hình 4.5: Sơ đồ tuần tự giao tiếp HTTP POST/PATCH và kiểm định nghiệp vụ (Figure 4.5)*

---

##### 4.3.3.2. Giao tiếp với dịch vụ phụ trợ, tệp Excel và Cơ sở dữ liệu (Auxiliary Services, Excel File I/O & Database Communication)

Giao tiếp giữa Application Server với MongoDB và dịch vụ xử lý tệp Excel có các đặc điểm kỹ thuật riêng biệt để tối ưu hiệu năng trong môi trường serverless và bảo đảm an toàn dữ liệu bảng tính:

1. **Quản lý kết nối MongoDB có bộ nhớ đệm (`backend/src/config/db.ts`)**:
   - Hàm `connectDB()` kiểm tra trạng thái `mongoose.connection.readyState === 1`; nếu đã kết nối thì trả về ngay mà không mở kết nối mới.
   - Khi chưa kết nối, biến toàn cục cấp module `connectionPromise` lưu giữ `Promise` của `mongoose.connect(uri)` nhằm gộp các yêu cầu đồng thời khởi động cùng lúc (cold start trên Vercel) vào chung một pool kết nối; nếu kết nối thất bại, `connectionPromise` được đặt lại `null` để cho phép thử lại ở yêu cầu kế tiếp.
2. **Giao tiếp Nhập Excel (`POST /api/v1/staff/books/import` và `POST /api/v1/staff/accounts/import`)**:
   - Client gửi `FormData` chứa tệp `.xlsx` qua `api.upload()` (không đặt thủ công `Content-Type: application/json` để trình duyệt tự sinh `multipart/form-data; boundary=...`).
   - Middleware `uploadExcelSingle` (`middleware/upload.ts`) dùng `multer.memoryStorage()` đọc trực tiếp luồng nhị phân vào RAM (`req.file.buffer`), giới hạn tối đa `10 MB` và kiểm tra phần mở rộng `.xlsx` hoặc MIME hợp lệ.
   - Service (`catalogService.importBooksExcel` / `accountsService.importAccountsExcel`) gọi `parseFirstSheet(req.file.buffer)` dùng `ExcelJS` để trích xuất dữ liệu, chuẩn hóa tiêu đề qua `normalizeHeader()`, kiểm tra hợp lệ từng dòng, ghi dữ liệu hợp lệ vào `BookModel`/`UserModel`, ghi nhật ký `AuditEventModel`, và trả về JSON tóm tắt `ImportSummary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors[]`).
3. **Giao tiếp Xuất Excel (`GET /api/v1/staff/books/export` và `GET /api/v1/staff/accounts/export`)**:
   - Service truy vấn dữ liệu hiện hành (hoặc tạo bảng mẫu khi `?template=true`), gọi `buildWorkbookBuffer()` (`shared/excel.ts`) sinh `Buffer` `.xlsx`, và Controller gửi nhị phân với header `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` cùng `Content-Disposition: attachment; filename="..."`.
   - Phía Client, `api.download()` đọc luồng trả về dưới dạng `Blob`, trích xuất tên tệp từ `Content-Disposition`, tạo đường dẫn tạm `URL.createObjectURL(blob)` và kích hoạt tải xuống tự động trên trình duyệt.

```mermaid
sequenceDiagram
    actor Staff as "Thu thu / PHT / Admin"
    participant FE as "ExcelImportDialog & lib/api.ts"
    participant Upload as "uploadExcelSingle (Multer memoryStorage)"
    participant Ctrl as "accountsController / catalogController"
    participant Svc as "accountsService / catalogService"
    participant Excel as "shared/excel.ts (ExcelJS)"
    participant DB as "config/db.ts -> MongoDB"

    Note over Staff,DB: "Luong 1: Nhap danh sach tu tep Excel (.xlsx)"
    Staff->>FE: "Chon tep .xlsx va xac nhan nhap"
    FE->>Upload: "POST /api/v1/staff/.../import (multipart/form-data)"
    Upload->>Upload: "Kiem tra MIME/.xlsx & kich thuoc <= 10MB -> req.file.buffer"
    Upload->>Ctrl: "Chuyen tiep req.file"
    Ctrl->>Svc: "importBooksExcel / importAccountsExcel(buffer, actor)"
    Svc->>Excel: "parseFirstSheet(buffer) + normalizeHeader()"
    Excel-->>Svc: "{ headers, rows }"
    Svc->>DB: "connectDB() -> Kiem tra trung & Insert/Update tung dong"
    DB-->>Svc: "Ket qua luu & AuditEventModel"
    Svc-->>Ctrl: "ImportSummary { totalRows, createdCount, updatedCount, skippedCount, errors }"
    Ctrl-->>FE: "200 OK JSON ImportSummary"
    FE-->>Staff: "Hien thi bao cao so dong thanh cong & chi tiet loi"

    Note over Staff,DB: "Luong 2: Xuat tep Excel / Tai bieu mau (.xlsx)"
    Staff->>FE: "Nhan Xuat Excel hoac Tai file mau"
    FE->>Ctrl: "GET /api/v1/staff/.../export?template=..."
    Ctrl->>Svc: "exportBooksExcel / exportAccountsExcel(options)"
    Svc->>DB: "Truy van danh sach (neu khong phai template)"
    DB-->>Svc: "Du lieu sach / tai khoan"
    Svc->>Excel: "buildWorkbookBuffer(sheetName, columns, rows)"
    Excel-->>Svc: "Buffer .xlsx"
    Svc-->>Ctrl: "Buffer + log AuditEvent"
    Ctrl-->>FE: "200 OK Binary (.xlsx) + Content-Disposition"
    FE->>FE: "res.blob() -> URL.createObjectURL() -> Auto download"
    FE-->>Staff: "Trinh duyet tai xuong tep .xlsx"
```
*Hình 4.6: Sơ đồ tuần tự giao tiếp dịch vụ phụ trợ, nhập/xuất tệp Excel và MongoDB (Figure 4.6)*

---

#### `4.3.4` Kiến trúc dữ liệu (Data Architecture)

Kiến trúc dữ liệu của hệ thống **Thư viện số C-Libary (C-Lib)** được thiết kế trên nền tảng cơ sở dữ liệu hướng tài liệu **MongoDB** thông qua **Mongoose ODM**, kết hợp giữa mô hình chuẩn hóa tham chiếu qua `ObjectId` và kỹ thuật phi chuẩn hóa có kiểm soát (*controlled denormalization*) cho các bản chụp lịch sử giao dịch. Toàn bộ dữ liệu vận hành, thông báo trong ứng dụng và nhật ký kiểm toán được tổ chức thành **5 collection cốt lõi**: `users`, `books`, `loans`, `notifications` và `auditevents`.

Các nguyên tắc thiết kế dữ liệu trọng tâm của C-Libary bao gồm:
1. **Bảo vệ dữ liệu định danh (PII Hashing & Sanitization)**: Số CCCD 12 chữ số (`BR-04`) không lưu dạng văn bản thuần trong MongoDB mà được băm một chiều bằng `SHA-256` (`hashCccd()`) lưu vào trường `cccdHash` có chỉ mục duy nhất (`unique`), đồng thời `passwordHash` (băm `bcryptjs` với cost factor `10`) và `cccdHash` luôn bị loại bỏ trước khi trả về tầng Controller/API.
2. **Lưu trữ ảnh chân dung nội tuyến (Inline Base64 Avatar Reference)**: Trường `avatarRef` trong `users` lưu trực tiếp chuỗi Data URL (`data:image/jpeg;base64,...` hoặc `data:image/png;base64,...`, tối đa payload 7.5 MB trên API tương ứng ảnh gốc ≤ 5 MB theo `BR-07`), cho phép triển khai đồng nhất trên môi trường serverless Vercel mà không phụ thuộc dịch vụ lưu trữ đối tượng bên ngoài.
3. **Bản chụp bất biến cho giao dịch mượn (`BR-32`)**: Collection `loans` lưu kèm `bookTitleSnapshot` và `bookLocationSnapshot` tại thời điểm gửi yêu cầu mượn (`createRequest`), đảm bảo lịch sử mượn/trả vẫn hiển thị đầy đủ tên sách và vị trí kệ ngay cả khi đầu sách được chỉnh sửa hoặc xóa mềm (`active: false`).
4. **Kiểm soát đồng thời lạc quan & giao dịch ACID (`BR-15`–`BR-20`, `BR-36`)**: Collection `loans` sử dụng trường `version` kết hợp lọc trạng thái tiên quyết trong `findOneAndUpdate` (ví dụ `{ _id: loanId, status: 'PENDING_BORROW' }`) để ngăn chặn xử lý trùng lặp, đồng thời `loansService.createRequest()` thực thi bên trong MongoDB Transaction (`session.withTransaction`) nhằm bảo đảm giới hạn 2 giao dịch mở/người và tồn kho khả dụng không âm dưới tải đồng thời.

##### `4.3.4.1` Biểu đồ lớp Thực thể – Quan hệ (Entity Relationship Class diagram)

**Hình 4.7 (Figure 4.7)** trình bày biểu đồ lớp thực thể miền (*Domain Entity Class Diagram*) của C-Libary, thể hiện thuộc tính, kiểu dữ liệu, các kiểu liệt kê (`Role`, `AccountStatus`, `BookType`, `LoanStatus`, `NotificationTarget`) và bội số quan hệ giữa 5 thực thể cốt lõi.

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

    User "1" --> "0..*" Loan : "borrows (borrowerId)"
    User "0..1" --> "0..*" Loan : "approves or rejects (TT)"
    Book "0..1" --> "0..*" Loan : "referenced by (bookId)"
    User "1" --> "0..*" Notification : "receives (recipientId)"
    User "0..1" --> "0..*" AuditEvent : "triggers (actorId)"
```

*Hình 4.7: Biểu đồ lớp Thực thể – Quan hệ miền nghiệp vụ C-Libary (`User`, `Book`, `Loan`, `Notification`, `AuditEvent`).*

Các mối quan hệ chính trong Hình 4.7:
- **`User` ↔ `Loan`**: Một người mượn (`HSSV`, `CB`, `NV`, `GV`) có thể sở hữu `0..*` phiếu mượn thông qua `borrowerId`, nhưng tại một thời điểm chỉ tối đa 2 phiếu ở trạng thái mở (`OPEN_LOAN_STATUSES`: `PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`) theo `BR-15`. Ngoài ra, các trường `approvedBy`, `rejectedBy`, `returnApprovedBy`, `returnRejectedBy` tham chiếu tới `User` có vai trò Thủ thư (`TT`).
- **`Book` ↔ `Loan`**: Một đầu sách có thể xuất hiện trong `0..*` giao dịch mượn qua `bookId` (có thể `null` trong cấu trúc schema). Nhờ `bookTitleSnapshot` và `bookLocationSnapshot`, lịch sử giao dịch độc lập với việc sửa/xóa đầu sách (`BR-32`).
- **`User` ↔ `Notification`**: Mỗi thông báo in-app gắn với duy nhất 1 người nhận (`recipientId`) và điều hướng người dùng tới tài nguyên đích qua `targetResource` (`loans`, `approvals`, `account`, `history`, `books`, `none`).
- **`User` ↔ `AuditEvent`**: Mọi hành động nhạy cảm (đăng ký, duyệt/từ chối hàng loạt, gửi duyệt lại hồ sơ, tạo/sửa/xóa sách, nhập/xuất Excel, mượn/trả, thao tác Admin) đều sinh bản ghi bất biến gắn `actorId` (hoặc `null` nếu tác nhân `SYSTEM`) và `actorRole`.

---

### `4.4` Thiết kế hệ thống (System Design)

Mục `4.4` đặc tả chi tiết thiết kế lưu trữ dữ liệu tác nghiệp (`4.4.1`) và mô hình truy vấn báo cáo, tổng hợp tồn kho theo thời gian thực cùng nhật ký kiểm toán (`4.4.2`) của hệ thống C-Libary trên MongoDB.

#### `4.4.1` Thiết kế Cơ sở dữ liệu (Database Design)

##### `4.4.1.1` Thiết kế cơ sở dữ liệu tác nghiệp (Operational database design)

Cơ sở dữ liệu tác nghiệp của C-Libary phục vụ trực tiếp các nghiệp vụ đọc/ghi có tính nhất quán cao: đăng ký và phê duyệt thành viên (`BR-01`–`BR-14`), quản lý danh mục đầu sách (`BR-28`–`BR-32`) và vòng đời giao dịch mượn/trả (`BR-15`–`BR-27`). Trong MongoDB, Mongoose tự động ánh xạ tên model sang tên collection dạng chữ thường số nhiều (`User` → `users`, `Book` → `books`, `Loan` → `loans`, `Notification` → `notifications`, `AuditEvent` → `auditevents`).

###### `4.4.1.1.1` Sơ đồ quan hệ (Relation Diagram)

**Hình 4.8 (Figure 4.8)** mô tả sơ đồ thực thể – quan hệ mức vật lý (MongoDB Collections) cho cơ sở dữ liệu tác nghiệp và các collection liên kết trong cùng cụm MongoDB.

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

*Hình 4.8: Sơ đồ quan hệ Cơ sở dữ liệu tác nghiệp MongoDB của hệ thống C-Libary.*

###### `4.4.1.1.2` Thiết kế chi tiết bảng / collection (Table detailed design)

###### `4.4.1.1.2.1` Chú thích (Note)

Các bảng đặc tả collection trong mục `4.4.1.1.2` và `4.4.2.3` sử dụng quy ước ký hiệu chuẩn hóa như sau:

| Ký hiệu trường (Field Notation) | Ý nghĩa trong MongoDB / Mongoose Schema |
| :--- | :--- |
| ***`tên_trường`*** (In đậm nghiêng) | Khóa chính (Primary Key `_id` kiểu `ObjectId`, tự động tạo và đánh chỉ mục duy nhất bởi MongoDB) |
| **`tên_trường`** (In đậm) | Trường có ràng buộc duy nhất (`unique: true`) hoặc có chỉ mục (`index: true` / compound index) |
| `tên_trường` (Chữ thường) | Trường dữ liệu chuẩn (Standard field) không đánh chỉ mục riêng |

###### `4.4.1.1.2.2` Bảng `users` (`UserModel` — `backend/src/modules/accounts/user.model.ts`)

Collection `users` lưu trữ toàn bộ tài khoản người mượn (`HSSV`, `CB`, `NV`, `GV`) và nhân sự nội bộ (`TT`, `PHT`, `AD`), hỗ trợ quy trình duyệt/từ chối hàng loạt của PHT (`BR-11`, `BR-12`), lưu lý do từ chối (`rejectReason`) và cho phép người mượn bị từ chối cập nhật ảnh chân dung (`avatarRef`) để gửi duyệt lại (`BR-14`).

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | No | `ObjectId()` (Auto-generated PK) |
| **`legacyId`** | `String` | Yes | `undefined` (Sparse index) |
| `name` | `String` | No | `N/A` (`required: true, trim: true`) |
| **`phone`** | `String` | No | `N/A` (`required: true, unique: true, trim: true`, 10 số theo `BR-05`) |
| **`cccdHash`** | `String` | No | `N/A` (`required: true, unique: true`, SHA-256 hex 64 ký tự từ CCCD 12 số `BR-04`) |
| `passwordHash` | `String` | No | `N/A` (`required: true`, bcryptjs hash) |
| `role` | `String` (`Enum: 'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD'`) | No | `N/A` (`required: true`) |
| **`status`** | `String` (`Enum: 'PENDING' \| 'APPROVED' \| 'REJECTED'`) | No | `'PENDING'` (`index: true`) |
| **`isLocked`** | `Boolean` | No | `false` (`index: true`) |
| `className` | `String` | Yes | `undefined` (`trim: true`, bắt buộc với `HSSV` theo `BR-02`) |
| `birthYear` | `Number` | Yes | `undefined` (bắt buộc 4 chữ số với `HSSV` theo `BR-02`) |
| `department` | `String` | Yes | `undefined` (`trim: true`, bắt buộc với `CB`/`NV`/`GV` theo `BR-03`) |
| `avatarRef` | `String` | Yes | `null` (Data URL `data:image/jpeg\|png;base64,...`, `BR-07` & `BR-14`) |
| `rejectReason` | `String` | Yes | `undefined` (`trim: true`, tối thiểu 10 ký tự khi từ chối `BR-12`, xóa khi gửi lại `BR-14`) |
| `consentAt` | `Date` | No | `() => new Date()` (`required: true`) |
| `mustChangePassword` | `Boolean` | No | `false` (`true` khi Admin tạo mới hoặc reset mật khẩu, hoặc nhập Excel không kèm mật khẩu) |
| `createdAt` | `Date` | No | `Date.now()` (`timestamps: true`) |
| `updatedAt` | `Date` | No | `Date.now()` (`timestamps: true`) |

*Chỉ mục (Indexes) trên `users`*:
- `_id_`: Unique Primary Index.
- `phone_1`: Unique Index.
- `cccdHash_1`: Unique Index.
- `legacyId_1`: Sparse Index (hỗ trợ đối chiếu ID cũ khi nhập Excel).
- `status_1`: Single-field Index (tối ưu truy vấn hàng đợi duyệt của PHT).
- `isLocked_1`: Single-field Index (tối ưu lọc tài khoản hoạt động / gửi thông báo tới PHT).

###### `4.4.1.1.2.3` Bảng `books` (`BookModel` — `backend/src/modules/catalog/book.model.ts`)

Collection `books` lưu trữ danh mục đầu sách chuẩn hóa của thư viện theo mô hình `code`, `column`, `title`, `type`, `totalCopies`, `note`, `active` (`BR-28`–`BR-32`), phục vụ tra cứu, quản lý kho và nhập/xuất Excel.

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | No | `ObjectId()` (Auto-generated PK) |
| **`legacyId`** | `String` | Yes | `undefined` (Sparse index) |
| **`code`** | `String` | No | `N/A` (`required: true, trim: true, index: true`, duy nhất trên tập `active: true`) |
| **`column`** | `String` | No | `N/A` (`required: true, trim: true, index: true`, mã cột/kệ sách) |
| **`title`** | `String` | No | `N/A` (`required: true, trim: true, index: true`, tên đầu sách) |
| **`type`** | `String` (`Enum: 'TEXTBOOK' \| 'REFERENCE' \| 'NOVEL' \| 'OTHER'`) | No | `N/A` (`required: true, index: true`) |
| `location` | `String` | No | `''` (`trim: true`, đồng bộ với `column` để tương thích ngược) |
| `totalCopies` | `Number` | No | `N/A` (`required: true, min: 0`, không được nhỏ hơn số giao dịch mở `BR-30`) |
| `note` | `String` | No | `''` (`trim: true`, ghi chú đầu sách) |
| **`active`** | `Boolean` | No | `true` (`index: true`, đặt `false` khi xóa đầu sách không còn giao dịch mở `BR-32`) |
| `createdAt` | `Date` | No | `Date.now()` (`timestamps: true`) |
| `updatedAt` | `Date` | No | `Date.now()` (`timestamps: true`) |

*Chỉ mục (Indexes) trên `books`*:
- `_id_`: Unique Primary Index.
- `legacyId_1`: Sparse Index.
- `code_1`, `column_1`, `title_1`, `type_1`, `active_1`: Single-field Indexes phục vụ tìm kiếm regex đa trường trong `catalogService.listBooks()` và kiểm tra trùng mã sách đang hoạt động.

###### `4.4.1.1.2.4` Bảng `loans` (`LoanModel` — `backend/src/modules/loans/loan.model.ts`)

Collection `loans` theo dõi toàn bộ vòng đời một giao dịch mượn/trả sách gồm 6 trạng thái (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, `RETURNED`, `BORROW_REJECTED`, `CANCELLED`), trong đó 3 trạng thái đầu tạo thành hằng số `OPEN_LOAN_STATUSES` dùng để tính giữ chỗ và số lượng khả dụng (`BR-19`).

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | No | `ObjectId()` (Auto-generated PK) |
| **`legacyId`** | `String` | Yes | `undefined` (Sparse index) |
| **`borrowerId`** | `ObjectId` (Ref `User`) | No | `N/A` (`required: true`, thành phần đầu của compound index `{ borrowerId: 1, status: 1 }`) |
| **`bookId`** | `ObjectId` (Ref `Book`) | Yes | `null` (thành phần đầu của compound index `{ bookId: 1, status: 1 }`) |
| `bookTitleSnapshot` | `String` | No | `N/A` (`required: true`, bản chụp tên sách theo `BR-32`) |
| `bookLocationSnapshot` | `String` | No | `N/A` (`required: true`, bản chụp cột/vị trí kệ theo `BR-32`) |
| **`status`** | `String` (`Enum: 'PENDING_BORROW' \| 'BORROWED' \| 'PENDING_RETURN' \| 'RETURNED' \| 'BORROW_REJECTED' \| 'CANCELLED'`) | No | `'PENDING_BORROW'` (`required: true`, tham gia 3 compound indexes) |
| **`requestedAt`** | `Date` | No | `() => new Date()` (`required: true`, thành phần của compound index `{ status: 1, requestedAt: -1 }`) |
| `borrowedAt` | `Date` | Yes | `null` (được gán khi Thủ thư gọi `approveBorrow`) |
| `dueAt` | `Date` | Yes | `null` (`computeDueDate(now)`: +7 ngày và tự dời Thứ 7/CN sang Thứ 2, `BR-17`) |
| `returnRequestedAt` | `Date` | Yes | `null` (được gán khi người mượn gọi `requestReturn`) |
| `returnedAt` | `Date` | Yes | `null` (được gán khi Thủ thư gọi `approveReturn`, `BR-23`) |
| `approvedBy` | `ObjectId` (Ref `User`) | Yes | `undefined` (ID Thủ thư duyệt mượn) |
| `rejectedBy` | `ObjectId` (Ref `User`) | Yes | `undefined` (ID Thủ thư từ chối mượn) |
| `returnApprovedBy` | `ObjectId` (Ref `User`) | Yes | `undefined` (ID Thủ thư duyệt trả) |
| `returnRejectedBy` | `ObjectId` (Ref `User`) | Yes | `undefined` (ID Thủ thư từ chối trả) |
| `rejectReason` | `String` | Yes | `undefined` (lý do từ chối mượn) |
| `returnRejectReason` | `String` | Yes | `undefined` (lý do từ chối trả) |
| `version` | `Number` | No | `0` (`required: true`, tăng `$inc: { version: 1 }` sau mỗi chuyển trạng thái) |
| `createdAt` | `Date` | No | `Date.now()` (`timestamps: true`) |
| `updatedAt` | `Date` | No | `Date.now()` (`timestamps: true`) |

*Chỉ mục (Indexes) trên `loans`*:
- `{ borrowerId: 1, status: 1 }`: Tối ưu kiểm tra giới hạn 2 giao dịch mở (`BR-15`), kiểm tra quá hạn (`BR-21`), kiểm tra mượn trùng đầu sách (`BR-16`) và tải lịch sử của người mượn.
- `{ status: 1, requestedAt: -1 }`: Tối ưu hàng đợi phê duyệt mượn/trả của Thủ thư (`listForStaff`).
- `{ bookId: 1, status: 1 }`: Tối ưu **Aggregation Pipeline** tính `openLoans` và `availableCopies` cho danh mục sách (`catalogService.listBooks`, `catalogService.exportBooksExcel`) và kiểm tra ràng buộc `BR-30`, `BR-32`.

---

#### `4.4.2` Thiết kế Dữ liệu Phân tích, Báo cáo & Kiểm toán (Analytical, Reporting & Audit Database Design)

Thay vì tách một hệ thống kho dữ liệu phân tích riêng biệt, C-Libary thực hiện phân tích, báo cáo Dashboard và kiểm toán **trực tiếp theo thời gian thực (real-time analytical projections)** bằng **MongoDB Aggregation Pipeline**, truy vấn phân trang con trỏ (*cursor-based pagination*), cùng hai collection chuyên biệt là `notifications` và `auditevents`. Thiết kế này bảo đảm số liệu tồn kho khả dụng (`availableCopies`), danh sách hồ sơ chờ duyệt, cảnh báo trả trễ và nhật ký hành động (`BR-35`) luôn đồng bộ tức thì với giao dịch tác nghiệp mà không có độ trễ ETL.

##### `4.4.2.1` Sơ đồ quan hệ báo cáo & kiểm toán (Relation diagram)

**Hình 4.9 (Figure 4.9)** minh họa mối liên kết giữa các collection tác nghiệp (`users`, `books`, `loans`), các collection hỗ trợ thông báo/kiểm toán (`notifications`, `auditevents`) và các tập kết quả dẫn xuất phục vụ Dashboard, Excel Export và trang Kiểm toán.

```mermaid
erDiagram
    books ||--o{ BookAvailabilityProjection : "projects real-time stock"
    loans }o--|| BookAvailabilityProjection : "aggregates OPEN_LOAN_STATUSES"
    users ||--o{ notifications : "receives alerts"
    users |o--o{ auditevents : "actorId logs action"
    books |o--o{ auditevents : "targetType Book"
    loans |o--o{ auditevents : "targetType Loan"
    users |o--o{ BulkReviewResult : "bulk-review batch"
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

*Hình 4.9: Sơ đồ quan hệ Dữ liệu báo cáo, thông báo, kiểm toán và các cấu trúc tổng hợp thời gian thực.*

##### `4.4.2.2` Đặc tả truy vấn tổng hợp và báo cáo (Query / Aggregation specifications)

Các bảng đặc tả dưới đây trình bày chi tiết các truy vấn và đường ống tổng hợp (*Aggregation Pipeline*) trọng yếu đang vận hành trong `accountsService`, `auditService`, `catalogService` và `loansService`, cũng như các phép chiếu thống kê trên giao diện Dashboard theo vai trò (`BR-33`).

###### `4.4.2.2.1` Truy vấn thống kê dành cho PHT và Admin

**1. Truy vấn danh sách & thống kê phân bố tài khoản theo trạng thái và vai trò (`accountsService.listForReview` & Dashboard PHT/Admin)**

| Thành phần | Đặc tả chi tiết |
| :--- | :--- |
| **Parameter** | `status?: AccountStatus` (`PENDING` \| `APPROVED` \| `REJECTED`), `limit: number = 50` (tối đa `500`), `cursor?: string` (`ObjectId` của bản ghi cuối trang trước) |
| **Result description** | Truy vấn danh sách tài khoản (đã loại bỏ `passwordHash` và `cccdHash`) theo thứ tự mới nhất (`createdAt: -1, _id: -1`) hoặc tổng hợp số lượng tài khoản theo `status`, `role` và `isLocked` cho Dashboard PHT (`UC-03`, `UC-11`) và Admin (`UC-16`). |
| **Query** | `// 1a. Truy vấn phân trang con trỏ trong accountsService.listForReview:`<br/>`UserModel.find(status ? { status, _id: { $lt: cursor } } : {}).select('-passwordHash -cccdHash').sort({ createdAt: -1, _id: -1 }).limit(limit + 1).lean()`<br/><br/>`// 1b. Aggregation tổng hợp phân bố theo status/role/isLocked (Dashboard PHT/AD):`<br/>`UserModel.aggregate([{ $group: { _id: { role: '$role', status: '$status', isLocked: '$isLocked' }, total: { $sum: 1 } } }, { $sort: { '_id.status': 1, '_id.role': 1 } }])` |
| **Example Result** | Xem bảng kết quả mẫu bên dưới (dữ liệu từ `scripts/seed.ts`): |

| `_id.role` | `_id.status` | `_id.isLocked` | `total` |
| :--- | :--- | :--- | :--- |
| `AD` | `APPROVED` | `false` | `1` |
| `PHT` | `APPROVED` | `false` | `1` |
| `TT` | `APPROVED` | `false` | `1` |
| `HSSV` | `APPROVED` | `false` | `1` |
| `GV` | `APPROVED` | `false` | `1` |
| `CB` | `PENDING` | `false` | `1` |
| `NV` | `REJECTED` | `false` | `1` |

**2. Truy vấn nhật ký hành động bất biến dành cho Admin (`auditService.list` — `UC-15`, `BR-35`)**

| Thành phần | Đặc tả chi tiết |
| :--- | :--- |
| **Parameter** | `limit: number = 50` (API giới hạn tối đa `100`), `cursor?: string` (`_id` cuối của trang trước) |
| **Result description** | Trả về danh sách sự kiện kiểm toán sắp xếp giảm dần theo thời gian thực thi (`timestamp: -1, _id: -1`) kèm `nextCursor` để tải tiếp không bị trùng bản ghi khi có log mới chèn vào. |
| **Query** | `AuditEventModel.find(cursor ? { _id: { $lt: cursor } } : {}).sort({ timestamp: -1, _id: -1 }).limit(limit + 1).lean()` |
| **Example Result** | Xem bảng kết quả mẫu bên dưới: |

| `_id` | `actorRole` | `action` | `targetType` | `targetId` | `reason` | `timestamp` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `67a1...02` | `AD` | `DEV_SEED` | `System` | `seed` | `null` | `2026-12-05T09:00:00.000Z` |
| `67a1...01` | `PHT` | `ACCOUNT_REJECTED` | `User` | `67a0...99` | `Ảnh thẻ CCCD bị mờ, vui lòng cập nhật lại.` | `2026-12-02T09:00:00.000Z` |

###### `4.4.2.2.2` Truy vấn vận hành & tồn kho dành cho Thủ thư và Người mượn

**1. Đường ống tổng hợp số bản đang mở và bản khả dụng theo đầu sách (`catalogService.listBooks` & `catalogService.exportBooksExcel` — `BR-18`, `BR-19`)**

| Thành phần | Đặc tả chi tiết |
| :--- | :--- |
| **Parameter** | `search?: string` (regex không phân biệt hoa/thường trên `title`, `code`, `column`, `location`, `note`), `activeOnly?: boolean`, `limit: number = 50`, `cursor?: string` |
| **Result description** | Lấy danh sách đầu sách từ `BookModel`, sau đó chạy `LoanModel.aggregate` nhóm theo `bookId` chỉ tính các giao dịch có `status` thuộc `OPEN_LOAN_STATUSES` (`['PENDING_BORROW', 'BORROWED', 'PENDING_RETURN']`) để tính `availableCopies = Math.max(0, b.totalCopies - openLoans)`. |
| **Query** | `LoanModel.aggregate([ { $match: { bookId: { $in: bookIds }, status: { $in: ['PENDING_BORROW', 'BORROWED', 'PENDING_RETURN'] } } }, { $group: { _id: '$bookId', count: { $sum: 1 } } } ])` |
| **Example Result** | Xem bảng kết quả mẫu khi đối chiếu với dữ liệu `scripts/seed.ts`: |

| `code` | `column` | `title` | `totalCopies` | `openLoans` (Aggregate) | `availableCopies` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GT-001` | `Cột A1` | `Giải tích 12` | `5` | `1` (`l-1`: `PENDING_BORROW`) | `4` |
| `TK-001` | `Cột B2` | `Lập trình TypeScript hiện đại` | `3` | `1` (`l-2`: `PENDING_BORROW`) | `2` |
| `GT-002` | `Cột B1` | `Cấu trúc dữ liệu và giải thuật` | `4` | `1` (`l-3`: `BORROWED`) | `3` |
| `TT-001` | `Cột C3` | `Nhà giả kim` | `2` | `1` (`l-4`: `PENDING_RETURN`) | `1` |
| `TK-002` | `Cột B4` | `Thiết kế hệ thống phân tán` | `2` | `0` (`l-5`: `RETURNED` không tính mở) | `2` |

**2. Truy vấn theo dõi giao dịch theo trạng thái & phát hiện phiếu mượn quá hạn (`loansService.listForStaff` & `loansService.createRequest` — `BR-21`, `BR-25`, `BR-26`)**

| Thành phần | Đặc tả chi tiết |
| :--- | :--- |
| **Parameter** | `status?: LoanStatus`, `limit: number = 50`, `cursor?: string`; đối với kiểm tra quá hạn sử dụng mốc thời gian `now = new Date()`. |
| **Result description** | Truy vấn danh sách giao dịch mượn/trả phục vụ hàng đợi Thủ thư hoặc kiểm tra điều kiện chặn mượn mới khi người mượn có giao dịch `BORROWED` với `dueAt < now` (`OVERDUE_LOAN_BLOCKS_BORROWING`). |
| **Query** | `// 2a. Hàng đợi giao dịch cho Thủ thư (loansService.listForStaff):`<br/>`LoanModel.find(status ? { status, _id: { $lt: cursor } } : {}).sort({ requestedAt: -1, _id: -1 }).limit(limit + 1).lean()`<br/><br/>`// 2b. Kiểm tra giao dịch quá hạn đang mở (BR-21, BR-25):`<br/>`LoanModel.find({ status: { $in: ['BORROWED', 'PENDING_RETURN'] }, dueAt: { $lt: new Date() } }).sort({ dueAt: 1 }).lean()` |
| **Example Result** | Xem bảng kết quả mẫu bên dưới: |

| `legacyId` | `bookTitleSnapshot` | `status` | `borrowedAt` | `dueAt` | `Trạng thái quá hạn (BR-25)` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `l-3` | `Cấu trúc dữ liệu và giải thuật` | `BORROWED` | `T - 3 ngày` | `T + 4 ngày` | Đúng hạn (`dueAt >= now`) |
| `l-4` | `Nhà giả kim` | `PENDING_RETURN` | `T - 10 ngày` | `T - 2 ngày` | Quá hạn trả 2 ngày (`dueAt < now`) |

---

##### `4.4.2.3` Thiết kế chi tiết các collection hỗ trợ báo cáo, thông báo & kiểm toán (Table detailed design)

###### `4.4.2.3.1` Bảng `notifications` (`NotificationModel` — `backend/src/modules/notifications/notification.model.ts`)

Collection `notifications` lưu trữ thông báo trong ứng dụng (`BR-13`) gửi đến từng người dùng khi có sự kiện duyệt/từ chối tài khoản, gửi lại hồ sơ bị từ chối hoặc duyệt/từ chối mượn/trả sách.

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | No | `ObjectId()` (Auto-generated PK) |
| **`legacyId`** | `String` | Yes | `undefined` (Sparse index) |
| **`recipientId`** | `ObjectId` (Ref `User`) | No | `N/A` (`required: true`, thành phần đầu của compound index `{ recipientId: 1, createdAt: -1 }`) |
| `type` | `String` | No | `N/A` (`required: true`, ví dụ `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, `ACCOUNT_RESUBMITTED`, `LOAN_APPROVED`, `LOAN_REJECTED`, `LOAN_RETURN_APPROVED`, `LOAN_RETURN_REJECTED`) |
| `message` | `String` | No | `N/A` (`required: true`, nội dung hiển thị tiếng Việt, kèm lý do khi bị từ chối theo `BR-13`) |
| `targetResource` | `String` (`Enum: 'loans' \| 'approvals' \| 'account' \| 'history' \| 'books' \| 'none'`) | No | `'none'` (điều hướng ngữ cảnh khi nhấp vào thông báo) |
| `readAt` | `Date` | Yes | `null` (cập nhật thành `new Date()` qua `notificationService.markRead()`) |
| **`createdAt`** | `Date` | No | `Date.now()` (`timestamps: true`, tham gia index `{ recipientId: 1, createdAt: -1 }`) |
| `updatedAt` | `Date` | No | `Date.now()` (`timestamps: true`) |

###### `4.4.2.3.2` Bảng `auditevents` (`AuditEventModel` — `backend/src/modules/audit/audit.model.ts`)

Collection `auditevents` là nhật ký kiểm toán chỉ chèn (*append-only*), ghi nhận đầy đủ 5 yếu tố theo `BR-35`: ai (`actorId`, `actorRole`), hành động (`action`), đối tượng (`targetType`, `targetId`), thời điểm (`timestamp`) và lý do (`reason`).

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | No | `ObjectId()` (Auto-generated PK) |
| **`actorId`** | `ObjectId` (Ref `User`) | Yes | `null` (tham gia compound index `{ actorId: 1, timestamp: -1 }`) |
| `actorRole` | `String` (`Enum: 'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD' \| 'SYSTEM'`) | No | `N/A` (`required: true`) |
| `action` | `String` | No | `N/A` (`required: true`, ví dụ `USER_REGISTER`, `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, `ACCOUNT_RESUBMITTED`, `BOOK_CREATED`, `BOOKS_IMPORTED`, `ACCOUNTS_IMPORTED`, `LOAN_REQUESTED`, `LOAN_APPROVED`, `ADMIN_CREATE_USER`) |
| **`targetType`** | `String` | No | `N/A` (`required: true`, ví dụ `'User'`, `'Book'`, `'Loan'`, `'System'`; tham gia index `{ targetType: 1, targetId: 1 }`) |
| **`targetId`** | `String` | No | `N/A` (`required: true`, ID đối tượng hoặc chuỗi tổng hợp như `total:15`, `count:20`) |
| **`timestamp`** | `Date` | No | `() => new Date()` (`required: true`, index `{ timestamp: -1 }`) |
| `reason` | `String` | Yes | `undefined` (lý do từ chối hoặc tóm tắt kết quả nhập Excel) |
| `correlationId` | `String` | Yes | `undefined` (mã định danh truy vết yêu cầu HTTP nếu có) |

###### `4.4.2.3.3` Cấu trúc dữ liệu dẫn xuất / tổng hợp (Derived Reporting & Summary Schemas)

Các cấu trúc sau không lưu thành collection riêng mà được tính toán động bởi tầng Service để trả về cho Client trong các nghiệp vụ tồn kho, nhập Excel hàng loạt (`shared/excel.ts`) và duyệt/từ chối tài khoản hàng loạt (`accountsService.bulkReviewAccounts`).

**1. `BookAvailabilityProjection` (DTO trả về từ `catalogService.listBooks`)**

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| ***`_id`*** | `ObjectId` | No | Sao chép từ `BookModel._id` |
| `code` | `String` | No | `b.code \|\| b.legacyId \|\| String(b._id).slice(-6).toUpperCase()` |
| `column` | `String` | No | `b.column \|\| b.location \|\| ''` |
| `title` | `String` | No | Sao chép từ `BookModel.title` |
| `type` | `BookType` | No | Sao chép từ `BookModel.type` |
| `totalCopies` | `Number` | No | Sao chép từ `BookModel.totalCopies` |
| `availableCopies` | `Number` | No | `Math.max(0, b.totalCopies - openLoans)` (tính từ `LoanModel.aggregate`) |
| `note` | `String` | No | `b.note ?? ''` |
| `active` | `Boolean` | No | `true` / `false` |

**2. `ImportSummary` & `ImportRowError` (DTO trả về từ `importBooksExcel` và `importAccountsExcel`)**

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| `totalRows` | `Number` | No | Tổng số dòng dữ liệu đọc được từ sheet đầu tiên của `.xlsx` |
| `createdCount` | `Number` | No | `0` (số bản ghi tạo mới thành công) |
| `updatedCount` | `Number` | No | `0` (số bản ghi khớp ID/`code`/`phone`/`cccdHash` được cập nhật) |
| `skippedCount` | `Number` | No | `0` (số dòng bỏ qua do vi phạm định dạng, `BR-04`, `BR-05`, `BR-30`, v.v.) |
| `errors` | `Array<ImportRowError>` | No | `[]` (mỗi phần tử gồm `{ row: Number, message: String }`) |

**3. `BulkReviewResult` (DTO trả về từ `accountsService.bulkReviewAccounts`)**

| Column | Type | Is Nullable? | Default |
| :--- | :--- | :--- | :--- |
| `updatedCount` | `Number` | No | Số tài khoản khớp điều kiện (`status: 'PENDING'` và `role` thuộc `HSSV \| CB \| NV \| GV`) đã cập nhật |
| `skippedCount` | `Number` | No | `uniqueIds.length - matchedIds.length` (số ID không hợp lệ hoặc không còn ở trạng thái `PENDING`) |
| `updatedIds` | `Array<String>` | No | `[]` (danh sách `String(_id)` các tài khoản đã được duyệt/từ chối thành công) |

---

### `4.5` Các kịch bản vận hành (Operational Scenarios)

#### `4.5.1` Vận hành phía Client (Client Operation)

##### `4.5.1.1` Kịch bản gửi yêu cầu HTTP GET / POST / PATCH

Phía Client sử dụng kiến trúc **Single-Page Application (React 18 + Vite)** với trung tâm điều phối trạng thái tại `StoreProvider` (`frontend/src/store/store.tsx`) và lớp giao vận chuẩn hóa `api` (`frontend/src/lib/api.ts`). Mọi yêu cầu tới Backend đều tự động đính kèm cookie JWT `clib_session` (`credentials: 'include'`), chuyển đổi dữ liệu thô (`Backend*Dto`) sang mô hình hiển thị tiếng Việt qua `mappers.ts`, và kích hoạt đồng bộ lại dữ liệu (`loadForUser(meUser)`) sau mỗi thao tác ghi thành công qua `runMutation()`.

```mermaid
sequenceDiagram
    actor User as "Người dùng (Browser)"
    participant View as "React Page Component"
    participant Store as "StoreProvider (store.tsx)"
    participant API as "api Client (api.ts)"
    participant Mapper as "DTO Mappers (mappers.ts)"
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
    API-->>Store: "DTO Arrays"
    Store->>Mapper: "mapBook / mapLoan / mapNotification / mapAudit"
    Mapper-->>Store: "Normalized State"
    Store-->>View: "Cập nhật State & Render giao diện"

    Note over View,Server: "Luồng 2: Gửi thao tác ghi (HTTP POST / PATCH)"
    User->>View: "Nhấn Mượn sách / Duyệt / Lưu chỉnh sửa"
    View->>Store: "Gọi action (vd: createLoanRequest / approveLoan)"
    Store->>Store: "Kiểm tra busyRef.current chống bấm trùng"
    Store->>API: "api.post('/loans', { bookId }) hoặc api.patch(...)"
    API->>Server: "POST /api/v1/loans (JSON + Cookie)"
    alt "Thành công (2xx)"
        Server-->>API: "201 Created / 200 OK { data }"
        API-->>Store: "Success Response"
        Store->>Store: "loadForUser(meUser) đồng bộ State mới nhất"
        Store-->>View: "return { ok: true } -> Toast thông báo thành công"
    else "Lỗi nghiệp vụ / xác thực (4xx / 5xx)"
        Server-->>API: "4xx/5xx { error: { code, message, correlationId } }"
        API->>API: "Ánh xạ ERROR_MESSAGES_VI[code] -> throw ApiError"
        API-->>Store: "Catch ApiError -> toErrorMessage(err)"
        Store-->>View: "return { ok: false, error } -> Hiển thị banner lỗi"
    end
```

*Hình 4.10: Sơ đồ tuần tự kịch bản gửi yêu cầu HTTP GET / POST / PATCH phía Client (Figure 4.10).*

##### `4.5.1.2` Kịch bản nghiệp vụ đặc thù Client (Excel Import/Export & Gửi lại hồ sơ bị từ chối)

Kịch bản dưới đây mô tả hai luồng nghiệp vụ đặc thù ở phía Client:
1. **Nhập/Xuất Excel qua `ExcelImportDialog`** (`frontend/src/components/ExcelImportDialog.tsx`): Tự động phân nhánh theo `APP_MODE` (`'live'` gọi `api.download`/`api.upload` với `multipart/form-data`, còn `'demo'` xử lý trực tiếp trên trình duyệt bằng `read-excel-file` và `write-excel-file` trong `lib/excel.ts` và lưu `localStorage`), sau đó hiển thị bảng tóm tắt `ImportSummary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors[]`).
2. **Người mượn bị từ chối cập nhật ảnh chân dung & gửi duyệt lại (`BR-14`)**: Người mượn có trạng thái `REJECTED` (`Bị từ chối`) mở trang Hồ sơ (`ProfilePage`), chọn ảnh chân dung JPG/PNG mới (kiểm tra kích thước ≤ 5 MB qua `validateImage()` và đọc Base64 qua `readAsDataURL()`), chỉnh sửa SĐT/CCCD/Lớp/Khoa nếu cần, rồi gọi `resubmitAccount()` gửi `PATCH /api/v1/me/profile` kèm `resubmit: true`.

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
        API-->>Dialog: "Trigger Blob download -> Toast OK"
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
        ExcelClient-->>Store: "Cập nhật state + logs + localStorage -> summary"
    end
    Store-->>Dialog: "Hiển thị createdCount, updatedCount, skippedCount, errors[]"

    Note over Actor,Server: "Kịch bản B: Người mượn bị từ chối gửi lại hồ sơ (BR-14)"
    Actor->>Dialog: "Chọn ảnh JPG/PNG mới trên ProfilePage"
    Dialog->>Valid: "validateImage(file) && readAsDataURL(file)"
    Valid-->>Dialog: "Base64 Data URL (<= 5 MB)"
    Actor->>Dialog: "Cập nhật thông tin và nhấn Gửi duyệt lại"
    Dialog->>Store: "resubmitAccount(userId, { avatar, phone, cccd, ... })"
    Store->>API: "api.patch('/me/profile', { avatarRef, ..., resubmit: true })"
    API->>Server: "PATCH /api/v1/me/profile"
    Server-->>API: "200 OK { data: User (status='PENDING', rejectReason=null) }"
    API-->>Store: "setMeUser(updatedUser) & loadForUser(updatedUser)"
    Store-->>Dialog: "Hiển thị trạng thái Chờ duyệt và thông báo tới PHT"
```

*Hình 4.11: Sơ đồ tuần tự kịch bản nghiệp vụ Excel Import/Export và gửi duyệt lại hồ sơ bị từ chối phía Client (Figure 4.11).*

##### `4.5.1.3` Biểu đồ hoạt động quy trình nghiệp vụ đầu cuối (End-to-End Business Process Activity Diagram)

**Biểu đồ hoạt động phân làn (Swimlane Activity Diagram)** dưới đây mô tả trọn vẹn chuỗi nghiệp vụ liên thông giữa **Người mượn (`HSSV`/`CB`/`NV`/`GV`)**, **Phó hiệu trưởng (`PHT`)**, **Thủ thư (`TT`)** và **Hệ thống C-Libary** từ lúc đăng ký tài khoản, PHT duyệt hoặc từ chối hàng loạt (*Mass Decline*), người mượn sửa hồ sơ gửi lại, tới quy trình mượn/trả sách và hoàn trả tồn kho khả dụng.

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

    subgraph SG_SYS["Hệ thống C-Libary (Validation, Stock & Audit)"]
        S_PENDING["Lưu User status = PENDING và thông báo PHT"]
        S_CHK{"Kiểm tra BR-10, BR-15..BR-21"}
        S_HOLD["Tạo Loan PENDING_BORROW (giữ chỗ khả dụng BR-19)"]
        S_NOTIFY_REJ["Ghi AuditEvent + Thông báo lý do từ chối (BR-13)"]
        S_ACTIVATE["Chuyển BORROWED, tính dueAt, ghi Audit"]
        S_RELEASE["Chuyển RETURNED / BORROW_REJECTED / CANCELLED, hoàn khả dụng"]
    end

    subgraph SG_PHT["Phó hiệu trưởng (PHT)"]
        P_QUEUE["Xem danh sách hồ sơ PENDING (BR-11)"]
        P_DEC{"Duyệt đơn lẻ hay Từ chối hàng loạt (bulk-review)?"}
        P_APP["Phê duyệt tài khoản (APPROVED)"]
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

*Hình 4.12: Biểu đồ hoạt động quy trình nghiệp vụ đầu cuối (End-to-End Swimlane Activity Diagram, Figure 4.12).*

Song song với luồng hoạt động tổng thể trên, **Biểu đồ trạng thái (`stateDiagram-v2`)** dưới đây đặc tả chính xác máy trạng thái 6 pha của thực thể `Loan` (`loan.model.ts` & `loans.service.ts`):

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

*Hình 4.13: Biểu đồ chuyển đổi trạng thái của thực thể `Loan` (State Machine, Figure 4.13).*

---

#### `4.5.2` Vận hành phía Server (Server Operation)

##### `4.5.2.1` Kịch bản xử lý yêu cầu HTTP GET

Mọi yêu cầu `HTTP GET` tới `/api/v1/*` đều đi qua chuỗi middleware bảo mật và hạ tầng trong `backend/src/index.ts` gồm `helmet()`, `cors({ credentials: true })`, `cookieParser()`, middleware kết nối MongoDB lười (`connectDB()`), xác thực JWT (`authenticate`), phân quyền vai trò (`authorize(...)`), sau đó tới Controller, Service và Mongoose ODM. Nếu phát sinh lỗi (`AppError` hoặc lỗi hệ thống), middleware cuối cùng `errorHandler` sẽ chuẩn hóa phản hồi JSON kèm `correlationId`.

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

*Hình 4.14: Sơ đồ tuần tự kịch bản xử lý yêu cầu HTTP GET phía Application Server (Figure 4.14).*

##### `4.5.2.2` Kịch bản xử lý yêu cầu HTTP POST / PATCH (Giao dịch nguyên tử & Kiểm toán)

Kịch bản phía Server cho các yêu cầu ghi (`POST`/`PATCH`) tập trung vào hai luồng trọng yếu đòi hỏi tính toàn vẹn dữ liệu và kiểm toán cao:
1. **Tạo yêu cầu mượn sách (`POST /api/v1/loans`)**: Sử dụng `validate(createLoanSchema)` bằng Zod, mở `mongoose.startSession()` và `session.withTransaction(...)` để kiểm tra nguyên tử các quy tắc `BR-15` (tối đa 2 giao dịch mở), `BR-21` (không có sách quá hạn), `BR-16` (không mượn trùng đầu sách), `BR-18` (tồn kho khả dụng ≥ 1), tạo `Loan` kèm snapshot sách (`BR-32`), và ghi `AuditEventModel`.
2. **PHT từ chối / duyệt hàng loạt (`POST /api/v1/staff/accounts/bulk-review`)**: Kiểm tra quyền `authorize('PHT', 'AD')`, xác thực độ dài lý do từ chối ≥ 10 ký tự (`BR-12`), lọc các hồ sơ `PENDING` thuộc nhóm người mượn, cập nhật hàng loạt bằng `UserModel.updateMany()`, chèn nhật ký kiểm toán hàng loạt bằng `AuditEventModel.insertMany()` và gửi thông báo hàng loạt kèm lý do bằng `NotificationModel.insertMany()` (`BR-13`, `BR-35`).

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
        Svc-->>Ctrl: "Abort Tx -> throw Errors.conflict(...)"
        Ctrl-->>Client: "409 Conflict { error: { code, message, correlationId } }"
    else "Hợp lệ"
        Svc->>Mongo: "LoanModel.create([{ borrowerId, bookId, snapshots, status:'PENDING_BORROW' }], { session })"
        Svc->>AuditNotif: "auditService.log({ action: 'LOAN_REQUESTED', targetType: 'Loan' })"
        Svc-->>Ctrl: "createdLoan"
        Ctrl-->>Client: "201 Created { data: createdLoan }"
    end

    Note over Client,AuditNotif: "Luồng B: POST /api/v1/staff/accounts/bulk-review (PHT Mass Decline)"
    Client->>Route: "POST /api/v1/staff/accounts/bulk-review { userIds, decision: 'REJECT', reason }"
    Route->>Ctrl: "authorize('PHT','AD') + validate(bulkReviewSchema) -> bulkReview"
    Ctrl->>Svc: "accountsService.bulkReviewAccounts(userIds, 'REJECT', reason, actorId, actorRole)"
    Svc->>Svc: "Kiểm tra cleanReason.length >= 10 (BR-12)"
    Svc->>Mongo: "UserModel.find({ _id: {$in: validObjectIds}, status:'PENDING', role: {$in: BORROWER_ROLES} })"
    Svc->>Mongo: "UserModel.updateMany({ _id: {$in: matchedIds} }, { $set: { status:'REJECTED', rejectReason } })"
    Svc->>AuditNotif: "AuditEventModel.insertMany(...) & NotificationModel.insertMany(...)"
    Svc-->>Ctrl: "{ updatedCount, skippedCount, updatedIds }"
    Ctrl-->>Client: "200 OK { data: BulkReviewResult }"
```

*Hình 4.15: Sơ đồ tuần tự kịch bản xử lý yêu cầu HTTP POST / PATCH – Giao dịch nguyên tử & Kiểm toán (Figure 4.15).*

---

## 4.6 Thiết kế chi tiết (Detailed Design)

Phần 4.6 trình bày đặc tả thiết kế chi tiết ở mức gói (package), lớp/module (class/module), thành phần giao diện (UI component) và hợp đồng phương thức (method contract) cho cả hai phía **Client (Frontend React + TypeScript SPA)** tại mục `4.6.1` và **Application Server (Backend Express 5 + TypeScript)** tại mục `4.6.2`. Mọi cấu trúc dữ liệu, chữ ký hàm, luồng xử lý chế độ kép (`APP_MODE = 'live' | 'demo'`) và quy tắc kiểm tra hợp lệ đều ánh xạ trực tiếp từ mã nguồn thực tế trong `frontend/src/` và `backend/src/`, bảo đảm tính nhất quán với các kịch bản vận hành ở mục `4.5` và ràng buộc nghiệp vụ `BR-01`–`BR-37` của tài liệu `BRS-CLIB-001`.

### 4.6.1 Thiết kế phía Client (Client Design)

Ứng dụng phía Client của C-Libary được xây dựng dưới dạng Single Page Application (SPA) bằng **React 18**, **TypeScript**, **React Router (`HashRouter`)** và **Vite**. Kiến trúc mã nguồn trong thư mục `frontend/src/` được tổ chức tách biệt rõ ràng giữa tầng trình bày (`pages/`, `components/`), tầng quản lý trạng thái tập trung (`store/`), tầng tiện ích giao vận và nghiệp vụ thuần (`lib/`), tầng dữ liệu mẫu Demo (`data/`), và tầng định nghĩa kiểu miền (`types.ts`).

#### 4.6.1.1 Sơ đồ gói phía Client (Client Package Diagram)

Sơ đồ dưới đây mô tả cấu trúc các gói trong `frontend/src/` và quan hệ phụ thuộc (`dependency`) một chiều từ điểm khởi chạy (`main.tsx`, `App.tsx`) xuống các tầng giao diện, trạng thái, thư viện tiện ích và định nghĩa kiểu:

```mermaid
flowchart TD
  Main["main.tsx (Entrypoint & HashRouter)"] --> App["App.tsx (Routes, Home, DemoPanel)"]
  Main --> Store["store/ (store.tsx - StoreProvider & Selectors)"]

  App --> Pages["pages/ (Views & Role Dashboards)"]
  App --> Components["components/ (AppShell, UI Kit, ExcelImportDialog)"]
  App --> Store
  App --> LibApi["lib/api.ts (APP_MODE & HTTP Client)"]
  App --> DataSeed["data/seed.ts (SEED_USERS, SEED_BOOKS, SEED_LOANS)"]
  App --> Types["types.ts (Domain Models & Role Constants)"]

  Pages --> Components
  Pages --> Store
  Pages --> LibUtils["lib/ (validation.ts, date.ts, text.ts)"]
  Pages --> Types

  Components --> Store
  Components --> LibExcel["lib/excel.ts (Excel Demo Engine & ImportSummary)"]
  Components --> LibDate["lib/date.ts (fmtDate, fmtDateTime)"]
  Components --> Types

  Store --> LibApi
  Store --> LibMappers["lib/mappers.ts (DTO <-> Domain Mappers)"]
  Store --> LibExcel
  Store --> LibDate
  Store --> DataSeed
  Store --> Types

  LibExcel --> LibVal["lib/validation.ts (BR-04..BR-07, MIN_REASON)"]
  LibExcel --> DataSeed
  LibExcel --> Types

  LibMappers --> Types
```

*Hình 4.16: Sơ đồ gói kiến trúc phía Client (`frontend/src/`, Figure 4.16).*

**Bảng tóm tắt vai trò các gói phía Client:**

| Gói / Tệp | Đường dẫn thực tế | Trách nhiệm chính |
| :--- | :--- | :--- |
| Điểm khởi chạy & Định tuyến | `frontend/src/main.tsx`, `frontend/src/App.tsx` | Khởi tạo `HashRouter`, bọc `StoreProvider` và `ToastProvider`, khai báo toàn bộ route theo vai trò qua `RequireRole`, điều phối `Home` và hiển thị `DemoPanel` khi `APP_MODE === 'demo'`. |
| Định nghĩa kiểu miền | `frontend/src/types.ts` | Khai báo các kiểu `Role`, `BorrowerRole`, `AccountStatus`, `User`, `Book`, `BookInput`, `LoanStatus`, `Loan`, `Notification`, `LogEntry` và các hằng `ROLE_LABEL`, `BORROWER_ROLES`, `OPEN_LOAN_STATUSES`. |
| Trạng thái tập trung | `frontend/src/store/store.tsx` | Cung cấp `StoreProvider` và hook `useStore()`, giữ `State` toàn cục, chống gọi đồng thời (`busyRef`), chuyển nhánh tự động giữa Live API và Demo `localStorage` (`clib_demo_state`), cùng các selector nghiệp vụ (`available`, `openCount`, `lateDays`, `canBorrow`). |
| Trang nghiệp vụ | `frontend/src/pages/` (`auth.tsx`, `profile.tsx`, `borrower.tsx`, `librarian.tsx`, `approvals.tsx`, `admin.tsx`) | Hiện thực các màn hình `SCR-01`..`SCR-42`: đăng nhập, đăng ký, hồ sơ cá nhân & gửi duyệt lại, Dashboard theo 4 nhóm vai trò, thư viện sách cố định cột (`BookCatalogSection`), mượn/trả, phê duyệt và quản trị tài khoản/nhật ký. |
| Thành phần dùng chung | `frontend/src/components/` (`shell.tsx`, `ui.tsx`, `ExcelImportDialog.tsx`) | Cung cấp `AppShell` (Sidebar, Topbar, Chuông thông báo), `RequireRole`, `ToastProvider`, bộ UI nguyên tử (`Button`, `PasswordInput`, `Badge`, `Dialog`, `Tabs`, `Field`, `ReasonInput`, `Pager`, `PageHeader`, `Kpi`) và hộp thoại nhập Excel `ExcelImportDialog`. |
| Thư viện giao vận & tiện ích | `frontend/src/lib/` (`api.ts`, `mappers.ts`, `excel.ts`, `validation.ts`, `date.ts`, `text.ts`) | Đóng gói `fetch` với `credentials: 'include'`, chuẩn hóa thông báo lỗi tiếng Việt (`ERROR_MESSAGES_VI`), ánh xạ DTO Backend sang kiểu Frontend, xử lý đọc/ghi `.xlsx` phía client ở chế độ Demo, kiểm tra quy tắc `BR-04`–`BR-07`/`BR-12`, xử lý ngày giờ Việt Nam (`UTC+7`) và tìm kiếm không dấu. |
| Dữ liệu khởi tạo Demo | `frontend/src/data/seed.ts` | Cung cấp `SEED_PASSWORD`, `SEED_USERS`, `SEED_BOOKS`, `SEED_LOANS`, `SEED_NOTIFICATIONS`, `SEED_LOGS` cho chế độ Demo và đăng nhập nhanh trên `LoginPage`. |

---

#### 4.6.1.2 Sơ đồ lớp và chi tiết phương thức phía Client (Client Class Diagram and Detail Design)

Do đặc thù React Function Components kết hợp TypeScript modules, mỗi màn hình, component tái sử dụng, module tiện ích và ngữ cảnh `StoreProvider` được mô hình hóa như một lớp/module logic với các thuộc tính trạng thái (state/props) và phương thức xử lý (handlers/selectors/actions). Thiết kế chi tiết được chia thành 4 nhóm nghiệp vụ từ `4.6.1.2.1` đến `4.6.1.2.4`.

---

##### 4.6.1.2.1 Nhóm Xác thực, Đăng ký & Gửi duyệt lại hồ sơ (Authentication, Registration & Profile Resubmission)

###### 4.6.1.2.1.1 Tổng quan (Overview)

Nhóm này đảm nhiệm luồng xác thực người dùng bằng CCCD và mật khẩu (`BR-08`), tự đăng ký 4 vai trò người mượn (`BR-01`–`BR-07`), xem thông tin cá nhân, đổi mật khẩu và chỉnh sửa hồ sơ kèm thay thế ảnh chân dung để gửi duyệt lại khi tài khoản ở trạng thái `'Bị từ chối'` (`BR-14`).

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

  LoginPage --> AuthLayout : wraps
  RegisterPage --> AuthLayout : wraps
  LoginPage --> StoreAuthSlice : calls login
  LoginPage --> ValidationModule : calls validateCCCD
  RegisterPage --> StoreAuthSlice : calls registerAccount
  RegisterPage --> ValidationModule : validates inputs and image
  ProfilePage *-- PasswordForm : renders
  ProfilePage *-- ResubmitForm : renders when REJECTED
  PasswordForm --> StoreAuthSlice : calls changePassword
  PasswordForm --> ValidationModule : calls validatePassword
  ResubmitForm --> StoreAuthSlice : calls resubmitAccount
  ResubmitForm --> ValidationModule : calls validateImage and readAsDataURL
```

*Hình 4.17: Sơ đồ lớp nhóm Xác thực, Đăng ký & Gửi duyệt lại hồ sơ phía Client (Figure 4.17).*

###### 4.6.1.2.1.2 Chi tiết lớp và phương thức (Class Detail & Method Detail)

###### `StoreProvider.login()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `login(cccd: string, password: string): Promise<Result>` |
| **Description** | Xác thực đăng nhập theo `BR-08`. Trong chế độ `'demo'`, tìm tài khoản trong `state.users` khớp `cccd` hoặc `phone` và `password`; từ chối nếu trạng thái là `'Bị khóa'`. Trong chế độ `'live'`, gọi `POST /api/v1/auth/login` với payload `{ identifier: cccd, password }`, ánh xạ `BackendUserDto` qua `mapUser()`, cập nhật `meUser` và gọi `loadForUser(user)` để tải dữ liệu phiên theo vai trò. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`cccd` \| `string` \| Số CCCD (12 chữ số) hoặc SĐT định danh đăng nhập.<br>`password` \| `string` \| Mật khẩu dạng plain text gửi qua HTTPS (`POST /auth/login`). |
| **Return** | `Promise<Result>` (`{ ok: true } \| { ok: false; error: string }`): trả về thành công hoặc thông báo lỗi tiếng Việt (bao gồm lỗi khóa tạm do `TOO_MANY_REQUESTS` theo `BR-09`). |

###### `StoreProvider.logout()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `logout(): Promise<void>` |
| **Description** | Đăng xuất phiên hiện tại. Ở chế độ `'demo'`, xóa `meUser` và đặt `sessionUserId = null` (đồng bộ vào `localStorage`). Ở chế độ `'live'`, gọi `POST /api/v1/auth/logout` để xóa HTTP-only cookie `clib_session`, sau đó luôn đặt `meUser = null` và gọi `loadForUser(null)` trong khối `finally` để làm sạch toàn bộ dữ liệu bộ nhớ đệm. |
| **Parameter** | `N/A` |
| **Return** | `Promise<void>`: hoàn tất quá trình dọn dẹp phiên. |

###### `StoreProvider.registerAccount()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `registerAccount(data: Omit<User, 'id' \| 'status' \| 'createdAt' \| 'consentAt' \| 'avatar' \| 'password'> & { password: string; avatar: string \| null }): Promise<Result & { id?: string }>` |
| **Description** | Tạo hồ sơ đăng ký mới cho 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`) theo `BR-01`–`BR-07`, `BR-10`. Ở chế độ `'demo'`, kiểm tra trùng `phone` hoặc `cccd`, tạo `User` với trạng thái `'Chờ duyệt'` và phát thông báo `target: 'approvals'` cho tất cả tài khoản `PHT`. Ở chế độ `'live'`, gửi `POST /api/v1/auth/register` kèm `department: data.dept` và `avatarRef: data.avatar` (Data URL). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`data` \| `RegisterAccountPayload` \| Đối tượng chứa `name`, `phone`, `cccd`, `password`, `role`, `className?`, `birthYear?`, `dept?`, `avatar`. |
| **Return** | `Promise<Result & { id?: string }>`: trả về `{ ok: true, id }` khi tạo hồ sơ thành công hoặc `{ ok: false, error }` khi trùng CCCD/SĐT hoặc lỗi xác thực. |

###### `StoreProvider.resubmitAccount()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `resubmitAccount(userId: string, patch: Partial<Pick<User, 'avatar' \| 'className' \| 'dept' \| 'birthYear' \| 'phone' \| 'cccd'>>): Promise<Result>` |
| **Description** | Thực hiện quy tắc `BR-14` cho phép người mượn bị từ chối chỉnh sửa hồ sơ (bao gồm **thay thế ảnh chân dung mới** hoặc giữ ảnh cũ, cập nhật SĐT, CCCD, Lớp/Năm sinh hoặc Khoa/Đơn vị) và gửi duyệt lại. Ở chế độ `'demo'`, kiểm tra tài khoản đang có `status === 'Bị từ chối'`, kiểm tra trùng `phone`/`cccd`, chuyển `status` về `'Chờ duyệt'`, xóa `rejectReason`, tạo thông báo cho PHT và ghi nhật ký `'Gửi duyệt lại hồ sơ'`. Ở chế độ `'live'`, kiểm soát khóa đồng thời `busyRef`, gọi `PATCH /api/v1/me/profile` với `{ avatarRef: patch.avatar, phone: patch.phone, ...(patch.cccd ? { cccd: patch.cccd } : {}), className: patch.className, department: patch.dept, birthYear: patch.birthYear, resubmit: true }`, cập nhật `meUser` bằng `mapUser(res.data)` và tải lại dữ liệu qua `loadForUser(updatedUser)`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`userId` \| `string` \| Mã định danh tài khoản người mượn đang bị từ chối.<br>`patch` \| `Partial<Pick<User, 'avatar' \| 'className' \| 'dept' \| 'birthYear' \| 'phone' \| 'cccd'>>` \| Tập trường cần cập nhật; từ `ResubmitForm` truyền `avatar: avatar ?? me.avatar` để hỗ trợ thay thế ảnh chân dung mới hoặc giữ nguyên ảnh hiện có. |
| **Return** | `Promise<Result>`: `{ ok: true }` khi hồ sơ chuyển lại `'Chờ duyệt'`, hoặc `{ ok: false, error }` nếu trạng thái không hợp lệ hoặc trùng SĐT/CCCD. |

###### `StoreProvider.changePassword()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `changePassword(oldPw: string, newPw: string): Promise<Result>` |
| **Description** | Đổi mật khẩu của người dùng hiện tại thông qua `runMutation`. Gửi `PATCH /api/v1/me/password` với `{ currentPassword: oldPw, newPassword: newPw }`, sau đó đồng bộ lại trạng thái phiên qua `loadForUser(meUser)`. Được sử dụng tại `PasswordForm` trong `ProfilePage` cho người mượn, Thủ thư (`TT`) và Phó hiệu trưởng (`PHT`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`oldPw` \| `string` \| Mật khẩu hiện tại của người dùng.<br>`newPw` \| `string` \| Mật khẩu mới thỏa mãn `validatePassword` (`BR-06`). |
| **Return** | `Promise<Result>`: kết quả đổi mật khẩu (`{ ok: true }` hoặc thông báo lỗi mật khẩu cũ không đúng). |

###### `ValidationModule.validateCCCD()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `validateCCCD(s: string): string \| null` |
| **Description** | Kiểm tra định dạng số CCCD gồm đúng 12 chữ số theo `BR-04` (`/^\d{12}$/`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `string` \| Chuỗi số CCCD cần kiểm tra. |
| **Return** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về `'Số CCCD gồm đúng 12 chữ số (BR-04)'`. |

###### `ValidationModule.validatePhone()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `validatePhone(s: string): string \| null` |
| **Description** | Kiểm tra số điện thoại gồm đúng 10 chữ số và bắt đầu bằng `'0'` theo `BR-05` (`/^0\d{9}$/`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `string` \| Chuỗi SĐT cần kiểm tra. |
| **Return** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về `'SĐT gồm 10 chữ số, bắt đầu bằng 0 (BR-05)'`. |

###### `ValidationModule.validatePassword()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `validatePassword(s: string): string \| null` |
| **Description** | Kiểm tra mật khẩu có tối thiểu 8 ký tự, chứa ít nhất một chữ cái Latin (`/[A-Za-z]/`) và một chữ số (`/\d/`) theo `BR-06`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `string` \| Chuỗi mật khẩu cần kiểm tra. |
| **Return** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về `'Mật khẩu tối thiểu 8 ký tự, có cả chữ và số (BR-06)'`. |

###### `ValidationModule.validateImage()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `validateImage(file: File \| null): string \| null` |
| **Description** | Kiểm tra tệp ảnh chân dung khi đăng ký (`RegisterPage`) hoặc gửi duyệt lại (`ResubmitForm`) theo `BR-07`: bắt buộc có tệp, kiểu MIME thuộc `image/jpeg` hoặc `image/png`, và dung lượng không vượt quá `5 * 1024 * 1024` byte (5 MB). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`file` \| `File \| null` \| Đối tượng `File` người dùng chọn từ `<input type="file">`. |
| **Return** | `string \| null`: `null` nếu hợp lệ, ngược lại trả về thông báo lỗi tương ứng. |

###### `ValidationModule.readAsDataURL()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `readAsDataURL(file: File): Promise<string>` |
| **Description** | Đọc tệp ảnh hợp lệ bằng `FileReader.readAsDataURL()` để tạo chuỗi Base64 Data URL dùng cho xem trước (`preview`) và gửi lên máy chủ dưới dạng `avatarRef` (hoặc lưu trong Demo `localStorage`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`file` \| `File` \| Tệp ảnh JPG/PNG đã vượt qua `validateImage()`. |
| **Return** | `Promise<string>`: chuỗi Data URL (`data:image/...;base64,...`). |

###### `ValidationModule.validateReason()` & `validateName()` & `validateBirthYear()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `validateReason(s: string): string \| null`<br>`validateName(s: string): string \| null`<br>`validateBirthYear(s: string, now?: number): string \| null` |
| **Description** | `validateReason` kiểm tra lý do từ chối có ít nhất `MIN_REASON = 10` ký tự sau khi `.trim()` (`BR-12`). `validateName` kiểm tra họ tên 2–100 ký tự. `validateBirthYear` kiểm tra năm sinh gồm 4 chữ số và không lớn hơn năm hiện tại. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `string` \| Giá trị chuỗi đầu vào cần kiểm tra.<br>`now` \| `number` \| Năm tham chiếu (mặc định `new Date().getFullYear()`). |
| **Return** | `string \| null`: `null` nếu hợp lệ, hoặc chuỗi thông báo lỗi chi tiết. |

---

##### 4.6.1.2.2 Nhóm Người mượn: Tra cứu, Mượn/Trả sách & Lịch sử (Borrower Library, Loans & History)

###### 4.6.1.2.2.1 Tổng quan (Overview)

Nhóm này phục vụ 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`) tại các màn hình `SCR-10` (`BorrowerDashboard`), `SCR-11` (`LibraryPage`), `SCR-12` (`BorrowReturnPage`) và `SCR-13` (`HistoryPage`), đồng thời sử dụng chung bảng danh mục `BookCatalogSection` với cấu trúc 6 cột chuẩn và các hàm selector tính toán khả dụng/quá hạn từ `store.tsx`.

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

  BorrowerDashboard *-- AccountNotice : renders status notice
  BorrowerDashboard --> StoreLoanSlice : reads loans and overdue status
  BorrowerDashboard --> BorrowerHelpers : calls loanStatusBadge
  LibraryPage *-- BookCatalogSection : renders catalog
  LibraryPage *-- BorrowSlip : renders in confirm Dialog
  LibraryPage --> BorrowerHelpers : calls borrowBlockReason
  LibraryPage --> StoreLoanSlice : calls createLoanRequest
  BorrowReturnPage --> StoreLoanSlice : calls cancelLoanRequest and requestReturn
  BorrowReturnPage --> BorrowerHelpers : calls loanStatusBadge
  HistoryPage --> StoreLoanSlice : calls lateDays
  HistoryPage --> BorrowerHelpers : calls loanStatusBadge
  BookCatalogSection --> StoreLoanSlice : calls available
```

*Hình 4.18: Sơ đồ lớp nhóm Người mượn: Tra cứu, Mượn/Trả sách & Lịch sử phía Client (Figure 4.18).*

###### 4.6.1.2.2.2 Chi tiết lớp và phương thức (Class Detail & Method Detail)

###### `StoreProvider.createLoanRequest()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `createLoanRequest(bookId: string): Promise<Result>` |
| **Description** | Gửi yêu cầu mượn một đầu sách mới (`BR-15`–`BR-21`). Ở chế độ `'demo'`, kiểm tra đã đăng nhập, tồn tại sách và `available(state, bookId) >= 1`, sau đó thêm phiếu `Loan` trạng thái `'Chờ duyệt mượn'` (`borrowDate: null`, `dueDate: null`, `bookLocation: book.column`) vào đầu `state.loans`. Ở chế độ `'live'`, gọi `runMutation` gửi `POST /api/v1/loans` với `{ bookId }`; máy chủ thực thi giao dịch nguyên tử để kiểm tra giới hạn 2 phiếu mở, quá hạn, trùng đầu sách và tồn kho khả dụng. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`bookId` \| `string` \| Mã định danh đầu sách (`Book.id`) được chọn từ `LibraryPage`. |
| **Return** | `Promise<Result>`: `{ ok: true }` hoặc `{ ok: false, error }` (ánh xạ từ các mã lỗi như `LOAN_LIMIT_REACHED`, `OVERDUE_LOAN_BLOCKS_BORROWING`, `DUPLICATE_OPEN_LOAN`, `NO_COPIES_AVAILABLE`). |

###### `StoreProvider.cancelLoanRequest()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `cancelLoanRequest(loanId: string): Promise<Result>` |
| **Description** | Hủy yêu cầu mượn đang ở trạng thái `'Chờ duyệt mượn'` theo `BR-22`. Gọi `runMutation` thực thi `POST /api/v1/loans/${loanId}/cancel` và tải lại danh sách phiếu mượn + tồn kho sách khả dụng. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`loanId` \| `string` \| Mã phiếu mượn cần hủy. |
| **Return** | `Promise<Result>`: kết quả chuyển trạng thái sang `'Đã hủy'`. |

###### `StoreProvider.requestReturn()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `requestReturn(loanId: string): Promise<Result>` |
| **Description** | Người mượn gửi yêu cầu trả sách cho phiếu đang ở trạng thái `'Đang mượn'` (`BR-23`). Gọi `runMutation` thực thi `POST /api/v1/loans/${loanId}/return-request` để chuyển phiếu sang `'Chờ duyệt trả'` và gửi thông báo cho Thủ thư đối chiếu. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`loanId` \| `string` \| Mã phiếu đang mượn cần trả. |
| **Return** | `Promise<Result>`: `{ ok: true }` khi gửi yêu cầu trả thành công hoặc thông báo lỗi chuyển trạng thái. |

###### `StoreSelectors.openCount()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `openCount(s: State, bookId: string): number` |
| **Description** | Tính số giao dịch đang mở của một đầu sách (`BR-19`). Khi `APP_MODE === 'live'` và `book.availableCopies` được máy chủ trả về sẵn, tính trực tiếp `Math.max(0, b.total - b.availableCopies)` để bảo đảm chính xác ngay cả khi người mượn chỉ tải phiếu của riêng mình. Ngược lại (ở chế độ Demo), đếm số phiếu trong `s.loans` có `bookId` khớp và trạng thái thuộc `OPEN_LOAN_STATUSES` (`'Chờ duyệt mượn'`, `'Đang mượn'`, `'Chờ duyệt trả'`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `State` \| Trạng thái toàn cục hiện tại của ứng dụng.<br>`bookId` \| `string` \| Mã đầu sách cần tính số giao dịch đang mở. |
| **Return** | `number`: số lượng giao dịch mở (`>= 0`). |

###### `StoreSelectors.available()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `available(s: State, bookId: string): number` |
| **Description** | Tính số bản sách khả dụng hiện còn có thể giữ chỗ (`BR-18`, `BR-19`). Nếu sách không tồn tại trả về `0`; ở chế độ `'live'` ưu tiên dùng `b.availableCopies` do Backend tổng hợp; ở chế độ Demo tính `Math.max(0, b.total - openCount(s, bookId))`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `State` \| Trạng thái toàn cục.<br>`bookId` \| `string` \| Mã đầu sách cần kiểm tra tồn kho khả dụng. |
| **Return** | `number`: số bản khả dụng (`>= 0`). |

###### `StoreSelectors.lateDays()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `lateDays(s: State, loan: Loan): number` |
| **Description** | Tính số ngày trễ hạn theo `BR-25`: trả về `0` nếu chưa có `dueDate`; nếu `'Đang mượn'` tính `Math.max(0, diffDays(dueDate, s.today))`; nếu `'Chờ duyệt trả'` tính theo `returnRequestedAt` (không bị tính thêm ngày trễ trong lúc chờ Thủ thư duyệt); nếu `'Đã trả'` tính theo `returnedAt`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `State` \| Trạng thái chứa `today` (ngày hệ thống).<br>`loan` \| `Loan` \| Giao dịch mượn/trả cần tính ngày trễ. |
| **Return** | `number`: số ngày quá hạn (`0` nếu đúng hạn hoặc chưa đến hạn). |

###### `StoreSelectors.isOverdue()` & `isDueSoon()` & `userHasOverdue()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `isOverdue(s: State, loan: Loan): boolean`<br>`isDueSoon(s: State, loan: Loan): boolean`<br>`userHasOverdue(s: State, userId: string): boolean` |
| **Description** | `isOverdue` trả về `true` khi phiếu ở trạng thái `'Đang mượn'` hoặc `'Chờ duyệt trả'` và `lateDays(s, loan) > 0` (`BR-25`). `isDueSoon` trả về `true` khi phiếu `'Đang mượn'` còn `0 <= diffDays(s.today, dueDate) <= 2` ngày tới hạn (`BR-27`). `userHasOverdue` kiểm tra người dùng có bất kỳ phiếu nào đang `isOverdue` hay không (`BR-21`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `State` \| Trạng thái ứng dụng.<br>`loan` \| `Loan` \| Đối tượng phiếu mượn.<br>`userId` \| `string` \| Mã người mượn cần kiểm tra. |
| **Return** | `boolean`: cờ đánh dấu quá hạn / sắp đến hạn. |

###### `StoreSelectors.canBorrow()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `canBorrow(u: User \| null): boolean` |
| **Description** | Xác định điều kiện tài khoản được phép thực hiện thao tác mượn sách theo `BR-10`: người dùng đã đăng nhập, `status === 'Đã duyệt'` và `role` thuộc `['HSSV', 'CB', 'NV', 'GV']`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`u` \| `User \| null` \| Hồ sơ người dùng hiện tại. |
| **Return** | `boolean`: `true` nếu đủ tư cách mượn sách. |

###### `BorrowerHelpers.loanStatusBadge()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `loanStatusBadge(s: State, l: Loan): JSX.Element` |
| **Description** | Kết xuất nhãn trạng thái kèm chữ (`Badge`) tuân thủ quy tắc hiển thị `BRS 8.1`: ưu tiên hiển thị `Quá hạn N ngày` (màu cảnh báo đỏ) nếu `isOverdue`, tiếp theo `Còn N ngày` (màu xanh dương) nếu `Đang mượn` và `isDueSoon`, mặc định hiển thị nguyên trạng thái `l.status`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `State` \| Trạng thái hệ thống.<br>`l` \| `Loan` \| Phiếu mượn cần hiển thị badge. |
| **Return** | `JSX.Element`: phần tử `<Badge>` tương ứng. |

###### `BorrowerHelpers.borrowBlockReason()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `borrowBlockReason(s: State, u: User, book: Book): string \| null` |
| **Description** | Tổng hợp lý do khóa nút **"Mượn"** trên từng dòng sách tại `LibraryPage` (`SCR-11`, `UC-05 E1–E5`) theo thứ tự ưu tiên: (1) chưa được duyệt (`!canBorrow(u)` -> phân biệt `'Hồ sơ bị từ chối — sửa và gửi lại'` vs `'Tài khoản đang chờ duyệt'`), (2) đang có sách quá hạn (`BR-21`), (3) đạt giới hạn 2 phiếu mở (`BR-15`), (4) đang giữ đầu sách này (`BR-16`), (5) hết bản khả dụng (`BR-18`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`s` \| `State` \| Trạng thái hệ thống.<br>`u` \| `User` \| Tài khoản người mượn.<br>`book` \| `Book` \| Đầu sách đang xét trên bảng danh mục. |
| **Return** | `string \| null`: chuỗi lý do khóa nút mượn hoặc `null` nếu hợp lệ để mượn. |

---

##### 4.6.1.2.3 Nhóm Nhân viên: Quản lý sách, Phê duyệt mượn/trả, Duyệt thành viên & Excel (Staff Catalog, Approvals, Member Review & Excel)

###### 4.6.1.2.3.1 Tổng quan (Overview)

Nhóm này bao phủ các nghiệp vụ vận hành của **Thủ thư (`TT`)** và **Phó hiệu trưởng (`PHT`)**:
- Bảng danh mục sách cố định cột `BookCatalogSection` (dùng chung tại `LibraryPage` cho người mượn, `BooksPage` có chỉnh sửa cho `TT`, và `BooksPage` chỉ xem + Excel cho `PHT`, chỉ xem cho `AD`) với đúng 6 cột dữ liệu chuẩn: **`column`** (*Cột*), **`code`** (*Mã*), **`title`** (*Tên*), **`type`** (*Loại*), **`total`** (*Số lượng* hiển thị `Còn av/total` hoặc `0/total (Hết)`), và **`note`** (*Ghi chú*).
- CRUD đầu sách (`BookForm`, `BR-28`–`BR-32`), phê duyệt/từ chối mượn và trả (`ApprovalsPage`, `BR-12`, `BR-20`, `BR-23`, `BR-24`).
- Duyệt/từ chối từng hồ sơ hoặc **từ chối hàng loạt (`bulkRejectAccounts`)** với lý do chung tối thiểu 10 ký tự tại `MembersPage` cho `PHT` (`BR-11`–`BR-13`).
- Hộp thoại nhập Excel tái sử dụng `ExcelImportDialog` và bộ xử lý Excel Demo `lib/excel.ts` (`read-excel-file/browser` + `write-excel-file/browser`).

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

  BooksPage *-- BookCatalogSection : renders fixed 6-col catalog
  BooksPage *-- BookForm : opens add or edit Dialog
  BooksPage *-- ExcelImportDialog : opens when canExcel
  MembersPage *-- ExcelImportDialog : opens when canApprove
  BooksPage --> StoreStaffSlice : calls book and excel actions
  ApprovalsPage --> StoreStaffSlice : calls loan approval actions
  MembersPage --> StoreStaffSlice : calls review, bulkReject and excel actions
  StoreStaffSlice --> ExcelClientLib : delegates when APP_MODE is demo
```

*Hình 4.19: Sơ đồ lớp nhóm Nhân viên: Quản lý sách, Phê duyệt mượn/trả, Duyệt thành viên & Excel phía Client (Figure 4.19).*

###### 4.6.1.2.3.2 Chi tiết lớp và phương thức (Class Detail & Method Detail)

###### `BookCatalogSection` (Component & Logic lọc 6 cột cố định)

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `BookCatalogSection({ renderActions }: { renderActions?: (book: Book, avail: number) => ReactNode }): JSX.Element` |
| **Description** | Thành phần hiển thị danh mục sách dùng chung (`frontend/src/pages/librarian.tsx`) với **bộ 6 cột cố định**: `Cột` (`column`), `Mã` (`code`), `Tên` (`title`), `Loại` (`type`), `Số lượng` (`Còn av/b.total` hoặc `0/b.total (Hết)`), và `Ghi chú` (`note`), cộng thêm cột `Thao tác` tùy chọn khi truyền `renderActions`. Hỗ trợ lọc kết hợp theo từ khóa không dấu (`normalize`), cột kệ (`columns` trích xuất động và sắp xếp theo `'vi'`) và loại sách (`BOOK_TYPES`), phân trang `PAGE_SIZE = 10`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`renderActions` \| `(book: Book, avail: number) => ReactNode` (tùy chọn) \| Hàm kết xuất cột thao tác theo ngữ cảnh (nút `Mượn` ở `LibraryPage`, nút `Sửa`/`Xóa` ở `BooksPage` của Thủ thư, hoặc bỏ qua ở chế độ chỉ xem của PHT/Admin). |
| **Return** | `JSX.Element`: thanh công cụ lọc + bảng danh mục sách chuẩn hóa 6 cột + bộ phân trang `Pager`. |

###### `StoreProvider.addBook()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `addBook(b: BookInput): Promise<Result>` |
| **Description** | Thêm đầu sách mới với đầy đủ 6 trường danh mục (`code`, `column`, `title`, `type`, `total`, `note`) theo `BR-28`, `BR-29`. Ở chế độ `'demo'`, kiểm tra trùng `code` (không phân biệt hoa/thường) và thêm đầu sách vào đầu `state.books`. Ở chế độ `'live'`, gọi `runMutation` gửi `POST /api/v1/staff/books`, chuyển đổi `type` sang enum API qua `BOOK_TYPE_TO_API[b.type]` và ánh xạ `total` thành `totalCopies`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`b` \| `BookInput` \| Đối tượng gồm `{ code, column, title, type, total, note }`. |
| **Return** | `Promise<Result>`: kết quả thêm sách hoặc lỗi `DUPLICATE_BOOK_CODE`. |

###### `StoreProvider.updateBook()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `updateBook(id: string, b: BookInput): Promise<Result>` |
| **Description** | Cập nhật đầu sách theo `BR-28`–`BR-30`. Kiểm tra `code` không trùng với đầu sách khác và `b.total >= openCount(state, id)` (`BR-30`). Ở chế độ `'live'`, gửi `PATCH /api/v1/staff/books/${id}` với `{ code, column, title, type: BOOK_TYPE_TO_API[b.type], totalCopies: b.total, note }`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`id` \| `string` \| Mã định danh đầu sách cần sửa.<br>`b` \| `BookInput` \| Dữ liệu cập nhật 6 trường chuẩn hóa. |
| **Return** | `Promise<Result>`: `{ ok: true }` hoặc thông báo lỗi `DUPLICATE_BOOK_CODE` / `TOTAL_BELOW_OPEN_LOANS`. |

###### `StoreProvider.deleteBook()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `deleteBook(id: string): Promise<Result>` |
| **Description** | Xóa đầu sách khỏi danh mục (`BR-31`, `BR-32`). Ở chế độ `'demo'`, chặn xóa nếu `openCount(state, id) > 0` (`BR-32`), ngược lại lọc bỏ khỏi `state.books`. Ở chế độ `'live'`, gửi `PATCH /api/v1/staff/books/${id}` với `{ active: false }` (xóa mềm phía API và backend từ chối `BOOK_HAS_OPEN_LOANS` nếu còn giao dịch mở). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`id` \| `string` \| Mã định danh đầu sách cần xóa. |
| **Return** | `Promise<Result>`: `{ ok: true }` hoặc lỗi `BOOK_HAS_OPEN_LOANS`. |

###### `StoreProvider.approveLoan()` & `rejectLoan()` & `approveReturn()` & `rejectReturn()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `approveLoan(loanId: string): Promise<Result>`<br>`rejectLoan(loanId: string, reason: string): Promise<Result>`<br>`approveReturn(loanId: string): Promise<Result>`<br>`rejectReturn(loanId: string, reason: string): Promise<Result>` |
| **Description** | Bộ 4 phương thức xử lý phê duyệt mượn/trả cho Thủ thư qua `runMutation`: `approveLoan` gọi `POST /api/v1/staff/loans/${loanId}/approve` (`BR-20`); `rejectLoan` gọi `POST /api/v1/staff/loans/${loanId}/reject` kèm `{ reason }` (`BR-12`); `approveReturn` gọi `POST /api/v1/staff/loans/${loanId}/return/approve` hoàn lại tồn kho khả dụng (`BR-23`); `rejectReturn` gọi `POST /api/v1/staff/loans/${loanId}/return/reject` đưa phiếu về `'Đang mượn'` (`BR-24`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`loanId` \| `string` \| Mã phiếu mượn/trả cần xử lý.<br>`reason` \| `string` \| Lý do từ chối tối thiểu 10 ký tự (dành cho `rejectLoan` và `rejectReturn`). |
| **Return** | `Promise<Result>`: kết quả thực thi và tải lại danh sách phiếu + tồn kho sách. |

###### `StoreProvider.approveAccount()` & `rejectAccount()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `approveAccount(userId: string): Promise<Result>`<br>`rejectAccount(userId: string, reason: string): Promise<Result>` |
| **Description** | Duyệt hoặc từ chối từng hồ sơ đăng ký bởi Phó hiệu trưởng (`BR-11`–`BR-13`, `BR-36`). Ở chế độ `'demo'`, cập nhật `status`, `rejectReason`, tạo `Notification` (`target: 'account'`) và ghi `LogEntry`. Ở chế độ `'live'`, gọi `POST /api/v1/staff/accounts/${userId}/review` với `{ decision: 'APPROVE' }` hoặc `{ decision: 'REJECT', reason }`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`userId` \| `string` \| Mã hồ sơ người mượn đang ở trạng thái `'Chờ duyệt'`.<br>`reason` \| `string` \| Lý do từ chối tối thiểu 10 ký tự (cho `rejectAccount`). |
| **Return** | `Promise<Result>`: `{ ok: true }` hoặc thông báo lỗi. |

###### `StoreProvider.bulkRejectAccounts()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `bulkRejectAccounts(userIds: string[], reason: string): Promise<Result & { updatedCount?: number; skippedCount?: number }>` |
| **Description** | Thực thi nghiệp vụ **Từ chối hàng loạt hồ sơ chờ duyệt** dành cho `PHT` trên `MembersPage`. Trước tiên chuẩn hóa `clean = reason.trim()` và từ chối ngay nếu `clean.length < 10` (`BR-12`). Ở chế độ `'demo'`, loại trùng `userIds`, lọc các hồ sơ có `status === 'Chờ duyệt'` và vai trò thuộc `borrowerRoles`, chuyển sang `'Bị từ chối'` kèm `rejectReason: clean`, phát `Notification` hàng loạt và ghi `LogEntry` `'Từ chối hàng loạt tài khoản'`. Ở chế độ `'live'`, khóa `busyRef` và gọi `POST /api/v1/staff/accounts/bulk-review` với `{ userIds, decision: 'REJECT', reason: clean }`, nhận về `updatedCount` và `skippedCount`, rồi gọi `loadForUser(meUser)`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`userIds` \| `string[]` \| Danh sách ID các tài khoản người mượn được PHT tick chọn.<br>`reason` \| `string` \| Lý do từ chối chung (tối thiểu 10 ký tự sau khi `.trim()`). |
| **Return** | `Promise<Result & { updatedCount?: number; skippedCount?: number }>`: trả về số hồ sơ đã từ chối (`updatedCount`) và số hồ sơ bỏ qua do không hợp lệ/đã xử lý (`skippedCount`). |

###### `StoreProvider.exportBooksExcel()` & `importBooksExcel()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `exportBooksExcel(options?: { template?: boolean }): Promise<Result>`<br>`importBooksExcel(file: File): Promise<Result & { summary?: ImportSummary }>` |
| **Description** | Nhập/Xuất danh mục sách `.xlsx` cho PHT (`BooksPage` với `canExcel = true`). Khi `APP_MODE === 'demo'`, ủy quyền cho `exportBooksExcelDemo()` và `importBooksExcelDemo()` rồi ghi nhật ký thao tác. Khi `APP_MODE === 'live'`, `exportBooksExcel` gọi `api.download('/staff/books/export' + (options?.template ? '?template=true' : ''), ...)` để tải tệp `mau-nhap-sach-clib.xlsx` hoặc `danh-muc-sach-clib.xlsx`; `importBooksExcel` đóng gói `FormData` (`file`) gửi qua `api.upload('/staff/books/import', formData)` và tải lại dữ liệu. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`options` \| `{ template?: boolean }` (tùy chọn) \| `template: true` để tải tệp mẫu nhập sách.<br>`file` \| `File` \| Tệp `.xlsx` được chọn từ `ExcelImportDialog`. |
| **Return** | `Promise<Result>` / `Promise<Result & { summary?: ImportSummary }>`: kết quả tải xuống hoặc bản tóm tắt `ImportSummary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`, `errors`). |

###### `StoreProvider.exportAccountsExcel()` & `importAccountsExcel()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `exportAccountsExcel(options?: { status?: string; template?: boolean }): Promise<Result>`<br>`importAccountsExcel(file: File): Promise<Result & { summary?: ImportSummary }>` |
| **Description** | Nhập/Xuất danh sách tài khoản người mượn `.xlsx` cho PHT trên `MembersPage`. Khi `APP_MODE === 'demo'`, gọi `exportAccountsExcelDemo()` và `importAccountsExcelDemo()`. Khi `APP_MODE === 'live'`, `exportAccountsExcel` xây dựng `URLSearchParams` (`template`, `status`) gọi `api.download('/staff/accounts/export...', ...)`; `importAccountsExcel` gửi `FormData` tới `api.upload('/staff/accounts/import', formData)` và gọi `loadForUser(meUser)`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`options` \| `{ status?: string; template?: boolean }` \| Tùy chọn lọc theo trạng thái hoặc tải file mẫu `mau-nhap-tai-khoan-clib.xlsx`.<br>`file` \| `File` \| Tệp `.xlsx` chứa danh sách tài khoản người mượn. |
| **Return** | `Promise<Result>` / `Promise<Result & { summary?: ImportSummary }>`: kết quả xuất tệp hoặc đối tượng `ImportSummary` kèm lỗi từng dòng. |

###### `ExcelImportDialog` (`handleTemplate()`, `handleImport()`, `resetAndClose()`)

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `ExcelImportDialog(props: { open: boolean; title: string; description: string; columnsHint: string; onClose: () => void; onDownloadTemplate: () => Promise<{ ok: boolean; error?: string }>; onImport: (file: File) => Promise<{ ok: boolean; error?: string; summary?: ImportSummary }> }): JSX.Element` |
| **Description** | Thành phần hộp thoại tái sử dụng cho cả nhập sách (`BooksPage`) và nhập tài khoản (`MembersPage`). `handleTemplate` gọi `onDownloadTemplate` và bật toast thông báo; `handleImport` khóa nút khi `busy`, gọi `onImport(file)`, hiển thị banner `summary` (`totalRows`, `createdCount`, `updatedCount`, `skippedCount`) và danh sách cuộn từng lỗi `Dòng {err.row}: {err.message}`; `resetAndClose` đặt lại `file`, `error`, `summary`, xóa giá trị `<input type="file">` qua `inputRef` rồi gọi `onClose()`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`open` \| `boolean` \| Điều khiển đóng/mở `Dialog`.<br>`title`, `description`, `columnsHint` \| `string` \| Tiêu đề, mô tả và gợi ý cột bắt buộc hiển thị trong hộp thoại.<br>`onDownloadTemplate` \| `() => Promise<{ ok: boolean; error?: string }>` \| Callback tải tệp `.xlsx` mẫu.<br>`onImport` \| `(file: File) => Promise<{ ok: boolean; error?: string; summary?: ImportSummary }>` \| Callback thực hiện tải lên và nhập dữ liệu. |
| **Return** | `JSX.Element`: hộp thoại nhập Excel hoàn chỉnh. |

###### `ExcelClientLib.normalizeHeader()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `normalizeHeader(value: unknown): string` |
| **Description** | Chuẩn hóa tiêu đề cột và giá trị enum trong `frontend/src/lib/excel.ts`: ép chuỗi, phân rã Unicode `NFD`, loại bỏ dấu thanh tiếng Việt (`[\u0300-\u036f]`), chuyển `đ`/`Đ` thành `d`, chuyển chữ thường, thay chuỗi ký tự không phải chữ-số thành một khoảng trắng và `.trim()`. Cho phép đối chiếu linh hoạt các tên cột tiếng Việt có dấu, không dấu và tiếng Anh (ví dụ `'Cột'` / `'cot'` / `'column'`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`value` \| `unknown` \| Giá trị ô tiêu đề đọc từ trang tính Excel. |
| **Return** | `string`: khóa tiêu đề đã chuẩn hóa (ASCII chữ thường). |

###### `ExcelClientLib.exportBooksExcelDemo()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `exportBooksExcelDemo(books: Book[], availableFn: (bookId: string) => number, template?: boolean): Promise<void>` |
| **Description** | Dùng `writeXlsxFile` (`write-excel-file/browser`) xuất tệp `.xlsx` phía Client ở chế độ Demo. Khi `template = true`, tạo sheet `'Sach'` với 6 cột (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`, `Ghi chú`) và 2 dòng mẫu rồi tải về `mau-nhap-sach-clib.xlsx`. Khi `template = false`, xuất 8 cột (`ID`, `Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`, `Khả dụng`, `Ghi chú`) ra tệp `danh-muc-sach-clib.xlsx`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`books` \| `Book[]` \| Danh sách đầu sách hiện có trong store.<br>`availableFn` \| `(bookId: string) => number` \| Hàm tính số bản khả dụng từng đầu sách.<br>`template` \| `boolean` (mặc định `false`) \| `true` để xuất tệp mẫu nhập. |
| **Return** | `Promise<void>`: kích hoạt trình duyệt tải xuống tệp `.xlsx`. |

###### `ExcelClientLib.importBooksExcelDemo()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `importBooksExcelDemo(file: File, existingBooks: Book[], openCountFn: (bookId: string) => number): Promise<{ books: Book[]; summary: ImportSummary }>` |
| **Description** | Dùng `readSheet` (`read-excel-file/browser`) đọc sheet đầu tiên, kiểm tra đủ 5 cột bắt buộc (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`). Duyệt từng dòng: kiểm tra không rỗng, phân tích `parseBookType()`, kiểm tra số nguyên `>= 0`. Tìm bản ghi khớp theo `ID` hoặc `Mã sách` (không phân biệt hoa/thường): nếu tồn tại thì kiểm tra không trùng `code` với sách khác và `total >= openCountFn(target.id)` (`BR-30`) rồi cập nhật; nếu chưa có thì tạo `Book` mới. Các dòng lỗi được ghi vào `summary.errors` và cộng `skippedCount` mà không làm hỏng các dòng hợp lệ khác. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`file` \| `File` \| Tệp `.xlsx` người dùng tải lên.<br>`existingBooks` \| `Book[]` \| Danh mục sách hiện tại.<br>`openCountFn` \| `(bookId: string) => number` \| Hàm lấy số giao dịch mở để kiểm tra `BR-30`. |
| **Return** | `Promise<{ books: Book[]; summary: ImportSummary }>`: danh sách sách mới sau upsert và thống kê nhập. |

###### `ExcelClientLib.exportAccountsExcelDemo()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `exportAccountsExcelDemo(users: User[], template?: boolean): Promise<void>` |
| **Description** | Xuất danh sách tài khoản người mượn (`BORROWER_ROLES`) hoặc tệp mẫu nhập tài khoản ở chế độ Demo bằng `writeXlsxFile`. Các ô `SĐT` và `Số CCCD` được định dạng chuỗi (`{ type: String, format: '@' }`) để tránh mất số `0` ở đầu trong Excel. Xuất tệp `mau-nhap-tai-khoan-clib.xlsx` (kèm cột `Mật khẩu`) khi `template = true`, hoặc `tai-khoan-clib.xlsx` khi `template = false`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`users` \| `User[]` \| Toàn bộ danh sách người dùng trong store.<br>`template` \| `boolean` (mặc định `false`) \| `true` để xuất tệp mẫu. |
| **Return** | `Promise<void>`: kích hoạt tải tệp `.xlsx`. |

###### `ExcelClientLib.importAccountsExcelDemo()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `importAccountsExcelDemo(file: File, existingUsers: User[], today: string): Promise<{ users: User[]; summary: ImportSummary }>` |
| **Description** | Đọc tệp `.xlsx` tài khoản và thực hiện upsert ở chế độ Demo: bắt buộc có 3 cột `Họ tên`, `SĐT`, `Vai trò`; chuẩn hóa SĐT (`normalizePhoneCell`) và CCCD 12 số (`normalizeCccdCell`); chỉ cho phép 4 vai trò người mượn (`parseBorrowerRole` chặn `TT`/`PHT`/`AD`); chặn đặt trạng thái `'Bị khóa'` (`parseAccountStatus`); bắt buộc `Lý do từ chối` `>= 10` ký tự nếu trạng thái là `'Bị từ chối'`; bắt buộc `Lớp` + `Năm sinh` cho `HSSV` và `Khoa/Đơn vị` cho `CB`/`NV`/`GV`. Khi tạo mới bắt buộc có CCCD hợp lệ, nếu bỏ trống mật khẩu sẽ gán `SEED_PASSWORD` (`'demo1234'`) với `mustChangePassword = true`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`file` \| `File` \| Tệp `.xlsx` danh sách tài khoản.<br>`existingUsers` \| `User[]` \| Danh sách người dùng hiện có.<br>`today` \| `string` \| Ngày hệ thống ISO để gán `createdAt`/`consentAt`. |
| **Return** | `Promise<{ users: User[]; summary: ImportSummary }>`: danh sách người dùng cập nhật và bảng tổng hợp lỗi theo dòng. |

---

##### 4.6.1.2.4 Nhóm Quản trị, Khung ứng dụng, Giao vận API & Ánh xạ DTO (Admin Governance, AppShell, API Client & Mappers)

###### 4.6.1.2.4.1 Tổng quan (Overview)

Nhóm này bao gồm các trang điều hành của `PHT` (`PhtDashboard`) và `Admin` (`AdminDashboard`, `LogsPage`, `PermissionsPage`, `CreateInternal`), khung bố cục chung (`AppShell`, `RequireRole`, `ToastProvider`, `DemoPanel`), lớp giao vận HTTP (`api.ts`), lớp ánh xạ dữ liệu (`mappers.ts`) và các tiện ích ngày giờ (`date.ts`).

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

  AppShell --> StoreAdminSlice : calls logout, markRead, markAllRead
  AppShell --> DateUtils : formats today and notification time
  RequireRole --> StoreAdminSlice : checks me.role
  PermissionsPage --> StoreAdminSlice : calls lock, role, password and createInternalUser
  LogsPage --> DateUtils : formats audit timestamps
  StoreAdminSlice --> ApiClient : sends HTTP requests with cookies
  StoreAdminSlice --> MappersModule : maps Backend DTOs to Domain
  StoreAdminSlice --> DateUtils : resolves todayISO and diffDays
```

*Hình 4.20: Sơ đồ lớp nhóm Quản trị, Khung ứng dụng, Giao vận API & Ánh xạ DTO phía Client (Figure 4.20).*

###### 4.6.1.2.4.2 Chi tiết lớp và phương thức (Class Detail & Method Detail)

###### `StoreProvider.refresh()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `refresh(): Promise<void>` |
| **Description** | Khởi tạo hoặc làm mới toàn bộ trạng thái phiên ở chế độ `'live'`. Gọi `GET /api/v1/auth/me` để xác thực cookie phiên `clib_session`: nếu hợp lệ thì ánh xạ `BackendUserDto` qua `mapUser()`, gán `meUser` và gọi `loadForUser(user)` để tải song song (`Promise.all`) danh mục sách, thông báo, phiếu mượn, tài khoản và nhật ký kiểm toán đúng theo quyền hạn vai trò; nếu lỗi (`401`) thì đặt `meUser = null` và làm sạch state. |
| **Parameter** | `N/A` |
| **Return** | `Promise<void>`: hoàn tất nạp dữ liệu phiên từ máy chủ. |

###### `StoreProvider.setAccountLock()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `setAccountLock(userId: string, locked: boolean): Promise<Result>` |
| **Description** | Khóa hoặc mở khóa tài khoản người dùng từ `PermissionsPage` (`Admin`) thông qua `runMutation`, gửi `PATCH /api/v1/admin/users/${userId}` với `{ isLocked: locked }`. Máy chủ từ chối khóa nếu người dùng còn giao dịch mượn đang mở hoặc tự khóa chính mình. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`userId` \| `string` \| Mã tài khoản cần khóa/mở khóa.<br>`locked` \| `boolean` \| `true` để khóa, `false` để mở khóa. |
| **Return** | `Promise<Result>`: kết quả cập nhật trạng thái khóa. |

###### `StoreProvider.createInternalUser()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `createInternalUser(u: { name: string; phone: string; cccd: string; role: Role }): Promise<Result>` |
| **Description** | Tạo tài khoản nhân sự nội bộ (`TT`, `PHT`, `AD`) từ hộp thoại `CreateInternal` trên `PermissionsPage`. Gọi `runMutation` gửi `POST /api/v1/admin/users` kèm mật khẩu tạm mặc định `'tam1234'` để buộc đổi mật khẩu ở lần đăng nhập đầu tiên (`mustChangePassword`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`u` \| `{ name: string; phone: string; cccd: string; role: Role }` \| Thông tin định danh và vai trò nội bộ của nhân sự mới. |
| **Return** | `Promise<Result>`: `{ ok: true }` hoặc lỗi trùng CCCD/SĐT. |

###### `StoreProvider.setRole()` & `resetPassword()` & `adminSetPassword()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `setRole(userId: string, role: Role): Promise<Result>`<br>`resetPassword(userId: string): Promise<Result>`<br>`adminSetPassword(userId: string, newPw: string): Promise<Result>` |
| **Description** | Bộ phương thức quản trị tài khoản của `AD`: `setRole` gửi `PATCH /api/v1/admin/users/${userId}` với `{ role }`; `adminSetPassword` gửi `{ resetPassword: newPw }` để Admin đặt lại mật khẩu cụ thể (không ghi mật khẩu vào audit log); `resetPassword` đặt lại về mật khẩu tạm `'tam1234'`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`userId` \| `string` \| Mã tài khoản mục tiêu.<br>`role` \| `Role` \| Vai trò mới được gán.<br>`newPw` \| `string` \| Mật khẩu mới thỏa mãn `BR-06`. |
| **Return** | `Promise<Result>`: kết quả thực thi và tải lại danh sách người dùng. |

###### `StoreProvider.markRead()` & `markAllRead()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `markRead(id: string): Promise<void>`<br>`markAllRead(): Promise<void>` |
| **Description** | Đánh dấu đã đọc một thông báo hoặc toàn bộ thông báo chưa đọc trong hộp thoại chuông của `AppShell`. Gọi `PATCH /api/v1/notifications/${id}` (hoặc `Promise.all` cho các mục `!n.read`) và cập nhật lạc quan `read: true` trong `state.notifications`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`id` \| `string` \| Mã thông báo cần đánh dấu đã đọc (`markRead`). |
| **Return** | `Promise<void>`: hoàn tất cập nhật trạng thái thông báo. |

###### `ApiClient.get()` & `post()` & `patch()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `api.get<T>(path: string): Promise<T>`<br>`api.post<T>(path: string, body?: unknown): Promise<T>`<br>`api.patch<T>(path: string, body?: unknown): Promise<T>` |
| **Description** | Bộ phương thức gọi JSON REST API chuẩn hóa trên hàm nội bộ `request<T>(path, options)` trong `frontend/src/lib/api.ts`. Tự động gắn tiền tố `API_BASE` (`/api/v1` hoặc `VITE_API_BASE_URL`), header `'Content-Type': 'application/json'`, tùy chọn `credentials: 'include'` để đính kèm HTTP-only cookie `clib_session`. Nếu `res.status === 204` trả về `undefined`; nếu `!res.ok` tra cứu `body.error?.code` trong từ điển `ERROR_MESSAGES_VI` và ném `ApiError(res.status, code, friendlyMessage)`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`path` \| `string` \| Đường dẫn tương đối sau `/api/v1` (ví dụ `'/books?limit=500'`).<br>`body` \| `unknown` (tùy chọn) \| Dữ liệu JSON được tuần tự hóa bằng `JSON.stringify(body)` (với `post` và `patch`). |
| **Return** | `Promise<T>`: đối tượng JSON phản hồi từ máy chủ (`{ data, nextCursor? }`). |

###### `ApiClient.upload()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `api.upload<T>(path: string, formData: FormData): Promise<T>` |
| **Description** | Gửi yêu cầu `POST` dạng `multipart/form-data` (không đặt thủ công `Content-Type` để trình duyệt tự sinh `boundary`) kèm `credentials: 'include'`, phục vụ tải tệp `.xlsx` lên `/staff/books/import` và `/staff/accounts/import`. Xử lý mã lỗi qua `ERROR_MESSAGES_VI` và ném `ApiError` nếu thất bại. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`path` \| `string` \| Đường dẫn endpoint nhận tệp upload.<br>`formData` \| `FormData` \| Đối tượng `FormData` chứa trường `'file'`. |
| **Return** | `Promise<T>`: phản hồi JSON chứa `ImportSummary` từ máy chủ. |

###### `ApiClient.download()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `api.download(path: string, fallbackFilename: string): Promise<void>` |
| **Description** | Tải xuống luồng nhị phân tệp `.xlsx` (`GET` với `credentials: 'include'`). Nếu `!res.ok` đọc JSON lỗi và ném `ApiError`; nếu thành công đọc `res.blob()`, trích xuất tên tệp từ header `Content-Disposition` qua `parseFilename()`, tạo URL tạm (`URL.createObjectURL`), kích hoạt thẻ `<a download>` ẩn để trình duyệt lưu tệp và giải phóng bộ nhớ bằng `URL.revokeObjectURL()`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`path` \| `string` \| Đường dẫn API xuất Excel (ví dụ `'/staff/books/export?template=true'`).<br>`fallbackFilename` \| `string` \| Tên tệp mặc định nếu phản hồi không có header `Content-Disposition`. |
| **Return** | `Promise<void>`: hoàn tất quá trình tải tệp xuống máy người dùng. |

###### `Mappers.mapUser()` & `mapBook()` & `mapLoan()` & `mapNotification()` & `mapAudit()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `mapUser(u: BackendUserDto): User`<br>`mapBook(b: BackendBookDto): Book`<br>`mapLoan(l: BackendLoanDto): Loan`<br>`mapNotification(n: BackendNotificationDto): Notification`<br>`mapAudit(a: BackendAuditDto): LogEntry` |
| **Description** | Tầng chuyển đổi DTO từ cấu trúc MongoDB/Express (`_id`, `totalCopies`, `department`, `avatarRef`, `borrowerId`, `bookTitleSnapshot`, `bookLocationSnapshot`, `borrowedAt`, `dueAt`, `recipientId`, `targetResource`, `timestamp`) sang mô hình giao diện tiếng Việt (`id`, `total`, `dept`, `avatar`, `userId`, `bookTitle`, `bookLocation`, `borrowDate`, `dueDate`, `read`, `text`). Đặc biệt: `mapUser` ưu tiên `u.isLocked ? 'Bị khóa' : ACCOUNT_STATUS_MAP[u.status]` và giữ `cccd: ''`, `password: ''`; `mapBook` ánh xạ `code` fallback `b._id.slice(-6).toUpperCase()`, `column` fallback `b.location \|\| ''` và giữ `availableCopies`; `mapLoan` ánh xạ 6 trạng thái `BackendLoanDto['status']` sang `LoanStatus`. |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`u` / `b` / `l` / `n` / `a` \| `Backend*Dto` \| Đối tượng JSON nhận từ API `/api/v1/*`. |
| **Return** | `User` / `Book` / `Loan` / `Notification` / `LogEntry`: thực thể miền chuẩn hóa dùng trong `StoreProvider` và React Components. |

###### `DateUtils.addDays()` & `nextWorkday()` & `diffDays()`

| Thuộc tính | Đặc tả |
| :--- | :--- |
| **Signature** | `addDays(iso: string, days: number): string`<br>`nextWorkday(iso: string): string`<br>`diffDays(from: string, to: string): number` |
| **Description** | Các hàm tính toán ngày lịch theo chuẩn ISO `yyyy-MM-dd` trên UTC nhằm tránh lệch múi giờ DST (`NFR-11`). `addDays` cộng `days` ngày (dùng để dự kiến hạn trả +7 ngày trên `BorrowSlip` theo `BR-17`); `nextWorkday` bỏ qua Thứ Bảy (`6`) và Chủ Nhật (`0`); `diffDays` tính số ngày chênh lệch từ `from` đến `to` (âm nếu `to` trước `from`, dùng cho `lateDays` và `isDueSoon`). |
| **Parameter** | **Name** \| **Type** \| **Description**<br>`iso`, `from`, `to` \| `string` \| Chuỗi ngày dạng `yyyy-MM-dd`.<br>`days` \| `number` \| Số ngày cần cộng thêm. |
| **Return** | `string` (với `addDays`, `nextWorkday`) hoặc `number` (với `diffDays`). |

---

### `4.6.2` Thiết kế Application Server (Application Server Design)

Tầng Application Server của hệ thống **Thư viện số C-Libary (C-Lib)** được xây dựng bằng **Node.js**, **Express 5** (`express ^5.3.0`), **TypeScript** và **MongoDB / Mongoose ODM** (`mongoose ^9.13.2`), đặt tại thư mục `backend/src/`. Kiến trúc máy chủ được tổ chức theo mô hình phân lớp theo module (Modular Layered Architecture), tách bạch rõ ràng giữa lớp khởi tạo hạ tầng (`index.ts`, `config/db.ts`), lớp phần mềm trung gian (`middleware/`), lớp tiện ích dùng chung (`shared/`), và 6 module nghiệp vụ độc lập trong `modules/` (`auth`, `accounts`, `catalog`, `loans`, `notifications`, `audit`).

Điểm vào duy nhất của ứng dụng máy chủ là tệp `backend/src/index.ts`, đảm nhiệm hai chế độ vận hành song song:
1. **Chế độ Serverless trên Vercel (`process.env.VERCEL` được thiết lập)**: Module xuất mặc định thực thể Express `app` (`export default app`) để Vercel Serverless Functions tiếp nhận các yêu cầu định tuyến từ `/api/(.*)`. Với mọi yêu cầu đi qua tiền tố `/api`, một middleware kết nối lười (`app.use('/api', ...)`) gọi `await connectDB()` trước khi chuyển tiếp xuống router nghiệp vụ.
2. **Chế độ máy chủ cục bộ / Node độc lập (`!process.env.VERCEL`)**: Máy chủ chủ động gọi `connectDB()` khi khởi động và chỉ mở cổng lắng nghe HTTP (`app.listen(PORT)`) sau khi kết nối MongoDB thành công (mặc định `PORT = process.env.PORT || 5000`).

Thứ tự chuỗi xử lý HTTP toàn cục trong `backend/src/index.ts` được cấu hình chặt chẽ từ trên xuống dưới:
- `helmet()`: Thiết lập các HTTP security headers bảo vệ chống XSS, clickjacking và rò rỉ thông tin header.
- `cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', credentials: true })`: Cho phép Frontend SPA gửi kèm HttpOnly Cookie phiên đăng nhập (`clib_session`) qua CORS.
- `express.json({ limit: '10mb' })`: Giải mã payload JSON với giới hạn `10mb` để hỗ trợ tải lên ảnh chân dung mã hóa Base64 Data URL (`avatarRef`) trong luồng đăng ký (`POST /api/v1/auth/register`) và gửi lại hồ sơ bị từ chối (`PATCH /api/v1/me/profile`).
- `cookieParser()`: Phân tích Cookie từ header `Cookie` vào `req.cookies` để middleware `authenticate` đọc `clib_session`.
- `app.use('/api', ...)`: Đảm bảo kết nối cơ sở dữ liệu thông qua `connectDB()`.
- Các điểm cuối hệ thống: `GET /api/health` (kiểm tra trạng thái máy chủ và `mongoose.connection.readyState === 1`) và `GET /api/v1/openapi.json` (trả về đặc tả `openApiSpec`).
- Gắn 6 bộ định tuyến nghiệp vụ dưới tiền tố `/api/v1`: `authRouter`, `accountsRouter`, `catalogRouter`, `loansRouter`, `notificationRouter`, `auditRouter`.
- `app.use(errorHandler)`: Middleware xử lý lỗi tập trung ở cuối chuỗi, chuẩn hóa mọi `AppError` và lỗi không mong muốn kèm `correlationId`.

---

#### `4.6.2.1` Sơ đồ gói phía Server (Server Package Diagram)

Cấu trúc mã nguồn phía Server tại `backend/src/` được phân chia thành các gói chức năng với hướng phụ thuộc một chiều rõ ràng từ tầng giao tiếp HTTP (`index`, `*.routes.ts`, `*.controller.ts`) xuống tầng xử lý nghiệp vụ (`*.service.ts`), tầng mô hình dữ liệu (`*.model.ts`), và tầng hạ tầng/tiện ích dùng chung (`config`, `middleware`, `shared`).

```mermaid
flowchart TD
    INDEX["index.ts (Express App Entry)"] --> CONFIG["config/ (db.ts)"]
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

    SCRIPTS["scripts/seed.ts (CLI Seed Tool)"] --> CONFIG
    SCRIPTS --> MOD_ACC
    SCRIPTS --> MOD_CAT
    SCRIPTS --> MOD_LOAN
    SCRIPTS --> MOD_NOTIF
    SCRIPTS --> MOD_AUDIT
    SCRIPTS --> MOD_AUTH
```

*Hình 4.21: Sơ đồ gói kiến trúc phía Application Server (`backend/src/`, Figure 4.21)*

Bảng dưới đây tóm tắt vai trò, thành phần thực tế và quan hệ phụ thuộc của từng gói trong mã nguồn `backend/src/`:

| Gói (Package) | Đường dẫn | Thành phần chính | Phụ thuộc chính |
| :--- | :--- | :--- | :--- |
| **Application Entry & Contract** | `backend/src/` | `index.ts`, `openapi.ts` | `config`, `middleware`, 6 module routers, `express`, `helmet`, `cors`, `cookie-parser`, `mongoose` |
| **Database Config** | `backend/src/config/` | `db.ts` (`connectDB`) | `mongoose`, `process.env.MONGODB_URI` |
| **Middleware** | `backend/src/middleware/` | `authenticate.ts`, `authorize.ts`, `validate.ts`, `upload.ts`, `error-handler.ts` | `shared/errors.ts`, `jsonwebtoken`, `zod`, `multer`, `crypto` |
| **Shared Utilities** | `backend/src/shared/` | `errors.ts` (`AppError`, `Errors`), `excel.ts` (`ExcelSharedEngine`) | `exceljs` |
| **Auth Module** | `backend/src/modules/auth/` | `auth.routes.ts`, `auth.controller.ts`, `auth.service.ts` | `UserModel`, `auditService`, `notificationService`, `middleware`, `shared/errors`, `bcryptjs`, `jsonwebtoken`, `express-rate-limit` |
| **Accounts Module** | `backend/src/modules/accounts/` | `accounts.routes.ts`, `accounts.controller.ts`, `accounts.service.ts`, `user.model.ts` | `hashCccd`, `auditService`/`AuditEventModel`, `notificationService`/`NotificationModel`, `middleware`, `shared/errors`, `shared/excel` |
| **Catalog Module** | `backend/src/modules/catalog/` | `catalog.routes.ts`, `catalog.controller.ts`, `catalog.service.ts`, `book.model.ts` | `LoanModel` (`OPEN_LOAN_STATUSES`), `auditService`, `Role`, `middleware`, `shared/errors`, `shared/excel` |
| **Loans Module** | `backend/src/modules/loans/` | `loans.routes.ts`, `loans.controller.ts`, `loans.service.ts`, `loan.model.ts` | `BookModel`, `UserModel`, `notificationService`, `auditService`, `middleware`, `shared/errors` |
| **Notifications Module** | `backend/src/modules/notifications/` | `notification.routes.ts`, `notification.controller.ts`, `notification.service.ts`, `notification.model.ts` | `middleware/authenticate`, `shared/errors` |
| **Audit Module** | `backend/src/modules/audit/` | `audit.routes.ts`, `audit.controller.ts`, `audit.service.ts`, `audit.model.ts` | `Role` (`user.model.ts`), `middleware/authenticate`, `middleware/authorize` |
| **CLI Seed Script** | `backend/src/scripts/` | `seed.ts` (`runSeed`) | `connectDB`, 5 Mongoose Models, `hashCccd`, `bcryptjs`, `dotenv` |

---

#### `4.6.2.2` Sơ đồ lớp và thiết kế chi tiết phía Server (Server Class Diagram and detailed design)

Thiết kế chi tiết tầng Application Server được chia thành bốn gói chức năng theo cấu trúc phân lớp từ dữ liệu cốt lõi đến giao diện RESTful API:
1. **`4.6.2.2.1` Gói Mô hình Dữ liệu & Schema Mongoose (Domain Models & Schemas Package)**: Đặc tả 5 mô hình thực thể (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`), các kiểu định danh trạng thái/vai trò, ràng buộc dữ liệu, chỉ mục MongoDB và các phương thức truy vấn/cập nhật ODM.
2. **`4.6.2.2.2` Gói Hạ tầng, Middleware & Tiện ích dùng chung (Infrastructure, Middleware & Shared Utilities Package)**: Đặc tả quản lý kết nối `connectDB()`, chuỗi middleware bảo mật/xác thực/phân quyền/kiểm tra dữ liệu/tải tệp Excel/xử lý lỗi, động cơ Excel phía server (`shared/excel.ts`), tài liệu `openApiSpec` và công cụ nạp dữ liệu mẫu `seed.ts`.
3. **`4.6.2.2.3` Gói Dịch vụ Nghiệp vụ (Business Services Package)**: Đặc tả chi tiết 6 lớp dịch vụ thực thi các quy tắc nghiệp vụ `BR-01`..`BR-37` và giao dịch MongoDB (trình bày tại mục `4.6.2.2.3`).
4. **`4.6.2.2.4` Gói Bộ điều khiển RESTful & Điểm cuối API (RESTful Controllers & API Endpoints Package)**: Đặc tả đầy đủ 34 RESTful endpoints kèm schema kiểm tra Zod và ma trận phân quyền (trình bày tại mục `4.6.2.2.4`).

---

##### `4.6.2.2.1` Gói Mô hình Dữ liệu & Schema Mongoose (Domain Models & Schemas Package)

###### `4.6.2.2.1.1` Tổng quan gói Models (Domain Models Package Overview)

Gói Models định nghĩa toàn bộ lược đồ lưu trữ MongoDB thông qua Mongoose `Schema<T>` và `mongoose.model<T>()`. Các kiểu TypeScript (`BorrowerRole`, `Role`, `AccountStatus`, `BookType`, `LoanStatus`, `NotificationTarget`) được đồng bộ trực tiếp với ràng buộc `enum` ở tầng cơ sở dữ liệu, giúp đảm bảo an toàn kiểu từ tầng controller/service đến lớp lưu trữ.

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
    LoanModel --> UserModel : "borrowerId / staff reviewers"
    LoanModel --> BookModel : "bookId (nullable after delete)"
    NotificationModel --> UserModel : "recipientId"
    NotificationModel --> NotificationTarget : "targetResource"
    AuditEventModel --> UserModel : "actorId (nullable for SYSTEM)"
```

*Hình 4.22: Sơ đồ lớp gói Mô hình Dữ liệu & Schema Mongoose (`Models`, Figure 4.22)*

---

###### `4.6.2.2.1.2` Chi tiết lớp `UserModel` (`IUser` & `userSchema`)

- **Tệp nguồn**: `backend/src/modules/accounts/user.model.ts`
- **Collection MongoDB**: `users` (tùy chọn `{ timestamps: true }`)
- **Kiểu phụ trợ**:
  - `BorrowerRole = 'HSSV' | 'CB' | 'NV' | 'GV'`
  - `Role = BorrowerRole | 'TT' | 'PHT' | 'AD'`
  - `AccountStatus = 'PENDING' | 'APPROVED' | 'REJECTED'`

**Cấu trúc thuộc tính và chỉ mục (`userSchema`)**:

| Thuộc tính | Kiểu TypeScript / Mongoose | Bắt buộc (`required`) | Mặc định, Ràng buộc & Chỉ mục |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | Khóa chính tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` (mã tham chiếu dữ liệu seed/di chuyển) |
| `name` | `String` | Có | `trim: true` |
| `phone` | `String` | Có | `unique: true, trim: true` (SĐT 10 chữ số theo `BR-05`) |
| `cccdHash` | `String` | Có | `unique: true` (mã băm SHA-256 của số CCCD 12 chữ số theo `BR-04`, `BR-08`) |
| `passwordHash` | `String` | Có | Chuỗi băm `bcryptjs` (cost factor 10) |
| `role` | `String` (`Role`) | Có | `enum: ['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD']` |
| `status` | `String` (`AccountStatus`) | Không | `enum: ['PENDING', 'APPROVED', 'REJECTED']`, `default: 'PENDING'`, `index: true` |
| `isLocked` | `Boolean` | Không | `default: false`, `index: true` |
| `className` | `String` | Không | `trim: true` (dành cho `HSSV` theo `BR-02`) |
| `birthYear` | `Number` | Không | Năm sinh (dành cho `HSSV` theo `BR-02`) |
| `department` | `String` | Không | `trim: true` (dành cho `CB`, `NV`, `GV` theo `BR-03`) |
| `avatarRef` | `String \| null` | Không | `default: null` (lưu Data URL Base64 ảnh chân dung `BR-07`) |
| `rejectReason` | `String` | Không | `trim: true` (lý do từ chối tối thiểu 10 ký tự theo `BR-12`) |
| `consentAt` | `Date` | Có | `default: () => new Date()` (thời điểm đồng ý xử lý dữ liệu cá nhân) |
| `mustChangePassword` | `Boolean` | Không | `default: false` (bật `true` khi Admin tạo tài khoản nội bộ hoặc đặt lại mật khẩu) |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |

**Chi tiết các phương thức truy vấn & thao tác Mongoose của `UserModel`**:

**`UserModel.findOne()`**
- **Signature**: `UserModel.findOne(filter: FilterQuery<IUser>, projection?: ProjectionType<IUser>): Query<IUser | null, IUser>`
- **Description**: Tìm một tài liệu người dùng theo điều kiện duy nhất như `cccdHash` (khi đăng nhập `BR-08` hoặc kiểm tra trùng CCCD `BR-04`), `phone` (kiểm tra trùng SĐT `BR-05`), hoặc tổ hợp `{ _id, status }`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IUser>` | Bộ lọc tìm kiếm (ví dụ `{ cccdHash }` hoặc `{ phone }`) |
  | `projection` | `ProjectionType<IUser>` | Tùy chọn trường trả về (tùy chọn) |
- **Return**: `Query<IUser | null, IUser>` — Trả về document `IUser` đầu tiên khớp hoặc `null`.

**`UserModel.create()`**
- **Signature**: `UserModel.create(docs: Partial<IUser> | Partial<IUser>[]): Promise<IUser | IUser[]>`
- **Description**: Khởi tạo và lưu một hoặc nhiều bản ghi người dùng mới vào collection `users`, thực thi validate schema (`enum`, `required`) và ràng buộc duy nhất (`phone`, `cccdHash`). Được sử dụng trong `authService.register()`, `accountsService.adminCreateUser()`, `accountsService.importAccountsExcel()`, và `seed.ts`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `docs` | `Partial<IUser> \| Partial<IUser>[]` | Dữ liệu tài khoản mới hoặc mảng tài khoản cần chèn |
- **Return**: `Promise<IUser | IUser[]>` — Document `IUser` đã được gán `_id` và `createdAt`/`updatedAt`.

**`UserModel.findOneAndUpdate()`**
- **Signature**: `UserModel.findOneAndUpdate(filter: FilterQuery<IUser>, update: UpdateQuery<IUser>, options?: QueryOptions<IUser>): Query<IUser | null, IUser>`
- **Description**: Cập nhật nguyên tử bản ghi người dùng khi khớp điều kiện lọc, đảm bảo `BR-36` (mỗi hồ sơ `PENDING` chỉ được PHT duyệt/từ chối một lần bằng bộ lọc `{ _id, status: 'PENDING' }`) hoặc cập nhật hồ sơ gửi duyệt lại (`BR-14`) khi `{ _id, status: 'REJECTED' }`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IUser>` | Điều kiện khớp nguyên tử (ví dụ `{ _id: id, status: 'PENDING' }`) |
  | `update` | `UpdateQuery<IUser>` | Các trường cần cập nhật (ví dụ `{ $set: { status: 'APPROVED' } }`) |
  | `options` | `QueryOptions<IUser>` | Tùy chọn như `{ new: true, runValidators: true }` |
- **Return**: `Query<IUser | null, IUser>` — Trả về bản ghi sau cập nhật nếu khớp hoặc `null` nếu trạng thái đã thay đổi trước đó.

**`UserModel.updateMany()`**
- **Signature**: `UserModel.updateMany(filter: FilterQuery<IUser>, update: UpdateQuery<IUser>): Query<UpdateResult, IUser>`
- **Description**: Cập nhật hàng loạt nhiều hồ sơ người dùng đang ở trạng thái `PENDING` trong thao tác `bulkReviewAccounts()` của PHT (`POST /api/v1/staff/accounts/bulk-review`), chuyển trạng thái sang `APPROVED` hoặc `REJECTED` kèm `rejectReason`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IUser>` | Bộ lọc danh sách `_id` và `status: 'PENDING'` |
  | `update` | `UpdateQuery<IUser>` | Dữ liệu trạng thái mới và lý do từ chối (nếu có) |
- **Return**: `Query<UpdateResult, IUser>` — Kết quả chứa `modifiedCount` số lượng hồ sơ đã cập nhật thành công.

---

###### `4.6.2.2.1.3` Chi tiết lớp `BookModel` (`IBook` & `bookSchema`)

- **Tệp nguồn**: `backend/src/modules/catalog/book.model.ts`
- **Collection MongoDB**: `books` (tùy chọn `{ timestamps: true }`)
- **Kiểu phụ trợ**: `BookType = 'TEXTBOOK' | 'REFERENCE' | 'NOVEL' | 'OTHER'`

**Cấu trúc thuộc tính và chỉ mục (`bookSchema`)**:

| Thuộc tính | Kiểu TypeScript / Mongoose | Bắt buộc (`required`) | Mặc định, Ràng buộc & Chỉ mục |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | Khóa chính tự sinh bởi MongoDB |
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

**Chi tiết các phương thức truy vấn & thao tác Mongoose của `BookModel`**:

**`BookModel.find()`**
- **Signature**: `BookModel.find(filter?: FilterQuery<IBook>): Query<IBook[], IBook>`
- **Description**: Truy vấn danh mục đầu sách theo điều kiện tìm kiếm (`title`/`code`/`column` qua regex đã escape), lọc theo `type` và `active` (người mượn chỉ thấy `active: true`; nhân viên xem toàn bộ danh mục và kết xuất Excel).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IBook>` | Điều kiện lọc danh mục sách |
- **Return**: `Query<IBook[], IBook>` — Danh sách các tài liệu `IBook` khớp điều kiện.

**`BookModel.findById()`**
- **Signature**: `BookModel.findById(id: string | Types.ObjectId): Query<IBook | null, IBook>`
- **Description**: Lấy thông tin chi tiết một đầu sách theo `_id` để kiểm tra tính khả dụng (`BR-18`) khi tạo yêu cầu mượn, kiểm tra `totalCopies >= openLoans` (`BR-30`) khi cập nhật sách, hoặc lấy snapshot tiêu đề/vị trí sách.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `id` | `string \| Types.ObjectId` | Định danh ObjectId của đầu sách |
- **Return**: `Query<IBook | null, IBook>` — Document `IBook` hoặc `null` nếu không tồn tại.

**`BookModel.create()`**
- **Signature**: `BookModel.create(doc: Partial<IBook> | Partial<IBook>[]): Promise<IBook | IBook[]>`
- **Description**: Tạo mới đầu sách sau khi kiểm tra ràng buộc `totalCopies >= 0` (`BR-29`) trong `catalogService.createBook()`, nhập hàng loạt từ Excel (`importBooksExcel()`), hoặc nạp dữ liệu mẫu trong `seed.ts`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `doc` | `Partial<IBook> \| Partial<IBook>[]` | Dữ liệu đầu sách cần thêm mới |
- **Return**: `Promise<IBook | IBook[]>` — Bản ghi đầu sách vừa tạo.

**`BookModel.findByIdAndUpdate()`**
- **Signature**: `BookModel.findByIdAndUpdate(id: string | Types.ObjectId, update: UpdateQuery<IBook>, options?: QueryOptions<IBook>): Query<IBook | null, IBook>`
- **Description**: Cập nhật thông tin đầu sách (`code`, `column`, `title`, `type`, `totalCopies`, `note`, `active`) hoặc cập nhật khi nhập đè qua Excel theo mã `code`, sau khi đã xác minh `BR-30` (`totalCopies >= openLoans`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `id` | `string \| Types.ObjectId` | Định danh đầu sách cần cập nhật |
  | `update` | `UpdateQuery<IBook>` | Dữ liệu thay đổi |
  | `options` | `QueryOptions<IBook>` | Tùy chọn truy vấn (`new: true`, `runValidators: true`) |
- **Return**: `Query<IBook | null, IBook>` — Document sau cập nhật hoặc `null`.

---

###### `4.6.2.2.1.4` Chi tiết lớp `LoanModel` (`ILoan`, `loanSchema` & `OPEN_LOAN_STATUSES`)

- **Tệp nguồn**: `backend/src/modules/loans/loan.model.ts`
- **Collection MongoDB**: `loans` (tùy chọn `{ timestamps: true }`)
- **Kiểu & hằng số xuất khẩu**:
  - `LoanStatus = 'PENDING_BORROW' | 'BORROWED' | 'PENDING_RETURN' | 'RETURNED' | 'BORROW_REJECTED' | 'CANCELLED'`
  - `OPEN_LOAN_STATUSES: LoanStatus[] = ['PENDING_BORROW', 'BORROWED', 'PENDING_RETURN']` (dùng chung ở `catalogService` và `loansService` để tính tồn kho khả dụng theo `BR-19` và giới hạn mượn theo `BR-15`, `BR-16`).
- **Chỉ mục phức hợp (`loanSchema.index`)**:
  1. `{ borrowerId: 1, status: 1 }`: Tối ưu kiểm tra số giao dịch mở của người mượn (`BR-15`), kiểm tra trùng đầu sách (`BR-16`) và lọc lịch sử cá nhân (`BR-37`).
  2. `{ status: 1, requestedAt: -1 }`: Tối ưu hàng đợi phê duyệt mượn/trả của Thủ thư theo thứ tự thời gian giảm dần.
  3. `{ bookId: 1, status: 1 }`: Tối ưu aggregation đếm số giao dịch mở trên từng đầu sách (`BR-18`, `BR-19`, `BR-30`, `BR-32`).

**Cấu trúc thuộc tính và chỉ mục (`loanSchema`)**:

| Thuộc tính | Kiểu TypeScript / Mongoose | Bắt buộc (`required`) | Mặc định, Ràng buộc & Chỉ mục |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | Khóa chính tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` |
| `borrowerId` | `Schema.Types.ObjectId` | Có | `ref: 'User'`, nằm trong index `{ borrowerId: 1, status: 1 }` |
| `bookId` | `Schema.Types.ObjectId \| null` | Không | `ref: 'Book', default: null`, nằm trong index `{ bookId: 1, status: 1 }` |
| `bookTitleSnapshot` | `String` | Có | Bản chụp tên sách tại thời điểm mượn (`BR-32`) |
| `bookLocationSnapshot` | `String` | Có | Bản chụp vị trí sách tại thời điểm mượn (`BR-32`) |
| `status` | `String` (`LoanStatus`) | Có | `enum` 6 trạng thái, `default: 'PENDING_BORROW'`, nằm trong 3 compound indexes |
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
| `version` | `Number` | Có | `default: 0` (khóa lạc quan tránh xử lý trùng `BR-36`) |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |

**Chi tiết các phương thức truy vấn & thao tác Mongoose của `LoanModel`**:

**`LoanModel.aggregate()`**
- **Signature**: `LoanModel.aggregate<T>(pipeline: PipelineStage[], options?: AggregateOptions): Aggregate<T[]>`
- **Description**: Thực thi Aggregation Pipeline trên collection `loans` nhằm nhóm theo `bookId` các giao dịch có `status` thuộc `OPEN_LOAN_STATUSES` để tính toán `openLoans` và `availableCopies = Math.max(0, totalCopies - openLoans)` theo thời gian thực (`BR-19`), phục vụ `catalogService.listBooks()`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `pipeline` | `PipelineStage[]` | Chuỗi các bước `$match`, `$group` đếm giao dịch mở theo `bookId` |
  | `options` | `AggregateOptions` | Tùy chọn tổng hợp (ví dụ gắn `session` khi chạy trong transaction) |
- **Return**: `Aggregate<T[]>` — Mảng đối tượng `{ _id: ObjectId, count: number }`.

**`LoanModel.countDocuments()`**
- **Signature**: `LoanModel.countDocuments(filter: FilterQuery<ILoan>, options?: QueryOptions): Query<number, ILoan>`
- **Description**: Đếm số giao dịch mở của người mượn (`BR-15`: tối đa 2 quyển), kiểm tra trùng đầu sách đang mở (`BR-16`), hoặc đếm số giao dịch mở của một đầu sách trước khi cập nhật số lượng (`BR-30`) hay xóa sách (`BR-32`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<ILoan>` | Bộ lọc đếm (ví dụ `{ borrowerId, status: { $in: OPEN_LOAN_STATUSES } }`) |
  | `options` | `QueryOptions` | Tùy chọn phiên giao dịch `{ session }` |
- **Return**: `Query<number, ILoan>` — Tổng số bản ghi giao dịch khớp điều kiện.

**`LoanModel.findOneAndUpdate()`**
- **Signature**: `LoanModel.findOneAndUpdate(filter: FilterQuery<ILoan>, update: UpdateQuery<ILoan>, options?: QueryOptions<ILoan>): Query<ILoan | null, ILoan>`
- **Description**: Chuyển trạng thái phiếu mượn theo cơ chế Optimistic Concurrency Control (`version`) và ràng buộc trạng thái hiện tại (`BR-36`), đồng thời tăng `version` bằng `$inc: { version: 1 }` trong các thao tác hủy yêu cầu (`BR-22`), gửi yêu cầu trả, và duyệt/từ chối mượn/trả (`BR-20`, `BR-23`, `BR-24`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<ILoan>` | Bộ lọc nguyên tử gồm `{ _id, status, version }` (tùy luồng) |
  | `update` | `UpdateQuery<ILoan>` | Trạng thái mới, mốc thời gian, người duyệt, `$inc: { version: 1 }` |
  | `options` | `QueryOptions<ILoan>` | Tùy chọn `{ new: true, session }` |
- **Return**: `Query<ILoan | null, ILoan>` — Phiếu mượn sau chuyển trạng thái hoặc `null` nếu có xung đột đồng thời (`409`).

---

###### `4.6.2.2.1.5` Chi tiết lớp `NotificationModel` (`INotification` & `notificationSchema`)

- **Tệp nguồn**: `backend/src/modules/notifications/notification.model.ts`
- **Collection MongoDB**: `notifications` (tùy chọn `{ timestamps: true }`)
- **Kiểu phụ trợ**: `NotificationTarget = 'loans' | 'approvals' | 'account' | 'history' | 'books' | 'none'`
- **Chỉ mục phức hợp**: `{ recipientId: 1, createdAt: -1 }` giúp truy vấn danh sách thông báo mới nhất của từng người dùng với tốc độ cao.

**Cấu trúc thuộc tính và chỉ mục (`notificationSchema`)**:

| Thuộc tính | Kiểu TypeScript / Mongoose | Bắt buộc (`required`) | Mặc định, Ràng buộc & Chỉ mục |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | Khóa chính tự sinh bởi MongoDB |
| `legacyId` | `String` | Không | `index: true, sparse: true` |
| `recipientId` | `Schema.Types.ObjectId` | Có | `ref: 'User'`, nằm trong index `{ recipientId: 1, createdAt: -1 }` |
| `type` | `String` | Có | Mã loại sự kiện thông báo (ví dụ `WELCOME`, `NEW_LOAN_REQUEST`, `PENDING_ACCOUNT`, `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, ...) |
| `message` | `String` | Có | Nội dung thông báo tiếng Việt hiển thị trên UI (`BR-13`) |
| `targetResource` | `String` (`NotificationTarget`) | Không | `enum: ['loans', 'approvals', 'account', 'history', 'books', 'none']`, `default: 'none'` |
| `readAt` | `Date \| null` | Không | `default: null` (`null` = chưa đọc; gán `Date` khi đánh dấu đã đọc) |
| `createdAt` | `Date` | Tự động | Sinh bởi `{ timestamps: true }`, nằm trong index `{ recipientId: 1, createdAt: -1 }` |
| `updatedAt` | `Date` | Tự động | Cập nhật bởi `{ timestamps: true }` |

**Chi tiết các phương thức truy vấn & thao tác Mongoose của `NotificationModel`**:

**`NotificationModel.create()` & `NotificationModel.insertMany()`**
- **Signature**: `NotificationModel.create(doc: Partial<INotification>): Promise<INotification>` / `NotificationModel.insertMany(docs: Partial<INotification>[]): Promise<INotification[]>`
- **Description**: Tạo mới một thông báo đơn lẻ (khi duyệt/từ chối đơn lẻ hoặc duyệt mượn/trả) hoặc chèn hàng loạt nhiều thông báo trong luồng PHT `bulkReviewAccounts()` (`BR-13`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `doc` / `docs` | `Partial<INotification>` \| `Partial<INotification>[]` | Thông báo chứa `recipientId`, `type`, `message`, `targetResource` |
- **Return**: `Promise<INotification>` / `Promise<INotification[]>` — Bản ghi thông báo đã lưu.

**`NotificationModel.find()` & `NotificationModel.findOneAndUpdate()`**
- **Signature**: `NotificationModel.find(filter: FilterQuery<INotification>): Query<INotification[], INotification>` / `NotificationModel.findOneAndUpdate(filter: FilterQuery<INotification>, update: UpdateQuery<INotification>, options?: QueryOptions): Query<INotification | null, INotification>`
- **Description**: Truy vấn danh sách thông báo theo `recipientId` sắp xếp giảm dần theo `createdAt` (tận dụng index `{ recipientId: 1, createdAt: -1 }`), và cập nhật `readAt` khi người dùng đánh dấu đã đọc với điều kiện kiểm tra quyền sở hữu `{ _id, recipientId }`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<INotification>` | Bộ lọc theo `recipientId` (và `_id` khi đánh dấu đã đọc) |
  | `update` | `UpdateQuery<INotification>` | `{ $set: { readAt: new Date() } }` |
- **Return**: Danh sách `INotification[]` hoặc document `INotification` đã cập nhật.

---

###### `4.6.2.2.1.6` Chi tiết lớp `AuditEventModel` (`IAuditEvent` & `auditEventSchema`)

- **Tệp nguồn**: `backend/src/modules/audit/audit.model.ts`
- **Collection MongoDB**: `auditevents` (schema chỉ đọc/bổ sung thêm — append-only theo `BR-35`, không sử dụng `{ timestamps: true }` mà lưu trường `timestamp` riêng biệt)
- **Chỉ mục (`auditEventSchema.index`)**:
  1. `{ timestamp: -1 }`: Tối ưu truy vấn nhật ký mới nhất theo phân trang con trỏ (cursor pagination).
  2. `{ actorId: 1, timestamp: -1 }`: Tối ưu lọc nhật ký theo người thực hiện.
  3. `{ targetType: 1, targetId: 1 }`: Tối ưu truy vết lịch sử tác động lên một thực thể cụ thể (`User`, `Book`, `Loan`, `System`).

**Cấu trúc thuộc tính và chỉ mục (`auditEventSchema`)**:

| Thuộc tính | Kiểu TypeScript / Mongoose | Bắt buộc (`required`) | Mặc định, Ràng buộc & Chỉ mục |
| :--- | :--- | :--- | :--- |
| `_id` | `Types.ObjectId` | Có | Khóa chính tự sinh bởi MongoDB |
| `actorId` | `Schema.Types.ObjectId \| null` | Không | `ref: 'User', default: null` (`null` đối với tác nhân `'SYSTEM'`), index `{ actorId: 1, timestamp: -1 }` |
| `actorRole` | `String` (`Role \| 'SYSTEM'`) | Có | `enum: ['HSSV', 'CB', 'NV', 'GV', 'TT', 'PHT', 'AD', 'SYSTEM']` |
| `action` | `String` | Có | Mã hành động kiểm toán (ví dụ `ACCOUNT_REJECTED`, `LOAN_APPROVED`, `DEV_SEED`, ...) |
| `targetType` | `String` | Có | Loại đối tượng chịu tác động (`User`, `Book`, `Loan`, `System`), index `{ targetType: 1, targetId: 1 }` |
| `targetId` | `String` | Có | Định danh đối tượng dưới dạng chuỗi, index `{ targetType: 1, targetId: 1 }` |
| `timestamp` | `Date` | Có | `default: () => new Date()`, index `{ timestamp: -1 }` |
| `reason` | `String` | Không | Lý do kèm theo (bắt buộc khi từ chối `BR-12`, `BR-35`) |
| `correlationId` | `String` | Không | Mã truy vết yêu cầu HTTP liên kết với log hệ thống |

**Chi tiết các phương thức truy vấn & thao tác Mongoose của `AuditEventModel`**:

**`AuditEventModel.create()` & `AuditEventModel.insertMany()`**
- **Signature**: `AuditEventModel.create(doc: Partial<IAuditEvent>): Promise<IAuditEvent>` / `AuditEventModel.insertMany(docs: Partial<IAuditEvent>[]): Promise<IAuditEvent[]>`
- **Description**: Ghi nhận sự kiện kiểm toán bất biến (`BR-35`) cho các hành động đăng ký, duyệt/từ chối tài khoản (đơn lẻ và hàng loạt `bulk-review`), quản trị sách, và luồng mượn/trả sách.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `doc` / `docs` | `Partial<IAuditEvent>` \| `Partial<IAuditEvent>[]` | Sự kiện kiểm toán gồm `actorId`, `actorRole`, `action`, `targetType`, `targetId`, `reason` |
- **Return**: `Promise<IAuditEvent>` / `Promise<IAuditEvent[]>` — Bản ghi nhật ký đã lưu.

**`AuditEventModel.find()`**
- **Signature**: `AuditEventModel.find(filter: FilterQuery<IAuditEvent>): Query<IAuditEvent[], IAuditEvent>`
- **Description**: Truy vấn danh sách nhật ký hành động chỉ đọc dành riêng cho vai trò Admin (`AD`) qua `GET /api/v1/admin/audit-events`, hỗ trợ lọc theo `actorId`, `action`, `targetType` và sắp xếp `{ timestamp: -1, _id: -1 }`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `filter` | `FilterQuery<IAuditEvent>` | Bộ lọc nhật ký kiểm toán và điều kiện con trỏ phân trang |
- **Return**: `Query<IAuditEvent[], IAuditEvent>` — Danh sách sự kiện kiểm toán giảm dần theo thời gian.

---

##### `4.6.2.2.2` Gói Hạ tầng, Middleware & Tiện ích dùng chung (Infrastructure, Middleware & Shared Utilities Package)

###### `4.6.2.2.2.1` Tổng quan gói Middleware & Shared (Infrastructure, Middleware & Shared Utilities Overview)

Gói này tập hợp các thành phần hạ tầng cắt ngang (cross-cutting concerns) bảo đảm tính ổn định kết nối cơ sở dữ liệu trong môi trường Serverless, an toàn xác thực JWT/RBAC, kiểm tra tính hợp lệ đầu vào bằng Zod, xử lý tải tệp `.xlsx` trên bộ nhớ RAM, chuẩn hóa định dạng lỗi HTTP JSON, động cơ đọc/ghi bảng tính Excel dùng chung và công cụ khởi tạo đặc tả/dữ liệu mẫu.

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

    AuthMiddleware ..> AuthPayload : "attaches req.user"
    AuthMiddleware ..> Errors : "throws 401"
    AuthorizeMiddleware ..> Errors : "throws 401 / 403"
    ValidateMiddleware ..> Errors : "throws 400"
    UploadMiddleware ..> Errors : "throws 400"
    Errors ..> AppError : "instantiates"
    ErrorHandler ..> AppError : "formats JSON + correlationId"
    SeedScript ..> DatabaseConfig : "calls connectDB()"
```

*Hình 4.23: Sơ đồ lớp gói Hạ tầng, Middleware & Tiện ích dùng chung (`Infrastructure, Middleware & Shared`, Figure 4.23)*

---

###### `4.6.2.2.2.2` Chi tiết `DatabaseConfig` (`connectDB()`)

- **Tệp nguồn**: `backend/src/config/db.ts`
- **Cơ chế kỹ thuật**: Sử dụng biến cấp module `connectionPromise: Promise<typeof mongoose> | null = null` để chia sẻ một lời hứa kết nối duy nhất giữa các lần gọi đồng thời trên môi trường Serverless (Vercel) và tránh mở thừa kết nối MongoDB. Nếu `mongoose.connection.readyState === 1`, hàm trả về ngay lập tức; nếu `MONGODB_URI` chưa được cấu hình, hàm ghi cảnh báo và bỏ qua kết nối an toàn; nếu `mongoose.connect(uri)` thất bại, khối `.catch()` đặt lại `connectionPromise = null` để các yêu cầu sau có thể thử kết nối lại.

**`connectDB()`**
- **Signature**: `export async function connectDB(): Promise<void>`
- **Description**: Khởi tạo hoặc tái sử dụng kết nối Mongoose tới MongoDB từ biến môi trường `process.env.MONGODB_URI`. Được gọi bởi middleware `/api` trong `index.ts`, tiến trình khởi động local server, và script `seed.ts`.
- **Parameter**: `N/A`
- **Return**: `Promise<void>` — Hoàn tất khi kết nối đã ở trạng thái `readyState === 1` (hoặc thoát êm nếu thiếu `MONGODB_URI`), ném lỗi kết nối nếu MongoDB không thể truy cập.

---

###### `4.6.2.2.2.3` Chi tiết `AuthMiddleware` & `AuthorizeMiddleware`

- **Tệp nguồn**: `backend/src/middleware/authenticate.ts`, `backend/src/middleware/authorize.ts`
- **Mở rộng kiểu toàn cục**: File `authenticate.ts` mở rộng `Express.Request` qua `declare global { namespace Express { interface Request { user?: AuthPayload; } } }` với `AuthPayload = { userId: string; role: string }`.

**`getJwtSecret()`**
- **Signature**: `export function getJwtSecret(): string`
- **Description**: Trả về khóa bí mật dùng để ký và xác minh JWT phiên đăng nhập từ biến môi trường `process.env.JWT_SECRET`, dự phòng bằng giá trị phát triển `'dev-clib-secret-change-in-prod'` khi chưa cấu hình biến môi trường.
- **Parameter**: `N/A`
- **Return**: `string` — Chuỗi khóa bí mật JWT.

**`authenticate()`**
- **Signature**: `export function authenticate(req: Request, _res: Response, next: NextFunction): void`
- **Description**: Middleware xác thực phiên người dùng trên các route được bảo vệ. Ưu tiên đọc token từ HttpOnly Cookie `req.cookies?.clib_session`, sau đó mới dự phòng bằng header `Authorization: Bearer <token>`. Xác minh token bằng `jwt.verify(token, getJwtSecret())`; nếu hợp lệ thì gán `req.user = payload` và gọi `next()`, ngược lại chuyển tiếp `Errors.unauthorized()` (`401 UNAUTHORIZED`) nếu thiếu token hoặc `'Invalid or expired session'` nếu token sai/hết hạn.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `req` | `Request` | Yêu cầu HTTP Express chứa cookies hoặc header `Authorization` |
  | `_res` | `Response` | Đối tượng phản hồi Express (không sử dụng trực tiếp) |
  | `next` | `NextFunction` | Hàm chuyển tiếp middleware hoặc chuyển lỗi tới `errorHandler` |
- **Return**: `void`

**`authorize()`**
- **Signature**: `export function authorize(...allowedRoles: string[]): (req: Request, _res: Response, next: NextFunction) => void`
- **Description**: Middleware Factory kiểm soát truy cập theo vai trò (RBAC) thực thi quy tắc phân quyền phía máy chủ (`BR-11`, `BR-28`, `BR-34`, `BR-37`). Kiểm tra sự tồn tại của `req.user` (nếu thiếu trả `401 UNAUTHORIZED`) và đối chiếu `allowedRoles.includes(req.user.role)` (nếu không thuộc tập vai trò cho phép thì chuyển tiếp `Errors.forbidden()` với HTTP `403 FORBIDDEN`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `...allowedRoles` | `string[]` | Danh sách mã vai trò hợp lệ được phép truy cập endpoint (ví dụ `'TT'`, `'PHT'`, `'AD'`) |
- **Return**: `(req: Request, _res: Response, next: NextFunction) => void` — Express middleware kiểm tra vai trò.

---

###### `4.6.2.2.2.4` Chi tiết `ValidateMiddleware` & `UploadMiddleware`

- **Tệp nguồn**: `backend/src/middleware/validate.ts`, `backend/src/middleware/upload.ts`

**`validate()`**
- **Signature**: `export function validate(schema: ZodSchema): (req: Request, _res: Response, next: NextFunction) => void`
- **Description**: Middleware Factory sử dụng thư viện `zod` để kiểm tra cấu trúc và ràng buộc dữ liệu đầu vào trên đồng thời `{ body: req.body, query: req.query, params: req.params }` thông qua `schema.safeParse(...)`. Khi không hợp lệ, middleware chuyển tiếp `Errors.validation('Request validation failed', { issues: result.error.issues })` (`400 VALIDATION_ERROR`) xuống `errorHandler`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `schema` | `ZodSchema` | Lược đồ Zod định nghĩa hình dạng `body`, `query` và `params` của endpoint |
- **Return**: `(req: Request, _res: Response, next: NextFunction) => void` — Express middleware xác thực đầu vào.

**`uploadExcelSingle()`**
- **Signature**: `export function uploadExcelSingle(req: Request, res: Response, next: NextFunction): void`
- **Description**: Middleware tiếp nhận một tệp bảng tính `.xlsx` duy nhất dưới tên trường form `file` thông qua `multer.memoryStorage()` (phù hợp với hệ thống tệp chỉ đọc trên Vercel Serverless). Giới hạn kích thước tối đa `10 * 1024 * 1024` bytes (`10 MB`), kiểm tra phần mở rộng `.xlsx` hoặc MIME type `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` / `application/octet-stream`. Các lỗi `LIMIT_FILE_SIZE`, sai định dạng, hoặc thiếu `req.file` đều được chuẩn hóa thành `Errors.validation(...)` (`400 VALIDATION_ERROR`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `req` | `Request` | Yêu cầu `multipart/form-data` chứa trường `file`; sau khi qua middleware sẽ có `req.file.buffer` |
  | `res` | `Response` | Đối tượng phản hồi Express |
  | `next` | `NextFunction` | Hàm chuyển tiếp hoặc báo lỗi |
- **Return**: `void`

---

###### `4.6.2.2.2.5` Chi tiết `ErrorHandling` (`AppError`, `Errors.*`, `errorHandler()`)

- **Tệp nguồn**: `backend/src/shared/errors.ts`, `backend/src/middleware/error-handler.ts`

**`AppError` (`constructor`)**
- **Signature**: `constructor(statusCode: number, code: string, message: string, details?: Record<string, unknown>)`
- **Description**: Lớp lỗi nghiệp vụ tùy biến kế thừa `Error` chuẩn của JavaScript (thiết lập `Object.setPrototypeOf(this, AppError.prototype)` để phép kiểm tra `err instanceof AppError` hoạt động chính xác sau khi biên dịch TypeScript). Lưu trữ mã trạng thái HTTP (`statusCode`), mã lỗi định danh máy (`code`), thông điệp (`message`) và chi tiết mở rộng (`details`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `statusCode` | `number` | Mã HTTP status (`400`, `401`, `403`, `404`, `409`) |
  | `code` | `string` | Mã lỗi chuẩn hóa (ví dụ `VALIDATION_ERROR`, `UNAUTHORIZED`, `CONFLICT`) |
  | `message` | `string` | Thông điệp mô tả lỗi |
  | `details` | `Record<string, unknown>` | Thông tin bổ sung như `issues` từ Zod (tùy chọn) |
- **Return**: `AppError`

**`Errors` (Factory Methods)**
- **Signature**:
  - `Errors.validation(message: string, details?: Record<string, unknown>): AppError`
  - `Errors.unauthorized(message?: string): AppError`
  - `Errors.forbidden(message?: string): AppError`
  - `Errors.notFound(resource?: string): AppError`
  - `Errors.conflict(code: string, message: string, details?: Record<string, unknown>): AppError`
- **Description**: Tập hợp các phương thức khởi tạo nhanh `AppError` theo đúng mã HTTP chuẩn: `validation` -> `400 VALIDATION_ERROR`; `unauthorized` -> `401 UNAUTHORIZED` (mặc định `'Authentication required'`); `forbidden` -> `403 FORBIDDEN` (mặc định `'Insufficient permissions'`); `notFound` -> `404 NOT_FOUND` (mặc định `'${resource} not found'`); `conflict` -> `409` kèm mã `code` đặc thù nghiệp vụ (như trùng CCCD/SĐT, hết sách khả dụng, thao tác trùng `BR-36`).
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `message` / `resource` / `code` | `string` | Thông điệp lỗi, tên tài nguyên hoặc mã xung đột nghiệp vụ |
  | `details` | `Record<string, unknown>` | Chi tiết bổ sung cho lỗi `400` hoặc `409` (tùy chọn) |
- **Return**: `AppError`

**`errorHandler()`**
- **Signature**: `export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void`
- **Description**: Middleware xử lý lỗi cuối cùng của Express trong `index.ts`. Lấy `correlationId` từ header `x-correlation-id` hoặc tự sinh `crypto.randomUUID()`. Nếu `err instanceof AppError`, trả JSON `{ error: { code, message, details, correlationId } }` với HTTP `err.statusCode`. Với mọi lỗi chưa được xử lý khác, ghi `console.error` kèm `correlationId` và trả HTTP `500` `{ error: { code: 'INTERNAL_SERVER_ERROR', message: 'An unexpected error occurred', correlationId } }`, không để lộ stack trace ra client.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `err` | `Error` | Đối tượng lỗi được ném từ route, controller, service hoặc middleware |
  | `req` | `Request` | Yêu cầu HTTP (dùng để đọc `x-correlation-id`) |
  | `res` | `Response` | Đối tượng phản hồi JSON lỗi chuẩn |
  | `_next` | `NextFunction` | Tham số bắt buộc đủ 4 đối số của Express error middleware |
- **Return**: `void`

---

###### `4.6.2.2.2.6` Chi tiết `ExcelSharedEngine` (`shared/excel.ts`)

- **Tệp nguồn**: `backend/src/shared/excel.ts`
- **Các kiểu dữ liệu xuất khẩu**:
  - `ImportRowError`: `{ row: number; message: string }`
  - `ImportSummary`: `{ totalRows: number; createdCount: number; updatedCount: number; skippedCount: number; errors: ImportRowError[] }`
  - `ExcelColumnDef`: `{ header: string; key: string; width: number; numFmt?: string }`

**`normalizeHeader()`**
- **Signature**: `export function normalizeHeader(value: unknown): string`
- **Description**: Chuẩn hóa tiêu đề cột Excel thành chuỗi chữ thường không dấu (dùng `normalize('NFD')`, loại bỏ dấu thanh tiếng Việt, chuyển `đ/Đ` thành `d`, thay thế ký tự không phải chữ-số bằng khoảng trắng và cắt khoảng trắng thừa) nhằm nhận diện linh hoạt cả tiêu đề tiếng Việt lẫn tiếng Anh khi nhập file `.xlsx`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `value` | `unknown` | Giá trị thô đọc từ ô tiêu đề dòng 1 của trang tính |
- **Return**: `string` — Khóa tiêu đề đã chuẩn hóa (ví dụ `'Mã sách'` -> `'ma sach'`).

**`cellToString()`**
- **Signature**: `export function cellToString(value: ExcelJS.CellValue): string`
- **Description**: Trích xuất chuỗi văn bản thuần từ mọi kiểu ô của thư viện `exceljs`: chuỗi, số, boolean, `Date` (định dạng `YYYY-MM-DD`), đối tượng `richText`, ô công thức có `result` (gọi đệ quy `cellToString`), hoặc hyperlink có `text`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `value` | `ExcelJS.CellValue` | Giá trị ô dữ liệu bất kỳ trong ExcelJS |
- **Return**: `string` — Chuỗi đã cắt khoảng trắng hai đầu (`''` nếu ô rỗng).

**`buildWorkbookBuffer()`**
- **Signature**: `export async function buildWorkbookBuffer(sheetName: string, columns: ExcelColumnDef[], rows: Record<string, unknown>[]): Promise<Buffer>`
- **Description**: Tạo tệp `.xlsx` trong bộ nhớ bằng `ExcelJS.Workbook`, định kiểu hàng tiêu đề (chữ đậm, nền xám `#FFEFEFEF`, viền dưới mỏng `#FFC8C8CC`), đổ các dòng dữ liệu, áp dụng định dạng `numFmt` (như `'@'` giữ số 0 đầu cho SĐT và CCCD) và xuất ra `Buffer` nhị phân phục vụ phản hồi tải xuống tại `GET /api/v1/staff/books/export` và `GET /api/v1/staff/accounts/export`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `sheetName` | `string` | Tên trang tính (worksheet) |
  | `columns` | `ExcelColumnDef[]` | Định nghĩa tiêu đề, khóa ánh xạ, độ rộng và định dạng số |
  | `rows` | `Record<string, unknown>[]` | Danh sách đối tượng dữ liệu từng dòng |
- **Return**: `Promise<Buffer>` — Bộ đệm nhị phân tệp `.xlsx`.

**`parseFirstSheet()`**
- **Signature**: `export async function parseFirstSheet(buffer: Buffer): Promise<{ headers: string[]; rows: Array<{ rowNumber: number; values: Record<string, string> }> }>`
- **Description**: Nạp bộ đệm `.xlsx` bằng `workbook.xlsx.load(...)`, đọc trang tính đầu tiên (`worksheets[0]`), chuẩn hóa hàng tiêu đề dòng 1 bằng `normalizeHeader(cellToString(...))`, sau đó duyệt từ dòng 2 đến `sheet.rowCount`, bỏ qua các dòng hoàn toàn trống và trả về mảng dòng kèm số thứ tự dòng gốc (`rowNumber`) để báo lỗi chính xác từng dòng trong `ImportSummary`.
- **Parameter**:
  | Name | Type | Description |
  | :--- | :--- | :--- |
  | `buffer` | `Buffer` | Bộ đệm nhị phân tệp `.xlsx` do `uploadExcelSingle` nạp vào RAM |
- **Return**: `Promise<{ headers: string[]; rows: Array<{ rowNumber: number; values: Record<string, string> }> }>` — Danh sách tiêu đề đã chuẩn hóa và các dòng dữ liệu hợp lệ kèm `rowNumber`.

---

###### `4.6.2.2.2.7` Chi tiết `SeedScriptAndOpenApi` (`openapi.ts`, `scripts/seed.ts`)

- **Tệp nguồn**: `backend/src/openapi.ts`, `backend/src/scripts/seed.ts`

**`openApiSpec`**
- **Signature**: `export const openApiSpec: { openapi: string; info: { title: string; version: string; description: string }; servers: Array<{ url: string }>; paths: Record<string, Record<string, { summary: string }>> }`
- **Description**: Hằng số đặc tả OpenAPI `3.0.3` cho hệ thống `C-Libary API` (phiên bản `1.0.0`, server base `/api/v1`), được phục vụ trực tiếp tại endpoint công khai `GET /api/v1/openapi.json`. Đặc tả liệt kê đầy đủ 27 đường dẫn (34 HTTP operations) thuộc các phân hệ `/auth/*`, `/me/*`, `/books`, `/staff/books/*`, `/loans/*`, `/staff/loans/*`, `/staff/accounts/*`, `/admin/users/*`, `/notifications/*`, và `/admin/audit-events`.
- **Parameter**: `N/A`
- **Return**: Đối tượng JSON tuân thủ chuẩn OpenAPI 3.0.3.

**`runSeed()`**
- **Signature**: `async function runSeed(): Promise<void>`
- **Description**: Công cụ dòng lệnh (`npm run seed` trong `backend/package.json`) khởi tạo dữ liệu mẫu phát triển vào MongoDB. Thực thi các bước bảo vệ an toàn:
  1. Từ chối chạy và thoát (`process.exit(1)`) nếu `process.env.NODE_ENV === 'production'`.
  2. Gọi `await connectDB()`; nếu dữ liệu `UserModel` đã tồn tại và không có cờ CLI `--force`, dừng an toàn và ngắt kết nối Mongoose.
  3. Khi có cờ `--force`, xóa toàn bộ dữ liệu trên cả 5 collection (`UserModel`, `BookModel`, `LoanModel`, `NotificationModel`, `AuditEventModel`).
  4. Tạo 7 tài khoản mẫu với mật khẩu `'123456'` (băm bằng `bcryptjs` cost 10) và `hashCccd(...)`: `u-ad` (`AD`), `u-pht` (`PHT`), `u-tt` (`TT`), `u-hssv-1` (`HSSV`, `APPROVED`), `u-gv-1` (`GV`, `APPROVED`), `u-cb-1` (`CB`, `PENDING`), `u-nv-1` (`NV`, `REJECTED` kèm `rejectReason`).
  5. Tạo 6 đầu sách mẫu (`b-1`..`b-6`, thuộc các loại `TEXTBOOK`, `REFERENCE`, `NOVEL`, `OTHER`), 5 phiếu mượn mẫu (`l-1`..`l-5`, phủ các trạng thái `PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, `RETURNED` kèm snapshot và `version`), 3 thông báo mẫu (`n-1`..`n-3`), và 2 bản ghi nhật ký kiểm toán (`DEV_SEED`, `ACCOUNT_REJECTED`), sau đó ngắt kết nối `mongoose.disconnect()`.
- **Parameter**: `N/A` (đọc cờ dòng lệnh `process.argv.includes('--force')` và biến môi trường `NODE_ENV`, `MONGODB_URI`)
- **Return**: `Promise<void>`

---

##### `4.6.2.2.3` Gói Dịch vụ Nghiệp vụ (Business Services Package)

Gói Dịch vụ Nghiệp vụ (`Business Services Package`) đóng vai trò tầng xử lý logic nghiệp vụ trung tâm (Business Logic Layer) trên Application Server của hệ thống Thư viện số **C-Libary (C-Lib)**. Tầng này tách biệt hoàn toàn khỏi giao thức HTTP của tầng Controller và đảm nhận việc thực thi các quy tắc nghiệp vụ (`BR-01`–`BR-37`), kiểm soát toàn vẹn dữ liệu, điều phối giao dịch nguyên tử MongoDB (`mongoose.ClientSession`), phát sinh thông báo trong ứng dụng (`notificationService`), ghi nhật ký kiểm toán (`auditService`), cũng như xử lý nhập/xuất tệp Excel (`.xlsx`) thông qua các tiện ích dùng chung (`shared/excel.ts`).

Trong codebase `backend/src/modules/`, mỗi miền nghiệp vụ xuất khẩu một đối tượng service đơn lệ (singleton service object) cùng các hàm trợ giúp nội bộ (module-scoped helpers):
- `authService` (`backend/src/modules/auth/auth.service.ts`) — Đăng ký, xác thực JWT, quản lý hồ sơ cá nhân, gửi duyệt lại tài khoản bị từ chối và đổi mật khẩu.
- `accountsService` (`backend/src/modules/accounts/accounts.service.ts`) — Duyệt đơn lẻ/hàng loạt (`bulk-review`) cho Phó hiệu trưởng (PHT), quản trị tài khoản nội bộ/khóa tài khoản cho Admin (AD) và nhập/xuất danh sách tài khoản Excel.
- `catalogService` (`backend/src/modules/catalog/catalog.service.ts`) — Quản lý danh mục đầu sách, tính toán tồn kho khả dụng thời gian thực (`availableCopies`) qua Aggregation Pipeline và nhập/xuất danh mục sách Excel.
- `loansService` (`backend/src/modules/loans/loans.service.ts`) — Quản lý vòng đời phiếu mượn/trả sách với giao dịch nguyên tử khi tạo yêu cầu và cập nhật trạng thái lạc quan (`version`).
- `notificationService` (`backend/src/modules/notifications/notification.service.ts`) — Khởi tạo, truy vấn theo con trỏ và đánh dấu đã đọc thông báo trong ứng dụng.
- `auditService` (`backend/src/modules/audit/audit.service.ts`) — Ghi nhận và truy xuất nhật ký hành động bất biến (`AuditEventModel`).

---

###### `4.6.2.2.3.1` Tổng quan gói Business Services (Overview)

Sơ đồ lớp dưới đây mô tả cấu trúc các lớp/module dịch vụ nghiệp vụ trong `backend/src/modules/*/service.ts`, các phương thức công khai chính, cũng như mối quan hệ phụ thuộc sang gói Mô hình Dữ liệu (`Models`) và gói Tiện ích dùng chung (`Shared`).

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

    authService --> UserModel : "reads and writes"
    authService --> auditService : "logs actions"
    authService --> notificationService : "notifies PHT on resubmit"
    authService ..> Errors : "throws AppError"
    authService ..> AuthMiddleware : "uses getJwtSecret"

    accountsService --> UserModel : "reads and writes"
    accountsService --> AuditEventModel : "bulk insertMany"
    accountsService --> NotificationModel : "bulk insertMany"
    accountsService --> authService : "uses hashCccd"
    accountsService --> auditService : "logs actions"
    accountsService --> notificationService : "notifies users"
    accountsService ..> ExcelSharedEngine : "build and parse xlsx"
    accountsService ..> Errors : "throws AppError"

    catalogService --> BookModel : "reads and writes"
    catalogService --> LoanModel : "aggregates open loans"
    catalogService --> auditService : "logs actions"
    catalogService ..> ExcelSharedEngine : "build and parse xlsx"
    catalogService ..> Errors : "throws AppError"

    loansService --> LoanModel : "transaction and atomic update"
    loansService --> BookModel : "checks active book"
    loansService --> UserModel : "checks eligibility"
    loansService --> auditService : "logs actions"
    loansService --> notificationService : "notifies borrower"
    loansService ..> Errors : "throws AppError"

    notificationService --> NotificationModel : "reads and writes"
    notificationService ..> Errors : "throws AppError"

    auditService --> AuditEventModel : "creates and lists"
```

*Hình 4.24: Sơ đồ lớp gói Dịch vụ Nghiệp vụ (`Business Services`, Figure 4.24).*

---

###### `4.6.2.2.3.2` Chi tiết lớp `authService` (`authService` Class Detail)

Module `backend/src/modules/auth/auth.service.ts` chịu trách nhiệm bảo mật định danh người dùng (băm CCCD bằng SHA-256, băm mật khẩu bằng `bcryptjs` với cost factor `10`, cấp phát JWT thời hạn `7d`), loại bỏ trường nhạy cảm (`passwordHash`, `cccdHash`) trước khi trả về tầng Controller, và xử lý quy trình người mượn bị từ chối cập nhật ảnh/thông tin để gửi duyệt lại (`BR-14`). Hằng số nội bộ `BORROWER_ROLES: Role[] = ['HSSV', 'CB', 'NV', 'GV']` được dùng để giới hạn quyền tự gửi duyệt lại hồ sơ.

**`hashCccd()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `export function hashCccd(cccd: string): string` |
| **Description** | Chuẩn hóa chuỗi số Căn cước công dân (loại bỏ toàn bộ khoảng trắng và cắt khoảng trắng hai đầu) rồi băm một chiều bằng thuật toán SHA-256 ở hệ thập lục phân (`hex`) nhằm bảo vệ dữ liệu định danh cá nhân khi lưu trữ và truy vấn (`BR-04`, `BR-08`). Được tái sử dụng bởi `accountsService`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `string` — Chuỗi băm SHA-256 gồm 64 ký tự hex. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `cccd` | `string` | Số CCCD thô cần chuẩn hóa và băm (12 chữ số hợp lệ hoặc chuỗi định danh đầu vào). |

**`sanitizeUser()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function sanitizeUser(user: any): Record<string, unknown>` *(hàm nội bộ module)* |
| **Description** | Chuyển đổi bản ghi Mongoose (`user.toObject()` nếu có, hoặc sao chép nông `{ ...user }`) và xóa bỏ hai trường mật thiết `passwordHash` cùng `cccdHash` trước khi trả dữ liệu người dùng ra bên ngoài tầng dịch vụ. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Record<string, unknown>` — Đối tượng người dùng an toàn không chứa mật khẩu băm và mã băm CCCD. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `user` | `any` | Tài liệu `IUser` từ Mongoose hoặc đối tượng thuần chứa thông tin tài khoản. |

**`register()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async register(input: { name: string; phone: string; cccd: string; password: string; role: BorrowerRole; className?: string; birthYear?: number; department?: string; avatarRef?: string | null; }): Promise<Record<string, unknown>>` |
| **Description** | Thực hiện đăng ký tài khoản mới cho một trong 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV` theo `BR-01`). Băm CCCD qua `hashCccd()`, kiểm tra trùng lặp `phone` hoặc `cccdHash` trong `UserModel` (`BR-04`, `BR-05`) — nếu đã tồn tại thì ném `Errors.conflict('ACCOUNT_ALREADY_EXISTS', ...)` (HTTP `409`). Băm mật khẩu bằng `bcrypt.hash(input.password, 10)` (`BR-06`), tạo bản ghi mới với `status: 'PENDING'`, `isLocked: false`, `consentAt: new Date()`, `mustChangePassword: false` (`BR-02`, `BR-03`, `BR-10`), ghi nhận nhật ký `USER_REGISTER` qua `auditService.log()` (`BR-35`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng đã được loại bỏ `passwordHash` và `cccdHash` qua `sanitizeUser()`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `input.name` | `string` | Họ và tên người đăng ký. |
| `input.phone` | `string` | Số điện thoại 10 chữ số bắt đầu bằng `0` (`BR-05`). |
| `input.cccd` | `string` | Số CCCD 12 chữ số (`BR-04`). |
| `input.password` | `string` | Mật khẩu gốc tối thiểu 8 ký tự gồm cả chữ và số (`BR-06`). |
| `input.role` | `BorrowerRole` | Vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`). |
| `input.className` | `string \| undefined` | Tên lớp (bắt buộc khi `role === 'HSSV'`, `BR-02`). |
| `input.birthYear` | `number \| undefined` | Năm sinh (áp dụng cho `HSSV`, `BR-02`). |
| `input.department` | `string \| undefined` | Khoa/Đơn vị công tác (áp dụng cho `CB`, `NV`, `GV`, `BR-03`). |
| `input.avatarRef` | `string \| null \| undefined` | Chuỗi Data URL (base64) ảnh chân dung người dùng (`BR-07`), mặc định `null`. |

**`login()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async login(identifier: string, password: string): Promise<{ token: string; user: Record<string, unknown> }>` |
| **Description** | Xác thực đăng nhập theo số CCCD (băm qua `hashCccd(identifier)`, `BR-08`) hoặc số điện thoại (`identifier.trim()`). Nếu không tìm thấy tài khoản hoặc `bcrypt.compare()` thất bại thì ném `Errors.unauthorized('Invalid credentials')` (HTTP `401`). Nếu `user.isLocked === true` thì ném `Errors.forbidden('Account is locked by administrator')` (HTTP `403`). Khi hợp lệ, ký JWT chứa `{ userId, role }` bằng `getJwtSecret()` với thời hạn `7d`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ token: string; user: Record<string, unknown> }>` — JWT token phiên đăng nhập và thông tin người dùng đã làm sạch (`sanitizeUser`). |

| Name | Type | Description |
| :--- | :--- | :--- |
| `identifier` | `string` | Số CCCD (12 chữ số) hoặc số điện thoại đăng nhập. |
| `password` | `string` | Mật khẩu dạng thuần do người dùng nhập. |

**`getMe()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async getMe(userId: string): Promise<Record<string, unknown>>` |
| **Description** | Truy vấn thông tin tài khoản hiện tại theo `userId` từ `UserModel.findById()`. Nếu không tìm thấy bản ghi, ném `Errors.notFound('User')` (HTTP `404`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng hiện tại đã loại bỏ trường mật thiết. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `userId` | `string` | Định danh `_id` của tài khoản đã xác thực từ JWT. |

**`updateProfile()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async updateProfile(userId: string, updates: { name?: string; phone?: string; cccd?: string; className?: string; department?: string; birthYear?: number; avatarRef?: string | null; resubmit?: boolean; }): Promise<Record<string, unknown>>` |
| **Description** | Cập nhật hồ sơ cá nhân của người dùng hiện tại. Kiểm tra `isRejectedBorrower = (user.status === 'REJECTED' && BORROWER_ROLES.includes(user.role))`. Nếu payload có thay đổi `avatarRef`, `phone`, `cccd` hoặc `resubmit` mà không phải người mượn đang ở trạng thái `REJECTED`, ném `Errors.forbidden(...)` (HTTP `403`). Với người mượn bị từ chối (`BR-14`), phương thức kiểm tra định dạng/tính duy nhất của `phone` (`/^0\d{9}$/`), `cccd` (`/^\d{12}$/`), cập nhật `avatarRef`, và nếu `updates.resubmit !== false` sẽ chuyển `status` về `'PENDING'`, xóa `rejectReason`, lưu tài liệu, ghi nhật ký `ACCOUNT_RESUBMITTED` (`BR-35`), đồng thời truy vấn toàn bộ `PHT` đang mở khóa (`{ role: 'PHT', isLocked: false }`) để gửi thông báo `ACCOUNT_RESUBMITTED` (đích `'approvals'`) thông qua `notificationService.notify()`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng sau khi cập nhật và làm sạch qua `sanitizeUser()`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `userId` | `string` | Định danh `_id` của người dùng đang đăng nhập. |
| `updates.name` | `string \| undefined` | Họ tên mới (được cắt khoảng trắng đầu/cuối). |
| `updates.phone` | `string \| undefined` | SĐT mới (chỉ cho phép khi `REJECTED` borrower; phải khớp `/^0\d{9}$/` và chưa trùng tài khoản khác). |
| `updates.cccd` | `string \| undefined` | Số CCCD mới (chỉ cho phép khi `REJECTED` borrower; phải khớp `/^\d{12}$/` và chưa trùng `cccdHash`). |
| `updates.className` | `string \| undefined` | Tên lớp mới. |
| `updates.department` | `string \| undefined` | Khoa/Đơn vị mới. |
| `updates.birthYear` | `number \| undefined` | Năm sinh mới. |
| `updates.avatarRef` | `string \| null \| undefined` | Ảnh chân dung mới (chỉ cho phép khi `REJECTED` borrower). |
| `updates.resubmit` | `boolean \| undefined` | Cờ gửi duyệt lại hồ sơ (mặc định `resubmit !== false` sẽ tự động chuyển về `PENDING`). |

**`changePassword()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void>` |
| **Description** | Đổi mật khẩu cho người dùng đang đăng nhập. Truy vấn `UserModel.findById()`, đối chiếu `currentPassword` bằng `bcrypt.compare()` — nếu sai ném `Errors.unauthorized('Current password is incorrect')` (HTTP `401`). Băm `newPassword` với cost `10`, đặt `mustChangePassword = false`, lưu tài liệu và ghi nhật ký `PASSWORD_CHANGED` qua `auditService.log()`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<void>` — Không trả dữ liệu thân; hoàn tất cập nhật mật khẩu. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `userId` | `string` | Định danh `_id` của tài khoản đổi mật khẩu. |
| `currentPassword` | `string` | Mật khẩu hiện tại cần xác minh. |
| `newPassword` | `string` | Mật khẩu mới (đã qua kiểm tra ràng buộc độ dài/ký tự ở tầng middleware `validate`). |

---

###### `4.6.2.2.3.3` Chi tiết lớp `accountsService` (`accountsService` Class Detail)

Module `backend/src/modules/accounts/accounts.service.ts` xử lý các nghiệp vụ quản trị thành viên và người dùng nội bộ: danh sách kiểm duyệt cho PHT/TT/AD, duyệt hoặc từ chối tài khoản đơn lẻ (`reviewAccount`) và hàng loạt (`bulkReviewAccounts` với lý do từ chối tối thiểu 10 ký tự theo `BR-12`), xuất/nhập Excel danh sách tài khoản người mượn (`exportAccountsExcel`, `importAccountsExcel`), cũng như tạo và cập nhật tài khoản nhân sự/khóa tài khoản bởi Admin (`adminCreateUser`, `adminUpdateUser`).

**Nhóm hàm trợ giúp chuẩn hóa dữ liệu Excel (Module Helper Functions):**

**`parseBorrowerRole()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function parseBorrowerRole(raw: string): { role?: BorrowerRole; error?: string }` *(hàm nội bộ module)* |
| **Description** | Chuẩn hóa chuỗi vai trò từ ô Excel qua `normalizeHeader()`, ánh xạ sang mã `HSSV`, `CB`, `NV`, `GV` (hỗ trợ cả mã viết tắt và tên tiếng Việt không dấu). Từ chối vai trò nội bộ (`TT`, `PHT`, `AD`) khi nhập từ Excel vì PHT chỉ được nhập tài khoản người mượn (`BR-01`, `BR-11`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `{ role?: BorrowerRole; error?: string }` — Đối tượng chứa `role` hợp lệ hoặc thông báo `error`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Vai trò` trong tệp Excel. |

**`parseAccountStatus()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function parseAccountStatus(raw: string): { status?: AccountStatus; error?: string }` *(hàm nội bộ module)* |
| **Description** | Chuẩn hóa chuỗi trạng thái từ ô Excel qua `normalizeHeader()`, ánh xạ về `'PENDING'` (mặc định nếu ô rỗng), `'APPROVED'` hoặc `'REJECTED'`. Chặn giá trị `'Bị khóa'` / `'Locked'` khi nhập từ Excel. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `{ status?: AccountStatus; error?: string }` — Đối tượng chứa `status` hợp lệ hoặc thông báo `error`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Trạng thái` trong tệp Excel. |

**`normalizePhoneCell()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function normalizePhoneCell(raw: string): string` *(hàm nội bộ module)* |
| **Description** | Loại bỏ mọi ký tự không phải chữ số; nếu chuỗi còn đúng 9 chữ số và không bắt đầu bằng `'0'` (trường hợp Excel tự động cắt số `0` đầu của ô dạng số) thì tự động ghép lại tiền tố `'0'`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `string` — Chuỗi số điện thoại chỉ gồm các chữ số sau chuẩn hóa. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `SĐT` trong Excel. |

**`normalizeCccdCell()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function normalizeCccdCell(raw: string): string` *(hàm nội bộ module)* |
| **Description** | Cắt khoảng trắng hai đầu và lọc chữ số; nếu chuỗi gốc toàn chữ số và có độ dài từ `1` đến `11` (do Excel mất số `0` ở đầu), tự động đệm thêm `'0'` ở bên trái (`padStart(12, '0')`) để khôi phục đủ 12 chữ số. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `string` — Chuỗi số CCCD đã chuẩn hóa hoặc chuỗi rỗng nếu ô trống. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Số CCCD` trong Excel. |

**`pickField()`, `hasHeader()`, `sanitize()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `pickField(values: Record<string, string>, aliases: string[]): string`; `hasHeader(headers: string[], aliases: string[]): boolean`; `sanitize(user: any): Record<string, unknown>` |
| **Description** | Các hàm nội bộ hỗ trợ ánh xạ cột Excel linh hoạt theo danh sách khóa đồng nghĩa đã chuẩn hóa (`pickField`, `hasHeader`) và loại bỏ `passwordHash`, `cccdHash` khỏi đối tượng `User` (`sanitize`). |
| **Parameter** | `values` (`Record<string, string>`), `headers` (`string[]`), `aliases` (`string[]`), `user` (`any`). |
| **Return** | Giá trị chuỗi đầu tiên khớp alias (`string`), cờ tồn tại cột (`boolean`), hoặc đối tượng người dùng đã làm sạch. |

**Các phương thức nghiệp vụ của `accountsService`:**

**`listForReview()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async listForReview(status?: AccountStatus, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Description** | Truy vấn danh sách tài khoản phục vụ PHT duyệt thành viên (`BR-11`), Thủ thư xem thành viên (`BR-34`) hoặc Admin quản lý người dùng. Lọc tùy chọn theo `status` và phân trang con trỏ (`_id < cursor`), loại bỏ `passwordHash` và `cccdHash`, sắp xếp giảm dần theo `{ createdAt: -1, _id: -1 }`. Lấy `limit + 1` bản ghi để xác định `nextCursor`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách tài khoản dạng `.lean()` và con trỏ trang tiếp theo (`null` nếu hết). |

| Name | Type | Description |
| :--- | :--- | :--- |
| `status` | `AccountStatus \| undefined` | Trạng thái cần lọc (`PENDING`, `APPROVED`, `REJECTED`). Bỏ qua nếu lấy tất cả. |
| `limit` | `number` | Số bản ghi tối đa trên một trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước để phân trang con trỏ. |

**`reviewAccount()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async reviewAccount(targetUserId: string, decision: 'APPROVE' | 'REJECT', reason: string | undefined, actorId: string, actorRole: Role): Promise<Record<string, unknown>>` |
| **Description** | Xử lý duyệt hoặc từ chối một tài khoản đăng ký (`BR-11`). Khi `decision === 'REJECT'`, bắt buộc có `reason` không rỗng (`Errors.validation(...)`, phối hợp Zod tối thiểu 10 ký tự theo `BR-12`). Cập nhật `status` (`APPROVED` hoặc `REJECTED`) và `rejectReason`, lưu `UserModel`, ghi nhật ký `ACCOUNT_APPROVED`/`ACCOUNT_REJECTED` qua `auditService.log()` (`BR-35`), gửi thông báo tới `targetUserId` qua `notificationService.notify()` với đích `'account'` (`BR-13`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Tài khoản sau kiểm duyệt đã loại bỏ trường nhạy cảm. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `targetUserId` | `string` | Định danh `_id` của tài khoản được duyệt/từ chối. |
| `decision` | `'APPROVE' \| 'REJECT'` | Quyết định phê duyệt hoặc từ chối. |
| `reason` | `string \| undefined` | Lý do từ chối (bắt buộc khi `decision === 'REJECT'`). |
| `actorId` | `string` | Định danh `_id` của người thực hiện (PHT). |
| `actorRole` | `Role` | Vai trò của người thực hiện (`'PHT'`). |

**`bulkReviewAccounts()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async bulkReviewAccounts(userIds: string[], decision: 'APPROVE' | 'REJECT', reason: string | undefined, actorId: string, actorRole: Role): Promise<{ updatedCount: number; skippedCount: number; updatedIds: string[] }>` |
| **Description** | Thực hiện phê duyệt hoặc từ chối hàng loạt (Mass Decline / Mass Approve) các hồ sơ người mượn đang ở trạng thái `PENDING` (`BR-11`, `BR-36`). Nếu `decision === 'REJECT'`, kiểm tra bắt buộc `cleanReason.length >= 10` (`BR-12`), ném `Errors.validation('Lý do từ chối cần tối thiểu 10 ký tự')` nếu không đạt. Lọc trùng `userIds` và chỉ giữ `ObjectId` hợp lệ có `status: 'PENDING'` và `role` thuộc `BORROWER_ROLES`. Cập nhật đồng loạt bằng `UserModel.updateMany()` (đặt `APPROVED` + `$unset: { rejectReason: 1 }` hoặc `REJECTED` + `rejectReason`), ghi hàng loạt nhật ký qua `AuditEventModel.insertMany()` (`BR-35`) và thông báo hàng loạt qua `NotificationModel.insertMany()` (`BR-13`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ updatedCount: number; skippedCount: number; updatedIds: string[] }>` — Số hồ sơ đã cập nhật, số hồ sơ bị bỏ qua (không hợp lệ hoặc không ở trạng thái `PENDING`) và danh sách ID đã cập nhật. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `userIds` | `string[]` | Mảng định danh `_id` của các tài khoản được chọn để xử lý hàng loạt. |
| `decision` | `'APPROVE' \| 'REJECT'` | Quyết định hàng loạt (`APPROVE` hoặc `REJECT`). |
| `reason` | `string \| undefined` | Lý do từ chối chung áp dụng cho tất cả hồ sơ (tối thiểu 10 ký tự khi `REJECT`). |
| `actorId` | `string` | Định danh `_id` của PHT thực hiện thao tác. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'PHT'`). |

**`exportAccountsExcel()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async exportAccountsExcel(options: { status?: AccountStatus; template?: boolean; actorId: string; actorRole: Role; }): Promise<Buffer>` |
| **Description** | Tạo tệp Excel `.xlsx` (sheet `'TaiKhoan'`) gồm 11 cột chuẩn (`Mã tài khoản`, `Họ tên`, `Vai trò`, `Lớp`, `Năm sinh`, `Khoa/Đơn vị`, `SĐT`, `Số CCCD`, `Trạng thái`, `Lý do từ chối`, `Ngày đăng ký`), định dạng văn bản `@` cho cột `SĐT` và `Số CCCD`. Nếu `options.template === true`, bổ sung cột `Mật khẩu` và trả về tệp mẫu chứa 2 dòng minh họa (`HSSV` và `GV`) không ghi nhật ký. Ngược lại, truy vấn các tài khoản thuộc `BORROWER_ROLES` (lọc theo `status` nếu có), để trống cột `Số CCCD` vì lý do bảo mật, hiển thị `'Bị khóa'` nếu `isLocked === true`, ghi nhật ký `ACCOUNTS_EXPORTED` (`targetId: count:<n>`) và xuất `Buffer` qua `buildWorkbookBuffer()`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Buffer>` — Bộ đệm nhị phân tệp `.xlsx` sẵn sàng trả về qua HTTP download. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `options.status` | `AccountStatus \| undefined` | Lọc trạng thái tài khoản khi xuất danh sách thực tế. |
| `options.template` | `boolean \| undefined` | `true` để xuất tệp Excel mẫu kèm dòng ví dụ và cột `Mật khẩu`. |
| `options.actorId` | `string` | Định danh `_id` của nhân sự yêu cầu xuất tệp. |
| `options.actorRole` | `Role` | Vai trò nhân sự yêu cầu xuất tệp. |

**`importAccountsExcel()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async importAccountsExcel(buffer: Buffer, actorId: string, actorRole: Role): Promise<ImportSummary>` |
| **Description** | Phân tích sheet đầu tiên của tệp Excel qua `parseFirstSheet(buffer)`. Kiểm tra tệp không rỗng và có đủ 3 cột tiêu đề bắt buộc (`Họ tên`, `SĐT`, `Vai trò`). Duyệt từng dòng, kiểm tra hợp lệ `name` (`2`–`100` ký tự), `phone` (`/^0\d{9}$/`, `BR-05`), `role` (`parseBorrowerRole`), `status` (`parseAccountStatus`), `rejectReason` (`>= 10` ký tự nếu `REJECTED`, `BR-12`), `className` + `birthYear` (`4` chữ số `<= currentYear` cho `HSSV`, `BR-02`) hoặc `department` (`CB`/`NV`/`GV`, `BR-03`), và `cccd` (`12` chữ số nếu có, `BR-04`). Đối chiếu bản ghi hiện hữu theo thứ tự `id` (`ObjectId` hoặc `legacyId`) rồi đến `phone`/`cccdHash`: nếu tồn tại và thuộc `BORROWER_ROLES` thì cập nhật (từ chối ghi đè tài khoản nội bộ `TT`/`PHT`/`AD` và kiểm tra xung đột SĐT/CCCD); nếu tạo mới thì bắt buộc có CCCD 12 số, dùng mật khẩu cung cấp (hoặc mặc định `'clib1234'` kèm `mustChangePassword: true`), băm bằng `bcrypt` và lưu. Các dòng lỗi được ghi nhận vào `errors[]` và đếm vào `skippedCount` mà không làm gián đoạn dòng hợp lệ. Cuối cùng ghi nhật ký `ACCOUNTS_IMPORTED`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ImportSummary>` — Tổng kết nhập dữ liệu gồm `{ totalRows, createdCount, updatedCount, skippedCount, errors }`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `buffer` | `Buffer` | Nội dung nhị phân tệp `.xlsx` tải lên từ `multer` (`req.file.buffer`). |
| `actorId` | `string` | Định danh `_id` của PHT thực hiện nhập Excel. |
| `actorRole` | `Role` | Vai trò của người thực hiện (`'PHT'`). |

**`adminCreateUser()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async adminCreateUser(input: { name: string; phone: string; cccd: string; password: string; role: Role; className?: string; department?: string; }, actorId: string): Promise<Record<string, unknown>>` |
| **Description** | Tạo tài khoản trực tiếp bởi Admin (bao gồm các vai trò nội bộ `TT`, `PHT`, `AD` hoặc người mượn). Kiểm tra trùng `phone` hoặc `cccdHash` (`409 ACCOUNT_ALREADY_EXISTS`), băm mật khẩu bằng `bcrypt`, tạo bản ghi với `status: 'APPROVED'`, `isLocked: false`, `mustChangePassword: true`, ghi nhật ký `ADMIN_CREATE_USER` với `actorRole: 'AD'`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Tài khoản mới tạo đã loại bỏ thông tin băm nhạy cảm. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `input.name` | `string` | Họ tên người dùng. |
| `input.phone` | `string` | Số điện thoại 10 chữ số duy nhất. |
| `input.cccd` | `string` | Số CCCD 12 chữ số (được băm bằng `hashCccd`). |
| `input.password` | `string` | Mật khẩu khởi tạo (người dùng bắt buộc đổi ở lần đầu). |
| `input.role` | `Role` | Vai trò được cấp (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`). |
| `input.className` | `string \| undefined` | Tên lớp (nếu có). |
| `input.department` | `string \| undefined` | Khoa/Đơn vị/Phòng ban (nếu có). |
| `actorId` | `string` | Định danh `_id` của Admin thực hiện thao tác. |

**`adminUpdateUser()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async adminUpdateUser(targetUserId: string, updates: { role?: Role; isLocked?: boolean; resetPassword?: string; }, actorId: string): Promise<Record<string, unknown>>` |
| **Description** | Cho phép Admin thay đổi vai trò (`role`), khóa/mở khóa tài khoản (`isLocked`), hoặc đặt lại mật khẩu (`resetPassword`, tự động băm với `bcrypt` và bật cờ `mustChangePassword = true`). Nếu không tìm thấy tài khoản ném `Errors.notFound('User')` (`404`). Lưu thay đổi và ghi nhật ký `ADMIN_UPDATE_USER` với `actorRole: 'AD'`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Hồ sơ người dùng sau cập nhật đã làm sạch qua `sanitize()`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `targetUserId` | `string` | Định danh `_id` của tài khoản mục tiêu. |
| `updates.role` | `Role \| undefined` | Vai trò mới gán cho tài khoản. |
| `updates.isLocked` | `boolean \| undefined` | Trạng thái khóa đăng nhập/mượn sách (`true` = khóa, `false` = mở). |
| `updates.resetPassword` | `string \| undefined` | Mật khẩu đặt lại mới do Admin chỉ định. |
| `actorId` | `string` | Định danh `_id` của Admin thực hiện thao tác. |

---

###### `4.6.2.2.3.4` Chi tiết lớp `catalogService` (`catalogService` Class Detail)

Module `backend/src/modules/catalog/catalog.service.ts` quản lý danh mục đầu sách với lược đồ 7 thuộc tính chuẩn hóa (`code`, `column`, `title`, `type`, `totalCopies`, `note`, `active`), tính toán số lượng bản sách khả dụng thời gian thực bằng tổng hợp các giao dịch mở (`OPEN_LOAN_STATUSES`), bảo vệ các ràng buộc tồn kho `BR-28`–`BR-32`, và cung cấp chức năng nhập/xuất Excel danh mục sách.

**Nhóm hàm trợ giúp nội bộ (Module Helper Functions):**

**`parseBookType()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function parseBookType(raw: string): { type?: BookType; error?: string }` *(hàm nội bộ module)* |
| **Description** | Chuẩn hóa chuỗi loại sách qua `normalizeHeader()`, ánh xạ tiếng Việt/tiếng Anh về 4 giá trị enum chuẩn: `'TEXTBOOK'` (`Giáo trình`), `'REFERENCE'` (`Tham khảo`), `'NOVEL'` (`Tiểu thuyết`), `'OTHER'` (`Khác`). Trả về thông báo lỗi nếu rỗng hoặc không khớp. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `{ type?: BookType; error?: string }` — Đối tượng chứa `type` hợp lệ hoặc thông báo `error`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `raw` | `string` | Giá trị chuỗi đọc từ cột `Loại sách` trong Excel. |

**`escapeRegex()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function escapeRegex(input: string): string` *(hàm nội bộ module)* |
| **Description** | Thoát (escape) toàn bộ ký tự đặc biệt của biểu thức chính quy (`.*+?^${}()|[]\`) trước khi đưa vào truy vấn MongoDB `$regex`, ngăn lỗi cú pháp và tấn công ReDoS khi tìm kiếm hoặc kiểm tra trùng `code`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `string` — Chuỗi an toàn để nhúng vào biểu thức `$regex`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `input` | `string` | Chuỗi từ khóa tìm kiếm hoặc mã sách cần thoát ký tự. |

**`pickBookField()` & `hasBookHeader()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `pickBookField(values: Record<string, string>, aliases: string[]): string`; `hasBookHeader(headers: string[], aliases: string[]): boolean` |
| **Description** | Các hàm nội bộ hỗ trợ lấy giá trị ô và kiểm tra cột tiêu đề bắt buộc trong quá trình phân tích bảng Excel danh mục sách theo các từ khóa đồng nghĩa tiếng Việt/tiếng Anh. |
| **Parameter** | `values` (`Record<string, string>`), `headers` (`string[]`), `aliases` (`string[]`). |
| **Return** | Giá trị trường tìm thấy (`string`) hoặc cờ kiểm tra tiêu đề (`boolean`). |

**Các phương thức nghiệp vụ của `catalogService`:**

**`listBooks()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async listBooks(options: { search?: string; activeOnly?: boolean; limit?: number; cursor?: string; }): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Description** | Truy vấn danh mục sách có lọc `activeOnly` (đối với người mượn chỉ hiển thị `active: true`), tìm kiếm mờ không phân biệt hoa thường trên 5 trường (`title`, `code`, `column`, `location`, `note`) bằng `escapeRegex()`, và phân trang con trỏ (`_id < cursor`, sắp xếp `{ _id: -1 }`). Sau khi lấy danh sách `books`, thực hiện `LoanModel.aggregate()` gom nhóm theo `bookId` các giao dịch có `status` nằm trong `OPEN_LOAN_STATUSES` (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`) để tính `availableCopies = Math.max(0, b.totalCopies - openLoans)` (`BR-19`), đồng thời chuẩn hóa các trường `code`, `column`, `location`, `note`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách đầu sách kèm trường dẫn xuất `availableCopies` và con trỏ trang kế tiếp. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `options.search` | `string \| undefined` | Từ khóa tìm kiếm theo tên, mã sách, cột/vị trí hoặc ghi chú. |
| `options.activeOnly` | `boolean \| undefined` | `true` để chỉ trả về các đầu sách đang hoạt động (`active: true`). |
| `options.limit` | `number \| undefined` | Số lượng đầu sách tối đa mỗi trang, mặc định `50`. |
| `options.cursor` | `string \| undefined` | Giá trị `_id` của bản ghi cuối trang trước để lấy trang kế tiếp. |

**`createBook()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async createBook(input: { code: string; column: string; title: string; type: BookType; totalCopies: number; note?: string; }, actorId: string, actorRole: Role): Promise<IBook>` |
| **Description** | Thêm đầu sách mới vào danh mục (`BR-28`, `BR-29`). Kiểm tra trùng mã sách `code` (không phân biệt hoa thường) trong tập sách đang hoạt động (`active: true`); nếu trùng ném `Errors.conflict('DUPLICATE_BOOK_CODE', ...)` (HTTP `409`). Khởi tạo bản ghi `BookModel` với `location` đồng bộ bằng `column.trim()` và `active: true`, sau đó ghi nhật ký `BOOK_CREATED` qua `auditService.log()`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<IBook>` — Tài liệu đầu sách vừa được tạo trong MongoDB. |

| Name | Type | Description |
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

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async updateBook(bookId: string, updates: { code?: string; column?: string; title?: string; type?: BookType; totalCopies?: number; note?: string; active?: boolean; }, actorId: string, actorRole: Role): Promise<IBook>` |
| **Description** | Cập nhật thông tin đầu sách hoặc xóa mềm (`active: false`) theo `BR-28`–`BR-32`. Tìm đầu sách theo `bookId` (`404` nếu không tồn tại), đếm số giao dịch mở `openLoans` qua `LoanModel.countDocuments()`. Áp dụng hai chốt an toàn: (1) Nếu `updates.active === false` và `openLoans > 0` thì ném `Errors.conflict('BOOK_HAS_OPEN_LOANS', ...)` (`BR-32`); (2) Nếu `updates.totalCopies < openLoans` thì ném `Errors.conflict('TOTAL_BELOW_OPEN_LOANS', ...)` (`BR-30`). Kiểm tra trùng `code` với các đầu sách `active: true` khác (`409 DUPLICATE_BOOK_CODE`), cập nhật bằng `BookModel.findByIdAndUpdate(..., { new: true })` và ghi nhật ký `BOOK_DELETED` (khi `active === false`) hoặc `BOOK_UPDATED`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<IBook>` — Tài liệu đầu sách sau khi cập nhật. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `bookId` | `string` | Định danh `_id` của đầu sách cần cập nhật hoặc ngừng sử dụng. |
| `updates.code` | `string \| undefined` | Mã sách mới (kiểm tra trùng không phân biệt hoa thường). |
| `updates.column` | `string \| undefined` | Cột/vị trí kệ sách mới (cập nhật cả `column` và `location`). |
| `updates.title` | `string \| undefined` | Tên sách mới. |
| `updates.type` | `BookType \| undefined` | Loại sách mới. |
| `updates.totalCopies` | `number \| undefined` | Tổng số bản mới (phải `>= openLoans`). |
| `updates.note` | `string \| undefined` | Ghi chú mới. |
| `updates.active` | `boolean \| undefined` | Đặt `false` để xóa đầu sách khi `openLoans === 0`. |
| `actorId` | `string` | Định danh `_id` của Thủ thư thực hiện. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'TT'`). |

**`exportBooksExcel()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async exportBooksExcel(options: { template?: boolean; actorId: string; actorRole: Role; }): Promise<Buffer>` |
| **Description** | Xuất tệp Excel `.xlsx` (sheet `'Sach'`). Khi `options.template === true`, trả về tệp mẫu 6 cột (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`, `Ghi chú`) với 2 dòng ví dụ (`GT-101`, `TT-102`). Khi xuất dữ liệu thật (`template` falsy), truy vấn toàn bộ `BookModel` có `active: true`, tổng hợp số giao dịch mở từ `LoanModel.aggregate()`, xuất bảng 8 cột (bổ sung `ID` và `Khả dụng`), ghi nhật ký `BOOKS_EXPORTED` (`targetId: count:<n>`) và trả về `Buffer`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Buffer>` — Bộ đệm nhị phân tệp `.xlsx`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `options.template` | `boolean \| undefined` | `true` để tải tệp mẫu nhập sách. |
| `options.actorId` | `string` | Định danh `_id` của nhân sự yêu cầu xuất. |
| `options.actorRole` | `Role` | Vai trò nhân sự yêu cầu xuất. |

**`importBooksExcel()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async importBooksExcel(buffer: Buffer, actorId: string, actorRole: Role): Promise<ImportSummary>` |
| **Description** | Phân tích sheet đầu tiên từ `buffer` qua `parseFirstSheet()`, yêu cầu tệp không rỗng và có đủ 5 cột bắt buộc (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`). Duyệt từng dòng: kiểm tra không rỗng `column`/`code`/`title`, chuẩn hóa `type` qua `parseBookType()`, xác thực `totalCopies` là số nguyên `>= 0` (`BR-29`). Tìm đầu sách trùng theo `idRaw` (`ObjectId` hoặc `legacyId`) hoặc theo `code` (`active: true`, không phân biệt hoa thường). Nếu cập nhật: kiểm tra không trùng `code` với đầu sách khác và kiểm tra `totalCopies >= openLoans` (`BR-30`); nếu không đạt ghi lỗi dòng và tăng `skippedCount`. Nếu hợp lệ: cập nhật (và kích hoạt lại `active = true`) hoặc tạo mới `BookModel`. Cuối cùng ghi nhật ký `BOOKS_IMPORTED`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ImportSummary>` — Tổng kết `{ totalRows, createdCount, updatedCount, skippedCount, errors }`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `buffer` | `Buffer` | Nội dung nhị phân tệp `.xlsx` được tải lên. |
| `actorId` | `string` | Định danh `_id` của Thủ thư thực hiện nhập sách. |
| `actorRole` | `Role` | Vai trò người thực hiện (`'TT'`). |

---

###### `4.6.2.2.3.5` Chi tiết lớp `loansService` (`loansService` Class Detail)

Module `backend/src/modules/loans/loans.service.ts` điều phối toàn bộ máy trạng thái giao dịch mượn/trả (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, `RETURNED`, `BORROW_REJECTED`, `CANCELLED`). Điểm cốt lõi về kỹ thuật là việc sử dụng **giao dịch đa tài liệu MongoDB** (`session.withTransaction`) khi tạo yêu cầu mượn mới (tránh race condition vượt hạn mức `2` quyển hoặc vượt tồn kho khả dụng) và sử dụng **cập nhật nguyên tử có điều kiện kèm khóa lạc quan** (`LoanModel.findOneAndUpdate` khớp trạng thái nguồn + `$inc: { version: 1 }`) cho mọi thao tác chuyển trạng thái nhằm đảm bảo `BR-36`.

**`computeDueDate()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `function computeDueDate(from: Date): Date` *(hàm nội bộ module)* |
| **Description** | Tính hạn trả sách dựa trên thời điểm duyệt mượn `from`: cộng thêm 7 ngày dương lịch (`7 * 24 * 60 * 60 * 1000` ms theo `BR-17`). Nếu ngày hạn trả rơi vào Thứ Bảy (`getUTCDay() === 6`) thì tịnh tiến thêm `2` ngày sang Thứ Hai; nếu rơi vào Chủ Nhật (`getUTCDay() === 0`) thì tịnh tiến thêm `1` ngày sang Thứ Hai. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Date` — Thời điểm hạn trả (`dueAt`) sau khi điều chỉnh ngày làm việc. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `from` | `Date` | Mốc thời gian bắt đầu tính hạn mượn (thời điểm Thủ thư duyệt mượn). |

**`createRequest()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async createRequest(borrowerId: string, bookId: string): Promise<ILoan>` |
| **Description** | Tạo yêu cầu mượn sách mới cho người mượn. Kiểm tra tài khoản tồn tại (`404`), ở trạng thái `APPROVED` và không bị khóa (`isLocked === false`) theo `BR-10` (nếu không ném `409 BORROWER_INELIGIBLE`), và đầu sách đang hoạt động (`active: true`, `404` nếu thiếu). Mở `mongoose.startSession()` và thực thi `session.withTransaction(...)` kiểm tra tuần tự 4 quy tắc: (1) tổng giao dịch mở `openLoans.length < 2` (`409 LOAN_LIMIT_REACHED`, `BR-15`); (2) không có phiếu `BORROWED` quá hạn `dueAt < now` (`409 OVERDUE_LOAN_BLOCKS_BORROWING`, `BR-21`); (3) không có giao dịch mở trùng `bookId` (`409 DUPLICATE_OPEN_LOAN`, `BR-16`); (4) số giao dịch mở của đầu sách `bookOpenCount < book.totalCopies` (`409 NO_COPIES_AVAILABLE`, `BR-18`, `BR-19`). Khởi tạo `LoanModel` với `status: 'PENDING_BORROW'`, chụp snapshot `bookTitleSnapshot` và `bookLocationSnapshot` (`BR-32`), `version: 0`. Sau khi commit transaction, ghi nhật ký `LOAN_REQUESTED` (`BR-35`) và đóng session trong khối `finally`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Tài liệu phiếu mượn vừa tạo ở trạng thái `PENDING_BORROW`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `borrowerId` | `string` | Định danh `_id` của người mượn đã xác thực. |
| `bookId` | `string` | Định danh `_id` của đầu sách muốn mượn. |

**`listForBorrower()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async listForBorrower(borrowerId: string, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Description** | Truy vấn danh sách giao dịch mượn/trả của chính người mượn đang đăng nhập (`{ borrowerId }`, thực thi cách ly dữ liệu `BR-37`), hỗ trợ phân trang con trỏ (`_id < cursor`), sắp xếp mới nhất trước theo `{ requestedAt: -1, _id: -1 }`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ data: any[]; nextCursor: string | null }>` — Mảng phiếu mượn của người dùng và con trỏ trang kế tiếp. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `borrowerId` | `string` | Định danh `_id` của người mượn hiện tại. |
| `limit` | `number` | Số bản ghi tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước để phân trang con trỏ. |

**`listForStaff()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async listForStaff(status?: LoanStatus, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Description** | Truy vấn toàn bộ danh sách phiếu mượn phục vụ Thủ thư / PHT / Admin theo dõi, duyệt mượn/trả và theo dõi quá hạn (`BR-26`). Hỗ trợ lọc tùy chọn theo `status` và phân trang con trỏ (`_id < cursor`), sắp xếp theo `{ requestedAt: -1, _id: -1 }`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách phiếu mượn dạng `.lean()` và con trỏ trang kế tiếp. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `status` | `LoanStatus \| undefined` | Trạng thái phiếu mượn cần lọc (`PENDING_BORROW`, `BORROWED`, `PENDING_RETURN`, v.v.). |
| `limit` | `number` | Số bản ghi tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước. |

**`cancelPending()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async cancelPending(loanId: string, borrowerId: string): Promise<ILoan>` |
| **Description** | Cho phép người mượn hủy yêu cầu mượn đang chờ duyệt (`BR-22`). Thực hiện cập nhật nguyên tử `LoanModel.findOneAndUpdate({ _id: loanId, borrowerId, status: 'PENDING_BORROW' }, { $set: { status: 'CANCELLED' }, $inc: { version: 1 } }, { new: true })`. Nếu không khớp (đã được xử lý hoặc không thuộc người mượn), ném `Errors.conflict('INVALID_STATE_TRANSITION', ...)` (`BR-36`). Ghi nhật ký `LOAN_CANCELLED` (`actorRole: 'HSSV'`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang trạng thái `CANCELLED`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu mượn cần hủy. |
| `borrowerId` | `string` | Định danh `_id` của người mượn sở hữu phiếu. |

**`requestReturn()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async requestReturn(loanId: string, borrowerId: string): Promise<ILoan>` |
| **Description** | Người mượn gửi yêu cầu trả sách khi phiếu đang ở trạng thái `BORROWED` (`BR-23`). Thực hiện cập nhật nguyên tử `findOneAndUpdate({ _id: loanId, borrowerId, status: 'BORROWED' }, { $set: { status: 'PENDING_RETURN', returnRequestedAt: new Date() }, $inc: { version: 1 } }, { new: true })` (mốc `returnRequestedAt` được dùng để đánh giá đúng hạn/quá hạn theo `BR-25`). Nếu không khớp ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi nhật ký `LOAN_RETURN_REQUESTED` (`actorRole: 'HSSV'`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang `PENDING_RETURN`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu đang mượn. |
| `borrowerId` | `string` | Định danh `_id` của người mượn gửi yêu cầu trả. |

**`approveBorrow()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async approveBorrow(loanId: string, staffId: string): Promise<ILoan>` |
| **Description** | Thủ thư phê duyệt yêu cầu mượn (`BR-20`). Tính `dueAt = computeDueDate(now)` (`BR-17`) và cập nhật nguyên tử `findOneAndUpdate({ _id: loanId, status: 'PENDING_BORROW' }, { $set: { status: 'BORROWED', borrowedAt: now, dueAt, approvedBy: staffId }, $inc: { version: 1 } }, { new: true })`. Nếu trạng thái nguồn không phải `PENDING_BORROW`, ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi nhật ký `LOAN_APPROVED` (`actorRole: 'TT'`) và gửi thông báo `LOAN_APPROVED` (đích `'loans'`) cho người mượn. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang trạng thái `BORROWED`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu chờ duyệt mượn. |
| `staffId` | `string` | Định danh `_id` của Thủ thư thực hiện phê duyệt. |

**`rejectBorrow()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async rejectBorrow(loanId: string, staffId: string, reason: string): Promise<ILoan>` |
| **Description** | Thủ thư từ chối yêu cầu mượn (`BR-19`, `BR-20`). Kiểm tra lý do từ chối không rỗng (`Errors.validation(...)`, phối hợp Zod tối thiểu 10 ký tự theo `BR-12`). Cập nhật nguyên tử từ `PENDING_BORROW` sang `BORROW_REJECTED` kèm `rejectedBy: staffId`, `rejectReason: reason.trim()` và tăng `version`. Nếu không khớp trạng thái nguồn ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi nhật ký `LOAN_REJECTED` (`actorRole: 'TT'`, kèm `reason`) và gửi thông báo `LOAN_REJECTED` (đích `'loans'`) cho người mượn. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Phiếu mượn sau khi chuyển sang `BORROW_REJECTED`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu chờ duyệt mượn. |
| `staffId` | `string` | Định danh `_id` của Thủ thư từ chối. |
| `reason` | `string` | Lý do từ chối yêu cầu mượn. |

**`approveReturn()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async approveReturn(loanId: string, staffId: string): Promise<ILoan>` |
| **Description** | Thủ thư xác nhận đã nhận lại sách trả từ người mượn (`BR-23`). Cập nhật nguyên tử từ `PENDING_RETURN` sang `RETURNED` (giải phóng hạn mức mượn và hoàn lại `availableCopies`), gán `returnedAt: new Date()`, `returnApprovedBy: staffId` và tăng `version`. Nếu không khớp trạng thái nguồn ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi nhật ký `LOAN_RETURN_APPROVED` (`actorRole: 'TT'`) và gửi thông báo `LOAN_RETURN_APPROVED` (đích `'history'`) cho người mượn. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Phiếu mượn sau khi hoàn tất ở trạng thái `RETURNED`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu đang chờ duyệt trả. |
| `staffId` | `string` | Định danh `_id` của Thủ thư xác nhận trả sách. |

**`rejectReturn()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async rejectReturn(loanId: string, staffId: string, reason: string): Promise<ILoan>` |
| **Description** | Thủ thư từ chối yêu cầu trả sách (ví dụ chưa nhận sách vật lý hoặc sách hư hỏng cần xử lý) theo `BR-24`. Kiểm tra `reason` không rỗng (`400 VALIDATION_ERROR`, `BR-12`). Cập nhật nguyên tử từ `PENDING_RETURN` quay trở về `BORROWED`, lưu `returnRejectedBy: staffId`, `returnRejectReason: reason.trim()` và tăng `version`. Nếu không khớp ném `409 INVALID_STATE_TRANSITION` (`BR-36`). Ghi nhật ký `LOAN_RETURN_REJECTED` (`actorRole: 'TT'`, kèm `reason`) và gửi thông báo `LOAN_RETURN_REJECTED` (đích `'loans'`) cho người mượn. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<ILoan>` — Phiếu mượn sau khi khôi phục về trạng thái `BORROWED`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `loanId` | `string` | Định danh `_id` của phiếu đang ở trạng thái `PENDING_RETURN`. |
| `staffId` | `string` | Định danh `_id` của Thủ thư từ chối trả. |
| `reason` | `string` | Lý do từ chối yêu cầu trả sách. |

---

###### `4.6.2.2.3.6` Chi tiết lớp `notificationService` & `auditService` (`notificationService` & `auditService` Class Detail)

Hai dịch vụ phụ trợ dùng chung xuyên suốt các module nghiệp vụ (`auth`, `accounts`, `catalog`, `loans`) để đảm bảo thông báo trạng thái cho người dùng (`BR-13`) và lưu vết kiểm toán toàn diện mọi thao tác thay đổi trạng thái hệ thống (`BR-35`).

**1. Lớp dịch vụ `notificationService` (`backend/src/modules/notifications/notification.service.ts`)**

**`notify()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async notify(recipientId: string, type: string, message: string, targetResource: NotificationTarget = 'none'): Promise<INotification>` |
| **Description** | Tạo một thông báo trong ứng dụng (in-app notification) lưu vào collection `notifications` thông qua `NotificationModel.create()` với trạng thái chưa đọc (`readAt: null`) và đích điều hướng trên giao diện (`targetResource`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<INotification>` — Bản ghi thông báo vừa được tạo. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `recipientId` | `string` | Định danh `_id` của người nhận thông báo. |
| `type` | `string` | Mã loại sự kiện thông báo (ví dụ `ACCOUNT_APPROVED`, `ACCOUNT_REJECTED`, `ACCOUNT_RESUBMITTED`, `LOAN_APPROVED`, `LOAN_REJECTED`, `LOAN_RETURN_APPROVED`, `LOAN_RETURN_REJECTED`). |
| `message` | `string` | Nội dung thông báo hiển thị cho người dùng (kèm lý do nếu là thông báo từ chối theo `BR-13`). |
| `targetResource` | `NotificationTarget` | Đích điều hướng UI (`'loans' \| 'approvals' \| 'account' \| 'history' \| 'books' \| 'none'`), mặc định `'none'`. |

**`listForUser()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async listForUser(recipientId: string, limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Description** | Truy vấn danh sách thông báo của người dùng `recipientId` (`BR-37`), hỗ trợ phân trang con trỏ (`_id < cursor`) và sắp xếp mới nhất trước theo `{ createdAt: -1, _id: -1 }`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách thông báo dạng `.lean()` và con trỏ trang kế tiếp. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `recipientId` | `string` | Định danh `_id` của người dùng đang đăng nhập. |
| `limit` | `number` | Số bản ghi tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước. |

**`markRead()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async markRead(notificationId: string, recipientId: string): Promise<Record<string, unknown>>` |
| **Description** | Đánh dấu đã đọc một thông báo thuộc đúng sở hữu của `recipientId` bằng `NotificationModel.findOneAndUpdate({ _id: notificationId, recipientId }, { $set: { readAt: new Date() } }, { new: true }).lean()`. Nếu không tìm thấy hoặc không thuộc người nhận, ném `Errors.notFound('Notification')` (HTTP `404`). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<Record<string, unknown>>` — Bản ghi thông báo đã cập nhật trường `readAt`. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `notificationId` | `string` | Định danh `_id` của thông báo cần đánh dấu đã đọc. |
| `recipientId` | `string` | Định danh `_id` của người dùng sở hữu thông báo. |

**2. Lớp dịch vụ `auditService` (`backend/src/modules/audit/audit.service.ts`)**

Dữ liệu đầu vào của `auditService.log()` được chuẩn hóa bởi interface `LogAuditInput`:
`{ actorId: string | null; actorRole: Role | 'SYSTEM'; action: string; targetType: string; targetId: string; reason?: string; correlationId?: string; }`.

**`log()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async log(input: LogAuditInput): Promise<void>` |
| **Description** | Ghi một sự kiện kiểm toán bất biến (append-only) vào collection `auditevents` qua `AuditEventModel.create()` với dấu thời gian `new Date()`, phục vụ `BR-35` (ghi nhận ai, vai trò gì, hành động gì, đối tượng nào, thời điểm nào, lý do từ chối nếu có và `correlationId` nếu được truyền). |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<void>` — Hoàn tất lưu bản ghi nhật ký vào cơ sở dữ liệu. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `input.actorId` | `string \| null` | Định danh `_id` của người thực hiện hành động (hoặc `null` nếu tác vụ hệ thống). |
| `input.actorRole` | `Role \| 'SYSTEM'` | Vai trò tại thời điểm thực hiện (`HSSV`, `CB`, `NV`, `GV`, `TT`, `PHT`, `AD`, hoặc `SYSTEM`). |
| `input.action` | `string` | Mã hành động chuẩn (ví dụ `USER_REGISTER`, `ACCOUNT_APPROVED`, `BOOK_CREATED`, `LOAN_REQUESTED`, `ADMIN_UPDATE_USER`). |
| `input.targetType` | `string` | Tên thực thể đích (`User`, `Book`, `Loan`). |
| `input.targetId` | `string` | Định danh đối tượng đích hoặc chuỗi tổng hợp (`count:<n>`, `total:<n>`). |
| `input.reason` | `string \| undefined` | Lý do từ chối hoặc chuỗi tóm tắt kết quả nhập Excel (tùy chọn). |
| `input.correlationId` | `string \| undefined` | Mã truy vết yêu cầu HTTP (tùy chọn). |

**`list()`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **Signature** | `async list(limit = 50, cursor?: string): Promise<{ data: any[]; nextCursor: string | null }>` |
| **Description** | Truy vấn danh sách nhật ký hành động chỉ đọc phục vụ vai trò Admin (`AD`), hỗ trợ phân trang con trỏ (`_id < cursor`), sắp xếp mới nhất trước theo `{ timestamp: -1, _id: -1 }`. Lấy `limit + 1` bản ghi dạng `.lean()` để xác định `nextCursor`. |
| **Parameter** | Xem bảng tham số bên dưới |
| **Return** | `Promise<{ data: any[]; nextCursor: string | null }>` — Danh sách sự kiện kiểm toán và con trỏ trang kế tiếp. |

| Name | Type | Description |
| :--- | :--- | :--- |
| `limit` | `number` | Số bản ghi tối đa mỗi trang, mặc định `50`. |
| `cursor` | `string \| undefined` | Giá trị `_id` cuối của trang trước để phân trang con trỏ. |

---

##### 4.6.2.2.4 Gói Bộ điều khiển RESTful & Điểm cuối API (RESTful Controllers & API Endpoints Package)

Gói Bộ điều khiển RESTful và Điểm cuối API chịu trách nhiệm tiếp nhận yêu cầu HTTP từ tầng định tuyến Express 5 (`backend/src/index.ts`), áp dụng chuỗi middleware bảo mật, xác thực (`authenticate`), phân quyền theo vai trò (`authorize`), kiểm tra tính hợp lệ đầu vào bằng Zod (`validate`), xử lý tệp tải lên Excel (`uploadExcelSingle`), và điều phối xuống các dịch vụ nghiệp vụ tương ứng (`authService`, `accountsService`, `catalogService`, `loansService`, `notificationService`, `auditService`). Mọi ngoại lệ phát sinh trong controller được chuyển tiếp qua `next(err)` tới `errorHandler` để chuẩn hóa cấu trúc phản hồi lỗi JSON kèm `correlationId`.

Tổng cộng hệ thống C-Libary cung cấp **34 điểm cuối RESTful API** (gồm **32 endpoint nghiệp vụ** gắn dưới tiền tố `/api/v1` qua 6 router miền và **2 endpoint hệ thống** `/api/health`, `/api/v1/openapi.json` gắn trực tiếp trên `app`). Ngoài ra, tài liệu đặc tả OpenAPI 3.0.3 được khai báo tập trung tại `backend/src/openapi.ts` (`openApiSpec`).

###### 4.6.2.2.4.1 Tổng quan gói Bộ điều khiển & Bộ định tuyến (Package Overview Class Diagram)

Biểu đồ lớp dưới đây mô tả cấu trúc các thành phần trong gói `Controllers & Routers`, mối quan hệ ủy quyền từ `ExpressApp` và các `Router` tới từng `Controller`, chuỗi `Middleware` bảo vệ, cũng như sự phụ thuộc xuống tầng `Business Services`.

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
        <<Services Layer>>
        +authService
        +accountsService
        +catalogService
        +loansService
        +notificationService
        +auditService
    }

    ExpressApp --> authRouter : "mounts /api/v1"
    ExpressApp --> accountsRouter : "mounts /api/v1"
    ExpressApp --> catalogRouter : "mounts /api/v1"
    ExpressApp --> loansRouter : "mounts /api/v1"
    ExpressApp --> notificationRouter : "mounts /api/v1"
    ExpressApp --> auditRouter : "mounts /api/v1"
    ExpressApp ..> MiddlewareChain : "registers global middlewares"

    authRouter --> authController : "dispatches"
    accountsRouter --> accountsController : "dispatches"
    catalogRouter --> catalogController : "dispatches"
    loansRouter --> loansController : "dispatches"
    notificationRouter --> notificationController : "dispatches"
    auditRouter --> auditController : "dispatches"

    authRouter ..> MiddlewareChain : "uses"
    accountsRouter ..> MiddlewareChain : "uses"
    catalogRouter ..> MiddlewareChain : "uses"
    loansRouter ..> MiddlewareChain : "uses"
    notificationRouter ..> MiddlewareChain : "uses"
    auditRouter ..> MiddlewareChain : "uses"

    authController --> BusinessServices : "calls authService"
    accountsController --> BusinessServices : "calls accountsService"
    catalogController --> BusinessServices : "calls catalogService"
    loansController --> BusinessServices : "calls loansService"
    notificationController --> BusinessServices : "calls notificationService"
    auditController --> BusinessServices : "calls auditService"
```

*Hình 4.25: Sơ đồ lớp gói Bộ điều khiển RESTful & Bộ định tuyến (`Controllers & Routers`, Figure 4.25).*

**Ma trận phân quyền và tổng hợp 34 RESTful Endpoints:**

| Nhóm Module | Số lượng | File định tuyến & điều khiển | Phạm vi vai trò truy cập |
| :--- | :--- | :--- | :--- |
| Auth & Profile (`auth`) | 6 | `backend/src/modules/auth/auth.routes.ts`, `auth.controller.ts` | Public (`register`, `login`), Mọi vai trò đã xác thực (`logout`, `me`, `profile`, `password`) |
| Accounts & Admin (`accounts`) | 8 | `backend/src/modules/accounts/accounts.routes.ts`, `accounts.controller.ts` | `TT`/`PHT`/`AD` (xem danh sách), `PHT`/`AD` (duyệt, bulk-review, Excel), `AD` (quản trị người dùng) |
| Book Catalog (`catalog`) | 6 | `backend/src/modules/catalog/catalog.routes.ts`, `catalog.controller.ts` | Mọi vai trò đã xác thực (`/books`), `TT`/`PHT`/`AD` (`/staff/books`), `PHT`/`TT` (Excel), `TT` (tạo/sửa/xóa mềm) |
| Loans (`loans`) | 9 | `backend/src/modules/loans/loans.routes.ts`, `loans.controller.ts` | Người mượn `HSSV`/`CB`/`NV`/`GV` (4 endpoint), Thủ thư `TT` (5 endpoint) |
| Notifications (`notifications`) | 2 | `backend/src/modules/notifications/notification.routes.ts`, `notification.controller.ts` | Mọi vai trò đã xác thực (chỉ dữ liệu của chính người dùng) |
| Audit (`audit`) & System | 3 | `backend/src/modules/audit/audit.routes.ts`, `audit.controller.ts`, `backend/src/index.ts`, `openapi.ts` | `AD` (`/admin/audit-events`), Public (`/api/health`, `/api/v1/openapi.json`) |

---

###### 4.6.2.2.4.2 Chi tiết `authController` & `authRouter` (6 Endpoints)

Tệp nguồn: `backend/src/modules/auth/auth.routes.ts`, `backend/src/modules/auth/auth.controller.ts`.
Cấu hình cookie phiên `clib_session`: `httpOnly: true`, `sameSite: 'lax'`, `secure: process.env.NODE_ENV === 'production'`, `maxAge: 7 * 24 * 60 * 60 * 1000` (7 ngày).

**4.6.2.2.4.2.1 `POST /api/v1/auth/register`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/auth/register` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `authController.register` |
| **Description** | Cho phép người mượn tự đăng ký tài khoản mới ở trạng thái `PENDING` (áp dụng `BR-01`..`BR-07`, `BR-10`, `UC-01`). Tuyến đường không yêu cầu xác thực JWT; áp dụng middleware `validate(registerSchema)`. Mã CCCD được băm SHA-256 (`hashCccd`), mật khẩu băm `bcrypt` (cost 10), ghi nhật ký kiểm toán `USER_REGISTER`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `409 ACCOUNT_ALREADY_EXISTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `201 Created`: `{ data: SanitizedUser }` (đối tượng người dùng đã loại bỏ `passwordHash` và `cccdHash`, có `status: "PENDING"`, `isLocked: false`).<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details: { issues }, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "ACCOUNT_ALREADY_EXISTS", message: "Phone or CCCD is already registered", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` (Body) | `N/A` (Bắt buộc) | Họ và tên người đăng ký, tối thiểu 2 ký tự. |
| `phone` | `string` (Body) | `N/A` (Bắt buộc) | Số điện thoại đăng ký, tối thiểu 8 ký tự theo `registerSchema` (duy nhất trong hệ thống). |
| `cccd` | `string` (Body) | `N/A` (Bắt buộc) | Số CCCD, tối thiểu 9 ký tự theo `registerSchema` (chuẩn 12 chữ số ở frontend, được băm SHA-256 thành `cccdHash` duy nhất). |
| `password` | `string` (Body) | `N/A` (Bắt buộc) | Mật khẩu thô, tối thiểu 6 ký tự theo `registerSchema`. |
| `role` | `'HSSV' \| 'CB' \| 'NV' \| 'GV'` (Body) | `N/A` (Bắt buộc) | Vai trò người mượn tự đăng ký (`BR-01`). Không chấp nhận `TT`, `PHT`, `AD`. |
| `className` | `string` (Body) | `undefined` | Tên lớp học (dành cho vai trò `HSSV`). |
| `birthYear` | `number (int)` (Body) | `undefined` | Năm sinh dạng số nguyên (dành cho vai trò `HSSV`). |
| `department` | `string` (Body) | `undefined` | Khoa/Đơn vị công tác (dành cho `CB`, `NV`, `GV`). |
| `avatarRef` | `string \| null` (Body) | `null` | Ảnh chân dung dạng Data URL (`^data:image/(jpeg\|png);base64,[A-Za-z0-9+/=]+$`), tối đa 7.500.000 ký tự (~5 MB). |

**4.6.2.2.4.2.2 `POST /api/v1/auth/login`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/auth/login` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `authController.login` |
| **Description** | Xác thực người dùng bằng `identifier` (SĐT hoặc số CCCD) và `password` (`BR-08`, `BR-09`, `UC-02`). Áp dụng middleware `loginLimiter` (tối đa 20 lần thử trong cửa sổ 15 phút) và `validate(loginSchema)`. Khi hợp lệ, tạo JWT `{ userId, role }` thời hạn 7 ngày và gắn vào HttpOnly cookie `clib_session`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `429 TOO_MANY_REQUESTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: { user: SanitizedUser } }` kèm header `Set-Cookie: clib_session=<jwt>; HttpOnly; SameSite=Lax`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message: "Invalid credentials", details: {}, correlationId } }`.<br/>`403 Forbidden`: `{ error: { code: "FORBIDDEN", message: "Account is locked by administrator", details: {}, correlationId } }`.<br/>`429 Too Many Requests`: `{ error: { code: "TOO_MANY_REQUESTS", message: "Too many login attempts, please try again later" } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `identifier` | `string` (Body) | `N/A` (Bắt buộc) | SĐT hoặc số CCCD của tài khoản, tối thiểu 1 ký tự. |
| `password` | `string` (Body) | `N/A` (Bắt buộc) | Mật khẩu đăng nhập, tối thiểu 1 ký tự. |

**4.6.2.2.4.2.3 `POST /api/v1/auth/logout`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/auth/logout` |
| **RESTful Type** | `POST` |
| **Consumes** | `N/A` |
| **Function** | `authController.logout` |
| **Description** | Đăng xuất phiên làm việc hiện tại (`UC-02`). Yêu cầu middleware `authenticate`. Gọi `res.clearCookie('clib_session', COOKIE_OPTIONS)` để xóa cookie JWT phía trình duyệt. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: { loggedOut: true } }`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `clib_session` / `Authorization` | `string` (Cookie / Bearer Header) | `N/A` (Bắt buộc) | JWT hợp lệ được xác minh bởi middleware `authenticate`. |

**4.6.2.2.4.2.4 `GET /api/v1/auth/me`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/auth/me` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `authController.me` |
| **Description** | Truy xuất thông tin hồ sơ người dùng đang đăng nhập dựa trên `req.user.userId` từ JWT (`UC-02`). Áp dụng middleware `authenticate`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: SanitizedUser }`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message, details: {}, correlationId } }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "User not found", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `clib_session` / `Authorization` | `string` (Cookie / Bearer Header) | `N/A` (Bắt buộc) | JWT hợp lệ được xác minh bởi middleware `authenticate`. |

**4.6.2.2.4.2.5 `PATCH /api/v1/me/profile`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/me/profile` |
| **RESTful Type** | `PATCH` |
| **Consumes** | `application/json` |
| **Function** | `authController.updateProfile` |
| **Description** | Cập nhật hồ sơ cá nhân của người dùng hiện tại; đặc biệt hỗ trợ luồng **người mượn bị từ chối (`REJECTED`) cập nhật ảnh chân dung/SĐT/CCCD và gửi duyệt lại (`BR-14`)**. Áp dụng `authenticate` và `validate(profileSchema)`. Nếu người dùng không phải người mượn đang ở trạng thái `REJECTED` mà gửi `avatarRef`, `phone`, `cccd` hoặc `resubmit`, hệ thống chặn với `403 FORBIDDEN`. Khi gửi duyệt lại (`resubmit !== false`), hệ thống chuyển `status = 'PENDING'`, xóa `rejectReason`, ghi `AuditEvent` (`ACCOUNT_RESUBMITTED`) và gửi thông báo tới tất cả `PHT` đang hoạt động. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 ACCOUNT_ALREADY_EXISTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: SanitizedUser }` với thông tin và trạng thái mới (`PENDING` nếu gửi duyệt lại).<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details, correlationId } }`.<br/>`403 Forbidden`: `{ error: { code: "FORBIDDEN", message: "Chỉ tài khoản người mượn bị từ chối mới có thể đổi ảnh/thông tin và gửi duyệt lại.", details: {}, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "ACCOUNT_ALREADY_EXISTS", message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` (Body) | `undefined` | Họ tên mới, tối thiểu 2 ký tự. |
| `phone` | `string` (Body) | `undefined` | SĐT mới (chỉ cho phép khi là người mượn `REJECTED`, kiểm tra `/^0\d{9}$/` và không trùng tài khoản khác). |
| `cccd` | `string` (Body) | `undefined` | Số CCCD mới (chỉ cho phép khi là người mượn `REJECTED`, kiểm tra `/^\d{12}$/` và không trùng `cccdHash`). |
| `className` | `string` (Body) | `undefined` | Lớp học mới (nếu có). |
| `department` | `string` (Body) | `undefined` | Khoa/Đơn vị công tác mới (nếu có). |
| `birthYear` | `number (int)` (Body) | `undefined` | Năm sinh mới (nếu có). |
| `avatarRef` | `string \| null` (Body) | `undefined` | Ảnh chân dung mới định dạng Data URL JPG/PNG tối đa 7.500.000 ký tự (chỉ cho phép khi là người mượn `REJECTED`). |
| `resubmit` | `boolean` (Body) | `true` (ngầm định khi `!== false` ở tài khoản `REJECTED`) | Cờ xác nhận gửi duyệt lại hồ sơ lên `PHT` (`BR-14`). |

**4.6.2.2.4.2.6 `PATCH /api/v1/me/password`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/me/password` |
| **RESTful Type** | `PATCH` |
| **Consumes** | `application/json` |
| **Function** | `authController.changePassword` |
| **Description** | Đổi mật khẩu cho tài khoản đang đăng nhập (`UC-02`). Áp dụng `authenticate` và `validate(passwordSchema)`. Kiểm tra `currentPassword` bằng `bcrypt.compare`, cập nhật `passwordHash`, đặt `mustChangePassword = false` và ghi nhật ký `PASSWORD_CHANGED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: { updated: true } }`.<br/>`401 Unauthorized`: `{ error: { code: "UNAUTHORIZED", message: "Current password is incorrect", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `currentPassword` | `string` (Body) | `N/A` (Bắt buộc) | Mật khẩu hiện tại, tối thiểu 1 ký tự. |
| `newPassword` | `string` (Body) | `N/A` (Bắt buộc) | Mật khẩu mới, tối thiểu 6 ký tự theo `passwordSchema`. |

---

###### 4.6.2.2.4.3 Chi tiết `accountsController` & `accountsRouter` (8 Endpoints)

Tệp nguồn: `backend/src/modules/accounts/accounts.routes.ts`, `backend/src/modules/accounts/accounts.controller.ts`.

**4.6.2.2.4.3.1 `GET /api/v1/staff/accounts`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/accounts` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `accountsController.list` |
| **Description** | Lấy danh sách tài khoản phục vụ tra cứu thành viên và phê duyệt hồ sơ (`UC-03`, `UC-13`, `BR-34`). Áp dụng `authenticate` và `authorize('TT', 'PHT', 'AD')`. Sắp xếp giảm dần theo `createdAt, _id` và phân trang con trỏ (`cursor`). Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: SanitizedUser[], nextCursor: string \| null }`.<br/>`401 Unauthorized` / `403 Forbidden`: `{ error: { code, message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING' \| 'APPROVED' \| 'REJECTED'` (Query) | `undefined` | Lọc theo trạng thái duyệt tài khoản. |
| `limit` | `number` (Query) | `50` | Số bản ghi tối đa mỗi trang, giới hạn trần `500`. |
| `cursor` | `string` (Query) | `undefined` | Giá trị `_id` cuối trang trước để truy vấn phần tử tiếp theo (`_id < cursor`). |

**4.6.2.2.4.3.2 `GET /api/v1/staff/accounts/export`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/accounts/export` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `accountsController.exportExcel` |
| **Description** | Xuất danh sách tài khoản người mượn (`HSSV`, `CB`, `NV`, `GV`) hoặc tải tệp Excel mẫu (`.xlsx`) để nhập hàng loạt. Áp dụng `authenticate` và `authorize('PHT', 'AD')`. Khi `template=true`, trả về `mau-nhap-tai-khoan-clib.xlsx` gồm 2 dòng mẫu và cột `Mật khẩu`; khi xuất dữ liệu thật, trả về `tai-khoan-clib.xlsx` (cột `Số CCCD` để trống bảo mật) và ghi nhật ký `ACCOUNTS_EXPORTED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` |
| **Return description** | `200 OK`: Binary Buffer tệp `.xlsx` với header `Content-Disposition: attachment; filename="mau-nhap-tai-khoan-clib.xlsx"` hoặc `"tai-khoan-clib.xlsx"`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING' \| 'APPROVED' \| 'REJECTED'` (Query) | `undefined` | Lọc danh sách người mượn xuất ra theo trạng thái (bỏ qua khi `template=true`). |
| `template` | `'true' \| 'false'` (Query) | `'false'` | Nếu `'true'`, sinh tệp mẫu nhập tài khoản kèm 2 dòng dữ liệu minh họa. |

**4.6.2.2.4.3.3 `POST /api/v1/staff/accounts/import`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/accounts/import` |
| **RESTful Type** | `POST` |
| **Consumes** | `multipart/form-data` |
| **Function** | `accountsController.importExcel` |
| **Description** | Nhập hàng loạt tài khoản người mượn từ tệp `.xlsx`. Áp dụng `authenticate`, `authorize('PHT', 'AD')` và `uploadExcelSingle` (tối đa 10 MB, trường `file`). Kiểm tra bắt buộc các cột `Họ tên`, `SĐT`, `Vai trò`; chỉ cho phép 4 vai trò người mượn (`HSSV`, `CB`, `NV`, `GV`), không cho phép cập nhật tài khoản nội bộ (`TT`/`PHT`/`AD`). Nếu tài khoản mới thiếu cột mật khẩu, hệ thống gán mặc định `'clib1234'` và `mustChangePassword: true`. Ghi nhật ký `ACCOUNTS_IMPORTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: { totalRows: number, createdCount: number, updatedCount: number, skippedCount: number, errors: Array<{ row: number, message: string }> } }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `file` | `File (.xlsx)` (FormData) | `N/A` (Bắt buộc) | Tệp Excel định dạng `.xlsx` (tối đa 10 MB), sheet đầu tiên chứa dữ liệu tài khoản người mượn. |

**4.6.2.2.4.3.4 `POST /api/v1/staff/accounts/bulk-review`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/accounts/bulk-review` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `accountsController.bulkReview` |
| **Description** | Phê duyệt hoặc từ chối hàng loạt tài khoản người mượn đang ở trạng thái `PENDING` (**PHT Mass Decline / Bulk Approve**, `UC-03`, `BR-11`, `BR-12`, `BR-13`, `BR-35`, `BR-36`). Áp dụng `authenticate`, `authorize('PHT', 'AD')` và `validate(bulkReviewSchema)`. Khi `decision === 'REJECT'`, bắt buộc `reason` sau khi `trim()` có độ dài `>= 10` ký tự (`BR-12`). Lọc các `userIds` là ObjectId hợp lệ có `status: 'PENDING'` và `role` thuộc `['HSSV', 'CB', 'NV', 'GV']`, sau đó thực hiện `UserModel.updateMany`, `AuditEventModel.insertMany` và `NotificationModel.insertMany`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: { updatedCount: number, skippedCount: number, updatedIds: string[] } }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message: "Lý do từ chối cần tối thiểu 10 ký tự", details, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `userIds` | `string[]` (Body) | `N/A` (Bắt buộc) | Danh sách ObjectId tài khoản cần xử lý hàng loạt, tối thiểu 1 phần tử không rỗng. |
| `decision` | `'APPROVE' \| 'REJECT'` (Body) | `N/A` (Bắt buộc) | Quyết định duyệt hàng loạt hoặc từ chối hàng loạt. |
| `reason` | `string` (Body) | `undefined` | Lý do từ chối chung (bắt buộc tối thiểu 10 ký tự khi `decision === 'REJECT'`). |

**4.6.2.2.4.3.5 `POST /api/v1/staff/accounts/:id/review`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/accounts/:id/review` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `accountsController.review` |
| **Description** | Duyệt hoặc từ chối một tài khoản đơn lẻ (`UC-03`, `BR-11`..`BR-13`). Áp dụng `authenticate`, `authorize('PHT', 'AD')` và `validate(reviewSchema)`. Cập nhật `status`, `rejectReason`, ghi `AuditEvent` (`ACCOUNT_APPROVED` / `ACCOUNT_REJECTED`) và gửi thông báo in-app tới tài khoản mục tiêu. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: SanitizedUser }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message: "Rejection reason is required", details, correlationId } }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "User not found", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của tài khoản cần phê duyệt hoặc từ chối. |
| `decision` | `'APPROVE' \| 'REJECT'` (Body) | `N/A` (Bắt buộc) | Quyết định duyệt hoặc từ chối. |
| `reason` | `string` (Body) | `undefined` | Lý do từ chối (bắt buộc khác rỗng khi `decision === 'REJECT'`). |

**4.6.2.2.4.3.6 `GET /api/v1/admin/users`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/admin/users` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `accountsController.list` |
| **Description** | Lấy toàn bộ danh sách tài khoản trong hệ thống dành riêng cho Admin (`UC-16`). Áp dụng `authenticate` và `authorize('AD')`, tái sử dụng handler `accountsController.list`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: SanitizedUser[], nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING' \| 'APPROVED' \| 'REJECTED'` (Query) | `undefined` | Lọc theo trạng thái duyệt tài khoản. |
| `limit` | `number` (Query) | `50` | Số lượng bản ghi mỗi trang, tối đa `500`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang. |

**4.6.2.2.4.3.7 `POST /api/v1/admin/users`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/admin/users` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `accountsController.adminCreate` |
| **Description** | Admin tạo mới tài khoản (bao gồm vai trò nội bộ `TT`, `PHT`, `AD` hoặc người mượn) với trạng thái mặc định `APPROVED` và `mustChangePassword: true` (`UC-16`, `BR-35`, `BR-37`). Áp dụng `authenticate`, `authorize('AD')` và `validate(adminCreateSchema)`. Ghi nhật ký `ADMIN_CREATE_USER`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 ACCOUNT_ALREADY_EXISTS`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `201 Created`: `{ data: SanitizedUser }`.<br/>`409 Conflict`: `{ error: { code: "ACCOUNT_ALREADY_EXISTS", message: "Phone or CCCD already exists", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` (Body) | `N/A` (Bắt buộc) | Họ tên tài khoản, tối thiểu 2 ký tự. |
| `phone` | `string` (Body) | `N/A` (Bắt buộc) | SĐT duy nhất, tối thiểu 8 ký tự theo `adminCreateSchema`. |
| `cccd` | `string` (Body) | `N/A` (Bắt buộc) | Số CCCD duy nhất, tối thiểu 9 ký tự theo `adminCreateSchema`. |
| `password` | `string` (Body) | `N/A` (Bắt buộc) | Mật khẩu khởi tạo, tối thiểu 6 ký tự theo `adminCreateSchema`. |
| `role` | `'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD'` (Body) | `N/A` (Bắt buộc) | Vai trò được gán cho tài khoản mới. |
| `className` | `string` (Body) | `undefined` | Tên lớp (nếu là `HSSV`). |
| `department` | `string` (Body) | `undefined` | Khoa/Đơn vị (nếu là `CB`/`NV`/`GV`/`TT`/`PHT`/`AD`). |

**4.6.2.2.4.3.8 `PATCH /api/v1/admin/users/:id`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/admin/users/:id` |
| **RESTful Type** | `PATCH` |
| **Consumes** | `application/json` |
| **Function** | `accountsController.adminUpdate` |
| **Description** | Admin cập nhật vai trò (`role`), trạng thái khóa đăng nhập (`isLocked`) hoặc đặt lại mật khẩu (`resetPassword`) cho một tài khoản (`UC-16`, `BR-35`, `BR-37`). Áp dụng `authenticate`, `authorize('AD')` và `validate(adminUpdateSchema)`. Khi có `resetPassword`, mật khẩu được băm mới và đặt `mustChangePassword = true`. Ghi nhật ký `ADMIN_UPDATE_USER`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: SanitizedUser }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "User not found", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của người dùng cần cập nhật. |
| `role` | `'HSSV' \| 'CB' \| 'NV' \| 'GV' \| 'TT' \| 'PHT' \| 'AD'` (Body) | `undefined` | Vai trò mới cần gán. |
| `isLocked` | `boolean` (Body) | `undefined` | Khóa (`true`) hoặc mở khóa (`false`) tài khoản. |
| `resetPassword` | `string` (Body) | `undefined` | Mật khẩu mới (tối thiểu 6 ký tự) dùng để đặt lại cho người dùng. |

---

###### 4.6.2.2.4.4 Chi tiết `catalogController` & `catalogRouter` (6 Endpoints)

Tệp nguồn: `backend/src/modules/catalog/catalog.routes.ts`, `backend/src/modules/catalog/catalog.controller.ts`.

**4.6.2.2.4.4.1 `GET /api/v1/books`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/books` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `catalogController.listPublic` |
| **Description** | Tra cứu danh mục đầu sách đang hoạt động (`active: true`) kèm số lượng khả dụng thời gian thực `availableCopies = max(0, totalCopies - openLoans)` (`UC-04`, `BR-19`). Áp dụng `authenticate` cho mọi vai trò đã đăng nhập. Hỗ trợ tìm kiếm regex không phân biệt hoa thường trên `title`, `code`, `column`, `location`, `note` và phân trang con trỏ `_id`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: Array<IBook & { availableCopies: number }>, nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `search` | `string` (Query) | `undefined` | Từ khóa tìm kiếm theo tên sách, mã sách, cột/vị trí hoặc ghi chú. |
| `limit` | `number` (Query) | `50` | Số đầu sách mỗi trang, giới hạn trần `500`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang (`_id < cursor`). |

**4.6.2.2.4.4.2 `GET /api/v1/staff/books`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/books` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `catalogController.listStaff` |
| **Description** | Truy xuất danh mục đầu sách và số lượng khả dụng cho nhân sự quản lý (`UC-04`, `UC-09`, `BR-28`). Áp dụng `authenticate` và `authorize('TT', 'PHT', 'AD')`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: Array<IBook & { availableCopies: number }>, nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `search` | `string` (Query) | `undefined` | Từ khóa tìm kiếm đầu sách. |
| `limit` | `number` (Query) | `50` | Số đầu sách mỗi trang, giới hạn trần `500`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang. |

**4.6.2.2.4.4.3 `GET /api/v1/staff/books/export`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/books/export` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `catalogController.exportExcel` |
| **Description** | Xuất toàn bộ danh mục sách đang hoạt động kèm cột `Khả dụng` (`danh-muc-sach-clib.xlsx`) hoặc tải tệp mẫu nhập sách (`mau-nhap-sach-clib.xlsx`). Áp dụng `authenticate` và `authorize('PHT', 'TT')`. Khi xuất dữ liệu thật (`template !== 'true'`), ghi nhật ký kiểm toán `BOOKS_EXPORTED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` |
| **Return description** | `200 OK`: Binary Buffer tệp `.xlsx` với `Content-Disposition: attachment; filename="mau-nhap-sach-clib.xlsx"` hoặc `"danh-muc-sach-clib.xlsx"`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `template` | `'true' \| 'false'` (Query) | `'false'` | Nếu `'true'`, trả về tệp Excel mẫu 6 cột (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`, `Ghi chú`) kèm 2 dòng minh họa. |

**4.6.2.2.4.4.4 `POST /api/v1/staff/books/import`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/books/import` |
| **RESTful Type** | `POST` |
| **Consumes** | `multipart/form-data` |
| **Function** | `catalogController.importExcel` |
| **Description** | Nhập hàng loạt đầu sách từ tệp `.xlsx`. Áp dụng `authenticate`, `authorize('PHT', 'TT')` và `uploadExcelSingle`. Kiểm tra 5 cột bắt buộc (`Cột`, `Mã sách`, `Tên sách`, `Loại sách`, `Số lượng`), kiểm tra trùng `code` không phân biệt hoa thường và bảo vệ `totalCopies >= openLoans` (`BR-30`) trên từng dòng. Ghi nhật ký `BOOKS_IMPORTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: { totalRows: number, createdCount: number, updatedCount: number, skippedCount: number, errors: Array<{ row: number, message: string }> } }`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `file` | `File (.xlsx)` (FormData) | `N/A` (Bắt buộc) | Tệp `.xlsx` chứa danh mục sách cần tạo mới/cập nhật (tối đa 10 MB). |

**4.6.2.2.4.4.5 `POST /api/v1/staff/books`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/books` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `catalogController.create` |
| **Description** | Thủ thư tạo mới một đầu sách (`UC-09`, `BR-28`, `BR-29`). Áp dụng `authenticate`, `authorize('TT')` và `validate(createBookSchema)`. Kiểm tra trùng `code` đang hoạt động (case-insensitive), lưu đồng bộ `column` và `location`, ghi nhật ký `BOOK_CREATED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 DUPLICATE_BOOK_CODE`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `201 Created`: `{ data: IBook }`.<br/>`409 Conflict`: `{ error: { code: "DUPLICATE_BOOK_CODE", message: "Book code already exists", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `code` | `string` (Body) | `N/A` (Bắt buộc) | Mã sách duy nhất trong các đầu sách `active: true` (sau `trim()`, tối thiểu 1 ký tự). |
| `column` | `string` (Body) | `N/A` (Bắt buộc) | Cột/Kệ lưu trữ vật lý (tối thiểu 1 ký tự). |
| `title` | `string` (Body) | `N/A` (Bắt buộc) | Tên đầu sách (tối thiểu 1 ký tự). |
| `type` | `'TEXTBOOK' \| 'REFERENCE' \| 'NOVEL' \| 'OTHER'` (Body) | `N/A` (Bắt buộc) | Loại sách chuẩn hóa. |
| `totalCopies` | `number (int)` (Body) | `N/A` (Bắt buộc) | Tổng số bản sách vật lý, số nguyên `>= 0` (`BR-29`). |
| `note` | `string` (Body) | `""` | Ghi chú bổ sung cho đầu sách. |

**4.6.2.2.4.4.6 `PATCH /api/v1/staff/books/:id`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/books/:id` |
| **RESTful Type** | `PATCH` |
| **Consumes** | `application/json` |
| **Function** | `catalogController.update` |
| **Description** | Thủ thư cập nhật thông tin đầu sách hoặc vô hiệu hóa/xóa mềm (`active: false`) (`UC-09`, `BR-28`, `BR-30`, `BR-32`). Áp dụng `authenticate`, `authorize('TT')` và `validate(updateBookSchema)`. Chặn xóa (`active: false`) nếu còn giao dịch mở (`BOOK_HAS_OPEN_LOANS`, `BR-32`), chặn giảm `totalCopies < openLoans` (`TOTAL_BELOW_OPEN_LOANS`, `BR-30`), chặn trùng mã sách (`DUPLICATE_BOOK_CODE`), và ghi nhật ký `BOOK_DELETED` hoặc `BOOK_UPDATED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 BOOK_HAS_OPEN_LOANS | TOTAL_BELOW_OPEN_LOANS | DUPLICATE_BOOK_CODE`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: IBook }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "Book not found", details: {}, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "BOOK_HAS_OPEN_LOANS" \| "TOTAL_BELOW_OPEN_LOANS" \| "DUPLICATE_BOOK_CODE", message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của đầu sách cần cập nhật. |
| `code` | `string` (Body) | `undefined` | Mã sách mới (tối thiểu 1 ký tự). |
| `column` | `string` (Body) | `undefined` | Cột/Kệ mới (tối thiểu 1 ký tự, đồng bộ sang `location`). |
| `title` | `string` (Body) | `undefined` | Tên sách mới (tối thiểu 1 ký tự). |
| `type` | `'TEXTBOOK' \| 'REFERENCE' \| 'NOVEL' \| 'OTHER'` (Body) | `undefined` | Loại sách mới. |
| `totalCopies` | `number (int)` (Body) | `undefined` | Tổng số bản mới (`>= 0` và `>= openLoans`). |
| `note` | `string` (Body) | `undefined` | Ghi chú mới. |
| `active` | `boolean` (Body) | `undefined` | Đặt `false` để xóa mềm đầu sách (chỉ khi `openLoans === 0`). |

---

###### 4.6.2.2.4.5 Chi tiết `loansController` & `loansRouter` (9 Endpoints)

Tệp nguồn: `backend/src/modules/loans/loans.routes.ts`, `backend/src/modules/loans/loans.controller.ts`.
Hằng số nhóm vai trò người mượn: `BORROWER_ROLES = ['HSSV', 'CB', 'NV', 'GV']`.

**4.6.2.2.4.5.1 `POST /api/v1/loans`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/loans` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `loansController.create` |
| **Description** | Người mượn gửi yêu cầu mượn một bản sách (`UC-05`, `BR-10`, `BR-15`..`BR-21`, `BR-32`). Áp dụng `authenticate`, `authorize('HSSV', 'CB', 'NV', 'GV')` và `validate(createLoanSchema)`. Thực thi trong **Mongoose Transaction** (`session.withTransaction`) để kiểm tra nguyên tử các điều kiện: tài khoản đã duyệt và không khóa, tổng giao dịch mở `< 2`, không có phiếu quá hạn, không trùng đầu sách đang mở, và tồn kho khả dụng `>= 1`. Tạo bản ghi `PENDING_BORROW` kèm snapshot `bookTitleSnapshot` và `bookLocationSnapshot`, ghi nhật ký `LOAN_REQUESTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `404 NOT_FOUND`, `409 BORROWER_INELIGIBLE | LOAN_LIMIT_REACHED | OVERDUE_LOAN_BLOCKS_BORROWING | DUPLICATE_OPEN_LOAN | NO_COPIES_AVAILABLE`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `201 Created`: `{ data: ILoan }` ở trạng thái `PENDING_BORROW`.<br/>`409 Conflict`: `{ error: { code, message, details: {}, correlationId } }` theo từng quy tắc nghiệp vụ vi phạm. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `bookId` | `string` (Body) | `N/A` (Bắt buộc) | ObjectId của đầu sách đang `active: true` cần mượn, tối thiểu 1 ký tự. |

**4.6.2.2.4.5.2 `GET /api/v1/loans/me`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/loans/me` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `loansController.listMe` |
| **Description** | Người mượn xem danh sách phiếu mượn và lịch sử mượn/trả của chính mình (`UC-12`, `BR-37`). Áp dụng `authenticate` và `authorize('HSSV', 'CB', 'NV', 'GV')`. Lọc cứng theo `borrowerId = req.user.userId`, sắp xếp giảm dần theo `requestedAt, _id`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan[], nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `limit` | `number` (Query) | `50` | Số phiếu mượn mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang (`_id < cursor`). |

**4.6.2.2.4.5.3 `POST /api/v1/loans/:id/cancel`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/loans/:id/cancel` |
| **RESTful Type** | `POST` |
| **Consumes** | `N/A` |
| **Function** | `loansController.cancel` |
| **Description** | Người mượn hủy yêu cầu mượn đang chờ duyệt (`BR-22`, `BR-36`). Áp dụng `authenticate` và `authorize('HSSV', 'CB', 'NV', 'GV')`. Cập nhật nguyên tử `findOneAndUpdate({ _id, borrowerId, status: 'PENDING_BORROW' })` sang `CANCELLED` và tăng `version` lên 1; ghi nhật ký `LOAN_CANCELLED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan }` với `status: "CANCELLED"`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan cannot be cancelled in its current state", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của phiếu mượn thuộc chính người dùng đang ở trạng thái `PENDING_BORROW`. |

**4.6.2.2.4.5.4 `POST /api/v1/loans/:id/return-request`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/loans/:id/return-request` |
| **RESTful Type** | `POST` |
| **Consumes** | `N/A` |
| **Function** | `loansController.requestReturn` |
| **Description** | Người mượn gửi yêu cầu trả sách đối với phiếu đang mượn (`UC-06`, `BR-23`, `BR-25`, `BR-36`). Áp dụng `authenticate` và `authorize('HSSV', 'CB', 'NV', 'GV')`. Cập nhật nguyên tử `findOneAndUpdate({ _id, borrowerId, status: 'BORROWED' })` sang `PENDING_RETURN`, ghi nhận `returnRequestedAt` và tăng `version`; ghi nhật ký `LOAN_RETURN_REQUESTED`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan }` với `status: "PENDING_RETURN"`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Return can only be requested for an active borrowed loan", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của phiếu mượn thuộc chính người dùng đang ở trạng thái `BORROWED`. |

**4.6.2.2.4.5.5 `GET /api/v1/staff/loans`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/loans` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `loansController.listStaff` |
| **Description** | Thủ thư xem danh sách toàn bộ yêu cầu mượn/trả và theo dõi phiếu quá hạn (`UC-07`, `UC-08`, `UC-10`, `UC-12`). Áp dụng `authenticate` và `authorize('TT')`. Hỗ trợ lọc theo `status` và phân trang con trỏ giảm dần theo `requestedAt, _id`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan[], nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `status` | `'PENDING_BORROW' \| 'BORROWED' \| 'PENDING_RETURN' \| 'RETURNED' \| 'BORROW_REJECTED' \| 'CANCELLED'` (Query) | `undefined` | Lọc danh sách theo trạng thái giao dịch. |
| `limit` | `number` (Query) | `50` | Số phiếu mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang. |

**4.6.2.2.4.5.6 `POST /api/v1/staff/loans/:id/approve`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/loans/:id/approve` |
| **RESTful Type** | `POST` |
| **Consumes** | `N/A` |
| **Function** | `loansController.approveBorrow` |
| **Description** | Thủ thư duyệt yêu cầu mượn sách (`UC-07`, `BR-17`, `BR-20`, `BR-36`). Áp dụng `authenticate` và `authorize('TT')`. Tính `dueAt = computeDueDate(now)` (+7 ngày, tự động tịnh tiến sang thứ Hai nếu rơi vào thứ Bảy/Chủ Nhật UTC), chuyển nguyên tử `PENDING_BORROW` -> `BORROWED`, gán `approvedBy`, tăng `version`, ghi nhật ký `LOAN_APPROVED` và gửi thông báo `LOAN_APPROVED` cho người mượn. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan }` với `status: "BORROWED"`, `borrowedAt`, `dueAt`, `approvedBy`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan is not in PENDING_BORROW state", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của phiếu mượn ở trạng thái `PENDING_BORROW`. |

**4.6.2.2.4.5.7 `POST /api/v1/staff/loans/:id/reject`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/loans/:id/reject` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `loansController.rejectBorrow` |
| **Description** | Thủ thư từ chối yêu cầu mượn sách kèm lý do (`UC-07`, `BR-12`, `BR-19`, `BR-36`). Áp dụng `authenticate`, `authorize('TT')` và `validate(reasonSchema)`. Chuyển nguyên tử `PENDING_BORROW` -> `BORROW_REJECTED` (hoàn lại tồn kho khả dụng), gán `rejectedBy`, `rejectReason`, tăng `version`, ghi nhật ký `LOAN_REJECTED` và gửi thông báo `LOAN_REJECTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan }` với `status: "BORROW_REJECTED"`.<br/>`400 Bad Request`: `{ error: { code: "VALIDATION_ERROR", message, details, correlationId } }`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message, details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của phiếu mượn ở trạng thái `PENDING_BORROW`. |
| `reason` | `string` (Body) | `N/A` (Bắt buộc) | Lý do từ chối yêu cầu mượn (tối thiểu 1 ký tự trong `reasonSchema`, khác rỗng sau `trim()`). |

**4.6.2.2.4.5.8 `POST /api/v1/staff/loans/:id/return/approve`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/loans/:id/return/approve` |
| **RESTful Type** | `POST` |
| **Consumes** | `N/A` |
| **Function** | `loansController.approveReturn` |
| **Description** | Thủ thư xác nhận đã nhận lại sách vật lý và hoàn tất phiếu mượn (`UC-08`, `BR-23`, `BR-36`). Áp dụng `authenticate` và `authorize('TT')`. Chuyển nguyên tử `PENDING_RETURN` -> `RETURNED` (giải phóng bản sách vào `availableCopies`), gán `returnedAt`, `returnApprovedBy`, tăng `version`, ghi nhật ký `LOAN_RETURN_APPROVED` và gửi thông báo `LOAN_RETURN_APPROVED` trỏ tới `history`. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan }` với `status: "RETURNED"`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan is not in PENDING_RETURN state", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của phiếu mượn ở trạng thái `PENDING_RETURN`. |

**4.6.2.2.4.5.9 `POST /api/v1/staff/loans/:id/return/reject`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/staff/loans/:id/return/reject` |
| **RESTful Type** | `POST` |
| **Consumes** | `application/json` |
| **Function** | `loansController.rejectReturn` |
| **Description** | Thủ thư từ chối xác nhận trả sách và đưa giao dịch quay về trạng thái `BORROWED` (`UC-08`, `BR-12`, `BR-24`, `BR-36`). Áp dụng `authenticate`, `authorize('TT')` và `validate(reasonSchema)`. Cập nhật nguyên tử `PENDING_RETURN` -> `BORROWED`, gán `returnRejectedBy`, `returnRejectReason`, tăng `version`, ghi nhật ký `LOAN_RETURN_REJECTED` và gửi thông báo `LOAN_RETURN_REJECTED`. Mã lỗi có thể trả về: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED`, `403 FORBIDDEN`, `409 INVALID_STATE_TRANSITION`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: ILoan }` với `status: "BORROWED"` và `returnRejectReason`.<br/>`409 Conflict`: `{ error: { code: "INVALID_STATE_TRANSITION", message: "Loan is not in PENDING_RETURN state", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của phiếu mượn ở trạng thái `PENDING_RETURN`. |
| `reason` | `string` (Body) | `N/A` (Bắt buộc) | Lý do từ chối trả sách (ví dụ sách rách/sai quyển, khác rỗng sau `trim()`). |

---

###### 4.6.2.2.4.6 Chi tiết `notificationController`, `auditController` & System Endpoints (5 Endpoints)

Tệp nguồn: `backend/src/modules/notifications/notification.routes.ts`, `notification.controller.ts`, `backend/src/modules/audit/audit.routes.ts`, `audit.controller.ts`, `backend/src/index.ts`, `backend/src/openapi.ts`.

**4.6.2.2.4.6.1 `GET /api/v1/notifications`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/notifications` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `notificationController.list` |
| **Description** | Lấy danh sách thông báo in-app của người dùng đang đăng nhập (`UC-14`, `BR-13`). Áp dụng `authenticate`. Lọc theo `recipientId = req.user.userId`, sắp xếp giảm dần theo `createdAt, _id` và phân trang con trỏ. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: INotification[], nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `limit` | `number` (Query) | `50` | Số lượng thông báo mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang (`_id < cursor`). |

**4.6.2.2.4.6.2 `PATCH /api/v1/notifications/:id`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/notifications/:id` |
| **RESTful Type** | `PATCH` |
| **Consumes** | `N/A` |
| **Function** | `notificationController.markRead` |
| **Description** | Đánh dấu một thông báo thuộc sở hữu của người dùng hiện tại là đã đọc (`readAt = new Date()`) (`UC-14`). Áp dụng `authenticate`. Kiểm tra đồng thời `_id` và `recipientId = req.user.userId` để ngăn truy cập chéo tài khoản. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `404 NOT_FOUND`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: INotification }`.<br/>`404 Not Found`: `{ error: { code: "NOT_FOUND", message: "Notification not found", details: {}, correlationId } }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` (Path) | `N/A` (Bắt buộc) | ObjectId của thông báo thuộc người dùng đang đăng nhập. |

**4.6.2.2.4.6.3 `GET /api/v1/admin/audit-events`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/admin/audit-events` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | `auditController.list` |
| **Description** | Truy vấn nhật ký kiểm toán bất biến (chỉ đọc) phục vụ Admin giám sát toàn hệ thống (`UC-15`, `BR-35`). Áp dụng `authenticate` và `authorize('AD')`. Sắp xếp giảm dần theo `timestamp, _id` và phân trang con trỏ. Mã lỗi có thể trả về: `401 UNAUTHORIZED`, `403 FORBIDDEN`, `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ data: IAuditEvent[], nextCursor: string \| null }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `limit` | `number` (Query) | `50` | Số sự kiện kiểm toán mỗi trang, giới hạn trần `100`. |
| `cursor` | `string` (Query) | `undefined` | Con trỏ `_id` phân trang (`_id < cursor`). |

**4.6.2.2.4.6.4 `GET /api/health`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/health` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | Inline route handler trong `backend/src/index.ts` |
| **Description** | Điểm cuối kiểm tra sức khỏe dịch vụ Backend (Health Check) và trạng thái kết nối MongoDB (`mongoose.connection.readyState === 1`). Đi qua chuỗi middleware toàn cục `helmet`, `cors` và `connectDB()` trên tiền tố `/api`. Không yêu cầu xác thực JWT. Mã lỗi có thể trả về: `500 INTERNAL_SERVER_ERROR` (nếu `connectDB()` ném ngoại lệ). |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: `{ status: "ok", message: "Clib backend is running", db: "connected" \| "disconnected", timestamp: string (ISO-8601) }`. |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `N/A` | `N/A` | `N/A` | Endpoint không nhận tham số đầu vào. |

**4.6.2.2.4.6.5 `GET /api/v1/openapi.json`**

| Thuộc tính | Đặc tả chi tiết |
| :--- | :--- |
| **URL pattern** | `/api/v1/openapi.json` |
| **RESTful Type** | `GET` |
| **Consumes** | `N/A` |
| **Function** | Inline route handler trong `backend/src/index.ts` (trả về `openApiSpec` từ `backend/src/openapi.ts`) |
| **Description** | Cung cấp tài liệu đặc tả OpenAPI `3.0.3` dạng JSON cho toàn bộ 32 đường dẫn nghiệp vụ dưới `/api/v1`. Đi qua middleware toàn cục `helmet`, `cors` và `connectDB()`. Không yêu cầu xác thực JWT. Mã lỗi có thể trả về: `500 INTERNAL_SERVER_ERROR`. |
| **Return content-type** | `application/json` |
| **Return description** | `200 OK`: Đối tượng `openApiSpec` (`{ openapi: "3.0.3", info: { title: "C-Libary API", version: "1.0.0", description }, servers: [{ url: "/api/v1" }], paths: { ... } }`). |

*Bảng tham số (`Parameter`):*

| Name | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `N/A` | `N/A` | `N/A` | Endpoint không nhận tham số đầu vào. |
