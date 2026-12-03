# Tài liệu Mô tả Thiết kế Phần mềm

## Hệ thống Quản lý Thư viện C-Libary

**Phiên bản:** 0.1 
**Người soạn:** Nhóm dự án  
**Ngày:** 2026-12-03  
**Trạng thái:** Thiết kế mục tiêu đề xuất; cần xác nhận các quyết định còn bỏ ngỏ tại Phụ lục A

> **Ghi chú về căn cứ và phạm vi:** Tài liệu này mô tả sản phẩm full-stack dự kiến, dựa trên tệp `PROJECT_STATE.md` trong repository, các luồng nghiệp vụ và kiểu dữ liệu đã được cài đặt, cùng định hướng MERN được yêu cầu. Ứng dụng React hiện có trong repository là frontend mô phỏng/demo: dữ liệu mẫu, trạng thái localStorage, các nút đăng nhập demo và bố cục giao diện không quy định giao diện, hành vi backend hay cách triển khai của sản phẩm thật. Các mô tả giao diện dưới đây là yêu cầu về năng lực, không khẳng định rằng các màn hình hiện tại là bản cuối. Không thể trích xuất văn bản từ tệp PDF biên bản họp được cung cấp trong môi trường này; do đó các quyết định riêng của cuộc họp vẫn chưa được kiểm chứng và không được mặc nhiên coi là yêu cầu. Mẫu SDD được liên kết được dùng làm dàn ý tài liệu.

## Lịch sử sửa đổi

| Người thực hiện | Ngày | Lý do thay đổi | Phiên bản |
| --- | --- | --- | --- |
| Nhóm dự án | 2026-12-03 | Bản nháp thiết kế MERN đầu tiên dành riêng cho dự án | 0.1 |

## 1. Giới thiệu

### 1.1 Mục đích tài liệu

SDD này mô tả kiến trúc mục tiêu, mô hình dữ liệu, giao diện và các hành vi chính của C-Libary, một hệ thống quản lý mượn trả và quản trị thư viện. Tài liệu dành cho các bên liên quan của sản phẩm, lập trình viên frontend và backend, người thiết kế cơ sở dữ liệu và người vận hành, nhằm thống nhất việc cài đặt và rà soát các yêu cầu chưa được giải quyết. Thiết kế mang tính quy định ở những phần repository đã có luồng nghiệp vụ ổn định, và được ghi rõ là tạm thời ở những phần chưa xác lập về triển khai, chính sách bảo mật hoặc quy tắc nghiệp vụ.

### 1.2 Phạm vi đối tượng

C-Libary hỗ trợ đăng ký và phê duyệt tài khoản, tra cứu danh mục sách, yêu cầu mượn, thủ thư phê duyệt mượn và trả, quản trị thành viên và danh mục, thông báo và lịch sử kiểm toán. Bản cài đặt mục tiêu sử dụng MongoDB, Express, React và Node.js (MERN), với client trên trình duyệt giao tiếp với REST API phía máy chủ. Thiết kế này bao gồm ranh giới ứng dụng, dữ liệu nghiệp vụ, trách nhiệm của API, mức bảo mật cơ sở và các luồng nghiệp vụ tiêu biểu. Tài liệu không quy định thiết kế giao diện cuối cùng, việc tích hợp định danh của nhà trường, quy trình mã vạch cho sách vật lý, xử lý tiền phạt/thanh toán hay nhà cung cấp hạ tầng lưu trữ; các nội dung này cần các bên liên quan quyết định.

**Trong phạm vi:** các luồng của người mượn, thủ thư, Phó Hiệu trưởng (PHT) và quản trị viên; tình trạng còn sẵn của đầu sách và bản sách; mượn sách có phê duyệt; trạng thái tài khoản; thông báo trong ứng dụng; bản ghi kiểm toán; phân quyền theo vai trò.

**Ngoài phạm vi / chưa có căn cứ:** cung cấp sách điện tử, đặt giữ chỗ/hàng đợi, gia hạn, tiền phạt hoặc thanh toán, nhà cung cấp định danh bên ngoài, gửi email/SMS, xuất dữ liệu phân tích và quản lý kho nhiều chi nhánh.

### 1.3 Định nghĩa, từ viết tắt

| Thuật ngữ | Định nghĩa |
| --- | --- |
| Admin (AD) | Quản trị viên hệ thống, phụ trách tài khoản nội bộ, vai trò, khóa tài khoản, đặt lại mật khẩu và rà soát nhật ký kiểm toán. |
| API | Giao diện lập trình ứng dụng do dịch vụ Express cung cấp. |
| Người mượn (Borrower) | Tài khoản HSSV, CB, NV hoặc GV đã được duyệt, có thể gửi yêu cầu mượn. |
| HSSV / CB / NV / GV | Các nhóm người mượn gồm học sinh sinh viên, cán bộ, nhân viên và giảng viên theo mô hình hiện tại của dự án. Cần xác nhận lại cách diễn giải chính xác theo quy định của nhà trường. |
| MERN | Bộ công nghệ ứng dụng gồm MongoDB, Express, React và Node.js. |
| PHT | Vai trò Phó Hiệu trưởng, bao gồm việc xét duyệt đăng ký thành viên theo quy tắc hiện tại của dự án. |
| SDD | Tài liệu Mô tả Thiết kế Phần mềm (Software Design Description). |
| TT | Vai trò Thủ thư; quản lý danh mục và quyết định việc mượn/trả. |
| Yêu cầu mượn | Yêu cầu của người mượn để mượn một đầu sách, đang chờ thủ thư xử lý. |
| Phiếu mượn đang mở | Phiếu mượn ở trạng thái chờ mượn, đang mượn hoặc chờ trả; được tính vào số bản sẵn có và hạn mức của người mượn. |

