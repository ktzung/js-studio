// Bài toán: Quản lý các môn cùng số tín chỉ và tổng tín chỉ đăng ký.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTenMon = document.getElementById("ten-mon-hoc");
const oTinChi = document.getElementById("tin-chi");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themMonHoc);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (
    oTenMon.value.trim() === "" ||
    !Number.isInteger(Number(oTinChi.value)) ||
    Number(oTinChi.value) < 1 ||
    Number(oTinChi.value) > 6
  ) {
    bao.textContent = "Tên không rỗng; tín chỉ nguyên từ1đến6.";
    return false;
  }

  return true;
}

function themMonHoc() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTenMon = document.createElement("p");
  poTenMon.className = "truong-ten-mon-hoc";
  duLieu.append(poTenMon);
  const poTinChi = document.createElement("p");
  poTinChi.className = "truong-tin-chi";
  duLieu.append(poTinChi);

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
  nutDoc.addEventListener("click", docMonHoc);
  nutSua.addEventListener("click", suaMonHoc);
  nutXoa.addEventListener("click", xoaMonHoc);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oTenMon.value.trim();
  muc.querySelector(".truong-ten-mon-hoc").textContent =
    "Môn học: " + muc.dataset.ten;
  muc.dataset.tinChi = Number(oTinChi.value);
  muc.querySelector(".truong-tin-chi").textContent =
    "Tín chỉ: " + muc.dataset.tinChi;
}
function docMonHoc(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaMonHoc(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaMonHoc(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  let tinChi = 0;
  for (const muc of danhSach.children) tinChi += Number(muc.dataset.tinChi);
  tong.textContent = tinChi + " tín chỉ";
}
