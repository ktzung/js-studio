const noteHTML = `<section class="card" aria-labelledby="tieu-de">
  <h2 id="tieu-de">My Notes · Ghi chú cá nhân</h2>
  <label for="noi-dung">Nội dung ghi chú</label>
  <textarea id="noi-dung" rows="3" placeholder="Ví dụ: ôn DOM lúc 19 giờ"></textarea>
  <div class="button-row">
    <button id="nut-tao" type="button">Tạo ghi chú</button>
    <button id="nut-doc" type="button">Đọc ghi chú</button>
    <button id="nut-sua" type="button">Sửa ghi chú</button>
    <button id="nut-xoa" type="button">Xóa ghi chú</button>
  </div>
  <p id="trang-thai" role="status">Chưa có ghi chú.</p>
  <section aria-label="Ghi chú đang quản lý" id="khu-vuc-ghi-chu"></section>
  <section aria-labelledby="nhan-ban-doc">
    <h3 id="nhan-ban-doc">Bản đọc hiện tại</h3>
    <p id="ban-doc">Chưa có nội dung để đọc.</p>
  </section>
</section>`;
const noteJS = `// Bài toán: Quản lý một ghi chú; tạo, đọc, sửa và xóa có kiểm tra dữ liệu.

// STEP 1: SELECT — Xác định các phần tử sẽ tương tác
const oNoiDung = document.getElementById('noi-dung');
const khuVuc = document.getElementById('khu-vuc-ghi-chu');
const banDoc = document.getElementById('ban-doc');
const trangThai = document.getElementById('trang-thai');
const nutTao = document.getElementById('nut-tao');
const nutDoc = document.getElementById('nut-doc');
const nutSua = document.getElementById('nut-sua');
const nutXoa = document.getElementById('nut-xoa');

// STEP 2: LISTEN — Truyền tham chiếu hàm để xử lý khi người dùng click
nutTao.addEventListener('click', taoGhiChu);
nutDoc.addEventListener('click', docGhiChu);
nutSua.addEventListener('click', suaGhiChu);
nutXoa.addEventListener('click', xoaGhiChu);

// STEP 3: HANDLE — Mỗi hàm thực hiện một thao tác trên ghi chú
function taoGhiChu() {
  const noiDung = oNoiDung.value.trim();
  if (noiDung === '') { trangThai.textContent = 'Hãy nhập nội dung.'; return; }
  if (document.getElementById('ghi-chu')) {
    trangThai.textContent = 'Đã có ghi chú. Dùng Sửa để cập nhật.';
    return;
  }
  const ghiChu = document.createElement('p');
  ghiChu.id = 'ghi-chu';
  ghiChu.textContent = noiDung;
  khuVuc.append(ghiChu);
  trangThai.textContent = 'Đã tạo ghi chú.';
}
function docGhiChu() {
  const ghiChu = document.getElementById('ghi-chu');
  banDoc.textContent = ghiChu ? ghiChu.textContent : 'Chưa có nội dung để đọc.';
  trangThai.textContent = ghiChu ? 'Đã đọc ghi chú hiện tại.' : 'Chưa có ghi chú.';
}
function suaGhiChu() {
  const ghiChu = document.getElementById('ghi-chu');
  if (!ghiChu) { trangThai.textContent = 'Hãy tạo ghi chú trước.'; return; }
  const noiDung = oNoiDung.value.trim();
  if (noiDung === '') { trangThai.textContent = 'Nội dung sửa không được rỗng.'; return; }
  ghiChu.textContent = noiDung;
  banDoc.textContent = noiDung;
  trangThai.textContent = 'Đã sửa ghi chú.';
}
function xoaGhiChu() {
  const ghiChu = document.getElementById('ghi-chu');
  if (!ghiChu) { trangThai.textContent = 'Không có ghi chú để xóa.'; return; }
  ghiChu.remove();
  banDoc.textContent = 'Chưa có nội dung để đọc.';
  oNoiDung.value = '';
  trangThai.textContent = 'Đã xóa ghi chú.';
}`;

const rubric = [
  {
    criterion: "STEP 1 — SELECT",
    points: 20,
    mode: "teacher",
    detail:
      "Chọn đúng phần tử thật trong HTML; giải thích vai trò từng tham chiếu và kiểm tra ID.",
  },
  {
    criterion: "STEP 2 — LISTEN",
    points: 20,
    mode: "teacher",
    detail:
      "Đăng ký đúng sự kiện bằng addEventListener và truyền hàm xử lý có tên, không gọi sớm.",
  },
  {
    criterion: "STEP 3 — HANDLE / CRUD",
    points: 40,
    mode: "auto",
    detail:
      "Kiểm tra hành vi tạo, đọc, sửa, xóa hoặc các thao tác được nêu rõ ở bài khởi động.",
  },
  {
    criterion: "Kiểm tra dữ liệu và trường hợp biên",
    points: 10,
    mode: "auto",
    detail:
      "Các kiểm tra hành vi xác nhận dữ liệu rỗng và quy tắc riêng của bài.",
  },
  {
    criterion: "Tổ chức mã và khả năng giải thích",
    points: 10,
    mode: "teacher",
    detail:
      "Đọc được ba bước, tên có nghĩa; người học giải thích dữ liệu và kết quả thay vì chỉ chép mã.",
  },
];
const input = (selector, value) => ({ type: "input", selector, value });
const click = (selector) => ({ type: "click", selector });
const change = (selector, value) => ({ type: "change", selector, value });
const test = (name, actions, expect, category = "crud") => ({
  name,
  step: 3,
  category,
  actions,
  expect,
});
const check = (question, options, explanation) => ({
  question,
  options,
  answer: 0,
  explanation,
});

export const PROBLEMS = [
  {
    id: "p13",
    slug: "my-notes",
    number: 13,
    title: "Quản lý ghi chú cá nhân",
    level: 1,
    description:
      "Tạo một ghi chú, đọc lại, sửa đúng ghi chú đó và xóa hoàn toàn khỏi DOM.",
    estimatedTime: 30,
    prerequisites: ["p01", "p07", "p09"],
    realWorldProblem:
      "Bạn cần giữ một việc phải làm trong buổi học: nhập nội dung, lưu thành ghi chú, đọc lại khi cần, sửa khi kế hoạch đổi và xóa khi đã xong. Phiên bản này chỉ quản lý một ghi chú trong DOM; tải lại trang không giữ dữ liệu. Tạo thêm không được âm thầm ghi đè nội dung đã có.",
    learningOutcomes: [
      "Chọn textarea, bốn nút thao tác và hai vùng nội dung bằng getElementById.",
      "Gắn click với bốn hàm có tên, phân biệt truyền hàm và gọi hàm.",
      "Tạo p bằng createElement/textContent và gắn vào đúng cha.",
      "Kiểm tra trim, tồn tại phần tử và tính nhất quán sau sửa/xóa.",
    ],
    crudType: "dom",
    crudOperations: [
      {
        operation: "CREATE",
        action: "Tạo duy nhất một ghi chú",
        input: "Nội dung textarea đã trim",
        result: "Một p#ghi-chu được thêm vào khu vực quản lý",
        element: "#nut-tao",
        event: "click",
        handler: "taoGhiChu",
        test: "Tạo dữ liệu hợp lệ; từ chối trắng và từ chối tạo đè.",
      },
      {
        operation: "READ",
        action: "Đọc nội dung hiện tại",
        input: "textContent của p#ghi-chu nếu có",
        result: "Bản đọc hiện nội dung thật, không lấy nhầm textarea đang sửa",
        element: "#nut-doc",
        event: "click",
        handler: "docGhiChu",
        test: "Đổi textarea nhưng chưa sửa; Đọc vẫn cho nội dung đã lưu.",
      },
      {
        operation: "UPDATE",
        action: "Sửa ghi chú đã tồn tại",
        input: "Nội dung mới đã trim",
        result: "Giữ một phần tử, cập nhật ghi chú và bản đọc",
        element: "#nut-sua",
        event: "click",
        handler: "suaGhiChu",
        test: "Sửa hợp lệ thành công; sửa rỗng giữ nội dung cũ.",
      },
      {
        operation: "DELETE",
        action: "Xóa đối tượng ghi chú",
        input: "Phần tử p#ghi-chu hiện tại",
        result: "Không còn ghi chú trong DOM; bản đọc và ô nhập được đặt lại",
        element: "#nut-xoa",
        event: "click",
        handler: "xoaGhiChu",
        test: "Xóa gỡ phần tử, không chỉ làm nội dung thành chuỗi rỗng.",
      },
    ],
    domConcepts: [
      "getElementById",
      "createElement",
      "textContent",
      "append",
      "remove",
      "value",
    ],
    languageConcepts: ["const", "function", "if", "return", "string", "null"],
    foundationIds: ["f-runtime", "f-functions", "f-conditionals", "f-strings"],
    uiElements: [
      {
        id: "noi-dung",
        tag: "textarea",
        role: "Đầu vào",
        description:
          "Nội dung người học muốn tạo hoặc dùng để sửa; value là bản nháp, không phải ghi chú đã lưu.",
      },
      {
        id: "nut-tao",
        tag: "button",
        role: "CREATE",
        description: "Kích hoạt taoGhiChu khi click.",
      },
      {
        id: "nut-doc",
        tag: "button",
        role: "READ",
        description: "Đọc nội dung của phần tử đã lưu.",
      },
      {
        id: "nut-sua",
        tag: "button",
        role: "UPDATE",
        description: "Thay nội dung ghi chú sau kiểm tra.",
      },
      {
        id: "nut-xoa",
        tag: "button",
        role: "DELETE",
        description: "Gỡ ghi chú khỏi DOM.",
      },
      {
        id: "khu-vuc-ghi-chu",
        tag: "section",
        role: "Vùng quản lý",
        description: "Cha nhận phần tử p được tạo động.",
      },
      {
        id: "ban-doc",
        tag: "p",
        role: "Đầu ra đọc",
        description:
          "Hiển thị nội dung ghi chú và được cập nhật khi sửa hoặc xóa.",
      },
      {
        id: "trang-thai",
        tag: "p",
        role: "Phản hồi",
        description: "role=status báo thao tác thành công hoặc lý do từ chối.",
      },
    ],
    eventMappings: [
      {
        element: "#nut-tao",
        event: "click",
        handler: "taoGhiChu",
        result: "Tạo p nếu dữ liệu hợp lệ và chưa có ghi chú.",
      },
      {
        element: "#nut-doc",
        event: "click",
        handler: "docGhiChu",
        result: "Đọc p đang quản lý.",
      },
      {
        element: "#nut-sua",
        event: "click",
        handler: "suaGhiChu",
        result: "Cập nhật nội dung thật và bản đọc.",
      },
      {
        element: "#nut-xoa",
        event: "click",
        handler: "xoaGhiChu",
        result: "Gỡ phần tử và đặt lại vùng đọc.",
      },
    ],
    step1: {
      explanation:
        "Đọc HTML trước: textarea#noi-dung cung cấp value, section#khu-vuc-ghi-chu là nơi lưu DOM, p#ban-doc là đầu ra READ và p#trang-thai phản hồi. getElementById không nhận dấu #. p#ghi-chu chưa tồn tại ở bước này vì nó chỉ được tạo khi người dùng yêu cầu.",
      focus: ["noi-dung", "khu-vuc-ghi-chu", "ban-doc", "trang-thai"],
    },
    step2: {
      explanation:
        "Bốn nút có bốn ý định khác nhau nên mỗi click được nối đến một hàm có tên. Viết taoGhiChu, không viết taoGhiChu(), trong addEventListener: ta giao công việc cho trình duyệt gọi sau, không tạo ghi chú khi vừa nạp mã.",
      focus: ["taoGhiChu", "docGhiChu", "suaGhiChu", "xoaGhiChu"],
    },
    step3: {
      explanation:
        "CREATE trim rồi kiểm tra rỗng và bản ghi có sẵn trước khi createElement. READ lấy nội dung phần tử đã tạo, không lấy bản nháp. UPDATE chỉ chạy khi có ghi chú và nội dung mới hợp lệ. DELETE dùng remove; xóa chữ không đồng nghĩa xóa đối tượng. Các return sớm bảo vệ nhánh sau khỏi dữ liệu không phù hợp.",
      focus: [
        "function taoGhiChu",
        "function docGhiChu",
        "function suaGhiChu",
        "function xoaGhiChu",
      ],
    },
    html: noteHTML,
    css: ".button-row{display:flex;flex-wrap:wrap;gap:6px}textarea{display:block;width:100%;min-height:90px}#ghi-chu{border-inline-start:4px solid #1f7650;padding:12px;background:#edf8f1}#ban-doc{white-space:pre-wrap}#trang-thai{min-height:28px}",
    js: noteJS,
    starterCode: `// Bài toán: Hoàn thiện bốn thao tác cho một ghi chú.
// STEP 1: SELECT
const oNoiDung = document.getElementById('noi-dung');
const khuVuc = document.getElementById('khu-vuc-ghi-chu');
const trangThai = document.getElementById('trang-thai');
// TODO: Chọn vùng đọc và bốn nút.
// STEP 2: LISTEN
// TODO: Nối từng nút với hàm CREATE, READ, UPDATE, DELETE.
// STEP 3: HANDLE
function taoGhiChu() {
  // TODO: trim, từ chối rỗng, kiểm tra đã có, rồi tạo p.
  trangThai.textContent = 'Chưa hoàn thiện CREATE.';
}
// TODO: Viết docGhiChu, suaGhiChu và xoaGhiChu.`,
    brokenCode: noteJS.replace("ghiChu.remove();", "ghiChu.textContent = '';"),
    practiceTasks: [
      "Hoàn thiện CREATE với trim và kiểm tra p#ghi-chu tồn tại trước khi thêm.",
      "Viết READ để thay textarea chưa lưu mà bản đọc vẫn giữ nội dung ghi chú.",
      "Viết UPDATE rồi thử chuỗi chỉ có khoảng trắng.",
      "Viết DELETE bằng remove và kiểm tra cây DOM không còn p#ghi-chu.",
    ],
    challenges: [
      {
        title: "Giới hạn độ dài ghi chú",
        task: "Chỉ chấp nhận ghi chú tối đa 120 ký tự sau trim và hiển thị số ký tự còn lại.",
        criteria: [
          "Không tạo hoặc sửa dữ liệu quá giới hạn.",
          "Đếm cập nhật khi input nhưng không tự sửa ghi chú đã lưu.",
          "Bốn thao tác cũ vẫn hoạt động.",
        ],
      },
    ],
    commonMistakes: [
      {
        step: 1,
        symptom: "Click không tạo được ghi chú và Console báo null.",
        cause: "Sai ID hoặc đưa dấu # vào getElementById.",
        diagnose:
          "Đối chiếu chuỗi ID với HTML và log tham chiếu ngay sau SELECT.",
        hint: "getElementById nhận tên ID nguyên vẹn.",
        fix: "document.getElementById('nut-tao')",
      },
      {
        step: 2,
        symptom: "Thông báo Hãy nhập nội dung xuất hiện ngay khi chạy mã.",
        cause: "Gọi taoGhiChu() thay vì truyền hàm vào listener.",
        diagnose: "Quan sát Event Log: chưa click mà handler đã làm việc.",
        hint: "Bỏ cặp ngoặc ở vị trí đăng ký sự kiện.",
        fix: "nutTao.addEventListener('click', taoGhiChu);",
      },
      {
        step: 3,
        symptom: "Bản đọc hiện chữ mới dù chưa bấm Sửa.",
        cause: "READ đang đọc textarea thay vì đối tượng đã lưu.",
        diagnose: "Tạo A, nhập B chưa lưu, rồi bấm Đọc.",
        hint: "Đọc textContent của p#ghi-chu.",
        fix: "banDoc.textContent = ghiChu.textContent;",
      },
      {
        step: 3,
        symptom: "Xóa xong cây DOM vẫn còn một p trống.",
        cause: "Chỉ gán textContent rỗng thay vì gỡ đối tượng.",
        diagnose: "Kiểm tra p#ghi-chu trong cây DOM sau DELETE.",
        hint: "Một phương thức gỡ chính phần tử khỏi cha.",
        fix: "ghiChu.remove();",
      },
    ],
    checks: [
      check(
        "Vì sao chỉ nhập chữ mới chưa làm ghi chú đã lưu thay đổi?",
        [
          "Textarea giữ bản nháp; ghi chú chỉ đổi khi handler cập nhật nó.",
          "value và textContent tự đồng bộ ở mọi phần tử.",
          "const làm mọi dữ liệu bất biến.",
          "DOM không cho sửa văn bản.",
        ],
        "Hai phần tử là hai nơi giữ nội dung khác nhau; UPDATE nối dữ liệu mới vào đối tượng.",
      ),
      check(
        "READ đúng nên lấy dữ liệu từ đâu?",
        [
          "textContent của ghi chú đang tồn tại.",
          "Luôn lấy value của textarea.",
          "Tên của hàm CREATE.",
          "Mã HTML được nối từ dữ liệu người dùng.",
        ],
        "READ phản ánh đối tượng đã tạo, không phản ánh bản nháp chưa lưu.",
      ),
      check(
        "Muốn DELETE xóa đối tượng DOM cần làm gì?",
        [
          "Gọi remove() trên phần tử ghi chú.",
          "Chỉ đổi màu chữ sang trắng.",
          "Chỉ ẩn nút Xóa.",
          'Chỉ gán textContent = "".',
        ],
        "Gỡ phần tử khác với xóa nội dung hoặc che giao diện.",
      ),
    ],
    testCases: [
      test(
        "UPDATE: có bản nháp nhưng chưa có đối tượng thì từ chối",
        [input("#noi-dung", "Bản sửa chưa có đối tượng"), click("#nut-sua")],
        [
          { selector: "#ghi-chu", count: 0 },
          { selector: "#trang-thai", text: "Hãy tạo ghi chú trước." },
        ],
        "validation",
      ),
      test(
        "Validation: không tạo ghi chú trắng",
        [input("#noi-dung", "   "), click("#nut-tao")],
        [
          { selector: "#ghi-chu", count: 0 },
          { selector: "#trang-thai", text: "Hãy nhập nội dung." },
        ],
        "validation",
      ),
      test(
        "CREATE: tạo một ghi chú đã trim",
        [input("#noi-dung", "  Ôn DOM lúc 19 giờ  "), click("#nut-tao")],
        [
          {
            selector: "#khu-vuc-ghi-chu > #ghi-chu",
            count: 1,
            text: "Ôn DOM lúc 19 giờ",
          },
        ],
      ),
      test(
        "READ: đọc dữ liệu lưu, không đọc bản nháp",
        [input("#noi-dung", "Bản nháp chưa lưu"), click("#nut-doc")],
        [{ selector: "#ban-doc", text: "Ôn DOM lúc 19 giờ" }],
      ),
      test(
        "CREATE: không ghi đè khi đã có",
        [click("#nut-tao")],
        [
          { selector: "#ghi-chu", count: 1, text: "Ôn DOM lúc 19 giờ" },
          {
            selector: "#trang-thai",
            text: "Đã có ghi chú. Dùng Sửa để cập nhật.",
          },
        ],
      ),
      test(
        "Validation: sửa trắng giữ dữ liệu cũ",
        [input("#noi-dung", " \n "), click("#nut-sua")],
        [
          { selector: "#ghi-chu", text: "Ôn DOM lúc 19 giờ" },
          { selector: "#ban-doc", text: "Ôn DOM lúc 19 giờ" },
        ],
        "validation",
      ),
      test(
        "UPDATE: sửa một đối tượng và đồng bộ bản đọc",
        [input("#noi-dung", "  Ôn sự kiện lúc 20 giờ "), click("#nut-sua")],
        [
          { selector: "#ghi-chu", count: 1, text: "Ôn sự kiện lúc 20 giờ" },
          { selector: "#ban-doc", text: "Ôn sự kiện lúc 20 giờ" },
        ],
      ),
      test(
        "DELETE: gỡ ghi chú khỏi DOM",
        [click("#nut-xoa")],
        [
          { selector: "#ghi-chu", count: 0 },
          { selector: "#ban-doc", text: "Chưa có nội dung để đọc." },
          { selector: "#noi-dung", value: "" },
        ],
      ),
      test(
        "READ/UPDATE/DELETE khi trống không tạo dữ liệu ảo",
        [click("#nut-doc"), click("#nut-sua"), click("#nut-xoa")],
        [
          { selector: "#ghi-chu", count: 0 },
          { selector: "#trang-thai", text: "Không có ghi chú để xóa." },
        ],
        "validation",
      ),
    ],
    assessmentRubric: rubric,
    checklist: [
      "Tạo được một ghi chú và từ chối chuỗi trắng.",
      "Không tạo đè lên ghi chú có sẵn.",
      "Đọc đúng dữ liệu đã lưu khi textarea đang chứa bản nháp khác.",
      "Sửa cùng đối tượng và không nhận nội dung sửa rỗng.",
      "Xóa gỡ phần tử, bản đọc không còn dữ liệu cũ.",
      "Giải thích được SELECT → LISTEN → HANDLE.",
    ],
    relatedLessons: ["p01", "p09", "p21"],
    glossaryReferences: [
      "getElementById",
      "addEventListener",
      "value",
      "trim",
      "createElement",
      "textContent",
      "append",
      "remove",
      "function",
      "return",
    ],
    teacherNotes: {
      sequence: [
        "Cho sinh viên nhập nội dung rồi hỏi vì sao giao diện chưa đổi.",
        "Trình diễn CREATE → đổi bản nháp → READ để phân biệt dữ liệu lưu và dữ liệu nhập.",
        "Đánh dấu ba vùng code, yêu cầu người học nối từng nút đến đúng handler.",
        "Cho thực hiện UPDATE/DELETE và kiểm tra cây DOM thay vì chỉ nhìn màu sắc.",
      ],
      questions: [
        "Vì sao p#ghi-chu chưa chọn được khi trang chưa có ghi chú?",
        "Nếu bỏ kiểm tra ghi chú tồn tại thì CREATE có thể gây lỗi gì?",
        "Xóa nội dung và xóa đối tượng khác nhau thế nào?",
      ],
      extension:
        "Sau khi hiểu một ghi chú, chuyển p21 để quản lý nhiều mục và cập nhật đúng mục được chọn.",
    },
    storage: false,
    mockApi: false,
  },
];

