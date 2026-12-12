// Bài toán: Quản lý tên/tác giả và theo dõi sách đã đọc trên từng mục.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTenSach = document.getElementById("ten-sach");
const oTacGia = document.getElementById("tac-gia");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themSach);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oTenSach.value.trim() === "" || oTacGia.value.trim() === "") {
    bao.textContent = "Nhập tên sách và tác giả.";
    return false;
  }

  return true;
}

function themSach() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTenSach = document.createElement("p");
  poTenSach.className = "truong-ten-sach";
  duLieu.append(poTenSach);
  const poTacGia = document.createElement("p");
  poTacGia.className = "truong-tac-gia";
  duLieu.append(poTacGia);
  const nutDaDoc = document.createElement("button");
  nutDaDoc.type = "button";
  nutDaDoc.className = "nut-da-doc";
  nutDaDoc.textContent = "Đánh dấu đã đọc";
  muc.append(nutDaDoc);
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
  nutDoc.addEventListener("click", docSach);
  nutSua.addEventListener("click", suaSach);
  nutXoa.addEventListener("click", xoaSach);
  nutDaDoc.addEventListener("click", doiDaDoc);
  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oTenSach.value.trim();
  muc.querySelector(".truong-ten-sach").textContent =
    "Sách: " + muc.dataset.ten;
  muc.dataset.tacGia = oTacGia.value.trim();
  muc.querySelector(".truong-tac-gia").textContent =
    "Tác giả: " + muc.dataset.tacGia;
}
function docSach(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaSach(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaSach(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent =
    danhSach.querySelectorAll(".done").length +
    "/" +
    danhSach.children.length +
    " sách đã đọc";
}
function doiDaDoc(event) {
  const muc = event.currentTarget.closest(".muc");
  const daDoc = muc.classList.toggle("done");
  event.currentTarget.textContent = daDoc
    ? "Đánh dấu chưa đọc"
    : "Đánh dấu đã đọc";
  capNhatThongKe();
}
