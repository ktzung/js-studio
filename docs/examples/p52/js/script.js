// Bài toán: Ban học tập muốn các ô chỉ số sách đọc và bài luyện; thay mục tiêu của một widget phải tính lại phần trăm của đúng ô đó.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const valueInput = document.getElementById("entry-value");
const targetInput = document.getElementById("entry-target");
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
    value: Number(valueInput.value),
    target: Number(targetInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    value: Number(card.dataset.value),
    target: Number(card.dataset.target),
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên chỉ số không được để trống.";
  if (!Number.isFinite(data.value) || data.value < 0)
    return "Không hợp lệ: value không được âm.";
  if (!Number.isFinite(data.target) || data.target <= 0)
    return "Không hợp lệ: target phải lớn hơn 0.";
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
    const progress = document.createElement("progress");
    progress.className = "widget-progress";
    progress.max = 100;
    progress.setAttribute("aria-label", "Tiến độ chỉ số");
    card.append(progress);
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
  card.dataset.value = String(data.value);
  card.dataset.target = String(data.target);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.value +
    "/" +
    data.target +
    " · " +
    Math.round((data.value / data.target) * 100) +
    "%";
  card.querySelector(".widget-progress").value = Math.min(
    100,
    Math.round((data.value / data.target) * 100),
  );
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
  valueInput.value = data.value;
  targetInput.value = data.target;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  valueInput.value = "0";
  targetInput.value = "100";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent = "Widgets: " + records.length;
}
