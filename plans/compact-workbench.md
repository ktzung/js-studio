# Bàn làm việc JS Studio trên cùng màn hình

Trạng thái: hoàn tất; GitHub Pages đã triển khai và được xác minh công khai.

## Khảo sát và tiêu chí

Vanilla ESM/esbuild, CodeMirror6 và Prettier có sẵn. `web/problem-studio.js` đang dựng khu vực giới thiệu dài, editor cao cố định660px, preview/mẫu xếp dọc dưới1500px và inspector260px luôn mở. Khi viewport dưới1100px editor còn bị đẩy thành hàng riêng. Mã bài học sinh từ template có nhiều hàm/gán trên một dòng; formatter chỉ chạy khi bấm nút.

Đổi bố cục Practice/Challenge thành Studio gọn mặc định: header ngắn, các nội dung sư phạm mở theo yêu cầu, bàn làm việc theo chiều cao viewport. Từ1024px, editor cạnh hai preview độc lập và cùng nhìn thấy ở1366×768; DOM/Console/sự kiện nằm trong drawer có nút mở, không chiếm chiều cao mặc định. Tablet giữ mã cạnh vùng so sánh khi đủ rộng; điện thoại dùng tab Mã/Kết quả/Mẫu tại cùng vị trí, không thu ba cột thành quá nhỏ. Có nút đọc học liệu đầy đủ và quay lại Studio; không làm mất nháp, tiến độ hoặc quyền truy cập hướng dẫn.

Mã mẫu/lời giải/starter HTML/CSS/JS được format trước khi đưa vào editor và trong các bản tải xuống; thụt2space, chiều dòng80, hàm/khối xuống dòng. Không tự format ghi đè nháp lưu; người học dùng Định dạng hoặc Shift+Alt+F. Không format khi đang gõ. Cỡ chữ có nút nhỏ/lớn và trạng thái ngôn ngữ/số dòng; CodeMirror giữ tô màu, gutter, undo, fold và điều hướng nguồn.

Thí nghiệm DOM cũ và Challenges được hưởng preview so sánh nằm cạnh nhau và mã mẫu format khi mở; guard, ID, luật điểm, kho tiến độ và runner không thay đổi. Giữ các nội dung60bài/28chuyênđề và các route cũ.

## Thực hiện và kiểm chứng

- [x] Khảo sát nguyên nhân, xác định phạm vi và hợp đồng cần giữ.
- [x] Sửa layout, chế độ đọc/Studio, drawer/mobile và điều khiển editor.
- [x] Format mẫu/nguồn xuất, bảo vệ nháp và kết quả bất đồng bộ cũ.
- [x] Kiểm tra1366×768,1280×720,1024×768,390×844; desktop cùng nhìn thấy mã/kếtquả/mẫu; mobile chuyển tab, khôngtrànngang.
- [x] Kiểm tra chỉnh mã/chạy/so sánh, định dạng JS/HTML/CSS, đổi tab, drawer, autosave vàsourceZIP.
- [x] Node/regression hành vi cần thiết, review và tài liệu.
- [x] Cập nhật và xác minh GitHub Pages.

Bản giao diện `2d478fa` đã built thành công qua Actions run `48940318186`. Trang công khai, sáu tài nguyên có phiên bản, nguồn JS và hai ZIP của p13 khớp bản dựng. Đo lại trên Pages ở 1366×768 xác nhận cả ba vùng trong viewport, document không tràn; ở 390×844 chuyển tab trong cùng vùng làm việc.

Review tập trung stale async/editor disposal, keyboard, min-height0, aria/visiblepane, mã nháp không bị format tự động, output/mẫu không bị nhập chung sandbox. Không đổi bộ chấm hoặc nội dung bài để sửa layout.
