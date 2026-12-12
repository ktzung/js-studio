// Bài toán: Giáo viên cần thêm câu hỏi, đổi loại trả lời và kiểm tra câu bắt buộc trước khi phát phiếu khảo sát.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const kindInput = document.getElementById("entry-kind");
const requiredInput = document.getElementById("entry-required");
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
    kind: kindInput.value.trim(),
    required: requiredInput.value.trim(),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    kind: card.dataset.kind,
    required: card.dataset.required,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: nội dung câu hỏi không được để trống.";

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
    const preview = document.createElement("div");
    preview.className = "survey-preview";
    const feedback = document.createElement("p");
    feedback.className = "record-feedback";
    feedback.setAttribute("role", "status");
    card.append(preview, feedback);
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "validate", "Kiểm tra trả lời thử");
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
  card.dataset.kind = String(data.kind);
  card.dataset.required = String(data.required);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    data.kind + (data.required === "yes" ? " · Bắt buộc" : " · Không bắt buộc");
  const preview = card.querySelector(".survey-preview");
  preview.replaceChildren();
  const label = document.createElement("label");
  label.textContent = data.name;
  const control = document.createElement(
    data.kind === "rating" ? "select" : "input",
  );
  control.id = "survey-answer-" + card.dataset.recordId;
  control.className = "survey-control";
  control.required = data.required === "yes";
  label.htmlFor = control.id;
  if (data.kind === "rating") {
    ["", "1", "2", "3", "4", "5"].forEach(function (value) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value || "Chọn điểm";
      control.append(option);
    });
  } else control.type = "text";
  preview.append(label, control);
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
  if (button.dataset.action === "validate") {
    const control = card.querySelector(".survey-control");
    card.querySelector(".record-feedback").textContent = control.checkValidity()
      ? "Đã đáp ứng yêu cầu"
      : "Thiếu dữ liệu bắt buộc";
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  kindInput.value = data.kind;
  requiredInput.value = data.required;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  kindInput.value = "text";
  requiredInput.value = "yes";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  summary.textContent =
    "Câu khảo sát: " +
    records.length +
    " · Bắt buộc: " +
    records.filter(function (item) {
      return item.required === "yes";
    }).length;
}
