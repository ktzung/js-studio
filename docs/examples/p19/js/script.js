// Bài toán: Quản lý tên, giá và tồn kho; nút mua phản ánh khả năng còn hàng.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oTenSP = document.getElementById("ten-sp");
const oGia = document.getElementById("gia-sp");
const oTonKho = document.getElementById("ton-kho");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");

// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoSanPham);
document.getElementById("doc").addEventListener("click", docSanPham);
document.getElementById("sua").addEventListener("click", suaSanPham);
document.getElementById("xoa").addEventListener("click", xoaSanPham);

// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (
    oTenSP.value.trim() === "" ||
    oGia.value.trim() === "" ||
    !Number.isFinite(Number(oGia.value)) ||
    Number(oGia.value) <= 0 ||
    oTonKho.value.trim() === "" ||
    !Number.isInteger(Number(oTonKho.value)) ||
    Number(oTonKho.value) < 0
  ) {
    bao.textContent = "Tên không rỗng; giá dương; tồn kho nguyên không âm.";
    return false;
  }
  return true;
}
function taoSanPham() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poTenSP = document.createElement("p");
  poTenSP.id = "gia-tri-ten-sp";
  banGhi.append(poTenSP);
  const poGia = document.createElement("p");
  poGia.id = "gia-tri-gia-sp";
  banGhi.append(poGia);
  const poTonKho = document.createElement("p");
  poTonKho.id = "gia-tri-ton-kho";
  banGhi.append(poTonKho);
  const mua = document.createElement("button");
  mua.id = "mua";
  mua.type = "button";
  banGhi.append(mua);
  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-ten-sp").textContent =
    "Sản phẩm: " + oTenSP.value.trim();
  document.getElementById("gia-tri-gia-sp").textContent =
    "Giá: " + Number(oGia.value) + "đ";
  document.getElementById("gia-tri-ton-kho").textContent =
    "Tồn kho: " + oTonKho.value.trim();
  document.getElementById("mua").disabled = Number(oTonKho.value) === 0;
  document.getElementById("mua").textContent =
    Number(oTonKho.value) === 0 ? "Hết hàng" : "Có thể mua";
}
function docSanPham() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaSanPham() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docSanPham();
  bao.textContent = "Đã sửa.";
}
function xoaSanPham() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
