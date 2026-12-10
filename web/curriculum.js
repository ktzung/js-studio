// Nội dung biên soạn cho JS Studio, theo mạch CSE122 chương 5–8.
// Định hướng giáo trình là tài liệu tham khảo; các diễn giải và bài tập dưới đây là học liệu mới.
const MDN = "https://developer.mozilla.org/en-US/docs/";
export const TOPICS = [
  {
    id: "basics",
    name: "JavaScript nền tảng",
    subtitle: "Dữ liệu đi đến giao diện",
    chapter: "5",
  },
  {
    id: "select",
    name: "Tìm và khám phá DOM",
    subtitle: "Selector, cây và quan hệ",
    chapter: "6.1",
  },
  {
    id: "mutate",
    name: "Nội dung và thuộc tính",
    subtitle: "Từ một nút đến trạng thái giao diện",
    chapter: "6.2",
  },
  {
    id: "nodes",
    name: "Tạo và quản lý phần tử",
    subtitle: "Thêm, xóa, sao chép, dựng danh sách",
    chapter: "6.3",
  },
  {
    id: "events",
    name: "Sự kiện và tương tác",
    subtitle: "Click, bàn phím và event delegation",
    chapter: "6.4",
  },
  {
    id: "forms",
    name: "Biểu mẫu",
    subtitle: "Đọc dữ liệu và phản hồi hợp lệ",
    chapter: "6.5",
  },
  {
    id: "state",
    name: "Trạng thái và giao diện",
    subtitle: "Một nguồn dữ liệu, nhiều cách hiển thị",
    chapter: "6.6–6.8",
  },
  {
    id: "async",
    name: "Bất đồng bộ và API",
    subtitle: "Thời gian, Promise và dữ liệu mô phỏng",
    chapter: "7–8",
  },
];
export const LABS = [];
function lab(
  id,
  topic,
  level,
  title,
  summary,
  html,
  js,
  broken,
  tests,
  detail = {},
) {
  const chapter = TOPICS.find((t) => t.id === topic).chapter;
  LABS.push({
    id,
    topic,
    level,
    title,
    summary,
    chapter,
    html,
    css: "",
    js,
    broken,
    tests,
    theory: [
      { title: "Bài toán", text: summary },
      { title: "Cơ chế", text: detail.mechanism || detail.hint },
    ],
    steps: detail.steps || [
      "Chạy ví dụ và quan sát giao diện bên cạnh.",
      "Thực hiện các thao tác trong mục tiêu, rồi sửa một giá trị và chạy lại.",
    ],
    predict:
      detail.predict ||
      "Hãy dự đoán phần nào trong DOM thay đổi trước khi chạy mã.",
    hint:
      detail.hint ||
      "Xác định nút cần cập nhật, dữ liệu đầu vào và thời điểm xử lý.",
    extension:
      detail.extension || "Thay đầu vào và giải thích kết quả quan sát được.",
    ...detail,
    source: MDN + (detail.source || "Web/API/Document_Object_Model"),
  });
}
const click = (selector) => ({ type: "click", selector });
const input = (selector, value) => ({ type: "input", selector, value });
const change = (selector, value) => ({ type: "change", selector, value });
const submit = (selector) => ({ type: "submit", selector });
const wait = (ms) => ({ type: "wait", ms });
const check = (name, actions, expect, logs) => ({
  name,
  actions,
  expect,
  ...(logs ? { logs } : {}),
});

lab(
  "js-value",
  "basics",
  1,
  "Biến đầu tiên làm thay đổi trang",
  "Dữ liệu JavaScript chỉ xuất hiện trên trang khi ta gán nó cho một nút DOM.",
  `<section class="card">
  <span class="eyebrow">Nhà sách Sao Mai</span>
  <h2 id="greeting">Chưa có lời chào</h2>
  <p id="status">Đang chờ JavaScript</p>
</section>`,
  `const reader = 'Minh Anh';
const greeting = document.querySelector('#greeting');
greeting.textContent = 'Chào ' + reader;
document.querySelector('#status').textContent = 'Sẵn sàng khám phá DOM';
console.log('Đã cập nhật lời chào');`,
  `const reader = 'Minh Anh';
const greeting = document.querySelector('#greeting');
greeting.textContent = 'Chào reader';
console.log('Đã cập nhật lời chào');`,
  [
    check(
      "Dữ liệu được nối vào nội dung",
      [],
      [
        { selector: "#greeting", text: "Chào Minh Anh" },
        { selector: "#status", text: "Sẵn sàng khám phá DOM" },
      ],
    ),
  ],
  {
    hint: "reader là tên biến; nếu đặt nó bên trong chuỗi thì trình duyệt in nguyên chữ reader.",
    mechanism:
      "JavaScript giữ giá trị trong biến; querySelector trả về phần tử. Gán textContent thay các nút con bằng nội dung văn bản.",
    predict:
      "Nếu đổi giá trị reader nhưng chưa bấm Chạy mã, giao diện có đổi không?",
    steps: [
      "Chạy mã rồi đối chiếu lời chào và console.",
      "Đổi Minh Anh thành tên khác, chạy lại và quan sát cây DOM.",
    ],
    extension:
      "Thêm biến course và tạo lời chào có cả tên người học lẫn học phần.",
    source: "Web/API/Node/textContent",
  },
);

lab(
  "js-number",
  "basics",
  1,
  "Một chuỗi không phải một con số",
  "Giá trị input là chuỗi; cần chuyển kiểu trước khi cộng số lượng sách.",
  `<div class="card">
  <label for="quantity">Số sách hiện có</label>
  <input id="quantity" type="number" value="2" min="0">
  <button id="add">Nhập thêm 3 cuốn</button>
  <output id="total">Chưa tính</output>
</div>`,
  `document.querySelector('#add').addEventListener('click', () => {
  const quantity = Number(document.querySelector('#quantity').value);
  document.querySelector('#total').textContent = quantity + 3;
});`,
  `document.querySelector('#add').addEventListener('click', () => {
  const quantity = document.querySelector('#quantity').value;
  document.querySelector('#total').textContent = quantity + 3;
});`,
  [
    check(
      "2 cộng 3 bằng 5",
      [click("#add")],
      [{ selector: "#total", text: "5" }],
    ),
    check(
      "Đọc lại đầu vào mới",
      [input("#quantity", "8"), click("#add")],
      [{ selector: "#total", text: "11" }],
    ),
  ],
  {
    hint: "Number(input.value) chuyển chuỗi số thành số trước khi dùng toán tử +.",
    mechanism:
      "value của input thông thường là chuỗi, kể cả input type=number. Toán tử + nối chuỗi nếu một toán hạng là chuỗi.",
    predict: 'Kết quả của "2" + 3 khác 2 + 3 như thế nào?',
    extension:
      "Nếu input trống, ứng dụng nên báo lỗi hay hiểu là 0? Viết chính sách rõ ràng.",
    source: "Web/JavaScript/Reference/Global_Objects/Number",
  },
);

lab(
  "js-condition",
  "basics",
  1,
  "Tồn kho điều khiển nút mua",
  "Một điều kiện vừa quyết định thông báo vừa quyết định khả năng thao tác.",
  `<article class="card">
  <h2>Dế Mèn phiêu lưu ký</h2>
  <label for="stock">Số lượng trong kho</label>
  <input id="stock" type="number" value="0" min="0">
  <button id="refresh">Cập nhật tồn kho</button>
  <p id="message"></p>
  <button id="buy">Thêm vào giỏ</button>
</article>`,
  `function renderStock() {
  const available = Number(document.querySelector('#stock').value) > 0;
  document.querySelector('#message').textContent = available ? 'Còn sách' : 'Tạm hết sách';
  document.querySelector('#buy').disabled = !available;
}
document.querySelector('#refresh').addEventListener('click', renderStock);
renderStock();`,
  `function renderStock() {
  const available = Number(document.querySelector('#stock').value) > 0;
  document.querySelector('#message').textContent = available ? 'Còn sách' : 'Tạm hết sách';
  document.querySelector('#buy').disabled = available;
}
document.querySelector('#refresh').addEventListener('click', renderStock);
renderStock();`,
  [
    check(
      "Hết kho thì khóa nút",
      [],
      [
        { selector: "#message", text: "Tạm hết sách" },
        { selector: "#buy", attr: { disabled: "" } },
      ],
    ),
    check(
      "Có hàng thì mở nút",
      [input("#stock", "4"), click("#refresh")],
      [
        { selector: "#message", text: "Còn sách" },
        { selector: "#buy:not([disabled])", count: 1 },
      ],
    ),
  ],
  {
    hint: "disabled mô tả điều kiện khóa, nên là phủ định của available.",
    mechanism:
      "Boolean là cầu nối giữa logic và thuộc tính DOM như disabled, hidden, checked. Hàm render gom các thay đổi liên quan vào một nơi.",
    extension: "Thêm trạng thái “Sắp hết” khi kho còn từ 1 đến 3 cuốn.",
    source: "Web/API/HTMLButtonElement/disabled",
  },
);

lab(
  "js-array",
  "basics",
  2,
  "Mảng sách đi qua bộ lọc",
  "Dùng filter và map để biến dữ liệu có cấu trúc thành danh sách hiển thị.",
  `<section class="card">
  <h2>Sách dưới 80.000đ</h2>
  <ul id="books"></ul>
  <output id="count"></output>
</section>`,
  `const books = [
  { title: 'Dế Mèn phiêu lưu ký', price: 65000 },
  { title: 'Tôi thấy hoa vàng trên cỏ xanh', price: 92000 },
  { title: 'Mắt biếc', price: 78000 }
];
const affordable = books.filter(book => book.price < 80000);
document.querySelector('#books').replaceChildren(...affordable.map(book => {
  const item = document.createElement('li');
  item.textContent = book.title;
  return item;
}));
document.querySelector('#count').textContent = affordable.length + ' sách';`,
  `const books = [
  { title: 'Dế Mèn phiêu lưu ký', price: 65000 },
  { title: 'Tôi thấy hoa vàng trên cỏ xanh', price: 92000 },
  { title: 'Mắt biếc', price: 78000 }
];
const affordable = books.filter(book => book.price > 80000);
document.querySelector('#books').replaceChildren(...affordable.map(book => {
  const item = document.createElement('li');
  item.textContent = book.title;
  return item;
}));
document.querySelector('#count').textContent = affordable.length + ' sách';`,
  [
    check(
      "Lọc đúng hai bản ghi",
      [],
      [
        { selector: "#books li", count: 2 },
        { selector: "#books li:first-child", text: "Dế Mèn phiêu lưu ký" },
        { selector: "#books li:last-child", text: "Mắt biếc" },
        { selector: "#count", text: "2 sách" },
      ],
    ),
  ],
  {
    hint: "Đọc điều kiện bằng lời: price phải nhỏ hơn 80000.",
    mechanism:
      "filter trả mảng mới chứa các mục thỏa điều kiện. map trả mảng phần tử DOM; spread chuyển mảng thành các đối số của replaceChildren.",
    extension:
      "Đổi ngưỡng giá thành dữ liệu người dùng nhập và bổ sung trạng thái không có kết quả.",
    source: "Web/JavaScript/Reference/Global_Objects/Array/filter",
  },
);

