# TÀI LIỆU YÊU CẦU NGHIỆP VỤ (BRS)
## Hệ thống Thư viện số – C-Libary

| Thuộc tính | Nội dung |
|---|---|
| Mã tài liệu | BRS-CLIB-001 |
| Phiên bản | 0.14 – Hoãn Xuất/Nhập Excel sách; nạp danh mục sách ban đầu một lần |
| Ngày lập | 26/11/2026 |
| Ngày cập nhật | 10/12/2026 |
| Người lập | Senior Business Analyst |
| Nguồn đầu vào | Biên bản họp "Thư viện số – C-Libary"; góp ý của Thủ thư sau buổi giới thiệu chức năng (04/12/2026) |
| Trạng thái | Toàn bộ câu hỏi mở OQ-01 đến OQ-33 đã chốt (mục 13.3); chờ các bên ký duyệt (mục 14) |

### Lịch sử thay đổi

| Phiên bản | Ngày | Nội dung | Người thực hiện |
|---|---|---|---|
| 0.9 | 26/11/2026 | Soạn mới từ biên bản họp, bổ sung đề xuất của BA | BA |
| 0.10 | 30/11/2026 | Bổ sung UC-17 Quên mật khẩu: Thủ thư đặt lại mật khẩu cho người mượn; cập nhật các mục liên quan | BA |
| 0.11 | 04/12/2026 | Theo góp ý của Thủ thư: thêm UC-18 → UC-25 (tạo đơn mượn/trả hộ, đổi và duyệt ảnh đại diện, quản lý Loại sách và Cột, xuất/nhập Excel); đổi "Vị trí" thành "Cột"; thêm Mã sách và Ghi chú; đổi bảng Quản lý sách | BA |
| 0.12 | 04/12/2026 | Chốt câu hỏi mở: đăng nhập bằng số điện thoại cho mọi vai trò (OQ-01); nhập thành viên từ Excel ở trạng thái Đã duyệt (OQ-22); áp dụng đề xuất của BA cho các câu còn lại, trong đó hạn trả tính từ ngày Thủ thư duyệt (OQ-04) | BA |
| 0.13 | 10/12/2026 | Điều chỉnh UC-24 theo tệp danh sách sách thực tế (26 sheet): mỗi dòng là một bản sách, Số lượng 1 (OQ-29); Mã sách theo cấu trúc Cột-Hàng-Vị trí (BR-44); thêm mức Cảnh báo (BR-69); nâng giới hạn nhập lên 10.000 dòng; thêm mục 9.6 quy tắc chuyển đổi dữ liệu và bản đồ Loại sách; kèm tệp Excel chuẩn hóa thử | BA |
| 0.14 | 10/12/2026 | Theo góp ý của người dùng: **không làm Xuất/Nhập Excel danh sách sách ở phiên bản này** (UC-24 hoãn, OQ-33); danh mục sách ban đầu nạp một lần từ tệp Sach_chuan_hoa, Thủ thư đối chiếu sau (BR-70, mục 9.6); Cột 58 đến 73 vào danh mục (59 Cột); mã `59-A/04` là Cột 59 đúng như gáy sách; dòng thiếu mã hoặc thiếu tên bị loại; đóng OQ-30 đến OQ-32; giới hạn nhập Excel thành viên trở về 5 MB, 2000 dòng | BA |

### Quy ước đọc tài liệu

| Nhãn | Ý nghĩa |
|---|---|
| **[BB]** | Yêu cầu lấy từ biên bản họp |
| **[ĐX]** | BA đề xuất bổ sung để hệ thống vận hành được. Từ v0.12 đã được xác nhận ngày 04/12/2026 (theo quyết định của người dùng: "còn lại theo đề xuất của BA") |
| **[YC]** | Yêu cầu bổ sung từ người dùng sau rà soát tài liệu (30/11/2026) và buổi giới thiệu chức năng cho Thủ thư (04/12/2026) |
| **OQ-xx** | Câu hỏi mở cần chốt (mục 13) |

| Tiền tố mã | Đối tượng |
|---|---|
| BRQ | Yêu cầu nghiệp vụ |
| UC | Use Case |
| BR | Quy tắc nghiệp vụ (Business Rule) |
| SCR | Màn hình |
| NFR | Yêu cầu phi chức năng |
| UAT | Kịch bản kiểm thử chấp nhận |

## Mục lục

1. Tổng quan dự án
2. Các bên liên quan và phân quyền
3. Quy trình nghiệp vụ tổng thể
4. Yêu cầu nghiệp vụ
5. Use Case và luồng xử lý
6. Vòng đời trạng thái
7. Quy tắc nghiệp vụ
8. Mô tả giao diện
9. Yêu cầu dữ liệu và thông báo
10. Yêu cầu phi chức năng
11. Kế hoạch và kịch bản UAT
12. Ma trận truy vết
13. Giả định, rủi ro và câu hỏi mở
14. Phê duyệt tài liệu

---

## 1. Tổng quan dự án

### 1.1. Bối cảnh [BB]

Việc làm thẻ thư viện, mượn/trả sách và quản lý sách hiện được thực hiện thủ công, tốn thời gian và dễ bỏ sót.

### 1.2. Mục tiêu

| Mã | Mục tiêu [BB] | Chỉ số đo đề xuất [ĐX] (OQ-18) |
|---|---|---|
| G-01 | Rút gọn quy trình làm thẻ thư viện | Người dùng đăng ký trực tuyến trong ≤ 5 phút; 90% hồ sơ được xử lý trong 2 ngày làm việc |
| G-02 | Chuyển đổi số việc mượn/trả sách | 100% lượt mượn/trả được ghi nhận trên hệ thống |
| G-03 | Chuyển đổi số việc quản lý sách | 100% đầu sách được nhập hệ thống; số tồn khớp kiểm kê thực tế |

### 1.3. Phạm vi

**Trong phạm vi (Phiên bản 1)**

- Đăng ký tài khoản, đăng nhập, duyệt tài khoản (thay cho làm thẻ thư viện giấy).
- Thủ thư đặt lại mật khẩu cho người mượn quên mật khẩu [YC].
- Tra cứu sách, gửi yêu cầu mượn/trả, duyệt mượn/trả.
- Quản lý sách (thêm, sửa, xóa), cảnh báo trả trễ.
- Thủ thư quản lý danh mục Loại sách và Cột; xuất/nhập Excel danh sách sách và danh sách thành viên [YC].
- Thủ thư tạo đơn mượn/trả cho thành viên tại quầy [YC].
- Người mượn đổi ảnh đại diện, ảnh mới có hiệu lực sau khi Thủ thư duyệt [YC].
- Dashboard theo vai trò, lịch sử mượn/trả, danh sách thành viên.
- Thông báo trong hệ thống [ĐX: kênh in-app, OQ-09].
- Nhật ký hành động và trang phân quyền cơ bản cho Admin.

**Ngoài phạm vi Phiên bản 1** [ĐX]

- Tiền phạt trả trễ, đền bù mất/hỏng sách.
- Gia hạn mượn, đặt trước sách đang hết.
- Mã vạch/QR cho từng bản sách, thẻ thư viện vật lý.
- Ứng dụng di động riêng (chỉ làm web responsive).
- SMS/Email/Zalo, tích hợp hệ thống quản lý đào tạo, đăng nhập một lần (SSO).
- Người mượn tự đặt lại mật khẩu trực tuyến (OTP, email).
- Nhập giao dịch mượn/trả hoặc ảnh thành viên hàng loạt từ Excel hoặc tệp nén.
- Đọc sách điện tử (e-book).
- Cấu hình quyền chi tiết cho các phân hệ ngoài mượn/trả [BB: mở rộng sau].

### 1.4. Thuật ngữ

| Thuật ngữ | Định nghĩa |
|---|---|
| Người mượn | Gồm 4 vai trò: Học sinh sinh viên (HSSV), Cán bộ, Nhân viên, Giảng viên |
| PHT | Phó hiệu trưởng |
| Đầu sách | Một bản ghi sách theo Mã sách (Cột, Mã sách, Tên sách, Loại sách, Số lượng, Ghi chú). Dữ liệu thực tế ghi mỗi bản sách một mã riêng, nên khi nhập ban đầu mỗi Mã sách có Số lượng 1 (OQ-29) |
| Bản sách | Một quyển vật lý thuộc đầu sách |
| Yêu cầu mượn/trả | Đề nghị do người mượn gửi, chờ Thủ thư duyệt |
| Giao dịch mượn | Hồ sơ theo dõi **một quyển** từ lúc gửi yêu cầu mượn đến khi kết thúc |
| Giao dịch mở | Giao dịch ở trạng thái Chờ duyệt mượn, Đang mượn hoặc Chờ duyệt trả |
| Số lượng khả dụng | Số lượng của đầu sách trừ số giao dịch mở của đầu sách đó |
| Quá hạn | Đã qua hạn trả mà người mượn chưa trả (BR-25) |
| Loại sách | Nhóm phân loại sách (ví dụ TIN, Giáo trình), do Thủ thư quản lý (UC-22) |
| Cột | Vị trí xếp sách trên kệ, thay cho trường "Vị trí" của các phiên bản trước; do Thủ thư quản lý (UC-23) |
| Đơn mượn/trả hộ | Giao dịch do Thủ thư tạo tại quầy thay cho thành viên (UC-18, UC-19) |
| Yêu cầu đổi ảnh | Đề nghị thay ảnh đại diện do người mượn gửi, chờ Thủ thư duyệt (UC-20, UC-21) |

> Biên bản dùng cả "giáo viên" và "giảng viên". Tài liệu thống nhất dùng **Giảng viên** (OQ-02).

---

## 2. Các bên liên quan và phân quyền

### 2.1. Stakeholders

| Vai trò | Trách nhiệm nghiệp vụ | Nguồn |
|---|---|---|
| Người mượn (HSSV, Cán bộ, Nhân viên, Giảng viên) | Đăng ký tài khoản, mượn/trả sách | [BB] |
| Thủ thư | Duyệt mượn/trả, quản lý sách, theo dõi quá hạn [BB]; đặt lại mật khẩu cho người mượn [YC] | [BB], [YC] |
| Phó hiệu trưởng | Duyệt thẻ thư viện (mở chức năng mượn/trả) | [BB] |
| Admin | Theo dõi người dùng, lịch sử hành động, phân quyền | [BB] |

### 2.2. Ma trận phân quyền

Ký hiệu: **T** Tạo, **X** Xem, **S** Sửa, **D** Xóa, **P** Phê duyệt, **–** Không có quyền. "(mình)" là chỉ dữ liệu của chính người đó.

| Chức năng | Người mượn | Thủ thư | PHT | Admin | Nguồn |
|---|---|---|---|---|---|
| Tự đăng ký tài khoản | T | – | – | – | [BB] |
| Duyệt/Từ chối tài khoản | – | – | P | – | [BB] |
| Danh sách thành viên | – | X | X, P | X | [BB], Admin [ĐX] |
| Danh mục sách | X | T, X, S, D | X | – | [BB] |
| Gửi yêu cầu mượn/trả | T (sau khi được duyệt) | – | – | – | [BB] |
| Duyệt yêu cầu mượn/trả | – | P | – | – | [BB] |
| Lịch sử mượn/trả | X (mình) | X | – | X | [BB]; Thủ thư [ĐX] |
| Dashboard | X | X | X | X | [BB] |
| Nhật ký hành động | – | – | – | X | [BB] |
| Tạo tài khoản nội bộ, gán vai trò | – | – | – | T, S | [ĐX] |
| Khóa tài khoản, đặt lại mật khẩu | – | – | – | S | [ĐX] |
| Đặt lại mật khẩu người mượn | – | S | – | S | Thủ thư [YC]; Admin [ĐX] |
| Loại sách, Cột (danh mục) | – | T, X, S, D | – | – | [YC] |
| Xuất/Nhập Excel danh sách sách (hoãn sang phiên bản sau, OQ-33) | – | X, T, S | – | – | [YC] |
| Xuất/Nhập Excel danh sách thành viên | – | X, T | – | – | [YC] |
| Tạo đơn mượn/trả hộ thành viên | – | T | – | – | [YC] |
| Đổi ảnh đại diện | T (mình) | P | – | – | [YC] |

---

## 3. Quy trình nghiệp vụ tổng thể

### 3.1. Hiện trạng (AS-IS)

Làm thẻ, mượn/trả và quản lý sách đều thủ công [BB]. Biên bản chưa mô tả chi tiết từng bước hiện tại; cần khảo sát thêm tại thư viện, nhất là dữ liệu sách và thẻ cũ cần chuyển đổi (OQ-17).

### 3.2. Quy trình tương lai (TO-BE)

```mermaid
flowchart TD
    A["Người mượn đăng ký tài khoản"] --> B{"PHT duyệt?"}
    B -- "Từ chối kèm lý do" --> A2["Sửa hồ sơ và gửi lại (đề xuất)"]
    A2 --> B
    B -- "Duyệt" --> C["Mở chức năng mượn trả"]
    C --> D["Gửi yêu cầu mượn"]
    D --> E{"Thủ thư duyệt?"}
    E -- "Từ chối kèm lý do" --> C
    E -- "Duyệt" --> F["Đang mượn (hạn 7 ngày)"]
    F --> G["Gửi yêu cầu trả"]
    G --> H{"Thủ thư xác nhận đã nhận sách?"}
    H -- "Từ chối kèm lý do" --> F
    H -- "Duyệt" --> I["Đã trả, cập nhật tồn kho"]
```

---

## 4. Yêu cầu nghiệp vụ

Ưu tiên theo MoSCoW: **M** bắt buộc, **S** nên có, **C** có thể có.

| Mã | Yêu cầu | Ưu tiên | Nguồn |
|---|---|---|---|
| BRQ-01 | Người mượn tự đăng ký tài khoản trực tuyến, thông tin thay đổi theo vai trò | M | [BB] |
| BRQ-02 | Đăng nhập bằng số điện thoại và mật khẩu cho mọi vai trò | M | [BB], đổi theo quyết định 04/12/2026 [YC] |
| BRQ-03 | PHT duyệt hoặc từ chối (kèm lý do) tài khoản; hệ thống thông báo kết quả | M | [BB] |
| BRQ-04 | Người mượn tìm sách theo tên và xem tình trạng | M | [BB] |
| BRQ-05 | Người mượn gửi yêu cầu mượn sách để Thủ thư duyệt | M | [BB] |
| BRQ-06 | Người mượn gửi yêu cầu trả sách để Thủ thư duyệt | M | [BB] |
| BRQ-07 | Thủ thư duyệt hoặc từ chối (kèm lý do) yêu cầu mượn/trả | M | [BB] |
| BRQ-08 | Thủ thư thêm, sửa, xóa sách; PHT chỉ xem | M | [BB] |
| BRQ-09 | Cảnh báo/tách riêng sách trả trễ để Thủ thư theo dõi | M | [BB] |
| BRQ-10 | Mỗi vai trò có Dashboard riêng | M | [BB] |
| BRQ-11 | Người mượn xem lịch sử mượn/trả | M | [BB] |
| BRQ-12 | Thủ thư xem danh sách thành viên | S | [BB] |
| BRQ-13 | Admin xem tổng số người dùng và lịch sử hành động | S | [BB] |
| BRQ-14 | Admin phân quyền, tạo tài khoản nội bộ, đặt lại mật khẩu | M | Trang phân quyền [BB]; chi tiết [ĐX] |
| BRQ-15 | Đổi mật khẩu, đăng xuất, sửa hồ sơ bị từ chối | M | [ĐX] |
| BRQ-16 | Thủ thư đặt lại mật khẩu mới cho người mượn quên mật khẩu, thực hiện từ danh sách thành viên | M | [YC] |
| BRQ-17 | Thủ thư xuất và nhập file Excel cho Quản lý sách (hoãn sang phiên bản sau, OQ-33) | Hoãn | [YC] |
| BRQ-18 | Thủ thư xuất và nhập file Excel cho Quản lý danh sách thành viên | M | [YC] |
| BRQ-19 | Thủ thư tạo đơn mượn sách cho thành viên | M | [YC] |
| BRQ-20 | Thủ thư tạo đơn trả sách cho thành viên | M | [YC] |
| BRQ-21 | Người mượn sửa ảnh đại diện; nếu thay ảnh thì Thủ thư phải duyệt trước khi lưu | M | [YC] |
| BRQ-22 | Thủ thư quản lý (thêm, sửa, xóa, xem) danh mục Cột và Loại sách | M | [YC] |
| BRQ-23 | Bảng Quản lý sách gồm các cột: STT, Cột, Mã sách, Tên sách, Loại sách, Số lượng, Ghi chú | M | [YC] |
| BRQ-24 | Danh mục sách ban đầu được nạp một lần từ tệp chuẩn hóa (mục 9.6); Thủ thư đối chiếu sau khi nạp | M | [YC] |

---

## 5. Use Case và luồng xử lý

### 5.1. Sơ đồ Use Case tổng quát

```mermaid
flowchart LR
    NM(["Người mượn"])
    TT(["Thủ thư"])
    PHT(["Phó hiệu trưởng"])
    AD(["Admin"])

    subgraph SYS["Hệ thống C-Libary"]
        U01(["UC-01 Đăng ký tài khoản"])
        U02(["UC-02 Đăng nhập, quản lý phiên"])
        U03(["UC-03 Duyệt tài khoản"])
        U04(["UC-04 Tra cứu sách"])
        U05(["UC-05 Yêu cầu mượn"])
        U06(["UC-06 Yêu cầu trả"])
        U07(["UC-07 Duyệt mượn"])
        U08(["UC-08 Duyệt trả"])
        U09(["UC-09 Quản lý sách"])
        U10(["UC-10 Theo dõi quá hạn"])
        U11(["UC-11 Dashboard"])
        U12(["UC-12 Lịch sử mượn trả"])
        U13(["UC-13 Danh sách thành viên"])
        U14(["UC-14 Thông báo"])
        U15(["UC-15 Nhật ký hành động"])
        U16(["UC-16 Quản trị tài khoản"])
        U17(["UC-17 Quên mật khẩu"])
        U18(["UC-18 Tạo đơn mượn hộ"])
        U19(["UC-19 Tạo đơn trả hộ"])
        U20(["UC-20 Đổi ảnh đại diện"])
        U21(["UC-21 Duyệt đổi ảnh"])
        U22(["UC-22 Danh mục Loại sách"])
        U23(["UC-23 Danh mục Cột"])
        U24(["UC-24 Xuất nhập Excel sách - hoãn"])
        U25(["UC-25 Xuất nhập Excel thành viên"])
    end

    NM --- U01 & U02 & U04 & U05 & U06 & U11 & U12 & U14
    TT --- U02 & U07 & U08 & U09 & U10 & U11 & U12 & U13 & U14
    PHT --- U02 & U03 & U04 & U11 & U13 & U14
    AD --- U02 & U11 & U15 & U16
    NM --- U17 & U20
    TT --- U17 & U18 & U19 & U21 & U22 & U23 & U24 & U25
```

### 5.2. Danh sách Use Case

| Mã | Tên | Tác nhân chính | BRQ |
|---|---|---|---|
| UC-01 | Đăng ký tài khoản | Người mượn | 01 |
| UC-02 | Đăng nhập, đăng xuất, đổi mật khẩu | Tất cả | 02, 15 |
| UC-03 | Duyệt tài khoản | PHT | 03 |
| UC-04 | Tra cứu sách | Người mượn, PHT | 04 |
| UC-05 | Gửi yêu cầu mượn sách | Người mượn | 05 |
| UC-06 | Gửi yêu cầu trả sách | Người mượn | 06 |
| UC-07 | Duyệt yêu cầu mượn | Thủ thư | 07 |
| UC-08 | Duyệt yêu cầu trả | Thủ thư | 07 |
| UC-09 | Quản lý sách | Thủ thư | 08, 23 |
| UC-10 | Theo dõi sách quá hạn | Thủ thư | 09 |
| UC-11 | Xem Dashboard | Tất cả | 10 |
| UC-12 | Xem lịch sử mượn trả | Người mượn, Thủ thư | 11 |
| UC-13 | Xem danh sách thành viên | Thủ thư, PHT | 12 |
| UC-14 | Xem thông báo | Người mượn, Thủ thư, PHT | 03, 05, 06 |
| UC-15 | Xem nhật ký hành động | Admin | 13 |
| UC-16 | Quản trị tài khoản và phân quyền | Admin | 14 |
| UC-17 | Quên mật khẩu – Thủ thư đặt lại mật khẩu | Thủ thư | 16 |
| UC-18 | Tạo đơn mượn cho thành viên | Thủ thư | 19 |
| UC-19 | Tạo đơn trả cho thành viên | Thủ thư | 20 |
| UC-20 | Đổi ảnh đại diện | Người mượn | 21 |
| UC-21 | Duyệt đổi ảnh đại diện | Thủ thư | 21 |
| UC-22 | Quản lý danh mục Loại sách | Thủ thư | 22 |
| UC-23 | Quản lý danh mục Cột | Thủ thư | 22 |
| UC-24 | Xuất/Nhập Excel danh sách sách (hoãn, OQ-33) | Thủ thư | 17 |
| UC-25 | Xuất/Nhập Excel danh sách thành viên | Thủ thư | 18 |

### 5.3. Đặc tả chi tiết

#### UC-01 – Đăng ký tài khoản

| Mục | Nội dung |
|---|---|
| Tác nhân | HSSV, Cán bộ, Nhân viên, Giảng viên |
| Mục tiêu | Tạo tài khoản và gửi hồ sơ xin mở chức năng mượn/trả |
| Tiền điều kiện | Chưa có tài khoản với số điện thoại này |
| Kích hoạt | Chọn "Đăng ký tài khoản" |
| Hậu điều kiện | Tài khoản ở trạng thái **Chờ duyệt**; chức năng mượn/trả bị khóa |
| Quy tắc | BR-01 → BR-07, BR-10 |
| Màn hình | SCR-02 |

**Luồng chính**

1. Người dùng vào website, chọn **Đăng ký tài khoản**.
2. Nhập Họ và tên, Số điện thoại, Mật khẩu, Xác nhận mật khẩu [ĐX].
3. Chọn Vai trò.
4. Hệ thống hiển thị trường theo vai trò:
   - HSSV: Lớp, Năm sinh, Số CCCD (bắt buộc), Ảnh.
   - Cán bộ/Nhân viên/Giảng viên: Khoa, Ảnh; Số CCCD tùy chọn (OQ-01).
5. Người dùng đồng ý nội dung xử lý dữ liệu cá nhân [ĐX].
6. Bấm **Xác nhận**.
7. Hệ thống kiểm tra dữ liệu, tạo tài khoản trạng thái Chờ duyệt.
8. Hệ thống báo tạo thành công, nêu rõ chức năng mượn/trả đang chờ PHT duyệt, gửi thông báo cho PHT [ĐX].

**Luồng thay thế**

- A1 – Đổi vai trò khi đang nhập: hệ thống đổi các trường riêng, giữ các trường chung.

**Luồng ngoại lệ**

- E1 – Thiếu hoặc sai định dạng: báo lỗi tại từng trường, không tạo tài khoản.
- E2 – Số điện thoại hoặc số CCCD đã tồn tại: báo "Số điện thoại đã được đăng ký" hoặc "Số CCCD đã được đăng ký", gợi ý đăng nhập.
- E3 – Ảnh sai định dạng hoặc quá dung lượng: yêu cầu chọn ảnh khác.
- E4 – Lỗi hệ thống: giữ dữ liệu đã nhập (trừ mật khẩu), mời thử lại.

