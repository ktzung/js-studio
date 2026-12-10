# Dùng JS Studio trong lớp học

## Mạch kiến thức

Tuyến **Nền tảng JavaScript** có 28 chuyên đề tiếng Việt theo thứ tự: khởi đầu (1–6), luồng điều khiển và hàm (7–11), dữ liệu và hàm (12–16), làm chủ JavaScript (17–25), kết nối DOM (26–28). Dùng mục tìm kiếm hoặc lọc nhóm khi cần ôn một khái niệm. Trong thí nghiệm, các liên kết kiến thức tiên quyết dẫn về đúng chuyên đề.

Mỗi chuyên đề có ba phần giải thích, hai ví dụ, lỗi thường gặp, một bài tự làm và ba câu tự kiểm tra. Chỉ vượt cả ba câu mới ghi nhận hoàn thành; đọc lời giải rồi thử lại câu sai hỗ trợ ôn tập. Bài tự làm chấm các dòng đầu ra thực tế, chưa đánh giá mọi cách giải hay mọi đầu vào có thể có; nên yêu cầu sinh viên giải thích và thử thêm tình huống biên. Ví dụ ES modules nhiều tệp được ghi rõ là chỉ đọc trong Studio, cùng hướng dẫn chạy ở môi trường module.

| Định hướng CSE122 | Hoạt động trong Studio | Sản phẩm quan sát |
|---|---|---|
| 5.1–5.4: dữ liệu, hàm, mảng | Biến, chuyển kiểu, điều kiện, filter | Lời chào, giá tiền, nút mua, danh sách |
| 6.1: mô hình DOM | querySelector, querySelectorAll, closest, collection tĩnh/live | Cây DOM và kết quả chọn |
| 6.2: nội dung, thuộc tính | textContent, classList, attribute, dataset | Giao diện và thuộc tính đổi cùng nhau |
| 6.3: quản lý phần tử | createElement, remove, template, fragment | Danh sách có thêm/xóa/thay thế |
| 6.4: sự kiện | callback, input, bubbling, target/currentTarget, delegation, bàn phím | Nhật ký thao tác và đường đi sự kiện |
| 6.5: biểu mẫu | submit, FormData, validation, checked, dependent select | Dữ liệu hợp lệ và lỗi được phản hồi |
| 6.6–6.8: trạng thái, lưu trữ, gỡ lỗi | render từ state, filter/sort, JSON, storage mô phỏng, tab ARIA | Trạng thái và DOM nhất quán |
| 7–8: bất đồng bộ và API | timer, Promise/microtask, async/await, response.ok | Loading/success/error trên giao diện |

Các chuyên đề nền tảng đối chiếu phạm vi ngày 1–23 của [30 Days of JavaScript](https://github.com/Asabeneh/30-Days-Of-JavaScript) và liên kết tài liệu MDN. Dùng giáo trình để mở rộng miền áp dụng và trường hợp biên; các dự án của Studio gắn với bối cảnh Nhà sách Sao Mai.

## Một chu trình học nền tảng

1. Đọc mục tiêu và ba phần giải thích; ghi lại điểm còn chưa rõ.
2. Đọc mã, dự đoán rồi mở kết quả dự kiến. Chọn Sửa và chạy ví dụ để quan sát Console thật.
3. Đổi đầu vào theo gợi ý, giải thích vì sao kết quả thay đổi.
4. Mở bài tự làm, sửa mã khởi đầu và Kiểm tra kết quả; chỉ mở lời giải sau khi đã thử.
5. Trả lời ba câu tự kiểm tra. Nếu sai, đọc giải thích rồi thử lại.
6. Theo liên kết Vận dụng trong Studio để quan sát cùng kiến thức trên DOM.

## Một chu trình thực hành

1. Cho sinh viên đọc mục tiêu và dự đoán kết quả trước khi chạy.
2. Chạy ví dụ. Thực hiện hai đầu vào khác nhau, gồm một tình huống biên.
3. Quan sát cây DOM; mở Console để giải thích giá trị; mở Sự kiện để phân tích target và đường đi.
4. Đổi một dòng mã. Yêu cầu giải thích trước/sau, sau đó bấm Chạy lại.
5. Mở cùng chủ đề trong Challenges. Đối chiếu cùng thao tác ở khung kết quả và khung mẫu.
6. Bấm Kiểm tra hành vi, đọc mục chưa đạt, sửa tiếp. Không chấm bằng cách giống hệt chuỗi mã mẫu.
7. Ghi lại điều hiểu thêm và một trường hợp mà ví dụ chưa xử lý.

## Gợi ý buổi học 90 phút

| Thời lượng | Nội dung |
|---|---|
| 10 phút | Dự đoán qua một ví dụ textContent, một ví dụ chuyển kiểu |
| 20 phút | Thao tác cây DOM, chọn và tạo phần tử |
| 20 phút | Click/input, target/currentTarget và delegation; so sánh lỗi |
| 20 phút | Hoàn thiện một bước dự án Sao Mai hoặc form câu lạc bộ |
| 15 phút | Chơi một phần trò chơi ở chế độ không giới hạn thời gian, giải thích theo đội |
| 5 phút | Xuất minh chứng, phản tư và giao challenge tiếp theo |

30 câu/nhiệm vụ phù hợp lượt ôn tập dài; trong giờ có thể dừng sớm và tải kết quả. Luật chơi phục vụ lớp học, không phải luật chính thức của chương trình truyền hình.

## Minh chứng và dữ liệu

Sinh viên có thể tải kết quả JSON sau lượt chơi, tải tiến độ để chuyển thiết bị, và tự lưu mã bài làm bằng cách sao chép. Giảng viên thu minh chứng qua kênh của lớp nếu cần. JS Studio hiện là ứng dụng luyện tập, không tự thu hay quản lý bài nộp tập trung.

Phân biệt storage mô phỏng với lưu trữ thật: `studioStorage` đặt lại khi chạy; tiến độ Studio được lưu cục bộ bằng ứng dụng chủ. Không nhập thông tin nhạy cảm vào ví dụ.
