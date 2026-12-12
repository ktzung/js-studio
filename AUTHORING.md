# Biên soạn bài toán cho JS Studio

Hướng dẫn mở rộng học liệu theo **Problem First · DOM First · Language Later**, giữ engine, sandbox và hợp đồng dữ liệu hiện có. Đọc [README.md](README.md), [hợp đồng bài toán](web/problems/CONTRACT.md) và một bài hoàn chỉnh như p13 trong [part-a.js](web/problems/part-a.js) trước khi sửa.

## Cấu trúc nguồn và quy tắc sở hữu

| Nơi sửa | Nội dung |
| --- | --- |
| `web/problems/part-a.js` | p01–p32: playground, CRUD đơn thể và collection |
| `web/problems/part-b.js` | p33–p60: logic, components, dữ liệu/storage/API |
| `web/problems/index.js` | Ghép bài, thứ tự, các cấp và năm chế độ |
| `web/problem-studio.js` | Giao diện và tương tác chung; không đặt từng bài riêng vào UI |
| `web/problem-state.js` | Khóa và kiểm tra nháp, tách STEP, so sánh DOM |
| `web/dictionary.js`, `web/debugging.js` | Thuật ngữ và tình huống chẩn đoán theo bài |
| `src/runner.js`, `src/problem-runtime.js` | Thực thi cách ly, hành vi kiểm tra và trace/storage |
| `src/mock-api.js`, `src/source-export.js` | API mô phỏng và mã độc lập/ZIP |
| `qa/problems-browser.js` | Kiểm chứng mã mẫu, starter, mã lỗi và biến thể debug trong DOM thật |

Không sửa trực tiếp `docs/`: mỗi build tái tạo thư mục. Giữ ID p01–p60 và ID học liệu cũ để tiến độ/liên kết còn dùng được. Nếu thêm p61 trở đi, đây là mở rộng chương trình: cập nhật nguồn tổng hợp, số lượng kỳ vọng, bộ test, liên kết và tài liệu một cách có chủ ý; không đổi ID bài cũ để lấp vị trí.

## Thiết kế bài trước khi viết mã

Xác định bốn thứ bằng câu cụ thể: người dùng là ai, đối tượng được quản lý là gì, đầu vào hợp lệ là gì, hành vi quan sát được sau từng thao tác là gì. Ví dụ “quản lý sách” chưa đủ; “sửa tác giả cuốn thứ hai nhưng cuốn đầu và trạng thái đã đọc không đổi” có thể kiểm tra được.

Một bài mới phải có nghiệp vụ riêng và ít nhất một kiểm tra cho nghiệp vụ ấy. Không sao chép một danh sách rồi chỉ đổi từ “sách” thành “bạn bè”. Những biến thể hợp lý gồm chống trùng theo mã, tổng tín chỉ, giới hạn tồn kho, trạng thái đọc, lọc nhóm, alt của ảnh, chính sách URL, quan hệ aria của một component.

Phân biệt lớp dữ liệu:

- `crudType: 'dom'`: dữ liệu được đọc/quản lý qua các phần tử của trang.
- `memory`: trạng thái mảng/đối tượng trong bộ nhớ là nguồn dữ liệu, DOM là cách render.
- `storage`: lưu bằng `localStorage` trong source; Studio cấp kho tách theo bài, bản tải xuống dùng API thật.
- `api`: source dùng `fetch`; Studio/bản xuất cài REST mock có nhãn, không tự biến thành backend.

Level 0 được phép chỉ có một vài thao tác DOM. Mọi bài chính p13–p60 phải có đủ CREATE/READ/UPDATE/DELETE trong cùng tình huống. Ẩn một mục hoặc đổi màu không được tính là DELETE dữ liệu.

## Hợp đồng nội dung bắt buộc

Mỗi module export `PROBLEMS` dạng mảng ESM và import được bằng Node mà không cần DOM. Có thể dùng factory ở lớp biên soạn, nhưng `lesson.js` sau khi tạo dữ liệu phải là source Vanilla JS đầy đủ, độc lập; không gọi hàm bí mật của nền tảng.

Các nhóm trường cần điền:

