import {
  FOUNDATIONS,
  FOUNDATION_GROUPS,
  PREREQUISITES,
} from "./foundations.js";
import { createFoundationsReader } from "./foundations-ui.js";
import { PROBLEMS, LEVELS } from "./problems/index.js";
import { createProblemStudio } from "./problem-studio.js";
import { createProblemPages } from "./problem-pages.js";
import { DEBUG_CASES } from "./debugging.js";
import { TOPICS, LABS, API_CATALOG } from "./curriculum.js";
import { PROJECTS } from "./projects.js";
import { mergeProgress } from "./progress.js";
import { QUESTIONS } from "./questions.js";
import { REPAIR_TASKS } from "./repairs-extra.js";
import { navigationBar, learningHome } from "./navigation.js";
import { createEditor } from "../src/editor.js";
import { launch } from "../src/runner.js";
import {
  LADDER,
  roundOf,
  safetyScore,
  shuffle,
  planQuestions,
  planRepairs,
  olympiaPoints,
  rescuePoints,
} from "./assessment.js";

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const topicName = (id) => TOPICS.find((t) => t.id === id)?.name || "Tích hợp";
const fmt = (n) => new Intl.NumberFormat("vi-VN").format(n);
const CHALLENGES = [
  ...LABS.map((l) => ({
    ...l,
    id: "c-" + l.id,
    originalId: l.id,
    title: l.title,
    challenge: true,
  })),
  ...REPAIR_TASKS,
];
const TASKS = [
  ...LABS,
  ...CHALLENGES,
  ...PROJECTS.flatMap((p) => p.steps),
  ...FOUNDATIONS,
  ...PROBLEMS,
];
const validIDs = new Set(TASKS.map((t) => t.id));
const key = "js-studio-progress-v1";
let progress = { version: 1, done: [], assisted: [], attempts: [] };
try {
  const p = JSON.parse(localStorage.getItem(key) || "{}");
  if (p.version === 1) {
    progress.done = (p.done || []).filter((id) => validIDs.has(id));
    progress.assisted = (p.assisted || []).filter((id) => validIDs.has(id));
    progress.attempts = (p.attempts || [])
      .filter(
        (x) =>
          ["olympia", "millionaire", "rescue"].includes(x.mode) &&
          Number.isFinite(x.score),
      )
      .slice(-20);
  }
} catch {}
const drafts = new Map();
let navigationIndex = Number(history.state?.jsStudioIndex) || 0;
let restoringHistory = false;
function recordNavigation() {
  if (history.state?.jsStudioURL !== location.href) navigationIndex++;
  else navigationIndex = Number(history.state.jsStudioIndex) || navigationIndex;
  history.replaceState(
    {
      ...history.state,
      jsStudioIndex: navigationIndex,
      jsStudioURL: location.href,
    },
    "",
    location.href,
  );
}
let challengeFilters = { query: "", topic: "all", level: "all" };
let resumeActivity = null;
try {
  const saved = JSON.parse(localStorage.getItem("js-studio-last-activity"));
  if (
    saved &&
    typeof saved.hash === "string" &&
    /^#(?:bai-toan|nen-tang|hoc|challenges|du-an)\/[a-zA-Z0-9/-]+$/.test(
      saved.hash,
    )
  )
    resumeActivity = saved;
} catch {}
let foundationsReader;
let problemStudio, problemPages;
let editor,
  preview,
  reference,
  checker,
  currentTask,
  currentChallenge = false,
  activePane = "dom",
  dirty = false,
  draftRevision = 0,
  logs = [],
  events = [],
  dom = [],
  routeGeneration = 0,
  assisted = false,
  game = null,
  timer = null,
  formatter;
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(progress));
  } catch {
    toast("Chưa lưu được tiến độ trên thiết bị này. Bạn vẫn có thể tiếp tục.");
  }
  $("#progress-count").textContent = progress.done.length;
}
function toast(text) {
  $("#toast").textContent = text;
  $("#toast").classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $("#toast").classList.remove("show"), 3500);
}
function modal(html) {
  $("#modal-content").innerHTML = html;
  $("#modal").showModal();
}
function cleanup() {
  problemStudio?.dispose();
  foundationsReader?.dispose();
  routeGeneration++;
  clearInterval(timer);
  timer = null;
  editor?.destroy();
  editor = null;
  preview?.stop();
  reference?.stop();
  checker?.stop();
  preview = reference = checker = null;
  document.body.classList.remove(
    "learning-home-active",
    "legacy-studio-active",
    "rescue-studio-active",
    "quiz-studio-active",
  );
}
function topicOptions() {
  return TOPICS.map(
    (t) => `<option value="${t.id}">${esc(t.name)}</option>`,
  ).join("");
}
function foundationSidebar(active) {
  return `<label class="sidebar-search"><span>Tìm kiến thức nền tảng</span><input id="lesson-search" placeholder="Tên chuyên đề hoặc khái niệm…" type="search"></label><div class="module-list">${FOUNDATION_GROUPS.map(
    (group) =>
      `<details class="module" ${FOUNDATIONS.some((l) => l.id === active && l.group === group) ? "open" : ""}><summary><span>${esc(group)}</span><small>${FOUNDATIONS.filter((l) => l.group === group).length}</small></summary>${FOUNDATIONS.filter(
        (l) => l.group === group,
      )
        .map(
          (l) =>
            `<a class="lesson-link ${l.id === active ? "current" : ""}" href="#nen-tang/${l.id}" data-search="${esc((l.title + " " + l.summary + " " + l.sections.map((s) => s.heading).join(" ")).toLocaleLowerCase("vi"))}"><span class="lesson-check">${progress.done.includes(l.id) ? "✓" : String(l.order).padStart(2, "0")}</span>${esc(l.title)}</a>`,
        )
        .join("")}</details>`,
  ).join("")}</div>`;
}
function sidebar(mode, active = "") {
  const list = mode === "challenges" ? CHALLENGES : LABS;
  return `<aside class="sidebar"><div class="sidebar-label">Learn by Doing</div><nav class="study-nav" aria-label="Nhóm nội dung"><a href="#hoc-tap">← Trung tâm học</a><a class="active" href="#${mode === "test" ? "kiem-tra" : mode}">${{ "bai-toan": "Bài toán thực hành", "nen-tang": "Nền tảng JavaScript", hoc: "Thí nghiệm JS–DOM", challenges: "Luyện sửa mã", "du-an": "Dự án mẫu", test: "Kiểm tra", api: "Tra cứu API DOM", "tu-dien": "Từ điển", "ban-do": "Bản đồ kiến thức", "go-loi": "Debugging Lab", "giao-vien": "Dành cho GV", "hoc-tap": "Chọn cách học" }[mode] || "Học JavaScript"}</a></nav>${
    mode === "bai-toan"
      ? `<label class="sidebar-search"><span>Tìm bài trong lộ trình</span><input id="lesson-search" placeholder="Tên bài hoặc kiến thức…" type="search"></label><div class="module-list">${LEVELS.map(
          (level, i) =>
            `<details class="module" ${PROBLEMS.some((p) => p.id === active && p.level === i) ? "open" : ""}><summary><span>${i} · ${esc(level)}</span><small>${PROBLEMS.filter((p) => p.level === i).length}</small></summary>${PROBLEMS.filter(
              (p) => p.level === i,
            )
              .map(
                (p) =>
                  `<a class="lesson-link ${p.id === active ? "current" : ""}" href="#bai-toan/${p.id}/explore" data-search="${esc((p.title + " " + p.description + " " + p.languageConcepts.join(" ")).toLocaleLowerCase("vi"))}"><span class="lesson-check">${progress.done.includes(p.id) ? "✓" : String(p.number).padStart(2, "0")}</span>${esc(p.title)}</a>`,
              )
              .join("")}</details>`,
        ).join("")}</div>`
      : mode === "nen-tang"
        ? foundationSidebar(active)
        : ["hoc", "challenges"].includes(mode)
          ? `<label class="sidebar-search"><span>Tìm bài học</span><input id="lesson-search" placeholder="Tên bài, API hoặc chủ đề…" type="search"></label><div class="module-list">${TOPICS.map(
              (t) =>
                `<details class="module" ${list.some((l) => l.id === active && l.topic === t.id) ? "open" : ""}><summary><span>${esc(t.name)}</span><small>${list.filter((l) => l.topic === t.id).length}</small></summary>${list
                  .filter((l) => l.topic === t.id)
                  .map(
                    (l) =>
                      `<a href="#${mode}/${l.id}" class="lesson-link ${l.id === active ? "current" : ""}" data-search="${esc((l.title + " " + topicName(l.topic) + " " + l.js).toLowerCase())}"><span class="lesson-check">${progress.done.includes(l.id) ? "✓" : "·"}</span>${esc(l.title)}</a>`,
                  )
                  .join("")}</details>`,
            ).join("")}</div>`
          : `<div class="side-note"><strong>Từ dữ liệu đến giao diện</strong><p>Chọn nút DOM. Gắn hành vi. Thay đổi trạng thái. Quan sát lại kết quả.</p></div>`
  }<div class="sidebar-progress"><span>${progress.done.length} hoạt động đã đạt</span><button data-action="progress">Quản lý tiến độ</button></div></aside>`;
}
function shell(mode, content, active = "") {
  cleanup();
  const activeTitle = TASKS.find((t) => t.id === active)?.title || "";
  if (active && mode !== "test") {
    resumeActivity = { hash: location.hash, title: activeTitle };
    try {
      localStorage.setItem(
        "js-studio-last-activity",
        JSON.stringify(resumeActivity),
      );
    } catch {}
  }
  $("#app").innerHTML =
    `<div class="workspace">${sidebar(mode, active)}<main id="main" tabindex="-1">${navigationBar(mode, active, activeTitle, esc)}${content}</main></div>`;
  $$("[data-nav]").forEach((n) =>
    n.classList.toggle(
      "active",
      mode !== "test" ? n.dataset.nav === "learn" : n.dataset.nav === "test",
    ),
  );
}
const levelText = (n) =>
  ["", "Cơ bản", "Trung cấp", "Nâng cao"][n] || "Tích hợp";
