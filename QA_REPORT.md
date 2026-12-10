# Kiểm chứng JS Studio · 10/12/2026

## Nội dung và mã nguồn

- Nâng cấp nền tảng: 28 chuyên đề theo thứ tự, khoảng 12.800 từ trong phần giải thích, 56 ví dụ, 28 bài tự làm và 84 câu tự kiểm tra; có mục tiêu, lỗi thường gặp, giải thích đáp án, nguồn MDN và liên kết hai chiều với thí nghiệm DOM. Phạm vi đối chiếu các chủ đề ngày 1–23 của 30 Days of JavaScript, bổ sung scope/hoisting và modules.
- 36 bài học thuộc 8 nhóm, 36 challenges, 59 API có liên kết bài tương ứng; 3 dự án với 12 bước độc lập; 240 câu trắc nghiệm có mã.
- 13 kiểm tra Node đạt: dữ liệu, đề 30 câu không lặp/độ khó/phạm vi, điểm và mốc an toàn, guard vòng lặp và expression arrow, bảo toàn strict directive gồm trường hợp có comment, chuẩn hóa thông điệp từ iframe, hợp nhất và khôi phục lịch sử tiến độ; hợp đồng 28 chuyên đề, trạng thái quiz, hợp nhất tiến độ nền tảng với dữ liệu cũ và hiển thị giá trị JavaScript.
- Console giữ đúng `NaN`, `Infinity`, `-0`, `undefined` và BigInt; tránh hiển thị NaN thành null khi dạy chuyển kiểu. Console.table trong Studio hiển thị dữ liệu JSON, không mô phỏng bảng DevTools.
- Rà soát độc lập mã nguồn đã phát hiện và sửa: độ sâu DOM chưa chuẩn hóa, chấm cũ khi mã/nhiệm vụ thay đổi, expression arrow chưa có guard, vị trí guard ảnh hưởng strict directive, chọn sai nút DOM khi không có ID, thiếu lịch sử khi nhập bản sao, readonly editor chỉ đặt trên DOM, lỗi thực thi chưa làm kiểm tra thất bại.
- Ngân hàng câu hỏi đã được rà soát cân bằng và ý nghĩa đáp án; sửa một câu form có thể hiểu đồng thời button/reset. Kiểm tra thêm 900 đề theo seed, 22 snippet JS thuần và 5 tình huống Promise/timer phù hợp đáp án.

## Kiểm chứng trên trình duyệt

- `docs/qa-foundations.html`: **111/111 trường hợp đạt kỳ vọng**: 55 ví dụ chạy được và 28 lời giải đạt; 28 mã khởi đầu không đạt. Dùng sandbox/Console thật và so dòng đầu ra chính xác. Một ví dụ ES modules nhiều tệp được ghi rõ là chỉ đọc, không tính vào số chạy trực tiếp.
- Tuyến nền tảng: mở bài qua URL, tìm closure trả một chuyên đề, lọc Kết nối DOM trả ba chuyên đề, chuyển bài bằng danh sách. Bài tự làm đầu tiên bị từ chối khi dùng phép cộng; lời giải phép nhân đạt. Định dạng mã tải và chạy thành công.
- Quiz: chọn sai chưa ghi hoàn thành; đọc giải thích, thử lại và đúng đủ ba câu mới ghi nhận. Tải lại vẫn giữ chuyên đề đã đạt cùng hai hoạt động cũ. Kiểm tra DOM sau nâng cấp vẫn đạt và liên kết kiến thức tiên quyết mở đúng bài closure.
- Xóa tiến độ khi đang ở chuyên đề đã trả lời đúng: xóa cả bộ nhớ câu trả lời trong phiên, đưa tiến độ về 0 và bỏ khóa các đáp án; tải lại vẫn là 0. Tránh tự ghi hoàn thành lại từ bộ nhớ quiz cũ.
- Tuyến nền tảng ở 390×844: không tràn ngang, chuyển chuyên đề bằng danh sách hoạt động; ví dụ module chỉ đọc có hướng dẫn rõ. Bộ kiểm chứng mã DOM/dự án được chạy lại sau thay đổi Console và vẫn đạt 48/48.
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

## Xuất bản tuyến nền tảng

GitHub Pages build `72ee4e12` thành công và trang công khai đã hiển thị đủ 28 chuyên đề ở `#nen-tang`. Bản sửa đặt lại tiến độ được kiểm chứng riêng sau đó. Quy trình và nguồn xuất bản được ghi trong `docs/deployment.md`.