function warmup(c) {
  const source =
    "// Bài toán: " +
    c.description +
    "\n\n// STEP 1: SELECT — Chọn đúng phần tử trong HTML\n" +
    c.select +
    "\n\n// STEP 2: LISTEN — Đăng ký sự kiện với hàm có tên\n" +
    c.listen +
    "\n\n// STEP 3: HANDLE — Xử lý yêu cầu của người dùng\n" +
    c.handle;
  return {
    id: "p" + String(c.number).padStart(2, "0"),
    number: c.number,
    slug: c.slug,
    title: c.title,
    level: 0,
    description: c.description,
    estimatedTime: 12,
    prerequisites: c.number === 1 ? [] : ["p01"],
    realWorldProblem: c.problem,
    learningOutcomes: [
      c.outcome,
      "Nối phần tử với sự kiện và hàm xử lý đúng theo ba bước.",
      "Thử lại thao tác và giải thích trạng thái trước/sau.",
    ],
    crudType: "dom",
    crudOperations: [
      {
        operation: c.operation || "UPDATE",
        action: c.description,
        input: c.input || "Click hoặc giá trị điều khiển trong giao diện.",
        result: c.result,
        element: c.mappings[0].element,
        event: c.mappings[0].event,
        handler: c.mappings[0].handler,
        test: c.tests.map((t) => t.name).join("; "),
      },
    ],
    domConcepts: c.concepts,
    languageConcepts: c.language || ["const", "function"],
    foundationIds: c.foundations || ["f-runtime", "f-functions"],
    uiElements: c.elements,
    eventMappings: c.mappings,
    step1: { explanation: c.step1, focus: c.elements.map((e) => e.id) },
    step2: { explanation: c.step2, focus: c.mappings.map((m) => m.handler) },
    step3: {
      explanation: c.step3,
      focus: c.mappings.map((m) => "function " + m.handler),
    },
    html: c.html,
    css: c.css || "",
    js: source,
    starterCode:
      "// Bài toán: " +
      c.description +
      "\n// STEP 1: SELECT\n" +
      c.select +
      "\n// STEP 2: LISTEN\n// TODO: Gắn sự kiện đúng như yêu cầu.\n// STEP 3: HANDLE\n// TODO: Viết hàm " +
      c.mappings[0].handler +
      " để hoàn thành hành vi.",
    brokenCode: c.break(source),
    practiceTasks: [
      c.practice,
      "Quan sát cây DOM và Event Log; chỉ ra thao tác nào thuộc SELECT, LISTEN, HANDLE.",
    ],
    challenges: [
      {
        title: c.challengeTitle,
        task: c.challenge,
        criteria: [
          c.challengeCriteria,
          "Giữ thao tác gốc và hỗ trợ bàn phím thông qua các điều khiển HTML ngữ nghĩa.",
        ],
      },
    ],
    commonMistakes: [
      {
        step: 1,
        symptom:
          "Thao tác không chạy; Console có thể báo lỗi khi gắn listener.",
        cause: "Một ID trong SELECT không khớp HTML.",
        diagnose:
          "Đối chiếu " +
          c.elements[0].id +
          " trong HTML và giá trị tham chiếu sau getElementById.",
        hint: "Không đưa dấu # vào getElementById.",
        fix: "Chép đúng ID phần tử thật trong giao diện, không đổi tùy ý một phía.",
      },
      {
        step: 3,
        symptom: c.errorSymptom,
        cause: c.errorCause,
        diagnose: c.errorDiagnose,
        hint: c.errorHint,
        fix: c.errorFix,
      },
    ],
    checks: [
      check(c.question, c.options, c.answerExplanation),
      check(
        "Vì sao " +
          c.mappings[0].handler +
          " không có () khi truyền vào addEventListener?",
        [
          "Để trình duyệt gọi hàm khi sự kiện xảy ra.",
          "Để hàm không bao giờ chạy.",
          "Vì mọi hàm JavaScript đều không nhận đối số.",
          "Vì HTML sẽ tự thực thi tên hàm dạng chuỗi.",
        ],
        "Listener cần tham chiếu hàm để gọi đúng lúc, không cần kết quả của một lần gọi sớm.",
      ),
      check(
        "Cách kiểm chứng đúng hành vi bài này là gì?",
        [
          c.tests[0].name + " rồi đối chiếu kết quả thật.",
          "Chỉ thấy mã được tô màu là đủ.",
          "Chỉ nhìn tên biến mà không chạy.",
          "Chỉ đổi CSS của nút kiểm tra.",
        ],
        "Bài học được đánh giá bằng tác động lên DOM và dữ liệu, không bằng việc mã giống lời giải.",
      ),
    ],
    testCases: c.tests,
    assessmentRubric: rubric,
    checklist: [
      c.outcome,
      c.result,
      "Có named handler, không dùng inline onclick.",
      "Tự giải thích dữ liệu trước/sau khi thao tác.",
    ],
    relatedLessons: c.related || ["p13"],
    glossaryReferences: c.glossary || [
      "getElementById",
      "addEventListener",
      "function",
      ...c.concepts,
    ],
    teacherNotes: {
      sequence: [
        "Cho trải nghiệm mẫu trước khi xem mã.",
        c.teach,
        "Tắt lời giải, yêu cầu hoàn thiện listener và handler từ starter.",
      ],
      questions: [
        c.question,
        "Nếu bỏ STEP 2 thì STEP 3 có tự chạy theo thao tác không?",
      ],
      extension: c.challenge,
    },
    storage: false,
    mockApi: false,
  };
}
const el = (id, tag, role, description) => ({ id, tag, role, description });
const map = (element, event, handler, result) => ({
  element,
  event,
  handler,
  result,
});

PROBLEMS.push(
  warmup({
    number: 1,
    slug: "doi-loi-chao",
    title: "Thay đổi nội dung lời chào",
    description: "Click nút để đổi lời chào của trang, không tải lại website.",
    problem:
      "Trang đón khách đang dùng lời chào mặc định. Người dùng bấm một nút để nhận lời chào của buổi học DOM; dòng cũ phải được thay ngay tại chỗ.",
    outcome: "Dùng textContent để thay đúng nội dung một đoạn văn.",
    result: "p#loi-chao hiển thị Chào bạn đến với JS Studio.",
    html: '<section class="card"><h2>Lời chào đầu buổi</h2><p id="loi-chao">Chào bạn đọc.</p><button id="nut-chao" type="button">Chào buổi học DOM</button></section>',
    elements: [
      el("loi-chao", "p", "Đầu ra", "Đoạn cần thay văn bản."),
      el("nut-chao", "button", "Kích hoạt", "Người dùng yêu cầu đổi lời chào."),
    ],
    mappings: [
      map("#nut-chao", "click", "doiLoiChao", "Thay nội dung đoạn văn."),
    ],
    concepts: ["getElementById", "textContent"],
    select:
      "const nutChao = document.getElementById('nut-chao');\nconst loiChao = document.getElementById('loi-chao');",
    listen: "nutChao.addEventListener('click', doiLoiChao);",
    handle:
      "function doiLoiChao() {\n  loiChao.textContent = 'Chào bạn đến với JS Studio.';\n}",
    break: (s) => s.replace("loiChao.textContent =", "nutChao.textContent ="),
    tests: [
      test(
        "UPDATE: click đổi đúng lời chào",
        [click("#nut-chao")],
        [
          { selector: "#loi-chao", text: "Chào bạn đến với JS Studio." },
          { selector: "#nut-chao", text: "Chào buổi học DOM" },
        ],
      ),
    ],
    step1:
      "Chọn button#nut-chao nhận click và p#loi-chao nhận nội dung mới. Hai tham chiếu có vai trò khác nhau.",
    step2:
      "click trên nutChao gọi doiLoiChao. Hàm chưa cần chạy khi nạp trang.",
    step3:
      "Một phép gán textContent thay văn bản của p. Không cần tạo phần tử mới hoặc dùng innerHTML.",
    practice:
      "Hoàn thiện SELECT và gắn click trước khi viết phép gán textContent.",
    challengeTitle: "Hai lời chào độc lập",
    challenge:
      "Thêm nút Chào buổi tối đổi cùng đoạn văn sang một lời chào khác.",
    challengeCriteria:
      "Hai nút thay cùng một đoạn văn và không đổi nhãn của nhau.",
    errorSymptom: "Nhãn nút đổi nhưng lời chào đứng yên.",
    errorCause: "Gán textContent lên sai tham chiếu.",
    errorDiagnose: "So sánh phần tử vừa thay trong cây DOM với p#loi-chao.",
    errorHint: "Nơi nhận click không nhất thiết là nơi nhận nội dung.",
    errorFix: "Gán loiChao.textContent, giữ nguyên nutChao.",
    question: "Phần tử nào nhận textContent mới? ",
    options: ["p#loi-chao", "button#nut-chao", "Toàn bộ document", "Mọi thẻ p"],
    answerExplanation:
      "SELECT tách nút phát sinh thao tác khỏi phần tử cần cập nhật.",
    teach:
      "Hỏi ai phát click và ai nhận thay đổi; tô hai tham chiếu bằng màu khác nhau.",
  }),
);

