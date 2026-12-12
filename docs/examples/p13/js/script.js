// Bài toán: Quản lý một ghi chú; tạo, đọc, sửa và xóa có kiểm tra dữ liệu.

// STEP 1: SELECT — Xác định các phần tử sẽ tương tác
const oNoiDung = document.getElementById("noi-dung");
const khuVuc = document.getElementById("khu-vuc-ghi-chu");
const banDoc = document.getElementById("ban-doc");
const trangThai = document.getElementById("trang-thai");
const nutTao = document.getElementById("nut-tao");
const nutDoc = document.getElementById("nut-doc");
const nutSua = document.getElementById("nut-sua");
const nutXoa = document.getElementById("nut-xoa");

// STEP 2: LISTEN — Truyền tham chiếu hàm để xử lý khi người dùng click
nutTao.addEventListener("click", taoGhiChu);
nutDoc.addEventListener("click", docGhiChu);
nutSua.addEventListener("click", suaGhiChu);
nutXoa.addEventListener("click", xoaGhiChu);

// STEP 3: HANDLE — Mỗi hàm thực hiện một thao tác trên ghi chú
function taoGhiChu() {
  const noiDung = oNoiDung.value.trim();
  if (noiDung === "") {
    trangThai.textContent = "Hãy nhập nội dung.";
    return;
  }
  if (document.getElementById("ghi-chu")) {
    trangThai.textContent = "Đã có ghi chú. Dùng Sửa để cập nhật.";
    return;
  }
  const ghiChu = document.createElement("p");
  ghiChu.id = "ghi-chu";
  ghiChu.textContent = noiDung;
  khuVuc.append(ghiChu);
  trangThai.textContent = "Đã tạo ghi chú.";
}
function docGhiChu() {
  const ghiChu = document.getElementById("ghi-chu");
  banDoc.textContent = ghiChu ? ghiChu.textContent : "Chưa có nội dung để đọc.";
  trangThai.textContent = ghiChu
    ? "Đã đọc ghi chú hiện tại."
    : "Chưa có ghi chú.";
}
function suaGhiChu() {
  const ghiChu = document.getElementById("ghi-chu");
  if (!ghiChu) {
    trangThai.textContent = "Hãy tạo ghi chú trước.";
    return;
  }
  const noiDung = oNoiDung.value.trim();
  if (noiDung === "") {
    trangThai.textContent = "Nội dung sửa không được rỗng.";
    return;
  }
  ghiChu.textContent = noiDung;
  banDoc.textContent = noiDung;
  trangThai.textContent = "Đã sửa ghi chú.";
}
function xoaGhiChu() {
  const ghiChu = document.getElementById("ghi-chu");
  if (!ghiChu) {
    trangThai.textContent = "Không có ghi chú để xóa.";
    return;
  }
  ghiChu.remove();
  banDoc.textContent = "Chưa có nội dung để đọc.";
  oNoiDung.value = "";
  trangThai.textContent = "Đã xóa ghi chú.";
}
