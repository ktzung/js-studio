// Bài toán: Nhóm dự án cần chuyển việc từ Chờ làm sang Đang làm rồi Hoàn tất; sửa tên hoặc xóa thẻ phải tác động đúng việc dù thẻ đã đổi cột.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const stageInput = document.getElementById("entry-stage");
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
  return { name: nameInput.value.trim(), stage: stageInput.value.trim() };
}
function readCard(card) {
  return { name: card.dataset.name, stage: card.dataset.stage };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên công việc không được để trống.";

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
    addButton(card, "move", "Chuyển sang cột kế");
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
  card.dataset.stage = String(data.stage);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent = {
    todo: "Chờ làm",
    doing: "Đang làm",
    done: "Hoàn tất",
  }[data.stage];
  card.style.gridColumn = String({ todo: 1, doing: 2, done: 3 }[data.stage]);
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
  if (button.dataset.action === "move") {
    const data = readCard(card);
    data.stage = { todo: "doing", doing: "done", done: "todo" }[data.stage];
    writeCard(card, data);
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  stageInput.value = data.stage;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  stageInput.value = "todo";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent =
    "Chờ: " +
    records.filter(function (item) {
      return item.stage === "todo";
    }).length +
    " · Đang: " +
    records.filter(function (item) {
      return item.stage === "doing";
    }).length +
    " · Xong: " +
    records.filter(function (item) {
      return item.stage === "done";
    }).length;
}
