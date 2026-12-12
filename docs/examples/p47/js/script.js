// Bài toán: Nhóm học tập tự soạn quiz; mỗi câu có bốn lựa chọn không rỗng và chỉ số đáp án đúng, thay đáp án phải thay hành vi chấm của đúng câu.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const optionsInput = document.getElementById("entry-options");
const correctInput = document.getElementById("entry-correct");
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
    options: optionsInput.value.trim(),
    correct: Number(correctInput.value),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    options: card.dataset.options,
    correct: Number(card.dataset.correct),
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: câu hỏi không được để trống.";
  const choices = data.options.split("|").map(function (item) {
    return item.trim();
  });
  if (
    choices.length !== 4 ||
    choices.some(function (item) {
      return !item;
    }) ||
    new Set(choices).size !== 4
  )
    return "Không hợp lệ: cần bốn lựa chọn khác nhau, không rỗng.";
  if (!Number.isInteger(data.correct) || data.correct < 1 || data.correct > 4)
    return "Không hợp lệ: vị trí đúng từ 1 đến 4.";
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
    const choices = document.createElement("div");
    choices.className = "quiz-options";
    const feedback = document.createElement("p");
    feedback.className = "record-feedback";
    feedback.setAttribute("role", "status");
    card.append(choices, feedback);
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
  card.dataset.options = String(data.options);
  card.dataset.correct = String(data.correct);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    "Bốn lựa chọn · Hãy chọn để thử chấm";
  const area = card.querySelector(".quiz-options");
  area.replaceChildren();
  data.options.split("|").forEach(function (text, index) {
    const choice = document.createElement("button");
    choice.type = "button";
    choice.dataset.action = "answer";
    choice.dataset.choice = String(index + 1);
    choice.textContent = text.trim();
    area.append(choice);
  });
  card.querySelector(".record-feedback").textContent = "";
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
  if (button.dataset.action === "answer") {
    card.querySelector(".record-feedback").textContent =
      Number(button.dataset.choice) === Number(card.dataset.correct)
        ? "Chính xác"
        : "Chưa đúng";
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  optionsInput.value = data.options;
  correctInput.value = data.correct;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  optionsInput.value = "";
  correctInput.value = "1";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent = "Số câu hỏi: " + records.length;
}