PROBLEMS.push(
  warmup({
    number: 2,
    slug: "doi-mau-chu",
    title: "Thay đổi màu chữ",
    description: "Đổi màu riêng tiêu đề theo yêu cầu người đọc.",
    problem:
      "Giảng viên muốn nhấn mạnh một tiêu đề trong buổi trình chiếu mà không làm các đoạn mô tả đổi màu theo.",
    outcome: "Đặt style.color cho đúng phần tử tiêu đề.",
    result: "Tiêu đề xanh #2359d8; đoạn mô tả vẫn có màu ban đầu.",
    html: '<section class="card"><h2 id="tieu-de">Khám phá DOM</h2><p id="mo-ta">Đoạn này giữ màu ban đầu.</p><button id="nut-mau" type="button">Tô xanh tiêu đề</button></section>',
    css: "#mo-ta{color:#243449}",
    elements: [
      el("tieu-de", "h2", "Đầu ra", "Chỉ tiêu đề đổi màu."),
      el("nut-mau", "button", "Kích hoạt", "Click để đổi màu chữ."),
    ],
    mappings: [
      map("#nut-mau", "click", "doiMauChu", "style.color của tiêu đề đổi."),
    ],
    concepts: ["getElementById", "style.color"],
    select:
      "const nutMau = document.getElementById('nut-mau');\nconst tieuDe = document.getElementById('tieu-de');",
    listen: "nutMau.addEventListener('click', doiMauChu);",
    handle: "function doiMauChu() {\n  tieuDe.style.color = '#2359d8';\n}",
    break: (s) =>
      s.replace(
        "tieuDe.style.color = '#2359d8';",
        "tieuDe.style.backgroundColor = '#2359d8';",
      ),
    tests: [
      test(
        "UPDATE: đổi màu chữ, không đổi màu nền",
        [click("#nut-mau")],
        [
          { selector: "#tieu-de", css: { color: "rgb(35, 89, 216)" } },
          { selector: "#mo-ta", css: { color: "rgb(36, 52, 73)" } },
        ],
      ),
    ],
    step1: "Tìm đúng h2#tieu-de; không chọn body nếu chỉ một tiêu đề cần đổi.",
    step2: "Gắn click lên nút Tô xanh, truyền doiMauChu làm callback.",
    step3:
      "style.color thay màu tiền cảnh. backgroundColor là màu nền nên không đáp ứng yêu cầu.",
    practice: "Điền thuộc tính làm thay màu chữ của tieuDe.",
    challengeTitle: "Khôi phục màu chữ",
    challenge: "Thêm nút đưa tiêu đề về màu #243449.",
    challengeCriteria: "Có thể tô xanh rồi phục hồi nhiều lần.",
    errorSymptom: "Nền tiêu đề xanh nhưng chữ không đổi.",
    errorCause: "Nhầm backgroundColor với color.",
    errorDiagnose: "Mở cây DOM hoặc kiểm tra style của đúng h2.",
    errorHint: "Tên thuộc tính màu chữ ngắn hơn màu nền.",
    errorFix: "tieuDe.style.color = '#2359d8';",
    question: "Thuộc tính nào thay màu chữ? ",
    options: ["style.color", "style.backgroundColor", "textContent", "value"],
    answerExplanation:
      "color điều khiển màu chữ; backgroundColor điều khiển nền.",
    teach:
      "Cho sinh viên dự đoán khác biệt color/backgroundColor trước khi bấm chạy.",
    related: ["p03", "p12"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 3,
    slug: "doi-mau-nen",
    title: "Thay đổi màu nền website",
    description: "Đổi nền trang bằng một thao tác click.",
    problem:
      "Người đọc muốn nền dịu hơn khi xem tài liệu. Nút đổi nền cần tác động body của trang đang chạy, không chỉ đổi nền của chính nút.",
    outcome: "Chọn document.body và đặt backgroundColor.",
    result: "Nền body có màu #edf8f1 sau click.",
    html: '<main><h2>Nền đọc tài liệu</h2><p>Nút bên dưới thay nền của toàn trang ví dụ.</p><button id="nut-nen" type="button">Dùng nền xanh dịu</button></main>',
    elements: [el("nut-nen", "button", "Kích hoạt", "Click đổi nền của body.")],
    mappings: [map("#nut-nen", "click", "doiMauNen", "Màu nền body thay đổi.")],
    concepts: ["getElementById", "document.body", "style.backgroundColor"],
    select:
      "const nutNen = document.getElementById('nut-nen');\nconst trang = document.body;",
    listen: "nutNen.addEventListener('click', doiMauNen);",
    handle:
      "function doiMauNen() {\n  trang.style.backgroundColor = '#edf8f1';\n}",
    break: (s) =>
      s.replace("trang.style.backgroundColor", "nutNen.style.backgroundColor"),
    tests: [
      test(
        "UPDATE: nền body đổi đúng",
        [click("#nut-nen")],
        [{ selector: "body", css: { backgroundColor: "rgb(237, 248, 241)" } }],
      ),
    ],
    step1:
      "Nút có ID nên dùng getElementById; trang hiện tại đã có tham chiếu document.body.",
    step2:
      "click là thời điểm người đọc chọn nền. Handler không cần một chuỗi onclick trong HTML.",
    step3:
      "Đặt backgroundColor lên trang, không lên nutNen. Chạy trong khung nào thì body thuộc tài liệu của khung đó.",
    practice: "Hoàn thiện handler để tham chiếu trang nhận style mới.",
    challengeTitle: "Hai lựa chọn nền",
    challenge: "Thêm nút Nền trắng để body về #ffffff.",
    challengeCriteria: "Mỗi lựa chọn tác động toàn body và giữ nội dung trang.",
    errorSymptom: "Chỉ nút có nền mới.",
    errorCause: "Dùng tham chiếu nút thay cho body.",
    errorDiagnose: "Quan sát phần nào đang được tô màu trong kết quả.",
    errorHint: "Nguồn sự kiện và đích cập nhật là hai đối tượng khác nhau.",
    errorFix: "Gán trang.style.backgroundColor.",
    question: "document.body trong ví dụ chỉ tới đâu? ",
    options: [
      "Body của tài liệu ví dụ đang thực thi.",
      "Body của mọi website đang mở.",
      "Một nút có tên body.",
      "Mọi phần tử cha của nút.",
    ],
    answerExplanation:
      "Mỗi tài liệu có body riêng; sandbox không cho thao tác body của ứng dụng chủ.",
    teach:
      "Đối chiếu nền trang ví dụ với khung Studio để giải thích ranh giới tài liệu.",
    related: ["p02", "p10", "p12"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 4,
    slug: "bong-den",
    title: "Bật/tắt bóng đèn",
    description:
      "Đổi trạng thái đèn và nhãn nút nhất quán qua nhiều lần click.",
    problem:
      "Một công tắc phải vừa điều khiển hình đèn vừa cho biết nó đang bật hay tắt. Người dùng bàn phím cũng cần đọc được trạng thái.",
    outcome: "Dùng classList.toggle và phản ánh trạng thái bằng aria-pressed.",
    result: "Một click bật, click tiếp tắt; nhãn và hình đèn thống nhất.",
    html: '<section class="card"><h2>Công tắc đèn bàn</h2><div id="den" role="img" aria-label="Đèn đang tắt">Đèn đang tắt</div><button id="cong-tac" type="button" aria-pressed="false">Bật đèn</button></section>',
    css: "#den{width:160px;padding:24px;border:2px solid #8a96a5;border-radius:60px;background:#e2e7ec}#den.bat{background:#ffe28b;border-color:#a8780c}",
    elements: [
      el(
        "den",
        "div",
        "Đầu ra trạng thái",
        "Hình đèn vẽ bằng CSS, không dùng ảnh mạng.",
      ),
      el(
        "cong-tac",
        "button",
        "Công tắc",
        "aria-pressed mô tả đang bật hay tắt.",
      ),
    ],
    mappings: [
      map(
        "#cong-tac",
        "click",
        "batTatDen",
        "Đổi class bat và nhãn trạng thái.",
      ),
    ],
    concepts: [
      "getElementById",
      "classList.toggle",
      "setAttribute",
      "textContent",
    ],
    language: ["const", "function", "boolean", "?:"],
    select:
      "const den = document.getElementById('den');\nconst congTac = document.getElementById('cong-tac');",
    listen: "congTac.addEventListener('click', batTatDen);",
    handle:
      "function batTatDen() {\n  const dangBat = den.classList.toggle('bat');\n  den.textContent = dangBat ? 'Đèn đang bật' : 'Đèn đang tắt';\n  den.setAttribute('aria-label', den.textContent);\n  congTac.setAttribute('aria-pressed', String(dangBat));\n  congTac.textContent = dangBat ? 'Tắt đèn' : 'Bật đèn';\n}",
    break: (s) =>
      s.replace("den.classList.toggle('bat')", "den.classList.add('bat')"),
    tests: [
      test(
        "UPDATE: click bật đèn",
        [click("#cong-tac")],
        [
          { selector: "#den.bat", count: 1, text: "Đèn đang bật" },
          { selector: "#cong-tac", attr: { "aria-pressed": "true" } },
        ],
      ),
      test(
        "UPDATE: click lần hai phải tắt",
        [click("#cong-tac")],
        [
          { selector: "#den.bat", count: 0 },
          {
            selector: "#cong-tac",
            text: "Bật đèn",
            attr: { "aria-pressed": "false" },
          },
        ],
      ),
    ],
    step1:
      "Chọn phần hiển thị đèn và công tắc riêng. CSS mô tả hình khi có class bat.",
    step2: "Mỗi click gọi batTatDen đúng một lần.",
    step3:
      "toggle trả trạng thái sau thao tác. Dùng cùng Boolean để đặt hình, chữ và aria-pressed.",
    practice: "Hoàn thiện việc đảo class trước khi viết nhãn tương ứng.",
    challengeTitle: "Báo trạng thái bằng output",
    challenge:
      "Thêm output Đang tiêu thụ điện/Không tiêu thụ điện theo công tắc.",
    challengeCriteria:
      "Mọi nhãn dùng cùng một trạng thái và đổi được cả hai chiều.",
    errorSymptom: "Đèn bật nhưng nhãn sai hoặc không tắt được.",
    errorCause: "Dùng add thay toggle và dựa vào giá trị trả không đúng.",
    errorDiagnose: "Bấm hai lần, đối chiếu class bat và aria-pressed.",
    errorHint: "add chỉ thêm; toggle mới đảo trạng thái.",
    errorFix: "const dangBat = den.classList.toggle('bat');",
    question: "Vì sao cần dùng toggle thay vì chỉ add? ",
    options: [
      "Để cùng một công tắc thêm và bỏ class theo trạng thái.",
      "Để tạo thêm một bóng đèn mỗi lần.",
      "Vì add luôn làm JavaScript lỗi cú pháp.",
      "Vì toggle tự lưu vào máy chủ.",
    ],
    answerExplanation:
      "Đảo bật/tắt đòi hỏi cả hai chiều, không chỉ thêm class.",
    teach:
      "Yêu cầu sinh viên thử ít nhất hai click; một click chưa đủ kiểm chứng toggle.",
    foundations: ["f-operators", "f-functions"],
    related: ["p05", "p12"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 5,
    slug: "an-hien-van-ban",
    title: "Ẩn/hiện đoạn văn bản",
    description: "Đóng hoặc mở phần hướng dẫn bằng nút có trạng thái tiếp cận.",
    problem:
      "Trang bài tập có hướng dẫn dài. Người đọc muốn thu gọn mà không xóa nội dung và cần mở lại được.",
    outcome: "Dùng hidden để điều khiển hiển thị, không xóa nội dung.",
    result:
      "Ẩn và hiện cùng một đoạn; aria-expanded khớp trạng thái nhìn thấy.",
    html: '<section class="card"><h2>Hướng dẫn thực hành</h2><button id="nut-huong-dan" type="button" aria-controls="huong-dan" aria-expanded="true">Ẩn hướng dẫn</button><p id="huong-dan">Đọc yêu cầu, thử ví dụ, sửa mã rồi kiểm tra hành vi.</p></section>',
    elements: [
      el(
        "huong-dan",
        "p",
        "Nội dung có thể thu gọn",
        "Vẫn tồn tại trong DOM khi hidden.",
      ),
      el(
        "nut-huong-dan",
        "button",
        "Điều khiển",
        "Mô tả quan hệ bằng aria-controls.",
      ),
    ],
    mappings: [
      map(
        "#nut-huong-dan",
        "click",
        "doiHuongDan",
        "Đảo hidden, nhãn và aria-expanded.",
      ),
    ],
    concepts: ["getElementById", "hidden", "setAttribute"],
    select:
      "const nut = document.getElementById('nut-huong-dan');\nconst huongDan = document.getElementById('huong-dan');",
    listen: "nut.addEventListener('click', doiHuongDan);",
    handle:
      "function doiHuongDan() {\n  huongDan.hidden = !huongDan.hidden;\n  nut.setAttribute('aria-expanded', String(!huongDan.hidden));\n  nut.textContent = huongDan.hidden ? 'Hiện hướng dẫn' : 'Ẩn hướng dẫn';\n}",
    break: (s) =>
      s.replace(
        "huongDan.hidden = !huongDan.hidden;",
        "huongDan.hidden = true;",
      ),
    tests: [
      test(
        "UPDATE: thu gọn đoạn hướng dẫn",
        [click("#nut-huong-dan")],
        [
          { selector: "#huong-dan", visible: false },
          { selector: "#nut-huong-dan", attr: { "aria-expanded": "false" } },
        ],
      ),
      test(
        "UPDATE: mở lại không mất nội dung",
        [click("#nut-huong-dan")],
        [
          {
            selector: "#huong-dan",
            visible: true,
            text: "Đọc yêu cầu, thử ví dụ, sửa mã rồi kiểm tra hành vi.",
          },
          { selector: "#nut-huong-dan", attr: { "aria-expanded": "true" } },
        ],
      ),
    ],
    step1:
      "Đoạn hướng dẫn có ID được aria-controls tham chiếu. SELECT không cần tạo đoạn mới.",
    step2:
      "Click chuyển yêu cầu mở/đóng, không dùng sự kiện hover để giữ khả năng thao tác bàn phím.",
    step3:
      "hidden là Boolean; expanded là chuỗi thuộc tính mô tả trạng thái ngược lại.",
    practice: "Viết phép đảo hidden và thử click cả hai chiều.",
    challengeTitle: "Mở bằng một nút riêng",
    challenge:
      "Thêm nút Mở tất cả luôn đặt hidden=false dù trạng thái trước đó là gì.",
    challengeCriteria: "Mở lặp lại không nhân bản hoặc làm mất nội dung.",
    errorSymptom: "Đóng được nhưng không mở lại.",
    errorCause: "Gán hidden=true cố định.",
    errorDiagnose: "Bấm lần hai và xem thuộc tính hidden còn giữ hay đổi.",
    errorHint: "Cần phủ định trạng thái hiện tại.",
    errorFix: "huongDan.hidden = !huongDan.hidden;",
    question: "Ẩn bằng hidden có xóa đối tượng DOM không? ",
    options: [
      "Không, phần tử vẫn tồn tại và có thể hiện lại.",
      "Có, giống remove().",
      "Có, nhưng tự tạo lại khi click.",
      "Chỉ xóa nội dung textContent.",
    ],
    answerExplanation:
      "Ẩn/hiện là trạng thái trình bày, không phải đầy đủ DELETE dữ liệu.",
    teach: "Giữ Cây DOM mở để phân biệt hidden với remove.",
    foundations: ["f-operators"],
    related: ["p04", "p32"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 6,
    slug: "co-chu",
    title: "Tăng/giảm kích thước chữ",
    description: "Điều chỉnh cỡ chữ trong khoảng dễ đọc từ 12px đến 32px.",
    problem:
      "Người đọc muốn tăng cỡ chữ nhưng không được làm đoạn văn quá nhỏ hoặc lớn vô hạn. Hai nút cùng cập nhật một cỡ chữ hiện tại.",
    outcome: "Dùng một biến số và giới hạn min/max trước khi cập nhật style.",
    result: "Cỡ chữ tăng/giảm 2px; luôn nằm trong 12–32px.",
    html: '<section class="card"><h2>Tùy chỉnh cỡ chữ</h2><div><button id="nut-giam" type="button">Giảm chữ</button><button id="nut-tang" type="button">Tăng chữ</button></div><p id="van-ban">JavaScript thay đổi giao diện theo nhu cầu người đọc.</p><output id="co-chu">16px</output></section>',
    css: "#van-ban{font-size:16px}",
    elements: [
      el("van-ban", "p", "Đầu ra", "Đoạn nhận fontSize."),
      el("nut-tang", "button", "Tăng", "Tăng 2px không vượt 32."),
      el("nut-giam", "button", "Giảm", "Giảm 2px không dưới 12."),
      el("co-chu", "output", "Phản hồi", "Hiển thị số px thực đang dùng."),
    ],
    mappings: [
      map("#nut-tang", "click", "tangChu", "Tăng cỡ chữ."),
      map("#nut-giam", "click", "giamChu", "Giảm cỡ chữ."),
    ],
    concepts: ["getElementById", "style.fontSize", "textContent"],
    language: ["let", "function", "number", "Math.min", "Math.max"],
    select:
      "const vanBan = document.getElementById('van-ban');\nconst nhanCo = document.getElementById('co-chu');\nconst nutTang = document.getElementById('nut-tang');\nconst nutGiam = document.getElementById('nut-giam');\nlet coChu = 16;",
    listen:
      "nutTang.addEventListener('click', tangChu);\nnutGiam.addEventListener('click', giamChu);",
    handle:
      "function tangChu() { coChu = Math.min(32, coChu + 2); hienCoChu(); }\nfunction giamChu() { coChu = Math.max(12, coChu - 2); hienCoChu(); }\nfunction hienCoChu() {\n  vanBan.style.fontSize = coChu + 'px';\n  nhanCo.textContent = coChu + 'px';\n}",
    break: (s) => s.replace("Math.max(12, coChu - 2)", "coChu - 2"),
    tests: [
      test(
        "UPDATE: tăng cỡ chữ theo số",
        [click("#nut-tang")],
        [
          { selector: "#van-ban", css: { fontSize: "18px" } },
          { selector: "#co-chu", text: "18px" },
        ],
      ),
      test(
        "Validation: giảm chạm đáy12px không vượt",
        [
          click("#nut-giam"),
          click("#nut-giam"),
          click("#nut-giam"),
          click("#nut-giam"),
        ],
        [
          { selector: "#van-ban", css: { fontSize: "12px" } },
          { selector: "#co-chu", text: "12px" },
        ],
        "validation",
      ),
      test(
        "Validation: tăng chạm trần32px",
        [
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
          click("#nut-tang"),
        ],
        [{ selector: "#van-ban", css: { fontSize: "32px" } }],
        "validation",
      ),
    ],
    step1:
      "Chọn hai nút, đoạn văn và output; coChu bắt đầu16 là dữ liệu, không đọc ngược CSS để suy ra mỗi lần.",
    step2:
      "Hai listener dùng hai handler; chúng cùng gọi hienCoChu để đồng bộ chữ và nhãn.",
    step3: "Math.min giới hạn trần, Math.max giới hạn đáy; nối px khi gán CSS.",
    practice: "Hoàn thiện hai hàm đổi coChu trước khi cập nhật giao diện.",
    challengeTitle: "Đặt lại cỡ chuẩn",
    challenge: "Thêm nút đặt coChu về16 và đồng bộ output ngay.",
    challengeCriteria:
      "Sau tăng hoặc giảm nhiều lần, đặt lại luôn hiển thị16px.",
    errorSymptom: "Giảm nhiều lần khiến chữ quá nhỏ.",
    errorCause: "Không giới hạn cỡ chữ trước khi render.",
    errorDiagnose: "Bấm Giảm đến và qua12, quan sát output.",
    errorHint: "Chọn số lớn hơn giữa12 và cỡ mới.",
    errorFix: "Math.max(12, coChu - 2)",
    question: "Vì sao phải nối px khi gán fontSize? ",
    options: [
      "Giá trị độ dài CSS cần đơn vị phù hợp.",
      "Mọi số JavaScript đều phải có px.",
      "px biến chuỗi thành số.",
      "Để tạo phần tử mới.",
    ],
    answerExplanation:
      "coChu là số JavaScript; thuộc tính CSS nhận một chuỗi độ dài như18px.",
    teach: "Cho thử ranh giới12và32, không chỉ một click ở giữa khoảng.",
    foundations: ["f-numbers", "f-functions"],
    related: ["p08", "p12"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 7,
    slug: "hien-thi-ten",
    title: "Hiển thị tên người dùng",
    description: "Đọc tên đã nhập, loại khoảng trắng thừa và từ chối tên rỗng.",
    problem:
      "Một biểu mẫu chào tên cần hiển thị tên thực, không tạo lời chào chỉ gồm khoảng trắng hoặc chữ undefined.",
    outcome: "Đọc value của input, dùng trim và cập nhật lời chào.",
    result:
      "Tên hợp lệ xuất hiện trong lời chào; rỗng không ghi đè lời chào cũ.",
    html: '<section class="card"><h2>Chào theo tên</h2><label for="ten">Tên của bạn</label><input id="ten"><button id="nut-ten" type="button">Hiển thị tên</button><p id="loi-chao">Chưa có tên.</p><p id="bao-loi" role="status"></p></section>',
    elements: [
      el("ten", "input", "Đầu vào", "Đọc value, không đọc textContent."),
      el("nut-ten", "button", "Kích hoạt", "Yêu cầu hiển thị tên."),
      el("loi-chao", "p", "Đầu ra", "Giữ lời chào hợp lệ mới nhất."),
      el("bao-loi", "p", "Kiểm tra dữ liệu", "Nêu lý do từ chối."),
    ],
    mappings: [
      map("#nut-ten", "click", "hienThiTen", "Đọc tên và cập nhật lời chào."),
    ],
    concepts: ["getElementById", "value", "textContent"],
    language: ["const", "function", "if", "trim"],
    operation: "READ",
    select:
      "const oTen = document.getElementById('ten');\nconst nutTen = document.getElementById('nut-ten');\nconst loiChao = document.getElementById('loi-chao');\nconst baoLoi = document.getElementById('bao-loi');",
    listen: "nutTen.addEventListener('click', hienThiTen);",
    handle:
      "function hienThiTen() {\n  const ten = oTen.value.trim();\n  if (ten === '') { baoLoi.textContent = 'Hãy nhập tên.'; return; }\n  loiChao.textContent = 'Chào ' + ten + '!';\n  baoLoi.textContent = '';\n}",
    break: (s) => s.replace("oTen.value.trim()", "oTen.textContent.trim()"),
    tests: [
      test(
        "READ: đọc value và bỏ khoảng trắng",
        [input("#ten", "  Linh  "), click("#nut-ten")],
        [{ selector: "#loi-chao", text: "Chào Linh!" }],
      ),
      test(
        "Validation: tên trắng không ghi đè",
        [input("#ten", "   "), click("#nut-ten")],
        [
          { selector: "#loi-chao", text: "Chào Linh!" },
          { selector: "#bao-loi", text: "Hãy nhập tên." },
        ],
        "validation",
      ),
    ],
    step1:
      "input#ten giữ value do người dùng gõ; p#loi-chao nhận textContent mới.",
    step2:
      "Chỉ lúc click nút Hiển thị tên mới đọc dữ liệu; chưa học cập nhật từng phím.",
    step3:
      "trim trả một chuỗi mới; nếu rỗng thì return trước khi thay lời chào.",
    practice: "Đọc value thay vì textContent, rồi bổ sung nhánh từ chối rỗng.",
    challengeTitle: "Giới hạn tên hiển thị",
    challenge: "Từ chối tên dài hơn40ký tự sau trim và nêu thông báo riêng.",
    challengeCriteria: "Tên cũ vẫn giữ nếu tên mới không hợp lệ.",
    errorSymptom: "Nhập tên mà luôn báo rỗng.",
    errorCause: "Đọc textContent của input thay vì value.",
    errorDiagnose: "Log hai thuộc tính sau khi gõ để thấy nơi giữ dữ liệu.",
    errorHint: "Input giữ dữ liệu hiện tại ở value.",
    errorFix: "const ten = oTen.value.trim();",
    question: "Thuộc tính nào chứa chữ người dùng đang gõ vào input? ",
    options: ["value", "textContent", "innerHTML", "className"],
    answerExplanation:
      "Input không giữ dữ liệu nhập dưới dạng nút văn bản con.",
    teach: "So sánh input.value với một p.textContent trong cây DOM.",
    foundations: ["f-strings", "f-conditionals"],
    related: ["p09", "p14"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 8,
    slug: "dem-click",
    title: "Đếm số lần nhấn nút",
    description: "Mỗi click tăng bộ đếm một lần và có thể đặt lại từ đầu.",
    problem:
      "Một hoạt động luyện tập cần đếm lượt đã thử. Số lượt phải tăng tích lũy, không luôn quay về1 khi handler chạy.",
    outcome: "Giữ bộ đếm bằng let ngoài handler và render khi thay đổi.",
    result: "Hai click thành2; Đặt lại trả về0 và lượt sau bắt đầu1.",
    html: '<section class="card"><h2>Bộ đếm lượt thử</h2><output id="so-luot">0</output><button id="nut-dem" type="button">Thêm một lượt</button><button id="nut-dat-lai" type="button">Đặt lại</button></section>',
    elements: [
      el("so-luot", "output", "Đầu ra", "Số lần click đã ghi nhận."),
      el("nut-dem", "button", "Tăng", "Ghi thêm một lượt."),
      el(
        "nut-dat-lai",
        "button",
        "Khởi tạo lại",
        "Đặt cả dữ liệu và giao diện về0.",
      ),
    ],
    mappings: [
      map("#nut-dem", "click", "demLuot", "Tăng biến rồi render."),
      map("#nut-dat-lai", "click", "datLai", "Đặt biến về0 rồi render."),
    ],
    concepts: ["getElementById", "textContent"],
    language: ["let", "function", "number"],
    select:
      "const nhanLuot = document.getElementById('so-luot');\nconst nutDem = document.getElementById('nut-dem');\nconst nutDatLai = document.getElementById('nut-dat-lai');\nlet soLuot = 0;",
    listen:
      "nutDem.addEventListener('click', demLuot);\nnutDatLai.addEventListener('click', datLai);",
    handle:
      "function demLuot() { soLuot = soLuot + 1; nhanLuot.textContent = soLuot; }\nfunction datLai() { soLuot = 0; nhanLuot.textContent = soLuot; }",
    break: (s) => s.replace("soLuot = soLuot + 1", "soLuot = 1"),
    tests: [
      test(
        "UPDATE: mỗi click tăng đúng một",
        [click("#nut-dem"), click("#nut-dem")],
        [{ selector: "#so-luot", text: "2" }],
      ),
      test(
        "UPDATE: đặt lại cả dữ liệu và giao diện",
        [click("#nut-dat-lai"), click("#nut-dem")],
        [{ selector: "#so-luot", text: "1" }],
      ),
    ],
    step1:
      "Số lượt là dữ liệu cần dùng chung giữa các lần gọi nên khai báo let soLuot bên ngoài handler.",
    step2:
      "Hai nút có hai handler rõ tên; không gắn listener mới bên trong mỗi click.",
    step3:
      "Tăng dữ liệu trước rồi gán textContent; đặt lại cũng sửa dữ liệu chứ không chỉ sửa nhãn.",
    practice: "Viết phép cộng vào soLuot và giữ biến ngoài hàm demLuot.",
    challengeTitle: "Đếm mục tiêu",
    challenge:
      "Thêm nhãn Đã đủ5lượt khi bộ đếm đạt5trở lên và khôi phục nhãn sau Đặt lại.",
    challengeCriteria: "Nhãn và số đếm không lệch nhau.",
    errorSymptom: "Bấm nhiều lần vẫn chỉ hiện1.",
    errorCause: "Gán hằng1 thay vì cộng vào trạng thái hiện tại.",
    errorDiagnose: "Quan sát giá trị biến trước/sau hai lần click.",
    errorHint: "Giá trị mới dựa trên soLuot cũ.",
    errorFix: "soLuot = soLuot + 1;",
    question: "Vì sao không khai báo soLuot=0 bên trong mỗi click? ",
    options: [
      "Vì mỗi lần gọi sẽ lại khởi tạo từ0.",
      "Vì let không dùng được trong hàm.",
      "Vì input tự đếm click.",
      "Vì biến ngoài luôn là chuỗi.",
    ],
    answerExplanation:
      "Trạng thái dùng xuyên các lần click cần sống trong phạm vi bao quanh handler.",
    teach:
      "Cho người học dự đoán biến trong/ngoài handler trước khi thử hai click.",
    foundations: ["f-numbers", "f-scope"],
    related: ["p06", "p21"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 9,
    slug: "xem-truoc-truc-tiep",
    title: "Hiển thị nội dung đang nhập",
    description: "Cập nhật bản xem trước và số ký tự ngay khi input thay đổi.",
    problem:
      "Khi soạn lời nhắn, người dùng muốn biết câu sẽ hiện thế nào và hiện đã dài bao nhiêu mà không bấm một nút sau mỗi ký tự.",
    outcome:
      "Dùng sự kiện input để phản hồi khi đang gõ và textContent để giữ văn bản an toàn.",
    result: "Bản xem trước bằng chính dữ liệu nhập, kể cả ký hiệu HTML.",
    html: '<section class="card"><h2>Xem trước lời nhắn</h2><label for="loi-nhan">Nội dung</label><input id="loi-nhan"><p id="xem-truoc"></p><output id="so-ky-tu">0 ký tự</output></section>',
    elements: [
      el(
        "loi-nhan",
        "input",
        "Nguồn input",
        "Giá trị hiện tại được đọc mỗi lần nhập.",
      ),
      el(
        "xem-truoc",
        "p",
        "Bản xem trước",
        "Hiện văn bản nguyên nghĩa, không diễn giải HTML.",
      ),
      el(
        "so-ky-tu",
        "output",
        "Thống kê",
        "Số đơn vị ký tự length của chuỗi trong ví dụ.",
      ),
    ],
    mappings: [
      map("#loi-nhan", "input", "xemTruoc", "Cập nhật nội dung và độ dài."),
    ],
    concepts: ["getElementById", "value", "textContent"],
    language: ["const", "function", "string.length"],
    select:
      "const oLoiNhan = document.getElementById('loi-nhan');\nconst banXemTruoc = document.getElementById('xem-truoc');\nconst nhanSo = document.getElementById('so-ky-tu');",
    listen: "oLoiNhan.addEventListener('input', xemTruoc);",
    handle:
      "function xemTruoc() {\n  const noiDung = oLoiNhan.value;\n  banXemTruoc.textContent = noiDung;\n  nhanSo.textContent = noiDung.length + ' ký tự';\n}",
    break: (s) =>
      s.replace("addEventListener('input'", "addEventListener('change'"),
    tests: [
      test(
        "READ/UPDATE: gõ phản hồi ngay",
        [input("#loi-nhan", "Xin chào")],
        [
          { selector: "#xem-truoc", text: "Xin chào" },
          { selector: "#so-ky-tu", text: "8 ký tự" },
        ],
      ),
      test(
        "An toàn văn bản: thẻ không được diễn giải",
        [input("#loi-nhan", "<b>An</b>")],
        [
          { selector: "#xem-truoc", text: "<b>An</b>" },
          { selector: "#xem-truoc b", count: 0 },
        ],
        "validation",
      ),
      test(
        "UPDATE: xóa đầu vào xóa bản xem trước",
        [input("#loi-nhan", "")],
        [
          { selector: "#xem-truoc", text: "" },
          { selector: "#so-ky-tu", text: "0 ký tự" },
        ],
      ),
    ],
    step1: "Tách input nguồn khỏi p hiển thị và output thống kê.",
    step2:
      "input phù hợp mỗi thay đổi khi gõ; change có thời điểm chốt khác tùy điều khiển.",
    step3:
      "Đọc value mới nhất trong handler, dùng textContent. length minh họa độ dài chuỗi JavaScript, không cam kết đếm mọi cụm emoji như một ký tự.",
    practice: "Gắn input đúng tên và cập nhật hai vùng từ một giá trị noiDung.",
    challengeTitle: "Giới hạn nội dung",
    challenge:
      "Đổi màu thống kê khi vượt80ký tự nhưng vẫn giữ nguyên bản xem trước.",
    challengeCriteria: "Không xóa hoặc thực thi nội dung người dùng nhập.",
    errorSymptom: "Gõ nhưng chỉ thấy kết quả sau khi rời ô.",
    errorCause: "Đăng ký change thay cho input.",
    errorDiagnose: "Quan sát Event Log trong lúc đang gõ, chưa blur.",
    errorHint: "Bài này cần phản hồi mỗi lần thay giá trị.",
    errorFix: "oLoiNhan.addEventListener('input', xemTruoc);",
    question: "Vì sao dùng textContent cho bản xem trước? ",
    options: [
      "Để hiển thị chuỗi như văn bản, không diễn giải thẻ HTML.",
      "Để mã HTML người dùng luôn được thực thi.",
      "Để biến input thành một button.",
      "Để lưu nội dung vào máy chủ.",
    ],
    answerExplanation:
      "Dữ liệu lời nhắn là văn bản; innerHTML có hợp đồng khác và có thể tạo phần tử từ chuỗi.",
    teach: "Cho nhập <b>An</b> và đối chiếu cây DOM, không chỉ nhìn giao diện.",
    foundations: ["f-strings", "f-functions"],
    related: ["p07", "p13", "p31"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 10,
    slug: "bang-mau-nen",
    title: "Chọn màu nền từ bảng màu",
    description: "Đọc lựa chọn màu từ select rồi áp dụng lên vùng xem trước.",
    problem:
      "Một công cụ làm thiệp cần cho chọn trong bảng màu được hỗ trợ. Dữ liệu lựa chọn nằm ở select.value, không nằm trong tên thẻ.",
    outcome: "Lắng nghe change và đọc value của select.",
    result: "Đổi lựa chọn áp dụng đúng màu cho vùng mẫu và nhãn mã màu.",
    html: '<section class="card"><h2>Bảng màu</h2><label for="bang-mau">Màu nền thiệp</label><select id="bang-mau"><option value="#ffffff">Trắng</option><option value="#d9f5e7">Xanh dịu</option><option value="#fff0be">Vàng dịu</option></select><div id="mau-thiep">Thiệp mẫu</div><output id="ma-mau">#ffffff</output></section>',
    css: "#mau-thiep{padding:30px;background:#ffffff;border:1px solid #adbdce}",
    elements: [
      el(
        "bang-mau",
        "select",
        "Nguồn dữ liệu",
        "Các option cung cấp giá trị màu hợp lệ.",
      ),
      el("mau-thiep", "div", "Đầu ra", "Vùng áp dụng màu."),
      el("ma-mau", "output", "Nhãn", "Hiện mã màu được chọn."),
    ],
    mappings: [
      map(
        "#bang-mau",
        "change",
        "chonMauNen",
        "Đọc value và thay màu vùng mẫu.",
      ),
    ],
    concepts: ["getElementById", "value", "style.backgroundColor"],
    select:
      "const bangMau = document.getElementById('bang-mau');\nconst mauThiep = document.getElementById('mau-thiep');\nconst maMau = document.getElementById('ma-mau');",
    listen: "bangMau.addEventListener('change', chonMauNen);",
    handle:
      "function chonMauNen() {\n  mauThiep.style.backgroundColor = bangMau.value;\n  maMau.textContent = bangMau.value;\n}",
    break: (s) =>
      s.replace(
        "mauThiep.style.backgroundColor = bangMau.value;",
        "mauThiep.style.color = bangMau.value;",
      ),
    tests: [
      test(
        "UPDATE: chọn xanh dịu",
        [change("#bang-mau", "#d9f5e7")],
        [
          {
            selector: "#mau-thiep",
            css: { backgroundColor: "rgb(217, 245, 231)" },
          },
          { selector: "#ma-mau", text: "#d9f5e7" },
        ],
      ),
      test(
        "UPDATE: đổi tiếp sang vàng",
        [change("#bang-mau", "#fff0be")],
        [
          {
            selector: "#mau-thiep",
            css: { backgroundColor: "rgb(255, 240, 190)" },
          },
          { selector: "#ma-mau", text: "#fff0be" },
        ],
      ),
    ],
    step1:
      "Select giữ màu đang chọn, div nhận màu và output hiển thị mã để đối chiếu.",
    step2:
      "change phát khi chọn một phương án; không cần listener riêng cho từng option.",
    step3:
      "Handler đọc value mới, đặt backgroundColor rồi cập nhật mã màu cùng lần.",
    practice:
      "Đọc bangMau.value trong handler thay vì lưu cố định màu đầu tiên.",
    challengeTitle: "Chọn màu chữ riêng",
    challenge: "Thêm select màu chữ nhưng không thay màu nền đang chọn.",
    challengeCriteria: "Hai lựa chọn độc lập và phản ánh đúng vùng cần đổi.",
    errorSymptom: "Chữ đổi màu thay vì nền.",
    errorCause: "Dùng style.color trong bài chọn nền.",
    errorDiagnose: "Quan sát vùng mẫu và thuộc tính style sau change.",
    errorHint: "Màu nền là backgroundColor.",
    errorFix: "mauThiep.style.backgroundColor = bangMau.value;",
    question: "Một listener trên select có thể xử lý nhiều option vì sao? ",
    options: [
      "Handler đọc value đang chọn ở mỗi lần change.",
      "Mọi option tự gọi cùng tên hàm.",
      "select luôn trả option đầu tiên.",
      "value là một hàm chạy định kỳ.",
    ],
    answerExplanation:
      "Listener được gắn một lần lên điều khiển, dữ liệu thay đổi được đọc khi sự kiện xảy ra.",
    teach:
      "Chọn hai màu liên tiếp để phát hiện mã hardcode chỉ hỗ trợ một lựa chọn.",
    related: ["p03", "p20"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 11,
    slug: "hien-an-mat-khau",
    title: "Hiện/ẩn mật khẩu",
    description:
      "Chuyển type của ô mật khẩu, giữ dữ liệu và nhãn thao tác đúng trạng thái.",
    problem:
      "Người dùng cần tự kiểm tra mình gõ đúng mật khẩu rồi che lại. Đổi chế độ nhìn không được xóa dữ liệu hoặc gửi dữ liệu đi đâu.",
    outcome: "Dùng thuộc tính type và phản ánh trạng thái bằng aria-pressed.",
    result:
      "Một click hiện văn bản, click nữa che lại, giá trị không thay đổi.",
    html: '<section class="card"><h2>Kiểm tra ô mật khẩu</h2><label for="mat-khau">Mật khẩu minh họa</label><input id="mat-khau" type="password" value="HocDOM2026!" autocomplete="off"><button id="nut-hien" type="button" aria-pressed="false" aria-controls="mat-khau">Hiện mật khẩu</button><p>Chỉ dùng dữ liệu giả trong bài thực hành.</p></section>',
    elements: [
      el(
        "mat-khau",
        "input",
        "Dữ liệu minh họa",
        "Giá trị giả không được gửi mạng.",
      ),
      el("nut-hien", "button", "Chuyển hiển thị", "Không phải nút submit."),
    ],
    mappings: [
      map(
        "#nut-hien",
        "click",
        "doiCheDoMatKhau",
        "Đổi password/text và nhãn.",
      ),
    ],
    concepts: ["getElementById", "type", "setAttribute"],
    language: ["const", "function", "boolean", "?:"],
    select:
      "const oMatKhau = document.getElementById('mat-khau');\nconst nutHien = document.getElementById('nut-hien');",
    listen: "nutHien.addEventListener('click', doiCheDoMatKhau);",
    handle:
      "function doiCheDoMatKhau() {\n  const seHien = oMatKhau.type === 'password';\n  oMatKhau.type = seHien ? 'text' : 'password';\n  nutHien.textContent = seHien ? 'Ẩn mật khẩu' : 'Hiện mật khẩu';\n  nutHien.setAttribute('aria-pressed', String(seHien));\n}",
    break: (s) =>
      s.replace(
        "oMatKhau.type = seHien ? 'text' : 'password';",
        "oMatKhau.type = 'text';",
      ),
    tests: [
      test(
        "UPDATE: hiện dữ liệu nhưng không xóa",
        [click("#nut-hien")],
        [
          {
            selector: "#mat-khau",
            attr: { type: "text" },
            value: "HocDOM2026!",
          },
          { selector: "#nut-hien", attr: { "aria-pressed": "true" } },
        ],
      ),
      test(
        "UPDATE: che lại và giữ giá trị",
        [click("#nut-hien")],
        [
          {
            selector: "#mat-khau",
            attr: { type: "password" },
            value: "HocDOM2026!",
          },
          {
            selector: "#nut-hien",
            text: "Hiện mật khẩu",
            attr: { "aria-pressed": "false" },
          },
        ],
      ),
    ],
    step1: "Chọn input và nút chuyển; không cần đọc mật khẩu để đổi type.",
    step2:
      "Nút type=button tránh gửi biểu mẫu ngoài ý muốn; click gọi handler có tên.",
    step3:
      "Dựa trên type hiện tại để tính seHien. Cập nhật type, nhãn và pressed cùng trạng thái.",
    practice: "Đảo cả hai chiều password/text, không gán cố định text.",
    challengeTitle: "Tự che khi rời ô",
    challenge: "Thêm nút Che ngay luôn đặt type=password và đồng bộ nhãn.",
    challengeCriteria: "Không thay value và không log dữ liệu mật khẩu.",
    errorSymptom: "Hiện được nhưng không che lại.",
    errorCause: "Gán type=text cố định.",
    errorDiagnose: "Bấm hai lần và xem type trong cây DOM.",
    errorHint: "Nhánh phụ thuộc type trước khi đổi.",
    errorFix: "oMatKhau.type = seHien ? 'text' : 'password';",
    question:
      "Thay type=password thành text có mã hóa hoặc giải mã dữ liệu không? ",
    options: [
      "Không; chỉ thay cách hiển thị của điều khiển.",
      "Có; JavaScript vừa giải mã mật khẩu.",
      "Có; dữ liệu được gửi tới máy chủ.",
      "Có; input tự tạo token đăng nhập.",
    ],
    answerExplanation:
      "Che ký tự là đặc điểm giao diện, không phải một cơ chế mã hóa hay xác thực.",
    teach:
      "Nhấn mạnh đây là dữ liệu giả và không dùng Console để phơi mật khẩu thật.",
    foundations: ["f-conditionals"],
    related: ["p05", "p14"],
  }),
);

PROBLEMS.push(
  warmup({
    number: 12,
    slug: "sang-toi",
    title: "Chuyển giao diện sáng/tối",
    description:
      "Một class trên body điều khiển nhiều vùng trình bày theo cùng chủ đề.",
    problem:
      "Người đọc muốn đổi chủ đề mà không phải sửa màu từng thành phần bằng JavaScript. CSS định nghĩa hai trạng thái, JS chỉ chọn trạng thái.",
    outcome: "Đảo một class chủ đề và giữ nhãn/aria-pressed nhất quán.",
    result: "Body nhận hoặc bỏ class toi; chữ và nền chuyển cùng nhau.",
    html: '<main class="card"><h2>Không gian đọc</h2><p>JS giữ trạng thái. CSS quyết định cách trình bày.</p><button id="nut-giao-dien" type="button" aria-pressed="false">Dùng giao diện tối</button></main>',
    css: "body.toi{background:#182633;color:#eef4fa}body.toi .card{background:#233747;color:#eef4fa}",
    elements: [
      el(
        "nut-giao-dien",
        "button",
        "Chuyển chủ đề",
        "Nhãn cho biết thao tác tiếp theo.",
      ),
    ],
    mappings: [
      map("#nut-giao-dien", "click", "doiGiaoDien", "Đổi class toi trên body."),
    ],
    concepts: [
      "getElementById",
      "document.body",
      "classList.toggle",
      "setAttribute",
    ],
    select:
      "const nutGiaoDien = document.getElementById('nut-giao-dien');\nconst trang = document.body;",
    listen: "nutGiaoDien.addEventListener('click', doiGiaoDien);",
    handle:
      "function doiGiaoDien() {\n  const dangToi = trang.classList.toggle('toi');\n  nutGiaoDien.setAttribute('aria-pressed', String(dangToi));\n  nutGiaoDien.textContent = dangToi ? 'Dùng giao diện sáng' : 'Dùng giao diện tối';\n}",
    break: (s) =>
      s.replace("trang.classList.toggle('toi')", "trang.classList.add('toi')"),
    tests: [
      test(
        "UPDATE: bật chủ đề tối",
        [click("#nut-giao-dien")],
        [
          { selector: "body.toi", count: 1 },
          {
            selector: "#nut-giao-dien",
            attr: { "aria-pressed": "true" },
            text: "Dùng giao diện sáng",
          },
        ],
      ),
      test(
        "UPDATE: chuyển về sáng",
        [click("#nut-giao-dien")],
        [
          { selector: "body.toi", count: 0 },
          {
            selector: "#nut-giao-dien",
            attr: { "aria-pressed": "false" },
            text: "Dùng giao diện tối",
          },
        ],
      ),
    ],
    step1: "Body là đích của trạng thái chủ đề; nút là điểm nhận tương tác.",
    step2: "Gắn một listener click thay vì viết onclick trong HTML.",
    step3:
      "toggle chọn trạng thái; CSS selector body.toi áp dụng nhiều thay đổi đồng bộ.",
    practice: "Hoàn thiện classList.toggle và nhãn tương ứng.",
    challengeTitle: "Tách kiểu chữ khỏi chủ đề",
    challenge:
      "Thêm tùy chọn chữ lớn bằng một class khác, giữ lựa chọn ấy khi đổi sáng/tối.",
    challengeCriteria:
      "Không ghi đè toàn bộ className làm mất các class độc lập.",
    errorSymptom: "Không chuyển về sáng và nhãn không khớp.",
    errorCause: "Dùng add thay toggle.",
    errorDiagnose: "Quan sát class trên body sau hai click.",
    errorHint: "Tách thay đổi trạng thái khỏi việc chọn màu CSS.",
    errorFix: "const dangToi = trang.classList.toggle('toi');",
    question: "Vì sao thay một class lại đổi được nhiều vùng? ",
    options: [
      "Các CSS selector dùng class đó để áp dụng quy tắc theo trạng thái.",
      "classList tự tạo toàn bộ CSS.",
      "Mỗi class luôn có sẵn chế độ tối.",
      "JavaScript tự sửa mọi thuộc tính style.",
    ],
    answerExplanation:
      "Class là tín hiệu trạng thái; CSS đã viết mới quyết định hình thức cụ thể.",
    teach: "Chỉ ra ranh giới trách nhiệm của HTML, CSS và JS trong ba tệp.",
    foundations: ["f-operators", "f-functions"],
    related: ["p04", "p10"],
  }),
);

function singleEntity(c) {
  const entityId = "ban-ghi";
  const inputs = c.fields
    .map(
      (f) =>
        `  <label for="${f.id}">${f.label}</label>\n  ${f.html || '<input id="' + f.id + '" type="' + (f.type || "text") + '">'}`,
    )
    .join("\n");
  const html = `<section class="card" aria-labelledby="ten-bai"><h2 id="ten-bai">${c.title}</h2>\n${inputs}\n  <div class="button-row"><button id="tao" type="button">Tạo</button><button id="doc" type="button">Đọc</button><button id="sua" type="button">Sửa</button><button id="xoa" type="button">Xóa</button>${c.extraButton || ""}</div>\n  <p id="bao" role="status">Chưa có dữ liệu.</p>\n  <section id="ket-qua" aria-label="Đối tượng đang quản lý"></section>\n  <p id="ban-doc">Chưa đọc.</p>\n</section>`;
  const selections = c.fields
    .map(
      (f) =>
        "const " + f.variable + " = document.getElementById('" + f.id + "');",
    )
    .join("\n");
  const renderLines = c.fields
    .map(
      (f) =>
        "  document.getElementById('gia-tri-" +
        f.id +
        "').textContent = '" +
        f.label +
        ": ' + " +
        (f.read || f.variable + ".value.trim()") +
        ";",
    )
    .join("\n");
  const source = `// Bài toán: ${c.description}
// STEP 1: SELECT — Ô nhập, nút và vùng của một đối tượng
${selections}
const khuVuc = document.getElementById('ket-qua');
const banDoc = document.getElementById('ban-doc');
const bao = document.getElementById('bao');
${c.extraSelect || ""}
// STEP 2: LISTEN — Mỗi nút truyền một hàm xử lý có tên
document.getElementById('tao').addEventListener('click', tao${c.fn});
document.getElementById('doc').addEventListener('click', doc${c.fn});
document.getElementById('sua').addEventListener('click', sua${c.fn});
document.getElementById('xoa').addEventListener('click', xoa${c.fn});
${c.extraListen || ""}
// STEP 3: HANDLE — Kiểm tra, tạo, đọc, sửa và xóa
function hopLe() {
  if (${c.invalid}) { bao.textContent = '${c.invalidMessage}'; return false; }
  return true;
}
function tao${c.fn}() {
  if (!hopLe()) return;
  if (document.getElementById('${entityId}')) { bao.textContent = 'Đã có dữ liệu. Hãy dùng Sửa.'; return; }
  const banGhi = document.createElement('article'); banGhi.id = '${entityId}'; banGhi.className = 'card';
${c.fields.map((f) => "  const p" + f.variable + " = document.createElement('p'); p" + f.variable + ".id = 'gia-tri-" + f.id + "'; banGhi.append(p" + f.variable + ");").join("\n")}
  ${c.extraCreate || ""}
  khuVuc.append(banGhi); dienNoiDung(); bao.textContent = 'Đã tạo.';
}
function dienNoiDung() {
${renderLines}
  ${c.extraRender || ""}
}
function doc${c.fn}() {
  const banGhi = document.getElementById('${entityId}');
  banDoc.textContent = banGhi ? banGhi.textContent : 'Chưa có dữ liệu để đọc.';
}
function sua${c.fn}() {
  if (!document.getElementById('${entityId}')) { bao.textContent = 'Hãy tạo trước khi sửa.'; return; }
  if (!hopLe()) return;
  dienNoiDung(); doc${c.fn}(); bao.textContent = 'Đã sửa.';
}
function xoa${c.fn}() {
  const banGhi = document.getElementById('${entityId}');
  if (!banGhi) { bao.textContent = 'Không có dữ liệu để xóa.'; return; }
  banGhi.remove(); banDoc.textContent = 'Chưa có dữ liệu để đọc.'; bao.textContent = 'Đã xóa.';
}
${c.extraHandle || ""}`;
  const mappings = [
    map("#tao", "click", "tao" + c.fn, "Tạo một đối tượng sau kiểm tra."),
    map(
      "#doc",
      "click",
      "doc" + c.fn,
      "Đọc đối tượng DOM, không đọc bản nháp.",
    ),
    map("#sua", "click", "sua" + c.fn, "Cập nhật cùng đối tượng."),
    map("#xoa", "click", "xoa" + c.fn, "Gỡ đối tượng khỏi DOM."),
    ...(c.extraMappings || []),
  ];
  const commonTests = [
    test(
      "Validation: từ chối tạo khi chưa nhập",
      [click("#tao")],
      [{ selector: "#ban-ghi", count: 0 }],
      "validation",
    ),
    ...c.tests,
    test(
      "DELETE: gỡ đối tượng và không để bản đọc cũ",
      [click("#xoa")],
      [
        { selector: "#ban-ghi", count: 0 },
        { selector: "#ban-doc", text: "Chưa có dữ liệu để đọc." },
      ],
    ),
    test(
      "Không có dữ liệu: thao tác sửa/xóa không tạo giả",
      [click("#sua"), click("#xoa")],
      [
        { selector: "#ban-ghi", count: 0 },
        { selector: "#bao", text: "Không có dữ liệu để xóa." },
      ],
      "validation",
    ),
  ];
  return {
    id: "p" + c.number,
    slug: c.slug,
    number: c.number,
    title: c.title,
    level: 1,
    description: c.description,
    estimatedTime: 30,
    prerequisites: ["p07", "p09", "p13"],
    realWorldProblem: c.problem,
    learningOutcomes: [
      "Tạo, đọc, sửa và xóa một " + c.entity + " trong cùng giao diện.",
      c.outcome,
      "Phân biệt bản nháp trong input và dữ liệu thật trong đối tượng.",
      "Từ chối dữ liệu không hợp lệ trước khi sửa DOM.",
    ],
    crudType: "dom",
    crudOperations: mappings.slice(0, 4).map((m, i) => ({
      operation: ["CREATE", "READ", "UPDATE", "DELETE"][i],
      action: m.result,
      input:
        i === 1
          ? "Dữ liệu từ đối tượng đang tồn tại."
          : c.fields.map((f) => f.label).join(", "),
      result: m.result,
      element: m.element,
      event: m.event,
      handler: m.handler,
      test: commonTests
        .filter((t) =>
          t.name.startsWith(["CREATE", "READ", "UPDATE", "DELETE"][i]),
        )
        .map((t) => t.name)
        .join("; "),
    })),
    domConcepts: [
      "getElementById",
      "createElement",
      "textContent",
      "append",
      "remove",
      ...(c.concepts || []),
    ],
    languageConcepts: [
      "const",
      "function",
      "if",
      "return",
      "string",
      ...(c.language || []),
    ],
    foundationIds: c.foundations || [
      "f-functions",
      "f-conditionals",
      "f-strings",
    ],
    uiElements: [
      ...c.fields.map((f) =>
        el(
          f.id,
          f.tag || "input",
          "Đầu vào",
          f.label + " là bản nháp; chỉ lưu khi Tạo hoặc Sửa hợp lệ.",
        ),
      ),
      el("ket-qua", "section", "Đầu ra", "Chứa duy nhất article#ban-ghi."),
      el("ban-doc", "p", "READ", "Đọc dữ liệu của đối tượng đã lưu."),
      el("bao", "p", "Phản hồi", "Thông báo lỗi hoặc kết quả thao tác."),
      ...mappings.map((m) =>
        el(m.element.slice(1), "button", "Thao tác", m.result),
      ),
    ],
    eventMappings: mappings,
    step1: {
      explanation:
        "Đối tượng " +
        c.entity +
        " dùng các trường " +
        c.fields.map((f) => f.id).join(", ") +
        ". Chọn ô nhập và vùng ket-qua/ban-doc/bao có ID cố định; ban-ghi chỉ được tìm sau khi CREATE vì chưa tồn tại lúc tải trang.",
      focus: c.fields.map((f) => f.id).concat(["ket-qua", "ban-doc", "bao"]),
    },
    step2: {
      explanation:
        "Bốn nút được nối với tao" +
        c.fn +
        ", doc" +
        c.fn +
        ", sua" +
        c.fn +
        " và xoa" +
        c.fn +
        ". Các listener truyền tên hàm; không gọi hàm ngay trong addEventListener. " +
        (c.listenExplanation || ""),
      focus: mappings.map((m) => m.handler),
    },
    step3: {
      explanation:
        "hopLe chặn dữ liệu sai trước khi tạo hoặc sửa. CREATE dựng article và các p con bằng DOM API; dienNoiDung dùng textContent để cập nhật từ đầu vào. READ lấy textContent của ban-ghi. UPDATE không tạo bản ghi thứ hai; DELETE dùng remove và xóa bản đọc cũ. " +
        c.domainExplanation,
      focus: [
        "function hopLe",
        "function tao" + c.fn,
        "function dienNoiDung",
        "function sua" + c.fn,
        "function xoa" + c.fn,
      ],
    },
    html,
    css:
      ".button-row{display:flex;flex-wrap:wrap;gap:6px}#ban-doc{white-space:pre-wrap}" +
      (c.css || ""),
    js: source,
    starterCode:
      "// Bài toán: " +
      c.description +
      "\n// STEP 1: SELECT\n" +
      selections +
      "\nconst khuVuc = document.getElementById('ket-qua');\n// STEP 2: LISTEN\n// TODO: Chọn nút và nối bốn thao tác với hàm có tên.\n// STEP 3: HANDLE\n// TODO: Viết kiểm tra dữ liệu và đầy đủ CRUD.\nfunction tao" +
      c.fn +
      "() {\n  // Chưa hoàn thiện.\n}",
    brokenCode: source.replace("banGhi.remove();", "banGhi.textContent = '';"),
    practiceTasks: [
      "Viết hopLe cho " + c.fields.map((f) => f.label).join(", ") + ".",
      c.practice,
      "Kiểm tra tạo đè, sửa sai và xóa khi trống trước khi kết thúc bài.",
    ],
    challenges: [
      {
        title: c.challengeTitle,
        task: c.challenge,
        criteria: [
          c.challengeCriteria,
          "Cả bốn thao tác cũ vẫn đúng; dữ liệu nhập chỉ được hiển thị bằng DOM API an toàn.",
        ],
      },
    ],
    commonMistakes: [
      {
        step: 2,
        symptom: "Dữ liệu được tạo ngay khi mở trang.",
        cause: "Gọi handler trong addEventListener thay vì truyền hàm.",
        diagnose: "Kiểm tra có dấu () sau tên hàm tại STEP 2 không.",
        hint: "Trình duyệt cần công việc để thực hiện sau click.",
        fix: "Truyền tên hàm không kèm ().",
      },
      {
        step: 3,
        symptom: c.errorSymptom,
        cause: c.errorCause,
        diagnose: c.errorDiagnose,
        hint: c.errorHint,
        fix: c.errorFix,
      },
      {
        step: 3,
        symptom: "Xóa xong vẫn còn article trống trong cây.",
        cause: "Xóa chữ thay cho gỡ phần tử.",
        diagnose: "Kiểm tra số article#ban-ghi sau DELETE.",
        hint: "Đối tượng cần rời cây DOM.",
        fix: "banGhi.remove();",
      },
    ],
    checks: [
      check(c.question, c.options, c.answerExplanation),
      check(
        "Bấm Đọc khi ô nhập đang chứa một bản nháp khác nên hiện gì?",
        [
          "Dữ liệu của đối tượng đã tạo.",
          "Luôn nội dung mới của input dù chưa Sửa.",
          "Tên của nút Đọc.",
          "Một bản ghi mới.",
        ],
        "READ không được âm thầm UPDATE từ dữ liệu chưa lưu.",
      ),
      check(
        "Vì sao UPDATE không gọi lại CREATE?",
        [
          "Vì cần sửa cùng đối tượng, không nhân bản dữ liệu.",
          "Vì JavaScript cấm gọi hai hàm.",
          "Vì không thể sửa textContent.",
          "Vì CREATE chính là DELETE.",
        ],
        "Hai thao tác có điều kiện tồn tại và kết quả khác nhau.",
      ),
    ],
    testCases: commonTests,
    assessmentRubric: rubric,
    checklist: [
      "Không tạo dữ liệu rỗng hoặc tạo đè.",
      "Đọc đúng đối tượng lưu, không lấy nhầm bản nháp.",
      "Sửa hợp lệ trên cùng đối tượng; dữ liệu sai giữ nguyên.",
      c.outcome,
      "Xóa không để dữ liệu cũ trong vùng đọc.",
    ],
    relatedLessons: c.related || ["p13", "p21"],
    glossaryReferences: [
      "getElementById",
      "addEventListener",
      "createElement",
      "textContent",
      "append",
      "remove",
      "value",
      "trim",
      "if",
      "return",
      ...(c.glossary || []),
    ],
    teacherNotes: {
      sequence: [
        "Trải nghiệm CRUD với hai giá trị khác nhau.",
        c.teach,
        "Đổi bản nháp nhưng chưa lưu rồi READ để xác định nguồn dữ liệu.",
        "Yêu cầu giải thích validator và đường return sớm.",
      ],
      questions: [
        c.question,
        "Nếu xóa mà chỉ gán chuỗi rỗng, dữ liệu DOM còn hay hết?",
      ],
      extension: c.challenge,
    },
    storage: false,
    mockApi: false,
  };
}

PROBLEMS.push(
  singleEntity({
    number: 14,
    slug: "ho-so-ca-nhan",
    title: "Quản lý hồ sơ cá nhân",
    entity: "hồ sơ cá nhân",
    fn: "HoSo",
    description:
      "Quản lý tên và email của một hồ sơ, kèm ký tự đại diện từ tên.",
    problem:
      "Một người học cần bản hồ sơ tối giản trên trang giới thiệu. Họ có thể sửa email nhưng không được lưu hồ sơ thiếu tên hoặc email không có dấu @. Đây là kiểm tra nhập liệu cơ bản, không phải xác minh email thật.",
    outcome: "Tên không rỗng, email có @ và ký tự đại diện cập nhật theo tên.",
    fields: [
      { id: "ho-ten", variable: "oHoTen", label: "Họ tên" },
      { id: "email", variable: "oEmail", label: "Email", type: "email" },
    ],
    invalid:
      "oHoTen.value.trim() === '' || oEmail.value.trim() === '' || !oEmail.value.includes('@')",
    invalidMessage: "Nhập họ tên và email có dấu @.",
    extraCreate:
      "const kyTu = document.createElement('strong'); kyTu.id = 'ky-tu'; banGhi.prepend(kyTu);",
    extraRender:
      "document.getElementById('ky-tu').textContent = oHoTen.value.trim().charAt(0).toUpperCase();",
    tests: [
      test(
        "CREATE: hồ sơ và ký tự đại diện",
        [
          input("#ho-ten", "  Linh Nguyễn "),
          input("#email", "linh@example.edu"),
          click("#tao"),
        ],
        [
          { selector: "#ban-ghi", count: 1 },
          { selector: "#gia-tri-ho-ten", text: "Họ tên: Linh Nguyễn" },
          { selector: "#ky-tu", text: "L" },
        ],
      ),
      test(
        "READ: không lấy bản nháp",
        [input("#ho-ten", "An"), click("#doc")],
        [{ selector: "#ban-doc", includes: "Linh Nguyễn" }],
      ),
      test(
        "Validation: email sai không ghi đè",
        [input("#email", "khong-hop-le"), click("#sua")],
        [{ selector: "#gia-tri-email", text: "Email: linh@example.edu" }],
        "validation",
      ),
      test(
        "UPDATE: tên mới đổi ký tự đại diện",
        [input("#email", "an@example.edu"), click("#sua")],
        [
          { selector: "#ban-ghi", count: 1 },
          { selector: "#gia-tri-ho-ten", text: "Họ tên: An" },
          { selector: "#ky-tu", text: "A" },
        ],
      ),
    ],
    domainExplanation:
      "Ký tự đại diện lấy từ tên đã trim rồi charAt(0).toUpperCase; email chỉ kiểm tra điều kiện minh họa có @, không tuyên bố hợp lệ đầy đủ.",
    practice: "Tạo ký tự đại diện khi CREATE và cập nhật lại nó khi sửa tên.",
    challengeTitle: "Bổ sung vai trò",
    challenge:
      "Thêm trường vai trò Người học/Giảng viên và phản ánh lên hồ sơ.",
    challengeCriteria: "Đổi vai trò không làm mất tên/email.",
    errorSymptom: "Tên đổi nhưng ký tự đại diện vẫn là chữ cũ.",
    errorCause: "Chỉ dựng ký tự ở CREATE, không cập nhật khi UPDATE.",
    errorDiagnose: "Tạo Linh, sửa An rồi so sánh ký tự.",
    errorHint: "Dữ liệu dẫn xuất phải render cùng dữ liệu gốc.",
    errorFix: "Đưa cập nhật ký tự vào dienNoiDung.",
    question: "Ký tự đại diện cần tính lại khi nào?",
    options: [
      "Mỗi khi tên được tạo hoặc sửa hợp lệ.",
      "Chỉ khi tải lại website.",
      "Chỉ khi xóa hồ sơ.",
      "Không bao giờ cần đổi.",
    ],
    answerExplanation:
      "Ký tự là dữ liệu dẫn xuất từ tên; phải theo tên hiện tại.",
    teach: "Dùng Linh→An để kiểm tra đồng bộ các vùng dẫn xuất.",
    related: ["p07", "p15"],
  }),
);

PROBLEMS.push(
  singleEntity({
    number: 15,
    slug: "the-sinh-vien",
    title: "Quản lý thẻ sinh viên",
    entity: "thẻ sinh viên",
    fn: "TheSinhVien",
    description:
      "Tạo thẻ có họ tên và mã bắt đầu SV; không lưu một mã thiếu định dạng tối thiểu.",
    problem:
      "Trang câu lạc bộ cần một thẻ sinh viên duy nhất để kiểm tra danh tính hiển thị. Mã phải bắt đầu SV và có ít nhất5ký tự; bài này không kết nối cơ sở dữ liệu xác thực.",
    outcome: "Áp dụng quy tắc mã SV ở cả CREATE và UPDATE.",
    fields: [
      { id: "ten-sv", variable: "oTenSV", label: "Tên sinh viên" },
      { id: "ma-sv", variable: "oMaSV", label: "Mã sinh viên" },
    ],
    invalid:
      "oTenSV.value.trim() === '' || !oMaSV.value.trim().startsWith('SV') || oMaSV.value.trim().length < 5",
    invalidMessage: "Tên không rỗng; mã bắt đầu SV và dài ít nhất5ký tự.",
    tests: [
      test(
        "Validation: từ chối mã sai",
        [input("#ten-sv", "Hà"), input("#ma-sv", "12345"), click("#tao")],
        [{ selector: "#ban-ghi", count: 0 }],
        "validation",
      ),
      test(
        "CREATE: thẻ có mã hợp lệ",
        [input("#ma-sv", " SV123 "), click("#tao")],
        [
          { selector: "#gia-tri-ma-sv", text: "Mã sinh viên: SV123" },
          { selector: "#ban-ghi", count: 1 },
        ],
      ),
      test(
        "READ: đọc mã từ thẻ đã lưu",
        [input("#ma-sv", "SV999"), click("#doc")],
        [{ selector: "#ban-doc", includes: "SV123" }],
      ),
      test(
        "UPDATE: sửa mã trên cùng thẻ",
        [click("#sua")],
        [
          { selector: "#gia-tri-ma-sv", text: "Mã sinh viên: SV999" },
          { selector: "#ban-ghi", count: 1 },
        ],
      ),
      test(
        "Validation: mã quá ngắn không làm hỏng thẻ",
        [input("#ma-sv", "SV1"), click("#sua")],
        [{ selector: "#gia-tri-ma-sv", text: "Mã sinh viên: SV999" }],
        "validation",
      ),
    ],
    domainExplanation:
      "startsWith kiểm tra tiền tố, length kiểm tra độ dài sau trim; đây là quy tắc của bài, không dùng regex hoặc API xác thực nâng cao.",
    practice: "Dùng cùng validator cho cả tạo thẻ và sửa mã.",
    challengeTitle: "Hạn dùng thẻ",
    challenge: "Thêm năm hết hạn và từ chối năm nhỏ hơn2026.",
    challengeCriteria: "Hiển thị lý do lỗi và giữ thẻ cũ khi sửa không hợp lệ.",
    errorSymptom: "Mã hợp lệ lúc tạo nhưng có thể sửa thành SV1.",
    errorCause: "Validator chỉ chạy ở CREATE.",
    errorDiagnose: "Thử cùng dữ liệu sai trong cả hai thao tác.",
    errorHint: "Mỗi ranh giới ghi dữ liệu đều cần kiểm tra.",
    errorFix: "Gọi hopLe trước khi cập nhật DOM trong suaTheSinhVien.",
    question: 'Nếu dùng startsWith("SV") có đủ kiểm tra độ dài tối thiểu chưa?',
    options: [
      "Chưa; cần kiểm tra length riêng.",
      "Có; startsWith luôn đảm bảo5ký tự.",
      "Có; tiền tố tự bổ sung chữ số.",
      "Chỉ cần kiểm tra màu thẻ.",
    ],
    answerExplanation:
      "Một tiền tố hợp lệ và độ dài tối thiểu là hai điều kiện khác nhau.",
    teach: "Cho thử SV, SV1 và SV123 để tách hai quy tắc.",
    related: ["p14", "p23"],
  }),
);

PROBLEMS.push(
  singleEntity({
    number: 16,
    slug: "thong-bao-lop",
    title: "Quản lý thông báo lớp học",
    entity: "thông báo lớp",
    fn: "ThongBao",
    description:
      "Tạo thông báo và đổi mức độ thường/khẩn mà không nhân bản thông báo.",
    problem:
      "Lớp học có một thông báo nổi bật hiện tại. Cần sửa nội dung, thay mức ưu tiên và xóa khi thông báo hết hiệu lực.",
    outcome: "Mức Khẩn cập nhật cả dữ liệu đọc và viền nhấn mạnh.",
    fields: [
      {
        id: "noi-dung-tb",
        variable: "oNoiDung",
        label: "Nội dung thông báo",
        tag: "textarea",
        html: '<textarea id="noi-dung-tb" rows="3"></textarea>',
      },
      {
        id: "muc-do",
        variable: "oMucDo",
        label: "Mức độ",
        tag: "select",
        html: '<select id="muc-do"><option value="thuong">Thường</option><option value="khan">Khẩn</option></select>',
      },
    ],
    invalid: "oNoiDung.value.trim() === ''",
    invalidMessage: "Nội dung thông báo không được rỗng.",
    extraRender:
      "document.getElementById('ban-ghi').classList.toggle('khan', oMucDo.value === 'khan');",
    css: "#ban-ghi.khan{border-inline-start:6px solid #a52c35}",
    tests: [
      test(
        "CREATE: thông báo thường",
        [input("#noi-dung-tb", "Học DOM phòng203"), click("#tao")],
        [
          {
            selector: "#gia-tri-noi-dung-tb",
            text: "Nội dung thông báo: Học DOM phòng203",
          },
          { selector: "#ban-ghi.khan", count: 0 },
        ],
      ),
      test(
        "READ: xem thông báo hiện hành",
        [click("#doc")],
        [{ selector: "#ban-doc", includes: "Học DOM phòng203" }],
      ),
      test(
        "UPDATE: đổi khẩn và nội dung",
        [
          input("#noi-dung-tb", "Đổi sang phòng204"),
          change("#muc-do", "khan"),
          click("#sua"),
        ],
        [
          { selector: "#ban-ghi.khan", count: 1 },
          { selector: "#ban-doc", includes: "Đổi sang phòng204" },
        ],
      ),
      test(
        "UPDATE: hạ ưu tiên không giữ class khẩn",
        [change("#muc-do", "thuong"), click("#sua")],
        [
          { selector: "#ban-ghi.khan", count: 0 },
          { selector: "#ban-ghi", count: 1 },
        ],
      ),
      test(
        "Validation: không sửa trắng",
        [input("#noi-dung-tb", "   "), click("#sua")],
        [
          {
            selector: "#gia-tri-noi-dung-tb",
            text: "Nội dung thông báo: Đổi sang phòng204",
          },
        ],
        "validation",
      ),
    ],
    domainExplanation:
      "Class khan được ép bằng đối số Boolean của toggle, không đảo mù mỗi lần render. Sửa cùng nội dung hai lần không được đổi ưu tiên ngoài ý muốn.",
    practice: "Cập nhật class theo giá trị select ở cả hai chiều thường/khẩn.",
    challengeTitle: "Ngày hết hiệu lực",
    challenge: "Thêm nhãn Đang áp dụng/Hết hiệu lực bằng một lựa chọn riêng.",
    challengeCriteria:
      "Không dùng việc ẩn giao diện thay thế thao tác DELETE thực sự.",
    errorSymptom: "Bấm Sửa hai lần làm viền khẩn tự biến mất.",
    errorCause: "Đảo class thay vì đặt class theo dữ liệu mức độ.",
    errorDiagnose: "Giữ select=khan và sửa hai lần liên tiếp.",
    errorHint: "toggle nhận đối số thứ hai để ép trạng thái.",
    errorFix: "classList.toggle('khan', oMucDo.value === 'khan')",
    question: "Vì sao cần ép class theo dữ liệu thay vì đảo mỗi lần Sửa?",
    options: [
      "Để render cùng dữ liệu luôn cho cùng trạng thái.",
      "Để tạo ngẫu nhiên mức ưu tiên.",
      "Vì toggle không thể xóa class.",
      "Vì select chỉ được đọc một lần.",
    ],
    answerExplanation:
      "UPDATE phải phản ánh dữ liệu hiện tại, không phụ thuộc số lần người dùng bấm Sửa.",
    teach: "Thử sửa hai lần với cùng mức độ để phát hiện render không ổn định.",
    related: ["p04", "p24"],
  }),
);

const avatarGreen =
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 rx=%2220%22 fill=%22%23d9f5e7%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2220%22 fill=%22%23166347%22/%3E%3Cpath d=%22M20 110a40 40 0 0 1 80 0%22 fill=%22%23166347%22/%3E%3C/svg%3E";
const avatarGold =
  "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22120%22 height=%22120%22%3E%3Crect width=%22120%22 height=%22120%22 rx=%2220%22 fill=%22%23fff0be%22/%3E%3Ccircle cx=%2260%22 cy=%2240%22 r=%2220%22 fill=%22%23835b08%22/%3E%3Cpath d=%22M20 110a40 40 0 0 1 80 0%22 fill=%22%23835b08%22/%3E%3C/svg%3E";
PROBLEMS.push(
  singleEntity({
    number: 17,
    slug: "anh-dai-dien",
    title: "Quản lý ảnh đại diện",
    entity: "ảnh đại diện",
    fn: "AnhDaiDien",
    description: "Chọn một ảnh minh họa cục bộ và mô tả thay thế bắt buộc.",
    problem:
      "Hồ sơ cần ảnh đại diện có alt để người không nhìn thấy ảnh vẫn hiểu nội dung. Bài dùng hai SVG data có sẵn, không tải ảnh ngoài và không yêu cầu ảnh cá nhân thật.",
    outcome: "Ảnh src và alt cập nhật cùng lựa chọn, từ chối mô tả trắng.",
    fields: [
      { id: "mo-ta-anh", variable: "oMoTa", label: "Mô tả ảnh" },
      {
        id: "kieu-anh",
        variable: "oKieuAnh",
        label: "Kiểu ảnh",
        tag: "select",
        html: '<select id="kieu-anh"><option value="xanh">Chân dung xanh</option><option value="vang">Chân dung vàng</option></select>',
      },
    ],
    invalid: "oMoTa.value.trim() === ''",
    invalidMessage: "Hãy nhập mô tả thay thế cho ảnh.",
    extraSelect:
      "const anhXanh = '" +
      avatarGreen +
      "';\nconst anhVang = '" +
      avatarGold +
      "';",
    extraCreate:
      "const anh = document.createElement('img'); anh.id = 'anh-dai-dien'; anh.width = 120; anh.height = 120; banGhi.prepend(anh);",
    extraRender:
      "document.getElementById('anh-dai-dien').src = oKieuAnh.value === 'xanh' ? anhXanh : anhVang;\n  document.getElementById('anh-dai-dien').alt = oMoTa.value.trim();",
    tests: [
      test(
        "CREATE: ảnh có alt và nguồn cục bộ",
        [input("#mo-ta-anh", "Chân dung người học"), click("#tao")],
        [
          {
            selector: "#anh-dai-dien",
            count: 1,
            attr: { alt: "Chân dung người học", src: avatarGreen },
          },
        ],
      ),
      test(
        "READ: mô tả đã lưu khác bản nháp",
        [input("#mo-ta-anh", "Ảnh hồ sơ mới"), click("#doc")],
        [{ selector: "#ban-doc", includes: "Chân dung người học" }],
      ),
      test(
        "UPDATE: thay ảnh và alt đúng cùng đối tượng",
        [change("#kieu-anh", "vang"), click("#sua")],
        [
          {
            selector: "#anh-dai-dien",
            count: 1,
            attr: { src: avatarGold, alt: "Ảnh hồ sơ mới" },
          },
        ],
      ),
      test(
        "Validation: alt rỗng không xóa mô tả cũ",
        [input("#mo-ta-anh", "   "), click("#sua")],
        [{ selector: "#anh-dai-dien", attr: { alt: "Ảnh hồ sơ mới" } }],
        "validation",
      ),
    ],
    domainExplanation:
      "src chọn giữa hai data SVG cố định, alt lấy mô tả đã trim. Không dùng chuỗi HTML có dữ liệu nhập để dựng img.",
    practice: "Tạo img bằng createElement rồi cập nhật cả src và alt khi sửa.",
    challengeTitle: "Ảnh có chú thích",
    challenge:
      "Đổi cấu trúc thành figure/figcaption và cho phép chú thích khác mô tả alt.",
    challengeCriteria:
      "Người đọc phân biệt mô tả thay thế và chú thích hiển thị; không tải ảnh ngoài.",
    errorSymptom: "Ảnh đổi nhưng trình đọc màn hình vẫn đọc mô tả cũ.",
    errorCause: "UPDATE chỉ sửa src, bỏ quên alt.",
    errorDiagnose: "Sửa mô tả và kiểm tra thuộc tính alt trong cây DOM.",
    errorHint: "Mọi thông tin thể hiện cùng ảnh cần cập nhật cùng lần.",
    errorFix: "Gán lại alt từ oMoTa.value.trim() trong dienNoiDung.",
    question: "Vì sao không dùng tên tệp làm alt tự động?",
    options: [
      "Vì alt cần mô tả ý nghĩa ảnh trong ngữ cảnh.",
      "Vì alt chỉ chấp nhận số.",
      "Vì ảnh SVG không có alt.",
      "Vì alt chính là địa chỉ mạng.",
    ],
    answerExplanation:
      "Mô tả phục vụ tiếp cận; tên tệp thường không diễn đạt nội dung có ích.",
    teach:
      "Tạm tắt hình hoặc đọc alt trong cây DOM để kiểm tra phần thông tin không nhìn thấy.",
    related: ["p14", "p28"],
    concepts: ["src", "alt"],
  }),
);

PROBLEMS.push(
  singleEntity({
    number: 18,
    slug: "muc-tieu-hoc-tap",
    title: "Quản lý mục tiêu học tập",
    entity: "mục tiêu học tập",
    fn: "MucTieu",
    description:
      "Tạo một mục tiêu có số buổi dự kiến và chuyển trạng thái hoàn thành.",
    problem:
      "Người học muốn một mục tiêu trong tuần, biết kế hoạch cần bao nhiêu buổi và đánh dấu đạt sau khi thực hiện. Số buổi phải là số nguyên dương.",
    outcome: "Xác thực số buổi và đánh dấu hoàn thành đúng mục tiêu đang có.",
    fields: [
      { id: "ten-muc-tieu", variable: "oMucTieu", label: "Mục tiêu" },
      { id: "so-buoi", variable: "oSoBuoi", label: "Số buổi", type: "number" },
    ],
    invalid:
      "oMucTieu.value.trim() === '' || !Number.isInteger(Number(oSoBuoi.value)) || Number(oSoBuoi.value) < 1",
    invalidMessage: "Nhập mục tiêu và số buổi nguyên dương.",
    extraButton:
      '<button id="hoan-thanh" type="button">Đạt / Chưa đạt</button>',
    extraListen:
      "document.getElementById('hoan-thanh').addEventListener('click', doiHoanThanh);",
    extraCreate:
      "const nhan = document.createElement('p'); nhan.id = 'tinh-trang'; nhan.textContent = 'Chưa đạt'; banGhi.append(nhan);",
    extraHandle:
      "function doiHoanThanh() {\n  const mucTieu = document.getElementById('ban-ghi');\n  if (!mucTieu) { bao.textContent = 'Hãy tạo mục tiêu trước.'; return; }\n  const dat = mucTieu.classList.toggle('done');\n  document.getElementById('tinh-trang').textContent = dat ? 'Đã đạt' : 'Chưa đạt';\n}",
    extraMappings: [
      map(
        "#hoan-thanh",
        "click",
        "doiHoanThanh",
        "Đảo trạng thái đạt/chưa đạt của mục tiêu.",
      ),
    ],
    tests: [
      test(
        "Validation: số buổi không hợp lệ bị từ chối",
        [
          input("#ten-muc-tieu", "Hoàn thành DOM"),
          input("#so-buoi", "0"),
          click("#tao"),
        ],
        [{ selector: "#ban-ghi", count: 0 }],
        "validation",
      ),
      test(
        "CREATE: một mục tiêu có kế hoạch",
        [input("#so-buoi", "3"), click("#tao")],
        [
          { selector: "#gia-tri-so-buoi", text: "Số buổi: 3" },
          { selector: "#tinh-trang", text: "Chưa đạt" },
        ],
      ),
      test(
        "READ: xem kế hoạch đã tạo",
        [click("#doc")],
        [{ selector: "#ban-doc", includes: "Hoàn thành DOM" }],
      ),
      test(
        "UPDATE nghiệp vụ: đánh dấu đạt",
        [click("#hoan-thanh")],
        [
          { selector: "#ban-ghi.done", count: 1 },
          { selector: "#tinh-trang", text: "Đã đạt" },
        ],
        "domain",
      ),
      test(
        "UPDATE: sửa tên không nhân bản hoặc mất trạng thái",
        [
          input("#ten-muc-tieu", "Giải thích Event Log"),
          input("#so-buoi", "4"),
          click("#sua"),
        ],
        [
          { selector: "#ban-ghi", count: 1 },
          { selector: "#tinh-trang", text: "Đã đạt" },
          {
            selector: "#gia-tri-ten-muc-tieu",
            text: "Mục tiêu: Giải thích Event Log",
          },
        ],
      ),
      test(
        "UPDATE nghiệp vụ: có thể trở lại chưa đạt",
        [click("#hoan-thanh")],
        [
          { selector: "#tinh-trang", text: "Chưa đạt" },
          { selector: "#ban-ghi.done", count: 0 },
        ],
        "domain",
      ),
    ],
    domainExplanation:
      "Số buổi chuyển Number rồi kiểm tra số nguyên; trạng thái hoàn thành thuộc đối tượng đã tạo, không tự đặt lại khi sửa tên.",
    practice: "Gắn thêm handler doiHoanThanh sau khi CRUD cơ bản đúng.",
    challengeTitle: "Ngày hoàn thành",
    challenge:
      "Thêm ngày hoàn thành do người dùng nhập và chỉ hiện khi trạng thái đã đạt.",
    challengeCriteria: "Đổi về Chưa đạt không xóa tên hoặc kế hoạch.",
    errorSymptom: "Sửa tên làm mục tiêu đã đạt quay lại chưa đạt.",
    errorCause: "UPDATE dựng lại đối tượng thay vì sửa các trường.",
    errorDiagnose: "Đánh dấu đạt rồi sửa tên và so sánh class.",
    errorHint: "Giữ article cũ và chỉ thay trường cần sửa.",
    errorFix: "Không thay ban-ghi trong suaMucTieu; cập nhật các p con.",
    question: "Số buổi 2.5 có được chấp nhận không?",
    options: [
      "Không, bài yêu cầu số nguyên dương.",
      "Có, vì input type=number luôn hợp lệ.",
      "Có, vì chuỗi không rỗng.",
      "Không, vì mọi số lớn hơn1 đều bị cấm.",
    ],
    answerExplanation:
      "Miền nghiệp vụ không chỉ là một giá trị có kiểu number.",
    teach: "Thử0,2.5,3để phân biệt định dạng số và quy tắc số nguyên.",
    foundations: ["f-numbers", "f-conditionals"],
    related: ["p08", "p21"],
  }),
);

PROBLEMS.push(
  singleEntity({
    number: 19,
    slug: "the-san-pham",
    title: "Quản lý thẻ sản phẩm",
    entity: "thẻ sản phẩm",
    fn: "SanPham",
    description:
      "Quản lý tên, giá và tồn kho; nút mua phản ánh khả năng còn hàng.",
    problem:
      "Một cửa hàng nhỏ hiển thị sản phẩm nổi bật. Giá phải dương, tồn kho là số nguyên không âm; khách không thể chọn mua khi hết hàng.",
    outcome: "Đồng bộ nút mua với tồn kho và không nhận giá âm.",
    fields: [
      { id: "ten-sp", variable: "oTenSP", label: "Sản phẩm" },
      {
        id: "gia-sp",
        variable: "oGia",
        label: "Giá",
        type: "number",
        read: "Number(oGia.value) + 'đ'",
      },
      { id: "ton-kho", variable: "oTonKho", label: "Tồn kho", type: "number" },
    ],
    invalid:
      "oTenSP.value.trim() === '' || oGia.value.trim() === '' || !Number.isFinite(Number(oGia.value)) || Number(oGia.value) <= 0 || oTonKho.value.trim() === '' || !Number.isInteger(Number(oTonKho.value)) || Number(oTonKho.value) < 0",
    invalidMessage: "Tên không rỗng; giá dương; tồn kho nguyên không âm.",
    extraCreate:
      "const mua = document.createElement('button'); mua.id = 'mua'; mua.type = 'button'; banGhi.append(mua);",
    extraRender:
      "document.getElementById('mua').disabled = Number(oTonKho.value) === 0;\n  document.getElementById('mua').textContent = Number(oTonKho.value) === 0 ? 'Hết hàng' : 'Có thể mua';",
    tests: [
      test(
        "CREATE: sản phẩm hết hàng vẫn lưu nhưng khóa mua",
        [
          input("#ten-sp", "Sổ thực hành"),
          input("#gia-sp", "35000"),
          input("#ton-kho", "0"),
          click("#tao"),
        ],
        [
          { selector: "#mua", attr: { disabled: "" }, text: "Hết hàng" },
          { selector: "#gia-tri-gia-sp", text: "Giá: 35000đ" },
        ],
      ),
      test(
        "READ: xem giá hiện tại",
        [click("#doc")],
        [{ selector: "#ban-doc", includes: "35000đ" }],
      ),
      test(
        "UPDATE: nhập hàng mở nút mua",
        [input("#ton-kho", "5"), click("#sua")],
        [
          { selector: "#mua:not([disabled])", count: 1 },
          { selector: "#mua", text: "Có thể mua" },
          { selector: "#ban-ghi", count: 1 },
        ],
      ),
      test(
        "Validation: giá âm không sửa dữ liệu",
        [input("#gia-sp", "-1"), click("#sua")],
        [{ selector: "#gia-tri-gia-sp", text: "Giá: 35000đ" }],
        "validation",
      ),
      test(
        "UPDATE: hết hàng lại khóa mua",
        [input("#gia-sp", "40000"), input("#ton-kho", "0"), click("#sua")],
        [
          { selector: "#mua", attr: { disabled: "" }, text: "Hết hàng" },
          { selector: "#gia-tri-gia-sp", text: "Giá: 40000đ" },
        ],
        "domain",
      ),
    ],
    domainExplanation:
      "disabled và nhãn mua cùng tính từ tồn kho mới. Đây là thẻ trưng bày, không phải giỏ hàng hay giao dịch thực.",
    practice: "Viết validator số và gán disabled theo tồn kho ở cả hai chiều.",
    challengeTitle: "Nhãn sắp hết",
    challenge: "Hiển thị Sắp hết khi tồn kho từ1đến3và Còn hàng khi trên3.",
    challengeCriteria: "Mốc0vẫn khóa mua và không được chấp nhận tồn kho âm.",
    errorSymptom: "Sản phẩm đã hết nhưng nút mua vẫn bấm được.",
    errorCause: "Chỉ đổi chữ Hết hàng, chưa cập nhật disabled.",
    errorDiagnose: "Đối chiếu thuộc tính disabled với tồn kho0.",
    errorHint: "Trạng thái thực và lời nhắn phải đồng bộ.",
    errorFix: "mua.disabled = Number(oTonKho.value) === 0;",
    question: "Vì sao giá không rỗng chưa đủ?",
    options: [
      "Vì giá còn phải là số hữu hạn lớn hơn0.",
      "Vì mọi chuỗi đều là giá hợp lệ.",
      "Vì Number luôn từ chối số âm.",
      "Vì type=number thay toàn bộ quy tắc nghiệp vụ.",
    ],
    answerExplanation:
      "Kiểm tra nhập liệu gồm kiểu/chuyển đổi và miền giá trị nghiệp vụ.",
    teach: "Chuyển tồn kho0→5→0để thử cả nhánh khóa và mở.",
    foundations: ["f-numbers", "f-conditionals"],
    related: ["p22", "p33"],
  }),
);

PROBLEMS.push(
  singleEntity({
    number: 20,
    slug: "thiep-chuc-mung",
    title: "Tạo và quản lý thiệp chúc mừng",
    entity: "thiệp chúc mừng",
    fn: "Thiep",
    description:
      "Tạo thiệp từ người nhận, lời nhắn và dịp gửi; sửa mà giữ đúng dữ liệu văn bản.",
    problem:
      "Một lớp muốn làm thiệp gửi bạn học. Nội dung do người dùng gõ phải hiện nguyên văn; dịp Chúc mừng/Cảm ơn quyết định tiêu đề mẫu.",
    outcome:
      "Nội dung và tiêu đề thiệp cập nhật theo lựa chọn, không diễn giải HTML nhập vào.",
    fields: [
      { id: "nguoi-nhan", variable: "oNguoiNhan", label: "Người nhận" },
      {
        id: "loi-chuc",
        variable: "oLoiChuc",
        label: "Lời nhắn",
        tag: "textarea",
        html: '<textarea id="loi-chuc" rows="3"></textarea>',
      },
      {
        id: "dip-gui",
        variable: "oDipGui",
        label: "Dịp gửi",
        tag: "select",
        html: '<select id="dip-gui"><option value="chuc-mung">Chúc mừng</option><option value="cam-on">Cảm ơn</option></select>',
      },
    ],
    invalid: "oNguoiNhan.value.trim() === '' || oLoiChuc.value.trim() === ''",
    invalidMessage: "Nhập người nhận và lời nhắn.",
    extraCreate:
      "const tieuDe = document.createElement('h3'); tieuDe.id = 'tieu-de-thiep'; banGhi.prepend(tieuDe);",
    extraRender:
      "document.getElementById('tieu-de-thiep').textContent = oDipGui.value === 'cam-on' ? 'Cảm ơn bạn' : 'Chúc mừng bạn';\n  document.getElementById('ban-ghi').setAttribute('data-dip', oDipGui.value);",
    css: '#ban-ghi[data-dip="cam-on"]{border-color:#1f7650}#ban-ghi[data-dip="chuc-mung"]{border-color:#ad7d17}',
    tests: [
      test(
        "CREATE: thiệp có người nhận và nhãn dịp",
        [
          input("#nguoi-nhan", "An"),
          input("#loi-chuc", "Chúc bạn học tốt!"),
          click("#tao"),
        ],
        [
          { selector: "#tieu-de-thiep", text: "Chúc mừng bạn" },
          { selector: "#gia-tri-nguoi-nhan", text: "Người nhận: An" },
        ],
      ),
      test(
        "READ: giữ dữ liệu thiệp đã lưu",
        [click("#doc")],
        [{ selector: "#ban-doc", includes: "Chúc bạn học tốt!" }],
      ),
      test(
        "UPDATE: đổi dịp và giữ văn bản an toàn",
        [
          change("#dip-gui", "cam-on"),
          input("#loi-chuc", "<b>Cảm ơn</b>"),
          click("#sua"),
        ],
        [
          { selector: "#tieu-de-thiep", text: "Cảm ơn bạn" },
          { selector: "#gia-tri-loi-chuc", text: "Lời nhắn: <b>Cảm ơn</b>" },
          { selector: "#ban-ghi b", count: 0 },
          { selector: "#ban-ghi", count: 1 },
        ],
      ),
      test(
        "Validation: không sửa người nhận thành rỗng",
        [input("#nguoi-nhan", "   "), click("#sua")],
        [{ selector: "#gia-tri-nguoi-nhan", text: "Người nhận: An" }],
        "validation",
      ),
    ],
    domainExplanation:
      "Dịp gửi được chọn trong dữ liệu cho phép; textContent giữ lời nhắn nguyên văn kể cả dấu < và >. Lớp trình bày không thay thế dữ liệu CRUD.",
    practice:
      "Đưa cập nhật tiêu đề vào dienNoiDung để đổi dịp có hiệu lực khi Sửa.",
    challengeTitle: "Chữ ký người gửi",
    challenge: "Thêm tên người gửi và phần chữ ký cuối thiệp.",
    challengeCriteria:
      "Không nhận chữ ký trắng và không dùng innerHTML với dữ liệu nhập.",
    errorSymptom: "Lời nhắn có <b> biến thành thẻ thật.",
    errorCause: "Dựng thiệp bằng HTML nối trực tiếp dữ liệu người dùng.",
    errorDiagnose: "Nhập <b>Cảm ơn</b> rồi xem cây DOM.",
    errorHint: "Bài này cần văn bản, không cần trình biên tập HTML.",
    errorFix: "Gán textContent lên từng phần tử đã tạo.",
    question: "Lựa chọn Dịp gửi nên được phản ánh lúc nào?",
    options: [
      "Khi CREATE hoặc UPDATE lưu dữ liệu vào thiệp.",
      "Chỉ khi xóa thiệp.",
      "Tự động mỗi giây dù chưa lưu.",
      "Chỉ khi mở Console.",
    ],
    answerExplanation:
      "Bản nháp trong form và thiệp đã lưu là hai trạng thái khác nhau; hành vi lưu phải rõ ràng.",
    teach:
      "Đổi lựa chọn mà chưa Sửa, hỏi thiệp hiện tại có được tự thay không.",
    related: ["p09", "p10", "p31"],
  }),
);

function collection(c) {
  const html = `<section class="card" aria-labelledby="ten-bai"><h2 id="ten-bai">${c.title}</h2>\n${c.fields.map((f) => `  <label for="${f.id}">${f.label}</label>\n  ${f.html || '<input id="' + f.id + '" type="' + (f.type || "text") + '">'}`).join("\n")}\n  <button id="nut-them" type="button">Thêm ${c.entity}</button>\n  ${c.extraHTML || ""}\n  <p id="bao" role="status">Chưa có dữ liệu.</p>\n  <output id="tong">0 mục</output>\n  <ul id="danh-sach" aria-label="Danh sách ${c.entity}"></ul>\n  <p id="ban-doc">Chưa đọc.</p>\n</section>`;
  const selections = c.fields
    .map(
      (f) =>
        "const " + f.variable + " = document.getElementById('" + f.id + "');",
    )
    .join("\n");
  const listeners = [
    map(
      "#nut-them",
      "click",
      "them" + c.fn,
      "Tạo một mục với dữ liệu đã kiểm tra.",
    ),
    map(
      ".nut-doc",
      "click",
      "doc" + c.fn,
      c.readResult || "Đọc đúng mục chứa nút được click.",
    ),
    map(
      ".nut-sua",
      "click",
      "sua" + c.fn,
      "Sửa đúng mục từ bản nháp ở ô nhập.",
    ),
    map(
      ".nut-xoa",
      "click",
      "xoa" + c.fn,
      "Xóa đúng mục, giữ các mục còn lại.",
    ),
    ...(c.mappings || []),
  ];
  const js = `// Bài toán: ${c.description}
// STEP 1: SELECT — Chọn đầu vào và vùng danh sách dùng chung
${selections}
const danhSach = document.getElementById('danh-sach');
const bao = document.getElementById('bao');
const banDoc = document.getElementById('ban-doc');
const tong = document.getElementById('tong');
let soThuTu = 0;
${c.extraSelect || ""}
// STEP 2: LISTEN — Nút Thêm có sẵn; nút trong từng mục được gắn lúc tạo
document.getElementById('nut-them').addEventListener('click', them${c.fn});
${c.extraListen || ""}
// STEP 3: HANDLE — CRUD trên đúng mục do currentTarget và closest xác định
function hopLe(mucHienTai) {
  if (${c.invalid}) { bao.textContent = '${c.invalidMessage}'; return false; }
  ${c.unique || ""}
  return true;
}

function them${c.fn}() {
  if (!hopLe(null)) return;
  soThuTu++;
  const muc = document.createElement('li'); muc.className = 'muc card'; muc.id = 'muc-' + soThuTu;
  const duLieu = document.createElement('div'); duLieu.className = 'du-lieu'; muc.append(duLieu);
${c.fields.map((f) => "  const p" + f.variable + " = document.createElement('p'); p" + f.variable + ".className = 'truong-" + f.id + "'; duLieu.append(p" + f.variable + ");").join("\n")}
  ${c.extraCreate || ""}
  const nutDoc = document.createElement('button'); nutDoc.type = 'button'; nutDoc.className = 'nut-doc'; nutDoc.textContent = '${c.readLabel || "Đọc"}';
  const nutSua = document.createElement('button'); nutSua.type = 'button'; nutSua.className = 'nut-sua'; nutSua.textContent = 'Sửa';
  const nutXoa = document.createElement('button'); nutXoa.type = 'button'; nutXoa.className = 'nut-xoa'; nutXoa.textContent = 'Xóa';
  muc.append(nutDoc, nutSua, nutXoa);
  nutDoc.addEventListener('click', doc${c.fn});
  nutSua.addEventListener('click', sua${c.fn});
  nutXoa.addEventListener('click', xoa${c.fn});
  ${c.extraAttach || ""}
  danhSach.append(muc); ghiDuLieu(muc); capNhatThongKe(); bao.textContent = 'Đã thêm.';
}
function ghiDuLieu(muc) {
${c.fields.map((f) => "  muc.dataset." + f.key + " = " + (f.read || f.variable + ".value.trim()") + ";\n  muc.querySelector('.truong-" + f.id + "').textContent = '" + f.label + ": ' + muc.dataset." + f.key + ";").join("\n")}
  ${c.extraRender || ""}
}
function doc${c.fn}(event) {
  const muc = event.currentTarget.closest('.muc');
  banDoc.textContent = muc.querySelector('.du-lieu').textContent;
  ${c.extraRead || ""}
}
function sua${c.fn}(event) {
  const muc = event.currentTarget.closest('.muc');
  if (!hopLe(muc)) return;
  ghiDuLieu(muc); capNhatThongKe(); bao.textContent = 'Đã sửa đúng mục.';
}
function xoa${c.fn}(event) {
  const muc = event.currentTarget.closest('.muc');
  muc.remove(); banDoc.textContent = 'Chưa đọc.'; capNhatThongKe(); bao.textContent = 'Đã xóa đúng mục.';
}
function capNhatThongKe() {
  ${c.statistics || "tong.textContent = danhSach.children.length + ' mục';"}
  ${c.afterChange || ""}
}
${c.extraHandle || ""}`;
  const tests = [
    test(
      "Validation: không thêm dữ liệu trắng",
      [click("#nut-them")],
      [{ selector: "#danh-sach .muc", count: 0 }],
      "validation",
    ),
    ...c.tests,
    test(
      "DELETE: xóa nốt mục thứ hai và làm rỗng danh sách",
      [click("#muc-2 .nut-xoa")],
      [
        { selector: "#danh-sach .muc", count: 0 },
        { selector: "#ban-doc", text: "Chưa đọc." },
      ],
    ),
  ];
  return {
    id: "p" + c.number,
    number: c.number,
    slug: c.slug,
    title: c.title,
    level: 2,
    description: c.description,
    estimatedTime: 40,
    prerequisites: c.prerequisites || ["p13", "p18"],
    realWorldProblem: c.problem,
    learningOutcomes: [
      "Tạo nhiều " + c.entity + " độc lập và đọc đúng mục.",
      "Sửa hoặc xóa mục thứ hai mà không thay mục đầu ngoài ý muốn.",
      c.outcome,
      "Gắn sự kiện cho phần tử mới tạo và kiểm tra rỗng trước khi ghi dữ liệu.",
    ],
    crudType: "dom",
    crudOperations: listeners.slice(0, 4).map((m, i) => ({
      operation: ["CREATE", "READ", "UPDATE", "DELETE"][i],
      action: m.result,
      input:
        i === 0 || i === 2
          ? c.fields.map((f) => f.label).join(", ")
          : "Mục chứa nút đang được kích hoạt.",
      result: m.result,
      element: m.element,
      event: m.event,
      handler: m.handler,
      test: tests
        .filter((t) =>
          t.name.startsWith(["CREATE", "READ", "UPDATE", "DELETE"][i]),
        )
        .map((t) => t.name)
        .join("; "),
    })),
    domConcepts: [
      "getElementById",
      "createElement",
      "append",
      "textContent",
      "dataset",
      "querySelector",
      "closest",
      "remove",
      ...(c.concepts || []),
    ],
    languageConcepts: [
      "const",
      "let",
      "function",
      "if",
      "return",
      "number",
      ...(c.language || []),
    ],
    foundationIds: c.foundations || [
      "f-functions",
      "f-conditionals",
      "f-objects",
    ],
    uiElements: [
      ...c.fields.map((f) =>
        el(
          f.id,
          f.tag || "input",
          "Bản nháp",
          f.label + " được đọc khi Thêm hoặc Sửa một mục.",
        ),
      ),
      el("nut-them", "button", "CREATE", "Một nút tạo mục mới."),
      el(
        "danh-sach",
        "ul",
        "Danh sách",
        "Mỗi li.muc có nút Đọc/Sửa/Xóa riêng.",
      ),
      el("ban-doc", "p", "READ", "Thông tin của đúng mục được đọc."),
      el(
        "bao",
        "p",
        "Phản hồi",
        "Lý do dữ liệu bị từ chối hoặc kết quả thao tác.",
      ),
      el(
        "tong",
        "output",
        "Thống kê",
        c.statDescription || "Cập nhật sau các thao tác thay đổi danh sách.",
      ),
    ],
    eventMappings: listeners,
    step1: {
      explanation:
        "Tìm các ô " +
        c.fields.map((f) => f.id).join(", ") +
        " và ul#danh-sach. Chưa chọn được nút trong một mục chưa tạo; các nút động được dựng cùng li. Mỗi li có ID ổn định muc-1, muc-2... để quan sát, không dùng số thứ tự hiển thị làm danh tính dữ liệu.",
      focus: c.fields.map((f) => f.id).concat(["danh-sach", "ban-doc", "tong"]),
    },
    step2: {
      explanation:
        "Nút Thêm nhận listener ngay tại STEP 2. Trong them" +
        c.fn +
        ", từng nút mới được gắn named handler sau khi createElement. event.currentTarget là nút chứa listener; closest('.muc') tìm đúng bản ghi của nút ấy. Đây là nơi số lượng phần tử tăng động, nên chỉ gắn listener vào các nút có sẵn lúc tải trang là chưa đủ. " +
        (c.listenExplanation || ""),
      focus: listeners.map((m) => m.handler),
    },
    step3: {
      explanation:
        "hopLe chặn dữ liệu sai. CREATE tạo li và các vùng văn bản bằng createElement. ghiDuLieu đặt dataset làm dữ liệu thuộc mục, rồi render bằng textContent. READ lấy đúng li, UPDATE sửa đúng li từ đầu vào và DELETE gỡ đúng li. " +
        c.domainExplanation,
      focus: [
        "function hopLe",
        "function them" + c.fn,
        "function ghiDuLieu",
        "function sua" + c.fn,
        "function xoa" + c.fn,
      ],
    },
    html,
    css:
      "#danh-sach{list-style:none;padding:0}.du-lieu p{margin:5px 0}.muc button{font-size:14px}" +
      (c.css || ""),
    js,
    starterCode:
      "// Bài toán: " +
      c.description +
      "\n// STEP 1: SELECT\n" +
      selections +
      "\nconst danhSach = document.getElementById('danh-sach');\n// STEP 2: LISTEN\n// TODO: Gắn nút Thêm. Nút động phải gắn listener khi tạo.\n// STEP 3: HANDLE\nfunction them" +
      c.fn +
      "() {\n  // TODO: kiểm tra dữ liệu, tạo li và các nút Đọc/Sửa/Xóa.\n}\n// TODO: Viết handler sửa/xóa dựa trên đúng mục chứa nút.",
    brokenCode: js.replace(
      "function sua" +
        c.fn +
        "(event) {\n  const muc = event.currentTarget.closest('.muc');",
      "function sua" +
        c.fn +
        "(event) {\n  const muc = danhSach.firstElementChild;",
    ),
    practiceTasks: [
      "Tạo hai mục thật và gắn named listener cho từng nút mới.",
      "Dùng currentTarget.closest để sửa mục thứ hai từ dữ liệu mới mà mục đầu không đổi.",
      c.practice,
      "Xóa một mục giữa danh sách; ID của mục còn lại không bị đổi để lấp chỗ.",
    ],
    challenges: [
      {
        title: c.challengeTitle,
        task: c.challenge,
        criteria: [
          c.challengeCriteria,
          "Tạo/đọc/sửa/xóa đúng mục và không nhận dữ liệu trắng.",
          "Nội dung nhập không được diễn giải thành HTML tùy ý.",
        ],
      },
    ],
    commonMistakes: [
      {
        step: 2,
        symptom: "Nút của mục được thêm sau không có tác dụng.",
        cause:
          "Chỉ truy vấn/gắn sự kiện vào danh sách nút cũ trước khi mục mới tồn tại.",
        diagnose:
          "Thêm hai mục, kiểm tra listener và Event Log của nút thứ hai.",
        hint: "Nút được tạo khi nào thì cần được gắn sự kiện sau khi tồn tại.",
        fix: "Gắn listener named handler ngay trong hàm tạo hoặc học event delegation ở cấp sau.",
      },
      {
        step: 3,
        symptom: "Sửa mục thứ hai nhưng mục đầu thay đổi.",
        cause:
          "Dùng querySelector đầu danh sách thay vì tìm mục chứa currentTarget.",
        diagnose:
          "Tạo hai dữ liệu khác nhau; sửa mục thứ hai và đối chiếu cả hai.",
        hint: "Nguồn sự kiện mang dấu vết đối tượng đang được thao tác.",
        fix: "const muc = event.currentTarget.closest('.muc');",
      },
      {
        step: 3,
        symptom: c.errorSymptom,
        cause: c.errorCause,
        diagnose: c.errorDiagnose,
        hint: c.errorHint,
        fix: c.errorFix,
      },
    ],
    checks: [
      check(c.question, c.options, c.answerExplanation),
      check(
        "Vì sao nút Sửa mới tạo cần được gắn sự kiện?",
        [
          "Nó chưa tồn tại khi mã SELECT các phần tử ban đầu chạy.",
          "Mọi nút tự biết phải gọi hàm nào.",
          "createElement luôn tự gắn handler theo nhãn.",
          "HTML không cho nút hoạt động bằng bàn phím.",
        ],
        "Tạo DOM và gắn hành vi là hai việc; phải nối đúng tại thời điểm nút tồn tại.",
      ),
      check(
        "Click Sửa ở mục thứ hai nên dùng tham chiếu nào?",
        [
          "event.currentTarget.closest('.muc')",
          "Luôn danhSach.firstElementChild",
          "Luôn document.body",
          "Nhãn chữ Sửa trong mọi mục",
        ],
        "closest đi từ nút có listener đến đúng mục chứa nó, không giả định mục đầu.",
      ),
    ],
    testCases: tests,
    assessmentRubric: rubric,
    checklist: [
      "Tạo được ít nhất hai mục độc lập.",
      "READ đọc đúng đối tượng đã lưu.",
      "UPDATE mục thứ hai giữ nguyên mục đầu.",
      "DELETE một mục giữ mục khác.",
      c.outcome,
      "Dữ liệu trắng hoặc sai quy tắc bị từ chối.",
    ],
    relatedLessons: c.related || ["p13", "p57"],
    glossaryReferences: [
      "getElementById",
      "createElement",
      "addEventListener",
      "currentTarget",
      "closest",
      "dataset",
      "textContent",
      "remove",
      ...(c.glossary || []),
    ],
    teacherNotes: {
      sequence: [
        "Cho tạo hai mục khác nhau trước khi mở mã.",
        "Dùng màu đánh dấu input chung và mỗi li động.",
        c.teach,
        "Đổi hai mục có cùng nhãn để chứng minh danh tính không dựa trên text.",
      ],
      questions: [
        c.question,
        "Nếu chọn phần tử đầu thay currentTarget thì thao tác nào bị sai?",
        "Sự kiện của nút mới được đăng ký ở đâu?",
      ],
      extension: c.challenge,
    },
    storage: false,
    mockApi: false,
  };
}

PROBLEMS.push(
  collection({
    number: 21,
    slug: "todo-list",
    title: "To-do List",
    entity: "công việc",
    fn: "CongViec",
    description: "Quản lý nhiều việc cần làm và đếm việc đã hoàn thành.",
    problem:
      "Người học có nhiều đầu việc độc lập. Mỗi việc cần thêm, đọc, đổi tên, xóa và đánh dấu hoàn thành mà không tác động nhầm hàng xóm.",
    outcome:
      "Trạng thái hoàn thành thuộc từng việc và thống kê cập nhật sau xóa.",
    fields: [
      {
        id: "cong-viec",
        variable: "oCongViec",
        label: "Công việc",
        key: "ten",
      },
    ],
    invalid: "oCongViec.value.trim() === ''",
    invalidMessage: "Hãy nhập tên công việc.",
    extraCreate:
      "const nutXong = document.createElement('button'); nutXong.type = 'button'; nutXong.className = 'nut-xong'; nutXong.textContent = 'Đánh dấu xong'; muc.append(nutXong);",
    extraAttach: "nutXong.addEventListener('click', doiTrangThaiViec);",
    extraHandle:
      "function doiTrangThaiViec(event) {\n  const muc = event.currentTarget.closest('.muc');\n  const xong = muc.classList.toggle('done');\n  event.currentTarget.textContent = xong ? 'Chưa xong' : 'Đánh dấu xong';\n  capNhatThongKe();\n}",
    statistics:
      "const daXong = danhSach.querySelectorAll('.muc.done').length;\n  tong.textContent = daXong + '/' + danhSach.children.length + ' việc xong';",
    mappings: [
      map(
        ".nut-xong",
        "click",
        "doiTrangThaiViec",
        "Đổi hoàn thành của đúng việc.",
      ),
    ],
    tests: [
      test(
        "CREATE: hai việc độc lập",
        [
          input("#cong-viec", "Ôn SELECT"),
          click("#nut-them"),
          input("#cong-viec", "Ôn LISTEN"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          {
            selector: "#muc-1 .truong-cong-viec",
            text: "Công việc: Ôn SELECT",
          },
        ],
      ),
      test(
        "READ: việc thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Ôn LISTEN" }],
      ),
      test(
        "UPDATE: chỉ sửa việc thứ hai",
        [input("#cong-viec", "Ôn HANDLE"), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#muc-2 .truong-cong-viec",
            text: "Công việc: Ôn HANDLE",
          },
          {
            selector: "#muc-1 .truong-cong-viec",
            text: "Công việc: Ôn SELECT",
          },
        ],
      ),
      test(
        "Validation: không sửa việc thành khoảng trắng",
        [input("#cong-viec", "   "), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#muc-2 .truong-cong-viec",
            text: "Công việc: Ôn HANDLE",
          },
        ],
        "validation",
      ),
      test(
        "UPDATE nghiệp vụ: hoàn thành việc đầu",
        [click("#muc-1 .nut-xong")],
        [
          { selector: "#muc-1.done", count: 1 },
          { selector: "#muc-2.done", count: 0 },
          { selector: "#tong", text: "1/2 việc xong" },
        ],
        "domain",
      ),
      test(
        "DELETE: xóa việc đầu, giữ việc sau và thống kê",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2", count: 1 },
          { selector: "#tong", text: "0/1 việc xong" },
        ],
      ),
    ],
    domainExplanation:
      "Trạng thái done nằm trên từng li, không nằm trên toàn danh sách. Thống kê tính lại sau đánh dấu, sửa, thêm và xóa.",
    practice: "Bổ sung nút hoàn thành riêng cho mỗi việc rồi đồng bộ thống kê.",
    challengeTitle: "Lọc việc chưa xong",
    challenge: "Thêm bộ lọc Tất cả/Chưa xong, không xóa dữ liệu khi lọc.",
    challengeCriteria: "Bỏ lọc phải thấy lại mọi mục chưa bị DELETE.",
    errorSymptom: "Hoàn thành một việc nhưng cả danh sách cùng gạch ngang.",
    errorCause: "Đặt class done lên ul thay vì li chứa nút.",
    errorDiagnose: "Xem class thay đổi thuộc nút nào trong cây DOM.",
    errorHint: "Đích trạng thái phải là đối tượng công việc cụ thể.",
    errorFix: "event.currentTarget.closest('.muc').classList.toggle('done')",
    question: "Tại sao xóa một việc xong phải tính lại thống kê?",
    options: [
      "Vì tổng số việc và số việc xong có thể cùng thay đổi.",
      "Vì chỉ màu chữ cần đổi.",
      "Vì DELETE tự tăng tổng.",
      "Vì dữ liệu không bao giờ bị gỡ.",
    ],
    answerExplanation:
      "Thống kê là dữ liệu dẫn xuất từ danh sách hiện tại, không phải số cố định.",
    teach: "Đánh dấu việc đầu rồi xóa chính việc ấy để thử thống kê giảm đúng.",
    related: ["p13", "p18", "p57"],
  }),
);

PROBLEMS.push(
  collection({
    number: 22,
    slug: "shopping-list",
    title: "Shopping List",
    entity: "món cần mua",
    fn: "MonMua",
    description:
      "Lập danh sách mua sắm có số lượng nguyên dương và tổng số đơn vị cần mua.",
    problem:
      "Tên món chưa đủ cho danh sách mua đồ: mỗi món cần số lượng. Sửa số lượng một dòng phải cập nhật tổng mà không đổi các dòng khác.",
    outcome: "Số lượng là số nguyên dương, tổng đơn vị thay đổi theo CRUD.",
    fields: [
      { id: "ten-mon", variable: "oTenMon", label: "Món", key: "ten" },
      {
        id: "so-luong",
        variable: "oSoLuong",
        label: "Số lượng",
        key: "soLuong",
        type: "number",
        read: "Number(oSoLuong.value)",
      },
    ],
    invalid:
      "oTenMon.value.trim() === '' || !Number.isInteger(Number(oSoLuong.value)) || Number(oSoLuong.value) < 1",
    invalidMessage: "Nhập tên món và số lượng nguyên dương.",
    statistics:
      "let soDonVi = 0;\n  for (const muc of danhSach.children) soDonVi += Number(muc.dataset.soLuong);\n  tong.textContent = soDonVi + ' đơn vị';",
    tests: [
      test(
        "CREATE: hai món với số lượng riêng",
        [
          input("#ten-mon", "Bút"),
          input("#so-luong", "2"),
          click("#nut-them"),
          input("#ten-mon", "Vở"),
          input("#so-luong", "3"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          { selector: "#tong", text: "5 đơn vị" },
        ],
      ),
      test(
        "READ: số lượng lưu của món thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Số lượng: 3" }],
      ),
      test(
        "UPDATE: sửa riêng món thứ hai",
        [
          input("#ten-mon", "Vở A5"),
          input("#so-luong", "4"),
          click("#muc-2 .nut-sua"),
        ],
        [
          { selector: "#muc-1 .truong-ten-mon", text: "Món: Bút" },
          { selector: "#muc-2 .truong-so-luong", text: "Số lượng: 4" },
          { selector: "#tong", text: "6 đơn vị" },
        ],
      ),
      test(
        "Validation: từ chối số lượng0",
        [input("#so-luong", "0"), click("#muc-2 .nut-sua")],
        [
          { selector: "#muc-2 .truong-so-luong", text: "Số lượng: 4" },
          { selector: "#tong", text: "6 đơn vị" },
        ],
        "validation",
      ),
      test(
        "DELETE: bỏ món đầu trừ đúng số lượng",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-2", count: 1 },
          { selector: "#tong", text: "4 đơn vị" },
        ],
      ),
    ],
    domainExplanation:
      "dataset lưu chuỗi; thống kê phải chuyển Number khi cộng. Số dòng và tổng số đơn vị là hai chỉ số khác nhau.",
    practice:
      "Viết tổng bằng cách duyệt dữ liệu số lượng hiện tại của từng li.",
    challengeTitle: "Đánh dấu đã mua",
    challenge: "Thêm trạng thái Đã mua và tổng đơn vị chưa mua.",
    challengeCriteria:
      "Số lượng của dòng đã mua vẫn được giữ khi đổi lại chưa mua.",
    errorSymptom: "Tổng thành23thay vì5.",
    errorCause: "Cộng trực tiếp hai chuỗi dataset.",
    errorDiagnose: "Log typeof của muc.dataset.soLuong trước phép cộng.",
    errorHint: "Tại ranh giới số học cần chuyển Number rõ ràng.",
    errorFix: "soDonVi += Number(muc.dataset.soLuong);",
    question: "Vì sao danhSach.children.length không phải tổng đơn vị mua?",
    options: [
      "Vì mỗi dòng có thể có số lượng lớn hơn1.",
      "Vì length luôn là chuỗi.",
      "Vì mỗi dòng không thể có dữ liệu.",
      "Vì tổng luôn bằng0.",
    ],
    answerExplanation:
      "Đếm dòng chỉ cho số loại món; phải cộng số lượng để có tổng đơn vị.",
    teach: "Dùng2món có số lượng2và3để phân biệt hai phép đếm.",
    foundations: ["f-numbers", "f-loops"],
    related: ["p19", "p33"],
  }),
);

PROBLEMS.push(
  collection({
    number: 23,
    slug: "danh-sach-sinh-vien",
    title: "Danh sách sinh viên",
    entity: "sinh viên",
    fn: "SinhVien",
    description:
      "Quản lý danh sách theo mã sinh viên duy nhất, kể cả khi cập nhật mã.",
    problem:
      "Hai sinh viên có thể trùng tên nhưng không được dùng chung mã. Khi sửa một sinh viên, mã hiện tại của chính họ phải vẫn được chấp nhận.",
    outcome:
      "Ngăn trùng mã khi thêm hoặc sửa mà không cấm giữ mã của chính mục hiện tại.",
    fields: [
      { id: "ho-ten-sv", variable: "oHoTen", label: "Họ tên", key: "ten" },
      { id: "ma-sinh-vien", variable: "oMa", label: "Mã", key: "ma" },
    ],
    invalid: "oHoTen.value.trim() === '' || oMa.value.trim() === ''",
    invalidMessage: "Họ tên và mã không được rỗng.",
    unique:
      "for (const muc of danhSach.children) {\n    if (muc !== mucHienTai && muc.dataset.ma === oMa.value.trim()) { bao.textContent = 'Mã sinh viên đã tồn tại.'; return false; }\n  }",
    tests: [
      test(
        "CREATE: hai người có mã khác nhau",
        [
          input("#ho-ten-sv", "Linh"),
          input("#ma-sinh-vien", "SV101"),
          click("#nut-them"),
          input("#ho-ten-sv", "Minh"),
          input("#ma-sinh-vien", "SV102"),
          click("#nut-them"),
        ],
        [{ selector: "#danh-sach .muc", count: 2 }],
      ),
      test(
        "Validation: không thêm trùng mã",
        [
          input("#ho-ten-sv", "Người thứ ba"),
          input("#ma-sinh-vien", "SV101"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          { selector: "#bao", text: "Mã sinh viên đã tồn tại." },
        ],
        "validation",
      ),
      test(
        "READ: đúng mã người thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "SV102" }],
      ),
      test(
        "Validation: sửa sang mã người khác bị từ chối",
        [
          input("#ho-ten-sv", "Minh mới"),
          input("#ma-sinh-vien", "SV101"),
          click("#muc-2 .nut-sua"),
        ],
        [{ selector: "#muc-2 .truong-ma-sinh-vien", text: "Mã: SV102" }],
        "validation",
      ),
      test(
        "UPDATE: giữ mã của chính người đang sửa",
        [input("#ma-sinh-vien", "SV102"), click("#muc-2 .nut-sua")],
        [
          { selector: "#muc-2 .truong-ho-ten-sv", text: "Họ tên: Minh mới" },
          { selector: "#muc-1 .truong-ho-ten-sv", text: "Họ tên: Linh" },
        ],
      ),
      test(
        "DELETE: xóa người đầu, không xóa người sau",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2 .truong-ma-sinh-vien", text: "Mã: SV102" },
        ],
      ),
    ],
    domainExplanation:
      "Validator duyệt các mục trừ mucHienTai. CREATE truyền null nên kiểm tra toàn danh sách; UPDATE loại chính mục đang sửa khỏi xung đột.",
    practice: "Bổ sung kiểm tra trùng mã có ngoại lệ cho mục hiện tại.",
    challengeTitle: "Tìm theo mã",
    challenge: "Thêm ô tìm chính xác mã sinh viên và thông báo Không tìm thấy.",
    challengeCriteria: "Tìm kiếm không sửa hoặc xóa dữ liệu danh sách.",
    errorSymptom: "Không thể sửa tên nếu giữ nguyên mã.",
    errorCause:
      "Validator xem chính bản ghi đang sửa là một bản ghi trùng khác.",
    errorDiagnose:
      "So sánh tham chiếu muc với mucHienTai trước điều kiện trùng.",
    errorHint: "Khác mục hiện tại mới được tính là xung đột.",
    errorFix: "muc !== mucHienTai && muc.dataset.ma === oMa.value.trim()",
    question: "Hai người cùng tên có nhất thiết là trùng dữ liệu không?",
    options: [
      "Không; quy tắc nhận diện ở bài này là mã sinh viên.",
      "Có; mọi tên phải duy nhất.",
      "Có; phải xóa cả hai.",
      "Không cần mã khi đã có tên.",
    ],
    answerExplanation:
      "Danh tính nghiệp vụ phải được thiết kế rõ; tên hiển thị không đủ để thay mã.",
    teach: "Cho hai tên giống nhau nhưng mã khác để kiểm chứng định danh.",
    related: ["p15", "p59"],
  }),
);

PROBLEMS.push(
  collection({
    number: 24,
    slug: "danh-sach-ban-be",
    title: "Danh sách bạn bè",
    entity: "người bạn",
    fn: "BanBe",
    description: "Phân nhóm bạn bè và lọc danh sách mà không xóa dữ liệu.",
    problem:
      "Một danh bạ nhỏ cần tách bạn học với gia đình. Lọc chỉ thay những mục được nhìn thấy; khi bỏ lọc, dữ liệu phải hiện lại.",
    outcome: "Sửa nhóm một người và áp dụng bộ lọc theo dữ liệu mới.",
    fields: [
      { id: "ten-ban", variable: "oTenBan", label: "Tên", key: "ten" },
      {
        id: "nhom-ban",
        variable: "oNhom",
        label: "Nhóm",
        key: "nhom",
        tag: "select",
        html: '<select id="nhom-ban"><option value="ban-hoc">Bạn học</option><option value="gia-dinh">Gia đình</option></select>',
      },
    ],
    invalid: "oTenBan.value.trim() === ''",
    invalidMessage: "Nhập tên người bạn.",
    extraHTML:
      '<label for="loc-nhom">Lọc nhóm</label><select id="loc-nhom"><option value="all">Tất cả</option><option value="ban-hoc">Bạn học</option><option value="gia-dinh">Gia đình</option></select>',
    extraSelect: "const locNhom = document.getElementById('loc-nhom');",
    extraListen: "locNhom.addEventListener('change', locTheoNhom);",
    afterChange: "locTheoNhom();",
    extraHandle:
      "function locTheoNhom() {\n  for (const muc of danhSach.children) muc.hidden = locNhom.value !== 'all' && muc.dataset.nhom !== locNhom.value;\n}",
    mappings: [
      map(
        "#loc-nhom",
        "change",
        "locTheoNhom",
        "Ẩn/hiện theo nhóm, không gỡ dữ liệu.",
      ),
    ],
    tests: [
      test(
        "CREATE: bạn ở hai nhóm",
        [
          input("#ten-ban", "Linh"),
          click("#nut-them"),
          input("#ten-ban", "Bà Mai"),
          change("#nhom-ban", "gia-dinh"),
          click("#nut-them"),
        ],
        [{ selector: "#danh-sach .muc", count: 2 }],
      ),
      test(
        "READ: xem người thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Bà Mai" }],
      ),
      test(
        "READ nghiệp vụ: lọc không làm mất dữ liệu",
        [change("#loc-nhom", "ban-hoc")],
        [
          { selector: "#muc-1", visible: true },
          { selector: "#muc-2", visible: false },
          { selector: "#danh-sach .muc", count: 2 },
        ],
        "domain",
      ),
      test(
        "UPDATE: đổi tên và nhóm của mục thứ hai",
        [
          change("#loc-nhom", "all"),
          input("#ten-ban", "Mai"),
          change("#nhom-ban", "ban-hoc"),
          click("#muc-2 .nut-sua"),
        ],
        [
          { selector: "#muc-1 .truong-ten-ban", text: "Tên: Linh" },
          { selector: "#muc-2 .truong-nhom-ban", text: "Nhóm: ban-hoc" },
        ],
      ),
      test(
        "READ nghiệp vụ: bộ lọc dùng nhóm sau cập nhật",
        [change("#loc-nhom", "ban-hoc")],
        [
          { selector: "#muc-1", visible: true },
          { selector: "#muc-2", visible: true },
        ],
        "domain",
      ),
      test(
        "Validation: tên trắng giữ dữ liệu",
        [input("#ten-ban", "   "), click("#muc-2 .nut-sua")],
        [{ selector: "#muc-2 .truong-ten-ban", text: "Tên: Mai" }],
        "validation",
      ),
      test(
        "DELETE: xóa đúng bạn đầu",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2", count: 1 },
        ],
      ),
    ],
    domainExplanation:
      "hidden là trạng thái nhìn thấy, không phải DELETE. Khi dữ liệu nhóm đổi, bộ lọc được áp dụng lại từ dataset mới.",
    practice: "Thêm change listener trên bộ lọc rồi gọi lại sau CREATE/UPDATE.",
    challengeTitle: "Đếm số người đang nhìn thấy",
    challenge: "Hiển thị số mục đang hiện riêng với tổng số mục lưu.",
    challengeCriteria: "Ẩn không làm giảm tổng số dữ liệu trong danh bạ.",
    errorSymptom: "Bỏ lọc không thấy lại bạn.",
    errorCause: "Dùng remove để lọc dữ liệu.",
    errorDiagnose: "Đối chiếu số li trong cây DOM trước/sau lọc.",
    errorHint: "Lọc tạm chỉ nên thay hidden.",
    errorFix: "muc.hidden = điều kiện không phù hợp;",
    question: "Lọc Gia đình có nên xóa các bạn học không?",
    options: [
      "Không; chỉ đổi trạng thái hiển thị.",
      "Có; lọc chính là DELETE.",
      "Có; có thể tạo lại dữ liệu từ tên nhóm.",
      "Không; nhưng phải sửa tên bạn.",
    ],
    answerExplanation:
      "READ theo bộ lọc là một góc nhìn dữ liệu, không phá hủy các đối tượng không khớp.",
    teach: "Mở cây DOM khi lọc để nhìn các mục ẩn vẫn tồn tại.",
    related: ["p05", "p16"],
  }),
);

