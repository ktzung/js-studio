// Bài toán: Nhóm dự án cần các tab mô tả sản phẩm; sửa nội dung, chọn tab và xóa tab đang chọn phải để lại một trạng thái đọc hợp lệ.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const contentInput = document.getElementById("entry-content");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const tabButtons = document.getElementById("tab-buttons");
const tabPanel = document.getElementById("tab-panel");
let activeId = null;
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);
tabButtons.addEventListener("click", selectTab);
tabButtons.addEventListener("keydown", navigateTabs);
refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return { name: nameInput.value.trim(), content: contentInput.value.trim() };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    content: card.dataset.content,
    recordId: card.dataset.recordId,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: nhãn tab không được để trống.";
  if (!data.content) return "Không hợp lệ: thiếu nội dung panel.";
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
  card.dataset.content = String(data.content);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    "Dữ liệu panel: " + data.content;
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
  if (
    !records.some(function (item) {
      return item.recordId === activeId;
    })
  )
    activeId = records.length ? records[0].recordId : null;
  tabButtons.replaceChildren();
  records.forEach(function (item) {
    const button = document.createElement("button");
    button.type = "button";
    button.id = "tab-" + item.recordId;
    button.dataset.tabId = item.recordId;
    button.textContent = item.name;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "tab-panel");
    button.setAttribute("aria-selected", String(item.recordId === activeId));
    button.tabIndex = item.recordId === activeId ? 0 : -1;
    tabButtons.append(button);
  });
  const active = records.find(function (item) {
    return item.recordId === activeId;
  });
  tabPanel.textContent = active ? active.content : "Chưa có tab";
  if (active)
    tabPanel.setAttribute("aria-labelledby", "tab-" + active.recordId);
  else tabPanel.removeAttribute("aria-labelledby");
  summary.textContent =
    "Tab: " +
    records.length +
    " · Đang đọc: " +
    (active ? active.name : "chưa có");
}
function selectTab(event) {
  const button = event.target.closest("button[data-tab-id]");
  if (!button || !tabButtons.contains(button)) return;
  activeId = button.dataset.tabId;
  refreshSummary();
  document.getElementById("tab-" + activeId).focus();
}
function navigateTabs(event) {
  if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  const cards = Array.from(list.children);
  if (!cards.length) return;
  event.preventDefault();
  let index = cards.findIndex(function (card) {
    return card.dataset.recordId === activeId;
  });
  if (event.key === "Home") index = 0;
  else if (event.key === "End") index = cards.length - 1;
  else
    index =
      (index + (event.key === "ArrowRight" ? 1 : -1) + cards.length) %
      cards.length;
  activeId = cards[index].dataset.recordId;
  refreshSummary();
  document.getElementById("tab-" + activeId).focus();
}
