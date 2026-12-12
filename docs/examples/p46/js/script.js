// Bài toán: Sinh viên xây bộ từ vựng DOM và tự nhớ định nghĩa trước khi lật thẻ; sửa một cặp không được làm đổi thẻ khác.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const backInput = document.getElementById("entry-back");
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
  return { name: nameInput.value.trim(), back: backInput.value.trim() };
}
function readCard(card) {
  return { name: card.dataset.name, back: card.dataset.back };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: thuật ngữ không được để trống.";
  if (!data.back) return "Không hợp lệ: định nghĩa không được trống.";
  if (
    Array.from(list.children).some(function (card) {
      return (
        card.dataset.recordId !== editingId &&
        card.dataset.name.toLowerCase() === data.name.toLowerCase()
      );
    })
  )
    return "Không hợp lệ: thuật ngữ đã có.";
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
    card.dataset.flipped = "false";
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "flip", "Lật thẻ");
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
  card.dataset.back = String(data.back);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent = data.back;
  const detail = card.querySelector(".record-detail");
  detail.id = "flash-back-" + card.dataset.recordId;
  detail.hidden = card.dataset.flipped !== "true";
  const flip = card.querySelector("[data-action=flip]");
  flip.setAttribute("aria-expanded", String(!detail.hidden));
  flip.setAttribute("aria-controls", detail.id);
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
  if (button.dataset.action === "flip") {
    card.dataset.flipped = String(card.dataset.flipped !== "true");
    writeCard(card, readCard(card));
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  backInput.value = data.back;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  backInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent = "Bộ thẻ: " + records.length;
}
