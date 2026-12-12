// Bài toán: Quản lý tác giả và bình luận tối đa160ký tự, hiển thị dữ liệu nhập như văn bản.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTacGia = document.getElementById("tac-gia-bl");
const oNoiDung = document.getElementById("noi-dung-bl");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themBinhLuan);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (
    oTacGia.value.trim() === "" ||
    oNoiDung.value.trim() === "" ||
    oNoiDung.value.trim().length > 160
  ) {
    bao.textContent = "Nhập tác giả; bình luận từ1đến160ký tự.";
    return false;
  }

  return true;
}

function themBinhLuan() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTacGia = document.createElement("p");
  poTacGia.className = "truong-tac-gia-bl";
  duLieu.append(poTacGia);
  const poNoiDung = document.createElement("p");
  poNoiDung.className = "truong-noi-dung-bl";
  duLieu.append(poNoiDung);

  const nutDoc = document.createElement("button");
  nutDoc.type = "button";
  nutDoc.className = "nut-doc";
  nutDoc.textContent = "Đọc";
  const nutSua = document.createElement("button");
  nutSua.type = "button";
  nutSua.className = "nut-sua";
  nutSua.textContent = "Sửa";
  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xóa";
  muc.append(nutDoc, nutSua, nutXoa);
  nutDoc.addEventListener("click", docBinhLuan);
  nutSua.addEventListener("click", suaBinhLuan);
  nutXoa.addEventListener("click", xoaBinhLuan);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.tacGia = oTacGia.value.trim();
  muc.querySelector(".truong-tac-gia-bl").textContent =
    "Tác giả: " + muc.dataset.tacGia;
  muc.dataset.noiDung = oNoiDung.value.trim();
  muc.querySelector(".truong-noi-dung-bl").textContent =
    "Bình luận: " + muc.dataset.noiDung;
}
function docBinhLuan(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaBinhLuan(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaBinhLuan(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
}
