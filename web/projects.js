const project = (id, title, summary, steps) => ({
  id,
  title,
  summary,
  steps: steps.map((s, i) => ({
    ...s,
    id: id + "-" + (i + 1),
    topic: s.topic || "state",
    level: s.level || 2,
    chapter: "6.6",
    predict: "Dữ liệu và giao diện phải thay đổi cùng nhau sau thao tác nào?",
    theory: [
      {
        title: "Một nguồn trạng thái",
        text: "Giữ dữ liệu trong biến hoặc mảng, cập nhật dữ liệu trước rồi render. Gắn listener một lần trên vùng ổn định để tránh nhân đôi sau mỗi lần render.",
      },
    ],
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting",
    extension:
      "Thử thêm một tình huống biên và giải thích cách giao diện phản hồi.",
    steps: s.steps || [
      "Chạy ví dụ và thực hiện thao tác trong mục tiêu.",
      "Thay đổi dữ liệu đầu vào rồi kiểm tra lại.",
    ],
  })),
});
export const PROJECTS = [
  project(
    "saomai",
    "Nhà sách Sao Mai",
    "Từ danh sách sách đến tìm kiếm, giỏ hàng và tính tiền. Mỗi bước là một lát cắt chạy độc lập.",
    [
      {
        title: "Dựng danh mục từ dữ liệu",
        summary: "Tạo ba thẻ sách từ mảng bằng createElement và textContent.",
        html: '<h2>Nhà sách Sao Mai</h2>\n<section id="books"></section>',
        js: `const books = ['Dế Mèn phiêu lưu ký', 'Mắt biếc', 'Cho tôi xin một vé đi tuổi thơ'];
const list = document.querySelector('#books');
for (const title of books) {
  const card = document.createElement('article');
  card.className = 'card';
  card.textContent = title;
  list.append(card);
}`,
        broken: `const books = ['Dế Mèn phiêu lưu ký', 'Mắt biếc', 'Cho tôi xin một vé đi tuổi thơ'];
document.querySelector('#books').textContent = books[0];`,
        hint: "Mỗi cuốn cần một article riêng, append trong vòng lặp.",
        tests: [
          {
            name: "Ba thẻ sách có nội dung",
            expect: [
              { selector: "#books article", count: 3 },
              {
                selector: "#books article:first-child",
                text: "Dế Mèn phiêu lưu ký",
              },
            ],
          },
        ],
      },
      {
        title: "Tìm sách không phân biệt hoa thường",
        summary:
          "Nhập “MẮT” để chỉ còn một kết quả. Xóa ô tìm kiếm để hiển thị cả ba.",
        html: '<h2>Tìm sách</h2>\n<label>Từ khóa <input id="search"></label>\n<ul id="results"></ul>\n<p id="count"></p>',
        js: `const books = ['Dế Mèn phiêu lưu ký', 'Mắt biếc', 'Cho tôi xin một vé đi tuổi thơ'];
const input = document.querySelector('#search');
function render() {
  const filtered = books.filter(title => title.toLowerCase().includes(input.value.trim().toLowerCase()));
  const items = filtered.map(title => {
    const li = document.createElement('li');
    li.textContent = title;
    return li;
  });
  document.querySelector('#results').replaceChildren(...items);
  document.querySelector('#count').textContent = filtered.length + ' kết quả';
}
input.addEventListener('input', render);
render();`,
        broken: `document.querySelector('#search').addEventListener('change', () => {
  document.querySelector('#results').textContent = 'Chưa lọc dữ liệu';
});`,
        hint: "Dùng input, chuẩn hóa cả từ khóa lẫn tiêu đề về cùng kiểu chữ và render lại.",
        tests: [
          {
            name: "Tìm kiếm hoa thường",
            actions: [{ type: "input", selector: "#search", value: "MẮT" }],
            expect: [
              { selector: "#results li", count: 1, text: "Mắt biếc" },
              { selector: "#count", text: "1 kết quả" },
            ],
          },
          {
            name: "Không tìm thấy",
            actions: [{ type: "input", selector: "#search", value: "zzzzz" }],
            expect: [
              { selector: "#results li", count: 0 },
              { selector: "#count", text: "0 kết quả" },
            ],
          },
        ],
      },
      {
        title: "Giỏ hàng với event delegation",
        summary: "Bấm Thêm để đếm số lượng; listener gắn trên vùng danh mục.",
        html: '<h2>Giỏ hàng Sao Mai</h2>\n<div id="catalog">\n  <button data-id="1">Thêm Dế Mèn</button>\n  <button data-id="2"><span>Thêm Mắt biếc</span></button>\n</div>\n<p id="quantity">0 cuốn</p>',
        js: `const cart = [];
document.querySelector('#catalog').addEventListener('click', event => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;
  cart.push(button.dataset.id);
  document.querySelector('#quantity').textContent = cart.length + ' cuốn';
});`,
        broken: `let count = 0;
document.querySelector('#catalog').addEventListener('click', event => {
  if (!event.target.matches('button')) return;
  document.querySelector('#quantity').textContent = count + ' cuốn';
});`,
        hint: "Tìm nút bằng closest để bấm vào span vẫn hoạt động; cập nhật trạng thái trước khi render.",
        tests: [
          {
            name: "Bấm phần tử con của nút",
            actions: [{ type: "click", selector: 'button[data-id="2"] span' }],
            expect: [{ selector: "#quantity", text: "1 cuốn" }],
          },
          {
            name: "Tăng tiếp trên nút khác",
            actions: [{ type: "click", selector: 'button[data-id="1"]' }],
            expect: [{ selector: "#quantity", text: "2 cuốn" }],
          },
        ],
      },
      {
        title: "Tính tổng và xóa toàn bộ",
        summary:
          "Mỗi lượt thêm một sách giá 65.000 đồng. Xóa giỏ phải đưa cả dữ liệu và giao diện về 0.",
        html: '<h2>Thanh toán</h2>\n<button id="add">Thêm sách 65.000đ</button>\n<button id="clear">Xóa giỏ</button>\n<output id="total">0</output>',
        js: `let cart = [];
const render = () => {
  const total = cart.reduce((sum, price) => sum + price, 0);
  document.querySelector('#total').textContent = String(total);
};
document.querySelector('#add').addEventListener('click', () => { cart.push(65000); render(); });
document.querySelector('#clear').addEventListener('click', () => { cart = []; render(); });`,
        broken: `let total = 0;
document.querySelector('#add').addEventListener('click', () => {
  total += 65000;
  document.querySelector('#total').textContent = total;
});
document.querySelector('#clear').addEventListener('click', () => {
  document.querySelector('#total').textContent = '0';
});`,
        hint: "Xóa giỏ phải đặt lại biến trạng thái, không chỉ thay chữ đang hiển thị.",
        tests: [
          {
            name: "Thêm hai cuốn",
            actions: [
              { type: "click", selector: "#add" },
              { type: "click", selector: "#add" },
            ],
            expect: [{ selector: "#total", text: "130000" }],
          },
          {
            name: "Xóa rồi thêm lại",
            actions: [
              { type: "click", selector: "#clear" },
              { type: "click", selector: "#add" },
            ],
            expect: [{ selector: "#total", text: "65000" }],
          },
        ],
      },
    ],
  ),
  project(
    "signup",
    "Đăng ký câu lạc bộ đọc sách",
    "Xử lý chuỗi nhập, trạng thái form, xác nhận và reset mà không tải lại trang.",
    [
      {
        title: "Chào thành viên theo thời gian thực",
        topic: "forms",
        summary: "Nhập tên và quan sát lời chào. Tên trống trở về “Chào bạn”.",
        html: '<h2>Câu lạc bộ đọc sách</h2>\n<label>Tên <input id="name"></label>\n<p id="greeting">Chào bạn</p>',
        js: `document.querySelector('#name').addEventListener('input', event => {
  const name = event.target.value.trim();
  document.querySelector('#greeting').textContent = name ? 'Chào ' + name : 'Chào bạn';
});`,
        broken: `document.querySelector('#name').addEventListener('change', event => {
  document.querySelector('#greeting').textContent = 'Chào ' + event.target.value;
});`,
        hint: "input phản hồi từng lần nhập; trim và xử lý chuỗi rỗng.",
        tests: [
          {
            name: "Lời chào theo tên",
            actions: [{ type: "input", selector: "#name", value: "  Linh  " }],
            expect: [{ selector: "#greeting", text: "Chào Linh" }],
          },
          {
            name: "Chỉ có khoảng trắng",
            actions: [{ type: "input", selector: "#name", value: "  " }],
            expect: [{ selector: "#greeting", text: "Chào bạn" }],
          },
        ],
      },
      {
        title: "Form không nhận tên trống",
        topic: "forms",
        summary:
          "Gửi form trống hiện lỗi; tên hợp lệ hiện xác nhận mà không điều hướng.",
        html: '<form id="signup" novalidate>\n  <label>Tên <input name="name" id="name"></label>\n  <button>Đăng ký</button>\n</form>\n<p id="message" role="status"></p>',
        js: `document.querySelector('#signup').addEventListener('submit', event => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get('name').trim();
  document.querySelector('#message').textContent = name ? 'Đã đăng ký: ' + name : 'Vui lòng nhập tên';
});`,
        broken: `document.querySelector('#signup').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#message').textContent = 'Đã đăng ký';
});`,
        hint: "Đọc dữ liệu bằng name và kiểm tra chuỗi sau trim trước khi xác nhận.",
        tests: [
          {
            name: "Từ chối dữ liệu rỗng",
            actions: [{ type: "submit", selector: "#signup" }],
            expect: [{ selector: "#message", text: "Vui lòng nhập tên" }],
          },
          {
            name: "Nhận tên hợp lệ",
            actions: [
              { type: "input", selector: "#name", value: "Minh" },
              { type: "submit", selector: "#signup" },
            ],
            expect: [{ selector: "#message", text: "Đã đăng ký: Minh" }],
          },
        ],
      },
      {
        title: "Mở điều khoản có trạng thái ARIA",
        topic: "events",
        summary: "Nút phải mở/đóng điều khoản và đồng bộ aria-expanded.",
        html: '<button id="toggle" aria-expanded="false" aria-controls="terms">Điều khoản</button>\n<section id="terms" hidden>Không chia sẻ thông tin thành viên.</section>',
        js: `const button = document.querySelector('#toggle');
const terms = document.querySelector('#terms');
button.addEventListener('click', () => {
  terms.hidden = !terms.hidden;
  button.setAttribute('aria-expanded', String(!terms.hidden));
});`,
        broken: `document.querySelector('#toggle').addEventListener('click', () => {
  document.querySelector('#terms').hidden = false;
});`,
        hint: "Trạng thái thị giác và thuộc tính hỗ trợ tiếp cận phải được cập nhật cùng nhau.",
        tests: [
          {
            name: "Mở điều khoản",
            actions: [{ type: "click", selector: "#toggle" }],
            expect: [
              { selector: "#terms", visible: true },
              { selector: "#toggle", attr: { "aria-expanded": "true" } },
            ],
          },
          {
            name: "Đóng lại",
            actions: [{ type: "click", selector: "#toggle" }],
            expect: [
              { selector: "#terms", visible: false },
              { selector: "#toggle", attr: { "aria-expanded": "false" } },
            ],
          },
        ],
      },
      {
        title: "Đếm thành viên đã đăng ký",
        topic: "nodes",
        summary:
          "Nhập tên, gửi form để thêm một thành viên và xóa ô nhập; không nhận chuỗi rỗng.",
        html: '<form id="signup">\n  <label>Tên <input id="name"></label>\n  <button>Thêm thành viên</button>\n</form>\n<ul id="members"></ul>\n<p id="count">0 thành viên</p>',
        js: `document.querySelector('#signup').addEventListener('submit', event => {
  event.preventDefault();
  const input = document.querySelector('#name');
  const name = input.value.trim();
  if (!name) return;
  const li = document.createElement('li');
  li.textContent = name;
  document.querySelector('#members').append(li);
  input.value = '';
  document.querySelector('#count').textContent = document.querySelectorAll('#members li').length + ' thành viên';
});`,
        broken: `document.querySelector('#signup').addEventListener('submit', event => {
  event.preventDefault();
  const li = document.createElement('li');
  li.textContent = document.querySelector('#name').value;
  document.querySelector('#members').append(li);
});`,
        hint: "return sớm khi không có tên; cập nhật bộ đếm từ danh sách sau khi append.",
        tests: [
          {
            name: "Thêm thành viên",
            actions: [
              { type: "input", selector: "#name", value: "An" },
              { type: "submit", selector: "#signup" },
            ],
            expect: [
              { selector: "#members li", count: 1, text: "An" },
              { selector: "#name", value: "" },
              { selector: "#count", text: "1 thành viên" },
            ],
          },
          {
            name: "Không thêm mục rỗng",
            actions: [{ type: "submit", selector: "#signup" }],
            expect: [{ selector: "#members li", count: 1 }],
          },
        ],
      },
    ],
  ),
  project(
    "reading",
    "Bảng theo dõi việc đọc",
    "Thêm nhiệm vụ, đánh dấu hoàn thành, lọc và quản lý trạng thái có thể dự đoán.",
    [
      {
        title: "Tạo danh sách đọc",
        topic: "nodes",
        summary:
          "Bấm thêm để tạo mục Đọc chương 1; mỗi click thêm đúng một mục.",
        html: '<h2>Kế hoạch đọc</h2>\n<button id="add">Thêm mục đọc</button>\n<ul id="list"></ul>',
        js: `document.querySelector('#add').addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'Đọc chương 1';
  document.querySelector('#list').append(li);
});`,
        broken: `document.querySelector('#add').addEventListener('click', () => {
  document.querySelector('#list').textContent = 'Đọc chương 1';
});`,
        hint: "Tạo li rồi append thay vì thay toàn bộ textContent của ul.",
        tests: [
          {
            name: "Thêm hai mục độc lập",
            actions: [
              { type: "click", selector: "#add" },
              { type: "click", selector: "#add" },
            ],
            expect: [{ selector: "#list li", count: 2, text: "Đọc chương 1" }],
          },
        ],
      },
      {
        title: "Bật tắt trạng thái hoàn thành",
        topic: "events",
        summary:
          "Bấm vào mục đọc để bật/tắt class done; hoạt động cả khi bấm vào span.",
        html: '<ul id="list">\n  <li><span>Đọc chương DOM</span></li>\n  <li>Thực hành sự kiện</li>\n</ul>',
        js: `document.querySelector('#list').addEventListener('click', event => {
  const li = event.target.closest('li');
  if (li) li.classList.toggle('done');
});`,
        broken: `document.querySelector('#list').addEventListener('click', event => {
  event.target.classList.add('done');
});`,
        hint: "closest lấy đúng li; toggle cho phép bật và tắt bằng một lệnh.",
        tests: [
          {
            name: "Bấm nội dung lồng",
            actions: [{ type: "click", selector: "#list span" }],
            expect: [{ selector: "#list li:first-child", classes: ["done"] }],
          },
          {
            name: "Bấm lại để bỏ hoàn thành",
            actions: [{ type: "click", selector: "#list span" }],
            expect: [{ selector: "#list li.done", count: 0 }],
          },
        ],
      },
      {
        title: "Lọc nhiệm vụ đang chờ",
        summary:
          "Bấm Chưa xong chỉ hiển thị mục chưa có class done; Tất cả khôi phục danh sách.",
        html: '<button id="pending">Chưa xong</button>\n<button id="all">Tất cả</button>\n<ul>\n  <li class="done">Đọc lý thuyết</li>\n  <li>Viết mã DOM</li>\n</ul>',
        js: `const items = document.querySelectorAll('li');
document.querySelector('#pending').addEventListener('click', () => {
  items.forEach(li => { li.hidden = li.classList.contains('done'); });
});
document.querySelector('#all').addEventListener('click', () => items.forEach(li => { li.hidden = false; }));`,
        broken: `document.querySelector('#pending').addEventListener('click', () => {
  document.querySelectorAll('li').forEach(li => { li.hidden = true; });
});`,
        hint: "Lọc theo trạng thái từng mục và viết cả thao tác phục hồi.",
        tests: [
          {
            name: "Chỉ ẩn việc đã xong",
            actions: [{ type: "click", selector: "#pending" }],
            expect: [
              { selector: "li.done", visible: false },
              { selector: "li:not(.done)", visible: true },
            ],
          },
          {
            name: "Hiện tất cả trở lại",
            actions: [{ type: "click", selector: "#all" }],
            expect: [{ selector: "li", count: 2, visible: true }],
          },
        ],
      },
      {
        title: "Xóa các mục đã hoàn thành",
        topic: "nodes",
        summary:
          "Giữ mục chưa xong; xóa tất cả mục có class done khi bấm Dọn danh sách.",
        html: '<button id="clear">Dọn danh sách</button>\n<ul>\n  <li class="done">Đọc DOM</li>\n  <li>Viết thử nghiệm</li>\n  <li class="done">Ôn sự kiện</li>\n</ul>',
        js: `document.querySelector('#clear').addEventListener('click', () => {
  document.querySelectorAll('li.done').forEach(li => li.remove());
});`,
        broken: `document.querySelector('#clear').addEventListener('click', () => {
  document.querySelector('li.done').remove();
});`,
        hint: "querySelector chỉ trả về mục đầu; cần duyệt mọi mục đã hoàn thành.",
        tests: [
          {
            name: "Xóa toàn bộ việc đã xong",
            actions: [{ type: "click", selector: "#clear" }],
            expect: [
              { selector: "li.done", count: 0 },
              { selector: "li", count: 1, text: "Viết thử nghiệm" },
            ],
          },
          {
            name: "Bấm lặp không lỗi",
            actions: [{ type: "click", selector: "#clear" }],
            expect: [{ selector: "li", count: 1 }],
          },
        ],
      },
    ],
  ),
];
