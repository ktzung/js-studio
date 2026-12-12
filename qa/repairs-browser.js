import { LABS } from "../web/curriculum.js";
import { REPAIR_TASKS } from "../web/repairs-extra.js";
import { launch } from "../src/runner.js";
import { formatFiles } from "../src/formatter.js";
const tasks = [...LABS, ...REPAIR_TASKS],
  issues = [];
let passed = 0;
for (const task of tasks) {
  const outcome = {};
  for (const kind of ["js", "broken"]) {
    let instance;
    try {
      const files = await formatFiles({
        html: task.html,
        css: task.css || "",
        js: task[kind],
      });
      instance = launch(document.body, files, {
        tests: task.tests,
        hidden: true,
      });
      const report = await instance.report;
      outcome[kind] =
        report.length === task.tests.length && report.every((r) => r.pass);
      if (kind === "js" && !outcome[kind])
        issues.push({ id: task.id, kind, report });
    } catch (error) {
      outcome[kind] = false;
      if (kind === "js") issues.push({ id: task.id, error: error.message });
    } finally {
      instance?.stop();
    }
  }
  if (outcome.js && !outcome.broken) passed++;
  else if (outcome.broken)
    issues.push({ id: task.id, error: "Mã lỗi vẫn đạt" });
  document.querySelector("#status").textContent =
    `Đã kiểm tra ${passed}/${tasks.length} · ${task.id}`;
  document.querySelector("#issues").textContent = JSON.stringify(
    issues,
    null,
    2,
  );
}
const status = document.querySelector("#status");
status.textContent = `Hoàn tất: ${passed}/${tasks.length} bài sửa JS–DOM; mã đúng đạt, mã lỗi không đạt.`;
status.dataset.complete = "true";
status.dataset.failures = String(issues.length);
