// Bài toán: Đóng hoặc mở phần hướng dẫn bằng nút có trạng thái tiếp cận.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const nut = document.getElementById('nut-huong-dan');
const huongDan = document.getElementById('huong-dan');

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
nut.addEventListener('click', doiHuongDan);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function doiHuongDan() {
  huongDan.hidden = !huongDan.hidden;
  nut.setAttribute('aria-expanded', String(!huongDan.hidden));
  nut.textContent = huongDan.hidden ? 'Hiện hướng dẫn' : 'Ẩn hướng dẫn';
}
