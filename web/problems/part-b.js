// Problem First · các bài logic, thành phần giao diện và dữ liệu 33–60.
// Factory chỉ dùng lúc dựng học liệu; mỗi thuộc tính js là mã Vanilla JS tự đủ.
const field = (key, label, type = "text", value = "", options) => ({
  key,
  label,
  type,
  value,
  options,
});
const input = (key, value) => ({
  type: "input",
  selector: "#entry-" + key,
  value: String(value),
});
const click = (selector) => ({ type: "click", selector });
const change = (selector, value) => ({
  type: "change",
  selector,
  value: String(value),
});
const wait = (ms = 300) => ({ type: "wait", ms });
const row = (id) => '#list [data-record-id="' + id + '"]';
const check = (question, correct, a, b, c, explanation) => ({
  question,
  options: [correct, a, b, c],
  answer: 0,
  explanation,
});
const rubric = [
  {
    criterion: "STEP 1 — SELECT",
    points: 20,
    mode: "teacher",
    detail:
      "Đúng các phần tử đầu vào, vùng danh sách và vùng phản hồi; giải thích phạm vi truy vấn.",
  },
  {
    criterion: "STEP 2 — LISTEN",
    points: 20,
    mode: "teacher",
    detail:
      "Truyền tham chiếu handler và giải thích cách xử lý phần tử tạo động.",
  },
  {
    criterion: "STEP 3 — HANDLE / CRUD",
    points: 40,
    mode: "auto",
    detail:
      "Kiểm tra hành vi tạo, đọc, sửa và xóa đúng bản ghi theo các ca chạy thực.",
  },
  {
    criterion: "Kiểm tra dữ liệu",
    points: 10,
    mode: "auto",
    detail:
      "Từ chối dữ liệu rỗng và các trường hợp biên được kiểm tra trong bài.",
  },
  {
    criterion: "Tổ chức và khả năng đọc",
    points: 10,
    mode: "teacher",
    detail:
      "Tên rõ, cấu trúc ba bước và chú thích giải thích được quyết định nghiệp vụ.",
  },
];
function controls(fields) {
  return fields
    .map((f) =>
      f.options
        ? `  <label for="entry-${f.key}">${f.label}</label>\n  <select id="entry-${f.key}">${f.options.map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}</select>`
        : `  <label for="entry-${f.key}">${f.label}</label>\n  <${f.type === "textarea" ? "textarea" : "input"} id="entry-${f.key}"${f.type === "textarea" ? "" : ` type="${f.type}" value="${f.value}"`}>${f.type === "textarea" ? "</textarea>" : ""}`,
    )
    .join("\n");
}
function values(fields, data) {
  return fields.map((f) => input(f.key, data[f.key]));
}
function domProblem(c) {
  const id = "p" + c.number,
    titleKey = c.fields[0].key;
  const declarations = c.fields
    .map(
      (f) => `const ${f.key}Input = document.getElementById("entry-${f.key}");`,
    )
    .join("\n");
  const getInput = c.fields
    .map(
      (f) =>
        `${f.key}: ${f.type === "number" ? `Number(${f.key}Input.value)` : `${f.key}Input.value.trim()`}`,
    )
    .join(", ");
  const getData = c.fields
    .map(
      (f) =>
        `${f.key}: ${f.type === "number" ? `Number(card.dataset.${f.key})` : `card.dataset.${f.key}`}`,
    )
    .join(", ");
  const assignments = c.fields
    .map((f) => `  card.dataset.${f.key} = String(data.${f.key});`)
    .join("\n");
  const fill = c.fields
    .map((f) => `  ${f.key}Input.value = data.${f.key};`)
    .join("\n");
  const reset = c.fields
    .map((f) => `  ${f.key}Input.value = ${JSON.stringify(String(f.value))};`)
    .join("\n");
  const customButtons = (c.customButtons || [])
    .map(([action, label]) => `  addButton(card, "${action}", "${label}");`)
    .join("\n");
  const js = `// Bài toán: ${c.realWorldProblem}\n\n// STEP 1: SELECT — lấy đúng đầu vào, danh sách và phản hồi.\n${declarations}\nconst saveButton = document.getElementById("save");\nconst cancelButton = document.getElementById("cancel");\nconst list = document.getElementById("list");\nconst message = document.getElementById("message");\nconst summary = document.getElementById("summary");\n${c.extraSelect || ""}\nlet editingId = null;\nlet nextId = 1;\n\n// STEP 2: LISTEN — listener trên list nhận các nút sinh động.\nsaveButton.addEventListener("click", saveRecord);\ncancelButton.addEventListener("click", resetEditor);\nlist.addEventListener("click", handleRecordAction);\n${c.extraListen || ""}\nrefreshSummary();\n\n// STEP 3: HANDLE — kiểm tra trước, thay đúng mục, rồi tính lại phần dẫn xuất.\nfunction readInput() {\n  return {${getInput}};\n}\nfunction readCard(card) {\n  return {${getData}${c.extraData ? ", " + c.extraData : ""}};\n}\nfunction validate(data) {\n  if (!data.${titleKey}) return "Không hợp lệ: ${c.fields[0].label.toLowerCase()} không được để trống.";\n${c.validateCode || ""}\n  return "";\n}\nfunction saveRecord() {\n  const data = readInput();\n  const error = validate(data);\n  if (error) { message.textContent = error; return; }\n  let card = editingId ? Array.from(list.children).find(function(node) { return node.dataset.recordId === editingId; }) : null;\n  if (!card) {\n    card = document.createElement("article");\n    card.className = "record card";\n    card.dataset.recordId = String(nextId++);\n    const heading = document.createElement("h3");\n    heading.className = "record-title";\n    const detail = document.createElement("p");\n    detail.className = "record-detail";\n    card.append(heading, detail);\n${c.createCode || ""}\n    addButton(card, "edit", "Sửa");\n    addButton(card, "delete", "Xóa");\n${customButtons}\n    list.append(card);\n  }\n  writeCard(card, data);\n  resetEditor();\n  message.textContent = "Đã lưu đúng mục.";\n  refreshSummary();\n}\nfunction addButton(card, action, label) {\n  const button = document.createElement("button");\n  button.type = "button";\n  button.dataset.action = action;\n  button.textContent = label;\n  card.append(button);\n}\nfunction writeCard(card, data) {\n${assignments}\n  card.querySelector(".record-title").textContent = data.${titleKey};\n  card.querySelector(".record-detail").textContent = ${c.detailCode};\n${c.writeCode || ""}\n}\nfunction handleRecordAction(event) {\n  const button = event.target.closest("button[data-action]");\n  if (!button || !list.contains(button)) return;\n  const card = button.closest(".record");\n  if (button.dataset.action === "edit") { beginEdit(card); return; }\n  if (button.dataset.action === "delete") {\n    if (editingId === card.dataset.recordId) resetEditor();\n    card.remove();\n    message.textContent = "Đã xóa đúng mục.";\n    refreshSummary();\n    return;\n  }\n${c.actionCode || ""}\n}\nfunction beginEdit(card) {\n  editingId = card.dataset.recordId;\n  const data = readCard(card);\n${fill}\n  saveButton.textContent = "Lưu thay đổi";\n  ${titleKey}Input.focus();\n}\nfunction resetEditor() {\n  editingId = null;\n${reset}\n  saveButton.textContent = "Thêm";\n}\nfunction refreshSummary() {\n  const records = Array.from(list.children).map(readCard);\n${c.summaryCode}\n}\n${c.extraFunctions || ""}`;
  const testCases = [
    {
      name: "VALIDATION: từ chối nội dung chỉ có khoảng trắng",
      step: 3,
      category: "validation",
      actions: [input(titleKey, "   "), click("#save")],
      expect: [
        { selector: "#list .record", count: 0 },
        { selector: "#message", includes: "Không hợp lệ" },
      ],
    },
    {
      name: "CREATE/READ: tạo mục thứ nhất đúng dữ liệu",
      step: 3,
      category: "crud",
      actions: [...values(c.fields, c.first), click("#save")],
      expect: [
        { selector: "#list .record", count: 1 },
        {
          selector: row(1) + " .record-title",
          text: String(c.first[titleKey]),
        },
        ...(c.firstExpect || []),
      ],
    },
    {
      name: "CREATE/READ: thêm mục thứ hai mà giữ mục cũ",
      step: 3,
      category: "crud",
      actions: [...values(c.fields, c.second), click("#save")],
      expect: [
        { selector: "#list .record", count: 2 },
        {
          selector: row(1) + " .record-title",
          text: String(c.first[titleKey]),
        },
        {
          selector: row(2) + " .record-title",
          text: String(c.second[titleKey]),
        },
        ...(c.secondExpect || []),
      ],
    },
    ...(c.beforeEdit || []),
    {
      name: "UPDATE: sửa đúng mục thứ hai, giữ nguyên mục thứ nhất",
      step: 3,
      category: "crud",
      actions: [
        click(row(2) + ' [data-action="edit"]'),
        ...values(c.fields, c.edited),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        {
          selector: row(1) + " .record-title",
          text: String(c.first[titleKey]),
        },
        {
          selector: row(2) + " .record-title",
          text: String(c.edited[titleKey]),
        },
        ...(c.editedExpect || []),
      ],
    },
    ...(c.domainTests || []),
    {
      name: "DELETE: xóa đúng mục thứ nhất, giữ dữ liệu mục thứ hai",
      step: 3,
      category: "crud",
      actions: [click(row(1) + ' [data-action="delete"]')],
      expect: [
        { selector: row(1), count: 0 },
        { selector: "#list .record", count: 1 },
        {
          selector: row(2) + " .record-title",
          text: String(c.edited[titleKey]),
        },
        ...(c.deletedExpect || []),
      ],
    },
    ...(c.afterDelete || []),
  ];
  return {
    id,
    number: c.number,
    slug: c.slug,
    title: c.title,
    level: c.number <= 44 ? 3 : 4,
    description: c.description,
    estimatedTime: c.time || 40,
    prerequisites: c.prerequisites || ["p21", "p25"],
    realWorldProblem: c.realWorldProblem,
    learningOutcomes: [
      "Tạo, đọc, sửa và xóa đúng bản ghi trong " + c.title.toLowerCase() + ".",
      c.outcome,
      "Kiểm tra dữ liệu trước khi cập nhật và giải thích luồng SELECT → LISTEN → HANDLE.",
    ],
    crudType: "dom",
    crudOperations: [
      {
        operation: "CREATE",
        action:
          "Nhập " +
          c.fields.map((f) => f.label.toLowerCase()).join(", ") +
          " rồi bấm Thêm.",
        input: "Các trường của biểu mẫu, đã trim và chuyển số khi cần.",
        result: "Một article.record mới với ID ổn định.",
        element: "#save",
        event: "click",
        handler: "saveRecord",
        test: "Tạo hai mục và kiểm tra cả hai vẫn có mặt.",
      },
      {
        operation: "READ",
        action: "Đọc nội dung của mục và phần tổng hợp.",
        input: "Các dataset trên những article.record đang tồn tại.",
        result: c.readResult,
        element: "#list, #summary",
        event: "click",
        handler: "refreshSummary",
        test: "Kiểm tra nội dung mục và kết quả nghiệp vụ riêng.",
      },
      {
        operation: "UPDATE",
        action: "Bấm Sửa trên đúng mục rồi lưu lại dữ liệu mới.",
        input: "Record ID và các giá trị sửa.",
        result: "Chỉ bản ghi có ID đang sửa thay đổi.",
        element: '#list [data-action="edit"], #save',
        event: "click",
        handler: "beginEdit / saveRecord",
        test: "Sửa mục thứ hai, giữ nguyên mục thứ nhất.",
      },
      {
        operation: "DELETE",
        action: "Bấm Xóa trên mục cần bỏ.",
        input: "Record ID từ nút nằm trong card.",
        result: "Xóa đúng card, cập nhật dữ liệu dẫn xuất.",
        element: '#list [data-action="delete"]',
        event: "click",
        handler: "handleRecordAction",
        test: "Xóa mục thứ nhất và giữ mục thứ hai.",
      },
    ],
    domConcepts: [
      "getElementById",
      "createElement",
      "dataset",
      "textContent",
      "closest",
      "remove",
    ],
    languageConcepts: [
      "function",
      "object",
      "Number",
      "condition",
      ...(c.languageConcepts || []),
    ],
    foundationIds: c.foundationIds || [
      "f-dom",
      "f-render",
      "f-events",
      "f-numbers",
    ],
    uiElements: [
      ...c.fields.map((f) => ({
        id: "entry-" + f.key,
        tag: f.options
          ? "select"
          : f.type === "textarea"
            ? "textarea"
            : "input",
        role: f.label,
        description: "Đầu vào " + f.label.toLowerCase() + "; đọc bằng value.",
      })),
      {
        id: "save",
        tag: "button",
        role: "Tạo hoặc lưu thay đổi",
        description: "Cùng một handler quyết định nhánh dựa vào editingId.",
      },
      {
        id: "list",
        tag: "section",
        role: "Vùng đọc các bản ghi",
        description:
          "Các article có data-record-id ổn định, chứa nút sửa/xóa riêng.",
      },
      {
        id: "summary",
        tag: "output",
        role: "Dữ liệu dẫn xuất",
        description: c.readResult,
      },
    ],
    eventMappings: [
      {
        element: "#save",
        event: "click",
        handler: "saveRecord",
        result: "Kiểm tra dữ liệu, tạo hoặc cập nhật card đúng ID.",
      },
      {
        element: "#cancel",
        event: "click",
        handler: "resetEditor",
        result: "Thoát trạng thái sửa mà không thay dữ liệu.",
      },
      {
        element: "#list",
        event: "click",
        handler: "handleRecordAction",
        result: "Định tuyến Sửa/Xóa hoặc hành động riêng theo nút được bấm.",
      },
      ...(c.eventMappings || []),
    ],
    step1: {
      explanation:
        "Chọn " +
        c.fields.map((f) => "#entry-" + f.key).join(", ") +
        " cùng #save, #list và #summary. Mỗi vùng có vai trò riêng, không lấy dữ liệu nghiệp vụ từ màu CSS.",
      focus: c.fields
        .map((f) => "entry-" + f.key)
        .concat(["save", "list", "summary"]),
    },
    step2: {
      explanation:
        "Đăng ký saveRecord bằng tham chiếu. Listener trên #list dùng closest tìm đúng nút trong card, nên các phần tử được tạo sau cũng được xử lý.",
      focus: ["saveRecord", "handleRecordAction"],
    },
    step3: {
      explanation:
        "Đọc và chuẩn hóa đầu vào, kiểm tra trước khi sửa DOM, giữ editingId để không sửa nhầm mục. " +
        c.handleExplanation +
        " Sau mỗi thao tác gọi refreshSummary để các số liệu không lệch.",
      focus: [
        "function saveRecord",
        "function validate",
        "function refreshSummary",
      ],
    },
    html: `<section class="lesson-app" aria-label="${c.title}">\n  <h2>${c.title}</h2>\n  <div class="editor-fields">\n${controls(c.fields)}\n  </div>\n  <button id="save" type="button">Thêm</button>\n  <button id="cancel" type="button">Hủy sửa</button>\n  <p id="message" role="status" aria-live="polite"></p>\n${c.extraHtml || ""}\n  <output id="summary" aria-live="polite"></output>\n  <section id="list" aria-label="Các bản ghi"></section>\n</section>`,
    css:
      '.record{margin:14px 0;padding:16px;border:1px solid #cad7e7;border-radius:10px;background:white}.record h3{font-size:18px}.record-detail{white-space:pre-line}.record button{font-size:14px}.record [data-action="delete"]{background:#fcebed;color:#8e2634;border-color:#dcacb5}#summary{display:block;margin:12px 0}.editor-fields{display:grid;grid-template-columns:minmax(120px,180px) minmax(0,1fr);gap:8px;align-items:center}.editor-fields label{margin:0}.editor-fields input,.editor-fields select,.editor-fields textarea{width:100%;margin:0}#message{min-height:1.6em}.low,.over-budget{color:#9d2836}.done .record-title{text-decoration:line-through}.record[hidden]{display:none!important}@media(max-width:500px){.editor-fields{grid-template-columns:1fr}}' +
      (c.css || ""),
    js,
    starterCode:
      '// STEP 1: SELECT\nconst saveButton = document.getElementById("save");\n// STEP 2: LISTEN\nsaveButton.addEventListener("click", saveRecord);\n// STEP 3: HANDLE\nfunction saveRecord() {\n  // TODO: đọc đầu vào, kiểm tra và dựng card; chưa hoàn thành CRUD.\n}\n',
    brokenCode: js.replace(
      "writeCard(card, data);\n  resetEditor();",
      'writeCard(card, readInput());\n  card.querySelector(".record-title").textContent = "Nội dung cố định — đang lỗi";\n  resetEditor();',
    ),
    practiceTasks: [
      "Hoàn thiện create/read với đúng " +
        c.fields.map((f) => f.label.toLowerCase()).join(", ") +
        ".",
      "Thêm update theo editingId và delete theo card được bấm.",
      c.practice,
    ],
    challenges: [
      {
        title: c.challengeTitle,
        task: c.challenge,
        criteria: [
          "Đủ CRUD đúng đối tượng và xử lý đầu vào rỗng.",
          c.challengeCriterion,
        ],
      },
    ],
    commonMistakes: [
      {
        step: 1,
        symptom: "Không đọc được " + c.fields[0].label.toLowerCase() + ".",
        cause:
          "ID trong SELECT không khớp HTML hoặc đọc textContent của input.",
        diagnose: "Kiểm tra node và value trước khi bấm lưu.",
        hint: "Đối chiếu #entry-" + titleKey + " trong HTML và biến đầu vào.",
        fix: "Chọn đúng ID rồi đọc value.",
      },
      {
        step: 3,
        symptom: c.mistakeSymptom,
        cause: c.mistakeCause,
        diagnose: c.mistakeDiagnose,
        hint: c.hint,
        fix: c.mistakeFix,
      },
    ],
    checks: [
      check(
        "Vì sao phải kiểm tra dữ liệu trước writeCard?",
        "Để không phá mục cũ bằng dữ liệu chưa hợp lệ",
        "Để tự tạo thêm hai mục",
        "Vì textContent luôn ném lỗi",
        "Để tránh dùng named function",
        "Validation đi trước mutation giúp nhánh từ chối không làm mất dữ liệu đang đúng.",
      ),
      c.domainCheck,
      check(
        "Khi sửa mục thứ hai, điều gì xác định mục cần thay?",
        "ID ổn định đang được lưu trong editingId",
        "Tên mục đầu tiên",
        "Màu của nút Sửa",
        "Số lần render được gọi",
        "EditingId tách danh tính dữ liệu khỏi vị trí và nội dung hiển thị.",
      ),
    ],
    testCases,
    assessmentRubric: rubric,
    checklist: [
      "Từ chối nội dung rỗng.",
      "Tạo và đọc hai mục độc lập.",
      "Sửa/xóa đúng mục, không ảnh hưởng mục còn lại.",
      c.outcome,
    ],
    relatedLessons: c.relatedLessons || ["p21", "p57"],
    glossaryReferences: [
      "getElementById",
      "addEventListener",
      "textContent",
      "createElement",
      "dataset",
      "closest",
      ...(c.glossaryReferences || []),
    ],
    teacherNotes: {
      sequence: [
        "Cho sinh viên trải nghiệm " +
          c.title.toLowerCase() +
          " trước khi đọc mã.",
        "Dự đoán " + c.readResult.toLowerCase() + " sau khi thêm hai mục.",
        "Đối chiếu SELECT, LISTEN rồi mới mở nhánh HANDLE.",
        "Chạy ca cập nhật mục thứ hai và xóa mục thứ nhất.",
      ],
      questions: [
        c.teacherQuestion,
        "Vì sao nhánh từ chối không nên xóa dữ liệu đang sửa?",
      ],
      extension: c.challenge,
    },
    storage: false,
    mockApi: false,
  };
}

