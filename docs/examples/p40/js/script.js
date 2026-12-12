// Bài toán: Sinh viên lập lịch tự học; hai buổi cùng ngày không được chồng thời gian, nhưng một buổi có thể bắt đầu đúng lúc buổi trước kết thúc.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const dayInput = document.getElementById("entry-day");
const startInput = document.getElementById("entry-start");
const endInput = document.getElementById("entry-end");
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
    day: dayInput.value.trim(),
    start: startInput.value.trim(),
    end: endInput.value.trim(),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    day: card.dataset.day,
    start: card.dataset.start,
    end: card.dataset.end,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên buổi học không được để trống.";
  if (!data.start || !data.end || data.start >= data.end)
    return "Không hợp lệ: giờ kết thúc phải sau giờ bắt đầu.";
  const overlap = Array.from(list.children).some(function (card) {
    const old = readCard(card);
    return (
      card.dataset.recordId !== editingId &&
      old.day === data.day &&
      data.start < old.end &&
      data.end > old.start
    );
  });
  if (overlap) return "Không hợp lệ: lịch bị trùng giờ.";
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
  card.dataset.day = String(data.day);
  card.dataset.start = String(data.start);
  card.dataset.end = String(data.end);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    "Thứ " + data.day + " · " + data.start + "–" + data.end;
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
  dayInput.value = data.day;
  startInput.value = data.start;
  endInput.value = data.end;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  dayInput.value = "2";
  startInput.value = "";
  endInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const sorted = Array.from(list.children).sort(function (a, b) {
    const x = readCard(a),
      y = readCard(b);
    return (x.day + x.start).localeCompare(y.day + y.start);
  });
  sorted.forEach(function (card) {
    list.append(card);
  });
  summary.textContent =
    "Số buổi: " +
    records.length +
    (sorted.length ? " · Sớm nhất: " + readCard(sorted[0]).start : "");
}
