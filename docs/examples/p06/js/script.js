// Bài toán: Điều chỉnh cỡ chữ trong khoảng dễ đọc từ 12px đến 32px.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const vanBan = document.getElementById("van-ban");
const nhanCo = document.getElementById("co-chu");
const nutTang = document.getElementById("nut-tang");
const nutGiam = document.getElementById("nut-giam");
let coChu = 16;

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutTang.addEventListener("click", tangChu);
nutGiam.addEventListener("click", giamChu);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function tangChu() {
  coChu = Math.min(32, coChu + 2);
  hienCoChu();
}
function giamChu() {
  coChu = Math.max(12, coChu - 2);
  hienCoChu();
}
function hienCoChu() {
  vanBan.style.fontSize = coChu + "px";
  nhanCo.textContent = coChu + "px";
}