### 1.4 Tài liệu tham chiếu

| Tài liệu | Chủ sở hữu / phiên bản / ngày | Mục đích sử dụng |
| --- | --- | --- |
| `PROJECT_STATE.md` | Tệp trong repository; phiên bản đang được lưu, không ghi ngày | Tham khảo về phạm vi mô phỏng hiện tại, quy tắc nghiệp vụ và các câu hỏi chưa giải quyết. |
| `src/types.ts`, `src/store/store.tsx`, `src/data/seed.ts` | Tệp trong repository; cây thư mục làm việc hiện tại, không ghi ngày | Căn cứ tham khảo cho các trường dữ liệu, giá trị trạng thái và hành vi demo; không phải hợp đồng cho sản phẩm thật. |

### 1.5 Tổng quan tài liệu

Mục 2 tóm tắt kiến trúc và các góc nhìn của bên liên quan. Mục 3 trình bày các góc nhìn thiết kế mục tiêu, gồm ngữ cảnh, thành phần, dữ liệu, API, tương tác, trạng thái, triển khai và bảo mật. Mục 4 ghi lại các quyết định kiến trúc và trạng thái của chúng. Phụ lục A liệt kê các quyết định cần xác nhận; Phụ lục B ánh xạ hành vi của bản mô phỏng hiện tại sang hệ thống mục tiêu và chỉ ra các khoảng trống cần cài đặt. Cập nhật bảng sửa đổi mỗi khi một quyết định hoặc hợp đồng giao diện thay đổi.

## 2. Tổng quan thiết kế

C-Libary được thiết kế là một ứng dụng web dạng mô-đun, gồm client React dạng ứng dụng một trang (SPA), API Express không lưu trạng thái chạy trên Node.js và MongoDB làm nguồn dữ liệu gốc lưu trữ bền vững. Máy chủ chịu trách nhiệm phân quyền, kiểm tra dữ liệu, quy tắc nghiệp vụ, giao dịch/cập nhật nguyên tử và tạo bản ghi kiểm toán ; trình duyệt là client trình bày không tin cậy. Đối với các bản triển khai thực tế đòi hỏi việc quyết định tính khả dụng (số lượng còn lại) một cách chính xác khi có nhiều truy cập đồng thời, API bắt buộc phải sử dụng các lệnh cập nhật có điều kiện mang tính nguyên tử (atomic conditional updates) hoặc giao dịch của MongoDB để các yêu cầu gửi lên cùng lúc không thể cấp phát vượt quá số lượng bản sao hiện có.

### 2.1 Mối quan tâm của các bên liên quan

| Bên liên quan | Mối quan tâm chính | Đáp ứng trong thiết kế |
| --- | --- | --- |
| Người mượn (HSSV/CB/NV/GV) | Số lượng sẵn có chính xác, trạng thái yêu cầu và hạn trả rõ ràng, quyền riêng tư của dữ liệu tài khoản/mượn trả | API giới hạn theo vai trò, bản ghi thuộc sở hữu của người mượn, trạng thái luồng nghiệp vụ tường minh, hộp thư thông báo (3.1, 3.6, 3.7). |
| Thủ thư (TT) | Kho sách chính xác, phê duyệt hiệu quả, quyết định trả sách truy vết được | Dịch vụ danh mục và mượn trả, kiểm tra sẵn có một cách nguyên tử, nhật ký kiểm toán (3.2–3.6). |
| PHT | Xét duyệt đăng ký thành viên và xem thông tin thành viên/danh mục liên quan | Endpoint xét duyệt tài khoản và quyền đọc được giới hạn hẹp (3.2, 3.5). |
| Quản trị viên (AD) | Vòng đời tài khoản, quản trị quyền truy cập, khả năng truy vết | Dịch vụ quản trị, kiểm tra vai trò, sự kiện kiểm toán bất biến (3.2, 3.5, 3.9). |
| Lập trình viên | Ranh giới rõ ràng, hợp đồng giao diện ổn định, mô-đun dễ bảo trì | Monolith dạng mô-đun, lớp API client có định kiểu, các dịch vụ tổ chức theo miền nghiệp vụ (3.2–3.4). |
| Người vận hành / nhà trường | Tính sẵn sàng, sao lưu, quyền riêng tư, phục hồi, an toàn khi triển khai | Tách biệt môi trường, giám sát, sao lưu, quản lý bí mật và chính sách lưu giữ (3.8–3.9; các giá trị vận hành chưa xác định). |

### 2.2 Các góc nhìn được chọn

SDD này sử dụng các góc nhìn: ngữ cảnh, thành phần/cấu trúc, logic/thông tin, giao diện, tương tác, động học trạng thái, bảo mật và triển khai. Các vấn đề về đồng thời và tài nguyên được đề cập ở những nơi chúng ảnh hưởng đến tính nhất quán của kho sách và năng lực API; việc tính toán quy mô chi tiết chờ số liệu sử dụng dự kiến và quyết định về hạ tầng.