export const PROBLEMS = [];
function addDomain(c) {
  PROBLEMS.push(
    domProblem({
      mistakeSymptom: "Kết quả tổng hợp không đổi sau khi sửa hoặc xóa.",
      mistakeCause: "Chỉ thay card mà chưa tính lại số liệu dẫn xuất.",
      mistakeDiagnose:
        "Thử hai mục, sửa mục thứ hai rồi xóa mục thứ nhất và quan sát #summary.",
      hint: "Dữ liệu tổng hợp phải được tính từ các mục còn tồn tại.",
      mistakeFix: "Gọi refreshSummary sau mỗi thay đổi thành công.",
      teacherQuestion:
        "Khi sửa mục thứ hai, kết quả nghiệp vụ nào phải thay đổi và mục nào phải giữ nguyên?",
      ...c,
    }),
  );
}
const validPositive = (keys) =>
  keys
    .map(
      (k) =>
        `  if (!Number.isFinite(data.${k}) || data.${k} <= 0) return "Không hợp lệ: ${k} phải lớn hơn 0.";`,
    )
    .join("\n");
const validNonnegative = (keys) =>
  keys
    .map(
      (k) =>
        `  if (!Number.isFinite(data.${k}) || data.${k} < 0) return "Không hợp lệ: ${k} không được âm.";`,
    )
    .join("\n");
const sumExpect = (text) => [{ selector: "#summary", includes: text }];