| Nhóm | Trường và yêu cầu |
| --- | --- |
| Định danh | `id`, `slug`, `number`, `title`, `level`, `description`, `estimatedTime`, `prerequisites` |
| Bài toán | `realWorldProblem`, `learningOutcomes`, `crudType`, `crudOperations` với action/input/result/element/event/handler/test cụ thể |
| HTML/sự kiện | `uiElements`, `eventMappings`; ID/selector khớp HTML hoặc phần tử tạo động thật |
| Ba bước | `step1`, `step2`, `step3` có `explanation` và `focus` khớp source |
| Mã | `html`, `css`, `js`, `starterCode`, `brokenCode` |
| Luyện tập | `practiceTasks`, `challenges` có tiêu chí, `commonMistakes` có step/symptom/cause/diagnose/hint/fix |
| Đánh giá | Đúng 3 `checks`, mỗi câu 4 lựa chọn khác nhau, `answer` là chỉ số gốc; `testCases`, `assessmentRubric`, `checklist` |
| Liên kết | `domConcepts`, `languageConcepts`, `foundationIds`, `relatedLessons`, `glossaryReferences`, `teacherNotes` |
| Adapter | `storage`, `mockApi` chỉ bật khi bài thực sự cần khả năng tương ứng |

17 thành phần sư phạm được engine phân phối sang năm chế độ. Không cần một đoạn văn khuôn mẫu cho mỗi trường; cần giải thích đúng dữ liệu, selector, event và handler thực của bài đó.

Rubric giữ 100 điểm: SELECT 20 (`teacher`), LISTEN 20 (`teacher`), HANDLE/CRUD 40 (`auto`), validation 10 (`auto`), readability 10 (`teacher`). Chỉ mô tả tự động kiểm chứng những gì bộ test thực sự quan sát; không hứa chấm cấu trúc hoặc hiểu biết ngôn ngữ bằng kết quả DOM đơn thuần.

## Mã học viên theo ba bước

Mã khởi đầu và lời giải cần giữ bố cục dễ đọc:

```js
// Bài toán: Thay lời chào khi người học yêu cầu.

// STEP 1: SELECT — Chọn các phần tử cần làm việc
const nutChao = document.getElementById('nut-chao');
const loiChao = document.getElementById('loi-chao');

// STEP 2: LISTEN — Giao hàm cho trình duyệt gọi khi click
nutChao.addEventListener('click', doiLoiChao);

// STEP 3: HANDLE — Thực hiện thay đổi
function doiLoiChao() {
  loiChao.textContent = 'Chào bạn đến với JS Studio.';
}
```

Đầu chương trình chỉ chọn được phần tử đã tồn tại. Nút tạo động có thể gắn named listener trong hàm tạo; giải thích vì sao phải làm lúc đó. Ở bài nâng cao, delegation phải giới hạn đúng container và xử lý `target` có thể là phần tử con.

p01–p20 ưu tiên `getElementById`, hàm có tên, cú pháp căn bản. Không thêm arrow, class, destructuring hoặc spread chỉ để rút ngắn mã. Tên biến và handler nên nói đúng ý nghĩa dữ liệu. Không hi sinh tính đúng đắn/khả năng đọc để ép số dòng. Mục tiêu tham khảo: khởi động 5–20 dòng; một đối tượng 25–60 dòng; nhiều mục 40–100 hoặc hơn nếu nghiệp vụ cần và được giải thích.

HTML là body fragment có cấu trúc ngữ nghĩa, label thật, nút `type="button"` khi không phải gửi form. Không chèn script vào fragment hoặc dùng inline `onclick`. Dùng `textContent`/`createElement` cho nội dung nhập; không nội suy dữ liệu người dùng vào `innerHTML`. Nếu ảnh cần minh họa, dùng tài nguyên được phép/data SVG và alt phù hợp. Nếu bài cho nhập đích liên kết, phải có chính sách giao thức/đích rõ ràng, không coi `setAttribute` là bộ làm sạch URL.

## Viết kiểm tra hành vi

Mỗi `testCases` có `name`, `step`, `category`, `actions`, `expect`. Các ca **chạy tuần tự trong cùng một iframe mới**, nên ca sau nhìn dữ liệu mà ca trước để lại. Không giả định chúng được reset riêng. Nếu cần đổi bản nháp, đặt lại đúng các trường đầu vào trong actions của ca đó.

Runner hỗ trợ:

