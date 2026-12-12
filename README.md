# JS Studio — Learn JavaScript by Doing

**Problem First · DOM First · Language Later.** Trải nghiệm một ứng dụng nhỏ, xác định phần tử và sự kiện, viết hàm xử lý rồi quay lại hiểu JavaScript từ chính bài toán đó.

**Web:** [JS Studio · Trung tâm học](https://ktzung.github.io/js-studio/#hoc-tap) · [60 bài toán](https://ktzung.github.io/js-studio/#bai-toan) · [My Notes](https://ktzung.github.io/js-studio/#bai-toan/p13/explore) · [CSS Studio](https://ktzung.github.io/css-studio/)

Học liệu tiếng Việt dành cho người đã biết HTML/CSS nhưng mới học JavaScript, sinh viên CSE122 và giảng viên dạy thực hành. Không yêu cầu tài khoản. Mã nguồn bài học là HTML, CSS và Vanilla JavaScript, tải xuống và chạy độc lập.

## Bắt đầu bằng một bài toán

Lối vào mặc định là `#hoc-tap`: chọn học nền tảng, làm bài toán, luyện sửa mã hoặc dự án. Menu **Nội dung** và đường quay danh sách hiện trên cả desktop/mobile; các đường dẫn bài cũ vẫn hoạt động. Trang HỌC có liên kết tiếp tục hoạt động gần nhất.

Tuyến `#bai-toan` dùng nhất quán phương pháp:

1. **SELECT:** JavaScript cần làm việc với phần tử HTML nào?
2. **LISTEN:** Sự kiện nào yêu cầu công việc được thực hiện?
3. **HANDLE:** Hàm xử lý kiểm tra dữ liệu và thay đổi DOM hoặc dữ liệu ra sao?

| Cấp | Phạm vi | Số bài | Trọng tâm |
| --- | --- | ---: | --- |
| 0 · DOM Playground | p01–p12 | 12 | Lời chào, màu, bật/tắt, input, cỡ chữ, mật khẩu, chủ đề |
| 1 · CRUD Foundation | p13–p20 | 8 | Một ghi chú, hồ sơ, thẻ sinh viên, thông báo, avatar, mục tiêu, sản phẩm, thiệp |
| 2 · CRUD Collection | p21–p32 | 12 | Nhiều mục độc lập, nút động, cập nhật/xóa đúng mục, quy tắc dữ liệu riêng |
| 3 · CRUD with Logic | p33–p44 | 12 | Tổng tiền, điểm, tồn kho, tiến độ và các ràng buộc nghiệp vụ |
| 4 · CRUD Components | p45–p56 | 12 | Kanban, flashcard, quiz, survey, navigation, accordion, tabs, widget, catalog, blog, bookmark, portfolio |
| 5 · From DOM to Data | p57–p60 | 4 | Dữ liệu trong bộ nhớ, LocalStorage và REST API mô phỏng |

48 bài chính có CREATE, READ, UPDATE, DELETE trong cùng bài toán. 12 bài khởi động tập trung một vài thao tác DOM; đổi màu hoặc ẩn/hiện không được gọi là CRUD dữ liệu đầy đủ. Mỗi bài có yêu cầu và kiểm tra nghiệp vụ riêng, không chỉ đổi tên đối tượng.

## Năm chế độ của cùng một bài

| Chế độ | Công việc của người học |
| --- | --- |
| Khám phá · Explore | Thử sản phẩm mẫu và quan sát kết quả trước khi đọc mã |
| Hướng dẫn · Guided | Đối chiếu HTML/JS, đi qua SELECT → LISTEN → HANDLE và đọc phân tích CRUD |
| Thực hành · Practice | Hoàn thiện starter, chạy mã thật và kiểm tra hành vi |
| Thử thách · Challenge | Tự viết từ yêu cầu, HTML/CSS và tiêu chí; lời giải chỉ mở theo yêu cầu |
| Ôn tập · Review | Dự đoán, ghép phần tử–sự kiện–handler, sắp xếp ba bước và chẩn đoán lỗi |

17 thành phần sư phạm của mỗi bài được phân bố vào các chế độ: bài toán, demo, đầu ra, CRUD, cấu trúc HTML, phân tích phần tử/sự kiện, ba bước xử lý, toàn bộ mã, trực quan hóa, kiến thức phía sau mã, lỗi thường gặp, thực hành, thử thách, tự kiểm tra và checklist. Giảng viên không cần trình bày tất cả trong một màn hình hoặc một tiết học.

## Công cụ học và dạy

- Practice/Challenge dùng bàn làm việc vừa chiều cao màn hình: mã nguồn, kết quả và mẫu tương tác cùng hiện trên máy tính. Có thanh chỉnh tỷ lệ vùng mã, cỡ chữ và thu/phóng hai preview đồng bộ (65/80/100%). Điện thoại chuyển tab Mã nguồn/Kết quả/Mẫu tại cùng vị trí.
- Trình soạn thảo chung ba tab JS/HTML/CSS, tô cú pháp, số dòng, gấp khối, sao chép, chạy/đặt lại, tự lưu và tải ZIP. Mã mẫu và bản nguồn tải xuống được xuống dòng, thụt 2 dấu cách, chiều dòng mục tiêu 80 ký tự. Nháp đã lưu giữ nguyên; dùng **Định dạng** hoặc **Shift + Alt + F**, rồi Undo nếu cần.
- Yêu cầu, học liệu, Console, cây DOM và nhật ký sự kiện mở theo nút khi cần; không chiếm chỗ của ba vùng làm việc mặc định.
- Cây DOM thật, thay đổi trước/sau, Console và nhật ký sự kiện. Với tracing được hỗ trợ, quan sát truy vấn, đăng ký listener, tên handler và mutation. Phát từng STEP là hướng dẫn sư phạm của bài mẫu; đây không phải debugger từng dòng cho mọi mã tự viết.
- Từ điển ngữ cảnh **100 mục**, có định nghĩa, phát âm tham khảo, cú pháp, tham số/giá trị trả về, ví dụ, STEP và vai trò trong bài. Trong editor dùng **Alt + click** từ khóa; click thường vẫn để đặt con trỏ/sửa mã. Có nút thuật ngữ và trang từ điển để dùng bằng bàn phím, không phụ thuộc hover.
- Debugging Lab **16 tình huống**: 14 biến thể JavaScript lỗi có chạy/kiểm tra và 2 tình huống chẩn đoán tích hợp HTML. Hai tình huống HTML không được trình bày như đang mô phỏng một tải script thật.
- Bản đồ kiến thức nối bài toán với khái niệm và tuyến **28 chuyên đề nền tảng**. Kiến thức được mở sau hoặc khi cần từ bài đang làm.
- Teacher Mode hỗ trợ trình chiếu, phóng to mã, HTML/JS song song, từng STEP, đề dạng in, rubric CSV, starter/solution ZIP và liên kết trực tiếp. Đây là công cụ giảng dạy công khai, không phải khu vực quản trị bảo mật.

Rubric 100 điểm: SELECT 20, LISTEN 20, HANDLE/CRUD 40, kiểm tra dữ liệu 10, tổ chức/giải thích mã 10. Hành vi và dữ liệu cung cấp bằng chứng cho **50 điểm tự động**; **50 điểm còn lại cần giảng viên đánh giá**. Vượt bộ test không chứng minh thuật toán đúng với mọi đầu vào, không tự đánh giá đầy đủ cấu trúc hay hiểu biết của người học.

Phần KIỂM TRA cũng dùng bố cục gọn: DOM cứu hộ có mã/kết quả/mẫu cùng màn hình; điện thoại chuyển ba tab. Câu trắc nghiệm có mã đặt đề và mã cạnh đáp án, phản hồi và bảng điểm. Console và báo cáo kiểm tra mở theo yêu cầu.

## Học liệu trước đây vẫn dùng được

Các ID và đường dẫn cũ được giữ: [28 chuyên đề](https://ktzung.github.io/js-studio/#nen-tang), [36 thí nghiệm JS–DOM](https://ktzung.github.io/js-studio/#hoc), [90 bài luyện sửa mã](https://ktzung.github.io/js-studio/#challenges), 3 dự án × 4 bước và 59 API/khái niệm tra cứu. Tuyến nền tảng có 56 ví dụ, 28 bài tự làm và 84 câu tự kiểm tra; một ví dụ ES modules nhiều tệp được ghi rõ cách chạy ngoài script sandbox.

[KIỂM TRA](https://ktzung.github.io/js-studio/#kiem-tra) giữ ngân hàng 240 câu có mã và ba trò chơi, mỗi lượt 30 câu/nhiệm vụ không lặp:

- Chinh phục đỉnh JS: vòng 6–8–8–8, từ khóa CALLBACK, ngôi sao hy vọng.
- Triệu phú JavaScript: 30 bậc, mốc an toàn câu 10/20, ba trợ giúp; sai một câu kết thúc sớm. Đề một chủ đề dùng đủ 30 câu nên có thể không còn câu tương đương để đổi.
- DOM cứu hộ: chọn ngẫu nhiên 30 nhiệm vụ từ 90 bài sửa mã, hoặc chọn riêng cơ bản/trung cấp/nâng cao với 30 bài mỗi mức; đề trộn cân bằng ba mức. Chấm bằng thao tác/DOM. Gợi ý trừ 20, thử sai trừ 10, tự sửa đúng tối thiểu 40, xem lời giải nhận 0.

54 bài sửa mới tập trung JS–DOM: tìm đúng phần tử, thuộc tính/trạng thái, tạo–sửa–xóa nút, sự kiện, biểu mẫu, delegation và đồng bộ dữ liệu với giao diện. Thư viện `#challenges` lọc theo chủ đề và mức độ; quay lại giữ bộ lọc, Bài tiếp theo dùng cùng phạm vi. Khi rời lượt kiểm tra đang làm, hệ thống yêu cầu chọn tiếp tục hoặc kết thúc và giữ kết quả đã làm.

## Dữ liệu và ranh giới chạy mã

Tiến độ cũ dùng phiên bản 1 được giữ, bổ sung ID p01–p60. Hoàn thành, dấu có tham khảo và tối đa 20 tóm tắt trò chơi lưu trên thiết bị; xuất/nhập JSON hợp nhất tiến độ. Kết quả trò chơi chi tiết tải riêng. Không thu tên/mã sinh viên, không có backend thu bài; giảng viên tự tổ chức nộp minh chứng qua kênh lớp.

Mã bài toán mới tự lưu riêng theo **bài + chế độ**, phục hồi khi tải lại. Đây là kho nháp khác với dữ liệu nghiệp vụ của bài p58. Nháp của các thí nghiệm cũ giữ hành vi theo phiên; tải mã hoặc ZIP khi cần lưu thành tệp.

JS học viên chạy trong iframe `sandbox="allow-scripts"` không có `allow-same-origin`. Ứng dụng giới hạn giao tiếp `postMessage`, CSP chặn tài nguyên/mạng không được phép và guard theo cây cú pháp giới hạn nhiều vòng lặp/callback phổ biến. Đây không phải bảo đảm mọi chương trình tùy ý đều không thể làm chậm tab; tính toán native quá lâu hoặc sử dụng bộ nhớ lớn vẫn có giới hạn.

| Phạm vi | Trong Studio | Bản mã tải xuống |
| --- | --- | --- |
| Bài DOM/in-memory | DOM mới khi chạy; dữ liệu không mặc nhiên bền vững | JS thuần, trạng thái trong trang |
| p58 LocalStorage | Code gọi `localStorage`, được nối tới kho **tách theo bài** qua cầu nối giới hạn; không đọc tiến độ/nháp ứng dụng | `localStorage` trình duyệt thật theo origin; nên dùng Live Server |
| p59/p60 REST CRUD | Code gọi `fetch`, nền tảng thay bằng mock GET/POST/PATCH/PUT/DELETE cho `/students`, `/products` | Kèm `js/mock-api.js`, vẫn mô phỏng, không có máy chủ thật |
| Tiện ích cũ | `studioStorage` là bộ nhớ đặt lại mỗi lần chạy; `studioFetch` mô phỏng dữ liệu sách | Không nhầm với API CRUD mới |

Mock API có độ trễ, lỗi mạng và lỗi HTTP tái lập được; dữ liệu đặt lại theo lượt chạy trang. Không dùng dữ liệu cá nhân thật để thử. Teacher Mode hoặc ẩn lời giải trên UI không tạo phân quyền bí mật trong một website tĩnh.

## Chạy và cập nhật mã nguồn

Cần Node.js 22+ để build nền tảng và Python 3 để xem thử. Người học chạy tệp bài DOM tải xuống không cần Node hoặc framework.

```sh
npm ci
npm test
npm run build
python3 -m http.server 5190 --bind 127.0.0.1
```

Mở `http://127.0.0.1:5190/docs/`. Không mở ứng dụng ESM chính qua `file://`. `docs/` là đầu ra tái tạo; sửa nguồn trong `web/` hoặc `src/`.

| Nguồn | Vai trò |
| --- | --- |
| `web/problems/`, `web/problem-studio.js`, `web/problem-state.js` | 60 bài toán, dữ liệu sư phạm, engine chế độ và nháp |
| `web/dictionary.js`, `web/debugging.js` | Từ điển và tình huống gỡ lỗi |
| `web/foundations/`, `web/foundations-ui.js` | Kiến thức phía sau mã, trình đọc và phòng thử |
| `web/curriculum.js`, `web/projects.js`, `web/repairs-extra.js` | Thí nghiệm, dự án và 90 bài sửa mã theo ba mức |
| `web/navigation.js` | HỌC hub, breadcrumb và menu nội dung |
| `src/runner.js`, `src/instrument.js`, `src/messages.js`, `src/problem-runtime.js` | Sandbox, guard, thông điệp và tracing/storage adapter |
| `src/mock-api.js`, `src/source-export.js` | REST mô phỏng, mã độc lập và ZIP |
| `qa/`, `docs/qa-problems.html` | Kiểm tra Node và trang chạy kiểm chứng DOM thực |
| `scripts/build.mjs` | Build tương đối cho GitHub Pages, tạo `docs/examples/p01`…`p60` cùng `source.zip`/`starter.zip` |

GitHub Pages dùng `main` và `/docs`. Trước khi push, chạy test/build, kiểm chứng các trang QA liên quan và thử luồng người học. Kết quả thực tế và giới hạn được ghi trong [QA_REPORT.md](QA_REPORT.md), không suy ra chỉ từ việc build thành công.

Xem [hướng dẫn giảng dạy](HUONG_DAN_GIANG_DAY.md) và [hướng dẫn biên soạn](AUTHORING.md).

## Nguồn và giấy phép

Học liệu biên soạn theo cấu trúc CSE122 chương 5–8 trong tài liệu giảng viên cung cấp. Tuyến nền tảng đối chiếu phạm vi [30 Days of JavaScript · Asabeneh Yetayeh](https://github.com/Asabeneh/30-Days-Of-JavaScript); nội dung tiếng Việt, ví dụ và bài tập được viết cho Studio, không phải bản dịch hay giáo trình xuất bản đầy đủ. Nguồn kỹ thuật: [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model), [JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide). Mỗi chuyên đề có tài liệu đối chiếu riêng. CodeMirror, Lezer, Prettier và esbuild giữ thông báo giấy phép trong bundle.
