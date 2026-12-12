// Bài toán: Danh sách việc cần lọc Đã xong/Chưa xong; dữ liệu phải giữ được ngay cả khi card tạm không tồn tại trong DOM.

// STEP 1: SELECT — DOM là nơi hiển thị; records mới là dữ liệu nguồn.
const nameInput = document.getElementById("entry-name");
const priorityInput = document.getElementById("entry-priority");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const summary = document.getElementById("summary");
const message = document.getElementById("message");
const statusFilter = document.getElementById("status-filter");
let records = [];
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — handler nhận sự kiện; không gọi ngay khi đăng ký.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);
statusFilter.addEventListener("change", render);
render();

// STEP 3: HANDLE — CRUD trên array/object rồi render lại theo ID ổn định.
function readInput() {
  return { name: nameInput.value.trim(), priority: priorityInput.value.trim() };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: nội dung chính không được trống.";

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
    records.push(Object.assign({ id: String(nextId++), done: false }, data));
  }
  resetEditor();
  render();
  message.textContent = "Đã lưu đúng bản ghi trong mảng.";
}
function render() {
  list.replaceChildren();
  const visible = records.filter(function (item) {
    return (
      statusFilter.value === "all" ||
      (statusFilter.value === "done" ? item.done : !item.done)
    );
  });
  visible.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "record card";
    card.dataset.recordId = item.id;
    const heading = document.createElement("h3");
    heading.className = "record-title";
    heading.textContent = item.name;
    const detail = document.createElement("p");
    detail.className = "record-detail";
    detail.textContent =
      item.priority + (item.done ? " · Đã xong" : " · Chưa xong");
    card.append(heading, detail);
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(
      card,
      "toggle",
      item.done ? "Đánh dấu chưa xong" : "Đánh dấu hoàn thành",
    );
    card.classList.toggle("done", item.done);
    list.append(card);
  });
  summary.textContent =
    "Đang xem: " +
    visible.length +
    "/" +
    records.length +
    " · Đã xong: " +
    records.filter(function (item) {
      return item.done;
    }).length;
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
    message.textContent = "Đã xóa đúng ID khỏi mảng.";
    return;
  }
  if (button.dataset.action === "toggle") {
    item.done = !item.done;
    render();
  }
}
function beginEdit(item) {
  editingId = item.id;
  nameInput.value = item.name;
  priorityInput.value = item.priority;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  priorityInput.value = "normal";
  saveButton.textContent = "Thêm";
}
