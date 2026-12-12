Product Manager 2.0 — Fetch và xử lý lỗi

Kho sản phẩm dùng REST nhưng tải dữ liệu có thể gặp lỗi; giao diện phải giữ lần đọc thành công trước, báo lỗi rõ và không để nút mắc kẹt ở loading.

Mở index.html để chạy bài DOM, không cần Node.js/framework. Nếu dùng localStorage, nên mở thư mục bằng VS Code Live Server để có origin HTTP ổn định. Mã nguồn gồm ba bước SELECT / LISTEN / HANDLE.
Bài này dùng REST API mô phỏng trong js/mock-api.js: GET/POST/PATCH/PUT/DELETE, có độ trễ và lỗi. Dữ liệu API đặt lại khi tải trang. Không có máy chủ hay yêu cầu mạng thật. Muốn dùng backend thật, bỏ mock-api.js và thay API endpoint; cấu hình CORS/xác thực phía máy chủ khi cần.

Bài tự luyện: Thêm AbortController hoặc request ID để kết quả GET cũ không ghi đè lần đọc mới.