lab(
  "dom-select",
  "select",
  1,
  "Chọn đúng nút trong cây",
  "Selector trong JavaScript dùng cùng cú pháp CSS nhưng trả về đối tượng để thao tác.",
  `<section id="shelf" class="card">
  <h2>Kệ đề xuất</h2>
  <p class="note">Ghi chú của kệ</p>
  <article><p class="note">Ghi chú trong sách</p></article>
</section>
<p class="note">Ghi chú ngoài kệ</p>`,
  `const note = document.querySelector('#shelf > .note');
note.textContent = 'Bạn đã chọn con trực tiếp';
note.classList.add('selected');
console.log(note.tagName);`,
  `const note = document.querySelector('.note');
note.textContent = 'Bạn đã chọn con trực tiếp';
document.querySelectorAll('.note').forEach(node => node.classList.add('selected'));`,
  [
    check(
      "Chỉ một phần tử được chọn",
      [],
      [
        {
          selector: "#shelf > .note",
          text: "Bạn đã chọn con trực tiếp",
          classes: ["selected"],
        },
        { selector: ".selected", count: 1 },
        { selector: "article .note", text: "Ghi chú trong sách" },
        { selector: "body > .note", text: "Ghi chú ngoài kệ" },
      ],
    ),
  ],
  {
    hint: "querySelector trả phần tử đầu tiên khớp; querySelectorAll rồi forEach sẽ tác động mọi phần tử trong danh sách.",
    mechanism:
      "Selector #shelf > .note yêu cầu class note trên con trực tiếp của #shelf. Selector thu hẹp phạm vi giúp tránh tác động nhầm thành phần khác.",
    extension: "Đổi sang #shelf .note và so sánh số nút khớp.",
    source: "Web/API/Document/querySelector",
  },
);

lab(
  "dom-all",
  "select",
  1,
  "Một NodeList, nhiều thẻ sách",
  "querySelectorAll trả danh sách; cần lặp qua từng phần tử để cập nhật chúng.",
  `<div class="shelf">
  <article class="book card">Dế Mèn</article>
  <article class="book card">Mắt biếc</article>
  <article class="book card">Tuổi thơ dữ dội</article>
</div>
<output id="count"></output>`,
  `const books = document.querySelectorAll('.book');
books.forEach((book, index) => {
  book.dataset.position = index + 1;
  book.classList.add('selected');
});
document.querySelector('#count').textContent = books.length + ' thẻ đã chọn';`,
  `const books = document.querySelectorAll('.book');
books[0].dataset.position = 1;
books[0].classList.add('selected');
document.querySelector('#count').textContent = books.length + ' thẻ đã chọn';`,
  [
    check(
      "Cả ba thẻ đều được xử lý",
      [],
      [
        { selector: ".book.selected", count: 3 },
        { selector: ".book:nth-child(2)", attr: { "data-position": "2" } },
        { selector: "#count", text: "3 thẻ đã chọn" },
      ],
    ),
  ],
  {
    hint: "Lặp qua NodeList bằng forEach; chỉ gán books[0] bỏ sót các phần tử còn lại.",
    mechanism:
      "NodeList là tập hợp nút, không phải chính một Element. Các API classList hoặc dataset thuộc từng phần tử.",
    extension: "Đánh số bắt đầu từ 101 và cập nhật nhãn hiển thị tương ứng.",
    source: "Web/API/Document/querySelectorAll",
  },
);

lab(
  "dom-closest",
  "select",
  2,
  "Từ biểu tượng tìm về thẻ chứa",
  "closest bắt đầu ở chính phần tử rồi đi ngược lên tổ tiên để tìm phần tử phù hợp.",
  `<article class="book card" data-id="b17">
  <h2>Nhà giả kim</h2>
  <button id="choose"><span id="icon">Chọn cuốn này</span></button>
</article>
<output id="picked">Chưa chọn</output>`,
  `document.querySelector('#choose').addEventListener('click', event => {
  const book = event.target.closest('.book');
  document.querySelector('#picked').textContent = book.dataset.id;
  book.classList.add('selected');
});`,
  `document.querySelector('#choose').addEventListener('click', event => {
  const book = event.target.parentElement;
  document.querySelector('#picked').textContent = book.dataset.id || 'Không thấy ID';
});`,
  [
    check(
      "Click vào span vẫn tìm đúng thẻ",
      [click("#icon")],
      [
        { selector: "#picked", text: "b17" },
        { selector: ".book", classes: ["selected"] },
      ],
    ),
  ],
  {
    hint: "parentElement chỉ đi lên một cấp; cấu trúc nút có thể lồng nhiều cấp.",
    mechanism:
      "event.target có thể là span bên trong button. closest(.book) tìm phần tử .book gần nhất trong chuỗi tổ tiên, kể cả chính nút bắt đầu.",
    extension:
      "Thêm một thẻ sách thứ hai và biến handler thành xử lý dùng chung.",
    source: "Web/API/Element/closest",
  },
);

lab(
  "dom-live",
  "select",
  3,
  "Danh sách tĩnh và danh sách sống",
  "So sánh NodeList tĩnh từ querySelectorAll với HTMLCollection sống từ getElementsByClassName.",
  `<section class="card">
  <ul id="list"><li class="entry">Sách đầu tiên</li></ul>
  <button id="append">Thêm sách</button>
  <p id="sizes">Chưa đo</p>
</section>`,
  `const snapshot = document.querySelectorAll('.entry');
const live = document.getElementsByClassName('entry');
document.querySelector('#append').addEventListener('click', () => {
  const item = document.createElement('li');
  item.className = 'entry';
  item.textContent = 'Sách mới';
  document.querySelector('#list').append(item);
  document.querySelector('#sizes').textContent = 'Tĩnh: ' + snapshot.length + ' · Sống: ' + live.length;
});`,
  `document.querySelector('#append').addEventListener('click', () => {
  const item = document.createElement('li');
  item.className = 'entry';
  item.textContent = 'Sách mới';
  document.querySelector('#list').append(item);
  const snapshot = document.querySelectorAll('.entry');
  const live = document.getElementsByClassName('entry');
  document.querySelector('#sizes').textContent = 'Tĩnh: ' + snapshot.length + ' · Sống: ' + live.length;
});`,
  [
    check(
      "Danh sách tĩnh giữ ảnh chụp lúc truy vấn",
      [click("#append")],
      [{ selector: "#sizes", text: "Tĩnh: 1 · Sống: 2" }],
    ),
    check(
      "Danh sách sống tiếp tục cập nhật",
      [click("#append")],
      [
        { selector: "#sizes", text: "Tĩnh: 1 · Sống: 3" },
        { selector: "#list li", count: 3 },
      ],
    ),
  ],
  {
    hint: "Lấy snapshot trước khi thêm phần tử; truy vấn lại sau mỗi lần thêm không còn minh họa ảnh chụp cũ.",
    mechanism:
      "querySelectorAll tạo NodeList tĩnh. getElementsByClassName tạo HTMLCollection sống tự phản ánh các phần tử đang khớp. Không suy ra rằng mọi NodeList đều tĩnh.",
    predict: "Sau hai lần thêm, hai biến đều bằng 3 hay chỉ một biến bằng 3?",
    extension: "Đổi class của một li và quan sát HTMLCollection thay đổi.",
    source: "Web/API/HTMLCollection",
  },
);

lab(
  "dom-text",
  "mutate",
  1,
  "Văn bản người dùng không phải HTML",
  "Hiển thị nguyên văn nội dung người dùng nhập bằng textContent.",
  `<section class="card">
  <label for="comment">Lời nhắn</label>
  <input id="comment" value="&lt;em&gt;Sách hay&lt;/em&gt;">
  <button id="publish">Xem trước lời nhắn</button>
  <p id="preview"></p>
</section>`,
  `document.querySelector('#publish').addEventListener('click', () => {
  document.querySelector('#preview').textContent = document.querySelector('#comment').value;
});`,
  `document.querySelector('#publish').addEventListener('click', () => {
  document.querySelector('#preview').innerHTML = document.querySelector('#comment').value;
});`,
  [
    check(
      "Thẻ được hiển thị thành chữ",
      [click("#publish")],
      [
        { selector: "#preview", text: "<em>Sách hay</em>" },
        { selector: "#preview em", count: 0 },
      ],
    ),
  ],
  {
    hint: "textContent ghi văn bản; innerHTML đưa chuỗi qua bộ phân tích HTML.",
    mechanism:
      "Dữ liệu người dùng là văn bản nên ưu tiên textContent. Dùng innerHTML cho dữ liệu không tin cậy có thể tạo phần tử và gây XSS ngoài môi trường sandbox.",
    steps: [
      "Bấm xem trước và quan sát ký hiệu <em> có bị diễn giải không.",
      "Đổi sang <strong> hoặc chuỗi bình thường, chạy lại và so sánh cây DOM.",
    ],
    extension:
      "Tạo thêm nhãn tác giả bằng createElement thay vì nối HTML từ dữ liệu nhập.",
    source: "Web/API/Node/textContent",
  },
);

lab(
  "dom-class",
  "mutate",
  1,
  "Một class thay cả trạng thái",
  "classList.toggle giữ logic JavaScript gọn và giao phần trình bày cho CSS.",
  `<article class="card" id="book">
  <h2>Mắt biếc</h2>
  <button id="favorite" aria-pressed="false">Yêu thích</button>
</article>`,
  `document.querySelector('#favorite').addEventListener('click', event => {
  const active = document.querySelector('#book').classList.toggle('selected');
  event.currentTarget.setAttribute('aria-pressed', String(active));
});`,
  `document.querySelector('#favorite').addEventListener('click', event => {
  document.querySelector('#book').classList.add('selected');
  event.currentTarget.setAttribute('aria-pressed', 'true');
});`,
  [
    check(
      "Lần đầu bật trạng thái",
      [click("#favorite")],
      [
        { selector: "#book.selected", count: 1 },
        { selector: "#favorite", attr: { "aria-pressed": "true" } },
      ],
    ),
    check(
      "Lần hai phải tắt",
      [click("#favorite")],
      [
        { selector: "#book.selected", count: 0 },
        { selector: "#favorite", attr: { "aria-pressed": "false" } },
      ],
    ),
  ],
  {
    hint: "add chỉ thêm; toggle thêm khi chưa có và xóa khi đã có.",
    mechanism:
      "classList.toggle trả Boolean cho trạng thái sau thao tác. Cùng giá trị đó phải được phản ánh vào aria-pressed để thông tin tiếp cận nhất quán.",
    extension: "Thêm output đếm số sách được yêu thích.",
    source: "Web/API/Element/classList",
  },
);

lab(
  "dom-attribute",
  "mutate",
  2,
  "Mở mô tả và báo trạng thái",
  "hidden, aria-expanded và nội dung nút phải cùng phản ánh một trạng thái mở/đóng.",
  `<article class="card">
  <h2>Dế Mèn phiêu lưu ký</h2>
  <button id="toggle" aria-controls="description" aria-expanded="false">Xem mô tả</button>
  <p id="description" hidden>Hành trình trưởng thành và những bài học về lòng nhân ái.</p>
</article>`,
  `const button = document.querySelector('#toggle');
const description = document.querySelector('#description');
button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  description.hidden = !open;
  button.textContent = open ? 'Ẩn mô tả' : 'Xem mô tả';
});`,
  `const button = document.querySelector('#toggle');
const description = document.querySelector('#description');
button.addEventListener('click', () => {
  const open = button.getAttribute('aria-expanded') !== 'true';
  button.setAttribute('aria-expanded', String(open));
  description.hidden = open;
  button.textContent = open ? 'Ẩn mô tả' : 'Xem mô tả';
});`,
  [
    check(
      "Mở mô tả",
      [click("#toggle")],
      [
        { selector: "#description", visible: true },
        {
          selector: "#toggle",
          attr: { "aria-expanded": "true" },
          text: "Ẩn mô tả",
        },
      ],
    ),
    check(
      "Đóng mô tả",
      [click("#toggle")],
      [
        { selector: "#description", visible: false },
        { selector: "#toggle", attr: { "aria-expanded": "false" } },
      ],
    ),
  ],
  {
    hint: "Khi open=true thì hidden phải bằng false.",
    mechanism:
      "Thuộc tính ARIA mô tả trạng thái nhưng không tự tạo hành vi. JavaScript phải cập nhật cả phần hiển thị thực lẫn thông tin trạng thái.",
    extension: "Đóng mô tả khi nhấn Escape và trả focus cho nút điều khiển.",
    source: "Web/Accessibility/ARIA/Reference/Attributes/aria-expanded",
  },
);

