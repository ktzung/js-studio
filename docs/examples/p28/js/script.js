// Bài toán: Tạo bộ sưu tập ảnh minh họa cục bộ với mô tả thay thế riêng cho từng ảnh.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oMoTa = document.getElementById("mo-ta-hinh");
const oMauHinh = document.getElementById("mau-hinh");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;
const anhXanh =
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 rx=%2220%22 fill=%22%23d9f5e7%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2220%22 fill=%22%23166347%22/%3E%3Cpath d=%22M20 110a40 40 0 0 1 80 0%22 fill=%22%23166347%22/%3E%3C/svg%3E";
const anhVang =
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 rx=%2220%22 fill=%22%23fff0be%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2220%22 fill=%22%23835b08%22/%3E%3Cpath d=%22M20 110a40 40 0 0 1 80 0%22 fill=%22%23835b08%22/%3E%3C/svg%3E";
// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themAnh);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oMoTa.value.trim() === "") {
    bao.textContent = "Mỗi ảnh cần mô tả không rỗng.";
    return false;
  }

  return true;
}

function themAnh() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poMoTa = document.createElement("p");
  poMoTa.className = "truong-mo-ta-hinh";
  duLieu.append(poMoTa);
  const poMauHinh = document.createElement("p");
  poMauHinh.className = "truong-mau-hinh";
  duLieu.append(poMauHinh);
  const anh = document.createElement("img");
  anh.className = "anh-mau";
  anh.width = 120;
  anh.height = 120;
  muc.prepend(anh);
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
  nutDoc.addEventListener("click", docAnh);
  nutSua.addEventListener("click", suaAnh);
  nutXoa.addEventListener("click", xoaAnh);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.moTa = oMoTa.value.trim();
  muc.querySelector(".truong-mo-ta-hinh").textContent =
    "Mô tả: " + muc.dataset.moTa;
  muc.dataset.mau = oMauHinh.value.trim();
  muc.querySelector(".truong-mau-hinh").textContent =
    "Ảnh mẫu: " + muc.dataset.mau;
  muc.querySelector(".anh-mau").src =
    oMauHinh.value === "xanh" ? anhXanh : anhVang;
  muc.querySelector(".anh-mau").alt = oMoTa.value.trim();
}
function docAnh(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaAnh(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaAnh(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
}
