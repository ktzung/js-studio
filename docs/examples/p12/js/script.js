// Bài toán: Một class trên body điều khiển nhiều vùng trình bày theo cùng chủ đề.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const nutGiaoDien = document.getElementById("nut-giao-dien");
const trang = document.body;

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutGiaoDien.addEventListener("click", doiGiaoDien);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function doiGiaoDien() {
  const dangToi = trang.classList.toggle("toi");
  nutGiaoDien.setAttribute("aria-pressed", String(dangToi));
  nutGiaoDien.textContent = dangToi
    ? "Dùng giao diện sáng"
    : "Dùng giao diện tối";
}
