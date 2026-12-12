// Bài toán: Người học muốn đánh dấu đọc sách và vận động hằng ngày; sửa tên một thói quen không được làm mất kết quả đã đánh dấu.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const goalInput = document.getElementById("entry-goal");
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
  return { name: nameInput.value.trim(), goal: goalInput.value.trim() };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    goal: card.dataset.goal,
    done: card.dataset.done === "true",
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên thói quen không được để trống.";
  if (!data.goal) return "Không hợp lệ: cần mục tiêu cụ thể.";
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
    card.dataset.done = "false";
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "toggle", "Đánh dấu / Bỏ đánh dấu");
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
  card.dataset.goal = String(data.goal);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.goal +
    (card.dataset.done === "true" ? " · Hoàn thành" : " · Chưa xong");
  card.classList.toggle("done", card.dataset.done === "true");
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
  if (button.dataset.action === "toggle") {
    card.dataset.done = String(card.dataset.done !== "true");
    writeCard(card, readCard(card));
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  goalInput.value = data.goal;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  goalInput.value = "10 phút";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const done = records.filter(function (item) {
    return item.done;
  }).length;
  summary.textContent = "Hoàn thành: " + done + "/" + records.length;
}
