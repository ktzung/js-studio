// Bài toán: Cập nhật bản xem trước và số ký tự ngay khi input thay đổi.

// STEP 1: SELECT — Chọn đúng phần tử trong HTML
const oLoiNhan = document.getElementById('loi-nhan');
const banXemTruoc = document.getElementById('xem-truoc');
const nhanSo = document.getElementById('so-ky-tu');

// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên
oLoiNhan.addEventListener('input', xemTruoc);

// STEP 3: HANDLE — Xử lý yêu cầu của người dùng
function xemTruoc() {
  const noiDung = oLoiNhan.value;
  banXemTruoc.textContent = noiDung;
  nhanSo.textContent = noiDung.length + ' ký tự';
}