## 3. Các góc nhìn thiết kế

### 3.1 Góc nhìn ngữ cảnh — DV-CTX-001

**Góc nhìn:** Ngữ cảnh. 
**Cách biểu diễn:** sơ đồ ngữ cảnh kiểu C4. 
**Yêu cầu được nhắc đến:** các năng lực về tài khoản, danh mục, mượn trả, quản trị, thông báo và kiểm toán.

```mermaid
flowchart LR
  Borrower["Người mượn<br/>HSSV / CB / NV / GV"]
  Librarian["Thủ thư (TT)"]
  PHT["Phó Hiệu trưởng (PHT)"]
  Admin["Quản trị viên (AD)"]
  System["Hệ thống Web C-Libary<br/>React client + Express API"]
  DB[("MongoDB")]
  Borrower -->|"đăng ký, tra cứu, mượn, trả, xem lịch sử"| System
  Librarian -->|"quản lý danh mục, quyết định mượn/trả"| System
  PHT -->|"xét duyệt tài khoản thành viên, xem danh mục"| System
  Admin -->|"tài khoản, vai trò, khóa, kiểm toán"| System
  System <-->|"HTTPS JSON API"| DB
```

Các hệ thống email, SMS, nhà cung cấp định danh và thanh toán bên ngoài không thuộc thiết kế của phiên bản này. Hệ thống chỉ cung cấp thông báo trong ứng dụng, trừ khi một tích hợp khác được phê duyệt sau.

### 3.2 Góc nhìn thành phần và cấu trúc — DV-CMP-001

**Góc nhìn:** Thành phần / cấu trúc. **Cách biểu diễn:** sơ đồ thành phần.

```mermaid
flowchart TB
  subgraph Browser["Trình duyệt"]
    UI["Ứng dụng React<br/>điều hướng và màn hình theo vai trò"]
    Client["API client<br/>HTTP, quản lý phiên, ánh xạ DTO"]
    UI --> Client
  end
  subgraph Server["Tiến trình Node.js"]
    Routes["Route/controller Express"]
    Middleware["Xác thực, phân quyền, kiểm tra dữ liệu, xử lý lỗi"]
    Services["Dịch vụ nghiệp vụ<br/>Accounts, Catalog, Loans, Notifications, Audit"]
    Repos["Repository / model MongoDB"]
    Routes --> Middleware --> Services --> Repos
  end
  Client -->|"HTTPS / JSON"| Routes
  Repos --> DB[("MongoDB")]
```

Backend ban đầu đi theo hướng **monolith dạng mô-đun**, không phải microservices. Mỗi mô-đun sở hữu phần truy cập dữ liệu của mình và cung cấp các phương thức dịch vụ cho mô-đun khác. Controller chuyển yêu cầu HTTP thành lời gọi dịch vụ và phản hồi; controller không được chứa quy tắc nghiệp vụ. Frontend có thể tách các khu vực chức năng riêng cho người mượn, thủ thư, PHT và quản trị viên, nhưng việc phân quyền do API thực thi, bất kể menu điều hướng có bị ẩn hay không.

Bố cục repository đề xuất:

```text
server/
  src/{app.ts,server.ts}
  modules/{auth,accounts,catalog,loans,notifications,audit}/
    {*.routes.ts, *.controller.ts, *.service.ts, *.model.ts, *.schema.ts}
  middleware/{authenticate,authorize,validate,error-handler}.ts
  shared/{errors,logger,config}.ts
client/
```

### 3.3 Góc nhìn logic và thông tin — DV-DAT-001

**Góc nhìn:** Logic / thông tin. **Cách biểu diễn:** mô hình logic và ánh xạ lưu trữ.

```mermaid
erDiagram
  USER ||--o{ LOAN : requests
  BOOK ||--o{ LOAN : referenced_by
  USER ||--o{ NOTIFICATION : receives
  USER ||--o{ AUDIT_EVENT : performs
  USER ||--o{ ACCOUNT_REVIEW : reviewed_by
  USER {
    ObjectId id
    string name
    string phone
    string cccdHash
    string passwordHash
    string role
    string status
    string className
    string department
    date createdAt
  }
  BOOK {
    ObjectId id
    string title
    string type
    string location
    int totalCopies
    bool active
  }
  LOAN {
    ObjectId id
    ObjectId borrowerId
    ObjectId bookId
    string bookTitleSnapshot
    string status
    date requestedAt
    date borrowedAt
    date dueAt
    date returnRequestedAt
    date returnedAt
  }
```

**Các collection MongoDB (đề xuất):**