- `click`: gọi thao tác click của phần tử.
- `input`/`change`: đặt `value`, phát sự kiện có bubbling.
- `submit`: phát sự kiện submit có thể hủy.
- `key`: phát keydown với `key` cụ thể.
- `wait`: chờ theo `ms`, giới hạn mỗi lần tối đa 2000ms.
- `waitFor`: chờ một điều kiện DOM theo các trường expect; dùng `selector`, `attr`/`text`/`count`... và `timeout` tối đa 5000ms. Runner kiểm tra ngay rồi theo dõi mutation, không liên tục poll bằng timer.

Expect hỗ trợ selector với `count`, `text`, `includes`, `value`, `attr`, `classes`, `visible`, `css`. `text` so khớp nội dung trim; `includes` kiểm tra phần nội dung; `count: 0` xác nhận không có đối tượng. Cần kiểm tra cả sự tồn tại và giá trị khi phù hợp.

Ví dụ một ca đúng đối tượng:

```js
{
  name: 'UPDATE: sửa mục thứ hai, giữ mục đầu',
  step: 3,
  category: 'crud',
  actions: [
    { type: 'input', selector: '#cong-viec', value: 'Ôn HANDLE' },
    { type: 'click', selector: '#muc-2 .nut-sua' }
  ],
  expect: [
    { selector: '#muc-2 .truong-cong-viec', text: 'Công việc: Ôn HANDLE' },
    { selector: '#muc-1 .truong-cong-viec', text: 'Công việc: Ôn SELECT' }
  ]
}
```

Trước ca này phải có ca tạo hai mục. Bộ kiểm tra collection tối thiểu cần: tạo trắng bị từ chối, tạo hai dữ liệu khác nhau, READ đúng mục, UPDATE mục thứ hai giữ mục đầu, sửa trắng giữ dữ liệu cũ, DELETE một mục giữ mục khác và kiểm tra nghiệp vụ riêng. Với một đối tượng, thêm tạo đè và UPDATE khi chưa có đối tượng nhưng bản nháp không rỗng để kiểm tra guard null thực sự.

Không kiểm tra chuỗi source phải giống đáp án. Chỉ nhìn text tổng của toàn trang cũng chưa đủ: một sửa sai đối tượng vẫn có thể để text đó xuất hiện ở đâu đó. Dùng selector phạm vi cụ thể và kiểm tra mục không được thay đổi. `starterCode` phải còn việc cần hoàn thiện; `brokenCode` phải là lỗi có ý nghĩa mà test phát hiện. Cả ba source đều cần cú pháp hợp lệ, trừ bài gỡ lỗi riêng có chủ đích và được engine hỗ trợ.

## Lưu trữ và REST mock

p58 dùng API `localStorage` trong source. Nền tảng thay bằng adapter trong khung học, chỉ trao đổi dữ liệu của namespace bài với ứng dụng chủ; không đọc hoặc ghi khóa tiến độ/nháp của Studio. Bản xuất dùng `localStorage` thật. Test được cấp kho riêng để không thay dữ liệu người dùng đang thực hành. Không bật `storage` chỉ để tiện truy cập kho của ứng dụng.

p59/p60 dùng `fetch('/students')` hoặc `fetch('/products')` và các đường dẫn `/<resource>/<id>` với GET/POST/PATCH/PUT/DELETE. Body JSON, header `Content-Type: application/json`; phản hồi có `ok`, `status`, `json()`. Truy vấn `?fail=1` mô phỏng lỗi mạng; `?status=500` mô phỏng HTTP lỗi. Luôn thử success, lỗi và khả năng dùng lại giao diện sau lỗi.

Không dùng thời gian cố định 300ms làm bằng chứng API đã hoàn tất: timer của iframe ẩn có thể bị trình duyệt trì hoãn. Chờ trạng thái thật, chẳng hạn nút Lưu được mở lại sau khi callback hoàn tất:

```js
{ type: 'waitFor', selector: '#save', attr: { disabled: null }, timeout: 5000 }
```

Chọn điều kiện thể hiện đúng công việc đã kết thúc; nếu chỉ nhìn nút vốn đã mở từ đầu, test có thể đi tiếp quá sớm. p59/p60 dùng thời hạn báo cáo tổng 30000ms trong QA và bộ chấm; các luồng cũ giữ 12000ms. Chờ điều kiện không loại bỏ kiểm tra nội dung/đối tượng sau khi thao tác xong.

Đây là mô phỏng REST để học, không phải backend. `mockApi: true` khiến Studio cài adapter và source export kèm `js/mock-api.js`. Dữ liệu mock đặt lại theo lượt chạy trang. Muốn kết nối máy chủ thật cần thiết kế API, CORS, xác thực/phân quyền và kiểm tra phía máy chủ ở một phạm vi riêng; không đưa secret hoặc API key vào source frontend.

