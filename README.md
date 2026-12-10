# JS Studio

Học nền tảng JavaScript, chạy ví dụ để hiểu cơ chế, rồi tác động lên DOM và quan sát thay đổi. Học liệu tiếng Việt dành cho sinh viên CSE122, cùng cách học với [CSS Studio](https://ktzung.github.io/css-studio/).

**Web:** [ktzung.github.io/js-studio](https://ktzung.github.io/js-studio/)

## Hoạt động

**HỌC** bắt đầu với [Nền tảng JavaScript](https://ktzung.github.io/js-studio/#nen-tang): 28 chuyên đề theo 5 nhóm, từ môi trường chạy, kiểu dữ liệu, điều khiển, hàm và đối tượng đến Promise, closure, modules, DOM và sự kiện. Mỗi chuyên đề có mục tiêu, ba phần giải thích, hai ví dụ có kết quả và gợi ý thay đổi, lỗi thường gặp, bài tự làm và ba câu tự kiểm tra.

- 56 ví dụ: 55 chạy và sửa trực tiếp trong phòng thử có CodeMirror/Console; một ví dụ ES modules nhiều tệp được ghi rõ cách chạy ngoài script sandbox.
- 28 bài tự làm có mã khởi đầu, gợi ý, lời giải và kiểm tra đầu ra thực; 84 câu tự kiểm tra trộn thứ tự đáp án, chỉ ghi hoàn thành khi đúng cả ba câu của chuyên đề.
- Thư viện có tìm kiếm/lọc nhóm, mục lục và chuyển chuyên đề; liên kết hai chiều với thí nghiệm DOM. Tiến độ nền tảng dùng cùng bản sao JSON cũ, giữ các hoạt động và lịch sử đã lưu.

**Thí nghiệm JS–DOM** có 36 bài trong 8 nhóm: JavaScript nền tảng, tìm DOM, nội dung/thuộc tính, quản lý phần tử, sự kiện, biểu mẫu, trạng thái, bất đồng bộ/API. Mỗi bài có tình huống, kiến thức tiên quyết, cơ chế, dự đoán, mã mẫu, thao tác trải nghiệm, kiểm tra hành vi, lỗi thường gặp và mở rộng.

- 59 API/khái niệm tra cứu, có tìm kiếm và liên kết thẳng đến bài liên quan.
- 36 challenges sửa JavaScript lỗi với mẫu tương tác đặt cạnh kết quả.
- 3 dự án × 4 bước: Nhà sách Sao Mai, đăng ký câu lạc bộ đọc sách, bảng theo dõi việc đọc.
- Một trình soạn thảo CodeMirror có tab JS/HTML/CSS, tô màu cú pháp và định dạng Prettier; HTML thụt khối. Trình quan sát gồm cây DOM, Console và đường đi sự kiện. Chế độ Tập trung đưa các vùng này vào cùng màn hình.

**KIỂM TRA** dùng ngân hàng 240 câu có mã và 36 nhiệm vụ sửa mã. Mỗi lượt có 30 câu/nhiệm vụ không lặp; trộn đáp án trắc nghiệm.

- Chinh phục đỉnh JS: vòng 6–8–8–8, từ khóa CALLBACK, ngôi sao hy vọng.
- Triệu phú JavaScript: 30 bậc điểm, mốc an toàn sau câu 10 và 20; trả lời sai kết thúc sớm; 50:50, gợi ý, đổi câu. Đề tập trung một chủ đề dùng đủ 30 câu của chủ đề đó nên không còn câu tương đương để đổi.
- DOM cứu hộ: sửa mã và chấm bằng click/input/submit, thuộc tính, class, nội dung và trạng thái DOM. Gợi ý trừ 20; thử sai trừ 10; tự sửa đúng tối thiểu 40; xem lời giải nhận 0.

## Học liệu và giới hạn mô phỏng

Biên soạn theo định hướng giáo trình CSE122 chương 5–8 do giảng viên cung cấp trong tài liệu `tai-cau-truc-giaotrinh.md`, trọng tâm chương 6. Tuyến nền tảng đối chiếu các chủ đề ngày 1–23 của [30 Days of JavaScript · Asabeneh Yetayeh](https://github.com/Asabeneh/30-Days-Of-JavaScript), bổ sung scope/hoisting và modules; diễn giải, ví dụ và bài tập tiếng Việt được viết cho Studio, kèm liên kết MDN theo chuyên đề. Đây là học liệu bổ trợ, không phải bản xuất bản đầy đủ của giáo trình hay bản dịch 30 Days of JavaScript. Xem [hướng dẫn giảng dạy](HUONG_DAN_GIANG_DAY.md).

Mỗi lần chạy tạo một DOM mới để tránh nhân đôi listener. JS của học viên chạy trong iframe `sandbox="allow-scripts"`, không có `allow-same-origin`; CSP chặn mạng, form ngoài và mã động qua eval. Kiểm tra vòng lặp/callback phổ biến được chèn theo cây cú pháp, giới hạn 60.000 bước. Đây là giới hạn thực hành, không phải cơ chế bảo đảm chạy an toàn mọi chương trình JavaScript tùy ý: mã tiêu thụ bộ nhớ lớn hoặc các tính toán native quá dài vẫn có thể làm chậm tab.

`studioStorage` là kho chuỗi trong bộ nhớ, đặt lại mỗi lần chạy; không phải `localStorage` thật. `studioFetch` mô phỏng 200ms, trả đối tượng cơ bản `{ok,status,json()}` cho `/books`, `/missing` (404), `/error` (lỗi mạng), có hỗ trợ AbortSignal. Không phát sinh yêu cầu mạng và không mô phỏng toàn bộ Response/Fetch API. Lý thuyết phân biệt rõ API thật với tiện ích này.

Tiến độ hoàn thành, dấu có tham khảo và tối đa 20 tóm tắt lượt chơi lưu trên trình duyệt. Có xuất/nhập JSON hợp nhất tiến độ. Kết quả chi tiết tải riêng sau lượt chơi. Mã nháp chỉ ở trong phiên và không tự lưu khi đóng trang. Không thu thập tên/mã sinh viên, không có tài khoản, không gửi kết quả cho giảng viên. Muốn có đánh giá tập trung cần máy chủ và phân quyền riêng.

## Chạy từ mã nguồn

Cần Node.js 22+ và Python 3 cho máy chủ xem thử.

```sh
npm ci
npm test
npm run build
python3 -m http.server 5190 --bind 127.0.0.1
```

Mở `http://127.0.0.1:5190/docs/`. Không mở `index.html` qua `file://` vì ứng dụng dùng ES modules.

- `web/curriculum.js`: bài học, mã đúng/mã lỗi, hành động kiểm thử và danh mục API.
- `web/foundations/`, `web/foundations.js`: 28 chuyên đề, nguồn đối chiếu và liên kết kiến thức tiên quyết.
- `web/foundations-ui.js`, `web/foundations-state.js`, `web/foundations.css`: thư viện, trình đọc, phòng thử và trạng thái tự kiểm tra.
- `web/projects.js`: 12 bước dự án có kiểm tra hành vi.
- `web/questions.js`, `web/assessment.js`: ngân hàng câu hỏi và luật đề/điểm.
- `src/runner.js`, `src/instrument.js`, `src/messages.js`: chạy cách ly, guard vòng lặp và chuẩn hóa thông điệp từ iframe.
- `src/editor.js`, `src/formatter.js`: CodeMirror và Prettier.
- `scripts/build.mjs`: dựng `docs/` với đường dẫn tài nguyên tương đối cho GitHub project Pages.
- `qa/content.test.mjs`: kiểm tra dữ liệu, đề ngẫu nhiên, điểm, vòng lặp, thông điệp và sao lưu.
- `docs/qa.html`: kiểm chứng DOM thực cho toàn bộ 48 bài; so sánh mã mẫu phải đạt và mã lỗi phải không đạt.
- `qa/foundations.test.mjs`, `qa/console-format.test.mjs`: hợp đồng nội dung, quiz, tương thích tiến độ và hiển thị giá trị JavaScript.
- `docs/qa-foundations.html`: 111 trường hợp kiểm chứng 55 ví dụ chạy được, 28 lời giải và 28 mã khởi đầu trong sandbox thật.

GitHub Pages dùng nhánh `main`, thư mục `/docs`. Sau khi cập nhật: chạy `npm test`, `npm run build`, kiểm tra trang, commit cả nguồn lẫn `docs/`, rồi push. Không đưa dữ liệu cá nhân hay bí mật vào kho công khai.

Nguồn kỹ thuật: [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model), [sự kiện nổi bọt](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling), [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide). CodeMirror, Lezer, Prettier và esbuild giữ thông báo bản quyền trong các bundle. Nội dung thí nghiệm và câu hỏi được biên soạn cho Studio.
