import { PROBLEMS } from "../web/problems/index.js";
import { DEBUG_CASES } from "../web/debugging.js";
import { launch } from "../src/runner.js";

// Root builds this ESM entry into docs/qa-problems.js. ?lesson=p13 tests the slice.
const query = new URLSearchParams(location.search);
const filter = query.get("lesson");
const lessons = PROBLEMS.filter((p) => !filter || p.id === filter);
const issues = [];
const results = [];
let passed = 0;
function paint(message) {
  document.querySelector("#status").textContent = message;
  document.querySelector("#issues").textContent = JSON.stringify(
    issues,
    null,
    2,
  );
}
async function checkSource(lesson, source) {
  let run;
  const started = performance.now();
  const diagnostics = [];
  try {
    run = launch(
      document.body,
      { html: lesson.html, css: lesson.css || "", js: source },
      {
        hidden: true,
        tests: lesson.testCases,
        mockApi: !!lesson.mockApi,
        storageData: lesson.storage ? {} : null,
        reportTimeout: lesson.mockApi ? 30000 : 12000,
        onMessage(type, data) {
          if (["api", "console", "runtime-error", "ready"].includes(type)) {
            diagnostics.push({
              ms: Math.round(performance.now() - started),
              type,
              data,
            });
            if (diagnostics.length > 80) diagnostics.shift();
          }
        },
      },
    );
    const report = await run.report;
    const pass =
      report.length === lesson.testCases.length && report.every((r) => r.pass);
    return { pass, report, ...(pass ? {} : { diagnostics }) };
  } catch (error) {
    return { pass: false, error: error.message, diagnostics };
  } finally {
    run?.stop();
  }
}
if (!lessons.length)
  issues.push({ error: "Không tìm thấy bài yêu cầu", filter });
for (const lesson of lessons) {
  const variants = {};
  for (const kind of ["js", "starterCode", "brokenCode"]) {
    paint(
      `Đang kiểm chứng ${lesson.id}/${kind} · ${passed}/${lessons.length} bài đạt`,
    );
    variants[kind] = await checkSource(lesson, lesson[kind]);
    if (kind === "js" && !variants[kind].pass)
      issues.push({ id: lesson.id, kind, ...variants[kind] });
    if (kind !== "js" && variants[kind].pass)
      issues.push({
        id: lesson.id,
        kind,
        error: "Mã chưa hoàn thành/lỗi vẫn vượt mọi tiêu chí",
      });
  }
  const ok =
    variants.js.pass && !variants.starterCode.pass && !variants.brokenCode.pass;
  if (ok) passed++;
  results.push({ id: lesson.id, pass: ok, variants });
}
let debugCount = 0;
for (const card of DEBUG_CASES.filter(
  (d) => d.kind === "code" && lessons.some((p) => p.id === d.lessonId),
)) {
  const lesson = lessons.find((p) => p.id === card.lessonId);
  const { find, replace } = card.brokenTransform;
  if (!find || lesson.js.split(find).length !== 2) {
    issues.push({ id: card.id, error: "Transform không khớp đúng một vị trí" });
    continue;
  }
  const result = await checkSource(lesson, lesson.js.replace(find, replace));
  debugCount++;
  if (result.pass)
    issues.push({
      id: card.id,
      error: "Biến thể debug vẫn đạt toàn bộ test bài",
      result,
    });
}
const status = document.querySelector("#status");
paint(
  `Hoàn tất: ${passed}/${lessons.length} bài · 3 biến thể/bài · ${debugCount} mã lỗi debug · ${issues.length} vấn đề.`,
);
status.dataset.complete = "true";
status.dataset.failures = String(issues.length);
status.dataset.passed = String(passed);
status.dataset.total = String(lessons.length);
// This page is a dedicated QA artifact, not the learner application.
window.problemQA = {
  complete: true,
  filter,
  passed,
  total: lessons.length,
  debugCount,
  issues,
  results,
};
