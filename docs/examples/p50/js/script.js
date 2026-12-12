// Bài toán: Trang hỗ trợ có nhiều câu hỏi; người biên tập cần tạo, sửa, xóa câu và thử cơ chế mở nội dung với trạng thái ARIA đúng.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const contentInput = document.getElementById("entry-content");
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
  return { name: nameInput.value.trim(), content: contentInput.value.trim() };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    content: card.dataset.content,
    open: card.dataset.open === "true",
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tiêu đề mục không được để trống.";
  if (!data.content) return "Không hợp lệ: thiếu nội dung.";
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
    card.dataset.open = "false";
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "toggle", "Mở / Đóng nội dung");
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
  card.dataset.content = String(data.content);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent = data.content;
  const panel = card.querySelector(".record-detail");
  panel.id = "accordion-panel-" + card.dataset.recordId;
  panel.hidden = card.dataset.open !== "true";
  panel.setAttribute("role", "region");
  const toggle = card.querySelector("[data-action=toggle]");
  toggle.setAttribute("aria-expanded", String(!panel.hidden));
  toggle.setAttribute("aria-controls", panel.id);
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
    const willOpen = card.dataset.open !== "true";
    Array.from(list.children).forEach(function (node) {
      node.dataset.open = "false";
      writeCard(node, readCard(node));
    });
    card.dataset.open = String(willOpen);
    writeCard(card, readCard(card));
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  contentInput.value = data.content;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  contentInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent =
    "Mục hỏi đáp: " +
    records.length +
    " · Đang mở: " +
    records.filter(function (item) {
      return item.open;
    }).length;
}
