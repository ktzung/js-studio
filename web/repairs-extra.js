// Original JS–DOM repair situations. Tests exercise real DOM state, not source text.
export const REPAIR_TASKS = [];
const click = (selector) => ({ type: "click", selector });
const input = (selector, value) => ({ type: "input", selector, value });
const change = (selector, value) => ({ type: "change", selector, value });
const key = (selector, value) => ({ type: "key", selector, key: value });
const submit = (selector) => ({ type: "submit", selector });
const test = (name, actions, expect) => ({ name, actions, expect });
const chapters = {
  select: "6.1",
  mutate: "6.2",
  nodes: "6.3",
  events: "6.4",
  forms: "6.5",
  state: "6.6–6.8",
};
function add(level, id, topic, title, goal, html, js, defect, tests, hint) {
  if (!js.includes(defect[0])) throw new Error("Repair defect missing: " + id);
  const broken = js.replace(defect[0], defect[1]);
  if (broken === js) throw new Error("Repair has no defect: " + id);
  REPAIR_TASKS.push({
    id: "r-dom-" + id,
    topic,
    level,
    title,
    summary: goal,
    chapter: chapters[topic],
    html,
    css: ".card { margin: 8px 0; } .active { background: #d9f5e7; } [hidden] { display: none !important; } label { display: block; margin: 6px 0; }",
    js,
    broken,
    tests,
    theory: [
      { title: "Mục tiêu tương tác", text: goal },
      { title: "Điểm cần lần theo", text: hint },
    ],
    steps: [
      "Đối chiếu kết quả lỗi với giao diện mẫu; thực hiện đúng các thao tác trong mục tiêu.",
      "Sửa JavaScript, chạy lại và thử cả trường hợp lặp thao tác hoặc dữ liệu biên trước khi kiểm tra.",
    ],
    predict:
      "Dự đoán nút DOM nào thay đổi và phần tử nào phải giữ nguyên sau mỗi thao tác.",
    hint,
    extension:
      "Bổ sung một trường hợp đầu vào khác và giải thích vì sao cách sửa vẫn đúng.",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
  });
}

