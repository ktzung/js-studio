// Bài toán: Quản lý nhiều việc cần làm và đếm việc đã hoàn thành.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oCongViec = document.getElementById("cong-viec");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themCongViec);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oCongViec.value.trim() === "") {
    bao.textContent = "Hãy nhập tên công việc.";
    return false;
  }

  return true;
}

function themCongViec() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poCongViec = document.createElement("p");
  poCongViec.className = "truong-cong-viec";
  duLieu.append(poCongViec);
  const nutXong = document.createElement("button");
  nutXong.type = "button";
  nutXong.className = "nut-xong";
  nutXong.textContent = "Đánh dấu xong";
  muc.append(nutXong);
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
  nutDoc.addEventListener("click", docCongViec);
  nutSua.addEventListener("click", suaCongViec);
  nutXoa.addEventListener("click", xoaCongViec);
  nutXong.addEventListener("click", doiTrangThaiViec);
  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oCongViec.value.trim();
  muc.querySelector(".truong-cong-viec").textContent =
    "Công việc: " + muc.dataset.ten;
}
function docCongViec(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaCongViec(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaCongViec(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  const daXong = danhSach.querySelectorAll(".muc.done").length;
  tong.textContent = daXong + "/" + danhSach.children.length + " việc xong";
}
function doiTrangThaiViec(event) {
  const muc = event.currentTarget.closest(".muc");
  const xong = muc.classList.toggle("done");
  event.currentTarget.textContent = xong ? "Chưa xong" : "Đánh dấu xong";
  capNhatThongKe();
}
