# Bổ sung tuyến lý thuyết JavaScript

Trạng thái: hoàn thiện; đã xác minh tuyến nền tảng trên GitHub Pages.

## Vấn đề và kết quả

Lý thuyết đang gắn vào từng thí nghiệm bằng hai đoạn ngắn nên thiếu một hệ thống kiến thức ngôn ngữ trước khi học DOM. Bổ sung 28 chuyên đề tiếng Việt biên soạn mới, đối chiếu phạm vi ngày 1–23 của Asabeneh/30-Days-Of-JavaScript; giữ mạch CSE122 chương 5–8. Có thêm scope/hoisting, this và modules để nối các khái niệm.

## Phạm vi 28 chuyên đề

1. Môi trường thực thi và cú pháp.
2. Biến và kiểu dữ liệu.
3. Số, Math và chuyển kiểu.
4. Chuỗi và template literal.
5. Boolean và toán tử.
6. Ngày giờ và thời gian.
7. Điều kiện.
8. Mảng và các thao tác cơ bản.
9. Vòng lặp.
10. Hàm.
11. Scope, hoisting và TDZ.
12. Đối tượng và this.
13. Higher-order functions và callback.
14. Set và Map.
15. Destructuring, rest và spread.
16. Biểu thức chính quy.
17. Console và gỡ lỗi.
18. Xử lý lỗi.
19. Classes và prototype.
20. JSON.
21. Web Storage.
22. Promise, async/await và Fetch.
23. Closure.
24. Modules.
25. Mã dễ đọc và kiểm thử.
26. Mô hình DOM và truy vấn.
27. Thay đổi DOM và render từ trạng thái.
28. Sự kiện và biểu mẫu.

## Tiêu chí nghiệm thu

- Tuyến Nền tảng JavaScript có thư viện theo nhóm, tìm kiếm, điều hướng chương và liên kết trực tiếp.
- Mỗi chuyên đề có mục tiêu, ít nhất 3 phần giải thích, 2 ví dụ kèm kết quả và điều chỉnh để thử, 2 lỗi thường gặp, một bài tự làm có đáp án tham khảo và 3 câu hỏi tự kiểm tra.
- Ví dụ chạy trong sandbox đang có; console hiển thị kết quả thật. Ví dụ nhiều tệp/modules được ghi rõ là chỉ đọc khi không chạy được trong script sandbox.
- Mỗi chuyên đề có liên kết Studio; mỗi nhóm thí nghiệm có liên kết kiến thức tiên quyết.
- Tiến độ lý thuyết chỉ ghi nhận khi vượt tự kiểm tra, dùng hợp đồng xuất/nhập tiến độ cũ.
- Không thay ID, API hoặc luật điểm của 36 thí nghiệm, 36 challenges, 12 bước dự án và 3 trò chơi 30 câu hiện có.
- Kiểm tra mọi ví dụ/bài giải chạy được, tự kiểm tra dữ liệu, điều hướng desktop/mobile, tiến độ và hồi quy bài DOM trước khi cập nhật GitHub Pages.

## Thực hiện

- [x] Đối chiếu phạm vi nguồn và xác định khoảng trống.
- [x] Biên soạn 28 chuyên đề gốc, ví dụ, bài tự làm, tự kiểm tra.
- [x] Tích hợp tuyến đọc, phòng chạy ví dụ và liên kết kiến thức với DOM.
- [x] Kiểm chứng nội dung và chức năng, cập nhật hướng dẫn.
- [x] Xuất bản và xác minh bản GitHub Pages.

Kiểm chứng trước xuất bản: 13 kiểm tra Node đạt, 111/111 tình huống nền tảng và 48/48 bài DOM/dự án đạt. Các tuyến cũ, tiến độ cũ, định dạng mã, quiz có thử lại và màn hình 390×844 đã được thử trực tiếp; xem `QA_REPORT.md`.

Tuyến nền tảng đã được xác nhận tại https://ktzung.github.io/js-studio/#nen-tang sau Pages build `72ee4e12`. Rà soát cuối bổ sung xóa bộ nhớ quiz khi xóa tiến độ; đã thử đúng trên trình duyệt cả trước và sau tải lại.
