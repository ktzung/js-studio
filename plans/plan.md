# JS Studio · kế hoạch triển khai

Trạng thái: hoàn tất; đã công khai và xác minh tại [JS Studio](https://ktzung.github.io/js-studio/). Tham khảo cấu trúc CSE122 chương 5–8 trong `2026_FeTextbook/tai-cau-truc-giaotrinh.md`; tài liệu này là định hướng biên soạn, không phải bản giáo trình đã hoàn thiện.

## Sản phẩm và tiêu chí

- Ứng dụng tiếng Việt độc lập `js-studio`, cùng tinh thần CSS Studio, phục vụ sinh viên học JavaScript qua DOM.
- HỌC gồm lộ trình, tra cứu API có tìm kiếm, dự án Nhà sách Sao Mai và challenges; KIỂM TRA gồm ba chế độ 30 câu/nhiệm vụ ngẫu nhiên không lặp.
- Một cửa sổ mã có ba tab JS/HTML/CSS, tô màu cú pháp, thụt khối, định dạng; mã và kết quả nằm cạnh nhau. Có cây DOM, console, nhật ký sự kiện, giao diện mẫu.
- Bài thực hành kiểm tra bằng thao tác input/click/submit và trạng thái DOM thực, không kiểm tra chuỗi mã. Chạy lại đặt lại DOM để tránh nhân đôi listener. Chấm lời giải mẫu và mã lỗi bằng trình duyệt.
- JS học viên chạy trong iframe sandbox opaque origin, chặn mạng; kiểm tra và giới hạn các vòng lặp phổ biến. Không chạy mã của học viên trong trang chủ.
- Lưu tiến độ học trên trình duyệt, xuất/nhập tiến độ; chế độ luyện tập không thu thập dữ liệu cá nhân hoặc giả vờ nộp bài tập trung.
- Đầu ra tĩnh hỗ trợ đường dẫn GitHub Pages; không thay đổi CSS Studio hoặc hệ thống nộp bài cũ.

## Phương án giao diện đã tự rà soát

Phòng thí nghiệm sáng, nền xám lạnh, mực xanh than, điểm nhấn vàng hổ phách gợi JavaScript; không dùng bố cục landing page. Cây DOM là dấu ấn thị giác có chức năng, hiển thị nút và thuộc tính thay đổi. Typography Be Vietnam Pro cho nội dung, monospace cho mã. Một sidebar điều hướng; toolbar ít nút, lý thuyết mở theo nhu cầu; trên màn nhỏ có chế độ Mã/Kết quả để tránh cuộn giữa hai vùng xa nhau. Chuyển động chỉ dùng để báo cập nhật DOM, tôn trọng reduced-motion.

## Các bước

- [x] Đọc nguồn, rà soát CSS Studio và phạm vi; thiết kế dữ liệu bài tập và bài kiểm tra.
- [x] Biên soạn 36 thí nghiệm, 36 challenges, 3 dự án/12 bước, 240 câu hỏi và 59 API tham khảo.
- [x] Viết trình chạy sandbox, kiểm tra tương tác, editor và giao diện.
- [x] Kiểm thử chức năng, đáp án, mã lỗi, bố cục, import/export và rà soát code. 9 kiểm tra Node đạt; 48/48 bài qua kiểm chứng DOM thực. Olympia và cứu hộ đã chơi đủ 30; Triệu phú đã kiểm tra thang điểm và trợ giúp.
- [x] Đóng gói, công khai theo cách tương tự CSS Studio và xác minh liên kết. GitHub Pages phục vụ từ `main` → `/docs`; trang và 6 tài nguyên trả HTTP 200, khớp bản dựng đã kiểm thử.
