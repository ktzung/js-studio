# Điều hướng và ngân hàng sửa mã hai Studio

Trạng thái: hoàn tất; hai bản GitHub Pages đã được xác minh công khai.

## Bối cảnh và tiêu chí

Hai ứng dụng Vanilla JS, CodeMirror, Prettier, build tĩnh GitHub Pages. JS dùng ESM/hash router, 36 bài sửa từ LABS (13/16/7 theo mức); CSS dùng classic scripts, study.js có mode/query nhưng replaceState chưa hỗ trợ đầy đủ Back/refresh, 108 bài sửa theo 3 chủ đề × 3 mức. ID cũ, tiến độ, runner/rubric, 30 nhiệm vụ mặc định và liên kết nộp bài CSS phải giữ.

Đầu ra: trang HỌC và menu nội dung rõ ràng, breadcrumb/quay danh sách hiện trên desktop/mobile, xác nhận trước khi rời lượt đang chơi, CSS có URL cho thư viện/bài/bước và Back/refresh khôi phục đúng vị trí. Giữ bàn làm việc ba vùng trong viewport. Mở rộng JS thành 90 bài sửa với đúng 30 bài mỗi mức bằng 54 tình huống DOM mới (17 cơ bản, 14 trung cấp, 23 nâng cao); CSS thêm 54 bài (6 mỗi nhóm chủ đề/mức), thành 162 bài. Phải có sửa selector, trạng thái/thuộc tính, tạo/xóa/cập nhật nút, sự kiện, biểu mẫu, delegation và đồng bộ DOM. CSS tập trung Selector, Properties, Flex/Grid/position/responsive, có cả kiểm tra không làm đổi phần tử ngoài mục tiêu.

Không đổi backend, quyền giảng viên hay thu dữ liệu; không thêm framework/phụ thuộc. Giữ source student và draft khi đổi pane hoặc quay lại bài trong phiên. Ngân hàng mới dùng schema hiện có, source đúng và source lỗi hợp lệ; rubric phải kiểm chứng kết quả thật, không chấm bằng chuỗi source.

## Phân công và bước làm

- [x] Scout: xác định router, bố cục, ngân hàng, runner, build và kiểm thử cũ.
- [x] Review kế hoạch và lựa chọn UI (hub → thư viện → bài; menu nhỏ và breadcrumb).
- [x] Root: điều hướng JS, cân bằng/bộ lọc cứu hộ và tích hợp các ngân hàng.
- [x] JS content: chỉ tạo web/repairs-extra.js, 54 tình huống và QA nguồn phù hợp.
- [x] CSS content: chỉ tạo web/repairs-v5.js, 54 tình huống và QA nguồn phù hợp.
- [x] CSS navigation: study.js + navigation.js/navigation.css; cung cấp hướng dẫn tích hợp, không sửa ngân hàng/build/index.
- [x] Kiểm thử Node/build, browser toàn bộ bài sửa mới (đúng đạt, lỗi không đạt), Back/refresh/thoát lượt, bộ lọc và viewport.
- [x] Review độc lập, cập nhật tài liệu/journal và trạng thái kế hoạch.
- [x] Commit/push cả hai repo, xác nhận Pages đúng commit và tài nguyên/bố cục công khai.

## Review trọng tâm

Không có đường cụt khi sidebar ẩn; tránh menu điều hướng trùng lặp; mọi bài có tên/mức/chủ đề và đường về danh sách. URL không kích hoạt vòng lặp route, không gắn lại listener hai lần; đổi hash trong lúc bắt đầu game không hủy game vừa tạo. Thoát có xác nhận và đóng/dừng runner. Bài sửa mới có kiểm tra âm cho phần tử/trạng thái không được đổi, thử lặp thao tác và dữ liệu biên khi phù hợp. Trộn đề không lặp, đủ số câu cho bộ lọc hoặc báo rõ số bài có sẵn.

Bằng chứng cuối: JS 32 nhóm Node, 90/90 bài sửa good/broken; CSS 18 nhóm xác minh +8 Node, 198/198 dự án/challenges và143/143 giá trị. Browser hai Studio đã qua Back→tiếp tục→Back→xác nhận→Forward. CSS URL bước/Back/reload giữ nháp; JS Next/Back-list giữ chủ đề forms+mức1. Menu mobile và document390×844 không tràn; ba vùng desktop vẫn cùng màn hình. Review độc lập đã xử lý modifier-click, filtered Next, fractional step và same-URL history entry.

Pages xác nhận built JS f445db35d7c6a106942f867b32e1b5fd7abbb96a và CSS 90562bfd5addec3189ba81d0f464b5173a6c82f9. Trang HTML và6 tài nguyên JS/29 tài nguyên CSS khớp byte bản dựng. Browser công khai xác nhận hub→thư viện, JS90 bài (30/30/30), CSS174 challenges (162 sửa+12 dựng).
