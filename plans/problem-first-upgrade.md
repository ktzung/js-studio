---
title: JS Studio — Problem First
status: completed
priority: P1
effort: large
branch: main
created: 2026-12-12
---

# JS Studio — Problem First · DOM First · Language Later

Trạng thái: hoàn thiện, kiểm chứng và đã xuất bản GitHub Pages.

## Kết quả và tiêu chí

Áp dụng master prompt giảng viên ngày 12/12/2026 vào ứng dụng hiện có. Bàn giao cùng website GitHub Pages với 60 bài theo sáu cấp; đủ 48 bài CRUD có bốn thao tác và nghiệp vụ riêng, 12 khởi động; 5 chế độ mỗi bài; từ điển ít nhất 80 mục; bản đồ kiến thức, thư viện chẩn đoán lỗi, công cụ giảng viên và mã nguồn tải xuống độc lập. Giữ 28 chuyên đề, 36 thí nghiệm, 240 câu hỏi và ba trò chơi 30 câu cùng tiến độ phiên bản 1.

Tiêu chí: mã mẫu đúng vượt các kiểm tra hành vi, starter/broken chưa hoàn thành bị từ chối; CRUD tạo/đọc/sửa/xóa đúng đối tượng và từ chối dữ liệu rỗng; bài logic có kiểm tra riêng; bản sao tiến độ giữ ID cũ; mã tự lưu phục hồi sau tải lại; bản tải xuống chạy không cần framework/Node; công cụ giảng viên xuất đề/rubric/starter/solution, trình chiếu và HTML/JS song song; 390px không tràn ngang và điều khiển truy cập bằng bàn phím.

## Khảo sát và quyết định kiến trúc

Ứng dụng ESM Vanilla JS, esbuild, CodeMirror 6, Prettier; dữ liệu tách UI trong `web/`, runner/guard/message trong `src/`, kiểm tra Node và trang kiểm chứng DOM thật trong `qa/`, build tái tạo thư mục `docs/`. Không đổi framework hoặc dependency khi các khả năng hiện tại đáp ứng. Không dựng lại backend/tài khoản/thu bài tập trung trong đợt này; Teacher Mode là công cụ giảng dạy công khai, không phải phân quyền bảo mật.

Thêm feature `web/problems/` cho học liệu, engine/UI riêng `web/problem-studio.js`, từ điển `web/dictionary.js` và các trang hỗ trợ. Route mới `#bai-toan[/id/mode]` là lối vào mặc định; các route cũ tiếp tục hoạt động. Màu STEP SELECT xanh dương, LISTEN cam, HANDLE xanh lá; CRUD DELETE đỏ; giữ Be Vietnam Pro, monospace và nhận diện navy/amber. Bố cục đặc trưng: mẫu tương tác trước, dải ba bước và bàn làm việc có vùng đọc/mã/kết quả đổi kích thước; không trình bày 60 bài như 60 thẻ trang trí giống nhau.

Sandbox giữ opaque origin, không quyền ứng dụng chủ, không mạng tùy ý. Instrumentation mới bật theo lựa chọn để quan sát truy vấn, listener, tên handler và mutation thật; không quảng cáo debug từng dòng tùy ý. Phát từng bước dùng dữ liệu hướng dẫn/mẫu được hỗ trợ, gắn nhãn phân biệt với thực thi thật. LocalStorage trong Studio dùng kho tách theo bài qua cầu nối giới hạn; bản tải xuống dùng localStorage trình duyệt thật. REST CRUD dùng mock Fetch có GET/POST/PATCH/DELETE và lỗi có thể tái lập, có nhãn mô phỏng, không gọi dịch vụ ngoài. Các tiện ích cũ giữ nguyên hành vi.

