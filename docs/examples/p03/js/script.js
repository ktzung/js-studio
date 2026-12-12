// Bài toán: Đổi nền trang bằng một thao tác click.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const nutNen = document.getElementById("nut-nen");
const trang = document.body;

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutNen.addEventListener("click", doiMauNen);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function doiMauNen() {
  trang.style.backgroundColor = "#edf8f1";
}