PROBLEMS.push(
  collection({
    number: 25,
    slug: "danh-sach-sach",
    title: "Danh sách sách",
    entity: "cuốn sách",
    fn: "Sach",
    description: "Quản lý tên/tác giả và theo dõi sách đã đọc trên từng mục.",
    problem:
      "Người đọc có nhiều sách, cần cập nhật tác giả hoặc tên và biết mình đã đọc cuốn nào. Sửa thông tin không được làm mất dấu đã đọc.",
    outcome: "Trạng thái đã đọc gắn đúng cuốn và vẫn giữ khi sửa thông tin.",
    fields: [
      { id: "ten-sach", variable: "oTenSach", label: "Sách", key: "ten" },
      { id: "tac-gia", variable: "oTacGia", label: "Tác giả", key: "tacGia" },
    ],
    invalid: "oTenSach.value.trim() === '' || oTacGia.value.trim() === ''",
    invalidMessage: "Nhập tên sách và tác giả.",
    extraCreate:
      "const nutDaDoc = document.createElement('button'); nutDaDoc.type = 'button'; nutDaDoc.className = 'nut-da-doc'; nutDaDoc.textContent = 'Đánh dấu đã đọc'; muc.append(nutDaDoc);",
    extraAttach: "nutDaDoc.addEventListener('click', doiDaDoc);",
    extraHandle:
      "function doiDaDoc(event) {\n  const muc = event.currentTarget.closest('.muc');\n  const daDoc = muc.classList.toggle('done');\n  event.currentTarget.textContent = daDoc ? 'Đánh dấu chưa đọc' : 'Đánh dấu đã đọc';\n  capNhatThongKe();\n}",
    statistics:
      "tong.textContent = danhSach.querySelectorAll('.done').length + '/' + danhSach.children.length + ' sách đã đọc';",
    mappings: [
      map(
        ".nut-da-doc",
        "click",
        "doiDaDoc",
        "Đổi trạng thái đọc của đúng cuốn sách.",
      ),
    ],
    tests: [
      test(
        "CREATE: hai cuốn khác nhau",
        [
          input("#ten-sach", "Dế Mèn"),
          input("#tac-gia", "Tô Hoài"),
          click("#nut-them"),
          input("#ten-sach", "Mắt biếc"),
          input("#tac-gia", "Nguyễn Nhật Ánh"),
          click("#nut-them"),
        ],
        [{ selector: "#danh-sach .muc", count: 2 }],
      ),
      test(
        "READ: đúng tác giả của cuốn thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Nguyễn Nhật Ánh" }],
      ),
      test(
        "UPDATE nghiệp vụ: đánh dấu cuốn thứ hai",
        [click("#muc-2 .nut-da-doc")],
        [
          { selector: "#muc-2.done", count: 1 },
          { selector: "#muc-1.done", count: 0 },
          { selector: "#tong", text: "1/2 sách đã đọc" },
        ],
        "domain",
      ),
      test(
        "UPDATE: sửa tên giữ trạng thái đã đọc",
        [input("#ten-sach", "Mắt biếc – bản mới"), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#muc-2 .truong-ten-sach",
            text: "Sách: Mắt biếc – bản mới",
          },
          { selector: "#muc-2.done", count: 1 },
          { selector: "#muc-1 .truong-ten-sach", text: "Sách: Dế Mèn" },
        ],
      ),
      test(
        "Validation: tác giả trắng không cập nhật",
        [input("#tac-gia", "  "), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#muc-2 .truong-tac-gia",
            text: "Tác giả: Nguyễn Nhật Ánh",
          },
        ],
        "validation",
      ),
      test(
        "DELETE: xóa cuốn đầu giữ sách đã đọc",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-2.done", count: 1 },
          { selector: "#tong", text: "1/1 sách đã đọc" },
        ],
      ),
    ],
    domainExplanation:
      "Class done phản ánh dữ liệu trạng thái đọc của từng li. UPDATE chỉ thay trường tên/tác giả nên không khởi tạo lại trạng thái ấy.",
    practice: "Viết đổi trạng thái đọc riêng với READ hiển thị chi tiết.",
    challengeTitle: "Danh sách muốn đọc",
    challenge: "Thêm bộ lọc Chưa đọc và hiển thị số cuốn cần đọc.",
    challengeCriteria:
      "Đổi trạng thái làm mục xuất hiện/biến khỏi góc nhìn phù hợp nhưng không mất dữ liệu.",
    errorSymptom: "Đánh dấu đọc một cuốn rồi sửa tên khiến trạng thái mất.",
    errorCause: "UPDATE xóa và tạo lại li mới.",
    errorDiagnose: "Quan sát ID và class trước/sau sửa tên.",
    errorHint: "Cập nhật trường con, giữ đối tượng hiện tại.",
    errorFix: "ghiDuLieu(muc) chỉ sửa các p và dataset thông tin.",
    question: "READ và Đánh dấu đã đọc có cùng ý nghĩa không?",
    options: [
      "Không; READ xem thông tin, còn đánh dấu là UPDATE trạng thái.",
      "Có; nhìn thông tin là tự hoàn thành sách.",
      "Có; cả hai đều DELETE.",
      "Không; READ luôn tạo sách mới.",
    ],
    answerExplanation:
      "Tên thao tác trong ứng dụng phải phân biệt đọc dữ liệu với trạng thái nghiệp vụ đã đọc sách.",
    teach:
      "Phân biệt từ “đọc” trong CRUD với việc người dùng đã đọc xong sách.",
    related: ["p21", "p30"],
  }),
);