| Collection | Trường chính và ràng buộc |
| --- | --- |
| `users` | `name`, `phone`, `cccdHash`, `passwordHash`, `role`, `status`, các trường hồ sơ theo vai trò, `avatarRef`, timestamps. Chỉ mục duy nhất trên hash của số CCCD đã chuẩn hóa; không bao giờ lưu mật khẩu dạng văn bản thuần. Các trường hồ sơ và định danh bị hạn chế quyền đọc. |
| `books` | `title`, `type`, `location`, `totalCopies`, `active`, dấu thời gian, siêu dữ liệu danh mục tùy chọn. `totalCopies` là số nguyên không âm. Bản mô phỏng hiện tại mô hình hóa bản ghi đầu sách và tổng số lượng, không quản lý từng bản sách có mã vạch riêng. |
| `loans` | `borrowerId`, `bookId`, bản chụp bất biến của tên/vị trí sách, ngày yêu cầu/mượn/đến hạn/trả, trạng thái, tham chiếu đến người ra quyết định và lý do, dấu thời gian. Chỉ mục theo người mượn/trạng thái/ngày và trạng thái/ngày yêu cầu. |
| `notifications` | `recipientId`, `type`, văn bản hiển thị an toàn hoặc tham số mẫu, tài nguyên đích, `readAt`, dấu thời gian. Đánh chỉ mục theo người nhận và thời điểm tạo. |
| `auditEvents` | ID người thực hiện/bản chụp vai trò, hành động, loại/ID đối tượng, thời điểm, lý do (tùy chọn) và correlation ID. Các vai trò trong ứng dụng chỉ được ghi thêm (append-only). Không sao chép mật khẩu, token phiên hoặc toàn bộ giấy tờ định danh vào log. |
| `authAttempts` hoặc kho giới hạn tần suất | Số lần đăng nhập thất bại và thời hạn khóa; dùng kho chung khi triển khai nhiều instance. Thời gian lưu giữ và ngưỡng cấu hình được. |

Dùng tham chiếu MongoDB cho các thực thể chính và các trường bản chụp trên phiếu mượn để giữ nguyên thông tin hiển thị lịch sử sau khi đầu sách bị sửa. Vô hiệu hóa mềm bản ghi danh mục khi đã có lịch sử tham chiếu đến; chỉ cho phép xóa vĩnh viễn nếu không có lịch sử mượn nào tham chiếu bản ghi, hoặc nếu chính sách cho phép rõ ràng việc giữ lại bản chụp. Lưu ảnh giấy tờ định danh được tải lên trong kho đối tượng có kiểm soát hoặc dịch vụ tệp được bảo vệ, và chỉ giữ tham chiếu lưu trữ trong MongoDB; kiểm tra loại/kích thước tệp và phân quyền cho mỗi lần truy xuất.

**Các quy tắc cốt lõi:** (1) chỉ tài khoản người mượn đã được duyệt và không bị khóa mới được yêu cầu mượn; (2) mỗi người mượn có tối đa hai phiếu mượn đang mở; (3) mỗi người mượn có tối đa một phiếu đang mở cho cùng một đầu sách; (4) không được tạo yêu cầu mới khi người mượn đang có phiếu mượn quá hạn; (5) số phiếu đang mở của một đầu sách không được vượt quá số bản sẵn có; (6) hạn trả được tính khi thủ thư phê duyệt, bằng ngày phê duyệt + 7 ngày lịch, dời sang ngày làm việc kế tiếp theo giả định hiện tại của dự án; (7) yêu cầu trả gửi đúng hạn không bị tính là trễ chỉ vì thủ thư phê duyệt muộn hơn. Chi tiết về thời hạn bảy ngày và ngày làm việc kế tiếp phải được xác nhận theo yêu cầu nghiệp vụ chính thức.

### 3.4 Góc nhìn giao diện — DV-API-001

**Góc nhìn:** Giao diện. **Cách biểu diễn:** phác thảo REST API. Mọi route dùng tiền tố `/api/v1`, JSON, HTTPS và yêu cầu xác thực, trừ đăng ký và đăng nhập. Lược đồ chi tiết của các trường nên được công bố dưới dạng OpenAPI trước khi tích hợp client/server.

| Phương thức và đường dẫn | Quyền truy cập | Mục đích |
| --- | --- | --- |
| `POST /auth/register` | Công khai | Tạo đăng ký người mượn ở trạng thái chờ duyệt; chỉ chấp nhận các vai trò người mượn. |
| `POST /auth/login` | Công khai, giới hạn tần suất | Kiểm tra thông tin đăng nhập và cấp phiên/token an toàn. |
| `POST /auth/logout`, `GET /auth/me` | Đã xác thực | Kết thúc phiên và trả về tóm tắt tài khoản/hồ sơ hiện tại. |
| `PATCH /me/profile`, `PATCH /me/password` | Đã xác thực | Cập nhật các trường hồ sơ được phép hoặc đổi mật khẩu; xét duyệt lại thay đổi nhạy cảm nếu được yêu cầu. |
| `GET /books` | Đã xác thực / chính sách chưa xác định | Tìm kiếm và phân trang danh mục đang hoạt động; trả về số lượng sẵn có đã tính. |
| `POST /loans` | Người mượn đã được duyệt | Tạo yêu cầu sau khi máy chủ kiểm tra điều kiện và số lượng sẵn có. |
| `GET /loans/me` | Người mượn | Liệt kê các phiếu mượn hiện tại và lịch sử của chính mình. |
| `POST /loans/:id/cancel` | Người mượn sở hữu phiếu, chỉ khi đang chờ | Hủy yêu cầu chưa được duyệt. |
| `POST /loans/:id/return-request` | Người mượn sở hữu phiếu, chỉ khi đang mượn | Yêu cầu kiểm tra/nhận sách trả. |
| `GET /staff/loans` | TT | Lọc các hàng đợi chờ mượn, chờ trả, quá hạn và lịch sử. |
| `POST /staff/loans/:id/approve` | TT | Phê duyệt yêu cầu mượn đang chờ và đặt ngày mượn/hạn trả một cách nguyên tử. |
| `POST /staff/loans/:id/reject` | TT | Từ chối yêu cầu đang chờ, bắt buộc có lý do. |
| `POST /staff/loans/:id/return/approve` | TT | Xác nhận đã nhận lại sách, đặt thời điểm trả, giải phóng số lượng sẵn có. |
| `POST /staff/loans/:id/return/reject` | TT | Từ chối việc trả, bắt buộc có lý do, giữ phiếu mượn ở trạng thái hiệu lực. |
| `/staff/books` (GET/POST/PATCH) | TT; PHT chỉ đọc | Tìm kiếm và quản lý đầu sách trong danh mục cùng tổng số bản. |
| `/staff/accounts` và `/staff/accounts/:id/review` | PHT và AD được duyệt/từ chối theo ghi chú dự án | Xét duyệt đăng ký thành viên và ghi lại quyết định/lý do. |
| `/admin/users` và `/admin/users/:id` | AD | Tạo tài khoản nội bộ, đổi vai trò, khóa/mở khóa, đặt lại mật khẩu. |
| `GET /notifications`, `PATCH /notifications/:id` | Chủ sở hữu | Liệt kê và đánh dấu đã đọc thông báo của chính mình. |
| `GET /admin/audit-events` | AD, chỉ đọc | Tìm kiếm và phân trang các bản ghi kiểm toán. |