addDomain({
  number: 33,
  slug: "mini-cart",
  title: "Giỏ hàng mini",
  description: "Quản lý dòng hàng và tính lại tổng từ đơn giá nhân số lượng.",
  realWorldProblem:
    "Quầy sách cần thêm từng dòng hàng, đổi số cuốn và xóa dòng nhầm mà tổng tiền luôn phản ánh các dòng còn lại.",
  fields: [
    field("name", "Tên sách"),
    field("price", "Đơn giá", "number", 0),
    field("quantity", "Số lượng", "number", 1),
  ],
  first: { name: "Dế Mèn", price: 65000, quantity: 2 },
  second: { name: "Mắt biếc", price: 78000, quantity: 1 },
  edited: { name: "Mắt biếc bản mới", price: 78000, quantity: 3 },
  validateCode:
    validPositive(["price", "quantity"]) +
    '\n  if (!Number.isInteger(data.quantity)) return "Không hợp lệ: số lượng phải nguyên.";',
  detailCode:
    'data.quantity + " cuốn × " + data.price + " = " + data.price * data.quantity',
  summaryCode:
    '  const total = records.reduce(function(sum, item) { return sum + item.price * item.quantity; }, 0);\n  summary.textContent = "Tổng giỏ: " + total;',
  firstExpect: sumExpect("130000"),
  secondExpect: sumExpect("208000"),
  editedExpect: sumExpect("364000"),
  deletedExpect: sumExpect("234000"),
  beforeEdit: [
    {
      name: "LOGIC: từ chối số lượng âm",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Sai"),
        input("price", 10),
        input("quantity", -1),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "Không hợp lệ" },
      ],
    },
  ],
  outcome: "Tính đúng tổng khi đơn giá hoặc số lượng của một dòng thay đổi.",
  readResult: "Tổng giỏ bằng tổng các tích đơn giá × số lượng.",
  handleExplanation:
    "Mỗi card giữ đơn giá và số lượng; phép tính phải chuyển hai giá trị về số.",
  practice:
    "Bổ sung kiểm tra số lượng nguyên dương và tính subtotal từng dòng.",
  challengeTitle: "Giỏ hàng có phí vận chuyển",
  challenge:
    "Thêm phí giao hàng cố định một lần cho toàn giỏ, miễn phí khi giỏ rỗng.",
  challengeCriterion:
    "Phí không bị nhân với số dòng và mất đi khi xóa hết hàng.",
  domainCheck: check(
    "Tổng một dòng có giá 65000 và hai cuốn là gì?",
    "130000",
    "65002",
    "65000",
    "2",
    "Subtotal là phép nhân đơn giá với số lượng, không phải phép cộng chuỗi.",
  ),
});
addDomain({
  number: 34,
  slug: "expense-tracker",
  title: "Quản lý chi tiêu",
  description:
    "Theo dõi các khoản chi và cảnh báo khi tổng vượt ngân sách 100000.",
  realWorldProblem:
    "Một nhóm học tập có ngân sách 100000 cho buổi sinh hoạt; cần sửa khoản chi nhầm và thấy ngay còn tiền hay vượt mức.",
  fields: [
    field("name", "Khoản chi"),
    field("amount", "Số tiền", "number", 0),
    field("category", "Nhóm chi", "text", "Học tập"),
  ],
  first: { name: "In tài liệu", amount: 30000, category: "Học tập" },
  second: { name: "Nước uống", amount: 80000, category: "Sinh hoạt" },
  edited: { name: "Nước uống tiết kiệm", amount: 20000, category: "Sinh hoạt" },
  validateCode:
    validPositive(["amount"]) +
    '\n  if (!data.category) return "Không hợp lệ: thiếu nhóm chi.";',
  detailCode: 'data.category + ": " + data.amount',
  summaryCode:
    '  const total = records.reduce(function(sum, item) { return sum + item.amount; }, 0);\n  summary.textContent = "Đã chi: " + total + (total > 100000 ? " · Vượt ngân sách" : " · Còn: " + (100000 - total));\n  summary.classList.toggle("over-budget", total > 100000);',
  firstExpect: sumExpect("Còn: 70000"),
  secondExpect: sumExpect("Vượt ngân sách"),
  editedExpect: sumExpect("Còn: 50000"),
  deletedExpect: sumExpect("Còn: 80000"),
  beforeEdit: [
    {
      name: "LOGIC: khoản chi âm không làm ngân sách tăng",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Sai"),
        input("amount", -5000),
        input("category", "Khác"),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#summary", includes: "110000" },
      ],
    },
  ],
  outcome:
    "Phân biệt tổng chi và phần ngân sách còn lại; gỡ cảnh báo khi sửa đúng số tiền.",
  readResult: "Tổng chi, tiền còn lại hoặc cảnh báo vượt ngân sách 100000.",
  handleExplanation:
    "So sánh tổng mới với ngân sách sau cả CREATE, UPDATE và DELETE.",
  practice:
    "Đồng bộ class cảnh báo và nội dung tiền còn lại từ cùng một phép tính.",
  challengeTitle: "Thống kê theo nhóm",
  challenge:
    "Thêm tổng theo nhóm chi mà vẫn giữ tổng toàn bộ và cảnh báo ngân sách.",
  challengeCriterion:
    "Sửa nhóm của một khoản chuyển số tiền giữa hai nhóm, không đổi tổng chi.",
  domainCheck: check(
    "Sửa khoản 80000 thành 20000 phải làm gì?",
    "Tính lại tổng và trạng thái vượt ngân sách",
    "Giữ cảnh báo cũ mãi",
    "Xóa tất cả khoản khác",
    "Trừ hai lần số tiền mới",
    "Tổng và cảnh báo là dữ liệu dẫn xuất từ các khoản hiện tại.",
  ),
});
addDomain({
  number: 35,
  slug: "student-grades",
  title: "Bảng điểm sinh viên",
  description: "Nhập điểm 0–10, tính trung bình và đánh dấu đạt từ 5 điểm.",
  realWorldProblem:
    "Trợ giảng ghi điểm thực hành của từng sinh viên, cần phát hiện điểm ngoài thang và sửa đúng người mà không làm sai điểm trung bình.",
  fields: [
    field("name", "Tên sinh viên"),
    field("score", "Điểm 0–10", "number", 0),
  ],
  first: { name: "An", score: 4 },
  second: { name: "Bình", score: 8 },
  edited: { name: "Bình đã đối chiếu", score: 10 },
  validateCode:
    '  if (!Number.isFinite(data.score) || data.score < 0 || data.score > 10) return "Không hợp lệ: điểm phải trong khoảng 0–10.";',
  detailCode:
    '"Điểm: " + data.score + (data.score >= 5 ? " · Đạt" : " · Chưa đạt")',
  summaryCode:
    '  const total = records.reduce(function(sum, item) { return sum + item.score; }, 0);\n  const average = records.length ? total / records.length : 0;\n  summary.textContent = "Trung bình: " + average.toFixed(2);',
  firstExpect: [
    { selector: row(1), includes: "Chưa đạt" },
    ...sumExpect("4.00"),
  ],
  secondExpect: sumExpect("6.00"),
  editedExpect: sumExpect("7.00"),
  deletedExpect: sumExpect("10.00"),
  beforeEdit: [
    {
      name: "LOGIC: từ chối điểm 11",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Ngoài thang"),
        input("score", 11),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "0–10" },
      ],
    },
  ],
  outcome:
    "Tính trung bình an toàn cả khi danh sách rỗng và phân loại theo ngưỡng 5.",
  readResult:
    "Điểm từng sinh viên, trạng thái đạt và trung bình hai chữ số thập phân.",
  handleExplanation:
    "Không chia cho 0 khi danh sách trống; không dùng tên sinh viên làm chỉ số sửa.",
  practice: "Thử điểm đúng biên 0, 5 và 10 trước khi thêm màu cho trạng thái.",
  challengeTitle: "Thống kê tỷ lệ đạt",
  challenge:
    "Hiện số sinh viên đạt và tỷ lệ phần trăm; danh sách trống hiển thị 0%.",
  challengeCriterion: "Sửa điểm qua ngưỡng 5 làm số đạt và tỷ lệ đổi đúng.",
  domainCheck: check(
    "Danh sách rỗng nên xử lý trung bình thế nào trong bài này?",
    "Dùng giá trị 0 thay vì chia cho 0",
    "Hiện NaN như điểm hợp lệ",
    "Lấy điểm 10 mặc định",
    "Xóa output",
    "Nhánh rỗng được nêu rõ để kết quả luôn có thể đọc và kiểm tra.",
  ),
});
addDomain({
  number: 36,
  slug: "inventory",
  title: "Quản lý hàng tồn kho",
  description:
    "Giữ SKU duy nhất, cập nhật số tồn và cảnh báo hàng còn dưới ba đơn vị.",
  realWorldProblem:
    "Kho học cụ nhận hàng theo SKU; nhập trùng mã làm khó đối chiếu nên phải từ chối, còn lượng tồn thấp cần được nhận diện ngay.",
  fields: [
    field("name", "Tên hàng"),
    field("sku", "SKU"),
    field("stock", "Số tồn", "number", 0),
  ],
  first: { name: "Bút chì", sku: "PEN-01", stock: 2 },
  second: { name: "Vở ô ly", sku: "NOTE-01", stock: 5 },
  edited: { name: "Vở ô ly mới", sku: "NOTE-01", stock: 1 },
  validateCode:
    validNonnegative(["stock"]) +
    '\n  if (!Number.isInteger(data.stock) || !data.sku) return "Không hợp lệ: SKU bắt buộc, số tồn phải nguyên.";\n  const duplicate = Array.from(list.children).some(function(card) { return card.dataset.recordId !== editingId && card.dataset.sku.toLowerCase() === data.sku.toLowerCase(); });\n  if (duplicate) return "Không hợp lệ: SKU đã tồn tại.";',
  detailCode:
    'data.sku + " · Tồn: " + data.stock + (data.stock < 3 ? " · Cần nhập thêm" : " · Đủ hàng")',
  summaryCode:
    '  const units = records.reduce(function(sum, item) { return sum + item.stock; }, 0);\n  const low = records.filter(function(item) { return item.stock < 3; }).length;\n  summary.textContent = "Tổng tồn: " + units + " · Mã cần nhập: " + low;',
  firstExpect: sumExpect("Mã cần nhập: 1"),
  secondExpect: sumExpect("Tổng tồn: 7"),
  editedExpect: sumExpect("Mã cần nhập: 2"),
  deletedExpect: sumExpect("Tổng tồn: 1"),
  beforeEdit: [
    {
      name: "LOGIC: SKU không phân biệt hoa thường phải duy nhất",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Bút trùng"),
        input("sku", "pen-01"),
        input("stock", 9),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "SKU đã tồn tại" },
      ],
    },
  ],
  outcome:
    "Chặn SKU trùng khi tạo và khi sửa; phân loại tồn thấp bằng ngưỡng cụ thể.",
  readResult: "Tổng số đơn vị tồn và số SKU còn dưới ba.",
  handleExplanation:
    "Kiểm tra trùng loại trừ chính editingId, nên sửa cùng SKU của bản ghi không bị chặn sai.",
  practice: "Kiểm tra cả tạo SKU trùng và giữ nguyên SKU khi chỉ sửa stock.",
  challengeTitle: "Ngưỡng theo từng SKU",
  challenge:
    "Cho mỗi hàng một mức tồn tối thiểu riêng thay vì dùng chung ngưỡng 3.",
  challengeCriterion: "Sửa ngưỡng làm cảnh báo đổi mà không làm thay số tồn.",
  domainCheck: check(
    "Khi kiểm tra SKU trùng lúc sửa phải bỏ qua mục nào?",
    "Chính mục có editingId đang sửa",
    "Mọi mục có tồn thấp",
    "Mục đầu tiên bất kỳ",
    "Không được bỏ qua mục nào",
    "Một bản ghi được phép giữ SKU của chính nó nhưng không lấy SKU của bản ghi khác.",
  ),
});
addDomain({
  number: 37,
  slug: "coffee-bill",
  title: "Hóa đơn quán cà phê",
  description:
    "Tính tiền món, phí phục vụ 10% và tổng thanh toán từ các dòng hóa đơn.",
  realWorldProblem:
    "Nhóm sinh viên gọi đồ uống chung; khi đổi số ly hoặc bỏ món, nhân viên cần tính lại cả tiền món và phí phục vụ một lần.",
  fields: [
    field("name", "Tên đồ uống"),
    field("price", "Giá một ly", "number", 0),
    field("quantity", "Số ly", "number", 1),
  ],
  first: { name: "Cà phê sữa", price: 30000, quantity: 2 },
  second: { name: "Trà đào", price: 40000, quantity: 1 },
  edited: { name: "Trà đào thêm ly", price: 40000, quantity: 2 },
  validateCode:
    validPositive(["price", "quantity"]) +
    '\n  if (!Number.isInteger(data.quantity)) return "Không hợp lệ: số ly phải nguyên.";',
  detailCode: 'data.quantity + " ly · Tiền món: " + data.price * data.quantity',
  summaryCode:
    '  const subtotal = records.reduce(function(sum, item) { return sum + item.price * item.quantity; }, 0);\n  const service = Math.round(subtotal * 0.1);\n  summary.textContent = "Tiền món: " + subtotal + " · Phục vụ: " + service + " · Thanh toán: " + (subtotal + service);',
  firstExpect: sumExpect("Thanh toán: 66000"),
  secondExpect: sumExpect("Phục vụ: 10000"),
  editedExpect: sumExpect("Thanh toán: 154000"),
  deletedExpect: sumExpect("Thanh toán: 88000"),
  outcome:
    "Tách subtotal, phí dẫn xuất và tổng; không cộng phí lặp cho mỗi lượt render.",
  readResult: "Tiền món, phí 10% đã làm tròn và tổng thanh toán.",
  handleExplanation:
    "Phí phục vụ được tính từ subtotal hiện tại sau khi đã cộng tất cả dòng.",
  practice: "Thêm output riêng cho tiền món và phí để dễ đối chiếu phép tính.",
  challengeTitle: "Giảm giá trước phí",
  challenge:
    "Thêm một mức giảm giá hợp lệ 0–100% và nêu rõ tính phí trên số tiền nào.",
  challengeCriterion:
    "Quy tắc thứ tự tính được thể hiện trong cả giao diện và test.",
  domainCheck: check(
    "Subtotal 100000 có phí 10%, tổng là bao nhiêu?",
    "110000",
    "100010",
    "10000",
    "100000",
    "Phí là 10000 và được cộng đúng một lần vào subtotal.",
  ),
});
addDomain({
  number: 38,
  slug: "habit-tracker",
  title: "Quản lý thói quen",
  description:
    "Theo dõi thói quen trong ngày bằng trạng thái hoàn thành riêng từng mục.",
  realWorldProblem:
    "Người học muốn đánh dấu đọc sách và vận động hằng ngày; sửa tên một thói quen không được làm mất kết quả đã đánh dấu.",
  fields: [
    field("name", "Tên thói quen"),
    field("goal", "Mục tiêu trong ngày", "text", "10 phút"),
  ],
  first: { name: "Đọc sách", goal: "15 phút" },
  second: { name: "Đi bộ", goal: "20 phút" },
  edited: { name: "Đi bộ buổi sáng", goal: "25 phút" },
  validateCode:
    '  if (!data.goal) return "Không hợp lệ: cần mục tiêu cụ thể.";',
  createCode: '    card.dataset.done = "false";',
  extraData: 'done: card.dataset.done === "true"',
  detailCode:
    'data.goal + (card.dataset.done === "true" ? " · Hoàn thành" : " · Chưa xong")',
  customButtons: [["toggle", "Đánh dấu / Bỏ đánh dấu"]],
  writeCode: '  card.classList.toggle("done", card.dataset.done === "true");',
  actionCode:
    '  if (button.dataset.action === "toggle") {\n    card.dataset.done = String(card.dataset.done !== "true");\n    writeCard(card, readCard(card));\n    refreshSummary();\n  }',
  summaryCode:
    '  const done = records.filter(function(item) { return item.done; }).length;\n  summary.textContent = "Hoàn thành: " + done + "/" + records.length;',
  firstExpect: sumExpect("0/1"),
  secondExpect: sumExpect("0/2"),
  beforeEdit: [
    {
      name: "LOGIC: đánh dấu riêng thói quen thứ hai",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="toggle"]')],
      expect: [
        { selector: row(2), classes: ["done"] },
        { selector: row(1) + " .record-detail", includes: "Chưa xong" },
        ...sumExpect("1/2"),
      ],
    },
  ],
  editedExpect: [{ selector: row(2), classes: ["done"] }, ...sumExpect("1/2")],
  deletedExpect: sumExpect("1/1"),
  outcome:
    "Giữ trạng thái hoàn thành khi sửa tên hoặc mục tiêu của đúng thói quen.",
  readResult: "Số thói quen hoàn thành trên tổng số thói quen hiện có.",
  handleExplanation:
    "Trạng thái done được tạo một lần trên card, không ghi lại false mỗi lần sửa nội dung.",
  practice:
    "Thử đánh dấu rồi sửa tên để phát hiện nơi vô tình khởi tạo lại done.",
  challengeTitle: "Một tuần thói quen",
  challenge:
    "Thêm ngày cho từng lần đánh dấu và tổng hợp chuỗi ngày hoàn thành.",
  challengeCriterion: "Đổi nội dung thói quen không xóa lịch sử các ngày.",
  mistakeSymptom: "Thói quen đã hoàn thành trở lại Chưa xong sau khi sửa tên.",
  mistakeCause:
    "WriteCard đặt lại done=false thay vì chỉ sửa dữ liệu nội dung.",
  mistakeDiagnose: "Đánh dấu mục thứ hai, sửa goal rồi đọc dataset.done.",
  hint: "Trạng thái và nội dung là hai phần dữ liệu cần giữ độc lập.",
  mistakeFix: "Chỉ khởi tạo done ở CREATE và đổi nó trong handler toggle.",
  domainCheck: check(
    "Sửa tên thói quen đã đánh dấu nên làm gì với done?",
    "Giữ nguyên trừ khi người dùng chủ động đổi trạng thái",
    "Luôn đặt false",
    "Xóa thói quen khác",
    "Chuyển done thành tên mới",
    "Sửa nội dung không đồng nghĩa thay trạng thái hoàn thành.",
  ),
});
addDomain({
  number: 39,
  slug: "water-log",
  title: "Theo dõi lượng nước uống",
  description:
    "Ghi từng lần uống và cập nhật thanh tiến độ theo mục tiêu minh họa 1500 ml.",
  realWorldProblem:
    "Bảng ghi cá nhân cần cộng số ml theo từng lần; khi sửa nhầm 900 thành 400 ml, cả tổng và tiến độ phải đổi theo.",
  fields: [
    field("name", "Thời điểm / nhãn lần uống"),
    field("amount", "Lượng nước ml", "number", 250),
  ],
  first: { name: "Buổi sáng", amount: 800 },
  second: { name: "Buổi chiều", amount: 900 },
  edited: { name: "Buổi chiều đã sửa", amount: 400 },
  validateCode:
    '  if (!Number.isFinite(data.amount) || data.amount <= 0 || data.amount > 1000) return "Không hợp lệ: mỗi lần cần từ trên 0 đến 1000 ml.";',
  detailCode: 'data.amount + " ml"',
  extraHtml:
    '  <label for="water-progress">Tiến độ mục tiêu của bài: 1500 ml</label>\n  <progress id="water-progress" max="1500" value="0"></progress>',
  extraSelect:
    'const waterProgress = document.getElementById("water-progress");',
  summaryCode:
    '  const total = records.reduce(function(sum, item) { return sum + item.amount; }, 0);\n  waterProgress.value = Math.min(total, 1500);\n  summary.textContent = "Đã ghi: " + total + " ml · Tiến độ: " + Math.min(100, Math.round(total / 1500 * 100)) + "%";',
  firstExpect: [{ selector: "#water-progress", attr: { value: "800" } }],
  secondExpect: [
    { selector: "#water-progress", attr: { value: "1500" } },
    ...sumExpect("100%"),
  ],
  editedExpect: sumExpect("1200 ml"),
  deletedExpect: sumExpect("400 ml"),
  beforeEdit: [
    {
      name: "LOGIC: từ chối lần uống bằng 0",
      step: 3,
      category: "validation",
      actions: [input("name", "Lần sai"), input("amount", 0), click("#save")],
      expect: [
        { selector: "#list .record", count: 2 },
        ...sumExpect("1700 ml"),
      ],
    },
  ],
  outcome: "Tổng có thể vượt mục tiêu nhưng thanh tiến độ không vượt max.",
  readResult: "Tổng ml hiện có và phần trăm tiến độ giới hạn 100%.",
  handleExplanation:
    "Tách tổng thật khỏi phần trăm hiển thị đã giới hạn; mục tiêu 1500 là dữ liệu minh họa của bài.",
  practice: "Đối chiếu tổng thật 1700 ml với progress.value chỉ bằng 1500.",
  challengeTitle: "Mục tiêu tùy chỉnh",
  challenge:
    "Cho người dùng đặt mục tiêu dương và giữ tổng các log khi đổi mục tiêu.",
  challengeCriterion:
    "Đổi mục tiêu chỉ đổi phần trăm, không thay dữ liệu các lần uống.",
  domainCheck: check(
    "Tổng 1700 với max thanh 1500 nên hiển thị thế nào?",
    "Tổng thật 1700, thanh tối đa 1500",
    "Sửa tổng thật thành 1500",
    "Xóa lần ghi cuối",
    "Cho thanh vượt mọi max",
    "Giá trị dữ liệu và giới hạn của phần trình bày là hai khái niệm khác nhau.",
  ),
});
addDomain({
  number: 40,
  slug: "study-schedule",
  title: "Quản lý lịch học",
  description:
    "Sắp buổi học theo giờ và ngăn các khoảng thời gian trùng trong cùng ngày.",
  realWorldProblem:
    "Sinh viên lập lịch tự học; hai buổi cùng ngày không được chồng thời gian, nhưng một buổi có thể bắt đầu đúng lúc buổi trước kết thúc.",
  fields: [
    field("name", "Tên buổi học"),
    field("day", "Ngày", "text", "2", [
      ["2", "Thứ hai"],
      ["3", "Thứ ba"],
      ["4", "Thứ tư"],
    ]),
    field("start", "Giờ bắt đầu", "time"),
    field("end", "Giờ kết thúc", "time"),
  ],
  first: { name: "JavaScript", day: "2", start: "09:00", end: "10:00" },
  second: { name: "HTML", day: "2", start: "10:00", end: "11:00" },
  edited: { name: "HTML buổi sớm", day: "2", start: "08:00", end: "09:00" },
  validateCode:
    '  if (!data.start || !data.end || data.start >= data.end) return "Không hợp lệ: giờ kết thúc phải sau giờ bắt đầu.";\n  const overlap = Array.from(list.children).some(function(card) { const old = readCard(card); return card.dataset.recordId !== editingId && old.day === data.day && data.start < old.end && data.end > old.start; });\n  if (overlap) return "Không hợp lệ: lịch bị trùng giờ.";',
  detailCode: '"Thứ " + data.day + " · " + data.start + "–" + data.end',
  summaryCode:
    '  const sorted = Array.from(list.children).sort(function(a, b) { const x = readCard(a), y = readCard(b); return (x.day + x.start).localeCompare(y.day + y.start); });\n  sorted.forEach(function(card) { list.append(card); });\n  summary.textContent = "Số buổi: " + records.length + (sorted.length ? " · Sớm nhất: " + readCard(sorted[0]).start : "");',
  secondExpect: sumExpect("Số buổi: 2"),
  editedExpect: [
    {
      selector: "#list .record:first-child .record-title",
      text: "HTML buổi sớm",
    },
    ...sumExpect("08:00"),
  ],
  deletedExpect: sumExpect("Số buổi: 1"),
  beforeEdit: [
    {
      name: "LOGIC: từ chối khoảng 09:30–10:30 bị chồng",
      step: 3,
      category: "validation",
      actions: [
        ...values([field("name"), field("day"), field("start"), field("end")], {
          name: "Trùng lịch",
          day: "2",
          start: "09:30",
          end: "10:30",
        }),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "trùng giờ" },
      ],
    },
  ],
  outcome: "Kiểm tra giao khoảng và sắp xếp mà không đổi danh tính card.",
  readResult: "Số buổi và giờ bắt đầu của buổi đầu theo ngày/giờ.",
  handleExplanation:
    "Hai khoảng trùng khi start mới nhỏ hơn end cũ và end mới lớn hơn start cũ trong cùng ngày.",
  practice: "Thử hai buổi 09–10 và 10–11 để kiểm tra điều kiện biên tiếp giáp.",
  challengeTitle: "Lịch có thời gian nghỉ",
  challenge: "Thêm khoảng nghỉ tối thiểu 15 phút giữa hai buổi cùng ngày.",
  challengeCriterion:
    "Buổi tiếp giáp trước đây hợp lệ nay phải được cảnh báo với lý do cụ thể.",
  domainCheck: check(
    "Hai buổi 09:00–10:00 và 10:00–11:00 trong bài có trùng không?",
    "Không, chúng chỉ tiếp giáp",
    "Có vì cùng ngày",
    "Có vì cùng chứa ký tự 10",
    "Luôn tùy thứ tự nhập",
    "Điều kiện dùng so sánh nghiêm ngặt để cho phép kết thúc đúng lúc buổi sau bắt đầu.",
  ),
});
addDomain({
  number: 41,
  slug: "learning-progress",
  title: "Theo dõi tiến độ học tập",
  description:
    "Quản lý số bài đã học trên tổng số bài của từng môn và tiến độ chung có trọng số.",
  realWorldProblem:
    "Một môn có bốn bài và môn khác có hai bài; tiến độ chung phải dựa trên tổng số bài, không lấy trung bình tùy ý các phần trăm môn.",
  fields: [
    field("name", "Tên môn / khóa học"),
    field("done", "Số bài đã xong", "number", 0),
    field("total", "Tổng số bài", "number", 1),
  ],
  first: { name: "JavaScript", done: 2, total: 4 },
  second: { name: "HTML", done: 1, total: 2 },
  edited: { name: "HTML hoàn tất", done: 2, total: 2 },
  validateCode:
    validPositive(["total"]) +
    validNonnegative(["done"]) +
    '\n  if (!Number.isInteger(data.done) || !Number.isInteger(data.total) || data.done > data.total) return "Không hợp lệ: số bài nguyên và đã xong không vượt tổng.";',
  detailCode:
    'data.done + "/" + data.total + " bài · " + Math.round(data.done / data.total * 100) + "%"',
  summaryCode:
    '  const done = records.reduce(function(sum, item) { return sum + item.done; }, 0);\n  const total = records.reduce(function(sum, item) { return sum + item.total; }, 0);\n  summary.textContent = "Chung: " + done + "/" + total + " bài · " + (total ? Math.round(done / total * 100) : 0) + "%";',
  firstExpect: sumExpect("2/4 bài · 50%"),
  secondExpect: sumExpect("3/6 bài · 50%"),
  editedExpect: sumExpect("4/6 bài · 67%"),
  deletedExpect: sumExpect("2/2 bài · 100%"),
  beforeEdit: [
    {
      name: "LOGIC: đã xong không thể lớn hơn tổng",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Sai tiến độ"),
        input("done", 5),
        input("total", 3),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "không vượt tổng" },
      ],
    },
  ],
  outcome:
    "Tính phần trăm từ tổng done chia tổng total, không chia trung bình các phần trăm.",
  readResult: "Tổng số bài đã xong, tổng bài và tỷ lệ chung.",
  handleExplanation:
    "Mỗi môn đóng góp số bài thật vào mẫu số, nên môn lớn có trọng số tương ứng.",
  practice: "Thử môn 1/2 và môn 1/8 rồi giải thích vì sao tỷ lệ chung là 20%.",
  challengeTitle: "Ước lượng thời lượng còn lại",
  challenge: "Thêm phút mỗi bài theo môn và suy ra tổng thời lượng chưa học.",
  challengeCriterion:
    "Sửa done làm thời lượng còn lại giảm đúng nhưng không âm.",
  domainCheck: check(
    "Hai môn lần lượt 1/2 và 1/8 có tiến độ chung nào?",
    "2/10 = 20%",
    "Trung bình 50% và 12.5% = 31.25%",
    "100%",
    "12.5%",
    "Bài này cộng số bài trước rồi tính phần trăm để phản ánh trọng số của từng môn.",
  ),
});
addDomain({
  number: 42,
  slug: "meal-planner",
  title: "Quản lý thực đơn",
  description:
    "Phân món theo bữa, lọc danh sách và cộng năng lượng của bữa đang xem.",
  realWorldProblem:
    "Người lập thực đơn muốn đọc riêng bữa sáng hoặc trưa, nhưng đổi bộ lọc không được xóa các món thuộc bữa khác.",
  fields: [
    field("name", "Tên món"),
    field("meal", "Bữa", "text", "breakfast", [
      ["breakfast", "Bữa sáng"],
      ["lunch", "Bữa trưa"],
      ["dinner", "Bữa tối"],
    ]),
    field("calories", "Năng lượng kcal", "number", 0),
  ],
  first: { name: "Bánh mì trứng", meal: "breakfast", calories: 300 },
  second: { name: "Cơm rau đậu", meal: "lunch", calories: 500 },
  edited: { name: "Cơm rau đậu giảm phần", meal: "lunch", calories: 400 },
  validateCode: validPositive(["calories"]),
  detailCode: 'data.meal + " · " + data.calories + " kcal"',
  extraHtml:
    '  <label for="meal-filter">Xem bữa</label>\n  <select id="meal-filter"><option value="all">Tất cả</option><option value="breakfast">Bữa sáng</option><option value="lunch">Bữa trưa</option><option value="dinner">Bữa tối</option></select>',
  extraSelect: 'const mealFilter = document.getElementById("meal-filter");',
  extraListen: 'mealFilter.addEventListener("change", refreshSummary);',
  summaryCode:
    '  Array.from(list.children).forEach(function(card) { card.hidden = mealFilter.value !== "all" && card.dataset.meal !== mealFilter.value; });\n  const visible = records.filter(function(item) { return mealFilter.value === "all" || item.meal === mealFilter.value; });\n  const calories = visible.reduce(function(sum, item) { return sum + item.calories; }, 0);\n  summary.textContent = "Đang xem: " + visible.length + " món · Kcal: " + calories;',
  secondExpect: sumExpect("Kcal: 800"),
  editedExpect: sumExpect("Kcal: 700"),
  deletedExpect: sumExpect("Kcal: 400"),
  domainTests: [
    {
      name: "LOGIC: lọc bữa sáng không xóa món trưa",
      step: 3,
      category: "logic",
      actions: [change("#meal-filter", "breakfast")],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: row(1), visible: true },
        { selector: row(2), visible: false },
        ...sumExpect("Kcal: 300"),
      ],
    },
    {
      name: "READ: bỏ lọc thấy lại cả hai",
      step: 3,
      category: "logic",
      actions: [change("#meal-filter", "all")],
      expect: [{ selector: row(2), visible: true }, ...sumExpect("Kcal: 700")],
    },
  ],
  outcome: "Tách lọc hiển thị khỏi dữ liệu đang được quản lý.",
  readResult: "Số món và tổng kcal của bộ lọc hiện tại.",
  handleExplanation:
    "Hidden chỉ điều khiển trình bày; các card không khớp vẫn tồn tại để có thể đọc lại khi bỏ lọc.",
  practice:
    "Giữ dữ liệu món trưa sau khi xem bữa sáng rồi tính tổng riêng từng bữa.",
  challengeTitle: "Nhân khẩu phần",
  challenge: "Thêm số khẩu phần để suy ra tổng năng lượng cho một nhóm ăn.",
  challengeCriterion: "Lọc không làm thay đổi số khẩu phần hoặc dữ liệu gốc.",
  domainCheck: check(
    "Lọc bữa sáng nên xử lý món trưa thế nào?",
    "Ẩn khỏi kết quả xem, vẫn giữ trong danh sách dữ liệu",
    "Xóa vĩnh viễn",
    "Đổi meal thành breakfast",
    "Đặt calories bằng 0",
    "Bộ lọc là cách đọc một phần dữ liệu, không phải thao tác DELETE.",
  ),
});
addDomain({
  number: 43,
  slug: "attendance",
  title: "Quản lý điểm danh",
  description:
    "Quản lý mã sinh viên duy nhất và đánh dấu có mặt đúng từng người.",
  realWorldProblem:
    "Lớp học cần danh sách điểm danh có mã ổn định; đổi tên sinh viên không được đổi nhầm trạng thái của người khác.",
  fields: [field("name", "Tên sinh viên"), field("roll", "Mã sinh viên")],
  first: { name: "An", roll: "A01" },
  second: { name: "Bình", roll: "B02" },
  edited: { name: "Bình Minh", roll: "B02" },
  validateCode:
    '  if (!data.roll) return "Không hợp lệ: thiếu mã sinh viên.";\n  if (Array.from(list.children).some(function(card) { return card.dataset.recordId !== editingId && card.dataset.roll.toLowerCase() === data.roll.toLowerCase(); })) return "Không hợp lệ: mã sinh viên đã có.";',
  createCode: '    card.dataset.present = "false";',
  extraData: 'present: card.dataset.present === "true"',
  detailCode:
    'data.roll + (card.dataset.present === "true" ? " · Có mặt" : " · Vắng")',
  customButtons: [["present", "Đổi Có mặt / Vắng"]],
  writeCode:
    '  card.classList.toggle("selected", card.dataset.present === "true");',
  actionCode:
    '  if (button.dataset.action === "present") { card.dataset.present = String(card.dataset.present !== "true"); writeCard(card, readCard(card)); refreshSummary(); }',
  summaryCode:
    '  const count = records.filter(function(item) { return item.present; }).length;\n  summary.textContent = "Có mặt: " + count + "/" + records.length + " · " + (records.length ? Math.round(count / records.length * 100) : 0) + "%";',
  beforeEdit: [
    {
      name: "LOGIC: chỉ đánh dấu sinh viên thứ nhất",
      step: 3,
      category: "logic",
      actions: [click(row(1) + ' [data-action="present"]')],
      expect: [
        { selector: row(1), includes: "Có mặt" },
        { selector: row(2), includes: "Vắng" },
        ...sumExpect("1/2 · 50%"),
      ],
    },
  ],
  editedExpect: sumExpect("1/2 · 50%"),
  deletedExpect: sumExpect("0/1 · 0%"),
  outcome: "Đếm số có mặt từ trạng thái từng người và giữ mã duy nhất.",
  readResult: "Số sinh viên có mặt và tỷ lệ trên danh sách hiện tại.",
  handleExplanation:
    "Điểm danh cập nhật dataset.present của đúng card; sửa nội dung không khởi tạo lại trạng thái.",
  practice:
    "Đánh dấu một sinh viên rồi sửa tên người khác để kiểm tra hai dữ liệu độc lập.",
  challengeTitle: "Xuất danh sách vắng",
  challenge: "Thêm vùng chỉ đọc tên và mã của các sinh viên vắng.",
  challengeCriterion:
    "Toggle điểm danh và DELETE cập nhật danh sách vắng đúng người.",
  domainCheck: check(
    "Đổi tên Bình trong danh sách có làm An mất trạng thái Có mặt không?",
    "Không; mỗi card giữ trạng thái riêng theo ID",
    "Có vì mọi người dùng chung một biến tên",
    "Luôn đặt lại cả lớp",
    "Chỉ giữ nếu tên không có dấu",
    "ID và trạng thái riêng tránh nhầm dữ liệu giữa các bản ghi.",
  ),
});
addDomain({
  number: 44,
  slug: "travel-plan",
  title: "Quản lý kế hoạch du lịch",
  description:
    "Sắp hoạt động theo ngày, tổng hợp chi phí và đối chiếu ngân sách chuyến đi.",
  realWorldProblem:
    "Nhóm bạn cần đổi ngày và dự toán của từng điểm đến; lịch hiển thị phải theo ngày thật, tổng chi không vượt ngân sách mà không có cảnh báo.",
  fields: [
    field("name", "Hoạt động / điểm đến"),
    field("date", "Ngày", "date"),
    field("cost", "Dự toán", "number", 0),
  ],
  first: { name: "Thăm Hội An", date: "2026-07-02", cost: 300000 },
  second: { name: "Khám phá Đà Nẵng", date: "2026-07-01", cost: 800000 },
  edited: { name: "Đà Nẵng lịch mới", date: "2026-07-03", cost: 400000 },
  validateCode:
    validNonnegative(["cost"]) +
    '\n  if (!data.date || Number.isNaN(Date.parse(data.date))) return "Không hợp lệ: cần ngày hợp lệ.";',
  detailCode: 'data.date + " · " + data.cost',
  summaryCode:
    '  const total = records.reduce(function(sum, item) { return sum + item.cost; }, 0);\n  Array.from(list.children).sort(function(a, b) { return a.dataset.date.localeCompare(b.dataset.date); }).forEach(function(card) { list.append(card); });\n  summary.textContent = "Dự toán: " + total + (total > 1000000 ? " · Vượt ngân sách" : " · Còn: " + (1000000 - total));',
  secondExpect: [
    {
      selector: "#list .record:first-child .record-title",
      text: "Khám phá Đà Nẵng",
    },
    ...sumExpect("Vượt ngân sách"),
  ],
  editedExpect: [
    {
      selector: "#list .record:first-child .record-title",
      text: "Thăm Hội An",
    },
    ...sumExpect("Còn: 300000"),
  ],
  deletedExpect: sumExpect("Dự toán: 400000"),
  beforeEdit: [
    {
      name: "LOGIC: thiếu ngày không tạo hoạt động",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Chưa có ngày"),
        input("date", ""),
        input("cost", 0),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "ngày hợp lệ" },
      ],
    },
  ],
  outcome: "Sắp lịch theo ngày ISO và tính lại dự toán sau sửa/xóa.",
  readResult: "Thứ tự hoạt động theo ngày và tổng so với ngân sách 1000000.",
  handleExplanation:
    "Ngày dạng YYYY-MM-DD có thể so sánh thứ tự từ điển sau khi đã xác nhận đầu vào hợp lệ.",
  practice:
    "Thêm hai ngày ngược thứ tự nhập và sửa ngày của một hoạt động để thấy card di chuyển.",
  challengeTitle: "Nhóm kế hoạch theo ngày",
  challenge:
    "Gom các hoạt động cùng ngày và tính subtotal riêng cho từng ngày.",
  challengeCriterion:
    "Sửa ngày chuyển chi phí đúng nhóm, tổng chuyến đi giữ nguyên.",
  domainCheck: check(
    "Vì sao không nên lấy thứ tự nhập làm thứ tự lịch?",
    "Hoạt động có thể được thêm hoặc sửa ngày không theo trình tự",
    "Mọi ngày ISO đều cùng giá trị",
    "DOM không thể di chuyển node",
    "Sort tự xóa chi phí",
    "Lịch là dữ liệu có tiêu chí sắp xếp theo ngày, không phụ thuộc thời điểm người dùng nhập.",
  ),
});
addDomain({
  number: 45,
  slug: "kanban-board",
  title: "Kanban Board",
  time: 50,
  description:
    "Tạo thẻ công việc và chuyển trạng thái qua ba cột mà không nhân bản dữ liệu.",
  realWorldProblem:
    "Nhóm dự án cần chuyển việc từ Chờ làm sang Đang làm rồi Hoàn tất; sửa tên hoặc xóa thẻ phải tác động đúng việc dù thẻ đã đổi cột.",
  fields: [
    field("name", "Tên công việc"),
    field("stage", "Cột", "text", "todo", [
      ["todo", "Chờ làm"],
      ["doing", "Đang làm"],
      ["done", "Hoàn tất"],
    ]),
  ],
  first: { name: "Phác thảo giao diện", stage: "todo" },
  second: { name: "Viết xử lý DOM", stage: "todo" },
  edited: { name: "Hoàn thiện xử lý DOM", stage: "todo" },
  detailCode:
    '({todo: "Chờ làm", doing: "Đang làm", done: "Hoàn tất"})[data.stage]',
  writeCode:
    "  card.style.gridColumn = String(({todo: 1, doing: 2, done: 3})[data.stage]);",
  customButtons: [["move", "Chuyển sang cột kế"]],
  actionCode:
    '  if (button.dataset.action === "move") { const data = readCard(card); data.stage = ({todo: "doing", doing: "done", done: "todo"})[data.stage]; writeCard(card, data); refreshSummary(); }',
  summaryCode:
    '  summary.textContent = "Chờ: " + records.filter(function(item) { return item.stage === "todo"; }).length + " · Đang: " + records.filter(function(item) { return item.stage === "doing"; }).length + " · Xong: " + records.filter(function(item) { return item.stage === "done"; }).length;',
  extraHtml:
    '  <div class="kanban-headings" aria-hidden="true"><b>Chờ làm</b><b>Đang làm</b><b>Hoàn tất</b></div>',
  css: "#list,.kanban-headings{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.record{min-width:0}.record button{display:block}@media(max-width:600px){#list,.kanban-headings{display:block}.record{grid-column:auto!important}}",
  secondExpect: sumExpect("Chờ: 2"),
  domainTests: [
    {
      name: "COMPONENT: chuyển đúng thẻ thứ hai sang Doing rồi Done",
      step: 3,
      category: "logic",
      actions: [
        click(row(2) + ' [data-action="move"]'),
        click(row(2) + ' [data-action="move"]'),
      ],
      expect: [
        { selector: row(2), attr: { "data-stage": "done" } },
        { selector: row(1), attr: { "data-stage": "todo" } },
        ...sumExpect("Xong: 1"),
      ],
    },
  ],
  deletedExpect: sumExpect("Chờ: 0 · Đang: 0 · Xong: 1"),
  outcome: "Di chuyển một card giữa ba trạng thái mà giữ nguyên ID.",
  readResult: "Số công việc ở ba cột Chờ, Đang và Xong.",
  handleExplanation:
    "Cột là dữ liệu stage; CSS chỉ thể hiện stage qua grid-column, không dùng vị trí cột làm danh tính.",
  practice: "Giữ record-id khi chuyển cột rồi sửa đúng thẻ đã chuyển.",
  challengeTitle: "Giới hạn việc đang làm",
  challenge:
    "Không cho quá hai thẻ ở cột Doing và giải thích lý do khi bị từ chối.",
  challengeCriterion: "Xóa hoặc chuyển ra một thẻ Doing mở lại một chỗ trống.",
  domainCheck: check(
    "Chuyển một thẻ sang cột khác có cần tạo ID mới không?",
    "Không, đó là UPDATE trạng thái của cùng công việc",
    "Có, luôn CREATE thêm bản sao",
    "Phải DELETE mọi thẻ cũ",
    "ID phụ thuộc màu cột",
    "Danh tính công việc không đổi khi stage thay đổi.",
  ),
});
addDomain({
  number: 46,
  slug: "flashcard-studio",
  title: "Flashcard Studio",
  description: "Quản lý cặp thuật ngữ/định nghĩa và lật mặt sau của từng thẻ.",
  realWorldProblem:
    "Sinh viên xây bộ từ vựng DOM và tự nhớ định nghĩa trước khi lật thẻ; sửa một cặp không được làm đổi thẻ khác.",
  fields: [field("name", "Thuật ngữ"), field("back", "Định nghĩa", "textarea")],
  first: { name: "DOM", back: "Cây đối tượng của tài liệu" },
  second: { name: "Event", back: "Tín hiệu tương tác" },
  edited: { name: "Event propagation", back: "Đường truyền capture và bubble" },
  validateCode:
    '  if (!data.back) return "Không hợp lệ: định nghĩa không được trống.";\n  if (Array.from(list.children).some(function(card) { return card.dataset.recordId !== editingId && card.dataset.name.toLowerCase() === data.name.toLowerCase(); })) return "Không hợp lệ: thuật ngữ đã có.";',
  createCode: '    card.dataset.flipped = "false";',
  detailCode: "data.back",
  customButtons: [["flip", "Lật thẻ"]],
  writeCode:
    '  const detail = card.querySelector(".record-detail");\n  detail.id = "flash-back-" + card.dataset.recordId;\n  detail.hidden = card.dataset.flipped !== "true";\n  const flip = card.querySelector("[data-action=flip]");\n  flip.setAttribute("aria-expanded", String(!detail.hidden));\n  flip.setAttribute("aria-controls", detail.id);',
  actionCode:
    '  if (button.dataset.action === "flip") { card.dataset.flipped = String(card.dataset.flipped !== "true"); writeCard(card, readCard(card)); }',
  summaryCode: '  summary.textContent = "Bộ thẻ: " + records.length;',
  firstExpect: [{ selector: row(1) + " .record-detail", visible: false }],
  domainTests: [
    {
      name: "COMPONENT: chỉ lật mặt sau thẻ thứ hai",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="flip"]')],
      expect: [
        {
          selector: row(2) + " .record-detail",
          visible: true,
          text: "Đường truyền capture và bubble",
        },
        { selector: row(1) + " .record-detail", visible: false },
        {
          selector: row(2) + ' [data-action="flip"]',
          attr: { "aria-expanded": "true" },
        },
      ],
    },
  ],
  outcome:
    "Tách trạng thái lật khỏi nội dung cặp từ và cung cấp aria-expanded.",
  readResult: "Thuật ngữ ở mặt trước, định nghĩa xuất hiện khi lật đúng thẻ.",
  handleExplanation:
    "Tạo cặp dữ liệu là CREATE; lật chỉ là trạng thái đọc, không đánh đồng với tạo hoặc xóa thẻ.",
  practice: "Viết nút lật chỉ tác động .record-detail nằm trong card của nút.",
  challengeTitle: "Tự đánh giá nhớ từ",
  challenge: "Thêm nút Đã nhớ/Chưa nhớ và thống kê số thẻ cần ôn.",
  challengeCriterion: "Lật thẻ không tự được tính là đã nhớ.",
  domainCheck: check(
    "Lật mặt sau có phải CREATE một flashcard mới không?",
    "Không, chỉ đổi trạng thái trình bày của thẻ đang có",
    "Có, mỗi lần lật phải tăng tổng thẻ",
    "Là DELETE mặt trước khỏi dữ liệu",
    "Phải xóa thuật ngữ",
    "CRUD quản lý cặp dữ liệu; thao tác lật là hành vi đọc bổ sung.",
  ),
});
addDomain({
  number: 47,
  slug: "quiz-builder",
  title: "Quiz Builder",
  time: 55,
  description:
    "Tạo câu hỏi bốn lựa chọn và kiểm chứng đáp án ngay trên bản xem thử.",
  realWorldProblem:
    "Nhóm học tập tự soạn quiz; mỗi câu có bốn lựa chọn không rỗng và chỉ số đáp án đúng, thay đáp án phải thay hành vi chấm của đúng câu.",
  fields: [
    field("name", "Câu hỏi"),
    field("options", "Bốn lựa chọn, ngăn bằng |"),
    field("correct", "Vị trí đúng 1–4", "number", 1),
  ],
  first: {
    name: "DOM là gì?",
    options: "Cây tài liệu|Chuỗi CSS|Máy chủ|Cơ sở dữ liệu",
    correct: 1,
  },
  second: {
    name: "Click là gì?",
    options: "Thuộc tính|Sự kiện|Màu|Tệp",
    correct: 2,
  },
  edited: {
    name: "Click thuộc nhóm gì?",
    options: "Màu|Máy chủ|Tệp|Sự kiện",
    correct: 4,
  },
  validateCode:
    '  const choices = data.options.split("|").map(function(item) { return item.trim(); });\n  if (choices.length !== 4 || choices.some(function(item) { return !item; }) || new Set(choices).size !== 4) return "Không hợp lệ: cần bốn lựa chọn khác nhau, không rỗng.";\n  if (!Number.isInteger(data.correct) || data.correct < 1 || data.correct > 4) return "Không hợp lệ: vị trí đúng từ 1 đến 4.";',
  createCode:
    '    const choices = document.createElement("div"); choices.className = "quiz-options";\n    const feedback = document.createElement("p"); feedback.className = "record-feedback"; feedback.setAttribute("role", "status");\n    card.append(choices, feedback);',
  detailCode: '"Bốn lựa chọn · Hãy chọn để thử chấm"',
  writeCode:
    '  const area = card.querySelector(".quiz-options");\n  area.replaceChildren();\n  data.options.split("|").forEach(function(text, index) {\n    const choice = document.createElement("button"); choice.type = "button"; choice.dataset.action = "answer"; choice.dataset.choice = String(index + 1); choice.textContent = text.trim(); area.append(choice);\n  });\n  card.querySelector(".record-feedback").textContent = "";',
  actionCode:
    '  if (button.dataset.action === "answer") { card.querySelector(".record-feedback").textContent = Number(button.dataset.choice) === Number(card.dataset.correct) ? "Chính xác" : "Chưa đúng"; }',
  summaryCode: '  summary.textContent = "Số câu hỏi: " + records.length;',
  beforeEdit: [
    {
      name: "VALIDATION: không nhận hai lựa chọn thay cho bốn",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Câu thiếu"),
        input("options", "Có|Không"),
        input("correct", 1),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "bốn lựa chọn" },
      ],
    },
  ],
  domainTests: [
    {
      name: "COMPONENT: sửa đáp án làm cách chấm đổi theo câu thứ hai",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="answer"][data-choice="2"]')],
      expect: [{ selector: row(2) + " .record-feedback", text: "Chưa đúng" }],
    },
    {
      name: "COMPONENT: lựa chọn thứ tư của câu đã sửa là đúng",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="answer"][data-choice="4"]')],
      expect: [
        { selector: row(2) + " .record-feedback", text: "Chính xác" },
        { selector: row(1) + " .record-feedback", text: "" },
      ],
    },
  ],
  outcome: "Dựng bốn nút từ dữ liệu và chấm theo chỉ số đáp án của đúng câu.",
  readResult: "Danh sách câu hỏi và bản xem thử có phản hồi đúng/sai thực.",
  handleExplanation:
    "Validate kiểm tra cả số lượng lựa chọn, nội dung khác nhau và chỉ số đáp án; writeCard dựng lại nút từ dữ liệu đã sửa.",
  practice:
    "Tách dữ liệu câu hỏi khỏi chữ phản hồi và thử đổi vị trí đáp án đúng.",
  challengeTitle: "Chạy một lượt quiz",
  challenge:
    "Ẩn khu vực biên tập và hiển thị từng câu, tính điểm một lần cho mỗi câu.",
  challengeCriterion: "Bấm một đáp án nhiều lần không được tăng điểm lặp.",
  languageConcepts: ["split", "Set"],
  foundationIds: ["f-dom", "f-events", "f-arrays", "f-set-map"],
  domainCheck: check(
    "Sau khi đổi đáp án đúng từ 2 sang 4 cần làm gì?",
    "Chấm theo dữ liệu mới của chính câu đó",
    "Giữ đáp án 2 trong handler cũ",
    "Đổi mọi câu thành đáp án 4",
    "Chỉ thay màu tiêu đề",
    "Hành vi chấm phải đọc correct của card hiện tại, không một biến chung cho mọi câu.",
  ),
});
addDomain({
  number: 48,
  slug: "survey-builder",
  title: "Survey Builder",
  time: 50,
  description:
    "Tạo câu khảo sát kiểu văn bản hoặc thang điểm và xem trước kiểm tra bắt buộc.",
  realWorldProblem:
    "Giáo viên cần thêm câu hỏi, đổi loại trả lời và kiểm tra câu bắt buộc trước khi phát phiếu khảo sát.",
  fields: [
    field("name", "Nội dung câu hỏi"),
    field("kind", "Kiểu trả lời", "text", "text", [
      ["text", "Văn bản ngắn"],
      ["rating", "Thang điểm 1–5"],
    ]),
    field("required", "Bắt buộc", "text", "yes", [
      ["yes", "Có"],
      ["no", "Không"],
    ]),
  ],
  first: { name: "Bạn cần hỗ trợ gì?", kind: "text", required: "yes" },
  second: { name: "Mức độ hài lòng?", kind: "rating", required: "yes" },
  edited: { name: "Điều bạn muốn cải thiện?", kind: "text", required: "yes" },
  detailCode:
    'data.kind + (data.required === "yes" ? " · Bắt buộc" : " · Không bắt buộc")',
  createCode:
    '    const preview = document.createElement("div"); preview.className = "survey-preview";\n    const feedback = document.createElement("p"); feedback.className = "record-feedback"; feedback.setAttribute("role", "status");\n    card.append(preview, feedback);',
  customButtons: [["validate", "Kiểm tra trả lời thử"]],
  writeCode:
    '  const preview = card.querySelector(".survey-preview"); preview.replaceChildren();\n  const label = document.createElement("label"); label.textContent = data.name;\n  const control = document.createElement(data.kind === "rating" ? "select" : "input");\n  control.id = "survey-answer-" + card.dataset.recordId; control.className = "survey-control"; control.required = data.required === "yes"; label.htmlFor = control.id;\n  if (data.kind === "rating") { ["", "1", "2", "3", "4", "5"].forEach(function(value) { const option = document.createElement("option"); option.value = value; option.textContent = value || "Chọn điểm"; control.append(option); }); }\n  else control.type = "text";\n  preview.append(label, control);\n  card.querySelector(".record-feedback").textContent = "";',
  actionCode:
    '  if (button.dataset.action === "validate") { const control = card.querySelector(".survey-control"); card.querySelector(".record-feedback").textContent = control.checkValidity() ? "Đã đáp ứng yêu cầu" : "Thiếu dữ liệu bắt buộc"; }',
  summaryCode:
    '  summary.textContent = "Câu khảo sát: " + records.length + " · Bắt buộc: " + records.filter(function(item) { return item.required === "yes"; }).length;',
  beforeEdit: [
    {
      name: "COMPONENT: câu thứ hai ban đầu có select thang điểm",
      step: 3,
      category: "logic",
      actions: [],
      expect: [{ selector: row(2) + " select.survey-control", count: 1 }],
    },
  ],
  editedExpect: [
    { selector: row(2) + " input.survey-control", count: 1 },
    { selector: row(2) + " select.survey-control", count: 0 },
  ],
  domainTests: [
    {
      name: "COMPONENT: preview từ chối câu bắt buộc rỗng",
      step: 3,
      category: "logic",
      actions: [click(row(1) + ' [data-action="validate"]')],
      expect: [
        {
          selector: row(1) + " .record-feedback",
          text: "Thiếu dữ liệu bắt buộc",
        },
      ],
    },
    {
      name: "COMPONENT: câu có dữ liệu vượt kiểm tra preview",
      step: 3,
      category: "logic",
      actions: [
        {
          type: "input",
          selector: row(1) + " .survey-control",
          value: "Ví dụ DOM",
        },
        click(row(1) + ' [data-action="validate"]'),
      ],
      expect: [
        { selector: row(1) + " .record-feedback", text: "Đã đáp ứng yêu cầu" },
      ],
    },
  ],
  outcome:
    "Đổi cấu trúc control thật khi đổi loại câu hỏi; kiểm tra required của bản xem thử.",
  readResult: "Số câu, số câu bắt buộc và control tương ứng từng loại.",
  handleExplanation:
    "Dữ liệu câu hỏi khác dữ liệu người điền thử; đổi kind cần dựng lại control của đúng câu.",
  practice: "Đổi rating thành text và đối chiếu node trong DOM Inspector.",
  challengeTitle: "Thu câu trả lời",
  challenge:
    "Thêm nút thu toàn bộ giá trị preview thành một bản kết quả có khóa ID câu hỏi.",
  challengeCriterion:
    "Không dùng nội dung câu hỏi làm khóa vì nội dung có thể sửa.",
  domainCheck: check(
    "Đổi câu rating thành text nên thay gì?",
    "Thay select preview của đúng câu bằng input",
    "Chỉ đổi nhãn nhưng giữ select",
    "Xóa mọi câu khác",
    "Chuyển câu hỏi thành chuỗi JSON trên giao diện",
    "Kiểu dữ liệu điều khiển quyết định cấu trúc HTML của bản xem thử.",
  ),
});
addDomain({
  number: 49,
  slug: "navigation-builder",
  title: "Navigation Builder",
  description:
    "Biên tập liên kết nội trang, sắp thứ tự và đồng bộ mục điều hướng đang chọn.",
  realWorldProblem:
    "Một trang giới thiệu cần menu có nhãn dễ hiểu và đích hash an toàn; thay thứ tự không được làm các nút Sửa/Xóa tác động nhầm liên kết.",
  fields: [
    field("name", "Nhãn menu"),
    field("url", "Đích nội trang, ví dụ #gioi-thieu"),
    field("order", "Thứ tự", "number", 1),
  ],
  first: { name: "Giới thiệu", url: "#gioi-thieu", order: 2 },
  second: { name: "Dự án", url: "#du-an", order: 3 },
  edited: { name: "Sản phẩm", url: "#san-pham", order: 1 },
  validateCode:
    '  if (!/^#[a-z][a-z0-9-]*$/i.test(data.url)) return "Không hợp lệ: đích phải là hash nội trang như #gioi-thieu.";\n  if (!Number.isInteger(data.order) || data.order < 1) return "Không hợp lệ: thứ tự phải là số nguyên dương.";',
  createCode:
    '    card.dataset.active = "false";\n    const link = document.createElement("a"); link.className = "nav-link"; card.append(link);',
  extraData: 'active: card.dataset.active === "true"',
  detailCode: '"Vị trí " + data.order + " · " + data.url',
  customButtons: [["activate", "Chọn mục này"]],
  writeCode:
    '  const link = card.querySelector(".nav-link"); link.textContent = data.name; link.href = data.url;\n  if (card.dataset.active === "true") link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");',
  actionCode:
    '  if (button.dataset.action === "activate") { Array.from(list.children).forEach(function(node) { node.dataset.active = String(node === card); writeCard(node, readCard(node)); }); refreshSummary(); }',
  extraSelect: 'list.setAttribute("role", "navigation");',
  summaryCode:
    '  Array.from(list.children).sort(function(a, b) { return Number(a.dataset.order) - Number(b.dataset.order); }).forEach(function(card) { list.append(card); });\n  const active = records.find(function(item) { return item.active; });\n  summary.textContent = "Liên kết: " + records.length + " · Đang chọn: " + (active ? active.name : "chưa chọn");',
  editedExpect: [
    { selector: "#list .record:first-child .record-title", text: "Sản phẩm" },
    { selector: row(2) + " .nav-link", attr: { href: "#san-pham" } },
  ],
  beforeEdit: [
    {
      name: "VALIDATION: không nhận URL thực thi JavaScript",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Liên kết sai"),
        input("url", "javascript:alert(1)"),
        input("order", 4),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "hash nội trang" },
      ],
    },
  ],
  domainTests: [
    {
      name: "COMPONENT: chọn đúng mục và bỏ aria-current ở mục khác",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="activate"]')],
      expect: [
        { selector: row(2) + " .nav-link", attr: { "aria-current": "page" } },
        { selector: row(1) + " .nav-link", attr: { "aria-current": null } },
        ...sumExpect("Đang chọn: Sản phẩm"),
      ],
    },
  ],
  outcome:
    "Sắp thứ tự bằng dữ liệu order và duy trì aria-current cho một liên kết.",
  readResult: "Menu nội trang đã sắp thứ tự cùng mục đang chọn.",
  handleExplanation:
    "Menu chỉ nhận hash theo quy tắc bài; không đưa URL người dùng vào mã thực thi.",
  practice:
    "Sửa order của mục thứ hai thành 1 rồi kiểm tra nút Sửa vẫn trỏ đúng record-id.",
  challengeTitle: "Nhóm menu",
  challenge: "Thêm nhóm điều hướng chính/phụ và cho di chuyển mục giữa nhóm.",
  challengeCriterion: "ID liên kết không đổi khi đổi nhóm hoặc thứ tự.",
  domainCheck: check(
    "Đổi order của liên kết có đổi record-id không?",
    "Không, vị trí là thuộc tính có thể sửa của cùng liên kết",
    "Có, record-id phải bằng order",
    "Phải xóa toàn menu",
    "Chỉ cần đổi màu",
    "Danh tính ổn định giúp thao tác vẫn đúng sau khi sắp xếp lại DOM.",
  ),
});
addDomain({
  number: 50,
  slug: "accordion-builder",
  title: "Accordion Builder",
  description:
    "Biên tập các mục hỏi/đáp và chỉ mở một vùng nội dung tại một thời điểm.",
  realWorldProblem:
    "Trang hỗ trợ có nhiều câu hỏi; người biên tập cần tạo, sửa, xóa câu và thử cơ chế mở nội dung với trạng thái ARIA đúng.",
  fields: [
    field("name", "Tiêu đề mục"),
    field("content", "Nội dung", "textarea"),
  ],
  first: { name: "Mượn sách ở đâu?", content: "Tại quầy thư viện" },
  second: { name: "Gia hạn thế nào?", content: "Liên hệ thủ thư" },
  edited: {
    name: "Gia hạn trực tuyến?",
    content: "Đăng ký trên cổng thư viện",
  },
  validateCode: '  if (!data.content) return "Không hợp lệ: thiếu nội dung.";',
  createCode: '    card.dataset.open = "false";',
  extraData: 'open: card.dataset.open === "true"',
  detailCode: "data.content",
  customButtons: [["toggle", "Mở / Đóng nội dung"]],
  writeCode:
    '  const panel = card.querySelector(".record-detail"); panel.id = "accordion-panel-" + card.dataset.recordId; panel.hidden = card.dataset.open !== "true"; panel.setAttribute("role", "region");\n  const toggle = card.querySelector("[data-action=toggle]"); toggle.setAttribute("aria-expanded", String(!panel.hidden)); toggle.setAttribute("aria-controls", panel.id);',
  actionCode:
    '  if (button.dataset.action === "toggle") { const willOpen = card.dataset.open !== "true"; Array.from(list.children).forEach(function(node) { node.dataset.open = "false"; writeCard(node, readCard(node)); }); card.dataset.open = String(willOpen); writeCard(card, readCard(card)); refreshSummary(); }',
  summaryCode:
    '  summary.textContent = "Mục hỏi đáp: " + records.length + " · Đang mở: " + records.filter(function(item) { return item.open; }).length;',
  beforeEdit: [
    {
      name: "COMPONENT: mở mục đầu trước khi sửa mục khác",
      step: 3,
      category: "logic",
      actions: [click(row(1) + ' [data-action="toggle"]')],
      expect: [
        { selector: row(1) + " .record-detail", visible: true },
        {
          selector: row(1) + ' [data-action="toggle"]',
          attr: { "aria-expanded": "true" },
        },
      ],
    },
  ],
  domainTests: [
    {
      name: "COMPONENT: mở mục hai tự đóng mục một",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="toggle"]')],
      expect: [
        { selector: row(1) + " .record-detail", visible: false },
        {
          selector: row(2) + " .record-detail",
          visible: true,
          text: "Đăng ký trên cổng thư viện",
        },
        {
          selector: row(1) + ' [data-action="toggle"]',
          attr: { "aria-expanded": "false" },
        },
        ...sumExpect("Đang mở: 1"),
      ],
    },
  ],
  outcome:
    "Duy trì điều kiện tối đa một panel mở và đồng bộ aria-expanded/aria-controls.",
  readResult: "Tiêu đề các mục và nội dung của panel đang mở.",
  handleExplanation:
    "Handler đóng các mục trước khi mở mục đích; bản ghi nội dung vẫn giữ khi panel đóng.",
  practice: "Mở cùng một mục hai lần để kiểm tra lần sau đóng được nó.",
  challengeTitle: "Cho phép mở nhiều mục",
  challenge: "Thêm lựa chọn chế độ một mục hoặc nhiều mục mở cùng lúc.",
  challengeCriterion:
    "Chuyển về chế độ một mục phải đưa hệ thống về trạng thái hợp lệ.",
  domainCheck: check(
    "Panel đóng có nghĩa dữ liệu nội dung đã bị DELETE không?",
    "Không, dữ liệu còn nhưng không được hiển thị",
    "Có, phải CREATE lại mỗi lần mở",
    "Có, aria-expanded xóa dữ liệu",
    "Không còn ID",
    "Ẩn/hiện là trạng thái của component, không phải CRUD dữ liệu mục hỏi đáp.",
  ),
});
addDomain({
  number: 51,
  slug: "tab-builder",
  title: "Tab Builder",
  time: 55,
  description:
    "Tạo bộ tab từ dữ liệu với active ID, panel tương ứng và điều hướng bàn phím.",
  realWorldProblem:
    "Nhóm dự án cần các tab mô tả sản phẩm; sửa nội dung, chọn tab và xóa tab đang chọn phải để lại một trạng thái đọc hợp lệ.",
  fields: [
    field("name", "Nhãn tab"),
    field("content", "Nội dung panel", "textarea"),
  ],
  first: { name: "Giới thiệu", content: "Cổng học tập của lớp" },
  second: { name: "Tài nguyên", content: "Các liên kết tham khảo" },
  edited: { name: "Tài nguyên mới", content: "Ví dụ DOM và bài luyện" },
  validateCode:
    '  if (!data.content) return "Không hợp lệ: thiếu nội dung panel.";',
  extraData: "recordId: card.dataset.recordId",
  detailCode: '"Dữ liệu panel: " + data.content',
  extraHtml:
    '  <section aria-label="Xem thử bộ tab"><div id="tab-buttons" role="tablist" aria-label="Các mục"></div><div id="tab-panel" role="tabpanel"></div></section>',
  extraSelect:
    'const tabButtons = document.getElementById("tab-buttons");\nconst tabPanel = document.getElementById("tab-panel");\nlet activeId = null;',
  extraListen:
    'tabButtons.addEventListener("click", selectTab);\ntabButtons.addEventListener("keydown", navigateTabs);',
  summaryCode:
    '  if (!records.some(function(item) { return item.recordId === activeId; })) activeId = records.length ? records[0].recordId : null;\n  tabButtons.replaceChildren();\n  records.forEach(function(item) { const button = document.createElement("button"); button.type = "button"; button.id = "tab-" + item.recordId; button.dataset.tabId = item.recordId; button.textContent = item.name; button.setAttribute("role", "tab"); button.setAttribute("aria-controls", "tab-panel"); button.setAttribute("aria-selected", String(item.recordId === activeId)); button.tabIndex = item.recordId === activeId ? 0 : -1; tabButtons.append(button); });\n  const active = records.find(function(item) { return item.recordId === activeId; });\n  tabPanel.textContent = active ? active.content : "Chưa có tab";\n  if (active) tabPanel.setAttribute("aria-labelledby", "tab-" + active.recordId); else tabPanel.removeAttribute("aria-labelledby");\n  summary.textContent = "Tab: " + records.length + " · Đang đọc: " + (active ? active.name : "chưa có");',
  extraFunctions:
    'function selectTab(event) { const button = event.target.closest("button[data-tab-id]"); if (!button || !tabButtons.contains(button)) return; activeId = button.dataset.tabId; refreshSummary(); document.getElementById("tab-" + activeId).focus(); }\nfunction navigateTabs(event) { if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return; const cards = Array.from(list.children); if (!cards.length) return; event.preventDefault(); let index = cards.findIndex(function(card) { return card.dataset.recordId === activeId; }); if (event.key === "Home") index = 0; else if (event.key === "End") index = cards.length - 1; else index = (index + (event.key === "ArrowRight" ? 1 : -1) + cards.length) % cards.length; activeId = cards[index].dataset.recordId; refreshSummary(); document.getElementById("tab-" + activeId).focus(); }',
  domainTests: [
    {
      name: "COMPONENT: đọc panel thứ hai bằng tab thật",
      step: 3,
      category: "logic",
      actions: [click("#tab-2")],
      expect: [
        { selector: "#tab-panel", text: "Ví dụ DOM và bài luyện" },
        { selector: "#tab-2", attr: { "aria-selected": "true" } },
      ],
    },
    {
      name: "A11Y: Home chọn tab đầu bằng bàn phím",
      step: 3,
      category: "logic",
      actions: [{ type: "key", selector: "#tab-2", key: "Home" }],
      expect: [
        { selector: "#tab-1", attr: { "aria-selected": "true" } },
        { selector: "#tab-panel", text: "Cổng học tập của lớp" },
      ],
    },
  ],
  deletedExpect: [
    { selector: "#tab-panel", text: "Ví dụ DOM và bài luyện" },
    { selector: "#tab-2", attr: { "aria-selected": "true" } },
  ],
  outcome: "Giữ activeId hợp lệ sau CRUD và hỗ trợ Home/End/mũi tên.",
  readResult: "Một panel tương ứng tab đang chọn, có role và thuộc tính ARIA.",
  handleExplanation:
    "Khi xóa tab hiện hành, refreshSummary chọn ID còn lại thay vì để panel trỏ tới một ID đã mất.",
  practice:
    "Xóa tab đang chọn và kiểm tra cả aria-selected lẫn aria-labelledby.",
  challengeTitle: "Nhớ tab đang đọc",
  challenge:
    "Giữ active ID khi sắp xếp hoặc đổi tên tab; chỉ chọn fallback khi ID không còn.",
  challengeCriterion:
    "Đổi vị trí không làm người dùng nhảy sang nội dung khác.",
  eventMappings: [
    {
      element: "#tab-buttons",
      event: "click / keydown",
      handler: "selectTab / navigateTabs",
      result: "Chọn activeId và đưa focus tới tab phù hợp.",
    },
  ],
  domainCheck: check(
    "Xóa tab đang đọc cần làm gì với activeId?",
    "Chọn một ID còn tồn tại hoặc null nếu rỗng",
    "Giữ ID đã xóa mãi",
    "Đổi activeId thành tên tùy ý",
    "Tắt toàn bộ bàn phím",
    "Panel và trạng thái ARIA cần luôn tham chiếu dữ liệu đang tồn tại.",
  ),
});
addDomain({
  number: 52,
  slug: "dashboard-widgets",
  title: "Dashboard Widget Builder",
  description:
    "Tạo widget KPI với giá trị và mục tiêu, suy ra tỷ lệ hoàn thành riêng từng widget.",
  realWorldProblem:
    "Ban học tập muốn các ô chỉ số sách đọc và bài luyện; thay mục tiêu của một widget phải tính lại phần trăm của đúng ô đó.",
  fields: [
    field("name", "Tên chỉ số"),
    field("value", "Giá trị hiện tại", "number", 0),
    field("target", "Mục tiêu", "number", 100),
  ],
  first: { name: "Sách đã đọc", value: 30, target: 100 },
  second: { name: "Bài luyện", value: 50, target: 200 },
  edited: { name: "Bài luyện cập nhật", value: 100, target: 200 },
  validateCode: validNonnegative(["value"]) + validPositive(["target"]),
  detailCode:
    'data.value + "/" + data.target + " · " + Math.round(data.value / data.target * 100) + "%"',
  createCode:
    '    const progress = document.createElement("progress"); progress.className = "widget-progress"; progress.max = 100; progress.setAttribute("aria-label", "Tiến độ chỉ số"); card.append(progress);',
  writeCode:
    '  card.querySelector(".widget-progress").value = Math.min(100, Math.round(data.value / data.target * 100));',
  summaryCode: '  summary.textContent = "Widgets: " + records.length;',
  firstExpect: [
    { selector: row(1) + " .widget-progress", attr: { value: "30" } },
  ],
  secondExpect: [
    { selector: row(2) + " .widget-progress", attr: { value: "25" } },
  ],
  editedExpect: [
    { selector: row(2) + " .widget-progress", attr: { value: "50" } },
  ],
  beforeEdit: [
    {
      name: "VALIDATION: mục tiêu 0 không tạo widget",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Mục tiêu sai"),
        input("value", 10),
        input("target", 0),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "Không hợp lệ" },
      ],
    },
  ],
  outcome: "Tách giá trị thật, mục tiêu và tỷ lệ hiển thị đã giới hạn.",
  readResult: "Các widget với value/target và thanh phần trăm riêng.",
  handleExplanation:
    "Không cộng bừa chỉ số khác đơn vị; summary đếm widget, từng card tự tính tỷ lệ của nó.",
  practice:
    "Thử value lớn hơn target để so sánh số thật với giới hạn thanh 100%.",
  challengeTitle: "Đổi cách trình bày KPI",
  challenge:
    "Cho chọn widget dạng số hoặc thanh tiến độ mà giữ nguyên dữ liệu và CRUD.",
  challengeCriterion: "Đổi dạng xem không làm mất value, target hoặc ID.",
  domainCheck: check(
    "Value=50, target=200 cho tỷ lệ nào?",
    "25%",
    "50%",
    "200%",
    "250%",
    "Tỷ lệ được tính bằng value chia target rồi nhân 100.",
  ),
});
addDomain({
  number: 53,
  slug: "product-catalog",
  title: "Product Catalog",
  time: 50,
  description:
    "Biên tập sản phẩm, tìm theo tên và sắp giá mà không mất dữ liệu bị lọc.",
  realWorldProblem:
    "Quầy sách cần danh mục có nhóm hàng và giá; khi một giá được sửa, thứ tự giá phải cập nhật và tìm kiếm vẫn chỉ là cách đọc danh mục.",
  fields: [
    field("name", "Tên sản phẩm"),
    field("price", "Giá", "number", 0),
    field("category", "Nhóm hàng", "text", "Sách"),
  ],
  first: { name: "Dế Mèn", price: 65000, category: "Văn học" },
  second: { name: "Sổ luyện JS", price: 90000, category: "Học tập" },
  edited: { name: "Sổ luyện DOM", price: 50000, category: "Học tập" },
  validateCode:
    validPositive(["price"]) +
    '\n  if (!data.category) return "Không hợp lệ: thiếu nhóm hàng.";',
  detailCode: 'data.category + " · Giá: " + data.price',
  extraHtml:
    '  <label for="catalog-search">Tìm tên</label><input id="catalog-search" type="search">\n  <label for="price-sort">Sắp giá</label><select id="price-sort"><option value="asc">Tăng dần</option><option value="desc">Giảm dần</option></select>',
  extraSelect:
    'const catalogSearch = document.getElementById("catalog-search");\nconst priceSort = document.getElementById("price-sort");',
  extraListen:
    'catalogSearch.addEventListener("input", refreshSummary);\npriceSort.addEventListener("change", refreshSummary);',
  summaryCode:
    '  const query = catalogSearch.value.trim().toLowerCase();\n  Array.from(list.children).forEach(function(card) { card.hidden = !card.dataset.name.toLowerCase().includes(query); });\n  Array.from(list.children).sort(function(a, b) { return (Number(a.dataset.price) - Number(b.dataset.price)) * (priceSort.value === "asc" ? 1 : -1); }).forEach(function(card) { list.append(card); });\n  const count = records.filter(function(item) { return item.name.toLowerCase().includes(query); }).length;\n  summary.textContent = "Kết quả: " + count + "/" + records.length;',
  editedExpect: [
    {
      selector: "#list .record:first-child .record-title",
      text: "Sổ luyện DOM",
    },
  ],
  domainTests: [
    {
      name: "CATALOG: lọc tên không xóa sản phẩm khác",
      step: 3,
      category: "logic",
      actions: [{ type: "input", selector: "#catalog-search", value: "dế" }],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: row(1), visible: true },
        { selector: row(2), visible: false },
        ...sumExpect("1/2"),
      ],
    },
    {
      name: "CATALOG: bỏ lọc và đảo thứ tự giá",
      step: 3,
      category: "logic",
      actions: [
        { type: "input", selector: "#catalog-search", value: "" },
        change("#price-sort", "desc"),
      ],
      expect: [
        { selector: row(2), visible: true },
        { selector: "#list .record:first-child .record-title", text: "Dế Mèn" },
        ...sumExpect("2/2"),
      ],
    },
  ],
  outcome: "Sắp xếp số theo giá và giữ danh tính sản phẩm sau lọc.",
  readResult: "Danh mục theo truy vấn hiện tại và thứ tự giá đã chọn.",
  handleExplanation:
    "Chuỗi giá trong dataset được đổi thành Number trước khi so sánh để tránh sắp từ điển.",
  practice: "Thử giá 9000 và 10000 để phát hiện sort chuỗi thay vì sort số.",
  challengeTitle: "Lọc theo nhóm và khoảng giá",
  challenge: "Kết hợp tên, nhóm hàng và min/max bằng điều kiện đồng thời.",
  challengeCriterion:
    "Xóa bộ lọc khôi phục mọi sản phẩm còn tồn tại, không tạo bản sao.",
  domainCheck: check(
    'Sắp giá dạng chuỗi "9000" và "10000" có nguy cơ gì?',
    "Thứ tự từ điển khác thứ tự số",
    "Luôn đúng như số",
    "Xóa mọi giá",
    "Tự chuyển mọi giá sang tiền tệ",
    "Cần Number và comparator số khi dữ liệu được lưu dưới dạng chuỗi trong dataset.",
  ),
});
addDomain({
  number: 54,
  slug: "mini-blog",
  title: "Mini Blog Editor",
  time: 50,
  description:
    "Quản lý bài viết nháp/xuất bản và xem trước nội dung văn bản an toàn.",
  realWorldProblem:
    "Câu lạc bộ cần biên tập bài giới thiệu; sửa nội dung không được vô tình đổi trạng thái xuất bản, và bản xem trước phải theo bài đang chọn.",
  fields: [
    field("name", "Tiêu đề bài"),
    field("body", "Nội dung bài", "textarea"),
  ],
  first: { name: "Ngày hội đọc sách", body: "Lịch sinh hoạt của câu lạc bộ" },
  second: { name: "Góc lập trình", body: "Các bài thực hành DOM" },
  edited: {
    name: "Góc lập trình mới",
    body: "<b>DOM là dữ liệu tương tác</b>",
  },
  validateCode:
    '  if (!data.body) return "Không hợp lệ: nội dung bài không được trống.";',
  createCode: '    card.dataset.published = "false";',
  extraData:
    'published: card.dataset.published === "true", recordId: card.dataset.recordId',
  detailCode:
    '(card.dataset.published === "true" ? "Đã xuất bản" : "Bản nháp") + " · " + data.body.length + " ký tự"',
  customButtons: [
    ["publish", "Đổi Nháp / Xuất bản"],
    ["preview", "Xem trước bài này"],
  ],
  extraHtml:
    '  <section id="post-preview" class="card" aria-label="Xem trước bài viết"><h3 id="preview-title">Chưa chọn bài</h3><p id="preview-body"></p></section>',
  extraSelect:
    'const postPreview = document.getElementById("post-preview");\nconst previewTitle = document.getElementById("preview-title");\nconst previewBody = document.getElementById("preview-body");',
  actionCode:
    '  if (button.dataset.action === "publish") { card.dataset.published = String(card.dataset.published !== "true"); writeCard(card, readCard(card)); refreshSummary(); }\n  if (button.dataset.action === "preview") { postPreview.dataset.recordId = card.dataset.recordId; refreshSummary(); }',
  summaryCode:
    '  summary.textContent = "Bài viết: " + records.length + " · Đã xuất bản: " + records.filter(function(item) { return item.published; }).length;\n  const preview = records.find(function(item) { return item.recordId === postPreview.dataset.recordId; });\n  previewTitle.textContent = preview ? preview.name : "Chưa chọn bài";\n  previewBody.textContent = preview ? preview.body : "";',
  beforeEdit: [
    {
      name: "BLOG: xuất bản riêng bài thứ hai",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="publish"]')],
      expect: [
        { selector: row(2) + " .record-detail", includes: "Đã xuất bản" },
        { selector: row(1) + " .record-detail", includes: "Bản nháp" },
        ...sumExpect("Đã xuất bản: 1"),
      ],
    },
  ],
  editedExpect: [
    { selector: row(2) + " .record-detail", includes: "Đã xuất bản" },
  ],
  domainTests: [
    {
      name: "BLOG: preview hiện dữ liệu chữ, không parse thẻ b",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="preview"]')],
      expect: [
        { selector: "#preview-title", text: "Góc lập trình mới" },
        { selector: "#preview-body", text: "<b>DOM là dữ liệu tương tác</b>" },
        { selector: "#preview-body b", count: 0 },
      ],
    },
  ],
  deletedExpect: sumExpect("Đã xuất bản: 1"),
  outcome: "Giữ trạng thái xuất bản khi sửa và xem trước bằng textContent.",
  readResult: "Số bài đã xuất bản và nội dung bài đang xem trước.",
  handleExplanation:
    "Trạng thái published được tạo một lần; preview đọc lại theo recordId để đồng bộ với dữ liệu hiện tại.",
  practice:
    "Nhập nội dung có dấu < và > để xác nhận preview không diễn giải thành HTML.",
  challengeTitle: "Trích đoạn bài viết",
  challenge:
    "Thêm phần mô tả ngắn suy ra từ nội dung, có giới hạn ký tự và dấu ba chấm.",
  challengeCriterion:
    "Sửa body làm trích đoạn đổi tự động mà không sửa body gốc.",
  domainCheck: check(
    "Vì sao preview dùng textContent với nội dung tự nhập?",
    "Để giữ dữ liệu là chữ, không tự diễn giải markup",
    "Để mọi thẻ b tự tạo",
    "Để xóa trạng thái nháp",
    "Để gọi script người dùng",
    "Preview văn bản không cần parse HTML không tin cậy.",
  ),
});
addDomain({
  number: 55,
  slug: "bookmark-manager",
  title: "Bookmark Manager",
  time: 50,
  description:
    "Quản lý URL HTTP(S), nhãn và trạng thái yêu thích với bộ lọc theo tag.",
  realWorldProblem:
    "Nhóm học cần kho liên kết có tag; một URL nguy hiểm hoặc trùng không được thêm, còn lọc tag không được làm mất bookmark.",
  fields: [
    field("name", "Tên liên kết"),
    field("url", "URL HTTP(S)"),
    field("tags", "Tag, ngăn bằng dấu phẩy"),
  ],
  first: {
    name: "MDN DOM",
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
    tags: "dom,js",
  },
  second: {
    name: "MDN Modules",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    tags: "js",
  },
  edited: {
    name: "Modules tham khảo",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    tags: "module,js",
  },
  validateCode:
    '  let parsed;\n  try { parsed = new URL(data.url); } catch (error) { return "Không hợp lệ: URL không đọc được."; }\n  if (!["http:", "https:"].includes(parsed.protocol)) return "Không hợp lệ: chỉ nhận HTTP(S).";\n  if (Array.from(list.children).some(function(card) { return card.dataset.recordId !== editingId && new URL(card.dataset.url).href === parsed.href; })) return "Không hợp lệ: URL đã tồn tại.";\n  if (!data.tags) return "Không hợp lệ: cần ít nhất một tag.";',
  createCode:
    '    card.dataset.favorite = "false";\n    const link = document.createElement("a"); link.className = "bookmark-link"; link.target = "_blank"; link.rel = "noopener noreferrer"; card.append(link);',
  extraData: 'favorite: card.dataset.favorite === "true"',
  detailCode:
    '"Tag: " + data.tags + (card.dataset.favorite === "true" ? " · Yêu thích" : "")',
  customButtons: [["favorite", "Đổi Yêu thích"]],
  writeCode:
    '  const link = card.querySelector(".bookmark-link"); link.href = data.url; link.textContent = "Mở " + data.name;\n  card.classList.toggle("selected", card.dataset.favorite === "true");',
  actionCode:
    '  if (button.dataset.action === "favorite") { card.dataset.favorite = String(card.dataset.favorite !== "true"); writeCard(card, readCard(card)); refreshSummary(); }',
  extraHtml:
    '  <label for="tag-filter">Lọc tag chính xác (để trống xem tất cả)</label><input id="tag-filter">',
  extraSelect: 'const tagFilter = document.getElementById("tag-filter");',
  extraListen: 'tagFilter.addEventListener("input", refreshSummary);',
  summaryCode:
    '  const tag = tagFilter.value.trim().toLowerCase();\n  let visible = 0;\n  Array.from(list.children).forEach(function(card) { const tags = card.dataset.tags.toLowerCase().split(",").map(function(item) { return item.trim(); }); card.hidden = tag !== "" && !tags.includes(tag); if (!card.hidden) visible++; });\n  summary.textContent = "Đang xem: " + visible + "/" + records.length + " · Yêu thích: " + records.filter(function(item) { return item.favorite; }).length;',
  beforeEdit: [
    {
      name: "VALIDATION: chặn URL javascript",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Nguy hiểm"),
        input("url", "javascript:alert(1)"),
        input("tags", "js"),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "HTTP(S)" },
      ],
    },
  ],
  domainTests: [
    {
      name: "BOOKMARK: yêu thích riêng liên kết thứ hai",
      step: 3,
      category: "logic",
      actions: [click(row(2) + ' [data-action="favorite"]')],
      expect: [
        { selector: row(2), classes: ["selected"] },
        ...sumExpect("Yêu thích: 1"),
      ],
    },
    {
      name: "BOOKMARK: lọc token tag, không tìm chuỗi tùy tiện",
      step: 3,
      category: "logic",
      actions: [{ type: "input", selector: "#tag-filter", value: "dom" }],
      expect: [
        { selector: row(1), visible: true },
        { selector: row(2), visible: false },
        ...sumExpect("1/2"),
      ],
    },
    {
      name: "BOOKMARK: bỏ lọc phục hồi liên kết",
      step: 3,
      category: "logic",
      actions: [{ type: "input", selector: "#tag-filter", value: "" }],
      expect: [
        { selector: row(2), visible: true },
        {
          selector: row(2) + " .bookmark-link",
          attr: {
            href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
          },
        },
      ],
    },
  ],
  deletedExpect: sumExpect("Yêu thích: 1"),
  outcome:
    "Kiểm tra giao thức URL, lọc theo token tag và giữ trạng thái yêu thích.",
  readResult: "Các bookmark khớp tag và tổng số liên kết yêu thích.",
  handleExplanation:
    "URL được parse và cho phép HTTP(S) rõ ràng trước khi gán href; tag được tách theo dấu phẩy.",
  practice:
    "Thử javascript:, URL sai cú pháp và hai URL giống nhau trước khi thêm bộ lọc.",
  challengeTitle: "Bộ lọc yêu thích kết hợp tag",
  challenge:
    "Thêm lựa chọn chỉ xem yêu thích và kết hợp với tag bằng điều kiện AND.",
  challengeCriterion:
    "Bỏ yêu thích trong lúc lọc làm mục biến mất khỏi kết quả nhưng không xóa dữ liệu.",
  domainCheck: check(
    "Nhãn đẹp có làm URL javascript: an toàn để gán vào href không?",
    "Không, phải kiểm tra giao thức của URL",
    "Có nếu dùng textContent cho nhãn",
    "Có nếu thẻ a có class",
    "Có nếu URL được nhập bằng input",
    "Kiểm tra dữ liệu văn bản và kiểm tra giao thức URL là hai yêu cầu khác nhau.",
  ),
});
addDomain({
  number: 56,
  slug: "student-portfolio",
  title: "Student Portfolio Builder",
  time: 50,
  description:
    "Quản lý dự án cá nhân và suy ra tập kỹ năng duy nhất từ các công nghệ trong dự án.",
  realWorldProblem:
    "Sinh viên muốn giới thiệu dự án và kỹ năng; khi một dự án bị xóa, kỹ năng chỉ xuất hiện ở dự án đó cũng phải được bỏ khỏi phần tổng hợp.",
  fields: [
    field("name", "Tên dự án"),
    field("technologies", "Công nghệ, ngăn bằng dấu phẩy"),
    field("url", "URL dự án HTTP(S)"),
  ],
  first: {
    name: "Trang lớp học",
    technologies: "HTML,CSS",
    url: "https://example.edu/lop",
  },
  second: {
    name: "Giỏ sách",
    technologies: "CSS,JavaScript",
    url: "https://example.edu/gio",
  },
  edited: {
    name: "Giỏ sách DOM",
    technologies: "JavaScript,DOM",
    url: "https://example.edu/gio-dom",
  },
  validateCode:
    '  if (!data.technologies.split(",").some(function(item) { return item.trim(); })) return "Không hợp lệ: cần công nghệ.";\n  try { if (!["http:", "https:"].includes(new URL(data.url).protocol)) return "Không hợp lệ: chỉ nhận HTTP(S)."; } catch (error) { return "Không hợp lệ: URL dự án."; }',
  createCode:
    '    const link = document.createElement("a"); link.className = "project-link"; link.target = "_blank"; link.rel = "noopener noreferrer"; card.append(link);',
  detailCode: '"Công nghệ: " + data.technologies',
  writeCode:
    '  const link = card.querySelector(".project-link"); link.href = data.url; link.textContent = "Xem dự án " + data.name;',
  extraHtml: '  <p id="skills" aria-live="polite"></p>',
  extraSelect: 'const skillsOutput = document.getElementById("skills");',
  summaryCode:
    '  const skills = new Set();\n  records.forEach(function(item) { item.technologies.split(",").forEach(function(skill) { if (skill.trim()) skills.add(skill.trim()); }); });\n  skillsOutput.textContent = "Kỹ năng: " + Array.from(skills).sort().join(", ");\n  summary.textContent = "Dự án: " + records.length + " · Kỹ năng duy nhất: " + skills.size;',
  secondExpect: sumExpect("Kỹ năng duy nhất: 3"),
  editedExpect: sumExpect("Kỹ năng duy nhất: 4"),
  deletedExpect: [
    { selector: "#skills", text: "Kỹ năng: DOM, JavaScript" },
    ...sumExpect("Kỹ năng duy nhất: 2"),
  ],
  outcome:
    "Dùng Set cho dữ liệu dẫn xuất và cập nhật kỹ năng sau UPDATE/DELETE dự án.",
  readResult: "Danh sách dự án, URL và tập kỹ năng không trùng.",
  handleExplanation:
    "Mỗi lần dữ liệu đổi, dựng tập kỹ năng mới từ các dự án còn lại; không tích lũy Set cũ mãi.",
  practice:
    "Dùng CSS ở hai dự án rồi xóa một dự án để thấy CSS còn nếu vẫn có dự án khác dùng.",
  challengeTitle: "Mức độ thành thạo theo dự án",
  challenge:
    "Thống kê số dự án sử dụng từng công nghệ thay vì chỉ liệt kê duy nhất.",
  challengeCriterion:
    "Sửa technologies làm số lượng theo kỹ năng tăng/giảm đúng.",
  languageConcepts: ["Set", "split"],
  foundationIds: ["f-dom", "f-render", "f-events", "f-set-map"],
  domainCheck: check(
    "Xóa dự án cuối cùng dùng CSS cần làm gì với danh sách kỹ năng?",
    "Tính lại và bỏ CSS nếu không còn dự án nào dùng",
    "Giữ CSS mãi trong Set cũ",
    "Xóa mọi kỹ năng khác",
    "Đổi CSS thành HTML",
    "Danh sách kỹ năng là kết quả dẫn xuất từ các dự án hiện tại, không phải lịch sử từng thêm.",
  ),
});

