import { PROBLEMS, LEVELS, MODES } from "./problems/index.js";
import { DICTIONARY } from "./dictionary.js";
import { FOUNDATIONS } from "./foundations.js";
import { createStudyState } from "./foundations-state.js";
import { createEditor, highlightCode } from "../src/editor.js";
import { launch } from "../src/runner.js";
import { sourceFiles, zipSource } from "../src/source-export.js";
import {
  readDraft,
  writeDraft,
  draftKey,
  domChanges,
  codeSections,
} from "./problem-state.js";

export function createProblemStudio({
  shell,
  esc,
  markDone,
  getDone,
  toast,
  showTerm,
}) {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  let lesson = null,
    mode = "explore",
    editor = null,
    htmlGuide = null,
    jsGuide = null,
    preview = null,
    reference = null,
    checker = null;
  let epoch = 0,
    revision = 0,
    assisted = false,
    saveTimer = null,
    formatter = null;
  let nodes = [],
    previous = [],
    changes = { created: [], updated: [], deleted: [] },
    logs = [],
    events = [],
    trace = [],
    api = [],
    inspector = "dom",
    step = 1;
  let answers = [],
    matching = false,
    ordering = false,
    tested = false;
  let traceCursor = -1;
  let reviewOrders = [];
  let currentEventTrace = [];
  function dispose() {
    flushDraft();
    clearTimeout(saveTimer);
    epoch++;
    editor?.destroy();
    htmlGuide?.destroy();
    jsGuide?.destroy();
    editor = htmlGuide = jsGuide = null;
    preview?.stop();
    reference?.stop();
    checker?.stop();
    preview = reference = checker = null;
    lesson = null;
    document.body.classList.remove(
      "problem-presenting",
      "problem-big-code",
      "problem-studio-active",
    );
  }
  function baseFiles(kind = mode) {
    return {
      html: lesson.html,
      css: lesson.css || "",
      js:
        kind === "practice"
          ? lesson.starterCode
          : kind === "challenge"
            ? "// Bài toán: " +
              lesson.title +
              "\n// STEP 1: SELECT\n\n// STEP 2: LISTEN\n\n// STEP 3: HANDLE\n"
            : lesson.js,
    };
  }
  function flushDraft() {
    if (!editor || !lesson) return;
    const saved = writeDraft(
      localStorage,
      lesson.id,
      mode,
      editor.get(),
      assisted,
    );
    const status = $("#problem-save-state");
    if (status)
      status.textContent = saved
        ? "Đã tự lưu trên thiết bị"
        : "Chưa lưu được · hãy tải mã để giữ lại";
  }
  function list() {
    shell(
      "bai-toan",
      `<section class="problem-intro"><div><span class="eyebrow">LEARN JAVASCRIPT BY DOING</span><h1>Bắt đầu từ một<br>bài toán thật.</h1><p>Chạm vào sản phẩm, tìm phần tử, nối sự kiện và viết hàm xử lý. Quay lại học bản chất JavaScript từ chính đoạn mã vừa tạo.</p><div class="problem-start"><a class="btn" href="#bai-toan/p13/explore">Thử My Notes</a><a href="#bai-toan/p01/explore">Bắt đầu với lời chào →</a></div></div><div class="method-signature" aria-label="Phương pháp ba bước"><span class="step-select"><b>1</b>SELECT<small>Phần tử nào?</small></span><span class="step-listen"><b>2</b>LISTEN<small>Khi nào?</small></span><span class="step-handle"><b>3</b>HANDLE<small>Làm việc gì?</small></span></div></section><section class="problem-library"><div class="problem-library-heading"><h2>Lộ trình ${PROBLEMS.length} bài toán</h2><p>${PROBLEMS.filter((p) => getDone().includes(p.id)).length} bài đã vượt kiểm tra hành vi</p></div><div class="problem-filters"><label>Tìm bài toán<input id="problem-search" type="search" placeholder="ghi chú, giỏ hàng, sự kiện…"></label><label>Cấp độ<select id="problem-level"><option value="all">Tất cả cấp độ</option>${LEVELS.map((l, i) => `<option value="${i}">${i} · ${esc(l)}</option>`).join("")}</select></label><label>Thao tác<select id="problem-crud"><option value="all">Tất cả thao tác</option>${["CREATE", "READ", "UPDATE", "DELETE"].map((o) => `<option>${o}</option>`).join("")}</select></label><label>Kiến thức<input id="problem-concept" type="search" placeholder="function, array, fetch…"></label></div><p id="problem-count" role="status"></p><div id="problem-list"></div></section><aside class="problem-reference"><b>Thực hành trước, hệ thống hóa sau</b><p>Đã có nền tảng? Chọn bài toán phù hợp. Cần giải thích thêm? Mỗi bài liên kết đến <a href="#nen-tang">28 chuyên đề JavaScript</a>, <a href="#tu-dien">từ điển tương tác</a> và <a href="#ban-do">bản đồ kiến thức</a>. Các <a href="#hoc">thí nghiệm JS–DOM</a> cũ và <a href="#kiem-tra">trò chơi 30 câu</a> vẫn truy cập được.</p></aside>`,
    );
    filter();
  }
  function filter() {
    if (!$("#problem-list")) return;
    const term = ($("#problem-search")?.value || "").toLocaleLowerCase("vi"),
      concept = ($("#problem-concept")?.value || "").toLocaleLowerCase("vi");
    const level = $("#problem-level")?.value || "all",
      crud = $("#problem-crud")?.value || "all";
    const result = PROBLEMS.filter(
      (p) =>
        (level === "all" || p.level === Number(level)) &&
        (crud === "all" ||
          p.crudOperations.some((o) => o.operation === crud)) &&
        (p.title + " " + p.description + " " + p.domConcepts.join(" "))
          .toLocaleLowerCase("vi")
          .includes(term) &&
        (p.languageConcepts + " " + p.domConcepts)
          .toLocaleLowerCase("vi")
          .includes(concept),
    );
    $("#problem-count").textContent = result.length + " bài toán phù hợp";
    $("#problem-list").innerHTML =
      LEVELS.map((name, i) => {
        const rows = result.filter((p) => p.level === i);
        return rows.length
          ? `<section class="problem-level"><h3><span>LEVEL ${i}</span>${esc(name)}<small>${rows.length} bài</small></h3>${rows.map((p) => `<a class="problem-row" href="#bai-toan/${p.id}/explore"><b>${String(p.number).padStart(2, "0")}</b><span><strong>${esc(p.title)}</strong><small>${esc(p.description)}</small></span><span>${p.level ? esc(p.crudType.toUpperCase()) + " CRUD" : "DOM"}<small>${p.estimatedTime} phút ${getDone().includes(p.id) ? "· ✓ Đã đạt" : ""}</small></span></a>`).join("")}</section>`
          : "";
      }).join("") ||
      '<p class="empty">Chưa có bài phù hợp. Thử bỏ bớt bộ lọc.</p>';
  }
  function table(headers, rows) {
    return `<div class="problem-table"><table><thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  async function open(id, selectedMode = "explore") {
    const found = PROBLEMS.find((p) => p.id === id);
    if (!found) {
      list();
      return;
    }
    const currentMode =
      MODES.find((m) => m.id === selectedMode)?.id || "explore";
    shell(
      "bai-toan",
      '<p class="studio-loading" role="status">Đang mở mã đã định dạng…</p>',
      id,
    );
    const opening = epoch;
    let prepared = found;
    try {
      formatter ??= await import("./formatter.js");
      prepared = await formatter.formatLesson(found);
    } catch {
      /* Authored code remains usable if the formatter cannot load. */
    }
    if (opening !== epoch) return;
    shell(
      "bai-toan",
      `<article class="problem-lesson" data-mode="${currentMode}">${lessonHeader(found, currentMode)}<div id="problem-mode-body"></div></article>`,
      id,
    );
    lesson = prepared;
    mode = currentMode;
    document.body.classList.toggle(
      "problem-studio-active",
      ["practice", "challenge"].includes(mode),
    );
    step = 1;
    revision = 0;
    assisted = ["explore", "guided", "review"].includes(mode);
    answers = found.checks.map(() => null);
    reviewOrders = createStudyState(found).orders;
    matching = ordering = tested = false;
    nodes = previous = logs = events = trace = api = [];
    changes = { created: [], updated: [], deleted: [] };
    inspector = "dom";
    $("#problem-mode-body").innerHTML =
      mode === "explore"
        ? exploreHTML()
        : mode === "guided"
          ? guidedHTML()
          : mode === "review"
            ? reviewHTML()
            : practiceHTML();
    if (mode === "explore") runExplore();
    else if (mode === "guided") initGuided();
    else if (mode === "review") paintReview();
    else initWorkbench();
  }
  function lessonHeader(p, selected) {
    const index = PROBLEMS.indexOf(p);
    return `<div class="problem-breadcrumb"><a href="#bai-toan">Bài toán thực hành</a><span>/ Level ${p.level} · ${esc(LEVELS[p.level])}</span></div><header class="problem-title"><div><span class="eyebrow">BÀI ${String(p.number).padStart(2, "0")} · ${p.estimatedTime} PHÚT</span><h1>${esc(p.title)}</h1><p>${esc(p.realWorldProblem)}</p></div><div class="problem-lesson-tools"><button data-action="problem-teacher" class="quiet">Công cụ giảng viên</button><button data-action="problem-share" class="quiet">Sao chép liên kết</button><label>Đến bài<select id="problem-picker">${PROBLEMS.map((l) => `<option value="${l.id}" ${l.id === p.id ? "selected" : ""}>${l.number}. ${esc(l.title)}</option>`).join("")}</select></label></div></header><nav class="problem-modes" aria-label="Chế độ học">${MODES.map((m) => `<a href="#bai-toan/${p.id}/${m.id}" class="${selected === m.id ? "active" : ""}" ${selected === m.id ? 'aria-current="page"' : ""}><strong>${m.title}</strong><small>${m.english}</small></a>`).join("")}</nav><p class="problem-mode-description">${esc(MODES.find((m) => m.id === selected).description)}</p><div id="problem-teacher-panel" hidden></div><nav class="problem-prev-next" aria-label="Bài trước và sau">${index > 0 ? `<a href="#bai-toan/${PROBLEMS[index - 1].id}/explore">← ${esc(PROBLEMS[index - 1].title)}</a>` : '<a href="#bai-toan">Về lộ trình</a>'}${index < PROBLEMS.length - 1 ? `<a href="#bai-toan/${PROBLEMS[index + 1].id}/explore">${esc(PROBLEMS[index + 1].title)} →</a>` : '<a href="#ban-do">Hệ thống hóa kiến thức →</a>'}</nav>`;
  }
  function outcomeHTML() {
    return `<details class="problem-outcomes"><summary>Mục tiêu & năng lực cần hoàn thành</summary><ul>${lesson.learningOutcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></details>`;
  }
  function crudHTML() {
    return `<section class="problem-analysis"><h2>${lesson.level ? "Phân tích bốn thao tác CRUD" : "Phân tích tương tác khởi động"}</h2><p>${lesson.level ? "Bốn thao tác cùng quản lý một đối tượng hoặc tập hợp dữ liệu." : "Bài khởi động tập trung vào thao tác DOM; thay màu hoặc ẩn/hiện không phải CRUD dữ liệu."} <b>${esc(lesson.crudType.toUpperCase())}</b>${lesson.storage ? " · Trong Studio: kho tách theo bài qua cầu nối giới hạn; bản tải xuống dùng localStorage thật." : lesson.mockApi ? " · REST Fetch mô phỏng, không có máy chủ và không gọi mạng thật." : ""}</p>${table(
      [
        "Thao tác",
        "Người dùng / đầu vào",
        "Phần tử → sự kiện → hàm",
        "Kết quả & kiểm thử",
      ],
      lesson.crudOperations.map((o) => [
        `<b class="crud-${o.operation.toLowerCase()}">${esc(o.operation)}</b>`,
        `${esc(o.action)}<small>${esc(o.input)}</small>`,
        `<code>${esc(o.element)}</code><small>${esc(o.event)} → ${esc(o.handler)}</small>`,
        `${esc(o.result)}<small>${esc(o.test)}</small>`,
      ]),
    )}</section>`;
  }
  function behindHTML() {
    return `<section class="problem-behind"><h2>JS Behind the Code</h2><p>Quay lại giải thích những gì đã xuất hiện trong bài, từ chính các hàm và phần tử vừa thao tác.</p><div class="problem-term-chips">${lesson.glossaryReferences.map((id) => `<button data-action="problem-term" data-term="${esc(id)}">${esc(id)}</button>`).join("")}</div><div class="problem-foundation-links">${lesson.foundationIds
      .map((id) => FOUNDATIONS.find((f) => f.id === id))
      .filter(Boolean)
      .map((f) => `<a href="#nen-tang/${f.id}">${esc(f.title)} →</a>`)
      .join("")}</div></section>`;
  }
  function mistakesHTML() {
    return `<section><h2>Lỗi thường gặp · kiểm tra từ STEP 1 đến STEP 3</h2>${lesson.commonMistakes.map((m) => `<details class="problem-mistake"><summary><span class="step-${m.step}">STEP ${m.step}</span> ${esc(m.symptom)}</summary><p><b>Nguyên nhân:</b> ${esc(m.cause)}</p><p><b>Chẩn đoán:</b> ${esc(m.diagnose)}</p><p><b>Gợi ý:</b> ${esc(m.hint)}</p><pre>${esc(m.fix)}</pre></details>`).join("")}</section>`;
  }
  function checklistHTML() {
    return `<section><h2>Checklist hoàn thành</h2><div class="problem-checklist">${lesson.checklist.map((c, i) => `<label><input type="checkbox" data-checklist="${i}"> ${esc(c)}</label>`).join("")}</div><p>Tự đánh dấu để phản tư. Tiến độ bài được ghi khi vượt bộ kiểm tra hành vi trong Thực hành/Thử thách; phần giải thích và tổ chức mã do giảng viên đánh giá.</p></section>`;
  }
  function exploreHTML() {
    return `${outcomeHTML()}<section class="problem-try-first"><div><span class="eyebrow">TRY IT FIRST</span><h2>Thử sản phẩm trước khi đọc mã</h2><p>${esc(lesson.learningOutcomes[0])} Hãy thao tác hai lần với đầu vào khác nhau và giải thích điều thay đổi.</p><button class="quiet" data-action="problem-explore-reset">Đặt lại sản phẩm mẫu</button></div><div id="problem-explore-preview" class="problem-live-preview"></div></section>${crudHTML()}<div class="problem-next-action"><a class="btn" href="#bai-toan/${lesson.id}/guided">Hiểu cách làm qua ba bước →</a><a href="#bai-toan/${lesson.id}/practice">Tôi muốn tự làm</a></div>${behindHTML()}`;
  }
  function runExplore() {
    preview?.stop();
    preview = launch($("#problem-explore-preview"), baseFiles("explore"), {
      trace: true,
      mockApi: lesson.mockApi,
      storageData: lesson.storage ? {} : null,
    });
  }
  function guidedHTML() {
    return `${outcomeHTML()}<section class="problem-guide"><h2>Từ bài toán đến ba bước</h2><p>Đây là hướng dẫn theo cấu trúc mã mẫu; các dòng được chọn cùng nhau để đối chiếu. Không phải debugger tạm dừng mọi chương trình ở từng dòng.</p><div class="problem-step-tabs" role="tablist" aria-label="Ba bước"><button role="tab" aria-selected="true" data-action="problem-step" data-step="1" class="step-select">1 · SELECT</button><button role="tab" aria-selected="false" data-action="problem-step" data-step="2" class="step-listen">2 · LISTEN</button><button role="tab" aria-selected="false" data-action="problem-step" data-step="3" class="step-handle">3 · HANDLE</button><button class="quiet" data-action="problem-step-next">Bước tiếp →</button><button class="quiet" data-action="problem-guided-full">Toàn bộ JavaScript</button></div><p id="problem-step-explanation" role="status"></p><div class="problem-guide-code"><section><h3>HTML · cấu trúc cha–con</h3><div id="problem-guide-html"></div></section><section><h3>JavaScript · đoạn mã ở STEP đang chọn</h3><div id="problem-guide-js"></div></section></div><h3>UI Anatomy · nhấn để đối chiếu HTML và JavaScript</h3><div class="problem-anatomy">${lesson.uiElements.map((u) => `<button data-action="problem-anatomy" data-id="${esc(u.id)}"><code>${esc(u.tag)}#${esc(u.id)}</code><b>${esc(u.role)}</b><span>${esc(u.description)}</span></button>`).join("")}</div><h3>Event Mapping</h3>${table(
      ["Phần tử HTML", "Sự kiện", "Hàm xử lý", "Kết quả"],
      lesson.eventMappings.map((e) => [
        `<code>${esc(e.element)}</code>`,
        esc(e.event),
        `<code>${esc(e.handler)}</code>`,
        esc(e.result),
      ]),
    )}<div id="problem-guided-preview" class="problem-live-preview"></div></section>${crudHTML()}${mistakesHTML()}${behindHTML()}<section><h2>Thực hành có hướng dẫn</h2><ol>${lesson.practiceTasks.map((p) => `<li>${esc(p)}</li>`).join("")}</ol><a class="btn" href="#bai-toan/${lesson.id}/practice">Mở mã khởi đầu →</a></section>${checklistHTML()}`;
  }
  function initGuided() {
    htmlGuide = createEditor(
      $("#problem-guide-html"),
      baseFiles("explore"),
      () => {},
      () => {},
      { readOnly: true, onTerm: term },
    );
    htmlGuide.select("html");
    jsGuide = createEditor(
      $("#problem-guide-js"),
      baseFiles("explore"),
      () => {},
      () => {},
      { readOnly: true, onTerm: term },
    );
    preview = launch($("#problem-guided-preview"), baseFiles("explore"), {
      trace: true,
      mockApi: lesson.mockApi,
      storageData: lesson.storage ? {} : null,
    });
    setStep(1);
  }
  function setStep(number) {
    step = number;
    const data = lesson["step" + step];
    $$(".problem-step-tabs [data-step]").forEach((b) =>
      b.setAttribute("aria-selected", String(Number(b.dataset.step) === step)),
    );
    $("#problem-step-explanation").textContent = data.explanation;
    const section = codeSections(lesson.js)[step - 1] || lesson.js;
    jsGuide?.set("js", section);
    const first =
      lesson.uiElements.find((u) => data.focus.includes(u.id)) ||
      lesson.uiElements[0];
    if (first) htmlGuide?.reveal("html", 'id="' + first.id + '"');
    preview?.inspect(first ? "#" + CSS.escape(first.id) : "body");
  }
  function practiceHTML() {
    const challenge = mode === "challenge";
    const study = `${outcomeHTML()}<h2>Yêu cầu bài toán</h2><p>${esc(lesson.realWorldProblem)}</p>${challenge ? `<ul>${lesson.checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ul><p>Tự viết JavaScript theo ba bước. Lời giải chỉ được nạp khi chủ động yêu cầu.</p>` : `<h3>Thực hành có hướng dẫn</h3><ol>${lesson.practiceTasks.map((p) => `<li>${esc(p)}</li>`).join("")}</ol>`}<h2>Biến thể độc lập</h2>${lesson.challenges.map((c) => `<h3>${esc(c.title)}</h3><p>${esc(c.task)}</p><ul>${c.criteria.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`).join("")}<p>Bộ kiểm tra hành vi chấm bài gốc. Biến thể cần đối chiếu tiêu chí và rubric.</p>${behindHTML()}${mistakesHTML()}${checklistHTML()}`;
    return `<aside id="problem-study-content" class="studio-study-drawer" aria-label="Yêu cầu và học liệu" hidden><button class="btn secondary studio-drawer-close" data-action="problem-study" aria-expanded="true">Đóng học liệu · trở lại Studio</button>${study}</aside><section class="problem-work-area" id="problem-work-area"><div class="problem-work-toolbar"><button class="btn" data-action="problem-run">Chạy mã <kbd>Ctrl/⌘ ↵</kbd></button><button class="btn secondary" data-action="problem-check">Kiểm tra hành vi</button><button class="quiet" data-action="problem-study" aria-controls="problem-study-content" aria-expanded="false">Yêu cầu & học liệu</button><div class="studio-extra-actions"><button class="quiet" data-action="problem-reset">Đặt lại</button><button class="quiet" data-action="problem-solution">Tham khảo lời giải</button><button class="quiet" data-action="problem-stop">Dừng</button></div></div><div class="problem-work-options"><label><input type="checkbox" id="problem-compare" checked> So sánh với mẫu</label><label class="studio-resize-control">Vùng mã <input type="range" id="problem-width" min="35" max="60" value="46" aria-label="Tỷ lệ vùng mã"></label><label class="studio-preview-zoom">Xem <select id="problem-zoom" aria-label="Thu phóng kết quả và mẫu"><option value="0.65">65%</option><option value="0.8" selected>80%</option><option value="1">100%</option></select></label><span class="studio-size-controls"><button class="quiet" data-action="problem-font" data-delta="-1" aria-label="Giảm cỡ chữ mã">A−</button><span id="problem-font-size">14px</span><button class="quiet" data-action="problem-font" data-delta="1" aria-label="Tăng cỡ chữ mã">A+</button></span><button class="quiet" data-action="problem-fullscreen">Phóng to kết quả</button></div><div class="studio-mobile-panes" role="tablist" aria-label="Vùng Studio"><button role="tab" aria-selected="true" data-action="problem-pane" data-pane="code">Mã nguồn</button><button role="tab" aria-selected="false" data-action="problem-pane" data-pane="result">Kết quả</button><button role="tab" aria-selected="false" data-action="problem-pane" data-pane="reference" id="problem-reference-tab">Mẫu</button></div><div class="problem-workbench" id="problem-workbench" data-pane="code"><section class="problem-editor-panel" aria-label="Soạn mã nguồn"><div class="problem-file-tabs" role="tablist" aria-label="Tệp bài toán">${["js", "html", "css"].map((f) => `<button role="tab" aria-selected="${f === "js"}" data-action="problem-file" data-file="${f}">${f === "js" ? "script.js" : f === "html" ? "index.html" : "style.css"}</button>`).join("")}<button data-action="problem-format" class="quiet" title="Định dạng tệp · Shift+Alt+F">Định dạng</button></div><div id="problem-editor"></div><div class="problem-editor-footer"><span id="problem-editor-meta">JavaScript · thụt 2 dấu cách</span><button class="quiet" data-action="problem-copy-code">Sao chép</button><button class="quiet" data-action="problem-download">Tải ZIP</button></div></section><section class="problem-output-panel" aria-label="Kết quả và mẫu so sánh"><div class="problem-previews"><section class="studio-result-pane"><h3>Kết quả của bạn</h3><div id="problem-preview" class="problem-live-preview"></div></section><section id="problem-reference-box"><h3>Giao diện mẫu</h3><div id="problem-reference" class="problem-live-preview"></div></section></div></section></div><div class="studio-bottom-bar"><button class="quiet" data-action="problem-tools" aria-controls="problem-inspector" aria-expanded="false">DOM / Console / Sự kiện</button><span id="problem-save-state" role="status">Tự lưu trên thiết bị</span><span id="problem-run-state" role="status"></span></div><section class="problem-inspector" id="problem-inspector" hidden><div class="problem-inspector-tabs" role="tablist" aria-label="Công cụ bài toán">${[
      ["dom", "DOM trước / sau"],
      ["events", "Luồng sự kiện"],
      ["console", "Console"],
    ]
      .map(
        ([id, label], i) =>
          `<button role="tab" aria-selected="${i === 0}" data-action="problem-inspector" data-inspector="${id}">${label}</button>`,
      )
      .join(
        "",
      )}<button class="quiet studio-close-tools" data-action="problem-tools" aria-label="Đóng công cụ quan sát">Đóng ×</button></div><div id="problem-inspector-content" role="tabpanel" tabindex="0"></div></section><div id="problem-test-feedback" role="status"></div></section>`;
  }
  function initWorkbench() {
    const draft = readDraft(localStorage, lesson.id, mode);
    assisted = !!draft?.assisted;
    editor = createEditor(
      $("#problem-editor"),
      draft?.files || baseFiles(),
      () => {
        revision++;
        updateEditorMeta();
        tested = false;
        $("#problem-save-state").textContent = "Đang lưu…";
        $("#problem-test-feedback").innerHTML = "";
        clearTimeout(saveTimer);
        saveTimer = setTimeout(flushDraft, 450);
      },
      run,
      {
        onTerm: term,
        onFormat: () => $('[data-action="problem-format"]').click(),
      },
    );
    updateEditorMeta();
    $("#problem-font-size").textContent =
      document.body.style.getPropertyValue("--editor-font-size") || "14px";
    if (draft) $("#problem-save-state").textContent = "Đã khôi phục mã tự lưu";
    run();
    runReference();
  }
  function readStorage() {
    try {
      return JSON.parse(
        localStorage.getItem("js-studio-lesson-storage:" + lesson.id) || "{}",
      );
    } catch {
      return {};
    }
  }
  function run() {
    if (!editor) return;
    preview?.stop();
    traceCursor = -1;
    currentEventTrace = [];
    flushDraft();
    logs = [];
    events = [];
    trace = [];
    api = [];
    nodes = [];
    previous = [];
    changes = { created: [], updated: [], deleted: [] };
    $("#problem-preview").innerHTML = "";
    $("#problem-run-state").textContent = "Đang khởi tạo…";
    const generation = epoch,
      currentLesson = lesson;
    try {
      preview = launch($("#problem-preview"), editor.get(), {
        trace: true,
        storageData: lesson.storage ? readStorage() : null,
        mockApi: lesson.mockApi,
        onMessage(type, data) {
          if (generation !== epoch) return;
          if (type === "dom") {
            const delta = domChanges(nodes, data);
            if (
              delta.created.length ||
              delta.updated.length ||
              delta.deleted.length
            ) {
              previous = nodes;
              changes = delta;
            }
            nodes = data;
          }
          if (type === "console") logs = [...logs, data].slice(-100);
          if (type === "event") {
            events = [...events, data].slice(-40);
            currentEventTrace = [];
          }
          if (type === "trace") {
            trace = [...trace, data].slice(-150);
            currentEventTrace = [...currentEventTrace, data].slice(-100);
          }
          if (type === "api") api = [...api, data].slice(-30);
          if (type === "storage" && currentLesson.storage) {
            try {
              localStorage.setItem(
                "js-studio-lesson-storage:" + currentLesson.id,
                JSON.stringify(data),
              );
            } catch {
              toast("Chưa lưu được dữ liệu bài; tải mã nếu cần giữ lại.");
            }
          }
          if (type === "ready")
            $("#problem-run-state").textContent =
              "Đã chạy · thao tác trong khung kết quả";
          if (type === "runtime-error")
            $("#problem-run-state").textContent = "Có lỗi · mở Console";
          paintInspector();
        },
      });
    } catch (error) {
      $("#problem-run-state").textContent = "Chưa chạy được mã";
      logs.push({ level: "error", text: error.message });
      paintInspector();
    }
  }
  function runReference() {
    reference?.stop();
    if (!$("#problem-reference")) return;
    reference = launch($("#problem-reference"), baseFiles("explore"), {
      mockApi: lesson.mockApi,
      storageData: lesson.storage ? {} : null,
    });
  }
  function updateEditorMeta() {
    if (!editor || !$("#problem-editor-meta")) return;
    const language = editor.language;
    $("#problem-editor-meta").textContent =
      `${language === "js" ? "JavaScript" : language.toUpperCase()} · ${editor.get()[language].split("\n").length} dòng · thụt 2 dấu cách`;
  }
  function selectFile(type) {
    editor?.select(type);
    updateEditorMeta();
    $$(".problem-file-tabs [data-file]").forEach((b) =>
      b.setAttribute("aria-selected", String(b.dataset.file === type)),
    );
  }
  function paintInspector() {
    const host = $("#problem-inspector-content");
    if (!host) return;
    if (inspector === "console") {
      host.innerHTML = `<div class="problem-console">${logs.map((l) => `<p class="${esc(l.level)}"><b>${esc(l.level)}</b> ${esc(l.text)}</p>`).join("") || '<p class="muted">Chưa có Console. Thêm console.log để quan sát giá trị.</p>'}${api.length ? "<h4>REST API mô phỏng</h4>" + api.map((r) => `<p><code>${esc(r.method)} ${esc(r.url)}</code> → ${r.status || "lỗi mạng"}</p>`).join("") : ""}</div>`;
      return;
    }
    if (inspector === "events") {
      const last = events.at(-1);
      const handlers = currentEventTrace
        .filter((t) => t.kind === "handler")
        .slice(-4);
      host.innerHTML = `<div class="problem-event-flow"><button class="quiet" data-action="problem-trace-next">Phát lại từng bản ghi →</button>${traceCursor >= 0 && trace[traceCursor] ? `<p role="status"><b>Bản ghi ${traceCursor + 1}/${trace.length} · STEP ${trace[traceCursor].step}</b> <code>${esc(trace[traceCursor].handler || trace[traceCursor].method)}</code> ${esc(trace[traceCursor].detail)}</p>` : ""}<p>Phát lại trace đã ghi và tô sáng phần tử/dòng mã; chương trình không bị tạm dừng ở từng dòng.</p><p><b>Thực thi quan sát được</b> · ghi nhận sự kiện, listener/handler và thao tác DOM; không phải debugger từng dòng.</p><div class="event-flow-chain"><span class="step-listen">${last ? esc(last.type) + " trên " + esc(last.target) : "Hãy click / nhập liệu"}</span><b>→</b><span class="step-listen">addEventListener</span><b>→</b><span class="step-handle">${handlers.length ? esc(handlers.at(-1).handler) : "Handler"}</span><b>→</b><span class="step-handle">DOM → giao diện</span></div>${last ? `<p><b>Đường đi:</b> <code>${esc(last.path)}</code></p>` : ""}<ol>${trace
        .slice(-35)
        .map(
          (t) =>
            `<li class="trace-${t.kind}"><b>STEP ${t.step} · ${esc(t.kind)}</b> <code>${esc(t.method || t.handler)} ${esc(t.selector || t.target)}</code> ${esc(t.handler || "")}<small>${esc(t.detail)}</small></li>`,
        )
        .join(
          "",
        )}</ol><p class="muted">Giữ tối đa 250 bản ghi instrumentation mỗi lần chạy; Chạy mã để bắt đầu lượt mới.</p></div>`;
      return;
    }
    const changed = new Set(
      [...changes.created, ...changes.updated].map((n) => n.uid ?? n.selector),
    );
    host.innerHTML = `<div class="problem-dom-tools"><span><b class="crud-create">+${changes.created.length} tạo</b> · <b class="crud-update">~${changes.updated.length} đổi</b> · <b class="crud-delete">−${changes.deleted.length} xóa</b></span><button class="quiet" data-action="problem-dom-before">${host.dataset.before === "true" ? "Xem DOM hiện tại" : "Xem DOM trước"}</button></div><p class="muted">Cây DOM thật, tối đa 100 node · nhấn node để tô sáng trong kết quả và chọn dòng HTML.</p><div class="problem-dom-tree"><div>document → html → body</div>${(host.dataset.before === "true" ? previous : nodes).map((n) => `<button data-action="problem-node" data-selector="${esc(n.selector)}" data-id="${esc(n.id)}" class="${changed.has(n.uid ?? n.selector) ? "dom-node-changed" : ""}" style="--depth:${n.depth}"><code>&lt;${esc(n.tag)}${n.id ? "#" + esc(n.id) : ""}${n.classes.length ? "." + esc(n.classes.join(".")) : ""}&gt;</code> ${esc(n.text)}<small>${esc(n.attrs)}</small></button>`).join("")}</div>${changes.deleted.length ? `<details open><summary class="crud-delete">Phần tử đã xóa</summary>${changes.deleted.map((n) => `<p><code>− &lt;${esc(n.tag)}${n.id ? "#" + esc(n.id) : ""}&gt;</code> ${esc(n.text)}</p>`).join("")}</details>` : ""}`;
  }
  async function check() {
    if (!editor || checker) return;
    const generation = epoch,
      version = revision,
      current = lesson,
      button = $('[data-action="problem-check"]');
    button.disabled = true;
    let local;
    try {
      local = launch(document.body, editor.get(), {
        hidden: true,
        reportTimeout: current.mockApi ? 30000 : 12000,
        tests: current.testCases,
        mockApi: current.mockApi,
        storageData: current.storage ? {} : null,
      });
      checker = local;
      const report = await local.report;
      if (generation !== epoch || version !== revision) return;
      tested =
        report.length === current.testCases.length &&
        report.every((r) => r.pass);
      $("#problem-test-feedback").innerHTML =
        `<button class="quiet studio-close-feedback" data-action="problem-close-feedback" aria-label="Đóng kết quả kiểm tra">Đóng ×</button><div class="feedback ${tested ? "good" : "bad"}"><h3>${tested ? "✓ Đã đạt các hành vi của bài gốc" : "Chưa đạt · kiểm tra theo SELECT → LISTEN → HANDLE"}</h3><ul>${report.map((r) => `<li>${r.pass ? "✓" : "×"} ${esc(r.name)}${r.error ? " — " + esc(r.error) : ""}</li>`).join("")}</ul><p>${tested ? "Đã lưu tiến độ" + (assisted ? " · có tham khảo lời giải." : ".") : "Đọc tiêu chí chưa đạt; dùng Console, DOM trước/sau và Luồng sự kiện để tìm bước gây lỗi."} Kiểm tra được chạy trong khung tạm, không đổi dữ liệu bài đang thao tác.</p><p>Hành vi CRUD và dữ liệu có thể kiểm chứng tự động; SELECT, LISTEN và cách tổ chức mã vẫn cần người học giải thích theo rubric.</p></div>`;
      if (tested) markDone(current, assisted);
    } catch (error) {
      if (generation === epoch && version === revision)
        $("#problem-test-feedback").textContent = error.message;
    } finally {
      local?.stop();
      if (checker === local) checker = null;
      if (button.isConnected && !checker) button.disabled = false;
    }
  }
  function reviewHTML() {
    return `${outcomeHTML()}<section><h2>Dự đoán & giải thích</h2><div id="problem-review-quiz"></div><div id="problem-review-feedback" role="status"></div></section><section><h2>Ghép phần tử → sự kiện → hàm xử lý</h2><p>Mỗi dòng có một đáp án đúng theo bài mẫu.</p><div id="problem-matching">${lesson.eventMappings
      .slice(0, 4)
      .map(
        (e, i) =>
          `<label><code>${esc(e.element)}</code><select data-match="${i}" aria-label="Ghép sự kiện và hàm cho ${esc(e.element)}"><option value="">Chọn sự kiện → hàm</option>${lesson.eventMappings.map((m, j) => `<option value="${j}">${esc(m.event)} → ${esc(m.handler)}</option>`).join("")}</select></label>`,
      )
      .join(
        "",
      )}</div><button class="btn secondary" data-action="problem-match-check">Kiểm tra ghép nối</button><p id="problem-match-feedback" role="status"></p></section><section><h2>Sắp xếp chương trình theo ba bước</h2><p>Chọn thứ tự cho ba phần việc, dựa vào quan hệ phụ thuộc.</p>${[
      3, 1, 2,
    ]
      .map(
        (n) =>
          `<label>${esc(["", "Tìm các phần tử HTML", "Đăng ký sự kiện với handler", "Viết hàm xử lý theo từng thao tác"][n])}<pre>${esc(
            codeSections(lesson.js)
              [n - 1].split("\n")
              .filter((line) => !line.trim().startsWith("//"))
              .slice(0, 4)
              .join("\n"),
          )}</pre><select data-order="${n}" aria-label="Vị trí STEP ${n}"><option value="">Chọn vị trí</option>${[1, 2, 3].map((p) => `<option>${p}</option>`).join("")}</select></label>`,
      )
      .join(
        "",
      )}<button class="btn secondary" data-action="problem-order-check">Kiểm tra thứ tự</button><p id="problem-order-feedback" role="status"></p></section><section><h2>Sửa lỗi & hoàn thiện chức năng</h2><p>Thực hành có mã thiếu, Challenges có yêu cầu độc lập; Debugging Lab cung cấp triệu chứng và hướng chẩn đoán theo ba bước.</p><div class="button-row"><button class="btn secondary" data-action="problem-debug-start">Mở mã lỗi của bài</button><a class="btn secondary" href="#go-loi">Vào Debugging Lab</a><a href="#bai-toan/${lesson.id}/challenge">Viết thêm chức năng và hoàn thiện CRUD →</a></div></section>${mistakesHTML()}${behindHTML()}${checklistHTML()}`;
  }
  function paintReview() {
    $("#problem-review-quiz").innerHTML = lesson.checks
      .map(
        (q, i) =>
          `<article class="problem-review-question"><h3>${i + 1}. ${esc(q.question)}</h3><div>${reviewOrders[i].map((o, j) => `<button data-action="problem-answer" data-question="${i}" data-answer="${o.original}" ${answers[i] !== null ? "disabled" : ""} class="${answers[i] === o.original ? (o.original === q.answer ? "correct" : "wrong") : ""}">${String.fromCharCode(65 + j)} · ${esc(o.text)}</button>`).join("")}</div>${answers[i] !== null ? `<p>${answers[i] === q.answer ? "✓ Đúng." : "× Chưa đúng."} ${esc(q.explanation)}</p>${answers[i] !== q.answer ? `<button class="quiet" data-action="problem-retry" data-question="${i}">Thử lại câu ${i + 1}</button>` : ""}` : ""}</article>`,
      )
      .join("");
    $("#problem-review-feedback").textContent = answers.every(
      (a, i) => a === lesson.checks[i].answer,
    )
      ? "✓ Đã đúng ba câu đọc hiểu. Tiếp tục kiểm chứng hành vi trong Thực hành."
      : "";
  }
  function term(value) {
    const candidates = DICTIONARY.filter(
      (e) =>
        e.id === value ||
        e.term === value ||
        e.term.split(".").at(-1).replace(/\(\)$/, "") === value,
    );
    const related = candidates.filter((e) =>
      lesson.glossaryReferences.includes(e.id),
    );
    const preferred = related.length ? related : candidates;
    if (preferred.length)
      showTerm(preferred.length === 1 ? preferred[0] : preferred, lesson);
    else toast("Tìm “" + value + "” trong từ điển để xem các mục liên quan.");
  }
  function teacherPanel() {
    const panel = $("#problem-teacher-panel");
    panel.hidden = !panel.hidden;
    if (panel.hidden) return;
    panel.innerHTML = `<section class="problem-teacher"><button class="quiet" data-action="problem-teacher">Đóng công cụ giảng viên ×</button><h2>Công cụ giảng viên</h2><p>Hỗ trợ trình chiếu và soạn bài công khai; không có tài khoản quản trị hay kho bài nộp riêng.</p><div class="button-row"><button class="btn secondary" data-action="problem-present">Bật/tắt trình chiếu</button><button class="quiet" data-action="problem-big-code">Phóng to mã</button><a href="#bai-toan/${lesson.id}/guided">HTML & JS song song / từng STEP</a><a href="#bai-toan/${lesson.id}/challenge">Chỉ yêu cầu, ẩn lời giải</a><button class="quiet" data-action="problem-download-starter">Xuất starter ZIP</button><button class="quiet" data-action="problem-download-solution">Xuất mã hoàn chỉnh ZIP</button><button class="quiet" data-action="problem-print">Xuất đề dạng in</button><button class="quiet" data-action="problem-rubric">Xuất rubric CSV</button><button class="quiet" data-action="problem-share">Sao chép liên kết</button></div><ol>${lesson.teacherNotes.sequence.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><h3>Câu hỏi thảo luận</h3><ul>${lesson.teacherNotes.questions.map((s) => `<li>${esc(s)}</li>`).join("")}</ul><p><b>Mở rộng:</b> ${esc(lesson.teacherNotes.extension)}</p>${table(
      ["Tiêu chí", "Điểm", "Cách đánh giá"],
      lesson.assessmentRubric.map((r) => [
        esc(r.criterion),
        String(r.points),
        `${r.mode === "auto" ? "Kiểm chứng hành vi" : "Giảng viên chấm"} · ${esc(r.detail)}`,
      ]),
    )}</section>`;
  }
  function download(name, data, type = "application/zip") {
    const url = URL.createObjectURL(new Blob([data], { type })),
      a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function printLesson() {
    const text = `<!doctype html><html lang="vi"><meta charset="utf-8"><title>Đề thực hành ${esc(lesson.title)}</title><style>body{font:17px/1.7 system-ui;max-width:900px;margin:30px}table{border-collapse:collapse}td,th{border:1px solid #999;padding:10px}@media print{button{display:none}}</style><h1>${esc(lesson.title)}</h1><p>${esc(lesson.realWorldProblem)}</p><h2>Yêu cầu</h2><ol>${lesson.checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ol><h2>Biến thể độc lập</h2>${lesson.challenges.map((c) => `<p>${esc(c.task)}</p>`).join("")}<h2>Rubric</h2>${table(
      ["Tiêu chí", "Điểm", "Mô tả"],
      lesson.assessmentRubric.map((r) => [
        esc(r.criterion),
        String(r.points),
        esc(r.detail),
      ]),
    )}<p>Họ tên: ___________________ Lớp: ___________ Ngày: ___________</p><button onclick="window.print()">In / lưu PDF</button></html>`;
    download(lesson.id + "-de-thuc-hanh.html", text, "text/html;charset=utf-8");
    toast("Đã tải đề HTML. Mở tệp để in hoặc lưu PDF; đề không kèm lời giải.");
  }
  async function click(button) {
    const action = button.dataset.action;
    if (!action?.startsWith("problem-")) return false;
    if (action === "problem-study") {
      const panel = $("#problem-study-content");
      panel.hidden = !panel.hidden;
      $$('[data-action="problem-study"]').forEach((b) =>
        b.setAttribute("aria-expanded", String(!panel.hidden)),
      );
      if (!panel.hidden) panel.querySelector("button").focus();
      else $('[aria-controls="problem-study-content"]').focus();
    } else if (action === "problem-tools") {
      const panel = $("#problem-inspector");
      panel.hidden = !panel.hidden;
      $('[aria-controls="problem-inspector"]').setAttribute(
        "aria-expanded",
        String(!panel.hidden),
      );
      if (!panel.hidden) paintInspector();
      if (!panel.hidden)
        panel.querySelector('[role="tab"][aria-selected="true"]')?.focus();
      else $('[aria-controls="problem-inspector"]').focus();
    } else if (action === "problem-close-feedback")
      $("#problem-test-feedback").innerHTML = "";
    else if (action === "problem-font") {
      const size = Math.max(
        11,
        Math.min(
          22,
          Number($("#problem-font-size").textContent.replace("px", "")) +
            Number(button.dataset.delta),
        ),
      );
      document.body.style.setProperty("--editor-font-size", size + "px");
      $("#problem-font-size").textContent = size + "px";
    } else if (action === "problem-pane") {
      $("#problem-workbench").dataset.pane = button.dataset.pane;
      $$(".studio-mobile-panes [data-pane]").forEach((b) =>
        b.setAttribute("aria-selected", String(b === button)),
      );
    } else if (action === "problem-run") run();
    else if (action === "problem-check") check();
    else if (action === "problem-stop") {
      preview?.stop();
      $("#problem-run-state").textContent = "Đã dừng lượt chạy";
    } else if (action === "problem-reset") {
      localStorage.removeItem(draftKey(lesson.id, mode));
      editor.set("js", baseFiles().js);
      editor.set("html", lesson.html);
      editor.set("css", lesson.css || "");
      revision++;
      assisted = false;
      flushDraft();
      run();
    } else if (action === "problem-solution") {
      assisted = true;
      editor.set("js", lesson.js);
      revision++;
      flushDraft();
      run();
      toast("Đã nạp lời giải · lượt hoàn thành có dấu tham khảo.");
    } else if (action === "problem-explore-reset") runExplore();
    else if (action === "problem-file") {
      selectFile(button.dataset.file);
    } else if (action === "problem-inspector") {
      inspector = button.dataset.inspector;
      $$(".problem-inspector-tabs [data-inspector]").forEach((b) =>
        b.setAttribute("aria-selected", String(b === button)),
      );
      paintInspector();
    } else if (action === "problem-node") {
      preview?.inspect(button.dataset.selector);
      if (button.dataset.id) {
        const id = button.dataset.id,
          files = editor.get();
        const htmlLiteral = files.html.includes('id="' + id + '"')
          ? 'id="' + id + '"'
          : "id='" + id + "'";
        if (files.html.includes(htmlLiteral)) {
          selectFile("html");
          editor.reveal("html", htmlLiteral);
        } else {
          selectFile("js");
          editor.reveal(
            "js",
            files.js.includes("'" + id + "'") ? "'" + id + "'" : '"' + id + '"',
          );
          toast(
            "Phần tử tạo động: đối chiếu JavaScript và bản ghi CREATE trong luồng sự kiện.",
          );
        }
      }
    } else if (action === "problem-dom-before") {
      const host = $("#problem-inspector-content");
      host.dataset.before = String(host.dataset.before !== "true");
      paintInspector();
    } else if (action === "problem-step") setStep(Number(button.dataset.step));
    else if (action === "problem-step-next") setStep((step % 3) + 1);
    else if (action === "problem-guided-full") {
      jsGuide?.set("js", lesson.js);
      $("#problem-step-explanation").textContent =
        "Mã mẫu đầy đủ theo SELECT → LISTEN → HANDLE. Chọn lại một STEP để tập trung vào từng phần.";
    } else if (action === "problem-trace-next") {
      if (!trace.length) {
        toast("Hãy chạy mã và thao tác trước khi phát lại bản ghi.");
        return true;
      }
      traceCursor = (traceCursor + 1) % trace.length;
      const item = trace[traceCursor];
      if (item.selector) preview?.inspect(item.selector);
      const targetId = item.target?.match(/#([\w-]+)/)?.[1];
      if (targetId) preview?.inspect("#" + CSS.escape(targetId));
      selectFile("js");
      editor?.reveal("js", item.handler || item.method);
      paintInspector();
    } else if (action === "problem-anatomy") {
      htmlGuide?.reveal("html", 'id="' + button.dataset.id + '"');
      jsGuide?.set("js", lesson.js);
      const literal = lesson.js.includes("'" + button.dataset.id + "'")
        ? "'" + button.dataset.id + "'"
        : '"' + button.dataset.id + '"';
      jsGuide?.reveal("js", literal);
      preview?.inspect("#" + CSS.escape(button.dataset.id));
    } else if (action === "problem-term") term(button.dataset.term);
    else if (action === "problem-teacher") teacherPanel();
    else if (action === "problem-present")
      document.body.classList.toggle("problem-presenting");
    else if (action === "problem-big-code")
      document.body.classList.toggle("problem-big-code");
    else if (action === "problem-share") {
      try {
        await navigator.clipboard.writeText(location.href);
        toast("Đã sao chép liên kết bài và chế độ hiện tại.");
      } catch {
        toast("Có thể sao chép liên kết trên thanh địa chỉ.");
      }
    } else if (action === "problem-copy-code") {
      try {
        const selected =
          $('[data-action="problem-file"][aria-selected="true"]')?.dataset
            .file || "js";
        await navigator.clipboard.writeText(editor.get()[selected]);
        toast("Đã sao chép tệp đang mở.");
      } catch {
        toast("Hãy chọn và sao chép trực tiếp trong vùng mã.");
      }
    } else if (
      action === "problem-download" ||
      action === "problem-download-starter" ||
      action === "problem-download-solution"
    ) {
      const files =
        action === "problem-download" && editor
          ? editor.get()
          : baseFiles(
              action === "problem-download-starter" ? "practice" : "explore",
            );
      download(
        lesson.id +
          "-" +
          (action === "problem-download-starter" ? "starter" : "source") +
          ".zip",
        zipSource(sourceFiles(lesson, files)),
      );
    } else if (action === "problem-print") printLesson();
    else if (action === "problem-rubric") {
      const quote = (s) => '"' + String(s).replaceAll('"', '""') + '"';
      download(
        lesson.id + "-rubric.csv",
        "\ufeff" +
          [
            ["Tiêu chí", "Điểm", "Người chấm", "Mô tả"],
            ...lesson.assessmentRubric.map((r) => [
              r.criterion,
              r.points,
              r.mode === "auto" ? "Hành vi tự động" : "Giảng viên",
              r.detail,
            ]),
          ]
            .map((r) => r.map(quote).join(","))
            .join("\n"),
        "text/csv;charset=utf-8",
      );
    } else if (action === "problem-fullscreen") {
      try {
        const node = $("#problem-preview");
        if (document.fullscreenElement) await document.exitFullscreen();
        else await node.requestFullscreen();
      } catch {
        const panel = $(".problem-output-panel");
        panel.classList.add("problem-output-expanded");
        if (!panel.querySelector('[data-action="problem-close-preview"]')) {
          const close = document.createElement("button");
          close.type = "button";
          close.className = "btn secondary problem-close-preview";
          close.dataset.action = "problem-close-preview";
          close.textContent = "Đóng kết quả phóng to · Esc";
          panel.prepend(close);
          close.focus();
        }
      }
    } else if (action === "problem-close-preview") {
      $(".problem-output-panel")?.classList.remove("problem-output-expanded");
      button.remove();
      $('[data-action="problem-fullscreen"]')?.focus();
    } else if (action === "problem-format") {
      const version = revision,
        generation = epoch,
        selected =
          $('[data-action="problem-file"][aria-selected="true"]')?.dataset
            .file || "js";
      try {
        formatter ??= await import("./formatter.js");
        const result = await formatter.formatCode(
          editor.get()[selected],
          selected,
        );
        if (version === revision && generation === epoch) {
          editor.replace(selected, result.trimEnd());
          revision++;
          flushDraft();
          toast("Đã định dạng tệp.");
        }
      } catch {
        toast("Kiểm tra cú pháp trước khi định dạng.");
      }
    } else if (action === "problem-answer") {
      const index = Number(button.dataset.question);
      if (answers[index] === null)
        answers[index] = Number(button.dataset.answer);
      paintReview();
    } else if (action === "problem-retry") {
      answers[Number(button.dataset.question)] = null;
      paintReview();
    } else if (action === "problem-match-check") {
      matching = [...$("#problem-matching").querySelectorAll("select")].every(
        (s) => Number(s.value) === Number(s.dataset.match) && s.value !== "",
      );
      $("#problem-match-feedback").textContent = matching
        ? "✓ Ghép đúng các phần tử, sự kiện và handler."
        : "Chưa khớp. Đối chiếu Event Mapping ở chế độ Hướng dẫn.";
    } else if (action === "problem-order-check") {
      ordering = $$("[data-order]").every((s) => s.value === s.dataset.order);
      $("#problem-order-feedback").textContent = ordering
        ? "✓ SELECT → LISTEN → HANDLE. Function declaration có thể được khai báo sau nhờ hoisting; đây là thứ tự trình bày sư phạm."
        : "Hãy xếp SELECT, LISTEN, HANDLE vào vị trí 1, 2, 3.";
    } else if (action === "problem-debug-start") {
      const current = lesson;
      writeDraft(localStorage, current.id, "practice", {
        html: current.html,
        css: current.css || "",
        js: current.brokenCode,
      });
      location.hash = "#bai-toan/" + current.id + "/practice";
    }
    return true;
  }
  function input(target) {
    if (
      [
        "problem-search",
        "problem-level",
        "problem-crud",
        "problem-concept",
      ].includes(target.id)
    )
      filter();
    if (target.id === "problem-width")
      $("#problem-workbench")?.style.setProperty(
        "--code-width",
        target.value + "%",
      );
  }
  function change(target) {
    input(target);
    if (target.id === "problem-picker")
      location.hash = "#bai-toan/" + target.value + "/" + mode;
    if (target.id === "problem-zoom")
      $("#problem-workbench").style.setProperty(
        "--preview-scale",
        target.value,
      );
    if (target.id === "problem-compare") {
      $("#problem-reference-box").hidden = !target.checked;
      $("#problem-workbench").classList.toggle(
        "studio-single-preview",
        !target.checked,
      );
      $("#problem-reference-tab").disabled = !target.checked;
      if (
        !target.checked &&
        $("#problem-workbench").dataset.pane === "reference"
      )
        $('[data-action="problem-pane"][data-pane="result"]').click();
      if (target.checked) runReference();
      else reference?.stop();
    }
  }
  return { list, open, dispose, click, input, change, flushDraft };
}
