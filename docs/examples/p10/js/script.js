// Bài toán: Đọc lựa chọn màu từ select rồi áp dụng lên vùng xem trước.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const bangMau = document.getElementById('bang-mau');
const mauThiep = document.getElementById('mau-thiep');
const maMau = document.getElementById('ma-mau');

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
bangMau.addEventListener('change', chonMauNen);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function chonMauNen() {
  mauThiep.style.backgroundColor = bangMau.value;
  maMau.textContent = bangMau.value;
}
