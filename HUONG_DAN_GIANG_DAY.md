# Dùng JS Studio trong lớp học

Mở [Trung tâm học](https://ktzung.github.io/js-studio/#hoc-tap) để chọn nền tảng, bài toán, luyện sửa mã hoặc dự án. Có thể vào thẳng [lộ trình bài toán](https://ktzung.github.io/js-studio/#bai-toan). Người học chỉ cần HTML/CSS ban đầu; không phải học hết lý thuyết ngôn ngữ mới được thao tác DOM. Hướng dẫn này dành cho giảng viên thiết kế tiết học thực hành, không phải quy trình quản trị tài khoản.

## Chuẩn bị buổi học

- Chọn một bài vừa sức và thử các thao tác trước giờ dạy. [p13 My Notes](https://ktzung.github.io/js-studio/#bai-toan/p13/explore) là mẫu đầu tiên cho CRUD một đối tượng.
- Cho sinh viên mở liên kết trực tiếp đến đúng bài/chế độ. `#bai-toan/p13/practice` mở starter; `#bai-toan/p13/challenge` mở yêu cầu tự làm.
- Khi mạng lớp không ổn định, tải ZIP nguồn và starter từ công cụ giảng viên. Bài DOM thuần mở `index.html` sau giải nén; bài LocalStorage nên chạy bằng VS Code Live Server để có origin HTTP ổn định.
- Chỉ dùng dữ liệu giả. Teacher Mode công khai không chứa danh sách sinh viên, kho bài nộp riêng hoặc cơ chế đăng nhập/phân quyền.

## Tổ chức tiết luyện sửa mã

Thư viện Luyện sửa mã có 90 bài, chia đều 30 cơ bản, 30 trung cấp, 30 nâng cao. Chọn chủ đề và mức độ trước khi mở bài; đường quay Danh sách giữ bộ lọc và nút Bài tiếp theo theo cùng phạm vi. Bắt đầu từ chọn đúng nút/nội dung/thuộc tính, chuyển sang biểu mẫu/sự kiện/nút động, rồi kiểm tra tính nhất quán khi thao tác lặp và các trạng thái biên.

Với DOM cứu hộ, chọn trộn ba mức hoặc một mức riêng cho lượt 30 nhiệm vụ. Cho người học thử cùng thao tác ở mẫu và kết quả, giải thích nguyên nhân rồi sửa mã. Nên thử cả phần tử hoặc dữ liệu không được thay đổi; đạt bộ chấm không thay thế việc giải thích. Khi cần đổi nội dung trong một lượt đang làm, dùng menu và chọn kết thúc lượt hoặc tiếp tục rõ ràng.

## Chu trình Problem First

1. **Bài toán:** mô tả người dùng, dữ liệu đầu vào, công việc phải làm và điều gì không được xảy ra.
2. **Explore:** cho thao tác mẫu trước khi đọc mã. Thử cả dữ liệu đúng, rỗng và một trường hợp biên.
3. **Phân tích CRUD:** đối tượng nào được quản lý? Tạo, đọc, sửa, xóa khác nhau ở điều kiện và kết quả nào?
4. **SELECT:** tìm phần tử HTML nhận đầu vào/sự kiện và phần tử nhận kết quả. Đối chiếu ID thật; phân biệt `value` với `textContent`.
5. **LISTEN:** nối sự kiện với named handler. Giải thích vì sao truyền `taoGhiChu`, không viết `taoGhiChu()` khi đăng ký.
6. **HANDLE:** lần theo dữ liệu, kiểm tra, `return` sớm, tạo/cập nhật/gỡ phần tử và phản hồi. Chỉ ra các nút được tạo động cần được gắn listener khi nào.
7. **Practice:** hoàn thiện từng hành vi, chạy và kiểm tra ngay. Không đợi viết xong cả ứng dụng mới thử.
8. **Challenge:** giao biến thể độc lập; yêu cầu giữ hành vi cũ và bổ sung tiêu chí nghiệp vụ cụ thể.
9. **Review:** dự đoán, ghép nối, sắp xếp các bước, chẩn đoán lỗi từ triệu chứng.
10. **Language Later:** mở từ điển hoặc chuyên đề “JS phía sau mã” để hệ thống hóa khái niệm vừa dùng; quay lại bài toán để kiểm chứng.

Các thành phần của một bài được chia vào năm chế độ, không phải 17 màn hình cần bấm theo một trình tự cứng. Có thể học lại một phần mà không bắt đầu lại toàn bộ.

## Dạy My Notes như một bài đầu tiên

| Bước trình diễn | Điều cần quan sát | Câu hỏi cho người học |
| --- | --- | --- |
| Nhập `Ôn DOM` nhưng chưa Tạo | Input thay, vùng ghi chú chưa có đối tượng | Dữ liệu đang ở đâu? |
| Tạo ghi chú | Có một `p#ghi-chu` mới trong cây DOM | Vì sao không chọn được phần tử này trước khi tạo? |
| Nhập bản nháp khác, bấm Đọc | READ vẫn hiện dữ liệu của ghi chú đã lưu | Đọc bản nháp và đọc đối tượng khác nhau thế nào? |
| Tạo lần nữa | Không âm thầm ghi đè | CREATE và UPDATE có thể dùng thay nhau không? |
| Sửa bằng khoảng trắng | Dữ liệu cũ giữ nguyên; có phản hồi | `trim()` trả gì? Vì sao phải return sớm? |
| Sửa hợp lệ | Cùng đối tượng đổi nội dung, bản đọc đồng bộ | Đang sửa một nút hay tạo một nút khác? |
| Xóa | Phần tử biến mất; bản đọc không giữ dữ liệu cũ | `remove()` khác `textContent = ''` như thế nào? |
| Có bản nháp nhưng chưa có đối tượng, bấm Sửa | Không tạo dữ liệu giả, không lỗi null | Kiểm tra tồn tại phải đặt ở đâu? |

Sau bài một ghi chú, chuyển [p21 To-do List](https://ktzung.github.io/js-studio/#bai-toan/p21/explore). Yêu cầu tạo ít nhất hai mục khác nhau rồi sửa mục thứ hai và xóa mục thứ nhất. Thao tác này phát hiện lỗi “luôn chọn phần tử đầu” mà một mục đơn lẻ không bộc lộ.

## Chọn cấp độ theo sản phẩm quan sát

| Cấp và số bài | Sản phẩm/ý niệm cần đạt |
| --- | --- |
| Level 0 · 12 bài | Nhìn thấy input/event làm đổi DOM; thử thao tác hai chiều, không gọi đổi màu là CRUD đầy đủ |
| Level 1 · 8 bài | Đủ bốn thao tác với một đối tượng; không tạo đè, không nhận dữ liệu trắng |
| Level 2 · 12 bài | Nhiều mục độc lập; nút động, đối tượng đúng, bộ lọc và quy tắc riêng |
| Level 3 · 12 bài | Số học, tổng, giới hạn, trạng thái và ràng buộc nghiệp vụ nhất quán sau CRUD |
| Level 4 · 12 bài | Thành phần giao diện nhiều phần; dữ liệu và quan hệ điều khiển đúng khi cập nhật/xóa |
| Level 5 · 4 bài | Tách dữ liệu khỏi DOM, lưu trữ và REST mô phỏng; hiểu ranh giới trình duyệt/máy chủ |

Không chỉ thử tên khác trên cùng một danh sách. Ví dụ: tín chỉ có tổng và miền nguyên hợp lệ; từ vựng có chống trùng và hiện nghĩa; FAQ có `aria-controls` và vùng trả lời riêng; liên kết có chính sách đích được phép.

## Bố trí màn hình khi thực hành

Mở Practice hoặc Challenge để giữ mã nguồn, kết quả chạy và giao diện mẫu cạnh nhau trên máy tính. Kéo thanh tỷ lệ nếu cần thêm chỗ cho mã; chọn 65/80/100% để thu/phóng đồng thời hai preview. Nút A−/A+ điều chỉnh cỡ chữ. Trên điện thoại, dùng ba tab Mã nguồn/Kết quả/Mẫu ở cùng vị trí.

JS, HTML và CSS nằm trong cùng cửa sổ soạn thảo, chuyển bằng tab. Mã mẫu được xuống dòng và thụt 2 dấu cách trước khi mở. Mã nháp của người học không tự bị định dạng lại: bấm **Định dạng** hoặc **Shift + Alt + F** khi muốn làm đẹp mã; **Ctrl/Cmd + Z** hoàn tác được thao tác này.

Mở **Yêu cầu & học liệu** để xem đề và hướng dẫn. Mở công cụ DOM/Console/sự kiện để quan sát khi cần, đóng bằng nút hoặc Escape để trả lại không gian thực hành. Nội dung dài cuộn trong vùng mã hoặc preview, thay vì buộc cuộn cả trang qua lại giữa ba vùng.

## Đọc các công cụ quan sát

- **Cây DOM:** dùng để xem phần tử, thuộc tính, cha–con và trạng thái trước/sau. Xóa dữ liệu cần kiểm tra nút có thật sự bị gỡ hay chỉ ẩn/rỗng.
- **Console:** in dữ liệu tại vị trí cần kiểm tra; đọc lỗi và giảm ví dụ trước khi sửa nhiều dòng. Không log mật khẩu hoặc thông tin cá nhân thật.
- **Luồng sự kiện:** nối thao tác đến loại event, listener, tên handler và thay đổi DOM được ghi nhận. `target` có thể là phần tử con bên trong nút; `currentTarget` là nút có listener đang chạy.
- **Từng STEP:** dùng để giải thích bài mẫu theo ba vùng. Nhãn hướng dẫn sư phạm và trace thực thi là hai loại bằng chứng khác nhau; không nói rằng hệ thống đang debug từng dòng mã bất kỳ.
- **Từ điển:** 100 mục có ngữ cảnh bài hiện tại. Trong editor giữ **Alt rồi click** một từ để tra; click thường chỉ đặt con trỏ để sửa mã. Các nút thuật ngữ và trang từ điển dùng được bằng bàn phím, không bắt người học phụ thuộc rê chuột hoặc phím bổ trợ.

Debugging Lab có 16 tình huống. 14 tình huống thay đổi mã JavaScript thật và cho thử/kiểm tra; 2 tình huống thiếu liên kết script hoặc chạy trước DOM là chẩn đoán tích hợp HTML. Yêu cầu học viên tìm theo thứ tự SELECT → LISTEN → HANDLE thay vì đoán sửa ngẫu nhiên.

## Chấm bằng hành vi và giải thích

| Hạng mục | Điểm | Cách lấy bằng chứng |
| --- | ---: | --- |
| SELECT | 20 | Người học giải thích các phần tử được chọn và lý do; giảng viên đọc mã |
| LISTEN | 20 | Giải thích sự kiện, named handler, thời điểm gắn listener; giảng viên đọc mã |
| HANDLE/CRUD | 40 | Kiểm tra tương tác và kết quả dữ liệu/DOM |
| Dữ liệu và trường hợp biên | 10 | Dữ liệu trắng, không tồn tại, sai miền hoặc quy tắc nghiệp vụ |
| Tổ chức mã, khả năng đọc và giải thích | 10 | Giảng viên trao đổi, xem tên và cấu trúc |

Test tự động hỗ trợ phần 50 điểm hành vi/dữ liệu. Ba phần còn lại tổng 50 điểm cần giảng viên đánh giá; không chấm đủ 100 chỉ vì màn hình báo đạt. Bộ test xác nhận các trường hợp được khai báo, không chứng minh đúng cho mọi dữ liệu. Cho thêm một tình huống mới và hỏi người học dự đoán trước khi chạy.

Trong Teacher Mode có trình chiếu, phóng to mã, HTML/JS song song, lời giải theo yêu cầu, đề HTML để in, rubric CSV, starter/solution ZIP và sao chép liên kết. Chế độ chỉ yêu cầu giúp tổ chức tiết học; lời giải vẫn là học liệu công khai trong website tĩnh, không phải bí mật được bảo vệ bằng quyền truy cập.

## Gợi ý tiết học 90 phút

| Thời lượng | Hoạt động |
| --- | --- |
| 10 phút | Trải nghiệm My Notes, phân biệt dữ liệu nhập và ghi chú đã tạo |
| 15 phút | Phân tích CRUD và đánh dấu SELECT/LISTEN/HANDLE trên HTML/JS |
| 25 phút | Hoàn thiện CREATE/READ rồi UPDATE/DELETE; thử rỗng, tạo đè, không tồn tại |
| 15 phút | Debug một lỗi chọn sai ID, gọi sớm handler hoặc xóa sai đối tượng |
| 15 phút | Biến thể độc lập: giới hạn độ dài, nhãn ký tự hoặc hai ghi chú |
| 10 phút | Mở kiến thức phía sau mã, giải thích bằng lời, tải minh chứng và phản tư |

Trò chơi 30 câu/nhiệm vụ vẫn ở khu vực KIỂM TRA để ôn tập sau thực hành. Có thể không giới hạn thời gian để thảo luận; Triệu phú có thể kết thúc sớm khi trả lời sai. Đây là luật điều chỉnh cho lớp học, không phải luật chính thức của chương trình truyền hình.

## Kiến thức phía sau mã và học liệu cũ

28 chuyên đề nền tảng vẫn có lý thuyết, ví dụ chạy thật, bài tự làm và tự kiểm tra. Dùng chúng theo nhu cầu: gặp `trim` mở chuỗi; gặp `return` mở hàm; gặp nhiều mục mở mảng/đối tượng; gặp `fetch` mở Promise và xử lý lỗi. Tuyến này đối chiếu phạm vi [30 Days of JavaScript](https://github.com/Asabeneh/30-Days-Of-JavaScript), được biên soạn lại cho Studio và liên kết MDN.

36 thí nghiệm JS–DOM, 36 challenges, 12 bước dự án và 240 câu hỏi vẫn truy cập bằng đường dẫn cũ. Chúng phục vụ đào sâu selector, bubbling, delegation, form và async sau khi người học đã có bài toán cụ thể để liên hệ.

## Lưu bài và các mô phỏng cần nói rõ

Mã thực hành của tuyến bài toán tự lưu riêng theo bài/chế độ trên thiết bị. Tiến độ có xuất/nhập JSON, kết quả trò chơi có tệp riêng; nháp mã không đồng nghĩa đã nộp bài. Có thể tải ZIP bài đang sửa để giữ minh chứng. Giảng viên thu tệp qua kênh lớp nếu cần; Studio không tự thu bài tập trung.

| Tình huống | Cần giải thích với người học |
| --- | --- |
| DOM và dữ liệu bộ nhớ | Chạy lại tạo một môi trường mới; không tự giữ đối tượng của lượt trước |
| p58 LocalStorage | Source dùng API `localStorage`; trong Studio là kho tách theo bài qua cầu nối giới hạn, khác kho tiến độ/nháp. Bản tải xuống dùng localStorage thật của origin |
| p59/p60 REST | Source dùng `fetch`, nhưng adapter mô phỏng GET/POST/PATCH/PUT/DELETE. Có lỗi/độ trễ để luyện; không có backend hay dữ liệu thật |
| `studioStorage`/`studioFetch` ở học liệu cũ | Tiện ích mô phỏng riêng; storage đặt lại mỗi lần chạy, Fetch sách không phải CRUD backend |

Nếu localStorage bị trình duyệt chặn hoặc đầy, tải ZIP để giữ mã. Nếu chạy sai vòng lặp khiến trang chậm, dùng Dừng/đặt lại hoặc tải lại tab; guard thực hành không bảo đảm mọi mã tùy ý đều không thể gây chậm. Không nhập dữ liệu nhạy cảm.

## Minh chứng nên thu

1. ZIP mã của người học, ghi bài/chế độ và thay đổi đã thực hiện.
2. Bảng thao tác CREATE/READ/UPDATE/DELETE với dữ liệu đúng, sai và trường hợp đúng đối tượng.
3. Một ảnh hoặc bản ghi DOM trước/sau cho lỗi đã tự sửa.
4. Lời giải thích ngắn: phần tử nào, sự kiện nào, handler nào và vì sao dữ liệu được giữ nhất quán.

Xem [AUTHORING.md](AUTHORING.md) nếu muốn bổ sung bài toán hoặc trường hợp kiểm tra; xem [QA_REPORT.md](QA_REPORT.md) để biết phạm vi kiểm chứng của bản phát hành.
