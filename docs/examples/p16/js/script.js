// Bài toán: Tạo thông báo và đổi mức độ thường/khẩn mà không nhân bản thông báo.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oNoiDung = document.getElementById("noi-dung-tb");
const oMucDo = document.getElementById("muc-do");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");

// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoThongBao);
document.getElementById("doc").addEventListener("click", docThongBao);
document.getElementById("sua").addEventListener("click", suaThongBao);
document.getElementById("xoa").addEventListener("click", xoaThongBao);

// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (oNoiDung.value.trim() === "") {
    bao.textContent = "Nội dung thông báo không được rỗng.";
    return false;
  }
  return true;
}
function taoThongBao() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poNoiDung = document.createElement("p");
  poNoiDung.id = "gia-tri-noi-dung-tb";
  banGhi.append(poNoiDung);
  const poMucDo = document.createElement("p");
  poMucDo.id = "gia-tri-muc-do";
  banGhi.append(poMucDo);

  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-noi-dung-tb").textContent =
    "Nội dung thông báo: " + oNoiDung.value.trim();
  document.getElementById("gia-tri-muc-do").textContent =
    "Mức độ: " + oMucDo.value.trim();
  document
    .getElementById("ban-ghi")
    .classList.toggle("khan", oMucDo.value === "khan");
}
function docThongBao() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaThongBao() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docThongBao();
  bao.textContent = "Đã sửa.";
}
function xoaThongBao() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
