// Bài toán: Bảng ghi cá nhân cần cộng số ml theo từng lần; khi sửa nhầm 900 thành 400 ml, cả tổng và tiến độ phải đổi theo.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const amountInput = document.getElementById("entry-amount");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const waterProgress = document.getElementById("water-progress");
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);

refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return { name: nameInput.value.trim(), amount: Number(amountInput.value) };
}
function readCard(card) {
  return { name: card.dataset.name, amount: Number(card.dataset.amount) };
}
function validate(data) {
  if (!data.name)
    return "Không hợp lệ: thời điểm / nhãn lần uống không được để trống.";
  if (!Number.isFinite(data.amount) || data.amount <= 0 || data.amount > 1000)
    return "Không hợp lệ: mỗi lần cần từ trên 0 đến 1000 ml.";
  return "";
}
function saveRecord() {
  const data = readInput();
  const error = validate(data);
  if (error) {
    message.textContent = error;
    return;
  }
  let card = editingId
    ? Array.from(list.children).find(function (node) {
        return node.dataset.recordId === editingId;
      })
    : null;
  if (!card) {
    card = document.createElement("article");
    card.className = "record card";
    card.dataset.recordId = String(nextId++);
    const heading = document.createElement("h3");
    heading.className = "record-title";
    const detail = document.createElement("p");
    detail.className = "record-detail";
    card.append(heading, detail);

    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");

    list.append(card);
  }
  writeCard(card, data);
  resetEditor();
  message.textContent = "Đã lưu đúng mục.";
  refreshSummary();
}
function addButton(card, action, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.textContent = label;
  card.append(button);
}
function writeCard(card, data) {
  card.dataset.name = String(data.name);
  card.dataset.amount = String(data.amount);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent = data.amount + " ml";
}
function handleRecordAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button || !list.contains(button)) return;
  const card = button.closest(".record");
  if (button.dataset.action === "edit") {
    beginEdit(card);
    return;
  }
  if (button.dataset.action === "delete") {
    if (editingId === card.dataset.recordId) resetEditor();
    card.remove();
    message.textContent = "Đã xóa đúng mục.";
    refreshSummary();
    return;
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  amountInput.value = data.amount;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  amountInput.value = "250";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const total = records.reduce(function (sum, item) {
    return sum + item.amount;
  }, 0);
  waterProgress.value = Math.min(total, 1500);
  summary.textContent =
    "Đã ghi: " +
    total +
    " ml · Tiến độ: " +
    Math.min(100, Math.round((total / 1500) * 100)) +
    "%";
}