```mermaid
flowchart TD
    S(["Bắt đầu"]) --> A["Chọn Đăng ký tài khoản"]
    A --> B["Nhập thông tin chung, chọn vai trò"]
    B --> C{"Vai trò là HSSV?"}
    C -- "Có" --> D["Nhập Lớp, Năm sinh, CCCD, Ảnh"]
    C -- "Không" --> E["Chọn Khoa, tải Ảnh (CCCD tùy chọn)"]
    D --> F["Bấm Xác nhận"]
    E --> F
    F --> G{"Dữ liệu hợp lệ, SĐT và CCCD chưa tồn tại?"}
    G -- "Không" --> H["Hiển thị lỗi"] --> B
    G -- "Có" --> I["Tạo tài khoản trạng thái Chờ duyệt"]
    I --> J(["Kết thúc"])
```

#### UC-02 – Đăng nhập, đăng xuất, đổi mật khẩu

| Mục | Nội dung |
|---|---|
| Tác nhân | Tất cả vai trò |
| Tiền điều kiện | Đã có tài khoản, không bị khóa đăng nhập |
| Hậu điều kiện | Vào Dashboard đúng vai trò |
| Quy tắc | BR-08, BR-09, BR-10, BR-37 |
| Màn hình | SCR-01, SCR-04 |

**Luồng chính** [BB]

1. Nhập số điện thoại và mật khẩu, bấm **Đăng nhập**.
2. Hệ thống xác thực.
3. Hệ thống chuyển đến Dashboard theo vai trò.

**Luồng thay thế**

- A1 – Tài khoản Chờ duyệt/Bị từ chối: vẫn đăng nhập được, xem được trạng thái và danh mục sách; nút mượn/trả bị khóa.
- A2 – Đổi mật khẩu [ĐX]: nhập mật khẩu cũ, mật khẩu mới, xác nhận.
- A3 – Đăng xuất [ĐX]: kết thúc phiên, về trang Đăng nhập.
- A4 – Quên mật khẩu: người mượn liên hệ Thủ thư (UC-17) [YC]; tài khoản nội bộ liên hệ Admin (UC-16) [ĐX].
- A5 – Đăng nhập bằng mật khẩu tạm [ĐX]: bắt buộc đổi mật khẩu trước khi dùng chức năng khác (BR-41).

**Luồng ngoại lệ**

- E1 – Sai số điện thoại hoặc mật khẩu: báo lỗi chung, không tiết lộ trường nào sai.
- E2 – Sai quá số lần cho phép: khóa tạm 15 phút [ĐX].
- E3 – Tài khoản bị Admin khóa: từ chối đăng nhập, hướng dẫn liên hệ [ĐX].

#### UC-03 – Duyệt tài khoản

| Mục | Nội dung |
|---|---|
| Tác nhân | Phó hiệu trưởng |
| Tiền điều kiện | PHT đã đăng nhập; có tài khoản Chờ duyệt |
| Hậu điều kiện | Tài khoản **Đã duyệt** hoặc **Bị từ chối**; người đăng ký nhận thông báo; ghi nhật ký |
| Quy tắc | BR-11 → BR-14, BR-35, BR-36 |
| Màn hình | SCR-31 |

**Luồng chính – Duyệt** [BB]

1. PHT vào **Danh sách duyệt tài khoản**.
2. Chọn một hồ sơ, xem thông tin và ảnh.
3. Bấm **Duyệt**, xác nhận.
4. Hệ thống chuyển trạng thái Đã duyệt, mở chức năng mượn/trả.
5. Hệ thống gửi thông báo đến tài khoản, ghi nhật ký.

**Luồng thay thế – Từ chối** [BB]

- 3a. PHT bấm **Từ chối**, nhập lý do tối thiểu 10 ký tự.
- 4a. Hệ thống chuyển trạng thái Bị từ chối.
- 5a. Gửi thông báo kèm lý do, ghi nhật ký.
- 6a. Người đăng ký sửa hồ sơ và gửi lại; trạng thái về Chờ duyệt [ĐX, OQ-08].

**Luồng ngoại lệ**

- E1 – Lý do trống hoặc dưới 10 ký tự: không cho xác nhận.
- E2 – Hồ sơ đã được xử lý ở phiên khác: báo và tải lại danh sách.

```mermaid
sequenceDiagram
    actor NM as Người đăng ký
    participant HT as Hệ thống
    actor PHT as Phó hiệu trưởng
    NM->>HT: Gửi hồ sơ đăng ký
    HT-->>PHT: Thông báo có hồ sơ chờ duyệt
    PHT->>HT: Mở và xem hồ sơ
    alt Duyệt
        PHT->>HT: Bấm Duyệt
        HT->>HT: Trạng thái Đã duyệt, mở mượn trả
        HT-->>NM: Thông báo đã được duyệt
    else Từ chối
        PHT->>HT: Từ chối kèm lý do từ 10 ký tự
        HT->>HT: Trạng thái Bị từ chối
        HT-->>NM: Thông báo kèm lý do
    end
```

#### UC-04 – Tra cứu sách

| Mục | Nội dung |
|---|---|
| Tác nhân | Người mượn, PHT (chỉ xem) |
| Tiền điều kiện | Đã đăng nhập |
| Hậu điều kiện | Không thay đổi dữ liệu |
| Quy tắc | BR-18 |
| Màn hình | SCR-11, SCR-32 |

**Luồng chính**

1. Vào trang **Sách tại thư viện**.
2. Nhập tên sách [BB].
3. Hệ thống tìm trong CSDL và hiển thị kết quả: mã sách, tên, loại, cột, số lượng khả dụng.
4. Người dùng chọn sách.

**Luồng thay thế:** A1 – Không nhập từ khóa: hiển thị toàn bộ, có phân trang. A2 – Lọc theo loại sách [ĐX].

**Ngoại lệ:** E1 – Không có kết quả: hiển thị "Không tìm thấy sách phù hợp".

#### UC-05 – Gửi yêu cầu mượn sách

| Mục | Nội dung |
|---|---|
| Tác nhân | Người mượn |
| Tiền điều kiện | Tài khoản Đã duyệt; sách còn khả dụng; chưa đạt giới hạn mượn |
| Hậu điều kiện | Giao dịch **Chờ duyệt mượn**; một bản sách được giữ chỗ; Thủ thư nhận thông báo; tự hủy nếu quá 2 ngày làm việc chưa được duyệt (BR-67) |
| Quy tắc | BR-10, BR-15 → BR-22 |
| Màn hình | SCR-11, SCR-12 |

**Luồng chính** [BB]

1. Đăng nhập, vào trang Sách tại thư viện.
2. Nhập tên sách, chọn sách (UC-04).
3. Bấm **Mượn**.
4. Hệ thống kiểm tra điều kiện.
5. Hệ thống hiển thị phiếu: Họ và tên, Lớp hoặc Khoa, Số điện thoại, Mã sách, Tên sách, Cột, Ngày gửi yêu cầu (ngày hiện tại), Thời gian trả dự kiến (ngày gửi + 7 ngày; chính thức tính từ ngày Thủ thư duyệt, BR-17). Các trường chỉ đọc [ĐX].
6. Người mượn bấm **Xác nhận**.
7. Hệ thống kiểm tra lại, tạo giao dịch Chờ duyệt mượn, gửi thông báo đến Thủ thư.

Mỗi yêu cầu gồm **một quyển**; mượn 2 quyển thì gửi 2 yêu cầu [ĐX].

**Luồng thay thế**

- A1 – Bấm Hủy ở phiếu: không tạo giao dịch.
- A2 – Hủy yêu cầu đang chờ duyệt: trạng thái Đã hủy, trả lại số khả dụng [ĐX].

**Luồng ngoại lệ**

- E1 – Tài khoản chưa được duyệt: nút Mượn bị khóa, hiển thị lý do.
- E2 – Đã giữ đủ 2 quyển: "Bạn đã đạt giới hạn 2 quyển".
- E3 – Hết sách (kể cả vừa bị người khác giữ ở bước 7): "Sách đã hết".
- E4 – Đang có sách quá hạn: chặn mượn [ĐX, OQ-06].
- E5 – Đã có giao dịch mở với cùng đầu sách: chặn [ĐX].

```mermaid
flowchart TD
    A["Chọn sách, bấm Mượn"] --> B{"Tài khoản Đã duyệt?"}
    B -- "Không" --> X["Thông báo và dừng"]
    B -- "Có" --> C{"Có sách quá hạn?"}
    C -- "Có" --> X
    C -- "Không" --> D{"Đang giữ dưới 2 quyển và chưa giữ đầu sách này?"}
    D -- "Không" --> X
    D -- "Có" --> E{"Còn khả dụng?"}
    E -- "Không" --> X
    E -- "Có" --> F["Hiển thị phiếu mượn"]
    F --> G{"Xác nhận?"}
    G -- "Không" --> H["Đóng phiếu"]
    G -- "Có" --> I{"Kiểm tra lại điều kiện"}
    I -- "Không đạt" --> X
    I -- "Đạt" --> J["Tạo Chờ duyệt mượn, giữ chỗ, báo Thủ thư"]
```

#### UC-06 – Gửi yêu cầu trả sách

| Mục | Nội dung |
|---|---|
| Tác nhân | Người mượn |
| Tiền điều kiện | Có giao dịch **Đang mượn** |
| Hậu điều kiện | Giao dịch **Chờ duyệt trả**; Thủ thư nhận thông báo |
| Quy tắc | BR-23, BR-25 |
| Màn hình | SCR-12 |

**Luồng chính** [BB]

1. Đăng nhập, chọn chức năng **Trả sách**.
2. Xem danh sách đang mượn.
3. Chọn **một dòng**, bấm **Trả sách**.
4. Hệ thống hiển thị: Họ và tên, Lớp hoặc Khoa, Số điện thoại, Mã sách, Tên sách, Cột, Thời gian mượn (ngày mượn gốc), Thời gian trả (hạn trả) và Ngày yêu cầu trả [ĐX, OQ-04].
5. Bấm **Xác nhận**.
6. Hệ thống chuyển Chờ duyệt trả, gửi thông báo đến Thủ thư.
7. Người mượn mang sách đến thư viện để Thủ thư đối chiếu [ĐX, OQ-05].

**Ngoại lệ:** E1 – Giao dịch đã gửi yêu cầu trả: nút bị khóa. E2 – Không có sách đang mượn: hiển thị trạng thái rỗng.

#### UC-07 – Duyệt yêu cầu mượn

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Tiền điều kiện | Có giao dịch Chờ duyệt mượn |
| Hậu điều kiện | **Đang mượn** hoặc **Từ chối mượn**; thông báo người mượn [ĐX]; ghi nhật ký |
| Quy tắc | BR-12, BR-19, BR-20, BR-35, BR-36 |
| Màn hình | SCR-22 |

**Luồng chính** [BB]

1. Đăng nhập, vào **Danh sách mượn trả sách**.
2. Chọn đối tượng, đọc thông tin.
3. Bấm **Xác nhận** để phê duyệt.
4. Hệ thống chuyển Đang mượn, ghi Ngày mượn là ngày duyệt, tính Hạn trả (BR-17), ghi nhật ký, thông báo người mượn kèm hạn trả.

**Luồng thay thế – Từ chối:** nhập lý do ≥ 10 ký tự → trạng thái Từ chối mượn → trả lại số khả dụng → thông báo kèm lý do.

**Ngoại lệ:** E1 – Lý do không đạt: không cho gửi. E2 – Người mượn vừa hủy hoặc yêu cầu đã xử lý: báo và tải lại. E3 – Tài khoản người mượn đã bị khóa: chỉ cho Từ chối [ĐX].

#### UC-08 – Duyệt yêu cầu trả

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Tiền điều kiện | Có giao dịch Chờ duyệt trả; Thủ thư kiểm tra sách thực tế |
| Hậu điều kiện | **Đã trả** (tăng số khả dụng) hoặc quay về **Đang mượn** |
| Quy tắc | BR-12, BR-23 → BR-25, BR-35, BR-36 |
| Màn hình | SCR-22 |

**Luồng chính**

1. Mở tab **Chờ duyệt trả**, chọn yêu cầu, đọc thông tin.
2. Đối chiếu sách thực tế.
3. Bấm **Xác nhận**.
4. Hệ thống chuyển Đã trả, ghi ngày trả, đánh dấu trả trễ nếu có, cập nhật số khả dụng, ghi nhật ký, thông báo người mượn [ĐX].

**Luồng thay thế – Từ chối:** nhập lý do ≥ 10 ký tự → giao dịch về Đang mượn (quá hạn được tính lại) → thông báo kèm lý do.

```mermaid
sequenceDiagram
    actor NM as Người mượn
    participant HT as Hệ thống
    actor TT as Thủ thư
    NM->>HT: Xác nhận yêu cầu mượn
    HT-->>TT: Thông báo chờ duyệt mượn
    alt Duyệt mượn
        TT->>HT: Xác nhận
        HT-->>NM: Đã duyệt, kèm hạn trả
        NM->>HT: Gửi yêu cầu trả
        HT-->>TT: Thông báo chờ duyệt trả
        alt Đã nhận sách
            TT->>HT: Xác nhận
            HT-->>NM: Trả sách thành công
        else Chưa nhận hoặc có vấn đề
            TT->>HT: Từ chối kèm lý do
            HT-->>NM: Thông báo, vẫn Đang mượn
        end
    else Từ chối mượn
        TT->>HT: Từ chối kèm lý do
        HT-->>NM: Thông báo lý do
    end
```

#### UC-09 – Quản lý sách

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Tiền điều kiện | Đăng nhập vai trò Thủ thư |
| Hậu điều kiện | Danh mục sách được cập nhật; ghi nhật ký [ĐX] |
| Quy tắc | BR-28 → BR-32, BR-44 → BR-49 |
| Màn hình | SCR-21 |

**Luồng chính – Thêm** [BB]

1. Vào trang **Quản lý sách**, xem danh sách.
2. Bấm **Thêm sách**.
3. Nhập Cột, Mã sách, Tên sách, Loại sách, Số lượng và Ghi chú (tùy chọn) [YC].
4. Bấm Lưu. Hệ thống kiểm tra, lưu và hiển thị trong danh sách.

**Luồng thay thế**

- A1 – Sửa: chọn sách, bấm Sửa; biểu mẫu giống Thêm, có sẵn dữ liệu; Lưu.
- A2 – Xóa: bấm Xóa → hộp thoại cảnh báo xóa vĩnh viễn, không khôi phục được → **Xác nhận** → xóa khỏi CSDL.
- A3 – Bấm Hủy ở hộp thoại: không xóa.

**Ngoại lệ**

- E1 – Thiếu trường hoặc số lượng không hợp lệ: báo lỗi.
- E2 – Số lượng mới nhỏ hơn số giao dịch mở: chặn [ĐX].
- E3 – Xóa sách còn giao dịch mở: chặn, nêu số giao dịch liên quan [ĐX].
- E4 – Mã sách đã tồn tại: báo lỗi, không lưu (BR-44) [ĐX].
- E5 – Loại sách hoặc Cột chưa có trong danh mục: chọn từ danh mục hoặc thêm mới tại UC-22, UC-23.

```mermaid
flowchart TD
    A["Trang Quản lý sách"] --> B{"Chọn chức năng"}
    B -- "Thêm hoặc Sửa" --> C["Nhập biểu mẫu"] --> D{"Hợp lệ?"}
    D -- "Không" --> C
    D -- "Có" --> E["Lưu và cập nhật danh sách"]
    B -- "Xóa" --> F{"Còn giao dịch mở?"}
    F -- "Có" --> G["Chặn xóa"]
    F -- "Không" --> H["Hộp thoại cảnh báo xóa vĩnh viễn"]
    H -- "Hủy" --> A
    H -- "Xác nhận" --> I["Xóa khỏi CSDL"]
```

#### UC-10 – Theo dõi sách quá hạn

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Quy tắc | BR-25, BR-26 |
| Màn hình | SCR-20, SCR-22 |

**Luồng chính**

1. Hệ thống tự xác định giao dịch quá hạn theo ngày hiện tại.
2. Dashboard Thủ thư hiển thị cảnh báo số lượt quá hạn [BB].
3. Thủ thư mở tab **Quá hạn**: họ tên, lớp/khoa, SĐT, tên sách, hạn trả, số ngày trễ; sắp xếp trễ nhiều nhất trước [ĐX].
4. Thủ thư liên hệ người mượn ngoài hệ thống.
5. Người mượn quá hạn thấy cảnh báo trên Dashboard của mình và nhận thông báo [ĐX].

#### UC-11 – Xem Dashboard

Người dùng đăng nhập và thấy Dashboard đúng vai trò. Chỉ số và công thức nêu tại SCR-10, SCR-20, SCR-30, SCR-40. Khi chưa có dữ liệu, hiển thị 0.

#### UC-12 – Xem lịch sử mượn trả

1. Người mượn vào trang **Lịch sử**.
2. Hệ thống hiển thị giao dịch của chính họ, mới nhất trước.
3. Lọc theo trạng thái, khoảng ngày; xem chi tiết và lý do từ chối [ĐX].

Thủ thư xem lịch sử toàn hệ thống tại tab **Lịch sử** của SCR-22 [ĐX].

#### UC-13 – Xem danh sách thành viên

1. Thủ thư hoặc PHT mở trang Thành viên.
2. Tìm theo tên, lọc theo vai trò và trạng thái [ĐX].
3. Xem chi tiết.

Thủ thư không có nút Duyệt/Từ chối tài khoản [BB] và không sửa trực tiếp hồ sơ thành viên. Các thao tác Thủ thư được làm từ danh sách này [YC]: **Đặt lại mật khẩu** (UC-17), **Tạo đơn mượn/trả** (UC-18, UC-19), **Xuất/Nhập Excel** (UC-25). Duyệt đổi ảnh đại diện làm tại UC-21.

#### UC-14 – Xem thông báo

1. Biểu tượng chuông hiển thị số thông báo chưa đọc.
2. Bấm để xem danh sách; chọn thông báo để mở màn hình liên quan và đánh dấu đã đọc [ĐX].

Danh mục sự kiện tại mục 9.3.

#### UC-15 – Xem nhật ký hành động

1. Admin mở Dashboard.
2. Xem tổng số người dùng và lịch sử hành động: mượn/trả, duyệt mượn/trả, duyệt tài khoản [BB].
3. Lọc theo loại hành động, người thực hiện, thời gian [ĐX]. Nhật ký chỉ đọc.

#### UC-16 – Quản trị tài khoản và phân quyền [ĐX trừ trang Phân quyền]

1. Admin mở trang **Phân quyền**.
2. Tạo tài khoản Thủ thư, PHT, Admin (các vai trò này không tự đăng ký).
3. Gán/đổi vai trò nội bộ; khóa/mở khóa; đặt lại mật khẩu tạm (bắt buộc đổi khi đăng nhập lần đầu).
4. Hệ thống ghi nhật ký.

**Ngoại lệ:** không cho khóa hoặc hạ quyền tài khoản Admin cuối cùng.

**Luồng thay thế – Khai báo ngày nghỉ [ĐX, OQ-04]:** Admin mở mục **Lịch nghỉ** ở trang Phân quyền, thêm hoặc xóa ngày nghỉ lễ (ngày, ghi chú); Thứ Bảy và Chủ nhật mặc định là ngày nghỉ. Hệ thống ghi nhật ký (BR-66).

#### UC-17 – Quên mật khẩu: Thủ thư đặt lại mật khẩu cho người mượn

| Mục | Nội dung |
|---|---|
| Tác nhân chính | Thủ thư |
| Tác nhân phụ | Người mượn (HSSV, Cán bộ, Nhân viên, Giảng viên) |
| Mục tiêu | Giúp người mượn quên mật khẩu đăng nhập lại được |
| Kích hoạt | Người mượn báo quên mật khẩu với Thủ thư |
| Tiền điều kiện | Thủ thư đã đăng nhập; người mượn đã có tài khoản và tài khoản không bị khóa |
| Hậu điều kiện | Mật khẩu cũ hết hiệu lực; tài khoản dùng mật khẩu tạm và phải đổi khi đăng nhập; ghi nhật ký |
| Quy tắc | BR-06, BR-38 → BR-43 |
| Màn hình | SCR-01, SCR-23, SCR-23a, SCR-04 |

**Luồng chính** (bước 1–3 và 6 theo [YC], chi tiết còn lại là [ĐX])

1. Người mượn đến thư viện, báo quên mật khẩu.
2. Thủ thư vào **Danh sách thành viên**, tìm theo họ tên hoặc số điện thoại.
3. Thủ thư chọn người mượn, bấm **Đặt lại mật khẩu**.
4. Hệ thống hiển thị thông tin đối chiếu: ảnh đã được duyệt (BR-58), họ tên, vai trò, lớp hoặc khoa, số điện thoại, 4 số cuối CCCD (nếu có).
5. Thủ thư đối chiếu với giấy tờ của người mượn và tích **Đã xác minh danh tính**.
6. Thủ thư nhập mật khẩu mới và xác nhận mật khẩu, bấm **Đặt lại**.
7. Hệ thống kiểm tra, lưu mật khẩu mới (dạng băm), đánh dấu bắt buộc đổi, kết thúc các phiên đang đăng nhập, gỡ khóa tạm do nhập sai (nếu có) và ghi nhật ký.
8. Hệ thống báo thành công; Thủ thư cung cấp mật khẩu tạm trực tiếp cho người mượn.
9. Người mượn đăng nhập bằng số điện thoại và mật khẩu tạm.
10. Hệ thống yêu cầu đặt mật khẩu mới; đổi xong thì vào Dashboard.

**Luồng thay thế**

- A1 – Thủ thư bấm Hủy: không thay đổi dữ liệu.

**Luồng ngoại lệ**

- E1 – Không tìm thấy tài khoản: Thủ thư kiểm tra lại thông tin; nếu chưa đăng ký thì hướng dẫn đăng ký (UC-01).
- E2 – Không xác minh được danh tính: Thủ thư không thực hiện đặt lại.
- E3 – Mật khẩu không đạt BR-06 hoặc xác nhận không khớp: báo lỗi, không lưu.
- E4 – Tài khoản đang bị khóa: nút Đặt lại mật khẩu bị vô hiệu, hướng dẫn liên hệ Admin.
- E5 – Lỗi hệ thống: giữ nguyên mật khẩu cũ, báo thử lại.

```mermaid
sequenceDiagram
    actor NM as Người mượn
    actor TT as Thủ thư
    participant HT as Hệ thống
    NM->>TT: Báo quên mật khẩu
    TT->>HT: Tìm trong danh sách thành viên
    HT-->>TT: Thông tin đối chiếu
    TT->>NM: Kiểm tra giấy tờ
    alt Xác minh đúng
        TT->>HT: Nhập mật khẩu mới và bấm Đặt lại
        HT->>HT: Lưu mật khẩu tạm và ghi nhật ký
        HT-->>TT: Đặt lại thành công
        TT-->>NM: Cung cấp mật khẩu tạm
        NM->>HT: Đăng nhập bằng mật khẩu tạm
        HT-->>NM: Yêu cầu đổi mật khẩu
        NM->>HT: Đặt mật khẩu mới
        HT-->>NM: Vào Dashboard
    else Không xác minh được
        TT-->>NM: Từ chối đặt lại
    end
```

#### UC-18 – Tạo đơn mượn cho thành viên [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Mục tiêu | Ghi nhận việc mượn sách trực tiếp tại quầy thay cho thành viên |
| Tiền điều kiện | Thủ thư đã đăng nhập; thành viên có tài khoản **Đã duyệt**, không Bị khóa |
| Hậu điều kiện | Giao dịch ở trạng thái **Đang mượn** ngay (không qua bước chờ duyệt); số khả dụng giảm; thành viên nhận TB-10; ghi nhật ký |
| Quy tắc | BR-15 → BR-18, BR-21, BR-35, BR-50, BR-51, BR-53 |
| Màn hình | SCR-27, SCR-23 |

