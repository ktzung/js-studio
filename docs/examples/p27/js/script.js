// Bài toán: Quản lý nhãn và đích liên kết nội bộ an toàn trong tài liệu.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oNhan = document.getElementById("nhan-link");
const oDich = document.getElementById("dich-link");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themLienKet);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (
    oNhan.value.trim() === "" ||
    !oDich.value.trim().startsWith("#") ||
    oDich.value.trim().length < 2
  ) {
    bao.textContent = "Nhãn không rỗng; đích nội bộ cần dạng #ten-muc.";
    return false;
  }

  return true;
}

function themLienKet() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poNhan = document.createElement("p");
  poNhan.className = "truong-nhan-link";
  duLieu.append(poNhan);
  const poDich = document.createElement("p");
  poDich.className = "truong-dich-link";
  duLieu.append(poDich);
  const lienKet = document.createElement("a");
  lienKet.className = "lien-ket";
  muc.prepend(lienKet);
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
  nutDoc.addEventListener("click", docLienKet);
  nutSua.addEventListener("click", suaLienKet);
  nutXoa.addEventListener("click", xoaLienKet);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.nhan = oNhan.value.trim();
  muc.querySelector(".truong-nhan-link").textContent =
    "Nhãn: " + muc.dataset.nhan;
  muc.dataset.dich = oDich.value.trim();
  muc.querySelector(".truong-dich-link").textContent =
    "Đích: " + muc.dataset.dich;
  muc.querySelector(".lien-ket").textContent = oNhan.value.trim();
  muc.querySelector(".lien-ket").setAttribute("href", oDich.value.trim());
}
function docLienKet(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaLienKet(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaLienKet(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
}
