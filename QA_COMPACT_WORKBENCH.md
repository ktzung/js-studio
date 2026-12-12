# Kiểm chứng giao diện thực hành JS Studio

Ngày 12/12/2026. Phạm vi: bàn làm việc Practice/Challenge, định dạng mã mẫu và nguồn xuất, hồi quy bài DOM cũ. Kết quả dưới đây được chạy trên Chrome qua phiên kiểm thử riêng.

## Bố cục và tương tác

| Viewport | Kết quả |
| --- | --- |
| 1366 × 768 | Mã, kết quả và mẫu cùng nằm trong viewport; document 1366 × 768 |
| 1280 × 720 | Ba vùng cùng hiện; document 1280 × 720 |
| 1024 × 768 | Ba vùng cùng hiện; document 1024 × 768 |
| 390 × 844 | Chuyển tab mã/kết quả/mẫu trong cùng vùng; document 390 × 844 |

- My Notes: lời giải đạt 9/9 tiêu chí hành vi; báo cáo có thể đóng để tiếp tục sửa mã.
- Định dạng JavaScript một dòng thành nhiều dòng, thụt khối; Undo khôi phục mã trước khi định dạng. HTML hiển thị đúng cấp cha–con; CSS có thụt khối.
- Nháp tự lưu được khôi phục mà không tự định dạng lại; điều chỉnh cỡ chữ và tỷ lệ hai preview hoạt động.
- Khi tắt so sánh, tab Mẫu bị vô hiệu hóa; điều hướng bàn phím bỏ qua tab này. Escape đóng drawer và trả focus về nút mở công cụ.
- Thí nghiệm DOM cũ có ba vùng trong viewport. Lỗi cú pháp hiển thị trạng thái “Chưa chạy được” và tự mở Console chứa lỗi, không bị che trong header đã thu gọn.

## Kiểm thử tự động và nguồn tải xuống

- `npm test`: 29/29 nhóm kiểm tra đạt, gồm 4 nhóm mới cho định dạng và bảo toàn mã nháp/metadata.
- `npm run build`: thành công; formatter có URL gắn phiên bản để tránh dùng bundle cũ từ cache.
- `qa-exports.html`: 60/60 bộ nguồn xuất thực đạt kiểm tra hành vi, không có vấn đề được báo. Kiểm tra dùng HTML/CSS/JS đã định dạng từ bản dựng, không chỉ đối chiếu nội dung nguồn.
- `qa.html`: 48/48 bài DOM và bước dự án cũ với mã đã định dạng đạt, không có vấn đề được báo.
- Review đã xử lý các vấn đề về Undo, focus khi đóng drawer, điều hướng tab bị vô hiệu hóa và trạng thái lỗi bị ẩn ở thí nghiệm cũ.

## Giới hạn

Đây là kiểm thử desktop Chrome với các kích thước viewport, chưa thay thế kiểm tra trên thiết bị di động thật. Mã dài và ứng dụng mẫu dài vẫn cuộn trong vùng riêng. Thu/phóng preview thay đổi kích thước hiển thị; không thay thế bộ giả lập thiết bị. Bộ chấm và dữ liệu tiến độ giữ hợp đồng hiện có, không được suy ra là hệ thống thu bài có phân quyền.

## Xác minh bản công khai

GitHub Pages built commit `2d478faa9b6cccaa5d56a7fd5599b7d424cfe98d`, [Actions run 48940318186](https://github.com/ktzung/js-studio/actions/runs/48940318186) completed/success. Trang HTML, app, formatter, bốn stylesheet và JS/source ZIP/starter ZIP của p13 trả thành công, khớp byte với bản cục bộ. Mở [Practice My Notes](https://ktzung.github.io/js-studio/?v=compact-studio#bai-toan/p13/practice) trên origin công khai xác nhận mã đã xuống dòng; ba vùng đều trong viewport 1366×768, document 1366×768. Viewport 390×844 dùng tab, document 390×844.

## Mở rộng sang KIỂM TRA

DOM cứu hộ dùng cùng bố cục viewport với mã, kết quả và mẫu trên desktop; đã đo cả ba vùng trong 1366×768 và 1280×720, document không tràn. 390×844 chuyển ba tab tại cùng vị trí; tab Mẫu chỉ hiển thị reference. Kiểm tra mã bubbling lỗi trả kết quả không đạt đúng nghiệp vụ; đóng báo cáo quay lại so sánh được.

Triệu phú có mã đặt đề/mã cạnh đáp án và bảng điểm; các vùng đều trong viewport 1366×768. Chọn đáp án đúng cộng 100 điểm, chuyển câu giữ điểm. 390×844 giữ đề/mã và đáp án trong hai vùng cuộn nội bộ, document 390×844. Luật 30 câu và bộ chấm không thay đổi; 29/29 nhóm Node và build đạt.