PROBLEMS.push(
  collection({
    number: 26,
    slug: "danh-sach-mon-hoc",
    title: "Danh sách môn học",
    entity: "môn học",
    fn: "MonHoc",
    description: "Quản lý các môn cùng số tín chỉ và tổng tín chỉ đăng ký.",
    problem:
      "Sinh viên cần kiểm tra tổng khối lượng đăng ký. Tín chỉ phải là số nguyên1đến6và tổng phải đổi khi sửa hoặc xóa đúng môn.",
    outcome:
      "Tính lại tổng tín chỉ từ dữ liệu hiện tại, không cộng chuỗi hoặc cộng dồn sai.",
    fields: [
      { id: "ten-mon-hoc", variable: "oTenMon", label: "Môn học", key: "ten" },
      {
        id: "tin-chi",
        variable: "oTinChi",
        label: "Tín chỉ",
        key: "tinChi",
        type: "number",
        read: "Number(oTinChi.value)",
      },
    ],
    invalid:
      "oTenMon.value.trim() === '' || !Number.isInteger(Number(oTinChi.value)) || Number(oTinChi.value) < 1 || Number(oTinChi.value) > 6",
    invalidMessage: "Tên không rỗng; tín chỉ nguyên từ1đến6.",
    statistics:
      "let tinChi = 0;\n  for (const muc of danhSach.children) tinChi += Number(muc.dataset.tinChi);\n  tong.textContent = tinChi + ' tín chỉ';",
    tests: [
      test(
        "CREATE: hai môn có tín chỉ",
        [
          input("#ten-mon-hoc", "Web cơ bản"),
          input("#tin-chi", "3"),
          click("#nut-them"),
          input("#ten-mon-hoc", "Cơ sở dữ liệu"),
          input("#tin-chi", "2"),
          click("#nut-them"),
        ],
        [
          { selector: "#tong", text: "5 tín chỉ" },
          { selector: "#danh-sach .muc", count: 2 },
        ],
      ),
      test(
        "READ: xem môn thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Cơ sở dữ liệu" }],
      ),
      test(
        "UPDATE: sửa tín chỉ môn thứ hai",
        [
          input("#ten-mon-hoc", "Cơ sở dữ liệu nâng cao"),
          input("#tin-chi", "4"),
          click("#muc-2 .nut-sua"),
        ],
        [
          { selector: "#muc-1 .truong-tin-chi", text: "Tín chỉ: 3" },
          { selector: "#muc-2 .truong-tin-chi", text: "Tín chỉ: 4" },
          { selector: "#tong", text: "7 tín chỉ" },
        ],
      ),
      test(
        "Validation: từ chối ngoài khoảng",
        [input("#tin-chi", "7"), click("#muc-2 .nut-sua")],
        [
          { selector: "#muc-2 .truong-tin-chi", text: "Tín chỉ: 4" },
          { selector: "#tong", text: "7 tín chỉ" },
        ],
        "validation",
      ),
      test(
        "DELETE: tổng giảm theo môn xóa",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2", count: 1 },
          { selector: "#tong", text: "4 tín chỉ" },
        ],
      ),
    ],
    domainExplanation:
      "Mỗi lần danh sách đổi, duyệt toàn bộ dataset.tinChi để dựng tổng. Cách này tránh quên trừ tín chỉ cũ khi UPDATE.",
    practice: "Thử3+2rồi sửa2thành4; tổng phải là7chứ không phải9.",
    challengeTitle: "Giới hạn khối lượng học",
    challenge: "Cảnh báo khi tổng vượt18tín chỉ, không tự xóa môn.",
    challengeCriteria:
      "Cảnh báo biến mất khi sửa/xóa làm tổng về trong hạn mức.",
    errorSymptom: "Mỗi lần Sửa tổng tiếp tục tăng.",
    errorCause:
      "Cộng tín chỉ mới vào biến tổng cũ mà không tính lại/trừ giá trị cũ.",
    errorDiagnose: "Bấm Sửa hai lần với cùng dữ liệu và xem tổng.",
    errorHint: "Render thống kê phải dựa trên trạng thái hiện tại.",
    errorFix: "Khởi tạo tổng0rồi duyệt các mục đang tồn tại.",
    question: "Sửa cùng một môn từ2lên4thì tổng đổi bao nhiêu?",
    options: [
      "Tăng2vì thay giá trị cũ.",
      "Tăng4bất kể dữ liệu cũ.",
      "Tăng6.",
      "Không đổi vì UPDATE chỉ đổi chữ.",
    ],
    answerExplanation:
      "Thống kê phải phản ánh dữ liệu mới thay thế dữ liệu cũ, không cộng thêm một môn.",
    teach: "Kiểm tra tính ổn định bằng cách bấm Sửa hai lần cùng giá trị.",
    foundations: ["f-numbers", "f-loops"],
    related: ["p22", "p40"],
  }),
);