**Luồng chính**

1. Thủ thư vào **Tạo đơn mượn/trả** (SCR-27), hoặc bấm **Tạo đơn** trên dòng thành viên ở SCR-23 (khi đó bỏ qua bước 2).
2. Tìm thành viên theo họ tên, số điện thoại hoặc số CCCD, chọn một người.
3. Hệ thống hiển thị thành viên: ảnh đã duyệt, vai trò, lớp hoặc khoa, số điện thoại, số sách đang giữ (x/2), cảnh báo quá hạn nếu có.
4. Thủ thư chọn tab **Tạo đơn mượn**, tìm sách theo mã sách hoặc tên sách, thêm vào đơn. Một đơn thêm được tối đa số quyển thành viên còn được mượn.
5. Hệ thống hiển thị phiếu mượn: thông tin thành viên; từng sách gồm Mã sách, Tên sách, Cột; Ngày tạo đơn (ngày hiện tại, không sửa được); Hạn trả = ngày tạo + 7 ngày, dời theo ngày nghỉ (BR-17, BR-66). Đơn do Thủ thư tạo có hiệu lực ngay nên ngày mượn là ngày tạo.
6. Thủ thư bấm **Xác nhận**.
7. Hệ thống kiểm tra lại điều kiện, tạo mỗi sách thành một giao dịch **Đang mượn** với nguồn tạo là Thủ thư, gửi TB-10 cho thành viên, ghi nhật ký.
8. Thủ thư trao sách cho thành viên.

**Luồng thay thế**

- A1 – Bỏ một sách khỏi đơn trước khi xác nhận.
- A2 – Bấm Hủy ở phiếu: không tạo giao dịch.

**Luồng ngoại lệ**

- E1 – Thành viên chưa được duyệt hoặc Bị khóa: không tạo được, nêu lý do.
- E2 – Thành viên đã giữ đủ 2 quyển, hoặc thêm vượt số quyển còn được mượn: chặn (BR-15).
- E3 – Sách hết, kể cả vừa bị người khác giữ ở bước 7: báo "Sách đã hết", các sách còn lại trong đơn không bị ghi (OQ-21 xác định có ghi từng phần hay không).
- E4 – Thành viên đang có sách quá hạn: chặn mượn thêm (BR-21, OQ-06).
- E5 – Thành viên đã giữ đầu sách này: chặn (BR-16).

```mermaid
flowchart TD
    A["Chọn thành viên"] --> B{"Đã duyệt và không bị khóa?"}
    B -- "Không" --> X["Thông báo lý do, dừng"]
    B -- "Có" --> C{"Chọn tab"}
    C -- "Tạo đơn mượn" --> D["Thêm sách vào đơn"] --> E{"Đạt điều kiện mượn?"}
    E -- "Không" --> X2["Chặn kèm lý do"]
    E -- "Có" --> F["Xác nhận: giao dịch Đang mượn ngay"]
    C -- "Tạo đơn trả" --> G["Chọn giao dịch Đang mượn"] --> H["Đối chiếu sách thực tế"] --> I["Xác nhận: Đã trả, tăng khả dụng"]
```

#### UC-19 – Tạo đơn trả cho thành viên [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Mục tiêu | Ghi nhận việc trả sách trực tiếp tại quầy thay cho thành viên |
| Tiền điều kiện | Thủ thư đã đăng nhập; thành viên có giao dịch **Đang mượn** |
| Hậu điều kiện | Giao dịch **Đã trả** (không qua bước chờ duyệt); số khả dụng tăng; đánh dấu trả trễ nếu có; thành viên nhận TB-10; ghi nhật ký |
| Quy tắc | BR-25, BR-35, BR-52, BR-53 |
| Màn hình | SCR-27, SCR-23 |

**Luồng chính**

1. Thủ thư chọn thành viên như UC-18 (bước 1–3).
2. Chọn tab **Tạo đơn trả**; hệ thống liệt kê các sách thành viên đang mượn: Mã sách, Tên sách, Cột, Ngày mượn, Hạn trả, số ngày trễ nếu có.
3. Thủ thư chọn một hoặc nhiều dòng.
4. Hệ thống hiển thị phiếu trả: thông tin thành viên, từng sách, Thời gian mượn, Thời gian trả (hạn trả), Ngày trả (ngày hiện tại), số ngày trễ nếu có.
5. Thủ thư đối chiếu sách thực tế, bấm **Xác nhận**.
6. Hệ thống chuyển các giao dịch sang Đã trả, ghi ngày trả và cờ trễ, cộng lại số khả dụng, gửi TB-10, ghi nhật ký.

**Luồng thay thế:** A1 – Dòng đang **Chờ duyệt trả** (do thành viên đã gửi yêu cầu) không tạo đơn mới; hiển thị nút chuyển sang xử lý tại SCR-22 (UC-08).

**Luồng ngoại lệ:** E1 – Thành viên không có sách đang mượn: hiển thị trạng thái rỗng. E2 – Giao dịch vừa được xử lý ở phiên khác: báo và tải lại (BR-36).

#### UC-20 – Đổi ảnh đại diện [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Người mượn (HSSV, Cán bộ, Nhân viên, Giảng viên) |
| Mục tiêu | Thay ảnh đại diện của tài khoản; ảnh mới chỉ được lưu sau khi Thủ thư duyệt |
| Tiền điều kiện | Đã đăng nhập; tài khoản **Đã duyệt** |
| Hậu điều kiện | Có yêu cầu đổi ảnh ở trạng thái **Chờ duyệt ảnh**; ảnh cũ vẫn là ảnh đại diện chính thức; Thủ thư nhận TB-11 |
| Quy tắc | BR-07, BR-54 → BR-58 |
| Màn hình | SCR-04 |

**Luồng chính**

1. Người mượn vào **Hồ sơ cá nhân** (SCR-04), bấm **Đổi ảnh**.
2. Chọn tệp ảnh; hệ thống hiển thị xem trước.
3. Bấm **Gửi duyệt**.
4. Hệ thống kiểm tra tệp, tạo yêu cầu Chờ duyệt ảnh, gửi TB-11 đến Thủ thư.
5. SCR-04 hiển thị nhãn "Ảnh mới đang chờ Thủ thư duyệt", ảnh xem trước của ảnh mới và nút **Hủy yêu cầu**; ảnh đại diện chính thức vẫn là ảnh cũ.

**Luồng thay thế**

- A1 – Hủy yêu cầu đang chờ: trạng thái Đã hủy, giữ ảnh cũ.
- A2 – Chọn ảnh khác khi đang có yêu cầu chờ: yêu cầu cũ chuyển Đã hủy, tạo yêu cầu mới (BR-55).
- A3 – Sau khi Thủ thư xử lý, người mượn nhận TB-12; từ chối thì xem được lý do và gửi ảnh khác.

**Luồng ngoại lệ**

- E1 – Tệp không phải JPG/PNG hoặc quá 5 MB: báo lỗi, không tạo yêu cầu.
- E2 – Tài khoản Chờ duyệt hoặc Bị từ chối: ẩn nút Đổi ảnh; người dùng sửa ảnh trong luồng sửa hồ sơ (BR-14).

```mermaid
sequenceDiagram
    actor NM as Người mượn
    participant HT as Hệ thống
    actor TT as Thủ thư
    NM->>HT: Chọn ảnh mới, Gửi duyệt
    HT-->>TT: TB-11 có yêu cầu đổi ảnh
    Note over NM,HT: Ảnh cũ vẫn là ảnh chính thức
    TT->>HT: Xem ảnh hiện tại và ảnh mới
    alt Duyệt
        TT->>HT: Duyệt
        HT->>HT: Ảnh mới thay ảnh cũ
        HT-->>NM: TB-12 đã duyệt
    else Từ chối
        TT->>HT: Từ chối kèm lý do từ 10 ký tự
        HT-->>NM: TB-12 kèm lý do, giữ ảnh cũ
    end
```

#### UC-21 – Duyệt đổi ảnh đại diện [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Tiền điều kiện | Có yêu cầu Chờ duyệt ảnh |
| Hậu điều kiện | Yêu cầu **Đã duyệt** (ảnh mới thay ảnh cũ) hoặc **Bị từ chối** (giữ ảnh cũ); thành viên nhận TB-12; ghi nhật ký |
| Quy tắc | BR-12, BR-35, BR-36, BR-54, BR-57 |
| Màn hình | SCR-28, SCR-28a |

**Luồng chính**

1. Thủ thư vào **Duyệt ảnh đại diện** (SCR-28) hoặc mở từ TB-11.
2. Chọn một yêu cầu; hệ thống hiển thị cạnh nhau ảnh hiện tại và ảnh mới, kèm họ tên, vai trò, lớp hoặc khoa.
3. Thủ thư bấm **Duyệt**.
4. Hệ thống thay ảnh đại diện bằng ảnh mới, gửi TB-12, ghi nhật ký.

**Luồng thay thế – Từ chối:** bấm **Từ chối**, nhập lý do ≥ 10 ký tự → yêu cầu Bị từ chối, ảnh cũ giữ nguyên, gửi TB-12 kèm lý do.

**Luồng ngoại lệ:** E1 – Lý do không đạt: không cho gửi. E2 – Người mượn đã hủy hoặc thay yêu cầu: báo đã được xử lý và tải lại (POP-05, BR-36). E3 – Thành viên nhập từ Excel chưa có ảnh: cột "Ảnh hiện tại" ghi "Chưa có ảnh", duyệt thì ảnh mới là ảnh đầu tiên.

#### UC-22 – Quản lý danh mục Loại sách [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Tiền điều kiện | Đăng nhập vai trò Thủ thư |
| Hậu điều kiện | Danh mục Loại sách được cập nhật; ghi nhật ký |
| Quy tắc | BR-45 → BR-47, BR-49 |
| Màn hình | SCR-24 |

**Luồng chính – Thêm:** vào **Loại sách** (từ trang Quản lý sách) → xem danh sách (tên loại, số sách đang dùng) → **Thêm loại** → nhập Tên loại → Lưu.

**Luồng thay thế**

- A1 – Sửa: chọn loại, bấm Sửa, đổi Tên loại, Lưu; mọi sách thuộc loại này hiển thị tên mới.
- A2 – Xóa: bấm Xóa → hộp thoại xác nhận → Xác nhận.
- A3 – Tìm theo tên loại.

**Luồng ngoại lệ**

- E1 – Tên loại trống, quá dài hoặc trùng loại đã có (không phân biệt hoa thường và dấu): báo lỗi.
- E2 – Xóa loại đang có sách: chặn, nêu số sách; Thủ thư chuyển các sách sang loại khác trước (BR-47).

#### UC-23 – Quản lý danh mục Cột [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Tiền điều kiện | Đăng nhập vai trò Thủ thư |
| Hậu điều kiện | Danh mục Cột được cập nhật; ghi nhật ký |
| Quy tắc | BR-45 → BR-49 |
| Màn hình | SCR-25 |

**Luồng chính – Thêm:** vào **Cột** (từ trang Quản lý sách) → xem danh sách (cột, số sách đang xếp) → **Thêm cột** → nhập giá trị Cột → Lưu.

**Luồng thay thế:** A1 – Sửa giá trị Cột: sách đang dùng hiển thị giá trị mới; giao dịch mượn đã ghi giữ giá trị cũ (BR-48). A2 – Xóa (có xác nhận). A3 – Tìm theo giá trị.

**Luồng ngoại lệ:** E1 – Giá trị trống, quá dài hoặc trùng: báo lỗi. E2 – Xóa Cột đang có sách: chặn, nêu số sách (BR-47).

#### UC-24 – Xuất/Nhập Excel danh sách sách [YC] – HOÃN

> **Ngoài phạm vi phiên bản này** (quyết định 10/12/2026, OQ-33). Phiên bản này không có nút Xuất Excel, Nhập Excel ở màn hình Quản lý sách. Danh mục sách ban đầu được nạp một lần theo mục 9.6. Nội dung dưới đây giữ lại làm thiết kế cho phiên bản sau; các UAT liên quan đánh dấu "Hoãn".

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Mục tiêu | Xuất danh sách sách ra Excel; nhập hàng loạt sách từ Excel |
| Tiền điều kiện | Đăng nhập vai trò Thủ thư |
| Hậu điều kiện | Xuất: tải được tệp .xlsx. Nhập: sách được thêm hoặc cập nhật theo các dòng hợp lệ; ghi nhật ký |
| Quy tắc | BR-29 → BR-32, BR-44 → BR-47, BR-59 → BR-61, BR-65, BR-68 → BR-70 |
| Màn hình | SCR-21, SCR-26 |

**Luồng chính – Xuất**

1. Thủ thư ở SCR-21 (có thể đặt bộ lọc), bấm **Xuất Excel**.
2. Hệ thống tạo tệp `Sach_{yyyyMMdd_HHmm}.xlsx` theo bộ lọc hiện tại gồm các cột STT, Cột, Mã sách, Tên sách, Loại sách, Số lượng, Ghi chú.
3. Trình duyệt tải tệp về.

**Luồng chính – Nhập**

1. Bấm **Nhập Excel**, hệ thống mở SCR-26. Thủ thư có thể **Tải tệp mẫu**.
2. Chọn tệp .xlsx và bấm **Kiểm tra**. Hệ thống đọc sheet đầu tiên, dòng 1 là tiêu đề (BR-59).
3. Hệ thống chuẩn hóa khoảng trắng (BR-68), kiểm tra từng dòng và hiển thị bản xem trước: tổng số dòng, số dòng hợp lệ (thêm mới, cập nhật), số dòng cảnh báo, số dòng lỗi kèm lý do (BR-69).
4. Thủ thư bấm **Xác nhận nhập**.
5. Hệ thống ghi các dòng hợp lệ (thêm sách mới theo Mã sách chưa có, cập nhật sách có Mã sách đã có), ghi nhật ký.
6. Hệ thống hiển thị kết quả; nếu có dòng lỗi hoặc cảnh báo thì cho **Tải tệp lỗi** (tệp có thêm cột mức và lý do).

**Luồng thay thế:** A1 – Bấm Hủy ở bản xem trước: không ghi dữ liệu. A2 – Xuất khi danh sách rỗng: tệp chỉ có dòng tiêu đề. A3 – Dòng có cảnh báo (ví dụ Tên sách trùng với sách khác): hiển thị trong bản xem trước, vẫn được ghi khi xác nhận (BR-69). A4 – Nhập danh mục sách ban đầu: Thủ thư chỉ nhập tệp đã chuyển đổi theo mục 9.6 (BR-70).

**Luồng ngoại lệ**

- E1 – Sai định dạng (không phải .xlsx), quá 10 MB, quá 10.000 dòng, sai tiêu đề cột: báo lỗi, dừng (BR-59).
- E2 – Dòng thiếu trường bắt buộc, Số lượng không hợp lệ hoặc nhỏ hơn số giao dịch mở (BR-30), Loại sách hoặc Cột chưa có trong danh mục, Mã sách sai cấu trúc Cột-Hàng-Vị trí hoặc trùng trong cùng tệp, số Cột trong Mã sách khác cột Cột: dòng đó là dòng lỗi (BR-44, BR-69).
- E3 – Lỗi hệ thống giữa chừng: không ghi dữ liệu dở dang; báo thử lại (mỗi lần nhập là một giao dịch dữ liệu).

```mermaid
flowchart TD
    A["Chọn tệp .xlsx"] --> B{"Đúng định dạng, dung lượng, tiêu đề cột?"}
    B -- "Không" --> X["Báo lỗi tệp, dừng"]
    B -- "Có" --> C["Kiểm tra từng dòng"]
    C --> D["Xem trước: tổng dòng, hợp lệ, lỗi"]
    D --> E{"Thủ thư xác nhận ghi?"}
    E -- "Hủy" --> Y["Không ghi dữ liệu"]
    E -- "Xác nhận" --> F["Ghi các dòng hợp lệ, ghi nhật ký"]
    F --> G["Hiển thị kết quả, tải tệp lỗi nếu có"]
```

#### UC-25 – Xuất/Nhập Excel danh sách thành viên [YC]

| Mục | Nội dung |
|---|---|
| Tác nhân | Thủ thư |
| Mục tiêu | Xuất danh sách thành viên ra Excel; nhập hàng loạt thành viên mới từ Excel |
| Tiền điều kiện | Đăng nhập vai trò Thủ thư |
| Hậu điều kiện | Xuất: tải được tệp .xlsx. Nhập: tài khoản mới ở trạng thái **Đã duyệt** được tạo theo các dòng hợp lệ; PHT nhận TB-13 (thông tin); ghi nhật ký |
| Quy tắc | BR-01 → BR-06, BR-39, BR-41, BR-59, BR-60, BR-62 → BR-65, NFR-05 |
| Màn hình | SCR-23, SCR-26 |

**Luồng chính – Xuất**

1. Thủ thư ở SCR-23 (có thể đặt bộ lọc), bấm **Xuất Excel**.
2. Hệ thống tạo tệp `ThanhVien_{yyyyMMdd_HHmm}.xlsx` theo bộ lọc hiện tại; chỉ gồm người mượn, không có mật khẩu, số CCCD che còn 4 số cuối (BR-64).

**Luồng chính – Nhập**

1. Bấm **Nhập Excel** (SCR-26), tải tệp mẫu, điền và chọn tệp .xlsx, bấm **Kiểm tra**.
2. Hệ thống kiểm tra từng dòng theo BR-01 → BR-06 và hiển thị bản xem trước (hợp lệ, lỗi kèm lý do).
3. Thủ thư bấm **Xác nhận nhập**.
4. Hệ thống tạo tài khoản cho các dòng hợp lệ: trạng thái **Đã duyệt** ngay, không qua bước duyệt của PHT [YC]; chưa có ảnh; mật khẩu tạm do hệ thống sinh ngẫu nhiên cho từng người; buộc đổi mật khẩu ở lần đăng nhập đầu. Gửi TB-13 cho PHT, ghi nhật ký.
5. Hệ thống hiển thị kết quả, cho **Tải tệp lỗi** và **Tải tệp mật khẩu tạm** (tải được một lần, BR-63).
6. Thủ thư phát mật khẩu tạm trực tiếp cho từng thành viên và đối chiếu CCCD của thành viên khi phát [YC].

**Luồng thay thế:** A1 – Hủy ở bản xem trước: không ghi dữ liệu. A2 – Thành viên nhập từ Excel chưa có ảnh: tự sửa lại ảnh qua UC-20, Thủ thư duyệt tại UC-21 [YC].

**Luồng ngoại lệ**

- E1 – Sai định dạng, quá dung lượng, quá số dòng, sai tiêu đề cột: báo lỗi, dừng.
- E2 – Số điện thoại (hoặc số CCCD nếu có) đã có tài khoản hoặc trùng trong cùng tệp: dòng lỗi, không ghi đè (BR-62).
- E3 – Thiếu trường bắt buộc theo vai trò, sai định dạng CCCD, SĐT, năm sinh, vai trò không hợp lệ: dòng lỗi.
- E4 – Lỗi hệ thống giữa chừng: không tạo tài khoản dở dang; báo thử lại.

---

## 6. Vòng đời trạng thái

### 6.1. Tài khoản người mượn

```mermaid
stateDiagram-v2
    state "Chờ duyệt" as CD
    state "Đã duyệt" as DD
    state "Bị từ chối" as TC
    state "Bị khóa (đề xuất)" as BK
    [*] --> CD: Đăng ký
    CD --> DD: PHT duyệt
    CD --> TC: PHT từ chối kèm lý do
    TC --> CD: Sửa và gửi lại (đề xuất)
    DD --> BK: Admin khóa
    BK --> DD: Admin mở khóa
```

### 6.2. Giao dịch mượn

```mermaid
stateDiagram-v2
    state "Chờ duyệt mượn" as CM
    state "Đang mượn" as DM
    state "Chờ duyệt trả" as CT
    state "Đã trả" as DT
    state "Từ chối mượn" as TM
    state "Đã hủy" as HUY
    [*] --> CM: Xác nhận mượn
    CM --> DM: Thủ thư duyệt
    CM --> TM: Thủ thư từ chối
    CM --> HUY: Người mượn hủy (đề xuất)
    [*] --> DM: Thủ thư tạo đơn mượn hộ (UC-18)
    DM --> DT: Thủ thư tạo đơn trả hộ (UC-19)
    DM --> CT: Xác nhận trả
    CT --> DT: Thủ thư duyệt
    CT --> DM: Thủ thư từ chối
    TM --> [*]
    HUY --> [*]
    DT --> [*]
```

**Quá hạn** không phải trạng thái riêng mà là cờ cảnh báo hệ thống tự tính trên giao dịch Đang mượn hoặc Chờ duyệt trả (BR-25).

### 6.3. Yêu cầu đổi ảnh đại diện

```mermaid
stateDiagram-v2
    state "Chờ duyệt ảnh" as CA
    state "Đã duyệt" as DA
    state "Bị từ chối" as TA
    state "Đã hủy" as HA
    [*] --> CA: Người mượn gửi ảnh mới
    CA --> DA: Thủ thư duyệt, ảnh mới thay ảnh cũ
    CA --> TA: Thủ thư từ chối kèm lý do
    CA --> HA: Người mượn hủy hoặc gửi ảnh khác
    DA --> [*]
    TA --> [*]
    HA --> [*]
```

---

## 7. Quy tắc nghiệp vụ (Business Rules)

### 7.1. Tài khoản và duyệt tài khoản

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-01 | Chỉ 4 vai trò được tự đăng ký: HSSV, Cán bộ, Nhân viên, Giảng viên | [BB] |
| BR-02 | HSSV bắt buộc: Họ và tên, SĐT, Mật khẩu, Vai trò, Lớp, Năm sinh, Số CCCD, Ảnh | [BB] |
| BR-03 | Cán bộ, Nhân viên, Giảng viên bắt buộc: Họ và tên, SĐT, Mật khẩu, Vai trò, Khoa, Ảnh [BB]; Số CCCD tùy chọn (OQ-01) | [BB], [YC] |
| BR-04 | Số CCCD (bắt buộc với HSSV, tùy chọn với vai trò còn lại) gồm đúng 12 chữ số và duy nhất khi có nhập | [ĐX] |
| BR-05 | SĐT gồm 10 chữ số, bắt đầu bằng 0 và duy nhất; là tên đăng nhập của mọi vai trò | [ĐX], [YC] |
| BR-06 | Mật khẩu tối thiểu 8 ký tự, có cả chữ và số | [ĐX] |
| BR-07 | Ảnh chân dung định dạng JPG/PNG, tối đa 5 MB (OQ-10) | [ĐX] |
| BR-08 | Đăng nhập bằng số điện thoại và mật khẩu, áp dụng cho mọi vai trò kể cả nội bộ | [YC] |
| BR-09 | Sai mật khẩu 5 lần liên tiếp thì khóa đăng nhập 15 phút | [ĐX] |
| BR-10 | Tài khoản mới bị khóa chức năng mượn/trả cho đến khi PHT duyệt | [BB] |
| BR-11 | Chỉ PHT được duyệt hoặc từ chối tài khoản; ngoại lệ: tài khoản Thủ thư nhập từ Excel được duyệt sẵn (BR-62) [YC] | [BB], [YC] |
| BR-12 | Mọi lần từ chối (tài khoản, mượn, trả) bắt buộc có lý do tối thiểu 10 ký tự [BB]; không tính khoảng trắng đầu/cuối [ĐX] | [BB] |
| BR-13 | Kết quả duyệt tài khoản được thông báo đến tài khoản đó [BB]; khi từ chối cũng thông báo, kèm lý do [ĐX] | [BB] |
| BR-14 | Tài khoản bị từ chối được sửa hồ sơ và gửi duyệt lại | [ĐX] |