lab(
  "dom-dataset",
  "mutate",
  2,
  "Dữ liệu gắn trên thẻ",
  "dataset chuyển data-price thành price; các giá trị đọc được vẫn là chuỗi.",
  `<article class="card" id="book" data-price="65000" data-discount="10">
  <h2>Dế Mèn phiêu lưu ký</h2>
  <button id="calculate">Tính giá sau giảm</button>
  <output id="price"></output>
</article>`,
  `document.querySelector('#calculate').addEventListener('click', () => {
  const { price, discount } = document.querySelector('#book').dataset;
  const finalPrice = Number(price) * (1 - Number(discount) / 100);
  document.querySelector('#price').textContent = finalPrice + 'đ';
});`,
  `document.querySelector('#calculate').addEventListener('click', () => {
  const { price, discount } = document.querySelector('#book').dataset;
  document.querySelector('#price').textContent = Number(price) - Number(discount) + 'đ';
});`,
  [
    check(
      "Giảm 10 phần trăm",
      [click("#calculate")],
      [{ selector: "#price", text: "58500đ" }],
    ),
  ],
  {
    hint: "discount đang là tỷ lệ phần trăm, không phải số tiền giảm trực tiếp.",
    mechanism:
      "dataset cung cấp DOMStringMap cho data-*; data-book-id ánh xạ thành dataset.bookId. Chuyển kiểu rõ ràng trước khi tính toán.",
    extension: "Thay data-discount thành 15 và dự đoán giá mới trước khi chạy.",
    source: "Web/API/HTMLElement/dataset",
  },
);

lab(
  "nodes-create",
  "nodes",
  1,
  "Thêm một cuốn sách bằng DOM API",
  "Tạo phần tử, gán dữ liệu rồi gắn vào cây thay vì ghi đè nội dung cả danh sách.",
  `<section class="card">
  <label for="title">Tên sách muốn đọc</label>
  <input id="title" value="Mắt biếc">
  <button id="add">Thêm vào kệ</button>
  <ul id="shelf"><li>Dế Mèn phiêu lưu ký</li></ul>
</section>`,
  `document.querySelector('#add').addEventListener('click', () => {
  const title = document.querySelector('#title').value.trim();
  if (!title) return;
  const item = document.createElement('li');
  item.textContent = title;
  document.querySelector('#shelf').append(item);
});`,
  `document.querySelector('#add').addEventListener('click', () => {
  const title = document.querySelector('#title').value.trim();
  if (!title) return;
  const item = document.createElement('li');
  item.textContent = title;
  document.querySelector('#shelf').replaceChildren(item);
});`,
  [
    check(
      "Giữ sách cũ và thêm sách mới",
      [click("#add")],
      [
        { selector: "#shelf li", count: 2 },
        { selector: "#shelf li:first-child", text: "Dế Mèn phiêu lưu ký" },
        { selector: "#shelf li:last-child", text: "Mắt biếc" },
      ],
    ),
    check(
      "Không thêm tên rỗng",
      [input("#title", "   "), click("#add")],
      [{ selector: "#shelf li", count: 2 }],
    ),
  ],
  {
    hint: "append giữ các con đang có; replaceChildren thay toàn bộ danh sách con.",
    mechanism:
      "createElement tạo nút chưa nằm trong tài liệu. append chuyển hoặc thêm nút vào vị trí cuối trong cha.",
    extension: "Xóa input và đưa focus về ô nhập sau khi thêm thành công.",
    source: "Web/API/Document/createElement",
  },
);

lab(
  "nodes-remove",
  "nodes",
  1,
  "Xóa đúng dòng đang chọn",
  "Nút xóa cần tìm đúng phần tử chứa nó và gỡ phần tử đó khỏi cây.",
  `<ul id="reading" class="card">
  <li>Dế Mèn <button class="remove">Bỏ khỏi kệ</button></li>
  <li>Mắt biếc <button class="remove">Bỏ khỏi kệ</button></li>
  <li>Nhà giả kim <button class="remove">Bỏ khỏi kệ</button></li>
</ul>`,
  `document.querySelectorAll('.remove').forEach(button => {
  button.addEventListener('click', event => {
    event.currentTarget.closest('li').remove();
  });
});`,
  `document.querySelectorAll('.remove').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('#reading li').remove();
  });
});`,
  [
    check(
      "Xóa mục thứ hai, không xóa mục đầu",
      [click("#reading li:nth-child(2) .remove")],
      [
        { selector: "#reading li", count: 2 },
        { selector: "#reading li:first-child", includes: "Dế Mèn" },
        { selector: "#reading li:last-child", includes: "Nhà giả kim" },
      ],
    ),
  ],
  {
    hint: "querySelector lấy mục đầu; event.currentTarget cho biết nút đang xử lý.",
    mechanism:
      "remove() gỡ chính nút đó. Tham chiếu JavaScript đến nút có thể còn tồn tại sau khi nút đã rời DOM.",
    extension: "Hiển thị trạng thái “Kệ đang trống” khi xóa hết sách.",
    source: "Web/API/Element/remove",
  },
);

lab(
  "nodes-template",
  "nodes",
  2,
  "Một khuôn cho nhiều thẻ",
  "template chứa nội dung bất hoạt để sao chép cấu trúc mà không hiển thị ngay.",
  `<template id="book-template">
  <article class="book card"><h3></h3><p></p></article>
</template>
<div id="shelf"></div>`,
  `const books = [
  { title: 'Dế Mèn phiêu lưu ký', author: 'Tô Hoài' },
  { title: 'Mắt biếc', author: 'Nguyễn Nhật Ánh' }
];
const template = document.querySelector('#book-template');
books.forEach(book => {
  const card = template.content.cloneNode(true);
  card.querySelector('h3').textContent = book.title;
  card.querySelector('p').textContent = book.author;
  document.querySelector('#shelf').append(card);
});`,
  `const books = [
  { title: 'Dế Mèn phiêu lưu ký', author: 'Tô Hoài' },
  { title: 'Mắt biếc', author: 'Nguyễn Nhật Ánh' }
];
const template = document.querySelector('#book-template');
books.forEach(book => {
  const card = template.content;
  if (card.querySelector('h3')) card.querySelector('h3').textContent = book.title;
  if (card.querySelector('p')) card.querySelector('p').textContent = book.author;
  document.querySelector('#shelf').append(card);
});`,
  [
    check(
      "Tạo hai bản sao độc lập",
      [],
      [
        { selector: "#shelf .book", count: 2 },
        {
          selector: "#shelf .book:first-child h3",
          text: "Dế Mèn phiêu lưu ký",
        },
        { selector: "#shelf .book:last-child p", text: "Nguyễn Nhật Ánh" },
      ],
    ),
  ],
  {
    hint: "cloneNode(true) tạo bản sao sâu của template.content trước khi gắn.",
    mechanism:
      "append một DocumentFragment chuyển các con của fragment vào cha. Nếu dùng trực tiếp template.content, khuôn sẽ bị rút hết nội dung sau lần đầu.",
    extension: "Thêm data-id trên mỗi thẻ sách để dùng với event delegation.",
    source: "Web/API/HTMLTemplateElement/content",
  },
);

lab(
  "nodes-fragment",
  "nodes",
  3,
  "Dựng lại danh sách mà không nhân đôi",
  "DocumentFragment gom các nút trước khi thay nội dung danh sách bằng một trạng thái mới.",
  `<section class="card">
  <button id="render">Dựng danh sách</button>
  <ul id="shelf"></ul>
  <output id="count"></output>
</section>`,
  `const titles = ['Dế Mèn', 'Mắt biếc', 'Nhà giả kim'];
function render() {
  const fragment = document.createDocumentFragment();
  titles.forEach(title => {
    const item = document.createElement('li');
    item.textContent = title;
    fragment.append(item);
  });
  document.querySelector('#shelf').replaceChildren(fragment);
  document.querySelector('#count').textContent = titles.length + ' mục';
}
document.querySelector('#render').addEventListener('click', render);
render();`,
  `const titles = ['Dế Mèn', 'Mắt biếc', 'Nhà giả kim'];
function render() {
  const fragment = document.createDocumentFragment();
  titles.forEach(title => {
    const item = document.createElement('li');
    item.textContent = title;
    fragment.append(item);
  });
  document.querySelector('#shelf').append(fragment);
  document.querySelector('#count').textContent = titles.length + ' mục';
}
document.querySelector('#render').addEventListener('click', render);
render();`,
  [
    check("Lần dựng đầu có ba mục", [], [{ selector: "#shelf li", count: 3 }]),
    check(
      "Dựng lại vẫn có ba mục",
      [click("#render"), click("#render")],
      [
        { selector: "#shelf li", count: 3 },
        { selector: "#count", text: "3 mục" },
      ],
    ),
  ],
  {
    hint: "Render toàn bộ trạng thái nên thay các con cũ thay vì tiếp tục append vào chúng.",
    mechanism:
      "DocumentFragment là cây tạm ngoài tài liệu. Lợi ích ở đây là diễn đạt việc dựng một nhóm nút; không nên khẳng định mọi trường hợp đều nhanh hơn thao tác trực tiếp.",
    extension: "Thêm nút đảo thứ tự titles rồi render lại.",
    source: "Web/API/DocumentFragment",
  },
);

lab(
  "event-counter",
  "events",
  1,
  "Một click, một lần thay đổi",
  "Đăng ký callback thay vì gọi hàm ngay khi gắn listener.",
  `<section class="card">
  <h2>Góc đọc hôm nay</h2>
  <output id="count">0</output>
  <button id="read">Đọc thêm một trang</button>
</section>`,
  `let pages = 0;
function addPage() {
  pages += 1;
  document.querySelector('#count').textContent = pages;
}
document.querySelector('#read').addEventListener('click', addPage);`,
  `let pages = 0;
function addPage() {
  pages += 1;
  document.querySelector('#count').textContent = pages;
}
addPage();
document.querySelector('#read').addEventListener('click', () => {});`,
  [
    check("Chưa click thì bằng không", [], [{ selector: "#count", text: "0" }]),
    check(
      "Hai click thành hai trang",
      [click("#read"), click("#read")],
      [{ selector: "#count", text: "2" }],
    ),
  ],
  {
    hint: "Truyền addPage làm callback; addPage() thực thi hàm ngay.",
    mechanism:
      "addEventListener lưu tham chiếu hàm để trình duyệt gọi khi sự kiện xảy ra. Mỗi lần Chạy mã trong Studio tạo một DOM mới để không cộng dồn listener.",
    extension: "Thêm nút giảm nhưng không cho số trang âm.",
    source: "Web/API/EventTarget/addEventListener",
  },
);

lab(
  "event-input",
  "events",
  1,
  "Giao diện phản hồi khi đang gõ",
  "Sự kiện input cập nhật bản xem trước khi người dùng thay giá trị.",
  `<section class="card">
  <label for="name">Tên độc giả</label>
  <input id="name" placeholder="Thử gõ tên bạn">
  <p id="greeting">Chào bạn đọc</p>
  <output id="length">0 ký tự</output>
</section>`,
  `document.querySelector('#name').addEventListener('input', event => {
  const name = event.currentTarget.value.trim();
  document.querySelector('#greeting').textContent = 'Chào ' + (name || 'bạn đọc');
  document.querySelector('#length').textContent = name.length + ' ký tự';
});`,
  `document.querySelector('#name').addEventListener('change', event => {
  const name = event.currentTarget.value.trim();
  document.querySelector('#greeting').textContent = 'Chào ' + (name || 'bạn đọc');
  document.querySelector('#length').textContent = name.length + ' ký tự';
});`,
  [
    check(
      "Cập nhật ngay trong lúc nhập",
      [input("#name", "An")],
      [
        { selector: "#greeting", text: "Chào An" },
        { selector: "#length", text: "2 ký tự" },
      ],
    ),
    check(
      "Tên trống dùng lời chào dự phòng",
      [input("#name", "   ")],
      [
        { selector: "#greeting", text: "Chào bạn đọc" },
        { selector: "#length", text: "0 ký tự" },
      ],
    ),
  ],
  {
    hint: "change thường gắn với việc chốt thay đổi; bài này cần input để phản hồi lúc gõ.",
    mechanism:
      "Thay thuộc tính value bằng mã không tự phát sự kiện input. Bộ kiểm tra mô phỏng cả gán giá trị lẫn phát sự kiện để kiểm tra handler.",
    extension: "Giới hạn tên 40 ký tự và báo số ký tự còn lại.",
    source: "Web/API/Element/input_event",
  },
);

