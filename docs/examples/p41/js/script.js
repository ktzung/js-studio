// Bài toán: Một môn có bốn bài và môn khác có hai bài; tiến độ chung phải dựa trên tổng số bài, không lấy trung bình tùy ý các phần trăm môn.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const doneInput = document.getElementById("entry-done");
const totalInput = document.getElementById("entry-total");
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
    done: Number(doneInput.value),
    total: Number(totalInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    done: Number(card.dataset.done),
    total: Number(card.dataset.total),
  };
}
function validate(data) {
  if (!data.name)
    return "Không hợp lệ: tên môn / khóa học không được để trống.";
  if (!Number.isFinite(data.total) || data.total <= 0)
    return "Không hợp lệ: total phải lớn hơn 0.";
  if (!Number.isFinite(data.done) || data.done < 0)
    return "Không hợp lệ: done không được âm.";
  if (
    !Number.isInteger(data.done) ||
    !Number.isInteger(data.total) ||
    data.done > data.total
  )
    return "Không hợp lệ: số bài nguyên và đã xong không vượt tổng.";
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
  card.dataset.done = String(data.done);
  card.dataset.total = String(data.total);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.done +
    "/" +
    data.total +
    " bài · " +
    Math.round((data.done / data.total) * 100) +
    "%";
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
  doneInput.value = data.done;
  totalInput.value = data.total;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  doneInput.value = "0";
  totalInput.value = "1";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const done = records.reduce(function (sum, item) {
    return sum + item.done;
  }, 0);
  const total = records.reduce(function (sum, item) {
    return sum + item.total;
  }, 0);
  summary.textContent =
    "Chung: " +
    done +
    "/" +
    total +
    " bài · " +
    (total ? Math.round((done / total) * 100) : 0) +
    "%";
}
