import { FOUNDATIONS, FOUNDATION_HTML } from "../web/foundations.js";
import { launch } from "../src/runner.js";
const cases = FOUNDATIONS.flatMap((l) => [
  ...l.examples
    .filter((e) => e.runnable !== false)
    .map((e, i) => ({
      id: l.id + "-example-" + i,
      code: e.code,
      expected: e.expected,
      waitMs: e.waitMs || 0,
      shouldPass: true,
    })),
  {
    id: l.id + "-solution",
    code: l.exercise.solution,
    expected: l.exercise.expected,
    waitMs: l.exercise.waitMs || 0,
    shouldPass: true,
  },
  {
    id: l.id + "-starter",
    code: l.exercise.starter,
    expected: l.exercise.expected,
    waitMs: l.exercise.waitMs || 0,
    shouldPass: false,
  },
]);
let passed = 0;
const issues = [];
for (const task of cases) {
  let run;
  try {
    run = launch(
      document.body,
      { html: FOUNDATION_HTML, css: "", js: task.code },
      {
        hidden: true,
        tests: [
          {
            name: task.id,
            actions: task.waitMs ? [{ type: "wait", ms: task.waitMs }] : [],
            exactLogs: task.expected,
          },
        ],
      },
    );
    const report = await run.report,
      result = report.length === 1 && report[0].pass;
    if (result === task.shouldPass) passed++;
    else issues.push({ id: task.id, expected: task.shouldPass, report });
  } catch (e) {
    if (!task.shouldPass) passed++;
    else issues.push({ id: task.id, error: e.message });
  } finally {
    run?.stop();
  }
  document.querySelector("#status").textContent =
    "Đã kiểm chứng " + passed + "/" + cases.length + " đoạn mã · " + task.id;
  document.querySelector("#issues").textContent = JSON.stringify(
    issues,
    null,
    2,
  );
}
document.querySelector("#status").textContent =
  "Hoàn tất: " +
  passed +
  "/" +
  cases.length +
  " đoạn mã nền tảng đúng kỳ vọng.";
document.querySelector("#status").dataset.complete = "true";
document.querySelector("#status").dataset.failures = issues.length;
