// Bài toán: Kho học cụ nhận hàng theo SKU; nhập trùng mã làm khó đối chiếu nên phải từ chối, còn lượng tồn thấp cần được nhận diện ngay.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const skuInput = document.getElementById("entry-sku");
const stockInput = document.getElementById("entry-stock");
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
    sku: skuInput.value.trim(),
    stock: Number(stockInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    sku: card.dataset.sku,
    stock: Number(card.dataset.stock),
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên hàng không được để trống.";
  if (!Number.isFinite(data.stock) || data.stock < 0)
    return "Không hợp lệ: stock không được âm.";
  if (!Number.isInteger(data.stock) || !data.sku)
    return "Không hợp lệ: SKU bắt buộc, số tồn phải nguyên.";
  const duplicate = Array.from(list.children).some(function (card) {
    return (
      card.dataset.recordId !== editingId &&
      card.dataset.sku.toLowerCase() === data.sku.toLowerCase()
    );
  });
  if (duplicate) return "Không hợp lệ: SKU đã tồn tại.";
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
  card.dataset.sku = String(data.sku);
  card.dataset.stock = String(data.stock);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.sku +
    " · Tồn: " +
    data.stock +
    (data.stock < 3 ? " · Cần nhập thêm" : " · Đủ hàng");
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
  skuInput.value = data.sku;
  stockInput.value = data.stock;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  skuInput.value = "";
  stockInput.value = "0";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const units = records.reduce(function (sum, item) {
    return sum + item.stock;
  }, 0);
  const low = records.filter(function (item) {
    return item.stock < 3;
  }).length;
  summary.textContent = "Tổng tồn: " + units + " · Mã cần nhập: " + low;
}
