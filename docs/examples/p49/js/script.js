// Bài toán: Một trang giới thiệu cần menu có nhãn dễ hiểu và đích hash an toàn; thay thứ tự không được làm các nút Sửa/Xóa tác động nhầm liên kết.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const urlInput = document.getElementById("entry-url");
const orderInput = document.getElementById("entry-order");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
list.setAttribute("role", "navigation");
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
    url: urlInput.value.trim(),
    order: Number(orderInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    url: card.dataset.url,
    order: Number(card.dataset.order),
    active: card.dataset.active === "true",
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: nhãn menu không được để trống.";
  if (!/^#[a-z][a-z0-9-]*$/i.test(data.url))
    return "Không hợp lệ: đích phải là hash nội trang như #gioi-thieu.";
  if (!Number.isInteger(data.order) || data.order < 1)
    return "Không hợp lệ: thứ tự phải là số nguyên dương.";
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
    card.dataset.active = "false";
    const link = document.createElement("a");
    link.className = "nav-link";
    card.append(link);
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "activate", "Chọn mục này");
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
  card.dataset.url = String(data.url);
  card.dataset.order = String(data.order);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    "Vị trí " + data.order + " · " + data.url;
  const link = card.querySelector(".nav-link");
  link.textContent = data.name;
  link.href = data.url;
  if (card.dataset.active === "true") link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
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
  if (button.dataset.action === "activate") {
    Array.from(list.children).forEach(function (node) {
      node.dataset.active = String(node === card);
      writeCard(node, readCard(node));
    });
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  urlInput.value = data.url;
  orderInput.value = data.order;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  urlInput.value = "";
  orderInput.value = "1";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  Array.from(list.children)
    .sort(function (a, b) {
      return Number(a.dataset.order) - Number(b.dataset.order);
    })
    .forEach(function (card) {
      list.append(card);
    });
  const active = records.find(function (item) {
    return item.active;
  });
  summary.textContent =
    "Liên kết: " +
    records.length +
    " · Đang chọn: " +
    (active ? active.name : "chưa chọn");
}