function markDone(task, withHelp = false) {
  if (!progress.done.includes(task.id)) progress.done.push(task.id);
  if (withHelp && !progress.assisted.includes(task.id))
    progress.assisted.push(task.id);
  save();
  const n = $(".lesson-link.current .lesson-check");
  if (n) n.textContent = "✓";
}
function theory(task) {
  const prerequisites = (PREREQUISITES[task.topic] || [])
    .map((id) => FOUNDATIONS.find((l) => l.id === id))
    .filter(Boolean);
  return `<div class="knowledge-prerequisites"><b>Kiến thức nền tảng</b>${prerequisites.map((l) => `<a href="#nen-tang/${l.id}">${esc(l.title)}</a>`).join("")}</div><details class="theory"><summary>Lý thuyết & cách nghĩ <span>CSE122 · ${esc(task.chapter)}</span></summary><div class="theory-grid">${task.theory.map((p) => `<section><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></section>`).join("")}<section><h3>Dự đoán trước khi chạy</h3><p>${esc(task.predict)}</p></section><section><h3>Thử thêm một bước</h3><p>${esc(task.extension)}</p></section></div><a href="${esc(task.source)}" target="_blank" rel="noopener">Đọc API gốc trên MDN</a></details>`;
}
function workbench(task, challenge) {
  return `<div class="lab-brief"><div><span class="eyebrow">${esc(topicName(task.topic))} · ${levelText(task.level)}${challenge ? " · SỬA MÃ" : ""}</span><h1>${esc(task.title)}</h1><p>${esc(task.summary)}</p></div><div class="task-tools"><button class="quiet" data-action="hint">Gợi ý</button><button class="quiet" data-action="solution">${challenge ? "Xem lời giải" : "Khôi phục ví dụ"}</button></div></div>${theory(task)}<div class="experiment"><div class="experiment-heading"><span class="experiment-step">${challenge ? "Mục tiêu sửa mã" : "Hãy trải nghiệm"}</span><p>${esc(task.steps[0])}</p><details><summary>Các bước thử</summary><ol>${task.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></details></div><div class="lab-toolbar"><div class="button-group"><button class="btn" data-action="run">Chạy mã <kbd>⌘ / Ctrl ↵</kbd></button><button class="btn secondary" data-action="check">Kiểm tra hành vi</button><button class="quiet" data-action="stop">Dừng</button><button class="quiet" data-action="lab-study">Yêu cầu & lý thuyết</button><button class="quiet" data-action="lab-tools" aria-expanded="false">DOM / Console</button></div><div class="toolbar-options"><label><input id="compare-toggle" type="checkbox" checked> Giao diện mẫu</label><span id="run-status" role="status">Sẵn sàng chạy</span></div></div><div class="mobile-switch" role="tablist" aria-label="Vùng làm việc"><button role="tab" aria-selected="true" data-action="mobile-pane" data-pane="code">Mã nguồn</button><button role="tab" aria-selected="false" data-action="mobile-pane" data-pane="preview">Kết quả</button><button role="tab" aria-selected="false" data-action="mobile-pane" data-pane="reference">Mẫu</button></div><div class="workbench" data-mobile="code"><section class="editor-panel" aria-label="Trình soạn thảo"><div class="file-toolbar"><div class="file-tabs" role="tablist" aria-label="Tệp mã nguồn">${["js", "html", "css"].map((f, i) => `<button role="tab" aria-selected="${i === 0}" data-action="file" data-file="${f}">${f === "js" ? "script.js" : f === "html" ? "index.html" : "style.css"}</button>`).join("")}</div><button class="format-button" data-action="format" title="Định dạng tệp đang mở">Định dạng</button></div><div id="editor"></div><div class="editor-status"><span id="editor-status">JavaScript · Tab: 2</span><span>Chạy lại để áp dụng thay đổi</span></div></section><section class="output-panel" aria-label="Kết quả và công cụ DOM"><div class="preview-grid compare"><div class="preview-box"><div class="preview-label"><b>Kết quả của bạn</b><span>Thao tác trực tiếp</span></div><div id="preview"></div></div><div class="preview-box reference-box"><div class="preview-label"><b>Giao diện mẫu</b><span>Thử cùng thao tác</span></div><div id="reference"></div></div></div><div class="inspector"><div class="inspector-tabs" role="tablist" aria-label="Công cụ quan sát"><button role="tab" aria-selected="true" data-action="inspect-tab" data-tab="dom">Cây DOM <span id="dom-count">0</span></button><button role="tab" aria-selected="false" data-action="inspect-tab" data-tab="console">Console <span id="console-count">0</span></button><button role="tab" aria-selected="false" data-action="inspect-tab" data-tab="events">Sự kiện <span id="event-count">0</span></button></div><div id="inspector-content" role="tabpanel" tabindex="0"></div></div></section></div><div id="feedback" role="status"></div><div class="lab-bottom"><p id="lab-completion">${progress.done.includes(task.id) ? "✓ Đã đạt bài này" + (progress.assisted.includes(task.id) ? " · có tham khảo" : "") : challenge ? "Sửa mã lỗi để vượt qua mọi kiểm tra tương tác." : "Quan sát DOM khi thao tác. Kiểm tra hành vi để ghi nhận hoàn thành."}</p><button class="quiet" data-action="next-lab">${game?.mode === "rescue" ? "Nhiệm vụ tiếp theo" : "Bài tiếp theo"}</button></div></div>`;
}
async function openTask(task, mode = "hoc", challenge = false) {
  currentTask = task;
  currentChallenge = challenge;
  assisted = false;
  logs = [];
  events = [];
  dom = [];
  activePane = "dom";
  const gameHeader =
    game?.mode === "rescue"
      ? `<div class="game-mini"><strong>DOM cứu hộ · ${game.index + 1}/30</strong><span>${fmt(game.score)} điểm</span><button class="quiet" data-action="exit-game">Kết thúc lượt</button></div>`
      : "";
  shell(mode, gameHeader + workbench(task, challenge), task.id);
  document.body.classList.add("legacy-studio-active");
  document.body.classList.toggle(
    "rescue-studio-active",
    game?.mode === "rescue",
  );
  $(".lab-bottom").prepend($("#run-status"));
  const draft =
    game?.mode === "rescue"
      ? null
      : drafts.get((challenge ? "challenge:" : "learn:") + task.id);
  let files = draft || {
    js: challenge ? task.broken : task.js,
    html: task.html,
    css: task.css || "",
  };
  const opening = routeGeneration;
  if (!draft) {
    try {
      formatter ??= await import("./formatter.js");
      files = await formatter.formatFiles(files);
    } catch {}
    if (opening !== routeGeneration) return;
  }
  editor = createEditor(
    $("#editor"),
    files,
    () => {
      dirty = true;
      draftRevision++;
      if ($("#run-status"))
        $("#run-status").textContent = "Mã đã đổi · cần chạy lại";
      if (!game)
        drafts.set(
          (challenge ? "challenge:" : "learn:") + task.id,
          editor.get(),
        );
    },
    runCurrent,
    { onFormat: () => $('[data-action="format"]')?.click() },
  );
  dirty = false;
  runCurrent();
  runReference();
}
function paintInspector() {
  const host = $("#inspector-content");
  if (!host) return;
  $("#dom-count").textContent = dom.length;
  $("#console-count").textContent = logs.length;
  $("#event-count").textContent = events.length;
  if (activePane === "dom")
    host.innerHTML = dom.length
      ? `<div class="dom-tree">${dom.map((n) => `<button class="dom-node" data-action="inspect-node" data-selector="${esc(n.selector || n.tag)}" style="--depth:${n.depth}"><span class="tree-stem">└</span> <b>&lt;${esc(n.tag)}</b>${n.id ? ` <i>id</i>=<em>"${esc(n.id)}"</em>` : ""}${n.classes.length ? ` <i>class</i>=<em>"${esc(n.classes.join(" "))}"</em>` : ""}${n.attrs ? ` <small>${esc(n.attrs)}</small>` : ""}<b>&gt;</b> <span>${esc(n.text)}</span></button>`).join("")}</div>`
      : '<p class="inspector-empty">Chạy mã để quan sát cây DOM. Nhánh cập nhật khi nội dung, class hoặc thuộc tính đổi.</p>';
  else if (activePane === "console")
    host.innerHTML = logs.length
      ? logs
          .map(
            (l) =>
              `<div class="console-line ${esc(l.level)}"><b>${esc(l.level)}</b><code>${esc(l.text)}</code></div>`,
          )
          .join("")
      : '<p class="inspector-empty">Thêm console.log(...) vào mã để theo dõi giá trị.</p>';
  else
    host.innerHTML = events.length
      ? events
          .map(
            (e) =>
              `<div class="event-line"><b>${esc(e.type)}</b><code>${esc(e.target)}</code><small>${esc(e.path)}${e.key ? " · phím " + esc(e.key) : ""}${e.value ? " · " + esc(e.value) : ""}</small></div>`,
          )
          .join("")
      : '<p class="inspector-empty">Bấm nút, nhập dữ liệu hoặc gửi biểu mẫu trong kết quả để ghi lại đường đi sự kiện.</p>';
}
function runCurrent() {
  if (!editor) return;
  preview?.stop();
  logs = [];
  events = [];
  dom = [];
  paintInspector();
  $("#preview").innerHTML = "";
  try {
    preview = launch($("#preview"), editor.get(), {
      onMessage(type, data) {
        if (type === "dom") dom = data;
        if (type === "console") logs = [...logs, data].slice(-80);
        if (type === "event") events = [data, ...events].slice(0, 50);
        if (type === "runtime-error") {
          $("#run-status").textContent = "Có lỗi · xem Console";
          revealLegacyConsole();
        }
        if (
          type === "ready" &&
          $("#run-status").textContent !== "Có lỗi · xem Console"
        )
          $("#run-status").textContent = "Đang chạy · DOM đã được đặt lại";
        paintInspector();
      },
    });
    dirty = false;
    $("#run-status").textContent = "Đang khởi tạo…";
  } catch (e) {
    $("#run-status").textContent = "Chưa chạy được";
    logs.push({ level: "error", text: e.message });
    activePane = "console";
    selectInspector("console");
    revealLegacyConsole();
  }
}
function revealLegacyConsole() {
  if (!document.body.classList.contains("legacy-studio-active")) return;
  $(".experiment")?.classList.add("legacy-inspector-open");
  $('[data-action="lab-tools"]')?.setAttribute("aria-expanded", "true");
  selectInspector("console");
}
function runReference() {
  reference?.stop();
  $("#reference").innerHTML = "";
  try {
    reference = launch($("#reference"), {
      js: currentTask.js,
      html: currentTask.html,
      css: currentTask.css || "",
    });
  } catch (e) {
    $("#reference").textContent = e.message;
  }
}
function selectInspector(tab) {
  activePane = tab;
  $$(".inspector-tabs button").forEach((b) =>
    b.setAttribute("aria-selected", String(b.dataset.tab === tab)),
  );
  paintInspector();
}
async function checkCurrent() {
  if (!editor || checker || game?.answered) return;
  const session = game,
    taskIndex = game?.index,
    revision = draftRevision;
  let localCheck;
  const button = $('[data-action="check"]'),
    generation = routeGeneration,
    task = currentTask,
    files = editor.get();
  button.disabled = true;
  button.textContent = "Đang thử thao tác…";
  try {
    localCheck = launch(document.body, files, {
      tests: task.tests,
      hidden: true,
    });
    checker = localCheck;
    const results = await localCheck.report;
    if (
      generation !== routeGeneration ||
      game !== session ||
      game?.index !== taskIndex ||
      game?.answered
    )
      return;
    if (revision !== draftRevision) {
      toast("Mã đã đổi trong khi kiểm tra. Hãy kiểm tra lại phiên bản mới.");
      return;
    }
    const passed =
      results.length === task.tests.length && results.every((r) => r.pass);
    $("#feedback").innerHTML =
      `<div class="feedback ${passed ? "good" : "bad"}"><button class="quiet feedback-close" data-action="lab-close-feedback" aria-label="Đóng kết quả kiểm tra">Đóng ×</button><strong>${passed ? "✓ Đạt tất cả kiểm tra hành vi" : "Chưa đạt · kiểm tra lại hành vi"}</strong><ul>${results.map((r) => `<li>${r.pass ? "✓" : "×"} ${esc(r.name)}${r.error ? "<small>" + esc(r.error) + "</small>" : ""}</li>`).join("")}</ul><p>Các thao tác thử chạy trên một bản DOM mới; khung bạn đang quan sát được giữ nguyên.</p></div>`;
    if (passed) {
      markDone(task, assisted);
      $("#lab-completion").textContent =
        "✓ Đã đạt bài này" + (assisted ? " · có tham khảo" : "");
      if (game?.mode === "rescue") {
        const points = rescuePoints(game.mistakes, game.hint, game.revealed);
        game.score += points;
        game.records.push({
          id: task.id,
          title: task.title,
          correct: true,
          points,
          assisted: game.hint || game.revealed,
        });
        game.answered = true;
        $(".game-mini span").textContent = fmt(game.score) + " điểm";
      }
    } else if (game?.mode === "rescue") game.mistakes++;
  } catch (e) {
    if (generation === routeGeneration)
      $("#feedback").innerHTML =
        '<div class="feedback bad">' + esc(e.message) + "</div>";
  } finally {
    localCheck?.stop();
    if (checker === localCheck) checker = null;
    if (generation === routeGeneration) {
      button.disabled = false;
      button.textContent = "Kiểm tra hành vi";
    }
  }
}
function showLearningHome() {
  shell(
    "hoc-tap",
    learningHome({ repairs: CHALLENGES.length, resume: resumeActivity, esc }),
  );
  document.body.classList.add("learning-home-active");
}
function showLabsLibrary() {
  shell(
    "hoc",
    `<div class="page-title"><span class="eyebrow">THÍ NGHIỆM JS–DOM</span><h1>Chọn một tương tác để khám phá.</h1><p>Chạy mã mẫu, thay đầu vào và quan sát DOM. Muốn tìm lỗi và tự sửa, mở <a href="#challenges">Luyện sửa mã</a>.</p></div><div class="task-list">${LABS.map((t) => `<a class="task-row" href="#hoc/${t.id}"><span class="task-mark">${levelText(t.level)}</span><span><strong>${esc(t.title)}</strong><small>${esc(t.summary)}</small></span><span class="row-meta">${topicName(t.topic)}</span></a>`).join("")}</div>`,
  );
}
function showChallenges() {
  shell(
    "challenges",
    `<div class="page-title"><span class="eyebrow">SỬA MÃ · THỬ TƯƠNG TÁC</span><h1>Mỗi lỗi là một điều cần hiểu.</h1><p>${CHALLENGES.length} tình huống hỏng: đối chiếu mẫu, sửa JavaScript rồi kiểm tra hành vi thật. Không giới hạn thời gian.</p></div><div class="library-filters"><label>Tìm thử thách<input id="challenge-search" type="search" placeholder="Tìm theo tên hoặc nội dung…"></label><label>Chủ đề<select id="challenge-topic"><option value="all">Tất cả chủ đề</option>${topicOptions()}</select></label><label>Mức độ<select id="challenge-level"><option value="all">Tất cả mức độ</option><option value="1">Cơ bản</option><option value="2">Trung cấp</option><option value="3">Nâng cao</option></select></label><button class="btn secondary" data-action="random-challenge">Chọn ngẫu nhiên</button></div><p id="challenge-count" class="muted" role="status"></p><div id="challenge-list" class="task-list"></div>`,
  );
  $("#challenge-search").value = challengeFilters.query;
  $("#challenge-topic").value = challengeFilters.topic;
  $("#challenge-level").value = challengeFilters.level;
  filterChallenges();
}
function filteredChallenges() {
  const text = ($("#challenge-search")?.value || "")
      .trim()
      .toLocaleLowerCase("vi"),
    topic = $("#challenge-topic")?.value || "all",
    level = $("#challenge-level")?.value || "all";
  challengeFilters = {
    query: $("#challenge-search")?.value || "",
    topic,
    level,
  };
  return CHALLENGES.filter(
    (t) =>
      (topic === "all" || t.topic === topic) &&
      (level === "all" || t.level === Number(level)) &&
      (t.title + " " + t.summary).toLocaleLowerCase("vi").includes(text),
  );
}
function filterChallenges() {
  const selected = filteredChallenges().sort(
    (a, b) => a.level - b.level || a.title.localeCompare(b.title, "vi"),
  );
  $("#challenge-count").textContent =
    `${selected.length}/${CHALLENGES.length} bài · Cơ bản ${CHALLENGES.filter((t) => t.level === 1).length} · Trung cấp ${CHALLENGES.filter((t) => t.level === 2).length} · Nâng cao ${CHALLENGES.filter((t) => t.level === 3).length}`;
  $("#challenge-list").innerHTML =
    selected
      .map(
        (t) =>
          `<a class="task-row" href="#challenges/${t.id}"><span class="task-mark">${progress.done.includes(t.id) ? "✓" : "{ }"}</span><span><strong>${esc(t.title)}</strong><small>${esc(t.summary)}</small></span><span class="row-meta">${esc(topicName(t.topic))}<small>${levelText(t.level)}</small></span></a>`,
      )
      .join("") ||
    '<p class="empty">Không có bài phù hợp. Thử bỏ bớt bộ lọc.</p>';
}
function showProjects() {
  shell(
    "du-an",
    `<div class="page-title"><span class="eyebrow">TỪ THÍ NGHIỆM ĐẾN SẢN PHẨM</span><h1>Ghép kiến thức thành ứng dụng.</h1><p>Ba dự án, mỗi dự án bốn bước chạy độc lập. Bắt đầu từ mã mẫu, sau đó mở cùng bước trong chế độ sửa lỗi.</p></div><div class="project-list">${PROJECTS.map((p, i) => `<article class="project"><div class="project-emblem">${["&lt;book&gt;", "submit()", "[ tasks ]"][i]}</div><div><h2>${esc(p.title)}</h2><p>${esc(p.summary)}</p><ol>${p.steps.map((s) => `<li><a href="#du-an/${p.id}/${s.id}">${esc(s.title)}</a>${progress.done.includes(s.id) ? " ✓" : ""}</li>`).join("")}</ol><a class="btn secondary" href="#du-an/${p.id}/${p.steps[0].id}">Mở dự án</a></div></article>`).join("")}</div>`,
  );
}
function showAPI() {
  shell(
    "api",
    `<div class="page-title"><span class="eyebrow">CÔNG CỤ THAO TÁC DOM</span><h1>Tìm API, hiểu lúc dùng.</h1><p>${API_CATALOG.length} API và khái niệm thiết yếu. Mỗi mục có cú pháp, lỗi thường gặp và thí nghiệm liên quan.</p></div><div class="library-filters"><label>Tìm API<input id="api-search" type="search" placeholder="querySelector, closest, FormData…"></label><label>Nhóm<select id="api-group"><option value="all">Tất cả nhóm</option>${[...new Set(API_CATALOG.map((a) => a.group))].map((g) => `<option>${esc(g)}</option>`).join("")}</select></label></div><p id="api-count" class="muted"></p><div id="api-list" class="api-list"></div>`,
  );
  filterAPI();
}
function filterAPI() {
  const text = ($("#api-search").value || "").toLowerCase(),
    group = $("#api-group").value;
  const list = API_CATALOG.filter(
    (a) =>
      (group === "all" || a.group === group) &&
      (a.name + " " + a.description + " " + a.syntax)
        .toLowerCase()
        .includes(text),
  );
  $("#api-count").textContent = list.length + " mục phù hợp";
  $("#api-list").innerHTML =
    list
      .map(
        (a) =>
          `<details class="api-row"><summary><code>${esc(a.name)}</code><span>${esc(a.description)}</span><small>${esc(a.group)}</small></summary><div><pre>${esc(a.syntax)}</pre><p><strong>Lỗi thường gặp:</strong> ${esc(a.pitfall)}</p><div class="button-row">${LABS.some((l) => l.id === a.labId) ? `<a class="btn secondary" href="#hoc/${a.labId}">Thử trong Studio</a>` : ""}<a href="${esc(a.source)}" target="_blank" rel="noopener">Tài liệu MDN</a></div></div></details>`,
      )
      .join("") ||
    '<p class="empty">Không tìm thấy API. Thử một từ khóa ngắn hơn.</p>';
}
function showTestHome() {
  shell(
    "test",
    `<div class="page-title test-title"><span class="eyebrow">SÂN CHƠI JAVASCRIPT · 30 CÂU MỖI LƯỢT</span><h1>Đọc được mã.<br>Làm chủ được tương tác.</h1><p>${QUESTIONS.length} câu hỏi và ${CHALLENGES.length} nhiệm vụ sửa mã. Trộn câu hỏi, trộn đáp án, phản hồi ngay sau mỗi lựa chọn.</p></div><div class="practice-note"><b>Luyện tập trên thiết bị</b><p>Kết quả không gửi cho giảng viên. Có thể tải kết quả sau lượt chơi. Hệ thống không yêu cầu tên hoặc tài khoản.</p></div><div class="game-options"><article class="game-option olympia"><span class="game-symbol">DOM ★</span><div><h2>Chinh phục đỉnh JS</h2><p>30 câu · 4 vòng 6–8–8–8 · từ khóa 8 chữ · ngôi sao hy vọng.</p><button class="btn" data-action="setup-game" data-mode="olympia">Bắt đầu chinh phục</button></div></article><article class="game-option"><span class="game-symbol">100.000</span><div><h2>Triệu phú JavaScript</h2><p>30 bậc điểm · mốc an toàn 10 và 20 · ba quyền trợ giúp. Sai một câu sẽ kết thúc sớm.</p><button class="btn secondary" data-action="setup-game" data-mode="millionaire">Ngồi vào ghế nóng</button></div></article><article class="game-option"><span class="game-symbol">fix()</span><div><h2>DOM cứu hộ</h2><p>30 nhiệm vụ sửa mã · mẫu tương tác bên cạnh · chấm bằng click, input và trạng thái DOM.</p><button class="btn secondary" data-action="setup-game" data-mode="rescue">Nhận nhiệm vụ</button></div></article></div>`,
  );
}
function setupGame(mode) {
  modal(
    `<span class="eyebrow">LUYỆN TẬP · KHÔNG GỬI DỮ LIỆU</span><h2>${{ olympia: "Chinh phục đỉnh JS", millionaire: "Triệu phú JavaScript", rescue: "DOM cứu hộ" }[mode]}</h2><p>${mode === "rescue" ? "30 bài sửa mã chọn không lặp từ toàn bộ chủ đề. Tự sửa đúng +100; mỗi lần kiểm tra sai −10, gợi ý −20, tối thiểu 40. Xem lời giải nhận 0." : "30 câu chia đều ba mức độ: 10 cơ bản, 10 trung cấp, 10 nâng cao. Câu hỏi và đáp án được chọn lại mỗi lượt."}</p>${mode === "rescue" ? `<div class="form-stack"><label>Mức độ sửa mã<select id="game-repair-level"><option value="mixed">Trộn ba mức độ</option><option value="1">Cơ bản · 30 bài</option><option value="2">Trung cấp · 30 bài</option><option value="3">Nâng cao · 30 bài</option></select></label><p>Muốn chọn từng chủ đề? Mở <a href="#challenges" data-action="close-setup-link">Luyện sửa mã</a>.</p></div>` : `<div class="form-stack"><label>Phạm vi<select id="game-topic"><option value="all">Tổng hợp 8 chủ đề</option>${topicOptions()}</select></label><label><input id="game-code" type="checkbox"> Chỉ câu có mã (chọn Tổng hợp nếu không đủ câu)</label><label><input id="game-untimed" type="checkbox"> Không giới hạn thời gian</label></div>`}<p class="muted">${mode === "olympia" ? "Khởi động 6 câu (+10), chướng ngại 8 câu (+20), tăng tốc 8 câu (+10 và thưởng tốc độ), về đích 8 câu (+30). Ngôi sao một lần: đúng +60, sai −30." : mode === "millionaire" ? "60 giây mỗi câu; đạt câu 10 giữ 1.000, đạt câu 20 giữ 10.000. Dừng tự nguyện giữ điểm hiện tại. Điểm trò chơi không phải tiền thưởng." : "Các bài được chạy trong DOM mới. Kiểm tra hành vi không làm mất thao tác trên khung đang xem."}</p><p id="setup-error" role="alert"></p><button class="btn" data-action="start-game" data-mode="${mode}">Bắt đầu lượt 30 câu</button>`,
  );
}
function startGame(mode) {
  try {
    const focus = $("#game-topic")?.value || "all",
      pool =
        mode === "rescue"
          ? planRepairs(CHALLENGES, Math.random, {
              level: $("#game-repair-level")?.value || "mixed",
            })
          : planQuestions(QUESTIONS, {
              focus,
              codeOnly: $("#game-code")?.checked,
            });
    game = {
      mode,
      focus,
      pool,
      index: 0,
      score: 0,
      records: [],
      untimed: $("#game-untimed")?.checked || mode === "rescue",
      answered: false,
      used: {},
      revealed: [],
      wordTried: false,
      riskUsed: false,
      risk: false,
      mistakes: 0,
      hint: false,
      revealedSolution: false,
    };
    $("#modal").close();
    history.replaceState({ ...history.state }, "", "#kiem-tra");
    renderGame();
  } catch (e) {
    $("#setup-error").textContent = e.message;
  }
}
function renderGame() {
  window.scrollTo({ top: 0 });
  if (game.mode === "rescue") {
    game.mistakes = 0;
    game.hint = false;
    game.revealed = false;
    game.answered = false;
    openTask(game.pool[game.index], "test", true);
    return;
  }
  const g = game,
    q = g.pool[g.index];
  g.options = shuffle(
    q.options.map((text, i) => ({ text, correct: i === q.answer })),
  );
  g.eliminated = [];
  g.answered = false;
  g.seconds =
    g.mode === "millionaire" ? 60 : [20, 35, 20, 45][roundOf(g.index)];
  g.deadline = Date.now() + g.seconds * 1000;
  renderQuiz();
}
function renderQuiz() {
  const g = game,
    q = g.pool[g.index],
    round = roundOf(g.index),
    olym = g.mode === "olympia";
  shell(
    "test",
    `<section class="quiz"><div class="quiz-top"><div><span class="eyebrow">${olym ? "CHINH PHỤC ĐỈNH JS" : "TRIỆU PHÚ JAVASCRIPT"} · ${topicName(q.topic)}</span><h1>${olym ? ["Khởi động", "Vượt chướng ngại", "Tăng tốc", "Về đích"][round] : "Bậc điểm " + fmt(LADDER[g.index])}</h1></div><button class="quiet" data-action="exit-game">Kết thúc lượt</button></div><div class="quiz-layout"><article class="question-arena"><div class="round-strip" aria-label="Tiến độ ${g.index + 1}/30">${g.pool.map((_, i) => `<i class="${i < g.index ? "done" : i === g.index ? "current" : ""}"></i>`).join("")}</div><div class="question-meta"><span>Câu ${g.index + 1}/30 · ${levelText(q.level)}</span><b id="quiz-timer">${g.untimed ? "∞" : Math.max(0, Math.ceil((g.deadline - Date.now()) / 1000)) + "s"}</b></div><h2>${esc(q.text)}</h2>${q.code ? `<div class="quiz-code" id="quiz-code"></div>` : ""}<div class="answers">${g.options.map((o, i) => `<button class="answer ${g.answered ? (o.correct ? "correct" : g.selection === i ? "wrong" : "") : ""}" data-action="answer" data-index="${i}" ${g.answered || g.eliminated.includes(i) ? "disabled" : ""}><b>${String.fromCharCode(65 + i)}</b><span>${g.eliminated.includes(i) ? "Đã loại" : esc(o.text)}</span></button>`).join("")}</div>${
      !olym
        ? `<div class="lifelines">${[
            ["fifty", "50:50"],
            ["hint", "Gợi ý"],
            ["swap", "Đổi câu"],
          ]
            .map(
              ([id, text]) =>
                `<button data-action="lifeline" data-kind="${id}" ${g.used[id] || g.answered || (id === "swap" && !QUESTIONS.some((n) => n.topic === q.topic && n.level === q.level && !g.pool.some((p) => p.id === n.id))) ? "disabled" : ""}>${text}${g.used[id] ? " · đã dùng" : ""}</button>`,
            )
            .join("")}</div>`
        : ""
    }${g.showHint ? `<p class="hint">${esc(q.explain)}</p>` : ""}<div class="answer-feedback" role="status">${g.answered ? `<strong>${g.correct ? "✓ Chính xác" : "× Chưa đúng"}</strong><p>${esc(q.explain)}</p>` : ""}</div><div class="quiz-actions">${olym && round === 3 && !g.riskUsed && !g.answered ? '<label><input id="risk-star" type="checkbox" ' + (g.risk ? "checked" : "") + "> Ngôi sao hy vọng · đúng +60, sai −30</label>" : `<small>${olym ? "Chọn một đáp án để chốt." : "Mốc an toàn: câu 10 và 20."}</small>`}${g.answered ? `<button class="btn" data-action="next-question">${g.ended || g.index === 29 ? "Xem kết quả" : "Câu tiếp theo"}</button>` : !olym ? '<button class="btn secondary" data-action="finish-game">Dừng và giữ điểm</button>' : ""}</div></article><aside class="quiz-aside"><div class="score-panel"><span>Điểm hiện tại</span><strong>${fmt(g.score)}</strong></div>${
      olym
        ? `<div class="round-info"><h3>${[6, 8, 8, 8][round]} câu trong vòng</h3><p>${["Mỗi câu đúng được 10 điểm.", "Mỗi câu đúng +20 và mở một chữ. Từ khóa gồm tám chữ; đoán đúng một lần +40.", "Đúng +10; thưởng nửa số giây còn lại, tối đa +10. Không giới hạn giờ không có thưởng tốc độ.", "Đúng +30. Một lần dùng ngôi sao hy vọng."][round]}</p>${round === 1 ? `<div class="puzzle">${[..."CALLBACK"].map((c, i) => `<span>${g.revealed.includes(i) ? c : "·"}</span>`).join("")}</div><label>Từ khóa<input id="puzzle-word" maxlength="20" placeholder="8 chữ cái" ${g.wordTried ? "disabled" : ""}></label><button class="btn secondary" data-action="guess" ${g.wordTried ? "disabled" : ""}>${g.wordTried ? "Đã đoán" : "Đoán từ khóa"}</button>` : ""}</div>`
        : `<ol class="ladder">${LADDER.map(
            (n, i) =>
              `<li class="${i === g.index ? "current" : ""} ${i === 9 || i === 19 ? "safe" : ""}"><span>${i + 1}${i === 9 || i === 19 ? " ◆" : ""}</span><b>${fmt(n)}</b></li>`,
          )
            .reverse()
            .join("")}</ol>`
    }</aside></div></section>`,
  );
  document.body.classList.add("quiz-studio-active");
  const arena = $(".question-arena");
  const questionBody = document.createElement("div");
  questionBody.className = "quiz-question-body";
  const sourcePane = document.createElement("section");
  sourcePane.className = "quiz-source-pane";
  sourcePane.setAttribute("aria-label", "Đề bài và mã nguồn");
  const responsePane = document.createElement("section");
  responsePane.className = "quiz-response-pane";
  responsePane.setAttribute("aria-label", "Trả lời và phản hồi");
  [...arena.children].slice(2).forEach((child) => {
    (child.matches("h2, #quiz-code") ? sourcePane : responsePane).append(child);
  });
  questionBody.append(sourcePane, responsePane);
  arena.append(questionBody);
  if (!q.code) questionBody.classList.add("quiz-without-code");
  if (q.code) {
    const host = $("#quiz-code");
    editor = createEditor(
      host,
      { js: q.code, html: "", css: "" },
      () => {},
      () => {},
      { readOnly: true },
    );
    host.classList.add("readonly-code");
    host.querySelector(".cm-content").setAttribute("contenteditable", "false");
  }
  if (!g.untimed && !g.answered) {
    timer = setInterval(() => {
      if (!game) return;
      const remaining = Math.max(
        0,
        Math.ceil((g.deadline - Date.now()) / 1000),
      );
      if ($("#quiz-timer")) $("#quiz-timer").textContent = remaining + "s";
      if (!remaining) answerQuestion(-1);
    }, 250);
  }
}
function answerQuestion(index) {
  const g = game;
  if (!g || g.answered || g.mode === "rescue") return;
  if (!g.untimed && Date.now() >= g.deadline) index = -1;
  if (index >= 0 && g.eliminated.includes(index)) return;
  clearInterval(timer);
  g.selection = index;
  g.correct = index >= 0 && g.options[index]?.correct;
  g.answered = true;
  let points = 0;
  if (g.mode === "olympia") {
    points = olympiaPoints(g.index, g.correct, {
      risk: g.risk,
      seconds: Math.max(0, Math.ceil((g.deadline - Date.now()) / 1000)),
      untimed: g.untimed,
    });
    if (roundOf(g.index) === 3 && g.risk) g.riskUsed = true;
    if (roundOf(g.index) === 1 && g.correct) g.revealed.push(g.index - 6);
    g.score += points;
  } else {
    g.score = g.correct ? LADDER[g.index] : safetyScore(g.index);
    points = g.score;
    if (!g.correct) g.ended = true;
  }
  g.records.push({
    id: g.pool[g.index].id,
    title: g.pool[g.index].text,
    correct: g.correct,
    selected: index < 0 ? "Hết giờ" : g.options[index].text,
    answer: g.pool[g.index].options[0],
    explain: g.pool[g.index].explain,
    points,
    assisted: Object.keys(g.used).length > 0,
  });
  renderQuiz();
}
function nextQuestion() {
  if (!game) return;
  if (game.mode === "rescue" && !game.answered) {
    toast("Hãy đạt bài kiểm tra hoặc xem lời giải để kết thúc nhiệm vụ.");
    return;
  }
  if (game.ended || game.index === 29) {
    finishGame();
    return;
  }
  game.index++;
  game.risk = false;
  game.showHint = false;
  renderGame();
}
function lifeline(kind) {
  if (!game || game.answered || game.used[kind]) return;
  const g = game,
    q = g.pool[g.index];
  if (kind === "fifty")
    g.eliminated = shuffle(
      g.options.map((o, i) => (!o.correct ? i : -1)).filter((i) => i >= 0),
    ).slice(0, 2);
  if (kind === "hint") g.showHint = true;
  if (kind === "swap") {
    const ids = new Set(g.pool.map((q) => q.id)),
      alternatives = QUESTIONS.filter(
        (n) => n.topic === q.topic && n.level === q.level && !ids.has(n.id),
      );
    if (!alternatives.length) {
      toast("Đã dùng hết câu cùng chủ đề và mức độ trong đề này.");
      return;
    }
    g.pool[g.index] = shuffle(alternatives)[0];
    g.options = shuffle(
      g.pool[g.index].options.map((text, i) => ({ text, correct: i === 0 })),
    );
    g.eliminated = [];
    g.showHint = false;
  }
  g.used[kind] = true;
  renderQuiz();
}
function finishGame() {
  if (!game) return;
  clearInterval(timer);
  const result = {
    version: 1,
    mode: game.mode,
    date: new Date().toISOString(),
    score: game.score,
    planned: 30,
    answered: game.records.length,
    records: game.records,
    untimed: game.untimed,
  };
  game = null;
  progress.attempts.push({
    mode: result.mode,
    date: result.date,
    score: result.score,
    answered: result.answered,
  });
  progress.attempts = progress.attempts.slice(-20);
  save();
  showResult(result);
}
let lastResult;
function showResult(r) {
  lastResult = r;
  shell(
    "test",
    `<div class="result"><span class="eyebrow">KẾT QUẢ LUYỆN TẬP</span><h1>Mỗi lần thử, hiểu thêm một chút.</h1><div class="result-score">${fmt(r.score)} <small>điểm</small></div><p>${r.records.filter((x) => x.correct).length}/${r.answered} câu đã làm đúng · đã làm ${r.answered}/30 câu hoặc nhiệm vụ.</p><div class="button-row"><button class="btn" data-action="download-result">Tải kết quả JSON</button><button class="btn secondary" data-action="setup-game" data-mode="${r.mode}">Luyện tập lượt mới</button><a href="#kiem-tra">Chọn sân chơi</a></div><p class="practice-note">Kết quả nằm trên thiết bị này, không gửi cho giảng viên. Mã đang soạn chỉ được giữ trong phiên; tải kết quả nếu cần lưu minh chứng.</p><h2>Xem lại để tiến bộ</h2>${r.records.map((x, i) => `<details class="review"><summary>${x.correct ? "✓" : "×"} ${i + 1}. ${esc(x.title)}</summary>${x.selected ? `<p><b>Bạn chọn:</b> ${esc(x.selected)}</p>` : ""}${x.answer ? `<p><b>Tham khảo:</b> ${esc(x.answer)}</p>` : ""}<p>${esc(x.explain || "Hãy mở lại nhiệm vụ để đối chiếu hành vi và mã mẫu.")}</p></details>`).join("") || "<p>Bạn đã dừng trước câu đầu tiên. Có thể bắt đầu một lượt mới.</p>"}</div>`,
  );
}
function download(name, value) {
  const blob = new Blob([JSON.stringify(value, null, 2)], {
      type: "application/json",
    }),
    url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function route(event) {
  if (restoringHistory) {
    restoringHistory = false;
    return;
  }
  if (location.hash === "#main") {
    $("#main")?.focus();
    return;
  }
  window.scrollTo({ top: 0 });
  if (game) {
    const target = location.hash;
    const destinationIndex =
      history.state?.jsStudioURL === location.href
        ? Number(history.state.jsStudioIndex)
        : NaN;
    const delta = destinationIndex - navigationIndex;
    if (Number.isFinite(delta) && delta !== 0) {
      restoringHistory = true;
      history.go(-delta);
      confirmGameNavigation(target, delta);
    } else if (event?.oldURL) {
      restoringHistory = true;
      history.back();
      confirmGameNavigation(target);
    } else {
      history.replaceState({ ...history.state }, "", "#kiem-tra");
      confirmGameNavigation(target);
    }
    return;
  }
  recordNavigation();
  const [mode = "", id, step] = location.hash.slice(1).split("/");
  if (!mode || mode === "hoc-tap") {
    showLearningHome();
    return;
  }
  if (mode === "bai-toan") {
    id ? problemStudio.open(id, step) : problemStudio.list();
    return;
  }
  if (mode === "tu-dien") {
    problemPages.dictionary();
    return;
  }
  if (mode === "ban-do") {
    problemPages.map();
    return;
  }
  if (mode === "go-loi") {
    problemPages.debugging();
    return;
  }
  if (mode === "giao-vien") {
    problemPages.teacher();
    return;
  }
  if (mode === "nen-tang") {
    id ? foundationsReader.showLesson(id) : foundationsReader.renderLibrary();
    return;
  }
  if (mode === "kiem-tra") {
    showTestHome();
    return;
  }
  if (mode === "api") {
    showAPI();
    return;
  }
  if (mode === "du-an") {
    const project = PROJECTS.find((p) => p.id === id),
      task = project?.steps.find((t) => t.id === step);
    if (task) {
      openTask(task, "du-an", false);
      return;
    }
    showProjects();
    return;
  }
  if (mode === "challenges") {
    const task = CHALLENGES.find((t) => t.id === id);
    if (task) {
      openTask(task, mode, true);
      return;
    }
    showChallenges();
    return;
  }
  if (mode === "hoc") {
    const task = LABS.find((t) => t.id === id);
    if (task) openTask(task, "hoc");
    else showLabsLibrary();
    return;
  }
  showLearningHome();
  toast("Đường dẫn chưa có nội dung. Hãy chọn lại từ Trung tâm học.");
}
function nextLab() {
  if (game?.mode === "rescue") {
    nextQuestion();
    return;
  }
  const list = currentChallenge
      ? CHALLENGES.filter(
          (t) =>
            (challengeFilters.topic === "all" ||
              t.topic === challengeFilters.topic) &&
            (challengeFilters.level === "all" ||
              t.level === Number(challengeFilters.level)) &&
            (t.title + " " + t.summary)
              .toLocaleLowerCase("vi")
              .includes(challengeFilters.query.trim().toLocaleLowerCase("vi")),
        ).sort(
          (a, b) => a.level - b.level || a.title.localeCompare(b.title, "vi"),
        )
      : LABS,
    index = list.findIndex((l) => l.id === currentTask.id);
  if (index >= 0) {
    location.hash =
      "#" +
      (currentChallenge ? "challenges" : "hoc") +
      "/" +
      list[(index + 1) % list.length].id;
    return;
  }
  const p = PROJECTS.find((p) => p.steps.some((t) => t.id === currentTask.id));
  if (p) {
    const i = p.steps.findIndex((t) => t.id === currentTask.id);
    location.hash =
      i < 3 ? "#du-an/" + p.id + "/" + p.steps[i + 1].id : "#du-an";
  }
}
function confirmGameNavigation(target, historyDelta = null) {
  modal(
    `<h2>Rời lượt đang làm?</h2><p>Kết thúc lượt hiện tại và giữ kết quả những câu đã trả lời trước khi chuyển trang.</p><button class="btn" data-action="navigate-game" data-target="${esc(target)}" ${historyDelta !== null ? `data-history-delta="${historyDelta}"` : ""}>Kết thúc và chuyển trang</button><button class="btn secondary" data-action="close">Tiếp tục làm bài</button>`,
  );
}
document.addEventListener(
  "click",
  (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (
      !game ||
      !a ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      a.target === "_blank" ||
      a.hash === "#main" ||
      a.closest("#modal")
    )
      return;
    e.preventDefault();
    e.stopImmediatePropagation();
    confirmGameNavigation(a.hash);
  },
  true,
);
document.addEventListener("click", async (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (link && link.getAttribute("href") === location.hash) {
    e.preventDefault();
    if (link.dataset.action === "close") $("#modal").close();
    route();
    return;
  }
  const b = e.target.closest("[data-action]");
  if (!b) return;
  if (b.dataset.action?.startsWith("problem-")) {
    await problemStudio.click(b);
    return;
  }
  if (problemPages.click(b)) return;
  if (foundationsReader.handleClick(b)) return;
  const a = b.dataset.action;
  if (a === "theme") {
    const theme = document.body.dataset.theme === "dark" ? "light" : "dark";
    document.body.dataset.theme = theme;
    try {
      localStorage.setItem("js-studio-theme", theme);
    } catch {}
    b.textContent = theme === "dark" ? "Giao diện sáng" : "Giao diện tối";
    return;
  }
  if (a === "close-setup-link") {
    $("#modal").close();
    location.hash = "#challenges";
  } else if (a === "navigate-game") {
    const target = b.dataset.target;
    $("#modal").close();
    finishGame();
    if (b.hasAttribute("data-history-delta")) {
      history.go(Number(b.dataset.historyDelta));
      return;
    }
    if (location.hash === target) route();
    else location.hash = target;
  } else if (a === "close") $("#modal").close();
  else if (a === "focus") {
    document.body.classList.toggle("focus-mode");
    b.textContent = document.body.classList.contains("focus-mode")
      ? "Thoát tập trung"
      : "Tập trung";
  } else if (a === "run") runCurrent();
  else if (a === "check") checkCurrent();
  else if (a === "stop") {
    preview?.stop();
    reference?.stop();
    $("#run-status").textContent = "Đã dừng · bấm Chạy mã để khởi động lại";
  } else if (a === "file") {
    editor?.select(b.dataset.file);
    $$(".file-tabs button").forEach((n) =>
      n.setAttribute("aria-selected", String(n === b)),
    );
    $("#editor-status").textContent =
      b.dataset.file.toUpperCase() + " · Tab: 2";
  } else if (a === "lab-study") {
    modal(
      `<h2>${esc(currentTask.title)}</h2><p>${esc(currentTask.summary)}</p><ol>${currentTask.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>${currentTask.theory.map((s) => `<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>`).join("")}<p><b>Dự đoán:</b> ${esc(currentTask.predict)}</p><p><b>Mở rộng:</b> ${esc(currentTask.extension)}</p>`,
    );
  } else if (a === "lab-close-feedback") {
    $("#feedback").innerHTML = "";
    $('[data-action="check"]').focus();
  } else if (a === "lab-tools") {
    const expanded = $(".experiment").classList.toggle("legacy-inspector-open");
    b.setAttribute("aria-expanded", String(expanded));
  } else if (a === "format") {
    if (!editor) return;
    const active = editor.language,
      source = editor.get()[active],
      generation = routeGeneration;
    b.disabled = true;
    try {
      formatter ??= await import("./formatter.js");
      const value = await formatter.formatCode(source, active);
      if (generation === routeGeneration && editor.get()[active] === source) {
        editor.replace(active, value.trimEnd());
        toast("Đã định dạng " + active.toUpperCase() + ".");
      }
    } catch {
      toast("Chưa định dạng được. Kiểm tra cú pháp của tệp đang mở.");
    } finally {
      if (b.isConnected) b.disabled = false;
    }
  } else if (a === "inspect-tab") selectInspector(b.dataset.tab);
  else if (a === "inspect-node") preview?.inspect(b.dataset.selector);
  else if (a === "mobile-pane") {
    $(".workbench").dataset.mobile = b.dataset.pane;
    $$(".mobile-switch button").forEach((n) =>
      n.setAttribute("aria-selected", String(n === b)),
    );
  } else if (a === "hint") {
    if (game?.mode === "rescue") game.hint = true;
    modal(
      "<h2>Gợi ý</h2><p>" +
        esc(currentTask.hint) +
        '</p><p class="muted">Thử giải thích vì sao mã hiện tại chưa đạt trước khi sửa.</p>',
    );
  } else if (a === "solution") {
    if (currentChallenge)
      modal(
        '<h2>Xem lời giải tham khảo?</h2><p>Bài này sẽ được đánh dấu có tham khảo. Trong DOM cứu hộ, nhiệm vụ nhận 0 điểm.</p><button class="btn" data-action="apply-solution">Mở mã lời giải</button>',
      );
    else {
      editor.set("js", currentTask.js);
      editor.set("html", currentTask.html);
      editor.set("css", currentTask.css || "");
      runCurrent();
    }
  } else if (a === "apply-solution") {
    checker?.stop();
    checker = null;
    assisted = true;
    editor.set("js", currentTask.js);
    editor.set("html", currentTask.html);
    editor.set("css", currentTask.css || "");
    if (game?.mode === "rescue" && !game.answered) {
      game.revealed = true;
      game.answered = true;
      game.records.push({
        id: currentTask.id,
        title: currentTask.title,
        correct: false,
        points: 0,
        assisted: true,
      });
    }
    $("#modal").close();
    runCurrent();
  } else if (a === "next-lab") nextLab();
  else if (a === "random-challenge") {
    const list = filteredChallenges();
    if (list.length) location.hash = "#challenges/" + shuffle(list)[0].id;
    else toast("Không có bài phù hợp bộ lọc.");
  } else if (a === "setup-game") setupGame(b.dataset.mode);
  else if (a === "start-game") startGame(b.dataset.mode);
  else if (a === "answer") answerQuestion(Number(b.dataset.index));
  else if (a === "next-question") nextQuestion();
  else if (a === "lifeline") lifeline(b.dataset.kind);
  else if (a === "finish-game") finishGame();
  else if (a === "guess") {
    if (!game || game.wordTried) return;
    const word = $("#puzzle-word").value.trim().toUpperCase();
    if (!word) {
      toast("Nhập từ khóa trước khi chốt.");
      return;
    }
    game.wordTried = true;
    if (word === "CALLBACK") {
      game.score += 40;
      toast("Đúng từ khóa CALLBACK · +40 điểm.");
    } else toast("Chưa đúng. Từ khóa là tên cơ chế gọi lại một hàm.");
    renderQuiz();
  } else if (a === "exit-game")
    modal(
      '<h2>Kết thúc lượt luyện tập?</h2><p>Kết quả các câu đã làm được giữ trên thiết bị và có thể tải về. Không gửi cho giảng viên.</p><button class="btn" data-action="confirm-exit">Kết thúc và xem kết quả</button>',
    );
  else if (a === "confirm-exit") {
    $("#modal").close();
    finishGame();
  } else if (a === "download-result")
    download("JS_Studio_Ket_qua.json", lastResult);
  else if (a === "progress")
    modal(
      `<h2>Tiến độ trên thiết bị này</h2><p>${progress.done.length} hoạt động đã đạt; ${progress.assisted.length} có tham khảo lời giải. ${progress.attempts.length} lượt chơi gần nhất.</p><p>Trình duyệt lưu trạng thái hoàn thành và điểm tổng. Mã trong lộ trình Bài toán được tự lưu theo bài và chế độ trên thiết bị. Vùng thí nghiệm/trò chơi cũ chỉ giữ nháp trong phiên; hãy tải mã nếu cần.</p><div class="button-row"><button class="btn" data-action="export-progress">Tải tiến độ</button><button class="btn secondary" data-action="import-progress">Nhập tiến độ</button></div><details class="danger-zone"><summary>Xóa tiến độ trên thiết bị</summary><p>Hãy tải bản sao trước nếu cần giữ lại.</p><button class="btn danger" data-action="clear-progress">Xóa tiến độ</button></details>`,
    );
  else if (a === "export-progress")
    download("JS_Studio_Tien_do.json", progress);
  else if (a === "import-progress") $("#import-file").click();
  else if (a === "clear-progress") {
    progress = { version: 1, done: [], assisted: [], attempts: [] };
    foundationsReader.resetProgress();
    save();
    $("#modal").close();
    route();
    toast("Đã xóa tiến độ trên thiết bị này.");
  } else if (a === "help")
    modal(
      '<h2>Học từ bài toán, hiểu JavaScript qua ba bước</h2><p>Bắt đầu ở <a href="#bai-toan" data-action="close">Bài toán thực hành</a>: thử sản phẩm mẫu, chọn Hướng dẫn để nối SELECT → LISTEN → HANDLE, rồi tự hoàn thiện mã trong Thực hành hoặc Thử thách. Alt + nhấn từ khóa trong mã hoặc dùng nút thuật ngữ để tra từ điển; HTML và JS song song ở Hướng dẫn. Mã bài toán tự lưu theo bài/chế độ; tải ZIP để mang sang VS Code.</p><p>Sau khi thực hành, quay lại <a href="#nen-tang" data-action="close">Nền tảng JavaScript</a>: chọn một trong 28 chuyên đề, đọc giải thích, dự đoán kết quả rồi sửa và chạy ví dụ. Mở bài tự làm và kiểm tra kết quả. Trả lời đúng ba câu tự kiểm tra để lưu tiến độ chuyên đề; sau đó theo liên kết Vận dụng trong Studio.</p><ol><li>Trong thí nghiệm DOM, đọc mục tiêu và kiến thức tiên quyết.</li><li>Sửa JS, HTML hoặc CSS trong cùng cửa sổ mã. Bấm Chạy mã hoặc Ctrl/⌘+Enter.</li><li>Bấm, nhập liệu và gửi biểu mẫu trong Kết quả của bạn. Quan sát Cây DOM, Console và Sự kiện.</li><li>Bật Giao diện mẫu để thao tác song song. Mẫu chạy độc lập để bạn so sánh cùng hành vi.</li><li>Bấm Kiểm tra hành vi. Hệ thống chạy thao tác thử trên DOM mới và giải thích mục tiêu chưa đạt.</li></ol><p>Chạy lại đặt lại DOM và bộ nhớ mô phỏng. studioStorage và studioFetch là tiện ích mô phỏng của Studio; localStorage và fetch là API thật được học trong lý thuyết. Khung thực hành không gọi dịch vụ ngoài.</p>',
    );
  else if (a === "sources")
    modal(
      '<h2>Nguồn học liệu & phạm vi</h2><p>Tuyến nền tảng gồm 28 chuyên đề được biên soạn mới, đối chiếu phạm vi 30 Days of JavaScript (Asabeneh Yetayeh), liên kết với thí nghiệm DOM. Nội dung được biên soạn theo cấu trúc CSE122 trong tài liệu tái cấu trúc giáo trình do giảng viên cung cấp: Chương 5 nền tảng JavaScript; Chương 6 DOM, sự kiện, form, trạng thái và lưu trữ; Chương 7–8 bất đồng bộ và API.</p><p>Đây là học liệu Studio bổ trợ, không phải bản xuất bản đầy đủ của giáo trình. Mỗi bài có liên kết API gốc để đối chiếu.</p><ul><li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model" target="_blank" rel="noopener">MDN · Document Object Model</a></li><li><a href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling" target="_blank" rel="noopener">MDN · Event bubbling</a></li><li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" target="_blank" rel="noopener">MDN · JavaScript Guide</a></li></ul><p>Trò chơi lấy cảm hứng từ các hình thức thi kiến thức; luật đã điều chỉnh cho lớp học. Kết quả luyện tập không thay thế điểm học phần. Trình soạn thảo dùng CodeMirror và Prettier với thông báo giấy phép kèm mã nguồn.</p>',
    );
});
document.addEventListener("input", (e) => {
  problemStudio.input(e.target);
  problemPages.input(e.target);
  foundationsReader.handleInput(e.target.id);
  if (e.target.id === "lesson-search") {
    const text = e.target.value.toLocaleLowerCase("vi");
    $$(".lesson-link").forEach(
      (a) => (a.hidden = !a.dataset.search.includes(text)),
    );
    $$(".module").forEach((d) => {
      d.hidden = ![...d.querySelectorAll(".lesson-link")].some(
        (a) => !a.hidden,
      );
      if (text) d.open = true;
    });
  }
  if (
    ["challenge-search", "challenge-topic", "challenge-level"].includes(
      e.target.id,
    )
  )
    filterChallenges();
  if (["api-search", "api-group"].includes(e.target.id)) filterAPI();
});
document.addEventListener("change", async (e) => {
  problemStudio.change(e.target);
  problemPages.input(e.target);
  foundationsReader.handleChange(e.target);
  if (["challenge-topic", "challenge-level"].includes(e.target.id))
    filterChallenges();
  if (e.target.id === "api-group") filterAPI();
  if (e.target.id === "risk-star" && game) game.risk = e.target.checked;
  if (e.target.id === "compare-toggle") {
    $(".reference-box").hidden = !e.target.checked;
    $(".preview-grid").classList.toggle("compare", e.target.checked);
    const referenceTab = $(
      '[data-action="mobile-pane"][data-pane="reference"]',
    );
    referenceTab.disabled = !e.target.checked;
    if (!e.target.checked && $(".workbench").dataset.mobile === "reference") {
      $('[data-action="mobile-pane"][data-pane="preview"]').click();
    }
    if (e.target.checked) runReference();
    else reference?.stop();
  }
  if (e.target.id === "import-file") {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      if (file.size > 1000000) throw new Error("Tệp quá lớn.");
      const p = JSON.parse(await file.text());
      progress = mergeProgress(progress, p, validIDs);
      save();
      $("#modal").close();
      route();
      toast("Đã hợp nhất tiến độ hợp lệ.");
    } catch (err) {
      toast(err.message);
    }
  }
});
window.addEventListener("hashchange", route);
window.addEventListener("beforeunload", (e) => {
  problemStudio?.flushDraft();
  if (dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});
problemPages = createProblemPages({ shell, esc, modal, toast });
problemPages.setDebugCases(DEBUG_CASES);
problemStudio = createProblemStudio({
  shell,
  esc,
  markDone,
  getDone: () => progress.done,
  toast,
  showTerm: (entry, lesson) => problemPages.term(entry, lesson),
});
try {
  document.body.dataset.theme =
    localStorage.getItem("js-studio-theme") || "light";
} catch {}
$("[data-action=theme]").textContent =
  document.body.dataset.theme === "dark" ? "Giao diện sáng" : "Giao diện tối";
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    $$(".workflow-menu[open]").forEach((menu) => {
      menu.open = false;
      menu.querySelector("summary").focus();
    });
    if ($(".legacy-inspector-open")) {
      $('[data-action="lab-tools"]')?.click();
      $('[data-action="lab-tools"]')?.focus();
    }
    if ($("#feedback")?.textContent.trim())
      $('[data-action="lab-close-feedback"]')?.click();
    $('[data-action="problem-close-preview"]')?.click();
    if ($("#problem-study-content") && !$("#problem-study-content").hidden)
      $('[data-action="problem-study"]').click();
    if ($("#problem-inspector") && !$("#problem-inspector").hidden)
      $('[data-action="problem-tools"]').click();
  }
  const tab = event.target.closest?.(
    '.problem-lesson [role="tab"], .mobile-switch [role="tab"]',
  );
  if (!tab || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
    return;
  const tabs = [
    ...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]'),
  ].filter((item) => !item.disabled && item.getClientRects().length > 0);
  const index = tabs.indexOf(tab);
  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? tabs.length - 1
        : (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) %
          tabs.length;
  event.preventDefault();
  tabs[next].click();
  tabs[next].focus();
});
foundationsReader = createFoundationsReader({
  shell,
  esc,
  labs: LABS,
  getDone: () => progress.done,
  onComplete: (lesson, help) => markDone(lesson, help),
  toast,
  onDirty: (value) => {
    dirty = value;
  },
});
save();
route();
