// Bài toán: Chọn một ảnh minh họa cục bộ và mô tả thay thế bắt buộc.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oMoTa = document.getElementById("mo-ta-anh");
const oKieuAnh = document.getElementById("kieu-anh");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");
const anhXanh =
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 rx=%2220%22 fill=%22%23d9f5e7%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2220%22 fill=%22%23166347%22/%3E%3Cpath d=%22M20 110a40 40 0 0 1 80 0%22 fill=%22%23166347%22/%3E%3C/svg%3E";
const anhVang =
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 rx=%2220%22 fill=%22%23fff0be%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2220%22 fill=%22%23835b08%22/%3E%3Cpath d=%22M20 110a40 40 0 0 1 80 0%22 fill=%22%23835b08%22/%3E%3C/svg%3E";
// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoAnhDaiDien);
document.getElementById("doc").addEventListener("click", docAnhDaiDien);
document.getElementById("sua").addEventListener("click", suaAnhDaiDien);
document.getElementById("xoa").addEventListener("click", xoaAnhDaiDien);

// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (oMoTa.value.trim() === "") {
    bao.textContent = "Hãy nhập mô tả thay thế cho ảnh.";
    return false;
  }
  return true;
}
function taoAnhDaiDien() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poMoTa = document.createElement("p");
  poMoTa.id = "gia-tri-mo-ta-anh";
  banGhi.append(poMoTa);
  const poKieuAnh = document.createElement("p");
  poKieuAnh.id = "gia-tri-kieu-anh";
  banGhi.append(poKieuAnh);
  const anh = document.createElement("img");
  anh.id = "anh-dai-dien";
  anh.width = 120;
  anh.height = 120;
  banGhi.prepend(anh);
  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-mo-ta-anh").textContent =
    "Mô tả ảnh: " + oMoTa.value.trim();
  document.getElementById("gia-tri-kieu-anh").textContent =
    "Kiểu ảnh: " + oKieuAnh.value.trim();
  document.getElementById("anh-dai-dien").src =
    oKieuAnh.value === "xanh" ? anhXanh : anhVang;
  document.getElementById("anh-dai-dien").alt = oMoTa.value.trim();
}
function docAnhDaiDien() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaAnhDaiDien() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docAnhDaiDien();
  bao.textContent = "Đã sửa.";
}
function xoaAnhDaiDien() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