**Quy tắc hợp đồng:** Dùng ID tài nguyên ổn định, dấu thời gian UTC theo ISO-8601, phân trang (`limit`, `cursor`) và phần thân lỗi thống nhất, ví dụ `{ "error": { "code": "LOAN_LIMIT_REACHED", "message": "...", "details": {} } }`. Lỗi kiểm tra dữ liệu trả về 400, chưa xác thực 401, bị cấm 403, không tìm thấy tài nguyên 404, xung đột trạng thái 409, lỗi ngoài dự kiến 500 kèm correlation ID không chứa thông tin nhạy cảm. Không tin cậy vai trò, ID người dùng, số lượng sẵn có, ngày tháng hay người ra quyết định do client gửi lên. Nếu giữ chức năng phê duyệt hàng loạt thì phải trả kết quả cho từng mục, và hợp đồng phải quy định rõ là "tất cả hoặc không gì cả" hay cho phép thành công một phần.

### 3.5 Góc nhìn bảo mật và phân quyền — DV-SEC-001

**Góc nhìn:** Bảo mật / giao diện. Xác thực và phân quyền theo vai trò là trách nhiệm của máy chủ. Route guard trong React giúp cải thiện điều hướng nhưng không phải ranh giới bảo mật.

| Chức năng | Người mượn | TT | PHT | AD |
| --- | --- | --- | --- | --- |
| Tra cứu danh mục đang hoạt động | Có | Có | Chỉ đọc | Chính sách cần xác nhận |
| Tạo/hủy phiếu mượn của mình và yêu cầu trả | Có, nếu đã duyệt/không bị khóa và đủ điều kiện | Không | Không | Không |
| Phê duyệt/từ chối mượn và trả | Không | Có | Không | Không |
| Tạo/sửa danh mục | Không | Có | Không | Không |
| Xét duyệt đăng ký người mượn | Không | Không | Có; AD cũng được phép theo quyết định trong `PROJECT_STATE.md` | Có |
| Xem/quản lý hồ sơ thành viên | Hồ sơ của mình | Đọc theo nhu cầu công việc | Xét duyệt/đọc | Chỉ theo nhu cầu quản trị |
| Đổi vai trò, khóa tài khoản, đặt lại mật khẩu | Không | Không | Không | Có |
| Đọc nhật ký kiểm toán | Không | Không | Không | Có, chỉ đọc |

Lưu mật khẩu phải dùng thuật toán băm thích ứng hiện hành (Argon2id hoặc bcrypt với tham số đã được rà soát); thông tin phiên phải được bảo vệ bằng cookie Secure, HttpOnly, SameSite cùng cơ chế chống CSRF, hoặc giải pháp tương đương được phê duyệt. Bắt buộc TLS, kiểm tra đầu vào, mã hóa đầu ra, đặc quyền tối thiểu, quản lý bí mật, giới hạn kích thước yêu cầu, giới hạn số lần đăng nhập và phản hồi lỗi an toàn. Quy tắc khóa 15 phút sau năm lần thất bại trong bản mô phỏng là yêu cầu ứng viên, chưa phải chính sách đã được kiểm chứng cho môi trường thật. Giảm thiểu việc lộ số CCCD và ảnh hồ sơ, che các định danh nhạy cảm trên màn hình thông thường, và cùng nhà trường quy định về sự đồng ý, lưu giữ, xóa dữ liệu, quyền truy cập bản sao lưu và ứng phó sự cố trước khi đưa vào sử dụng.

### 3.6 Góc nhìn tương tác — DV-SEQ-001

**Góc nhìn:** Tương tác. **Cách biểu diễn:** sơ đồ tuần tự cho việc yêu cầu và phê duyệt mượn.

