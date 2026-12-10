// Biên soạn gốc cho JS Studio. 30 Days được dùng đối chiếu phạm vi, không dịch bài nguồn.
const mdn = (title, path) => ({
  title,
  url: "https://developer.mozilla.org/en-US/docs/" + path,
});
const example = (
  lesson,
  n,
  title,
  code,
  expected,
  explanation,
  experiment,
) => ({
  id: lesson + "-e" + n,
  title,
  code,
  expected,
  explanation,
  experiment,
  waitMs: 0,
  runnable: true,
});
const quiz = (question, options, explanation) => ({
  question,
  options,
  answer: 0,
  explanation,
});
export const LESSONS = [
  {
    id: "f-runtime",
    order: 1,
    group: "Khởi đầu",
    title: "Môi trường thực thi và cú pháp",
    summary:
      "Phân biệt ngôn ngữ JavaScript với môi trường cung cấp DOM; đọc và thực thi một chương trình nhỏ có đầu vào, xử lý và đầu ra.",
    outcomes: [
      "Phân biệt JavaScript, trình duyệt và Node.js.",
      "Đọc khai báo, biểu thức, câu lệnh và khối mã.",
      "Dự đoán thứ tự chạy đồng bộ và quan sát console.",
    ],
    sections: [
      {
        heading: "Ngôn ngữ và nơi chương trình chạy",
        paragraphs: [
          "JavaScript là ngôn ngữ mô tả dữ liệu và các bước xử lý. Engine đọc chương trình, phân tích cú pháp rồi thực thi theo các quy tắc của ngôn ngữ. Môi trường chạy bổ sung những khả năng riêng: trình duyệt cung cấp document, sự kiện và giao diện; Node.js cung cấp công cụ làm việc phía máy chủ. Vì vậy, biết cú pháp JavaScript chưa đồng nghĩa với việc mọi API đều dùng được ở mọi nơi.",
          "Trong Nhà sách Sao Mai, tính tổng giá sách là bài toán của ngôn ngữ: số, mảng và hàm có thể dùng trong nhiều môi trường. Đưa tổng đó vào một thẻ output là thao tác DOM do trình duyệt cung cấp. JS Studio chạy ví dụ trong một trang con cô lập. Mỗi lần chạy tạo môi trường mới; biến và giao diện của lần trước không tự chuyển sang lần sau.",
        ],
      },
      {
        heading: "Biểu thức, câu lệnh và khối mã",
        paragraphs: [
          "Biểu thức tạo ra một giá trị, chẳng hạn 65000 * 2 hoặc tên một biến. Câu lệnh thực hiện một công việc như khai báo biến, rẽ nhánh hay trả kết quả. Một khai báo const total = price * quantity gồm tên biến và biểu thức khởi tạo. Khối mã dùng cặp ngoặc nhọn để gom các câu lệnh; ý nghĩa của khối còn tùy nó thuộc hàm, điều kiện hay vòng lặp.",
          "JavaScript phân biệt chữ hoa và chữ thường: book và Book là hai tên khác nhau. Chuỗi phải có dấu nháy tương ứng; ngoặc tròn dùng cho đối số hoặc nhóm biểu thức, không thay thế ngoặc nhọn của khối. Viết mỗi công việc trên một dòng, đặt tên có nghĩa và dùng dấu chấm phẩy nhất quán giúp đọc dễ hơn. Đừng dựa vào cơ chế tự chèn dấu chấm phẩy để viết mã khó đoán.",
        ],
      },
      {
        heading: "Thực thi, quan sát và phân loại lỗi",
        paragraphs: [
          "Ở đoạn đồng bộ, câu lệnh chạy theo thứ tự mà luồng điều khiển quyết định. console.log cho phép quan sát một giá trị tại thời điểm gọi, nhưng bản thân việc log không làm giao diện thay đổi. Hãy dự đoán kết quả trước, chạy chương trình, rồi giải thích từng dòng đầu ra. Đây là cách kiểm tra mô hình tư duy, thay vì chỉ sửa mã cho đến khi không còn thông báo lỗi.",
          "Lỗi cú pháp như thiếu dấu nháy có thể ngăn cả đoạn mã được phân tích. Lỗi thực thi như đọc thuộc tính của null xảy ra khi chương trình chạy tới thao tác đó. Lỗi logic khó thấy hơn: mã vẫn chạy nhưng tính nhầm tổng hoặc cập nhật sai phần tử. Khi gặp lỗi, thu nhỏ ví dụ, đọc thông báo và kiểm tra đầu vào. Không thêm nhiều sửa đổi cùng lúc vì sẽ khó xác định nguyên nhân.",
        ],
      },
    ],
    examples: [
      example(
        "f-runtime",
        1,
        "Từ dữ liệu đơn hàng đến kết quả",
        `const title = 'Dế Mèn phiêu lưu ký';
const quantity = 2;
const total = 65000 * quantity;
console.log(title);
console.log('Tổng:', total);`,
        ["Dế Mèn phiêu lưu ký", "Tổng: 130000"],
        [
          "Khai báo đặt tên cho dữ liệu; phép nhân tạo một giá trị mới.",
          "Hai lệnh log chạy đồng bộ theo thứ tự viết.",
        ],
        "Đổi quantity thành 3, dự đoán tổng trước khi chạy.",
      ),
      example(
        "f-runtime",
        2,
        "Hàm chạy khi được gọi",
        `function greet(reader) {
  return 'Chào ' + reader;
}
console.log('Bắt đầu');
console.log(greet('An'));
console.log('Kết thúc');`,
        ["Bắt đầu", "Chào An", "Kết thúc"],
        [
          "Khai báo hàm mô tả công việc, chưa chạy thân hàm ngay.",
          "Lời gọi greet tạo chuỗi trả về để console.log sử dụng.",
        ],
        "Đổi thứ tự hai lệnh log cuối và giải thích thứ tự đầu ra.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng document trong mọi chương trình JavaScript.",
        why: "document thuộc môi trường trình duyệt, không thuộc toàn bộ ngôn ngữ.",
        fix: "Xác định môi trường chạy và API mà môi trường đó cung cấp.",
      },
      {
        mistake: "Cho rằng log ra số đúng nghĩa là giao diện đã cập nhật.",
        why: "Console và cây DOM là hai nơi quan sát khác nhau.",
        fix: "Dùng log để kiểm tra dữ liệu, dùng DOM API khi muốn thay giao diện.",
      },
    ],
    exercise: {
      title: "In một phiếu mua sách",
      task: "Tính giá hai cuốn sách 78000đ và in đúng nhãn Tổng: 156000.",
      starter: `const price = 78000;
const quantity = 2;
console.log('Tổng:', price + quantity);`,
      solution: `const price = 78000;
const quantity = 2;
console.log('Tổng:', price * quantity);`,
      expected: ["Tổng: 156000"],
      hint: "Số tiền của nhiều cuốn bằng đơn giá nhân số lượng.",
      explanation:
        "Mã khởi đầu hợp lệ về cú pháp nhưng sai logic. Đầu ra được dùng làm bằng chứng cho yêu cầu cụ thể.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "DOM được cung cấp chủ yếu bởi thành phần nào trong ví dụ web?",
        [
          "Môi trường trình duyệt",
          "Mọi engine JavaScript ở mọi nơi",
          "Riêng toán tử const",
          "Mọi tệp JSON",
        ],
        "DOM là Web API của môi trường trình duyệt; nó không phải cú pháp cốt lõi của JavaScript.",
      ),
      quiz(
        "Điều gì xảy ra khi chỉ khai báo function greet() mà chưa gọi?",
        [
          "Thân hàm chưa được thực thi chỉ vì có khai báo",
          "Thân hàm tự chạy đúng một lần",
          "Hàm tự cập nhật DOM",
          "Hàm luôn gây SyntaxError",
        ],
        "Hàm mô tả công việc; lời gọi hoặc một cơ chế gọi hàm mới thực thi thân hàm.",
      ),
      quiz(
        "Chương trình chạy được nhưng in tổng sai thuộc loại lỗi nào?",
        [
          "Lỗi logic",
          "Chắc chắn là lỗi cú pháp",
          "Lỗi DNS",
          "Lỗi khai báo HTML",
        ],
        "Kết quả không đáp ứng yêu cầu dù cú pháp và việc thực thi đều có thể hợp lệ.",
      ),
    ],
    labIds: ["js-value", "js-number"],
    sourceRefs: [
      mdn("MDN · JavaScript Guide", "Web/JavaScript/Guide"),
      mdn("MDN · Grammar and types", "Web/JavaScript/Guide/Grammar_and_types"),
    ],
    referenceDays: [1],
  },
  {
    id: "f-types",
    order: 2,
    group: "Khởi đầu",
    title: "Biến, kiểu dữ liệu và tham chiếu",
    summary:
      "Đọc kiểu của giá trị, lựa chọn let hoặc const và hiểu vì sao đối tượng khai báo bằng const vẫn có thể thay đổi nội dung.",
    outcomes: [
      "Phân loại các giá trị nguyên thủy và đối tượng.",
      "Dùng let/const theo nhu cầu gán lại.",
      "Phân biệt đổi liên kết biến với sửa đối tượng được tham chiếu.",
    ],
    sections: [
      {
        heading: "Kiểu thuộc về giá trị",
        paragraphs: [
          "Một biến là tên liên kết với một giá trị. JavaScript có kiểu động: cùng một biến let có thể lần lượt nhận số rồi chuỗi, nhưng mỗi giá trị vẫn có kiểu xác định. Các kiểu nguyên thủy gồm undefined, null, boolean, number, bigint, string và symbol. Object là nhóm còn lại, bao gồm mảng và hàm theo mô hình đối tượng; hàm có thể được gọi và typeof thường trả về function.",
          'Nhà sách có tên sách là string, đơn giá là number, trạng thái còn hàng là boolean. Giá trị undefined thường xuất hiện khi biến chưa được gán hoặc thuộc tính không tồn tại. null thường được lập trình viên dùng để biểu đạt vắng giá trị có chủ ý, nhưng đây là quy ước của ứng dụng. Không kết luận kiểu chỉ qua cách nó hiển thị: chuỗi "65000" nhìn giống số mà không có cùng hành vi khi cộng.',
        ],
      },
      {
        heading: "Khai báo, khởi tạo và gán lại",
        paragraphs: [
          "const yêu cầu khởi tạo khi khai báo và không cho gán lại liên kết đó. let cho phép gán lại, phù hợp bộ đếm hoặc trạng thái thay đổi. Cả hai có phạm vi khối và chịu quy tắc vùng chết tạm thời trước khi khởi tạo. Nên bắt đầu với const khi không cần gán lại, dùng let khi thiết kế thực sự đòi hỏi; lựa chọn này làm rõ ý định chứ không quyết định dữ liệu có thay đổi được hay không.",
          "var có phạm vi hàm hoặc phạm vi toàn cục tùy nơi khai báo, không có phạm vi riêng cho một khối if thông thường. Khác biệt đó quan trọng khi đọc mã cũ và sẽ được phân tích kỹ ở bài scope. Không khai báo biến bằng cách gán vào một tên chưa tồn tại: trong strict mode thao tác ấy gây lỗi, còn ở một số ngữ cảnh không strict nó có thể tạo trạng thái toàn cục ngoài ý muốn.",
        ],
      },
      {
        heading: "Đối tượng dùng chung và giới hạn của typeof",
        paragraphs: [
          "Khi gán một đối tượng cho biến khác, hai tên có thể tham chiếu cùng đối tượng. Sửa thuộc tính qua một tên sẽ được quan sát qua tên còn lại. Đây không phải hai bản sao độc lập. Với const book = {...}, book.price = 78000 thay nội dung đối tượng nên được phép; book = {...} gán lại liên kết nên không được phép. Ngay cả Object.freeze cũng chỉ đóng băng nông nếu không xử lý các đối tượng lồng bên trong.",
          "typeof giúp khảo sát nhanh nhưng có ngoại lệ lịch sử: typeof null là object, và typeof một mảng cũng là object. Dùng Array.isArray để nhận diện mảng, so sánh trực tiếp với null khi cần. Giá trị nguyên thủy không được chỉnh sửa nội tại theo cách đối tượng có thể đổi thuộc tính. Khi dữ liệu đi vào DOM hoặc biểu mẫu, hãy kiểm tra kiểu và chuyển đổi có chủ ý tại ranh giới đó.",
        ],
      },
    ],
    examples: [
      example(
        "f-types",
        1,
        "Một số kết quả typeof cần nhớ",
        `console.log(typeof '65000', typeof 65000);
console.log(typeof null, typeof undefined);
console.log(typeof [], Array.isArray([]));`,
        ["string number", "object undefined", "object true"],
        [
          "typeof mô tả kiểu theo các quy tắc riêng; kết quả object không đủ để phân biệt null, mảng và đối tượng thường.",
          "Array.isArray kiểm tra đúng nhu cầu nhận diện mảng.",
        ],
        "Thêm typeof (() => 1) và so sánh với typeof {}.",
      ),
      example(
        "f-types",
        2,
        "const không đóng băng đối tượng",
        `const book = { title: 'Mắt biếc', price: 78000 };
const sameBook = book;
sameBook.price = 80000;
console.log(book.price, sameBook === book);`,
        ["80000 true"],
        [
          "Hai biến cùng tham chiếu một đối tượng, nên việc sửa price xuất hiện qua cả hai tên.",
          "Không có lệnh gán lại book; vì vậy const không ngăn thao tác này.",
        ],
        "Đổi sameBook thành một đối tượng mới có nội dung tương tự và kiểm tra ===.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Hiểu const là mọi thứ bên trong đều bất biến.",
        why: "const bảo vệ liên kết biến, không tự khóa các thuộc tính của đối tượng.",
        fix: "Phân biệt gán lại biến và sửa nội dung; sao chép hoặc đóng băng theo nhu cầu.",
      },
      {
        mistake: 'Dùng typeof value === "object" để nhận diện mảng.',
        why: "null và nhiều giá trị khác cũng có kết quả typeof là object.",
        fix: "Dùng Array.isArray cho mảng và kiểm tra null riêng.",
      },
    ],
    exercise: {
      title: "Đọc đúng kiểu của số lượng",
      task: "Chuyển chuỗi số lượng thành số và xác nhận danh sách giỏ là mảng.",
      starter: `const quantity = '3';
const cart = ['Dế Mèn'];
console.log(typeof quantity, typeof cart === 'array');`,
      solution: `const quantity = Number('3');
const cart = ['Dế Mèn'];
console.log(typeof quantity, Array.isArray(cart));`,
      expected: ["number true"],
      hint: "Có một hàm chuyển sang number và một hàm tĩnh kiểm tra Array.",
      explanation:
        "Chuyển kiểu rõ ràng ở đầu vào; không tự suy ra mảng có kết quả typeof riêng.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "const book = {price: 10}; book.price = 12 có ý nghĩa gì?",
        [
          "Sửa đối tượng mà không gán lại liên kết book",
          "Luôn gây lỗi vì mọi const đều bất biến sâu",
          "Tạo bản sao độc lập của book",
          "Đổi book thành một number",
        ],
        "const cấm gán lại book; sửa thuộc tính của đối tượng vẫn có thể được phép.",
      ),
      quiz(
        "Cách nhận diện mảng phù hợp là gì?",
        [
          "Array.isArray(value)",
          'typeof value === "array"',
          "value === []",
          'typeof value === "list"',
        ],
        "Array.isArray được thiết kế để nhận diện mảng; typeof mảng trả object.",
      ),
      quiz(
        "Hai biến cùng nhận một đối tượng và so sánh bằng === sẽ thế nào?",
        [
          "Bằng nhau nếu cùng tham chiếu đối tượng đó",
          "Luôn khác nhau vì tên biến khác",
          "Chỉ bằng nhau khi tên biến giống nhau",
          "So sánh mọi thuộc tính một cách đệ quy",
        ],
        "Với đối tượng, === kiểm tra danh tính tham chiếu chứ không so sánh sâu nội dung.",
      ),
    ],
    labIds: ["js-value", "js-number", "state-counter"],
    sourceRefs: [
      mdn(
        "MDN · Data types and structures",
        "Web/JavaScript/Guide/Data_structures",
      ),
      mdn("MDN · const", "Web/JavaScript/Reference/Statements/const"),
    ],
    referenceDays: [1, 2],
  },
  {
    id: "f-numbers",
    order: 3,
    group: "Khởi đầu",
    title: "Số, Math và chuyển kiểu",
    summary:
      "Tính toán trên dữ liệu biểu mẫu, nhận diện NaN, chọn phép làm tròn và tránh hiểu sai số dấu phẩy động.",
    outcomes: [
      "Chuyển chuỗi số bằng Number và phân biệt với parseInt/parseFloat.",
      "Kiểm tra NaN, số hữu hạn và số nguyên.",
      "Giải thích giới hạn độ chính xác và các hàm làm tròn.",
    ],
    sections: [
      {
        heading: "Number và phép tính có giới hạn",
        paragraphs: [
          "Kiểu number biểu diễn số bằng định dạng dấu phẩy động nhị phân, nên không phải mọi phân số thập phân đều được lưu chính xác. 0.1 + 0.2 có thể hiển thị thành 0.30000000000000004. Đây là hệ quả biểu diễn chứ không phải phép cộng bị ngẫu nhiên. Một số nguyên lớn vượt phạm vi an toàn cũng có thể mất khả năng phân biệt với số liền kề; Number.isSafeInteger giúp kiểm tra nhu cầu đó.",
          "Đối với giá sách tính bằng đồng nguyên trong phạm vi phù hợp, có thể giữ số tiền là số nguyên để tránh đưa phần lẻ không cần thiết vào dữ liệu. Nếu làm với đơn vị tiền có phần nhỏ, hãy thiết kế đơn vị lưu trữ và quy tắc làm tròn rõ ràng. toFixed tạo chuỗi hiển thị với số chữ số thập phân chỉ định; nó không biến kiểu number thành hệ số thập phân chính xác cho mọi bài toán tài chính.",
        ],
      },
      {
        heading: "Chuyển kiểu và kiểm tra đầu vào",
        paragraphs: [
          'Number(text) cố chuyển toàn bộ giá trị thành số; nếu chuỗi không thể biểu diễn số hợp lệ thì thường nhận NaN. Number("") là 0, nên cần quyết định riêng cách xử lý ô nhập rỗng. parseInt(text, 10) và parseFloat(text) có thể đọc tiền tố số rồi dừng ở ký tự không phù hợp. Vì vậy parseInt("12cuốn", 10) được 12 nhưng không chứng minh rằng cả trường nhập là hợp lệ.',
          "NaN có nghĩa là một kết quả number không biểu diễn được số hợp lệ trong phép tính đó. NaN không bằng chính nó khi dùng ===; dùng Number.isNaN để kiểm tra trực tiếp. Number.isFinite từ chối NaN và các giá trị vô cực mà không tự ép chuỗi thành số. Với số lượng sách, có thể yêu cầu số nguyên không âm: chuyển kiểu, kiểm tra hữu hạn, Number.isInteger và miền giá trị theo đúng thứ tự của chính sách đầu vào.",
        ],
      },
      {
        heading: "Chọn phép làm tròn theo ý nghĩa",
        paragraphs: [
          "Math.floor lấy số nguyên không lớn hơn giá trị, Math.ceil lấy số nguyên không nhỏ hơn giá trị, còn Math.trunc bỏ phần thập phân theo hướng về 0. Với số dương, floor và trunc thường giống nhau; với số âm chúng có thể khác. Math.round chọn số nguyên gần nhất và tại điểm giữa thì nghiêng về phía dương. Cần học định nghĩa thay vì ghi nhớ vài ví dụ dương rồi áp dụng cho mọi đầu vào.",
          "Math.min và Math.max chọn giới hạn; Math.abs lấy độ lớn không xét dấu. Các hàm này nhận số, không phải dữ liệu biểu mẫu đã được xác thực sẵn. Một phép tính trả NaN có thể làm nhiều kết quả sau đó trở thành NaN, vì vậy nên phát hiện lỗi tại ranh giới đầu vào. Khi thử nghiệm, so sánh cùng một giá trị với floor, ceil, trunc và round để thấy mỗi phép phục vụ một yêu cầu khác nhau.",
        ],
      },
    ],
    examples: [
      example(
        "f-numbers",
        1,
        "Toàn bộ chuỗi hay tiền tố số?",
        `console.log(Number('12'), Number('12cuốn'));
console.log(parseInt('12cuốn', 10));
console.log(Number.isNaN(Number('sách')));
console.log(Number.isFinite(Number('65000')));`,
        ["12 NaN", "12", "true", "true"],
        [
          "Number yêu cầu phép chuyển đổi phù hợp cho toàn bộ chuỗi; parseInt đọc tiền tố theo quy tắc của nó.",
          "Number.isNaN và Number.isFinite không thay thế việc kiểm tra miền số lượng.",
        ],
        "Thử chuỗi rỗng, khoảng trắng và 2.5 rồi đề xuất chính sách cho số lượng.",
      ),
      example(
        "f-numbers",
        2,
        "Làm tròn số âm và hiển thị tiền",
        `console.log(Math.floor(-1.5), Math.ceil(-1.5));
console.log(Math.trunc(-1.5), Math.round(-1.5));
console.log((0.1 + 0.2).toFixed(2));`,
        ["-2 -1", "-1 -1", "0.30"],
        [
          "floor đi về âm vô cực; trunc đi về 0 nên hai phép khác nhau với số âm này.",
          "toFixed trả chuỗi dùng để hiển thị, không sửa biểu diễn của phép cộng gốc.",
        ],
        "Đổi -1.5 thành -1.8 và đối chiếu cả bốn hàm.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Kiểm tra value === NaN.",
        why: "NaN không bằng chính nó theo phép so sánh ===.",
        fix: "Dùng Number.isNaN(value), rồi xử lý đầu vào gây ra giá trị đó.",
      },
      {
        mistake: "Dùng parseInt để xác thực toàn bộ trường nhập.",
        why: "parseInt có thể chấp nhận tiền tố trước phần chữ không hợp lệ.",
        fix: "Chọn phép chuyển đổi và kiểm tra toàn bộ nội dung theo yêu cầu nghiệp vụ.",
      },
    ],
    exercise: {
      title: "Số lượng hợp lệ để nhập kho",
      task: 'Đọc chuỗi "4", từ chối giá trị không phải số nguyên không âm, in Hợp lệ: true.',
      starter: `const quantity = '4';
const valid = Number.isInteger(quantity) && quantity >= 0;
console.log('Hợp lệ:', valid);`,
      solution: `const quantity = Number('4');
const valid = Number.isFinite(quantity) && Number.isInteger(quantity) && quantity >= 0;
console.log('Hợp lệ:', valid);`,
      expected: ["Hợp lệ: true"],
      hint: "Number.isInteger không tự chuyển chuỗi thành số.",
      explanation:
        "Chuyển kiểu rõ ràng trước, sau đó kiểm tra đặc tính và miền giá trị.",
      waitMs: 0,
    },
    checks: [
      quiz(
        'Number("12cuốn") và parseInt("12cuốn", 10) lần lượt là gì?',
        ["NaN và 12", "12 và NaN", "Cùng bằng 12", "Cùng là chuỗi"],
        "Number không chấp nhận phần chữ dư trong chuỗi này; parseInt đọc tiền tố 12.",
      ),
      quiz(
        "Math.floor(-1.5) bằng bao nhiêu?",
        ["-2", "-1", "1", "2"],
        "floor lấy số nguyên lớn nhất không vượt quá giá trị đầu vào, tức -2.",
      ),
      quiz(
        "toFixed(2) trả về kiểu gì?",
        ["string", "number luôn chính xác theo thập phân", "bigint", "boolean"],
        "toFixed tạo chuỗi biểu diễn; dùng nó cho trình bày chứ không nhầm với sửa kiểu số.",
      ),
    ],
    labIds: ["js-number", "dom-dataset", "state-sort"],
    sourceRefs: [
      mdn("MDN · Number", "Web/JavaScript/Reference/Global_Objects/Number"),
      mdn("MDN · Math", "Web/JavaScript/Reference/Global_Objects/Math"),
    ],
    referenceDays: [2, 3],
  },
  {
    id: "f-strings",
    order: 4,
    group: "Khởi đầu",
    title: "Chuỗi và template literal",
    summary:
      "Làm việc với văn bản tiếng Việt, tạo thông báo từ dữ liệu và phân biệt xử lý chuỗi với diễn giải HTML.",
    outcomes: [
      "Dùng nháy đơn, nháy kép và template literal đúng mục đích.",
      "Tìm kiếm, cắt, chuẩn hóa đầu vào và hiểu tính bất biến của chuỗi.",
      "Nhận ra giới hạn length và khác biệt giữa văn bản với HTML.",
    ],
    sections: [
      {
        heading: "Chuỗi là dữ liệu văn bản bất biến",
        paragraphs: [
          "String biểu diễn văn bản bằng một dãy đơn vị mã UTF-16. Có thể tạo chuỗi với nháy đơn, nháy kép hoặc backtick. Dấu nháy thuộc cú pháp chứ không thuộc nội dung, trừ khi được viết như ký tự bên trong. Ký tự xuống dòng trong chuỗi nháy thường được biểu diễn bằng escape như \\n. Nên giữ một quy ước nhất quán để tránh vô tình đóng chuỗi khi nội dung cũng chứa dấu nháy.",
          "Chuỗi nguyên thủy là bất biến: phương thức như trim hoặc toLowerCase trả chuỗi mới, không sửa chuỗi gốc. Khi làm sạch tên độc giả, ta cần dùng kết quả trả về chứ không chỉ gọi trim rồi bỏ đi. Có thể đọc ký tự theo chỉ số từ 0, nhưng length đếm đơn vị mã chứ không phải luôn đếm ký tự người dùng nhìn thấy. Emoji hoặc dấu kết hợp làm sự khác biệt này trở nên quan trọng.",
        ],
      },
      {
        heading: "Ghép văn bản và nội suy biểu thức",
        paragraphs: [
          "Toán tử + nối chuỗi, nhưng khi trộn số và chuỗi kết quả có thể khác phép cộng dự định. Template literal dùng backtick và cú pháp ${expression} để chèn kết quả biểu thức vào văn bản. Đây không phải một bộ máy khuôn HTML; nó tạo string thông thường. Một phiếu sách có thể viết tên sách, số lượng và tổng tiền trong cùng câu mà không phải nối nhiều đoạn nháy rời rạc.",
          "Biểu thức trong phần nội suy vẫn tuân theo quy tắc JavaScript. ${price * quantity} tính nhân trước khi đưa kết quả vào chuỗi, còn ${price} + ${quantity} chỉ là văn bản có dấu cộng ở giữa. Template literal cũng giữ xuống dòng và khoảng trắng trong nội dung, nên thụt khối mã có thể tạo khoảng trắng không mong muốn khi xuất. Hãy phân biệt cách mã trông trong editor với chuỗi mà chương trình thực sự tạo ra.",
        ],
      },
      {
        heading: "Tìm kiếm, chuẩn hóa và an toàn khi đưa lên trang",
        paragraphs: [
          "includes kiểm tra chuỗi con, startsWith và endsWith kiểm tra đầu hoặc cuối chuỗi. slice lấy một đoạn theo chỉ số; split chia chuỗi thành mảng theo dấu phân cách. Khi tìm tên sách, có thể trim đầu vào và chuyển cả tên lẫn từ khóa về cùng kiểu chữ. Cách làm ấy không tự bỏ dấu tiếng Việt và không tự giải quyết mọi khác biệt Unicode. Chính sách tìm kiếm cần được nói rõ cho người dùng.",
          "Một chuỗi có ký hiệu <b> vẫn chỉ là dữ liệu cho đến khi được đưa vào một API diễn giải HTML. Gán textContent hiển thị nguyên văn; gán innerHTML có thể tạo cây phần tử từ chuỗi và dẫn tới nguy cơ chèn nội dung không tin cậy. Chuyển sang chữ thường hoặc trim không phải biện pháp chống XSS. Khi bài toán chỉ cần hiện lời nhắn của độc giả, giữ dữ liệu là văn bản và dùng đúng DOM API.",
        ],
      },
    ],
    examples: [
      example(
        "f-strings",
        1,
        "Lời nhắn được làm sạch có chủ ý",
        `const raw = '  Mắt biếc  ';
const title = raw.trim();
console.log('Gốc:', raw.length);
console.log('Sạch:', title);
console.log(title.toLowerCase().includes('biếc'));`,
        ["Gốc: 12", "Sạch: Mắt biếc", "true"],
        [
          "trim trả chuỗi mới, vì vậy raw vẫn chứa khoảng trắng ban đầu.",
          "includes phân biệt hoa thường; ví dụ chủ động chuyển về chữ thường trước khi tìm.",
        ],
        "Bỏ biến title và xem chỉ gọi raw.trim() có làm raw ngắn đi không.",
      ),
      example(
        "f-strings",
        2,
        "Một phiếu bằng template literal",
        `const book = 'Dế Mèn';
const quantity = 2;
const price = 65000;
console.log(\`\${book} × \${quantity}: \${price * quantity}đ\`);
console.log('📚'.length, Array.from('📚').length);`,
        ["Dế Mèn × 2: 130000đ", "2 1"],
        [
          "Biểu thức nhân nằm trong phần nội suy, nên kết quả số được tính trước khi ghép chuỗi.",
          "Array.from duyệt theo code point trong ví dụ emoji này, nhưng không đảm bảo đếm mọi cụm ký tự thị giác.",
        ],
        "Đổi emoji thành một chữ có dấu kết hợp và thảo luận vì sao “ký tự” có nhiều cách đếm.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Gọi trim() rồi tiếp tục dùng chuỗi gốc như đã được sửa.",
        why: "Chuỗi bất biến; trim trả một chuỗi mới.",
        fix: "Gán kết quả vào biến hoặc dùng trực tiếp kết quả trả về.",
      },
      {
        mistake: "Cho rằng template literal tự làm nội dung HTML an toàn.",
        why: "Nội suy chỉ tạo string; nguy cơ phụ thuộc API nhận chuỗi đó.",
        fix: "Dùng textContent cho văn bản không tin cậy; không nối dữ liệu người dùng vào HTML tùy ý.",
      },
    ],
    exercise: {
      title: "Chuẩn hóa tên độc giả",
      task: "Từ chuỗi có khoảng trắng, in Chào Linh! bằng template literal và trim.",
      starter: `const reader = '  Linh  ';
reader.trim();
console.log(\`Chào \${reader}!\`);`,
      solution: `const reader = '  Linh  '.trim();
console.log(\`Chào \${reader}!\`);`,
      expected: ["Chào Linh!"],
      hint: "Sử dụng giá trị mà trim trả về.",
      explanation:
        "Làm sạch dữ liệu trước khi ghép thông báo; không giả định phương thức sửa chuỗi tại chỗ.",
      waitMs: 0,
    },
    checks: [
      quiz(
        'Sau const s = " An "; s.trim(); biến s là gì?',
        [
          'Vẫn là " An "',
          'Luôn là "An"',
          "Là undefined",
          "Gây lỗi vì trim chỉ dùng cho mảng",
        ],
        "trim tạo chuỗi mới; không có phép gán lại nên s giữ nguyên giá trị.",
      ),
      quiz(
        "Cú pháp nội suy trong template literal là gì?",
        [
          "${expression} bên trong backtick",
          "{{expression}} trong mọi chuỗi",
          "$(expression) trong nháy đơn",
          "<expression> trong nháy kép",
        ],
        "Backtick cho phép ${...}; các dấu nháy thường không thực hiện nội suy này.",
      ),
      quiz(
        'Vì sao "📚".length bằng 2?',
        [
          "length đếm đơn vị mã UTF-16",
          "Chuỗi chứa hai cuốn sách",
          "JavaScript luôn nhân đôi mọi ký tự",
          "length tự cộng ký tự kết thúc chuỗi",
        ],
        "Emoji này dùng hai đơn vị mã UTF-16, dù trông như một ký tự.",
      ),
    ],
    labIds: ["dom-text", "event-input", "state-filter"],
    sourceRefs: [
      mdn("MDN · String", "Web/JavaScript/Reference/Global_Objects/String"),
      mdn(
        "MDN · Template literals",
        "Web/JavaScript/Reference/Template_literals",
      ),
    ],
    referenceDays: [2],
  },
  {
    id: "f-operators",
    order: 5,
    group: "Khởi đầu",
    title: "Boolean và các toán tử",
    summary:
      "Đọc điều kiện từ giá trị thực, hiểu short-circuit và chọn ?? thay vì || khi số 0 hoặc chuỗi rỗng là dữ liệu hợp lệ.",
    outcomes: [
      "Phân biệt truthy/falsy với giá trị boolean.",
      "Sử dụng so sánh nghiêm ngặt và phép logic đúng ý định.",
      "Dùng ??, ?: và ngoặc để biểu đạt chính sách rõ ràng.",
    ],
    sections: [
      {
        heading: "Boolean và cách giá trị được dùng làm điều kiện",
        paragraphs: [
          "Boolean chỉ có true và false, nhưng điều kiện if hoặc các toán tử logic có thể nhận giá trị thuộc nhiều kiểu. JavaScript chuyển giá trị sang cách hiểu truthy hoặc falsy khi cần quyết định nhánh. Các giá trị falsy thông dụng gồm false, 0, chuỗi rỗng, null, undefined và NaN; BigInt 0n cũng falsy. Ngược lại, mảng rỗng và đối tượng rỗng vẫn truthy dù chúng không chứa dữ liệu hữu ích cho nghiệp vụ.",
          'Ở Nhà sách, số lượng 0 là dữ liệu hợp lệ để biểu đạt giỏ trống, không nhất thiết là đầu vào bị thiếu. Chuỗi "false" là chuỗi không rỗng nên truthy, dù trông giống tên một boolean. Hãy đặt tên biến diễn đạt ý nghĩa như isAvailable, rồi tính nó từ quy tắc rõ ràng. Không lấy khả năng chuyển sang boolean làm bằng chứng dữ liệu đã đúng định dạng hoặc đúng miền giá trị.',
        ],
      },
      {
        heading: "So sánh và phép logic trả về điều gì?",
        paragraphs: [
          '=== so sánh mà không thực hiện ép kiểu như ==; vì vậy 3 và "3" khác nhau theo ===. Trong mã xử lý biểu mẫu, thường nên chuyển kiểu ở ranh giới rồi so sánh nghiêm ngặt, thay vì trông chờ toán tử đoán ý định. Với đối tượng, === kiểm tra danh tính tham chiếu, không so sánh từng thuộc tính. Các phép lớn hơn, nhỏ hơn có quy tắc chuyển đổi riêng; không nên suy rộng mọi quy tắc từ === sang chúng.',
          "&& và || hoạt động ngắn mạch: chúng có thể không đánh giá toán hạng bên phải và trả lại một trong các giá trị toán hạng, không bắt buộc trả boolean. A && B đánh giá B khi A truthy; A || B đánh giá B khi A falsy. Toán tử ! chuyển cách hiểu truthy/falsy thành boolean đảo. Điều này hữu ích nhưng dễ làm lời gọi hàm bị bỏ qua nếu đọc các phép logic như phép toán số thông thường.",
        ],
      },
      {
        heading: "Giá trị mặc định và độ ưu tiên",
        paragraphs: [
          "Toán tử ?? chỉ dùng phía phải khi phía trái là null hoặc undefined. Nó phù hợp khi 0, false hoặc chuỗi rỗng vẫn cần được giữ. Toán tử điều kiện condition ? a : b chọn một trong hai biểu thức theo điều kiện; phù hợp lựa chọn ngắn như nhãn còn hàng hoặc hết hàng. Khi có nhiều nhánh hoặc nhiều tác động phụ, cấu trúc if thường dễ đọc và kiểm tra hơn một chuỗi toán tử điều kiện lồng nhau.",
          "Độ ưu tiên quyết định cách nhóm biểu thức, còn ngắn mạch ảnh hưởng phần nào được thực thi. Dùng ngoặc khi quy tắc kết hợp chưa rõ, đặc biệt khi phối hợp phép so sánh và logic. JavaScript không cho trộn trực tiếp ?? với && hoặc || mà thiếu ngoặc phân nhóm. Cũng cần phân biệt = dùng để gán với === dùng để so sánh; một phép gán trong điều kiện có thể chạy hợp lệ nhưng làm sai trạng thái.",
        ],
      },
    ],
    examples: [
      example(
        "f-operators",
        1,
        "Số không có phải dữ liệu thiếu?",
        `const quantity = 0;
console.log('Dùng ||:', quantity || 1);
console.log('Dùng ??:', quantity ?? 1);
console.log(Boolean('false'), Boolean([]), Boolean(''));`,
        ["Dùng ||: 1", "Dùng ??: 0", "true true false"],
        [
          "|| thay thế mọi giá trị falsy; ?? chỉ thay null hoặc undefined.",
          "Chuỗi có chữ false và mảng rỗng không phải boolean false.",
        ],
        "Thử quantity = null và quantity = 3 để so sánh hai chính sách.",
      ),
      example(
        "f-operators",
        2,
        "Ngắn mạch có thể bỏ qua lời gọi",
        `function reserve() {
  console.log('Đã gọi reserve');
  return 'phiếu-17';
}
const available = true;
const ticket = available && reserve();
console.log(ticket, 3 === '3');`,
        ["Đã gọi reserve", "phiếu-17 false"],
        [
          "Vì available truthy, reserve được gọi và giá trị chuỗi được trả qua &&.",
          "So sánh nghiêm ngặt không đổi chuỗi thành số.",
        ],
        "Đổi available thành false và dự đoán dòng log nào biến mất.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng value || fallback dù 0 phải được giữ.",
        why: "0 là falsy nên bị thay thế.",
        fix: "Nếu chỉ thiếu null/undefined mới dùng mặc định, chọn value ?? fallback.",
      },
      {
        mistake: "Cho rằng && và || luôn trả true hoặc false.",
        why: "Hai toán tử có thể trả nguyên giá trị như chuỗi, số hoặc đối tượng.",
        fix: "Dùng Boolean(...) khi giao tiếp thật sự cần kiểu boolean.",
      },
    ],
    exercise: {
      title: "Giữ mức giảm giá bằng không",
      task: "Lấy discount từ dữ liệu, giữ giá trị 0 và chỉ mặc định 10 khi null hoặc undefined.",
      starter: `const discount = 0;
const actual = discount || 10;
console.log('Giảm:', actual);`,
      solution: `const discount = 0;
const actual = discount ?? 10;
console.log('Giảm:', actual);`,
      expected: ["Giảm: 0"],
      hint: "Không đánh đồng số 0 với một giá trị chưa được cung cấp.",
      explanation:
        "?? thể hiện chính sách thiếu dữ liệu chính xác hơn || trong trường hợp này.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "Giá trị nào sau đây là truthy?",
        ["[]", "0", '""', "null"],
        "Mọi mảng đều là đối tượng truthy; muốn biết mảng trống cần kiểm tra length.",
      ),
      quiz(
        "0 ?? 5 trả giá trị nào?",
        ["0", "5", "true", "undefined"],
        "?? chỉ thay giá trị null hoặc undefined, không thay số 0.",
      ),
      quiz(
        "false && someFunction() có gọi hàm không?",
        [
          "Không, do ngắn mạch",
          "Luôn gọi đúng một lần",
          "Gọi nhưng bỏ kết quả",
          "Chỉ gọi khi tên hàm ngắn",
        ],
        "Phía trái falsy đủ quyết định kết quả &&, nên không cần đánh giá phía phải.",
      ),
    ],
    labIds: ["js-condition", "state-counter", "dom-attribute"],
    sourceRefs: [
      mdn(
        "MDN · Expressions and operators",
        "Web/JavaScript/Guide/Expressions_and_operators",
      ),
      mdn(
        "MDN · Nullish coalescing",
        "Web/JavaScript/Reference/Operators/Nullish_coalescing",
      ),
    ],
    referenceDays: [3],
  },
  {
    id: "f-date",
    order: 6,
    group: "Khởi đầu",
    title: "Ngày giờ, thời điểm và khoảng thời gian",
    summary:
      "Tách một thời điểm tuyệt đối khỏi cách hiển thị theo múi giờ; tạo ví dụ ngày giờ ổn định bằng ISO và các phương thức UTC.",
    outcomes: [
      "Giải thích Date chứa thời điểm và đơn vị millisecond.",
      "Phân biệt phương thức local với UTC.",
      "Tính khoảng thời gian và xử lý chuỗi ngày không hợp lệ.",
    ],
    sections: [
      {
        heading: "Date biểu diễn một thời điểm",
        paragraphs: [
          "Một đối tượng Date thông thường chứa giá trị thời gian là số millisecond tính từ mốc Unix theo UTC. Nó không lưu sẵn tên múi giờ Asia/Ho_Chi_Minh cùng mọi thông tin lịch của ứng dụng. Cùng một thời điểm có thể được hiển thị thành giờ địa phương khác nhau. Nhà sách ghi nhận lúc đặt đơn cần lưu thời điểm rõ ràng; lịch ngày mở hội sách lại có thể là bài toán ngày theo địa phương, không nên trộn hai ý nghĩa.",
          "Tạo ví dụ bằng chuỗi ISO có hậu tố Z, chẳng hạn 2026-12-10T08:00:00Z, giúp xác định rõ UTC và tránh phụ thuộc máy chạy. Khi dùng constructor nhiều đối số theo thời gian local, chỉ số tháng bắt đầu từ 0: tháng 0 là tháng Một. Date.UTC cũng dùng quy ước tháng từ 0 và trả timestamp. Không ghi nhớ định dạng chuỗi theo cảm tính vì cách phân tích các chuỗi không chuẩn có thể không phù hợp để trao đổi dữ liệu.",
        ],
      },
      {
        heading: "Đọc và hiển thị theo hệ quy chiếu",
        paragraphs: [
          "getFullYear, getMonth hoặc getHours đọc thành phần theo múi giờ địa phương của môi trường; getUTCFullYear, getUTCMonth và getUTCHours đọc theo UTC. toISOString tạo chuỗi UTC với Z, hữu ích cho dữ liệu trao đổi và kết quả kiểm tra ổn định. Cần cộng 1 khi trình bày tháng lấy từ getMonth hoặc getUTCMonth. Trộn một thành phần local với thành phần UTC trong cùng nhãn thường tạo ngày giờ khó giải thích.",
          "Để hiển thị cho người dùng, Intl.DateTimeFormat có thể nhận locale và timeZone rõ ràng; không nên tự cộng bảy giờ vào mọi timestamp rồi gọi đó là đổi múi giờ tổng quát. Nhiều vùng có quy tắc giờ mùa hè, còn múi giờ cũng khác offset cố định. Trong bài thực hành có expected ổn định, dùng ISO hoặc getter UTC thay cho chuỗi định dạng phụ thuộc locale, hệ điều hành và tùy chọn trình duyệt.",
        ],
      },
      {
        heading: "Khoảng thời gian và tính hợp lệ",
        paragraphs: [
          "Trừ hai Date hoặc hai timestamp cho số millisecond chênh lệch. Chia 1000 ra giây, chia tiếp 60 ra phút khi đơn vị nghiệp vụ yêu cầu. Một ngày tuyệt đối 24 giờ có thể được biểu diễn bằng 86400000 millisecond, nhưng một ngày lịch tại mọi địa phương không phải luôn dài đúng 24 giờ. Cộng tháng bằng cách cộng một số ngày cố định cũng không đúng vì độ dài các tháng khác nhau.",
          "Date có thể rơi vào trạng thái Invalid Date. getTime khi đó cho NaN; kiểm tra bằng Number.isNaN trước khi định dạng hoặc tính tiếp. Nhiều setter của Date thay đổi chính đối tượng, nên sao chép bằng new Date(old.getTime()) nếu cần giữ bản gốc. Khi thiết kế biểu mẫu, nói rõ người dùng đang nhập ngày, giờ địa phương hay thời điểm UTC; việc kiểm tra cú pháp chuỗi không tự thay thế kiểm tra ý nghĩa đó.",
        ],
      },
    ],
    examples: [
      example(
        "f-date",
        1,
        "Thời điểm có hệ quy chiếu rõ ràng",
        `const orderTime = new Date('2026-12-10T08:15:00Z');
console.log(orderTime.toISOString());
console.log(orderTime.getUTCFullYear(), orderTime.getUTCMonth() + 1);
console.log(orderTime.getUTCHours(), orderTime.getUTCMinutes());`,
        ["2026-12-10T08:15:00.000Z", "2026 12", "8 15"],
        [
          "Z xác định thời điểm trong UTC; getter UTC không phụ thuộc múi giờ máy chạy.",
          "Tháng trả từ getter bắt đầu ở 0 nên cộng 1 khi trình bày.",
        ],
        "Đổi phút thành 45; giữ Z và quan sát phần nào thay đổi.",
      ),
      example(
        "f-date",
        2,
        "Tính thời gian chuẩn bị đơn",
        `const start = new Date('2026-12-10T08:00:00Z');
const end = new Date('2026-12-10T08:45:00Z');
const minutes = (end.getTime() - start.getTime()) / 60000;
console.log('Phút:', minutes);
console.log(Number.isNaN(new Date('not-a-date').getTime()));`,
        ["Phút: 45", "true"],
        [
          "getTime lấy số millisecond; chia 60000 để đổi sang phút.",
          "Ngày không hợp lệ được phát hiện trước khi đem tính hoặc gọi định dạng.",
        ],
        "Đổi end thành thời điểm của ngày hôm sau và tính chênh lệch theo giờ.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Cho rằng getMonth trả tháng từ 1 đến 12.",
        why: "Getter tháng dùng chỉ số 0 đến 11.",
        fix: "Cộng 1 khi hiển thị và trừ 1 đúng chỗ khi dùng API yêu cầu chỉ số tháng.",
      },
      {
        mistake:
          "Dùng chuỗi ngày mơ hồ rồi kết luận mọi máy sẽ hiểu giống nhau.",
        why: "Chuỗi không chuẩn và cách diễn giải local dễ gây khác biệt.",
        fix: "Trao đổi thời điểm bằng ISO rõ offset hoặc Z; phân biệt riêng dữ liệu ngày lịch.",
      },
    ],
    exercise: {
      title: "Đo số phút giữa hai mốc",
      task: "In Thời gian: 30 từ hai thời điểm ISO cố định.",
      starter: `const start = new Date('2026-12-10T09:00:00Z');
const end = new Date('2026-12-10T09:30:00Z');
console.log('Thời gian:', (end - start) / 1000);`,
      solution: `const start = new Date('2026-12-10T09:00:00Z');
const end = new Date('2026-12-10T09:30:00Z');
console.log('Thời gian:', (end - start) / 60000);`,
      expected: ["Thời gian: 30"],
      hint: "Chênh lệch đang tính bằng millisecond; cần chia theo đơn vị phút.",
      explanation:
        "Phép tính đúng về số học vẫn có thể sai đơn vị. Tên biến và nhãn kết quả cần chỉ rõ phút hoặc giây.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "getUTCMonth() của tháng Mười Hai trả bao nhiêu?",
        ["11", "12", "0", "13"],
        "API tháng của Date dùng chỉ số bắt đầu từ 0.",
      ),
      quiz(
        "Để kiểm tra một Date không hợp lệ, cách nào phù hợp?",
        [
          "Number.isNaN(date.getTime())",
          'date === "Invalid Date"',
          'typeof date === "invalid"',
          "date.getMonth() === 12",
        ],
        "getTime của Invalid Date trả NaN, cần kiểm tra bằng Number.isNaN.",
      ),
      quiz(
        "Hậu tố Z trong chuỗi ISO ở ví dụ biểu đạt gì?",
        [
          "UTC",
          "Múi giờ địa phương bất kỳ",
          "Luôn là giờ Việt Nam",
          "Định dạng tiền tệ",
        ],
        "Z xác định UTC, giúp thời điểm không phụ thuộc múi giờ môi trường khi phân tích chuỗi.",
      ),
    ],
    labIds: ["async-timer", "event-counter"],
    sourceRefs: [
      mdn("MDN · Date", "Web/JavaScript/Reference/Global_Objects/Date"),
      mdn(
        "MDN · Date.toISOString",
        "Web/JavaScript/Reference/Global_Objects/Date/toISOString",
      ),
    ],
    referenceDays: [3],
  },
  {
    id: "f-conditionals",
    order: 7,
    group: "Luồng điều khiển",
    title: "Điều kiện và lựa chọn nhánh",
    summary:
      "Chuyển một chính sách nghiệp vụ thành các nhánh không chồng lấn, kiểm thử cả ranh giới và giữ trạng thái giao diện nhất quán.",
    outcomes: [
      "Viết if/else if/else theo điều kiện loại trừ nhau.",
      "Chọn switch hoặc toán tử điều kiện khi phù hợp.",
      "Thiết kế dữ liệu thử ở đúng các ranh giới nghiệp vụ.",
    ],
    sections: [
      {
        heading: "Từ quy tắc bằng lời đến điều kiện",
        paragraphs: [
          "Một điều kiện quyết định chương trình thực hiện nhánh nào. if kiểm tra cách hiểu truthy của biểu thức; else cung cấp nhánh thay thế khi điều kiện sai. Nhà sách có quy tắc đơn giản: số lượng tồn kho bằng 0 thì khóa mua, từ 1 đến 3 thì báo sắp hết, trên 3 thì báo còn hàng. Trước khi viết mã, cần xác định các miền giá trị có phủ hết đầu vào hợp lệ và có chồng lấn hay không.",
          "Chuỗi if – else if – else chọn nhánh đúng đầu tiên rồi bỏ qua những nhánh sau. Nếu kiểm tra stock > 0 trước stock <= 3, mọi số dương đã vào nhánh đầu nên cảnh báo sắp hết không còn được xét đúng ý định. Trái lại, nhiều if tách rời có thể cùng chạy. Phải chọn cấu trúc theo nhu cầu một lựa chọn duy nhất hay nhiều hành động độc lập, không chỉ theo cách căn dòng cho đẹp.",
        ],
      },
      {
        heading: "Các cách biểu đạt lựa chọn",
        paragraphs: [
          "Toán tử điều kiện condition ? valueA : valueB trả về một giá trị nên phù hợp tạo một nhãn ngắn. if là câu lệnh điều khiển nhiều công việc trong khối; nó không trực tiếp là một biểu thức dùng ở mọi vị trí gán. switch so sánh một biểu thức với các case bằng cách tương tự so sánh nghiêm ngặt. Nó hữu ích khi ánh xạ một tập mã phương thức nhận hàng sang các nhánh rời rạc.",
          "Trong switch, break thường kết thúc xử lý của switch; thiếu break có thể tiếp tục chạy các case phía dưới, gọi là fall-through. Có tình huống cố ý gộp case, nhưng nên làm ý định đó rõ ràng. default xử lý trường hợp không khớp, không nhất thiết phải coi mọi đầu vào lạ là hợp lệ. Với điều kiện phức tạp, ưu tiên các biến boolean có tên tốt và các nhánh ngắn thay vì lồng nhiều toán tử ? : khó đọc.",
        ],
      },
      {
        heading: "Ranh giới, dữ liệu lỗi và giao diện",
        paragraphs: [
          "Kiểm tra nhánh cần dữ liệu ở dưới, đúng và trên ranh giới. Với miễn phí giao hàng từ 200000đ trở lên, phải thử 199999, 200000 và 200001 để phát hiện nhầm > thành >=. Cũng cần thử đầu vào không hợp lệ như NaN hoặc số âm trước khi áp dụng quy tắc nghiệp vụ. Phép so sánh có thể trả false cho một dữ liệu lỗi mà không tự phát thông báo, nên đừng để nhánh else vô tình chấp nhận trường hợp đó.",
          "Khi điều kiện điều khiển DOM, mọi phần thể hiện liên quan cần cùng phản ánh kết quả: chữ thông báo, disabled của nút và thuộc tính tiếp cận không nên mâu thuẫn. Một cách gọn là tính trạng thái trước rồi render các phần từ trạng thái ấy. Hãy kiểm thử sự chuyển đổi cả hai chiều, như còn hàng sang hết hàng rồi có hàng trở lại; chỉ thử trạng thái ban đầu có thể bỏ sót nhánh phục hồi giao diện.",
        ],
      },
    ],
    examples: [
      example(
        "f-conditionals",
        1,
        "Ba miền tồn kho",
        `function stockLabel(stock) {
  if (!Number.isInteger(stock) || stock < 0) return 'Dữ liệu lỗi';
  if (stock === 0) return 'Tạm hết';
  if (stock <= 3) return 'Sắp hết';
  return 'Còn sách';
}
console.log(stockLabel(0), stockLabel(3), stockLabel(4));
console.log(stockLabel(-1));`,
        ["Tạm hết Sắp hết Còn sách", "Dữ liệu lỗi"],
        [
          "Đầu vào không hợp lệ được tách trước, rồi các nhánh xử lý miền hợp lệ.",
          "return kết thúc hàm nên không cần nhiều else lồng nhau.",
        ],
        "Thử các giá trị 1, 2 và 3.5 và giải thích nhánh được chọn.",
      ),
      example(
        "f-conditionals",
        2,
        "Mã hình thức nhận sách",
        `function deliveryLabel(method) {
  switch (method) {
    case 'pickup': return 'Nhận tại cửa hàng';
    case 'ship': return 'Giao tận nơi';
    default: return 'Phương thức không hợp lệ';
  }
}
console.log(deliveryLabel('ship'));
console.log(deliveryLabel('unknown'));`,
        ["Giao tận nơi", "Phương thức không hợp lệ"],
        [
          "Mỗi nhánh return kết thúc hàm nên không cần break sau return.",
          "default tạo phản hồi rõ cho mã không được hỗ trợ.",
        ],
        "Thêm case express với một nhãn riêng mà không thay các nhánh còn lại.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng nhiều if độc lập khi chỉ được chọn một mức.",
        why: "Nhiều điều kiện có thể cùng đúng và ghi đè kết quả của nhau.",
        fix: "Dùng chuỗi nhánh loại trừ hoặc return sớm theo miền đã xác định.",
      },
      {
        mistake: "Chỉ thử một giá trị nằm giữa khoảng.",
        why: "Không phát hiện được sai lệch ở dấu >, >=, < hoặc <=.",
        fix: "Viết dữ liệu thử đúng ranh giới và hai bên ranh giới.",
      },
    ],
    exercise: {
      title: "Miễn phí đúng tại mốc quy định",
      task: "Đơn từ 200000đ được miễn phí. In 25000 0 khi lần lượt tính phí cho 199999 và 200000.",
      starter: `function shipping(total) {
  return total > 200000 ? 0 : 25000;
}
console.log(shipping(199999), shipping(200000));`,
      solution: `function shipping(total) {
  return total >= 200000 ? 0 : 25000;
}
console.log(shipping(199999), shipping(200000));`,
      expected: ["25000 0"],
      hint: "Từ mốc trở lên bao gồm cả chính mốc đó.",
      explanation:
        "Thử đúng 200000 giúp phát hiện dấu so sánh sai mà một đơn lớn hơn mốc không phát hiện được.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "Trong chuỗi if/else if/else, nếu nhiều điều kiện đúng thì sao?",
        [
          "Nhánh đúng đầu tiên được chọn",
          "Mọi nhánh đúng đều chạy",
          "Luôn chạy else cuối cùng",
          "Chương trình tự ném lỗi",
        ],
        "Chuỗi nhánh dừng tại lựa chọn đầu tiên thỏa điều kiện.",
      ),
      quiz(
        "Với switch, thiếu break có thể dẫn đến điều gì?",
        [
          "Tiếp tục chạy phần case phía sau",
          "Tự lặp lại từ case đầu vô hạn",
          "Mọi biến thành const",
          "Không bao giờ ảnh hưởng kết quả",
        ],
        "Fall-through có thể là chủ ý hoặc lỗi; cần đọc rõ luồng điều khiển.",
      ),
      quiz(
        "Bộ dữ liệu nào kiểm tra tốt mốc total >= 200000?",
        [
          "199999, 200000, 200001",
          "Chỉ 300000",
          "Chỉ 0",
          "Chỉ 250000 và 500000",
        ],
        "Ba điểm kiểm tra cả hai phía và đúng tại ranh giới.",
      ),
    ],
    labIds: ["js-condition", "form-validation", "state-counter"],
    sourceRefs: [
      mdn(
        "MDN · Control flow and error handling",
        "Web/JavaScript/Guide/Control_flow_and_error_handling",
      ),
      mdn("MDN · switch", "Web/JavaScript/Reference/Statements/switch"),
    ],
    referenceDays: [4],
  },
  {
    id: "f-arrays",
    order: 8,
    group: "Dữ liệu & hàm",
    title: "Mảng và thao tác trên danh sách",
    summary:
      "Biểu diễn danh sách có thứ tự, chọn thao tác thêm/xóa/tìm phù hợp và tránh thay đổi dữ liệu gốc ngoài ý muốn.",
    outcomes: [
      "Truy cập phần tử và sử dụng length đúng ranh giới.",
      "Phân biệt thao tác sửa mảng với thao tác trả mảng mới.",
      "Tìm phần tử theo giá trị hoặc điều kiện và xử lý trường hợp không tìm thấy.",
    ],
    sections: [
      {
        heading: "Danh sách có thứ tự và chỉ số bắt đầu từ không",
        paragraphs: [
          'Array biểu diễn danh sách có thứ tự. Kệ sách ["Dế Mèn", "Mắt biếc"] có phần tử đầu ở chỉ số 0 và phần tử cuối ở chỉ số length - 1. Đọc một chỉ số chưa tồn tại thường nhận undefined, không có nghĩa chương trình đã kiểm tra và chấp nhận vị trí đó. length không phải tên chỉ số cuối, nên vòng lặp đi tới i <= array.length có thể xử lý dư một lượt.',
          "Một mảng có thể chứa nhiều kiểu giá trị, nhưng dữ liệu ứng dụng dễ xử lý hơn khi các mục có cấu trúc nhất quán. Danh sách sách thường là mảng đối tượng với title, price và id, thay vì các mảng con khó nhớ vị trí. Mảng là đối tượng có các quy tắc đặc biệt; Array.isArray dùng để nhận diện nó. Việc so sánh hai mảng bằng === kiểm tra tham chiếu, không kiểm tra hai danh sách có cùng nội dung.",
        ],
      },
      {
        heading: "Thao tác có làm thay đổi mảng không?",
        paragraphs: [
          "push thêm cuối mảng, pop lấy và xóa phần tử cuối; unshift và shift làm việc ở đầu mảng. Các phương thức này sửa mảng hiện có và có giá trị trả về khác nhau: push trả độ dài mới, pop trả phần tử bị lấy ra. Vì vậy const next = books.push(book) không tạo một mảng sách mới. const trên tên mảng không ngăn các thao tác sửa nội dung như push hoặc gán một phần tử.",
          "slice lấy một đoạn và tạo mảng mới mà không sửa mảng nguồn. splice có thể xóa hoặc chèn tại vị trí chỉ định và sửa trực tiếp mảng nguồn. Bản sao bằng slice hoặc spread là bản sao nông: các phần tử đối tượng bên trong vẫn có thể dùng chung tham chiếu. Hãy đọc hợp đồng của phương thức trước khi dùng trong render hoặc state; một thao tác sửa nguồn có thể khiến lần lọc, sắp xếp hoặc khôi phục sau đó cho kết quả bất ngờ.",
        ],
      },
      {
        heading: "Tìm kiếm và xử lý kết quả vắng mặt",
        paragraphs: [
          "includes phù hợp câu hỏi có chứa một giá trị hay không. indexOf trả vị trí đầu tiên hoặc -1 nếu không tìm thấy. find dùng hàm điều kiện để lấy phần tử đầu tiên phù hợp; findIndex lấy vị trí của nó. Chúng không có cùng kiểu trả về, nên cần chọn theo công việc tiếp theo: muốn đọc giá của một cuốn sách thì find hợp lý, muốn xóa theo vị trí thì có thể cần findIndex.",
          "Nếu find không thấy, kết quả là undefined; đọc tiếp found.price sẽ gây lỗi. Nếu indexOf trả -1 mà bị đưa thẳng vào splice(-1, 1), phần tử cuối có thể bị xóa nhầm. Kiểm tra trường hợp không thấy trước khi hành động. Các phương thức map, filter và reduce sẽ được học sâu ở bài hàm bậc cao; ở đây cần nắm dữ liệu nguồn, giá trị trả về và tác động phụ để giữ danh sách đáng tin cậy.",
        ],
      },
    ],
    examples: [
      example(
        "f-arrays",
        1,
        "slice giữ nguồn, splice sửa nguồn",
        `const books = ['Dế Mèn', 'Mắt biếc', 'Nhà giả kim'];
const firstTwo = books.slice(0, 2);
const removed = books.splice(1, 1);
console.log(JSON.stringify(firstTwo));
console.log(JSON.stringify(removed));
console.log(JSON.stringify(books));`,
        ['["Dế Mèn","Mắt biếc"]', '["Mắt biếc"]', '["Dế Mèn","Nhà giả kim"]'],
        [
          "slice có mốc kết thúc không được lấy vào kết quả; nó không xóa hai phần tử nguồn.",
          "splice xóa một mục tại vị trí 1 và trả mảng các mục bị xóa.",
        ],
        'Đổi splice thành splice(1, 0, "Sách mới") và dự đoán cả mảng nguồn lẫn removed.',
      ),
      example(
        "f-arrays",
        2,
        "Không tìm thấy cũng là kết quả cần xử lý",
        `const books = [{ id: 1, title: 'Dế Mèn' }, { id: 2, title: 'Mắt biếc' }];
const found = books.find(book => book.id === 2);
const missing = books.find(book => book.id === 9);
console.log(found.title);
console.log(missing === undefined);
console.log(books.findIndex(book => book.id === 9));`,
        ["Mắt biếc", "true", "-1"],
        [
          "find trả đối tượng phù hợp, còn findIndex trả chỉ số hoặc -1.",
          "Không đọc thuộc tính của missing trước khi xác nhận nó tồn tại.",
        ],
        "Thử ID 1 và ID 3; viết nhãn dự phòng cho ID không tồn tại.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Đọc books[books.length] để lấy phần tử cuối.",
        why: "Chỉ số cuối của mảng có n phần tử là n - 1.",
        fix: "Dùng books[books.length - 1] hoặc at(-1) khi môi trường hỗ trợ.",
      },
      {
        mistake: "Xóa bằng splice(indexOf(value), 1) mà không kiểm tra.",
        why: "Nếu không tìm thấy, chỉ số -1 làm splice tính từ cuối mảng.",
        fix: "Chỉ splice khi chỉ số tìm được >= 0.",
      },
    ],
    exercise: {
      title: "Không xóa nhầm cuốn cuối",
      task: "Tên cần xóa không có trong danh sách. Giữ nguyên hai sách và in mảng JSON.",
      starter: `const books = ['Dế Mèn', 'Mắt biếc'];
const index = books.indexOf('Sách không có');
books.splice(index, 1);
console.log(JSON.stringify(books));`,
      solution: `const books = ['Dế Mèn', 'Mắt biếc'];
const index = books.indexOf('Sách không có');
if (index >= 0) books.splice(index, 1);
console.log(JSON.stringify(books));`,
      expected: ['["Dế Mèn","Mắt biếc"]'],
      hint: "-1 là tín hiệu không tìm thấy, không phải chỉ số được phép dùng ngay để xóa.",
      explanation:
        "Nhánh kiểm tra bảo vệ dữ liệu nguồn trước một thao tác sửa mảng.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "push trả về gì?",
        [
          "Độ dài mới của mảng",
          "Một bản sao mảng mới",
          "Phần tử đầu bị xóa",
          "Luôn là undefined",
        ],
        "push sửa mảng và trả độ dài sau khi thêm.",
      ),
      quiz(
        "Phương thức nào lấy đoạn mà không sửa mảng nguồn?",
        ["slice", "splice", "pop", "shift"],
        "slice tạo mảng đoạn mới; các phương thức còn lại có thể sửa nguồn.",
      ),
      quiz(
        "find không thấy phần tử sẽ trả gì?",
        ["undefined", "-1", "null trong mọi trường hợp", "Mảng rỗng"],
        "find trả phần tử hoặc undefined; findIndex mới dùng -1 cho trường hợp không thấy.",
      ),
    ],
    labIds: ["js-array", "state-filter", "nodes-fragment"],
    sourceRefs: [
      mdn("MDN · Array", "Web/JavaScript/Reference/Global_Objects/Array"),
      mdn(
        "MDN · Array.find",
        "Web/JavaScript/Reference/Global_Objects/Array/find",
      ),
    ],
    referenceDays: [5],
  },
  {
    id: "f-loops",
    order: 9,
    group: "Luồng điều khiển",
    title: "Vòng lặp và điều kiện kết thúc",
    summary:
      "Chọn vòng lặp theo nguồn dữ liệu, kiểm tra tiến triển của biến điều khiển và dùng break/continue mà không làm sai luồng xử lý.",
    outcomes: [
      "Viết for, while và for...of với mục đích rõ ràng.",
      "Phân biệt duyệt giá trị bằng for...of với duyệt khóa bằng for...in.",
      "Chứng minh vòng lặp tiến tới điều kiện dừng và kiểm tra lỗi lệch một đơn vị.",
    ],
    sections: [
      {
        heading: "Ba câu hỏi trước khi lặp",
        paragraphs: [
          "Một vòng lặp cần trả lời: bắt đầu ở đâu, còn tiếp tục khi nào và điều gì thay đổi sau mỗi lượt. for gom khởi tạo, điều kiện và cập nhật vào một cấu trúc; phù hợp khi cần chỉ số hay một số lượt xác định. Với mảng n phần tử, chỉ số thường chạy từ 0 trong khi i < n. Dấu <= dễ tạo thêm một lượt vượt ra ngoài dữ liệu, dù không phải lúc nào cũng gây lỗi ngay.",
          "while kiểm tra điều kiện trước thân vòng; nếu điều kiện đã sai thì thân không chạy. do...while chạy thân trước rồi mới kiểm tra, nên có ít nhất một lượt. Chọn cấu trúc theo ý nghĩa bài toán chứ không chỉ đổi cú pháp giữa các dạng. Với việc thử tìm cuốn sách tiếp theo, cần đảm bảo mỗi lượt thực sự đổi chỉ số hoặc trạng thái liên quan; một điều kiện đúng mãi sẽ làm vòng lặp không kết thúc.",
        ],
      },
      {
        heading: "Duyệt giá trị không giống duyệt khóa",
        paragraphs: [
          "for...of duyệt các giá trị do một iterable cung cấp, nên thường phù hợp để đọc từng sách trong mảng. for...in duyệt các khóa thuộc tính chuỗi enumerable, có thể bao gồm khóa kế thừa; nó không phải cách thay thế tương đương để duyệt mọi giá trị mảng. Khi chỉ cần giá trị, for...of làm ý định rõ hơn và tránh phải nhớ chuyển từ khóa sang phần tử. Khi cần cả chỉ số và giá trị có thể dùng entries().",
          "Không phải đối tượng thường nào cũng iterable, nên for...of trên một object bất kỳ có thể gây TypeError. Muốn duyệt dữ liệu đối tượng theo các thuộc tính riêng, hãy chọn Object.keys, Object.values hoặc Object.entries theo yêu cầu. Việc thêm hoặc xóa dữ liệu ngay trong vòng lặp cũng có thể ảnh hưởng các lượt sau. Tốt hơn nên xác định danh sách cần xử lý trước hoặc chọn phương thức tạo dữ liệu mới nếu ý định là biến đổi danh sách.",
        ],
      },
      {
        heading: "Dừng sớm, bỏ lượt và thử nghiệm an toàn",
        paragraphs: [
          "break thoát vòng lặp bao quanh phù hợp; continue bỏ phần còn lại của lượt hiện tại rồi chuyển sang bước tiếp theo. Trong for, bước cập nhật vẫn diễn ra sau continue; trong while, nếu bước tăng biến nằm ở cuối thân và bị continue bỏ qua thì chương trình có thể lặp mãi. Khi dùng hai lệnh này, hãy đọc lại đường đi của mọi nhánh thay vì chỉ nhìn vào câu lệnh cập nhật viết ở đâu.",
          "Để gỡ lỗi, bắt đầu với đầu vào nhỏ và ghi lại chỉ số, điều kiện cùng giá trị tích lũy. Đếm thử số lượt bằng tay giúp phát hiện thiếu hoặc dư một mục. JS Studio giới hạn nhiều dạng vòng lặp bằng bộ đếm thực thi để hỗ trợ học an toàn; giới hạn đó không phải chứng minh thuật toán đúng và cũng không thay thế điều kiện dừng. Tránh cố thử vòng lặp vô hạn; hãy sửa mô hình tiến triển trước khi chạy lại.",
        ],
      },
    ],
    examples: [
      example(
        "f-loops",
        1,
        "Cộng tổng giá qua từng lượt",
        `const prices = [65000, 78000, 92000];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}
console.log('Tổng:', total);`,
        ["Tổng: 235000"],
        [
          "Biến total giữ kết quả tích lũy; i tiến một đơn vị mỗi lượt.",
          "Điều kiện < length giữ lượt cuối tại chỉ số length - 1.",
        ],
        "Đổi mảng thành [] và giải thích vì sao total giữ giá trị khởi tạo.",
      ),
      example(
        "f-loops",
        2,
        "Bỏ giá không hợp lệ, dừng khi đủ ngân sách",
        `const prices = [65000, -1, 78000, 92000];
let total = 0;
let count = 0;
for (const price of prices) {
  if (price < 0) continue;
  if (total + price > 150000) break;
  total += price;
  count++;
}
console.log(count, total);`,
        ["2 143000"],
        [
          "continue bỏ giá âm; break dừng toàn bộ vòng khi thêm mục kế sẽ vượt hạn mức.",
          "Giữ thứ tự sách đầu vào; đây không phải thuật toán tối ưu chọn mọi tổ hợp sách.",
        ],
        "Đổi hạn mức thành 250000 và dự đoán số sách được nhận.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng i <= list.length khi đọc từng phần tử.",
        why: "Có thêm một lượt tại vị trí ngoài mảng.",
        fix: "Dùng i < list.length nếu miền cần duyệt là mọi phần tử hiện có.",
      },
      {
        mistake: "Dùng for...in rồi coi biến lặp là giá trị sách.",
        why: "Biến nhận khóa thuộc tính, không phải trực tiếp giá trị phần tử.",
        fix: "Dùng for...of cho giá trị hoặc đọc rõ list[key] nếu thật sự cần khóa.",
      },
    ],
    exercise: {
      title: "Dừng đúng trước cuối mảng",
      task: "Tính tổng 1 + 2 + 3 và in 6, không để undefined đi vào phép cộng.",
      starter: `const quantities = [1, 2, 3];
let total = 0;
for (let i = 0; i <= quantities.length; i++) total += quantities[i];
console.log(total);`,
      solution: `const quantities = [1, 2, 3];
let total = 0;
for (let i = 0; i < quantities.length; i++) total += quantities[i];
console.log(total);`,
      expected: ["6"],
      hint: "So sánh chỉ số cuối hợp lệ với length.",
      explanation:
        "Phần tử dư là undefined; cộng nó làm kết quả trở thành NaN. Sửa miền lặp mới giải quyết nguyên nhân.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "for...of trên mảng thường cho biến lặp nhận gì?",
        [
          "Giá trị từng phần tử",
          "Luôn chỉ số dưới dạng chuỗi",
          "Mọi khóa prototype",
          "Độ dài của mảng",
        ],
        "for...of dùng cơ chế iterable và nhận các giá trị mà iterator cung cấp.",
      ),
      quiz(
        "do...while khác while ở điểm nào?",
        [
          "Thân chạy ít nhất một lần trước lần kiểm tra đầu",
          "Luôn chạy vô hạn",
          "Không dùng điều kiện boolean",
          "Chỉ áp dụng cho mảng",
        ],
        "do...while kiểm tra ở cuối; while kiểm tra trước thân vòng.",
      ),
      quiz(
        "continue thường có tác dụng gì?",
        [
          "Bỏ phần còn lại của lượt hiện tại",
          "Thoát mọi hàm đang chạy",
          "Khởi tạo lại toàn bộ chương trình",
          "Luôn xóa phần tử đang duyệt",
        ],
        "continue chuyển điều khiển sang lượt tiếp theo theo cấu trúc vòng đang dùng.",
      ),
    ],
    labIds: ["dom-all", "js-array", "nodes-fragment"],
    sourceRefs: [
      mdn(
        "MDN · Loops and iteration",
        "Web/JavaScript/Guide/Loops_and_iteration",
      ),
      mdn("MDN · for...of", "Web/JavaScript/Reference/Statements/for...of"),
    ],
    referenceDays: [6],
  },
  {
    id: "f-functions",
    order: 10,
    group: "Luồng điều khiển",
    title: "Hàm, tham số và giá trị trả về",
    summary:
      "Đóng gói một công việc thành hàm có đầu vào, đầu ra rõ ràng; phân biệt return với console.log và nắm cú pháp arrow function.",
    outcomes: [
      "Khai báo và gọi hàm với tham số, đối số phù hợp.",
      "Sử dụng return để chuyển kết quả cho nơi gọi.",
      "Đọc tham số mặc định và arrow function mà không làm mất giá trị trả về.",
    ],
    sections: [
      {
        heading: "Hợp đồng đầu vào và đầu ra",
        paragraphs: [
          "Hàm mô tả một công việc có thể được gọi nhiều lần. Tham số là tên được khai báo trong định nghĩa; đối số là giá trị được cung cấp ở lần gọi cụ thể. Hàm tính tiền sách có thể nhận price và quantity rồi trả tổng, không cần biết dữ liệu đến từ input hay một yêu cầu API. Việc tách tính toán khỏi DOM giúp thử nhiều trường hợp mà không phải thao tác lại toàn bộ giao diện.",
          "return kết thúc lần gọi hàm hiện tại và gửi một giá trị về nơi gọi. Nếu hàm không return giá trị, kết quả gọi thường là undefined. console.log chỉ tạo đầu ra quan sát, không tự làm kết quả đó trở thành giá trị trả về của hàm chứa nó. Một hàm có thể vừa log vừa return, nhưng nên xác định rõ công việc chính và tránh để các tác động phụ che lấp hợp đồng dữ liệu.",
        ],
      },
      {
        heading: "Các cách định nghĩa và quy tắc gọi",
        paragraphs: [
          "Function declaration dùng function name(...) và một thân khối. Function expression tạo giá trị hàm ở vị trí biểu thức, có thể gán vào biến. Arrow function có cú pháp gọn và những quy tắc riêng về this, không chỉ là cách viết ngắn của mọi hàm thường. Với thân là một biểu thức, arrow trả ngầm kết quả biểu thức. Với thân có ngoặc nhọn, cần viết return nếu muốn trả giá trị.",
          "Tham số mặc định được dùng khi đối số tương ứng không được truyền hoặc bằng undefined; null không tự kích hoạt mặc định. Cần quyết định cách xử lý null và dữ liệu không hợp lệ bên trong hợp đồng hàm. Đối số nguyên thủy được dùng như giá trị; nếu đối số là đối tượng thì tham số có thể cùng tham chiếu đối tượng của nơi gọi. Sửa thuộc tính đó có thể quan sát bên ngoài, nhưng gán lại tên tham số không tự gán lại biến của nơi gọi.",
        ],
      },
      {
        heading: "Thiết kế hàm để đọc và kiểm tra",
        paragraphs: [
          "Một hàm tốt nên có tên diễn đạt việc nó làm, như calculateTotal hoặc canBuy, thay vì một tên chung chung không cho biết kết quả. Giữ một công việc có ranh giới hợp lý, không phải chia nhỏ cơ học thành nhiều hàm một dòng. Với hàm tính toán, đầu vào giống nhau thường nên cho đầu ra giống nhau nếu không có chủ ý dựa trên trạng thái ngoài. Điều này làm việc kiểm thử và giải thích mã dễ hơn.",
          "Thử hàm bằng các đối số khác nhau, bao gồm giá trị ranh giới và dữ liệu sai theo chính sách đã chọn. Không kết luận hàm đúng chỉ vì một lệnh log cho kết quả mong muốn. Khi hàm được dùng làm callback, thường truyền tham chiếu hàm thay vì gọi ngay: addEventListener cần một hàm sẽ được gọi về sau. Nhầm giữa calculate và calculate() là nhầm giữa công việc và kết quả của công việc tại thời điểm hiện tại.",
        ],
      },
    ],
    examples: [
      example(
        "f-functions",
        1,
        "Kết quả trả về có thể dùng tiếp",
        `function total(price, quantity = 1) {
  return price * quantity;
}
const firstOrder = total(65000, 2);
const secondOrder = total(78000);
console.log(firstOrder, secondOrder);
console.log(firstOrder + secondOrder);`,
        ["130000 78000", "208000"],
        [
          "Tham số mặc định tạo trường hợp mua một cuốn khi thiếu quantity.",
          "Kết quả được giữ trong biến rồi dùng trong phép tính tiếp theo.",
        ],
        "Truyền quantity = undefined rồi quantity = null để so sánh quy tắc mặc định.",
      ),
      example(
        "f-functions",
        2,
        "Thân biểu thức và thân khối",
        `const double = value => value * 2;
const doubleBlock = value => {
  return value * 2;
};
const missingReturn = value => { value * 2; };
console.log(double(3), doubleBlock(3));
console.log(missingReturn(3));`,
        ["6 6", "undefined"],
        [
          "Ngoặc nhọn tạo thân khối; biểu thức bên trong không tự trở thành giá trị trả về.",
          "Thân biểu thức của arrow có cơ chế return ngầm.",
        ],
        "Đổi hàm cuối sang thân biểu thức hoặc bổ sung return và đối chiếu kết quả.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Chỉ console.log trong hàm rồi mong nơi gọi nhận kết quả đó.",
        why: "Log và return là hai thao tác khác nhau.",
        fix: "return giá trị cần dùng tiếp; log giá trị trả về ở nơi thử.",
      },
      {
        mistake: "Thêm ngoặc nhọn cho arrow nhưng bỏ quên return.",
        why: "Thân khối không có return ngầm như thân biểu thức.",
        fix: "Viết return rõ ràng hoặc dùng thân biểu thức khi phù hợp.",
      },
    ],
    exercise: {
      title: "Hàm cần trả tổng",
      task: "Sửa hàm để biến result nhận 156000 và chỉ in một dòng Kết quả: 156000.",
      starter: `function total(price, quantity) {
  price * quantity;
}
const result = total(78000, 2);
console.log('Kết quả:', result);`,
      solution: `function total(price, quantity) {
  return price * quantity;
}
const result = total(78000, 2);
console.log('Kết quả:', result);`,
      expected: ["Kết quả: 156000"],
      hint: "Phép tính trong thân hàm chưa đủ; cần gửi giá trị về nơi gọi.",
      explanation:
        "return vừa cung cấp đầu ra vừa kết thúc lần gọi, giúp hàm có thể kết hợp với phần xử lý khác.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "Hàm không có return giá trị thông thường trả gì?",
        [
          "undefined",
          "0",
          "null luôn luôn",
          "Kết quả của biểu thức cuối trong mọi thân khối",
        ],
        "JavaScript không tự trả biểu thức cuối của một thân hàm dạng khối.",
      ),
      quiz(
        "Tham số mặc định được dùng trong trường hợp nào?",
        [
          "Đối số thiếu hoặc bằng undefined",
          "Mọi giá trị falsy",
          "Chỉ khi bằng null",
          "Chỉ khi bằng 0",
        ],
        "Mặc định tham số không thay thế mọi giá trị falsy; null được giữ nguyên.",
      ),
      quiz(
        "Khi muốn listener chạy về sau, thường truyền gì?",
        [
          "Tham chiếu hàm xử lý",
          "Kết quả gọi hàm ngay lập tức",
          "Một lệnh console.log đã chạy",
          "Tên hàm dưới dạng chuỗi bất kỳ",
        ],
        "Callback là giá trị hàm được cơ chế sự kiện gọi đúng thời điểm.",
      ),
    ],
    labIds: ["event-counter", "js-condition", "state-counter"],
    sourceRefs: [
      mdn("MDN · Functions", "Web/JavaScript/Guide/Functions"),
      mdn(
        "MDN · Arrow functions",
        "Web/JavaScript/Reference/Functions/Arrow_functions",
      ),
    ],
    referenceDays: [7],
  },
  {
    id: "f-scope",
    order: 11,
    group: "Luồng điều khiển",
    title: "Scope, hoisting và vùng chết tạm thời",
    summary:
      "Giải thích nơi tên biến có thể được đọc, cách lexical scope tìm tên và vì sao không nên coi hoisting là đưa mã nguồn lên đầu.",
    outcomes: [
      "Xác định phạm vi khối, hàm và các tên bị che khuất.",
      "So sánh trạng thái trước khai báo của var với let/const.",
      "Đọc lexical scope theo nơi định nghĩa, không theo nơi gọi hàm.",
    ],
    sections: [
      {
        heading: "Phạm vi được quyết định bởi cấu trúc mã",
        paragraphs: [
          "Scope là vùng mà một liên kết tên có thể được truy cập theo các quy tắc của ngôn ngữ. let và const có phạm vi khối; một biến bên trong khối if không tự trở thành biến dùng bên ngoài. var có phạm vi hàm hoặc toàn cục tùy ngữ cảnh, nên khối if không tạo một phạm vi var riêng. Các lần gọi hàm có môi trường cục bộ của chúng; tên tham số và các biến cục bộ không phải kho chung cho mọi lần gọi.",
          "JavaScript dùng lexical scope: cách tìm biến được quyết định bởi vị trí định nghĩa trong cấu trúc mã, không bởi hàm nào đang gọi nó. Khi một tên không được tìm thấy ở phạm vi hiện tại, quá trình tìm đi ra phạm vi bao quanh theo quan hệ từ vựng. Một biến ở phạm vi trong có cùng tên sẽ che tên bên ngoài, gọi là shadowing. Nó không tự sửa giá trị của biến ngoài chỉ vì hai tên được viết giống nhau.",
        ],
      },
      {
        heading: "Hoisting mô tả hành vi, không di chuyển văn bản",
        paragraphs: [
          "Hoisting là cách nói về việc một số khai báo được xử lý khi môi trường thực thi được chuẩn bị trước các câu lệnh. Không có thao tác kéo dòng mã nguồn lên đầu tệp một cách vật lý. Với var, liên kết được khởi tạo thành undefined trước khi tới phép gán tại vị trí khai báo. Vì vậy đọc sớm có thể nhận undefined, nhưng không có nghĩa biểu thức khởi tạo đã được chạy sớm.",
          "let và const cũng có liên kết trong phạm vi nhưng chưa được khởi tạo trước khi luồng thực thi đi tới khai báo. Khoảng thời gian đó thường gọi là temporal dead zone, hay TDZ; truy cập tên trong TDZ gây ReferenceError. Ngay cả typeof cũng có thể gây lỗi với một tên đang ở TDZ, khác trường hợp typeof tên hoàn toàn chưa khai báo. Function declaration thường có thể được gọi trước dòng khai báo trong phạm vi phù hợp; không suy rộng quy tắc ấy sang mọi function expression.",
        ],
      },
      {
        heading: "Đọc mã và hạn chế phụ thuộc ngầm",
        paragraphs: [
          "Khi đọc một hàm, hãy xác định mỗi tên đến từ tham số, biến cục bộ hay phạm vi ngoài. Dữ liệu được truyền qua tham số thường rõ ràng hơn một phụ thuộc toàn cục không được nhắc tới trong hợp đồng hàm. Không cần cấm mọi biến ngoài: một số cấu hình dùng chung hoặc trạng thái closure có chủ ý là thiết kế hữu ích. Điều quan trọng là người đọc biết dữ liệu được lấy từ đâu và thời điểm nào.",
          "Để tránh lỗi, khai báo biến gần nơi sử dụng, dùng tên phân biệt cho các vai trò khác nhau và không dựa vào việc đọc trước khai báo. Khi thử TDZ trong bài học, bọc lỗi dự kiến bằng try/catch để vẫn quan sát được các phần tiếp theo. Module và script cổ điển có khác biệt ở phạm vi cấp cao nhất; vì vậy không khẳng định mọi biến khai báo ngoài hàm đều tự trở thành thuộc tính window trong mọi cách chạy.",
        ],
      },
    ],
    examples: [
      example(
        "f-scope",
        1,
        "var được khởi tạo sớm, let còn trong TDZ",
        `console.log(before);
var before = 'Đã gán';
try {
  console.log(later);
} catch (error) {
  console.log(error.name);
}
let later = 'Sẵn sàng';
console.log(before, later);`,
        ["undefined", "ReferenceError", "Đã gán Sẵn sàng"],
        [
          "var before đã có liên kết với undefined, chưa chạy phép gán chuỗi ở thời điểm log đầu.",
          "later tồn tại trong phạm vi nhưng chưa khởi tạo khi bị đọc; try/catch cho phép tiếp tục quan sát.",
        ],
        "Thay console.log(later) bằng console.log(typeof later) và dự đoán trước khi chạy.",
      ),
      example(
        "f-scope",
        2,
        "Hàm tìm tên theo nơi được định nghĩa",
        `const store = 'Sao Mai';
function label() {
  return store;
}
function visit() {
  const store = 'Kệ tạm';
  console.log(store, label());
}
visit();`,
        ["Kệ tạm Sao Mai"],
        [
          "Biến store trong visit che tên bên ngoài đối với mã nằm trong visit.",
          "label được định nghĩa bên ngoài visit nên vẫn tìm store theo môi trường lexical của nó.",
        ],
        "Chuyển định nghĩa label vào trong visit rồi giải thích vì sao kết quả đổi.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Hiểu hoisting là mọi phép gán chạy từ đầu tệp.",
        why: "Khai báo và khởi tạo có thời điểm khác nhau tùy dạng khai báo.",
        fix: "Mô tả trạng thái liên kết ở từng dòng, không tưởng tượng di chuyển toàn bộ câu lệnh.",
      },
      {
        mistake: "Cho rằng typeof luôn an toàn với mọi tên.",
        why: "typeof tên trong TDZ vẫn có thể ném ReferenceError.",
        fix: "Không đọc biến let/const trước khi khởi tạo, kể cả qua typeof.",
      },
    ],
    exercise: {
      title: "Giữ biến trong phạm vi cần dùng",
      task: "Đưa việc khai báo message ra phạm vi hàm để có thể in Sẵn sàng sau khối if.",
      starter: `function prepare() {
  if (true) {
    const message = 'Sẵn sàng';
  }
  console.log(typeof message);
}
prepare();`,
      solution: `function prepare() {
  let message = '';
  if (true) {
    message = 'Sẵn sàng';
  }
  console.log(message);
}
prepare();`,
      expected: ["Sẵn sàng"],
      hint: "Phạm vi của const trong khối không bao gồm dòng log ở ngoài khối đó.",
      explanation:
        "Không đổi sang biến toàn cục để né lỗi; chọn phạm vi nhỏ nhất vẫn bao trùm mọi nơi cần dùng.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "Đọc một biến let trước khi khởi tạo trong chính phạm vi của nó thường gây gì?",
        ["ReferenceError", "Luôn undefined", "Luôn null", "Tự gán 0"],
        "Liên kết chưa khởi tạo trong TDZ không được đọc.",
      ),
      quiz(
        "Lexical scope tìm tên dựa chủ yếu vào đâu?",
        [
          "Nơi hàm được định nghĩa trong cấu trúc mã",
          "Tên của người gọi hàm",
          "Thứ tự nhấn nút trong giao diện",
          "Tên tệp có ngắn hay không",
        ],
        "Quan hệ phạm vi từ vựng không được đổi tùy tiện bởi nơi gọi hàm.",
      ),
      quiz(
        "Trong khối if, var thường có phạm vi gì?",
        [
          "Phạm vi hàm bao quanh hoặc toàn cục tùy ngữ cảnh",
          "Luôn chỉ thuộc khối if",
          "Luôn thuộc đối tượng gần nhất",
          "Luôn thuộc module mới được tạo riêng",
        ],
        "Khối if không tạo phạm vi var riêng như với let/const.",
      ),
    ],
    labIds: ["event-counter", "state-counter", "event-delegation"],
    sourceRefs: [
      mdn("MDN · Scope", "Glossary/Scope"),
      mdn("MDN · let and TDZ", "Web/JavaScript/Reference/Statements/let"),
      mdn("MDN · Hoisting", "Glossary/Hoisting"),
    ],
    referenceDays: [8],
  },
  {
    id: "f-objects",
    order: 12,
    group: "Dữ liệu & hàm",
    title: "Đối tượng, thuộc tính và this",
    summary:
      "Mô hình hóa một cuốn sách bằng đối tượng, đọc dữ liệu động và hiểu this theo cách gọi hàm thay vì theo nơi nhìn thấy phương thức.",
    outcomes: [
      "Tạo, đọc và cập nhật thuộc tính bằng dấu chấm hoặc ngoặc vuông.",
      "Phân biệt danh tính đối tượng với nội dung thuộc tính.",
      "Giải thích this khi gọi phương thức và khi tách hàm ra khỏi đối tượng.",
    ],
    sections: [
      {
        heading: "Một thực thể gồm các thuộc tính có tên",
        paragraphs: [
          "Object tập hợp các thuộc tính để biểu diễn một thực thể hoặc nhóm dữ liệu liên quan. Một book có thể có id, title, price và available thay vì phải duy trì các biến rời dễ mất liên hệ. Object literal dùng cặp ngoặc nhọn và các cặp khóa: giá trị. Khóa thuộc tính thường là string hoặc symbol; cú pháp dấu chấm thuận tiện khi tên thuộc tính đã biết và phù hợp cách viết tên trong mã.",
          "Ngoặc vuông cho phép dùng một biểu thức tạo ra khóa, ví dụ book[field] khi field được chọn từ biểu mẫu. book.field sẽ tìm đúng thuộc tính có tên field, không lấy giá trị của biến field làm khóa. Đọc thuộc tính vắng mặt thường cho undefined; điều này không chứng minh rằng thuộc tính tồn tại với giá trị undefined hay hoàn toàn không có. Object.hasOwn giúp phân biệt nhu cầu kiểm tra thuộc tính riêng của đối tượng.",
        ],
      },
      {
        heading: "Cập nhật, tham chiếu và duyệt dữ liệu",
        paragraphs: [
          "Có thể sửa một thuộc tính, thêm thuộc tính mới hoặc dùng delete để gỡ thuộc tính theo thiết kế dữ liệu. Nhiều biến có thể cùng tham chiếu một object nên thay đổi qua một tên có thể nhìn thấy qua tên khác. Hai object tạo riêng có cùng title vẫn khác nhau theo ===. Khi cần so sánh nghiệp vụ, thường dùng id ổn định hoặc quy tắc so sánh các trường cụ thể, không mặc định so sánh sâu mọi cấu trúc.",
          "Object.keys, Object.values và Object.entries tạo các mảng tương ứng từ thuộc tính riêng enumerable có khóa chuỗi. Chúng không tự liệt kê mọi thành phần của prototype hoặc mọi symbol. Các bản sao thông dụng như spread cũng là bản sao nông; đối tượng lồng vẫn có thể dùng chung tham chiếu. Hãy coi cấu trúc dữ liệu là một phần của hợp đồng ứng dụng và tránh thay đổi hình dạng tùy tiện khiến các phần render không còn hiểu đúng dữ liệu.",
        ],
      },
      {
        heading: "this phụ thuộc cách một hàm được gọi",
        paragraphs: [
          "Một thuộc tính có giá trị là hàm có thể được dùng như phương thức. Khi gọi book.label(), với một hàm thường, this bên trong thường là book do cách gọi qua đối tượng nhận. this không tự cố định vĩnh viễn chỉ vì hàm được đặt bên trong object literal. Nếu tách const label = book.label rồi gọi label(), thông tin đối tượng nhận đã thay đổi; trong strict mode, this của lời gọi hàm thường không có receiver là undefined.",
          "call, apply hoặc bind cho phép điều khiển this theo các quy tắc tương ứng, nhưng cần hiểu bài toán trước khi dùng như một bản vá. Arrow function không tạo this riêng; nó lấy this từ phạm vi bao quanh nên không thay thế trực tiếp mọi phương thức dùng this. Trong event handler cũng phải phân biệt this, event.target và event.currentTarget. Các lựa chọn này liên quan nhưng có hợp đồng khác nhau, đặc biệt khi callback được định nghĩa bằng arrow.",
        ],
      },
    ],
    examples: [
      example(
        "f-objects",
        1,
        "Khóa động và thuộc tính riêng",
        `const book = { id: 'b17', title: 'Mắt biếc', price: 78000 };
const field = 'title';
console.log(book[field]);
console.log(book.field);
console.log(Object.hasOwn(book, 'price'));
console.log(JSON.stringify(Object.keys(book)));`,
        ["Mắt biếc", "undefined", "true", '["id","title","price"]'],
        [
          "book[field] dùng giá trị biến field; book.field dùng chữ field làm tên thuộc tính.",
          "Object.keys trả mảng khóa chuỗi enumerable của chính đối tượng.",
        ],
        "Đổi field thành price và thử một khóa chưa tồn tại.",
      ),
      example(
        "f-objects",
        2,
        "Tách phương thức làm đổi receiver",
        `'use strict';
const book = {
  title: 'Dế Mèn',
  label() { return this.title; }
};
console.log(book.label());
const detached = book.label;
try {
  console.log(detached());
} catch (error) {
  console.log(error.name);
}
console.log(detached.call({ title: 'Nhà giả kim' }));`,
        ["Dế Mèn", "TypeError", "Nhà giả kim"],
        [
          "Phương thức được gọi qua book nhận book làm this; hàm tách rời không giữ receiver đó.",
          "call chỉ định this rõ ràng cho lần gọi này; strict mode giúp quan sát trường hợp tách hàm một cách xác định.",
        ],
        "Tạo const fixed = book.label.bind(book) rồi gọi fixed mà không viết book. phía trước.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng book.field khi field là một biến chứa tên trường.",
        why: "Dấu chấm dùng tên viết trong mã chứ không đọc giá trị biến field.",
        fix: "Dùng book[field] khi khóa được quyết định từ dữ liệu.",
      },
      {
        mistake: "Cho rằng this luôn là object chứa dòng định nghĩa hàm.",
        why: "Với hàm thường, cách gọi quyết định this; arrow lại lấy this lexical.",
        fix: "Theo dõi receiver tại nơi gọi và dùng bind/call chỉ khi có chủ ý.",
      },
    ],
    exercise: {
      title: "Đọc trường được chọn",
      task: "Biến selected chứa khóa price. Đọc giá và in Giá: 78000.",
      starter: `const book = { title: 'Mắt biếc', price: 78000 };
const selected = 'price';
console.log('Giá:', book.selected);`,
      solution: `const book = { title: 'Mắt biếc', price: 78000 };
const selected = 'price';
console.log('Giá:', book[selected]);`,
      expected: ["Giá: 78000"],
      hint: "Khóa được lưu trong biến cần cú pháp ngoặc vuông.",
      explanation:
        "Thay đổi selected sẽ làm cùng đoạn xử lý đọc một thuộc tính khác mà không sửa câu lệnh truy cập.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "book[field] dùng gì làm khóa?",
        [
          "Giá trị của biểu thức field",
          'Luôn chuỗi "field"',
          "Tên biến book",
          "Mọi thuộc tính của book cùng lúc",
        ],
        "Ngoặc vuông đánh giá biểu thức để xác định khóa.",
      ),
      quiz(
        "Hai object literal riêng có cùng thuộc tính so sánh === thế nào?",
        [
          "Khác nhau vì không cùng tham chiếu",
          "Luôn bằng nhau nếu JSON giống nhau",
          "Bằng nhau nếu cùng số thuộc tính",
          "Chỉ bằng nhau trong strict mode",
        ],
        "=== của object dựa vào danh tính, không tự so sánh sâu.",
      ),
      quiz(
        "Arrow function lấy this theo quy tắc nào?",
        [
          "Từ phạm vi lexical bao quanh",
          "Luôn từ object đang chứa nó",
          "Luôn từ event.target",
          "Luôn tạo một object this mới",
        ],
        "Arrow không có this riêng; cách gọi .call cũng không gán lại this lexical của arrow.",
      ),
    ],
    labIds: ["dom-dataset", "event-target", "state-counter"],
    sourceRefs: [
      mdn(
        "MDN · Working with objects",
        "Web/JavaScript/Guide/Working_with_objects",
      ),
      mdn("MDN · this", "Web/JavaScript/Reference/Operators/this"),
    ],
    referenceDays: [8],
  },
  {
    id: "f-higher-order",
    order: 13,
    group: "Dữ liệu & hàm",
    title: "Higher-order functions và callback",
    summary:
      "Xem hàm như một giá trị để truyền hành vi, chọn đúng map/filter/reduce và tránh đánh đồng callback với bất đồng bộ.",
    outcomes: [
      "Giải thích hàm bậc cao nhận hoặc trả về hàm.",
      "Dùng callback trong các phương thức xử lý mảng.",
      "Phân biệt chuyển đổi dữ liệu, lọc dữ liệu, tích lũy và tác động phụ.",
    ],
    sections: [
      {
        heading: "Hành vi cũng có thể là dữ liệu đầu vào",
        paragraphs: [
          "Trong JavaScript, hàm là giá trị có thể gán cho biến, truyền vào hàm khác và trả ra làm kết quả. Higher-order function, hay hàm bậc cao, là hàm nhận hàm hoặc trả về hàm. Callback là hàm được chuyển cho một cơ chế khác để cơ chế đó gọi theo hợp đồng. Ví dụ bộ lọc sách nhận một quy tắc phù hợp; quy tắc là hành vi được truyền vào thay vì viết cứng một điều kiện cho mọi trường hợp.",
          "Callback không có nghĩa là bất đồng bộ. Callback của map, filter hay forEach thường chạy đồng bộ trong lần gọi phương thức; callback của setTimeout được lên lịch chạy về sau. Phải đọc hợp đồng của hàm nhận callback để biết thời điểm gọi, đối số được truyền và ý nghĩa giá trị trả về. Nếu truyền isCheap(book) khi API đang cần một hàm, ta đã gọi hàm sớm và có thể đưa vào một boolean thay vì hành vi.",
        ],
      },
      {
        heading: "map, filter và reduce giải quyết các việc khác nhau",
        paragraphs: [
          "map tạo mảng mới bằng cách dùng kết quả callback cho từng phần tử. filter tạo mảng mới chứa các phần tử mà callback cho điều kiện truthy. Hai phương thức không tự sửa mọi nội dung của mảng nguồn, nhưng callback vẫn có thể tạo tác động phụ nếu nó sửa đối tượng đang được tham chiếu. Để cách dùng dễ kiểm tra, thường nên cho callback trả kết quả thay vì vừa biến đổi dữ liệu ngoài vừa dựng giao diện ở nhiều chỗ.",
          "reduce dùng accumulator để gom danh sách thành một kết quả như tổng tiền hoặc bảng đếm. Nên truyền giá trị khởi tạo có kiểu phù hợp; điều này làm trường hợp mảng rỗng rõ ràng hơn và tránh dựa vào phần tử đầu như accumulator mặc định. forEach phù hợp thực hiện công việc cho từng mục và trả undefined, không phải mảng kết quả để gán tiếp. Chọn phương thức theo đầu ra cần có thay vì phương thức nào có tên quen nhất.",
        ],
      },
      {
        heading: "Đọc callback như một hợp đồng nhỏ",
        paragraphs: [
          "Với xử lý mảng, callback có thể nhận phần tử, chỉ số và mảng nguồn; chỉ dùng các tham số thực sự cần để giảm nhầm lẫn. Một lỗi điển hình là truyền một hàm nhận thêm đối số có ý nghĩa khác mà không kiểm tra, khiến chỉ số vô tình trở thành tham số cấu hình. Viết callback trung gian rõ ràng thường dễ hiểu hơn một phép rút gọn có vẻ ngắn nhưng làm thay đổi hợp đồng đối số.",
          "Khi thân callback dùng ngoặc nhọn, cần return đúng kết quả mà map, filter hoặc reduce đang chờ. Một callback quên return có thể tạo mảng undefined, lọc hết phần tử hoặc làm hỏng accumulator mà không có lỗi cú pháp. Kiểm tra dữ liệu sau từng bước trong chuỗi xử lý dài, thử cả mảng trống và một phần tử. Khi thuật toán cần dừng sớm, find, some hoặc một vòng lặp rõ ràng có thể thích hợp hơn forEach.",
        ],
      },
    ],
    examples: [
      example(
        "f-higher-order",
        1,
        "Lọc, lấy tên và tính tổng",
        `const books = [{ title: 'Dế Mèn', price: 65000 }, { title: 'Mắt biếc', price: 78000 }, { title: 'Tuyển tập', price: 120000 }];
const selected = books.filter(book => book.price < 80000);
const names = selected.map(book => book.title);
const total = selected.reduce((sum, book) => sum + book.price, 0);
console.log(JSON.stringify(names));
console.log(total);`,
        ['["Dế Mèn","Mắt biếc"]', "143000"],
        [
          "filter chọn mục, map đổi hình dạng kết quả, reduce gom chúng thành một số.",
          "Giá trị khởi tạo 0 giúp tổng của danh sách rỗng vẫn là 0.",
        ],
        "Đổi ngưỡng thành 60000 và dự đoán cả names lẫn total.",
      ),
      example(
        "f-higher-order",
        2,
        "Truyền một quy tắc cho hàm khác",
        `function selectTitles(books, matches) {
  return books.filter(matches).map(book => book.title);
}
const books = [{ title: 'Dế Mèn', price: 65000 }, { title: 'Mắt biếc', price: 78000 }];
const isAffordable = book => book.price <= 70000;
console.log(JSON.stringify(selectTitles(books, isAffordable)));`,
        ['["Dế Mèn"]'],
        [
          "selectTitles là hàm bậc cao vì nhận một hàm điều kiện.",
          "isAffordable được truyền làm giá trị hàm, không bị gọi ngay ở vị trí đối số này.",
        ],
        "Tạo một callback chọn tên có chữ Mắt mà không sửa selectTitles.",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng forEach rồi gán kết quả như một mảng đã biến đổi.",
        why: "forEach trả undefined; callback chủ yếu dùng cho tác động phụ.",
        fix: "Dùng map khi cần một mảng kết quả mới.",
      },
      {
        mistake: "Quên return trong callback có thân khối.",
        why: "Hàm nhận callback không nhận được giá trị mà hợp đồng yêu cầu.",
        fix: "Thêm return rõ ràng hoặc dùng thân biểu thức cho phép biến đổi ngắn.",
      },
    ],
    exercise: {
      title: "Callback phải trả lại giá trị",
      task: "Từ giá [65000, 78000], tạo mảng giá sau giảm 5000 rồi in JSON.",
      starter: `const prices = [65000, 78000];
const discounted = prices.map(price => { price - 5000; });
console.log(JSON.stringify(discounted));`,
      solution: `const prices = [65000, 78000];
const discounted = prices.map(price => price - 5000);
console.log(JSON.stringify(discounted));`,
      expected: ["[60000,73000]"],
      hint: "map lấy giá trị mà callback return, không lấy mọi biểu thức trong thân khối.",
      explanation:
        "Bản sửa dùng thân biểu thức để trả ngầm kết quả trừ; cũng có thể giữ khối và viết return.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "Callback có phải luôn bất đồng bộ không?",
        [
          "Không; thời điểm gọi tùy API nhận callback",
          "Có; mọi callback chạy sau một timer",
          "Có; callback luôn tạo Promise",
          "Không; callback không bao giờ bất đồng bộ",
        ],
        "map gọi callback đồng bộ; các API khác có thể lên lịch hoặc phản hồi về sau.",
      ),
      quiz(
        "Cần tạo mảng tên sách từ mảng object thì chọn gì?",
        [
          "map",
          "forEach như giá trị trả về",
          "push không có callback",
          "delete",
        ],
        "map phù hợp biến đổi mỗi mục thành một giá trị cho mảng kết quả.",
      ),
      quiz(
        "Tổng của mảng rỗng với reduce((s,x)=>s+x, 0) là gì?",
        ["0", "undefined", "Luôn TypeError", "NaN"],
        "Giá trị khởi tạo 0 được trả khi không có phần tử để xử lý.",
      ),
    ],
    labIds: ["js-array", "state-filter", "state-sort", "event-counter"],
    sourceRefs: [
      mdn("MDN · Functions", "Web/JavaScript/Guide/Functions"),
      mdn(
        "MDN · Array.map",
        "Web/JavaScript/Reference/Global_Objects/Array/map",
      ),
      mdn(
        "MDN · Array.reduce",
        "Web/JavaScript/Reference/Global_Objects/Array/reduce",
      ),
    ],
    referenceDays: [9],
  },
  {
    id: "f-set-map",
    order: 14,
    group: "Dữ liệu & hàm",
    title: "Set và Map",
    summary:
      "Chọn cấu trúc theo nhu cầu dữ liệu duy nhất hoặc ánh xạ khóa–giá trị; hiểu quy tắc bằng nhau và danh tính đối tượng.",
    outcomes: [
      "Dùng Set để loại trùng theo giá trị phù hợp.",
      "Dùng Map với khóa nhiều kiểu và phân biệt get với has.",
      "Giải thích SameValueZero ở mức thực hành và giới hạn của loại trùng object.",
    ],
    sections: [
      {
        heading: "Set giữ các giá trị không lặp",
        paragraphs: [
          "Set là tập hợp các giá trị duy nhất theo quy tắc so sánh của cấu trúc này, đồng thời có thứ tự duyệt theo lần chèn. add thêm giá trị, has kiểm tra có hay không, delete xóa và size cho số phần tử. Nó phù hợp tập mã sách đã được chọn hoặc danh sách nhãn không lặp. Nếu cần nhiều lần xuất hiện và số lượng cho mỗi giá trị, Set đơn thuần không giữ thông tin đếm đó.",
          "Set dùng quy tắc thường được gọi là SameValueZero: NaN được xem là trùng với NaN, và +0 không tách khỏi -0. Với object, danh tính tham chiếu vẫn quyết định: hai object tạo riêng có cùng id không tự được gộp. Khi muốn loại trùng sách theo id, cần lấy id làm khóa hoặc viết quy tắc xử lý cụ thể. Đừng cho rằng việc chuyển một mảng object qua Set đã thực hiện so sánh sâu nghiệp vụ.",
        ],
      },
      {
        heading: "Map ánh xạ khóa tới giá trị",
        paragraphs: [
          'Map lưu các cặp khóa–giá trị; set gán một giá trị cho khóa, get đọc giá trị, has hỏi khóa tồn tại và delete gỡ khóa. Khóa có thể là string, number, object hoặc các giá trị khác, không bị giới hạn theo cùng cách thuộc tính thông thường của object. Vì thế khóa số 1 và khóa chuỗi "1" là hai khóa khác nhau. Map cũng duyệt theo thứ tự chèn; cập nhật giá trị của một khóa đang có không tự chuyển nó thành khóa mới.',
          "get trả undefined nếu không tìm thấy, nhưng một khóa có thật cũng có thể được gán undefined. Dùng has để phân biệt hai trường hợp khi bài toán cần. Khóa object dùng danh tính, nên new Map([[book, value]]) không cho đọc bằng một object mới chỉ có cùng nội dung. Map hữu ích bảng tra mã sách, số lượng theo thể loại hoặc dữ liệu liên kết với một đối tượng cụ thể. Không dùng cú pháp map[key] để thay thế API set/get của Map.",
        ],
      },
      {
        heading: "Lựa chọn cấu trúc và chuyển đổi để trình bày",
        paragraphs: [
          "Object thích hợp mô tả một thực thể có trường đã biết; Map thích hợp một bảng ánh xạ động với nhu cầu thao tác theo khóa rõ ràng. Mảng thích hợp danh sách có vị trí, còn Set diễn đạt điều kiện duy nhất. Không có cấu trúc nào tốt nhất cho mọi dữ liệu. Hãy xuất phát từ câu hỏi cần trả lời và cách cập nhật: tìm theo id, duyệt theo thứ tự, đếm số lần hay chỉ kiểm tra tồn tại.",
          "Có thể chuyển Set thành mảng bằng spread hoặc Array.from; Map cung cấp entries, keys và values để chọn cách duyệt. JSON.stringify không tự mã hóa đầy đủ nội dung Map hoặc Set thành một định dạng khôi phục tương ứng. Trong ví dụ console, chuyển chúng thành mảng giúp nhìn rõ dữ liệu; khi lưu thật, phải thiết kế cả bước ghi lẫn bước dựng lại. Cũng cần nói rõ cách xử lý khóa trùng: Map.set sau ghi đè giá trị cho cùng khóa, không giữ hai bản ghi độc lập.",
        ],
      },
    ],
    examples: [
      example(
        "f-set-map",
        1,
        "Trùng giá trị không phải trùng nội dung object",
        `const tags = new Set(['DOM', 'JS', 'DOM']);
console.log(tags.size, JSON.stringify([...tags]));
const oneBook = { id: 1 };
const books = new Set([oneBook, oneBook, { id: 1 }]);
console.log(books.size);
console.log(new Set([NaN, NaN, 0, -0]).size);`,
        ['2 ["DOM","JS"]', "2", "2"],
        [
          "Cùng tham chiếu oneBook chỉ được giữ một lần; object mới có id giống vẫn là giá trị object khác.",
          "NaN được gộp với NaN và hai dấu của 0 cũng được gộp theo SameValueZero.",
        ],
        "Dùng mảng ID [1, 1, 2] để tạo Set và so sánh với mảng object.",
      ),
      example(
        "f-set-map",
        2,
        "Khóa số và khóa chuỗi khác nhau",
        `const stock = new Map();
stock.set(1, 'Dế Mèn');
stock.set('1', 'Mắt biếc');
stock.set('pending', undefined);
console.log(stock.get(1), stock.get('1'));
console.log(stock.has('pending'), stock.has('missing'));
console.log(JSON.stringify([...stock.keys()]));`,
        ["Dế Mèn Mắt biếc", "true false", '[1,"1","pending"]'],
        [
          "Map giữ kiểu và danh tính khóa; nó không tự biến số 1 thành chuỗi 1.",
          "has phân biệt khóa tồn tại với khóa vắng khi get của cả hai có thể là undefined.",
        ],
        "Gán lại khóa số 1 và quan sát size, thứ tự keys cùng giá trị get(1).",
      ),
    ],
    pitfalls: [
      {
        mistake: "Dùng Set trên object rồi cho rằng đã loại trùng theo id.",
        why: "Object được so sánh theo danh tính tham chiếu, không theo thuộc tính id.",
        fix: "Chọn id làm giá trị Set hoặc làm khóa Map theo quy tắc nghiệp vụ.",
      },
      {
        mistake: "Gán map[key] = value rồi đọc bằng map.get(key).",
        why: "Thuộc tính object của Map không phải cặp dữ liệu trong cấu trúc Map.",
        fix: "Dùng map.set(key, value) và map.get(key) nhất quán.",
      },
    ],
    exercise: {
      title: "Đếm số mã sách duy nhất",
      task: "Mã b17 xuất hiện hai lần nhưng chỉ đếm một. In Số mã: 2.",
      starter: `const ids = ['b17', 'b22', 'b17'];
console.log('Số mã:', ids.length);`,
      solution: `const ids = ['b17', 'b22', 'b17'];
const uniqueIds = new Set(ids);
console.log('Số mã:', uniqueIds.size);`,
      expected: ["Số mã: 2"],
      hint: "Tập hợp Set diễn đạt tính duy nhất; số phần tử của nó là size.",
      explanation:
        "Bài toán cần số giá trị khác nhau, không phải số lần xuất hiện trong danh sách nguồn.",
      waitMs: 0,
    },
    checks: [
      quiz(
        "new Set([NaN, NaN]).size bằng bao nhiêu?",
        ["1", "2", "0", "Luôn gây TypeError"],
        "Set dùng SameValueZero nên hai giá trị NaN được xem là trùng.",
      ),
      quiz(
        'Trong Map, khóa 1 và "1" thế nào?',
        [
          "Là hai khóa khác nhau",
          "Luôn gộp thành một khóa chuỗi",
          "Chỉ khác trong strict mode",
          "Không được phép dùng khóa số",
        ],
        "Map không tự ép mọi khóa thành string như cách truy cập thuộc tính thường.",
      ),
      quiz(
        "Map.get(key) là undefined có đủ kết luận khóa không tồn tại không?",
        [
          "Không; cần has nếu phải phân biệt",
          "Có, vì Map không nhận undefined",
          "Có, vì get luôn ném lỗi nếu giá trị undefined",
          "Không; phải dùng typeof Map",
        ],
        "Một khóa có thể tồn tại với giá trị undefined; has trả lời riêng câu hỏi tồn tại.",
      ),
    ],
    labIds: ["js-array", "state-filter", "event-delegation"],
    sourceRefs: [
      mdn("MDN · Set", "Web/JavaScript/Reference/Global_Objects/Set"),
      mdn("MDN · Map", "Web/JavaScript/Reference/Global_Objects/Map"),
    ],
    referenceDays: [10],
  },
];