// 17 basic tasks: one DOM responsibility, with an explicit distractor or repetition.
add(
  1,
  "scope-title",
  "select",
  "Sửa tiêu đề đúng khu vực",
  "Bấm Đổi tên chỉ cập nhật tiêu đề lớp A; tiêu đề lớp B giữ nguyên.",
  `<section id="class-a" class="card"><h2>Lớp A</h2><button id="rename">Đổi tên</button></section><section id="class-b" class="card"><h2>Lớp B</h2></section>`,
  `document.querySelector('#rename').addEventListener('click', () => { document.querySelector('#class-a h2').textContent = 'Lớp A · DOM'; });`,
  ["#class-a h2", "h2:last-child"],
  [
    test(
      "Chỉ tiêu đề trong lớp A đổi",
      [click("#rename")],
      [
        { selector: "#class-a h2", text: "Lớp A · DOM" },
        { selector: "#class-b h2", text: "Lớp B" },
      ],
    ),
  ],
  "Giới hạn querySelector bằng vùng chứa thay vì chọn một heading bất kỳ.",
);
add(
  1,
  "all-prices",
  "select",
  "Cập nhật đủ các nhãn giá",
  "Bấm Giá mới đổi ba nhãn trong giỏ thành Đã cập nhật; nhãn ở tủ trưng bày giữ nguyên.",
  `<div id="basket"><p class="price">10</p><p class="price">20</p><p class="price">30</p></div><p id="outside" class="price">Trưng bày</p><button id="update">Giá mới</button>`,
  `document.querySelector('#update').addEventListener('click', () => { document.querySelectorAll('#basket .price').forEach(node => { node.textContent = 'Đã cập nhật'; }); });`,
  [
    "querySelectorAll('#basket .price')",
    "querySelectorAll('#basket .price:first-child')",
  ],
  [
    test(
      "Cập nhật toàn bộ tập kết quả",
      [click("#update")],
      [
        { selector: "#basket .price", count: 3, text: "Đã cập nhật" },
        { selector: "#outside", text: "Trưng bày" },
      ],
    ),
  ],
  "querySelectorAll trả về một tập nút; cần xử lý từng phần tử.",
);
add(
  1,
  "dataset-name",
  "mutate",
  "Đọc đúng tên khóa dataset",
  "Nút có data-student-name phải đưa đúng tên sinh viên lên output, không in undefined.",
  `<button id="identify" data-student-name="Hà My">Xem người học</button><output id="name">Chưa đọc</output>`,
  `document.querySelector('#identify').addEventListener('click', event => { document.querySelector('#name').textContent = event.currentTarget.dataset.studentName; });`,
  ["dataset.studentName", "dataset.studentname"],
  [
    test(
      "Dấu gạch chuyển thành camelCase",
      [click("#identify")],
      [{ selector: "#name", text: "Hà My" }],
    ),
  ],
  "data-student-name tương ứng dataset.studentName.",
);
add(
  1,
  "checked-property",
  "forms",
  "Đọc trạng thái checkbox hiện tại",
  "Chọn rồi bỏ chọn giấy xác nhận phải lần lượt hiện Đã đồng ý và Chưa đồng ý.",
  `<label><input id="agree" type="checkbox"> Đồng ý nội quy</label><output id="status">Chưa đồng ý</output>`,
  `document.querySelector('#agree').addEventListener('change', event => { document.querySelector('#status').textContent = event.currentTarget.checked ? 'Đã đồng ý' : 'Chưa đồng ý'; });`,
  ["event.currentTarget.checked", "event.currentTarget.value"],
  [
    test(
      "Lượt chọn",
      [click("#agree")],
      [{ selector: "#status", text: "Đã đồng ý" }],
    ),
    test(
      "Lượt bỏ chọn",
      [click("#agree")],
      [{ selector: "#status", text: "Chưa đồng ý" }],
    ),
  ],
  "value thường vẫn là on; checked mới là giá trị boolean đang chọn.",
);
add(
  1,
  "class-preserve",
  "mutate",
  "Đánh dấu mà không xóa class cũ",
  "Nút Đánh dấu thêm class active cho thẻ; class card và featured vẫn phải còn.",
  `<article id="target" class="card featured">Bài cần chú ý</article><button id="mark">Đánh dấu</button>`,
  `document.querySelector('#mark').addEventListener('click', () => { document.querySelector('#target').classList.add('active'); });`,
  [
    "document.querySelector('#target').classList.add('active')",
    "document.querySelector('#target').className = 'active'",
  ],
  [
    test(
      "Giữ cấu trúc class",
      [click("#mark"), click("#mark")],
      [{ selector: "#target", classes: ["card", "featured", "active"] }],
    ),
  ],
  "className thay toàn bộ chuỗi class; classList.add chỉ thêm thành viên.",
);
add(
  1,
  "boolean-attribute",
  "mutate",
  "Mở khóa nút gửi đúng cách",
  "Bấm Mở khóa phải xóa disabled để nút Gửi có thể nhận click và hiện Đã gửi.",
  `<button id="unlock">Mở khóa</button><button id="send" disabled>Gửi</button><output id="status">Chưa gửi</output>`,
  `document.querySelector('#unlock').addEventListener('click', () => { document.querySelector('#send').removeAttribute('disabled'); }); document.querySelector('#send').addEventListener('click', () => { document.querySelector('#status').textContent = 'Đã gửi'; });`,
  ["removeAttribute('disabled')", "setAttribute('disabled', 'false')"],
  [
    test(
      "Thuộc tính boolean phải bị gỡ",
      [click("#unlock"), click("#send")],
      [
        { selector: "#send", attr: { disabled: null } },
        { selector: "#status", text: "Đã gửi" },
      ],
    ),
  ],
  "disabled='false' vẫn vô hiệu hóa; thuộc tính boolean phụ thuộc sự có mặt.",
);
add(
  1,
  "disclosure-state",
  "mutate",
  "Mở nội dung và đồng bộ ARIA",
  "Bấm Xem mô tả làm panel hiện và aria-expanded=true; bấm lại ẩn và trả false.",
  `<button id="toggle" aria-expanded="false" aria-controls="detail">Xem mô tả</button><p id="detail" hidden>Mô tả bài học</p>`,
  `document.querySelector('#toggle').addEventListener('click', event => { const panel = document.querySelector('#detail'); panel.hidden = !panel.hidden; event.currentTarget.setAttribute('aria-expanded', String(!panel.hidden)); });`,
  ["String(!panel.hidden)", "String(panel.hidden)"],
  [
    test(
      "Mở đúng trạng thái",
      [click("#toggle")],
      [
        { selector: "#detail", visible: true },
        { selector: "#toggle", attr: { "aria-expanded": "true" } },
      ],
    ),
    test(
      "Đóng đúng trạng thái",
      [click("#toggle")],
      [
        { selector: "#detail", visible: false },
        { selector: "#toggle", attr: { "aria-expanded": "false" } },
      ],
    ),
  ],
  "aria-expanded mô tả trạng thái mở; hidden mô tả trạng thái ẩn, hai giá trị đối nhau.",
);
add(
  1,
  "literal-message",
  "mutate",
  "Hiển thị tin nhắn dưới dạng văn bản",
  "Nội dung người dùng gõ phải hiện nguyên văn; các ký tự giống HTML không được tạo phần tử.",
  `<label>Tin nhắn <input id="message"></label><button id="publish">Đăng</button><p id="output"></p>`,
  `document.querySelector('#publish').addEventListener('click', () => { document.querySelector('#output').textContent = document.querySelector('#message').value; });`,
  [".textContent =", ".innerHTML ="],
  [
    test(
      "Giữ nguyên ký tự giống thẻ",
      [input("#message", "<b>Chào lớp</b>"), click("#publish")],
      [
        { selector: "#output", text: "<b>Chào lớp</b>" },
        { selector: "#output b", count: 0 },
      ],
    ),
  ],
  "textContent ghi văn bản, innerHTML phân tích cú pháp thẻ.",
);
add(
  1,
  "image-alt",
  "mutate",
  "Cập nhật mô tả ảnh thay vì title",
  "Bấm Cập nhật đưa mô tả mới vào alt của ảnh; title đang có vẫn giữ nguyên.",
  `<img id="cover" alt="Bìa cũ" title="Sách tham khảo"><label>Mô tả mới <input id="caption" value="Bìa giáo trình DOM"></label><button id="apply">Cập nhật</button>`,
  `document.querySelector('#apply').addEventListener('click', () => { document.querySelector('#cover').alt = document.querySelector('#caption').value; });`,
  [".alt =", ".title ="],
  [
    test(
      "Đúng thuộc tính văn bản thay thế",
      [click("#apply")],
      [
        {
          selector: "#cover",
          attr: { alt: "Bìa giáo trình DOM", title: "Sách tham khảo" },
        },
      ],
    ),
  ],
  "alt là mô tả thay thế của img; title là thông tin khác.",
);
add(
  1,
  "select-value",
  "forms",
  "Lấy giá trị lựa chọn thay vì cả danh sách",
  "Mỗi lần đổi cơ sở, output chỉ hiện mã cơ sở đã chọn.",
  `<label>Cơ sở <select id="campus"><option value="vinh">Vinh</option><option value="cualo">Cửa Lò</option></select></label><output id="campus-code">vinh</output>`,
  `document.querySelector('#campus').addEventListener('change', event => { document.querySelector('#campus-code').textContent = event.currentTarget.value; });`,
  ["event.currentTarget.value", "event.currentTarget.textContent"],
  [
    test(
      "Đọc lựa chọn thứ hai",
      [change("#campus", "cualo")],
      [{ selector: "#campus-code", text: "cualo" }],
    ),
    test(
      "Đọc lại lựa chọn đầu",
      [change("#campus", "vinh")],
      [{ selector: "#campus-code", text: "vinh" }],
    ),
  ],
  "select.value là value của option đang chọn, textContent chứa cả danh sách nhãn.",
);
add(
  1,
  "input-counter",
  "events",
  "Đếm ký tự khi nhập, dán hoặc xóa",
  "Bộ đếm phải cập nhật theo sự kiện input, kể cả khi không có phím được nhấn.",
  `<label>Ghi chú <textarea id="note"></textarea></label><output id="length">0</output>`,
  `document.querySelector('#note').addEventListener('input', event => { document.querySelector('#length').textContent = event.currentTarget.value.length; });`,
  ["addEventListener('input'", "addEventListener('keydown'"],
  [
    test(
      "Nhập văn bản",
      [input("#note", "Học DOM")],
      [{ selector: "#length", text: "7" }],
    ),
    test(
      "Xóa nội dung",
      [input("#note", "")],
      [{ selector: "#length", text: "0" }],
    ),
  ],
  "input theo dõi thay đổi giá trị; keydown không bao quát dán và xóa bằng công cụ khác.",
);
add(
  1,
  "append-parent",
  "nodes",
  "Thêm phần tử đúng danh sách",
  "Mỗi click thêm một buổi học vào #schedule; danh sách lưu trữ bên cạnh không thay đổi.",
  `<ul id="schedule"><li>Buổi 1</li></ul><ul id="archive"><li>Lưu trữ</li></ul><button id="add">Thêm buổi</button>`,
  `let number = 1; document.querySelector('#add').addEventListener('click', () => { const item = document.createElement('li'); item.textContent = 'Buổi ' + (++number); document.querySelector('#schedule').append(item); });`,
  ["querySelector('#schedule').append", "querySelector('#archive').append"],
  [
    test(
      "Thêm đúng cha hai lần",
      [click("#add"), click("#add")],
      [
        { selector: "#schedule li", count: 3 },
        { selector: "#schedule li:last-child", text: "Buổi 3" },
        { selector: "#archive li", count: 1, text: "Lưu trữ" },
      ],
    ),
  ],
  "Nút tạo bằng createElement chỉ tham gia DOM sau khi gắn vào đúng cha.",
);
add(
  1,
  "remove-owner",
  "nodes",
  "Xóa đúng thẻ chứa nút",
  "Xóa thẻ B phải gỡ cả article B; thẻ A và nút xóa của nó còn dùng được.",
  `<div id="cards"><article id="a" class="card">A <button data-remove>Xóa A</button></article><article id="b" class="card">B <button data-remove>Xóa B</button></article></div>`,
  `document.querySelectorAll('[data-remove]').forEach(button => { button.addEventListener('click', () => { button.closest('article').remove(); }); });`,
  ["button.closest('article').remove()", "button.remove()"],
  [
    test(
      "Xóa article đúng chủ sở hữu",
      [click("#b button")],
      [
        { selector: "#b", count: 0 },
        { selector: "#a", count: 1 },
        { selector: "#a button", count: 1 },
      ],
    ),
  ],
  "remove cần gọi trên phần tử cần gỡ; closest tìm article sở hữu nút.",
);
add(
  1,
  "prepend-priority",
  "nodes",
  "Đặt thông báo mới ở đầu",
  "Hai thông báo mới phải đứng trước thông báo cũ; lần mới nhất ở trên cùng.",
  `<ul id="notices"><li>Thông báo cũ</li></ul><button id="new">Thông báo mới</button>`,
  `let count = 0; document.querySelector('#new').addEventListener('click', () => { const node = document.createElement('li'); node.textContent = 'Mới ' + (++count); document.querySelector('#notices').prepend(node); });`,
  [".prepend(node)", ".append(node)"],
  [
    test(
      "Mới nhất xuất hiện đầu",
      [click("#new"), click("#new")],
      [
        { selector: "#notices li", count: 3 },
        { selector: "#notices li:first-child", text: "Mới 2" },
        { selector: "#notices li:last-child", text: "Thông báo cũ" },
      ],
    ),
  ],
  "prepend thêm trước các con hiện có; append thêm sau.",
);
add(
  1,
  "clone-deep",
  "nodes",
  "Sao chép cả nội dung con",
  "Tạo bản sao của mẫu gồm strong và span; mẫu gốc còn nguyên, bản sao không mang ID của mẫu.",
  `<article id="sample"><strong>DOM</strong><span>Thực hành</span></article><div id="copies"></div><button id="copy">Tạo bản sao</button>`,
  `document.querySelector('#copy').addEventListener('click', () => { const clone = document.querySelector('#sample').cloneNode(true); clone.removeAttribute('id'); document.querySelector('#copies').append(clone); });`,
  ["cloneNode(true)", "cloneNode(false)"],
  [
    test(
      "Sao chép sâu và không trùng ID",
      [click("#copy")],
      [
        { selector: "#sample strong", text: "DOM" },
        { selector: "#copies article strong", text: "DOM" },
        { selector: "#copies article span", text: "Thực hành" },
        { selector: "#sample", count: 1 },
      ],
    ),
  ],
  "Đối số true yêu cầu sao chép các nút con; ID cần xử lý riêng.",
);
add(
  1,
  "enter-only",
  "events",
  "Chỉ xác nhận khi nhấn Enter",
  "Phím a không xác nhận; Enter lấy nội dung ô tìm kiếm đưa vào trạng thái.",
  `<label>Tìm bài <input id="query" value="DOM"></label><output id="status">Chưa tìm</output>`,
  `document.querySelector('#query').addEventListener('keydown', event => { if (event.key === 'Enter') document.querySelector('#status').textContent = 'Tìm: ' + event.currentTarget.value; });`,
  ["event.key === 'Enter'", "event.key !== 'Enter'"],
  [
    test(
      "Bỏ qua phím thông thường",
      [key("#query", "a")],
      [{ selector: "#status", text: "Chưa tìm" }],
    ),
    test(
      "Enter xác nhận",
      [key("#query", "Enter")],
      [{ selector: "#status", text: "Tìm: DOM" }],
    ),
  ],
  "Kiểm tra event.key trước khi thực hiện hành động nghiệp vụ.",
);
add(
  1,
  "submit-trim",
  "forms",
  "Chuẩn hóa tên lúc gửi biểu mẫu",
  "Gửi biểu mẫu lấy tên đã trim; lần gửi sau phải đọc giá trị mới thay vì giữ tên cũ.",
  `<form id="signup"><label>Tên người học <input id="student" value="  Minh An  "></label><button>Đăng ký</button></form><output id="registered">Chưa đăng ký</output>`,
  `document.querySelector('#signup').addEventListener('submit', event => { event.preventDefault(); document.querySelector('#registered').textContent = document.querySelector('#student').value.trim(); });`,
  [".value.trim()", ".value.toUpperCase()"],
  [
    test(
      "Trim khoảng trắng",
      [submit("#signup")],
      [{ selector: "#registered", text: "Minh An" }],
    ),
    test(
      "Đọc dữ liệu mới",
      [input("#student", " Lan "), submit("#signup")],
      [{ selector: "#registered", text: "Lan" }],
    ),
  ],
  "Đọc value ở thời điểm submit và trim trước khi đưa vào nội dung.",
);

