// Bài toán: Lớp học cần danh sách điểm danh có mã ổn định; đổi tên sinh viên không được đổi nhầm trạng thái của người khác.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const rollInput = document.getElementById("entry-roll");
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
  return { name: nameInput.value.trim(), roll: rollInput.value.trim() };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    roll: card.dataset.roll,
    present: card.dataset.present === "true",
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên sinh viên không được để trống.";
  if (!data.roll) return "Không hợp lệ: thiếu mã sinh viên.";
  if (
    Array.from(list.children).some(function (card) {
      return (
        card.dataset.recordId !== editingId &&
        card.dataset.roll.toLowerCase() === data.roll.toLowerCase()
      );
    })
  )
    return "Không hợp lệ: mã sinh viên đã có.";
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
    card.dataset.present = "false";
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "present", "Đổi Có mặt / Vắng");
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
  card.dataset.roll = String(data.roll);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.roll + (card.dataset.present === "true" ? " · Có mặt" : " · Vắng");
  card.classList.toggle("selected", card.dataset.present === "true");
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
  if (button.dataset.action === "present") {
    card.dataset.present = String(card.dataset.present !== "true");
    writeCard(card, readCard(card));
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  rollInput.value = data.roll;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  rollInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const count = records.filter(function (item) {
    return item.present;
  }).length;
  summary.textContent =
    "Có mặt: " +
    count +
    "/" +
    records.length +
    " · " +
    (records.length ? Math.round((count / records.length) * 100) : 0) +
    "%";
}