lab(
  "event-bubble",
  "events",
  2,
  "Sự kiện đi từ nút con lên cha",
  "Một click ở nút con có thể làm chạy cả listener của cha do bubbling.",
  `<section class="card" id="outer">
  <h2>Vùng cha</h2>
  <button id="inner">Nút con</button>
  <output id="trace">Chưa click</output>
</section>`,
  `const trace = [];
document.querySelector('#inner').addEventListener('click', () => {
  trace.push('con');
});
document.querySelector('#outer').addEventListener('click', event => {
  if (!event.target.closest('#inner')) return;
  trace.push('cha');
  document.querySelector('#trace').textContent = trace.join(' → ');
});`,
  `const trace = [];
document.querySelector('#inner').addEventListener('click', event => {
  trace.push('con');
  event.stopPropagation();
  document.querySelector('#trace').textContent = trace.join(' → ');
});
document.querySelector('#outer').addEventListener('click', () => {
  trace.push('cha');
  document.querySelector('#trace').textContent = trace.join(' → ');
});`,
  [
    check(
      "Bubbling đi từ con lên cha",
      [click("#inner")],
      [{ selector: "#trace", text: "con → cha" }],
    ),
  ],
  {
    hint: "stopPropagation chặn đường truyền đến cha; bỏ nó nếu muốn quan sát bubbling.",
    mechanism:
      "Với click có bubbling, listener của target chạy rồi đến các tổ tiên. preventDefault và stopPropagation là hai việc khác nhau.",
    steps: [
      "Bấm nút con rồi quan sát nhật ký sự kiện của Studio.",
      "Bổ sung stopPropagation trong listener con và so sánh.",
    ],
    extension:
      "Thêm listener capture:true trên cha và dự đoán thứ tự capture → target → bubble.",
    source: "Web/API/Event/stopPropagation",
  },
);

lab(
  "event-target",
  "events",
  2,
  "Target và currentTarget khác nhau",
  "Click trên span cho target là span nhưng currentTarget là button chứa listener.",
  `<section class="card">
  <button id="choose"><span id="label">Chọn sách</span></button>
  <p id="target"></p>
  <p id="current"></p>
</section>`,
  `document.querySelector('#choose').addEventListener('click', event => {
  document.querySelector('#target').textContent = 'target: ' + event.target.id;
  document.querySelector('#current').textContent = 'currentTarget: ' + event.currentTarget.id;
});`,
  `document.querySelector('#choose').addEventListener('click', event => {
  document.querySelector('#target').textContent = 'target: ' + event.target.id;
  document.querySelector('#current').textContent = 'currentTarget: ' + event.target.id;
});`,
  [
    check(
      "Phân biệt nơi phát sinh và nơi đặt listener",
      [click("#label")],
      [
        { selector: "#target", text: "target: label" },
        { selector: "#current", text: "currentTarget: choose" },
      ],
    ),
  ],
  {
    hint: "currentTarget là phần tử có listener đang chạy, không nhất thiết là phần tử sâu nhất được click.",
    mechanism:
      "target giữ đối tượng mà sự kiện hướng tới; currentTarget thay đổi khi sự kiện được xử lý ở từng phần tử trên đường truyền.",
    extension:
      "Gắn thêm listener vào section và xem currentTarget đổi thế nào.",
    source: "Web/API/Event/currentTarget",
  },
);

lab(
  "event-delegation",
  "events",
  3,
  "Một listener cho cả các nút sinh sau",
  "Event delegation đặt listener trên cha ổn định để xử lý các phần tử con được tạo động.",
  `<section class="card">
  <button id="add">Thêm cuốn sách mới</button>
  <ul id="books"><li>Dế Mèn <button class="choose" data-title="Dế Mèn"><span>Chọn</span></button></li></ul>
  <output id="picked">Chưa chọn</output>
</section>`,
  `const books = document.querySelector('#books');
books.addEventListener('click', event => {
  const button = event.target.closest('.choose');
  if (!button || !books.contains(button)) return;
  document.querySelector('#picked').textContent = button.dataset.title;
});
document.querySelector('#add').addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = 'Mắt biếc ';
  const button = document.createElement('button');
  button.className = 'choose';
  button.dataset.title = 'Mắt biếc';
  button.textContent = 'Chọn';
  item.append(button);
  books.append(item);
});`,
  `document.querySelectorAll('.choose').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('#picked').textContent = button.dataset.title;
  });
});
document.querySelector('#add').addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = 'Mắt biếc ';
  const button = document.createElement('button');
  button.className = 'choose';
  button.dataset.title = 'Mắt biếc';
  button.textContent = 'Chọn';
  item.append(button);
  document.querySelector('#books').append(item);
});`,
  [
    check(
      "Nút ban đầu hoạt động",
      [click("#books .choose span")],
      [{ selector: "#picked", text: "Dế Mèn" }],
    ),
    check(
      "Nút sinh sau vẫn hoạt động",
      [click("#add"), click("#books li:last-child .choose")],
      [
        { selector: "#picked", text: "Mắt biếc" },
        { selector: "#books li", count: 2 },
      ],
    ),
  ],
  {
    hint: "NodeList lấy lúc đầu không chứa nút được thêm sau. Dùng bubbling để xử lý ở #books.",
    mechanism:
      "Listener trên cha nhận sự kiện từ con; closest nhận diện đúng nút dù click vào phần tử lồng trong nút. Kiểm tra contains giới hạn phạm vi của thành phần.",
    extension:
      "Thêm hành động xóa bằng data-action rồi dùng cùng listener để điều phối.",
    source: "Learn_web_development/Core/Scripting/Event_bubbling",
  },
);

lab(
  "event-key",
  "events",
  2,
  "Bàn phím cũng là một lối tương tác",
  "Dùng KeyboardEvent.key để chỉ xử lý đúng phím người dùng nhấn.",
  `<section class="card">
  <label for="search">Tên sách</label>
  <input id="search" value="DOM">
  <p id="result">Nhấn Enter để tìm</p>
</section>`,
  `document.querySelector('#search').addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    event.preventDefault();
    document.querySelector('#result').textContent = 'Tìm: ' + event.currentTarget.value.trim();
  }
  if (event.key === 'Escape') {
    event.currentTarget.value = '';
    document.querySelector('#result').textContent = 'Đã xóa tìm kiếm';
  }
});`,
  `document.querySelector('#search').addEventListener('keydown', event => {
  document.querySelector('#result').textContent = 'Tìm: ' + event.currentTarget.value.trim();
});`,
  [
    check(
      "Phím thường không chốt tìm kiếm",
      [{ type: "key", selector: "#search", key: "a" }],
      [{ selector: "#result", text: "Nhấn Enter để tìm" }],
    ),
    check(
      "Enter chốt tìm kiếm",
      [{ type: "key", selector: "#search", key: "Enter" }],
      [{ selector: "#result", text: "Tìm: DOM" }],
    ),
    check(
      "Escape xóa đầu vào",
      [{ type: "key", selector: "#search", key: "Escape" }],
      [
        { selector: "#search", value: "" },
        { selector: "#result", text: "Đã xóa tìm kiếm" },
      ],
    ),
  ],
  {
    hint: "Phân nhánh theo event.key, không phản hồi mọi keydown như nhau.",
    mechanism:
      "KeyboardEvent.key là giá trị có ý nghĩa như Enter, Escape hoặc ký tự. Với thao tác gửi form thực tế, ưu tiên xử lý submit của form để bao quát bàn phím.",
    extension:
      "Thêm một nút Tìm thực hiện cùng chức năng để không phụ thuộc phím tắt.",
    source: "Web/API/KeyboardEvent/key",
  },
);

lab(
  "form-submit",
  "forms",
  1,
  "Gửi biểu mẫu mà không rời trang",
  "Lắng nghe submit trên form để bao quát cả nút gửi và thao tác bàn phím.",
  `<form id="subscribe" class="card">
  <label for="reader">Tên độc giả</label>
  <input id="reader" name="reader" value="Lan">
  <button type="submit">Đăng ký nhận tin</button>
</form>
<p id="message" role="status"></p>`,
  `document.querySelector('#subscribe').addEventListener('submit', event => {
  event.preventDefault();
  const name = event.currentTarget.elements.reader.value.trim();
  document.querySelector('#message').textContent = name ? 'Đã đăng ký cho ' + name : 'Hãy nhập tên';
});`,
  `document.querySelector('#subscribe button').addEventListener('click', event => {
  event.preventDefault();
  const name = document.querySelector('#reader').value.trim();
  document.querySelector('#message').textContent = name ? 'Đã đăng ký cho ' + name : 'Hãy nhập tên';
});`,
  [
    check(
      "Xử lý sự kiện gửi trên form",
      [submit("#subscribe")],
      [{ selector: "#message", text: "Đã đăng ký cho Lan" }],
    ),
    check(
      "Báo thiếu tên",
      [input("#reader", "  "), submit("#subscribe")],
      [{ selector: "#message", text: "Hãy nhập tên" }],
    ),
  ],
  {
    hint: "Listener chỉ trên click của nút sẽ bỏ qua sự kiện submit do luồng khác tạo ra.",
    mechanism:
      "preventDefault ngăn hành vi mặc định của sự kiện khi sự kiện có thể hủy. Ở bản học này, phản hồi được mô phỏng tại trình duyệt, không gửi dữ liệu đến máy chủ.",
    extension: "Tách hàm kiểm tra và hàm render để kiểm thử độc lập.",
    source: "Web/API/HTMLFormElement/submit_event",
  },
);

lab(
  "form-data",
  "forms",
  2,
  "FormData đọc theo tên trường",
  "FormData dùng thuộc tính name, không dùng id hay văn bản trên label.",
  `<form id="order" class="card">
  <label for="title">Tên sách</label>
  <input id="title" name="book" value="Mắt biếc">
  <label for="quantity">Số lượng</label>
  <input id="quantity" name="quantity" type="number" value="2" min="1">
  <button type="submit">Xem đơn</button>
</form>
<output id="summary"></output>`,
  `document.querySelector('#order').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  document.querySelector('#summary').textContent = data.get('book') + ' × ' + Number(data.get('quantity'));
});`,
  `document.querySelector('#order').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  document.querySelector('#summary').textContent = data.get('title') + ' × ' + Number(data.get('quantity'));
});`,
  [
    check(
      "Tên khóa phải khớp name",
      [submit("#order")],
      [{ selector: "#summary", text: "Mắt biếc × 2" }],
    ),
    check(
      "Đọc lại dữ liệu mới",
      [input("#quantity", "4"), submit("#order")],
      [{ selector: "#summary", text: "Mắt biếc × 4" }],
    ),
  ],
  {
    hint: "Input id=title nhưng name=book; khóa của FormData là book.",
    mechanism:
      "FormData lấy các successful controls có name, không bao gồm điều khiển disabled. Dữ liệu số vẫn cần chuyển kiểu trước khi tính toán.",
    extension:
      "Thêm lựa chọn nhận sách tại cửa hàng bằng select có name=pickup.",
    source: "Web/API/FormData",
  },
);

