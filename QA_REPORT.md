# Kiểm chứng JS Studio · 10/12/2026

## Nội dung và mã nguồn

- 36 bài học thuộc 8 nhóm, 36 challenges, 59 API có liên kết bài tương ứng; 3 dự án với 12 bước độc lập; 240 câu trắc nghiệm có mã.
- 9 kiểm tra Node đạt: dữ liệu, đề 30 câu không lặp/độ khó/phạm vi, điểm và mốc an toàn, guard vòng lặp và expression arrow, bảo toàn strict directive gồm trường hợp có comment, chuẩn hóa thông điệp từ iframe, hợp nhất và khôi phục lịch sử tiến độ.
- Rà soát độc lập mã nguồn đã phát hiện và sửa: độ sâu DOM chưa chuẩn hóa, chấm cũ khi mã/nhiệm vụ thay đổi, expression arrow chưa có guard, vị trí guard ảnh hưởng strict directive, chọn sai nút DOM khi không có ID, thiếu lịch sử khi nhập bản sao, readonly editor chỉ đặt trên DOM, lỗi thực thi chưa làm kiểm tra thất bại.
- Ngân hàng câu hỏi đã được rà soát cân bằng và ý nghĩa đáp án; sửa một câu form có thể hiểu đồng thời button/reset. Kiểm tra thêm 900 đề theo seed, 22 snippet JS thuần và 5 tình huống Promise/timer phù hợp đáp án.

## Kiểm chứng trên trình duyệt

- `docs/qa.html`: **48/48 bài đạt**, gồm 36 bài học và 12 bước dự án. Với từng bài, mã mẫu đạt mọi tiêu chí; mã lỗi không vượt toàn bộ kiểm tra. Bộ kiểm tra dùng DOM thật, không so chuỗi mã nguồn.
- Hai lần click làm bộ đếm tăng đúng hai; chạy lại đưa về 0, không nhân đôi listener. Nhật ký nhận đúng thao tác và đường đi sự kiện.
- Challenge đếm trang: starter bị từ chối, lời giải đạt và ghi dấu có tham khảo.
- Thử đổi tab JS/HTML/CSS và định dạng HTML; formatter tải theo đường dẫn tương đối.
- Olympia chạy hết 30 câu và hiển thị kết quả 30/30.
- DOM cứu hộ chạy hết 30 nhiệm vụ theo nhánh xem lời giải, giữ 0 điểm và 30 bản ghi, không ghi nhận là tự sửa đúng.
- Triệu phú có đúng 30 bậc, mốc 10/20; 50:50 loại hai đáp án sai, đổi câu dùng một lần, editor câu hỏi readonly, dừng trước câu đầu cho kết quả 0/30.
- Xuất tiến độ JSON, xóa dữ liệu thử rồi nhập lại: khôi phục đúng 2 hoạt động, 1 dấu có tham khảo, 3 lượt chơi; dữ liệu thử chỉ thuộc phiên kiểm chứng này.
- Màn hình 390×844: chiều rộng tài liệu bằng viewport, không tràn ngang; chuyển Mã nguồn/Kết quả & DOM đúng vùng. Chế độ Tập trung trên desktop hiển thị cùng mã, kết quả và nhật ký.
- Tìm API `closest` trả một mục; danh sách dự án có 3 dự án/12 bước.

## Phạm vi

Kiểm chứng bằng trình duyệt Chromium trong ứng dụng và Node; chưa xác nhận bằng mọi trình duyệt, thiết bị hay công nghệ hỗ trợ. Bộ chấm là phản hồi luyện tập có thể kiểm tra bằng mã nguồn, không phải hệ thống thi chống gian lận. Không có máy chủ thu bài hoặc phân quyền giảng viên. Các yêu cầu mạng và lưu trữ trong ví dụ sử dụng mô phỏng đã ghi rõ.
