// Bài toán: Chuyển type của ô mật khẩu, giữ dữ liệu và nhãn thao tác đúng trạng thái.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const oMatKhau = document.getElementById('mat-khau');
const nutHien = document.getElementById('nut-hien');

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nutHien.addEventListener('click', doiCheDoMatKhau);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function doiCheDoMatKhau() {
  const seHien = oMatKhau.type === 'password';
  oMatKhau.type = seHien ? 'text' : 'password';
  nutHien.textContent = seHien ? 'Ẩn mật khẩu' : 'Hiện mật khẩu';
  nutHien.setAttribute('aria-pressed', String(seHien));
}
