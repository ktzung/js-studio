// Bài toán: Quản lý danh sách theo mã sinh viên duy nhất, kể cả khi cập nhật mã.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oHoTen = document.getElementById("ho-ten-sv");
const oMa = document.getElementById("ma-sinh-vien");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themSinhVien);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oHoTen.value.trim() === "" || oMa.value.trim() === "") {
    bao.textContent = "Họ tên và mã không được rỗng.";
    return false;
  }
  for (const muc of danhSach.children) {
    if (muc !== mucHienTai && muc.dataset.ma === oMa.value.trim()) {
      bao.textContent = "Mã sinh viên đã tồn tại.";
      return false;
    }
  }
  return true;
}

function themSinhVien() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poHoTen = document.createElement("p");
  poHoTen.className = "truong-ho-ten-sv";
  duLieu.append(poHoTen);
  const poMa = document.createElement("p");
  poMa.className = "truong-ma-sinh-vien";
  duLieu.append(poMa);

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
  nutDoc.addEventListener("click", docSinhVien);
  nutSua.addEventListener("click", suaSinhVien);
  nutXoa.addEventListener("click", xoaSinhVien);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oHoTen.value.trim();
  muc.querySelector(".truong-ho-ten-sv").textContent =
    "Họ tên: " + muc.dataset.ten;
  muc.dataset.ma = oMa.value.trim();
  muc.querySelector(".truong-ma-sinh-vien").textContent =
    "Mã: " + muc.dataset.ma;
}
function docSinhVien(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaSinhVien(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaSinhVien(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
}
