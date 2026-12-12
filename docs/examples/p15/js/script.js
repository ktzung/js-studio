// Bài toán: Tạo thẻ có họ tên và mã bắt đầu SV; không lưu một mã thiếu định dạng tối thiểu.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oTenSV = document.getElementById("ten-sv");
const oMaSV = document.getElementById("ma-sv");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");

// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoTheSinhVien);
document.getElementById("doc").addEventListener("click", docTheSinhVien);
document.getElementById("sua").addEventListener("click", suaTheSinhVien);
document.getElementById("xoa").addEventListener("click", xoaTheSinhVien);

// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (
    oTenSV.value.trim() === "" ||
    !oMaSV.value.trim().startsWith("SV") ||
    oMaSV.value.trim().length < 5
  ) {
    bao.textContent = "Tên không rỗng; mã bắt đầu SV và dài ít nhất5ký tự.";
    return false;
  }
  return true;
}
function taoTheSinhVien() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poTenSV = document.createElement("p");
  poTenSV.id = "gia-tri-ten-sv";
  banGhi.append(poTenSV);
  const poMaSV = document.createElement("p");
  poMaSV.id = "gia-tri-ma-sv";
  banGhi.append(poMaSV);

  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-ten-sv").textContent =
    "Tên sinh viên: " + oTenSV.value.trim();
  document.getElementById("gia-tri-ma-sv").textContent =
    "Mã sinh viên: " + oMaSV.value.trim();
}
function docTheSinhVien() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaTheSinhVien() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docTheSinhVien();
  bao.textContent = "Đã sửa.";
}
function xoaTheSinhVien() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