### 7.2. Mượn sách

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-15 | Mỗi người mượn tối đa **2 quyển** [BB]. Tính trên tổng giao dịch mở, gồm cả yêu cầu đang chờ [ĐX, OQ-03] | [BB] |
| BR-16 | Một người mượn không được có đồng thời hai giao dịch mở cho các bản sách cùng Tên sách và cùng Cột. Tên sách so khớp không phân biệt hoa thường và khoảng trắng thừa (OQ-29) | [ĐX] |
| BR-17 | Thời hạn mượn tối đa **1 tuần** [BB]. Ngày mượn tính từ ngày Thủ thư duyệt yêu cầu; Hạn trả = Ngày duyệt + 7 ngày, nếu rơi vào ngày nghỉ (BR-66) thì dời sang ngày làm việc kế tiếp (OQ-04). Phiếu lúc gửi chỉ hiển thị hạn trả dự kiến | [BB], [ĐX] |
| BR-18 | Chỉ gửi được yêu cầu khi số lượng khả dụng ≥ 1 | [ĐX] |
| BR-19 | Số lượng khả dụng = Số lượng − số giao dịch mở. Do đó gửi yêu cầu là giữ chỗ; bị từ chối, hủy hoặc đã trả thì được hoàn lại | [ĐX] |
| BR-20 | Yêu cầu mượn chỉ có hiệu lực khi Thủ thư duyệt | [BB] |
| BR-21 | Người đang có sách quá hạn không được mượn thêm (OQ-06) | [ĐX] |
| BR-22 | Người mượn được hủy yêu cầu mượn khi còn Chờ duyệt mượn | [ĐX] |
| BR-66 | Ngày nghỉ gồm Thứ Bảy, Chủ nhật và các ngày nghỉ lễ do Admin khai báo (SCR-41); dùng để tính Hạn trả (BR-17) và thời hạn tự hủy (BR-67) | [ĐX] |
| BR-67 | Yêu cầu Chờ duyệt mượn quá 2 ngày làm việc (không tính ngày gửi) chưa được Thủ thư xử lý thì tự chuyển Đã hủy, hoàn số khả dụng, thông báo người mượn (TB-14) | [ĐX] |
| BR-68 | *(Hoãn cùng UC-24)* Khi nhập, hệ thống bỏ khoảng trắng đầu, cuối và khoảng trắng liên tiếp trong Tên sách, Ghi chú; bỏ mọi khoảng trắng trong Mã sách. Không tự đổi chữ hoa/thường hay sửa chính tả | [ĐX] |
| BR-69 | *(Hoãn cùng UC-24)* Kết quả kiểm tra từng dòng có hai mức. **Lỗi**: không ghi (thiếu trường bắt buộc, Mã sách sai cấu trúc hoặc trùng, Cột không khớp mã, Cột hoặc Loại sách ngoài danh mục, Số lượng sai). **Cảnh báo**: vẫn ghi sau khi xác nhận, gồm Tên sách trùng với sách khác ở Mã sách khác, Ghi chú có nội dung "thiếu" hoặc "thay sách khác", mã có hậu tố chữ | [ĐX] |
| BR-70 | Danh mục sách ban đầu được nạp **một lần** từ tệp chuẩn hóa theo mục 9.6, do bên triển khai thực hiện, không có chức năng nhập Excel sách trên giao diện. Dòng thiếu mã hoặc thiếu tên bị loại. Nạp là một giao dịch dữ liệu và phải đạt BR-29, BR-44 → BR-46. Thủ thư đối chiếu danh mục sau khi nạp | [ĐX], [YC] |

### 7.3. Trả sách và quá hạn

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-23 | Yêu cầu trả phải được Thủ thư duyệt [BB]; chỉ khi duyệt thì sách mới được tính là đã trả và cộng lại số khả dụng [ĐX] | [BB] |
| BR-24 | Từ chối yêu cầu trả thì giao dịch quay về Đang mượn | [ĐX] |
| BR-25 | Giao dịch **quá hạn** khi: (a) đang Đang mượn và ngày hiện tại > Hạn trả; hoặc (b) Ngày yêu cầu trả > Hạn trả. Trả trong chính ngày hạn trả là đúng hạn. Yêu cầu trả gửi đúng hạn đang chờ duyệt không bị tính trễ (OQ-05) | [ĐX] |
| BR-26 | Sách trả chậm phải nằm ở khu vực riêng hoặc có cảnh báo để Thủ thư theo dõi | [BB] |
| BR-27 | "Sắp đến hạn" là giao dịch Đang mượn còn từ 0 đến 2 ngày tới Hạn trả (OQ-07) | [ĐX] |

**Ví dụ tính hạn:** mượn ngày 26/11/2026 → Hạn trả 03/12/2026 → Sắp đến hạn từ 01/12 đến hết 03/12 → Quá hạn từ 00:00 ngày 04/12/2026 (giờ Việt Nam).

### 7.4. Quản lý sách

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-28 | Chỉ Thủ thư được thêm, sửa, xóa sách; PHT chỉ xem | [BB] |
| BR-29 | Bắt buộc: Cột, Mã sách, Tên sách, Loại sách, Số lượng; Ghi chú tùy chọn, tối đa 500 ký tự [YC]. Số lượng là số nguyên ≥ 0 [ĐX] | [YC], [ĐX] |
| BR-30 | Số lượng không được nhỏ hơn số giao dịch mở của đầu sách | [ĐX] |
| BR-31 | Xóa sách là xóa vĩnh viễn khỏi CSDL, phải có hộp thoại cảnh báo và bấm Xác nhận | [BB] |
| BR-32 | Không được xóa sách còn giao dịch mở. Lịch sử giao dịch lưu bản sao Mã sách, Tên sách và Cột nên vẫn còn sau khi xóa (OQ-11) | [ĐX] |

### 7.5. Phân quyền và kiểm soát

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-33 | Mỗi vai trò có Dashboard riêng | [BB] |
| BR-34 | Thủ thư xem danh sách thành viên và không được duyệt tài khoản [BB]. Thủ thư được đặt lại mật khẩu người mượn (BR-38), tạo đơn mượn/trả hộ (BR-50), duyệt đổi ảnh (BR-54), xuất/nhập Excel (BR-59) [YC]; không sửa trực tiếp hồ sơ thành viên | [BB], [YC] |
| BR-35 | Ghi nhật ký (ai, hành động gì, đối tượng, thời điểm, lý do) cho mượn/trả, duyệt mượn/trả, duyệt tài khoản [BB]; và cho các thao tác của UC-17 đến UC-25 gồm tạo đơn hộ, duyệt đổi ảnh, thay đổi danh mục, nhập/xuất Excel [YC] | [BB], [YC] |
| BR-36 | Mỗi hồ sơ/yêu cầu chỉ được xử lý một lần; thao tác trùng bị từ chối | [ĐX] |
| BR-37 | Người mượn chỉ xem được dữ liệu của mình; quyền được kiểm tra ở máy chủ | [ĐX] |

### 7.6. Đặt lại mật khẩu

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-38 | Người mượn quên mật khẩu được Thủ thư đặt lại mật khẩu mới, thực hiện từ danh sách thành viên | [YC] |
| BR-39 | Thủ thư chỉ đặt lại cho 4 vai trò người mượn, không áp dụng cho tài khoản Thủ thư, PHT, Admin | [ĐX] |
| BR-40 | Chỉ đặt lại sau khi Thủ thư xác minh trực tiếp danh tính người yêu cầu (OQ-20) | [ĐX] |
| BR-41 | Mật khẩu Thủ thư đặt là mật khẩu tạm, phải đạt BR-06; người mượn bắt buộc đổi sang mật khẩu khác ở lần đăng nhập kế tiếp | [ĐX] |
| BR-42 | Khi đặt lại: mật khẩu cũ hết hiệu lực, các phiên đăng nhập kết thúc, khóa tạm theo BR-09 được gỡ. Trạng thái duyệt không đổi; không áp dụng cho tài khoản Bị khóa | [ĐX] |
| BR-43 | Mỗi lần đặt lại được ghi nhật ký (người thực hiện, tài khoản, thời điểm); không ghi mật khẩu | [ĐX] |

### 7.7. Sách, Loại sách và Cột

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-44 | Mã sách theo cấu trúc **Cột – Hàng – Vị trí**, ví dụ `1-A/1` là Cột 1, hàng A, vị trí 1. Hệ thống chấp nhận các cách viết đang dùng trên gáy sách (`1-A/1`, `16A-01`, `28K - 01`, `1-B-23`), bỏ khoảng trắng khi lưu và giữ nguyên phần còn lại. Tối đa 20 ký tự. Hai mã được coi là trùng khi cùng Cột, Hàng, Vị trí (bỏ số 0 đầu, không phân biệt hoa thường). Số Cột trong mã phải bằng giá trị cột Cột của dòng (OQ-25, OQ-29) | [ĐX] |
| BR-45 | Loại sách và Cột là danh mục do Thủ thư thêm, sửa, xóa, xem; khi nhập sách chỉ được chọn giá trị đã có trong danh mục | [YC] |
| BR-46 | Tên Loại sách duy nhất (không phân biệt hoa thường và dấu), 1–50 ký tự. Giá trị Cột duy nhất, 1–10 ký tự; danh sách Cột sắp theo thứ tự số tăng dần | [ĐX] |
| BR-47 | Không được xóa Loại sách hoặc Cột đang có sách sử dụng; muốn xóa phải chuyển hết sách sang giá trị khác. Xóa danh mục phải có hộp thoại xác nhận | [ĐX] |
| BR-48 | Đổi tên Loại sách hoặc giá trị Cột áp dụng cho mọi sách đang dùng; giao dịch mượn đã ghi giữ bản sao Cột cũ | [ĐX] |
| BR-49 | Dữ liệu khởi tạo gồm 33 Loại sách và 59 Cột theo mục 9.4 | [YC] |

### 7.8. Tạo đơn mượn/trả hộ

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-50 | Thủ thư tạo đơn mượn và đơn trả thay thành viên. Đơn do Thủ thư tạo có hiệu lực ngay, không qua bước duyệt vì Thủ thư chính là người duyệt; hệ thống ghi nhận Thủ thư là người tạo | [YC]; hiệu lực ngay [ĐX] |
| BR-51 | Đơn mượn hộ áp dụng đủ quy tắc mượn: thành viên Đã duyệt và không Bị khóa, tối đa 2 quyển (BR-15), không trùng đầu sách (BR-16), hạn trả theo BR-17 (ngày tạo đơn + 7, dời theo ngày nghỉ), còn khả dụng (BR-18), không đang có sách quá hạn (BR-21). Ngày mượn là ngày hiện tại, không chọn lùi (OQ-21) | [ĐX] |
| BR-52 | Đơn trả hộ chỉ áp dụng cho giao dịch Đang mượn; giao dịch Chờ duyệt trả xử lý theo UC-08. Ngày trả là ngày hiện tại; trả sau Hạn trả thì đánh dấu trễ (BR-25) | [ĐX] |
| BR-53 | Mỗi đơn hộ gửi thông báo TB-10 cho thành viên và ghi nhật ký loại "Thủ thư tạo hộ" | [ĐX] |

### 7.9. Ảnh đại diện

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-54 | Người mượn được sửa ảnh đại diện; nếu thay ảnh thì ảnh mới chỉ có hiệu lực (thay ảnh cũ) sau khi Thủ thư duyệt. Trong thời gian chờ, mọi nơi vẫn hiển thị ảnh cũ | [YC] |
| BR-55 | Mỗi tài khoản chỉ có một yêu cầu đổi ảnh đang chờ; gửi ảnh khác thì yêu cầu cũ bị thay thế; người mượn được hủy yêu cầu đang chờ | [ĐX] |
| BR-56 | Ảnh theo BR-07 (JPG/PNG, tối đa 5 MB). Chỉ tài khoản Đã duyệt được gửi yêu cầu; tài khoản Chờ duyệt hoặc Bị từ chối sửa ảnh theo BR-14 | [ĐX] |
| BR-57 | Từ chối đổi ảnh bắt buộc có lý do tối thiểu 10 ký tự (BR-12); ảnh cũ giữ nguyên | [ĐX] |
| BR-58 | Ảnh đang chờ duyệt không được dùng để đối chiếu danh tính (UC-17) và không hiển thị cho PHT khi duyệt tài khoản; chỉ ảnh đã được duyệt được dùng | [ĐX] |

### 7.10. Xuất/Nhập Excel

| Mã | Quy tắc | Nguồn |
|---|---|---|
| BR-59 | Thủ thư xuất/nhập Excel cho Quản lý danh sách thành viên. Tệp .xlsx, tối đa 5 MB và 2000 dòng mỗi lần nhập (OQ-27); có tệp mẫu tải về. Xuất/nhập Excel danh sách sách hoãn sang phiên bản sau (OQ-33). Hệ thống chỉ đọc sheet đầu tiên, dòng 1 là tiêu đề; ô công thức đọc theo giá trị đã tính | [YC]; giới hạn [ĐX] |
| BR-60 | Nhập theo ba bước: kiểm tra, xem trước, xác nhận mới ghi. Dòng hợp lệ được ghi, dòng lỗi không ghi và có trong tệp lỗi kèm số dòng và lý do. Mỗi lần nhập là một giao dịch dữ liệu: lỗi hệ thống thì không ghi gì | [ĐX] |
| BR-61 | *(Hoãn cùng UC-24)* Nhập sách lấy Mã sách (theo BR-44) làm khóa: chưa có thì thêm mới, đã có thì cập nhật. Dòng phải đạt BR-29, BR-30, BR-44 → BR-46; Loại sách và Cột chưa có trong danh mục là dòng lỗi (không tự tạo danh mục). Nhập không bao giờ xóa sách không có trong tệp | [ĐX] |
| BR-62 | Nhập thành viên chỉ tạo mới, lấy số điện thoại làm khóa; số điện thoại (hoặc CCCD nếu có) đã tồn tại thì dòng lỗi, không ghi đè. Tài khoản tạo từ tệp ở trạng thái **Đã duyệt** ngay, không qua bước duyệt của PHT; PHT được thông báo (TB-13). Tài khoản chưa có ảnh; thành viên tự gửi ảnh qua UC-20 và Thủ thư duyệt tại UC-21 (OQ-22) | [YC] |
| BR-63 | Tệp nhập không chứa mật khẩu. Hệ thống sinh mật khẩu tạm ngẫu nhiên cho từng tài khoản, bắt buộc đổi ở lần đăng nhập đầu (BR-41). Thủ thư phát mật khẩu tạm trực tiếp cho thành viên và đối chiếu CCCD khi phát; tệp mật khẩu tạm chỉ tải được một lần, chỉ gồm họ tên, số điện thoại và mật khẩu tạm | [YC], [ĐX] |
| BR-64 | Xuất thành viên chỉ gồm người mượn (BR-39), theo bộ lọc đang chọn, không có mật khẩu, CCCD che còn 4 số cuối. Mọi lần xuất/nhập ghi nhật ký (người thực hiện, loại tệp, số dòng, kết quả) | [ĐX] |
| BR-65 | Ô dữ liệu bắt đầu bằng ký tự =, +, - hoặc @ được xuất ra dạng văn bản; khi nhập không thực thi công thức, lưu như văn bản | [ĐX] |

---

## 8. Mô tả giao diện

### 8.1. Nguyên tắc chung [ĐX]

- Ngôn ngữ tiếng Việt; ngày dạng `dd/MM/yyyy`; web responsive (máy tính và điện thoại).
- Bố cục: **Thanh trên** (logo, chuông thông báo, tên người dùng, Hồ sơ, Đăng xuất) · **Menu trái** theo vai trò · **Vùng nội dung**.
- Trường bắt buộc có dấu `*`; lỗi hiển thị ngay dưới trường.
- Danh sách phân trang 20 dòng, có trạng thái đang tải, rỗng và lỗi.
- Nút bị vô hiệu hóa khi đang gửi để tránh bấm hai lần.
- Màu trạng thái luôn kèm chữ: Chờ duyệt (vàng), Đã duyệt/Đã trả (xanh), Đang mượn (xanh dương), Từ chối/Quá hạn (đỏ), Đã hủy (xám).

### 8.2. Bản đồ màn hình

| Vai trò | Menu |
|---|---|
| Chưa đăng nhập | SCR-01 Đăng nhập · SCR-02 Đăng ký |
| Dùng chung | SCR-03 Thông báo · SCR-04 Hồ sơ cá nhân |
| Người mượn | SCR-10 Dashboard · SCR-11 Thư viện · SCR-12 Mượn trả sách · SCR-13 Lịch sử |
| Thủ thư | SCR-20 Dashboard · SCR-21 Quản lý sách (kèm SCR-24 Loại sách, SCR-25 Cột) · SCR-22 Phê duyệt mượn trả · SCR-23 Thành viên · SCR-27 Tạo đơn mượn/trả · SCR-28 Duyệt ảnh đại diện |
| PHT | SCR-30 Dashboard · SCR-31 Quản lý thành viên · SCR-32 Sách (chỉ xem) |
| Admin | SCR-40 Dashboard · SCR-41 Phân quyền |

### 8.3. Màn hình chung

#### SCR-01 – Đăng nhập

```text
+------------------------------------------+
|           THƯ VIỆN SỐ C-LIBARY           |
|  Số điện thoại * [____________________]  |
|  Mật khẩu *    [__________________] (👁) |
|              [ ĐĂNG NHẬP ]               |
|  Chưa có tài khoản?  Đăng ký tài khoản   |
|  Quên mật khẩu? Liên hệ Thủ thư          |
+------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| Số điện thoại | Ô số | Bắt buộc, 10 chữ số, bắt đầu bằng 0 |
| Mật khẩu | Ô mật khẩu | Bắt buộc, có nút ẩn/hiện |
| Đăng nhập | Nút chính | Phím Enter tương đương; thành công chuyển Dashboard |
| Đăng ký tài khoản | Liên kết | Mở SCR-02 |
| Quên mật khẩu | Liên kết | Hiển thị hướng dẫn: người mượn liên hệ Thủ thư; tài khoản nội bộ liên hệ Admin |

#### SCR-02 – Đăng ký tài khoản

```text
+--------------------------------------------------+
| ĐĂNG KÝ TÀI KHOẢN                                |
| Họ và tên *          [_________________________] |
| Số điện thoại *      [_________________________] |
| Mật khẩu *           [_________________________] |
| Xác nhận mật khẩu *  [_________________________] |
| Vai trò *            [ Học sinh sinh viên   v ]  |
| -- Nếu là HSSV --                                |
| Lớp *                [_________]                 |
| Năm sinh *           [____]                      |
| -- Nếu là Cán bộ / Nhân viên / Giảng viên --     |
| Khoa *               [ Chọn khoa            v ]  |
| -- Mọi vai trò --                                |
| Số CCCD (HSSV *)     [_________________________] |
| Ảnh *                [Chọn ảnh]  (xem trước)     |
| [ ] Tôi đồng ý cho xử lý dữ liệu cá nhân *       |
|                      [ Hủy ]  [ XÁC NHẬN ]       |
+--------------------------------------------------+
```

| Trường | Kiểu | Hiển thị khi | Kiểm tra |
|---|---|---|---|
| Họ và tên | Chữ | Luôn | 2–100 ký tự |
| Số điện thoại | Số | Luôn | BR-05, duy nhất, dùng để đăng nhập |
| Mật khẩu / Xác nhận | Mật khẩu | Luôn | BR-06; hai ô trùng nhau |
| Vai trò | Danh sách | Luôn | 4 giá trị (BR-01) |
| Lớp | Chữ | HSSV | Bắt buộc |
| Năm sinh | Số | HSSV | 4 chữ số, không lớn hơn năm hiện tại |
| Khoa | Danh sách | CB/NV/GV | Bắt buộc; danh mục khoa do nhà trường cung cấp (OQ-12) |
| Số CCCD | Số | HSSV bắt buộc; vai trò khác tùy chọn | BR-04 |
| Ảnh | Tải tệp | Luôn | BR-07, có xem trước |
| Đồng ý xử lý dữ liệu | Ô chọn | Luôn | Bắt buộc, kèm liên kết nội dung chính sách |

#### SCR-03 – Thông báo

Danh sách xổ xuống từ biểu tượng chuông: tiêu đề, nội dung ngắn, thời gian, dấu chưa đọc. Có "Đánh dấu tất cả đã đọc". Bấm vào để mở màn hình liên quan.

#### SCR-04 – Hồ sơ cá nhân [ĐX]

- Hiển thị thông tin, ảnh, **trạng thái tài khoản** và lý do từ chối (nếu có).
- Khối đổi mật khẩu: Mật khẩu cũ, Mật khẩu mới, Xác nhận.
- Đăng nhập bằng mật khẩu tạm: hiển thị khối bắt buộc đổi mật khẩu (Mật khẩu mới, Xác nhận); chưa đổi thì không dùng được chức năng khác (BR-41).
- Khi Bị từ chối: nút **Sửa và gửi duyệt lại**.
- Số CCCD và vai trò không tự sửa được sau khi đã duyệt. Số điện thoại là tên đăng nhập; việc đổi số điện thoại không thuộc phạm vi phiên bản 1 [ĐX].
- **Ảnh đại diện** [YC]: nút **Đổi ảnh** (chỉ tài khoản Đã duyệt) mở hộp chọn tệp có xem trước (JPG/PNG, tối đa 5 MB), nút **Gửi duyệt**. Khi có yêu cầu chờ: hiện nhãn "Ảnh mới đang chờ Thủ thư duyệt", ảnh xem trước của ảnh mới, nút **Hủy yêu cầu**; ảnh đại diện chính thức vẫn là ảnh cũ. Khi bị từ chối: hiện lý do và cho gửi ảnh khác (UC-20).

### 8.4. Người mượn

#### SCR-10 – Dashboard người mượn

```text
+--------------------------------------------------------------+
| [!] Bạn có 1 sách quá hạn. Vui lòng trả sớm.                 |
| +-------------+ +-------------+ +-----------+ +------------+ |
| | Đang mượn   | | Sắp đến hạn | | Số lần    | | Số lần     | |
| |     2       | |     1       | | mượn: 8   | | trả: 6     | |
| +-------------+ +-------------+ +-----------+ +------------+ |
| Sách đang mượn: Tên | Ngày mượn | Hạn trả | Trạng thái       |
+--------------------------------------------------------------+
```

| Chỉ số | Cách tính (của người đăng nhập) |
|---|---|
| Số sách đang mượn | Giao dịch Đang mượn + Chờ duyệt trả |
| Số sách sắp đến hạn trả | Theo BR-27 |
| Số lần mượn | Giao dịch đã từng được duyệt mượn |
| Số lần trả sách | Giao dịch Đã trả |

Tài khoản chưa duyệt: hiển thị dải thông báo "Tài khoản đang chờ duyệt" hoặc lý do từ chối. Dải cảnh báo quá hạn chỉ hiện khi có [ĐX].

#### SCR-11 – Thư viện

```text
+--------------------------------------------------------------+
| Tìm tên sách [____________] [Tìm]   Loại sách [Tất cả  v]    |
| Tên sách         | Loại      | Cột    | Còn | Thao tác       |
| Lập trình C      | Giáo trình| 12     |  1  | [Mượn]         |
| Mạng máy tính    | Giáo trình| 13     |  0  | Hết sách       |
+--------------------------------------------------------------+
```

- Tìm gần đúng, không phân biệt hoa thường và dấu tiếng Việt [ĐX].
- Nút **Mượn** vô hiệu khi: tài khoản chưa duyệt, hết sách, đủ 2 quyển, có sách quá hạn hoặc đang giữ đầu sách này; rê chuột/chạm để xem lý do.

**Hộp thoại Phiếu mượn (SCR-11a)**

| Trường (chỉ đọc) | Nguồn dữ liệu |
|---|---|
| Họ và tên, Lớp hoặc Khoa, Số điện thoại | Hồ sơ tài khoản |
| Mã sách, Tên sách, Cột | Danh mục sách |
| Ngày gửi yêu cầu | Ngày hiện tại |
| Thời gian trả dự kiến | Ngày gửi + 7; chính thức theo ngày duyệt (BR-17) |

Nút: **Hủy** · **Xác nhận**. Thành công: "Đã gửi yêu cầu, chờ Thủ thư duyệt".

#### SCR-12 – Mượn trả sách

Hai tab:

1. **Chờ duyệt mượn**: Mã sách, Tên sách, Cột, Ngày mượn, Hạn trả, nút **Hủy yêu cầu** [ĐX].
2. **Đang mượn** (gồm Chờ duyệt trả): Mã sách, Tên sách, Cột, Ngày mượn, Hạn trả, Trạng thái/Cảnh báo, nút **Trả sách** (ẩn khi đã gửi). Hiển thị lý do nếu yêu cầu trả gần nhất bị từ chối.

**Hộp thoại Phiếu trả (SCR-12a):** Họ và tên, Lớp/Khoa, SĐT, Mã sách, Tên sách, Cột, Thời gian mượn, Hạn trả, Ngày yêu cầu trả; số ngày trễ nếu có. Nút **Hủy** · **Xác nhận**.

#### SCR-13 – Lịch sử mượn trả

Bộ lọc Trạng thái, Từ ngày – Đến ngày. Cột: Mã sách, Tên sách, Cột, Ngày mượn, Hạn trả, Ngày trả, Trạng thái, Trả trễ (Có/Không), Lý do từ chối. Không có thao tác sửa/xóa.

### 8.5. Thủ thư

#### SCR-20 – Dashboard thủ thư

| Chỉ số | Cách tính |
|---|---|
| Tổng sách | Tổng Số lượng của mọi đầu sách |
| Số sách đang mượn | Giao dịch Đang mượn + Chờ duyệt trả |
| Số sách hiện có | Tổng sách − Số sách đang mượn (số quyển đang ở thư viện, gồm cả quyển đang giữ chỗ) |
| Số lượng thành viên | Tài khoản người mượn Đã duyệt |
| Số lần mượn trả sách | Số lượt duyệt mượn + số lượt duyệt trả |

Thêm hai khối cảnh báo bấm được: **Yêu cầu chờ duyệt** [ĐX], **Sách quá hạn** [BB] và **Ảnh chờ duyệt** [YC].

#### SCR-21 – Quản lý sách

```text
+------------------------------------------------------------------------------------+
| Tìm [__________] [Tìm]   Loại [Tất cả v]   Cột [Tất cả v]                          |
| [+ Thêm sách] [Loại sách] [Cột]                                                    |
+------------------------------------------------------------------------------------+
| STT | Cột | Mã sách | Tên sách        | Loại sách | Số lượng | Ghi chú | Thao tác    |
|  1  | 12  | TS001   | Cơ sở dữ liệu   | TIN       |    3     |         | [Sửa] [Xóa] |
+------------------------------------------------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| STT | Số, chỉ đọc | Tự đánh số liên tục theo thứ tự hiển thị, không lưu vào dữ liệu [YC] |
| Cột | Văn bản, chỉ đọc | Giá trị từ danh mục Cột |
| Mã sách | Văn bản, chỉ đọc | BR-44 |
| Tên sách | Văn bản, chỉ đọc | Cột bảng |
| Loại sách | Văn bản, chỉ đọc | Giá trị từ danh mục Loại sách |
| Số lượng | Số, chỉ đọc | Rê chuột hoặc chạm hiển thị "Khả dụng: n" (OQ-28) |
| Ghi chú | Văn bản, chỉ đọc | Tối đa 500 ký tự, cắt hiển thị và xem đủ khi rê chuột |
| Thao tác | Nút | Sửa, Xóa |
| Thêm sách | Nút chính | Mở hộp thoại bên dưới |
| Loại sách, Cột | Nút phụ | Mở SCR-24, SCR-25 |
| Tìm, lọc Loại, lọc Cột | Ô nhập, danh sách | Tìm theo mã sách hoặc tên sách; mặc định xếp theo Cột tăng dần rồi Mã sách [ĐX] |

