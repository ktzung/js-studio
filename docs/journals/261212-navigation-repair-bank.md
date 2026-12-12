# Điều hướng JS Studio và bài sửa DOM

Ngày 12/12/2026.

HỌC chuyển sang hub bốn hướng, giữ các route chuyên đề/bài toán/thí nghiệm cũ. Breadcrumb và menu nhỏ giúp tìm nội dung khi sidebar ẩn. Quay danh sách giữ bộ lọc sửa mã; Bài tiếp theo dùng cùng phạm vi. History được đánh dấu để Back/Forward trong lúc chơi có thể xác nhận và quay lại đúng entry mà không silently mất lượt.

54 tình huống DOM mới bổ sung cho 36 bài sửa cũ, tổng 90 bài và đúng 30 bài mỗi mức. Bộ đề sửa mã có thể chọn riêng một mức hoặc trộn cân bằng; source đúng và source lỗi phải được đối chiếu qua tương tác DOM thật. Không thay score/guard/progress chỉ để làm bài mới đạt.

Kiểm chứng cục bộ đạt 32 nhóm Node và 90/90 bài sửa (mã đúng đạt, mã lỗi không đạt). Luồng Back → hủy → Back → kết thúc → Forward giữ kết quả và đúng history entry; menu mobile truy cập được. Chi tiết trong QA_NAVIGATION_BANK.md. Nhật ký này chưa xác nhận lần xuất bản GitHub Pages.
