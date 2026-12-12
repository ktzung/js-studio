// Bài toán: Câu lạc bộ cần biên tập bài giới thiệu; sửa nội dung không được vô tình đổi trạng thái xuất bản, và bản xem trước phải theo bài đang chọn.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const bodyInput = document.getElementById("entry-body");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const postPreview = document.getElementById("post-preview");
const previewTitle = document.getElementById("preview-title");
const previewBody = document.getElementById("preview-body");
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);

refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return { name: nameInput.value.trim(), body: bodyInput.value.trim() };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    body: card.dataset.body,
    published: card.dataset.published === "true",
    recordId: card.dataset.recordId,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tiêu đề bài không được để trống.";
  if (!data.body) return "Không hợp lệ: nội dung bài không được trống.";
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
    card.dataset.published = "false";
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "publish", "Đổi Nháp / Xuất bản");
    addButton(card, "preview", "Xem trước bài này");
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
  card.dataset.body = String(data.body);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    (card.dataset.published === "true" ? "Đã xuất bản" : "Bản nháp") +
    " · " +
    data.body.length +
    " ký tự";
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
  if (button.dataset.action === "publish") {
    card.dataset.published = String(card.dataset.published !== "true");
    writeCard(card, readCard(card));
    refreshSummary();
  }
  if (button.dataset.action === "preview") {
    postPreview.dataset.recordId = card.dataset.recordId;
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  bodyInput.value = data.body;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  bodyInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent =
    "Bài viết: " +
    records.length +
    " · Đã xuất bản: " +
    records.filter(function (item) {
      return item.published;
    }).length;
  const preview = records.find(function (item) {
    return item.recordId === postPreview.dataset.recordId;
  });
  previewTitle.textContent = preview ? preview.name : "Chưa chọn bài";
  previewBody.textContent = preview ? preview.body : "";
}