**Hộp thoại Thêm / Sửa sách (SCR-21a)** [YC]

```text
+----------- Thêm / Sửa sách ------------+
| Cột *         [ Chọn cột          v ]   |
| Mã sách *     [______________________]  |
| Tên sách *    [______________________]  |
| Loại sách *   [ Chọn loại         v ]   |
| Số lượng *    [____]                    |
| Ghi chú       [______________________]  |
|                    [ Hủy ]  [ Lưu ]     |
+----------------------------------------+
```

| Trường | Kiểu | Bắt buộc | Kiểm tra |
|---|---|---|---|
| Cột | Danh sách | Có | Chỉ chọn từ danh mục (BR-45) |
| Mã sách | Chữ, 1–20 ký tự | Có | Duy nhất (BR-44) |
| Tên sách | Chữ, 1–200 ký tự | Có | |
| Loại sách | Danh sách | Có | Chỉ chọn từ danh mục (BR-45) |
| Số lượng | Số nguyên | Có | ≥ 0, không nhỏ hơn số giao dịch mở (BR-30) |
| Ghi chú | Chữ, tối đa 500 ký tự | Không | |

**Hộp thoại xác nhận xóa**

```text
+------------- Xác nhận xóa -------------+
| Xóa "<Tên sách>"?                      |
| Dữ liệu sẽ bị xóa vĩnh viễn khỏi CSDL  |
| và không thể khôi phục.                |
|                [ Hủy ]  [ Xác nhận ]   |
+----------------------------------------+
```

Nút Hủy là mặc định trong hộp thoại xóa [ĐX]. Sách còn giao dịch mở thì hiển thị thông báo chặn xóa (BR-32).

#### SCR-22 – Phê duyệt mượn trả

- Tab: **Chờ duyệt mượn** · **Chờ duyệt trả** · **Quá hạn** (nền cảnh báo, kèm số đếm) · **Lịch sử** [ĐX].
- Cột: Người mượn, Vai trò, Lớp/Khoa, SĐT, Mã sách, Tên sách, Cột, Ngày mượn, Hạn trả, Ngày yêu cầu, Số ngày trễ.
- Yêu cầu cũ nhất đứng đầu [ĐX].
- Bấm dòng mở chi tiết (SCR-22a) với nút **Xác nhận** và **Từ chối**.
- **Từ chối** mở ô Lý do *, bộ đếm ký tự; nút gửi chỉ bật khi đủ 10 ký tự.

#### SCR-23 – Danh sách thành viên

Tìm theo họ tên hoặc số điện thoại; lọc Vai trò, Trạng thái. Cột: Họ tên, Vai trò, Lớp/Khoa, SĐT, Trạng thái, Số sách đang mượn, Thao tác. **Không hiển thị nút duyệt.** Không hiển thị đầy đủ số CCCD [ĐX]. Danh sách chỉ gồm người mượn [ĐX].

Đầu danh sách có nút **Xuất Excel** và **Nhập Excel** (UC-25, SCR-26). Cột Thao tác có nút **Đặt lại mật khẩu** (UC-17) và **Tạo đơn mượn/trả** (UC-18, UC-19) [YC]; cả hai bị vô hiệu với tài khoản Bị khóa, nút Tạo đơn còn bị vô hiệu với tài khoản chưa Đã duyệt [ĐX].

**Hộp thoại Đặt lại mật khẩu (SCR-23a)**

```text
+---------------- Đặt lại mật khẩu ----------------+
| [Ảnh]  Họ tên, Vai trò, Lớp/Khoa                 |
|        Số điện thoại, CCCD: ********0001         |
| [ ] Đã xác minh danh tính *                      |
| Mật khẩu mới *         [______________________]  |
| Xác nhận mật khẩu *    [______________________]  |
|                          [ Hủy ]  [ Đặt lại ]    |
+--------------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| Thông tin đối chiếu | Ảnh và chữ, chỉ đọc | Lấy từ hồ sơ; CCCD chỉ hiện 4 số cuối |
| Đã xác minh danh tính | Ô chọn | Bắt buộc (BR-40) |
| Mật khẩu mới | Ô mật khẩu | Bắt buộc, BR-06, có nút ẩn/hiện |
| Xác nhận mật khẩu | Ô mật khẩu | Bắt buộc, trùng Mật khẩu mới |
| Hủy | Nút phụ | Đóng, không thay đổi |
| Đặt lại | Nút chính | Chỉ bật khi đã tích xác minh và nhập đủ hai ô. Thành công: "Đã đặt lại mật khẩu cho {Họ tên}. Người dùng phải đổi mật khẩu khi đăng nhập." |

#### SCR-24 – Danh mục Loại sách [YC]

```text
+-----------------------------------------------------+
| Tìm [__________]                  [+ Thêm loại]     |
| STT | Tên loại sách      | Số sách | Thao tác       |
|  1  | TIN                |   12    | [Sửa] [Xóa]    |
+-----------------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| Tên loại sách | Chữ, 1–50 ký tự | Bắt buộc, duy nhất (BR-46); nhập ở hộp thoại Thêm/Sửa với nút Hủy, Lưu |
| Số sách | Số, chỉ đọc | Số đầu sách đang dùng loại này |
| Xóa | Nút nguy hiểm | Loại đang có sách: hiện "Loại này đang có {n} sách, hãy chuyển sách sang loại khác trước"; chưa có sách: hộp thoại xác nhận (BR-47) |

#### SCR-25 – Danh mục Cột [YC]

Bố cục giống SCR-24, các cột: STT, Cột, Số sách, Thao tác. Giá trị Cột bắt buộc, duy nhất, 1–10 ký tự (BR-46); sắp xếp theo số tăng dần. Đổi giá trị Cột áp dụng cho sách đang dùng, không đổi lịch sử mượn (BR-48). Xóa theo BR-47.

#### SCR-26 – Nhập Excel thành viên [YC]

```text
+--------------- Nhập Excel: Danh sách thành viên ---------------+
| Bước 1  Chọn tệp      [Tải tệp mẫu]   [Chọn tệp .xlsx] [Kiểm tra] |
| Bước 2  Xem trước     Tổng 120 | Hợp lệ 115 | Lỗi 5               |
|         Dòng | Giá trị chính | Kết quả (Thêm mới/Cập nhật/Lỗi: lý do) |
| Bước 3  Kết quả       Đã ghi 115, lỗi 5                           |
|         [Tải tệp lỗi]   [Tải tệp mật khẩu tạm (chỉ thành viên)]  |
|                         [Hủy]   [Xác nhận nhập]   [Đóng]         |
+------------------------------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| Tải tệp mẫu | Nút phụ | Tệp .xlsx có sẵn tiêu đề cột đúng thứ tự và một dòng ví dụ |
| Chọn tệp | Tải tệp | .xlsx, tối đa 5 MB, tối đa 2000 dòng (BR-59) |
| Kiểm tra | Nút chính | Kiểm tra từng dòng, chưa ghi dữ liệu |
| Bảng xem trước | Bảng, chỉ đọc | Hiển thị tối đa 20 dòng đầu và toàn bộ dòng lỗi kèm lý do |
| Xác nhận nhập | Nút chính | Chỉ bật khi có ít nhất một dòng hợp lệ (BR-60) |
| Tải tệp lỗi | Nút phụ | Hiện khi có dòng lỗi; tệp gồm dòng gốc kèm cột "Lý do lỗi" |
| Tải tệp mật khẩu tạm | Nút phụ | Chỉ khi nhập thành viên; tải được một lần (BR-63) |

Định dạng tệp mẫu và quy tắc kiểm tra từng dòng tại mục 9.5.

#### SCR-27 – Tạo đơn mượn/trả [YC]

```text
+--------------------------------------------------------------------+
| Thành viên [Tìm họ tên / SĐT / CCCD ______] [Tìm]                  |
| [Ảnh] Lê Văn C · HSSV · CNTT01 · 0900000001 · Đang giữ 1/2         |
| [!] Có 1 sách quá hạn                                              |
| [Tạo đơn mượn]  [Tạo đơn trả]                                      |
+--------------------------------------------------------------------+
| TẠO ĐƠN MƯỢN:  Tìm sách [______] [Tìm]                             |
| Mã sách | Tên sách      | Cột | Còn | [Thêm vào đơn]                 |
| Trong đơn: Mã sách | Tên sách | Cột | Ngày mượn | Hạn trả | [Bỏ]     |
|                                          [Hủy]   [XÁC NHẬN]        |
+--------------------------------------------------------------------+
| TẠO ĐƠN TRẢ:  [ ] Mã sách | Tên sách | Cột | Ngày mượn | Hạn trả | Trễ |
|                                          [Hủy]   [XÁC NHẬN]        |
+--------------------------------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| Tìm thành viên | Ô nhập | Theo họ tên, số điện thoại hoặc số CCCD; kết quả che CCCD còn 4 số cuối |
| Thẻ thành viên | Chỉ đọc | Ảnh đã duyệt, họ tên, vai trò, lớp/khoa, SĐT, số sách đang giữ (x/2), cảnh báo quá hạn |
| Tab Tạo đơn mượn | Tab | Chỉ bật khi thành viên Đã duyệt, không Bị khóa (BR-51) |
| Tìm sách, Thêm vào đơn | Ô nhập, nút | Chỉ thêm sách còn khả dụng; tối đa số quyển còn được mượn |
| Phiếu mượn | Chỉ đọc | Ngày mượn là ngày hiện tại, hạn trả theo BR-17; không sửa được |
| Tab Tạo đơn trả | Tab | Liệt kê giao dịch Đang mượn có ô chọn; dòng Chờ duyệt trả hiện nút "Xử lý tại SCR-22" |
| Xác nhận | Nút chính | Thành công: "Đã tạo đơn cho {Họ tên}" kèm số giao dịch; lỗi hiển thị lý do tương ứng BR-51, BR-52 |

#### SCR-28 – Duyệt ảnh đại diện [YC]

```text
+--------------------------------------------------------------------+
| Họ tên      | Vai trò | Lớp/Khoa | Ngày gửi   | Ảnh cũ | Ảnh mới | [Xem] |
+--------------------------------------------------------------------+
| Hộp thoại SCR-28a                                                  |
| [Ảnh hiện tại]        [Ảnh mới]                                    |
| Họ tên, vai trò, lớp/khoa                                          |
|                         [Đóng]  [Từ chối]  [Duyệt]                 |
+--------------------------------------------------------------------+
```

| Thành phần | Kiểu | Ràng buộc / Hành vi |
|---|---|---|
| Danh sách yêu cầu | Bảng | Chỉ yêu cầu Chờ duyệt ảnh; cũ nhất trước; ảnh thu nhỏ, bấm để phóng to |
| Duyệt | Nút chính | Ảnh mới thay ảnh cũ ngay, gửi TB-12 |
| Từ chối | Nút nguy hiểm | Mở ô Lý do (bắt buộc, ≥ 10 ký tự, có bộ đếm), nút gửi chỉ bật khi đủ ký tự (BR-57) |

### 8.6. Phó hiệu trưởng

#### SCR-30 – Dashboard PHT

| Chỉ số | Cách tính |
|---|---|
| Số thành viên | Tài khoản người mượn Đã duyệt |
| Số xin duyệt | Tài khoản Chờ duyệt (bấm để mở SCR-31) |
| Số thành viên đang mượn sách | Số người khác nhau có giao dịch Đang mượn hoặc Chờ duyệt trả |
| Tổng số sách | Tổng Số lượng |
| Số sách đang mượn | Giao dịch Đang mượn + Chờ duyệt trả |

#### SCR-31 – Quản lý thành viên

```text
+----------------------------------------------------------------+
| Tab: [Chờ duyệt (3)] [Đã duyệt] [Bị từ chối]                   |
| Họ tên | Vai trò | Lớp/Khoa | SĐT | Ngày đăng ký | [Xem]       |
+----------------------------------------------------------------+
| CHI TIẾT HỒ SƠ                                                 |
| [Ảnh]  Họ tên, Vai trò, Lớp/Khoa, Năm sinh, SĐT, Số CCCD       |
|                                  [ Từ chối ]  [ Duyệt ]        |
+----------------------------------------------------------------+
```

- Bấm ảnh để phóng to.
- **Duyệt**: hỏi xác nhận [ĐX]. **Từ chối**: bắt buộc lý do ≥ 10 ký tự.
- Xử lý xong tự quay về danh sách và cập nhật số đếm.

#### SCR-32 – Quản lý sách (chỉ xem)

Giống bảng SCR-21 (cùng các cột STT, Cột, Mã sách, Tên sách, Loại sách, Số lượng, Ghi chú) nhưng **không có** nút Thêm, Sửa, Xóa, Loại sách, Cột, Xuất Excel, Nhập Excel [ĐX].

### 8.7. Admin

#### SCR-40 – Dashboard Admin

- Thẻ **Tổng số Users**: mọi tài khoản, kèm phân rã theo vai trò và trạng thái [ĐX].
- Bảng **Lịch sử hành động**: Thời gian, Người thực hiện, Vai trò, Hành động, Đối tượng, Lý do. Lọc theo loại và khoảng ngày. Chỉ đọc.

#### SCR-41 – Phân quyền

| Thành phần | Mô tả [ĐX] |
|---|---|
| Danh sách tài khoản | Họ tên, vai trò, trạng thái |
| Tạo tài khoản nội bộ | Họ tên, SĐT (tên đăng nhập), CCCD (tùy chọn), vai trò (Thủ thư/PHT/Admin), mật khẩu tạm |
| Thao tác | Đổi vai trò nội bộ, Khóa/Mở khóa, Đặt lại mật khẩu |
| Bảng quyền | Hiển thị ma trận mục 2.2 dạng chỉ đọc; cấu hình chi tiết để giai đoạn sau |
| Lịch nghỉ | Danh sách ngày nghỉ lễ: Ngày (dd/MM/yyyy, duy nhất), Ghi chú; thêm, xóa [ĐX] |

Admin không duyệt tài khoản thay PHT.

---

## 9. Yêu cầu dữ liệu và thông báo

### 9.1. Mô hình dữ liệu khái niệm

```mermaid
erDiagram
    TAI_KHOAN ||--o{ GIAO_DICH_MUON : "tạo"
    SACH |o--o{ GIAO_DICH_MUON : "thuộc"
    LOAI_SACH ||--o{ SACH : "phân loại"
    COT_SACH ||--o{ SACH : "xếp tại"
    TAI_KHOAN ||--o{ YC_DOI_ANH : "gửi"
    KHOA |o--o{ TAI_KHOAN : "trực thuộc"
    TAI_KHOAN ||--o{ THONG_BAO : "nhận"
    TAI_KHOAN ||--o{ NHAT_KY : "thực hiện"
```

### 9.2. Từ điển dữ liệu

| Thực thể | Thuộc tính chính |
|---|---|
| Tài khoản | ID, Họ tên, SĐT (duy nhất, tên đăng nhập), CCCD (duy nhất khi có), Mật khẩu (băm), Buộc đổi mật khẩu, Vai trò, Lớp, Năm sinh, Khoa, Ảnh (đã duyệt), Trạng thái, Lý do từ chối, Người duyệt, Ngày duyệt, Thời điểm đồng ý xử lý dữ liệu, Ngày tạo |
| Sách | ID, Mã sách (duy nhất), Cột, Tên sách, Loại sách, Số lượng, Ghi chú, Ngày tạo, Ngày sửa |
| Giao dịch mượn | ID, Người mượn, Sách (để trống nếu sách đã xóa), Mã sách (bản sao), Tên sách (bản sao), Cột (bản sao), Nguồn tạo (Người mượn hoặc Thủ thư), Người tạo hộ, Ngày mượn, Hạn trả, Người duyệt mượn, Ngày duyệt mượn, Ngày yêu cầu trả, Người duyệt trả, Ngày trả, Trạng thái, Lý do từ chối |
| Loại sách | ID, Tên loại (duy nhất) |
| Cột | ID, Giá trị cột (duy nhất) |
| Yêu cầu đổi ảnh | ID, Tài khoản, Ảnh mới, Trạng thái, Người duyệt, Ngày xử lý, Lý do từ chối, Ngày gửi |
| Ngày nghỉ | ID, Ngày (duy nhất), Ghi chú |
| Thông báo | ID, Người nhận, Loại, Nội dung, Liên kết, Đã đọc, Thời điểm |
| Nhật ký | ID, Người thực hiện, Hành động, Đối tượng, Lý do, Thời điểm |

Thông tin mở rộng của sách (tác giả, ISBN, nhà xuất bản, ảnh bìa) chưa được yêu cầu (OQ-14).

### 9.3. Danh mục thông báo

| Mã | Sự kiện | Người nhận | Nguồn |
|---|---|---|---|
| TB-01 | Có hồ sơ đăng ký mới/gửi lại | PHT | [ĐX] |
| TB-02 | Tài khoản được duyệt | Người đăng ký | [BB] |
| TB-03 | Tài khoản bị từ chối (kèm lý do) | Người đăng ký | [ĐX] |
| TB-04 | Có yêu cầu mượn | Thủ thư | [BB] |
| TB-05 | Có yêu cầu trả | Thủ thư | [BB] |
| TB-06 | Kết quả duyệt mượn | Người mượn | [ĐX] |
| TB-07 | Kết quả duyệt trả | Người mượn | [ĐX] |
| TB-08 | Sắp đến hạn trả | Người mượn | [ĐX] |
| TB-09 | Sách quá hạn | Người mượn, Thủ thư | [ĐX] (cảnh báo Thủ thư là [BB]) |
| TB-10 | Thủ thư tạo đơn mượn/trả hộ | Thành viên | [YC] (nội dung thông báo [ĐX]) |
| TB-11 | Có yêu cầu đổi ảnh đại diện | Thủ thư | [YC] (thông báo [ĐX]) |
| TB-12 | Kết quả duyệt đổi ảnh (từ chối kèm lý do) | Người mượn | [ĐX] |
| TB-13 | Thủ thư đã nhập {n} thành viên từ Excel, đã duyệt sẵn (một thông báo cho mỗi lần nhập) | PHT | [ĐX] |
| TB-14 | Yêu cầu mượn bị tự hủy do quá thời hạn chờ duyệt | Người mượn | [ĐX] |

TB-08 và TB-09 gửi một lần cho mỗi giao dịch, tạo tự động đầu ngày.

### 9.4. Dữ liệu danh mục khởi tạo [YC]

**Loại sách** (33 giá trị, theo thứ tự Thủ thư cung cấp). Chữ viết tắt giữ nguyên, tên đầy đủ do Thủ thư bổ sung (OQ-23).

