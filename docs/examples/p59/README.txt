Student Manager 2.0 — REST CRUD

Danh sách sinh viên được quản lý qua một dịch vụ: giao diện chỉ xác nhận tạo, sửa hay xóa khi phản hồi HTTP thành công và phải giữ ID máy chủ.

Mở index.html để chạy bài DOM, không cần Node.js/framework. Nếu dùng localStorage, nên mở thư mục bằng VS Code Live Server để có origin HTTP ổn định. Mã nguồn gồm ba bước SELECT / LISTEN / HANDLE.
Bài này dùng REST API mô phỏng trong js/mock-api.js: GET/POST/PATCH/PUT/DELETE, có độ trễ và lỗi. Dữ liệu API đặt lại khi tải trang. Không có máy chủ hay yêu cầu mạng thật. Muốn dùng backend thật, bỏ mock-api.js và thay API endpoint; cấu hình CORS/xác thực phía máy chủ khi cần.

Bài tự luyện: Thêm lọc theo tên trên bản sao records đã tải nhưng không gửi DELETE cho mục không khớp.