lab(
  "form-validation",
  "forms",
  2,
  "Kiểm tra đầu vào và phản hồi gần trường",
  "Thông báo cần chỉ rõ lỗi thay vì để một giá trị không hợp lệ đi vào trạng thái ứng dụng.",
  `<form id="reserve" class="card" novalidate>
  <label for="email">Email nhận thông báo</label>
  <input id="email" name="email" type="email" required aria-describedby="error">
  <p id="error" role="alert"></p>
  <button type="submit">Đặt trước</button>
</form>
<output id="result"></output>`,
  `const email = document.querySelector('#email');
document.querySelector('#reserve').addEventListener('submit', event => {
  event.preventDefault();
  const valid = email.validity.valid;
  email.setAttribute('aria-invalid', String(!valid));
  document.querySelector('#error').textContent = valid ? '' : 'Nhập một địa chỉ email hợp lệ';
  document.querySelector('#result').textContent = valid ? 'Đã nhận yêu cầu' : '';
});`,
  `const email = document.querySelector('#email');
document.querySelector('#reserve').addEventListener('submit', event => {
  event.preventDefault();
  const valid = email.value.length > 0;
  email.setAttribute('aria-invalid', String(!valid));
  document.querySelector('#error').textContent = valid ? '' : 'Nhập một địa chỉ email hợp lệ';
  document.querySelector('#result').textContent = valid ? 'Đã nhận yêu cầu' : '';
});`,
  [
    check(
      "Chuỗi không phải email bị từ chối",
      [input("#email", "khong-phai-email"), submit("#reserve")],
      [
        { selector: "#error", text: "Nhập một địa chỉ email hợp lệ" },
        { selector: "#email", attr: { "aria-invalid": "true" } },
        { selector: "#result", text: "" },
      ],
    ),
    check(
      "Email hợp lệ được chấp nhận",
      [input("#email", "lan@example.edu"), submit("#reserve")],
      [
        { selector: "#error", text: "" },
        { selector: "#result", text: "Đã nhận yêu cầu" },
        { selector: "#email", attr: { "aria-invalid": "false" } },
      ],
    ),
  ],
  {
    hint: "Không rỗng chưa có nghĩa là đúng định dạng email. Dùng ValidityState của input.",
    mechanism:
      "required và type=email thiết lập ràng buộc trình duyệt. novalidate chỉ tắt giao diện chặn tự động khi gửi; validity vẫn cung cấp kết quả để ta tạo phản hồi riêng. Máy chủ thực tế vẫn phải kiểm tra lại.",
    extension:
      "Phân biệt thông báo thiếu dữ liệu với sai định dạng bằng validity.valueMissing và typeMismatch.",
    source: "Web/API/ValidityState",
  },
);

lab(
  "form-checkbox",
  "forms",
  2,
  "Checkbox cần đọc checked",
  "value mô tả giá trị khi gửi; checked mới thể hiện trạng thái đang được chọn.",
  `<form id="delivery" class="card">
  <label><input id="gift" type="checkbox" name="gift" value="yes"> Gói quà (+10.000đ)</label>
  <button type="submit">Tính phí</button>
</form>
<output id="fee">Chưa tính</output>`,
  `document.querySelector('#delivery').addEventListener('submit', event => {
  event.preventDefault();
  const gift = document.querySelector('#gift').checked;
  document.querySelector('#fee').textContent = gift ? '10000đ' : '0đ';
});`,
  `document.querySelector('#delivery').addEventListener('submit', event => {
  event.preventDefault();
  const gift = document.querySelector('#gift').value;
  document.querySelector('#fee').textContent = gift ? '10000đ' : '0đ';
});`,
  [
    check(
      "Không chọn thì không thu phí",
      [submit("#delivery")],
      [{ selector: "#fee", text: "0đ" }],
    ),
    check(
      "Chọn gói quà thì cộng phí",
      [click("#gift"), submit("#delivery")],
      [{ selector: "#fee", text: "10000đ" }],
    ),
    check(
      "Bỏ chọn thì phí trở về không",
      [click("#gift"), submit("#delivery")],
      [{ selector: "#fee", text: "0đ" }],
    ),
  ],
  {
    hint: "value vẫn là yes dù checkbox chưa chọn; kiểm tra thuộc tính Boolean checked.",
    mechanism:
      "Thuộc tính HTML checked là trạng thái mặc định. Thuộc tính DOM checked phản ánh trạng thái hiện tại sau tương tác.",
    extension:
      "Thêm nhiều checkbox phụ kiện và dùng FormData.getAll để đọc danh sách lựa chọn.",
    source: "Web/API/HTMLInputElement/checked",
  },
);

lab(
  "form-dependent",
  "forms",
  3,
  "Hai trường liên kết, một lựa chọn hợp lệ",
  "Khi loại giao hàng thay đổi, lựa chọn chi tiết cũ phải được dựng lại để không giữ trạng thái sai.",
  `<section class="card">
  <label for="method">Cách nhận sách</label>
  <select id="method"><option value="pickup">Tại cửa hàng</option><option value="ship">Giao tận nơi</option></select>
  <label for="place">Điểm nhận</label>
  <select id="place"></select>
  <p id="hint"></p>
</section>`,
  `const choices = { pickup: ['Sao Mai – Cơ sở 1', 'Sao Mai – Cơ sở 2'], ship: ['Giao tiêu chuẩn', 'Giao nhanh'] };
function renderPlaces() {
  const method = document.querySelector('#method').value;
  document.querySelector('#place').replaceChildren(...choices[method].map(label => {
    const option = document.createElement('option');
    option.value = label;
    option.textContent = label;
    return option;
  }));
  document.querySelector('#hint').textContent = method === 'ship' ? 'Chọn tốc độ giao hàng' : 'Chọn cửa hàng thuận tiện';
}
document.querySelector('#method').addEventListener('change', renderPlaces);
renderPlaces();`,
  `const choices = { pickup: ['Sao Mai – Cơ sở 1', 'Sao Mai – Cơ sở 2'], ship: ['Giao tiêu chuẩn', 'Giao nhanh'] };
function renderPlaces() {
  const method = document.querySelector('#method').value;
  choices[method].forEach(label => {
    const option = document.createElement('option');
    option.value = label;
    option.textContent = label;
    document.querySelector('#place').append(option);
  });
  document.querySelector('#hint').textContent = method === 'ship' ? 'Chọn tốc độ giao hàng' : 'Chọn cửa hàng thuận tiện';
}
document.querySelector('#method').addEventListener('change', renderPlaces);
renderPlaces();`,
  [
    check(
      "Ban đầu có hai cửa hàng",
      [],
      [
        { selector: "#place option", count: 2 },
        { selector: "#place option:first-child", text: "Sao Mai – Cơ sở 1" },
      ],
    ),
    check(
      "Đổi phương thức thì thay các lựa chọn",
      [change("#method", "ship")],
      [
        { selector: "#place option", count: 2 },
        { selector: "#place option:first-child", text: "Giao tiêu chuẩn" },
        { selector: "#place", value: "Giao tiêu chuẩn" },
        { selector: "#hint", text: "Chọn tốc độ giao hàng" },
      ],
    ),
  ],
  {
    hint: "Đổi nhóm dữ liệu phải replaceChildren, không tiếp tục append các option cũ.",
    mechanism:
      "Mỗi trường form cũng có trạng thái. Khi trạng thái cha thay đổi, dữ liệu và giá trị của trường phụ thuộc phải được cập nhật cùng nhau.",
    extension: "Giữ lựa chọn trước đó chỉ khi nó còn tồn tại trong nhóm mới.",
    source: "Web/API/HTMLSelectElement",
  },
);

lab(
  "state-counter",
  "state",
  2,
  "Trạng thái là nguồn sự thật",
  "Tách state và render để mọi vùng giao diện phản ánh cùng một giá trị.",
  `<section class="card">
  <h2>Giỏ sách</h2>
  <button id="minus">Giảm</button><output id="quantity"></output><button id="plus">Tăng</button>
  <p id="summary"></p>
  <button id="checkout">Thanh toán</button>
</section>`,
  `const state = { quantity: 0 };
function render() {
  document.querySelector('#quantity').textContent = state.quantity;
  document.querySelector('#summary').textContent = 'Giỏ có ' + state.quantity + ' cuốn';
  document.querySelector('#minus').disabled = state.quantity === 0;
  document.querySelector('#checkout').disabled = state.quantity === 0;
}
document.querySelector('#plus').addEventListener('click', () => { state.quantity++; render(); });
document.querySelector('#minus').addEventListener('click', () => { state.quantity = Math.max(0, state.quantity - 1); render(); });
render();`,
  `const state = { quantity: 0 };
function render() {
  document.querySelector('#quantity').textContent = state.quantity;
  document.querySelector('#summary').textContent = 'Giỏ có ' + state.quantity + ' cuốn';
  document.querySelector('#minus').disabled = state.quantity === 0;
  document.querySelector('#checkout').disabled = state.quantity === 0;
}
document.querySelector('#plus').addEventListener('click', () => { state.quantity++; document.querySelector('#quantity').textContent = state.quantity; });
document.querySelector('#minus').addEventListener('click', () => { state.quantity = Math.max(0, state.quantity - 1); render(); });
render();`,
  [
    check(
      "Ban đầu giỏ trống",
      [],
      [
        { selector: "#quantity", text: "0" },
        { selector: "#checkout", attr: { disabled: "" } },
      ],
    ),
    check(
      "Các vùng cùng cập nhật",
      [click("#plus"), click("#plus")],
      [
        { selector: "#quantity", text: "2" },
        { selector: "#summary", text: "Giỏ có 2 cuốn" },
        { selector: "#checkout:not([disabled])", count: 1 },
      ],
    ),
    check(
      "Không giảm dưới không",
      [click("#minus"), click("#minus"), click("#minus")],
      [
        { selector: "#quantity", text: "0" },
        { selector: "#checkout", attr: { disabled: "" } },
      ],
    ),
  ],
  {
    hint: "Sau khi state thay đổi, gọi render thay vì chỉ sửa một output.",
    mechanism:
      "State là dữ liệu mô tả ứng dụng; DOM là cách thể hiện dữ liệu đó. Render thuần theo state giúp tránh số lượng và tóm tắt lệch nhau.",
    extension:
      "Thêm đơn giá, tính tổng tiền từ quantity thay vì lưu thêm một biến tổng dễ lệch.",
    source: "Learn_web_development/Core/Scripting/DOM_scripting",
  },
);

lab(
  "state-filter",
  "state",
  2,
  "Lọc sách khi đang gõ",
  "Giữ dữ liệu gốc và chỉ dựng danh sách dẫn xuất từ từ khóa hiện tại.",
  `<section class="card">
  <label for="query">Tìm trong kệ sách</label><input id="query">
  <ul id="results"></ul><p id="empty" hidden>Không tìm thấy sách</p>
</section>`,
  `const titles = ['Dế Mèn phiêu lưu ký', 'Mắt biếc', 'Nhà giả kim'];
function render() {
  const query = document.querySelector('#query').value.trim().toLocaleLowerCase('vi');
  const found = titles.filter(title => title.toLocaleLowerCase('vi').includes(query));
  document.querySelector('#results').replaceChildren(...found.map(title => {
    const li = document.createElement('li'); li.textContent = title; return li;
  }));
  document.querySelector('#empty').hidden = found.length > 0;
}
document.querySelector('#query').addEventListener('input', render);
render();`,
  `let titles = ['Dế Mèn phiêu lưu ký', 'Mắt biếc', 'Nhà giả kim'];
function render() {
  const query = document.querySelector('#query').value.trim().toLocaleLowerCase('vi');
  titles = titles.filter(title => title.toLocaleLowerCase('vi').includes(query));
  document.querySelector('#results').replaceChildren(...titles.map(title => {
    const li = document.createElement('li'); li.textContent = title; return li;
  }));
  document.querySelector('#empty').hidden = titles.length > 0;
}
document.querySelector('#query').addEventListener('input', render);
render();`,
  [
    check(
      "Lọc không phân biệt hoa thường",
      [input("#query", "MẮT")],
      [
        { selector: "#results li", count: 1 },
        { selector: "#results li", text: "Mắt biếc" },
      ],
    ),
    check(
      "Xóa từ khóa khôi phục dữ liệu gốc",
      [input("#query", "")],
      [
        { selector: "#results li", count: 3 },
        { selector: "#empty", visible: false },
      ],
    ),
    check(
      "Không có kết quả cần thông báo",
      [input("#query", "không tồn tại")],
      [
        { selector: "#results li", count: 0 },
        { selector: "#empty", visible: true },
      ],
    ),
  ],
  {
    hint: "Không ghi đè titles bằng kết quả filter; dữ liệu gốc phải còn để khôi phục.",
    mechanism:
      "Danh sách hiển thị là dữ liệu dẫn xuất. Mỗi lần nhập lại tính từ dữ liệu gốc, không lọc tiếp trên phần đã bị thu hẹp.",
    extension:
      "Thêm bộ lọc giá và kết hợp điều kiện thay vì tạo hai danh sách dữ liệu gốc.",
    source: "Web/JavaScript/Reference/Global_Objects/Array/filter",
  },
);