| STT | Loại sách | STT | Loại sách | STT | Loại sách |
|:-:|---|:-:|---|:-:|---|
| 1 | QLKD | 12 | CNOT | 23 | Hồ Chí Minh |
| 2 | QLNS | 13 | CĐT | 24 | VHVN |
| 3 | Giáo trình CNOT | 14 | UDPM | 25 | VH - Âu Mỹ |
| 4 | TIN | 15 | TKĐH | 26 | VH Đông Á |
| 5 | PL | 16 | Giáo trình | 27 | Tạp chí |
| 6 | T.A | 17 | nấu ăn | 28 | nông nghiệp |
| 7 | tiếng anh | 18 | Y tế sức khỏe | 29 | VH |
| 8 | tiếng trung | 19 | Lý luận VH | 30 | Khéo tay |
| 9 | tiếng nga | 20 | Luật và NC | 31 | Đảng |
| 10 | tiếng pháp | 21 | VH - DL | 32 | SGK 9 |
| 11 | tiếng nhật | 22 | Nhân vật lịch sử | 33 | tiếng hàn |

Danh sách Thủ thư cung cấp có 34 mục; "tiếng trung" xuất hiện hai lần, hệ thống chỉ nạp một lần. Còn các điểm cần Thủ thư xác nhận: "T.A" và "tiếng anh" có phải một loại; "Giáo trình", "Giáo trình CNOT" và "CNOT" là ba loại riêng hay trùng nhau (OQ-23).

**Cột** (59 giá trị): 1 đến 39 và 54 đến 73. Danh sách Thủ thư cung cấp ban đầu ghi 57 hai lần và chưa có Cột 58 đến 73. Theo tệp sách thực tế, sách tiếng Trung có mã thuộc Cột 58 đến 73 (ví dụ `59-A/04` là Cột 59) nhưng Thủ thư gộp chung vào một sheet "tiếng trung (58)" để quản lý theo Loại sách; vì vậy Cột lấy theo số đầu của Mã sách, Loại sách là tiếng Trung (OQ-30). Các số 40 đến 53 không có trong danh sách, cần xác nhận là cố ý (OQ-24).

### 9.5. Quy cách tệp Excel [ĐX]

| Tệp | Cột theo thứ tự | Ghi chú |
|---|---|---|
| Xuất và mẫu nhập **sách** (hoãn cùng UC-24) | STT, Cột, Mã sách, Tên sách, Loại sách, Số lượng, Ghi chú | Cũng là cấu trúc của tệp Sach_chuan_hoa dùng để nạp ban đầu (mục 9.6). Khi nhập, cột STT được bỏ qua |
| Xuất **thành viên** | STT, Họ và tên, Vai trò, Lớp/Khoa, Năm sinh, Số điện thoại, Số CCCD (che còn 4 số cuối), Trạng thái, Số sách đang mượn | Chỉ người mượn; không dùng làm tệp nhập |
| Mẫu nhập **thành viên** | STT, Họ và tên, Số điện thoại, Vai trò, Lớp, Năm sinh, Khoa, Số CCCD | Lớp, Năm sinh chỉ cho HSSV; Khoa chỉ cho Cán bộ, Nhân viên, Giảng viên |
| Tệp lỗi | Các cột của tệp nhập, thêm cột "Số dòng" và "Lý do lỗi" | Do hệ thống sinh sau khi nhập |
| Tệp mật khẩu tạm | Họ và tên, Số điện thoại, Mật khẩu tạm | Tải một lần, chỉ khi nhập thành viên |

**Kiểm tra từng dòng khi nhập sách (áp dụng khi làm UC-24; phiên bản này dùng khi nạp ban đầu):** *Lỗi* – đủ Cột, Mã sách, Tên sách, Loại sách, Số lượng (BR-29); Cột và Loại sách có trong danh mục; Mã sách đúng cấu trúc Cột-Hàng-Vị trí, số Cột trong mã bằng cột Cột và không trùng dòng khác trong tệp (BR-44); Số lượng là số nguyên ≥ 0 và không nhỏ hơn số giao dịch mở (BR-30); Ghi chú không quá 500 ký tự. *Cảnh báo* – Tên sách trùng với sách khác ở Mã sách khác; Ghi chú có "thiếu" hoặc "thay sách khác"; Mã sách có hậu tố chữ (BR-69).

**Kiểm tra từng dòng khi nhập thành viên:** Họ và tên, Số điện thoại (BR-05, chưa có tài khoản, không trùng dòng khác trong tệp), Vai trò (một trong 4 giá trị), Số CCCD (bắt buộc với HSSV, BR-04); HSSV phải có Lớp và Năm sinh, vai trò còn lại phải có Khoa thuộc danh mục (BR-02, BR-03).

Tên tệp xuất dùng thời gian giờ Việt Nam. Ô dữ liệu xử lý theo BR-65.

### 9.6. Nạp danh mục sách ban đầu [ĐX]

Thủ thư cung cấp tệp "Danh sách sách thư viện" gồm 26 sheet, mỗi sheet một nhóm Cột, bố cục không thống nhất. Tệp này không nhập trực tiếp. Phiên bản này **không có chức năng nhập Excel sách**; thay vào đó danh mục được chuyển đổi và nạp **một lần** từ tệp `Sach_chuan_hoa_thu_C-Libary.xlsx` (sheet `Sach_chuan_hoa`), sau đó Thủ thư đối chiếu với kệ sách (OQ-33, BR-70).

**Quy tắc chuyển đổi (theo xác nhận của Thủ thư)**

1. Mỗi Mã sách là một dòng, Số lượng 1 (OQ-29).
2. Mã sách đọc theo Cột-Hàng-Vị trí (`7B-18` là Cột 7, hàng B, vị trí 18). Giữ mã như trên gáy sách, chỉ bỏ khoảng trắng. Mã `59-A/04` … trong sheet "tiếng trung (58)" **không sai**: sách thuộc Cột 59 đến 73, Thủ thư gộp vào sheet 58 để quản lý theo Loại sách (OQ-30).
3. Dòng ghi khoảng mã ("7D- 110 đến 153" nghĩa là từ `7D-110` đến `7D-153` đều là cùng một tên sách) được mở thành từng mã.
4. Sheet tiếng Nhật, Cột 6, dòng chưa có mã: STT 1 đến 10 là hàng A (`6A-1`…), 13 đến 23 hàng B, 24 đến 59 hàng C, 60 đến 80 hàng D. Cột 7, dòng 90 đến 106 (STT 1 đến 17) là `7A-1` đến `7A-17`. Sách "em độc thân em quyến rũ" có mã `31L-41`.
5. Dòng "Tổng" trong tệp gốc là số đếm sách của Thủ thư: không nạp, dùng để đối chiếu số lượng (sheet `Doi_chieu_tong`).
6. Dòng có mã nhưng không có tên sách, hoặc có tên nhưng không có mã: **loại bỏ**, liệt kê ở sheet `Da_loai_bo`.
7. Tên sách và Ghi chú chuẩn hóa khoảng trắng; giữ nguyên chữ hoa/thường và chính tả để Thủ thư sửa sau.

**Kết quả chuyển đổi thử (10/12/2026)**

| Chỉ tiêu | Giá trị |
|---|---|
| Dòng sẵn sàng nạp (sheet Sach_chuan_hoa) | 4.021 |
| Dòng bị loại bỏ (sheet Da_loai_bo): có mã không có tên | 36 |
| Dòng bị loại bỏ: có tên không có mã hoặc mã không đọc được | 6 |
| Dòng đã gán mã theo quy ước ở mục 4 (nằm trong tệp nạp) | 99 |
| Đối chiếu với dòng "Tổng" của tệp gốc (sheet Doi_chieu_tong) | 26 / 44 dòng khớp; 18 dòng lệch cần Thủ thư kiểm tra sau khi nạp |

Các dòng lệch phần lớn do số "Tổng" nhập tay chưa cập nhật hoặc sách đã chuyển sheet (ví dụ ghi chú "chuyển sang CĐT"); không chặn việc nạp.

**Bản đồ Loại sách (đề xuất, Thủ thư đối chiếu sau khi nạp – OQ-31)**

| Loại sách | Cột | Sheet nguồn | Số dòng | Độ tin cậy |
|---|---|---|---|---|
| QLKD | 1–3 | QLKD-QLNS (1-3) | 288 | Thấp |
| Giáo trình CNOT | 4 | Giáo trình CNOT,TIN, PL, T.A(4) | 51 | Cao |
| TIN | 4 | Giáo trình CNOT,TIN, PL, T.A(4) | 3 | Trung bình |
| PL | 4 | Giáo trình CNOT,TIN, PL, T.A(4) | 5 | Trung bình |
| T.A | 4 | Giáo trình CNOT,TIN, PL, T.A(4) | 4 | Trung bình |
| tiếng anh | 5 | tiếng trung, anh pháp, nga  (5) | 61 | Trung bình |
| tiếng trung | 5, 58–73 | tiếng trung (58); tiếng trung, anh pháp, nga  (5) | 63 | Trung bình |
| tiếng nga | 5 | tiếng trung, anh pháp, nga  (5) | 1 | Trung bình |
| tiếng pháp | 5 | tiếng trung, anh pháp, nga  (5) | 4 | Trung bình |
| tiếng nhật | 6–11, 56 | Tiếng nhật ( 6-11 & cột 56) | 910 | Cao |
| CNOT | 12 | CNOT ( 12) | 157 | Cao |
| CĐT | 13 | CĐT (13) | 73 | Cao |
| UDPM | 14 | UDPM, TKĐH ( 14,15) | 54 | Cao |
| TKĐH | 15 | UDPM, TKĐH ( 14,15) | 57 | Cao |
| Giáo trình | 4, 16 | Giáo trình (16); Giáo trình CNOT,TIN, PL, T.A(4) | 67 | Thấp |
| nấu ăn | 17 | nấu ăn (17) | 114 | Cao |
| Y tế sức khỏe | 18–19 | Y tế sức khỏe (18-19) | 160 | Cao |
| Lý luận VH | 19 | Lý Luận VH (19E) | 19 | Cao |
| Luật và NC | 19 | Luạt và NC (19 F&G) | 51 | Cao |
| VH - DL | 20 | VH - DL ( 20 E, F&G) | 83 | Cao |
| Nhân vật lịch sử | 20 | Nhân vật lịch sử (20H) | 25 | Cao |
| Hồ Chí Minh | 21 | Hồ Chí Minh (21E) | 17 | Cao |
| VHVN | 21–28 | VHVN (21- 28) | 698 | Cao |
| VH - Âu Mỹ | 29–31 | VH - ÂU Mỹ (29-31) | 153 | Cao |
| VH Đông Á | 32 | VH đông á (32) | 98 | Cao |
| Tạp chí | 33 | tạp chí (33 J ) | 50 | Cao |
| nông nghiệp | 33 | Nông nghiệp (33M) | 12 | Cao |
| VH | 34–38 | VH (34-38 J.K.L) | 479 | Cao |
| Khéo tay | 39 | Khéo tay (39) | 42 | Cao |
| Đảng | 54 | ĐẢNG (54) | 26 | Cao |
| SGK 9 | 55 | SGK 9 (55) | 76 | Cao |
| tiếng hàn | 57 | tiếng hàn (57) | 120 | Cao |

Độ tin cậy *Thấp*: QLKD và QLNS nằm chung Cột 1 đến 3 trong một sheet, chưa tách được nên tạm gán QLKD (QLNS 0 dòng); sheet Cột 4 chia theo hàng và từ khóa tên sách. *Trung bình*: sheet Cột 5 gán theo hàng và từ khóa (hàng A, B là tiếng Trung; hàng C, D là tiếng Anh). Thủ thư sửa Loại sách bằng chức năng Sửa sách sau khi nạp.

---

## 10. Yêu cầu phi chức năng [ĐX]

| Mã | Nhóm | Yêu cầu |
|---|---|---|
| NFR-01 | Hiệu năng | 95% thao tác phản hồi ≤ 3 giây với 200 người dùng đồng thời (OQ-15) |
| NFR-02 | Sẵn sàng | Uptime ≥ 99% trong giờ hoạt động của thư viện |
| NFR-03 | Bảo mật | HTTPS; mật khẩu băm (bcrypt/Argon2); phân quyền kiểm tra ở máy chủ; chống SQL Injection, XSS, CSRF; phiên hết hạn sau 30 phút không thao tác |
| NFR-04 | Dữ liệu cá nhân | Tuân thủ Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP: thông báo mục đích, ghi nhận đồng ý, hỗ trợ quyền xem/sửa/xóa, quy định thời gian lưu trữ. Pháp chế nhà trường xác nhận chi tiết (OQ-16) |
| NFR-05 | CCCD và ảnh | Mã hóa khi lưu; che số CCCD (chỉ hiện 4 số cuối) trừ PHT khi duyệt và Admin khi quản trị; ảnh không truy cập được bằng liên kết công khai |
| NFR-06 | Toàn vẹn | Hai người cùng mượn quyển cuối thì chỉ một yêu cầu thành công |
| NFR-07 | Sao lưu | Sao lưu hằng ngày, lưu tối thiểu 30 ngày; mất dữ liệu tối đa 24 giờ, khôi phục trong 8 giờ; diễn tập khôi phục trước khi vận hành |
| NFR-08 | Tương thích | Chrome, Edge, Firefox, Safari (2 phiên bản gần nhất); màn hình từ 360px |
| NFR-09 | Khả dụng | Người mượn mới tự đăng ký và gửi yêu cầu mượn không cần đào tạo |
| NFR-10 | Kiểm toán | Nhật ký không sửa/xóa được từ giao diện, lưu tối thiểu 12 tháng |
| NFR-11 | Thời gian | Dùng giờ Việt Nam (UTC+7); môi trường kiểm thử cho phép giả lập ngày |
| NFR-12 | Excel | Nhập tối đa 2000 dòng xử lý xong trong 60 giây; tệp xuất và tệp lỗi giữ trên máy chủ không quá 24 giờ; tệp mật khẩu tạm chỉ tải được một lần (OQ-27) |

> "Xóa vĩnh viễn" chỉ áp dụng cho thao tác xóa trong ứng dụng; bản sao lưu vẫn giữ dữ liệu theo chính sách NFR-07.

---

## 11. Kế hoạch và kịch bản UAT

### 11.1. Mục tiêu và người tham gia

Xác nhận hệ thống đáp ứng nghiệp vụ và **đủ điều kiện đưa vào sử dụng**.

| Vai trò UAT | Người thực hiện đề xuất |
|---|---|
| Trưởng nhóm UAT | BA (điều phối, quản lý lỗi) |
| Người mượn | Tối thiểu 1 HSSV, 1 Giảng viên, 1 Cán bộ/Nhân viên |
| Thủ thư | Thủ thư đang công tác |
| Phó hiệu trưởng | PHT hoặc người được ủy quyền |
| Admin / Hỗ trợ kỹ thuật | Bộ phận CNTT |

### 11.2. Điều kiện bắt đầu (Entry Criteria)

- [ ] Toàn bộ câu hỏi mở (mục 13.3) đã được chốt và tài liệu cập nhật.
- [ ] Đội phát triển đã kiểm thử hệ thống (SIT) xong, không còn lỗi S1/S2.
- [ ] Môi trường UAT sẵn sàng, giả lập được ngày hệ thống.
- [ ] Dữ liệu và tài khoản kiểm thử đã tạo.
- [ ] Người tham gia được hướng dẫn cách ghi nhận lỗi.

### 11.3. Tiêu chí nghiệm thu (Exit Criteria)

- [ ] 100% test case mức **P1** đạt.
- [ ] ≥ 95% test case mức **P2** đạt; trường hợp chưa đạt có phương án xử lý và thời hạn.
- [ ] Không còn lỗi S1, S2; lỗi S3, S4 được các bên đồng ý hoãn.
- [ ] 3 kịch bản đầu-cuối (11.6) đạt.
- [ ] Diễn tập sao lưu – khôi phục thành công.
- [ ] Biên bản nghiệm thu được ký.

| Mức lỗi | Định nghĩa |
|---|---|
| S1 Nghiêm trọng | Sập hệ thống, mất/lộ dữ liệu, vượt quyền |
| S2 Cao | Chức năng chính không dùng được, không có cách thay thế |
| S3 Trung bình | Sai chức năng nhưng có cách thay thế |
| S4 Thấp | Lỗi hiển thị, chính tả |

**Mức ưu tiên test case:** P1 bắt buộc để vận hành · P2 quan trọng · P3 bổ sung.

### 11.4. Dữ liệu kiểm thử (giả lập)

| Mã | Vai trò | Trạng thái | SĐT thử (tên đăng nhập) | CCCD thử |
|---|---|---|---|---|
| U1 | HSSV | Đã duyệt, chưa mượn |0900000001 | 000000000001 |
| U2 | Giảng viên | Đã duyệt |0900000002 | 000000000002 |
| U3 | HSSV | Chờ duyệt |0900000003 | 000000000003 |
| U4 | Nhân viên | Chờ duyệt |0900000004 | 000000000004 |
| TT | Thủ thư | Hoạt động |0900000011 | 000000000011 |
| PH | Phó hiệu trưởng | Hoạt động |0900000012 | 000000000012 |
| AD | Admin | Hoạt động |0900000013 | 000000000013 |

Mật khẩu thử do nhóm CNTT cấp riêng. Bổ sung từ phiên bản 0.11: U5 là HSSV Đã duyệt đang giữ 2 quyển; U6 là Giảng viên Bị khóa (SĐT 0900000005, 0900000006; CCCD 000000000005, 000000000006). SĐT `0900000099` và CCCD `000000000099` để trống cho đăng ký mới.

| Mã thử | Mã sách | Tên | Loại sách | Cột | Số lượng |
|---|---|---|---|---|---|
| B1 | TS001 | Cơ sở dữ liệu | TIN | 12 | 3 |
| B2 | TS002 | Lập trình C | TIN | 12 | 1 |
| B3 | TS003 | Mạng máy tính | TIN | 13 | 0 |
| B4 | TS004 | Toán rời rạc | Giáo trình | 5 | 2 |
| B5 | TS005 | Sách thử xóa | VH | 54 | 1 |

Tệp Excel thử: **F1** sách gồm 3 dòng mới hợp lệ; **F2** sách gồm 6 dòng (3 hợp lệ; 1 Loại sách không có trong danh mục; 1 Số lượng âm; 2 dòng trùng Mã sách trong tệp); **F3** thành viên gồm 3 dòng hợp lệ (SĐT 0900000101 đến 0900000103, CCCD 000000000101 đến 000000000103); **F4** thành viên gồm các dòng lỗi (SĐT của U1, SĐT sai định dạng, HSSV thiếu Lớp, Cán bộ thiếu Khoa, CCCD 11 số).

Trước mỗi test case, đưa dữ liệu về bộ gốc rồi tạo tiền đề nêu trong cột Thao tác; case ghi "tiếp UAT-xxx" dùng luôn dữ liệu của case đó. Cột **KQ** ghi Đạt/Không đạt. Test case gắn **(ĐX)** chỉ áp dụng khi đề xuất tương ứng được chấp thuận.

### 11.5. Kịch bản kiểm thử

#### A. Đăng ký và đăng nhập

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-001 | UC-01, BR-02 | Đăng ký HSSV đủ thông tin, SĐT 0900000099, CCCD 000000000099 | Tạo thành công, trạng thái Chờ duyệt, báo mượn/trả đang khóa | P1 | |
| UAT-002 | UC-01, BR-03 | Đăng ký Giảng viên đủ thông tin | Hiện Khoa, không hiện Lớp/Năm sinh; không nhập CCCD vẫn tạo thành công (BR-03) | P1 | |
| UAT-003 | BR-02, BR-03 | Lần lượt bỏ trống từng trường bắt buộc | Báo lỗi đúng trường, không tạo tài khoản | P1 | |
| UAT-004 | UC-01 | Đổi vai trò HSSV ↔ Cán bộ khi đang nhập | Trường riêng đổi đúng, trường chung giữ nguyên | P2 | |
| UAT-005 | BR-04 (ĐX) | Đăng ký bằng SĐT của U1; đăng ký HSSV bằng CCCD của U1 | Cả hai báo đã được đăng ký | P1 | |
| UAT-006 | BR-04, BR-05 (ĐX) | CCCD 11 số; SĐT 9 số; SĐT không bắt đầu bằng 0 | Từ chối và báo lỗi | P2 | |
| UAT-007 | BR-06 (ĐX) | Mật khẩu 7 ký tự; chỉ có chữ; xác nhận không khớp | Từ chối và báo lỗi | P2 | |
| UAT-008 | BR-07 (ĐX) | Tải tệp PDF; ảnh 6 MB; ảnh JPG 1 MB | Hai tệp đầu bị từ chối, tệp thứ ba được nhận | P2 | |
| UAT-009 | NFR-04 (ĐX) | Không tích đồng ý xử lý dữ liệu | Không đăng ký được | P1 | |
| UAT-010 | UC-02, BR-08 | U1 đăng nhập đúng SĐT và mật khẩu | Vào Dashboard người mượn | P1 | |
| UAT-011 | UC-02 | Sai mật khẩu; SĐT không tồn tại; nhập số CCCD thay cho SĐT | Cùng một thông báo lỗi chung | P1 | |
| UAT-012 | BR-09 (ĐX) | Sai 5 lần, lần 6 nhập đúng; thử lại sau 15 phút | Lần 6 bị khóa; sau 15 phút đăng nhập được | P2 | |
| UAT-013 | BR-10 | U3 đăng nhập, mở Thư viện | Xem được sách, nút Mượn bị khóa kèm lý do | P1 | |
| UAT-014 | UC-02 (ĐX) | Đổi mật khẩu, đăng xuất, đăng nhập lại; bấm Back sau đăng xuất | Chỉ mật khẩu mới dùng được; Back không vào lại được | P2 | |

#### B. Duyệt tài khoản

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-015 | UC-03 | PH mở danh sách chờ duyệt, xem hồ sơ U3 | Hiển thị đủ thông tin và ảnh | P1 | |
| UAT-016 | UC-03, BR-10, BR-13 | PH duyệt U3 | U3 thành Đã duyệt, nhận thông báo, mượn được | P1 | |
| UAT-017 | BR-12 | PH từ chối U4 với lý do trống; "Thiếu ảnh" (9 ký tự); 12 khoảng trắng | Không cho gửi | P1 | |
| UAT-018 | BR-12, BR-13 | PH từ chối U4 với "Ảnh bị mờ." (10 ký tự) | Bị từ chối; U4 nhận thông báo kèm lý do; mượn vẫn khóa | P1 | |
| UAT-019 | BR-14 (ĐX) | Sau UAT-018, U4 sửa ảnh và gửi lại | Về Chờ duyệt, xuất hiện lại ở danh sách PH | P2 | |
| UAT-020 | BR-11, BR-34 | TT và AD thử tìm nút duyệt, gọi thẳng đường dẫn duyệt | Không có nút; truy cập bị từ chối | P1 | |
| UAT-021 | BR-36 (ĐX) | Hai phiên PH cùng xử lý một hồ sơ | Phiên sau nhận báo đã xử lý, dữ liệu không đổi | P2 | |

