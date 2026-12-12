// Bài toán: Sinh viên muốn giới thiệu dự án và kỹ năng; khi một dự án bị xóa, kỹ năng chỉ xuất hiện ở dự án đó cũng phải được bỏ khỏi phần tổng hợp.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const technologiesInput = document.getElementById("entry-technologies");
const urlInput = document.getElementById("entry-url");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const skillsOutput = document.getElementById("skills");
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
    technologies: technologiesInput.value.trim(),
    url: urlInput.value.trim(),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    technologies: card.dataset.technologies,
    url: card.dataset.url,
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên dự án không được để trống.";
  if (
    !data.technologies.split(",").some(function (item) {
      return item.trim();
    })
  )
    return "Không hợp lệ: cần công nghệ.";
  try {
    if (!["http:", "https:"].includes(new URL(data.url).protocol))
      return "Không hợp lệ: chỉ nhận HTTP(S).";
  } catch (error) {
    return "Không hợp lệ: URL dự án.";
  }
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
    const link = document.createElement("a");
    link.className = "project-link";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(link);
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
  card.dataset.technologies = String(data.technologies);
  card.dataset.url = String(data.url);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    "Công nghệ: " + data.technologies;
  const link = card.querySelector(".project-link");
  link.href = data.url;
  link.textContent = "Xem dự án " + data.name;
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
  technologiesInput.value = data.technologies;
  urlInput.value = data.url;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  technologiesInput.value = "";
  urlInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const skills = new Set();
  records.forEach(function (item) {
    item.technologies.split(",").forEach(function (skill) {
      if (skill.trim()) skills.add(skill.trim());
    });
  });
  skillsOutput.textContent = "Kỹ năng: " + Array.from(skills).sort().join(", ");
  summary.textContent =
    "Dự án: " + records.length + " · Kỹ năng duy nhất: " + skills.size;
}
