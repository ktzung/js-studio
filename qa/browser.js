import { LABS } from "../web/curriculum.js";
import { PROJECTS } from "../web/projects.js";
import { launch } from "../src/runner.js";
import { formatFiles } from "../src/formatter.js";
const tasks = [...LABS, ...PROJECTS.flatMap((p) => p.steps)],
  issues = [];
let passed = 0;
for (const task of tasks) {
  const results = {};
  for (const kind of ["js", "broken"]) {
    let run;
    try {
      const files = await formatFiles({
        html: task.html,
        css: task.css || "",
        js: task[kind],
      });
      run = launch(document.body, files, { tests: task.tests, hidden: true });
      const report = await run.report;
      results[kind] =
        report.length === task.tests.length && report.every((r) => r.pass);
      if (kind === "js" && !results[kind])
        issues.push({ id: task.id, kind, report });
    } catch (e) {
      results[kind] = false;
      if (kind === "js") issues.push({ id: task.id, error: e.message });
    } finally {
      run?.stop();
    }
  }
  if (results.js && !results.broken) passed++;
  else if (results.broken)
    issues.push({ id: task.id, error: "Mã lỗi vẫn vượt kiểm tra" });
  document.querySelector("#status").textContent =
    "Đã kiểm chứng " +
    passed +
    "/" +
    tasks.length +
    " bài · đang xử lý " +
    task.id;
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
  tasks.length +
  " bài; mã đúng đạt, mã lỗi không đạt.";
document.querySelector("#status").dataset.complete = "true";
document.querySelector("#status").dataset.failures = issues.length;