Rà soát trước triển khai: namespace storage còn tách theo vai trò; chỉ preview mã người học được lưu bền, reference và checker dùng dữ liệu tạm riêng và không ghi kho người học. Nháp tách lesson/mode; mode challenge không lấy sẵn lời giải từ mode explore. Mọi trace/storage/api message có schema giới hạn và kiểm tra source/token như runner cũ. Chấm hành vi chỉ báo tiêu chí đã quan sát; điểm tổ chức mã và trình bày STEP do giảng viên chấm, không suy diễn từ kết quả DOM.

Mã tải xuống gồm ZIP index.html/css/style.css/js/script.js và README (kèm mock-api.js ở59–60); không chứa helper riêng của nền tảng. Build tạo bản chạy độc lập trong docs/examples/p01…p60. Cầu nối storage của Studio được giải thích đúng là phạm vi bài, khác native localStorage của bản tải xuống; hướng dẫn Live Server khi cần origin HTTP.

## Giai đoạn

- [x] Đọc yêu cầu, khảo sát nguồn và xác định hợp đồng cần giữ.
- [x] Rà soát kiến trúc và hợp đồng học liệu (review độc lập đã chấp nhận; bổ sung kho theo vai trò, message schema, rubric thủ công và kiểm thử bản tải xuống).
- [x] Vertical slice My Notes: demo CRUD, 17 thành phần học, 5 mode, mã chạy thật, chấm hành vi, từ điển và xuất mã.
- [x] Phase 1: 12 playground + 8 CRUD Foundation.
- [x] Phase 2: 12 collection + 12 logic với biến thể nghiệp vụ và kiểm thử riêng.
- [x] Phase 3: visualizer DOM/sự kiện, 100 mục từ điển, 16 tình huống debugging, knowledge map, assessment.
- [x] Phase 4: 12 components + 4 data/storage/API; Teacher Mode.
- [x] Phase 5: kiểm thử 60 bài, hồi quy cũ, review độc lập, responsive/a11y, docs và GitHub Pages.

## Phân công và kiểm chứng

Root tích hợp engine, sandbox, UI, autosave, xuất tệp và triển khai. Tác giả A sở hữu bài 1–32; tác giả B sở hữu bài 33–60; tác giả C biên soạn từ điển và rà soát thiết kế. Không sửa cùng tệp. Sau khi tác giả xong, chuyển các slot sang tester/reviewer/docs/git với bằng chứng chấp nhận; kiểm tra độc lập trước xuất bản. Từng phase ghi kết quả thực vào báo cáo; không tính placeholder là hoàn thành.

## Hợp đồng ổn định

Xem `web/problems/CONTRACT.md`. Không đổi ID bài cũ, API launch cũ, luật điểm hay khóa tiến độ cũ. Dữ liệu bài toán mới dùng ID `p01`…`p60`; nháp dùng khóa riêng và namespace theo lesson/mode; dữ liệu bài LocalStorage không chung namespace tiến độ/nháp.

## Bằng chứng nghiệm thu

25/25 nhóm Node; 60/60 bài với ba biến thể; 14 mã lỗi Debugging bị từ chối đúng; 60/60 nguồn xuất chạy được; 48/48 bài cũ và111/111 ví dụ nền tảng. Đã thử p58 lưu bền, tách kho tham khảo/bộ chấm, My Notes đủCRUD, tự lưu sau tải lại, dialog từ điển, công cụ giảng viên và viewport CSS390px. Review độc lập không còn finding P1/P2 mở. Chi tiết và giới hạn thực tế trong `QA_PROBLEM_FIRST.md`. Các phase đều nằm trong kế hoạch này; không có phase file khác cần sync-back.

Xuất bản xác nhận ngày 12/12/2026: Pages `built` đúng commit `9bf569aa3acc18a6552e55d4c6b2874652f39fa9`; Actions run `48921235626` completed/success. Website công khai có đủ 60 bài; HTML và bốn tài nguyên có phiên bản khớp bản dựng, bản độc lập/ZIP của p13 và p60 trả HTTP200 và khớp tệp đã kiểm chứng.
