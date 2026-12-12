// Bài toán: Nhóm bạn cần đổi ngày và dự toán của từng điểm đến; lịch hiển thị phải theo ngày thật, tổng chi không vượt ngân sách mà không có cảnh báo.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const dateInput = document.getElementById("entry-date");
const costInput = document.getElementById("entry-cost");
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
    date: dateInput.value.trim(),
    cost: Number(costInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    date: card.dataset.date,
    cost: Number(card.dataset.cost),
  };
}
function validate(data) {
  if (!data.name)
    return "Không hợp lệ: hoạt động / điểm đến không được để trống.";
  if (!Number.isFinite(data.cost) || data.cost < 0)
    return "Không hợp lệ: cost không được âm.";
  if (!data.date || Number.isNaN(Date.parse(data.date)))
    return "Không hợp lệ: cần ngày hợp lệ.";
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
  card.dataset.date = String(data.date);
  card.dataset.cost = String(data.cost);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.date + " · " + data.cost;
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
  dateInput.value = data.date;
  costInput.value = data.cost;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  dateInput.value = "";
  costInput.value = "0";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const total = records.reduce(function (sum, item) {
    return sum + item.cost;
  }, 0);
  Array.from(list.children)
    .sort(function (a, b) {
      return a.dataset.date.localeCompare(b.dataset.date);
    })
    .forEach(function (card) {
      list.append(card);
    });
  summary.textContent =
    "Dự toán: " +
    total +
    (total > 1000000 ? " · Vượt ngân sách" : " · Còn: " + (1000000 - total));
}
