# Bàn làm việc JS Studio gọn trên một màn hình

Ngày 12/12/2026.

Practice/Challenge chuyển sang bố cục theo chiều cao viewport: editor bên trái, kết quả và mẫu độc lập cạnh nhau bên phải. Đề bài, học liệu và công cụ quan sát mở trong drawer. Trên điện thoại chuyển tab tại cùng vị trí; không ép ba cột nhỏ vào màn hình hẹp. Thí nghiệm cũ được thu gọn phần đầu và bật so sánh mặc định.

Mã mẫu, starter và nguồn xuất được Prettier định dạng trước khi sử dụng, thụt 2 dấu cách, chiều dòng mục tiêu 80. Nháp đã lưu không tự bị viết lại. Lệnh Định dạng và Shift+Alt+F dùng thao tác có lịch sử để Undo được. Chặn kết quả format bất đồng bộ cũ khi người học đổi bài hoặc tiếp tục sửa mã; formatter được gắn phiên bản trong URL bundle.

Kiểm chứng: 29/29 nhóm Node đạt; 60/60 bộ nguồn xuất đã định dạng và 48/48 bài DOM/bước dự án cũ đạt trong Chrome. Ba vùng cùng hiện tại 1366×768, 1280×720 và 1024×768; 390×844 dùng tab, document không tràn. Đã thử format/Undo, khôi phục nháp, drawer/focus, tab mẫu bị vô hiệu hóa và phản hồi lỗi ở thí nghiệm cũ. Chi tiết nằm trong QA_COMPACT_WORKBENCH.md.

Mã hoặc ứng dụng dài vẫn có cuộn bên trong vùng riêng. Các phép đo mobile dùng viewport Chrome, chưa phải thiết bị thật. Nội dung sư phạm và runner không đổi chỉ để làm vừa giao diện.
