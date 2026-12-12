// Bài toán: Mỗi click tăng bộ đếm một lần và có thể đặt lại từ đầu.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const nhanLuot = document.getElementById("so-luot");
const nutDem = document.getElementById("nut-dem");
const nutDatLai = document.getElementById("nut-dat-lai");
let soLuot = 0;

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutDem.addEventListener("click", demLuot);
nutDatLai.addEventListener("click", datLai);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function demLuot() {
  soLuot = soLuot + 1;
  nhanLuot.textContent = soLuot;
}
function datLai() {
  soLuot = 0;
  nhanLuot.textContent = soLuot;
}
