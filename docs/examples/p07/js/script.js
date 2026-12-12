// Bài toán: Đọc tên đã nhập, loại khoảng trắng thừa và từ chối tên rỗng.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const oTen = document.getElementById("ten");
const nutTen = document.getElementById("nut-ten");
const loiChao = document.getElementById("loi-chao");
const baoLoi = document.getElementById("bao-loi");

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutTen.addEventListener("click", hienThiTen);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function hienThiTen() {
  const ten = oTen.value.trim();
  if (ten === "") {
    baoLoi.textContent = "Hãy nhập tên.";
    return;
  }
  loiChao.textContent = "Chào " + ten + "!";
  baoLoi.textContent = "";
}