```mermaid
sequenceDiagram
  actor B as Người mượn
  participant R as React client
  participant A as Express API
  participant L as Dịch vụ mượn trả
  participant M as MongoDB
  participant T as Thủ thư
  B->>R: Gửi yêu cầu mượn sách
  R->>A: POST /api/v1/loans
  A->>L: createRequest(user, book)
  L->>M: Kiểm tra tài khoản, phiếu đang mở, quá hạn, số bản sẵn có
  alt Đủ điều kiện và còn bản sách
    L->>M: Tạo phiếu chờ duyệt và giữ chỗ một cách nguyên tử
    L->>M: Tạo thông báo cho thủ thư và sự kiện kiểm toán
    A-->>R: 201 Yêu cầu đang chờ
  else Không đủ điều kiện, hết sách hoặc xung đột
    A-->>R: 409 kèm mã lỗi ổn định
  end
  T->>A: Phê duyệt yêu cầu đang chờ
  A->>L: approveRequest(actor, loan)
  L->>M: Chuyển trạng thái có điều kiện, đặt ngày mượn/hạn trả, kiểm toán, thông báo
  A-->>T: Phiếu mượn đã cập nhật
  R-->>B: Hiển thị ngày đã xác nhận ở lần làm mới tiếp theo
```

Thao tác lưu trữ phải đảm bảo một yêu cầu đồng thời không thể lấy cùng bản sách cuối cùng. Một cách phù hợp là dùng giao dịch để kiểm tra và cập nhật số lượng đã giữ/đang mở của từng đầu sách trước khi tạo phiếu mượn; cách khác là cập nhật nguyên tử có điều kiện trên bộ đếm số bản sẵn có được lưu sẵn. Cần chọn và ghi lại một cách cài đặt trước khi lập trình. Khi yêu cầu đang chờ bị từ chối hoặc hủy, chỗ giữ được giải phóng. Số lượng của sách trả chỉ được giải phóng khi TT xác nhận đã nhận lại sách.

### 3.7 Góc nhìn động học trạng thái — DV-STATE-001

**Góc nhìn:** Động học trạng thái. **Cách biểu diễn:** sơ đồ chuyển trạng thái.

```mermaid
stateDiagram-v2
  state "Chờ mượn" as PendingBorrow
  state "Đang mượn" as Borrowed
  state "Từ chối mượn" as BorrowRejected
  state "Đã hủy" as Cancelled
  state "Chờ trả" as PendingReturn
  state "Đã trả" as Returned
  [*] --> PendingBorrow: người mượn gửi yêu cầu
  PendingBorrow --> Borrowed: TT phê duyệt
  PendingBorrow --> BorrowRejected: TT từ chối
  PendingBorrow --> Cancelled: người mượn hủy
  Borrowed --> PendingReturn: người mượn yêu cầu trả
  PendingReturn --> Returned: TT xác nhận đã trả
  PendingReturn --> Borrowed: TT từ chối việc trả
  BorrowRejected --> [*]
  Cancelled --> [*]
  Returned --> [*]
```

Trong bộ từ vựng của bản mô phỏng hiện tại, trạng thái tài khoản gồm `Pending` (chờ duyệt), `Approved` (đã duyệt), `Rejected` (bị từ chối) và `Locked` (bị khóa); API thật nên dùng các giá trị mã ổn định. Đăng ký tạo ra trạng thái `Pending`; PHT hoặc AD phê duyệt thì người mượn mới được thao tác; từ chối bắt buộc có lý do và có thể nộp lại sau khi chỉnh sửa; khóa là hành động của AD, chặn đăng nhập và mượn sách. Mô hình thật nên biểu diễn riêng quan hệ giữa trạng thái khóa và các trạng thái tài khoản khác, để việc khóa không xóa mất lịch sử phê duyệt.

Dịch vụ phải thực thi việc chuyển trạng thái phiếu mượn với kiểm tra đồng thời lạc quan/phiên bản. Chuyển trạng thái không hợp lệ trả về 409 và không tạo ra thông báo hay bản ghi kiểm toán dở dang. Thao tác phê duyệt/từ chối ghi lại tài khoản nhân viên thực hiện và thời điểm; bắt buộc có lý do khi từ chối. Bản mô phỏng cho phép xóa đầu sách khi thỏa ràng buộc; sản phẩm thật nên ưu tiên vô hiệu hóa để bảo toàn các tham chiếu.

### 3.8 Góc nhìn triển khai và vận hành — DV-DEP-001

**Góc nhìn:** Triển khai / vật lý. **Cách biểu diễn:** mô hình triển khai logic; chưa quyết định nhà cung cấp.

```mermaid
flowchart LR
  User["Trình duyệt người dùng"] -->|HTTPS| CDN["Hosting frontend tĩnh / CDN"]
  CDN --> UI["Tệp build React"]
  User -->|"HTTPS /api"| LB["Reverse proxy hoặc ingress của nền tảng"]
  LB --> API1["Instance Node / Express"]
  LB -. "mở rộng ngang" .-> API2["Instance thứ hai (tùy chọn)"]
  API1 --> DB[("MongoDB replica set / cụm được quản lý")]
  API2 --> DB
  API1 --> Store[("Kho đối tượng được bảo vệ cho ảnh hồ sơ")]
```

Môi trường phát triển, staging và production phải dùng thông tin xác thực và dữ liệu riêng biệt. Production không được chứa tài khoản demo hay dữ liệu mẫu trông giống dữ liệu cá nhân. Cấu hình và bí mật được cung cấp qua môi trường triển khai/trình quản lý bí mật, không bao giờ commit vào repository. Trước khi phát hành production cần xác định điểm kết thúc TLS, chính sách mạng cho cơ sở dữ liệu, sao lưu kèm kiểm tra phục hồi, endpoint kiểm tra sức khỏe/sẵn sàng, log có cấu trúc, số liệu đo, cảnh báo, quản lý migration/chỉ mục và phương án rollback. Nhà cung cấp hosting, thời gian lưu bản sao lưu, mục tiêu phục hồi, tên miền và mục tiêu quy mô vẫn còn bỏ ngỏ.

