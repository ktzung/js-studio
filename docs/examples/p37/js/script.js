// Bài toán: Nhóm sinh viên gọi đồ uống chung; khi đổi số ly hoặc bỏ món, nhân viên cần tính lại cả tiền món và phí phục vụ một lần.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const priceInput = document.getElementById("entry-price");
const quantityInput = document.getElementById("entry-quantity");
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
    price: Number(priceInput.value),
    quantity: Number(quantityInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    price: Number(card.dataset.price),
    quantity: Number(card.dataset.quantity),
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên đồ uống không được để trống.";
  if (!Number.isFinite(data.price) || data.price <= 0)
    return "Không hợp lệ: price phải lớn hơn 0.";
  if (!Number.isFinite(data.quantity) || data.quantity <= 0)
    return "Không hợp lệ: quantity phải lớn hơn 0.";
  if (!Number.isInteger(data.quantity))
    return "Không hợp lệ: số ly phải nguyên.";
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
  card.dataset.price = String(data.price);
  card.dataset.quantity = String(data.quantity);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.quantity + " ly · Tiền món: " + data.price * data.quantity;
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
  priceInput.value = data.price;
  quantityInput.value = data.quantity;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  priceInput.value = "0";
  quantityInput.value = "1";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const subtotal = records.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);
  const service = Math.round(subtotal * 0.1);
  summary.textContent =
    "Tiền món: " +
    subtotal +
    " · Phục vụ: " +
    service +
    " · Thanh toán: " +
    (subtotal + service);
}
