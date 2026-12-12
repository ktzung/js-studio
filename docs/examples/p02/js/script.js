// Bài toán: Đổi màu riêng tiêu đề theo yêu cầu người đọc.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const nutMau = document.getElementById("nut-mau");
const tieuDe = document.getElementById("tieu-de");

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutMau.addEventListener("click", doiMauChu);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function doiMauChu() {
  tieuDe.style.color = "#2359d8";
}
