// Học liệu gốc; cách đọc viết tách từ tiếng Anh, không phải phiên âm IPA.
// Mỗi ví dụ là đoạn minh họa API, không tự nhận là một bài chạy độc lập.
const api = (path) =>
  `https://developer.mozilla.org/en-US/docs/Web/API/${path}`;
const js = (path) =>
  `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/${path}`;
function term(id, name, pronunciation, meaning, category, details) {
  return { id, term: name, pronunciation, meaning, category, ...details };
}

export const DICTIONARY = [
  term("document", "document", "document", "Tài liệu HTML đang mở", "object", {
    explanation:
      "Đối tượng đại diện trang hiện tại; từ đây tìm phần tử hoặc tạo phần tử mới. Trong Studio, đó là tài liệu của khung chạy.",
    syntax: "document.getElementById(id)",
    parameters: [],
    returns:
      "Bản thân document là một Document; kết quả truy vấn phụ thuộc phương thức.",
    example: 'const nut = document.getElementById("nut-them");',
    context: "Điểm xuất phát của SELECT khi tìm nút và vùng hiển thị.",
    steps: [1],
    mistake:
      "Nhầm document của bài tập với trang JS Studio chứa trình soạn thảo.",
    related: ["getElementById", "createElement"],
    url: api("Document"),
    foundationIds: ["f-dom"],
  }),
  term(
    "getElementById",
    "getElementById()",
    "get element by I D",
    "Tìm phần tử theo ID",
    "method",
    {
      explanation:
        "Tìm một phần tử có id đúng chuỗi đã cho; phân biệt chữ hoa và thường. Không thêm ký tự # vào đối số.",
      syntax: "document.getElementById(id)",
      parameters: [
        { name: "id", description: "ID chính xác trong HTML, ví dụ nut-them." },
      ],
      returns: "Element tìm được, hoặc null nếu không có.",
      example: 'const nut = document.getElementById("nut-them");',
      context: "Chọn đúng nút trước khi gắn sự kiện; phù hợp các bài đầu.",
      steps: [1],
      mistake: 'Viết getElementById("#nut-them") nên nhận null.',
      related: ["document", "null", "querySelector"],
      url: api("Document/getElementById"),
      foundationIds: ["f-dom"],
    },
  ),
  term(
    "querySelector",
    "querySelector()",
    "query selector",
    "Tìm phần tử khớp bộ chọn CSS",
    "method",
    {
      explanation:
        "Trả phần tử đầu tiên khớp selector trong phạm vi tìm. Gọi trên một phần tử để chỉ tìm trong các phần tử con của nó.",
      syntax: "document.querySelector(selector)",
      parameters: [
        {
          name: "selector",
          description: "Bộ chọn CSS hợp lệ, ví dụ #danh-sach .sua.",
        },
      ],
      returns:
        "Element đầu tiên, hoặc null; selector sai cú pháp gây SyntaxError.",
      example: 'const nutSua = document.querySelector("#danh-sach .sua");',
      context: "Tìm nút sửa của thẻ đang xử lý thay vì mọi nút sửa.",
      steps: [1, 3],
      mistake: "Tưởng phương thức trả mọi phần tử cùng class.",
      related: ["querySelectorAll", "closest", "null"],
      url: api("Document/querySelector"),
      foundationIds: ["f-dom"],
    },
  ),
  term(
    "querySelectorAll",
    "querySelectorAll()",
    "query selector all",
    "Tìm tất cả phần tử khớp selector",
    "method",
    {
      explanation:
        "Lấy danh sách tĩnh tại thời điểm truy vấn. Thành viên không tự thêm hoặc bớt khi DOM đổi; các nút trong danh sách vẫn là nút thật.",
      syntax: "document.querySelectorAll(selector)",
      parameters: [
        { name: "selector", description: "Chuỗi selector CSS hợp lệ." },
      ],
      returns: "NodeList tĩnh, có thể rỗng; không trả null.",
      example: 'const the = document.querySelectorAll(".ghi-chu");',
      context: "Đọc các thẻ hiện có hoặc gắn listener cho nhóm nút đã có.",
      steps: [1, 2, 3],
      mistake: "Giữ danh sách cũ rồi mong nó chứa cả thẻ mới tạo.",
      related: ["NodeList", "forEach", "querySelector"],
      url: api("Document/querySelectorAll"),
      foundationIds: ["f-dom"],
    },
  ),
  term("NodeList", "NodeList", "node list", "Danh sách nút DOM", "object", {
    explanation:
      "Tập hợp nút có chỉ số, length và forEach nhưng không phải Array. querySelectorAll trả danh sách tĩnh; childNodes thường trả danh sách sống.",
    syntax: "nodes.length; nodes.forEach(handler)",
    parameters: [],
    returns:
      "Các nút được truy cập bằng nodes[index]; chỉ số ngoài phạm vi cho undefined.",
    example: 'document.querySelectorAll("button").forEach(ganSuKien);',
    context: "Làm việc với một nhóm phần tử mà không nhầm với dữ liệu mảng.",
    steps: [1, 2, 3],
    mistake:
      "Gọi nodes.map() trực tiếp; hãy chuyển bằng Array.from nếu cần map.",
    related: ["querySelectorAll", "Array", "forEach"],
    url: api("NodeList"),
    foundationIds: ["f-dom", "f-arrays"],
  }),
  term(
    "addEventListener",
    "addEventListener()",
    "add event listener",
    "Đăng ký hàm lắng nghe sự kiện",
    "method",
    {
      explanation:
        "Đưa tham chiếu hàm cho trình duyệt để gọi khi sự kiện xảy ra. Tên sự kiện không có tiền tố on.",
      syntax: "element.addEventListener(type, handler, options)",
      parameters: [
        { name: "type", description: "Tên sự kiện, như click." },
        {
          name: "handler",
          description:
            "Hàm nhận đối tượng sự kiện; truyền hàm, không gọi ngay.",
        },
        {
          name: "options",
          description: "Tùy chọn như once hoặc capture; có thể bỏ.",
        },
      ],
      returns: "undefined; đăng ký listener không phải gọi handler.",
      example: 'nut.addEventListener("click", themGhiChu);',
      context: "LISTEN nối hành động nhấn nút với hàm HANDLE có tên.",
      steps: [2],
      mistake: "Viết themGhiChu() khiến hàm chạy ngay khi đăng ký.",
      related: ["function", "callback", "click", "removeEventListener"],
      url: api("EventTarget/addEventListener"),
      foundationIds: ["f-events", "f-functions"],
    },
  ),
  term(
    "removeEventListener",
    "removeEventListener()",
    "remove event listener",
    "Gỡ một listener đã đăng ký",
    "method",
    {
      explanation:
        "Gỡ listener có cùng loại sự kiện, cùng tham chiếu hàm và cùng cờ capture. Hai hàm có nội dung giống nhau vẫn có thể khác tham chiếu.",
      syntax: "element.removeEventListener(type, handler, capture)",
      parameters: [
        { name: "type", description: "Tên sự kiện đã đăng ký." },
        {
          name: "handler",
          description: "Đúng hàm đã truyền vào addEventListener.",
        },
        {
          name: "capture",
          description: "Cùng giá trị capture lúc đăng ký; mặc định false.",
        },
      ],
      returns: "undefined; không lỗi khi không tìm thấy listener tương ứng.",
      example: 'nut.removeEventListener("click", themGhiChu);',
      context: "Dừng tương tác hoặc dọn listener khi đổi cấu hình thành phần.",
      steps: [2, 3],
      mistake: "Tạo một hàm ẩn danh mới trong lệnh gỡ nên listener cũ vẫn còn.",
      related: ["addEventListener", "function"],
      url: api("EventTarget/removeEventListener"),
      foundationIds: ["f-events"],
    },
  ),
  term("click", "click", "click", "Sự kiện kích hoạt phần tử", "event", {
    explanation:
      "Thường xuất hiện khi người dùng kích hoạt nút bằng chuột, chạm hoặc bàn phím. Dùng button để có hỗ trợ bàn phím mặc định.",
    syntax: 'button.addEventListener("click", handler)',
    parameters: [
      {
        name: "event",
        description: "Đối tượng sự kiện do trình duyệt truyền vào handler.",
      },
    ],
    returns: "Sự kiện tự nó không phải một giá trị trả về của handler.",
    example: 'nut.addEventListener("click", doiLoiChao);',
    context:
      "Thời điểm tạo, sửa hoặc xóa một đối tượng theo yêu cầu người dùng.",
    steps: [2],
    mistake: 'Viết "onclick" làm tên trong addEventListener.',
    related: ["addEventListener", "event", "keydown"],
    url: api("Element/click_event"),
    foundationIds: ["f-events"],
  }),
  term(
    "input",
    "input",
    "input",
    "Sự kiện khi người dùng thay đổi đầu vào",
    "event",
    {
      explanation:
        "Dùng để phản hồi liên tục khi người dùng nhập nội dung. Việc gán input.value bằng JavaScript không tự phát sự kiện input.",
      syntax: 'field.addEventListener("input", handler)',
      parameters: [
        {
          name: "event",
          description: "Sự kiện chứa target là ô đang thay đổi.",
        },
      ],
      returns: "Không có giá trị trả về riêng cho tên sự kiện.",
      example: 'oTen.addEventListener("input", hienThiTen);',
      context: "Cập nhật bản xem trước hoặc lọc danh sách trong lúc nhập.",
      steps: [2, 3],
      mistake: "Dùng keydown để đọc giá trị mới dù ký tự chưa được nhập vào ô.",
      related: ["change", "value", "target"],
      url: api("Element/input_event"),
      foundationIds: ["f-events"],
    },
  ),
  term(
    "change",
    "change",
    "change",
    "Sự kiện khi người dùng chốt thay đổi",
    "event",
    {
      explanation:
        "Phù hợp select, checkbox hoặc giá trị đã được chốt. Với ô nhập văn bản, thường xảy ra sau khi giá trị đổi và ô mất focus.",
      syntax: 'field.addEventListener("change", handler)',
      parameters: [
        {
          name: "event",
          description: "Sự kiện do điều khiển phát khi giá trị được chốt.",
        },
      ],
      returns: "Không có giá trị trả về riêng cho tên sự kiện.",
      example: 'oMau.addEventListener("change", doiMauNen);',
      context: "Áp dụng lựa chọn màu, nhóm hoặc trạng thái được chọn.",
      steps: [2, 3],
      mistake: "Mong change cập nhật sau từng ký tự như input.",
      related: ["input", "checked", "value"],
      url: api("HTMLElement/change_event"),
      foundationIds: ["f-events"],
    },
  ),
  term("submit", "submit", "submit", "Sự kiện gửi biểu mẫu", "event", {
    explanation:
      "Lắng nghe trên form để xử lý cả nút gửi lẫn thao tác Enter. preventDefault giữ trang lại khi bài tập xử lý dữ liệu bằng JavaScript.",
    syntax: 'form.addEventListener("submit", handler)',
    parameters: [
      {
        name: "event",
        description:
          "SubmitEvent; có thể gọi preventDefault để chặn gửi mặc định.",
      },
    ],
    returns:
      "Handler được gọi khi form hợp lệ được gửi; kiểm tra HTML có thể chặn trước đó.",
    example:
      'function luu(event) { event.preventDefault(); }\nform.addEventListener("submit", luu);',
    context: "Thu thập dữ liệu và tạo hoặc cập nhật bản ghi trong HANDLE.",
    steps: [2, 3],
    mistake: "Chỉ bắt click của nút, bỏ sót gửi form bằng Enter.",
    related: ["preventDefault", "FormData", "addEventListener"],
    url: api("HTMLFormElement/submit_event"),
    foundationIds: ["f-events"],
  }),
  term("keydown", "keydown", "key down", "Sự kiện nhấn phím", "event", {
    explanation:
      "Cho biết một phím vừa được nhấn. Dùng event.key cho ý nghĩa phím và kiểm tra lặp nếu không muốn giữ phím kích hoạt nhiều lần.",
    syntax: 'element.addEventListener("keydown", handler)',
    parameters: [
      {
        name: "event",
        description: "KeyboardEvent có key, code, repeat và các phím bổ trợ.",
      },
    ],
    returns: "Không có giá trị trả về riêng cho tên sự kiện.",
    example: 'function nhanPhim(e) { if (e.key === "Escape") dongBang(); }',
    context: "Đóng hộp thoại hoặc thêm phím tắt có hướng dẫn.",
    steps: [2, 3],
    mistake: 'So sánh event.key với mã số cũ hoặc sai chữ hoa của "Enter".',
    related: ["key", "addEventListener", "if"],
    url: api("Element/keydown_event"),
    foundationIds: ["f-events"],
  }),
  term("event", "event", "event", "Đối tượng mô tả một sự kiện", "object", {
    explanation:
      "Trình duyệt truyền đối tượng này vào listener. Tên tham số có thể là event hoặc e; dùng tham số rõ ràng thay vì biến window.event cũ.",
    syntax: "function xuLy(event) { /* ... */ }",
    parameters: [],
    returns: "Một Event hoặc lớp con như KeyboardEvent, tùy loại sự kiện.",
    example: "function xuLy(event) { console.log(event.type); }",
    context:
      "Kết nối thao tác người dùng với target, phím và hành vi mặc định.",
    steps: [2, 3],
    mistake:
      "Dùng event bên ngoài handler mà không có tham số hay biến đã khai báo.",
    related: ["target", "currentTarget", "preventDefault"],
    url: api("Event"),
    foundationIds: ["f-events"],
  }),
  term(
    "target",
    "event.target",
    "event target",
    "Phần tử nơi sự kiện phát sinh",
    "property",
    {
      explanation:
        "Trong cây DOM thông thường, target cho biết nơi bắt đầu tương tác; nó có thể là phần tử con của nút đang được lắng nghe.",
      syntax: "event.target",
      parameters: [],
      returns:
        "EventTarget phát sinh sự kiện; cần kiểm tra loại trước khi dùng phương thức Element.",
      example: 'const nut = event.target.closest("button[data-id]");',
      context: "Xác định thẻ cần sửa hoặc xóa khi dùng event delegation.",
      steps: [3],
      mistake: "Cho rằng target luôn là phần tử đã gắn listener.",
      related: ["currentTarget", "closest", "dataset"],
      url: api("Event/target"),
      foundationIds: ["f-events"],
    },
  ),
  term(
    "currentTarget",
    "event.currentTarget",
    "event current target",
    "Phần tử đang chạy listener",
    "property",
    {
      explanation:
        "Là nơi listener đang xử lý được đăng ký. Giá trị chỉ hữu ích trong khi listener chạy; ngoài thời điểm đó currentTarget có thể là null.",
      syntax: "event.currentTarget",
      parameters: [],
      returns: "EventTarget của listener đang thực thi, hoặc null.",
      example: "function nhan(event) { console.log(event.currentTarget.id); }",
      context: "Đọc dữ liệu của nút đã gắn handler mà không nhầm phần tử con.",
      steps: [3],
      mistake:
        "Đọc currentTarget sau await thay vì lưu tham chiếu trước khi chờ.",
      related: ["target", "addEventListener"],
      url: api("Event/currentTarget"),
      foundationIds: ["f-events"],
    },
  ),
  term(
    "preventDefault",
    "preventDefault()",
    "prevent default",
    "Ngăn hành vi mặc định",
    "method",
    {
      explanation:
        "Yêu cầu trình duyệt bỏ hành động mặc định của sự kiện có thể hủy, như gửi form. Không tự dừng sự kiện lan lên phần tử cha.",
      syntax: "event.preventDefault()",
      parameters: [],
      returns:
        "undefined; không hiệu lực với sự kiện không cancelable hoặc listener passive.",
      example: "function gui(event) { event.preventDefault(); luuDuLieu(); }",
      context:
        "Giữ biểu mẫu CRUD trên cùng trang để kiểm tra và hiển thị kết quả.",
      steps: [3],
      mistake:
        "Dùng preventDefault để mong ngăn listener của phần tử cha chạy.",
      related: ["submit", "stopPropagation", "event"],
      url: api("Event/preventDefault"),
      foundationIds: ["f-events"],
    },
  ),
  term(
    "stopPropagation",
    "stopPropagation()",
    "stop propagation",
    "Dừng sự kiện lan truyền",
    "method",
    {
      explanation:
        "Chặn sự kiện tiếp tục đi qua các nút trong đường truyền. Không hủy hành động mặc định và không dừng các listener khác trên cùng nút.",
      syntax: "event.stopPropagation()",
      parameters: [],
      returns: "undefined.",
      example: "function bamNut(event) { event.stopPropagation(); }",
      context:
        "Dùng có chủ đích khi nút con không nên kích hoạt thao tác của thẻ cha.",
      steps: [3],
      mistake:
        "Lạm dụng làm event delegation của danh sách không nhận được sự kiện.",
      related: ["preventDefault", "target", "addEventListener"],
      url: api("Event/stopPropagation"),
      foundationIds: ["f-events"],
    },
  ),
  term("key", "event.key", "event key", "Tên hoặc ký tự của phím", "property", {
    explanation:
      'Biểu diễn ý nghĩa phím theo bố cục bàn phím và phím bổ trợ. Phím chữ có thể trả chữ hoa khi giữ Shift; Enter có tên "Enter".',
    syntax: "event.key",
    parameters: [],
    returns: 'Một chuỗi như "Enter", "Escape" hoặc "a".',
    example: 'if (event.key === "Enter") themMuc();',
    context: "Chọn hành động phù hợp trong handler keydown.",
    steps: [3],
    mistake: 'So sánh với "enter" hoặc dùng key như vị trí vật lý của phím.',
    related: ["keydown", "strict-equality"],
    url: api("KeyboardEvent/key"),
    foundationIds: ["f-events"],
  }),
  term(
    "value",
    "value",
    "value",
    "Giá trị hiện tại của điều khiển",
    "property",
    {
      explanation:
        "Đọc nội dung đang nhập trong input hoặc giá trị chọn của select. Với input thông thường, kể cả type=number, value vẫn là chuỗi.",
      syntax: "input.value; input.value = text",
      parameters: [],
      returns:
        "Chuỗi của điều khiển; gán value thay đổi nội dung nhưng không tự phát input.",
      example: "const ten = oTen.value.trim();",
      context: "Lấy dữ liệu đầu vào trước khi tạo hoặc cập nhật đối tượng.",
      steps: [3],
      mistake:
        "Đọc textContent của input hoặc cộng hai value mà chưa đổi sang số.",
      related: ["textContent", "trim", "Number"],
      url: api("HTMLInputElement/value"),
      foundationIds: ["f-types", "f-events"],
    },
  ),
  term(
    "textContent",
    "textContent",
    "text content",
    "Nội dung văn bản của nút",
    "property",
    {
      explanation:
        "Đọc văn bản của nút và các nút con. Gán chuỗi thay toàn bộ con bằng văn bản; chuỗi chứa thẻ không được phân tích thành HTML.",
      syntax: "element.textContent = text",
      parameters: [],
      returns:
        "Chuỗi văn bản với Element; document và doctype có thể trả null.",
      example: "the.textContent = oNhap.value;",
      context:
        "Hiển thị dữ liệu người học nhập mà không biến nó thành mã HTML.",
      steps: [3],
      mistake: "Gán vào thẻ đang chứa nút Sửa/Xóa làm mất luôn các nút con đó.",
      related: ["value", "innerHTML", "createElement"],
      url: api("Node/textContent"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "innerHTML",
    "innerHTML",
    "inner H T M L",
    "Chuỗi HTML bên trong phần tử",
    "property",
    {
      explanation:
        "Đọc hoặc phân tích chuỗi thành cây HTML. Không ghép dữ liệu người dùng vào innerHTML vì có thể tạo nội dung thực thi ngoài ý muốn.",
      syntax: "element.innerHTML",
      parameters: [],
      returns: "Chuỗi HTML khi đọc; phép gán thay thế các nút con.",
      example: 'vung.innerHTML = "<p>Mẫu HTML cố định</p>";',
      context:
        "Nhận biết API phân tích markup; bài nhập liệu ưu tiên createElement/textContent.",
      steps: [3],
      mistake:
        "Dùng innerHTML += làm dựng lại các nút cũ và mất listener gắn trực tiếp.",
      related: ["textContent", "createElement", "append"],
      url: api("Element/innerHTML"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "createElement",
    "createElement()",
    "create element",
    "Tạo một phần tử mới",
    "method",
    {
      explanation:
        "Tạo phần tử trong bộ nhớ, chưa đặt vào trang. Sau đó gán thuộc tính/nội dung và dùng append hoặc appendChild để hiển thị.",
      syntax: "document.createElement(tagName)",
      parameters: [
        {
          name: "tagName",
          description: "Tên tag như p, li hoặc button; không gồm dấu < >.",
        },
      ],
      returns: "Element mới chưa được gắn vào DOM.",
      example:
        'const the = document.createElement("li");\nthe.textContent = "Sách mới";',
      context: "CREATE tạo từng thẻ và nút của bản ghi từ dữ liệu đã kiểm tra.",
      steps: [3],
      mistake: "Tạo nút xong nhưng quên gắn vào một phần tử cha.",
      related: ["append", "appendChild", "textContent"],
      url: api("Document/createElement"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "append",
    "append()",
    "append",
    "Thêm nút hoặc văn bản vào cuối",
    "method",
    {
      explanation:
        "Thêm nhiều Node hoặc chuỗi vào cuối phần tử. Một Node đang có cha sẽ được chuyển vị trí, không tự nhân bản.",
      syntax: "parent.append(nodeOrText, ...others)",
      parameters: [
        {
          name: "nodeOrText",
          description: "Một hoặc nhiều Node hay chuỗi cần thêm.",
        },
      ],
      returns: "undefined.",
      example: 'danhSach.append(the, " ");',
      context: "Đưa bản ghi vừa tạo vào danh sách đang hiển thị.",
      steps: [3],
      mistake:
        "Tái sử dụng cùng một li cho nhiều bản ghi nên chỉ thấy nút bị chuyển chỗ.",
      related: ["createElement", "appendChild", "remove"],
      url: api("Element/append"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "appendChild",
    "appendChild()",
    "append child",
    "Gắn một nút con vào cuối",
    "method",
    {
      explanation:
        "Nhận một Node; chuỗi văn bản không phải đối số hợp lệ. Có thể dùng giá trị trả về để tiếp tục làm việc với nút đã thêm.",
      syntax: "parent.appendChild(node)",
      parameters: [
        {
          name: "node",
          description: "Node cần gắn; DocumentFragment chuyển các con của nó.",
        },
      ],
      returns: "Node đã thêm; với DocumentFragment trả fragment đã rỗng.",
      example: "danhSach.appendChild(the);",
      context:
        "Hoàn tất thao tác CREATE bằng cách nối nút mới với vùng danh sách.",
      steps: [3],
      mistake: 'Truyền chuỗi trực tiếp như appendChild("Ghi chú").',
      related: ["append", "createElement", "children"],
      url: api("Node/appendChild"),
      foundationIds: ["f-render"],
    },
  ),
  term("remove", "remove()", "remove", "Xóa phần tử khỏi cây DOM", "method", {
    explanation:
      "Tách chính phần tử đang gọi khỏi cha. Việc xóa DOM không tự xóa bản ghi tương ứng trong một mảng dữ liệu.",
    syntax: "element.remove()",
    parameters: [],
    returns: "undefined; gọi trên nút đã tách không gây lỗi.",
    example: "theCanXoa.remove();",
    context:
      "DELETE bỏ đúng thẻ được chọn, hoặc render lại sau khi xóa dữ liệu.",
    steps: [3],
    mistake:
      "Gọi danhSach.remove() thay vì theCanXoa.remove(), làm mất cả danh sách.",
    related: ["parentElement", "dataset", "filter"],
    url: api("Element/remove"),
    foundationIds: ["f-render"],
  }),
];

DICTIONARY.push(
  term(
    "setAttribute",
    "setAttribute()",
    "set attribute",
    "Đặt thuộc tính HTML",
    "method",
    {
      explanation:
        'Đặt tên và giá trị thuộc tính; giá trị được chuyển thành chuỗi. Thuộc tính boolean phụ thuộc sự có mặt, không phụ thuộc chuỗi "false".',
      syntax: "element.setAttribute(name, value)",
      parameters: [
        { name: "name", description: "Tên thuộc tính." },
        { name: "value", description: "Giá trị sẽ được lưu thành chuỗi." },
      ],
      returns: "undefined.",
      example: 'anh.setAttribute("alt", "Ảnh đại diện của An");',
      context: "UPDATE thuộc tính của thẻ hoặc nội dung hỗ trợ tiếp cận.",
      steps: [3],
      mistake: 'setAttribute("disabled", "false") vẫn vô hiệu hóa điều khiển.',
      related: ["getAttribute", "removeAttribute", "disabled"],
      url: api("Element/setAttribute"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "getAttribute",
    "getAttribute()",
    "get attribute",
    "Đọc thuộc tính HTML",
    "method",
    {
      explanation:
        "Đọc chuỗi trong thuộc tính HTML, không phải lúc nào cũng là giá trị hiện tại của DOM property; input.value là ví dụ cần phân biệt.",
      syntax: "element.getAttribute(name)",
      parameters: [{ name: "name", description: "Tên thuộc tính cần đọc." }],
      returns: "Chuỗi thuộc tính, hoặc null nếu thuộc tính không tồn tại.",
      example: 'const moTa = anh.getAttribute("alt");',
      context: "READ dữ liệu khai báo trên phần tử trước khi xử lý.",
      steps: [1, 3],
      mistake:
        'Dùng getAttribute("value") để đọc nội dung người dùng vừa nhập.',
      related: ["value", "setAttribute", "dataset"],
      url: api("Element/getAttribute"),
      foundationIds: ["f-dom", "f-render"],
    },
  ),
  term(
    "removeAttribute",
    "removeAttribute()",
    "remove attribute",
    "Bỏ thuộc tính HTML",
    "method",
    {
      explanation:
        'Xóa hẳn thuộc tính khỏi phần tử. Với thuộc tính boolean, đây là cách bỏ hiệu lực thay vì gán chuỗi "false".',
      syntax: "element.removeAttribute(name)",
      parameters: [{ name: "name", description: "Tên thuộc tính cần bỏ." }],
      returns: "undefined; không lỗi nếu thuộc tính đã không có.",
      example: 'nut.removeAttribute("disabled");',
      context: "Khôi phục khả năng thao tác khi dữ liệu đã hợp lệ.",
      steps: [3],
      mistake:
        'Gán disabled="false" thay vì bỏ thuộc tính hoặc đặt property false.',
      related: ["setAttribute", "disabled"],
      url: api("Element/removeAttribute"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "classList",
    "classList",
    "class list",
    "Danh sách class của phần tử",
    "property",
    {
      explanation:
        "DOMTokenList cho phép thay từng class mà không làm mất các class khác. Các tên class truyền riêng không chứa dấu chấm.",
      syntax: "element.classList.add(name)",
      parameters: [],
      returns: "DOMTokenList sống phản ánh thuộc tính class.",
      example: 'the.classList.add("hoan-thanh");',
      context: "Đổi trạng thái hiển thị bằng class CSS đã định nghĩa.",
      steps: [3],
      mistake:
        'Truyền ".hoan-thanh" hoặc gán lại className làm mất các class cần giữ.',
      related: ["classList.add", "classList.remove", "classList.toggle"],
      url: api("Element/classList"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "classList.add",
    "classList.add()",
    "class list add",
    "Thêm class",
    "method",
    {
      explanation:
        "Thêm một hay nhiều token class; class đã có không được thêm trùng. Token rỗng hoặc chứa khoảng trắng gây lỗi.",
      syntax: "element.classList.add(token, ...tokens)",
      parameters: [
        {
          name: "token",
          description: "Tên class đơn, không dấu chấm hay khoảng trắng.",
        },
      ],
      returns: "undefined.",
      example: 'the.classList.add("dang-sua");',
      context: "Đánh dấu thẻ vừa chuyển vào trạng thái sửa.",
      steps: [3],
      mistake: 'Thêm "dang-sua noi-bat" như một token thay vì hai đối số.',
      related: ["classList", "classList.remove"],
      url: api("DOMTokenList/add"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "classList.remove",
    "classList.remove()",
    "class list remove",
    "Bỏ class",
    "method",
    {
      explanation:
        "Gỡ các token class được chỉ định; không xóa phần tử và không ảnh hưởng các class còn lại.",
      syntax: "element.classList.remove(token, ...tokens)",
      parameters: [{ name: "token", description: "Tên class muốn gỡ." }],
      returns: "undefined.",
      example: 'the.classList.remove("dang-sua");',
      context: "Kết thúc trạng thái sửa sau khi lưu thành công.",
      steps: [3],
      mistake:
        "Nhầm classList.remove() với element.remove(), làm mất cả phần tử.",
      related: ["classList", "remove"],
      url: api("DOMTokenList/remove"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "classList.toggle",
    "classList.toggle()",
    "class list toggle",
    "Đảo hoặc đặt trạng thái class",
    "method",
    {
      explanation:
        "Không có force thì thêm khi thiếu, bỏ khi có. Có force thì trạng thái được đặt theo boolean, phù hợp render từ dữ liệu.",
      syntax: "element.classList.toggle(token, force)",
      parameters: [
        { name: "token", description: "Tên class." },
        {
          name: "force",
          description: "Boolean tùy chọn: true thêm, false bỏ.",
        },
      ],
      returns: "true nếu class có mặt sau thao tác, ngược lại false.",
      example: 'the.classList.toggle("xong", daXong);',
      context:
        "Hiển thị đúng trạng thái hoàn thành thay vì đảo class một cách mù quáng.",
      steps: [3],
      mistake:
        "Render nhiều lần bằng toggle không có force khiến giao diện tự đảo.",
      related: ["classList", "boolean"],
      url: api("DOMTokenList/toggle"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "dataset",
    "dataset",
    "data set",
    "Truy cập thuộc tính data-*",
    "property",
    {
      explanation:
        "Ánh xạ data-book-id thành dataset.bookId. Giá trị luôn là chuỗi; nên giữ ID ổn định thay vì dùng vị trí dòng làm danh tính.",
      syntax: "element.dataset.bookId",
      parameters: [],
      returns: "DOMStringMap; khóa chưa có cho undefined.",
      example: "the.dataset.id = String(sach.id);",
      context: "Liên kết nút sửa/xóa với đúng bản ghi dữ liệu.",
      steps: [1, 3],
      mistake:
        "So sánh trực tiếp ID chuỗi trong dataset với ID số bằng === mà chưa chuẩn hóa.",
      related: ["target", "strict-equality", "Object"],
      url: api("HTMLElement/dataset"),
      foundationIds: ["f-render", "f-types"],
    },
  ),
  term("style", "style", "style", "Các kiểu CSS nội tuyến", "property", {
    explanation:
      "Cho phép đọc và đặt CSS inline; không đại diện toàn bộ style tính toán từ stylesheet. Tên có gạch ngang thường chuyển camelCase khi dùng dấu chấm.",
    syntax: "element.style.backgroundColor = color",
    parameters: [],
    returns:
      "Đối tượng style nội tuyến; thuộc tính chưa đặt có thể là chuỗi rỗng.",
    example: 'loiChao.style.color = "blue";',
    context: "Quan sát thay đổi một thuộc tính CSS trong bài khởi động.",
    steps: [3],
    mistake:
      "Đặt fontSize bằng số thiếu đơn vị, hoặc mong style đọc được mọi CSS từ class.",
    related: ["classList", "value"],
    url: api("HTMLElement/style"),
    foundationIds: ["f-render"],
  }),
  term("hidden", "hidden", "hidden", "Thuộc tính ẩn phần tử", "property", {
    explanation:
      "Gán true để ẩn phần tử thông thường và false để hiện lại. Việc ẩn không xóa nút hay dữ liệu của nó khỏi DOM.",
    syntax: "element.hidden = true",
    parameters: [],
    returns: "Thông thường là boolean; HTML còn có trạng thái until-found.",
    example: "huongDan.hidden = !huongDan.hidden;",
    context: "Bật/tắt vùng hướng dẫn hoặc trạng thái trống.",
    steps: [3],
    mistake:
      "Nhầm ẩn phần tử với xóa bản ghi, hoặc để CSS display ghi đè trạng thái hidden.",
    related: ["remove", "not", "classList"],
    url: api("HTMLElement/hidden"),
    foundationIds: ["f-render"],
  }),
  term(
    "checked",
    "checked",
    "checked",
    "Trạng thái đang chọn của checkbox",
    "property",
    {
      explanation:
        "Đọc trạng thái hiện tại của checkbox hoặc radio. Thuộc tính HTML checked mô tả mặc định, không thay thế property sau tương tác.",
      syntax: "checkbox.checked",
      parameters: [],
      returns: "Boolean.",
      example: "const daXong = oChon.checked;",
      context: "Đọc trạng thái điểm danh hoặc hoàn thành một công việc.",
      steps: [3],
      mistake: "Đọc value để kết luận checkbox đã được tích hay chưa.",
      related: ["change", "value", "boolean"],
      url: api("HTMLInputElement/checked"),
      foundationIds: ["f-events"],
    },
  ),
  term(
    "disabled",
    "disabled",
    "disabled",
    "Vô hiệu hóa điều khiển",
    "property",
    {
      explanation:
        "Đặt boolean để ngăn dùng một điều khiển. Điều khiển disabled thường không nhận focus và bị bỏ khỏi dữ liệu gửi form.",
      syntax: "button.disabled = condition",
      parameters: [],
      returns: "Boolean phản ánh trạng thái disabled của điều khiển.",
      example: 'nutLuu.disabled = oNhap.value.trim() === "";',
      context:
        "Hướng dẫn người dùng khi thao tác chưa hợp lệ; handler vẫn cần kiểm tra dữ liệu.",
      steps: [3],
      mistake: "Chỉ vô hiệu hóa nút mà bỏ kiểm tra trong handler.",
      related: ["trim", "setAttribute", "removeAttribute"],
      url: api("HTMLButtonElement/disabled"),
      foundationIds: ["f-events", "f-conditionals"],
    },
  ),
  term(
    "children",
    "children",
    "children",
    "Các phần tử con trực tiếp",
    "property",
    {
      explanation:
        "Chứa Element con trực tiếp, không gồm text node và không lấy toàn bộ hậu duệ. Danh sách sống thay đổi theo DOM.",
      syntax: "element.children",
      parameters: [],
      returns: "HTMLCollection sống; length là số phần tử con.",
      example: "const soThe = danhSach.children.length;",
      context: "Đếm số thẻ hiện có khi DOM là nguồn dữ liệu.",
      steps: [1, 3],
      mistake: "Vừa duyệt xuôi danh sách sống vừa xóa làm bỏ sót phần tử.",
      related: ["querySelectorAll", "parentElement", "remove"],
      url: api("Element/children"),
      foundationIds: ["f-dom"],
    },
  ),
  term(
    "parentElement",
    "parentElement",
    "parent element",
    "Phần tử cha trực tiếp",
    "property",
    {
      explanation:
        "Đi lên đúng một cấp Element. Khi HTML thêm lớp bọc, quan hệ cha có thể đổi; closest với selector thường rõ ý hơn.",
      syntax: "element.parentElement",
      parameters: [],
      returns: "Element cha, hoặc null nếu không có cha là Element.",
      example: "const the = nut.parentElement;",
      context: "Xác định thẻ chứa một nút trước khi cập nhật hoặc xóa.",
      steps: [1, 3],
      mistake:
        "Dùng nhiều parentElement nối nhau và phụ thuộc cứng vào số lớp bọc.",
      related: ["closest", "children"],
      url: api("Node/parentElement"),
      foundationIds: ["f-dom"],
    },
  ),
  term(
    "closest",
    "closest()",
    "closest",
    "Tìm chính nó hoặc tổ tiên khớp selector",
    "method",
    {
      explanation:
        "Bắt đầu từ phần tử hiện tại rồi đi lên cha đến khi gặp selector phù hợp. Không tìm xuống các con.",
      syntax: "element.closest(selector)",
      parameters: [{ name: "selector", description: "Bộ chọn CSS hợp lệ." }],
      returns: "Element khớp gần nhất, hoặc null.",
      example: 'const the = event.target.closest("li[data-id]");',
      context: "Tìm đúng thẻ khi người dùng bấm biểu tượng nằm trong nút.",
      steps: [1, 3],
      mistake:
        "Không kiểm tra null hoặc không xác nhận thẻ thuộc đúng danh sách đang xử lý.",
      related: ["target", "parentElement", "dataset"],
      url: api("Element/closest"),
      foundationIds: ["f-dom", "f-events"],
    },
  ),
  term("FormData", "FormData", "form data", "Tập dữ liệu biểu mẫu", "object", {
    explanation:
      "Thu thập điều khiển có name và đủ điều kiện được gửi. Checkbox chưa tích và điều khiển disabled không được thu vào.",
    syntax: "new FormData(form)",
    parameters: [
      {
        name: "form",
        description: "HTMLFormElement có các điều khiển mang name.",
      },
    ],
    returns:
      "FormData chứa các cặp khóa/giá trị; một khóa có thể xuất hiện nhiều lần.",
    example:
      'const duLieu = new FormData(form);\nconst ten = duLieu.get("ten");',
    context: "Đọc nhiều trường trong handler submit.",
    steps: [3],
    mistake:
      "Chỉ đặt id mà quên name, hoặc dùng get thay vì getAll cho nhiều checkbox cùng tên.",
    related: ["submit", "value", "disabled"],
    url: api("FormData"),
    foundationIds: ["f-events"],
  }),
  term(
    "DOMContentLoaded",
    "DOMContentLoaded",
    "D O M content loaded",
    "Sự kiện HTML đã phân tích xong",
    "event",
    {
      explanation:
        "Báo cây DOM ban đầu đã sẵn sàng sau các script defer/module liên quan. Không cần chờ ảnh tải xong để tìm phần tử.",
      syntax: 'document.addEventListener("DOMContentLoaded", khoiDong)',
      parameters: [
        { name: "khoiDong", description: "Hàm truy cập DOM và gắn listener." },
      ],
      returns: "Không có giá trị trả về riêng; đây là tên sự kiện.",
      example: 'document.addEventListener("DOMContentLoaded", khoiDong);',
      context: "Chẩn đoán SELECT chạy trước khi phần tử HTML xuất hiện.",
      steps: [1, 2],
      mistake:
        "Đăng ký sau khi sự kiện đã xảy ra rồi mong nó phát lại; với script ngoài có thể dùng defer.",
      related: ["document", "addEventListener", "null"],
      url: api("Document/DOMContentLoaded_event"),
      foundationIds: ["f-runtime", "f-dom"],
    },
  ),
  term(
    "replaceChildren",
    "replaceChildren()",
    "replace children",
    "Thay toàn bộ nút con",
    "method",
    {
      explanation:
        "Thay các con bằng những Node hoặc chuỗi được đưa vào. Không truyền đối số thì làm rỗng vùng chứa.",
      syntax: "element.replaceChildren(...nodesOrText)",
      parameters: [
        {
          name: "nodesOrText",
          description: "Các nút hoặc chuỗi mới; có thể bỏ hết.",
        },
      ],
      returns: "undefined.",
      example: "danhSach.replaceChildren();",
      context: "Dọn vùng hiển thị trước khi render lại từ mảng dữ liệu.",
      steps: [3],
      mistake: "Làm rỗng cả vùng chứa toolbar thay vì chỉ vùng danh sách.",
      related: ["createElement", "append", "Array"],
      url: api("Element/replaceChildren"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "const",
    "const",
    "const",
    "Khai báo liên kết không gán lại",
    "keyword",
    {
      explanation:
        "Tên biến phải có giá trị khởi tạo và không được gán sang giá trị khác. Nội dung object hoặc array được tham chiếu vẫn có thể thay đổi.",
      syntax: "const name = value;",
      parameters: [],
      returns: "Khai báo không phải lời gọi hàm nên không có giá trị trả về.",
      example: 'const nutThem = document.getElementById("nut-them");',
      context: "Giữ tham chiếu phần tử đã chọn trong STEP 1.",
      steps: [1, 3],
      mistake: "Tưởng const tự đóng băng mọi thuộc tính của object.",
      related: ["let", "Object", "Array"],
      url: js("Statements/const"),
      foundationIds: ["f-types", "f-scope"],
    },
  ),
  term("let", "let", "let", "Khai báo biến có thể gán lại", "keyword", {
    explanation:
      "Tạo biến phạm vi khối, dùng khi giá trị cần thay đổi như bộ đếm. Không đọc biến trước dòng khai báo trong cùng phạm vi.",
    syntax: "let count = 0;",
    parameters: [],
    returns: "Khai báo không có giá trị trả về.",
    example: "let soLan = 0;\nsoLan = soLan + 1;",
    context: "Giữ trạng thái thay đổi giữa các lần xử lý sự kiện.",
    steps: [1, 3],
    mistake: "Khai báo bộ đếm bên trong handler nên mỗi click lại trở về 0.",
    related: ["const", "assignment", "addition"],
    url: js("Statements/let"),
    foundationIds: ["f-types", "f-scope"],
  }),
  term("function", "function", "function", "Khai báo một hàm", "keyword", {
    explanation:
      "Đặt tên cho nhóm lệnh để gọi nhiều lần. Khai báo hàm chưa thực hiện công việc; gọi hàm mới chạy thân hàm.",
    syntax: "function name(parameter) { /* body */ }",
    parameters: [
      {
        name: "parameter",
        description: "Tên nhận dữ liệu khi gọi; có thể có nhiều hoặc không có.",
      },
    ],
    returns: "Hàm trả giá trị qua return; thiếu return thì undefined.",
    example: 'function doiLoiChao() { loiChao.textContent = "Xin chào!"; }',
    context: "HANDLE gom công việc của một hành động vào hàm có tên.",
    steps: [2, 3],
    mistake:
      "Gọi hàm khi truyền listener hoặc khai báo nhưng quên đăng ký sự kiện.",
    related: ["return", "callback", "addEventListener"],
    url: js("Statements/function"),
    foundationIds: ["f-functions"],
  }),
  term("return", "return", "return", "Kết thúc hàm và trả kết quả", "keyword", {
    explanation:
      "Thoát ngay khỏi hàm hiện tại. Dùng return sớm sau thông báo dữ liệu sai để ngăn các lệnh tạo bản ghi phía sau chạy.",
    syntax: "return expression;",
    parameters: [],
    returns: "Giá trị expression cho bên gọi; return trống cho undefined.",
    example: 'if (noiDung === "") { return; }',
    context: "Chặn CREATE/UPDATE khi đầu vào không hợp lệ.",
    steps: [3],
    mistake: "Chỉ hiện thông báo rồi quên return nên vẫn tạo bản ghi rỗng.",
    related: ["if", "function", "undefined"],
    url: js("Statements/return"),
    foundationIds: ["f-functions"],
  }),
  term(
    "callback",
    "callback",
    "call back",
    "Hàm được truyền để gọi lại",
    "function",
    {
      explanation:
        "Một hàm nhận hàm khác để quyết định lúc gọi nó. Callback không nhất thiết bất đồng bộ; forEach gọi đồng bộ, listener chờ sự kiện.",
      syntax: 'button.addEventListener("click", handler)',
      parameters: [],
      returns:
        "Tùy callback và API nhận nó; listener không dùng giá trị return để hủy sự kiện.",
      example: 'nut.addEventListener("click", themGhiChu);',
      context: "Giải thích tại sao LISTEN truyền tên hàm HANDLE.",
      steps: [2, 3],
      mistake:
        "Đồng nhất mọi callback với tác vụ chạy sau hoặc viết handler().",
      related: ["function", "forEach", "addEventListener"],
      url: "https://developer.mozilla.org/en-US/docs/Glossary/Callback_function",
      foundationIds: ["f-higher-order", "f-events"],
    },
  ),
  term("string", "string", "string", "Kiểu chuỗi văn bản", "type", {
    explanation:
      "Dữ liệu văn bản được đặt trong dấu nháy hoặc template literal. Chuỗi là giá trị nguyên thủy bất biến; các phương thức như trim trả chuỗi mới.",
    syntax: 'const text = "Xin chào";',
    parameters: [],
    returns: "Giá trị chuỗi; phương thức cụ thể có kết quả riêng.",
    example: 'const ten = "An";\nconsole.log("Chào " + ten);',
    context: "Dữ liệu đọc từ input trước khi kiểm tra và hiển thị.",
    steps: [3],
    mistake: 'Tưởng chuỗi "12" là số 12 khi cộng.',
    related: ["value", "addition", "trim"],
    url: js("Global_Objects/String"),
    foundationIds: ["f-types", "f-strings"],
  }),
  term("number", "number", "number", "Kiểu số của JavaScript", "type", {
    explanation:
      "Biểu diễn số nguyên và số thập phân bằng kiểu Number; có NaN và Infinity. Phép tính thập phân có thể có sai số.",
    syntax: "const price = 25000;",
    parameters: [],
    returns: 'Một giá trị số; typeof cho "number", kể cả NaN.',
    example: "const tong = 25000 * 2;",
    context: "Tính số lượng, tổng tiền hoặc điểm từ đầu vào đã chuyển kiểu.",
    steps: [3],
    mistake:
      "Không kiểm tra NaN hoặc dùng so sánh thập phân chính xác cho mọi bài toán tiền tệ.",
    related: ["Number", "Number.isFinite", "addition"],
    url: js("Global_Objects/Number"),
    foundationIds: ["f-numbers"],
  }),
  term("boolean", "boolean", "boolean", "Giá trị đúng hoặc sai", "type", {
    explanation:
      'Chỉ có true và false. Đây là kiểu của kết quả so sánh và các trạng thái như checked; chuỗi "false" không phải boolean false.',
    syntax: "const done = false;",
    parameters: [],
    returns: "Giá trị nguyên thủy true hoặc false.",
    example: "const daXong = oChon.checked;",
    context: "Biểu diễn trạng thái để chọn nhánh xử lý hoặc class cần hiện.",
    steps: [3],
    mistake:
      'Dùng chuỗi "false" trong if và bất ngờ vì chuỗi không rỗng là truthy.',
    related: ["if", "checked", "strict-equality"],
    url: js("Global_Objects/Boolean"),
    foundationIds: ["f-types", "f-operators"],
  }),
  term(
    "null",
    "null",
    "null",
    "Giá trị chủ động biểu thị không có",
    "keyword",
    {
      explanation:
        "Một giá trị nguyên thủy thường dùng cho kết quả không tìm thấy. getElementById trả null khi ID sai hoặc phần tử chưa tồn tại.",
      syntax: "if (element === null) { /* handle missing */ }",
      parameters: [],
      returns: "Không phải hàm; null là một giá trị.",
      example: 'const nut = document.getElementById("khong-co");',
      context:
        "Chẩn đoán lỗi SELECT trước khi truy cập textContent hoặc listener.",
      steps: [1, 3],
      mistake:
        "Gọi addEventListener trên null mà không kiểm tra HTML/ID/thời điểm chạy.",
      related: ["getElementById", "undefined", "if"],
      url: js("Operators/null"),
      foundationIds: ["f-types", "f-dom"],
    },
  ),
  term(
    "undefined",
    "undefined",
    "undefined",
    "Giá trị chưa được xác định",
    "variable",
    {
      explanation:
        'Biến đã khai báo nhưng chưa gán, thuộc tính không có, hoặc hàm thiếu return thường cho undefined. Nó khác null và khác chuỗi "undefined".',
      syntax: "let value;",
      parameters: [],
      returns: "Giá trị nguyên thủy undefined; không phải một hàm.",
      example: "let ketQua;\nconsole.log(ketQua);",
      context:
        "Giải thích kết quả thiếu dữ liệu hoặc callback được truyền sai.",
      steps: [3],
      mistake:
        "Nhầm biến chưa khai báo gây ReferenceError với biến đang có giá trị undefined.",
      related: ["null", "return", "typeof"],
      url: js("Global_Objects/undefined"),
      foundationIds: ["f-types"],
    },
  ),
  term("typeof", "typeof", "type of", "Đọc nhãn kiểu dữ liệu", "operator", {
    explanation:
      'Trả chuỗi mô tả kiểu. Có ngoại lệ lịch sử typeof null là "object"; Array cũng cho "object", nên kiểm tra mảng bằng Array.isArray.',
    syntax: "typeof value",
    parameters: [{ name: "value", description: "Giá trị cần xem kiểu." }],
    returns:
      'Chuỗi như "string", "number", "boolean", "function" hoặc "object".',
    example: "console.log(typeof oSoLuong.value); // string",
    context: "Tìm nguyên nhân phép cộng bị nối chuỗi.",
    steps: [3],
    mistake: "Dùng typeof để phân biệt null hoặc mảng với object thông thường.",
    related: ["value", "string", "number", "null"],
    url: js("Operators/typeof"),
    foundationIds: ["f-types"],
  }),
  term("assignment", "=", "assignment", "Toán tử gán", "operator", {
    explanation:
      "Đưa giá trị bên phải vào biến hoặc property bên trái. Đây là thao tác thay đổi giá trị, không phải kiểm tra bằng nhau.",
    syntax: "target = value",
    parameters: [
      { name: "target", description: "Biến hoặc thuộc tính có thể gán." },
      { name: "value", description: "Giá trị mới." },
    ],
    returns:
      "Giá trị vừa gán; bởi vậy gán trong if có thể vô tình cho điều kiện truthy.",
    example: 'loiChao.textContent = "Đã cập nhật";',
    context: "UPDATE trạng thái hoặc nội dung của phần tử.",
    steps: [3],
    mistake: 'Viết if (ten = "An") thay vì so sánh ten === "An".',
    related: ["strict-equality", "let", "textContent"],
    url: js("Operators/Assignment"),
    foundationIds: ["f-operators"],
  }),
  term(
    "strict-equality",
    "===",
    "strict equality",
    "So sánh bằng nghiêm ngặt",
    "operator",
    {
      explanation:
        "So sánh không chuyển kiểu ngầm. Object được so theo danh tính tham chiếu, không theo nội dung các thuộc tính.",
      syntax: "left === right",
      parameters: [
        { name: "left, right", description: "Hai giá trị cần so sánh." },
      ],
      returns: 'Boolean; ví dụ "1" === 1 cho false.',
      example: 'if (noiDung === "") { return; }',
      context: "Kiểm tra trạng thái và ID sau khi đã chuẩn hóa kiểu.",
      steps: [3],
      mistake:
        "Dùng = thay ===, hoặc mong hai object khác nhau có cùng nội dung sẽ bằng nhau.",
      related: ["assignment", "dataset", "boolean"],
      url: js("Operators/Strict_equality"),
      foundationIds: ["f-operators"],
    },
  ),
  term("addition", "+", "addition", "Cộng số hoặc nối chuỗi", "operator", {
    explanation:
      "Nếu phép chuyển giá trị dẫn đến chuỗi ở một phía, + nối chuỗi. Với dữ liệu số đã chuyển kiểu, nó thực hiện phép cộng.",
    syntax: "left + right",
    parameters: [
      {
        name: "left, right",
        description: "Hai toán hạng; cần hiểu kiểu trước khi cộng.",
      },
    ],
    returns: "Số hoặc chuỗi tùy toán hạng; BigInt có quy tắc riêng.",
    example: "const tong = Number(oA.value) + Number(oB.value);",
    context: "Cộng bộ đếm, lượng hàng hoặc ghép văn bản phản hồi.",
    steps: [3],
    mistake: '"2" + "3" cho "23" thay vì 5.',
    related: ["Number", "value", "string"],
    url: js("Operators/Addition"),
    foundationIds: ["f-operators", "f-numbers"],
  }),
  term("and", "&&", "logical and", "Toán tử VÀ ngắn mạch", "operator", {
    explanation:
      "Duyệt từ trái sang phải và dừng ở giá trị falsy đầu tiên. Nó trả một toán hạng, không nhất thiết trả boolean.",
    syntax: "conditionA && conditionB",
    parameters: [
      {
        name: "conditionA, conditionB",
        description: "Biểu thức được kiểm tra theo thứ tự.",
      },
    ],
    returns: "Giá trị falsy đầu tiên, hoặc giá trị cuối nếu tất cả truthy.",
    example: 'if (ten !== "" && soLuong > 0) { luu(); }',
    context: "Yêu cầu nhiều điều kiện hợp lệ trước khi CREATE.",
    steps: [3],
    mistake: "Tưởng hai vế luôn chạy hoặc kết quả luôn là true/false.",
    related: ["if", "boolean", "not"],
    url: js("Operators/Logical_AND"),
    foundationIds: ["f-operators"],
  }),
  term("not", "!", "logical not", "Phủ định giá trị logic", "operator", {
    explanation:
      "Chuyển toán hạng sang boolean rồi đảo giá trị. Có thể dùng cho trạng thái nhưng nên tránh nhiều dấu ! khó đọc.",
    syntax: "!value",
    parameters: [
      {
        name: "value",
        description: "Giá trị cần kiểm tra theo quy tắc truthy/falsy.",
      },
    ],
    returns: "Boolean.",
    example: "huongDan.hidden = !huongDan.hidden;",
    context: "Đảo trạng thái hiện/ẩn hoặc kiểm tra phần tử bị thiếu.",
    steps: [3],
    mistake: '!"false" là false vì chuỗi "false" không rỗng.',
    related: ["boolean", "hidden", "if"],
    url: js("Operators/Logical_NOT"),
    foundationIds: ["f-operators"],
  }),
  term("if", "if…else", "if else", "Chọn nhánh xử lý", "keyword", {
    explanation:
      "Chỉ chạy một nhánh theo điều kiện truthy/falsy. Đặt kiểm tra dữ liệu trước phần tạo hoặc cập nhật để tránh trạng thái sai.",
    syntax: "if (condition) { /* true */ } else { /* false */ }",
    parameters: [
      { name: "condition", description: "Biểu thức xác định nhánh thực thi." },
    ],
    returns: "Câu lệnh không trả một giá trị như hàm.",
    example: 'if (ten === "") { baoLoi(); return; }',
    context: "HANDLE quyết định có thể lưu dữ liệu hay phải yêu cầu sửa.",
    steps: [3],
    mistake:
      "Đặt dấu chấm phẩy ngay sau if(condition), làm khối sau chạy vô điều kiện.",
    related: ["return", "strict-equality", "and"],
    url: js("Statements/if...else"),
    foundationIds: ["f-conditionals"],
  }),
  term("for", "for", "for loop", "Vòng lặp có bộ đếm", "keyword", {
    explanation:
      "Lặp theo khởi tạo, điều kiện rồi bước cập nhật. Luôn kiểm tra giới hạn và biến đếm để tránh lặp vô hạn hoặc vượt chỉ số mảng.",
    syntax: "for (let i = 0; i < items.length; i = i + 1) { /* ... */ }",
    parameters: [],
    returns: "Câu lệnh lặp không có giá trị trả về riêng.",
    example:
      "for (let i = 0; i < sach.length; i = i + 1) { console.log(sach[i]); }",
    context: "READ từng bản ghi và tạo các thẻ tương ứng.",
    steps: [3],
    mistake: "Dùng <= length làm truy cập một phần tử ngoài mảng.",
    related: ["Array", "let", "forEach"],
    url: js("Statements/for"),
    foundationIds: ["f-loops"],
  }),
  term("Array", "Array", "array", "Mảng dữ liệu có thứ tự", "object", {
    explanation:
      "Lưu nhiều giá trị theo chỉ số bắt đầu từ 0. Trong bài dữ liệu CRUD, mảng là trạng thái; DOM được dựng từ mảng thay vì làm nguồn dữ liệu duy nhất.",
    syntax: "const items = [value1, value2];",
    parameters: [],
    returns:
      "Đối tượng mảng; truy cập ngoài chỉ số đang có thường cho undefined.",
    example: 'const sach = [{ id: 1, ten: "Dế Mèn" }];',
    context: "Quản lý bộ sưu tập và giữ danh tính bản ghi qua ID.",
    steps: [3],
    mistake: "Dùng chỉ số dòng như ID ổn định sau khi sắp xếp hoặc xóa.",
    related: ["Object", "push", "filter", "map"],
    url: js("Global_Objects/Array"),
    foundationIds: ["f-arrays"],
  }),
  term("push", "Array.push()", "array push", "Thêm vào cuối mảng", "method", {
    explanation:
      "Thay đổi trực tiếp mảng bằng cách thêm các phần tử vào cuối. Không trả mảng mới.",
    syntax: "items.push(item)",
    parameters: [
      { name: "item", description: "Một hoặc nhiều giá trị cần thêm." },
    ],
    returns: "Độ dài mới của mảng.",
    example: 'sach.push({ id: 2, ten: "Mắt biếc" });',
    context: "CREATE bản ghi dữ liệu rồi gọi render.",
    steps: [3],
    mistake: "Gán items = items.push(item) làm items trở thành một số.",
    related: ["Array", "map", "Object"],
    url: js("Global_Objects/Array/push"),
    foundationIds: ["f-arrays"],
  }),
  term(
    "forEach",
    "forEach()",
    "for each",
    "Thực hiện công việc cho từng mục",
    "method",
    {
      explanation:
        "Gọi callback đồng bộ cho từng phần tử hiện có. Dùng khi cần tác dụng phụ như dựng DOM; không thu kết quả thành một mảng mới.",
      syntax: "items.forEach(handler)",
      parameters: [
        {
          name: "handler",
          description:
            "Nhận phần tử, chỉ số và tập hợp; return của callback bị bỏ qua.",
        },
      ],
      returns: "undefined; không chờ Promise của callback async.",
      example:
        "function hien(sach) { console.log(sach.ten); }\nsach.forEach(hien);",
      context: "READ dữ liệu để tạo các thẻ hoặc gắn listener cho NodeList.",
      steps: [2, 3],
      mistake:
        "Mong forEach trả mảng hoặc dùng return để thoát toàn bộ vòng lặp.",
      related: ["callback", "map", "NodeList"],
      url: js("Global_Objects/Array/forEach"),
      foundationIds: ["f-higher-order", "f-arrays"],
    },
  ),
  term(
    "map",
    "Array.map()",
    "array map",
    "Biến đổi mỗi mục thành mảng mới",
    "method",
    {
      explanation:
        "Tạo mảng kết quả từ return của callback. Không tự sửa mảng gốc; object được trả nguyên tham chiếu vẫn có thể dùng chung với dữ liệu cũ.",
      syntax: "const result = items.map(transform)",
      parameters: [
        {
          name: "transform",
          description: "Callback phải trả giá trị cho từng phần tử kết quả.",
        },
      ],
      returns:
        "Mảng mới cùng độ dài với mảng nguồn, giữ các khoảng trống nếu có.",
      example:
        "const tenSach = sach.map(function (item) { return item.ten; });",
      context: "Lấy một trường dữ liệu hoặc dựng trạng thái cập nhật rõ ràng.",
      steps: [3],
      mistake: "Quên return trong callback nên mảng kết quả chứa undefined.",
      related: ["Array", "return", "forEach"],
      url: js("Global_Objects/Array/map"),
      foundationIds: ["f-higher-order"],
    },
  ),
  term(
    "filter",
    "Array.filter()",
    "array filter",
    "Lọc các mục thỏa điều kiện",
    "method",
    {
      explanation:
        "Tạo mảng mới chứa phần tử có callback cho kết quả truthy. Các object được giữ lại vẫn là cùng tham chiếu, không phải bản sao sâu.",
      syntax: "const result = items.filter(test)",
      parameters: [
        { name: "test", description: "Callback trả điều kiện giữ phần tử." },
      ],
      returns: "Mảng mới, có thể rỗng.",
      example:
        "sach = sach.filter(function (item) { return item.id !== idCanXoa; });",
      context: "DELETE theo ID hoặc READ danh sách đáp ứng bộ lọc.",
      steps: [3],
      mistake: "Đảo điều kiện != thành == làm giữ lại đúng mục cần xóa.",
      related: ["Array", "strict-equality", "find"],
      url: js("Global_Objects/Array/filter"),
      foundationIds: ["f-higher-order"],
    },
  ),
  term(
    "find",
    "Array.find()",
    "array find",
    "Tìm phần tử đầu tiên thỏa điều kiện",
    "method",
    {
      explanation:
        "Dừng khi callback cho kết quả truthy. Nếu phần tử là object, kết quả là tham chiếu của object trong mảng.",
      syntax: "const item = items.find(test)",
      parameters: [
        { name: "test", description: "Callback xác định phần tử cần tìm." },
      ],
      returns: "Phần tử đầu tiên phù hợp hoặc undefined.",
      example:
        "const item = sach.find(function (x) { return x.id === idCanSua; });",
      context: "READ/UPDATE đúng bản ghi thay vì luôn sửa phần tử đầu tiên.",
      steps: [3],
      mistake: "Truy cập item.ten khi không tìm thấy bản ghi.",
      related: ["undefined", "Object", "filter"],
      url: js("Global_Objects/Array/find"),
      foundationIds: ["f-higher-order"],
    },
  ),
  term(
    "splice",
    "Array.splice()",
    "array splice",
    "Xóa hoặc chèn theo vị trí",
    "method",
    {
      explanation:
        "Sửa trực tiếp mảng từ một chỉ số. Chỉ số âm đếm từ cuối, vì vậy phải kiểm tra kết quả tìm vị trí trước khi xóa.",
      syntax: "items.splice(start, deleteCount, ...newItems)",
      parameters: [
        { name: "start", description: "Vị trí bắt đầu." },
        { name: "deleteCount", description: "Số phần tử cần bỏ." },
        {
          name: "newItems",
          description: "Các phần tử chèn thêm, có thể không có.",
        },
      ],
      returns: "Mảng chứa những phần tử đã bị xóa.",
      example: "if (viTri >= 0) { sach.splice(viTri, 1); }",
      context: "DELETE hoặc UPDATE một vị trí đã xác định rõ.",
      steps: [3],
      mistake:
        "Dùng splice(-1, 1) khi không tìm thấy ID, vô tình xóa mục cuối.",
      related: ["Array", "filter", "if"],
      url: js("Global_Objects/Array/splice"),
      foundationIds: ["f-arrays"],
    },
  ),
  term(
    "reduce",
    "Array.reduce()",
    "array reduce",
    "Gộp các phần tử thành một kết quả",
    "method",
    {
      explanation:
        "Chuyển kết quả tích lũy qua mỗi phần tử. Truyền giá trị đầu giúp xử lý mảng rỗng và làm rõ kiểu của kết quả.",
      syntax: "items.reduce(combine, initialValue)",
      parameters: [
        {
          name: "combine",
          description:
            "Callback nhận tích lũy và mục hiện tại, trả tích lũy mới.",
        },
        {
          name: "initialValue",
          description: "Kết quả khởi đầu, như 0 cho tổng tiền.",
        },
      ],
      returns: "Giá trị tích lũy cuối.",
      example:
        "const tong = hang.reduce(function (s, x) { return s + x.gia * x.soLuong; }, 0);",
      context: "Tính hóa đơn, tổng chi tiêu hoặc thống kê.",
      steps: [3],
      mistake: "Quên return hoặc bỏ initialValue rồi lỗi khi mảng rỗng.",
      related: ["Array", "return", "addition"],
      url: js("Global_Objects/Array/reduce"),
      foundationIds: ["f-higher-order"],
    },
  ),
  term("sort", "Array.sort()", "array sort", "Sắp xếp mảng tại chỗ", "method", {
    explanation:
      "Thay đổi mảng gốc. Mặc định so theo chuỗi; sắp số cần comparator trả số âm, 0 hoặc số dương.",
    syntax: "items.sort(compare)",
    parameters: [
      {
        name: "compare",
        description:
          "Callback so sánh hai giá trị; có thể bỏ khi muốn thứ tự chuỗi mặc định.",
      },
    ],
    returns: "Chính mảng đã được sắp, không phải bản sao.",
    example: "diem.sort(function (a, b) { return a - b; });",
    context:
      "READ dữ liệu theo thứ tự giá hoặc điểm mà không nhầm danh tính bản ghi.",
    steps: [3],
    mistake:
      "sort() làm [2, 10] có thứ tự [10, 2], hoặc làm đổi mảng nguồn ngoài dự định.",
    related: ["Array", "callback", "number"],
    url: js("Global_Objects/Array/sort"),
    foundationIds: ["f-higher-order"],
  }),
  term("Object", "Object", "object", "Đối tượng gồm các thuộc tính", "object", {
    explanation:
      "Gom các thông tin của một thực thể theo tên thuộc tính. Phân biệt property lưu giá trị và method là property có giá trị hàm.",
    syntax: 'const item = { id: 1, name: "An" };',
    parameters: [],
    returns:
      "Đối tượng được tham chiếu; hai literal giống nội dung vẫn là hai object khác nhau.",
    example: 'const sinhVien = { id: 1, ten: "An", vang: false };',
    context:
      "Biểu diễn một sinh viên, sản phẩm hoặc ghi chú trong dữ liệu CRUD.",
    steps: [3],
    mistake: "Gán object này cho biến khác rồi tưởng đã có bản sao độc lập.",
    related: ["Array", "strict-equality", "JSON.stringify"],
    url: js("Global_Objects/Object"),
    foundationIds: ["f-objects"],
  }),
  term(
    "JSON.stringify",
    "JSON.stringify()",
    "J S O N stringify",
    "Chuyển dữ liệu thành chuỗi JSON",
    "method",
    {
      explanation:
        "Mã hóa dữ liệu phù hợp JSON để lưu hoặc gửi. Không bảo toàn mọi giá trị JavaScript; function/undefined có thể bị bỏ và vòng tham chiếu gây lỗi.",
      syntax: "JSON.stringify(value)",
      parameters: [
        {
          name: "value",
          description:
            "Dữ liệu cần mã hóa; bài học dùng array/object đơn giản.",
        },
      ],
      returns:
        "Chuỗi JSON, hoặc undefined với một số giá trị cấp cao nhất không mã hóa được.",
      example: 'localStorage.setItem("ghiChu", JSON.stringify(ghiChu));',
      context: "Chuẩn bị dữ liệu cho LocalStorage hoặc body của REST request.",
      steps: [3],
      mistake: 'Lưu object trực tiếp khiến nhận chuỗi "[object Object]".',
      related: ["JSON.parse", "setItem", "Object"],
      url: js("Global_Objects/JSON/stringify"),
      foundationIds: ["f-json"],
    },
  ),
  term(
    "JSON.parse",
    "JSON.parse()",
    "J S O N parse",
    "Đọc dữ liệu từ chuỗi JSON",
    "method",
    {
      explanation:
        "Phân tích JSON hợp lệ thành giá trị JavaScript. Dữ liệu đọc được vẫn cần kiểm tra cấu trúc trước khi dùng như mảng bản ghi.",
      syntax: "JSON.parse(text)",
      parameters: [
        {
          name: "text",
          description:
            "Chuỗi JSON hợp lệ; JSON dùng dấu nháy kép cho tên thuộc tính.",
        },
      ],
      returns: "Giá trị JavaScript được mô tả; JSON sai ném SyntaxError.",
      example:
        'const items = JSON.parse(localStorage.getItem("ghiChu") || "[]");',
      context:
        "Khôi phục bản ghi đã lưu, kết hợp try/catch và kiểm tra Array.isArray.",
      steps: [3],
      mistake:
        "Dùng eval hoặc tin mọi dữ liệu parse thành công đều có đúng schema.",
      related: ["JSON.stringify", "getItem", "try-catch"],
      url: js("Global_Objects/JSON/parse"),
      foundationIds: ["f-json"],
    },
  ),
  term(
    "localStorage",
    "localStorage",
    "local storage",
    "Kho chuỗi bền theo origin",
    "object",
    {
      explanation:
        "Dữ liệu thường còn sau tải lại trang và thuộc origin hiện tại. Không dùng để giữ bí mật; thao tác có thể lỗi nếu bị chặn hoặc hết dung lượng.",
      syntax: "localStorage.setItem(key, value)",
      parameters: [],
      returns:
        "Storage của origin. Studio p58 thay bằng kho riêng của bài; file xuất dùng API trình duyệt.",
      example: 'localStorage.setItem("my-notes-v1", "Ghi chú");',
      context: "CRUD có lưu bền; phân biệt kho bài tập với tiến độ JS Studio.",
      steps: [3],
      mistake:
        "Mong LocalStorage tự đồng bộ giữa mọi thiết bị hoặc dùng file:// như một origin bảo đảm ổn định.",
      related: ["getItem", "setItem", "removeItem", "JSON.stringify"],
      url: api("Window/localStorage"),
      foundationIds: ["f-storage"],
    },
  ),
  term(
    "getItem",
    "Storage.getItem()",
    "storage get item",
    "Đọc chuỗi theo khóa",
    "method",
    {
      explanation:
        "Lấy giá trị đã lưu bằng đúng khóa. Không tồn tại thì null; chuỗi rỗng đã lưu vẫn là dữ liệu khác với không có khóa.",
      syntax: "localStorage.getItem(key)",
      parameters: [
        { name: "key", description: "Tên khóa của dữ liệu muốn đọc." },
      ],
      returns: "Chuỗi đã lưu, hoặc null.",
      example: 'const noiDung = localStorage.getItem("my-note");',
      context: "READ dữ liệu lưu bền lúc khởi động bài.",
      steps: [3],
      mistake: "Gọi phương thức mảng trên chuỗi JSON chưa parse.",
      related: ["localStorage", "JSON.parse", "null"],
      url: api("Storage/getItem"),
      foundationIds: ["f-storage"],
    },
  ),
  term(
    "setItem",
    "Storage.setItem()",
    "storage set item",
    "Ghi hoặc thay chuỗi theo khóa",
    "method",
    {
      explanation:
        "Tạo khóa mới hoặc ghi đè khóa cũ; cả khóa và giá trị đều được lưu dạng chuỗi. Cần xử lý trường hợp kho không thể ghi.",
      syntax: "localStorage.setItem(key, value)",
      parameters: [
        { name: "key", description: "Tên khóa riêng của ứng dụng/bài." },
        {
          name: "value",
          description: "Chuỗi; object/array nên JSON.stringify trước.",
        },
      ],
      returns: "undefined; có thể ném lỗi dung lượng hoặc quyền truy cập.",
      example: 'localStorage.setItem("my-notes", JSON.stringify(items));',
      context: "CREATE/UPDATE dữ liệu bền sau mỗi thay đổi hợp lệ.",
      steps: [3],
      mistake: "Chỉ lưu lúc tạo, quên lưu sau sửa hoặc xóa.",
      related: ["localStorage", "JSON.stringify", "removeItem"],
      url: api("Storage/setItem"),
      foundationIds: ["f-storage"],
    },
  ),
  term(
    "removeItem",
    "Storage.removeItem()",
    "storage remove item",
    "Xóa một khóa lưu trữ",
    "method",
    {
      explanation:
        "Gỡ đúng khóa; nếu khóa không tồn tại thì không có gì thay đổi. Tránh clear toàn bộ origin vì có thể xóa dữ liệu ứng dụng khác.",
      syntax: "localStorage.removeItem(key)",
      parameters: [{ name: "key", description: "Tên khóa cần xóa." }],
      returns: "undefined.",
      example: 'localStorage.removeItem("my-note");',
      context:
        "DELETE dữ liệu lưu bền, sau đó đồng bộ giao diện và trạng thái.",
      steps: [3],
      mistake: "Chỉ xóa thẻ DOM, tải lại thì bản ghi cũ xuất hiện.",
      related: ["localStorage", "remove", "setItem"],
      url: api("Storage/removeItem"),
      foundationIds: ["f-storage"],
    },
  ),
  term(
    "Promise",
    "Promise",
    "promise",
    "Kết quả của công việc sẽ hoàn tất sau",
    "object",
    {
      explanation:
        "Có trạng thái pending rồi fulfilled hoặc rejected; chỉ chốt một lần. Dùng then/catch hoặc await để nhận kết quả, không đọc nó như dữ liệu đã có.",
      syntax:
        "const task = new Promise(function (resolve, reject) { /* ... */ });",
      parameters: [
        {
          name: "executor",
          description: "Hàm khởi tạo chạy ngay, nhận resolve và reject.",
        },
      ],
      returns: "Đối tượng Promise đại diện kết quả tương lai.",
      example: 'const task = Promise.resolve("Đã tải");',
      context: "Biểu diễn việc tải hoặc lưu dữ liệu qua API.",
      steps: [3],
      mistake:
        "Tưởng tạo Promise làm mọi lệnh bên trong tự chạy trên luồng khác.",
      related: ["then", "catch", "await"],
      url: js("Global_Objects/Promise"),
      foundationIds: ["f-promises"],
    },
  ),
  term(
    "then",
    "Promise.then()",
    "promise then",
    "Xử lý Promise thành công hoặc thất bại",
    "method",
    {
      explanation:
        "Đăng ký callback cho kết quả; callback chạy qua hàng đợi microtask. Giá trị return quyết định kết quả Promise tiếp theo.",
      syntax: "promise.then(onFulfilled, onRejected)",
      parameters: [
        { name: "onFulfilled", description: "Hàm nhận giá trị thành công." },
        { name: "onRejected", description: "Hàm nhận lỗi, tùy chọn." },
      ],
      returns: "Một Promise mới.",
      example:
        'Promise.resolve("Xong").then(function (text) { console.log(text); });',
      context: "Nối việc nhận dữ liệu với render giao diện.",
      steps: [3],
      mistake:
        "Quên return Promise trong then làm chuỗi sau chạy trước công việc cần chờ.",
      related: ["Promise", "catch", "return"],
      url: js("Global_Objects/Promise/then"),
      foundationIds: ["f-promises"],
    },
  ),
  term(
    "catch",
    "Promise.catch()",
    "promise catch",
    "Xử lý Promise bị từ chối",
    "method",
    {
      explanation:
        "Nhận lỗi của Promise phía trước trong chuỗi. Return một giá trị trong catch có thể phục hồi chuỗi thành fulfilled.",
      syntax: "promise.catch(onRejected)",
      parameters: [
        { name: "onRejected", description: "Callback nhận lý do thất bại." },
      ],
      returns: "Promise mới theo kết quả của callback xử lý lỗi.",
      example:
        "task.catch(function (error) { thongBao.textContent = error.message; });",
      context: "Hiển thị lỗi tải/lưu thay vì để giao diện im lặng.",
      steps: [3],
      mistake:
        "Nuốt lỗi bằng catch rỗng hoặc mong catch tự bắt HTTP 500 của fetch.",
      related: ["Promise", "fetch", "Response.ok"],
      url: js("Global_Objects/Promise/catch"),
      foundationIds: ["f-promises", "f-errors"],
    },
  ),
  term(
    "fetch",
    "fetch()",
    "fetch",
    "Gửi yêu cầu và nhận phản hồi HTTP",
    "function",
    {
      explanation:
        "Trả Promise<Response>. HTTP 404/500 vẫn có thể fulfilled; phải kiểm tra ok/status. Trong bài p59–60, fetch được thay bằng REST mô phỏng có nhãn.",
      syntax: "fetch(url, options)",
      parameters: [
        {
          name: "url",
          description:
            "Đường dẫn tài nguyên; bài mô phỏng dùng /students hoặc /products.",
        },
        {
          name: "options",
          description: "method, headers, body và các tùy chọn request.",
        },
      ],
      returns: "Promise cho Response; lỗi mạng có thể reject.",
      example: 'const response = await fetch("/students"); // trong hàm async',
      context: "Thực hiện CRUD API và phản ánh trạng thái chờ/thành công/lỗi.",
      steps: [3],
      mistake:
        "Quên kiểm tra response.ok hoặc cho rằng body object tự thành JSON.",
      related: ["Response.ok", "Response.json", "async", "JSON.stringify"],
      url: api("Window/fetch"),
      foundationIds: ["f-promises"],
    },
  ),
  term(
    "Response.ok",
    "Response.ok",
    "response O K",
    "Phản hồi có status thành công",
    "property",
    {
      explanation:
        "true khi mã HTTP nằm trong 200–299. Không bảo đảm nội dung đúng nghiệp vụ hay là JSON hợp lệ.",
      syntax: "response.ok",
      parameters: [],
      returns: "Boolean.",
      example:
        'if (!response.ok) { throw new Error("Không tải được dữ liệu"); }',
      context: "HANDLE tách lỗi HTTP khỏi nhánh đọc/render dữ liệu.",
      steps: [3],
      mistake: "Chỉ dựa vào fetch không reject để kết luận yêu cầu thành công.",
      related: ["fetch", "Response.json", "throw"],
      url: api("Response/ok"),
      foundationIds: ["f-promises", "f-errors"],
    },
  ),
  term(
    "Response.json",
    "Response.json()",
    "response J S O N",
    "Đọc body phản hồi thành dữ liệu JSON",
    "method",
    {
      explanation:
        "Đọc luồng body rồi parse JSON. Phải chờ Promise; body thường chỉ đọc một lần trừ khi đã clone phản hồi.",
      syntax: "await response.json()",
      parameters: [],
      returns:
        "Promise cho giá trị JavaScript sau parse; có thể reject nếu body lỗi hoặc JSON sai.",
      example: "const items = await response.json(); // trong hàm async",
      context:
        "Chuyển phản hồi API thành dữ liệu để kiểm tra schema rồi render.",
      steps: [3],
      mistake:
        "Gọi response.json() thiếu await hoặc tưởng kết quả là chuỗi JSON.",
      related: ["fetch", "await", "JSON.parse"],
      url: api("Response/json"),
      foundationIds: ["f-promises", "f-json"],
    },
  ),
  term("async", "async", "async", "Khai báo hàm luôn trả Promise", "keyword", {
    explanation:
      "Cho phép dùng await trong hàm. Giá trị return được bao thành Promise; throw tạo Promise rejected. async không tự chuyển tính toán nặng sang luồng khác.",
    syntax: "async function load() { /* await ... */ }",
    parameters: [],
    returns: "Khi gọi hàm async, luôn nhận một Promise.",
    example:
      'async function tai() { const r = await fetch("/students"); return r.json(); }',
    context: "HANDLE mô tả tuần tự thao tác chờ REST và cập nhật giao diện.",
    steps: [3],
    mistake:
      "Quên xử lý lỗi hoặc dùng async để mong vòng lặp tính toán không chặn giao diện.",
    related: ["await", "Promise", "try-catch"],
    url: js("Statements/async_function"),
    foundationIds: ["f-promises"],
  }),
  term(
    "await",
    "await",
    "await",
    "Chờ kết quả Promise trong luồng bất đồng bộ",
    "operator",
    {
      explanation:
        "Tạm dừng hàm async hiện tại, cho các công việc khác tiếp tục. Promise rejected làm await ném lỗi; cần try/catch khi phù hợp.",
      syntax: "const result = await promise;",
      parameters: [
        {
          name: "promise",
          description:
            "Promise hoặc giá trị sẽ được xử lý theo quy tắc Promise.",
        },
      ],
      returns: "Giá trị fulfilled; rejected ném lý do lỗi.",
      example: "const data = await response.json(); // trong hàm async",
      context: "Chờ API xong trước khi đọc dữ liệu hoặc báo thành công.",
      steps: [3],
      mistake:
        "Dùng top-level await trong script thường; chỉ module cho phép ở cấp cao nhất.",
      related: ["async", "Promise", "try-catch"],
      url: js("Operators/await"),
      foundationIds: ["f-promises"],
    },
  ),
  term(
    "try-catch",
    "try…catch",
    "try catch",
    "Bắt và xử lý ngoại lệ",
    "keyword",
    {
      explanation:
        "Chạy khối try; ngoại lệ phát sinh trong luồng đó chuyển sang catch. Promise cần được await hoặc có catch riêng mới được xử lý đúng.",
      syntax: "try { /* risky work */ } catch (error) { /* recovery */ }",
      parameters: [
        {
          name: "error",
          description: "Giá trị ngoại lệ được bắt; có thể không phải Error.",
        },
      ],
      returns: "Câu lệnh không có giá trị trả về riêng.",
      example:
        'try { const data = JSON.parse(text); } catch (error) { console.log("JSON sai"); }',
      context: "Khôi phục dữ liệu lưu lỗi và trình bày lỗi API rõ ràng.",
      steps: [3],
      mistake:
        "Bọc fetch không await bằng try/catch rồi nghĩ sẽ bắt được reject về sau.",
      related: ["throw", "Error", "await", "JSON.parse"],
      url: js("Statements/try...catch"),
      foundationIds: ["f-errors"],
    },
  ),
  term("throw", "throw", "throw", "Ném một ngoại lệ", "keyword", {
    explanation:
      "Dừng nhánh hiện tại và tìm nơi bắt lỗi. Nên ném Error có thông báo rõ; kiểm tra dữ liệu người dùng thông thường vẫn có thể dùng phản hồi và return.",
    syntax: "throw new Error(message);",
    parameters: [
      {
        name: "expression",
        description:
          "Giá trị được ném; ưu tiên Error khi báo lỗi chương trình/API.",
      },
    ],
    returns: "Không trả bình thường; chuyển điều khiển sang bộ xử lý ngoại lệ.",
    example: 'if (!response.ok) { throw new Error("Yêu cầu thất bại"); }',
    context: "Chuyển lỗi HTTP thành nhánh xử lý lỗi của hàm async.",
    steps: [3],
    mistake:
      "Ném lỗi nhưng không có nhánh phản hồi khiến người học chỉ thấy console đỏ.",
    related: ["try-catch", "Error", "Response.ok"],
    url: js("Statements/throw"),
    foundationIds: ["f-errors"],
  }),
  term("Error", "Error", "error", "Đối tượng mô tả lỗi", "object", {
    explanation:
      "Gom thông tin lỗi như name và message; stack hữu ích khi chẩn đoán nhưng cách biểu diễn có thể khác giữa trình duyệt.",
    syntax: "new Error(message)",
    parameters: [
      {
        name: "message",
        description: "Thông báo giúp xác định điều kiện thất bại.",
      },
    ],
    returns: "Một đối tượng Error; tạo Error chưa tự ném nó.",
    example: 'throw new Error("Số lượng phải lớn hơn 0");',
    context: "Báo lỗi nghiệp vụ hoặc REST theo nhánh xử lý có chủ đích.",
    steps: [3],
    mistake:
      "Chỉ new Error(...) mà không throw hoặc return nên chương trình vẫn chạy tiếp.",
    related: ["throw", "try-catch"],
    url: js("Global_Objects/Error"),
    foundationIds: ["f-errors"],
  }),
  term(
    "import",
    "import",
    "import",
    "Nhập liên kết được export từ module",
    "keyword",
    {
      explanation:
        "Cú pháp import tĩnh dùng ở cấp cao nhất của module. Đường dẫn tương đối được giải theo module; script thường trong sandbox không chạy import/export.",
      syntax: 'import { name } from "./module.js";',
      parameters: [],
      returns:
        "Khai báo không trả giá trị; tạo liên kết chỉ đọc với export tương ứng.",
      example: 'import { tinhTong } from "./tinh-tong.js"; // tệp module',
      context:
        "Tách mã khi bài nâng cao đủ lớn; chạy bản module qua origin HTTP phù hợp.",
      steps: [1, 3],
      mistake:
        'Quên type="module", sai đường dẫn hoặc nhầm named import với default import.',
      related: ["export", "function"],
      url: js("Statements/import"),
      foundationIds: ["f-modules"],
    },
  ),
  term(
    "export",
    "export",
    "export",
    "Công bố dữ liệu hoặc hàm từ module",
    "keyword",
    {
      explanation:
        "Chọn những liên kết module khác được nhập. Named export và default export dùng cú pháp import tương ứng; không áp dụng như script thường.",
      syntax: "export function name() { /* ... */ }",
      parameters: [],
      returns: "Khai báo không có giá trị trả về riêng.",
      example: "export function tinhTong(a, b) { return a + b; }",
      context: "Chia nhỏ chức năng nâng cao để tái sử dụng và kiểm thử.",
      steps: [3],
      mistake:
        "Tưởng export đưa hàm tự động lên window hoặc gọi được từ mọi script thường.",
      related: ["import", "function", "return"],
      url: js("Statements/export"),
      foundationIds: ["f-modules"],
    },
  ),
  term(
    "trim",
    "String.trim()",
    "string trim",
    "Bỏ khoảng trắng hai đầu chuỗi",
    "method",
    {
      explanation:
        "Trả chuỗi mới đã bỏ khoảng trắng đầu và cuối, không xóa khoảng trắng giữa các từ và không thay chuỗi gốc.",
      syntax: "text.trim()",
      parameters: [],
      returns: "Chuỗi mới sau khi trim.",
      example: "const noiDung = oNhap.value.trim();",
      context: "Phát hiện đầu vào chỉ có dấu cách trước khi CREATE/UPDATE.",
      steps: [3],
      mistake:
        "Chỉ gọi text.trim() mà không dùng kết quả, hoặc cho phép ghi chú toàn dấu cách.",
      related: ["value", "string", "if"],
      url: js("Global_Objects/String/trim"),
      foundationIds: ["f-strings"],
    },
  ),
  term(
    "Number",
    "Number()",
    "number",
    "Chuyển một giá trị sang số",
    "function",
    {
      explanation:
        "Chuyển toàn bộ giá trị sang kiểu number; chuỗi không hợp lệ cho NaN. Chuỗi rỗng hoặc chỉ có khoảng trắng cho 0 nên phải kiểm tra rỗng riêng.",
      syntax: "Number(value)",
      parameters: [
        {
          name: "value",
          description: "Giá trị cần chuyển, thường là input.value.",
        },
      ],
      returns: "Một số, có thể là NaN hoặc Infinity.",
      example: "const soLuong = Number(oSoLuong.value);",
      context: "Đọc đầu vào số trước khi tính tổng hoặc kiểm tra giới hạn.",
      steps: [3],
      mistake:
        "Chuyển chuỗi rỗng thành 0 rồi chấp nhận như một đầu vào hợp lệ.",
      related: ["Number.isFinite", "value", "addition"],
      url: js("Global_Objects/Number/Number"),
      foundationIds: ["f-numbers"],
    },
  ),
  term(
    "Number.isFinite",
    "Number.isFinite()",
    "number is finite",
    "Kiểm tra là số hữu hạn",
    "method",
    {
      explanation:
        "Chỉ true với giá trị number hữu hạn; không chuyển chuỗi thành số. Loại NaN, Infinity và -Infinity.",
      syntax: "Number.isFinite(value)",
      parameters: [
        {
          name: "value",
          description: "Giá trị đã được chuyển sang số nếu cần.",
        },
      ],
      returns: "Boolean.",
      example: "if (!Number.isFinite(soLuong) || soLuong <= 0) { return; }",
      context: "Bảo vệ phép tính tiền, điểm hoặc lượng hàng khỏi đầu vào sai.",
      steps: [3],
      mistake:
        'Gọi với chuỗi "2" rồi kết luận người dùng nhập sai dù chưa chuyển Number.',
      related: ["Number", "number", "if"],
      url: js("Global_Objects/Number/isFinite"),
      foundationIds: ["f-numbers"],
    },
  ),
  term(
    "setTimeout",
    "setTimeout()",
    "set timeout",
    "Hẹn gọi hàm một lần sau khoảng chờ",
    "function",
    {
      explanation:
        "Đặt lịch, không chặn luồng để đợi. Thời gian là mức chờ tối thiểu gần đúng; callback có thể chạy muộn khi luồng bận.",
      syntax: "const id = setTimeout(handler, delay)",
      parameters: [
        {
          name: "handler",
          description: "Hàm được gọi sau; không truyền chuỗi mã.",
        },
        { name: "delay", description: "Thời gian chờ tính bằng mili giây." },
      ],
      returns: "ID để hủy bằng clearTimeout trong trình duyệt.",
      example: "setTimeout(function () { thongBao.hidden = true; }, 1200);",
      context:
        "Ẩn phản hồi tạm hoặc mô phỏng độ trễ; dọn lịch cũ khi chạy lại.",
      steps: [2, 3],
      mistake:
        "Gọi handler() ngay trong đối số hoặc mong thời gian chính xác tuyệt đối.",
      related: ["callback", "function", "Promise"],
      url: api("Window/setTimeout"),
      foundationIds: ["f-promises"],
    },
  ),
  term("this", "this", "this", "Giá trị ngữ cảnh của lời gọi hàm", "keyword", {
    explanation:
      "Với hàm thường, phụ thuộc cách gọi. Trong listener hàm thường, this thường là currentTarget; arrow không tạo this riêng.",
    syntax: "function xuLy() { console.log(this); }",
    parameters: [],
    returns:
      "Một giá trị do ngữ cảnh thực thi quyết định, không phải lời gọi hàm.",
    example: 'function chon() { this.classList.add("da-chon"); }',
    context:
      "Giải thích bài nhiều nút; người mới có thể dùng event.currentTarget rõ ràng hơn.",
    steps: [3],
    mistake: "Thay hàm thường bằng arrow rồi mong this vẫn là nút được click.",
    related: ["currentTarget", "function", "addEventListener"],
    url: js("Operators/this"),
    foundationIds: ["f-objects", "f-functions"],
  }),
  term(
    "document.body",
    "document.body",
    "document body",
    "Phần tử body của trang",
    "property",
    {
      explanation:
        "Tham chiếu vùng body đang có của tài liệu. Không cần query lại khi muốn thay đổi nền toàn trang; trước khi body được tạo có thể nhận null.",
      syntax: "document.body",
      parameters: [],
      returns:
        "HTMLBodyElement của tài liệu HTML thông thường, hoặc null khi chưa có.",
      example: 'document.body.style.backgroundColor = "#fff7d6";',
      context: "SELECT vùng nền website ở bài đổi màu hoặc theme.",
      steps: [1, 3],
      mistake:
        "Thay toàn bộ body bằng gán textContent/innerHTML và làm mất các điều khiển.",
      related: ["document", "style.backgroundColor", "classList"],
      url: api("Document/body"),
      foundationIds: ["f-dom", "f-render"],
    },
  ),
  term(
    "style.color",
    "style.color",
    "style color",
    "Màu chữ inline",
    "property",
    {
      explanation:
        "Đặt giá trị CSS color lên phần tử. Khác backgroundColor là màu nền; tên màu, mã hex hoặc rgb đều có thể dùng nếu hợp lệ.",
      syntax: "element.style.color = color",
      parameters: [],
      returns: "Chuỗi màu inline; chuỗi rỗng khi chưa đặt trực tiếp.",
      example: 'loiChao.style.color = "blue";',
      context: "HANDLE thay đổi màu chữ để thấy tác động DOM đầu tiên.",
      steps: [3],
      mistake: "Nhầm color với backgroundColor, hoặc thiếu nháy quanh tên màu.",
      related: ["style", "style.backgroundColor"],
      url: api("HTMLElement/style"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "style.backgroundColor",
    "style.backgroundColor",
    "style background color",
    "Màu nền inline",
    "property",
    {
      explanation:
        "Tên JavaScript camelCase tương ứng CSS background-color. Giá trị thường là chuỗi màu đọc từ điều khiển chọn màu.",
      syntax: "element.style.backgroundColor = color",
      parameters: [],
      returns:
        "Chuỗi màu inline; không tự đại diện màu tính toán từ stylesheet.",
      example: "document.body.style.backgroundColor = oMau.value;",
      context:
        "Áp dụng màu nền người dùng chọn và phân biệt dữ liệu nhập với đầu ra.",
      steps: [3],
      mistake:
        "Viết style.background-color bằng cú pháp dấu chấm hoặc bỏ qua kiểm tra dữ liệu màu.",
      related: ["style", "style.color", "value"],
      url: api("HTMLElement/style"),
      foundationIds: ["f-render"],
    },
  ),
  term(
    "style.fontSize",
    "style.fontSize",
    "style font size",
    "Cỡ chữ inline",
    "property",
    {
      explanation:
        "Nhận giá trị CSS có đơn vị thích hợp như px hoặc rem. Khi lưu kích thước bằng số, cần giới hạn trước khi ghép đơn vị.",
      syntax: 'element.style.fontSize = size + "px"',
      parameters: [],
      returns: "Chuỗi cỡ chữ inline, có thể rỗng khi chưa đặt.",
      example: 'doanVan.style.fontSize = coChu + "px";',
      context: "Tăng/giảm cỡ chữ trong giới hạn để luyện số và cập nhật DOM.",
      steps: [3],
      mistake:
        "Gán 20 không có đơn vị hoặc tăng mãi khiến giao diện không dùng được.",
      related: ["style", "number", "addition"],
      url: api("HTMLElement/style"),
      foundationIds: ["f-numbers", "f-render"],
    },
  ),
  term("type", "input.type", "input type", "Loại điều khiển nhập", "property", {
    explanation:
      "Đổi cách input hiển thị và nhận dữ liệu. Đổi password thành text cho thấy ký tự; giá trị vẫn có thể nhạy cảm và không được gửi đi tùy tiện.",
    syntax: 'input.type = "text"',
    parameters: [],
    returns: "Chuỗi loại điều khiển hiện tại, như text hoặc password.",
    example:
      'oMatKhau.type = oMatKhau.type === "password" ? "text" : "password";',
    context: "HANDLE bật/tắt hiển thị mật khẩu trong bài khởi động.",
    steps: [3],
    mistake:
      "Nhầm type với value hoặc nghĩ che ký tự đã mã hóa dữ liệu mật khẩu.",
    related: ["value", "getAttribute", "strict-equality"],
    url: api("HTMLInputElement/type"),
    foundationIds: ["f-render"],
  }),
);
