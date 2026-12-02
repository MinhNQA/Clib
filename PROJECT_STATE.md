# C-Lib frontend — PROJECT_STATE

## Phạm vi hiện tại
- Frontend đầy đủ theo BRS-CLIB-001 (v0.9), chỉ frontend, không backend/API. Dữ liệu giả + localStorage.
- Stack: React 18 + TypeScript + Vite + React Router 6 + CSS variables.

## Đã xong (build pass: `tsc -b` và `vite build`)
- Đăng nhập (CCCD + mật khẩu, khóa 15 phút sau 5 lần sai), đăng ký theo vai trò (SCR-01, 02).
- Khung ứng dụng: sidebar theo vai trò, topbar, chuông thông báo (đã đọc/chưa đọc), hộp thoại demo.
- Người mượn: Dashboard, Thư viện + Phiếu mượn (E1–E5), Mượn trả sách (tab Chờ duyệt mượn / Đang mượn, Phiếu trả), Lịch sử.
- Thủ thư: Dashboard, Quản lý sách (thêm/sửa/xóa, chặn theo BR-30/32), Phê duyệt mượn trả (tab Chờ duyệt mượn / Chờ duyệt trả / Quá hạn / Lịch sử, chi tiết, từ chối ≥10 ký tự, duyệt hàng loạt), Thành viên (chỉ xem).
- PHT: Dashboard, Quản lý thành viên (duyệt/từ chối hồ sơ, xem ảnh), Sách (chỉ xem).
- Admin: Dashboard, Nhật ký (chỉ đọc), Quản trị tài khoản (tạo nội bộ, đổi vai trò, khóa/mở khóa, đặt lại mật khẩu, bảng quyền chỉ đọc).
- Hồ sơ cá nhân: đổi mật khẩu; sửa và gửi duyệt lại khi bị từ chối (BR-14).

## Quyết định đã chốt
- PHT và Admin đều được duyệt tài khoản (người dùng chốt).
- Vai trò theo BRS: Học sinh sinh viên, Cán bộ, Nhân viên, Giảng viên. Khoa lấy từ danh mục cố định (OQ-12).
- Thời hạn mượn: Ngày mượn = ngày Thủ thư duyệt (ngày hệ thống); hạn = +7 ngày, dời sang ngày làm việc kế tiếp (OQ-04, đề xuất BA).
- Có thể giả lập ngày hệ thống từ bảng Demo (góc dưới trái).

## Mâu thuẫn / giả định cần xác nhận
- Khóa/mở khóa tài khoản: BRS giao cho Admin; màn hình PHT có nút Khóa. Đang theo BRS (chỉ Admin).
- Thông báo: dùng chuông trong hệ thống (in-app), chưa có trang danh sách riêng (OQ-09).
- Xem thông tin mượn của Admin trong lịch sử: BRS ghi Admin có quyền X, chưa có màn riêng.
- Người mượn "Trả sách" ẩn nút khi đã gửi yêu cầu (theo BRS SCR-12), màn hình mẫu hiện nút mờ.

## Chưa kiểm tra
- Chưa mở trình duyệt để so với ảnh 1536×864 (chưa có công cụ chụp).
- Chưa kiểm thử tự động các luồng UAT (chỉ build và type-check).
- Chưa kiểm tra responsive 360px thực tế.

## Bước tiếp theo
- Chạy `npm install && npm run dev`, thử các kịch bản UAT A–G, so màn hình với ảnh mẫu.
- Ghi nhận lỗi UI để sửa theo từng màn.
