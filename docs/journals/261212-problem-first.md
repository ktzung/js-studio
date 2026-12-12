# JS Studio chuyển sang Problem First

Ngày 12/12/2026. Bản này đã được kiểm chứng cục bộ; ghi nhận này chưa xác nhận xuất bản GitHub Pages.

## Quyết định và kết quả

Lối vào mới đi từ sản phẩm mẫu đến SELECT → LISTEN → HANDLE, rồi quay lại kiến thức ngôn ngữ khi cần. Hoàn thiện 60 bài theo sáu cấp, trong đó 48 bài CRUD và 12 khởi động. Giữ các ID, dữ liệu tiến độ và luồng học cũ: 28 chuyên đề, 36 thí nghiệm, challenges, dự án, 240 câu hỏi và ba trò chơi 30 câu.

Học liệu tách khỏi engine, mã xuất là Vanilla JS đầy đủ. My Notes được dùng làm vertical slice trước khi mở rộng. Mỗi collection kiểm tra đúng mục, không chỉ tìm một chuỗi xuất hiện đâu đó trên trang; trường hợp UPDATE khi chưa có đối tượng có bản nháp không rỗng giúp phát hiện null guard thật sự.

Teacher Mode là công cụ công khai để trình chiếu/xuất đề và rubric, không phải hệ thống thu bài có phân quyền. Rubric giữ 50 điểm cần giảng viên đọc/trao đổi và 50 điểm hành vi/dữ liệu có bằng chứng kiểm thử; màn hình báo đạt không tự chứng minh đúng mọi đầu vào.

## Các điểm kỹ thuật đã điều chỉnh

- **Chờ API theo trạng thái DOM:** iframe ẩn có thể bị clamp timer từ khoảng một giây, nên giả định “mock 200ms thì wait 300ms đủ” làm QA không ổn định. Thêm `waitFor` kiểm tra ngay và theo dõi `MutationObserver`, chờ trạng thái hoàn tất thật rồi mới kiểm tra dữ liệu. Chỉ p59/p60 dùng thời hạn báo cáo tổng 30 giây; các luồng trước giữ 12 giây.
- **Kiểm chứng bản xuất theo hành vi:** adapter API được đóng gói từ source hàm qua `toString()`, trong khi minify có thể thay cách viết mà vẫn giữ ngữ nghĩa. Không dùng một mẫu văn bản nguồn làm bằng chứng duy nhất. Kiểm tra các tệp xuất thực, chạy HTML/JS/CSS và các thao tác CRUD để xác nhận ý nghĩa được giữ.
- **Baseline CSS của bản độc lập:** đưa các trạng thái và thành phần cơ bản của Studio, gồm `.done`, `.card`, `.selected`, vào CSS xuất để dữ liệu và hình thức trạng thái không lệch giữa preview và ZIP.
- **Kho dữ liệu tách biệt:** nháp theo bài/chế độ không dùng chung namespace với tiến độ. p58 trong Studio dùng cầu nối LocalStorage giới hạn theo bài; learner, reference và checker không được ghi đè dữ liệu của nhau. Bản tải xuống dùng LocalStorage thật theo origin. p59/p60 vẫn là REST mô phỏng, không có backend thật.
- **Tra từ không cản sửa mã:** click bình thường đặt con trỏ; Alt + click mở thuật ngữ. Nút thuật ngữ và trang từ điển giữ lối truy cập bằng bàn phím.

## Bằng chứng kiểm chứng

Root đã ghi nhận các lần chạy thực tế sau tích hợp:

- 25 nhóm kiểm tra Node đạt.
- Browser: 60/60 bài, mỗi bài đối chiếu lời giải, starter và mã lỗi; 14 biến thể debug, không có vấn đề được báo.
- Bản nguồn xuất thực tế: 60/60 bộ tệp, không có vấn đề được báo.
- Hồi quy học liệu cũ: 48/48 bài tương tác và 111/111 trường hợp nền tảng đạt.
- p58 bản HTTP độc lập giữ dữ liệu qua tải lại; bản Studio giữ dữ liệu learner qua tải lại và không bị checker/reference ghi đè.
- Fixture có viewport CSS 390px không tràn ngang ở thư viện, hướng dẫn, thực hành, từ điển và công cụ giảng viên: chiều rộng client/scroll đều 390px. Cách đặt viewport của kết nối Browser không có tác dụng trong lần thử, nên đây là kiểm tra layout bằng iframe CSS, chưa phải thử trên điện thoại thật.

Chi tiết các ca, giới hạn sandbox và bằng chứng phát hành nằm trong báo cáo QA. Sau khi build lại, journal nguồn này được chép từ `web/journals/` sang `docs/journals/`; không sửa trực tiếp thư mục xuất rồi để lần build sau làm mất ghi nhận.

## Xuất bản xác nhận

Ngày 12/12/2026, Pages built đúng commit 9bf569aa3acc18a6552e55d4c6b2874652f39fa9; Actions run 48921235626 completed/success. Thư viện công khai hiển thị đủ60 bài. Trang và bốn tài nguyên có phiên bản cùng các mã/ZIP đại diện trả HTTP200, khớp bản dựng đã kiểm chứng. Kế hoạch đã hoàn thành; các giới hạn static hosting và đánh giá luyện tập được ghi trong QA_PROBLEM_FIRST.md.