lab(
  "state-sort",
  "state",
  2,
  "Giá số phải được sắp theo số",
  "Hàm so sánh của sort quyết định trật tự; so sánh chuỗi có thể đặt 120000 trước 65000.",
  `<section class="card">
  <label for="order">Thứ tự giá</label>
  <select id="order"><option value="asc">Thấp đến cao</option><option value="desc">Cao đến thấp</option></select>
  <ul id="books"></ul>
</section>`,
  `const books = [{ title: 'Dế Mèn', price: 65000 }, { title: 'Tuyển tập', price: 120000 }, { title: 'Mắt biếc', price: 78000 }];
function render() {
  const direction = document.querySelector('#order').value === 'asc' ? 1 : -1;
  const ordered = [...books].sort((a, b) => direction * (a.price - b.price));
  document.querySelector('#books').replaceChildren(...ordered.map(book => {
    const li = document.createElement('li'); li.textContent = book.title + ': ' + book.price; return li;
  }));
}
document.querySelector('#order').addEventListener('change', render);
render();`,
  `const books = [{ title: 'Dế Mèn', price: 65000 }, { title: 'Tuyển tập', price: 120000 }, { title: 'Mắt biếc', price: 78000 }];
function render() {
  const direction = document.querySelector('#order').value === 'asc' ? 1 : -1;
  const ordered = [...books].sort((a, b) => direction * String(a.price).localeCompare(String(b.price)));
  document.querySelector('#books').replaceChildren(...ordered.map(book => {
    const li = document.createElement('li'); li.textContent = book.title + ': ' + book.price; return li;
  }));
}
document.querySelector('#order').addEventListener('change', render);
render();`,
  [
    check(
      "Tăng dần theo giá số",
      [],
      [
        { selector: "#books li:first-child", text: "Dế Mèn: 65000" },
        { selector: "#books li:last-child", text: "Tuyển tập: 120000" },
      ],
    ),
    check(
      "Đổi thứ tự giảm dần",
      [change("#order", "desc")],
      [
        { selector: "#books li:first-child", text: "Tuyển tập: 120000" },
        { selector: "#books li:last-child", text: "Dế Mèn: 65000" },
      ],
    ),
  ],
  {
    hint: "Với số, dùng a.price - b.price làm kết quả comparator.",
    mechanism:
      "sort thay đổi mảng tại chỗ nên ví dụ tạo bản sao bằng spread. Comparator âm nghĩa là a đứng trước b; không chỉ trả true hoặc false.",
    extension: "Khi giá bằng nhau, sắp tiếp theo tên bằng localeCompare.",
    source: "Web/JavaScript/Reference/Global_Objects/Array/sort",
  },
);

lab(
  "state-storage",
  "state",
  3,
  "JSON đi qua kho lưu trữ mô phỏng",
  "Lưu đối tượng bằng JSON và phục hồi đúng kiểu dữ liệu trước khi hiển thị.",
  `<section class="card">
  <label for="note">Ghi chú đọc sách</label><input id="note" value="Đọc chương 6">
  <button id="save">Lưu trong phiên</button><button id="restore">Khôi phục</button>
  <p id="status">Kho đang trống</p>
</section>`,
  `const note = document.querySelector('#note');
document.querySelector('#save').addEventListener('click', () => {
  studioStorage.setItem('reading-note', JSON.stringify({ text: note.value }));
  document.querySelector('#status').textContent = 'Đã lưu JSON';
});
document.querySelector('#restore').addEventListener('click', () => {
  const raw = studioStorage.getItem('reading-note');
  if (!raw) return;
  const saved = JSON.parse(raw);
  note.value = saved.text;
  document.querySelector('#status').textContent = 'Đã khôi phục';
});`,
  `const note = document.querySelector('#note');
document.querySelector('#save').addEventListener('click', () => {
  studioStorage.setItem('reading-note', { text: note.value });
  document.querySelector('#status').textContent = 'Đã lưu JSON';
});
document.querySelector('#restore').addEventListener('click', () => {
  const raw = studioStorage.getItem('reading-note');
  if (!raw) return;
  try { note.value = JSON.parse(raw).text; } catch { note.value = raw; }
  document.querySelector('#status').textContent = 'Đã khôi phục';
});`,
  [
    check(
      "Lưu rồi phục hồi đúng nội dung",
      [click("#save"), input("#note", "Nội dung tạm"), click("#restore")],
      [
        { selector: "#note", value: "Đọc chương 6" },
        { selector: "#status", text: "Đã khôi phục" },
      ],
    ),
  ],
  {
    hint: "Storage lưu chuỗi; JSON.stringify khi ghi và JSON.parse khi đọc đối tượng.",
    mechanism:
      "studioStorage là mô phỏng Storage trong bộ nhớ của thí nghiệm, xóa khi bấm Chạy mã. Nó không phải localStorage bền vững. localStorage thật gắn với origin và lưu chuỗi; sandbox này không truy cập kho của trang Studio.",
    steps: [
      "Lưu ghi chú, sửa ô nhập, rồi bấm Khôi phục.",
      "Bấm Chạy mã để thấy kho mô phỏng được đặt lại.",
    ],
    extension:
      "Bọc JSON.parse trong try/catch và xác thực cấu trúc trước khi tin dữ liệu đã lưu.",
    source: "Web/API/Web_Storage_API/Using_the_Web_Storage_API",
  },
);

lab(
  "state-tabs",
  "state",
  3,
  "Các tab cùng chia sẻ một trạng thái",
  "Chỉ một tab được chọn; nội dung, aria-selected và tabindex phải khớp với tab đang hoạt động.",
  `<section class="card">
  <div role="tablist" aria-label="Thông tin sách">
    <button role="tab" id="tab-about" aria-controls="about" aria-selected="true">Giới thiệu</button>
    <button role="tab" id="tab-review" aria-controls="review" aria-selected="false" tabindex="-1">Đánh giá</button>
  </div>
  <section id="about" role="tabpanel" aria-labelledby="tab-about">Một hành trình tuổi thơ.</section>
  <section id="review" role="tabpanel" aria-labelledby="tab-review" hidden>Độc giả đánh giá: 4.8 / 5.</section>
</section>`,
  `const tabs = [...document.querySelectorAll('[role="tab"]')];
function activate(selected) {
  tabs.forEach(tab => {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activate(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    activate(next); next.focus();
  });
});`,
  `document.querySelectorAll('[role="tab"]').forEach(tab => {
  tab.addEventListener('click', () => {
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.getAttribute('aria-controls')).hidden = false;
  });
});`,
  [
    check(
      "Click đổi tab và ẩn panel cũ",
      [click("#tab-review")],
      [
        { selector: "#review", visible: true },
        { selector: "#about", visible: false },
        { selector: '[role="tab"][aria-selected="true"]', count: 1 },
        { selector: "#tab-about", attr: { tabindex: "-1" } },
      ],
    ),
    check(
      "Phím phải quay vòng sang tab đầu",
      [{ type: "key", selector: "#tab-review", key: "ArrowRight" }],
      [
        { selector: "#about", visible: true },
        { selector: "#review", visible: false },
        {
          selector: "#tab-about",
          attr: { "aria-selected": "true", tabindex: "0" },
        },
      ],
    ),
  ],
  {
    hint: "Khi bật một tab phải đồng thời tắt các tab còn lại; chỉ thêm trạng thái mới sẽ làm nhiều panel cùng hiện.",
    mechanism:
      "Danh sách tabs có một lựa chọn active. Roving tabindex cho phép Tab đi vào tab hiện tại, phím mũi tên đổi lựa chọn trong nhóm.",
    extension:
      "Thêm Home/End và tách chính sách kích hoạt tự động hoặc thủ công cho tab có dữ liệu tải chậm.",
    source: "Web/Accessibility/ARIA/Reference/Roles/tab_role",
  },
);

lab(
  "async-timer",
  "async",
  1,
  "Hẹn thao tác thay vì chặn giao diện",
  "setTimeout lên lịch callback; câu lệnh tiếp theo vẫn chạy trước khi callback đến lượt.",
  `<section class="card">
  <button id="load">Chuẩn bị phiếu đọc</button>
  <p id="status">Sẵn sàng</p>
  <output id="count">0 lần bắt đầu</output>
</section>`,
  `let count = 0;
document.querySelector('#load').addEventListener('click', () => {
  count++;
  document.querySelector('#count').textContent = count + ' lần bắt đầu';
  document.querySelector('#status').textContent = 'Đang chuẩn bị';
  setTimeout(() => {
    document.querySelector('#status').textContent = 'Phiếu đã sẵn sàng';
  }, 250);
});`,
  `let count = 0;
document.querySelector('#load').addEventListener('click', () => {
  count++;
  document.querySelector('#count').textContent = count + ' lần bắt đầu';
  document.querySelector('#status').textContent = 'Phiếu đã sẵn sàng';
  setTimeout(() => { document.querySelector('#status').textContent = 'Đang chuẩn bị'; }, 250);
});`,
  [
    check(
      "Phản hồi chờ ngay khi click",
      [click("#load")],
      [
        { selector: "#status", text: "Đang chuẩn bị" },
        { selector: "#count", text: "1 lần bắt đầu" },
      ],
    ),
    check(
      "Callback cập nhật sau khoảng chờ",
      [wait(350)],
      [{ selector: "#status", text: "Phiếu đã sẵn sàng" }],
    ),
  ],
  {
    hint: "Trạng thái Đang chuẩn bị cần đặt ngay; trạng thái hoàn tất nằm trong callback.",
    mechanism:
      "Thời gian setTimeout là ngưỡng chờ tối thiểu, không cam kết callback chạy đúng một thời điểm tuyệt đối. Tác vụ hiện tại phải kết thúc trước khi callback được xử lý.",
    extension: "Thêm nút Hủy và dùng clearTimeout để bỏ tác vụ đang chờ.",
    source: "Web/API/Window/setTimeout",
  },
);

lab(
  "async-order",
  "async",
  2,
  "Đồng bộ, Promise, rồi timer",
  "Quan sát thứ tự thực thi của script, microtask Promise và tác vụ setTimeout.",
  `<section class="card">
  <h2>Dòng thời gian JavaScript</h2>
  <ol id="timeline"></ol>
</section>`,
  `function record(label) {
  const item = document.createElement('li'); item.textContent = label;
  document.querySelector('#timeline').append(item);
  console.log(label);
}
record('A: đồng bộ');
setTimeout(() => record('C: timer'), 0);
Promise.resolve().then(() => record('B: Promise'));
record('D: cuối script');`,
  `function record(label) {
  const item = document.createElement('li'); item.textContent = label;
  document.querySelector('#timeline').append(item);
  console.log(label);
}
record('A: đồng bộ');
record('C: timer');
record('B: Promise');
record('D: cuối script');`,
  [
    check(
      "Thứ tự không dựa trên vị trí viết callback",
      [wait(80)],
      [
        { selector: "#timeline li", count: 4 },
        { selector: "#timeline li:nth-child(1)", text: "A: đồng bộ" },
        { selector: "#timeline li:nth-child(2)", text: "D: cuối script" },
        { selector: "#timeline li:nth-child(3)", text: "B: Promise" },
        { selector: "#timeline li:nth-child(4)", text: "C: timer" },
      ],
    ),
  ],
  {
    hint: "Script đồng bộ hoàn tất trước; Promise reaction vào microtask, timer vào một tác vụ sau.",
    mechanism:
      "Trong ví dụ này, A và D chạy ngay. Khi stack rỗng, microtask B được xử lý trước tác vụ timer C. Đây là mô hình minh họa thứ tự, không phải bộ đo thời gian hay mô phỏng đầy đủ trình duyệt.",
    predict: "Timer 0ms có thể chen trước lệnh record cuối script không?",
    extension: "Thêm một Promise.then bên trong timer rồi ghi lại thứ tự mới.",
    source: "Web/JavaScript/Reference/Execution_model",
  },
);