#### C. Tra cứu và mượn sách

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-022 | UC-04 | U1 tìm "Lập trình" | Hiện B2 với mã sách, cột và số còn 1 | P1 | |
| UAT-023 | UC-04 (ĐX) | Tìm "co so du lieu"; tìm "zzzz" | Lần 1 ra B1; lần 2 báo không tìm thấy | P3 | |
| UAT-024 | UC-05, BR-17 | Ngày giả lập 26/11/2026, U1 bấm Mượn B1 | Phiếu đủ 7 thông tin; ngày gửi 26/11/2026, hạn trả dự kiến 03/12/2026 | P1 | |
| UAT-025 | UC-05, BR-20 | Xác nhận phiếu ở UAT-024 | Chờ duyệt mượn; TT nhận thông báo | P1 | |
| UAT-026 | UC-05 | Mở phiếu rồi bấm Hủy | Không tạo yêu cầu, số khả dụng không đổi | P2 | |
| UAT-027 | BR-15 | U1 gửi yêu cầu B1, B4 rồi thử B2 | Hai yêu cầu đầu được; yêu cầu thứ ba bị chặn | P1 | |
| UAT-028 | BR-15 | U1 đang mượn 2 quyển, trả 1 và được duyệt, mượn tiếp | Mượn được | P1 | |
| UAT-029 | BR-16 (ĐX) | U1 đã giữ B1, mượn B1 lần nữa | Bị chặn | P2 | |
| UAT-030 | BR-18 (ĐX) | U1 xem B3 (số lượng 0) | Không mượn được | P1 | |
| UAT-031 | BR-19, NFR-06 (ĐX) | U1 và U2 cùng mở phiếu B2, cùng xác nhận | Chỉ một người thành công; số khả dụng 0, không âm | P1 | |
| UAT-032 | BR-22 (ĐX) | U1 hủy yêu cầu B2 đang chờ | Đã hủy; số khả dụng trở lại 1 | P2 | |
| UAT-033 | BR-21 (ĐX) | U1 có sách quá hạn, thử mượn thêm | Bị chặn kèm lý do | P2 | |

#### D. Duyệt mượn, trả sách và quá hạn

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-034 | UC-07 | (tiếp UAT-025) TT duyệt yêu cầu của U1 | Đang mượn; ngày mượn là ngày duyệt, hạn trả = ngày duyệt + 7; U1 thấy trong danh sách; có nhật ký | P1 | |
| UAT-035 | UC-07, BR-12 | U1 có yêu cầu chờ duyệt; TT từ chối với lý do 9 ký tự | Không cho gửi | P1 | |
| UAT-036 | UC-07, BR-19 | U1 có yêu cầu chờ duyệt; TT từ chối với lý do hợp lệ | Từ chối mượn; số khả dụng hoàn lại; U1 thấy lý do | P1 | |
| UAT-037 | UC-06 | (tiếp UAT-034) U1 chọn dòng đang mượn, bấm Trả sách | Phiếu đủ thông tin, ngày mượn và hạn trả đúng ngày gốc | P1 | |
| UAT-038 | UC-06, BR-23 | (tiếp UAT-037) Xác nhận trả | Chờ duyệt trả; TT nhận thông báo; số khả dụng chưa tăng | P1 | |
| UAT-039 | UC-06 | (tiếp UAT-038) Thử gửi trả lần hai cho cùng giao dịch | Không thực hiện được | P2 | |
| UAT-040 | UC-08, BR-23 | (tiếp UAT-038) TT xác nhận trả | Đã trả; số khả dụng tăng 1; có ở lịch sử | P1 | |
| UAT-041 | UC-08, BR-12, BR-24 | U1 có yêu cầu chờ duyệt trả; TT từ chối với lý do hợp lệ | Về Đang mượn; U1 thấy lý do và gửi lại được | P1 | |
| UAT-042 | BR-27 (ĐX) | Mượn 26/11; đặt ngày 30/11, 01/12, 03/12 | 30/11 chưa sắp hạn; 01/12 và 03/12 là sắp đến hạn | P2 | |
| UAT-043 | BR-25, BR-26 | Mượn 26/11; đặt ngày 03/12 rồi 04/12 | 03/12 chưa trễ; 04/12 vào tab Quá hạn, trễ 1 ngày, có cảnh báo | P1 | |
| UAT-044 | BR-25 (ĐX) | Gửi trả 03/12, TT duyệt 05/12 | Không đánh dấu trả trễ | P2 | |
| UAT-045 | BR-25 | Gửi trả 05/12, TT duyệt cùng ngày | Đã trả, đánh dấu trễ 2 ngày; rời tab Quá hạn | P1 | |

#### E. Quản lý sách

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-046 | UC-09, BR-29 | TT thêm sách đủ 5 trường bắt buộc (Cột, Mã sách, Tên sách, Loại sách, Số lượng) | Có trong danh sách TT và trang Thư viện | P1 | |
| UAT-047 | BR-29 | Bỏ trống trường; số lượng -1; 1,5; chữ | Báo lỗi, không lưu | P1 | |
| UAT-048 | UC-09 | Sửa cột và số lượng B4 | Cập nhật đúng; biểu mẫu giống Thêm | P1 | |
| UAT-049 | BR-30 (ĐX) | B1 có 2 giao dịch mở, sửa số lượng thành 1 | Bị chặn | P2 | |
| UAT-050 | BR-31 | Xóa B5, bấm Hủy | Hộp thoại có cảnh báo vĩnh viễn; sách còn nguyên | P1 | |
| UAT-051 | BR-31 | Xóa B5, bấm Xác nhận | Sách bị xóa, không còn khi tìm kiếm | P1 | |
| UAT-052 | BR-32 (ĐX) | Xóa sách đang có người mượn | Bị chặn | P1 | |
| UAT-053 | BR-32 (ĐX) | Mượn và trả B5 xong, rồi xóa B5 | Lịch sử vẫn hiện mã sách, tên sách và cột | P2 | |
| UAT-054 | BR-28 | PH mở trang sách; PH và U1 gọi thẳng chức năng thêm/xóa | PH chỉ xem; mọi truy cập ghi bị từ chối | P1 | |

#### F. Dashboard, lịch sử, thành viên, quản trị

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-055 | SCR-10, BR-33 | Sau chuỗi giao dịch đã biết, U1 mở Dashboard | 4 chỉ số khớp tính tay | P1 | |
| UAT-056 | SCR-20 | TT mở Dashboard và đối chiếu danh sách | 5 chỉ số khớp công thức | P1 | |
| UAT-057 | SCR-30 | PH mở Dashboard; một người mượn 2 quyển | 5 chỉ số đúng; người đó chỉ được đếm một lần | P1 | |
| UAT-058 | UC-12, BR-37 | U1 xem lịch sử, thử truy cập giao dịch của U2 | Chỉ thấy dữ liệu của mình; truy cập khác bị từ chối | P1 | |
| UAT-059 | UC-13, BR-34 | TT mở danh sách thành viên | Xem được, không có nút Duyệt/Từ chối | P1 | |
| UAT-060 | UC-15, BR-35 | AD xem nhật ký sau các test duyệt, mượn, trả | Đủ người, hành động, đối tượng, thời điểm, lý do | P2 | |
| UAT-061 | UC-16 (ĐX) | AD tạo Thủ thư mới, đăng nhập lần đầu | Bắt buộc đổi mật khẩu; đúng quyền Thủ thư | P1 | |
| UAT-062 | UC-16 (ĐX) | AD đặt lại mật khẩu U1; khóa rồi mở khóa U2 | Hoạt động đúng; U2 không đăng nhập được khi bị khóa | P1 | |
| UAT-063 | UC-16 (ĐX) | Khóa Admin duy nhất | Bị chặn | P3 | |
| UAT-064 | UC-14 | Mở chuông sau khi có sự kiện | Đúng người nhận, đúng nội dung, đếm chưa đọc đúng | P1 | |

#### G. Phi chức năng

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-065 | NFR-08 | Đăng ký, mượn, trả trên điện thoại 360px và các trình duyệt | Dùng được, không vỡ giao diện | P2 | |
| UAT-066 | NFR-05 (ĐX) | TT xem thành viên; mở liên kết ảnh khi chưa đăng nhập | CCCD được che; ảnh không truy cập được | P1 | |
| UAT-067 | NFR-01 (ĐX) | CNTT chạy tải 200 người dùng | 95% thao tác ≤ 3 giây | P2 | |
| UAT-068 | NFR-07 (ĐX) | Sao lưu rồi khôi phục | Dữ liệu đầy đủ, trong 8 giờ | P1 | |

#### H. Quên mật khẩu

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-069 | UC-17, BR-38 | TT tìm U1 trong danh sách thành viên, tích xác minh, đặt mật khẩu mới hợp lệ | Báo đặt lại thành công | P1 | |
| UAT-070 | BR-41, BR-42 (ĐX) | (tiếp UAT-069) U1 đăng nhập bằng mật khẩu cũ, rồi bằng mật khẩu tạm | Mật khẩu cũ bị từ chối; mật khẩu tạm vào được màn hình bắt buộc đổi | P1 | |
| UAT-071 | BR-41 (ĐX) | (tiếp UAT-070) Nhập lại mật khẩu tạm làm mật khẩu mới, mở thử trang khác; sau đó đổi hợp lệ | Hai thao tác đầu bị chặn; đổi xong vào Dashboard, mật khẩu tạm hết hiệu lực | P1 | |
| UAT-072 | BR-06, BR-40 (ĐX) | Lần lượt: không tích xác minh; để trống; 7 ký tự; chỉ có chữ; xác nhận không khớp | Không lưu; mật khẩu cũ vẫn dùng được | P1 | |
| UAT-073 | BR-39 (ĐX) | TT tìm tài khoản PHT, Admin; gọi thẳng chức năng đặt lại cho các tài khoản đó | Không có trong danh sách; truy cập bị từ chối | P1 | |
| UAT-074 | BR-37, BR-38 | PH và U2 gọi thẳng chức năng đặt lại mật khẩu của U1 | Bị từ chối, mật khẩu không đổi | P1 | |
| UAT-075 | BR-42 (ĐX) | U1 nhập sai 5 lần bị khóa tạm; TT đặt lại; U1 đăng nhập ngay bằng mật khẩu tạm | Đăng nhập được | P2 | |
| UAT-076 | BR-42 (ĐX) | TT đặt lại cho U3 (Chờ duyệt); xem một tài khoản Bị khóa | U3 vẫn Chờ duyệt, mượn vẫn khóa; tài khoản Bị khóa không đặt lại được | P2 | |
| UAT-077 | BR-42 (ĐX) | U1 đang đăng nhập trên máy khác; TT đặt lại; U1 thao tác tiếp | Phiên cũ kết thúc, yêu cầu đăng nhập lại | P2 | |
| UAT-078 | BR-43 (ĐX) | (tiếp UAT-069) AD xem nhật ký | Có người thực hiện, tài khoản, thời điểm; không có mật khẩu | P1 | |

#### I. Danh mục Loại sách và Cột

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-079 | UC-22, BR-45 | TT thêm loại "Sách thử" | Có trong SCR-24 và chọn được ở form sách | P1 | |
| UAT-080 | UC-22, BR-46 (ĐX) | Thêm loại trùng (khác hoa thường hoặc dấu), để trống, 51 ký tự | Báo lỗi, không lưu | P2 | |
| UAT-081 | UC-22, BR-48 (ĐX) | Đổi tên loại đang có sách | Mọi sách của loại hiển thị tên mới | P1 | |
| UAT-082 | UC-22, BR-47 (ĐX) | Xóa loại đang có sách; chuyển hết sách sang loại khác rồi xóa | Lần 1 bị chặn kèm số sách; lần 2 có hộp thoại xác nhận và xóa được | P1 | |
| UAT-083 | UC-23, BR-46 (ĐX) | TT thêm Cột 58; thêm Cột 57; để trống; 11 ký tự | Cột 58 thêm được; ba trường hợp sau báo lỗi | P1 | |
| UAT-084 | UC-23, BR-48 (ĐX) | Đổi Cột 5 thành 5A (B4 đang ở cột 5 và có giao dịch cũ), rồi tạo giao dịch mới | Sách hiện 5A; giao dịch cũ giữ 5; giao dịch mới ghi 5A | P1 | |
| UAT-085 | UC-23, BR-47 (ĐX) | Xóa Cột đang có sách; xóa Cột không dùng | Lần 1 bị chặn kèm số sách; lần 2 xóa được sau xác nhận | P1 | |
| UAT-086 | BR-49, OQ-23, OQ-24 | Mở SCR-24, SCR-25 sau khi cài đặt | 33 Loại sách và 59 Cột; "tiếng trung" và Cột 57 mỗi giá trị một lần; Cột sắp 1 → 39, 54 → 73 | P1 | |
| UAT-087 | BR-45, BR-37 (ĐX) | PH và U1 gọi thẳng chức năng thêm, sửa, xóa Loại sách và Cột | Bị từ chối, dữ liệu không đổi | P1 | |

#### J. Quản lý sách theo form mới

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-088 | SCR-21, BRQ-23 | TT mở trang Quản lý sách | Bảng có đúng cột STT, Cột, Mã sách, Tên sách, Loại sách, Số lượng, Ghi chú; STT tự đánh số | P1 | |
| UAT-089 | BR-44, BR-29 | Thêm sách trùng Mã sách (khác hoa thường); thêm sách có Ghi chú 501 ký tự; thêm sách không có Ghi chú | Hai trường hợp đầu báo lỗi; trường hợp cuối lưu được | P1 | |
| UAT-090 | BR-29 | Lần lượt bỏ trống Cột, Mã sách, Tên sách, Loại sách, Số lượng | Báo lỗi đúng trường, không lưu | P1 | |
| UAT-091 | BR-45 | Mở ô Cột và Loại sách ở form | Chỉ chọn được giá trị trong danh mục, không nhập tự do | P2 | |
| UAT-092 | UC-04, UC-05, UC-06 | Xem Thư viện, phiếu mượn, phiếu trả, SCR-12, SCR-22 | Hiển thị Cột (và Mã sách); không còn nhãn "Vị trí" | P1 | |

#### K. Tạo đơn mượn/trả hộ

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-093 | UC-18, BR-50 | TT tạo đơn mượn B1 cho U1 | Giao dịch Đang mượn ngay, hạn trả mượn + 7, khả dụng B1 giảm, U1 nhận TB-10 | P1 | |
| UAT-094 | UC-18, BR-51 | Tạo một đơn gồm B1 và B4 cho U1; thử thêm quyển thứ ba | Hai giao dịch; quyển thứ ba bị chặn | P1 | |
| UAT-095 | BR-15, BR-51 | Tạo đơn mượn cho U5 (đang giữ 2 quyển) | Bị chặn | P1 | |
| UAT-096 | BR-51 | Tạo đơn cho U3 (Chờ duyệt) và U6 (Bị khóa) | Không tạo được, nêu lý do | P1 | |
| UAT-097 | BR-21, BR-51 (ĐX) | Tạo đơn mượn cho thành viên đang có sách quá hạn | Bị chặn kèm lý do | P2 | |
| UAT-098 | BR-16, BR-18 | Thêm B3 (hết) và đầu sách U1 đang giữ vào đơn | Cả hai bị chặn | P1 | |
| UAT-099 | NFR-06 | TT tạo đơn mượn B2 cho U1 trong lúc U2 gửi yêu cầu mượn B2 (còn 1 quyển) | Chỉ một giao dịch thành công, khả dụng không âm | P1 | |
| UAT-100 | BR-51 (ĐX) | Tìm cách sửa Thời gian mượn trên phiếu | Không sửa được, luôn là ngày hiện tại; hạn trả theo BR-17 | P2 | |
| UAT-101 | UC-19, BR-52 | TT tạo đơn trả B1 cho U1 trong hạn | Đã trả, khả dụng tăng 1, không trễ, U1 nhận TB-10, có ở lịch sử | P1 | |
| UAT-102 | UC-19, BR-25, BR-52 | Đặt ngày 05/12 (hạn 03/12), tạo đơn trả | Đã trả, đánh dấu trễ 2 ngày; rời tab Quá hạn | P1 | |
| UAT-103 | UC-19, BR-52 | Chọn giao dịch Chờ duyệt trả | Không tạo đơn mới, có lối sang SCR-22 | P2 | |
| UAT-104 | BR-53, BR-35, BR-37 | AD xem nhật ký sau UAT-093 và UAT-101; PH và U1 gọi thẳng chức năng tạo đơn hộ | Có bản ghi "Thủ thư tạo hộ" kèm người tạo và thành viên; hai tài khoản kia bị từ chối | P1 | |
| UAT-105 | SCR-20 | Đối chiếu Dashboard Thủ thư và Người mượn sau các đơn hộ | Các chỉ số khớp công thức | P2 | |

#### L. Đổi ảnh đại diện

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-106 | UC-20, BR-54 | U1 chọn ảnh JPG 1 MB, Gửi duyệt | Chờ duyệt ảnh; mọi nơi vẫn hiện ảnh cũ; TT nhận TB-11 | P1 | |
| UAT-107 | BR-56, BR-07 | U1 chọn tệp PDF; ảnh 6 MB | Bị từ chối, không tạo yêu cầu | P2 | |
| UAT-108 | UC-20, BR-55 | U1 gửi ảnh thứ hai khi đang chờ; sau đó hủy yêu cầu | Yêu cầu cũ bị thay thế, chỉ một yêu cầu chờ; hủy xong giữ ảnh cũ | P1 | |
| UAT-109 | UC-21, BR-54 | TT duyệt yêu cầu của U1 | Ảnh mới hiện ở hồ sơ, SCR-23, SCR-27, SCR-31; U1 nhận TB-12 | P1 | |
| UAT-110 | UC-21, BR-57 | TT từ chối với lý do 9 ký tự; rồi lý do hợp lệ | Lần 1 không cho gửi; lần 2 giữ ảnh cũ, U1 thấy lý do | P1 | |
| UAT-111 | BR-58 (ĐX) | Trong lúc có yêu cầu chờ của U1: TT đặt lại mật khẩu U1; PH mở hồ sơ U1 | Chỉ hiển thị ảnh đã được duyệt | P1 | |
| UAT-112 | BR-56 (ĐX) | U3 (Chờ duyệt) và tài khoản Bị từ chối mở SCR-04 | Không có nút Đổi ảnh; tài khoản Bị từ chối sửa ảnh qua luồng sửa hồ sơ | P2 | |
| UAT-113 | BR-36 (ĐX) | TT mở yêu cầu, U1 hủy trước khi TT bấm Duyệt | TT nhận POP-05, dữ liệu không đổi | P2 | |
| UAT-114 | BR-37 (ĐX) | PH và U2 gọi thẳng chức năng duyệt hoặc xem yêu cầu ảnh của U1 | Bị từ chối | P1 | |
| UAT-115 | BR-35 (ĐX) | AD xem nhật ký sau UAT-109 và UAT-110 | Có bản ghi duyệt và từ chối đổi ảnh | P2 | |

#### M. Xuất/Nhập Excel sách (hoãn, OQ-33)

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-116 | UC-24, BR-59 | TT xuất toàn bộ; đặt lọc Loại rồi xuất | Tệp đúng cột, số dòng, thứ tự; tệp lọc chỉ gồm kết quả lọc | Hoãn | |
| UAT-117 | BR-65 (ĐX) | Có sách tên bắt đầu "=1+1"; xuất | Ô hiển thị là văn bản, không tính công thức | Hoãn | |
| UAT-118 | UC-24 | Bấm Tải tệp mẫu | Tệp có đúng tiêu đề cột và một dòng ví dụ | Hoãn | |
| UAT-119 | UC-24, BR-61 | Nhập tệp F1 | Xem trước 3 hợp lệ; sau xác nhận thêm 3 sách | Hoãn | |
| UAT-120 | BR-61 | Nhập tệp có dòng Mã sách trùng sách đã có (đổi Tên, Cột, Số lượng) | Cập nhật đúng, không tạo bản trùng | Hoãn | |
| UAT-121 | BR-60, BR-61 | Nhập tệp F2 | Ghi 3 dòng hợp lệ; tệp lỗi nêu đúng số dòng và lý do của 3 dòng còn lại | Hoãn | |
| UAT-122 | BR-30, BR-61 | Nhập dòng đặt Số lượng nhỏ hơn số giao dịch mở | Dòng lỗi, số lượng không đổi | Hoãn | |
| UAT-123 | BR-59 | Nhập tệp .xls, .csv; tệp 6 MB; tệp 2001 dòng; tệp sai tiêu đề cột | Bị từ chối kèm thông báo, không ghi gì | Hoãn | |
| UAT-124 | BR-60 | Kiểm tra tệp rồi bấm Hủy ở bản xem trước | Không dữ liệu nào thay đổi | Hoãn | |
| UAT-125 | BR-61 | Nhập tệp thiếu một số sách hiện có | Sách không có trong tệp vẫn giữ nguyên | Hoãn | |
| UAT-126 | BR-35, BR-64, BR-37 | AD xem nhật ký; PH và U1 gọi thẳng chức năng nhập/xuất sách | Có bản ghi (người, tệp, số dòng, kết quả); hai tài khoản kia bị từ chối | Hoãn | |

#### N. Xuất/Nhập Excel thành viên

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-127 | UC-25, BR-64 | TT xuất danh sách thành viên | Chỉ 4 vai trò người mượn; không mật khẩu; CCCD che còn 4 số cuối; không có TT, PH, AD | P1 | |
| UAT-128 | BR-64 | Lọc trạng thái Đã duyệt rồi xuất | Tệp chỉ gồm thành viên đã duyệt | P2 | |
| UAT-129 | UC-25, BR-62 | Nhập tệp F3 | Tạo 3 tài khoản trạng thái Đã duyệt, mượn/trả mở ngay; PHT nhận TB-13 | P1 | |
| UAT-130 | BR-62 | Nhập dòng có SĐT của U1 | Dòng lỗi, tài khoản U1 không đổi | P1 | |
| UAT-131 | BR-02, BR-03, BR-05 | Nhập tệp F4 | Mỗi dòng báo đúng lỗi; không tạo tài khoản nào từ dòng lỗi | P1 | |
| UAT-132 | BR-63 | Kiểm tra mẫu nhập; sau nhập tải tệp mật khẩu tạm hai lần | Mẫu không có cột mật khẩu; lần 1 tải được (họ tên, SĐT, mật khẩu tạm); lần 2 bị từ chối | P1 | |
| UAT-133 | BR-63, BR-41 | Thành viên mới đăng nhập bằng SĐT và mật khẩu tạm | Bắt buộc đổi mật khẩu trước khi dùng chức năng khác | P1 | |
| UAT-134 | BR-62, UC-20 | Mở hồ sơ thành viên nhập từ Excel (PHT, Thủ thư); thành viên gửi ảnh qua UC-20 | Hiển thị "chưa có ảnh"; ảnh gửi đi cần Thủ thư duyệt | P2 | |
| UAT-135 | BR-65 (ĐX) | Nhập dòng có Họ tên bắt đầu bằng "=" | Lưu như văn bản, không tính công thức | P2 | |
| UAT-136 | BR-35, BR-64, BR-37 | AD xem nhật ký; PH và U1 gọi thẳng chức năng nhập/xuất thành viên | Có bản ghi; hai tài khoản kia bị từ chối | P1 | |

#### O. Hạn trả theo ngày duyệt, ngày nghỉ và tự hủy

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-137 | BR-17 (ĐX) | U1 gửi yêu cầu 26/11; đặt ngày 27/11, TT duyệt | Ngày mượn 27/11, hạn trả 04/12; thông báo TB-06 ghi hạn trả này | P1 | |
| UAT-138 | BR-17, BR-66 (ĐX) | AD khai báo 09/12/2026 là ngày nghỉ; TT duyệt ngày 02/12; sau đó duyệt một yêu cầu ngày 28/11 (Thứ Bảy) | Hạn trả 10/12 và 07/12 (dời sang ngày làm việc kế tiếp) | P1 | |
| UAT-139 | BR-67 (ĐX) | U1 gửi yêu cầu Thứ Hai 30/11, không ai duyệt, đặt ngày 02/12 hết ngày; U2 gửi Thứ Sáu 04/12 | Yêu cầu của U1 tự chuyển Đã hủy, khả dụng hoàn lại, U1 nhận TB-14; yêu cầu của U2 hết hạn chờ vào hết 08/12 | P2 | |
| UAT-140 | BR-66, BR-37 (ĐX) | AD thêm và xóa một ngày nghỉ; PH, TT, U1 gọi thẳng chức năng khai báo | AD thao tác được, có nhật ký; ba tài khoản kia bị từ chối | P2 | |

