// Bài toán: Quản lý cặp câu hỏi–trả lời có vùng mở/đóng độc lập và trạng thái tiếp cận.
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
const oCauHoi = document.getElementById("cau-hoi");
const oTraLoi = document.getElementById("tra-loi");
const danhSach = document.getElementById("danh-sach");
const bao = document.getElementById("bao");
const banDoc = document.getElementById("ban-doc");
const tong = document.getElementById("tong");
let soThuTu = 0;

// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById("nut-them").addEventListener("click", themCauHoi);

// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (oCauHoi.value.trim() === "" || oTraLoi.value.trim() === "") {
    bao.textContent = "Câu hỏi và trả lời không được rỗng.";
    return false;
  }

  return true;
}

function themCauHoi() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement("li");
  muc.className = "muc card";
  muc.id = "muc-" + soThuTu;
  const duLieu = document.createElement("div");
  duLieu.className = "du-lieu";
  muc.append(duLieu);
  const poCauHoi = document.createElement("p");
  poCauHoi.className = "truong-cau-hoi";
  duLieu.append(poCauHoi);
  const poTraLoi = document.createElement("p");
  poTraLoi.className = "truong-tra-loi";
  duLieu.append(poTraLoi);
  const traLoi = muc.querySelector(".truong-tra-loi");
  traLoi.id = "tra-loi-" + soThuTu;
  traLoi.hidden = true;
  const nutDoc = document.createElement("button");
  nutDoc.type = "button";
  nutDoc.className = "nut-doc";
  nutDoc.textContent = "Mở/đóng trả lời";
  const nutSua = document.createElement("button");
  nutSua.type = "button";
  nutSua.className = "nut-sua";
  nutSua.textContent = "Sửa";
  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xóa";
  muc.append(nutDoc, nutSua, nutXoa);
  nutDoc.addEventListener("click", docCauHoi);
  nutSua.addEventListener("click", suaCauHoi);
  nutXoa.addEventListener("click", xoaCauHoi);
  nutDoc.setAttribute("aria-controls", traLoi.id);
  nutDoc.setAttribute("aria-expanded", "false");
  danhSach.append(muc);
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã thêm.";
}
function ghiDuLieu(muc) {
  muc.dataset.cauHoi = oCauHoi.value.trim();
  muc.querySelector(".truong-cau-hoi").textContent =
    "Câu hỏi: " + muc.dataset.cauHoi;
  muc.dataset.traLoi = oTraLoi.value.trim();
  muc.querySelector(".truong-tra-loi").textContent =
    "Trả lời: " + muc.dataset.traLoi;
}
function docCauHoi(event) {
  const muc = event.currentTarget.closest(".muc");
  banDoc.textContent = muc.querySelector(".du-lieu").textContent;
  const traLoi = muc.querySelector(".truong-tra-loi");
  const seMo = traLoi.hidden;
  traLoi.hidden = !seMo;
  event.currentTarget.setAttribute("aria-expanded", String(seMo));
}
function suaCauHoi(event) {
  const muc = event.currentTarget.closest(".muc");
  if (!hopLe(muc)) return;
  ghiDuLieu(muc);
  capNhatThongKe();
  bao.textContent = "Đã sửa đúng mục.";
}
function xoaCauHoi(event) {
  const muc = event.currentTarget.closest(".muc");
  muc.remove();
  banDoc.textContent = "Chưa đọc.";
  capNhatThongKe();
  bao.textContent = "Đã xóa đúng mục.";
}
function capNhatThongKe() {
  tong.textContent = danhSach.children.length + " mục";
}
