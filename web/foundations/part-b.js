// Chuyên đề nền tảng 15–28, biên soạn gốc cho bối cảnh Nhà sách Sao Mai.
// Mã chạy trong script sandbox; ví dụ ESM nhiều tệp được đánh dấu chỉ đọc.
const E = (
  title,
  code,
  expected,
  explanation,
  experiment,
  waitMs = 0,
  runnable = true,
) => ({ title, code, expected, explanation, experiment, waitMs, runnable });
const Q = (question, correct, a, b, c, explanation) => ({
  question,
  options: [correct, a, b, c],
  answer: 0,
  explanation,
});

export const LESSONS = [
  {
    id: "f-destructuring",
    order: 15,
    group: "Dữ liệu & hàm",
    title: "Destructuring, rest và spread",
    summary:
      "Lấy phần dữ liệu cần dùng, gom tham số và tạo cấu trúc mới mà vẫn hiểu rõ quan hệ tham chiếu.",
    outcomes: [
      "Đọc và đổi tên thuộc tính bằng destructuring.",
      "Phân biệt rest thu gom với spread mở rộng.",
      "Nhận ra giới hạn sao chép nông khi cập nhật trạng thái.",
    ],
    sections: [
      {
        heading: "Lấy dữ liệu theo vị trí hoặc theo tên",
        paragraphs: [
          "Một sách có nhiều trường nhưng phần hiển thị chỉ cần tên và giá. Destructuring là cú pháp khai báo các biến từ một cấu trúc có sẵn. Với mảng, vị trí quyết định giá trị được lấy; với đối tượng, tên thuộc tính quyết định giá trị. Phép lấy dữ liệu này không tự xóa thuộc tính ở nguồn.",
          "Viết const {title, price} = book để lấy hai thuộc tính. Dạng {title: label} tạo biến label, không tạo biến title. Giá trị mặc định như {stock = 0} chỉ được dùng khi giá trị lấy ra là undefined; null không kích hoạt mặc định. Muốn đọc cấu trúc lồng nhau phải biết các cấp trung gian tồn tại.",
        ],
      },
      {
        heading: "Cùng dấu ba chấm, hai hướng xử lý",
        paragraphs: [
          "Rest thu nhiều giá trị còn lại thành một biến: [first, ...others] lấy sách đầu và gom phần còn lại thành mảng. Trong danh sách tham số, function total(...prices) nhận số lượng đối số linh hoạt. Rest phải ở vị trí cuối của vùng thu gom để không tạo câu hỏi giá trị nào còn lại cho biến phía sau.",
          "Spread làm chiều ngược lại: [...books, newBook] mở các phần tử vào mảng mới, {...book, stock: 4} mở thuộc tính rồi ghi đè stock. Thứ tự quan trọng vì thuộc tính cùng tên được ghi sau sẽ thắng. Spread không gọi hàm render và cũng không tự đồng bộ dữ liệu với DOM; nó chỉ tạo giá trị JavaScript.",
        ],
      },
      {
        heading: "Sao chép nông và cập nhật trạng thái",
        paragraphs: [
          "Sao chép nông tạo vỏ mảng hoặc đối tượng mới nhưng giữ tham chiếu tới các đối tượng con. Nếu book.meta là một đối tượng thì bản sao {...book} vẫn dùng chung meta với nguồn. Đổi copy.meta.stock có thể làm dữ liệu nguồn thay đổi ngoài dự tính, dù liên kết copy và book khác nhau.",
          "Khi cập nhật một nhánh, có thể sao chép từng cấp cần sửa: {...book, meta: {...book.meta, stock: 0}}. Cách viết thể hiện rõ nhánh nào được thay đổi và thích hợp cho trạng thái giỏ hàng nhỏ. Không dùng JSON như một công cụ sao chép mọi kiểu dữ liệu; chọn cấu trúc đơn giản và kiểm tra tham chiếu ở nơi thực sự cần.",
        ],
      },
    ],
    examples: [
      E(
        "Lấy tên và dữ liệu còn lại",
        'const book = {title: "Dế Mèn", price: 65000, stock: 3};\nconst {title: label, ...details} = book;\nconsole.log(label);\nconsole.log(JSON.stringify(details));',
        ["Dế Mèn", '{"price":65000,"stock":3}'],
        [
          "label nhận tên sách, details là một đối tượng mới gồm các thuộc tính chưa được lấy.",
          "Đổi tên biến không đổi tên thuộc tính trong book.",
        ],
        "Thêm thuộc tính author vào book rồi xem details có chứa nó không.",
      ),
      E(
        "Hai cấp sao chép để bảo vệ dữ liệu nguồn",
        "const book = {meta: {stock: 3}};\nconst updated = {...book, meta: {...book.meta, stock: 0}};\nconsole.log(book.meta.stock, updated.meta.stock);\nconsole.log(book.meta === updated.meta);",
        ["3 0", "false"],
        [
          "Hai đối tượng meta là hai tham chiếu khác nhau.",
          "Chỉ bản cập nhật có stock bằng 0; nguồn giữ giá trị cũ.",
        ],
        "Thử bỏ {...book.meta, ...} và dùng updated.meta = book.meta trước khi sửa để quan sát chia sẻ tham chiếu.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Cho rằng {...book} luôn sao chép toàn bộ dữ liệu sâu.",
        why: "Các giá trị thuộc tính là object vẫn được sao chép dưới dạng tham chiếu.",
        fix: "Sao chép từng nhánh cần sửa hoặc dùng structuredClone với các kiểu được hỗ trợ.",
      },
      {
        mistake: "Dùng mặc định để thay thế cả null.",
        why: "Mặc định của destructuring chỉ áp dụng khi nhận undefined.",
        fix: "Xử lý null có chủ đích, chẳng hạn dùng toán tử ?? khi phù hợp nghiệp vụ.",
      },
    ],
    exercise: {
      title: "Tăng giá mà giữ sách gốc",
      task: "Tạo updated có price 70000, không đổi book.price. Console phải ghi 65000 70000.",
      starter:
        'const book = {title: "Dế Mèn", price: 65000};\nconst updated = book;\nupdated.price = 70000;\nconsole.log(book.price, updated.price);',
      solution:
        'const book = {title: "Dế Mèn", price: 65000};\nconst updated = {...book, price: 70000};\nconsole.log(book.price, updated.price);',
      expected: ["65000 70000"],
      hint: "Đừng để updated và book cùng tham chiếu một object.",
      explanation:
        "Spread tạo object mới, rồi khai báo price phía sau ghi đè giá của bản mới.",
      waitMs: 0,
    },
    checks: [
      Q(
        "const {title: label} = book tạo biến nào?",
        "label",
        "title",
        "book.title mới",
        "Cả title và label",
        "Dấu hai chấm trong destructuring đổi tên biến đích thành label.",
      ),
      Q(
        "Mặc định {stock = 0} được dùng khi stock là gì?",
        "undefined",
        "null",
        "false",
        "Mọi giá trị falsy",
        "Giá trị mặc định của destructuring chỉ thay thế undefined.",
      ),
      Q(
        "Spread {...book} với book.meta là object có đặc điểm gì?",
        "Sao chép nông; meta có thể vẫn dùng chung",
        "Luôn sao chép sâu",
        "Biến meta thành chuỗi",
        "Tự xóa meta khỏi nguồn",
        "Spread tạo vỏ ngoài mới nhưng giữ giá trị tham chiếu của thuộc tính con.",
      ),
    ],
    labIds: ["js-array", "state-filter", "state-sort"],
    sourceRefs: [
      {
        title: "MDN · Destructuring",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring",
      },
      {
        title: "MDN · Spread syntax",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax",
      },
    ],
    referenceDays: [11],
  },
  {
    id: "f-regexp",
    order: 16,
    group: "Dữ liệu & hàm",
    title: "Biểu thức chính quy",
    summary:
      "Mô tả mẫu văn bản để kiểm tra, tìm và thay thế mà không nhầm việc khớp một phần với kiểm tra toàn chuỗi.",
    outcomes: [
      "Đọc nhóm ký tự, lượng từ và mốc đầu cuối chuỗi.",
      "Chọn cờ i, g, m, u theo mục đích.",
      "Giải thích vì sao test với cờ g có thể cho kết quả luân phiên.",
    ],
    sections: [
      {
        heading: "Từ một quy tắc văn bản tới một mẫu",
        paragraphs: [
          "Nhà sách đặt mã nội bộ dạng SM- rồi ba chữ số. Một chuỗi if có thể kiểm tra từng vị trí, nhưng biểu thức chính quy mô tả quy tắc ngắn gọn bằng một mẫu. Literal /^SM-\\d{3}$/ biểu diễn đầu chuỗi, tiền tố, ba chữ số và cuối chuỗi. Dấu gạch chéo bao quanh là cú pháp tạo RegExp, không thuộc dữ liệu cần khớp.",
          "Nhóm [A-Z] chọn một ký tự trong khoảng, \\d chọn chữ số theo tập mà cú pháp này định nghĩa, còn {3} yêu cầu ba lần. Các mốc ^ và $ rất quan trọng: bỏ chúng có thể chấp nhận mã đúng nằm giữa một chuỗi sai. Phương thức test trả boolean; match và matchAll phù hợp khi cần lấy nội dung tìm được.",
        ],
      },
      {
        heading: "Cờ thay đổi cách tìm kiếm",
        paragraphs: [
          "Cờ i bỏ phân biệt hoa thường trong so khớp phù hợp; g yêu cầu tìm nhiều lần; m làm ^ và $ nhận thêm ranh giới từng dòng. Cờ u dùng chế độ Unicode cho cú pháp và cách xử lý ký tự tương ứng. Không thêm cờ vì thấy ví dụ khác có dùng: mỗi cờ thay đổi ý nghĩa, đôi khi làm kiểm tra dữ liệu lỏng hơn mong muốn.",
          "Trong bài kiểm tra một mã riêng lẻ, thường không cần g hoặc m. Với văn bản có nhiều lần xuất hiện của tên sách, replaceAll bằng một mẫu global hoặc matchAll có thể hữu ích. Nếu tạo mẫu từ chuỗi qua new RegExp, cần nhớ chuỗi JavaScript cũng xử lý dấu gạch chéo ngược; hai tầng cú pháp đòi hỏi escape đúng.",
        ],
      },
      {
        heading: "Trạng thái lastIndex và giới hạn sử dụng",
        paragraphs: [
          "RegExp có g hoặc y giữ lastIndex, là vị trí bắt đầu cho lần tìm kế tiếp. Gọi test nhiều lần trên cùng object có thể lần đầu true rồi lần sau false vì lần tìm trước đã tiến qua phần khớp. Đây là trạng thái của mẫu, không phải chuỗi tự thay đổi. Khi chỉ kiểm tra độc lập, dùng mẫu không global hoặc đặt lại lastIndex có chủ đích.",
          "Biểu thức chính quy không thay thế mọi quy tắc nghiệp vụ. Mẫu email giản lược chỉ hỗ trợ phản hồi giao diện, không chứng minh hộp thư tồn tại. Tránh các mẫu phức tạp lồng lượng từ với đầu vào dài không tin cậy. Ưu tiên quy tắc dễ giải thích, có ca đúng, ca sai và ca biên để sinh viên dự đoán trước khi chạy.",
        ],
      },
    ],
    examples: [
      E(
        "Kiểm tra toàn bộ mã sách",
        String.raw`const code = /^SM-\d{3}$/;\nconsole.log(code.test("SM-007"));\nconsole.log(code.test("xSM-007"));\nconsole.log(code.test("SM-12"));`.replaceAll(
          "\\n",
          "\n",
        ),
        ["true", "false"],
        [
          "Hai mốc neo ngăn mẫu chỉ khớp một đoạn ở giữa chuỗi.",
          "Lượng từ {3} loại mã chỉ có hai chữ số.",
        ],
        "Đổi mã thành sm-007, thử thêm cờ i và nêu rõ quy tắc nghiệp vụ có cho phép chữ thường không.",
      ),
      E(
        "Quan sát lastIndex",
        'const pattern = /SM/g;\nconsole.log(pattern.test("SM"), pattern.lastIndex);\nconsole.log(pattern.test("SM"), pattern.lastIndex);\npattern.lastIndex = 0;\nconsole.log(pattern.test("SM"));',
        ["true 2", "false 0", "true"],
        [
          "Cờ g làm test tiếp tục từ lastIndex.",
          "Lần tìm không thành công đặt lại lastIndex về 0 trong tình huống này.",
        ],
        "Bỏ g, chạy lại và so sánh hai kết quả test liên tiếp.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng /SM-\\d{3}/ để xác nhận cả chuỗi là mã.",
        why: "Mẫu không có mốc nên có thể khớp trong chuỗi dài hơn.",
        fix: "Dùng mốc đầu/cuối theo yêu cầu, đồng thời chuẩn hóa đầu vào nếu nghiệp vụ cho phép.",
      },
      {
        mistake:
          "Tái sử dụng mẫu global cho nhiều lần kiểm tra độc lập rồi nghi dữ liệu sai.",
        why: "lastIndex được cập nhật sau mỗi lần test.",
        fix: "Bỏ g khi chỉ cần kiểm tra boolean độc lập hoặc đặt lastIndex = 0 trước mỗi lần.",
      },
    ],
    exercise: {
      title: "Chấp nhận đúng mã phiếu",
      task: "Chỉ chấp nhận hai chữ SM viết hoa, dấu gạch nối và đúng ba chữ số. Console cần true false.",
      starter:
        'const pattern = /SM-/;\nconsole.log(pattern.test("SM-123"), pattern.test("SM-12x"));',
      solution:
        String.raw`const pattern = /^SM-\d{3}$/;\nconsole.log(pattern.test("SM-123"), pattern.test("SM-12x"));`.replaceAll(
          "\\n",
          "\n",
        ),
      expected: ["true false"],
      hint: "Thêm mốc và lượng từ, không chỉ kiểm tra tiền tố.",
      explanation:
        "Mẫu đầy đủ kiểm tra toàn chuỗi thay vì chỉ tìm SM- ở bất kỳ vị trí nào.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Mẫu /^SM-\\d{3}$/ yêu cầu điều gì?",
        "Toàn chuỗi là SM- rồi đúng ba chữ số",
        "Chuỗi có SM- ở vị trí bất kỳ",
        "Ít nhất ba ký tự bất kỳ",
        "Mọi chữ thường đều được chấp nhận",
        "Hai mốc xác định ranh giới, \\d{3} yêu cầu đúng ba chữ số.",
      ),
      Q(
        "Vì sao test trên /SM/g có thể đổi kết quả khi gọi liên tiếp?",
        "Mẫu giữ trạng thái lastIndex",
        "Chuỗi SM bị xóa sau lần đầu",
        "test chỉ được dùng một lần",
        "g nghĩa là luôn trả false",
        "Mẫu global tiến vị trí tìm sau mỗi lần khớp.",
      ),
      Q(
        "Cờ m ảnh hưởng chủ yếu tới điều gì?",
        "Cách ^ và $ khớp ranh giới dòng",
        "Biến mọi chữ thành thường",
        "Tự loại khoảng trắng",
        "Chuyển kết quả thành mảng số",
        "m mở rộng ý nghĩa của các mốc đầu/cuối với chuỗi nhiều dòng.",
      ),
    ],
    labIds: ["form-validation", "state-filter"],
    sourceRefs: [
      {
        title: "MDN · Regular expressions",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
      },
      {
        title: "MDN · RegExp.lastIndex",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex",
      },
    ],
    referenceDays: [12],
  },
  {
    id: "f-console",
    order: 17,
    group: "Làm chủ JavaScript",
    title: "Console và gỡ lỗi có phương pháp",
    summary:
      "Theo dõi giá trị, kiểm tra giả thuyết và khoanh vùng nguyên nhân thay vì chèn log ngẫu nhiên.",
    outcomes: [
      "Chọn thông tin cần log và gắn nhãn rõ ràng.",
      "Phân biệt lỗi cú pháp, lỗi thực thi và lỗi logic.",
      "Dùng breakpoint, call stack và ca thử để kiểm tra giả thuyết.",
    ],
    sections: [
      {
        heading: "Log để trả lời một câu hỏi cụ thể",
        paragraphs: [
          'Giỏ hàng tính sai tổng có thể do giá, số lượng hoặc phép chuyển kiểu. Thay vì log cả ứng dụng, đặt câu hỏi nhỏ: quantity hiện là số hay chuỗi? console.log("quantity", quantity, typeof quantity) cung cấp nhãn, giá trị và kiểu ở đúng điểm cần quan sát. Một log có chủ đích giúp phân biệt dữ liệu sai từ đầu với phép tính sai ở bước sau.',
          "Console có log, info, warn, error để phân loại thông tin; table thuận tiện cho mảng bản ghi trong DevTools. Khung Console của Studio thu các mức này nhưng trình bày bảng dưới dạng dữ liệu tuần tự hóa, không mô phỏng toàn bộ DevTools. Không dùng màu hoặc mức error làm bằng chứng duy nhất rằng chương trình đã ném ngoại lệ: console.error cũng có thể chỉ là một lời ghi thông tin.",
        ],
      },
      {
        heading: "Từ triệu chứng tới giả thuyết",
        paragraphs: [
          "Lỗi cú pháp khiến mã chưa thể được phân tích, chẳng hạn thiếu dấu ngoặc. Lỗi thực thi xảy ra khi một thao tác không hợp lệ, như đọc thuộc tính của null. Lỗi logic không nhất thiết tạo thông báo lỗi: dùng phép cộng chuỗi vẫn hợp lệ nhưng tổng tiền sai. Ba nhóm này cần cách tìm khác nhau; đọc thông báo trước khi sửa giúp tránh thay đổi không liên quan.",
          "Quy trình thực hành là tạo ca tái hiện ngắn, nêu kết quả mong đợi, quan sát kết quả thật và đặt một giả thuyết. Sau đó chỉ thay một yếu tố để kiểm tra. Nếu tổng thành 650002 thay vì 65002, giả thuyết nối chuỗi có thể kiểm tra bằng typeof. Khi giả thuyết sai, giữ lại bằng chứng và chuyển hướng, không tiếp tục sửa trên một suy đoán chưa được chứng minh.",
        ],
      },
      {
        heading: "Breakpoint, call stack và kiểm tra hồi quy",
        paragraphs: [
          "Trong DevTools của trình duyệt, breakpoint dừng tại một dòng để xem biến trong scope và call stack. Step over đi qua lời gọi, step into đi vào hàm được gọi, còn resume tiếp tục tới điểm dừng sau. debugger là một câu lệnh có thể yêu cầu dừng khi môi trường gỡ lỗi hỗ trợ; nó không tự tạo báo cáo lỗi và không phải nút chạy từng dòng của Studio.",
          "Khi sửa xong, chạy lại cả ca gây lỗi và ít nhất một ca trước đó vẫn đúng. Có thể log một boolean kiểm tra điều kiện hoặc dùng hàm assert nhỏ để thất bại rõ ràng. Không để log dữ liệu nhạy cảm trong sản phẩm; thu gọn thông tin vừa đủ. Đo thời gian bằng console.time/timeEnd hữu ích ở DevTools, nhưng kết quả thời gian không nên làm đáp án cố định của bài học.",
        ],
      },
    ],
    examples: [
      E(
        "Phát hiện nối chuỗi",
        'const price = "65000";\nconst fee = 2000;\nconsole.log("kiểu giá", typeof price);\nconsole.log("trước sửa", price + fee);\nconsole.log("sau sửa", Number(price) + fee);',
        ["kiểu giá string", "trước sửa 650002000", "sau sửa 67000"],
        [
          "typeof kiểm tra giả thuyết giá đang là chuỗi.",
          "Sau chuyển kiểu, cùng toán tử + thực hiện cộng số học.",
        ],
        "Thay price bằng chuỗi không phải số và kiểm tra Number.isNaN trước khi tính.",
      ),
      E(
        "Phân loại thông tin và xem dữ liệu",
        'const rows = [{title: "Dế Mèn", stock: 0}, {title: "Mắt biếc", stock: 4}];\nconsole.table(rows);\nconsole.warn("Sách hết hàng", rows[0].title);\nconsole.log("số dòng", rows.length);',
        [
          '[{"title":"Dế Mèn","stock":0},{"title":"Mắt biếc","stock":4}]',
          "Sách hết hàng Dế Mèn",
          "số dòng 2",
        ],
        [
          "DevTools có thể dựng bảng tương tác; Studio thu dữ liệu bảng vào Console.",
          "Cảnh báo hết hàng là thông tin nghiệp vụ, không phải ngoại lệ tự dừng chương trình.",
        ],
        "Đổi stock của một sách rồi log số sách còn hàng để xác minh bộ lọc.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Thêm hàng chục log không có nhãn.",
        why: "Không biết một con số thuộc biến nào hoặc ở lượt tương tác nào.",
        fix: "Log câu hỏi cần kiểm tra, nhãn biến và dữ liệu nhỏ ở sát bước nghi ngờ.",
      },
      {
        mistake: "Chỉ thử ca đúng sau khi sửa.",
        why: "Bản sửa có thể che lỗi hoặc làm hỏng trường hợp khác.",
        fix: "Giữ ca tái hiện lỗi và bổ sung ca biên như rỗng, số 0 hoặc dữ liệu thiếu.",
      },
    ],
    exercise: {
      title: "Sửa tổng tiền và để lại bằng chứng",
      task: "Tổng giá 78000 và phí 5000 phải là số 83000. Console phải ghi tổng 83000.",
      starter:
        'const price = "78000";\nconst shipping = 5000;\nconsole.log("tổng", price + shipping);',
      solution:
        'const price = "78000";\nconst shipping = 5000;\nconst total = Number(price) + shipping;\nconsole.log("tổng", total);',
      expected: ["tổng 83000"],
      hint: "Quan sát kiểu của price; không sửa bằng cách cắt bớt ký tự kết quả.",
      explanation:
        "Sửa nguyên nhân tại dữ liệu đầu vào rồi chạy lại ca cũ giúp chứng minh tổng đã đúng.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Chương trình chạy nhưng tổng tiền sai, đây có thể là lỗi gì?",
        "Lỗi logic",
        "Chắc chắn lỗi cú pháp",
        "Lỗi CSS duy nhất",
        "Không thể gọi là lỗi",
        "Kết quả sai vẫn có thể được tạo bởi các câu lệnh hợp lệ.",
      ),
      Q(
        'console.error("Thiếu sách") có tự ném ngoại lệ không?',
        "Không; ghi log và ném ngoại lệ là hai thao tác khác nhau",
        "Có, luôn tương đương throw",
        "Có, luôn dừng mọi timer",
        "Nó tự sửa dữ liệu",
        "console.error là API ghi thông tin; throw mới chuyển luồng bằng ngoại lệ.",
      ),
      Q(
        "Sau khi sửa lỗi, nên kiểm tra gì?",
        "Ca đã gây lỗi và các ca đúng liên quan",
        "Chỉ xem giao diện có đẹp hơn không",
        "Chỉ xóa console",
        "Không cần chạy lại",
        "Kiểm tra hồi quy xác nhận bản sửa không làm hỏng hành vi đã có.",
      ),
    ],
    labIds: ["js-number", "dom-select", "async-error"],
    sourceRefs: [
      {
        title: "MDN · Console API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/console",
      },
      {
        title: "MDN · debugger",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/debugger",
      },
    ],
    referenceDays: [13],
  },
  {
    id: "f-errors",
    order: 18,
    group: "Làm chủ JavaScript",
    title: "Ngoại lệ, try/catch và finally",
    summary:
      "Tách luồng thành công, phản hồi lỗi và dọn trạng thái để một dữ liệu sai không làm mất khả năng tiếp tục.",
    outcomes: [
      "Phân biệt ghi lỗi và ném ngoại lệ.",
      "Dùng try/catch quanh thao tác có thể thất bại.",
      "Dọn trạng thái trong finally và hiểu giới hạn với callback bất đồng bộ.",
    ],
    sections: [
      {
        heading: "Ngoại lệ làm thay đổi luồng chạy",
        paragraphs: [
          "JSON nhập vào có thể hỏng, số lượng sách có thể âm, hoặc truy vấn DOM có thể không tìm thấy phần tử. Một số API ném ngoại lệ khi không thực hiện được yêu cầu. Khác với console.error chỉ ghi thông tin, throw dừng đường chạy hiện tại và tìm một catch phù hợp ở phía gọi. Nếu không có nơi xử lý, môi trường sẽ báo lỗi chưa được bắt.",
          'Có thể dùng throw new Error("Số lượng không hợp lệ") để biểu diễn một thất bại có ý nghĩa. Error có message và thường có stack hỗ trợ gỡ lỗi. Không nên ném một chuỗi tùy tiện khi cần thông tin có cấu trúc. Tuy nhiên không phải mọi điều kiện sai đều cần throw; lỗi nhập liệu dự kiến có thể được trả về như kết quả kiểm tra để giao diện hướng dẫn người dùng.',
        ],
      },
      {
        heading: "Bắt lỗi tại ranh giới có thể phục hồi",
        paragraphs: [
          "Đặt thao tác có khả năng thất bại trong try, rồi dùng catch để quyết định phản hồi. Ví dụ khi đọc một bản lưu giỏ hàng, JSON.parse có thể ném SyntaxError. Catch có thể báo dữ liệu lưu không đọc được và khởi tạo giỏ rỗng nếu đó là chính sách hợp lý. Không bắt lỗi rồi bỏ qua hoàn toàn vì ứng dụng sẽ mất bằng chứng cần sửa.",
          "Phạm vi try nên đủ nhỏ để biết bước nào thất bại. Sau parse vẫn cần kiểm tra hình dạng dữ liệu: JSON hợp lệ có thể là null thay vì mảng. Khi không biết cách phục hồi, có thể bổ sung ngữ cảnh rồi ném tiếp. Thông báo cho người học nên nêu điều cần sửa; chi tiết kỹ thuật hữu ích cho phát triển nhưng không thay thế lời hướng dẫn nhập liệu rõ ràng.",
        ],
      },
      {
        heading: "Finally và lỗi đi qua ranh giới thời gian",
        paragraphs: [
          "Finally chạy sau try/catch cho cả nhánh thành công và thất bại, phù hợp để bật lại nút, gỡ trạng thái đang tải hoặc giải phóng tài nguyên. Tránh return hoặc throw tùy tiện trong finally vì chúng có thể ghi đè kết quả hoặc ngoại lệ đang được trả ra. Dọn trạng thái nên là bước dễ đọc và không âm thầm thay đổi quyết định nghiệp vụ.",
          "Try/catch chỉ bao phủ đường chạy mà nó đang thực hiện. Ngoại lệ trong setTimeout xảy ra ở tác vụ sau không tự quay lại catch đã kết thúc. Với Promise, await bên trong try cho phép catch nhận rejection ở điểm chờ. Điều này nối cách xử lý lỗi đồng bộ với luồng bất đồng bộ, nhưng vẫn cần quyết định nhánh lỗi mạng, lỗi HTTP và lỗi dữ liệu riêng theo ngữ cảnh.",
        ],
      },
    ],
    examples: [
      E(
        "Phục hồi khi JSON bị hỏng",
        'let cart;\ntry {\n  cart = JSON.parse("{không phải JSON}");\n} catch (error) {\n  console.log(error.name);\n  cart = [];\n}\nconsole.log("số mục", cart.length);',
        ["SyntaxError", "số mục 0"],
        [
          "Catch chỉ xử lý lỗi parse trong khối try.",
          "Giỏ rỗng là chính sách phục hồi minh họa; sản phẩm thực cần giải thích cho người dùng.",
        ],
        'Đổi chuỗi JSON thành "null" và thử bổ sung Array.isArray sau parse.',
      ),
      E(
        "Finally chạy dù hàm ném lỗi",
        'let loading = true;\ntry {\n  throw new Error("Sách đã hết");\n} catch (error) {\n  console.log(error.message);\n} finally {\n  loading = false;\n}\nconsole.log("đang tải", loading);',
        ["Sách đã hết", "đang tải false"],
        [
          "Ngoại lệ chuyển điều khiển sang catch.",
          "Finally dọn trạng thái để lượt thao tác kế tiếp không bị khóa.",
        ],
        "Bỏ dòng throw và kiểm tra loading vẫn trở về false.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng catch rỗng để không còn thấy lỗi.",
        why: "Triệu chứng biến mất nhưng dữ liệu và luồng chạy có thể vẫn sai.",
        fix: "Ghi bằng chứng phù hợp và đưa ra một phương án phục hồi rõ ràng hoặc ném tiếp.",
      },
      {
        mistake: "Đặt return trong finally mà không hiểu tác dụng.",
        why: "Return đó có thể thay kết quả return hoặc che ngoại lệ trước đó.",
        fix: "Chỉ dọn trạng thái trong finally; đặt quyết định kết quả ở try/catch hoặc sau khối xử lý.",
      },
    ],
    exercise: {
      title: "Không để JSON lỗi làm dừng bước sau",
      task: "Bắt lỗi parse, dùng danh sách rỗng và vẫn in số mục 0.",
      starter:
        'const raw = "{sai}";\nconst cart = JSON.parse(raw);\nconsole.log("số mục", cart.length);',
      solution:
        'const raw = "{sai}";\nlet cart = [];\ntry {\n  const parsed = JSON.parse(raw);\n  cart = Array.isArray(parsed) ? parsed : [];\n} catch (error) {\n  console.log("Không đọc được giỏ");\n}\nconsole.log("số mục", cart.length);',
      expected: ["Không đọc được giỏ", "số mục 0"],
      hint: "Đặt JSON.parse trong try và giữ giá trị mặc định có kiểu mảng.",
      explanation:
        "Luồng tiếp tục sau catch; kiểm tra Array.isArray còn bảo vệ trường hợp JSON hợp lệ nhưng sai cấu trúc.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Throw khác console.error ở điểm nào?",
        "Throw chuyển luồng bằng ngoại lệ",
        "Throw chỉ đổi màu log",
        "Console.error luôn kết thúc hàm",
        "Hai cách hoàn toàn giống nhau",
        "Throw cần nơi xử lý; ghi log không tự tạo ngoại lệ.",
      ),
      Q(
        "Finally thích hợp nhất cho việc gì?",
        "Dọn trạng thái dùng chung sau thành công hoặc lỗi",
        "Luôn che mọi lỗi bằng return",
        "Thay thế kiểm tra đầu vào",
        "Chỉ chạy khi có catch",
        "Finally chạy dù try thành công hay có ngoại lệ được xử lý.",
      ),
      Q(
        "Catch bên ngoài setTimeout có tự bắt lỗi trong callback chạy sau không?",
        "Không; cần xử lý trong callback hoặc qua Promise được await",
        "Có trong mọi trường hợp",
        "Chỉ có khi delay bằng 0",
        "SetTimeout luôn nuốt lỗi",
        "Callback chạy sau khi đường chạy của try bên ngoài đã kết thúc.",
      ),
    ],
    labIds: ["async-error", "form-validation", "state-storage"],
    sourceRefs: [
      {
        title: "MDN · try...catch",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch",
      },
      {
        title: "MDN · Error",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error",
      },
    ],
    referenceDays: [14],
  },
  {
    id: "f-classes",
    order: 19,
    group: "Dữ liệu & hàm",
    title: "Classes, instance và prototype",
    summary:
      "Gom dữ liệu cùng hành vi liên quan, hiểu method nằm ở đâu và vì sao this phụ thuộc cách gọi.",
    outcomes: [
      "Tạo instance bằng class và constructor.",
      "Phân biệt method của instance với static method.",
      "Liên hệ cú pháp class với chuỗi prototype và cách gọi this.",
    ],
    sections: [
      {
        heading: "Mô hình hóa một đối tượng có hành vi",
        paragraphs: [
          "Một sách vừa có tên, giá, vừa có hành vi tính tiền theo số lượng. Class diễn đạt khuôn tạo những đối tượng như vậy. Constructor chạy khi gọi new Book(...) và thường gán thuộc tính riêng cho instance bằng this. Tên class mô tả loại đối tượng, còn từng instance chứa dữ liệu cụ thể; hai sách không nhất thiết có cùng giá.",
          "Cú pháp class Book { constructor(title) { this.title = title; } } không biến JavaScript thành ngôn ngữ kế thừa theo bản sao. Class là một cách tổ chức dựa trên cơ chế prototype của JavaScript. Trong class body có thể khai báo method, getter, setter hoặc trường; không cần dấu phẩy giữa các method như trong object literal.",
        ],
      },
      {
        heading: "Thuộc tính riêng, method dùng chung và static",
        paragraphs: [
          "Thuộc tính được gán như this.price thường là own property trên mỗi instance. Method khai báo thông thường trong class body nằm trên prototype của class, cho phép nhiều instance dùng chung hàm đó. Khi đọc book.total, việc tra cứu có thể đi từ book lên Book.prototype. Điều này khác với sao chép một hàm mới vào từng đối tượng bằng phép gán trong constructor.",
          "Static method thuộc về constructor class: Book.fromRecord(record) có thể tạo sách từ một bản ghi. Nó không tự trở thành book.fromRecord trên từng instance. Dùng static cho công việc gắn với loại đối tượng mà không cần dữ liệu của một instance cụ thể. Extends và super hỗ trợ kế thừa khi mô hình thật sự có quan hệ phù hợp, nhưng không nên tạo nhiều tầng kế thừa chỉ để tránh vài dòng lặp.",
        ],
      },
      {
        heading: "This theo cách gọi và giới hạn của mô hình",
        paragraphs: [
          "Với book.total(2), this trong method được xác định là book. Nếu tách method thành const calculate = book.total rồi gọi calculate(2), liên kết đó không tự được giữ; class method chạy trong strict mode nên this có thể là undefined. Khi truyền method làm callback, dùng hàm bao hoặc bind nếu hành vi cần đúng instance ban đầu.",
          "Class hữu ích khi dữ liệu và hành vi tạo thành một khái niệm nhất quán, nhưng không bắt buộc cho mọi bài DOM. Một hàm thuần tính tổng và một object trạng thái đơn giản thường dễ kiểm tra hơn cho giỏ hàng nhỏ. Trước khi thêm class, hãy xác định dữ liệu nào thuộc instance, hành vi nào dùng dữ liệu đó và phần nào chỉ là tiện ích độc lập.",
        ],
      },
    ],
    examples: [
      E(
        "Một class, hai sách có dữ liệu riêng",
        'class Book {\n  constructor(title, price) {\n    this.title = title;\n    this.price = price;\n  }\n  total(quantity) { return this.price * quantity; }\n}\nconst book = new Book("Dế Mèn", 65000);\nconsole.log(book.title, book.total(2));\nconsole.log(Object.getPrototypeOf(book) === Book.prototype);',
        ["Dế Mèn 130000", "true"],
        [
          "Constructor gán dữ liệu cho instance; total được tìm qua prototype.",
          "Hai lần gọi new có thể dùng chung method nhưng có các thuộc tính giá khác nhau.",
        ],
        "Tạo thêm sách Mắt biếc và so sánh hai method total bằng ===.",
      ),
      E(
        "Static là hành vi của class",
        "class Book {\n  constructor(price) { this.price = price; }\n  static fromRecord(record) { return new Book(record.price); }\n  total(quantity) { return this.price * quantity; }\n}\nconst book = Book.fromRecord({price: 78000});\nconst calculate = book.total.bind(book);\nconsole.log(calculate(3));\nconsole.log(typeof book.fromRecord);",
        ["234000", "undefined"],
        [
          "fromRecord được gọi trên Book, còn total được gọi với instance cụ thể.",
          "bind tạo hàm mới giữ this là book cho ví dụ này.",
        ],
        "Bỏ bind và gọi hàm tách rời trong try/catch để quan sát lỗi this.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Gọi static method trên instance.",
        why: "Static method là thuộc tính của constructor class, không nằm trên prototype instance.",
        fix: "Gọi Book.fromRecord(...), hoặc đổi thiết kế nếu hành vi thực sự cần dữ liệu của instance.",
      },
      {
        mistake: "Truyền method làm callback và cho rằng this luôn giữ nguyên.",
        why: "This của method thông thường được xác định theo cách gọi.",
        fix: "Dùng () => book.total(2) hoặc bind khi cần giữ đúng instance.",
      },
    ],
    exercise: {
      title: "Tính tiền theo số lượng",
      task: "Sửa method total để sách giá 92000 với ba cuốn cho kết quả 276000.",
      starter:
        "class Book {\n  constructor(price) { this.price = price; }\n  total(quantity) { return this.price + quantity; }\n}\nconsole.log(new Book(92000).total(3));",
      solution:
        "class Book {\n  constructor(price) { this.price = price; }\n  total(quantity) { return this.price * quantity; }\n}\nconsole.log(new Book(92000).total(3));",
      expected: ["276000"],
      hint: "Price là đơn giá; quantity là số cuốn, không phải phụ phí.",
      explanation:
        "Method dùng this.price của instance đang gọi và nhân với đối số quantity.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Method total khai báo thông thường trong class body nằm ở đâu?",
        "Trên prototype của class",
        "Luôn tạo một bản sao hàm riêng trong mỗi instance",
        "Trong localStorage",
        "Chỉ trên document",
        "Các method instance khai báo thông thường được đặt trên prototype.",
      ),
      Q(
        "Static method fromRecord thường được gọi bằng cách nào?",
        "Book.fromRecord(record)",
        "book.prototype.fromRecord(record)",
        "document.fromRecord(record)",
        "new static(record)",
        "Static là hành vi gắn với class constructor.",
      ),
      Q(
        "Tách const fn = book.total rồi gọi fn() có tự giữ this là book không?",
        "Không, cần xét cách gọi hoặc bind",
        "Có trong mọi class",
        "Chỉ có nếu book là const",
        "This luôn là document",
        "Lấy tham chiếu method không tự gắn cố định this cho lời gọi sau.",
      ),
    ],
    labIds: ["js-array", "state-counter"],
    sourceRefs: [
      {
        title: "MDN · Classes",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
      },
      {
        title: "MDN · Inheritance and prototype chain",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
      },
    ],
    referenceDays: [15],
  },
  {
    id: "f-json",
    order: 20,
    group: "Dữ liệu & hàm",
    title: "JSON và hợp đồng dữ liệu",
    summary:
      "Chuyển cấu trúc dữ liệu thành văn bản để trao đổi hoặc lưu trữ, đồng thời kiểm tra cả cú pháp và hình dạng.",
    outcomes: [
      "Phân biệt JSON text với object JavaScript.",
      "Dùng stringify và parse đúng chiều.",
      "Nhận ra dữ liệu hoặc kiểu bị mất khi tuần tự hóa.",
    ],
    sections: [
      {
        heading: "Định dạng văn bản, không phải mọi cú pháp JavaScript",
        paragraphs: [
          "API nhà sách cần trao đổi danh sách sách dưới một dạng văn bản mà nhiều ngôn ngữ hiểu được. JSON cung cấp object, array, string, number, boolean và null. Tên thuộc tính cũng như chuỗi phải đặt trong nháy kép. Chú thích, dấu phẩy cuối, undefined và khai báo hàm không thuộc cú pháp JSON, dù một số cách viết tương tự vẫn hợp lệ trong mã JavaScript.",
          "Object trong bộ nhớ và chuỗi JSON là hai giá trị khác kiểu. JSON.stringify(book) tạo văn bản; JSON.parse(raw) phân tích văn bản thành giá trị JavaScript mới. Sau parse, dùng thuộc tính bình thường trên giá trị nhận được. Không gọi parse lên object chỉ vì dữ liệu liên quan tới API; trước hết xác định giá trị đầu vào đã được phân tích hay vẫn là chuỗi.",
        ],
      },
      {
        heading: "Hai mức kiểm tra: đọc được và dùng được",
        paragraphs: [
          'JSON.parse xác nhận văn bản đúng cú pháp, không xác nhận dữ liệu đúng nghiệp vụ. Chuỗi "null" là JSON hợp lệ nhưng không phải giỏ hàng có items. Một bản ghi có price là chuỗi âm vẫn có thể parse thành công. Sau khi đọc, cần kiểm tra kiểu, trường bắt buộc và khoảng giá trị trước khi dùng tính tiền hoặc dựng giao diện.',
          "Có thể đặt parse trong try/catch để xử lý dữ liệu hỏng, rồi kiểm tra Array.isArray và từng phần tử. Thông báo nên phân biệt không đọc được văn bản với dữ liệu đọc được nhưng không đúng cấu trúc. Khi xuất JSON cho người học, tham số khoảng trắng của stringify giúp dễ nhìn; định dạng đẹp không thay đổi ý nghĩa của dữ liệu.",
        ],
      },
      {
        heading: "Những gì không được giữ nguyên",
        paragraphs: [
          "JSON không phải bản sao đầy đủ của mọi giá trị JavaScript. Function và undefined trong thuộc tính object bị bỏ khi stringify; undefined trong mảng trở thành null. NaN và Infinity được tuần tự hóa thành null. Date thường thành chuỗi ISO qua toJSON; parse không tự khôi phục nó thành Date. BigInt hoặc cấu trúc tham chiếu vòng có thể làm stringify ném ngoại lệ.",
          "Vì vậy hãy thiết kế dữ liệu lưu với số, chuỗi, boolean, null, mảng và object thuần, không lưu node DOM hoặc listener. Khi cần phục hồi kiểu thời gian, chuyển đổi có chủ đích và kiểm tra chuỗi đầu vào. Không dùng eval để đọc JSON vì nó chạy mã thay vì chỉ phân tích dữ liệu. Ranh giới giữa dữ liệu và mã phải rõ trước khi đưa nội dung vào DOM.",
        ],
      },
    ],
    examples: [
      E(
        "Từ bản ghi tới văn bản rồi trở lại",
        'const book = {title: "Dế Mèn", price: 65000};\nconst raw = JSON.stringify(book);\nconst restored = JSON.parse(raw);\nconsole.log(typeof raw, typeof restored);\nconsole.log(restored.title, restored.price);',
        ["string object", "Dế Mèn 65000"],
        [
          "Stringify và parse đi theo hai chiều khác nhau.",
          "Restored là object mới, không phải cùng tham chiếu với book.",
        ],
        "Thử console.log(book === restored), sau đó sửa giá restored và xem nguồn có đổi không.",
      ),
      E(
        "Quan sát phần dữ liệu không được giữ",
        'const state = {title: "Mắt biếc", note: undefined, render() {}, released: new Date("2026-01-01T00:00:00.000Z")};\nconst restored = JSON.parse(JSON.stringify(state));\nconsole.log(JSON.stringify(Object.keys(restored)));\nconsole.log(typeof restored.released);',
        ['["title","released"]', "string"],
        [
          "Note và render không được đưa vào JSON object.",
          "Date được xuất thành chuỗi; việc parse không tự dựng lại instance Date.",
        ],
        "Thêm một thuộc tính có giá trị NaN rồi quan sát nó được xuất thành gì.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Cho rằng parse thành công nghĩa là dữ liệu đủ tin cậy.",
        why: "Parse chỉ kiểm tra cú pháp, không kiểm tra schema hoặc điều kiện nghiệp vụ.",
        fix: "Xác nhận kiểu và các trường cần dùng sau khi parse.",
      },
      {
        mistake: "Dùng stringify/parse để sao chép mọi đối tượng.",
        why: "Nhiều kiểu không được bảo toàn; tham chiếu vòng còn có thể ném lỗi.",
        fix: "Chỉ dùng cho dữ liệu có hợp đồng JSON phù hợp, không cho toàn bộ trạng thái chạy.",
      },
    ],
    exercise: {
      title: "Đọc đúng danh sách trong JSON",
      task: "Chuyển raw thành object rồi in số mục 2, không đếm số ký tự của chuỗi.",
      starter:
        'const raw = `{"items":["Dế Mèn","Mắt biếc"]}`;\nconsole.log("số mục", raw.length);',
      solution:
        'const raw = `{"items":["Dế Mèn","Mắt biếc"]}`;\nconst data = JSON.parse(raw);\nif (!Array.isArray(data.items)) throw new Error("Thiếu danh sách");\nconsole.log("số mục", data.items.length);',
      expected: ["số mục 2"],
      hint: "Parse trước, sau đó truy cập items và kiểm tra đây là mảng.",
      explanation:
        "Length trên raw là độ dài văn bản; length trên data.items mới biểu diễn số phần tử.",
      waitMs: 0,
    },
    checks: [
      Q(
        "JSON.stringify trả về gì cho một object thông thường?",
        "Chuỗi JSON",
        "Luôn một object mới",
        "Một DOM node",
        "Một Promise",
        "Stringify tuần tự hóa dữ liệu thành văn bản JSON.",
      ),
      Q(
        'JSON.parse("null") có hợp lệ không?',
        "Có, trả giá trị null",
        "Không, JSON luôn phải là object",
        'Có, nhưng trả chuỗi "null"',
        "Nó tự tạo mảng rỗng",
        "JSON cho phép một giá trị null ở cấp ngoài cùng.",
      ),
      Q(
        "Sau stringify rồi parse, Date thường trở thành gì?",
        "Chuỗi, cần phục hồi có chủ đích nếu cần Date",
        "Luôn cùng instance Date gốc",
        "Một hàm",
        "Một node thời gian",
        "Date xuất ISO nhưng JSON không mang thông tin để tự khôi phục prototype Date.",
      ),
    ],
    labIds: ["state-storage", "async-fetch"],
    sourceRefs: [
      {
        title: "MDN · JSON",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON",
      },
      {
        title: "MDN · JSON.stringify",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify",
      },
    ],
    referenceDays: [16],
  },
  {
    id: "f-storage",
    order: 21,
    group: "Làm chủ JavaScript",
    title: "Web Storage và vòng đời dữ liệu",
    summary:
      "Lưu dữ liệu tối thiểu theo đúng vòng đời, phân biệt localStorage thực với vùng nhớ mô phỏng trong Studio.",
    outcomes: [
      "Đọc và ghi giá trị chuỗi bằng API Storage.",
      "Phân biệt localStorage, sessionStorage và biến trong bộ nhớ.",
      "Xử lý dữ liệu thiếu, JSON hỏng và lỗi khi lưu.",
    ],
    sections: [
      {
        heading: "Ba vòng đời không giống nhau",
        paragraphs: [
          "Biến JavaScript trong trang thường mất khi nạp lại. LocalStorage thuộc vùng lưu trữ của origin và thông thường tồn tại qua các lần mở lại trình duyệt cho tới khi bị xóa hoặc chính sách môi trường thay đổi. SessionStorage cũng chia theo origin nhưng còn gắn với phiên của tab; nạp lại cùng tab không đơn giản đồng nghĩa xóa nó. Cần chọn theo nhu cầu thay vì coi mọi bộ nhớ là một.",
          "Origin gồm giao thức, máy chủ và cổng. Hai đường dẫn trên cùng origin không tự có hai vùng localStorage riêng, nên nên đặt tên khóa có phạm vi ứng dụng. Web Storage không phải tài khoản máy chủ và không tự đồng bộ giữa các máy. Dữ liệu ở máy dùng chung có thể còn cho người dùng sau; chỉ lưu những gì cần thiết và cung cấp cách xóa rõ ràng.",
        ],
      },
      {
        heading: "API chuỗi và kiểm tra khi đọc lại",
        paragraphs: [
          "SetItem(key, value) lưu một giá trị chuỗi; getItem(key) trả chuỗi hoặc null nếu thiếu. RemoveItem xóa một khóa, còn clear tác động toàn bộ vùng storage tương ứng. Muốn lưu mảng hoặc object thuần, dùng JSON.stringify và đọc lại bằng JSON.parse. Không gán properties tùy tiện lên storage vì tên có thể đụng phương thức và làm mã khó hiểu.",
          "Đặt thao tác parse và lưu ở ranh giới có xử lý lỗi. Dữ liệu cũ có thể hỏng hoặc khác phiên bản, còn việc lưu có thể bị chặn hoặc vượt hạn mức. Dùng giá trị mặc định đúng kiểu rồi kiểm tra schema giúp trang vẫn hoạt động. Đừng coi localStorage là nơi an toàn cho bí mật: mã chạy cùng origin có thể truy cập, và đổi tên khóa không phải mã hóa.",
        ],
      },
      {
        heading: "Mô phỏng trong sandbox và ứng dụng thực",
        paragraphs: [
          "Trong các ví dụ của Studio, studioStorage mô phỏng setItem/getItem bằng vùng nhớ của lượt chạy. Nó được đặt lại khi bấm Chạy và không chứng minh khả năng lưu qua lần tải trang. Cách này giúp học luồng lưu, đọc và giải mã trong iframe có origin cô lập mà không cấp quyền vào storage thật của trang chủ. Phải quan sát đúng vòng đời để không học sai về API.",
          "Khi chuyển mã sang ứng dụng bình thường, thay bằng localStorage hoặc sessionStorage theo yêu cầu và thử lại trên một máy chủ HTTP. Sự kiện storage có thể giúp các tab khác cùng vùng lưu trữ biết có thay đổi, nhưng không biến chuỗi đọc–sửa–ghi thành giao dịch chống xung đột. Các bài cần giảng viên xem dữ liệu tập trung phải có máy chủ và phân quyền; localStorage riêng trên máy sinh viên không thay thế chức năng đó.",
        ],
      },
    ],
    examples: [
      E(
        "Đọc ghi chuỗi trong cùng lượt mô phỏng",
        'studioStorage.setItem("sao-mai:theme", "dark");\nconsole.log(studioStorage.getItem("sao-mai:theme"));\nstudioStorage.removeItem("sao-mai:theme");\nconsole.log(studioStorage.getItem("sao-mai:theme"));',
        ["dark", "null"],
        [
          "Đây là bộ nhớ mô phỏng, được xóa khi tạo lượt chạy mới.",
          "RemoveItem chỉ xóa khóa vừa nêu, không xóa những khóa khác.",
        ],
        "Lưu thêm một khóa khác và xác nhận nó vẫn có sau removeItem.",
      ),
      E(
        "Lưu và đọc dữ liệu giỏ có schema nhỏ",
        'const cart = [{id: 1, quantity: 2}];\nstudioStorage.setItem("sao-mai:cart", JSON.stringify(cart));\nconst raw = studioStorage.getItem("sao-mai:cart");\nconst restored = raw === null ? [] : JSON.parse(raw);\nconsole.log(Array.isArray(restored));\nconsole.log(restored[0].quantity);',
        ["true", "2"],
        [
          "JSON đưa cấu trúc mảng vào một giá trị chuỗi.",
          "Ứng dụng thật cần thêm try/catch và kiểm tra từng bản ghi trước khi dùng.",
        ],
        "Ghi một chuỗi JSON sai vào khóa rồi bổ sung chính sách phục hồi khi parse lỗi.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Tưởng studioStorage lưu bền qua lần chạy sau.",
        why: "API này chỉ mô phỏng trong bộ nhớ của iframe hiện tại.",
        fix: "Đọc mô tả môi trường và thử localStorage thật trong một ứng dụng cùng origin phù hợp.",
      },
      {
        mistake:
          "Dùng clear để xóa một tính năng rồi mất dữ liệu tính năng khác.",
        why: "Clear xóa toàn vùng storage, không chỉ một tên khóa.",
        fix: "Dùng removeItem với khóa có tiền tố ứng dụng và chỉ xóa phạm vi cần thiết.",
      },
    ],
    exercise: {
      title: "Lưu mảng, không lưu chuỗi biểu diễn mặc định",
      task: "Lưu cart bằng JSON rồi đọc lại được quantity bằng 3.",
      starter:
        'const cart = [{id: 2, quantity: 3}];\nstudioStorage.setItem("cart", cart);\nconst restored = studioStorage.getItem("cart");\nconsole.log(restored[0]?.quantity);',
      solution:
        'const cart = [{id: 2, quantity: 3}];\nstudioStorage.setItem("cart", JSON.stringify(cart));\nconst restored = JSON.parse(studioStorage.getItem("cart"));\nconsole.log(restored[0].quantity);',
      expected: ["3"],
      hint: "Có hai chiều chuyển đổi: stringify trước khi lưu, parse sau khi đọc.",
      explanation:
        "SetItem chỉ giữ chuỗi; không tự giữ lại cấu trúc object của một mảng truyền trực tiếp.",
      waitMs: 0,
    },
    checks: [
      Q(
        "getItem trả gì khi khóa không tồn tại?",
        "null",
        "undefined",
        "Một mảng rỗng",
        "Số 0",
        "Giá trị null biểu thị khóa chưa có trong vùng storage.",
      ),
      Q(
        "StudioStorage trong bài học có vòng đời nào?",
        "Bộ nhớ mô phỏng của lượt chạy hiện tại",
        "Luôn bền qua mọi lần mở trình duyệt",
        "Tự đồng bộ lên tài khoản giảng viên",
        "Dùng chung giữa mọi website",
        "Mô phỏng được khởi tạo lại cùng iframe, khác với localStorage thật.",
      ),
      Q(
        "LocalStorage thực được phân chia chủ yếu theo gì?",
        "Origin",
        "Tên biến JavaScript",
        "Mỗi thẻ HTML",
        "Mỗi đường dẫn luôn tách hoàn toàn",
        "Các đường dẫn cùng origin thường chia sẻ vùng lưu trữ; nên đặt tên khóa có phạm vi.",
      ),
    ],
    labIds: ["state-storage", "state-counter"],
    sourceRefs: [
      {
        title: "MDN · Web Storage API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
      },
      {
        title: "MDN · localStorage",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
      },
    ],
    referenceDays: [17],
  },
  {
    id: "f-promises",
    order: 22,
    group: "Làm chủ JavaScript",
    title: "Promise, async/await và Fetch",
    summary:
      "Điều phối việc chờ dữ liệu, nhận lỗi đúng tầng và giữ giao diện phản hồi trong lúc tác vụ chưa hoàn tất.",
    outcomes: [
      "Phân biệt mã đồng bộ, Promise reaction và timer.",
      "Dùng async/await với try/catch/finally.",
      "Kiểm tra HTTP status, đọc JSON và hủy yêu cầu bằng AbortSignal.",
    ],
    sections: [
      {
        heading: "Promise biểu diễn kết quả chưa có ngay",
        paragraphs: [
          "Danh sách sách có thể đến sau khi giao diện đã hiển thị. Promise biểu diễn một kết quả đang pending rồi chuyển một lần sang fulfilled hoặc rejected. Then đăng ký xử lý thành công, catch xử lý rejection, còn finally thích hợp cho dọn trạng thái. Callback trong then không chạy chen giữa đoạn đồng bộ hiện tại chỉ vì Promise đã fulfilled; nó được xếp để tiếp tục ở microtask checkpoint.",
          "Async function luôn trả Promise. Await tạm dừng phần tiếp theo của hàm async cho tới khi giá trị chờ được xử lý, không làm toàn bộ trình duyệt đứng yên. Mã đồng bộ của lượt chạy hoàn tất trước, sau đó Promise reactions thường được xử lý trước timer task tiếp theo. Timer delay bằng 0 chỉ lên lịch sớm có thể, không bảo đảm chạy ngay tại dòng đăng ký.",
        ],
      },
      {
        heading: "Đọc dữ liệu và phân loại thất bại",
        paragraphs: [
          "Fetch trả Promise của Response khi có phản hồi phù hợp, kể cả HTTP 404. Vì thế cần kiểm tra response.ok hoặc status trước khi coi yêu cầu thành công. Lỗi kết nối và một số điều kiện môi trường có thể làm fetch reject; HTTP lỗi là một tầng khác. Response.json cũng bất đồng bộ và có thể thất bại nếu body không là JSON như mong đợi.",
          "Đặt await trong try/catch để nhận rejection tại điểm chờ; dùng finally trả nút về trạng thái cho phép tương tác. Sau khi có JSON vẫn kiểm tra cấu trúc dữ liệu. Trong Studio, studioFetch mô phỏng phản hồi sau một khoảng trễ, còn mạng thật bị chặn. Ví dụ nhờ đó có thể lặp lại ổn định; nó không xác nhận rằng một URL thật ngoài Internet đang hoạt động.",
        ],
      },
      {
        heading: "Đồng thời, hủy và kết quả đến sai thứ tự",
        paragraphs: [
          "Promise.all đợi nhiều công việc và giữ thứ tự kết quả theo đầu vào, nhưng reject khi một công việc reject; các việc còn lại không tự bị hủy. AllSettled phù hợp khi cần trạng thái của từng việc. Khi tìm kiếm theo từng lần gõ, yêu cầu cũ có thể về sau yêu cầu mới. Cần mã thứ tự hoặc cơ chế hủy để dữ liệu cũ không ghi đè giao diện mới.",
          "AbortController cung cấp signal truyền cho fetch, rồi abort yêu cầu hủy thao tác có hỗ trợ. Catch cần phân biệt AbortError có chủ đích với lỗi cần thông báo. Promise.race với timeout không tự hủy yêu cầu còn lại. Thiết kế giao diện nên mô tả đủ trạng thái đang tải, thành công, rỗng và lỗi, thay vì chỉ có một nhánh hiển thị dữ liệu khi mọi thứ thuận lợi.",
        ],
      },
    ],
    examples: [
      E(
        "Nhìn thấy thứ tự event loop",
        'console.log("A: bắt đầu");\nsetTimeout(() => console.log("D: timer"), 0);\nPromise.resolve().then(() => console.log("C: Promise"));\nconsole.log("B: đồng bộ");',
        ["A: bắt đầu", "B: đồng bộ", "C: Promise", "D: timer"],
        [
          "Đây là thứ tự của đoạn mã minh họa trong cùng một lượt chạy.",
          "Delay bằng 0 không làm timer chen trước mã đồng bộ và Promise reaction đã xếp hàng.",
        ],
        "Đăng ký thêm một Promise trong callback then và dự đoán thứ tự trước khi chạy.",
        100,
      ),
      E(
        "Tải dữ liệu mô phỏng và kiểm tra HTTP",
        'async function loadBooks() {\n  console.log("đang tải");\n  try {\n    const response = await studioFetch("/books");\n    if (!response.ok) throw new Error("HTTP " + response.status);\n    const books = await response.json();\n    console.log("số sách", books.length);\n  } catch (error) {\n    console.log("lỗi", error.message);\n  } finally {\n    console.log("đã kết thúc");\n  }\n}\nloadBooks();',
        ["đang tải", "số sách 3", "đã kết thúc"],
        [
          "StudioFetch là API mô phỏng, không gửi mạng thật.",
          "Đổi đường dẫn để phân biệt Response 404 với rejection mô phỏng kết nối.",
        ],
        "Đổi /books thành /missing rồi /error và so sánh đường chạy catch.",
        400,
      ),
    ],
    pitfalls: [
      {
        mistake: "Cho rằng fetch tự reject mọi HTTP 404.",
        why: "Phản hồi HTTP có status lỗi vẫn có thể làm Promise fetch fulfilled.",
        fix: "Kiểm tra response.ok trước khi xử lý body theo kỳ vọng.",
      },
      {
        mistake: "Dùng forEach với async callback rồi await forEach.",
        why: "ForEach không thu Promise callback và trả undefined.",
        fix: "Dùng for...of với await để tuần tự, hoặc Promise.all trên map để điều phối đồng thời.",
      },
    ],
    exercise: {
      title: "Không gọi phản hồi 404 là thành công",
      task: "Dùng studioFetch /missing và đưa HTTP 404 vào catch. Console cần lỗi HTTP 404.",
      starter:
        'async function load() {\n  try {\n    const response = await studioFetch("/missing");\n    console.log("thành công", response.status);\n  } catch (error) {\n    console.log("lỗi", error.message);\n  }\n}\nload();',
      solution:
        'async function load() {\n  try {\n    const response = await studioFetch("/missing");\n    if (!response.ok) throw new Error("HTTP " + response.status);\n    console.log("thành công", response.status);\n  } catch (error) {\n    console.log("lỗi", error.message);\n  }\n}\nload();',
      expected: ["lỗi HTTP 404"],
      hint: "HTTP status lỗi cần được kiểm tra chủ động trước nhánh thành công.",
      explanation:
        "Response 404 không phải lỗi mạng; ứng dụng chuyển nó thành lỗi theo hợp đồng của thao tác.",
      waitMs: 400,
    },
    checks: [
      Q(
        "Async function trả về gì?",
        "Một Promise",
        "Luôn một chuỗi",
        "Luôn một DOM node",
        "Chỉ undefined",
        "Giá trị return được dùng để hoàn thành Promise do hàm async trả về.",
      ),
      Q(
        "Fetch nhận HTTP 404 có nhất thiết reject không?",
        "Không; cần kiểm tra Response.ok hoặc status",
        "Có trong mọi trường hợp",
        "Nó tự trả mảng rỗng",
        "Nó tự tải lại trang",
        "Lỗi HTTP và lỗi kết nối là các tầng thất bại khác nhau.",
      ),
      Q(
        "Promise.all có tự hủy các tác vụ còn lại khi một tác vụ reject không?",
        "Không",
        "Có, luôn hủy mạng còn lại",
        "Chỉ hủy nếu mảng có ba phần tử",
        "Chỉ hủy timer",
        "Promise.all điều phối kết quả, không cung cấp việc hủy công việc đầu vào.",
      ),
    ],
    labIds: ["async-timer", "async-order", "async-fetch", "async-error"],
    sourceRefs: [
      {
        title: "MDN · Using promises",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
      },
      {
        title: "MDN · Using Fetch",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch",
      },
    ],
    referenceDays: [18],
  },
  {
    id: "f-closure",
    order: 23,
    group: "Làm chủ JavaScript",
    title: "Closure và trạng thái được giữ lại",
    summary:
      "Hiểu vì sao callback còn đọc được biến của lần gọi trước và dùng cơ chế đó để quản lý trạng thái nhỏ.",
    outcomes: [
      "Mô tả closure bằng hàm và môi trường từ vựng.",
      "Tạo các bộ đếm độc lập không dùng biến toàn cục.",
      "Nhận diện dữ liệu bị giữ hoặc đọc sau thời điểm đăng ký callback.",
    ],
    sections: [
      {
        heading: "Hàm mang theo quyền truy cập môi trường",
        paragraphs: [
          "Một hàm bên trong có thể dùng biến ở phạm vi bao ngoài theo vị trí được viết trong mã. Khi hàm đó được trả về hoặc đưa làm callback, nó vẫn có thể truy cập các liên kết cần thiết của lần thực thi đã tạo ra nó. Sự kết hợp giữa hàm và môi trường từ vựng này được gọi là closure; không cần một từ khóa riêng để tạo.",
          "Hãy tưởng tượng quầy thu ngân tạo một bộ đếm cho mỗi lượt phục vụ. Biến count nằm trong createCounter, còn hàm trả về tăng count. Dù createCounter đã trả kết quả, count vẫn còn được hàm bên trong sử dụng. Điều này không có nghĩa mọi biến của mọi hàm tồn tại mãi; khả năng giữ lại liên quan tới các tham chiếu còn có thể truy cập.",
        ],
      },
      {
        heading: "Liên kết đang sống, không phải ảnh chụp tự động",
        paragraphs: [
          "Closure giữ khả năng truy cập liên kết biến, không tự sao chép giá trị tại thời điểm định nghĩa. Nếu một biến trạng thái thay đổi trước khi callback chạy, callback thường đọc giá trị mới của liên kết đó. Muốn chụp một giá trị cho một tác vụ cụ thể, tạo một liên kết riêng trong phạm vi thích hợp và nói rõ thời điểm lấy dữ liệu.",
          "Một lỗi kinh điển là dùng var trong vòng lặp để đăng ký nhiều callback: chúng có thể cùng đọc một liên kết đã tới giá trị cuối. Let trong phần khởi tạo vòng for tạo liên kết theo từng lượt, phù hợp khi muốn giữ chỉ số riêng. Với danh sách có thể sắp xếp hoặc xóa, ID bản ghi thường đáng tin hơn chỉ số hiển thị dù đã xử lý scope đúng.",
        ],
      },
      {
        heading: "Ứng dụng và trách nhiệm quản lý vòng đời",
        paragraphs: [
          "Closure cho phép đóng gói trạng thái nhỏ qua các hàm đọc, tăng hoặc đặt lại mà không đưa biến ra toàn cục. Hai lần gọi hàm tạo bộ đếm tạo hai môi trường độc lập, trong khi hai biến cùng nhận một hàm trả về vẫn có thể dùng chung trạng thái. Đây là cơ chế dễ kiểm tra bằng việc gọi xen kẽ hai bộ đếm và dự đoán kết quả.",
          "Trong DOM, listener có thể giữ tham chiếu tới dữ liệu lớn hoặc các node đã tách khỏi trang. Khi tính năng không còn dùng, gỡ listener và bỏ tham chiếu không cần thiết giúp tài nguyên có cơ hội được thu hồi. Closure không tự là lỗi rò rỉ bộ nhớ; vấn đề là giữ dữ liệu lâu hơn vòng đời mong muốn. Hãy thiết kế rõ ai tạo, ai sử dụng và khi nào kết thúc một nhóm callback.",
        ],
      },
    ],
    examples: [
      E(
        "Hai quầy có hai bộ đếm",
        "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst deskA = createCounter();\nconst deskB = createCounter();\nconsole.log(deskA(), deskA(), deskB());",
        ["1 2 1"],
        [
          "Hai lần gọi createCounter tạo hai count độc lập.",
          "DeskA dùng lại môi trường của mình, nên lần gọi thứ hai trả 2.",
        ],
        "Gán const sameDesk = deskA, gọi sameDesk rồi xem lần gọi deskA tiếp theo tăng từ số nào.",
      ),
      E(
        "Đọc biến khi callback chạy",
        "let discount = 5;\nconst readDiscount = () => discount;\ndiscount = 10;\nconsole.log(readDiscount());\nfunction capture(value) { return () => value; }\nconst oldDiscount = capture(discount);\ndiscount = 15;\nconsole.log(readDiscount(), oldDiscount());",
        ["10", "15 10"],
        [
          "ReadDiscount đọc liên kết discount hiện tại.",
          "Capture tạo liên kết tham số riêng, nhận giá trị số tại lần gọi đó.",
        ],
        "Chuyển value thành object và thử sửa thuộc tính để phân biệt giữ liên kết với sao chép sâu.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Nghĩ closure luôn chụp một bản sao giá trị.",
        why: "Nó giữ quyền truy cập liên kết, nên thay đổi của liên kết có thể được quan sát sau đó.",
        fix: "Xác định rõ cần giá trị mới nhất hay một giá trị chụp ở thời điểm đăng ký.",
      },
      {
        mistake: "Tạo bộ đếm nhưng để count ở ngoài hàm tạo.",
        why: "Các bộ đếm dùng chung một liên kết thay vì trạng thái độc lập.",
        fix: "Đặt count trong hàm tạo rồi trả các hàm thao tác trên môi trường của lần gọi đó.",
      },
    ],
    exercise: {
      title: "Đếm riêng cho mỗi giỏ",
      task: "Sửa createCounter để kết quả khi gọi a(), a(), b() là 1 2 1.",
      starter:
        "let count = 0;\nfunction createCounter() {\n  return () => ++count;\n}\nconst a = createCounter();\nconst b = createCounter();\nconsole.log(a(), a(), b());",
      solution:
        "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst a = createCounter();\nconst b = createCounter();\nconsole.log(a(), a(), b());",
      expected: ["1 2 1"],
      hint: "Di chuyển nơi khai báo biến để mỗi lần tạo có một liên kết riêng.",
      explanation:
        "Closure của a và b tham chiếu các môi trường khác nhau khi count được khai báo trong createCounter.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Closure kết hợp những gì?",
        "Hàm và môi trường từ vựng mà hàm có quyền truy cập",
        "HTML và CSS",
        "Chỉ tên hàm dưới dạng chuỗi",
        "Một bản sao toàn bộ trình duyệt",
        "Closure mô tả cách hàm tiếp tục truy cập các liên kết trong môi trường của nó.",
      ),
      Q(
        "Hai lần gọi createCounter với count bên trong thường tạo gì?",
        "Hai liên kết trạng thái riêng",
        "Một biến toàn cục bắt buộc dùng chung",
        "Hai biến cùng tên gây lỗi cú pháp",
        "Hai mảng DOM",
        "Mỗi lần thực thi hàm tạo một môi trường cho các khai báo cục bộ.",
      ),
      Q(
        "Closure có tự sao chép sâu object được dùng không?",
        "Không",
        "Có trong mọi callback",
        "Chỉ có khi dùng const",
        "Chỉ có khi hàm trả về số",
        "Đóng gói scope không đồng nghĩa clone dữ liệu tham chiếu.",
      ),
    ],
    labIds: ["event-counter", "state-counter", "async-timer"],
    sourceRefs: [
      {
        title: "MDN · Closures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
      },
    ],
    referenceDays: [19],
  },
  {
    id: "f-modules",
    order: 24,
    group: "Làm chủ JavaScript",
    title: "ES modules và ranh giới giữa các tệp",
    summary:
      "Tách phần tính toán, dữ liệu và giao diện bằng các giao tiếp rõ ràng; phân biệt module thật với script sandbox.",
    outcomes: [
      "Đọc named export, default export và import.",
      "Hiểu scope riêng cùng phụ thuộc giữa module.",
      "Tổ chức hàm thuần có thể chuyển thành module trong dự án thật.",
    ],
    sections: [
      {
        heading: "Chia tệp phải đi cùng một giao tiếp",
        paragraphs: [
          "Khi mã nhà sách lớn dần, phần tính giá nên có thể dùng mà không cần biết nút Mua nằm ở đâu. Module cho phép một tệp công bố các liên kết được chọn qua export và tệp khác dùng chúng qua import. Khác với đặt nhiều script cổ điển rồi dựa vào biến toàn cục, mỗi module có scope riêng; một biến không tự trở thành thuộc tính window chỉ vì được khai báo ở cấp đầu.",
          'Named export như export function total(...) được nhập bằng import {total} from "./pricing.js". Tên phía nhập phải phù hợp hoặc có as để đổi tên. Default export được nhập không có ngoặc nhọn và người nhập đặt tên cục bộ của mình. Một tệp có thể có nhiều named export nhưng tối đa một default export; hai cơ chế không nên bị trộn lẫn do chỉ nhìn kiểu dấu ngoặc.',
        ],
      },
      {
        heading: "Nạp module trong môi trường phù hợp",
        paragraphs: [
          'Trong ứng dụng trình duyệt thật, điểm vào thường là thẻ script có type="module". Đường dẫn import được giải theo vị trí của tệp đang nhập; các đường dẫn tương đối thường viết đầy đủ như ./pricing.js. Module chạy strict mode và được điều phối theo đồ thị phụ thuộc. Liên kết được nhập không phải một biến cục bộ tùy ý để gán lại; module cung cấp mới sở hữu việc thay đổi liên kết đó.',
          "Nên phục vụ tệp qua máy chủ HTTP thay vì mở tùy tiện bằng file URL vì cơ chế nạp module có các quy tắc bảo mật và kiểu nội dung. Không nhầm lỗi 404 của đường dẫn tệp với lỗi cú pháp của hàm bên trong. Công cụ build có thể đóng gói module nhưng không thay thế nhu cầu hiểu giao tiếp giữa các phần. Phụ thuộc vòng cũng cần được tránh hoặc thiết kế cẩn thận.",
        ],
      },
      {
        heading: "Từ bài chạy đơn tới cấu trúc dự án",
        paragraphs: [
          "Phòng chạy ví dụ của Studio thực thi một script cô lập, không cung cấp hệ thống tệp module. Vì vậy ví dụ import/export nhiều tệp ở đây là chỉ đọc; hãy tạo các tệp tương ứng trong dự án riêng để chạy với type=module. Ví dụ còn lại giữ cùng ý tưởng tách trách nhiệm nhưng bỏ cú pháp export để chạy được ngay trong sandbox.",
          "Một ranh giới tốt có đầu vào và đầu ra nhỏ, tên rõ và ít tác dụng phụ. Pricing nhận danh sách giá và trả tổng; render nhận dữ liệu rồi cập nhật DOM; điểm vào nối sự kiện với hai phần đó. Tránh để mọi module đều sửa cùng một object toàn cục, vì lúc đó việc chia tệp không làm rõ quyền sở hữu dữ liệu. Bắt đầu từ chức năng dễ kiểm tra rồi mở rộng dần.",
        ],
      },
    ],
    examples: [
      E(
        "Hai tệp module và một trang vào",
        '// pricing.js\nexport function total(price, quantity) {\n  return price * quantity;\n}\n\n// main.js — đặt phần này trong một tệp khác\nimport {total} from "./pricing.js";\nconsole.log(total(65000, 2));\n\n// index.html: <script type="module" src="./main.js"></script>',
        ["130000"],
        [
          "Ví dụ CHỈ ĐỌC: tạo pricing.js, main.js và index.html riêng rồi phục vụ qua HTTP.",
          "Các khối có nhãn tệp không phải một script có thể dán nguyên vào sandbox; import/export không được chạy ở đây.",
        ],
        "Đổi named export thành tên khác, cập nhật import cùng lúc và quan sát lỗi khi một phía chưa đổi.",
        0,
        false,
      ),
      E(
        "Hàm tính toán sẵn sàng để tách module",
        "function total(price, quantity) {\n  return price * quantity;\n}\nconst cartLine = {price: 78000, quantity: 2};\nconsole.log(total(cartLine.price, cartLine.quantity));",
        ["156000"],
        [
          "Ví dụ này chạy được vì là một script tự đủ, không chứa import/export.",
          "Trong dự án thật có thể chuyển hàm vào pricing.js và công bố bằng named export.",
        ],
        "Thêm một phí vận chuyển dưới dạng tham số rõ ràng thay vì đọc biến toàn cục trong hàm.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dán ví dụ nhiều tệp import/export vào phòng chạy script.",
        why: "Sandbox không có các tệp module và cố ý không thực thi cú pháp module.",
        fix: "Chạy ví dụ chỉ đọc trong dự án HTTP có type=module, hoặc thử phiên bản hàm độc lập được cung cấp.",
      },
      {
        mistake: "Nhầm named import và default import.",
        why: "Hai kiểu có cú pháp và cách đối chiếu tên khác nhau.",
        fix: "Kiểm tra phía export trước khi chọn có ngoặc nhọn hay không ở phía import.",
      },
    ],
    exercise: {
      title: "Chuẩn bị một hàm để công bố",
      task: "Không dùng import/export trong sandbox. Sửa hàm total độc lập để 65000 × 3 cho 195000.",
      starter:
        "function total(price, quantity) {\n  return price + quantity;\n}\nconsole.log(total(65000, 3));",
      solution:
        "function total(price, quantity) {\n  return price * quantity;\n}\nconsole.log(total(65000, 3));",
      expected: ["195000"],
      hint: "Giữ hàm không phụ thuộc document; đây là phần có thể đưa vào một module pricing.",
      explanation:
        "Bài chạy kiểm tra hành vi của hàm sẽ được export, không giả vờ đang chạy hệ thống module thật.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Named export total thường được nhập bằng cách nào?",
        'import {total} from "./pricing.js"',
        'import total from "./pricing.js" luôn đúng với mọi named export',
        'requireHTML("total")',
        'document.import("total")',
        "Named import dùng ngoặc nhọn và tên được công bố hoặc bí danh phù hợp.",
      ),
      Q(
        "Ví dụ ESM nhiều tệp trong Studio được trình bày thế nào?",
        "Chỉ đọc, cần dự án riêng để chạy",
        "Giả lập đầy đủ mọi tệp trên máy",
        "Tự gửi tệp lên máy chủ",
        "Tự mở quyền mạng của sandbox",
        "Phòng chạy hiện tại là script cô lập, không phải môi trường nạp tệp ESM.",
      ),
      Q(
        "Chia mã thành nhiều tệp đã đủ tạo thiết kế tốt chưa?",
        "Chưa; cần giao tiếp rõ và quyền sở hữu trạng thái",
        "Có, bất kể phụ thuộc toàn cục",
        "Có, miễn tên tệp dài",
        "Không bao giờ nên chia tệp",
        "Ranh giới chức năng và dữ liệu quan trọng hơn số lượng tệp.",
      ),
    ],
    labIds: ["js-array", "state-filter", "event-delegation"],
    sourceRefs: [
      {
        title: "MDN · JavaScript modules",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
      },
    ],
    referenceDays: [],
  },
  {
    id: "f-clean-code",
    order: 25,
    group: "Làm chủ JavaScript",
    title: "Mã dễ đọc, hàm thuần và kiểm thử",
    summary:
      "Làm cho ý định của chương trình nhìn thấy được và giữ các ví dụ kiểm tra hành vi khi mã thay đổi.",
    outcomes: [
      "Đặt tên theo ý nghĩa và chia hàm theo trách nhiệm.",
      "Tách tính toán khỏi tác dụng phụ DOM hoặc lưu trữ.",
      "Viết ca kiểm tra bình thường, rỗng và biên cho một hàm.",
    ],
    sections: [
      {
        heading: "Đọc được ý định trước khi đọc chi tiết",
        paragraphs: [
          "Mã thường được đọc và sửa nhiều lần hơn số lần viết đầu tiên. Một biến tên quantity giúp người đọc hiểu đơn vị và vai trò tốt hơn q nếu q không phải ký hiệu đã thống nhất. Tên hàm nên nói hành động hoặc kết quả, như calculateTotal, isValidQuantity, renderCart. Không cần mọi tên đều dài; cần vừa đủ để giảm suy đoán trong bối cảnh đang đọc.",
          "Mỗi hàm nên có một trách nhiệm dễ mô tả. Hàm vừa tính tổng, lưu storage, sửa DOM và gửi mạng sẽ khó chạy thử riêng. Chú thích nên giải thích lý do hoặc giới hạn quan trọng, không nhắc lại từng phép gán. Tránh thay một đoạn dài bằng nhiều hàm nhỏ không có ý nghĩa; ranh giới tốt giúp kể lại luồng nghiệp vụ rõ hơn.",
        ],
      },
      {
        heading: "Hàm thuần và tác dụng phụ",
        paragraphs: [
          "Hàm thuần cho cùng đầu vào cùng đầu ra và không làm thay đổi trạng thái bên ngoài có thể quan sát. Total nhận các dòng giỏ rồi trả số là ứng viên tốt nếu không sửa mảng đầu vào. Hàm đọc document, thời gian hiện tại hoặc biến toàn cục thay đổi thì cần thêm ngữ cảnh để hiểu kết quả. Tác dụng phụ không phải điều cấm; ứng dụng phải tương tác nhưng nên đặt chúng ở ranh giới rõ ràng.",
          "Tách calculateTotal(cart) khỏi renderTotal(number) cho phép kiểm tra phép tính không cần dựng DOM. Dữ liệu cũng nên có một nguồn chính, từ đó suy ra tổng và số mục. Nếu vừa lưu total riêng vừa lưu cart, hai giá trị có thể lệch khi một nhánh cập nhật bị bỏ sót. Thiết kế đơn giản thường loại được cả một loại lỗi trước khi cần viết thêm kiểm thử.",
        ],
      },
      {
        heading: "Kiểm tra hành vi và giữ ca hồi quy",
        paragraphs: [
          "Một ca kiểm tra có dữ liệu vào, kết quả mong đợi và phép so sánh có ý nghĩa. Với tổng giỏ, thử giỏ có nhiều dòng, giỏ rỗng và số lượng bằng 0. Nếu nghiệp vụ cấm số âm, cần ca kiểm tra chính sách đó, không âm thầm tự đoán là cộng hay bỏ qua. Kiểm tra không nên chỉ lặp lại từng dòng triển khai vì cách triển khai có thể thay mà hành vi đúng vẫn giữ.",
          "Trong ví dụ nhỏ, một assert tự viết có thể ném Error khi kết quả không đúng; dự án lớn dùng thư viện và trình chạy kiểm thử phù hợp. Khi tìm thấy lỗi thật, giữ một ca thể hiện lỗi đó trước hoặc cùng lúc sửa để tránh tái xuất hiện. Mã dễ kiểm tra không chỉ là viết nhiều test, mà còn là đầu vào rõ, ít phụ thuộc ẩn và kết quả có thể quan sát ổn định.",
        ],
      },
    ],
    examples: [
      E(
        "Tổng tiền không sửa giỏ nguồn",
        "function calculateTotal(cart) {\n  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);\n}\nconst cart = [{price: 65000, quantity: 2}, {price: 78000, quantity: 1}];\nconsole.log(calculateTotal(cart));\nconsole.log(cart[0].quantity);",
        ["208000", "2"],
        [
          "Phép tính nhận đủ dữ liệu cần thiết qua tham số.",
          "Quantity nguồn không thay đổi trong quá trình tính tổng.",
        ],
        "Thử giỏ rỗng và giải thích vai trò giá trị khởi đầu 0 của reduce.",
      ),
      E(
        "Ba ca kiểm tra hành vi",
        'function calculateTotal(cart) {\n  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);\n}\nfunction assertEqual(actual, expected, name) {\n  if (actual !== expected) throw new Error("Sai: " + name);\n  console.log("đạt", name);\n}\nassertEqual(calculateTotal([]), 0, "giỏ rỗng");\nassertEqual(calculateTotal([{price: 10, quantity: 0}]), 0, "số lượng 0");\nassertEqual(calculateTotal([{price: 10, quantity: 3}]), 30, "ba cuốn");',
        ["đạt giỏ rỗng", "đạt số lượng 0", "đạt ba cuốn"],
        [
          "Các ca kiểm tra quan sát đầu ra, không ép cách viết vòng lặp hay reduce.",
          "Đổi phép nhân thành phép cộng sẽ làm ít nhất một ca báo lỗi.",
        ],
        "Bổ sung ca hai dòng có đơn giá khác nhau, dự đoán tổng rồi mới chạy.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Hàm tính tổng sửa luôn số lượng đầu vào.",
        why: "Một phép đọc dữ liệu vô tình làm thay đổi trạng thái và ảnh hưởng lượt render sau.",
        fix: "Giữ phép tính độc lập; việc đổi số lượng là hành động riêng có tên rõ.",
      },
      {
        mistake: "Chỉ kiểm tra một ví dụ thuận lợi.",
        why: "Giỏ rỗng, số 0 hoặc dữ liệu biên có thể đi qua nhánh khác.",
        fix: "Chọn ca dựa trên hành vi và quy tắc nghiệp vụ, không dựa vào số lượng test muốn khoe.",
      },
    ],
    exercise: {
      title: "Hàm tổng cần tính cả số lượng",
      task: "Sửa calculateTotal để giỏ hai cuốn giá 65000 và một cuốn giá 78000 có tổng 208000; giỏ rỗng vẫn bằng 0.",
      starter:
        "function calculateTotal(cart) {\n  return cart.reduce((sum, item) => sum + item.price, 0);\n}\nconsole.log(calculateTotal([{price: 65000, quantity: 2}, {price: 78000, quantity: 1}]));\nconsole.log(calculateTotal([]));",
      solution:
        "function calculateTotal(cart) {\n  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);\n}\nconsole.log(calculateTotal([{price: 65000, quantity: 2}, {price: 78000, quantity: 1}]));\nconsole.log(calculateTotal([]));",
      expected: ["208000", "0"],
      hint: "Tổng mỗi dòng là đơn giá nhân số lượng, không chỉ đơn giá.",
      explanation:
        "Hai ca cùng bảo vệ hành vi chính và trường hợp rỗng khi sửa hàm.",
      waitMs: 0,
    },
    checks: [
      Q(
        "Hàm thuần có đặc điểm nào?",
        "Cùng đầu vào cho cùng đầu ra và không tạo tác dụng phụ bên ngoài",
        "Luôn ngắn đúng một dòng",
        "Bắt buộc dùng arrow function",
        "Luôn sửa document",
        "Tính thuần liên quan hành vi và phụ thuộc, không phụ thuộc kiểu cú pháp.",
      ),
      Q(
        "Vì sao nên tách tính tổng khỏi render DOM?",
        "Có thể kiểm tra logic tính toán không cần dựng giao diện",
        "Để không cần đầu vào",
        "Để mọi hàm đều dùng biến toàn cục",
        "Vì DOM không dùng được số",
        "Ranh giới rõ giảm phụ thuộc và giúp ca kiểm tra tập trung vào hành vi cần xác nhận.",
      ),
      Q(
        "Ca kiểm tra tốt nên khẳng định điều gì?",
        "Hành vi hoặc kết quả mong muốn",
        "Tên biến cục bộ bắt buộc phải là x",
        "Số dòng mã không thay đổi",
        "Hàm phải dùng đúng một kiểu vòng lặp",
        "Cách triển khai có thể thay đổi trong khi hợp đồng đầu vào/đầu ra vẫn đúng.",
      ),
    ],
    labIds: ["js-array", "state-counter", "state-filter"],
    sourceRefs: [
      {
        title: "MDN · Functions",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
      },
      {
        title: "MDN · Array.reduce",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce",
      },
    ],
    referenceDays: [20],
  },
  {
    id: "f-dom",
    order: 26,
    group: "Kết nối DOM",
    title: "Mô hình DOM và truy vấn phần tử",
    summary:
      "Nối kiến thức object và tham chiếu với cây tài liệu thật mà JavaScript có thể quan sát và cập nhật.",
    outcomes: [
      "Phân biệt HTML nguồn với DOM đang tồn tại.",
      "Chọn một hoặc nhiều phần tử và xử lý null.",
      "Phân biệt tập hợp tĩnh, collection live và các loại node.",
    ],
    sections: [
      {
        heading: "Tài liệu trở thành một cây đối tượng",
        paragraphs: [
          "HTML là văn bản mô tả cấu trúc; trình duyệt phân tích nó để xây dựng DOM, một mô hình cây các node. Document là điểm vào tài liệu, Element biểu diễn phần tử, Text biểu diễn văn bản. Một xuống dòng trong HTML có thể tạo text node, nên không thể coi mọi node con đều là một thẻ. JavaScript thao tác trên các đối tượng này chứ không trực tiếp sửa tệp HTML gốc trên đĩa.",
          "Mỗi node có quan hệ cha, con và anh em. ParentElement đi lên một phần tử cha; children lấy các con là Element, còn childNodes bao gồm cả Text hoặc các loại node khác. FirstElementChild và nextElementSibling giúp đi qua phần tử mà không bị khoảng trắng xen giữa làm lệch. Mô hình cây giải thích vì sao việc tìm một nút trong card có thể giới hạn vào một vùng con thay vì toàn trang.",
        ],
      },
      {
        heading: "Selector là câu truy vấn, kết quả là tham chiếu",
        paragraphs: [
          "Document.querySelector nhận selector CSS và trả phần tử khớp đầu tiên theo thứ tự tài liệu, hoặc null nếu selector hợp lệ nhưng không khớp. QuerySelectorAll trả NodeList của mọi phần tử khớp. GetElementById nhận giá trị ID trực tiếp, không cần dấu #. Kết quả là tham chiếu tới node thật; đổi thuộc tính qua tham chiếu đó sẽ tác động lên cây đang được hiển thị.",
          "Selector sai cú pháp có thể ném ngoại lệ, khác với không tìm thấy. Trước khi đọc thuộc tính, hãy xử lý trường hợp null và kiểm tra mã chạy khi phần tử đã tồn tại. Element.querySelector cho phép tìm trong cây con; closest đi từ chính phần tử lên tổ tiên phù hợp, còn matches kiểm tra chính phần tử có khớp mẫu không. Đây là các hướng tìm khác nhau, không thể thay tùy tiện cho nhau.",
        ],
      },
      {
        heading: "Tập hợp tĩnh và dữ liệu thay đổi theo cây",
        paragraphs: [
          "NodeList từ querySelectorAll là snapshot tĩnh: thêm li mới không tự tăng độ dài của tập hợp đã lấy. Children và các collection từ một số API getElementsBy... lại live, nên có thể đổi trong lúc vòng lặp đang chạy. Khi xóa các phần tử, tạo snapshot bằng Array.from trước thường dễ dự đoán hơn đi chỉ số tăng trên một collection liên tục bị co lại.",
          "NodeList không phải Array dù có length và chỉ số; muốn dùng map, có thể chuyển bằng spread hoặc Array.from. Cũng không nên lưu quá lâu một tham chiếu rồi cho rằng nó luôn là node đang hiển thị: render bằng innerHTML có thể thay các node cũ. Quan sát isConnected và truy vấn lại khi phù hợp giúp thấy ranh giới giữa danh tính object với vị trí hiện tại trong DOM.",
        ],
      },
    ],
    examples: [
      E(
        "Tìm một tiêu đề trong tài liệu mẫu",
        'const title = document.querySelector("#title");\nconsole.log(title.tagName);\nconsole.log(title.textContent);\nconsole.log(document.querySelector(".khong-ton-tai"));',
        ["H2", "Nhà sách Sao Mai", "null"],
        [
          "Khung xem trước đã có HTML mẫu; #title chọn đúng h2.",
          "Không có phần tử khớp selector hợp lệ cho kết quả null, không phải NodeList rỗng.",
        ],
        "Đổi #title thành h2, sau đó thành một class không tồn tại và kiểm tra trước khi đọc textContent.",
      ),
      E(
        "Snapshot không tự thêm mục mới",
        'const list = document.querySelector("#list");\nconst snapshot = list.querySelectorAll("li");\nconst item = document.createElement("li");\nitem.textContent = "Hoa vàng";\nlist.append(item);\nconsole.log("snapshot", snapshot.length);\nconsole.log("hiện tại", list.children.length);',
        ["snapshot 2", "hiện tại 3"],
        [
          "Snapshot giữ các tham chiếu từ thời điểm truy vấn.",
          "Children phản ánh danh sách Element con ở thời điểm đọc thuộc tính.",
        ],
        "Thử querySelectorAll lần nữa sau append rồi so sánh length của kết quả mới.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Gọi .textContent ngay sau một truy vấn có thể trả null.",
        why: "Không tìm thấy phần tử là tình huống dữ liệu, còn đọc thuộc tính null sẽ gây lỗi thực thi.",
        fix: "Kiểm tra selector, thời điểm chạy và kết quả trước khi sử dụng.",
      },
      {
        mistake: "Dùng NodeList.map như thể đó là Array.",
        why: "NodeList có giao tiếp riêng, không mang đầy đủ phương thức mảng.",
        fix: "Dùng Array.from(nodes).map(...) khi cần biến đổi thành một mảng dữ liệu.",
      },
    ],
    exercise: {
      title: "Đếm toàn bộ sách ở cấp đầu",
      task: "HTML mẫu có hai li con trực tiếp của #list. Sửa truy vấn để Console ghi số sách 2.",
      starter:
        'const items = document.querySelector("#list > li");\nconsole.log("số sách", items.length);',
      solution:
        'const items = document.querySelectorAll("#list > li");\nconsole.log("số sách", items.length);',
      expected: ["số sách 2"],
      hint: "Một Element đơn lẻ không phải tập hợp các mục. Hãy chọn API trả tất cả phần tử khớp.",
      explanation:
        "QuerySelectorAll cung cấp NodeList có length; selector > giới hạn ở quan hệ con trực tiếp.",
      waitMs: 0,
    },
    checks: [
      Q(
        "QuerySelector với selector hợp lệ nhưng không khớp trả gì?",
        "null",
        "undefined",
        "Mảng rỗng",
        "Luôn ném SyntaxError",
        "Không khớp khác với selector sai cú pháp.",
      ),
      Q(
        "Collection children chứa gì?",
        "Các Element con trực tiếp",
        "Mọi node hậu duệ ở mọi cấp",
        "Chỉ text node",
        "Chuỗi HTML nguồn",
        "Children bỏ qua text node và chỉ xét các phần tử ở cấp con trực tiếp.",
      ),
      Q(
        "Snapshot từ querySelectorAll có tự tăng length sau append không?",
        "Không",
        "Có trong mọi trường hợp",
        "Chỉ có khi biến là let",
        "Chỉ có khi li có class",
        "Kết quả querySelectorAll là NodeList tĩnh, cần truy vấn mới để lấy tập hợp mới.",
      ),
    ],
    labIds: ["dom-select", "dom-all", "dom-closest", "dom-live"],
    sourceRefs: [
      {
        title: "MDN · Document Object Model",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
      },
      {
        title: "MDN · Document.querySelectorAll",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll",
      },
    ],
    referenceDays: [21],
  },
  {
    id: "f-render",
    order: 27,
    group: "Kết nối DOM",
    title: "Thay đổi DOM và render từ trạng thái",
    summary:
      "Dùng dữ liệu làm nguồn chính, dựng node rõ ràng và cập nhật nội dung mà không trộn dữ liệu người dùng với mã HTML.",
    outcomes: [
      "Chọn đúng textContent, value, classList và thuộc tính.",
      "Tạo, chèn, xóa phần tử theo dữ liệu.",
      "Viết render có thể gọi lại mà không nhân đôi nội dung.",
    ],
    sections: [
      {
        heading: "Chọn thao tác theo loại dữ liệu hiển thị",
        paragraphs: [
          "TextContent dành cho văn bản; value phản ánh giá trị đang nhập của input; classList quản lý các token class. SetAttribute cập nhật thuộc tính được đặt tên, chẳng hạn aria-expanded, còn dataset ánh xạ data-book-id thành bookId và đọc giá trị dưới dạng chuỗi. Chọn đúng API giúp ý định rõ hơn thay vì cố dùng innerHTML cho mọi thay đổi nhỏ.",
          "InnerHTML phân tích chuỗi thành markup và có thể thay toàn bộ node con. Với tên sách do người dùng nhập, thường chỉ cần textContent để giữ nội dung là dữ liệu chữ. Dùng createElement rồi gán textContent tránh diễn giải chuỗi thành thẻ. Khi thật sự cần HTML, chỉ dùng nguồn tin cậy hoặc cơ chế làm sạch phù hợp; việc lọc vài từ bằng tay không tạo thành một bộ bảo vệ HTML đầy đủ.",
        ],
      },
      {
        heading: "Tạo và thay cây con có chủ đích",
        paragraphs: [
          "CreateElement chỉ tạo node, chưa làm nó xuất hiện. Append đưa node vào cuối cha, prepend đưa vào đầu, remove tách node khỏi cha, replaceChildren thay các con bằng tập hợp mới. Chèn lại cùng một node sẽ di chuyển nó, không tạo hai bản. CloneNode tạo bản sao cấu trúc theo tùy chọn sâu, nhưng không tự sao chép listener đã đăng ký bằng addEventListener.",
          "DocumentFragment là một vùng gom node trước khi chèn vào cây chính. Template cung cấp mẫu HTML để clone khi có nhiều mục cùng cấu trúc. Mỗi công cụ giải quyết một nhu cầu tổ chức, không bảo đảm mọi ứng dụng nhanh hơn nếu dùng máy móc. Hãy bắt đầu bằng cấu trúc ít bước, quan sát node thật và giữ ID duy nhất khi nhân bản nội dung.",
        ],
      },
      {
        heading: "Render là ánh xạ từ dữ liệu tới giao diện",
        paragraphs: [
          "Trạng thái books hoặc cart là dữ liệu nghiệp vụ; render đọc dữ liệu đó rồi thể hiện ra DOM. Gọi render hai lần với cùng trạng thái nên cho cùng nội dung, không thêm lại một danh sách cũ lên trên danh sách cũ. ReplaceChildren trước khi dựng hoặc cập nhật chọn lọc theo ID là hai hướng có thể dùng tùy quy mô và nhu cầu giữ tương tác.",
          "Render không nên tự tăng số lượng hoặc đăng ký lại cùng một nhóm listener mỗi lần vẽ. Thay toàn cây con có thể làm mất focus và listener trên node cũ; delegation hoặc quản lý vòng đời giúp giảm vấn đề. Với nút đóng mở, đồng bộ cả hidden và aria-expanded từ một biến trạng thái. Giao diện đúng gồm cả điều nhìn thấy và thông tin mà bàn phím, trình đọc màn hình có thể sử dụng.",
        ],
      },
    ],
    examples: [
      E(
        "Tên sách được giữ là văn bản",
        'const title = "<b>Mắt biếc</b>";\nconst result = document.querySelector("#result");\nresult.textContent = title;\nconsole.log(result.textContent);\nconsole.log(result.querySelectorAll("b").length);',
        ["<b>Mắt biếc</b>", "0"],
        [
          "Các dấu thẻ xuất hiện như chữ vì textContent không parse HTML.",
          "Không có b Element nào được tạo bên trong result.",
        ],
        "Đổi tên thành một chuỗi có dấu < và > rồi xác nhận nó vẫn là dữ liệu văn bản.",
      ),
      E(
        "Thêm dữ liệu rồi render lại",
        'const books = ["Dế Mèn", "Mắt biếc"];\nconst list = document.querySelector("#list");\nfunction render() {\n  const nodes = books.map(title => {\n    const item = document.createElement("li");\n    item.textContent = title;\n    return item;\n  });\n  list.replaceChildren(...nodes);\n}\ndocument.querySelector("#action").addEventListener("click", () => {\n  books.push("Hoa vàng");\n  render();\n  console.log("số sách", list.children.length);\n});\nrender();\ndocument.querySelector("#action").click();',
        ["số sách 3"],
        [
          "Dữ liệu được cập nhật trước, sau đó DOM được dựng từ trạng thái mới.",
          "Ví dụ tự click một lần để kiểm tra, nhưng người học vẫn có thể click tiếp trong khung xem trước.",
        ],
        "Gọi render() hai lần liên tiếp và xác nhận danh sách không nhân đôi.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Append toàn bộ trạng thái vào danh sách cũ ở mọi render.",
        why: "Dữ liệu có hai mục nhưng DOM tích lũy nhiều bản của cùng hai mục.",
        fix: "Đặt chính sách thay hoặc cập nhật node rõ ràng; kiểm tra render lặp với cùng đầu vào.",
      },
      {
        mistake: "Dùng innerHTML với tên do người dùng nhập chỉ để hiện chữ.",
        why: "Dữ liệu bị diễn giải thành markup và có thể tạo nội dung không mong muốn.",
        fix: "Dùng textContent cho văn bản; chỉ parse HTML khi có lý do và nguồn an toàn.",
      },
    ],
    exercise: {
      title: "Render hai lần vẫn chỉ có hai sách",
      task: "Sửa render để gọi hai lần không tích lũy li. Console cần số sách 2.",
      starter:
        'const books = ["Dế Mèn", "Mắt biếc"];\nconst list = document.querySelector("#list");\nfunction render() {\n  for (const title of books) {\n    const item = document.createElement("li");\n    item.textContent = title;\n    list.append(item);\n  }\n}\nrender();\nrender();\nconsole.log("số sách", list.children.length);',
      solution:
        'const books = ["Dế Mèn", "Mắt biếc"];\nconst list = document.querySelector("#list");\nfunction render() {\n  const nodes = books.map(title => {\n    const item = document.createElement("li");\n    item.textContent = title;\n    return item;\n  });\n  list.replaceChildren(...nodes);\n}\nrender();\nrender();\nconsole.log("số sách", list.children.length);',
      expected: ["số sách 2"],
      hint: "Đừng để các node của lần vẽ trước cùng tồn tại với một bản dựng lại toàn bộ.",
      explanation:
        "ReplaceChildren thay cây con theo cùng một dữ liệu, nên số li không phụ thuộc số lần render.",
      waitMs: 0,
    },
    checks: [
      Q(
        "API nào phù hợp để hiện tên sách nhập từ người dùng như văn bản?",
        "textContent",
        "eval",
        "innerHTML không qua kiểm soát",
        "document.write ở mọi lần gõ",
        "TextContent không diễn giải tên thành HTML.",
      ),
      Q(
        "Append cùng một node sang một cha khác làm gì?",
        "Di chuyển node",
        "Tạo bản sao tự động",
        "Xóa cả hai cha",
        "Luôn ném lỗi",
        "Một node có một cha tại một thời điểm; append lại thay vị trí của node đó.",
      ),
      Q(
        "Render cùng dữ liệu hai lần nên có kết quả nào?",
        "Cùng nội dung mong muốn, không nhân đôi mục",
        "Luôn thêm hai bản mới",
        "Tự tăng trạng thái",
        "Tự đăng ký thêm mọi listener",
        "Render nên phản ánh trạng thái thay vì làm số lần gọi trở thành dữ liệu nghiệp vụ.",
      ),
    ],
    labIds: [
      "dom-text",
      "dom-class",
      "dom-attribute",
      "nodes-create",
      "nodes-template",
      "nodes-fragment",
      "state-filter",
    ],
    sourceRefs: [
      {
        title: "MDN · Node.textContent",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent",
      },
      {
        title: "MDN · Element.replaceChildren",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceChildren",
      },
    ],
    referenceDays: [22],
  },
  {
    id: "f-events",
    order: 28,
    group: "Kết nối DOM",
    title: "Sự kiện, biểu mẫu và luồng tương tác",
    summary:
      "Nối hành động người dùng với trạng thái, hiểu đường đi của sự kiện và xử lý form mà vẫn giữ ngữ nghĩa HTML.",
    outcomes: [
      "Đăng ký callback và phân biệt target/currentTarget.",
      "Áp dụng bubbling, delegation và hủy đúng hành vi.",
      "Đọc FormData và kiểm tra dữ liệu theo cả HTML lẫn nghiệp vụ.",
    ],
    sections: [
      {
        heading: "Sự kiện chuyển tương tác thành lời gọi hàm",
        paragraphs: [
          "Người dùng có thể click, nhập chữ, đổi lựa chọn hoặc gửi form. AddEventListener nhận tên sự kiện và hàm callback để gọi khi sự kiện phù hợp xảy ra. Truyền handle thay vì handle() nếu muốn đăng ký chứ chưa chạy ngay. Bên trong callback, đối tượng event mang thông tin như type, target, currentTarget hoặc key tùy loại sự kiện.",
          "Target là nơi sự kiện được nhắm tới, có thể là icon bên trong nút; currentTarget là phần tử có listener đang chạy. Với click thông thường, sự kiện đi qua capture từ tổ tiên xuống, xử lý ở target rồi bubble lên. Không phải mọi sự kiện đều nổi bọt giống nhau; cần chọn API dựa trên hành vi thật, không giả định một listener ở document bắt được mọi thứ.",
        ],
      },
      {
        heading: "Delegation và hai kiểu ngăn khác nhau",
        paragraphs: [
          "Delegation đặt listener ở container ổn định rồi dùng target.closest để tìm nút hành động. Khi thêm một mục mới, click của nó có thể bubble lên container mà không phải gắn riêng một handler cho từng nút. Cần kiểm tra có nút khớp và nó thuộc vùng quản lý. Cách này kết nối tốt với render danh sách thay node, nhưng không thay thế việc hiểu các trạng thái của từng mục.",
          "PreventDefault ngăn hành vi mặc định có thể hủy, như điều hướng liên kết hoặc gửi form; stopPropagation ngăn sự kiện tiếp tục đi qua cây. Hai việc khác nhau và không nên thay thế cho nhau. Muốn gỡ listener, giữ đúng tham chiếu callback và tùy chọn capture; một arrow function mới có cùng nội dung vẫn là hàm khác. Có thể dùng AbortSignal để quản lý vòng đời một nhóm listener.",
        ],
      },
      {
        heading: "Form có dữ liệu, hành vi và khả năng tiếp cận",
        paragraphs: [
          "Lắng nghe submit trên form thay vì chỉ click nút gửi giúp bao phủ cả thao tác bàn phím phù hợp. FormData thu các điều khiển đủ điều kiện theo thuộc tính name, không phải id; disabled thường không được đưa vào, checkbox chưa chọn cũng không tự có giá trị gửi. Get lấy giá trị đầu, getAll lấy nhiều giá trị cùng tên. Với input, value là dữ liệu hiện tại, checked biểu diễn trạng thái chọn.",
          "HTML required, type và các ràng buộc khác hỗ trợ kiểm tra sớm, nhưng quy tắc như tên không được toàn khoảng trắng cần trim và kiểm tra nghiệp vụ. Khi tự xử lý submit, hủy điều hướng có chủ đích, báo lỗi sát trường và quản lý focus hợp lý. Kiểm tra ở máy khách giúp trải nghiệm, không thay thế kiểm tra phía máy chủ trong ứng dụng thật. Đừng bỏ ngữ nghĩa form chỉ để mọi thao tác thành click trên div.",
        ],
      },
    ],
    examples: [
      E(
        "Callback tăng bộ đếm và nhận đúng nút",
        'const button = document.querySelector("#action");\nlet count = 0;\nbutton.addEventListener("click", event => {\n  count += 1;\n  document.querySelector("#result").textContent = count;\n  console.log(event.currentTarget.id, count);\n});\nbutton.click();\nbutton.click();',
        ["action 1", "action 2"],
        [
          "Ví dụ tự phát hai click để có kết quả kiểm chứng rõ ràng.",
          "Người học vẫn có thể bấm nút để thấy count tiếp tục tăng nhờ closure.",
        ],
        "Thêm một span vào trong nút và log thêm target.tagName khi click vào span.",
      ),
      E(
        "Đọc form bằng name và giữ trang hiện tại",
        'const form = document.querySelector("#demo-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  const reader = String(data.get("reader") ?? "").trim();\n  document.querySelector("#result").textContent = "Chào " + reader;\n  console.log("người đọc", reader);\n});\nform.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));',
        ["người đọc Linh"],
        [
          "HTML mẫu có input name=reader, giá trị Linh.",
          "Dispatch trong ví dụ tạo sự kiện submit có thể hủy; thao tác gửi thực còn liên quan quy trình validation của trình duyệt.",
        ],
        "Đổi giá trị input, gửi lại form và kiểm tra thông báo; thêm nhánh lỗi nếu reader rỗng.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng stopPropagation để ngăn tải lại form.",
        why: "Nó điều khiển truyền sự kiện chứ không hủy hành vi gửi mặc định.",
        fix: "Dùng preventDefault trong submit handler khi ứng dụng chủ động xử lý form.",
      },
      {
        mistake:
          "Chỉ đặt id cho input rồi không đọc thấy dữ liệu qua FormData.",
        why: "FormData dùng name làm khóa của dữ liệu điều khiển.",
        fix: "Đặt name phù hợp, giữ id để liên kết label và truy vấn khi cần.",
      },
    ],
    exercise: {
      title: "Đọc người gửi đúng trường",
      task: "Sửa khóa FormData để form mẫu in người đọc Linh, giữ preventDefault.",
      starter:
        'const form = document.querySelector("#demo-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log("người đọc", data.get("name"));\n});\nform.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));',
      solution:
        'const form = document.querySelector("#demo-form");\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  console.log("người đọc", data.get("reader"));\n});\nform.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));',
      expected: ["người đọc Linh"],
      hint: "Xem thuộc tính name của input trong form mẫu, không suy ra khóa từ tên biến.",
      explanation:
        "FormData.get nhận khóa name; name và id phục vụ các vai trò khác nhau.",
      waitMs: 0,
    },
    checks: [
      Q(
        'AddEventListener("click", handle) nhận gì ở đối số thứ hai?',
        "Tham chiếu hàm callback",
        "Kết quả của handle() đã chạy",
        "Chuỗi HTML",
        "Một selector bắt buộc",
        "Trình duyệt gọi callback khi xử lý sự kiện, không phải ngay lúc đăng ký.",
      ),
      Q(
        "Muốn hủy gửi form mặc định, chọn gì?",
        "event.preventDefault()",
        "event.stopPropagation() thay cho hủy mặc định",
        "event.removeAttribute()",
        "event.currentTarget = null",
        "PreventDefault và propagation xử lý hai khía cạnh khác nhau của sự kiện.",
      ),
      Q(
        "FormData dùng thuộc tính nào làm khóa cho input?",
        "name",
        "id",
        "class",
        "placeholder",
        "Name xác định tên trường trong dữ liệu form, còn id thường liên kết label hoặc truy vấn.",
      ),
    ],
    labIds: [
      "event-counter",
      "event-input",
      "event-bubble",
      "event-target",
      "event-delegation",
      "event-key",
      "form-submit",
      "form-data",
      "form-validation",
    ],
    sourceRefs: [
      {
        title: "MDN · Introduction to events",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events",
      },
      {
        title: "MDN · FormData",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/FormData",
      },
    ],
    referenceDays: [23],
  },
];

for (const lesson of LESSONS)
  lesson.examples.forEach((example, i) => {
    example.id = `${lesson.id}-e${i + 1}`;
  });
