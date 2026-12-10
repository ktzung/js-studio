# Hợp đồng dữ liệu tác giả

ESM: mỗi part export `LESSONS` (mảng). Không import DOM hoặc phần khác. Mỗi chuyên đề có:

```js
{
 id:'f-runtime', order:1, group:'Khởi đầu', title:'...', summary:'...',
 outcomes:['...','...','...'],
 sections:[{heading:'...',paragraphs:['Giải thích đầy đủ bằng tiếng Việt...','...'],bullets:['...'],table:{headers:['...'],rows:[['...']]}}],
 examples:[{id:'f-runtime-e1',title:'...',code:'console.log(...)',expected:['Chuỗi console mong đợi'],explanation:['...','...'],experiment:'Hãy đổi... để kiểm tra...',waitMs:0,runnable:true}],
 pitfalls:[{mistake:'...',why:'...',fix:'...'}, ...],
 exercise:{title:'...',task:'...',starter:'mã JS hợp lệ đang sai hoặc TODO',solution:'mã đúng',expected:['console cần có'],hint:'...',explanation:'...',waitMs:0},
 checks:[{question:'...',options:['đúng','nhiễu','nhiễu','nhiễu'],answer:0,explanation:'...'}, ...],
 labIds:['ID lab hiện có'], sourceRefs:[{title:'MDN ...',url:'https://developer.mozilla.org/...'}], referenceDays:[1]
}
```

Các trường bullets/table là tùy chọn. 3+sections, 2+examples, 2+pitfalls, đúng3checks và 1exercise/chuyên đề. Giải thích 350–600 từ/chuyên đề (không tính mã) theo nhu cầu, có khái niệm/cơ chế/cú pháp và tình huống dùng; không lấp dung lượng bằng đoạn khuôn mẫu. Ví dụ có đầu vào và kết quả rõ ràng, tên sách/bài toán tự biên soạn.

`expected` kiểm tra substring console, tương thích runner: console.log mỗi đối số ghép bằng một khoảng trắng; object/array thành JSON.stringify; undefined thành 'undefined'. Dùng JSON.stringify rõ ràng nếu cần kết quả ổn định. Không dùng Date.now/random/locale không xác định; Date dùng ISO/UTC cố định. Nếu timer/Promise có waitMs=100 hoặc400. DOM bài26–28 dùng markup chung khi chạy: `<h2 id="title">Nhà sách Sao Mai</h2><button id="action">Thử tương tác</button><input id="name" value="An"><ul id="list"><li>Dế Mèn</li><li>Mắt biếc</li></ul><output id="result"></output><form id="demo-form"><input name="reader" value="Linh"><button>Gửi</button></form>`; ví dụ có thể tự click/dispatch event để tạo kết quả kiểm tra nhưng còn cho sinh viên click sau đó.

Sandbox: studioStorage là localStorage-like trong bộ nhớ, đặt lại mỗi lần chạy; studioFetch('/books'|'/missing'|'/error') mô phỏng trả {ok,status,json()} sau200ms. Mạng thật bị chặn. Module import/export bị runner từ chối: ví dụ nhiều tệp dùng runnable:false và giải thích cách chạy với type=module ngoài sandbox; phải có ít nhất1ví dụ khác chạy được trong chuyên đề24.

Các ID lab hợp lệ: js-value,js-number,js-condition,js-array,dom-select,dom-all,dom-closest,dom-live,dom-text,dom-class,dom-attribute,dom-dataset,nodes-create,nodes-remove,nodes-template,nodes-fragment,event-counter,event-input,event-bubble,event-target,event-delegation,event-key,form-submit,form-data,form-validation,form-checkbox,form-dependent,state-counter,state-filter,state-sort,state-storage,state-tabs,async-timer,async-order,async-fetch,async-error.

Biên soạn gốc theo kiến thức JavaScript, chỉ đối chiếu phạm vi 30 Days; không sao chép hay dịch sát các bài nguồn. Tham khảo API chính xác từ MDN. Có thể dùng dạng "chỉ đọc" với runnable:false khi cần, phải ghi rõ ở explanation. Bài tự làm phải có solution chạy được và expected không được thỏa bởi starter.
