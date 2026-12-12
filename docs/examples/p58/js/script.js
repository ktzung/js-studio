// Bài toán: Người học cần ghi chú còn sau lần tải lại; dữ liệu lưu hỏng phải được báo mà không âm thầm ghi đè ngay.

// STEP 1: SELECT — DOM là nơi hiển thị; records mới là dữ liệu nguồn.
const nameInput = document.getElementById("entry-name");
const bodyInput = document.getElementById("entry-body");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const summary = document.getElementById("summary");
const message = document.getElementById("message");
const reloadButton = document.getElementById("reload");
const resetButton = document.getElementById("reset-storage");
const STORAGE_KEY = "js-studio:p58:notes";
let records = [];
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — handler nhận sự kiện; không gọi ngay khi đăng ký.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);
reloadButton.addEventListener("click", loadRecords);
resetButton.addEventListener("click", clearLessonStorage);
loadRecords();

// STEP 3: HANDLE — CRUD trên array/object rồi render lại theo ID ổn định.
function readInput() {
  return { name: nameInput.value.trim(), body: bodyInput.value.trim() };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: nội dung chính không được trống.";
  if (!data.body) return "Không hợp lệ: nội dung ghi chú không được trống.";
  return "";
}
function saveRecord() {
  const data = readInput();
  const error = validate(data);
  if (error) {
    message.textContent = error;
    return;
  }
  if (editingId) {
    records = records.map(function (item) {
      return item.id === editingId ? Object.assign({}, item, data) : item;
    });
  } else {
    records.push(Object.assign({ id: String(nextId++) }, data));
  }
  resetEditor();
  render();
  message.textContent = persist()
    ? "Đã lưu ghi chú vào LocalStorage."
    : "Không lưu bền được; dữ liệu hiện chỉ còn trong bộ nhớ.";
}
function render() {
  list.replaceChildren();
  const visible = records;
  visible.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "record card";
    card.dataset.recordId = item.id;
    const heading = document.createElement("h3");
    heading.className = "record-title";
    heading.textContent = item.name;
    const detail = document.createElement("p");
    detail.className = "record-detail";
    detail.textContent = item.body;
    card.append(heading, detail);
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");

    list.append(card);
  });
  summary.textContent = "Ghi chú đã nạp: " + records.length;
}
function addButton(card, action, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.textContent = label;
  card.append(button);
}
function handleRecordAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button || !list.contains(button)) return;
  const id = button.closest(".record").dataset.recordId;
  const item = records.find(function (record) {
    return record.id === id;
  });
  if (!item) return;
  if (button.dataset.action === "edit") {
    beginEdit(item);
    return;
  }
  if (button.dataset.action === "delete") {
    records = records.filter(function (record) {
      return record.id !== id;
    });
    if (editingId === id) resetEditor();
    render();
    message.textContent = persist()
      ? "Đã xóa khỏi LocalStorage."
      : "Đã xóa trong bộ nhớ nhưng lưu bền thất bại.";
    return;
  }
}
function beginEdit(item) {
  editingId = item.id;
  nameInput.value = item.name;
  bodyInput.value = item.body;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  bodyInput.value = "";
  saveButton.textContent = "Thêm";
}
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch (error) {
    console.error("Không lưu được ghi chú", error.message);
    return false;
  }
}
function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw === null ? [] : JSON.parse(raw);
    if (
      !Array.isArray(parsed) ||
      !parsed.every(function (item) {
        return (
          item &&
          typeof item.id === "string" &&
          /^\d+$/.test(item.id) &&
          typeof item.name === "string" &&
          item.name.trim() &&
          typeof item.body === "string" &&
          item.body.trim()
        );
      })
    )
      throw new Error("Sai cấu trúc ghi chú");
    records = parsed;
    nextId =
      records.reduce(function (max, item) {
        return Math.max(max, Number(item.id));
      }, 0) + 1;
    resetEditor();
    render();
    message.textContent = "Đã đọc bộ nhớ: " + records.length + " ghi chú.";
  } catch (error) {
    records = [];
    nextId = 1;
    resetEditor();
    render();
    message.textContent = "Không đọc được dữ liệu lưu; chưa ghi đè dữ liệu cũ.";
  }
}
function clearLessonStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    records = [];
    nextId = 1;
    resetEditor();
    render();
    message.textContent = "Đã xóa riêng dữ liệu bài ghi chú.";
  } catch (error) {
    message.textContent = "Không thể xóa bộ nhớ bài này.";
  }
}
