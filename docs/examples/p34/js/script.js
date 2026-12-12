// Bài toán: Một nhóm học tập có ngân sách 100000 cho buổi sinh hoạt; cần sửa khoản chi nhầm và thấy ngay còn tiền hay vượt mức.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const amountInput = document.getElementById("entry-amount");
const categoryInput = document.getElementById("entry-category");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");

let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);

refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return {
    name: nameInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value.trim(),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    amount: Number(card.dataset.amount),
    category: card.dataset.category,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: khoản chi không được để trống.";
  if (!Number.isFinite(data.amount) || data.amount <= 0)
    return "Không hợp lệ: amount phải lớn hơn 0.";
  if (!data.category) return "Không hợp lệ: thiếu nhóm chi.";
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
  card.dataset.category = String(data.category);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.category + ": " + data.amount;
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
  categoryInput.value = data.category;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  amountInput.value = "0";
  categoryInput.value = "Học tập";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const total = records.reduce(function (sum, item) {
    return sum + item.amount;
  }, 0);
  summary.textContent =
    "Đã chi: " +
    total +
    (total > 100000 ? " · Vượt ngân sách" : " · Còn: " + (100000 - total));
  summary.classList.toggle("over-budget", total > 100000);
}
