// Bài toán: Phân nhóm bạn bè và lọc danh sách mà không xóa dữ liệu.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTenBan = document.getElementById("ten-ban");
const oNhom = document.getElementById("nhom-ban");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;
const locNhom = document.getElementById("loc-nhom");
// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themBanBe);
locNhom.addEventListener("change", locTheoNhom);
// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oTenBan.value.trim() === "") {
    bao.textContent = "Nhập tên người bạn.";
    return false;
  }

  return true;
}

function themBanBe() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTenBan = document.createElement("p");
  poTenBan.className = "truong-ten-ban";
  duLieu.append(poTenBan);
  const poNhom = document.createElement("p");
  poNhom.className = "truong-nhom-ban";
  duLieu.append(poNhom);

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
  nutDoc.addEventListener("click", docBanBe);
  nutSua.addEventListener("click", suaBanBe);
  nutXoa.addEventListener("click", xoaBanBe);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oTenBan.value.trim();
  muc.querySelector(".truong-ten-ban").textContent = "Tên: " + muc.dataset.ten;
  muc.dataset.nhom = oNhom.value.trim();
  muc.querySelector(".truong-nhom-ban").textContent =
    "Nhóm: " + muc.dataset.nhom;
}
function docBanBe(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaBanBe(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaBanBe(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
  locTheoNhom();
}
function locTheoNhom() {
  for (const muc of danhSach.children)
    muc.hidden = locNhom.value !== "all" && muc.dataset.nhom !== locNhom.value;
}