PROBLEMS.push(
  collection({
    number: 27,
    slug: "danh-sach-lien-ket",
    title: "Danh sách liên kết",
    entity: "liên kết",
    fn: "LienKet",
    description: "Quản lý nhãn và đích liên kết nội bộ an toàn trong tài liệu.",
    problem:
      "Một tài liệu nhiều chương cần các liên kết đến mục nội bộ. Phiên bản này chỉ nhận đích bắt đầu bằng # và có tên mục, không nhận URL ngoài hoặc javascript:.",
    outcome:
      "Nhãn, href và dữ liệu đọc cùng cập nhật; đích không được phép bị từ chối.",
    fields: [
      { id: "nhan-link", variable: "oNhan", label: "Nhãn", key: "nhan" },
      { id: "dich-link", variable: "oDich", label: "Đích", key: "dich" },
    ],
    invalid:
      "oNhan.value.trim() === '' || !oDich.value.trim().startsWith('#') || oDich.value.trim().length < 2",
    invalidMessage: "Nhãn không rỗng; đích nội bộ cần dạng #ten-muc.",
    extraCreate:
      "const lienKet = document.createElement('a'); lienKet.className = 'lien-ket'; muc.prepend(lienKet);",
    extraRender:
      "muc.querySelector('.lien-ket').textContent = oNhan.value.trim();\n  muc.querySelector('.lien-ket').setAttribute('href', oDich.value.trim());",
    tests: [
      test(
        "CREATE: hai liên kết nội bộ",
        [
          input("#nhan-link", "Chương một"),
          input("#dich-link", "#chuong-1"),
          click("#nut-them"),
          input("#nhan-link", "Chương hai"),
          input("#dich-link", "#chuong-2"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          {
            selector: "#muc-2 .lien-ket",
            text: "Chương hai",
            attr: { href: "#chuong-2" },
          },
        ],
      ),
      test(
        "READ: xem đúng đích",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "#chuong-2" }],
      ),
      test(
        "UPDATE: chỉ đổi liên kết thứ hai",
        [
          input("#nhan-link", "Phụ lục"),
          input("#dich-link", "#phu-luc"),
          click("#muc-2 .nut-sua"),
        ],
        [
          {
            selector: "#muc-2 .lien-ket",
            text: "Phụ lục",
            attr: { href: "#phu-luc" },
          },
          { selector: "#muc-1 .lien-ket", attr: { href: "#chuong-1" } },
        ],
      ),
      test(
        "Validation: từ chối giao thức không cho phép",
        [input("#dich-link", "javascript:alert(1)"), click("#muc-2 .nut-sua")],
        [{ selector: "#muc-2 .lien-ket", attr: { href: "#phu-luc" } }],
        "validation",
      ),
      test(
        "DELETE: xóa một liên kết giữ liên kết còn lại",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2 .lien-ket", attr: { href: "#phu-luc" } },
        ],
      ),
    ],
    domainExplanation:
      "Đây là danh sách liên kết trong cùng tài liệu nên validator giới hạn đích #... có chủ ý. setAttribute không tự khiến một URL bất kỳ trở nên an toàn; chính sách dữ liệu phải chặn trước.",
    practice: "Cập nhật cả nhãn hiển thị và href của thẻ a khi sửa.",
    challengeTitle: "Liên kết đến mục có thật",
    challenge:
      "Thêm các section ID cố định và từ chối đích không có trong tài liệu.",
    challengeCriteria:
      "Không dùng HTML nối từ nhãn hoặc chấp nhận javascript:.",
    errorSymptom: "Nhãn đã đổi nhưng click vẫn đến đích cũ.",
    errorCause: "UPDATE chỉ sửa textContent, bỏ qua href.",
    errorDiagnose: "Đối chiếu thuộc tính href sau sửa trong cây DOM.",
    errorHint: "Liên kết có cả văn bản lẫn thuộc tính đích.",
    errorFix: "lienKet.setAttribute('href', oDich.value.trim());",
    question: "Vì sao kiểm tra nhãn không rỗng chưa đủ?",
    options: [
      "Đích liên kết cũng cần tuân thủ chính sách được phép.",
      "Vì mọi href đều an toàn tự động.",
      "Vì textContent tự xác thực giao thức.",
      "Vì nút Xóa phải sửa URL.",
    ],
    answerExplanation:
      "Dữ liệu đưa vào thuộc tính có hợp đồng và rủi ro khác văn bản; phải kiểm tra cả hai.",
    teach:
      "Thử đích hợp lệ và javascript: ở chế độ sửa, quan sát dữ liệu cũ được giữ.",
    related: ["p20", "p55"],
    concepts: ["setAttribute"],
  }),
);