lab(
  "async-fetch",
  "async",
  2,
  "Dữ liệu tải xong mới dựng danh sách",
  "await tách hai giai đoạn: nhận phản hồi và đọc JSON, rồi mới cập nhật DOM.",
  `<section class="card">
  <button id="load">Tải danh mục mô phỏng</button>
  <p id="status">Chưa tải</p>
  <ul id="books"></ul>
</section>`,
  `document.querySelector('#load').addEventListener('click', async () => {
  const button = document.querySelector('#load');
  button.disabled = true;
  document.querySelector('#status').textContent = 'Đang tải';
  try {
    const response = await studioFetch('/books');
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const books = await response.json();
    document.querySelector('#books').replaceChildren(...books.map(book => {
      const li = document.createElement('li'); li.textContent = book.title; return li;
    }));
    document.querySelector('#status').textContent = 'Đã tải ' + books.length + ' sách';
  } catch (error) {
    document.querySelector('#status').textContent = 'Không tải được: ' + error.message;
  } finally {
    button.disabled = false;
  }
});`,
  `document.querySelector('#load').addEventListener('click', async () => {
  document.querySelector('#status').textContent = 'Đang tải';
  try {
    const response = await studioFetch('/books');
    const books = response.json();
    document.querySelector('#books').replaceChildren(...books.map(book => {
      const li = document.createElement('li'); li.textContent = book.title; return li;
    }));
    document.querySelector('#status').textContent = 'Đã tải ' + books.length + ' sách';
  } catch (error) {
    document.querySelector('#status').textContent = 'Không tải được';
  }
});`,
  [
    check(
      "Có trạng thái chờ",
      [click("#load")],
      [
        { selector: "#status", text: "Đang tải" },
        { selector: "#load", attr: { disabled: "" } },
      ],
    ),
    check(
      "JSON được đọc trước khi render",
      [wait(400)],
      [
        { selector: "#books li", count: 3 },
        { selector: "#books li:first-child", text: "Dế Mèn phiêu lưu ký" },
        { selector: "#status", text: "Đã tải 3 sách" },
        { selector: "#load:not([disabled])", count: 1 },
      ],
    ),
  ],
  {
    hint: "response.json() trả Promise; thêm await trước khi gọi map trên dữ liệu.",
    mechanism:
      "studioFetch là API mô phỏng không dùng mạng, trả dữ liệu cố định sau khoảng 200ms. Nó giữ hình dạng cơ bản của fetch/Response để luyện quy trình loading → success/error; không thể thay thế toàn bộ Fetch API thật.",
    steps: [
      "Bấm Tải và quan sát nút bị khóa khi đang chờ.",
      "Đổi /books thành /missing hoặc /error rồi chạy lại để trải nghiệm lỗi.",
    ],
    extension:
      "Thêm nút Hủy dùng AbortController và bỏ qua lỗi AbortError đúng cách.",
    source: "Web/API/Fetch_API/Using_Fetch",
  },
);

lab(
  "async-error",
  "async",
  3,
  "HTTP lỗi vẫn có phản hồi",
  "Một Promise hoàn thành không đồng nghĩa HTTP thành công; kiểm tra response.ok trước khi dùng dữ liệu.",
  `<section class="card">
  <label for="endpoint">Tình huống API</label>
  <select id="endpoint"><option value="/missing">Không có tài nguyên (404)</option><option value="/books">Danh mục thành công</option><option value="/error">Mất kết nối mô phỏng</option></select>
  <button id="load">Thử yêu cầu</button>
  <p id="status" role="status">Chưa gửi</p>
</section>`,
  `document.querySelector('#load').addEventListener('click', async () => {
  const status = document.querySelector('#status');
  status.textContent = 'Đang tải';
  try {
    const response = await studioFetch(document.querySelector('#endpoint').value);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const books = await response.json();
    status.textContent = 'Thành công: ' + books.length + ' sách';
  } catch (error) {
    status.textContent = error.message.startsWith('HTTP') ? 'Lỗi ' + error.message : 'Lỗi kết nối';
  }
});`,
  `document.querySelector('#load').addEventListener('click', async () => {
  const status = document.querySelector('#status');
  status.textContent = 'Đang tải';
  try {
    const response = await studioFetch(document.querySelector('#endpoint').value);
    await response.json();
    status.textContent = 'Thành công';
  } catch (error) {
    status.textContent = 'Lỗi kết nối';
  }
});`,
  [
    check(
      "404 được nhận diện là lỗi HTTP",
      [click("#load"), wait(400)],
      [{ selector: "#status", text: "Lỗi HTTP 404" }],
    ),
    check(
      "Thành công được đọc JSON",
      [change("#endpoint", "/books"), click("#load"), wait(400)],
      [{ selector: "#status", text: "Thành công: 3 sách" }],
    ),
    check(
      "Lỗi mạng có phản hồi riêng",
      [change("#endpoint", "/error"), click("#load"), wait(400)],
      [{ selector: "#status", text: "Lỗi kết nối" }],
    ),
  ],
  {
    hint: "Kiểm tra response.ok và ném lỗi có thông tin status trước khi báo thành công.",
    mechanism:
      "Fetch thật thường vẫn resolve với HTTP 404 hoặc 500; lỗi mạng mới thường làm Promise reject. studioFetch chỉ mô phỏng ba tình huống được liệt kê, không gửi yêu cầu ra Internet.",
    extension: "Giữ dữ liệu cũ khi tải lại thất bại và bổ sung nút thử lại.",
    source: "Web/API/Response/ok",
  },
);

