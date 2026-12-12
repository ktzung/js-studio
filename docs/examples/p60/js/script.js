// Bài toán: Kho sản phẩm dùng REST nhưng tải dữ liệu có thể gặp lỗi; giao diện phải giữ lần đọc thành công trước, báo lỗi rõ và không để nút mắc kẹt ở loading.
// REST được mô phỏng trong Studio và mock-api.js khi tải xuống, không phải backend thật.

// STEP 1: SELECT — nhập liệu, trạng thái tải và vùng render.
const nameInput = document.getElementById("entry-name");
const priceInput = document.getElementById("entry-price");
const stockInput = document.getElementById("entry-stock");
const saveButton = document.getElementById("save");
const cancelButton = document.getElementById("cancel");
const reloadButton = document.getElementById("reload");
const list = document.getElementById("list");
const summary = document.getElementById("summary");
const message = document.getElementById("message");
const failureMode = document.getElementById("failure-mode");
const ENDPOINT = "/products";
let records = [];
let editingId = null;
let loading = false;

// STEP 2: LISTEN — async handler vẫn được truyền bằng tham chiếu.
saveButton.addEventListener("click", saveRecord);
cancelButton.addEventListener("click", resetEditor);
reloadButton.addEventListener("click", loadRecords);
list.addEventListener("click", handleRecordAction);
loadRecords();

// STEP 3: HANDLE — đợi HTTP thành công rồi mới đổi nguồn dữ liệu đang hiển thị.
function readInput() {
  return {
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    stock: Number(stockInput.value),
  };
}
function validate(data) {
  if (!data.name) return "Không hợp lệ: tên không được trống.";
  if (!Number.isFinite(data.price) || data.price <= 0)
    return "Không hợp lệ: price phải lớn hơn 0.";
  if (!Number.isFinite(data.stock) || data.stock < 0)
    return "Không hợp lệ: stock không được âm.";
  if (!Number.isInteger(data.stock))
    return "Không hợp lệ: tồn kho phải nguyên.";
  return "";
}
function setLoading(value) {
  loading = value;
  saveButton.disabled = value;
  reloadButton.disabled = value;
  cancelButton.disabled = value;
  nameInput.disabled = value;
  priceInput.disabled = value;
  stockInput.disabled = value;
}
async function request(path, method, data) {
  const options = {
    method: method || "GET",
    headers: { "Content-Type": "application/json" },
  };
  if (data !== undefined) options.body = JSON.stringify(data);
  const response = await fetch(path, options);
  if (!response.ok) throw new Error("HTTP " + response.status);
  if (response.status === 204) return null;
  return await response.json();
}
function normalize(item) {
  if (!item || item.id === undefined || item.id === null)
    throw new Error("Phản hồi thiếu ID");
  return Object.assign({}, item, { id: String(item.id) });
}
async function loadRecords() {
  if (loading) return;
  setLoading(true);
  message.textContent = "Đang tải dữ liệu mô phỏng…";
  try {
    const path =
      ENDPOINT +
      (failureMode.value === "network"
        ? "?fail=1"
        : failureMode.value === "server"
          ? "?status=500"
          : "");
    const data = await request(path, "GET");
    if (!Array.isArray(data)) throw new Error("Phản hồi phải là danh sách");
    records = data.map(normalize);
    resetEditor();
    render();
    message.textContent = "Đã đọc dữ liệu: " + records.length + " bản ghi.";
  } catch (error) {
    message.textContent =
      "Lỗi: " + error.message + " · Giữ dữ liệu lần thành công trước.";
  } finally {
    setLoading(false);
  }
}
async function saveRecord() {
  if (loading) return;
  const data = readInput();
  const error = validate(data);
  if (error) {
    message.textContent = error;
    return;
  }
  setLoading(true);
  message.textContent = "Đang lưu qua API mô phỏng…";
  try {
    const idToUpdate = editingId;
    if (idToUpdate) {
      const saved = normalize(
        await request(
          ENDPOINT + "/" + encodeURIComponent(idToUpdate),
          "PATCH",
          data,
        ),
      );
      records = records.map(function (item) {
        return item.id === idToUpdate ? saved : item;
      });
    } else {
      const saved = normalize(await request(ENDPOINT, "POST", data));
      records.push(saved);
    }
    resetEditor();
    render();
    message.textContent = "Đã lưu qua API mô phỏng.";
  } catch (error) {
    message.textContent = "Lỗi: " + error.message;
  } finally {
    setLoading(false);
  }
}
function render() {
  list.replaceChildren();
  records.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "record card";
    card.dataset.recordId = item.id;
    const heading = document.createElement("h3");
    heading.className = "record-title";
    heading.textContent = item.name;
    const detail = document.createElement("p");
    detail.className = "record-detail";
    detail.textContent =
      "Giá: " +
      item.price +
      " · Tồn: " +
      item.stock +
      " · Giá trị: " +
      item.price * item.stock;
    card.append(heading, detail);
    addButton(card, "edit", "Sửa");
    addButton(card, "delete", "Xóa");
    list.append(card);
  });
  const value = records.reduce(function (sum, item) {
    return sum + item.price * item.stock;
  }, 0);
  summary.textContent =
    "Sản phẩm: " + records.length + " · Giá trị tồn: " + value;
}
function addButton(card, action, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.textContent = label;
  card.append(button);
}
async function handleRecordAction(event) {
  if (loading) return;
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
    setLoading(true);
    message.textContent = "Đang xóa qua API mô phỏng…";
    try {
      await request(ENDPOINT + "/" + encodeURIComponent(id), "DELETE");
      records = records.filter(function (record) {
        return record.id !== id;
      });
      if (editingId === id) resetEditor();
      render();
      message.textContent = "Đã xóa đúng ID qua API.";
    } catch (error) {
      message.textContent = "Lỗi: " + error.message;
    } finally {
      setLoading(false);
    }
  }
}
function beginEdit(item) {
  editingId = item.id;
  nameInput.value = item.name;
  priceInput.value = item.price;
  stockInput.value = item.stock;
  saveButton.textContent = "Lưu thay đổi";
  nameInput.focus();
}
function resetEditor() {
  editingId = null;
  nameInput.value = "";
  priceInput.value = "0";
  stockInput.value = "0";
  saveButton.textContent = "Thêm";
}