function stateSource(c, storage) {
  const declarations = c.fields
    .map(
      (f) => `const ${f.key}Input = document.getElementById("entry-${f.key}");`,
    )
    .join("\n");
  const read = c.fields
    .map(
      (f) =>
        `${f.key}: ${f.type === "number" ? `Number(${f.key}Input.value)` : `${f.key}Input.value.trim()`}`,
    )
    .join(", ");
  const fill = c.fields
    .map((f) => `  ${f.key}Input.value = item.${f.key};`)
    .join("\n");
  const reset = c.fields
    .map((f) => `  ${f.key}Input.value = ${JSON.stringify(String(f.value))};`)
    .join("\n");
  return `// Bài toán: ${c.realWorldProblem}\n\n// STEP 1: SELECT — DOM là nơi hiển thị; records mới là dữ liệu nguồn.\n${declarations}\nconst saveButton = document.getElementById("save");\nconst cancelButton = document.getElementById("cancel");\nconst list = document.getElementById("list");\nconst summary = document.getElementById("summary");\nconst message = document.getElementById("message");\n${storage ? 'const reloadButton = document.getElementById("reload");\nconst resetButton = document.getElementById("reset-storage");\nconst STORAGE_KEY = "js-studio:p58:notes";' : 'const statusFilter = document.getElementById("status-filter");'}\nlet records = [];\nlet editingId = null;\nlet nextId = 1;\n\n// STEP 2: LISTEN — handler nhận sự kiện; không gọi ngay khi đăng ký.\nsaveButton.addEventListener("click", saveRecord);\ncancelButton.addEventListener("click", resetEditor);\nlist.addEventListener("click", handleRecordAction);\n${storage ? 'reloadButton.addEventListener("click", loadRecords);\nresetButton.addEventListener("click", clearLessonStorage);\nloadRecords();' : 'statusFilter.addEventListener("change", render);\nrender();'}\n\n// STEP 3: HANDLE — CRUD trên array/object rồi render lại theo ID ổn định.\nfunction readInput() { return {${read}}; }\nfunction validate(data) {\n  if (!data.name) return "Không hợp lệ: nội dung chính không được trống.";\n${c.stateValidate || ""}\n  return "";\n}\nfunction saveRecord() {\n  const data = readInput();\n  const error = validate(data);\n  if (error) { message.textContent = error; return; }\n  if (editingId) {\n    records = records.map(function(item) { return item.id === editingId ? Object.assign({}, item, data) : item; });\n  } else {\n    records.push(Object.assign({id: String(nextId++)${c.stateDefaults ? ", " + c.stateDefaults : ""}}, data));\n  }\n  resetEditor();\n  render();\n  message.textContent = ${storage ? 'persist() ? "Đã lưu ghi chú vào LocalStorage." : "Không lưu bền được; dữ liệu hiện chỉ còn trong bộ nhớ."' : '"Đã lưu đúng bản ghi trong mảng."'};\n}\nfunction render() {\n  list.replaceChildren();\n  const visible = ${storage ? "records" : 'records.filter(function(item) { return statusFilter.value === "all" || (statusFilter.value === "done" ? item.done : !item.done); })'};\n  visible.forEach(function(item) {\n    const card = document.createElement("article"); card.className = "record card"; card.dataset.recordId = item.id;\n    const heading = document.createElement("h3"); heading.className = "record-title"; heading.textContent = item.name;\n    const detail = document.createElement("p"); detail.className = "record-detail"; detail.textContent = ${c.stateDetail};\n    card.append(heading, detail);\n    addButton(card, "edit", "Sửa"); addButton(card, "delete", "Xóa");\n${storage ? "" : '    addButton(card, "toggle", item.done ? "Đánh dấu chưa xong" : "Đánh dấu hoàn thành");\n    card.classList.toggle("done", item.done);'}\n    list.append(card);\n  });\n${c.stateSummary}\n}\nfunction addButton(card, action, label) { const button = document.createElement("button"); button.type = "button"; button.dataset.action = action; button.textContent = label; card.append(button); }\nfunction handleRecordAction(event) {\n  const button = event.target.closest("button[data-action]");\n  if (!button || !list.contains(button)) return;\n  const id = button.closest(".record").dataset.recordId;\n  const item = records.find(function(record) { return record.id === id; });\n  if (!item) return;\n  if (button.dataset.action === "edit") { beginEdit(item); return; }\n  if (button.dataset.action === "delete") {\n    records = records.filter(function(record) { return record.id !== id; });\n    if (editingId === id) resetEditor();\n    render();\n    message.textContent = ${storage ? 'persist() ? "Đã xóa khỏi LocalStorage." : "Đã xóa trong bộ nhớ nhưng lưu bền thất bại."' : '"Đã xóa đúng ID khỏi mảng."'};\n    return;\n  }\n${storage ? "" : '  if (button.dataset.action === "toggle") { item.done = !item.done; render(); }'}\n}\nfunction beginEdit(item) {\n  editingId = item.id;\n${fill}\n  saveButton.textContent = "Lưu thay đổi"; nameInput.focus();\n}\nfunction resetEditor() {\n  editingId = null;\n${reset}\n  saveButton.textContent = "Thêm";\n}\n${storage ? 'function persist() {\n  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); return true; }\n  catch (error) { console.error("Không lưu được ghi chú", error.message); return false; }\n}\nfunction loadRecords() {\n  try {\n    const raw = localStorage.getItem(STORAGE_KEY);\n    const parsed = raw === null ? [] : JSON.parse(raw);\n    if (!Array.isArray(parsed) || !parsed.every(function(item) { return item && typeof item.id === "string" && /^\\d+$/.test(item.id) && typeof item.name === "string" && item.name.trim() && typeof item.body === "string" && item.body.trim(); })) throw new Error("Sai cấu trúc ghi chú");\n    records = parsed;\n    nextId = records.reduce(function(max, item) { return Math.max(max, Number(item.id)); }, 0) + 1;\n    resetEditor(); render(); message.textContent = "Đã đọc bộ nhớ: " + records.length + " ghi chú.";\n  } catch (error) { records = []; nextId = 1; resetEditor(); render(); message.textContent = "Không đọc được dữ liệu lưu; chưa ghi đè dữ liệu cũ."; }\n}\nfunction clearLessonStorage() {\n  try { localStorage.removeItem(STORAGE_KEY); records = []; nextId = 1; resetEditor(); render(); message.textContent = "Đã xóa riêng dữ liệu bài ghi chú."; }\n  catch (error) { message.textContent = "Không thể xóa bộ nhớ bài này."; }\n}' : ""}`;
}
function dataProblem(c, js, crudType) {
  const base = domProblem({
    mistakeSymptom: "DOM khác dữ liệu nguồn sau khi render.",
    mistakeCause: "Sửa node nhưng không cập nhật nguồn dữ liệu.",
    mistakeDiagnose: "Đọc lại hoặc gọi render rồi đối chiếu bản ghi đã sửa.",
    hint: "Nguồn dữ liệu và ID phải được xác định trước thao tác DOM.",
    mistakeFix: "CRUD đúng nguồn dữ liệu trước, sau đó render.",
    teacherQuestion:
      "Nguồn dữ liệu của bài này là gì và DOM có thể dựng lại từ đâu?",
    ...c,
  });
  base.level = 5;
  base.crudType = crudType;
  base.js = js;
  base.brokenCode = js.replace(
    "heading.textContent = item.name;",
    'heading.textContent = "Nội dung cố định — đang lỗi";',
  );
  base.step1.explanation =
    "Chọn các trường biểu mẫu cùng vùng danh sách, phản hồi và điều khiển đọc dữ liệu. DOM là đầu vào/đầu ra, không còn là kho dữ liệu chính. " +
    c.dataExplanation;
  base.step3.explanation =
    c.dataExplanation +
    " Mỗi thao tác giữ ID, kiểm tra đầu vào trước khi thay đổi dữ liệu và dựng lại giao diện từ kết quả hợp lệ.";
  base.step3.focus = [
    "function saveRecord",
    "function render",
    "function validate",
  ];
  base.crudOperations.forEach((operation) => {
    operation.input = "ID ổn định và bản ghi trong " + c.dataSource;
    operation.result = c.dataExplanation;
    if (operation.operation === "READ") {
      operation.handler = crudType === "memory" ? "render" : "loadRecords";
      operation.element = crudType === "memory" ? "#list, #summary" : "#reload";
    }
  });
  base.checks[0] = check(
    "Vì sao cần cập nhật nguồn dữ liệu trước khi render?",
    "Để lần dựng lại phản ánh thao tác vừa thực hiện",
    "Để mất ID cũ",
    "Vì DOM không có textContent",
    "Để bỏ qua validation",
    "Nếu chỉ sửa DOM, lần render hoặc đọc lại từ nguồn có thể làm mất thay đổi.",
  );
  base.storage = crudType === "storage";
  base.mockApi = crudType === "api";
  return base;
}
const todoData = {
  number: 57,
  slug: "todo-data-state",
  title: "To-do List 2.0 — Array và Object",
  time: 50,
  description:
    "Tách trạng thái công việc khỏi DOM, CRUD theo ID rồi render danh sách đang lọc.",
  realWorldProblem:
    "Danh sách việc cần lọc Đã xong/Chưa xong; dữ liệu phải giữ được ngay cả khi card tạm không tồn tại trong DOM.",
  fields: [
    field("name", "Nội dung công việc"),
    field("priority", "Ưu tiên", "text", "normal", [
      ["normal", "Bình thường"],
      ["high", "Cao"],
    ]),
  ],
  first: { name: "Đọc tài liệu", priority: "normal" },
  second: { name: "Luyện DOM", priority: "normal" },
  edited: { name: "Luyện DOM đầy đủ", priority: "high" },
  detailCode: "data.priority",
  summaryCode: "  summary.textContent = records.length;",
  stateDefaults: "done: false",
  stateDetail: 'item.priority + (item.done ? " · Đã xong" : " · Chưa xong")',
  stateSummary:
    '  summary.textContent = "Đang xem: " + visible.length + "/" + records.length + " · Đã xong: " + records.filter(function(item) { return item.done; }).length;',
  extraHtml:
    '  <label for="status-filter">Trạng thái đang xem</label><select id="status-filter"><option value="all">Tất cả</option><option value="active">Chưa xong</option><option value="done">Đã xong</option></select>',
  domainTests: [
    {
      name: "DATA: đổi trạng thái bản ghi trong mảng",
      step: 3,
      category: "logic",
      actions: [click(row(1) + ' [data-action="toggle"]')],
      expect: [
        { selector: row(1), classes: ["done"] },
        ...sumExpect("Đã xong: 1"),
      ],
    },
    {
      name: "DATA: lọc render một mục nhưng vẫn giữ tổng hai",
      step: 3,
      category: "logic",
      actions: [change("#status-filter", "done")],
      expect: [
        { selector: "#list .record", count: 1 },
        { selector: row(2), count: 0 },
        ...sumExpect("1/2"),
      ],
    },
    {
      name: "DATA: bỏ lọc dựng lại mục chưa xong từ state",
      step: 3,
      category: "logic",
      actions: [change("#status-filter", "all")],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: row(2), includes: "high" },
      ],
    },
  ],
  deletedExpect: sumExpect("Đã xong: 0"),
  dataSource: "mảng records trong bộ nhớ",
  dataExplanation:
    "Records là mảng object; render có thể xóa và dựng toàn bộ card mà không mất các việc đang bị lọc.",
  outcome:
    "Giữ dữ liệu ngoài DOM và thao tác bằng ID, không dựa vào chỉ số của mảng sau lọc.",
  readResult: "Danh sách được lọc từ records và tổng số công việc thật.",
  handleExplanation: "Array là nguồn chính.",
  practice:
    "Chuyển logic xóa sang filter theo id rồi kiểm tra lại sau khi đổi bộ lọc.",
  challengeTitle: "Hoàn tác xóa",
  challenge:
    "Lưu một bản ghi vừa xóa và khôi phục đúng dữ liệu cùng ID khi người dùng hoàn tác.",
  challengeCriterion: "Hoàn tác không tạo hai bản ghi cùng ID.",
  foundationIds: ["f-arrays", "f-objects", "f-render", "f-events"],
  languageConcepts: ["array", "object", "map", "filter"],
  prerequisites: ["p21", "p33"],
  domainCheck: check(
    "Vì sao mục bị lọc vẫn xuất hiện lại khi bỏ lọc?",
    "Nó vẫn nằm trong records, chỉ DOM của kết quả bị dựng lại",
    "Trình duyệt tự tải lại HTML gốc",
    "CSS luôn ghi mảng mới",
    "Mục bị xóa rồi tự xuất hiện ngẫu nhiên",
    "Lọc là READ trên một phần dữ liệu, không phải DELETE khỏi nguồn.",
  ),
};
PROBLEMS.push(dataProblem(todoData, stateSource(todoData, false), "memory"));
const storageData = {
  number: 58,
  slug: "notes-localstorage",
  title: "Personal Notes 2.0 — LocalStorage",
  time: 55,
  description:
    "CRUD ghi chú, tuần tự hóa JSON và đọc lại qua LocalStorage của bài.",
  realWorldProblem:
    "Người học cần ghi chú còn sau lần tải lại; dữ liệu lưu hỏng phải được báo mà không âm thầm ghi đè ngay.",
  fields: [
    field("name", "Tiêu đề ghi chú"),
    field("body", "Nội dung", "textarea"),
  ],
  first: { name: "Ý tưởng", body: "Làm thí nghiệm DOM" },
  second: { name: "Cần nhớ", body: "Giữ ID ổn định" },
  edited: { name: "Cần nhớ sau sửa", body: "Kiểm tra cả sau khi đọc lại" },
  stateValidate:
    '  if (!data.body) return "Không hợp lệ: nội dung ghi chú không được trống.";',
  stateDetail: "item.body",
  stateSummary: '  summary.textContent = "Ghi chú đã nạp: " + records.length;',
  detailCode: "data.body",
  summaryCode: "  summary.textContent = records.length;",
  extraHtml:
    '  <p>Trong Studio, LocalStorage được cô lập theo bài. Mã tải xuống dùng API LocalStorage thật của trình duyệt.</p>\n  <button id="reload" type="button">Đọc lại từ bộ nhớ</button><button id="reset-storage" type="button">Xóa dữ liệu riêng bài ghi chú</button>',
  domainTests: [
    {
      name: "STORAGE: đọc lại dữ liệu đã cập nhật",
      step: 3,
      category: "logic",
      actions: [click("#reload")],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: row(2) + " .record-title", text: "Cần nhớ sau sửa" },
        {
          selector: row(2) + " .record-detail",
          text: "Kiểm tra cả sau khi đọc lại",
        },
        { selector: "#message", includes: "Đã đọc bộ nhớ: 2" },
      ],
    },
  ],
  afterDelete: [
    {
      name: "STORAGE: đọc lại không khôi phục mục đã xóa",
      step: 3,
      category: "logic",
      actions: [click("#reload")],
      expect: [
        { selector: "#list .record", count: 1 },
        { selector: row(1), count: 0 },
        { selector: row(2) + " .record-title", text: "Cần nhớ sau sửa" },
      ],
    },
  ],
  dataSource: "LocalStorage qua khóa js-studio:p58:notes và mảng đã nạp",
  dataExplanation:
    "JSON chỉ chứa dữ liệu thuần. Studio ánh xạ native localStorage vào namespace riêng; bản xuất dùng API trình duyệt thật. Cần thử tải lại trang để chứng minh vòng đời lưu bền.",
  outcome: "Lưu cả CREATE, UPDATE và DELETE rồi đọc lại đúng dữ liệu JSON.",
  readResult:
    "Các ghi chú được nạp từ khóa riêng, có phản hồi khi dữ liệu hỏng.",
  handleExplanation: "Lưu JSON sau mutation.",
  practice:
    "Đọc lại sau UPDATE và DELETE, rồi thử dữ liệu JSON sai trong môi trường thực hành riêng.",
  challengeTitle: "Phiên bản dữ liệu lưu",
  challenge:
    "Đặt version cùng notes và chuyển đổi dữ liệu phiên bản cũ khi đọc.",
  challengeCriterion:
    "Dữ liệu sai cấu trúc không bị coi là mảng hợp lệ để render.",
  foundationIds: ["f-arrays", "f-json", "f-storage", "f-errors"],
  languageConcepts: ["JSON", "try/catch"],
  prerequisites: ["p57"],
  glossaryReferences: ["localStorage", "JSON.stringify", "JSON.parse"],
  domainCheck: check(
    "Sau DELETE, chỉ xóa card DOM đã đủ lưu bền chưa?",
    "Chưa, phải lưu lại dữ liệu mới vào LocalStorage",
    "Đã đủ vì DOM tự đồng bộ storage",
    "Chỉ cần đổi màu nút",
    "Phải xóa mọi khóa cùng origin",
    "Storage là nguồn bền riêng, không tự theo các thay đổi DOM.",
  ),
};
const notes = dataProblem(
  storageData,
  stateSource(storageData, true),
  "storage",
);
notes.testCases[0].actions.unshift(click("#reset-storage"));
notes.eventMappings.push({
  element: "#reload",
  event: "click",
  handler: "loadRecords",
  result: "Nạp và kiểm tra JSON, dựng lại danh sách.",
});
notes.uiElements.push({
  id: "reload",
  tag: "button",
  role: "READ dữ liệu lưu",
  description: "Nạp lại nguồn dữ liệu, khác với chỉ render mảng hiện có.",
});
PROBLEMS.push(notes);
function apiSource(c) {
  const declarations = c.fields
    .map(
      (f) => `const ${f.key}Input = document.getElementById("entry-${f.key}");`,
    )
    .join("\n");
  const read = c.fields
    .map(
      (f) =>
        `${f.key}: ${f.type === "number" ? `Number(${f.key}Input.value)` : `${f.key}Input.value.trim()`}`,
    )
    .join(", ");
  const fill = c.fields
    .map((f) => `  ${f.key}Input.value = item.${f.key};`)
    .join("\n");
  const reset = c.fields
    .map((f) => `  ${f.key}Input.value = ${JSON.stringify(String(f.value))};`)
    .join("\n");
  return `// Bài toán: ${c.realWorldProblem}\n// REST được mô phỏng trong Studio và mock-api.js khi tải xuống, không phải backend thật.\n\n// STEP 1: SELECT — nhập liệu, trạng thái tải và vùng render.\n${declarations}\nconst saveButton = document.getElementById("save");\nconst cancelButton = document.getElementById("cancel");\nconst reloadButton = document.getElementById("reload");\nconst list = document.getElementById("list");\nconst summary = document.getElementById("summary");\nconst message = document.getElementById("message");\n${c.number === 60 ? 'const failureMode = document.getElementById("failure-mode");' : ""}\nconst ENDPOINT = "${c.endpoint}";\nlet records = [];\nlet editingId = null;\nlet loading = false;\n\n// STEP 2: LISTEN — async handler vẫn được truyền bằng tham chiếu.\nsaveButton.addEventListener("click", saveRecord);\ncancelButton.addEventListener("click", resetEditor);\nreloadButton.addEventListener("click", loadRecords);\nlist.addEventListener("click", handleRecordAction);\nloadRecords();\n\n// STEP 3: HANDLE — đợi HTTP thành công rồi mới đổi nguồn dữ liệu đang hiển thị.\nfunction readInput() { return {${read}}; }\nfunction validate(data) {\n  if (!data.name) return "Không hợp lệ: tên không được trống.";\n${c.apiValidate}\n  return "";\n}\nfunction setLoading(value) { loading = value; saveButton.disabled = value; reloadButton.disabled = value; cancelButton.disabled = value; ${c.fields.map((f) => f.key + "Input.disabled = value;").join(" ")} }\nasync function request(path, method, data) {\n  const options = {method: method || "GET", headers: {"Content-Type": "application/json"}};\n  if (data !== undefined) options.body = JSON.stringify(data);\n  const response = await fetch(path, options);\n  if (!response.ok) throw new Error("HTTP " + response.status);\n  if (response.status === 204) return null;\n  return await response.json();\n}\nfunction normalize(item) { if (!item || item.id === undefined || item.id === null) throw new Error("Phản hồi thiếu ID"); return Object.assign({}, item, {id: String(item.id)}); }\nasync function loadRecords() {\n  if (loading) return;\n  setLoading(true); message.textContent = "Đang tải dữ liệu mô phỏng…";\n  try {\n    const path = ${c.number === 60 ? 'ENDPOINT + (failureMode.value === "network" ? "?fail=1" : failureMode.value === "server" ? "?status=500" : "")' : "ENDPOINT"};\n    const data = await request(path, "GET");\n    if (!Array.isArray(data)) throw new Error("Phản hồi phải là danh sách");\n    records = data.map(normalize); resetEditor(); render(); message.textContent = "Đã đọc dữ liệu: " + records.length + " bản ghi.";\n  } catch (error) { message.textContent = "Lỗi: " + error.message + " · Giữ dữ liệu lần thành công trước."; }\n  finally { setLoading(false); }\n}\nasync function saveRecord() {\n  if (loading) return;\n  const data = readInput();\n  const error = validate(data);\n  if (error) { message.textContent = error; return; }\n  setLoading(true); message.textContent = "Đang lưu qua API mô phỏng…";\n  try {\n    const idToUpdate = editingId;\n    if (idToUpdate) {\n      const saved = normalize(await request(ENDPOINT + "/" + encodeURIComponent(idToUpdate), "PATCH", data));\n      records = records.map(function(item) { return item.id === idToUpdate ? saved : item; });\n    } else {\n      const saved = normalize(await request(ENDPOINT, "POST", data)); records.push(saved);\n    }\n    resetEditor(); render(); message.textContent = "Đã lưu qua API mô phỏng.";\n  } catch (error) { message.textContent = "Lỗi: " + error.message; }\n  finally { setLoading(false); }\n}\nfunction render() {\n  list.replaceChildren();\n  records.forEach(function(item) {\n    const card = document.createElement("article"); card.className = "record card"; card.dataset.recordId = item.id;\n    const heading = document.createElement("h3"); heading.className = "record-title"; heading.textContent = item.name;\n    const detail = document.createElement("p"); detail.className = "record-detail"; detail.textContent = ${c.apiDetail};\n    card.append(heading, detail); addButton(card, "edit", "Sửa"); addButton(card, "delete", "Xóa"); list.append(card);\n  });\n${c.apiSummary}\n}\nfunction addButton(card, action, label) { const button = document.createElement("button"); button.type = "button"; button.dataset.action = action; button.textContent = label; card.append(button); }\nasync function handleRecordAction(event) {\n  if (loading) return;\n  const button = event.target.closest("button[data-action]");\n  if (!button || !list.contains(button)) return;\n  const id = button.closest(".record").dataset.recordId;\n  const item = records.find(function(record) { return record.id === id; });\n  if (!item) return;\n  if (button.dataset.action === "edit") { beginEdit(item); return; }\n  if (button.dataset.action === "delete") {\n    setLoading(true); message.textContent = "Đang xóa qua API mô phỏng…";\n    try {\n      await request(ENDPOINT + "/" + encodeURIComponent(id), "DELETE");\n      records = records.filter(function(record) { return record.id !== id; });\n      if (editingId === id) resetEditor(); render(); message.textContent = "Đã xóa đúng ID qua API.";\n    } catch (error) { message.textContent = "Lỗi: " + error.message; }\n    finally { setLoading(false); }\n  }\n}\nfunction beginEdit(item) {\n  editingId = item.id;\n${fill}\n  saveButton.textContent = "Lưu thay đổi"; nameInput.focus();\n}\nfunction resetEditor() {\n  editingId = null;\n${reset}\n  saveButton.textContent = "Thêm";\n}`;
}
function addApi(c) {
  const problem = dataProblem(c, apiSource(c), "api");
  problem.testCases[0].actions.unshift(wait(300));
  for (const test of problem.testCases)
    test.actions = (test.actions || []).flatMap((action) =>
      action.type === "click" &&
      (action.selector === "#save" ||
        action.selector === "#reload" ||
        action.selector.includes('[data-action="delete"]'))
        ? [action, wait(300)]
        : [action],
    );
  // Chờ trạng thái UI thật: timer trong iframe nền có thể bị trình duyệt kéo dài.
  for (const test of problem.testCases)
    test.actions = test.actions.map((action) =>
      action.type === "wait"
        ? {
            type: "waitFor",
            selector: "#save",
            attr: { disabled: null },
            timeout: 5000,
          }
        : action,
    );
  problem.eventMappings.push({
    element: "#reload",
    event: "click",
    handler: "loadRecords",
    result: "GET danh sách với loading, kiểm tra HTTP và phản hồi lỗi.",
  });
  problem.uiElements.push({
    id: "reload",
    tag: "button",
    role: "READ từ REST",
    description: "Đọc nguồn mô phỏng và phục hồi nút sau thành công hoặc lỗi.",
  });
  problem.glossaryReferences.push(
    "fetch",
    "async",
    "await",
    "Response.ok",
    "JSON.stringify",
  );
  PROBLEMS.push(problem);
}
addApi({
  number: 59,
  slug: "student-manager-api",
  title: "Student Manager 2.0 — REST CRUD",
  time: 65,
  description:
    "Thực hiện GET, POST, PATCH và DELETE với dữ liệu sinh viên qua REST mô phỏng.",
  realWorldProblem:
    "Danh sách sinh viên được quản lý qua một dịch vụ: giao diện chỉ xác nhận tạo, sửa hay xóa khi phản hồi HTTP thành công và phải giữ ID máy chủ.",
  endpoint: "/students",
  fields: [field("name", "Tên sinh viên"), field("email", "Email")],
  first: { name: "An", email: "an@example.edu" },
  second: { name: "Bình", email: "binh@example.edu" },
  edited: { name: "Bình Minh", email: "binh.minh@example.edu" },
  apiValidate:
    '  const parts = data.email.split("@");\n  if (parts.length !== 2 || !parts[0] || !parts[1].includes(".") || /\\s/.test(data.email)) return "Không hợp lệ: email cần dạng ten@truong.edu.";\n  if (records.some(function(item) { return item.id !== editingId && item.email.toLowerCase() === data.email.toLowerCase(); })) return "Không hợp lệ: email đã có.";',
  apiDetail: "item.email",
  apiSummary: '  summary.textContent = "Sinh viên từ API: " + records.length;',
  detailCode: "data.email",
  summaryCode: "  summary.textContent = records.length;",
  extraHtml:
    '  <p>REST đang được mô phỏng, không phải hệ thống hồ sơ sinh viên thật.</p>\n  <button id="reload" type="button">Đọc lại từ API</button>',
  beforeEdit: [
    {
      name: "VALIDATION: từ chối email trùng trước POST",
      step: 3,
      category: "validation",
      actions: [
        input("name", "An trùng"),
        input("email", "an@example.edu"),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "email đã có" },
      ],
    },
  ],
  editedExpect: [
    { selector: row(2) + " .record-detail", text: "binh.minh@example.edu" },
  ],
  domainTests: [
    {
      name: "REST READ: GET lại phản ánh PATCH đã thành công",
      step: 3,
      category: "logic",
      actions: [click("#reload")],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: row(2) + " .record-title", text: "Bình Minh" },
        { selector: row(2) + " .record-detail", text: "binh.minh@example.edu" },
      ],
    },
  ],
  afterDelete: [
    {
      name: "REST DELETE: GET không đưa sinh viên đã xóa trở lại",
      step: 3,
      category: "logic",
      actions: [click("#reload")],
      expect: [
        { selector: "#list .record", count: 1 },
        { selector: row(1), count: 0 },
        { selector: row(2) + " .record-title", text: "Bình Minh" },
      ],
    },
  ],
  dataSource: "REST mock tại /students",
  dataExplanation:
    "GET đọc danh sách, POST trả ID mới, PATCH giữ ID và DELETE xóa đúng đường dẫn /students/id. Mảng records là bản sao dữ liệu đã được máy chủ mô phỏng xác nhận.",
  outcome:
    "Chỉ cập nhật UI sau phản hồi HTTP thành công và dùng đúng ID từ API.",
  readResult: "Danh sách sinh viên đã GET và số bản ghi nhận được.",
  handleExplanation: "CRUD REST không chỉ là thay DOM.",
  practice:
    "Đối chiếu HTTP method và đường dẫn của bốn thao tác trước khi viết render.",
  challengeTitle: "Tìm kiếm phía giao diện",
  challenge:
    "Thêm lọc theo tên trên bản sao records đã tải nhưng không gửi DELETE cho mục không khớp.",
  challengeCriterion:
    "Bỏ tìm kiếm hiện lại các sinh viên còn trên API, giữ ID.",
  foundationIds: ["f-promises", "f-json", "f-errors", "f-render"],
  prerequisites: ["p23", "p57"],
  languageConcepts: ["async/await", "fetch", "try/catch/finally"],
  domainCheck: check(
    "PATCH sinh viên cần chỉ rõ điều gì?",
    "ID bản ghi trong đường dẫn và dữ liệu cần sửa",
    "Chỉ màu hàng",
    "Chỉ số mảng sau lọc làm ID mới",
    "Tên ngẫu nhiên của nút",
    "REST dùng tài nguyên được định danh, không dùng vị trí DOM để xác định bản ghi.",
  ),
});
addApi({
  number: 60,
  slug: "product-manager-fetch",
  title: "Product Manager 2.0 — Fetch và xử lý lỗi",
  time: 70,
  description:
    "CRUD sản phẩm, tính giá trị tồn kho và phân biệt lỗi HTTP với lỗi kết nối.",
  realWorldProblem:
    "Kho sản phẩm dùng REST nhưng tải dữ liệu có thể gặp lỗi; giao diện phải giữ lần đọc thành công trước, báo lỗi rõ và không để nút mắc kẹt ở loading.",
  endpoint: "/products",
  fields: [
    field("name", "Tên sản phẩm"),
    field("price", "Đơn giá", "number", 0),
    field("stock", "Số tồn", "number", 0),
  ],
  first: { name: "Sổ tay DOM", price: 50000, stock: 2 },
  second: { name: "Thẻ học JS", price: 30000, stock: 3 },
  edited: { name: "Thẻ học JS mới", price: 35000, stock: 4 },
  apiValidate:
    validPositive(["price"]) +
    validNonnegative(["stock"]) +
    '\n  if (!Number.isInteger(data.stock)) return "Không hợp lệ: tồn kho phải nguyên.";',
  apiDetail:
    '"Giá: " + item.price + " · Tồn: " + item.stock + " · Giá trị: " + item.price * item.stock',
  apiSummary:
    '  const value = records.reduce(function(sum, item) { return sum + item.price * item.stock; }, 0);\n  summary.textContent = "Sản phẩm: " + records.length + " · Giá trị tồn: " + value;',
  detailCode: "data.name",
  summaryCode: "  summary.textContent = records.length;",
  extraHtml:
    '  <p>Fetch đang gọi REST mô phỏng có độ trễ và lỗi chủ động, không gửi dữ liệu ra dịch vụ ngoài.</p>\n  <label for="failure-mode">Tình huống lần GET kế tiếp</label><select id="failure-mode"><option value="normal">Bình thường</option><option value="network">Lỗi kết nối mô phỏng</option><option value="server">HTTP 500</option></select>\n  <button id="reload" type="button">Đọc lại từ API</button>',
  firstExpect: sumExpect("Giá trị tồn: 100000"),
  secondExpect: sumExpect("Giá trị tồn: 190000"),
  editedExpect: sumExpect("Giá trị tồn: 240000"),
  deletedExpect: sumExpect("Giá trị tồn: 140000"),
  beforeEdit: [
    {
      name: "VALIDATION: tồn âm không được gửi lên API",
      step: 3,
      category: "validation",
      actions: [
        input("name", "Sai tồn"),
        input("price", 10),
        input("stock", -1),
        click("#save"),
      ],
      expect: [
        { selector: "#list .record", count: 2 },
        { selector: "#message", includes: "Không hợp lệ" },
      ],
    },
  ],
  domainTests: [
    {
      name: "FETCH ERROR: HTTP 500 không làm mất dữ liệu cũ",
      step: 3,
      category: "logic",
      actions: [change("#failure-mode", "server"), click("#reload")],
      expect: [
        { selector: "#message", includes: "HTTP 500" },
        { selector: "#list .record", count: 2 },
        { selector: "#reload", attr: { disabled: null } },
        { selector: "#save", attr: { disabled: null } },
      ],
    },
    {
      name: "FETCH ERROR: lỗi kết nối cũng trả UI về trạng thái dùng được",
      step: 3,
      category: "logic",
      actions: [change("#failure-mode", "network"), click("#reload")],
      expect: [
        { selector: "#message", includes: "Lỗi:" },
        { selector: row(2) + " .record-title", text: "Thẻ học JS mới" },
        { selector: "#reload", attr: { disabled: null } },
      ],
    },
    {
      name: "FETCH RECOVERY: đọc bình thường sau lỗi",
      step: 3,
      category: "logic",
      actions: [change("#failure-mode", "normal"), click("#reload")],
      expect: [
        { selector: "#message", includes: "Đã đọc dữ liệu: 2" },
        ...sumExpect("Giá trị tồn: 240000"),
      ],
    },
  ],
  afterDelete: [
    {
      name: "REST: GET sau DELETE phản ánh giá trị tồn còn lại",
      step: 3,
      category: "logic",
      actions: [click("#reload")],
      expect: [
        { selector: "#list .record", count: 1 },
        { selector: row(1), count: 0 },
        ...sumExpect("Giá trị tồn: 140000"),
      ],
    },
  ],
  dataSource: "REST mock tại /products",
  dataExplanation:
    "Không dùng dữ liệu mạng như đã thành công trước khi kiểm tra response.ok. Catch thông báo lỗi; finally mở lại nút; bản records trước được giữ khi GET lỗi.",
  outcome:
    "Phân biệt HTTP 500 với Promise reject do kết nối và phục hồi UI sau cả hai.",
  readResult: "Danh sách sản phẩm được xác nhận và tổng đơn giá nhân tồn kho.",
  handleExplanation: "Trạng thái loading có vòng đời kết thúc trong finally.",
  practice:
    "Chủ động thử HTTP500 rồi lỗi kết nối và xác nhận dữ liệu cũ còn đọc được.",
  challengeTitle: "Hủy lần tải lỗi thời",
  challenge:
    "Thêm AbortController hoặc request ID để kết quả GET cũ không ghi đè lần đọc mới.",
  challengeCriterion:
    "Hủy có chủ đích không bị báo như lỗi dữ liệu của người dùng.",
  foundationIds: ["f-promises", "f-json", "f-errors", "f-render"],
  prerequisites: ["p36", "p59"],
  languageConcepts: ["async/await", "fetch", "try/catch/finally"],
  domainCheck: check(
    "Fetch nhận HTTP500 có tự reject vì status không?",
    "Không nhất thiết; cần kiểm tra response.ok và ném lỗi theo hợp đồng",
    "Có trong mọi fetch",
    "Nó tự xóa dữ liệu cũ",
    "Nó tự trả []",
    "HTTP lỗi và lỗi kết nối đi qua các nhánh khác nhau, giao diện cần xử lý cả hai.",
  ),
});