// API tra cứu liên kết thẳng với thí nghiệm; không tạo cảm giác đây là toàn bộ Web API.
const apiRows = [
  [
    "querySelector()",
    "select",
    "document.querySelector(selector)",
    "Trả phần tử đầu tiên khớp selector hoặc null.",
    "Kiểm tra null trước khi đọc thuộc tính.",
    "dom-select",
    "Web/API/Document/querySelector",
  ],
  [
    "querySelectorAll()",
    "select",
    "document.querySelectorAll(selector)",
    "Trả NodeList tĩnh của các nút khớp selector.",
    "Không gán classList lên cả NodeList; lặp từng phần tử.",
    "dom-all",
    "Web/API/Document/querySelectorAll",
  ],
  [
    "getElementById()",
    "select",
    "document.getElementById(id)",
    "Tìm phần tử theo giá trị id chính xác.",
    "Không thêm dấu # trong đối số id.",
    "js-value",
    "Web/API/Document/getElementById",
  ],
  [
    "getElementsByClassName()",
    "select",
    "document.getElementsByClassName(name)",
    "Trả HTMLCollection sống theo class.",
    "Thay class khi đang lặp có thể làm collection đổi.",
    "dom-live",
    "Web/API/Document/getElementsByClassName",
  ],
  [
    "closest()",
    "select",
    "element.closest(selector)",
    "Tìm chính phần tử hoặc tổ tiên gần nhất khớp selector.",
    "Có thể trả null; parentElement không thay thế được mọi trường hợp.",
    "dom-closest",
    "Web/API/Element/closest",
  ],
  [
    "matches()",
    "select",
    "element.matches(selector)",
    "Kiểm tra một phần tử có khớp selector hay không.",
    "matches không đi tìm trong con hoặc cha.",
    "event-delegation",
    "Web/API/Element/matches",
  ],
  [
    "contains()",
    "select",
    "container.contains(node)",
    "Kiểm tra node có thuộc cây con của container, kể cả chính container.",
    "Dùng để giới hạn phạm vi delegation.",
    "event-delegation",
    "Web/API/Node/contains",
  ],
  [
    "parentElement",
    "select",
    "element.parentElement",
    "Đọc phần tử cha trực tiếp hoặc null.",
    "Chỉ đi lên một cấp; không tự tìm tổ tiên đúng loại.",
    "dom-closest",
    "Web/API/Node/parentElement",
  ],
  [
    "children",
    "select",
    "element.children",
    "HTMLCollection sống chỉ gồm các phần tử con.",
    "Khác childNodes gồm cả text và comment.",
    "nodes-create",
    "Web/API/Element/children",
  ],
  [
    "childNodes",
    "select",
    "node.childNodes",
    "NodeList sống của mọi nút con, gồm nút văn bản.",
    "Khoảng trắng HTML có thể tạo text node.",
    "dom-live",
    "Web/API/Node/childNodes",
  ],
  [
    "textContent",
    "mutate",
    "node.textContent = text",
    "Đọc hoặc thay nội dung văn bản trong cây.",
    "Đặt giá trị sẽ thay các nút con hiện có.",
    "dom-text",
    "Web/API/Node/textContent",
  ],
  [
    "innerHTML",
    "mutate",
    "element.innerHTML = html",
    "Phân tích chuỗi HTML và thay cây con.",
    "Không đưa dữ liệu không tin cậy trực tiếp vào innerHTML.",
    "dom-text",
    "Web/API/Element/innerHTML",
  ],
  [
    "classList.add()",
    "mutate",
    'element.classList.add("selected")',
    "Thêm một hoặc nhiều token class.",
    "Không truyền một chuỗi có khoảng trắng làm một token.",
    "dom-class",
    "Web/API/DOMTokenList/add",
  ],
  [
    "classList.remove()",
    "mutate",
    'element.classList.remove("selected")',
    "Xóa các token class được chỉ định.",
    "Không xóa toàn bộ className khi chỉ cần bỏ một trạng thái.",
    "dom-class",
    "Web/API/DOMTokenList/remove",
  ],
  [
    "classList.toggle()",
    "mutate",
    'element.classList.toggle("selected", force)',
    "Đảo class hoặc ép theo Boolean force; trả trạng thái sau thao tác.",
    "force=false có nghĩa là xóa, không phải đảo.",
    "dom-class",
    "Web/API/DOMTokenList/toggle",
  ],
  [
    "setAttribute()",
    "mutate",
    "element.setAttribute(name, value)",
    "Đặt thuộc tính HTML dưới dạng chuỗi.",
    'disabled="false" vẫn có thuộc tính disabled; dùng property Boolean hoặc removeAttribute.',
    "dom-attribute",
    "Web/API/Element/setAttribute",
  ],
  [
    "getAttribute()",
    "mutate",
    "element.getAttribute(name)",
    "Lấy giá trị thuộc tính, hoặc null nếu không tồn tại.",
    'Chuỗi "false" là truthy; so sánh giá trị rõ ràng.',
    "dom-attribute",
    "Web/API/Element/getAttribute",
  ],
  [
    "removeAttribute()",
    "mutate",
    "element.removeAttribute(name)",
    "Gỡ thuộc tính khỏi phần tử.",
    "Thuộc tính HTML và thuộc tính DOM không phải lúc nào cũng phản ánh giống nhau.",
    "js-condition",
    "Web/API/Element/removeAttribute",
  ],
  [
    "dataset",
    "mutate",
    "element.dataset.bookId",
    "Truy cập data-* qua DOMStringMap.",
    "data-book-id thành bookId và giá trị là chuỗi.",
    "dom-dataset",
    "Web/API/HTMLElement/dataset",
  ],
  [
    "hidden",
    "mutate",
    "element.hidden = true",
    "Điều khiển trạng thái ẩn bằng thuộc tính hidden.",
    "Không suy ra rằng mọi phần tử không thấy đều có hidden=true.",
    "dom-attribute",
    "Web/API/HTMLElement/hidden",
  ],
  [
    "createElement()",
    "nodes",
    'document.createElement("li")',
    "Tạo phần tử chưa gắn vào tài liệu.",
    "Tạo xong vẫn cần append hoặc API tương tự.",
    "nodes-create",
    "Web/API/Document/createElement",
  ],
  [
    "append()",
    "nodes",
    'parent.append(node, "text")',
    "Thêm các nút hoặc chuỗi vào cuối danh sách con.",
    "Một nút có sẵn bị chuyển vị trí, không được tự sao chép.",
    "nodes-create",
    "Web/API/Element/append",
  ],
  [
    "prepend()",
    "nodes",
    "parent.prepend(node)",
    "Thêm vào đầu danh sách con.",
    "Thứ tự hiển thị thay đổi nhưng không tự cập nhật state dữ liệu.",
    "nodes-create",
    "Web/API/Element/prepend",
  ],
  [
    "replaceChildren()",
    "nodes",
    "parent.replaceChildren(...nodes)",
    "Thay toàn bộ danh sách con bằng các đối số mới.",
    "Listener gắn trên các con cũ không tự gắn sang con mới.",
    "nodes-fragment",
    "Web/API/Element/replaceChildren",
  ],
  [
    "remove()",
    "nodes",
    "element.remove()",
    "Gỡ phần tử khỏi cha hiện tại.",
    "Biến tham chiếu tới phần tử có thể vẫn còn.",
    "nodes-remove",
    "Web/API/Element/remove",
  ],
  [
    "cloneNode()",
    "nodes",
    "node.cloneNode(true)",
    "Sao chép nút; true sao chép cả cây con.",
    "Listener gắn bằng addEventListener không được clone; tránh ID trùng.",
    "nodes-template",
    "Web/API/Node/cloneNode",
  ],
  [
    "template.content",
    "nodes",
    "template.content.cloneNode(true)",
    "Đọc DocumentFragment chứa nội dung của template.",
    "Append thẳng content sẽ chuyển các con khỏi khuôn.",
    "nodes-template",
    "Web/API/HTMLTemplateElement/content",
  ],
  [
    "createDocumentFragment()",
    "nodes",
    "document.createDocumentFragment()",
    "Tạo nhóm nút tạm ngoài cây tài liệu.",
    "Không cam kết luôn nhanh hơn mọi cách dựng DOM khác.",
    "nodes-fragment",
    "Web/API/Document/createDocumentFragment",
  ],
  [
    "addEventListener()",
    "events",
    "target.addEventListener(type, handler, options)",
    "Đăng ký callback cho sự kiện.",
    "Truyền hàm, không gọi hàm ngay tại chỗ đăng ký.",
    "event-counter",
    "Web/API/EventTarget/addEventListener",
  ],
  [
    "removeEventListener()",
    "events",
    "target.removeEventListener(type, handler)",
    "Gỡ listener đã đăng ký với cùng callback và capture.",
    "Hàm ẩn danh mới không cùng tham chiếu với hàm cũ.",
    "event-counter",
    "Web/API/EventTarget/removeEventListener",
  ],
  [
    "event.target",
    "events",
    "event.target",
    "Đối tượng mà sự kiện hướng tới.",
    "Có thể là phần tử lồng sâu trong nút người dùng nhìn thấy.",
    "event-target",
    "Web/API/Event/target",
  ],
  [
    "event.currentTarget",
    "events",
    "event.currentTarget",
    "Phần tử có listener đang được gọi.",
    "Giá trị có ý nghĩa trong lúc handler đang xử lý sự kiện.",
    "event-target",
    "Web/API/Event/currentTarget",
  ],
  [
    "preventDefault()",
    "events",
    "event.preventDefault()",
    "Ngăn hành vi mặc định của sự kiện có thể hủy.",
    "Không tự ngăn bubbling; passive listener không thể hủy như thường.",
    "form-submit",
    "Web/API/Event/preventDefault",
  ],
  [
    "stopPropagation()",
    "events",
    "event.stopPropagation()",
    "Ngăn sự kiện tiếp tục truyền qua các nút khác trên đường đi.",
    "Không tự ngăn hành vi mặc định và không chặn các listener khác trên cùng nút.",
    "event-bubble",
    "Web/API/Event/stopPropagation",
  ],
  [
    "KeyboardEvent.key",
    "events",
    'event.key === "Enter"',
    "Đọc ý nghĩa phím được nhấn.",
    "Không dùng keyCode cũ khi key đã đáp ứng nhu cầu.",
    "event-key",
    "Web/API/KeyboardEvent/key",
  ],
  [
    "input event",
    "events",
    'input.addEventListener("input", handler)',
    "Phản hồi khi người dùng thay giá trị điều khiển.",
    "Gán value bằng mã không tự phát input.",
    "event-input",
    "Web/API/Element/input_event",
  ],
  [
    "change event",
    "events",
    'select.addEventListener("change", handler)',
    "Phản hồi khi thay đổi lựa chọn hoặc chốt thay đổi tùy loại điều khiển.",
    "Không thay input event nếu cần phản hồi mỗi lần gõ.",
    "form-dependent",
    "Web/API/HTMLElement/change_event",
  ],
  [
    "submit event",
    "forms",
    'form.addEventListener("submit", handler)',
    "Xử lý hành động gửi ở cấp biểu mẫu.",
    "form.submit() trực tiếp không phát submit event; requestSubmit có quy trình khác.",
    "form-submit",
    "Web/API/HTMLFormElement/submit_event",
  ],
  [
    "FormData",
    "forms",
    "new FormData(form)",
    "Thu dữ liệu từ các điều khiển thành công có name.",
    "Trường disabled hoặc không có name không được thu như trường bình thường.",
    "form-data",
    "Web/API/FormData",
  ],
  [
    "FormData.getAll()",
    "forms",
    'data.getAll("tag")',
    "Lấy mọi giá trị cùng tên, ví dụ nhóm checkbox.",
    "get chỉ lấy giá trị đầu, không phải toàn bộ nhóm.",
    "form-checkbox",
    "Web/API/FormData/getAll",
  ],
  [
    "input.value",
    "forms",
    "input.value",
    "Đọc hoặc gán giá trị hiện tại của ô nhập dưới dạng chuỗi.",
    "type=number không biến value thành số.",
    "js-number",
    "Web/API/HTMLInputElement/value",
  ],
  [
    "input.checked",
    "forms",
    "checkbox.checked",
    "Đọc trạng thái chọn hiện tại của checkbox/radio.",
    "Không dùng value để kết luận checkbox được chọn.",
    "form-checkbox",
    "Web/API/HTMLInputElement/checked",
  ],
  [
    "input.validity",
    "forms",
    "input.validity.valid",
    "Đọc ValidityState dựa trên các ràng buộc HTML.",
    "Hợp lệ phía trình duyệt không thay thế kiểm tra phía máy chủ.",
    "form-validation",
    "Web/API/HTMLInputElement/validity",
  ],
  [
    "setCustomValidity()",
    "forms",
    "input.setCustomValidity(message)",
    "Đặt thông báo lỗi kiểm tra tùy chỉnh.",
    "Cần đặt chuỗi rỗng khi lỗi đã được sửa, nếu không trường vẫn sai.",
    "form-validation",
    "Web/API/HTMLInputElement/setCustomValidity",
  ],
  [
    "focus()",
    "forms",
    "element.focus()",
    "Chuyển tiêu điểm đến phần tử có thể focus.",
    "Không chuyển focus bất ngờ khi người dùng đang nhập.",
    "state-tabs",
    "Web/API/HTMLElement/focus",
  ],
  [
    "JSON.stringify()",
    "state",
    "JSON.stringify(value)",
    "Mã hóa dữ liệu có thể biểu diễn bằng JSON thành chuỗi.",
    "Không giữ hàm, undefined và tham chiếu vòng như đối tượng JavaScript tùy ý.",
    "state-storage",
    "Web/JavaScript/Reference/Global_Objects/JSON/stringify",
  ],
  [
    "JSON.parse()",
    "state",
    "JSON.parse(text)",
    "Phân tích chuỗi JSON thành giá trị JavaScript.",
    "Có thể ném SyntaxError; cần kiểm tra cấu trúc dữ liệu sau khi parse.",
    "state-storage",
    "Web/JavaScript/Reference/Global_Objects/JSON/parse",
  ],
  [
    "localStorage",
    "state",
    "localStorage.setItem(key, text)",
    "Kho lưu chuỗi theo origin của trình duyệt.",
    "Có thể bị chặn hoặc hết quota; Studio dùng studioStorage mô phỏng trong sandbox.",
    "state-storage",
    "Web/API/Window/localStorage",
  ],
  [
    "Array.filter()",
    "state",
    "items.filter(predicate)",
    "Tạo mảng mới gồm phần tử thỏa điều kiện.",
    "Đừng ghi đè nguồn nếu cần khôi phục toàn bộ danh sách sau khi bỏ lọc.",
    "state-filter",
    "Web/JavaScript/Reference/Global_Objects/Array/filter",
  ],
  [
    "Array.map()",
    "state",
    "items.map(transform)",
    "Tạo mảng mới từ kết quả biến đổi từng phần tử.",
    "Callback cần return giá trị; map không tự thêm nút vào DOM.",
    "js-array",
    "Web/JavaScript/Reference/Global_Objects/Array/map",
  ],
  [
    "Array.sort()",
    "state",
    "[...items].sort((a,b) => a.price-b.price)",
    "Sắp mảng tại chỗ theo comparator.",
    "Comparator trả số âm/0/dương; sao chép trước nếu cần giữ nguồn.",
    "state-sort",
    "Web/JavaScript/Reference/Global_Objects/Array/sort",
  ],
  [
    "setTimeout()",
    "async",
    "const id = setTimeout(callback, delay)",
    "Lên lịch callback sau ngưỡng chờ tối thiểu.",
    "0ms không có nghĩa chạy trước phần script đồng bộ còn lại.",
    "async-timer",
    "Web/API/Window/setTimeout",
  ],
  [
    "clearTimeout()",
    "async",
    "clearTimeout(id)",
    "Hủy một timeout chưa chạy.",
    "Cần giữ ID của đúng lần hẹn; không đảo ngược callback đã chạy.",
    "async-timer",
    "Web/API/Window/clearTimeout",
  ],
  [
    "Promise.then()",
    "async",
    "promise.then(onFulfilled, onRejected)",
    "Đăng ký phản ứng chạy khi Promise đã được xử lý.",
    "then trả Promise mới; return dữ liệu để nối chuỗi đúng.",
    "async-order",
    "Web/JavaScript/Reference/Global_Objects/Promise/then",
  ],
  [
    "async / await",
    "async",
    "const data = await response.json()",
    "Viết luồng dùng Promise theo cách dễ đọc trong hàm async.",
    "await chỉ tạm dừng hàm async đó, không chặn toàn bộ trình duyệt.",
    "async-fetch",
    "Web/JavaScript/Reference/Statements/async_function",
  ],
  [
    "fetch()",
    "async",
    "const response = await fetch(url)",
    "Bắt đầu yêu cầu mạng và nhận Promise của Response.",
    "HTTP 404 không tự làm Promise reject; trong Studio dùng studioFetch mô phỏng.",
    "async-fetch",
    "Web/API/Window/fetch",
  ],
  [
    "Response.ok",
    "async",
    "if (!response.ok) throw new Error(...)",
    "Boolean cho biết status nằm trong khoảng 200–299.",
    "Đừng chỉ kiểm tra catch rồi coi mọi Response là thành công.",
    "async-error",
    "Web/API/Response/ok",
  ],
  [
    "Response.json()",
    "async",
    "const data = await response.json()",
    "Đọc body và phân tích JSON bất đồng bộ.",
    "Trả Promise và có thể lỗi nếu body không phải JSON hợp lệ.",
    "async-fetch",
    "Web/API/Response/json",
  ],
  [
    "AbortController",
    "async",
    "controller.abort()",
    "Phát tín hiệu hủy để các API có hỗ trợ dừng tác vụ.",
    "Cần truyền signal cho tác vụ; abort không tự dừng mọi Promise.",
    "async-fetch",
    "Web/API/AbortController",
  ],
];
export const API_CATALOG = apiRows.map(
  ([name, group, syntax, description, pitfall, labId, source]) => ({
    name,
    group,
    syntax,
    description,
    pitfall,
    labId,
    source: MDN + source,
  }),
);