PROBLEMS.push(
  collection({
    number: 28,
    slug: "bo-suu-tap-anh",
    title: "Bộ sưu tập ảnh",
    entity: "ảnh",
    fn: "Anh",
    description:
      "Tạo bộ sưu tập ảnh minh họa cục bộ với mô tả thay thế riêng cho từng ảnh.",
    problem:
      "Một trang hoạt động cần nhiều hình có mô tả. Người học chọn hai ảnh mẫu data SVG để tập trung vào DOM, không tải mạng hoặc dùng ảnh cá nhân.",
    outcome: "Mỗi ảnh có src/alt đúng, sửa ảnh thứ hai không đổi ảnh thứ nhất.",
    fields: [
      { id: "mo-ta-hinh", variable: "oMoTa", label: "Mô tả", key: "moTa" },
      {
        id: "mau-hinh",
        variable: "oMauHinh",
        label: "Ảnh mẫu",
        key: "mau",
        tag: "select",
        html: '<select id="mau-hinh"><option value="xanh">Chân dung xanh</option><option value="vang">Chân dung vàng</option></select>',
      },
    ],
    invalid: "oMoTa.value.trim() === ''",
    invalidMessage: "Mỗi ảnh cần mô tả không rỗng.",
    extraSelect:
      "const anhXanh = '" +
      avatarGreen +
      "';\nconst anhVang = '" +
      avatarGold +
      "';",
    extraCreate:
      "const anh = document.createElement('img'); anh.className = 'anh-mau'; anh.width = 120; anh.height = 120; muc.prepend(anh);",
    extraRender:
      "muc.querySelector('.anh-mau').src = oMauHinh.value === 'xanh' ? anhXanh : anhVang;\n  muc.querySelector('.anh-mau').alt = oMoTa.value.trim();",
    tests: [
      test(
        "CREATE: hai ảnh có mô tả độc lập",
        [
          input("#mo-ta-hinh", "Nhóm học xanh"),
          click("#nut-them"),
          input("#mo-ta-hinh", "Nhóm học vàng"),
          change("#mau-hinh", "vang"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          {
            selector: "#muc-1 .anh-mau",
            attr: { src: avatarGreen, alt: "Nhóm học xanh" },
          },
          {
            selector: "#muc-2 .anh-mau",
            attr: { src: avatarGold, alt: "Nhóm học vàng" },
          },
        ],
      ),
      test(
        "READ: đọc mô tả ảnh thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Nhóm học vàng" }],
      ),
      test(
        "UPDATE: thay ảnh thứ hai và alt",
        [
          input("#mo-ta-hinh", "Nhóm học mới"),
          change("#mau-hinh", "xanh"),
          click("#muc-2 .nut-sua"),
        ],
        [
          {
            selector: "#muc-2 .anh-mau",
            attr: { src: avatarGreen, alt: "Nhóm học mới" },
          },
          { selector: "#muc-1 .anh-mau", attr: { alt: "Nhóm học xanh" } },
        ],
      ),
      test(
        "Validation: mô tả trắng không ghi đè",
        [input("#mo-ta-hinh", "   "), click("#muc-2 .nut-sua")],
        [{ selector: "#muc-2 .anh-mau", attr: { alt: "Nhóm học mới" } }],
        "validation",
      ),
      test(
        "DELETE: bỏ ảnh đầu không ảnh hưởng ảnh sau",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2 .anh-mau", count: 1 },
        ],
      ),
    ],
    domainExplanation:
      "Ảnh có kích thước cố định và data URL dựng sẵn để không cần mạng. alt đến từ dữ liệu mô tả đã kiểm tra; tên file mẫu không tự thay thế ý nghĩa alt.",
    practice: "Dựng img bằng DOM API và giữ src/alt đồng bộ trong ghiDuLieu.",
    challengeTitle: "Chú thích ảnh",
    challenge:
      "Thêm chú thích hiển thị khác alt, dùng figure/figcaption cho từng mục.",
    challengeCriteria:
      "Không gộp mọi mô tả vào một nhãn chung làm mất phân biệt ảnh.",
    errorSymptom: "Ảnh đổi nhưng mô tả tiếp cận vẫn cũ.",
    errorCause: "Chỉ sửa src, không cập nhật alt theo dữ liệu mới.",
    errorDiagnose: "Sửa mô tả và đọc thuộc tính alt ở đúng ảnh thứ hai.",
    errorHint: "Tất cả dữ liệu thuộc cùng ảnh phải đi qua render cùng lần.",
    errorFix: "Cập nhật src và alt trong ghiDuLieu(muc).",
    question: "Vì sao hai ảnh cần hai alt riêng?",
    options: [
      "Vì mỗi ảnh có ý nghĩa riêng trong ngữ cảnh.",
      "Vì một alt tự áp dụng cho mọi ảnh.",
      "Vì data URL không cho gắn alt.",
      "Vì alt là mã định danh duy nhất bắt buộc.",
    ],
    answerExplanation:
      "Thông tin thay thế phải mô tả đúng từng hình, không phải một nhãn chung cho bộ sưu tập.",
    teach:
      "Giữ hai ảnh khác mô tả khi thử UPDATE để phát hiện chọn nhầm phần tử.",
    related: ["p17", "p56"],
    concepts: ["src", "alt"],
  }),
);

