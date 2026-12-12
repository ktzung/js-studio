// Bài toán: Người lập thực đơn muốn đọc riêng bữa sáng hoặc trưa, nhưng đổi bộ lọc không được xóa các món thuộc bữa khác.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const mealInput = document.getElementById("entry-meal");
const caloriesInput = document.getElementById("entry-calories");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const mealFilter = document.getElementById("meal-filter");
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);
mealFilter.addEventListener("change", refreshSummary);
refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return {
    name: nameInput.value.trim(),
    meal: mealInput.value.trim(),
    calories: Number(caloriesInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    meal: card.dataset.meal,
    calories: Number(card.dataset.calories),
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên món không được để trống.";
  if (!Number.isFinite(data.calories) || data.calories <= 0)
    return "Không hợp lệ: calories phải lớn hơn 0.";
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
  card.dataset.meal = String(data.meal);
  card.dataset.calories = String(data.calories);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.meal + " · " + data.calories + " kcal";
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
  mealInput.value = data.meal;
  caloriesInput.value = data.calories;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  mealInput.value = "breakfast";
  caloriesInput.value = "0";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  Array.from(list.children).forEach(function (card) {
    card.hidden =
      mealFilter.value !== "all" && card.dataset.meal !== mealFilter.value;
  });
  const visible = records.filter(function (item) {
    return mealFilter.value === "all" || item.meal === mealFilter.value;
  });
  const calories = visible.reduce(function (sum, item) {
    return sum + item.calories;
  }, 0);
  summary.textContent =
    "Đang xem: " + visible.length + " món · Kcal: " + calories;
}
