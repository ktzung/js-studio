// Bài toán: Click nút để đổi lời chào của trang, không tải lại website.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const nutChao = document.getElementById("nut-chao");
const loiChao = document.getElementById("loi-chao");

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutChao.addEventListener("click", doiLoiChao);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function doiLoiChao() {
  loiChao.textContent = "Chào bạn đến với JS Studio.";
}
