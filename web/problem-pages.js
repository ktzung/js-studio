import { DICTIONARY } from "./dictionary.js";
import { PROBLEMS, LEVELS } from "./problems/index.js";
import { FOUNDATIONS, FOUNDATION_GROUPS } from "./foundations.js";
import { writeDraft } from "./problem-state.js";

export function createProblemPages({ shell, esc, modal, toast }) {
  const $ = (s) => document.querySelector(s);
  let termContext = null,
    currentDictionary = null,
    debugCases = [];
  function setDebugCases(cases) {
    debugCases = cases;
  }
  function term(entry, lesson = null) {
    termContext = lesson;
    if (Array.isArray(entry)) {
      modal(
        `<h2>Chọn đúng ngữ cảnh của thuật ngữ</h2><p>Cùng một tên có thể thuộc các đối tượng khác nhau.</p><div class="problem-term-chips">${entry.map((e) => `<button data-action="page-term" data-term="${esc(e.id)}">${esc(e.term)} · ${esc(e.meaning)}</button>`).join("")}</div>`,
      );
      return;
    }
    currentDictionary = entry;
    const mapping = lesson?.eventMappings.find(
      (e) =>
        e.handler.includes(entry.term) ||
        e.event === entry.term ||
        e.element.includes(entry.term),
    );
    modal(
      `<article class="dictionary-detail"><span class="eyebrow">TỪ ĐIỂN THEO NGỮ CẢNH · ${esc(entry.category)}</span><h2><code>${esc(entry.term)}</code></h2><p class="dictionary-pronunciation">Cách đọc: ${esc(entry.pronunciation)}</p><h3>${esc(entry.meaning)}</h3><p>${esc(entry.explanation)}</p><h3>Cú pháp</h3><pre>${esc(entry.syntax)}</pre><h3>Tham số</h3>${entry.parameters.length ? `<dl>${entry.parameters.map((p) => `<dt><code>${esc(p.name)}</code></dt><dd>${esc(p.description)}</dd>`).join("")}</dl>` : "<p>Không có tham số truyền vào cho mục này.</p>"}<p><b>Giá trị trả về:</b> ${esc(entry.returns)}</p><h3>Ví dụ tối giản</h3><pre>${esc(entry.example)}</pre><h3>Vai trò ${lesson ? "trong “" + esc(lesson.title) + "”" : "trong bài toán DOM"}</h3><p>${esc(entry.context)}${mapping ? " Trong bài này: " + esc(mapping.element + " → " + mapping.event + " → " + mapping.handler + " → " + mapping.result) : ""}</p><p><b>Thuộc STEP:</b> ${entry.steps.map((n) => ["", "1 SELECT", "2 LISTEN", "3 HANDLE"][n]).join(" · ")}</p><p><b>Lỗi thường gặp:</b> ${esc(entry.mistake)}</p><h3>Kiến thức liên quan</h3><div class="problem-term-chips">${entry.related
        .map((id) => DICTIONARY.find((e) => e.id === id))
        .filter(Boolean)
        .map(
          (e) =>
            `<button data-action="page-term" data-term="${esc(e.id)}">${esc(e.term)}</button>`,
        )
        .join(
          "",
        )}</div><p><a href="${esc(entry.url)}" target="_blank" rel="noopener">Tài liệu chính thống MDN ↗</a></p>${entry.foundationIds
        .map((id) => FOUNDATIONS.find((f) => f.id === id))
        .filter(Boolean)
        .map(
          (f) =>
            `<p><a href="#nen-tang/${f.id}" data-action="close">Học bản chất: ${esc(f.title)} →</a></p>`,
        )
        .join("")}</article>`,
    );
  }
  function dictionary() {
    shell(
      "tu-dien",
      `<section class="support-heading"><span class="eyebrow">HIỂU TỪNG TỪ, DÙNG ĐÚNG NGỮ CẢNH</span><h1>Từ điển JavaScript tương tác</h1><p>${DICTIONARY.length} mục biên soạn sẵn, có ví dụ, lỗi thường gặp và nguồn MDN. Trong vùng mã, Alt + nhấn một từ khóa hoặc dùng các nút thuật ngữ dưới bài để tra cứu bằng chuột hay bàn phím.</p></section><div class="problem-filters"><label>Tìm thuật ngữ<input type="search" id="dictionary-search" placeholder="textContent, callback, JSON…"></label><label>Phân loại<select id="dictionary-category"><option value="all">Tất cả</option>${[...new Set(DICTIONARY.map((e) => e.category))].map((c) => `<option>${esc(c)}</option>`).join("")}</select></label><label>Thuộc bước<select id="dictionary-step"><option value="all">Tất cả STEP</option><option value="1">1 · SELECT</option><option value="2">2 · LISTEN</option><option value="3">3 · HANDLE</option></select></label></div><p id="dictionary-count" role="status"></p><div id="dictionary-list" class="dictionary-list"></div>`,
    );
    filterDictionary();
  }
  function filterDictionary() {
    if (!$("#dictionary-list")) return;
    const text = ($("#dictionary-search").value || "").toLocaleLowerCase("vi"),
      category = $("#dictionary-category").value,
      step = $("#dictionary-step").value;
    const result = DICTIONARY.filter(
      (e) =>
        (e.term + " " + e.meaning + " " + e.explanation)
          .toLocaleLowerCase("vi")
          .includes(text) &&
        (category === "all" || category === e.category) &&
        (step === "all" || e.steps.includes(Number(step))),
    );
    $("#dictionary-count").textContent = result.length + " thuật ngữ phù hợp";
    $("#dictionary-list").innerHTML =
      result
        .map(
          (e) =>
            `<button data-action="page-term" data-term="${esc(e.id)}"><code>${esc(e.term)}</code><strong>${esc(e.meaning)}</strong><small>${esc(e.category)} · STEP ${e.steps.join(" / ")}</small></button>`,
        )
        .join("") ||
      '<p class="empty">Chưa có kết quả; thử một từ khóa ngắn hơn.</p>';
  }
  function map() {
    shell(
      "ban-do",
      `<section class="support-heading"><span class="eyebrow">JS BEHIND THE CODE</span><h1>Bản đồ từ bài toán đến ngôn ngữ</h1><p>Khám phá một tương tác, nhận ra khái niệm đã dùng, rồi quay lại đọc cơ chế và vận dụng vào bài toán khác. Mỗi nhánh dưới đây liên kết bài toán thực hành với nền tảng JavaScript.</p></section><div class="knowledge-cycle"><a href="#bai-toan/p13/explore">Bài toán thực tế</a><b>→</b><span class="step-select">SELECT</span><b>→</b><span class="step-listen">LISTEN</span><b>→</b><span class="step-handle">HANDLE</span><b>→</b><a href="#nen-tang">Bản chất ngôn ngữ</a><b>→</b><a href="#bai-toan">Bài toán mới</a></div><div class="knowledge-map">${FOUNDATION_GROUPS.map(
        (group) =>
          `<section><h2>${esc(group)}</h2>${FOUNDATIONS.filter(
            (f) => f.group === group,
          )
            .map((f) => {
              const related = PROBLEMS.filter((p) =>
                p.foundationIds.includes(f.id),
              );
              return `<details class="knowledge-node"><summary>${esc(f.title)}<small>${related.length} bài liên quan</small></summary><p>${esc(f.summary)}</p><p><a href="#nen-tang/${f.id}">Đọc cơ chế và chạy ví dụ →</a></p>${related.length ? `<div>${related.map((p) => `<a href="#bai-toan/${p.id}/guided">${p.number}. ${esc(p.title)}</a>`).join("")}</div>` : "<p>Đọc chuyên đề và dùng ví dụ trong phòng thử để mở rộng; kiến thức này chưa là trọng tâm của bài toán DOM cơ bản.</p>"}</details>`;
            })
            .join("")}</section>`,
      ).join("")}</div>`,
    );
  }
  function debugging() {
    shell(
      "go-loi",
      `<section class="support-heading"><span class="eyebrow">DEBUGGING LAB</span><h1>Tìm lỗi từ đúng bước.</h1><p>SELECT có tìm đúng phần tử? LISTEN có nối đúng sự kiện? HANDLE có đọc, kiểm tra và cập nhật đúng dữ liệu? Mỗi tình huống có triệu chứng và hướng chẩn đoán trước khi mở lời giải.</p></section><div class="problem-step-tabs"><span class="step-select">1 · SELECT</span><span class="step-listen">2 · LISTEN</span><span class="step-handle">3 · HANDLE</span></div><div class="debug-case-list">${debugCases.map((c) => `<article><span class="eyebrow">STEP ${c.step} · ${c.kind === "diagnosis" ? "CHẨN ĐOÁN TỆP HTML" : "SỬA MÃ CHẠY THẬT"}</span><h2>${esc(c.title)}</h2><p><b>Triệu chứng:</b> ${esc(c.symptom)}</p><ol>${c.diagnose.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><details><summary>Gợi ý</summary><p>${esc(c.hint)}</p></details><details><summary>Nguyên nhân & lời giải</summary><p>${esc(c.cause)}</p><pre>${esc(c.solution)}</pre></details>${c.kind === "code" ? `<button class="btn secondary" data-action="page-debug" data-debug="${esc(c.id)}">Mở mã lỗi để sửa</button>` : `<p>Môi trường Studio nạp JS riêng trong sandbox; tình huống này phân tích tệp HTML độc lập, không giả lập lỗi liên kết tệp bằng kết quả dựng sẵn.</p>${c.sourceBad ? `<h3>HTML đang lỗi</h3><pre>${esc(c.sourceBad)}</pre><details><summary>HTML đã sửa</summary><pre>${esc(c.sourceGood)}</pre></details>` : ""}`}<a href="#bai-toan/${c.lessonId}/guided">Đối chiếu bài liên quan →</a></article>`).join("")}</div>`,
    );
  }
  function teacher() {
    shell(
      "giao-vien",
      `<section class="support-heading"><span class="eyebrow">TEACHER MODE · HỌC LIỆU CÔNG KHAI</span><h1>Một bài toán, nhiều cách dẫn dắt.</h1><p>Chọn bài để trình chiếu, mở HTML và JavaScript song song, diễn giải từng STEP hoặc chỉ chia sẻ yêu cầu. Xuất đề dạng in, rubric, starter và mã hoàn chỉnh ngay trong Công cụ giảng viên của bài.</p></section><section class="teacher-workflow"><h2>Chu trình một buổi học</h2><ol><li><b>Khám phá:</b> cho lớp thao tác sản phẩm trước khi đọc mã.</li><li><b>Phân tích:</b> xác định đối tượng CRUD, UI Anatomy và Event Mapping.</li><li><b>Hướng dẫn:</b> chọn từng STEP, đối chiếu HTML/JS và trace quan sát thực tế.</li><li><b>Thực hành:</b> phát starter, dùng bộ kiểm thử hành vi rồi yêu cầu giải thích.</li><li><b>Đánh giá:</b> dùng rubric100 điểm; 50 điểm về hành vi/dữ liệu, 50 điểm về lựa chọn phần tử, sự kiện và tổ chức mã cần giảng viên kiểm tra.</li></ol><p>Học liệu và lời giải là công khai. Chế độ ẩn đáp án phục vụ trình chiếu; không phải cơ chế chống xem mã nguồn hay phân quyền bài nộp.</p></section><div class="teacher-lesson-list">${LEVELS.map(
        (level, i) =>
          `<details ${i === 1 ? "open" : ""}><summary>Level ${i} · ${esc(level)}</summary>${PROBLEMS.filter(
            (p) => p.level === i,
          )
            .map(
              (p) =>
                `<div><strong>${p.number}. ${esc(p.title)}</strong><a href="#bai-toan/${p.id}/guided">Giảng theo STEP</a><a href="#bai-toan/${p.id}/challenge">Phát yêu cầu</a><a href="#bai-toan/${p.id}/review">Ôn tập</a></div>`,
            )
            .join("")}</details>`,
      ).join("")}</div>`,
    );
  }
  function click(button) {
    if (button.dataset.action === "page-term") {
      const found = DICTIONARY.find((e) => e.id === button.dataset.term);
      if (found) {
        $("#modal")?.close();
        term(found, termContext);
      }
      return true;
    }
    if (button.dataset.action === "page-debug") {
      const c = debugCases.find((d) => d.id === button.dataset.debug),
        p = PROBLEMS.find((l) => l.id === c?.lessonId);
      if (!c || !p || !p.js.includes(c.brokenTransform.find)) {
        toast(
          "Mã của bài đã thay đổi; hãy mở bài để chẩn đoán theo hướng dẫn.",
        );
        return true;
      }
      writeDraft(localStorage, p.id, "practice", {
        html: p.html,
        css: p.css || "",
        js: p.js.replace(c.brokenTransform.find, c.brokenTransform.replace),
      });
      location.hash = "#bai-toan/" + p.id + "/practice";
      return true;
    }
    return false;
  }
  function input(target) {
    if (
      ["dictionary-search", "dictionary-category", "dictionary-step"].includes(
        target.id,
      )
    )
      filterDictionary();
  }
  return {
    term,
    dictionary,
    map,
    debugging,
    teacher,
    click,
    input,
    setDebugCases,
  };
}
