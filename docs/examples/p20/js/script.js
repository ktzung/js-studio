// Bài toán: Tạo thiệp từ người nhận, lời nhắn và dịp gửi; sửa mà giữ đúng dữ liệu văn bản.
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
const oNguoiNhan = document.getElementById("nguoi-nhan");
const oLoiChuc = document.getElementById("loi-chuc");
const oDipGui = document.getElementById("dip-gui");
const khuVuc = document.getElementById("ket-qua");
const banDoc = document.getElementById("ban-doc");
const bao = document.getElementById("bao");

// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById("tao").addEventListener("click", taoThiep);
document.getElementById("doc").addEventListener("click", docThiep);
document.getElementById("sua").addEventListener("click", suaThiep);
document.getElementById("xoa").addEventListener("click", xoaThiep);

// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (oNguoiNhan.value.trim() === "" || oLoiChuc.value.trim() === "") {
    bao.textContent = "Nhập người nhận và lời nhắn.";
    return false;
  }
  return true;
}
function taoThiep() {
  if (!hopLe()) return;
  if (document.getElementById("ban-ghi")) {
    bao.textContent = "Đã có dữ liệu. Hãy dùng Sửa.";
    return;
  }
  const banGhi = document.createElement("article");
  banGhi.id = "ban-ghi";
  banGhi.className = "card";
  const poNguoiNhan = document.createElement("p");
  poNguoiNhan.id = "gia-tri-nguoi-nhan";
  banGhi.append(poNguoiNhan);
  const poLoiChuc = document.createElement("p");
  poLoiChuc.id = "gia-tri-loi-chuc";
  banGhi.append(poLoiChuc);
  const poDipGui = document.createElement("p");
  poDipGui.id = "gia-tri-dip-gui";
  banGhi.append(poDipGui);
  const tieuDe = document.createElement("h3");
  tieuDe.id = "tieu-de-thiep";
  banGhi.prepend(tieuDe);
  khuVuc.append(banGhi);
  dienNoiDung();
  bao.textContent = "Đã tạo.";
}
function dienNoiDung() {
  document.getElementById("gia-tri-nguoi-nhan").textContent =
    "Người nhận: " + oNguoiNhan.value.trim();
  document.getElementById("gia-tri-loi-chuc").textContent =
    "Lời nhắn: " + oLoiChuc.value.trim();
  document.getElementById("gia-tri-dip-gui").textContent =
    "Dịp gửi: " + oDipGui.value.trim();
  document.getElementById("tieu-de-thiep").textContent =
    oDipGui.value === "cam-on" ? "Cảm ơn bạn" : "Chúc mừng bạn";
  document.getElementById("ban-ghi").setAttribute("data-dip", oDipGui.value);
}
function docThiep() {
  const banGhi = document.getElementById("ban-ghi");
  banDoc.textContent = banGhi ? banGhi.textContent : "Chưa có dữ liệu để đọc.";
}
function suaThiep() {
  if (!document.getElementById("ban-ghi")) {
    bao.textContent = "Hãy tạo trước khi sửa.";
    return;
  }
  if (!hopLe()) return;
  dienNoiDung();
  docThiep();
  bao.textContent = "Đã sửa.";
}
function xoaThiep() {
  const banGhi = document.getElementById("ban-ghi");
  if (!banGhi) {
    bao.textContent = "Không có dữ liệu để xóa.";
    return;
  }
  banGhi.remove();
  banDoc.textContent = "Chưa có dữ liệu để đọc.";
  bao.textContent = "Đã xóa.";
}