PROBLEMS.push(
  collection({
    number: 29,
    slug: "danh-sach-bai-hat",
    title: "Danh sách bài hát",
    entity: "bài hát",
    fn: "BaiHat",
    description:
      "Quản lý danh mục bài hát cùng ca sĩ và tổng thời lượng bằng giây.",
    problem:
      "Một buổi sinh hoạt cần chuẩn bị danh sách nhạc có thời lượng dự kiến. Bài quản lý thông tin, không phát âm thanh hay tải bài hát ngoài.",
    outcome: "Thời lượng nguyên dương được cộng đúng và thay đổi sau sửa/xóa.",
    fields: [
      { id: "ten-bai-hat", variable: "oTenBai", label: "Bài hát", key: "ten" },
      { id: "ca-si", variable: "oCaSi", label: "Ca sĩ", key: "caSi" },
      {
        id: "thoi-luong",
        variable: "oThoiLuong",
        label: "Giây",
        key: "giay",
        type: "number",
        read: "Number(oThoiLuong.value)",
      },
    ],
    invalid:
      "oTenBai.value.trim() === '' || oCaSi.value.trim() === '' || !Number.isInteger(Number(oThoiLuong.value)) || Number(oThoiLuong.value) < 1",
    invalidMessage: "Tên/ca sĩ không rỗng; thời lượng là số giây nguyên dương.",
    statistics:
      "let soGiay = 0;\n  for (const muc of danhSach.children) soGiay += Number(muc.dataset.giay);\n  tong.textContent = soGiay + ' giây';",
    tests: [
      test(
        "CREATE: hai bài hát với thời lượng",
        [
          input("#ten-bai-hat", "Ngày học vui"),
          input("#ca-si", "Nhóm lớp"),
          input("#thoi-luong", "180"),
          click("#nut-them"),
          input("#ten-bai-hat", "Hẹn sân trường"),
          input("#ca-si", "Ban văn nghệ"),
          input("#thoi-luong", "210"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          { selector: "#tong", text: "390 giây" },
        ],
      ),
      test(
        "READ: xem đúng ca sĩ và thời lượng",
        [click("#muc-2 .nut-doc")],
        [
          { selector: "#ban-doc", includes: "Ban văn nghệ" },
          { selector: "#ban-doc", includes: "210" },
        ],
      ),
      test(
        "UPDATE: sửa thời lượng mục thứ hai",
        [
          input("#ten-bai-hat", "Hẹn sân trường – ngắn"),
          input("#thoi-luong", "120"),
          click("#muc-2 .nut-sua"),
        ],
        [
          { selector: "#muc-2 .truong-thoi-luong", text: "Giây: 120" },
          { selector: "#muc-1 .truong-thoi-luong", text: "Giây: 180" },
          { selector: "#tong", text: "300 giây" },
        ],
      ),
      test(
        "Validation: thời lượng âm không cập nhật",
        [input("#thoi-luong", "-10"), click("#muc-2 .nut-sua")],
        [{ selector: "#muc-2 .truong-thoi-luong", text: "Giây: 120" }],
        "validation",
      ),
      test(
        "DELETE: tổng chỉ còn bài sau",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#tong", text: "120 giây" },
        ],
      ),
    ],
    domainExplanation:
      "Đơn vị được ghi rõ là giây; không nhầm180với1phút80giây. Tổng tính từ danh sách hiện có, không dựa trên nhãn văn bản tách bằng ký tự.",
    practice:
      "Giữ thời lượng dưới dạng dữ liệu số trong phép cộng, không đọc ngược text của p.",
    challengeTitle: "Hiển thị phút:giây",
    challenge: "Bổ sung nhãn thời lượng mm:ss bên cạnh tổng số giây.",
    challengeCriteria: "210giây hiển thị3:30 và vẫn sửa/xóa đúng dữ liệu gốc.",
    errorSymptom: "Tổng hiển thị180210thay vì390.",
    errorCause: "Cộng các chuỗi dataset.",
    errorDiagnose: "Kiểm tra kiểu trước phép cộng và đơn vị sau phép chia.",
    errorHint: "Dữ liệu lưu dưới dạng chuỗi nhưng phép cộng cần số.",
    errorFix: "soGiay += Number(muc.dataset.giay);",
    question: "Vì sao ghi rõ đơn vị giây trong dữ liệu?",
    options: [
      "Để cộng và đổi định dạng theo một đơn vị thống nhất.",
      "Vì JavaScript có kiểu duration tự hiểu mọi chuỗi.",
      "Vì210luôn nghĩa là2phút10giây.",
      "Vì đơn vị chỉ để trang trí.",
    ],
    answerExplanation:
      "Một con số không đủ thể hiện đại lượng nếu thiếu quy ước đơn vị.",
    teach: "So sánh210giây với2phút10giây để phát hiện nhầm ý nghĩa.",
    foundations: ["f-numbers", "f-loops"],
    related: ["p22", "p26"],
  }),
);

PROBLEMS.push(
  collection({
    number: 30,
    slug: "danh-sach-tu-vung",
    title: "Danh sách từ vựng",
    entity: "từ vựng",
    fn: "TuVung",
    description:
      "Quản lý cặp từ–nghĩa, tránh trùng từ không phân biệt hoa thường và mở nghĩa khi ôn.",
    problem:
      "Người học muốn tự tạo bộ từ ôn tập. Cùng một từ nhập khác chữ hoa thường không nên thành hai mục; nghĩa ban đầu được che để tự nhớ trước khi mở.",
    outcome:
      "Đổi tên/nghĩa đúng mục, không tạo trùng theo từ và có thể hiện/ẩn nghĩa.",
    fields: [
      { id: "tu-moi", variable: "oTu", label: "Từ", key: "tu" },
      { id: "nghia-tu", variable: "oNghia", label: "Nghĩa", key: "nghia" },
    ],
    invalid: "oTu.value.trim() === '' || oNghia.value.trim() === ''",
    invalidMessage: "Từ và nghĩa không được rỗng.",
    unique:
      "for (const muc of danhSach.children) {\n    if (muc !== mucHienTai && muc.dataset.tu.toLowerCase() === oTu.value.trim().toLowerCase()) { bao.textContent = 'Từ đã tồn tại.'; return false; }\n  }",
    extraCreate: "muc.querySelector('.truong-nghia-tu').hidden = true;",
    readLabel: "Hiện/ẩn nghĩa",
    extraRead:
      "const nghia = muc.querySelector('.truong-nghia-tu'); nghia.hidden = !nghia.hidden;",
    readResult: "Đọc dữ liệu và mở/che nghĩa của đúng từ.",
    tests: [
      test(
        "CREATE: hai từ, nghĩa mặc định ẩn",
        [
          input("#tu-moi", "select"),
          input("#nghia-tu", "chọn"),
          click("#nut-them"),
          input("#tu-moi", "listen"),
          input("#nghia-tu", "lắng nghe"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          { selector: "#muc-2 .truong-nghia-tu", visible: false },
        ],
      ),
      test(
        "READ: mở nghĩa đúng từ",
        [click("#muc-2 .nut-doc")],
        [
          {
            selector: "#muc-2 .truong-nghia-tu",
            visible: true,
            text: "Nghĩa: lắng nghe",
          },
          { selector: "#muc-1 .truong-nghia-tu", visible: false },
        ],
      ),
      test(
        "Validation: khác hoa thường vẫn trùng",
        [
          input("#tu-moi", "SELECT"),
          input("#nghia-tu", "chọn lại"),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          { selector: "#bao", text: "Từ đã tồn tại." },
        ],
        "validation",
      ),
      test(
        "UPDATE: đổi từ thứ hai, giữ từ đầu",
        [
          input("#tu-moi", "handle"),
          input("#nghia-tu", "xử lý"),
          click("#muc-2 .nut-sua"),
        ],
        [
          { selector: "#muc-2 .truong-tu-moi", text: "Từ: handle" },
          { selector: "#muc-2 .truong-nghia-tu", text: "Nghĩa: xử lý" },
          { selector: "#muc-1 .truong-tu-moi", text: "Từ: select" },
        ],
      ),
      test(
        "Validation: không sửa nghĩa trắng",
        [input("#nghia-tu", "  "), click("#muc-2 .nut-sua")],
        [{ selector: "#muc-2 .truong-nghia-tu", text: "Nghĩa: xử lý" }],
        "validation",
      ),
      test(
        "DELETE: bỏ từ đầu giữ từ vừa sửa",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2", count: 1 },
        ],
      ),
    ],
    domainExplanation:
      "So sánh từ đã trim và chuyển chữ thường, nhưng giữ nguyên cách viết hiển thị. hidden của nghĩa là góc nhìn ôn tập, không phải xóa dữ liệu nghĩa.",
    practice:
      "Gắn READ trên từng mục để mở nghĩa; tránh thay hidden của mọi mục cùng lúc.",
    challengeTitle: "Tự đánh giá trí nhớ",
    challenge: "Thêm nút Nhớ/Chưa nhớ và thống kê số từ đã nhớ.",
    challengeCriteria:
      "Sửa cách viết không làm mất trạng thái tự đánh giá của mục.",
    errorSymptom: "Từ SELECT được thêm dù select đã có.",
    errorCause: "Kiểm tra trùng phân biệt hoa thường ngoài ý định bài toán.",
    errorDiagnose: "Thử cùng từ với chữ hoa/thường và đếm số mục.",
    errorHint: "Chuẩn hóa khi so sánh, không nhất thiết đổi dữ liệu hiển thị.",
    errorFix: "So sánh hai chuỗi .trim().toLowerCase().",
    question: "Ẩn nghĩa có làm mất dữ liệu nghĩa không?",
    options: [
      "Không; chỉ thay cách nhìn để hỗ trợ tự nhớ.",
      "Có; phải nhập lại nghĩa mỗi lần.",
      "Có; hidden xóa textContent.",
      "Không; vì mọi nghĩa được tải từ máy chủ.",
    ],
    answerExplanation:
      "Dữ liệu vẫn ở mục; người học điều khiển khi nào nó được nhìn thấy.",
    teach: "Yêu cầu dự đoán nghĩa trước khi dùng READ rồi mở đúng một mục.",
    related: ["p25", "p46"],
  }),
);

PROBLEMS.push(
  collection({
    number: 31,
    slug: "danh-sach-binh-luan",
    title: "Danh sách bình luận",
    entity: "bình luận",
    fn: "BinhLuan",
    description:
      "Quản lý tác giả và bình luận tối đa160ký tự, hiển thị dữ liệu nhập như văn bản.",
    problem:
      "Trang thảo luận cần nhiều bình luận có tên người viết. Nội dung phải ngắn gọn, không chấp nhận trắng và không được biến thành HTML hoạt động.",
    outcome:
      "Ràng buộc độ dài áp dụng cả tạo/sửa và nội dung có dấu thẻ vẫn là văn bản.",
    fields: [
      {
        id: "tac-gia-bl",
        variable: "oTacGia",
        label: "Tác giả",
        key: "tacGia",
      },
      {
        id: "noi-dung-bl",
        variable: "oNoiDung",
        label: "Bình luận",
        key: "noiDung",
        tag: "textarea",
        html: '<textarea id="noi-dung-bl" rows="3"></textarea>',
      },
    ],
    invalid:
      "oTacGia.value.trim() === '' || oNoiDung.value.trim() === '' || oNoiDung.value.trim().length > 160",
    invalidMessage: "Nhập tác giả; bình luận từ1đến160ký tự.",
    tests: [
      test(
        "CREATE: hai bình luận của hai tác giả",
        [
          input("#tac-gia-bl", "Linh"),
          input("#noi-dung-bl", "Ví dụ dễ hiểu."),
          click("#nut-them"),
          input("#tac-gia-bl", "An"),
          input("#noi-dung-bl", "Muốn thử thêm."),
          click("#nut-them"),
        ],
        [{ selector: "#danh-sach .muc", count: 2 }],
      ),
      test(
        "READ: đọc đúng bình luận thứ hai",
        [click("#muc-2 .nut-doc")],
        [{ selector: "#ban-doc", includes: "Muốn thử thêm." }],
      ),
      test(
        "UPDATE: văn bản có ký hiệu HTML không được diễn giải",
        [input("#noi-dung-bl", "<b>Bài học hay</b>"), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#muc-2 .truong-noi-dung-bl",
            text: "Bình luận: <b>Bài học hay</b>",
          },
          { selector: "#muc-2 b", count: 0 },
          { selector: "#muc-1 .truong-tac-gia-bl", text: "Tác giả: Linh" },
        ],
      ),
      test(
        "Validation: quá160ký tự không ghi đè",
        [input("#noi-dung-bl", "x".repeat(161)), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#muc-2 .truong-noi-dung-bl",
            text: "Bình luận: <b>Bài học hay</b>",
          },
        ],
        "validation",
      ),
      test(
        "Validation: khoảng trắng không tạo bình luận",
        [input("#noi-dung-bl", "    "), click("#nut-them")],
        [{ selector: "#danh-sach .muc", count: 2 }],
        "validation",
      ),
      test(
        "DELETE: xóa đúng bình luận đầu",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#muc-1", count: 0 },
          { selector: "#muc-2 .truong-tac-gia-bl", text: "Tác giả: An" },
        ],
      ),
    ],
    domainExplanation:
      "length dùng để giới hạn chuỗi JavaScript trong bài này, không tuyên bố đo mọi cụm emoji như một ký tự. textContent giữ ký hiệu thẻ ở dạng dữ liệu.",
    practice:
      "Kiểm tra160và161ký tự rồi nhập ký hiệu <b> để thử ranh giới dữ liệu.",
    challengeTitle: "Bộ đếm bản nháp",
    challenge:
      "Thêm bộ đếm ký tự theo sự kiện input và cảnh báo khi vượt giới hạn.",
    challengeCriteria: "Đếm bản nháp không tự sửa bình luận đã lưu.",
    errorSymptom: "Bình luận nhập thẻ b tạo phần tử b thật.",
    errorCause: "Dùng innerHTML nối dữ liệu người dùng.",
    errorDiagnose: "Quan sát cây DOM trong chính vùng bình luận.",
    errorHint: "Bình luận chỉ cần văn bản, không cần phân tích HTML.",
    errorFix: "Gán textContent của p thay vì innerHTML.",
    question: "Tại sao chỉ đặt maxlength trong HTML chưa đủ cho handler?",
    options: [
      "Vì handler vẫn cần kiểm tra dữ liệu tại thời điểm ghi.",
      "Vì maxlength tự tạo đầy đủ CRUD.",
      "Vì JavaScript không thể đọc length.",
      "Vì mọi chuỗi dài đều là mã độc.",
    ],
    answerExplanation:
      "Ràng buộc giao diện và kiểm tra xử lý bổ trợ nhau; dữ liệu có thể bị thay bằng mã hoặc luồng khác.",
    teach: "Dùng dữ liệu có thẻ và dữ liệu quá dài để tách hai loại kiểm tra.",
    related: ["p09", "p20", "p54"],
  }),
);

PROBLEMS.push(
  collection({
    number: 32,
    slug: "faq-list",
    title: "Danh sách câu hỏi FAQ",
    entity: "câu hỏi",
    fn: "CauHoi",
    description:
      "Quản lý cặp câu hỏi–trả lời có vùng mở/đóng độc lập và trạng thái tiếp cận.",
    problem:
      "Trang giới thiệu học phần cần nhiều câu hỏi thường gặp. Người đọc mở từng câu trả lời; người biên tập sửa hoặc xóa đúng câu hỏi mà không làm các mục khác lệch nội dung.",
    outcome: "Mỗi nút mở có aria-controls/expanded đúng vùng trả lời của nó.",
    fields: [
      { id: "cau-hoi", variable: "oCauHoi", label: "Câu hỏi", key: "cauHoi" },
      {
        id: "tra-loi",
        variable: "oTraLoi",
        label: "Trả lời",
        key: "traLoi",
        tag: "textarea",
        html: '<textarea id="tra-loi" rows="3"></textarea>',
      },
    ],
    invalid: "oCauHoi.value.trim() === '' || oTraLoi.value.trim() === ''",
    invalidMessage: "Câu hỏi và trả lời không được rỗng.",
    extraCreate:
      "const traLoi = muc.querySelector('.truong-tra-loi'); traLoi.id = 'tra-loi-' + soThuTu; traLoi.hidden = true;",
    readLabel: "Mở/đóng trả lời",
    extraAttach:
      "nutDoc.setAttribute('aria-controls', traLoi.id); nutDoc.setAttribute('aria-expanded', 'false');",
    extraRead:
      "const traLoi = muc.querySelector('.truong-tra-loi');\n  const seMo = traLoi.hidden; traLoi.hidden = !seMo;\n  event.currentTarget.setAttribute('aria-expanded', String(seMo));",
    readResult: "Đọc và mở/đóng đúng trả lời của câu hỏi được chọn.",
    tests: [
      test(
        "CREATE: hai câu hỏi có vùng trả lời riêng",
        [
          input("#cau-hoi", "Học DOM cần gì?"),
          input("#tra-loi", "Biết HTML và CSS cơ bản."),
          click("#nut-them"),
          input("#cau-hoi", "Có cần tài khoản?"),
          input("#tra-loi", "Không cần đăng nhập để học."),
          click("#nut-them"),
        ],
        [
          { selector: "#danh-sach .muc", count: 2 },
          { selector: "#tra-loi-1", visible: false },
          { selector: "#tra-loi-2", visible: false },
        ],
      ),
      test(
        "READ: mở câu thứ hai, giữ câu đầu đóng",
        [click("#muc-2 .nut-doc")],
        [
          { selector: "#tra-loi-2", visible: true },
          { selector: "#tra-loi-1", visible: false },
          {
            selector: "#muc-2 .nut-doc",
            attr: { "aria-controls": "tra-loi-2", "aria-expanded": "true" },
          },
          { selector: "#ban-doc", includes: "Không cần đăng nhập" },
        ],
      ),
      test(
        "UPDATE: sửa đúng câu hỏi đang mở",
        [
          input("#cau-hoi", "Có phải cài Node?"),
          input("#tra-loi", "Không cần Node để chạy bài DOM đã tải."),
          click("#muc-2 .nut-sua"),
        ],
        [
          {
            selector: "#muc-2 .truong-cau-hoi",
            text: "Câu hỏi: Có phải cài Node?",
          },
          {
            selector: "#tra-loi-2",
            visible: true,
            text: "Trả lời: Không cần Node để chạy bài DOM đã tải.",
          },
          {
            selector: "#muc-1 .truong-cau-hoi",
            text: "Câu hỏi: Học DOM cần gì?",
          },
        ],
      ),
      test(
        "READ: đóng lại đồng bộ aria",
        [click("#muc-2 .nut-doc")],
        [
          { selector: "#tra-loi-2", visible: false },
          { selector: "#muc-2 .nut-doc", attr: { "aria-expanded": "false" } },
        ],
        "domain",
      ),
      test(
        "Validation: câu trả lời trắng không sửa",
        [input("#tra-loi", "   "), click("#muc-2 .nut-sua")],
        [
          {
            selector: "#tra-loi-2",
            text: "Trả lời: Không cần Node để chạy bài DOM đã tải.",
          },
        ],
        "validation",
      ),
      test(
        "DELETE: bỏ câu đầu không phá quan hệ mục sau",
        [click("#muc-1 .nut-xoa")],
        [
          { selector: "#tra-loi-1", count: 0 },
          { selector: "#tra-loi-2", count: 1 },
          {
            selector: "#muc-2 .nut-doc",
            attr: { "aria-controls": "tra-loi-2" },
          },
        ],
      ),
    ],
    domainExplanation:
      "ID vùng trả lời được tạo một lần từ soThuTu và không đánh lại khi xóa mục trước. aria-controls luôn chỉ đúng ID đó; hidden và expanded phải đổi theo cùng trạng thái.",
    practice:
      "Dựng ID trả lời duy nhất rồi nối aria-controls của nút đúng mục.",
    challengeTitle: "Chỉ mở một câu",
    challenge:
      "Khi mở một câu trả lời, đóng những câu khác và đặt aria-expanded=false cho nút của chúng.",
    challengeCriteria:
      "Đóng các mục không được xóa dữ liệu hay làm sai quan hệ aria-controls.",
    errorSymptom: "Mở câu thứ hai nhưng trả lời đầu tiên hiện ra.",
    errorCause:
      "Dùng một ID trả lời cho mọi mục hoặc querySelector đầu danh sách.",
    errorDiagnose: "Đối chiếu aria-controls của từng nút và ID trong cây DOM.",
    errorHint: "Quan hệ điều khiển cần duy nhất theo từng đối tượng.",
    errorFix:
      "traLoi.id = 'tra-loi-' + soThuTu; nutDoc.setAttribute('aria-controls', traLoi.id);",
    question: "Xóa câu đầu có nên đánh lại ID vùng trả lời sau không?",
    options: [
      "Không cần; nên giữ danh tính và quan hệ điều khiển ổn định.",
      "Có; mọi ID phải luôn liền số.",
      "Có; nếu không JavaScript không thể click.",
      "Không; vì DELETE chỉ nên ẩn câu đầu.",
    ],
    answerExplanation:
      "Danh tính không phải số thứ tự đang nhìn thấy; giữ ID giúp tránh phá liên kết điều khiển.",
    teach: "Mở mục thứ hai rồi xóa mục đầu và kiểm tra quan hệ aria vẫn đúng.",
    related: ["p05", "p30", "p50"],
    concepts: ["hidden", "setAttribute"],
  }),
);

PROBLEMS.sort((a, b) => a.number - b.number);
