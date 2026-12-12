import {
  FOUNDATIONS,
  FOUNDATION_GROUPS,
  FOUNDATION_HTML,
  REFERENCE_URL,
} from "./foundations.js";
import { createEditor, highlightCode } from "../src/editor.js";
import { launch } from "../src/runner.js";
import {
  createStudyState,
  answerStudyQuestion,
  studyComplete,
  retryStudyQuestion,
} from "./foundations-state.js";

export function createFoundationsReader({
  shell,
  esc,
  labs,
  getDone,
  onComplete,
  toast,
  onDirty = () => {},
}) {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  let active = null,
    editor = null,
    run = null,
    check = null,
    generation = 0,
    revision = 0,
    logs = [],
    example = null,
    formatter = null;
  const quizStates = new Map();
  function dispose() {
    generation++;
    editor?.destroy();
    editor = null;
    run?.stop();
    check?.stop();
    run = check = null;
    active = null;
    onDirty(false);
  }
  function doneCount() {
    return FOUNDATIONS.filter((l) => getDone().includes(l.id)).length;
  }
  function renderLibrary() {
    shell(
      "nen-tang",
      `<section class="foundation-intro"><div><span class="eyebrow">ĐỌC HIỂU NGÔN NGỮ, RỒI ĐIỀU KHIỂN DOM</span><h1>Nền tảng JavaScript.</h1><p>Học từ khái niệm đến cơ chế, chạy ví dụ để kiểm chứng, rồi vận dụng vào Studio. ${FOUNDATIONS.length} chuyên đề nối thành một mạch từ cú pháp đầu tiên đến sự kiện và biểu mẫu.</p></div><div class="foundation-progress"><strong>${doneCount()}<small>/${FOUNDATIONS.length}</small></strong><span>chuyên đề đã vượt tự kiểm tra</span><a class="btn" href="#nen-tang/${FOUNDATIONS.find((l) => !getDone().includes(l.id))?.id || FOUNDATIONS[0]?.id}">${doneCount() ? "Tiếp tục học" : "Bắt đầu từ nền tảng"}</a></div></section><div class="foundation-path" aria-label="Mạch học"><span>Hiểu giá trị</span><b>→</b><span>Viết logic</span><b>→</b><span>Tổ chức dữ liệu</span><b>→</b><span>Quản lý bất đồng bộ</span><b>→</b><span>Tương tác với DOM</span></div><div class="library-filters"><label>Tìm kiến thức<input type="search" id="foundation-search" placeholder="scope, mảng, closure, Promise…"></label><label>Nhóm kiến thức<select id="foundation-group"><option value="all">Tất cả nhóm</option>${FOUNDATION_GROUPS.map((g) => `<option>${esc(g)}</option>`).join("")}</select></label></div><p id="foundation-count" class="muted"></p><div id="foundation-library" class="foundation-library"></div><aside class="foundation-reference"><b>Cách dùng học liệu</b><p>Mỗi chuyên đề có lý thuyết, ví dụ có thể thay đầu vào, lỗi thường gặp, một bài tự làm và ba câu hỏi tự kiểm tra. Phạm vi tham khảo <a href="${REFERENCE_URL}" target="_blank" rel="noopener">30 Days of JavaScript · Asabeneh Yetayeh</a>; các diễn giải, ví dụ và bài tập tiếng Việt được biên soạn cho JS Studio.</p><p>Có thể học theo thứ tự hoặc mở kiến thức tiên quyết ngay từ các thí nghiệm DOM. Tiến độ nền tảng được lưu cùng tiến độ Studio trên thiết bị.</p></aside>`,
    );
    filterLibrary();
  }
  function filterLibrary() {
    const term = ($("#foundation-search")?.value || "")
        .trim()
        .toLocaleLowerCase("vi"),
      group = $("#foundation-group")?.value || "all";
    const list = FOUNDATIONS.filter(
      (l) =>
        (group === "all" || l.group === group) &&
        (
          l.title +
          " " +
          l.summary +
          " " +
          l.sections.map((s) => s.heading).join(" ")
        )
          .toLocaleLowerCase("vi")
          .includes(term),
    );
    $("#foundation-count").textContent =
      list.length + " chuyên đề phù hợp · " + doneCount() + " đã hoàn thành";
    $("#foundation-library").innerHTML =
      FOUNDATION_GROUPS.map((g) => {
        const rows = list.filter((l) => l.group === g);
        return rows.length
          ? `<section class="foundation-group"><h2>${esc(g)}</h2>${rows.map((l) => `<a class="foundation-row" href="#nen-tang/${l.id}"><span class="foundation-number">${String(l.order).padStart(2, "0")}</span><span><strong>${esc(l.title)}</strong><small>${esc(l.summary)}</small></span><span class="foundation-row-status">${getDone().includes(l.id) ? "✓ Đã đạt" : l.examples.length + " ví dụ · 1 bài tự làm"}</span></a>`).join("")}</section>`
          : "";
      }).join("") ||
      '<p class="empty">Chưa tìm thấy chuyên đề. Hãy dùng từ khóa ngắn hơn hoặc bỏ bộ lọc.</p>';
  }
  const sectionHTML = (s, i) =>
    `<section class="foundation-section" id="theory-section-${i}"><h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}${s.bullets?.length ? "<ul>" + s.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>" : ""}${s.table ? `<div class="theory-table-wrap"><table><thead><tr>${s.table.headers.map((h) => '<th scope="col">' + esc(h) + "</th>").join("")}</tr></thead><tbody>${s.table.rows.map((r) => "<tr>" + r.map((c) => "<td>" + esc(c) + "</td>").join("") + "</tr>").join("")}</tbody></table></div>` : ""}</section>`;
  function showLesson(id) {
    const lesson = FOUNDATIONS.find((l) => l.id === id);
    if (!lesson) {
      renderLibrary();
      return;
    }
    const index = FOUNDATIONS.indexOf(lesson),
      state = quizStates.get(id) || createStudyState(lesson);
    quizStates.set(id, state);
    shell(
      "nen-tang",
      `<article class="theory-reader"><div class="theory-breadcrumb"><a href="#nen-tang">Nền tảng JavaScript</a><span>/</span><span>${esc(lesson.group)} · ${lesson.order}/${FOUNDATIONS.length}</span></div><header class="theory-title"><span class="eyebrow">CHUYÊN ĐỀ ${String(lesson.order).padStart(2, "0")}</span><h1>${esc(lesson.title)}</h1><p>${esc(lesson.summary)}</p><label class="theory-picker">Chuyển chuyên đề<select id="foundation-picker">${FOUNDATIONS.map((l) => `<option value="${l.id}" ${l.id === id ? "selected" : ""}>${l.order}. ${esc(l.title)}</option>`).join("")}</select></label></header><section class="theory-outcomes"><h2>Sau chuyên đề này, bạn có thể</h2><ul>${lesson.outcomes.map((o) => "<li>" + esc(o) + "</li>").join("")}</ul></section><nav class="theory-toc" aria-label="Mục lục chuyên đề">${lesson.sections.map((s, i) => `<button data-action="foundation-jump" data-target="theory-section-${i}">${esc(s.heading)}</button>`).join("")}<button data-action="foundation-jump" data-target="theory-examples">Ví dụ</button><button data-action="foundation-jump" data-target="theory-exercise">Tự làm</button><button data-action="foundation-jump" data-target="theory-checks">Tự kiểm tra</button></nav><div class="theory-reading">${lesson.sections.map(sectionHTML).join("")}</div><section class="foundation-section theory-examples" id="theory-examples"><h2>Chạy ví dụ để hiểu cơ chế</h2><p>Đọc mã và dự đoán trước khi mở kết quả. Chọn một ví dụ để sửa và chạy trong phòng thử phía dưới.</p>${lesson.examples.map((e, i) => `<article class="theory-example"><h3>${i + 1}. ${esc(e.title)}</h3><pre class="foundation-code" data-example-code="${i}"></pre><div class="theory-explanation">${e.explanation.map((p) => "<p>" + esc(p) + "</p>").join("")}</div><details class="expected-output"><summary>Đối chiếu kết quả dự kiến</summary><pre>${esc(e.expected.join("\n"))}</pre></details><p class="try-change"><b>Thay đổi để thử:</b> ${esc(e.experiment)}</p>${e.runnable === false ? '<p class="readonly-example">Ví dụ nhiều tệp: đọc cách tổ chức và chạy bằng môi trường module được mô tả; phòng thử hiện chạy script trong trình duyệt.</p>' : `<button class="btn secondary" data-action="foundation-example" data-index="${i}">Sửa và chạy ví dụ ${i + 1}</button>`}</article>`).join("")}</section><section class="foundation-playground" id="foundation-playground" aria-label="Phòng thử nền tảng"><div class="foundation-playground-top"><div><span class="eyebrow">PHÒNG THỬ VÍ DỤ</span><h2 id="foundation-example-title"></h2></div><button class="quiet" data-action="foundation-format">Định dạng</button></div><div class="foundation-run-toolbar"><button class="btn" data-action="foundation-run">Chạy JavaScript</button><button class="btn secondary" data-action="foundation-check">Kiểm tra kết quả</button><button class="quiet" data-action="foundation-reset">Đặt lại mã</button><span id="foundation-run-state" role="status"></span></div><div class="foundation-code-grid"><section class="foundation-editor"><div id="foundation-editor"></div></section><section class="foundation-output"><div class="foundation-console-title">Console · kết quả thực thi thật</div><div id="foundation-console" role="log" aria-live="polite"></div><details class="foundation-dom" ${lesson.order >= 26 ? "open" : ""}><summary>Xem giao diện DOM</summary><div id="foundation-preview"></div></details></section></div><div id="foundation-run-feedback" role="status"></div><p class="foundation-sandbox-note">Chạy lại tạo một DOM mới. Mạng thật bị chặn; studioFetch và studioStorage là tiện ích mô phỏng, được phân biệt với API trình duyệt trong lý thuyết.</p></section><section class="foundation-section theory-pitfalls"><h2>Lỗi thường gặp và cách sửa</h2>${lesson.pitfalls.map((p) => `<div class="theory-pitfall"><h3>${esc(p.mistake)}</h3><p><b>Vì sao:</b> ${esc(p.why)}</p><p><b>Cách sửa:</b> ${esc(p.fix)}</p></div>`).join("")}</section><section class="foundation-section theory-exercise" id="theory-exercise"><span class="eyebrow">VẬN DỤNG KIẾN THỨC</span><h2>${esc(lesson.exercise.title)}</h2><p>${esc(lesson.exercise.task)}</p><button class="btn" data-action="foundation-exercise">Mở bài tự làm</button><details><summary>Gợi ý</summary><p>${esc(lesson.exercise.hint)}</p></details><details><summary>Lời giải tham khảo & giải thích</summary><pre id="foundation-solution-code" class="foundation-code"></pre><p>${esc(lesson.exercise.explanation)}</p><button class="btn secondary" data-action="foundation-solution">Thử mã lời giải</button></details></section><section class="foundation-section" id="theory-checks"><span class="eyebrow">HIỂU CƠ CHẾ TRƯỚC KHI CHUYỂN BÀI</span><h2>Tự kiểm tra kiến thức</h2><p>Trả lời đúng cả ba câu để ghi nhận hoàn thành chuyên đề. Nếu chọn sai, đọc giải thích rồi thử lại.</p><div id="foundation-quiz"></div><div id="foundation-completion" role="status"></div></section><section class="foundation-section foundation-bridges"><h2>Vận dụng trong Studio</h2><p>Quan sát kiến thức vừa học tác động lên giao diện và DOM.</p><div>${lesson.labIds
        .map((id) => labs.find((l) => l.id === id))
        .filter(Boolean)
        .map(
          (l) =>
            `<a href="#hoc/${l.id}"><code>JS–DOM</code><span>${esc(l.title)}</span></a>`,
        )
        .join(
          "",
        )}</div></section><section class="theory-sources"><h2>Tài liệu đối chiếu</h2><ul>${lesson.sourceRefs.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></li>`).join("")}${lesson.referenceDays.length ? `<li><a href="${REFERENCE_URL}" target="_blank" rel="noopener">30 Days of JavaScript · phạm vi ngày ${lesson.referenceDays.join(", ")}</a></li>` : "<li>Chuyên đề mở rộng của JS Studio; đối chiếu tài liệu MDN ở trên.</li>"}</ul></section><nav class="theory-bottom-nav" aria-label="Điều hướng chuyên đề">${index > 0 ? `<a href="#nen-tang/${FOUNDATIONS[index - 1].id}"><small>Chuyên đề trước</small>${esc(FOUNDATIONS[index - 1].title)}</a>` : '<a href="#nen-tang">Xem toàn bộ nền tảng</a>'}${index < FOUNDATIONS.length - 1 ? `<a href="#nen-tang/${FOUNDATIONS[index + 1].id}"><small>Chuyên đề tiếp theo</small>${esc(FOUNDATIONS[index + 1].title)}</a>` : '<a href="#hoc">Mở các thí nghiệm JS–DOM</a>'}</nav></article>`,
      id,
    );
    active = lesson;
    lesson.examples.forEach((e, i) =>
      highlightCode($(`[data-example-code="${i}"]`), e.code),
    );
    highlightCode($("#foundation-solution-code"), lesson.exercise.solution);
    paintQuiz();
    selectExample(
      lesson.examples.find((e) => e.runnable !== false),
      false,
    );
  }
  function selectExample(item, scroll = true, kind = "example") {
    if (!active || !item) return;
    editor?.destroy();
    run?.stop();
    check?.stop();
    run = check = null;
    revision++;
    logs = [];
    example = { ...item, kind, initialCode: item.code || item.starter };
    $("#foundation-editor").innerHTML = "";
    $("#foundation-example-title").textContent = item.title;
    $("#foundation-run-feedback").innerHTML = "";
    editor = createEditor(
      $("#foundation-editor"),
      { js: example.initialCode, html: FOUNDATION_HTML, css: "" },
      () => {
        revision++;
        onDirty(true);
        $("#foundation-run-state").textContent =
          "Mã đã đổi · bấm Chạy để kiểm chứng";
      },
      runCode,
    );
    runCode();
    if (scroll)
      $("#foundation-playground").scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  function paintConsole() {
    if ($("#foundation-console"))
      $("#foundation-console").innerHTML = logs.length
        ? logs
            .map(
              (l) =>
                `<div class="console-line ${esc(l.level)}"><b>${esc(l.level)}</b><code>${esc(l.text)}</code></div>`,
            )
            .join("")
        : '<p class="inspector-empty">Chưa có console.log. Hãy thêm lệnh in để quan sát một giá trị.</p>';
  }
  function runCode() {
    if (!editor || !active) return;
    onDirty(false);
    run?.stop();
    logs = [];
    paintConsole();
    $("#foundation-preview").innerHTML = "";
    $("#foundation-run-feedback").innerHTML = "";
    $("#foundation-run-state").textContent = "Đang khởi tạo…";
    try {
      run = launch($("#foundation-preview"), editor.get(), {
        onMessage(type, data) {
          if (type === "console") {
            logs = [...logs, data].slice(-100);
            paintConsole();
          }
          if (
            type === "ready" &&
            $("#foundation-run-state")?.textContent === "Đang khởi tạo…"
          )
            $("#foundation-run-state").textContent =
              "Đã chạy · thử đổi đầu vào";
          if (type === "runtime-error")
            $("#foundation-run-state").textContent =
              "Có lỗi thực thi · đọc Console";
        },
      });
    } catch (e) {
      logs.push({ level: "error", text: e.message });
      paintConsole();
      $("#foundation-run-state").textContent = "Chưa chạy được mã";
    }
  }
  async function checkCode() {
    if (!editor || check || !active) return;
    const epoch = generation,
      version = revision,
      selected = example,
      button = $('[data-action="foundation-check"]');
    button.disabled = true;
    let local;
    try {
      local = launch(document.body, editor.get(), {
        hidden: true,
        tests: [
          {
            name:
              selected.kind === "exercise"
                ? "Kết quả bài tự làm"
                : "Kết quả ví dụ",
            actions: selected.waitMs
              ? [{ type: "wait", ms: selected.waitMs }]
              : [],
            exactLogs: selected.expected,
          },
        ],
      });
      check = local;
      const results = await local.report;
      if (epoch !== generation || version !== revision) return;
      const passed = results.length === 1 && results[0].pass;
      $("#foundation-run-feedback").innerHTML =
        `<div class="feedback ${passed ? "good" : "bad"}"><b>${passed ? "✓ Kết quả đạt yêu cầu" : "Chưa đạt kết quả mong đợi"}</b><p>${passed ? "Hãy giải thích vì sao mã cho kết quả này, rồi thử một đầu vào khác." : esc(results[0]?.error || "Kiểm tra lại mã và Console.")}</p></div>`;
    } catch (e) {
      if (epoch === generation && version === revision)
        $("#foundation-run-feedback").innerHTML =
          '<div class="feedback bad">' + esc(e.message) + "</div>";
    } finally {
      local?.stop();
      if (check === local) check = null;
      if (button.isConnected && !check) button.disabled = false;
    }
  }
  function paintQuiz() {
    if (!active) return;
    const state = quizStates.get(active.id);
    $("#foundation-quiz").innerHTML = active.checks
      .map((q, i) => {
        const selected = state.answers[i],
          correct = selected === q.answer;
        return `<article class="foundation-question"><h3>${i + 1}. ${esc(q.question)}</h3><div class="foundation-choices">${state.orders[i].map((o, j) => `<button data-action="foundation-answer" data-question="${i}" data-option="${o.original}" ${selected !== null ? "disabled" : ""} class="${selected === o.original ? (correct ? "correct" : "wrong") : ""}"><b>${String.fromCharCode(65 + j)}</b><span>${esc(o.text)}</span></button>`).join("")}</div>${selected !== null ? `<p class="foundation-answer-feedback ${correct ? "good" : "bad"}"><strong>${correct ? "✓ Chính xác." : "× Chưa đúng."}</strong> ${esc(q.explanation)}</p>${!correct ? `<button class="quiet" data-action="foundation-retry" data-question="${i}">Thử lại câu ${i + 1}</button>` : ""}` : ""}</article>`;
      })
      .join("");
    const passed = studyComplete(active, state);
    if (passed) {
      onComplete(active, state.assisted);
      $("#foundation-completion").innerHTML =
        '<p class="foundation-passed">✓ Đã vượt tự kiểm tra và lưu tiến độ chuyên đề.</p>';
    } else
      $("#foundation-completion").textContent = getDone().includes(active.id)
        ? "✓ Bạn đã hoàn thành chuyên đề này trước đó. Có thể làm lại để ôn tập."
        : "";
  }
  function handleClick(button) {
    const action = button.dataset.action;
    if (!action?.startsWith("foundation-")) return false;
    if (action === "foundation-jump")
      $("#" + button.dataset.target)?.scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    if (action === "foundation-example")
      selectExample(active.examples[Number(button.dataset.index)]);
    if (action === "foundation-exercise")
      selectExample(
        { ...active.exercise, code: active.exercise.starter },
        true,
        "exercise",
      );
    if (action === "foundation-solution") {
      quizStates.get(active.id).assisted = true;
      selectExample(
        { ...active.exercise, code: active.exercise.solution },
        true,
        "exercise",
      );
    }
    if (action === "foundation-run") runCode();
    if (action === "foundation-check") checkCode();
    if (action === "foundation-reset")
      selectExample(
        { ...example, code: example.initialCode },
        false,
        example.kind,
      );
    if (action === "foundation-answer") {
      const q = Number(button.dataset.question),
        option = Number(button.dataset.option),
        state = quizStates.get(active.id);
      if (answerStudyQuestion(active, state, q, option)) paintQuiz();
    }
    if (action === "foundation-retry") {
      retryStudyQuestion(
        active,
        quizStates.get(active.id),
        Number(button.dataset.question),
      );
      paintQuiz();
    }
    if (action === "foundation-format") formatCode(button);
    return true;
  }
  async function formatCode(button) {
    if (!editor) return;
    const epoch = generation,
      version = revision,
      source = editor.get().js;
    button.disabled = true;
    try {
      formatter ??= await import("./formatter.js");
      const result = await formatter.formatCode(source, "js");
      if (epoch === generation && version === revision) {
        editor.replace("js", result.trimEnd());
        toast("Đã định dạng ví dụ JavaScript.");
      }
    } catch {
      toast("Chưa định dạng được. Hãy kiểm tra cú pháp JavaScript.");
    } finally {
      if (button.isConnected) button.disabled = false;
    }
  }
  function handleInput(id) {
    if (id === "foundation-search" || id === "foundation-group")
      filterLibrary();
  }
  function handleChange(target) {
    if (target.id === "foundation-group") filterLibrary();
    if (target.id === "foundation-picker")
      location.hash = "#nen-tang/" + target.value;
  }
  return {
    renderLibrary,
    showLesson,
    handleClick,
    handleInput,
    handleChange,
    dispose,
    resetProgress: () => quizStates.clear(),
  };
}
