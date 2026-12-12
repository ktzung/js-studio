// Bài toán: Nhóm học cần kho liên kết có tag; một URL nguy hiểm hoặc trùng không được thêm, còn lọc tag không được làm mất bookmark.

// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.
const nameInput = document.getElementById("entry-name");
const urlInput = document.getElementById("entry-url");
const tagsInput = document.getElementById("entry-tags");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const list = document.getElementById("list");
const message = document.getElementById("message");
const summary = document.getElementById("summary");
const tagFilter = document.getElementById("tag-filter");
let editingId = null;
let nextId = 1;

// STEP 2: LISTEN — listener trên list nhận các nút sinh động.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
list.addEventListener("click", handleRecordAction);
tagFilter.addEventListener("input", refreshSummary);
refreshSummary();

// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.
function readInput() {
  return {
    name: nameInput.value.trim(),
    url: urlInput.value.trim(),
    tags: tagsInput.value.trim(),
  };
}
function readCard(card) {
  return {
    name: card.dataset.name,
    url: card.dataset.url,
    tags: card.dataset.tags,
    favorite: card.dataset.favorite === "true",
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên liên kết không được để trống.";
  let parsed;
  try {
    parsed = new URL(data.url);
  } catch (error) {
    return "Không hợp lệ: URL không đọc được.";
  }
  if (!["http:", "https:"].includes(parsed.protocol))
    return "Không hợp lệ: chỉ nhận HTTP(S).";
  if (
    Array.from(list.children).some(function (card) {
      return (
        card.dataset.recordId !== editingId &&
        new URL(card.dataset.url).href === parsed.href
      );
    })
  )
    return "Không hợp lệ: URL đã tồn tại.";
  if (!data.tags) return "Không hợp lệ: cần ít nhất một tag.";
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
    card.dataset.favorite = "false";
    const link = document.createElement("a");
    link.className = "bookmark-link";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(link);
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    addButton(card, "favorite", "Đổi Yêu thích");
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
  card.dataset.url = String(data.url);
  card.dataset.tags = String(data.tags);
  card.querySelector(".record-title").textContent = data.name;
  card.querySelector(".record-detail").textContent =
    "Tag: " +
    data.tags +
    (card.dataset.favorite === "true" ? " · Yêu thích" : "");
  const link = card.querySelector(".bookmark-link");
  link.href = data.url;
  link.textContent = "Mở " + data.name;
  card.classList.toggle("selected", card.dataset.favorite === "true");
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
  if (button.dataset.action === "favorite") {
    card.dataset.favorite = String(card.dataset.favorite !== "true");
    writeCard(card, readCard(card));
    refreshSummary();
  }
}
function beginEdit(card) {
  editingId = card.dataset.recordId;
  const data = readCard(card);
  nameInput.value = data.name;
  urlInput.value = data.url;
  tagsInput.value = data.tags;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  urlInput.value = "";
  tagsInput.value = "";
  saveButton.textContent = "Thêm";
}
function refreshSummary() {
  const records = Array.from(list.children).map(readCard);
  const tag = tagFilter.value.trim().toLowerCase();
  let visible = 0;
  Array.from(list.children).forEach(function (card) {
    const tags = card.dataset.tags
      .toLowerCase()
      .split(",")
      .map(function (item) {
        return item.trim();
      });
    card.hidden = tag !== "" && !tags.includes(tag);
    if (!card.hidden) visible++;
  });
  summary.textContent =
    "Đang xem: " +
    visible +
    "/" +
    records.length +
    " · Yêu thích: " +
    records.filter(function (item) {
      return item.favorite;
    }).length;
}