// 14 intermediate tasks: collections, delegated events and coordinated form state.
add(
  2,
  "live-collection",
  "select",
  "Dọn các mục xong mà không bỏ sót",
  "Dọn ba mục .done liên tiếp; mục đang làm phải còn lại và lần dọn tiếp theo không lỗi.",
  `<ul id="tasks"><li class="done">A</li><li class="done">B</li><li class="done">C</li><li id="pending">Đang làm</li></ul><button id="clean">Dọn mục xong</button>`,
  `document.querySelector('#clean').addEventListener('click', () => { const done = Array.from(document.querySelector('#tasks').getElementsByClassName('done')); for (let i = 0; i < done.length; i++) done[i].remove(); });`,
  [
    "Array.from(document.querySelector('#tasks').getElementsByClassName('done'))",
    "document.querySelector('#tasks').getElementsByClassName('done')",
  ],
  [
    test(
      "Không bỏ sót ngay lần dọn đầu",
      [click("#clean")],
      [
        { selector: "#tasks .done", count: 0 },
        { selector: "#tasks li", count: 1 },
        { selector: "#pending", text: "Đang làm" },
      ],
    ),
    test(
      "Dọn lại không gỡ mục đang làm",
      [click("#clean")],
      [
        { selector: "#tasks li", count: 1 },
        { selector: "#pending", text: "Đang làm" },
      ],
    ),
  ],
  "HTMLCollection thay đổi ngay khi gỡ con; hãy chụp thành mảng trước khi duyệt theo chỉ số.",
);
add(
  2,
  "nested-delegation",
  "events",
  "Nút có biểu tượng vẫn nhận đúng hành động",
  "Click biểu tượng bên trong nút phải chọn đúng hành động; click khoảng trống không chọn nhầm.",
  `<div id="toolbar"><button data-kind="save"><span id="save-icon">Lưu</span></button><button data-kind="print"><span id="print-icon">In</span></button><p id="space">Khoảng trống</p></div><output id="action">Chưa chọn</output>`,
  `document.querySelector('#toolbar').addEventListener('click', event => { const button = event.target.closest('button[data-kind]'); if (!button) return; document.querySelector('#action').textContent = button.dataset.kind; });`,
  [
    "event.target.closest('button[data-kind]')",
    "(event.target.matches('button[data-kind]') ? event.target : null)",
  ],
  [
    test(
      "Tìm nút từ biểu tượng",
      [click("#save-icon")],
      [{ selector: "#action", text: "save" }],
    ),
    test(
      "Không coi vùng trống là hành động",
      [click("#space")],
      [{ selector: "#action", text: "save" }],
    ),
    test(
      "Đúng hành động khác",
      [click("#print-icon")],
      [{ selector: "#action", text: "print" }],
    ),
  ],
  "target có thể là phần tử con; closest tìm nút có dữ liệu hành động.",
);
add(
  2,
  "nearest-section",
  "select",
  "Tìm vùng sở hữu thông báo",
  "Hai nút xác nhận cập nhật output trong section gần nhất; vùng còn lại không đổi.",
  `<section id="north"><div><button id="confirm-n">Xác nhận Bắc</button></div><output>Chờ Bắc</output></section><section id="south"><div><button id="confirm-s">Xác nhận Nam</button></div><output>Chờ Nam</output></section>`,
  `document.querySelectorAll('section button').forEach(button => { button.addEventListener('click', () => { button.closest('section').querySelector('output').textContent = 'Đã xác nhận'; }); });`,
  [
    "button.closest('section').querySelector('output')",
    "document.querySelector('section output')",
  ],
  [
    test(
      "Xác nhận Nam không đổi Bắc",
      [click("#confirm-s")],
      [
        { selector: "#south output", text: "Đã xác nhận" },
        { selector: "#north output", text: "Chờ Bắc" },
      ],
    ),
  ],
  "Bắt đầu truy vấn từ vùng chứa được closest tìm thấy, tránh dùng document cho trạng thái cục bộ.",
);
add(
  2,
  "form-data-name",
  "forms",
  "Thu thập dữ liệu bằng name",
  "Tên và mã lớp trong FormData phải lấy theo name; không nhầm id giao diện với khóa dữ liệu.",
  `<form id="enroll"><label>Họ tên <input id="student-name" name="student" value="Ngọc Anh"></label><label>Mã lớp <select name="course"><option value="dom">JS–DOM</option><option value="css">CSS</option></select></label><button>Ghi danh</button></form><output id="receipt"></output>`,
  `document.querySelector('#enroll').addEventListener('submit', event => { event.preventDefault(); const data = new FormData(event.currentTarget); document.querySelector('#receipt').textContent = data.get('student') + ' / ' + data.get('course'); });`,
  ["data.get('student')", "data.get('student-name')"],
  [
    test(
      "Đọc khóa name",
      [submit("#enroll")],
      [{ selector: "#receipt", text: "Ngọc Anh / dom" }],
    ),
    test(
      "Không giữ select cũ",
      [change('select[name="course"]', "css"), submit("#enroll")],
      [{ selector: "#receipt", text: "Ngọc Anh / css" }],
    ),
  ],
  "FormData dùng name của trường, không dùng id.",
);
add(
  2,
  "integer-stock",
  "forms",
  "Số nguyên hợp lệ trước khi cập nhật kho",
  "Chỉ nhận số nguyên từ 1 đến 20. Giá trị 2.5 và 3abc phải báo lỗi, không ghi đè số lượng hợp lệ trước đó.",
  `<label>Số sách <input id="quantity" value="3"></label><button id="receive">Nhập kho</button><output id="stock">0</output><p id="error"></p>`,
  `document.querySelector('#receive').addEventListener('click', () => { const raw = document.querySelector('#quantity').value.trim(); const number = Number(raw); if (!raw || !Number.isInteger(number) || number < 1 || number > 20) { document.querySelector('#error').textContent = 'Cần số nguyên 1–20'; return; } document.querySelector('#error').textContent = ''; document.querySelector('#stock').textContent = number; });`,
  ["Number(raw)", "parseInt(raw, 10)"],
  [
    test(
      "Nhận số nguyên hợp lệ",
      [click("#receive")],
      [{ selector: "#stock", text: "3" }],
    ),
    test(
      "Không cắt phần thập phân",
      [input("#quantity", "2.5"), click("#receive")],
      [
        { selector: "#stock", text: "3" },
        { selector: "#error", text: "Cần số nguyên 1–20" },
      ],
    ),
    test(
      "Không chấp nhận tiền tố số",
      [input("#quantity", "3abc"), click("#receive")],
      [
        { selector: "#stock", text: "3" },
        { selector: "#error", text: "Cần số nguyên 1–20" },
      ],
    ),
  ],
  "Number kiểm tra toàn bộ chuỗi; parseInt có thể cắt chuỗi lỗi thành số nguyên có vẻ hợp lệ.",
);
add(
  2,
  "reset-derived",
  "forms",
  "Khôi phục form và trạng thái phụ",
  "Làm mới phải trả input về giá trị mặc định và cập nhật lại nhãn xem trước, không chỉ xóa nhãn.",
  `<form id="profile"><label>Tên <input id="nickname" value="An"></label></form><p id="preview">An</p><button id="reset">Làm mới</button>`,
  `const form = document.querySelector('#profile'); const name = document.querySelector('#nickname'); name.addEventListener('input', () => { document.querySelector('#preview').textContent = name.value; }); document.querySelector('#reset').addEventListener('click', () => { form.reset(); document.querySelector('#preview').textContent = name.value; });`,
  ["form.reset();", "name.value = '';"],
  [
    test(
      "Đổi tên rồi khôi phục mặc định",
      [input("#nickname", "Bình"), click("#reset")],
      [
        { selector: "#nickname", value: "An" },
        { selector: "#preview", text: "An" },
      ],
    ),
  ],
  "form.reset khôi phục defaultValue; sau đó đồng bộ output từ giá trị vừa khôi phục.",
);
add(
  2,
  "radio-current",
  "forms",
  "Đọc radio đang chọn",
  "Gửi lựa chọn Khách hoặc Thành viên phải đọc radio :checked tại thời điểm gửi.",
  `<form id="plan"><label><input id="guest" type="radio" name="role" value="guest" checked>Khách</label><label><input id="member" type="radio" name="role" value="member">Thành viên</label><button>Áp dụng</button></form><output id="role"></output>`,
  `document.querySelector('#plan').addEventListener('submit', event => { event.preventDefault(); document.querySelector('#role').textContent = document.querySelector('input[name="role"]:checked').value; });`,
  ['input[name="role"]:checked', 'input[name="role"]'],
  [
    test(
      "Lựa chọn đầu",
      [submit("#plan")],
      [{ selector: "#role", text: "guest" }],
    ),
    test(
      "Lựa chọn sau không bị giữ cũ",
      [click("#member"), submit("#plan")],
      [{ selector: "#role", text: "member" }],
    ),
  ],
  "Selector :checked chọn trạng thái hiện tại, còn querySelector nhóm radio chỉ trả nút đầu.",
);
add(
  2,
  "safe-link",
  "mutate",
  "Chỉ cập nhật liên kết HTTPS",
  "Địa chỉ HTTPS được nhận; HTTP bị từ chối và không ghi đè href hợp lệ vừa lưu.",
  `<label>Trang học liệu <input id="url" value="https://example.edu/dom"></label><button id="save-link">Lưu liên kết</button><a id="resource" href="https://example.edu/start">Học liệu</a><output id="message"></output>`,
  `document.querySelector('#save-link').addEventListener('click', () => { const raw = document.querySelector('#url').value.trim(); let url; try { url = new URL(raw); } catch { document.querySelector('#message').textContent = 'Địa chỉ không hợp lệ'; return; } if (url.protocol !== 'https:') { document.querySelector('#message').textContent = 'Chỉ dùng HTTPS'; return; } document.querySelector('#resource').setAttribute('href', url.href); document.querySelector('#message').textContent = 'Đã lưu'; });`,
  ["url.protocol !== 'https:'", "!['http:', 'https:'].includes(url.protocol)"],
  [
    test(
      "Nhận HTTPS",
      [click("#save-link")],
      [{ selector: "#resource", attr: { href: "https://example.edu/dom" } }],
    ),
    test(
      "HTTP không ghi đè",
      [input("#url", "http://example.edu/old"), click("#save-link")],
      [
        { selector: "#resource", attr: { href: "https://example.edu/dom" } },
        { selector: "#message", text: "Chỉ dùng HTTPS" },
      ],
    ),
  ],
  "Phân tích bằng URL rồi kiểm tra protocol đúng chính sách trước khi gán thuộc tính.",
);
add(
  2,
  "new-row-listener",
  "events",
  "Nút được tạo sau vẫn xóa được",
  "Thêm hai mục rồi xóa mục thứ hai bằng nút mới tạo; mục thứ nhất còn nguyên.",
  `<button id="add">Thêm mục</button><ul id="items"></ul>`,
  `let id = 0; document.querySelector('#add').addEventListener('click', () => { const li = document.createElement('li'); li.dataset.id = String(++id); li.textContent = 'Mục ' + id; const button = document.createElement('button'); button.type = 'button'; button.textContent = 'Xóa'; li.append(button); document.querySelector('#items').append(li); }); document.querySelector('#items').addEventListener('click', event => { const button = event.target.closest('button'); if (button) button.closest('li').remove(); });`,
  [
    "document.querySelector('#items').addEventListener('click'",
    "document.querySelector('#add').addEventListener('click'",
  ],
  [
    test(
      "Delegation áp dụng cho nút mới",
      [click("#add"), click("#add"), click('li[data-id="2"] button')],
      [
        { selector: "#items li", count: 1 },
        { selector: 'li[data-id="1"]', includes: "Mục 1" },
        { selector: 'li[data-id="2"]', count: 0 },
      ],
    ),
  ],
  "Đặt listener lên danh sách cha tồn tại từ đầu để xử lý nút sinh sau.",
);
add(
  2,
  "filter-normalize",
  "state",
  "Lọc tên không phân biệt hoa thường",
  "Lọc theo tên đã trim và không phân biệt hoa thường; xóa bộ lọc phải hiện lại tất cả.",
  `<label>Lọc sách <input id="search"></label><ul id="books"><li>DOM thực hành</li><li>CSS cơ bản</li><li>DOM nâng cao</li></ul><output id="count">3</output>`,
  `document.querySelector('#search').addEventListener('input', event => { const query = event.currentTarget.value.trim().toLocaleLowerCase('vi'); let count = 0; document.querySelectorAll('#books li').forEach(item => { item.hidden = !item.textContent.toLocaleLowerCase('vi').includes(query); if (!item.hidden) count++; }); document.querySelector('#count').textContent = count; });`,
  [
    "event.currentTarget.value.trim().toLocaleLowerCase('vi')",
    "event.currentTarget.value",
  ],
  [
    test(
      "Hoa thường và khoảng trắng",
      [input("#search", " DOM ")],
      [
        { selector: "#books li:nth-child(1)", visible: true },
        { selector: "#books li:nth-child(2)", visible: false },
        { selector: "#count", text: "2" },
      ],
    ),
    test(
      "Xóa bộ lọc khôi phục danh sách",
      [input("#search", "")],
      [
        { selector: "#books li", visible: true, count: 3 },
        { selector: "#count", text: "3" },
      ],
    ),
  ],
  "Chuẩn hóa cùng một cách ở cả truy vấn lẫn dữ liệu so sánh.",
);
add(
  2,
  "selected-option-data",
  "forms",
  "Đọc giá của option đang chọn",
  "Thành tiền bằng số lượng nhân data-price của option hiện tại, không đọc giá của option đầu.",
  `<label>Vé <select id="ticket"><option value="standard" data-price="30">Thường</option><option value="student" data-price="20">Sinh viên</option></select></label><label>Số vé <input id="quantity" value="2"></label><button id="total">Tính</button><output id="price"></output>`,
  `document.querySelector('#total').addEventListener('click', () => { const select = document.querySelector('#ticket'); const price = Number(select.selectedOptions[0].dataset.price); document.querySelector('#price').textContent = price * Number(document.querySelector('#quantity').value); });`,
  [
    "select.selectedOptions[0].dataset.price",
    "select.options[0].dataset.price",
  ],
  [
    test(
      "Giá vé thường",
      [click("#total")],
      [{ selector: "#price", text: "60" }],
    ),
    test(
      "Đổi vé thay đơn giá",
      [change("#ticket", "student"), click("#total")],
      [{ selector: "#price", text: "40" }],
    ),
  ],
  "selectedOptions phản ánh lựa chọn hiện tại; options[0] chỉ là vị trí đầu.",
);
add(
  2,
  "mixed-checkbox",
  "state",
  "Trạng thái chọn một phần",
  "Đánh dấu từng mục phải đưa nút chọn tất cả về mixed hoặc true theo số mục đã chọn.",
  `<input id="all" type="checkbox" aria-label="Chọn tất cả" aria-checked="false"><label><input id="one" class="part" type="checkbox">A</label><label><input id="two" class="part" type="checkbox">B</label><output id="summary">0/2</output>`,
  `function sync() { const boxes = [...document.querySelectorAll('.part')]; const n = boxes.filter(box => box.checked).length; const all = document.querySelector('#all'); all.checked = n === boxes.length; all.indeterminate = n > 0 && n < boxes.length; all.setAttribute('aria-checked', all.indeterminate ? 'mixed' : String(all.checked)); document.querySelector('#summary').textContent = n + '/' + boxes.length; } document.querySelectorAll('.part').forEach(box => box.addEventListener('change', sync)); document.querySelector('#all').addEventListener('change', event => { document.querySelectorAll('.part').forEach(box => { box.checked = event.currentTarget.checked; }); sync(); });`,
  ["n === boxes.length", "n > 0"],
  [
    test(
      "Một phần tạo mixed",
      [click("#one")],
      [
        { selector: "#all", attr: { "aria-checked": "mixed" } },
        { selector: "#summary", text: "1/2" },
      ],
    ),
    test(
      "Chọn tất cả từ mixed phải chọn đủ mục",
      [click("#all")],
      [
        { selector: "#all", attr: { "aria-checked": "true" } },
        { selector: "#summary", text: "2/2" },
      ],
    ),
    test(
      "Bỏ chọn tất cả",
      [click("#all")],
      [
        { selector: "#summary", text: "0/2" },
        { selector: "#all", attr: { "aria-checked": "false" } },
      ],
    ),
  ],
  "Tính lại từ các checkbox con; chọn tất cả chỉ đúng khi mọi mục đều được chọn.",
);
add(
  2,
  "exclusive-accordion",
  "state",
  "Chỉ một mục FAQ được mở",
  "Mở câu B phải đóng câu A và đồng bộ aria-expanded của cả hai nút.",
  `<section><button id="a" data-panel="answer-a" aria-expanded="false">Câu A</button><p id="answer-a" hidden>Trả lời A</p><button id="b" data-panel="answer-b" aria-expanded="false">Câu B</button><p id="answer-b" hidden>Trả lời B</p></section>`,
  `const buttons = [...document.querySelectorAll('[data-panel]')]; buttons.forEach(target => target.addEventListener('click', () => { const opening = target.getAttribute('aria-expanded') !== 'true'; buttons.forEach(button => { const show = button === target && opening; button.setAttribute('aria-expanded', String(show)); document.getElementById(button.dataset.panel).hidden = !show; }); }));`,
  [
    "buttons.forEach(button => { const show",
    "buttons.filter(button => button === target).forEach(button => { const show",
  ],
  [
    test(
      "Mở mục đầu",
      [click("#a")],
      [
        { selector: "#answer-a", visible: true },
        { selector: "#a", attr: { "aria-expanded": "true" } },
      ],
    ),
    test(
      "Mở mục khác đóng mục cũ",
      [click("#b")],
      [
        { selector: "#answer-a", visible: false },
        { selector: "#a", attr: { "aria-expanded": "false" } },
        { selector: "#answer-b", visible: true },
        { selector: "#b", attr: { "aria-expanded": "true" } },
      ],
    ),
  ],
  "Mỗi lần chọn cần cập nhật cả tập accordion, không chỉ riêng nút đang bấm.",
);
add(
  2,
  "component-counters",
  "state",
  "Hai bộ đếm độc lập",
  "Mỗi nút cộng chỉ làm tăng output trong widget sở hữu nó.",
  `<section id="first" class="widget"><button>Cộng A</button><output>0</output></section><section id="second" class="widget"><button>Cộng B</button><output>0</output></section>`,
  `document.querySelectorAll('.widget button').forEach(button => button.addEventListener('click', () => { const output = button.closest('.widget').querySelector('output'); output.textContent = Number(output.textContent) + 1; }));`,
  [
    "button.closest('.widget').querySelector('output')",
    "document.querySelector('.widget output')",
  ],
  [
    test(
      "Bộ đếm A",
      [click("#first button"), click("#first button")],
      [
        { selector: "#first output", text: "2" },
        { selector: "#second output", text: "0" },
      ],
    ),
    test(
      "Bộ đếm B không đổi A",
      [click("#second button")],
      [
        { selector: "#first output", text: "2" },
        { selector: "#second output", text: "1" },
      ],
    ),
  ],
  "Truy vấn trong widget gần nhất để thành phần tái sử dụng không dùng nhầm trạng thái.",
);

