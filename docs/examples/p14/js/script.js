// Bài toán: Quản lý tên và email của một hồ sơ, kèm ký tự đại diện từ tên.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");

// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoHoSo);
document.getElementById("doc").addEventListener("click", docHoSo);
document.getElementById("sua").addEventListener("click", suaHoSo);
document.getElementById("xoa").addEventListener("click", xoaHoSo);

// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (
    oHoTen.value.trim() === "" ||
    oEmail.value.trim() === "" ||
    !oEmail.value.includes("@")
  ) {
    bao.textContent = "Nhập họ tên và email có dấu @.";
    return false;
  }
  return true;
}
function taoHoSo() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poHoTen = document.createElement("p");
  poHoTen.id = "gia-tri-ho-ten";
  banGhi.append(poHoTen);
  const poEmail = document.createElement("p");
  poEmail.id = "gia-tri-email";
  banGhi.append(poEmail);
  const kyTu = document.createElement("strong");
  kyTu.id = "ky-tu";
  banGhi.prepend(kyTu);
  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-ho-ten").textContent =
    "Họ tên: " + oHoTen.value.trim();
  document.getElementById("gia-tri-email").textContent =
    "Email: " + oEmail.value.trim();
  document.getElementById("ky-tu").textContent = oHoTen.value
    .trim()
    .charAt(0)
    .toUpperCase();
}
function docHoSo() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaHoSo() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docHoSo();
  bao.textContent = "Đã sửa.";
}
function xoaHoSo() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