## Thêm từ điển, debug và liên kết kiến thức

Một thuật ngữ mới cần định nghĩa, cú pháp, tham số, giá trị trả về, ví dụ tối giản, cách đọc tham khảo, lỗi thường gặp và nguồn chính thống. Liên kết nó với STEP và vai trò thật trong bài; không tạo tooltip chung chung chỉ lặp lại tên API.

Tương tác từ điển trong editor là **Alt + click**, để click thường tiếp tục dùng đặt con trỏ và chỉnh sửa mã. Luôn cung cấp nút thuật ngữ hoặc lối tra bằng bàn phím; không yêu cầu hover hay Alt + click là cách truy cập duy nhất.

Debug card phải có triệu chứng, nguyên nhân, các bước chẩn đoán, gợi ý, bản sửa và đối tượng lesson liên quan. Với biến thể `code`, `brokenTransform.find` phải khớp đúng một vị trí source hiện tại và sau thay đổi phải bị test từ chối. Với lỗi tích hợp như thiếu script, dùng dạng `diagnosis` đúng nhãn; không tuyên bố đã tái tạo một lỗi tải HTML nếu chỉ hiển thị lời giải thích.

`foundationIds` phải trỏ ID hiện có trong `web/foundations.js`. Dẫn người học quay lại khái niệm vừa xuất hiện: hàm với handler, chuỗi với trim, điều kiện với validator, mảng/đối tượng với state, Promise với fetch. Không đưa toàn bộ lý thuyết ngôn ngữ lên trước Explore.

## Kiểm tra, xuất mã và xuất bản

```sh
npm test
npm run build
python3 -m http.server 5190 --bind 127.0.0.1
```

1. Kiểm tra Node: metadata, ID, tham chiếu, ba STEP, rubric, source syntax và các hợp đồng cũ.
2. Mở `http://127.0.0.1:5190/docs/qa-problems.html?lesson=p13` khi sửa một bài. Bỏ query để chạy toàn bộ. Trang đối chiếu lời giải đạt, starter/mã lỗi không đạt và các biến thể debug liên quan.
3. Mở cả năm chế độ, sửa/chạy thực tế, kiểm tra nháp phục hồi sau tải lại, chuyển bài/chế độ khi tác vụ đang chờ, thử dữ liệu biên và bàn phím.
4. Chạy các trang hồi quy `qa.html` và `qa-foundations.html` khi có thay đổi chia sẻ runner/editor/progress.
5. Tải ZIP hoặc mở `docs/examples/p13/index.html`; kiểm tra không cần nền tảng Studio để chạy. Bài API phải có mock adapter đi kèm; bài storage phải nêu khác biệt origin thật.
6. Kiểm tra 390px không tràn ngang, điều khiển có tên và kết quả/feedback đọc được. Không coi screenshot đẹp là đủ chứng minh logic đúng.
7. Cập nhật [QA_REPORT.md](QA_REPORT.md) với kết quả thực đã chạy, trường hợp chưa kiểm chứng và giới hạn còn lại. Chỉ ghi “đạt” khi có bằng chứng.
8. Commit cả nguồn và `docs/`, push lên `main`; GitHub Pages phục vụ `/docs`. Xác minh bản công khai tại [JS Studio](https://ktzung.github.io/js-studio/#bai-toan).

## Checklist trước khi gửi thay đổi

- Bài có người dùng, đầu vào, đầu ra và nghiệp vụ riêng; không phải bản đổi tên cơ học.
- Đủ 17 thành phần nội dung, năm chế độ có dữ liệu thật; không placeholder.
- JS tải xuống độc lập, Vanilla JS, đúng ba STEP, named handlers ở phần nhập môn.
- CRUD nhận dữ liệu hợp lệ và từ chối dữ liệu sai; sửa/xóa đúng đối tượng.
- Lời giải qua test; starter, broken và debug variants được từ chối đúng lý do.
- Nháp, tiến độ và dữ liệu storage của bài không dùng chung namespace.
- Điểm tự động chỉ phản ánh hành vi đã kiểm chứng; giảng viên chấm phần cấu trúc/giải thích.
- Giữ ID/đường dẫn học liệu cũ; không thêm bí mật hoặc dữ liệu cá nhân vào kho công khai.
