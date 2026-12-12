# Kiểm chứng nâng cấp Problem First · 12/12/2026

## Phạm vi thực hiện

60 bài hoàn chỉnh theo cấp 12–8–12–12–12–4; 12 khởi động, 48 bài CRUD đủ Create/Read/Update/Delete và ít nhất một quy tắc nghiệp vụ riêng. Mỗi bài có mục tiêu, demo, phân tích, Anatomy/Mapping, ba STEP, nguồn HTML/CSS/JS, thực hành, biến thể độc lập, lỗi, ba câu đọc hiểu, checklist và rubric. Năm chế độ cùng bài: Explore, Guided, Practice, Challenge, Review. Giữ các route, ID, tiến độ và trò chơi cũ.

## Kết quả tự động

- `npm test`: 25/25 nhóm đạt, gồm 13 nhóm cũ và 12 nhóm mới. Kiểm tra dữ liệu/180 source variants qua guard, hợp đồng 60 bài, từ điển/debugging, autosave và lỗi quota, DOM diff theo identity, mock REST, storage bridge và schema thông điệp.
- `qa-problems.html`: 60/60 bài đạt; mỗi bài chạy mã mẫu phải đạt, starter và mã lỗi phải không vượt toàn bộ kiểm tra. 14 biến thể Debugging cũng bị từ chối đúng. Dữ liệu hiện có 366 ca kiểm tra hành vi; chấm DOM thật, không so chuỗi mã với lời giải.
- `qa-exports.html`: 60/60 bản xuất đạt. Fetch các tệp đã dựng, xác minh đường dẫn tương đối, thứ tự script, HTML/CSS/main JS/README khớp nguồn; chạy chính mã xuất, kể cả mock-api.js xuất thực tế. Riêng helper được serialize từ function có thể khác định dạng do minify nên kiểm chứng cú pháp và hành vi thay vì so byte định dạng.
- ZIP của 60 bài được kiểm tra độc lập bằng Python zipfile/CRC; đủ index.html, css/style.css, js/script.js và README; bài API có mock-api.js. Bản xuất giữ BASE_CSS để class trạng thái như done/card được hiển thị như Studio.
- Hồi quy: `qa.html` 48/48 bài cũ; `qa-foundations.html` 111/111 đoạn mã nền tảng; 25 nhóm Node bao gồm đề 30 câu, luật điểm và khôi phục tiến độ.

## Kiểm tra trải nghiệm

- My Notes: tạo, đọc dữ liệu đã lưu dù textarea đang có nháp khác, sửa cùng đối tượng, xóa khỏi DOM. Starter chưa hoàn thành bị từ chối; lời giải đạt và có dấu tham khảo. Bổ sung trường hợp Sửa khi chưa CREATE nhưng đầu vào không rỗng để bắt lỗi thiếu null guard.
- Guided hiển thị HTML/JS song song, chọn từng STEP và đối chiếu ID; tra từ mở đủ định nghĩa, cú pháp, tham số, kết quả, ví dụ, lỗi, STEP và nguồn. Alt+nhấn dùng tra từ; click thông thường giữ thao tác soạn thảo. Các mục trùng tên có chọn ngữ cảnh.
- Challenge khởi đầu bằng ba khối trống, không lấy mã mẫu từ Guided/Explore; nháp tách bài/chế độ. Chỉnh mã, chạy và tải lại phục hồi đúng nội dung. Câu đọc hiểu trộn lựa chọn; ghép nối/sắp xếp và thực hành dùng nội dung của chính bài.
- DOM diff ghi tạo/cập nhật/xóa theo node identity; snapshot không đổi không xóa dấu thay đổi gần nhất. Trace nhận tên handler thật và các thao tác thực; phát lại từng bản ghi, không tự nhận là debugger tạm dừng mọi dòng JavaScript.
- p58 native: mở bản độc lập qua HTTP, tạo ghi chú và tải lại vẫn còn. Studio: dữ liệu người học giữ qua tải lại; mẫu tham khảo trống riêng, chạy bộ chấm không ghi đè ghi chú người học.
- Teacher Mode: mở trình chiếu, phóng to, HTML/JS song song, chọn chế độ chỉ yêu cầu, kích hoạt xuất starter ZIP/rubric CSV/đề HTML dạng in. Đề không chứa lời giải. Đổi tỷ lệ vùng mã bằng bàn phím đạt 70%. Trình duyệt hiện tại không bật fullscreen native; phương án phóng to tại chỗ có nút đóng/Esc đã thử mở/đóng thành công.
- Giao diện sáng/tối hoạt động. Fixture `qa-responsive.html` dùng iframe viewport CSS 390×844: thư viện, Guided, Practice, từ điển, công cụ giảng viên đều có clientWidth=scrollWidth=390. Khả năng ghi đè viewport của công cụ kiểm thử không đổi kích thước thật ở phiên này; không coi đây là kiểm chứng trên điện thoại vật lý.

## Rà soát độc lập và giới hạn

Hai reviewer đã kiểm tra hợp đồng, vòng đời, escaping, storage theo vai trò, dữ liệu thông điệp, nguồn xuất và các đường cũ; các finding P2 đã sửa và kiểm chứng lại. Không còn finding P1/P2 mở trong phạm vi được rà soát. 100 mục từ điển có 97 URL MDN duy nhất trả HTTP200 tại lúc kiểm tra. 16 tình huống debugging gồm 14 mã lỗi chạy thật và hai tình huống phân tích tệp HTML độc lập có ví dụ sai/đúng.

API mô phỏng có độ trễ và lỗi, không phải backend thật. Timer trong iframe ẩn có thể bị trình duyệt hạn chế đến khoảng một giây: bộ chấm API dùng waitFor trạng thái DOM với MutationObserver, giới hạn mỗi lần chờ5 giây và tổng30 giây, thay cho chờ300ms cố định. Các lượt cũ giữ giới hạn12 giây. Storage trong Studio là adapter cô lập theo bài; nguồn xuất dùng native localStorage theo origin. Guard vòng lặp không bảo đảm chặn mọi phép tính native hoặc tiêu thụ bộ nhớ tùy ý.

Rubric có 50 điểm hành vi/dữ liệu có thể kiểm chứng; 50 điểm lựa chọn phần tử/sự kiện và giải thích tổ chức mã cần giảng viên đánh giá. Biến thể độc lập có tiêu chí, không tự nhận đã được bộ test bài gốc chấm toàn diện. Teacher Mode là học liệu công khai; không có máy chủ thu bài, quản lý tài khoản hay phân quyền kết quả riêng. Đã kiểm tra bằng Node/Chromium hiện tại, chưa xác nhận mọi trình duyệt, thiết bị và công nghệ hỗ trợ.

## Xuất bản

Đã xuất bản kho ktzung/js-studio, nhánh main, thư mục docs. Pages `built` đúng commit `9bf569aa3acc18a6552e55d4c6b2874652f39fa9`, không lỗi; [Actions run 48921235626](https://github.com/ktzung/js-studio/actions/runs/48921235626) completed/success. Mở website công khai xác nhận thư viện đủ 60 bài và sáu cấp độ. HTML cùng bốn tài nguyên app/styles/foundations/problems có phiên bản nội dung đều trả HTTP200 và khớp từng byte với bản dựng đã kiểm chứng. Kiểm tra thêm index/JS/mock-api và ZIP source/starter đại diện p13, p59, p60 đều khớp tệp cục bộ. Link sử dụng: https://ktzung.github.io/js-studio/?v=problem-first#bai-toan .
