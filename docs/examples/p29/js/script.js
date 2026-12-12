// Bài toán: Quản lý danh mục bài hát cùng ca sĩ và tổng thời lượng bằng giây.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTenBai = document.getElementById("ten-bai-hat");
const oCaSi = document.getElementById("ca-si");
const oThoiLuong = document.getElementById("thoi-luong");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themBaiHat);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (
    oTenBai.value.trim() === "" ||
    oCaSi.value.trim() === "" ||
    !Number.isInteger(Number(oThoiLuong.value)) ||
    Number(oThoiLuong.value) < 1
  ) {
    bao.textContent =
      "Tên/ca sĩ không rỗng; thời lượng là số giây nguyên dương.";
    return false;
  }

  return true;
}

function themBaiHat() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTenBai = document.createElement("p");
  poTenBai.className = "truong-ten-bai-hat";
  duLieu.append(poTenBai);
  const poCaSi = document.createElement("p");
  poCaSi.className = "truong-ca-si";
  duLieu.append(poCaSi);
  const poThoiLuong = document.createElement("p");
  poThoiLuong.className = "truong-thoi-luong";
  duLieu.append(poThoiLuong);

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
  nutDoc.addEventListener("click", docBaiHat);
  nutSua.addEventListener("click", suaBaiHat);
  nutXoa.addEventListener("click", xoaBaiHat);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oTenBai.value.trim();
  muc.querySelector(".truong-ten-bai-hat").textContent =
    "Bài hát: " + muc.dataset.ten;
  muc.dataset.caSi = oCaSi.value.trim();
  muc.querySelector(".truong-ca-si").textContent = "Ca sĩ: " + muc.dataset.caSi;
  muc.dataset.giay = Number(oThoiLuong.value);
  muc.querySelector(".truong-thoi-luong").textContent =
    "Giây: " + muc.dataset.giay;
}
function docBaiHat(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaBaiHat(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaBaiHat(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  let soGiay = 0;
  for (const muc of danhSach.children) soGiay += Number(muc.dataset.giay);
  tong.textContent = soGiay + " giây";
}
