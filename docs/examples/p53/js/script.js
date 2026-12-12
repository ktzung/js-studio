// Bài toán: Quầy sách cần danh mục có nhóm hàng và giá; khi một giá được sửa, thứ tự giá phải cập nhật và tìm kiếm vẫn chỉ là cách đọc danh mục.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const priceInput = document.getElementById("entry-price");
const categoryInput = document.getElementById("entry-category");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const catalogSearch = document.getElementById("catalog-search");
const priceSort = document.getElementById("price-sort");
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);
catalogSearch.addEventListener("input", refreshSummary);
priceSort.addEventListener("change", refreshSummary);
refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return {
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    category: categoryInput.value.trim(),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    price: Number(card.dataset.price),
    category: card.dataset.category,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên sản phẩm không được để trống.";
  if (!Number.isFinite(data.price) || data.price <= 0)
    return "Không hợp lệ: price phải lớn hơn 0.";
  if (!data.category) return "Không hợp lệ: thiếu nhóm hàng.";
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
  card.dataset.category = String(data.category);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.category + " · Giá: " + data.price;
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
  categoryInput.value = data.category;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  priceInput.value = "0";
  categoryInput.value = "Sách";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const query = catalogSearch.value.trim().toLowerCase();
  Array.from(list.children).forEach(function (card) {
    card.hidden = !card.dataset.name.toLowerCase().includes(query);
  });
  Array.from(list.children)
    .sort(function (a, b) {
      return (
        (Number(a.dataset.price) - Number(b.dataset.price)) *
        (priceSort.value === "asc" ? 1 : -1)
      );
    })
    .forEach(function (card) {
      list.append(card);
    });
  const count = records.filter(function (item) {
    return item.name.toLowerCase().includes(query);
  }).length;
  summary.textContent = "Kết quả: " + count + "/" + records.length;
}
