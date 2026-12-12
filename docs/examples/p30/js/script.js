// Bài toán: Quản lý cặp từ–nghĩa, tránh trùng từ không phân biệt hoa thường và mở nghĩa khi ôn.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTu = document.getElementById("tu-moi");
const oNghia = document.getElementById("nghia-tu");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themTuVung);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oTu.value.trim() === "" || oNghia.value.trim() === "") {
    bao.textContent = "Từ và nghĩa không được rỗng.";
    return false;
  }
  for (const muc of danhSach.children) {
    if (
      muc !== mucHienTai &&
      muc.dataset.tu.toLowerCase() === oTu.value.trim().toLowerCase()
    ) {
      bao.textContent = "Từ đã tồn tại.";
      return false;
    }
  }
  return true;
}

function themTuVung() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTu = document.createElement("p");
  poTu.className = "truong-tu-moi";
  duLieu.append(poTu);
  const poNghia = document.createElement("p");
  poNghia.className = "truong-nghia-tu";
  duLieu.append(poNghia);
  muc.querySelector(".truong-nghia-tu").hidden = true;
  const nutDoc = document.createElement("button");
  nutDoc.type = "button";
  nutDoc.className = "nut-doc";
  nutDoc.textContent = "Hiện/ẩn nghĩa";
  const nutSua = document.createElement("button");
  nutSua.type = "button";
  nutSua.className = "nut-sua";
  nutSua.textContent = "Sửa";
  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xóa";
  muc.append(nutDoc, nutSua, nutXoa);
  nutDoc.addEventListener("click", docTuVung);
  nutSua.addEventListener("click", suaTuVung);
  nutXoa.addEventListener("click", xoaTuVung);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.tu = oTu.value.trim();
  muc.querySelector(".truong-tu-moi").textContent = "Từ: " + muc.dataset.tu;
  muc.dataset.nghia = oNghia.value.trim();
  muc.querySelector(".truong-nghia-tu").textContent =
    "Nghĩa: " + muc.dataset.nghia;
}
function docTuVung(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
  const nghia = muc.querySelector(".truong-nghia-tu");
  nghia.hidden = !nghia.hidden;
}
function suaTuVung(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaTuVung(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
}
