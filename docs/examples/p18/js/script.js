// Bài toán: Tạo một mục tiêu có số buổi dự kiến và chuyển trạng thái hoàn thành.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oMucTieu = document.getElementById("ten-muc-tieu");
const oSoBuoi = document.getElementById("so-buoi");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");

// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoMucTieu);
document.getElementById("doc").addEventListener("click", docMucTieu);
document.getElementById("sua").addEventListener("click", suaMucTieu);
document.getElementById("xoa").addEventListener("click", xoaMucTieu);
document.getElementById("hoan-thanh").addEventListener("click", doiHoanThanh);
// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (
    oMucTieu.value.trim() === "" ||
    !Number.isInteger(Number(oSoBuoi.value)) ||
    Number(oSoBuoi.value) < 1
  ) {
    bao.textContent = "Nhập mục tiêu và số buổi nguyên dương.";
    return false;
  }
  return true;
}
function taoMucTieu() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poMucTieu = document.createElement("p");
  poMucTieu.id = "gia-tri-ten-muc-tieu";
  banGhi.append(poMucTieu);
  const poSoBuoi = document.createElement("p");
  poSoBuoi.id = "gia-tri-so-buoi";
  banGhi.append(poSoBuoi);
  const nhan = document.createElement("p");
  nhan.id = "tinh-trang";
  nhan.textContent = "Chưa đạt";
  banGhi.append(nhan);
  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-ten-muc-tieu").textContent =
    "Mục tiêu: " + oMucTieu.value.trim();
  document.getElementById("gia-tri-so-buoi").textContent =
    "Số buổi: " + oSoBuoi.value.trim();
}
function docMucTieu() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaMucTieu() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docMucTieu();
  bao.textContent = "Đã sửa.";
}
function xoaMucTieu() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
function doiHoanThanh() {
  const mucTieu = document.getElementById("ban-ghi");
  if (!mucTieu) {
    bao.textContent = "Hãy tạo mục tiêu trước.";
    return;
  }
  const dat = mucTieu.classList.toggle("done");
  document.getElementById("tinh-trang").textContent = dat
    ? "Đã đạt"
    : "Chưa đạt";
}