### 3.9 Góc nhìn thuộc tính chất lượng và tài nguyên — DV-QA-001

| Khía cạnh | Mục tiêu / hành động thiết kế |
| --- | --- |
| Toàn vẹn dữ liệu | Bất biến do máy chủ thực thi, chỉ mục duy nhất, chuyển trạng thái có điều kiện, tính số lượng sẵn có bằng giao dịch/thao tác nguyên tử. |
| Quyền riêng tư và bảo mật | Đặc quyền tối thiểu, băm mật khẩu, bảo vệ ảnh định danh, hạn chế ghi dữ liệu cá nhân vào log, có văn bản quy định về lưu giữ và sự đồng ý. |
| Tính sẵn sàng và phục hồi | MongoDB được quản lý/có dự phòng nếu có thể; sao lưu định kỳ và kiểm tra phục hồi theo chu kỳ. Các chỉ số SLO/RPO/RTO chưa xác định. |
| Hiệu năng | Phân trang mọi endpoint danh sách; đánh chỉ mục cho các bộ lọc phổ biến theo trạng thái, người mượn, đầu sách và thời gian; đo theo mức truy cập đồng thời dự kiến trước khi đặt mục tiêu bằng số. |
| Khả năng bảo trì | Monolith dạng mô-đun, hợp đồng request/response có định kiểu, kiểm tra dữ liệu và xử lý lỗi tập trung, script migration/chỉ mục, quyết định được ghi lại. |
| Khả năng tiếp cận và đáp ứng | Giao diện sản phẩm nên hỗ trợ thao tác bằng bàn phím, độ tương phản dễ đọc, form đúng ngữ nghĩa và màn hình hẹp; tính responsive của bản mô phỏng hiện tại chưa được kiểm chứng. |
| Khả năng quan sát | Correlation ID và log vận hành có cấu trúc; sự kiện kiểm toán là bản ghi nghiệp vụ riêng và không được chứa thông tin xác thực/bí mật. |

## 4. Các quyết định

### ADR-002 — Máy chủ là nơi quyết định quy tắc nghiệp vụ

- **Bối cảnh:** Kiểm tra phía client có thể bị vượt qua, và số lượng sách sẵn có được chia sẻ giữa nhiều người dùng đồng thời.
- **Phương án:** (1) thực thi quy tắc trong React; (2) thực thi trong dịch vụ API và thao tác lưu trữ.
- **Kết luận:** Phương án 2. Kiểm tra phía client chỉ là gợi ý hỗ trợ người dùng; API và thao tác cơ sở dữ liệu thực thi điều kiện, phân quyền, chuyển trạng thái và số bản sách sẵn có.
- **Trạng thái:** Đề xuất.

### ADR-003 — Monolith dạng mô-đun trước khi tách dịch vụ

- **Bối cảnh:** Miền nghiệp vụ có các luồng tài khoản, danh mục, mượn trả, thông báo và kiểm toán liên quan với nhau, và chưa có yêu cầu về quy mô.
- **Phương án:** (1) monolith dạng mô-đun; (2) microservices.
- **Kết luận:** Phương án 1, để tránh giao dịch phân tán và chi phí vận hành, đồng thời giữ ranh giới mô-đun để có thể tách ra sau này.
- **Trạng thái:** Đề xuất.

### ADR-004 — Bảo toàn lịch sử bằng vô hiệu hóa và bản chụp

- **Bối cảnh:** Phiếu mượn tham chiếu đến sách và tài khoản thành viên qua thời gian; việc sửa hoặc xóa không được làm thay đổi bản ghi trong quá khứ.
- **Phương án:** (1) xóa cứng dữ liệu liên quan; (2) giữ tham chiếu và chụp lại các trường hiển thị chính, vô hiệu hóa mục trong danh mục.
- **Kết luận:** Phương án 2, để bảo toàn khả năng truy vết và hiển thị lịch sử.
- **Trạng thái:** Đề xuất; cần xác nhận chính sách lưu giữ/xóa.

### ADR-005 — Thông báo trong ứng dụng cho phiên bản đầu

- **Bối cảnh:** Ghi chú trong repository ghi nhận hành vi thông báo trong ứng dụng; chưa xác định tích hợp thông báo bên ngoài nào.
- **Phương án:** (1) chỉ thông báo trong ứng dụng; (2) bổ sung tích hợp email/SMS.
- **Kết luận:** Phương án 1 cho thiết kế ban đầu; đặt việc tạo thông báo sau ranh giới mô-đun để thêm kênh khác sau này.
- **Trạng thái:** Chỉ thông báo trong ứng dụng là giả định hiện tại của dự án; kênh bên ngoài cần được phê duyệt.

## 5. Phụ lục

### Phụ lục A — Quyết định còn bỏ ngỏ và giả định

