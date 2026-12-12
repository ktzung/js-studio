// Bài toán: Lập danh sách mua sắm có số lượng nguyên dương và tổng số đơn vị cần mua.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oTenMon = document.getElementById("ten-mon");
const oSoLuong = document.getElementById("so-luong");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themMonMua);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (
    oTenMon.value.trim() === "" ||
    !Number.isInteger(Number(oSoLuong.value)) ||
    Number(oSoLuong.value) < 1
  ) {
    bao.textContent = "Nhập tên món và số lượng nguyên dương.";
    return false;
  }

  return true;
}

function themMonMua() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poTenMon = document.createElement("p");
  poTenMon.className = "truong-ten-mon";
  duLieu.append(poTenMon);
  const poSoLuong = document.createElement("p");
  poSoLuong.className = "truong-so-luong";
  duLieu.append(poSoLuong);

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
  nutDoc.addEventListener("click", docMonMua);
  nutSua.addEventListener("click", suaMonMua);
  nutXoa.addEventListener("click", xoaMonMua);

  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.ten = oTenMon.value.trim();
  muc.querySelector(".truong-ten-mon").textContent = "Món: " + muc.dataset.ten;
  muc.dataset.soLuong = Number(oSoLuong.value);
  muc.querySelector(".truong-so-luong").textContent =
    "Số lượng: " + muc.dataset.soLuong;
}
function docMonMua(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
}
function suaMonMua(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaMonMua(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  let soDonVi = 0;
  for (const muc of danhSach.children) soDonVi += Number(muc.dataset.soLuong);
  tong.textContent = soDonVi + " đơn vị";
}