#### P. Mã sách theo Cột-Hàng-Vị trí, nạp dữ liệu ban đầu

| ID | Tham chiếu | Thao tác | Kết quả mong đợi | Mức | KQ |
|---|---|---|---|---|---|
| UAT-141 | BR-44 (ĐX) | Thủ thư thêm sách lần lượt có Mã sách `1-A/1`, `16A-01`, `28K - 01`, `1-B-23` với Cột tương ứng | Cả 4 sách được thêm; mã `28K - 01` lưu thành `28K-01` | P1 | |
| UAT-142 | BR-44 (ĐX) | Thêm sách `1-A/1`, sau đó thêm sách `1A-01` (cùng Cột, Hàng, Vị trí) | Lần thứ hai báo trùng Mã sách, không thêm | P1 | |
| UAT-143 | BR-44 (ĐX) | Thêm sách có Cột 2 nhưng Mã sách `3-A/01` | Báo "Cột không khớp Mã sách", không thêm | P1 | |
| UAT-144 | BR-16 (OQ-29) | U1 mượn sách `4-A/01` "Giáo trình công nghệ ô tô"; U1 gửi tiếp yêu cầu mượn `4-A/02` cùng tên | Chặn kèm lý do; mượn sách khác tên thì được | P1 | |
| UAT-145 | BR-68, BR-69 (ĐX) | Nhập sách tên có khoảng trắng thừa và trùng tên với sách khác (mã khác) | Xem trước báo cảnh báo, không báo lỗi; sau xác nhận vẫn ghi; tên lưu đã chuẩn hóa | Hoãn | |
| UAT-146 | BR-70, BR-44 (ĐX) | Nạp tệp Sach_chuan_hoa_thu (4.021 dòng) vào môi trường thử đã có 59 Cột | Hệ thống có 4.021 sách, không trùng mã, mọi Cột và Loại sách thuộc danh mục; nạp là một giao dịch (lỗi thì không ghi gì) | P1 | |
| UAT-147 | BR-59 (ĐX) | Nhập tệp quá 10.000 dòng; tệp quá 10 MB | Báo lỗi và dừng, không ghi | Hoãn | |
| UAT-148 | BR-70 (ĐX) | Đối chiếu số sách theo từng Cột với các dòng "Tổng" của tệp gốc (sheet Doi_chieu_tong) | Các dòng khớp thì bằng nhau; dòng lệch có giải thích; Thủ thư xác nhận | P1 | |

### 11.6. Kịch bản đầu-cuối (End-to-End)

**E2E-01 – Từ đăng ký đến trả sách**

| Bước | Vai trò | Hành động | Điểm kiểm tra |
|---|---|---|---|
| 1 | Người mới | Đăng ký HSSV | Chờ duyệt |
| 2 | PHT | Duyệt | Người mới nhận thông báo |
| 3 | Người mới | Tìm B1, gửi yêu cầu mượn | B1 còn 2 |
| 4 | Thủ thư | Duyệt mượn | Dashboard: đang mượn +1 |
| 5 | Người mới | Gửi yêu cầu trả | Chờ duyệt trả |
| 6 | Thủ thư | Xác nhận | B1 còn 3 |
| 7 | Admin | Xem nhật ký | Đủ các hành động bước 2–6 |

**E2E-02 – Các nhánh từ chối:** đăng ký → PHT từ chối → sửa và gửi lại (ĐX) → duyệt → mượn → Thủ thư từ chối → mượn lại → duyệt → trả → từ chối trả → trả lại → duyệt. Kiểm tra lý do, thông báo và số tồn ở từng bước.

**E2E-03 – Quá hạn:** mượn → giả lập qua hạn → cảnh báo ở người mượn và Thủ thư → chặn mượn thêm (ĐX) → trả → Thủ thư duyệt → gỡ chặn, lịch sử ghi trả trễ.

**E2E-04 – Tại quầy:** Thủ thư nhập danh mục Loại sách, Cột (đã khởi tạo) → kiểm tra danh mục sách đã nạp sẵn → nhập thành viên từ Excel → PHT duyệt → Thủ thư tạo đơn mượn hộ → ngày hạn → tạo đơn trả hộ trễ → kiểm tra Dashboard, lịch sử, nhật ký.

**E2E-05 – Đổi ảnh:** thành viên đã duyệt đổi ảnh → vẫn hiển thị ảnh cũ → Thủ thư từ chối kèm lý do → gửi ảnh khác → Thủ thư duyệt → ảnh mới hiển thị ở mọi màn hình, kiểm tra thông báo và nhật ký từng bước.

### 11.7. Điều kiện đưa vào vận hành (Go-live) [ĐX]

- [ ] Đạt tiêu chí nghiệm thu 11.3.
- [ ] Cài đặt danh mục Loại sách, 59 Cột (mục 9.4) và nạp danh mục sách một lần từ tệp Sach_chuan_hoa theo mục 9.6 (BR-70); Thủ thư đối chiếu với kệ sách, sửa Loại sách và xử lý các dòng ở sheet Da_loai_bo, Doi_chieu_tong.
- [ ] Nhập thành viên hiện có bằng tệp Excel (UC-25) và hoàn tất duyệt theo OQ-22.
- [ ] Ghi nhận các sách đang được mượn theo sổ giấy (OQ-17).
- [ ] Tạo tài khoản Admin, Thủ thư, PHT; đổi mọi mật khẩu thử; xóa dữ liệu thử.
- [ ] Hướng dẫn sử dụng cho 4 nhóm vai trò.
- [ ] Công bố chính sách dữ liệu cá nhân, đầu mối hỗ trợ, quy trình dự phòng khi hệ thống lỗi.

### 11.8. Biên bản nghiệm thu UAT

| Chỉ tiêu | P1 | P2 | P3 |
|---|---|---|---|
| Tổng số | | | |
| Đạt | | | |
| Không đạt | | | |

**Kết luận:** ☐ Chấp nhận  ☐ Chấp nhận có điều kiện  ☐ Không chấp nhận

| Đại diện | Họ tên | Chữ ký | Ngày |
|---|---|---|---|
| Phó hiệu trưởng | | | |
| Thủ thư | | | |
| Đại diện người mượn | | | |
| CNTT / Đội phát triển | | | |

---

## 12. Ma trận truy vết

| BRQ | Use Case | Business Rule | Màn hình | UAT |
|---|---|---|---|---|
| BRQ-01 | UC-01 | BR-01 → 07, 10 | SCR-02 | 001–009 |
| BRQ-02 | UC-02 | BR-08, 09 | SCR-01 | 010–013 |
| BRQ-03 | UC-03, UC-14 | BR-10 → 14, 36 | SCR-03, 31 | 015–021, 064 |
| BRQ-04 | UC-04 | BR-18 | SCR-11, 32 | 022, 023, 030 |
| BRQ-05 | UC-05, UC-07 | BR-15 → 22, 66, 67 | SCR-11, 11a, 12 | 024–033, 137–139 |
| BRQ-06 | UC-06 | BR-23, 25 | SCR-12, 12a | 037–039 |
| BRQ-07 | UC-07, UC-08 | BR-12, 20, 23, 24 | SCR-22, 22a | 034–036, 040, 041 |
| BRQ-08 | UC-09 | BR-28 → 32 | SCR-21, 32 | 046–054 |
| BRQ-09 | UC-10 | BR-25 → 27 | SCR-20, 22 | 042–045 |
| BRQ-10 | UC-11 | BR-33 | SCR-10, 20, 30, 40 | 055–057 |
| BRQ-11 | UC-12 | BR-37 | SCR-13 | 053, 058 |
| BRQ-12 | UC-13 | BR-34 | SCR-23 | 059, 066 |
| BRQ-13 | UC-15 | BR-35 | SCR-40 | 060 |
| BRQ-14 | UC-16 | BR-37, 66 | SCR-41 | 061–063, 140 |
| BRQ-15 | UC-02, UC-03 | BR-14 | SCR-04 | 014, 019 |
| BRQ-16 | UC-17, UC-02, UC-13 | BR-06, BR-38 → 43 | SCR-01, 04, 23, 23a | 069–078 |
| BRQ-17 | UC-24 (hoãn) | BR-29, 44 → 47, 59 → 61, 65, 68, 69 | SCR-21, 26 | 116–126 (hoãn), 145, 147 (hoãn) |
| BRQ-18 | UC-25 | BR-39, 59, 60, 62 → 65 | SCR-23, 26 | 127–136 |
| BRQ-19 | UC-18 | BR-15 → 18, 21, 50, 51, 53 | SCR-27, 23 | 093–100, 104, 105 |
| BRQ-20 | UC-19 | BR-25, 52, 53 | SCR-27 | 101–103, 104 |
| BRQ-21 | UC-20, UC-21 | BR-54 → 58 | SCR-04, 28, 28a | 106–115 |
| BRQ-22 | UC-22, UC-23 | BR-45 → 49 | SCR-24, 25 | 079–087 |
| BRQ-23 | UC-09 | BR-29, 44 | SCR-21, 21a | 046–049, 053, 088–092 |
| BRQ-24 | Mục 9.6 | BR-44, 49, 70 | SCR-21 | 086, 141–144, 146, 148 |
| Phi chức năng (NFR-01 → 12) | – | – | – | 009, 031, 065–068, 099, 117, 123 |

---

## 13. Giả định, rủi ro và câu hỏi mở

### 13.1. Giả định và phụ thuộc

- Nhà trường cung cấp danh mục khoa, loại sách và dữ liệu sách ban đầu.
- Thư viện có thiết bị và mạng để Thủ thư thao tác tại quầy.
- Người mượn nhận và trả sách trực tiếp; hệ thống không xác minh được việc giao nhận ngoài xác nhận của Thủ thư.
- PHT duyệt đủ nhanh để người mượn không phải chờ lâu.
- Thành viên đến quầy khi Thủ thư tạo đơn mượn/trả hộ; Thủ thư tự đối chiếu sách thực tế.
- Thủ thư cung cấp quy ước Mã sách và dữ liệu Excel ban đầu đúng định dạng mẫu.

### 13.2. Rủi ro

| Mã | Rủi ro | Mức | Giảm thiểu |
|---|---|---|---|
| R-01 | PHT là điểm duyệt duy nhất, hồ sơ dồn đầu năm học | Cao | Ủy quyền người duyệt; duyệt hàng loạt ở giai đoạn sau |
| R-02 | Đăng ký giả mạo vì không xác thực tự động CCCD/SĐT | Trung bình | PHT đối chiếu ảnh và danh sách nhà trường |
| R-03 | Lộ CCCD và ảnh | Cao | NFR-03 → 05, hạn chế người được xem |
| R-04 | Yêu cầu chờ duyệt lâu làm giữ chỗ sách và giảm thời gian mượn thực tế | Trung bình | Chốt OQ-04; tự hủy yêu cầu quá hạn chờ |
| R-05 | Dữ liệu sách ban đầu sai làm số tồn sai | Cao | Kiểm kê trước khi go-live |
| R-06 | Người đã tốt nghiệp/nghỉ việc vẫn còn tài khoản | Trung bình | Admin khóa định kỳ; chỉ khóa khi đã trả hết sách |
| R-07 | Người khác mạo danh để xin đặt lại mật khẩu, hoặc Thủ thư lạm dụng quyền | Cao | BR-39 → BR-41, BR-43 |
| R-08 | Nhập Excel sai làm ghi đè hàng loạt số lượng, Cột của sách | Cao | Bước xem trước và xác nhận (BR-60), nhật ký, sao lưu trước khi nhập lớn (NFR-07) |
| R-09 | Tệp Excel chứa dữ liệu cá nhân bị lan truyền hoặc lưu lâu trên máy | Cao | BR-63, BR-64, NFR-05, NFR-12; hướng dẫn Thủ thư xóa tệp sau khi dùng |
| R-10 | Thủ thư tạo đơn hộ tùy ý, bỏ qua kiểm soát | Trung bình | BR-51 áp dụng đủ quy tắc mượn; thông báo thành viên (TB-10) và ghi nhật ký |
| R-11 | Nhập hàng loạt thành viên ở trạng thái Đã duyệt bỏ qua bước duyệt của PHT; mật khẩu tạm bị lộ | Cao | TB-13 báo PHT, nhật ký, Thủ thư đối chiếu CCCD khi phát mật khẩu, buộc đổi mật khẩu lần đầu (BR-41, BR-63) |
| R-12 | Dữ liệu sách thực tế chưa chuẩn (một số dòng thiếu mã hoặc tên, Loại sách gán theo bản đồ đề xuất) làm nạp sót hoặc sai thống kê | Trung bình | Chuyển đổi một lần có đối soát với dòng "Tổng" (BR-70, UAT-148); Thủ thư đối chiếu kệ sách và sửa Loại sách sau khi nạp |

### 13.3. Câu hỏi mở cần chốt

OQ-01 đến OQ-28 đã được chốt ngày 04/12/2026 (OQ-01 và OQ-22 theo quyết định của người dùng, các câu còn lại theo đề xuất của BA). OQ-29 đến OQ-33 chốt ngày 10/12/2026 theo quyết định của người dùng.

| Mã | Câu hỏi | Quyết định / đề xuất đã chấp nhận | Người quyết định | Trạng thái |
|---|---|---|---|---|
| OQ-01 | Đăng nhập bằng CCCD nhưng biên bản không yêu cầu CB/NV/GV nhập CCCD. Xử lý thế nào? | **Quyết định 04/12/2026:** đăng nhập bằng số điện thoại cho mọi vai trò; số điện thoại duy nhất. CCCD bắt buộc với HSSV, tùy chọn với Cán bộ, Nhân viên, Giảng viên | PHT, CNTT | Đã chốt |
| OQ-02 | "Giáo viên" và "Giảng viên" có phải một vai trò? | Một vai trò: Giảng viên | PHT | Đã chốt |
| OQ-03 | Giới hạn 2 quyển có tính yêu cầu đang chờ? Áp dụng chung mọi vai trò? | Có tính; áp dụng chung | Thủ thư | Đã chốt |
| OQ-04 | 7 ngày tính từ lúc gửi yêu cầu (theo biên bản) hay từ lúc Thủ thư duyệt/giao sách? Yêu cầu chờ bao lâu thì tự hủy? Hạn rơi vào ngày nghỉ? | Tính từ lúc duyệt; tự hủy sau 2 ngày làm việc; hạn dời sang ngày làm việc kế tiếp. Áp dụng từ v0.12 (BR-17, BR-66, BR-67). | Thủ thư, PHT | Đã chốt |
| OQ-05 | Mốc xác định trả trễ: lúc gửi yêu cầu hay lúc Thủ thư nhận sách? | Lúc gửi yêu cầu, với điều kiện giao sách trong ngày; nếu chưa giao, Thủ thư từ chối | Thủ thư | Đã chốt |
| OQ-06 | Đang quá hạn có được mượn thêm? Có hình thức phạt? | Chặn mượn; chưa thu phạt | PHT, Thủ thư | Đã chốt |
| OQ-07 | "Sắp đến hạn" là trước mấy ngày? | 2 ngày | Thủ thư | Đã chốt |
| OQ-08 | Tài khoản bị từ chối có được gửi lại? | Được | PHT | Đã chốt |
| OQ-09 | Thông báo qua kênh nào? | In-app; email/SMS giai đoạn sau | PHT, CNTT | Đã chốt |
| OQ-10 | "Ảnh" là ảnh chân dung, thẻ HSSV hay ảnh CCCD? | Ảnh chân dung | PHT | Đã chốt |
| OQ-11 | Xóa vĩnh viễn sách đã có lịch sử mượn thì lịch sử ra sao? | Giữ lịch sử bằng bản sao mã sách, tên, cột | Thủ thư | Đã chốt |
| OQ-12 | Danh mục khoa và lớp lấy từ đâu? Phòng ban không thuộc khoa thì chọn gì? | Danh mục khoa/đơn vị cố định; lớp nhập tay | CNTT, PHT | Đã chốt |
| OQ-13 | Ai quản lý danh mục loại sách? | **Đã chốt (v0.11):** Thủ thư quản lý Loại sách và Cột (UC-22, UC-23) | Thủ thư | Đã chốt |
| OQ-14 | Có cần tác giả, ISBN, nhà xuất bản? | Bổ sung dạng không bắt buộc ở giai đoạn sau | Thủ thư | Đã chốt |
| OQ-15 | Số người dùng, số đầu sách, tải cao điểm? | Thiết kế cho 200 người đồng thời | CNTT | Đã chốt |
| OQ-16 | Thời gian lưu CCCD, ảnh; ai được xem? Nội dung đồng ý, xử lý dữ liệu người chưa đủ tuổi (nếu có)? | Pháp chế xác nhận | PHT, Pháp chế | Đã chốt |
| OQ-17 | Chuyển đổi dữ liệu sách, thẻ, sách đang mượn từ sổ giấy ra sao? | Danh mục sách nạp một lần từ tệp chuẩn hóa (mục 9.6), nhập Excel thành viên (UC-25) và đơn mượn hộ (UC-18); sách đang mượn theo sổ giấy ghi nhận bằng đơn mượn hộ vào ngày vận hành, xem OQ-21 | Thủ thư, CNTT | Đã chốt |
| OQ-18 | Chỉ số đo thành công của dự án? | Theo mục 1.2 | PHT | Đã chốt |
| OQ-19 | Khi Thủ thư đã đặt lại được mật khẩu người mượn, Admin có giữ quyền này không? | Giữ làm phương án dự phòng | PHT, CNTT | Đã chốt |
| OQ-20 | Xác minh danh tính bằng gì, có hỗ trợ từ xa không? Thủ thư được xem ảnh không? Thủ thư tự nhập mật khẩu hay hệ thống sinh ngẫu nhiên? | Trực tiếp bằng CCCD hoặc thẻ; được xem ảnh khi đặt lại; Thủ thư nhập, mỗi lần một mật khẩu khác nhau | Thủ thư, PHT, CNTT | Đã chốt |
| OQ-21 | Đơn mượn hộ có cho chọn lùi Ngày mượn để ghi nhận sách đang mượn theo sổ giấy không? Đơn nhiều sách có ghi từng phần khi một sách hết không? Thủ thư có được tạo đơn cho người đang quá hạn không? | Không lùi ngày; sách đang mượn ghi nhận vào ngày vận hành, hạn trả 7 ngày kể từ đó; cả đơn bị chặn nếu một sách lỗi; không cho người quá hạn mượn thêm | Thủ thư, PHT | Đã chốt |
| OQ-22 | Thành viên nhập từ Excel: trạng thái ban đầu? Cách phát mật khẩu tạm? Chưa có ảnh thì xử lý thế nào? | **Quyết định 04/12/2026:** Đã duyệt ngay khi nhập (không qua PHT); Thủ thư phát mật khẩu tạm trực tiếp cho thành viên và đối chiếu CCCD; thành viên tự gửi lại ảnh (UC-20), Thủ thư duyệt (UC-21) | PHT, Thủ thư, CNTT | Đã chốt |
| OQ-23 | Tên đầy đủ của các Loại sách viết tắt (QLKD, QLNS, CNOT, CĐT, UDPM, TKĐH, PL, TIN, T.A)? "T.A" và "tiếng anh" có trùng không? "Giáo trình", "Giáo trình CNOT", "CNOT" có trùng không? | Thủ thư cung cấp tên đầy đủ; giữ nguyên hiện trạng đến khi xác nhận | Thủ thư | Đã chốt |
| OQ-24 | Cột là gì (kệ, tủ, ngăn)? Giá trị chỉ là số hay có chữ? Cột 40 đến 53 không có và Cột 57 ghi hai lần là cố ý hay nhầm? | Giá trị văn bản tối đa 10 ký tự; nạp theo mục 9.4 (từ v0.14 có 59 Cột, thêm Cột 58 đến 73) | Thủ thư | Đã chốt |
| OQ-25 | Mã sách do ai cấp, theo quy ước nào? Một mã cho cả đầu sách hay mỗi quyển một mã? Có bắt buộc và duy nhất không? | Bắt buộc, duy nhất, một mã cho mỗi đầu sách; Thủ thư cung cấp quy ước | Thủ thư | Đã chốt |
| OQ-26 | Thủ thư, PHT, Admin có được đổi ảnh không? Ảnh đã bị thay có xóa khỏi hệ thống và sau bao lâu? | Chỉ người mượn có ảnh; ảnh bị thay hoặc bị từ chối xóa sau 30 ngày | PHT, Pháp chế | Đã chốt |
| OQ-27 | Giới hạn tệp Excel (5 MB, 2000 dòng); PHT, Admin có được xuất không; CCCD trong tệp xuất có che không; ai được giữ tệp mật khẩu tạm? | Giữ giới hạn đề xuất; chỉ Thủ thư xuất; CCCD che; tệp mật khẩu tạm tải một lần | PHT, CNTT, Pháp chế | Đã chốt |
| OQ-28 | Bảng Quản lý sách có cần cột Khả dụng không, vì form mới không có cột này? | Không thêm cột; hiển thị khả dụng khi rê chuột vào Số lượng | Thủ thư | Đã chốt |
| OQ-29 | Dữ liệu sách thực tế ghi mỗi bản một mã, nhiều bản cùng tên. Một dòng là một bản sách (Số lượng 1) hay gộp theo tên? | **Quyết định 10/12/2026:** một dòng một bản sách, Số lượng 1; BR-16 so khớp theo Tên sách và Cột | Thủ thư, PHT | Đã chốt |
| OQ-30 | Tệp sách có mã Cột 58 đến 73 (sách tiếng Trung) nhưng danh mục chưa có | **Quyết định 10/12/2026:** các mã đó đúng (ví dụ `59-A/04` là Cột 59); Thủ thư gộp vào sheet 58 để quản lý theo Loại sách tiếng Trung. Thêm Cột 58 đến 73 vào danh mục | Thủ thư | Đã chốt |
| OQ-31 | Bản đồ Loại sách tại mục 9.6 có đúng không (tách QLKD/QLNS, Cột 4 và 5, "T.A" so với "tiếng anh")? | **Quyết định 10/12/2026:** nạp theo bản đồ 9.6, Thủ thư đối chiếu và sửa sau khi nạp | Thủ thư | Đã chốt |
| OQ-32 | Xử lý các dòng thiếu mã hoặc thiếu tên, các dòng "Tổng" | **Quyết định 10/12/2026:** dòng có mã không có tên và dòng có tên không có mã bị loại bỏ; dòng "Tổng" là số đếm để đối chiếu; một số dòng được gán mã theo quy ước của Thủ thư (mục 9.6) | Thủ thư | Đã chốt |
| OQ-33 | Phiên bản này có làm Xuất/Nhập Excel danh sách sách (UC-24) không? | **Quyết định 10/12/2026:** không làm; nạp dữ liệu ban đầu một lần từ tệp Sach_chuan_hoa, Thủ thư đối chiếu sau. UC-24 giữ làm thiết kế cho phiên bản sau | Thủ thư, PHT | Đã chốt |

---

## 14. Phê duyệt tài liệu

| Vai trò | Họ tên | Ý kiến | Chữ ký | Ngày |
|---|---|---|---|---|
| Phó hiệu trưởng | | | | |
| Thủ thư | | | | |
| Đại diện CNTT | | | | |
| Business Analyst | | | | |

*— Hết tài liệu —*