// 23 advanced tasks: identity, lifecycle, accessibility and derived DOM state.
add(
  3,
  "listener-idempotent",
  "events",
  "Khởi tạo lại không nhân listener",
  "Bấm Gắn công cụ nhiều lần vẫn chỉ tăng bộ đếm một đơn vị mỗi click; gắn lại sau khi dùng cũng không nhân đôi.",
  `<button id="mount">Gắn công cụ</button><button id="increment">Tăng</button><output id="count">0</output>`,
  `const button = document.querySelector('#increment'); let count = 0; function increment() { document.querySelector('#count').textContent = ++count; } document.querySelector('#mount').addEventListener('click', () => { button.removeEventListener('click', increment); button.addEventListener('click', increment); });`,
  [
    "button.addEventListener('click', increment)",
    "button.addEventListener('click', () => increment())",
  ],
  [
    test(
      "Gắn ba lần chỉ chạy một handler",
      [click("#mount"), click("#mount"), click("#mount"), click("#increment")],
      [{ selector: "#count", text: "1" }],
    ),
    test(
      "Gắn lại sau sử dụng",
      [click("#mount"), click("#increment")],
      [{ selector: "#count", text: "2" }],
    ),
  ],
  "add/removeEventListener nhận cùng một tham chiếu hàm; mỗi arrow mới là một listener khác.",
);
add(
  3,
  "rerender-reference",
  "events",
  "Tham chiếu input sau khi dựng lại",
  "Dựng lại thay input cũ bằng nút mới; khi gõ, nhãn xem trước phải lấy giá trị của input mới đang phát sự kiện.",
  `<div id="editor"><label>Tiêu đề <input id="title"></label></div><button id="rebuild">Dựng lại</button><output id="preview">Chờ nhập</output>`,
  `const editor = document.querySelector('#editor'); const original = document.querySelector('#title'); editor.addEventListener('input', event => { document.querySelector('#preview').textContent = event.target.value; }); document.querySelector('#rebuild').addEventListener('click', () => { editor.innerHTML = '<label>Tiêu đề <input id="title"></label>'; document.querySelector('#preview').textContent = 'Chờ nhập'; });`,
  ["event.target.value", "original.value"],
  [
    test(
      "Input ban đầu",
      [input("#title", "Bản cũ")],
      [{ selector: "#preview", text: "Bản cũ" }],
    ),
    test(
      "Input thay thế không dùng tham chiếu tách DOM",
      [click("#rebuild"), input("#title", "Bản mới")],
      [
        { selector: "#preview", text: "Bản mới" },
        { selector: "#title", count: 1 },
      ],
    ),
  ],
  "Tham chiếu cũ vẫn tồn tại sau innerHTML, nhưng nó không còn là input trong giao diện mới.",
);
add(
  3,
  "table-derived-total",
  "state",
  "Xóa hàng và tính lại tổng",
  "Xóa hàng B rồi C phải cập nhật tổng theo các hàng còn trong DOM, không giữ ảnh chụp tổng cũ.",
  `<table><tbody id="rows"><tr data-cost="20" id="a"><td>A</td><td><button>Xóa A</button></td></tr><tr data-cost="30" id="b"><td>B</td><td><button>Xóa B</button></td></tr><tr data-cost="40" id="c"><td>C</td><td><button>Xóa C</button></td></tr></tbody></table><output id="total">90</output>`,
  `const rows = document.querySelector('#rows'); const initial = [...rows.children]; rows.addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; button.closest('tr').remove(); const remaining = [...rows.children]; document.querySelector('#total').textContent = remaining.reduce((sum, row) => sum + Number(row.dataset.cost), 0); });`,
  ["remaining.reduce", "initial.reduce"],
  [
    test(
      "Xóa B cập nhật tổng",
      [click("#b button")],
      [
        { selector: "#rows tr", count: 2 },
        { selector: "#b", count: 0 },
        { selector: "#total", text: "60" },
      ],
    ),
    test(
      "Xóa tiếp C",
      [click("#c button")],
      [
        { selector: "#rows tr", count: 1 },
        { selector: "#a", count: 1 },
        { selector: "#total", text: "20" },
      ],
    ),
  ],
  "Dữ liệu dẫn xuất cần tính từ các hàng hiện tại sau mutation, không từ mảng nút ban đầu.",
);
add(
  3,
  "edit-by-id",
  "state",
  "Sửa đúng hàng có tên trùng",
  "Hai mặt hàng cùng tên Bút nhưng ID khác nhau. Sửa giá hàng 20 không được đổi hàng 10.",
  `<ul id="products"></ul><label>Giá mới <input id="price"></label><button id="save">Lưu giá</button>`,
  `const products = [{ id: '10', name: 'Bút', price: 10 }, { id: '20', name: 'Bút', price: 20 }]; let selected = null; function render() { const list = document.querySelector('#products'); list.replaceChildren(); products.forEach(product => { const li = document.createElement('li'); li.dataset.id = product.id; const price = document.createElement('span'); price.textContent = product.price; price.className = 'price'; const button = document.createElement('button'); button.textContent = 'Sửa ' + product.id; li.append(product.name + ' ', price, button); list.append(li); }); } document.querySelector('#products').addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; selected = button.closest('li').dataset.id; document.querySelector('#price').value = products.find(item => item.id === selected).price; }); document.querySelector('#save').addEventListener('click', () => { if (!selected) return; const product = products.find(item => item.id === selected); product.price = Number(document.querySelector('#price').value); render(); }); render();`,
  [
    "const product = products.find(item => item.id === selected)",
    "const product = products.find(item => item.name === 'Bút')",
  ],
  [
    test(
      "ID 20 cập nhật độc lập",
      [click('[data-id="20"] button'), input("#price", "35"), click("#save")],
      [
        { selector: '[data-id="10"] .price', text: "10" },
        { selector: '[data-id="20"] .price', text: "35" },
      ],
    ),
    test(
      "Có thể đổi sang hàng khác",
      [click('[data-id="10"] button'), input("#price", "15"), click("#save")],
      [
        { selector: '[data-id="10"] .price', text: "15" },
        { selector: '[data-id="20"] .price', text: "35" },
      ],
    ),
  ],
  "Tên hiển thị không phải khóa định danh; chọn và cập nhật bằng ID ổn định.",
);
add(
  3,
  "move-existing-node",
  "nodes",
  "Đưa mục lên trước mà giữ danh tính",
  "Bấm Lên của C hai lần đưa thứ tự A–B–C thành C–A–B; không tạo bản sao và giữ class selected của C.",
  `<ul id="order"><li data-id="a">A <button>Lên A</button></li><li data-id="b">B <button>Lên B</button></li><li data-id="c" class="selected">C <button>Lên C</button></li></ul>`,
  `document.querySelector('#order').addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; const item = button.closest('li'); const previous = item.previousElementSibling; if (previous) item.parentElement.insertBefore(item, previous); });`,
  [
    "item.parentElement.insertBefore(item, previous)",
    "item.parentElement.append(item)",
  ],
  [
    test(
      "Đổi chỗ một bậc",
      [click('[data-id="c"] button')],
      [
        { selector: "#order li:nth-child(2)", attr: { "data-id": "c" } },
        { selector: "#order li:nth-child(3)", attr: { "data-id": "b" } },
      ],
    ),
    test(
      "Đưa lên đầu giữ node",
      [click('[data-id="c"] button')],
      [
        {
          selector: "#order li:first-child",
          attr: { "data-id": "c" },
          classes: ["selected"],
        },
        { selector: "#order li", count: 3 },
        { selector: '[data-id="c"]', count: 1 },
      ],
    ),
  ],
  "insertBefore có thể di chuyển node hiện có; append đặt node xuống cuối, không phải lên trước.",
);
add(
  3,
  "keyboard-tabs",
  "events",
  "Tabs có điều hướng bàn phím",
  "ArrowRight chuyển sang tab tiếp theo; End và Home chọn cuối/đầu, đồng bộ tabindex, aria-selected và panel.",
  `<div role="tablist"><button id="tab-a" role="tab" data-panel="panel-a" tabindex="0" aria-selected="true">A</button><button id="tab-b" role="tab" data-panel="panel-b" tabindex="-1" aria-selected="false">B</button><button id="tab-c" role="tab" data-panel="panel-c" tabindex="-1" aria-selected="false">C</button></div><p id="panel-a">Nội dung A</p><p id="panel-b" hidden>Nội dung B</p><p id="panel-c" hidden>Nội dung C</p>`,
  `const tabs = [...document.querySelectorAll('[role="tab"]')]; function select(index) { tabs.forEach((tab, i) => { const active = i === index; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; document.getElementById(tab.dataset.panel).hidden = !active; }); tabs[index].focus(); } tabs.forEach((tab, index) => { tab.addEventListener('click', () => select(index)); tab.addEventListener('keydown', event => { let next; if (event.key === 'ArrowRight') next = (index + 1) % tabs.length; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = tabs.length - 1; else return; event.preventDefault(); select(next); }); });`,
  ["(index + 1) % tabs.length", "(index + tabs.length - 1) % tabs.length"],
  [
    test(
      "Đi sang phải chọn B",
      [key("#tab-a", "ArrowRight")],
      [
        {
          selector: "#tab-b",
          attr: { "aria-selected": "true", tabindex: "0" },
        },
        {
          selector: "#tab-a",
          attr: { "aria-selected": "false", tabindex: "-1" },
        },
        { selector: "#panel-b", visible: true },
        { selector: "#panel-a", visible: false },
      ],
    ),
    test(
      "Cuối và đầu",
      [key("#tab-b", "End"), key("#tab-c", "Home")],
      [
        { selector: "#tab-a", attr: { "aria-selected": "true" } },
        { selector: "#panel-a", visible: true },
        { selector: "#panel-c", visible: false },
      ],
    ),
  ],
  "Tab đang chọn, tab có thể nhận Tab focus và panel hiển thị phải cùng chỉ về một mục.",
);
add(
  3,
  "focus-return",
  "events",
  "Hộp nhập trả lại đường Tab khi đóng",
  "Mở hộp: input nhận tabindex 0, nút mở nhận -1; đóng hộp: trả nút mở về 0 và input về -1, đồng bộ hidden/aria-hidden.",
  `<button id="open" tabindex="0">Mở hộp nhập</button><section id="dialog" role="dialog" aria-label="Nhập tên" aria-hidden="true" hidden><label>Tên <input id="name" tabindex="-1"></label><button id="close">Đóng</button></section>`,
  `const opener = document.querySelector('#open'); const panel = document.querySelector('#dialog'); const field = document.querySelector('#name'); opener.addEventListener('click', () => { panel.hidden = false; panel.setAttribute('aria-hidden', 'false'); opener.tabIndex = -1; field.tabIndex = 0; field.focus(); }); document.querySelector('#close').addEventListener('click', () => { panel.hidden = true; panel.setAttribute('aria-hidden', 'true'); field.tabIndex = -1; opener.tabIndex = 0; opener.focus(); });`,
  [
    "opener.tabIndex = 0; opener.focus()",
    "opener.tabIndex = -1; opener.focus()",
  ],
  [
    test(
      "Mở đưa trường vào đường Tab",
      [click("#open")],
      [
        {
          selector: "#dialog",
          visible: true,
          attr: { "aria-hidden": "false" },
        },
        { selector: "#name", attr: { tabindex: "0" } },
        { selector: "#open", attr: { tabindex: "-1" } },
      ],
    ),
    test(
      "Đóng khôi phục đường Tab của nút mở",
      [click("#close")],
      [
        {
          selector: "#dialog",
          visible: false,
          attr: { "aria-hidden": "true" },
        },
        { selector: "#name", attr: { tabindex: "-1" } },
        { selector: "#open", attr: { tabindex: "0" } },
      ],
    ),
    test(
      "Mở/đóng lại vẫn giữ trạng thái nhất quán",
      [click("#open"), click("#close")],
      [
        { selector: "#dialog", visible: false },
        { selector: "#open", attr: { tabindex: "0" } },
      ],
    ),
  ],
  "tabindex là trạng thái DOM thực dùng cho điều hướng bàn phím. focus() được dùng trong preview; bộ chấm kiểm tra đường Tab và trạng thái hiển thị thay vì giả lập activeElement của iframe ẩn.",
);
add(
  3,
  "current-edit-target",
  "state",
  "Hộp sửa dùng đúng mục đang mở",
  "Mở sửa ghi chú A rồi B; mỗi lần Lưu phải dùng ID hiện đang chọn, không tham chiếu cố định lần đầu.",
  `<article data-note="a"><span>Ghi chú A</span><button data-edit="a">Mở A</button></article><article data-note="b"><span>Ghi chú B</span><button data-edit="b">Mở B</button></article><section id="edit" hidden><label>Nội dung <input id="draft"></label><button id="save">Lưu</button></section>`,
  `let selected = null; document.querySelectorAll('[data-edit]').forEach(button => button.addEventListener('click', () => { selected = button.dataset.edit; document.querySelector('#draft').value = document.querySelector('[data-note="' + selected + '"] span').textContent; document.querySelector('#edit').hidden = false; })); document.querySelector('#save').addEventListener('click', () => { if (!selected) return; const target = document.querySelector('[data-note="' + selected + '"] span'); target.textContent = document.querySelector('#draft').value; document.querySelector('#edit').hidden = true; });`,
  [
    "const target = document.querySelector('[data-note=\"' + selected + '\"] span')",
    "const target = document.querySelector('[data-note=\"a\"] span')",
  ],
  [
    test(
      "Lưu A",
      [click('[data-edit="a"]'), input("#draft", "A đã sửa"), click("#save")],
      [{ selector: '[data-note="a"] span', text: "A đã sửa" }],
    ),
    test(
      "Đổi mục sang B",
      [click('[data-edit="b"]'), input("#draft", "B đã sửa"), click("#save")],
      [
        { selector: '[data-note="b"] span', text: "B đã sửa" },
        { selector: '[data-note="a"] span', text: "A đã sửa" },
        { selector: "#edit", visible: false },
      ],
    ),
  ],
  "Đọc định danh đang mở ở thời điểm Lưu; không giữ một phần tử đích cố định cho mọi lần sửa.",
);
add(
  3,
  "observer-subtree",
  "nodes",
  "Quan sát thay đổi ở các nút cháu",
  "Thêm nhãn vào phần tử con sâu trong danh sách; MutationObserver phải cập nhật số nhãn qua mỗi lượt.",
  `<ul id="list"><li><div id="labels"></div></li></ul><button id="add-label">Thêm nhãn</button><output id="count">0</output>`,
  `const list = document.querySelector('#list'); const observer = new MutationObserver(() => { document.querySelector('#count').textContent = list.querySelectorAll('.label').length; }); observer.observe(list, { childList: true, subtree: true }); document.querySelector('#add-label').addEventListener('click', () => { const span = document.createElement('span'); span.className = 'label'; span.textContent = 'DOM'; document.querySelector('#labels').append(span); });`,
  ["subtree: true", "subtree: false"],
  [
    test(
      "Nhận mutation ở nút cháu",
      [click("#add-label")],
      [{ selector: "#count", text: "1" }],
    ),
    test(
      "Tiếp tục nhận mutation",
      [click("#add-label")],
      [
        { selector: "#count", text: "2" },
        { selector: "#list .label", count: 2 },
      ],
    ),
  ],
  "childList chỉ quan sát con trực tiếp; subtree mở rộng theo dõi xuống cây con.",
);
add(
  3,
  "detach-state",
  "nodes",
  "Tách và gắn lại vùng nhập đang làm",
  "Cất panel rồi mở lại phải giữ giá trị input và listener tăng đếm gắn trên nút con.",
  `<div id="host"><section id="panel"><label>Bản nháp <input id="draft" value="Ban đầu"></label><button id="count-up">Đếm</button><output id="count">0</output></section></div><button id="stash">Cất panel</button><button id="restore">Mở lại</button>`,
  `const panel = document.querySelector('#panel'); let count = 0; document.querySelector('#count-up').addEventListener('click', () => { document.querySelector('#count').textContent = ++count; }); document.querySelector('#stash').addEventListener('click', () => panel.remove()); document.querySelector('#restore').addEventListener('click', () => { document.querySelector('#host').append(panel); });`,
  [
    "document.querySelector('#host').append(panel)",
    "document.querySelector('#host').innerHTML = panel.outerHTML",
  ],
  [
    test(
      "Giữ input value và listener khi gắn lại node",
      [
        input("#draft", "Đang viết"),
        click("#count-up"),
        click("#stash"),
        click("#restore"),
        click("#count-up"),
      ],
      [
        { selector: "#draft", value: "Đang viết" },
        { selector: "#count", text: "2" },
        { selector: "#panel", count: 1 },
      ],
    ),
  ],
  "Giữ node thật bảo toàn trạng thái và listener; outerHTML dựng một cây mới từ thuộc tính ban đầu.",
);
add(
  3,
  "dynamic-field-errors",
  "forms",
  "Lỗi đúng trường trong form dựng động",
  "Thêm hai trường email. Khi sửa email thứ hai, chỉ thông báo lỗi của trường thứ hai thay đổi.",
  `<form id="builder"></form><button id="add-field">Thêm email</button>`,
  `let serial = 0; document.querySelector('#add-field').addEventListener('click', () => { const field = document.createElement('div'); field.className = 'field'; field.dataset.id = String(++serial); const label = document.createElement('label'); label.textContent = 'Email ' + serial; const input = document.createElement('input'); input.type = 'text'; const message = document.createElement('p'); message.className = 'error'; label.append(input); field.append(label, message); document.querySelector('#builder').append(field); }); document.querySelector('#builder').addEventListener('input', event => { if (!event.target.matches('input')) return; const field = event.target.closest('.field'); const valid = /^[^@ ]+@[^@ ]+\\.[^@ ]+$/.test(event.target.value); const message = field.querySelector('.error'); message.textContent = valid ? '' : 'Email chưa hợp lệ'; event.target.setAttribute('aria-invalid', String(!valid)); });`,
  [
    "const message = field.querySelector('.error')",
    "const message = document.querySelector('.error')",
  ],
  [
    test(
      "Lỗi nằm đúng trường mới",
      [
        click("#add-field"),
        click("#add-field"),
        input('[data-id="2"] input', "sai"),
      ],
      [
        { selector: '[data-id="1"] .error', text: "" },
        { selector: '[data-id="2"] .error', text: "Email chưa hợp lệ" },
        { selector: '[data-id="2"] input', attr: { "aria-invalid": "true" } },
      ],
    ),
    test(
      "Email thiếu dấu chấm vẫn chưa hợp lệ",
      [input('[data-id="2"] input', "sv@exampleXedu")],
      [
        { selector: '[data-id="1"] .error', text: "" },
        { selector: '[data-id="2"] .error', text: "Email chưa hợp lệ" },
      ],
    ),
    test(
      "Sửa hợp lệ xóa lỗi đúng trường",
      [input('[data-id="2"] input', "sv@example.edu")],
      [
        { selector: '[data-id="2"] .error', text: "" },
        { selector: '[data-id="2"] input', attr: { "aria-invalid": "false" } },
      ],
    ),
  ],
  "Listener ủy quyền dùng closest để tìm trường sở hữu input rồi cập nhật lỗi trong đúng phạm vi.",
);
add(
  3,
  "fieldset-payload",
  "forms",
  "Vô hiệu hóa nhóm trường đúng ngữ nghĩa",
  "Bỏ chọn thông tin công ty phải disable fieldset để FormData không gửi company; bật lại vẫn lấy được dữ liệu mới.",
  `<form id="invoice"><label><input id="business" type="checkbox" checked> Hóa đơn công ty</label><fieldset id="company-fields"><label>Công ty <input name="company" value="Sao Mai"></label></fieldset><button>Xuất dữ liệu</button></form><output id="payload"></output>`,
  `document.querySelector('#business').addEventListener('change', event => { document.querySelector('#company-fields').disabled = !event.currentTarget.checked; }); document.querySelector('#invoice').addEventListener('submit', event => { event.preventDefault(); const data = new FormData(event.currentTarget); document.querySelector('#payload').textContent = data.get('company') || 'Khách lẻ'; });`,
  [
    ".disabled = !event.currentTarget.checked",
    ".readOnly = !event.currentTarget.checked",
  ],
  [
    test(
      "Nhóm bị disable không vào payload",
      [click("#business"), submit("#invoice")],
      [
        { selector: "#company-fields", attr: { disabled: "" } },
        { selector: "#payload", text: "Khách lẻ" },
      ],
    ),
    test(
      "Bật lại nhận dữ liệu đang nhập",
      [
        click("#business"),
        input('input[name="company"]', "An Bình"),
        submit("#invoice"),
      ],
      [
        { selector: "#company-fields", attr: { disabled: null } },
        { selector: "#payload", text: "An Bình" },
      ],
    ),
  ],
  "disabled trên fieldset tác động các control con và FormData; readOnly không có nghĩa đó với fieldset.",
);
add(
  3,
  "basket-live-values",
  "state",
  "Giỏ hàng tính từ giá trị đang nhập",
  "Thay số lượng và xóa hàng phải tính lại tổng; không dùng defaultValue của ô nhập.",
  `<div id="basket"><article data-price="10" id="line-a"><label>Số bút <input value="2"></label><button>Xóa bút</button></article><article data-price="30" id="line-b"><label>Số vở <input value="1"></label><button>Xóa vở</button></article></div><output id="total">50</output>`,
  `const basket = document.querySelector('#basket'); function update() { let sum = 0; basket.querySelectorAll('article').forEach(row => { const quantity = Number(row.querySelector('input').value); sum += quantity * Number(row.dataset.price); }); document.querySelector('#total').textContent = sum; } basket.addEventListener('input', update); basket.addEventListener('click', event => { const button = event.target.closest('button'); if (button) { button.closest('article').remove(); update(); } });`,
  [
    "row.querySelector('input').value",
    "row.querySelector('input').defaultValue",
  ],
  [
    test(
      "Số lượng hiện tại thay tổng",
      [input("#line-a input", "3")],
      [{ selector: "#total", text: "60" }],
    ),
    test(
      "Xóa hàng tính từ các mục còn lại",
      [click("#line-b button")],
      [
        { selector: "#line-b", count: 0 },
        { selector: "#line-a input", value: "3" },
        { selector: "#total", text: "30" },
      ],
    ),
  ],
  "value là trạng thái hiện tại, defaultValue là dữ liệu khởi tạo trong HTML.",
);
add(
  3,
  "pagination-after-delete",
  "state",
  "Không mắc kẹt ở trang rỗng",
  "Danh sách có hai mục mỗi trang. Xóa hết trang cuối phải lùi về trang cuối còn dữ liệu và cập nhật nhãn trang.",
  `<ul id="records"></ul><button id="next">Trang sau</button><output id="page"></output>`,
  `let items = [1, 2, 3, 4, 5, 6]; let page = 1; const size = 2; function render() { const pages = Math.max(1, Math.ceil(items.length / size)); page = Math.min(page, pages); const list = document.querySelector('#records'); list.replaceChildren(); items.slice((page - 1) * size, page * size).forEach(id => { const li = document.createElement('li'); li.dataset.id = String(id); li.textContent = 'Hồ sơ ' + id; const button = document.createElement('button'); button.textContent = 'Xóa'; li.append(button); list.append(li); }); document.querySelector('#page').textContent = page + '/' + pages; } document.querySelector('#next').addEventListener('click', () => { page++; render(); }); document.querySelector('#records').addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; const id = Number(button.closest('li').dataset.id); items = items.filter(item => item !== id); render(); }); render();`,
  ["page = Math.min(page, pages);", "page = page;"],
  [
    test(
      "Đi đến trang cuối",
      [click("#next"), click("#next")],
      [
        { selector: "#page", text: "3/3" },
        { selector: "#records li:first-child", attr: { "data-id": "5" } },
      ],
    ),
    test(
      "Xóa hết trang cuối thì lùi trang",
      [click('[data-id="6"] button'), click('[data-id="5"] button')],
      [
        { selector: "#page", text: "2/2" },
        { selector: "#records li", count: 2 },
        { selector: "#records li:first-child", attr: { "data-id": "3" } },
        { selector: "#records li:last-child", attr: { "data-id": "4" } },
      ],
    ),
  ],
  "Giới hạn lại chỉ số trang sau mọi thay đổi số lượng dữ liệu, trước khi cắt mảng để render.",
);
add(
  3,
  "undo-listener",
  "nodes",
  "Hoàn tác xóa vẫn giữ listener",
  "Tăng số lần dùng một mục, xóa rồi hoàn tác; nút con của mục được trả lại phải tiếp tục tăng đếm.",
  `<ul id="list"><li id="entry"><button id="use">Dùng mục</button><output id="count">0</output></li></ul><button id="remove">Xóa mục</button><button id="undo">Hoàn tác</button>`,
  `let removed = null; const entry = document.querySelector('#entry'); let count = 0; document.querySelector('#use').addEventListener('click', () => { document.querySelector('#count').textContent = ++count; }); document.querySelector('#remove').addEventListener('click', () => { removed = entry; entry.remove(); }); document.querySelector('#undo').addEventListener('click', () => { if (removed) { document.querySelector('#list').append(removed); removed = null; } });`,
  ["removed = entry;", "removed = entry.cloneNode(true);"],
  [
    test(
      "Hoàn tác giữ node đã gắn listener",
      [click("#use"), click("#remove"), click("#undo"), click("#use")],
      [
        { selector: "#count", text: "2" },
        { selector: "#entry", count: 1 },
      ],
    ),
  ],
  "cloneNode sao chép DOM/thuộc tính nhưng không sao chép listener addEventListener.",
);
add(
  3,
  "safe-composed-row",
  "nodes",
  "Dựng hàng dữ liệu mà không phân tích HTML người dùng",
  "Thêm mục có ký tự giống thẻ phải giữ nguyên văn trong nhãn; nút xóa động vẫn hoạt động và không có thẻ b phát sinh.",
  `<label>Tên ghi chú <input id="note"></label><button id="add">Thêm</button><ul id="notes"></ul>`,
  `document.querySelector('#add').addEventListener('click', () => { const value = document.querySelector('#note').value.trim(); if (!value) return; const row = document.createElement('li'); const label = document.createElement('span'); label.className = 'entry-label'; label.textContent = value; const remove = document.createElement('button'); remove.textContent = 'Xóa'; row.append(label, remove); document.querySelector('#notes').append(row); }); document.querySelector('#notes').addEventListener('click', event => { const button = event.target.closest('button'); if (button) button.closest('li').remove(); });`,
  ["label.textContent = value", "label.innerHTML = value"],
  [
    test(
      "Dữ liệu được coi là văn bản trong hàng",
      [input("#note", "<b>Nháp</b>"), click("#add")],
      [
        { selector: "#notes .entry-label", text: "<b>Nháp</b>" },
        { selector: "#notes b", count: 0 },
        { selector: "#notes li button", count: 1 },
      ],
    ),
    test(
      "Nút động xóa đúng hàng",
      [click("#notes button")],
      [{ selector: "#notes li", count: 0 }],
    ),
  ],
  "Dựng cấu trúc bằng createElement và đưa dữ liệu vào textContent; listener ủy quyền vẫn độc lập với nội dung nhãn.",
);
add(
  3,
  "template-identifiers",
  "nodes",
  "Bản sao template có ID riêng",
  "Mỗi form sao từ template có ID input riêng và label tương ứng; nhập vào bản thứ hai chỉ đổi output của bản đó.",
  `<template id="prototype"><section class="entry"><label>Tên <input></label><output>Chờ nhập</output></section></template><div id="forms"></div><button id="new-form">Thêm form</button>`,
  `let serial = 0; document.querySelector('#new-form').addEventListener('click', () => { const clone = document.querySelector('#prototype').content.firstElementChild.cloneNode(true); serial++; const id = 'entry-' + serial; clone.querySelector('input').id = id; clone.querySelector('label').htmlFor = id; document.querySelector('#forms').append(clone); }); document.querySelector('#forms').addEventListener('input', event => { event.target.closest('.entry').querySelector('output').textContent = event.target.value; });`,
  ["const id = 'entry-' + serial", "const id = 'entry-1'"],
  [
    test(
      "Hai bản sao có nhãn/ID riêng",
      [click("#new-form"), click("#new-form")],
      [
        { selector: "#entry-1", count: 1 },
        { selector: "#entry-2", count: 1 },
        { selector: 'label[for="entry-2"]', count: 1 },
      ],
    ),
    test(
      "Nhập đúng bản sao",
      [input("#entry-2", "Lan Anh")],
      [
        { selector: "#forms .entry:first-child output", text: "Chờ nhập" },
        { selector: "#forms .entry:last-child output", text: "Lan Anh" },
      ],
    ),
  ],
  "Template không tự sinh ID mới; mỗi bản sao cần khóa riêng trước khi đưa vào DOM.",
);
add(
  3,
  "once-coupon",
  "events",
  "Mã ưu đãi dùng một lần mỗi đợt",
  "Hai click chỉ áp dụng ưu đãi một lần; cấp đợt mới cho phép thêm đúng một lần và không tích lũy listener.",
  `<button id="coupon">Áp dụng mã</button><button id="renew">Cấp đợt mới</button><output id="uses">0</output>`,
  `const coupon = document.querySelector('#coupon'); let uses = 0; function use() { document.querySelector('#uses').textContent = ++uses; } function install() { coupon.removeEventListener('click', use); coupon.addEventListener('click', use, { once: true }); } document.querySelector('#renew').addEventListener('click', install); install();`,
  ["once: true", "once: false"],
  [
    test(
      "Đợt đầu chỉ áp dụng một lần",
      [click("#coupon"), click("#coupon")],
      [{ selector: "#uses", text: "1" }],
    ),
    test(
      "Đợt mới cũng chỉ một lần",
      [click("#renew"), click("#renew"), click("#coupon"), click("#coupon")],
      [{ selector: "#uses", text: "2" }],
    ),
  ],
  "once tự gỡ listener sau lần chạy đầu; khi cấp lại vẫn phải gỡ listener cũ chưa được dùng.",
);
add(
  3,
  "custom-event-bubbles",
  "events",
  "Thông điệp thành phần đến bộ tổng hợp",
  "Nút trong vùng sản phẩm phát CustomEvent có quantity và price; giỏ cha nhận sự kiện nổi bọt và cộng đúng thành tiền.",
  `<section id="cart"><article><label>Số lượng <input id="quantity" value="2"></label><button id="add" data-price="15">Thêm vào giỏ</button></article><output id="total">0</output></section><output id="outside">Không đổi</output>`,
  `document.querySelector('#add').addEventListener('click', event => { event.currentTarget.dispatchEvent(new CustomEvent('cart:add', { bubbles: true, detail: { quantity: Number(document.querySelector('#quantity').value), price: Number(event.currentTarget.dataset.price) } })); }); document.querySelector('#cart').addEventListener('cart:add', event => { const output = document.querySelector('#total'); output.textContent = Number(output.textContent) + event.detail.quantity * event.detail.price; });`,
  ["bubbles: true", "bubbles: false"],
  [
    test(
      "Cha nhận payload từ con",
      [click("#add")],
      [
        { selector: "#total", text: "30" },
        { selector: "#outside", text: "Không đổi" },
      ],
    ),
    test(
      "Payload đọc mới mỗi lượt",
      [input("#quantity", "3"), click("#add")],
      [{ selector: "#total", text: "75" }],
    ),
  ],
  "CustomEvent mặc định không nổi bọt; thành phần cha chỉ nhận sự kiện con khi bật bubbles.",
);
add(
  3,
  "capture-phase",
  "events",
  "Nhật ký đúng các pha sự kiện",
  "Click nhãn con trong nút phải ghi capture → button → bubble; lần click sau bắt đầu một nhật ký mới.",
  `<section id="stage"><button id="button"><span id="label">Thực hiện</span></button></section><output id="trace"></output>`,
  `const stage = document.querySelector('#stage'); let trace = []; function paint() { document.querySelector('#trace').textContent = trace.join(' → '); } stage.addEventListener('click', () => { trace = ['capture']; paint(); }, true); document.querySelector('#button').addEventListener('click', () => { trace.push('button'); paint(); }); stage.addEventListener('click', () => { trace.push('bubble'); paint(); });`,
  ["}, true);", "}, false);"],
  [
    test(
      "Thứ tự pha khi click phần tử con",
      [click("#label")],
      [{ selector: "#trace", text: "capture → button → bubble" }],
    ),
    test(
      "Lượt sau có nhật ký riêng",
      [click("#label")],
      [{ selector: "#trace", text: "capture → button → bubble" }],
    ),
  ],
  "Listener capture chạy trên đường xuống trước target; listener bubble của cha chạy khi sự kiện đi ngược lên.",
);
add(
  3,
  "range-cross-field",
  "forms",
  "Hai trường cùng quyết định tính hợp lệ",
  "Khoảng số cần min ≤ max. Khi min vượt max, đánh dấu cả hai trường; sửa max phải xóa lỗi ở cả hai và cập nhật output.",
  `<form id="range"><label>Từ <input id="min" value="1"></label><label>Đến <input id="max" value="5"></label></form><output id="range-value">1–5</output><p id="error"></p>`,
  `function validate() { const first = document.querySelector('#min'); const last = document.querySelector('#max'); const min = Number(first.value); const max = Number(last.value); let valid = first.value.trim() !== '' && last.value.trim() !== '' && Number.isInteger(min) && Number.isInteger(max); if (min > max) valid = false; first.setAttribute('aria-invalid', String(!valid)); last.setAttribute('aria-invalid', String(!valid)); document.querySelector('#error').textContent = valid ? '' : 'Khoảng chưa hợp lệ'; if (valid) document.querySelector('#range-value').textContent = min + '–' + max; } document.querySelector('#range').addEventListener('input', validate);`,
  ["if (min > max)", "if (false)"],
  [
    test(
      "Min vượt max không ghi kết quả sai",
      [input("#min", "8")],
      [
        { selector: "#min", attr: { "aria-invalid": "true" } },
        { selector: "#max", attr: { "aria-invalid": "true" } },
        { selector: "#range-value", text: "1–5" },
        { selector: "#error", text: "Khoảng chưa hợp lệ" },
      ],
    ),
    test(
      "Sửa trường còn lại khôi phục cả cặp",
      [input("#max", "10")],
      [
        { selector: "#min", attr: { "aria-invalid": "false" } },
        { selector: "#max", attr: { "aria-invalid": "false" } },
        { selector: "#error", text: "" },
        { selector: "#range-value", text: "8–10" },
      ],
    ),
  ],
  "Ràng buộc phụ thuộc hai trường phải được đánh giá lại từ cả hai giá trị ở mọi lần input.",
);
add(
  3,
  "transfer-identity",
  "nodes",
  "Chuyển mục giữa hai danh sách",
  "Chuyển mục A từ Chờ sang Xong rồi trả lại; luôn chỉ có một A và nút của nó vẫn dùng được ở cả hai danh sách.",
  `<div id="board"><section><h3>Chờ</h3><ul id="todo"><li data-id="a">A <button>Chuyển</button></li><li data-id="b">B <button>Chuyển</button></li></ul></section><section><h3>Xong</h3><ul id="done"></ul></section></div><output id="counts">2 / 0</output>`,
  `document.querySelector('#board').addEventListener('click', event => { const button = event.target.closest('button'); if (!button) return; const item = button.closest('li'); const destination = item.parentElement.id === 'todo' ? document.querySelector('#done') : document.querySelector('#todo'); destination.append(item); document.querySelector('#counts').textContent = document.querySelectorAll('#todo li').length + ' / ' + document.querySelectorAll('#done li').length; });`,
  ["destination.append(item)", "destination.append(item.cloneNode(true))"],
  [
    test(
      "Chuyển không tạo bản sao",
      [click('[data-id="a"] button')],
      [
        { selector: '[data-id="a"]', count: 1 },
        { selector: '#done [data-id="a"]', count: 1 },
        { selector: "#counts", text: "1 / 1" },
      ],
    ),
    test(
      "Nút tiếp tục hoạt động sau khi đổi cha",
      [click('#done [data-id="a"] button')],
      [
        { selector: '[data-id="a"]', count: 1 },
        { selector: '#todo [data-id="a"]', count: 1 },
        { selector: "#counts", text: "2 / 0" },
      ],
    ),
  ],
  "append node hiện có là di chuyển; cloneNode sẽ tạo thêm đối tượng và làm lệch số lượng.",
);
add(
  3,
  "dependent-selects",
  "forms",
  "Select phụ thuộc không giữ lựa chọn cũ",
  "Đổi tỉnh phải thay danh sách huyện và chọn giá trị hợp lệ đầu tiên; output luôn dùng cặp tỉnh/huyện đang tồn tại.",
  `<label>Tỉnh <select id="province"><option value="na">Nghệ An</option><option value="ht">Hà Tĩnh</option></select></label><label>Đơn vị <select id="district"><option value="vinh">Vinh</option><option value="cualo">Cửa Lò</option></select></label><output id="address">na / vinh</output>`,
  `const catalog = { na: [['vinh', 'Vinh'], ['cualo', 'Cửa Lò']], ht: [['dt', 'Đức Thọ'], ['hs', 'Hương Sơn']] }; const province = document.querySelector('#province'); const district = document.querySelector('#district'); function sync() { document.querySelector('#address').textContent = province.value + ' / ' + district.value; } province.addEventListener('change', () => { const options = catalog[province.value].map(([value, label]) => { const option = document.createElement('option'); option.value = value; option.textContent = label; return option; }); district.replaceChildren(...options); district.selectedIndex = 0; sync(); }); district.addEventListener('change', sync);`,
  ["district.replaceChildren(...options)", "district.append(...options)"],
  [
    test(
      "Đổi tỉnh thay tập lựa chọn",
      [change("#province", "ht")],
      [
        { selector: "#district option", count: 2 },
        { selector: "#district", value: "dt" },
        { selector: "#address", text: "ht / dt" },
        { selector: '#district option[value="vinh"]', count: 0 },
      ],
    ),
    test(
      "Đổi huyện trong tỉnh hiện tại",
      [change("#district", "hs")],
      [{ selector: "#address", text: "ht / hs" }],
    ),
    test(
      "Quay về tỉnh đầu không giữ huyện cũ",
      [change("#province", "na")],
      [
        { selector: "#district", value: "vinh" },
        { selector: "#address", text: "na / vinh" },
        { selector: '#district option[value="hs"]', count: 0 },
      ],
    ),
  ],
  "Danh sách option mới phải thay tập cũ, sau đó chuẩn hóa selectedIndex trước khi đồng bộ dữ liệu dẫn xuất.",
);
