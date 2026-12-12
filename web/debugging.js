// Các transform áp dụng lên JS gốc của đúng lessonId, mỗi lần chỉ tạo một lỗi.
// kind=diagnosis là đọc/chẩn đoán ví dụ, không giả vờ nạp script ngoài trong sandbox.
export const DEBUG_CASES = [
  {
    id: "debug-wrong-id",
    title: "SELECT: sai một ký tự trong ID",
    step: 1,
    lessonId: "p13",
    kind: "code",
    symptom:
      "Bấm Tạo không tạo được ghi chú; console báo không đọc được value của null.",
    cause:
      "ID noi-dunng trong JavaScript không khớp textarea#noi-dung trong HTML.",
    diagnose: [
      "Đọc tên biến trong thông báo lỗi và tìm dòng SELECT tạo ra biến đó.",
      "So sánh từng ký tự trong getElementById với id thật của textarea.",
      "Kiểm tra tham chiếu đã khác null trước khi thử CREATE lại.",
    ],
    hint: "getElementById nhận ID chính xác, không có #; chú ý số chữ n.",
    solution:
      "Đổi truy vấn thành document.getElementById('noi-dung'), giữ nguyên ID của textarea. Chạy lại rồi nhập ghi chú và bấm Tạo.",
    brokenTransform: {
      find: "document.getElementById('noi-dung')",
      replace: "document.getElementById('noi-dunng')",
    },
  },
  {
    id: "debug-missing-script",
    title: "Tệp HTML quên liên kết JavaScript",
    step: 1,
    lessonId: "p01",
    kind: "diagnosis",
    symptom:
      "Trong bản HTML độc lập, nút vẫn hiện nhưng không tương tác; không thấy log khởi động từ script.",
    cause:
      "Trang chưa nạp js/script.js nên cả SELECT, LISTEN và HANDLE chưa chạy.",
    diagnose: [
      "Mở HTML và tìm thẻ script có src đúng đường dẫn tệp.",
      "Đối chiếu thư mục và chữ hoa/thường của js/script.js; xem lỗi tải tệp trong Network/Console.",
      "Thêm liên kết và tải lại bản HTML độc lập. Đây là bài chẩn đoán tệp, không chạy thẻ script ngoài trong iframe Studio.",
    ],
    hint: "Có một tệp JS trên ổ đĩa không có nghĩa trình duyệt đã nạp tệp đó.",
    solution:
      'Thêm <script src="js/script.js" defer></script> trong head của bản xuất; giữ đúng cấu trúc thư mục. Sandbox Studio nạp mã từ editor riêng nên không tái hiện lỗi liên kết tệp này.',
    brokenTransform: null,
    sourceBad:
      '<!doctype html>\n<html lang="vi">\n<head><meta charset="utf-8"><title>Chào</title></head>\n<body><button id="nut-chao">Chào</button><p id="loi-chao"></p></body>\n</html>',
    sourceGood:
      '<!doctype html>\n<html lang="vi">\n<head><meta charset="utf-8"><title>Chào</title><script src="js/script.js" defer></script></head>\n<body><button id="nut-chao">Chào</button><p id="loi-chao"></p></body>\n</html>',
  },
  {
    id: "debug-dom-too-early",
    title: "SELECT chạy trước khi DOM sẵn sàng",
    step: 1,
    lessonId: "p01",
    kind: "diagnosis",
    symptom:
      "ID viết đúng nhưng bản HTML độc lập báo addEventListener trên null khi mới mở trang.",
    cause:
      "Script thường ở head chạy ngay, trong khi trình duyệt chưa phân tích button trong body.",
    diagnose: [
      "Đối chiếu vị trí script và button trong HTML.",
      "Phân biệt lỗi ID sai với lỗi thời điểm: cùng selector nhưng lúc này phần tử chưa được tạo.",
      "Dùng defer cho script ngoài hoặc đăng ký khởi tạo sau DOMContentLoaded; không thêm defer vào inline script để mong có cùng hiệu lực.",
    ],
    hint: "Giữ SELECT → LISTEN trong hàm khởi động hoặc đợi HTML được phân tích.",
    solution:
      'Với tệp JS ngoài, dùng <script src="js/script.js" defer></script>. Đây là tình huống bản HTML độc lập; runner Studio đã đặt script sau markup của bài.',
    brokenTransform: null,
    sourceBad:
      '<head>\n  <script src="js/script.js"></script>\n</head>\n<body><button id="nut-chao">Chào</button><p id="loi-chao"></p></body>',
    sourceGood:
      '<head>\n  <script src="js/script.js" defer></script>\n</head>\n<body><button id="nut-chao">Chào</button><p id="loi-chao"></p></body>',
  },
  {
    id: "debug-called-handler",
    title: "LISTEN: gọi hàm thay vì truyền hàm",
    step: 2,
    lessonId: "p13",
    kind: "code",
    symptom:
      "Thông báo nhập nội dung xuất hiện khi vừa chạy; sau đó bấm Tạo không gọi được handler.",
    cause:
      "taoGhiChu() chạy ngay trong addEventListener, còn giá trị undefined trả về không phải hàm cần đăng ký.",
    diagnose: [
      "Tìm dòng LISTEN của nút Tạo.",
      "Đọc dấu ngoặc: taoGhiChu là tham chiếu, taoGhiChu() là thực hiện lời gọi.",
      "Bỏ ngoặc ở đối số listener, chạy lại và thử hai lần nhấn có dữ liệu hợp lệ.",
    ],
    hint: "Giao việc cho trình duyệt làm sau; chưa yêu cầu làm ngay lúc đăng ký.",
    solution:
      "Dùng nutTao.addEventListener('click', taoGhiChu);. Phần khai báo function taoGhiChu() vẫn giữ dấu ngoặc bình thường.",
    brokenTransform: {
      find: "nutTao.addEventListener('click', taoGhiChu);",
      replace: "nutTao.addEventListener('click', taoGhiChu());",
    },
  },
  {
    id: "debug-event-name",
    title: "LISTEN: nhầm tên click thành onclick",
    step: 2,
    lessonId: "p01",
    kind: "code",
    symptom:
      "Bấm nút không thay lời chào dù SELECT đúng và hàm HANDLE có nội dung đúng.",
    cause:
      "Tên sự kiện đăng ký là onclick; sự kiện trình duyệt phát khi kích hoạt nút có tên click.",
    diagnose: [
      "Kiểm tra tham chiếu nutChao không phải null.",
      "Xem tên sự kiện trong addEventListener, không nhầm với tên property onclick.",
      "Đổi đúng click rồi chạy lại; quan sát event log và văn bản.",
    ],
    hint: "addEventListener không nhận tiền tố on của HTML event attribute.",
    solution:
      "Đăng ký nutChao.addEventListener('click', doiLoiChao);, dùng hàm có tên và không chuyển sang inline onclick.",
    brokenTransform: {
      find: "nutChao.addEventListener('click', doiLoiChao);",
      replace: "nutChao.addEventListener('onclick', doiLoiChao);",
    },
  },
  {
    id: "debug-no-listener",
    title: "LISTEN: khai báo handler nhưng quên nối sự kiện",
    step: 2,
    lessonId: "p01",
    kind: "code",
    symptom:
      "Nút hiện và function tồn tại, nhưng click không gây thay đổi DOM.",
    cause: "Chỉ có SELECT và khai báo HANDLE; không có lệnh đăng ký listener.",
    diagnose: [
      "Tìm dòng nối nutChao với doiLoiChao.",
      "Phân biệt việc định nghĩa công việc và thời điểm kích hoạt công việc.",
      "Bổ sung đúng một listener, chạy lại để tránh đăng ký lặp thủ công.",
    ],
    hint: "Một function không tự biết người dùng vừa bấm nút nào.",
    solution: "Thêm nutChao.addEventListener('click', doiLoiChao); vào STEP 2.",
    brokenTransform: {
      find: "nutChao.addEventListener('click', doiLoiChao);",
      replace: "// TODO: nối click của nutChao với doiLoiChao.",
    },
  },
  {
    id: "debug-property-case",
    title: "HANDLE: sai chữ hoa trong textContent",
    step: 3,
    lessonId: "p01",
    kind: "code",
    symptom:
      "Event log nhận click nhưng văn bản không đổi; có thể không có ngoại lệ trong console.",
    cause:
      "textcontent là tên khác với textContent; phép gán có thể chỉ tạo một property không liên quan đến DOM.",
    diagnose: [
      "Xác nhận handler được gọi qua log tạm hoặc dấu hiệu sự kiện.",
      "So tên property với MDN, chú ý chữ C hoa.",
      "Dùng textContent rồi so trạng thái DOM trước/sau.",
    ],
    hint: "Không phải mọi lỗi tên thuộc tính đều gây thông báo đỏ.",
    solution: "Sửa loiChao.textcontent thành loiChao.textContent.",
    brokenTransform: {
      find: "loiChao.textContent = 'Chào bạn đến với JS Studio.';",
      replace: "loiChao.textcontent = 'Chào bạn đến với JS Studio.';",
    },
  },
  {
    id: "debug-value-vs-text",
    title: "HANDLE: đọc textContent của ô nhập",
    step: 3,
    lessonId: "p09",
    kind: "code",
    symptom:
      "Gõ lời nhắn nhưng bản xem trước không phản ánh nội dung đang nhập.",
    cause:
      "textContent mô tả văn bản trong DOM; giá trị người dùng đang chỉnh của input/textarea phải đọc bằng value.",
    diagnose: [
      "Xem phần tử nguồn có phải điều khiển nhập không.",
      "So hai giá trị value và textContent sau khi người dùng gõ.",
      "Đổi nơi đọc sang value; đầu ra hiển thị vẫn dùng textContent.",
    ],
    hint: "Đọc từ điều khiển, viết ra đoạn văn: hai phía không dùng cùng một property.",
    solution:
      "Giữ banXemTruoc.textContent = noiDung nhưng lấy noiDung từ oLoiNhan.value.",
    brokenTransform: {
      find: "const noiDung = oLoiNhan.value;",
      replace: "const noiDung = oLoiNhan.textContent;",
    },
  },
  {
    id: "debug-assignment-comparison",
    title: "HANDLE: dùng gán thay so sánh",
    step: 3,
    lessonId: "p07",
    kind: "code",
    symptom:
      "Bấm hiển thị tên gây lỗi gán vào biến const, thay vì kiểm tra tên rỗng.",
    cause:
      "Dấu = gán giá trị; === mới so sánh. ten là const nên phép gán trong điều kiện còn gây TypeError.",
    diagnose: [
      "Đọc biểu thức trong if và đếm số dấu bằng.",
      "Phân biệt hai câu hỏi: đổi ten thành chuỗi rỗng hay hỏi ten có rỗng không.",
      "Sửa ===; thử tên hợp lệ rồi thử chỉ khoảng trắng.",
    ],
    hint: "Nếu đổi const sang let thì vẫn còn sai logic; sửa toán tử mới giải quyết nguyên nhân.",
    solution:
      "Khôi phục if (ten === '') để so sánh; giữ kiểm tra trim và return sớm.",
    brokenTransform: { find: "if (ten === '')", replace: "if (ten = '')" },
  },
  {
    id: "debug-string-counter",
    title: "HANDLE: bộ đếm nối chuỗi thay cộng số",
    step: 3,
    lessonId: "p08",
    kind: "code",
    symptom:
      "Các lần nhấn tạo 01, 011… thay vì 1, 2…; sau Đặt lại có thể tạm hết lỗi.",
    cause:
      'soLuot được khởi tạo bằng chuỗi "0". Toán tử + gặp chuỗi nên nối, còn datLai đặt lại bằng số 0.',
    diagnose: [
      "Đọc giá trị ban đầu và kiểm tra typeof soLuot.",
      "Theo dõi hai lần click, không chỉ một lần hoặc chỉ sau Đặt lại.",
      "Khởi tạo số 0; với số lấy từ input phải chuyển Number và kiểm tra hữu hạn.",
    ],
    hint: "Hai dấu nháy quanh số làm thay đổi kiểu dữ liệu.",
    solution: "Dùng let soLuot = 0; và giữ phép cộng số trong demLuot.",
    brokenTransform: { find: "let soLuot = 0;", replace: "let soLuot = '0';" },
  },
  {
    id: "debug-null-check",
    title: "HANDLE: quên kiểm tra ghi chú chưa tồn tại",
    step: 3,
    lessonId: "p13",
    kind: "code",
    symptom: "Bấm Sửa trước khi Tạo gây lỗi truy cập textContent trên null.",
    cause:
      "ghiChu được truy vấn lúc xử lý, nhưng không có phần tử tương ứng khi chưa tạo hoặc đã xóa.",
    diagnose: [
      "Khởi động lại và bấm Sửa ngay để tái hiện trường hợp biên.",
      "Xem giá trị ghiChu trước dòng gán textContent.",
      "Thêm nhánh báo chưa tồn tại và return trước khi đọc hoặc cập nhật nút.",
    ],
    hint: "SELECT đúng ID không bảo đảm phần tử động đã được tạo.",
    solution:
      "Giữ if (!ghiChu) { trangThai.textContent = 'Hãy tạo ghi chú trước.'; return; } trong suaGhiChu.",
    brokenTransform: {
      find: "if (!ghiChu) { trangThai.textContent = 'Hãy tạo ghi chú trước.'; return; }",
      replace: "// Thiếu nhánh kiểm tra ghiChu chưa tồn tại.",
    },
  },
  {
    id: "debug-whitespace",
    title: "HANDLE: chấp nhận nội dung toàn dấu cách",
    step: 3,
    lessonId: "p13",
    kind: "code",
    symptom: "Bấm Tạo với vài dấu cách tạo ra một ghi chú trông rỗng.",
    cause:
      "CREATE so sánh với chuỗi rỗng nhưng chưa trim. Chuỗi gồm dấu cách không bằng chuỗi rỗng.",
    diagnose: [
      "Nhập ba dấu cách, bấm Tạo và xem cây DOM thay vì chỉ nhìn văn bản.",
      "Kiểm tra nơi lấy dữ liệu có dùng kết quả trim hay không.",
      "Trim trước khi kiểm tra; thử cả chuỗi trắng và nội dung có khoảng trắng hai đầu.",
    ],
    hint: "Kiểm tra rỗng cần thống nhất với quy tắc chuẩn hóa đầu vào.",
    solution:
      "Trong taoGhiChu, dùng const noiDung = oNoiDung.value.trim(); trước if rỗng. Không xóa khoảng trắng giữa các từ.",
    brokenTransform: {
      find: "function taoGhiChu() {\n  const noiDung = oNoiDung.value.trim();",
      replace: "function taoGhiChu() {\n  const noiDung = oNoiDung.value;",
    },
  },
  {
    id: "debug-delete-target",
    title: "HANDLE: xóa nhầm phần tử đầu ra",
    step: 3,
    lessonId: "p13",
    kind: "code",
    symptom:
      "Sau Xóa, ghi chú vẫn nằm trong vùng quản lý còn phần bản đọc biến mất khỏi DOM.",
    cause: "Gọi remove trên banDoc thay vì phần tử ghiChu vừa truy vấn.",
    diagnose: [
      "Tạo một ghi chú và quan sát cả vùng quản lý lẫn bản đọc.",
      "So biến đứng trước .remove() với đối tượng DELETE trong bảng CRUD.",
      "Chỉ gỡ ghiChu; bản đọc và textarea được cập nhật trạng thái riêng.",
    ],
    hint: "Đối tượng bị xóa là ghi chú, không phải nơi hiển thị kết quả đọc.",
    solution:
      "Khôi phục ghiChu.remove(); giữ banDoc để còn hiển thị trạng thái chưa có nội dung.",
    brokenTransform: { find: "ghiChu.remove();", replace: "banDoc.remove();" },
  },
  {
    id: "debug-update-target",
    title: "HANDLE: sửa thông báo thay vì sửa đối tượng",
    step: 3,
    lessonId: "p13",
    kind: "code",
    symptom:
      "Bản đọc có thể hiện nội dung mới nhưng ghi chú gốc vẫn giữ nội dung cũ; bấm Đọc lại thấy lệch.",
    cause:
      "Nhánh UPDATE gán nội dung vào trangThai thay vì ghiChu, tạo cảm giác thành công mà dữ liệu không đổi.",
    diagnose: [
      "Tạo A, sửa thành B, rồi bấm Đọc lại.",
      "So cả #ghi-chu và #ban-doc, không chỉ thông báo thành công.",
      "Lần theo biến của đối tượng cần UPDATE trong bảng CRUD.",
    ],
    hint: "Phản hồi thành công không thay thế việc cập nhật nguồn dữ liệu thật.",
    solution:
      "Gán ghiChu.textContent = noiDung; sau đó cập nhật banDoc và thông báo trạng thái.",
    brokenTransform: {
      find: "ghiChu.textContent = noiDung;\n  banDoc.textContent = noiDung;",
      replace:
        "trangThai.textContent = noiDung;\n  banDoc.textContent = noiDung;",
    },
  },
  {
    id: "debug-read-draft",
    title: "READ: nhầm bản nháp với dữ liệu đã lưu",
    step: 3,
    lessonId: "p13",
    kind: "code",
    symptom:
      "Tạo ghi chú A, gõ B nhưng chưa Sửa; bấm Đọc lại cho B dù ghi chú thật vẫn là A.",
    cause:
      "READ lấy value của textarea thay vì textContent của phần tử ghi chú đã lưu.",
    diagnose: [
      "Thực hiện chuỗi Tạo A → nhập B → Đọc mà không bấm Sửa.",
      "Xác định textarea là bản nháp hay đối tượng đã lưu.",
      "READ phải truy vấn ghiChu và xử lý trường hợp chưa có.",
    ],
    hint: "Trong CRUD, đầu vào chưa lưu không phải nguồn của thao tác READ.",
    solution:
      "Dùng ghiChu ? ghiChu.textContent : 'Chưa có nội dung để đọc.' cho nội dung bản đọc.",
    brokenTransform: {
      find: "banDoc.textContent = ghiChu ? ghiChu.textContent : 'Chưa có nội dung để đọc.';",
      replace: "banDoc.textContent = oNoiDung.value;",
    },
  },
  {
    id: "debug-dynamic-listener",
    title: "LISTEN: nút tạo động chưa có listener",
    step: 2,
    lessonId: "p21",
    kind: "code",
    symptom:
      "Thêm được công việc mới, đọc/xóa còn hoạt động nhưng nút Sửa trên mục mới không phản hồi.",
    cause:
      "Nút Sửa được tạo bên trong themCongViec nhưng thiếu đăng ký click cho chính nút đó. Listener của các nút khác không tự áp dụng cho nó.",
    diagnose: [
      "Thêm hai công việc rồi thử Sửa riêng từng mục để loại trừ lỗi nhầm đối tượng.",
      "Tìm nơi createElement tạo nutSua và xem listener có được gắn vào nút mới hay không.",
      "Gắn hàm suaCongViec trong luồng tạo mục; event delegation là lựa chọn khác ở bài nâng cao, không cần dùng vội.",
    ],
    hint: "Phần tử chưa tồn tại lúc trang khởi động; có thể gắn listener ngay khi tạo nó.",
    solution:
      "Trong themCongViec, giữ nutSua.addEventListener('click', suaCongViec); sau khi tạo nutSua. Hàm xử lý có tên vẫn thuộc HANDLE, còn đăng ký nằm trong luồng tạo phần tử động.",
    brokenTransform: {
      find: "nutSua.addEventListener('click', suaCongViec);",
      replace: "// TODO: gắn listener cho nút Sửa vừa tạo.",
    },
  },
];