| Mã | Câu hỏi / giả định | Căn cứ hiện tại | Cần giải quyết |
| --- | --- | --- | --- |
| OQ-01 | Biên bản họp (PDF) quyết định gì về phạm vi, vai trò, luồng nghiệp vụ và công nghệ? | Không trích xuất được PDF trong môi trường này. | Rà soát biên bản họp cùng chủ dự án và cập nhật SDD. |
| OQ-02 | Xác nhận thời hạn mượn: bảy ngày kể từ khi thủ thư phê duyệt, điều chỉnh sang ngày làm việc kế tiếp. | `PROJECT_STATE.md` ghi đây là giả định/đề xuất của BA. | Chủ sản phẩm / chính sách thư viện. |
| OQ-03 | Xác nhận giới hạn hai phiếu đang mở, chặn khi quá hạn, hạn chế trùng đầu sách và quy tắc số lượng sẵn có. | Đã cài đặt trong logic của bản mô phỏng hiện tại. | Xác nhận theo BRS và chính sách chính thức. |
| OQ-04 | Cả PHT và AD đều được phê duyệt đăng ký thành viên? | Repository ghi cả hai do người dùng quyết định. | Xác nhận theo biên bản họp; mô hình hóa quyền phê duyệt tương ứng. |
| OQ-05 | Việc khóa tài khoản có chỉ dành cho AD? | Ghi chú trong repository cho biết BRS giao quyền này cho AD, dù một màn hình mô phỏng mâu thuẫn. | Xác nhận và giữ chính sách đặc quyền tối thiểu. |
| OQ-06 | HSSV/CB/NV/GV có nghĩa là gì trong tổ chức, và trường hồ sơ nào là bắt buộc? | Mã nguồn hiện tại có nhãn vai trò và trường lớp/phòng ban. | Đơn vị chủ quản. |
| OQ-07 | Có theo dõi từng bản sách vật lý, hay chỉ cần đếm số lượng theo đầu sách? | Bản mô phỏng chỉ theo dõi tổng số bản. | Thủ thư / chủ sản phẩm; quyết định này ảnh hưởng đến lược đồ và quy trình cho mượn. |
| OQ-08 | Nhà cung cấp triển khai, tên miền, lưu lượng dự kiến, ngân sách, thời gian lưu bản sao lưu, RPO/RTO là gì? | Không có trong repository đã kiểm tra. | Người phụ trách vận hành. |
| OQ-09 | Xác nhận chính sách về CCCD, ảnh, sự đồng ý, lưu giữ dữ liệu, mật khẩu, khóa đăng nhập và khôi phục tài khoản. | Hành vi của bản mô phỏng chỉ mang tính minh họa. | Người phụ trách bảo mật/quyền riêng tư và nhà trường. |
| OQ-10 | Độ dài tối thiểu của lý do từ chối, phê duyệt hàng loạt và quy tắc nộp lại hồ sơ có còn được yêu cầu? | Bản mô phỏng thể hiện một phần; không có BRS chính thức. | Chủ sản phẩm. |

### Phụ lục B — Ánh xạ frontend mô phỏng sang thiết kế mục tiêu

| Hành vi của thành phần mô phỏng hiện tại | Diễn giải trong hệ thống mục tiêu |
| --- | --- |
| React 18, TypeScript, Vite, React Router | Có thể làm cơ sở cho công nghệ client; không phải đặc tả giao diện sản phẩm. |
| `StoreProvider` với mảng dữ liệu mẫu và `localStorage` | Thay bằng API client và lưu trữ phía máy chủ; trạng thái cục bộ chỉ dùng để cache dữ liệu trình bày. |
| Bộ chọn tài khoản demo, nút đặt lại, ngày giả lập | Chỉ là tiện ích demo/kiểm thử; không được xuất hiện trong production. Dùng dữ liệu kiểm thử có kiểm soát và đồng hồ máy chủ khi chạy thật. |
| Route/màn hình theo vai trò | Cách nhóm chức năng ứng viên; thiết kế lại giao diện dựa trên nghiên cứu sản phẩm và luồng đã duyệt. API vẫn phân quyền cho mọi thao tác. |
| Kiểu dữ liệu trong `src/types.ts` | Bộ từ vựng nghiệp vụ ban đầu; tinh chỉnh thành DTO của API và model cơ sở dữ liệu với enum mã ổn định và biện pháp bảo vệ quyền riêng tư. |
| Kiểm tra dữ liệu và luồng nghiệp vụ phía client | Giữ phản hồi hữu ích, nhưng phải lặp lại việc kiểm tra và quy tắc mang tính quyết định trong dịch vụ backend. |

### Phụ lục C — Trình tự xây dựng đề xuất

1. Xác nhận các quyết định trong họp và yêu cầu, đặc biệt là quy tắc nghiệp vụ và nghĩa vụ về quyền riêng tư.
2. Công bố lược đồ request/response theo OpenAPI và thiết lập ranh giới workspace server/client.
3. Cài đặt xác thực, vai trò/trạng thái tài khoản, chỉ mục MongoDB và nền tảng kiểm toán.
4. Cài đặt danh mục và chuyển trạng thái phiếu mượn, với kiểm tra số lượng sẵn có an toàn khi đồng thời.
5. Tích hợp thông báo và thay các thao tác store mô phỏng bằng lời gọi API.
6. Thiết kế frontend sản phẩm tách khỏi giao diện demo; chuyển đổi dần từng luồng nghiệp vụ.
7. Thiết lập vận hành staging/production, bảo vệ dữ liệu, giám sát, sao lưu/phục hồi và tiêu chí nghiệm thu.