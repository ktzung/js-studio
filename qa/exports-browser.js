import { PROBLEMS } from "../web/problems/index.js";
import { sourceFiles } from "../src/source-export.js";
import { formatLesson } from "../src/formatter.js";
import { launch } from "../src/runner.js";

// Fetch the *built* standalone project files, not the live learner editor.
// Run that fetched source in the QA sandbox. p58 native persistence needs a
// separate real-origin manual check; this page tests its CRUD with an empty store.
const filter = new URLSearchParams(location.search).get("lesson");
const lessons = PROBLEMS.filter((p) => !filter || p.id === filter);
const issues = [],
  results = [];
let passed = 0;
function paint(text) {
  document.querySelector("#status").textContent = text;
  document.querySelector("#issues").textContent = JSON.stringify(
    issues,
    null,
    2,
  );
}
async function read(url) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error(`Tệp xuất HTTP ${response.status}: ${url}`);
  return response.text();
}
if (!lessons.length)
  issues.push({ error: "Không tìm thấy bài yêu cầu", filter });
for (const lesson of lessons) {
  paint(`Đang kiểm chứng tệp xuất ${lesson.id} · ${passed}/${lessons.length}`);
  let run;
  try {
    const base = new URL(`./examples/${lesson.id}/`, location.href);
    const expected = sourceFiles(await formatLesson(lesson)),
      fetched = {};
    for (const name of Object.keys(expected)) {
      const url = new URL(name, base);
      if (!url.href.startsWith(base.href))
        throw new Error("Đường dẫn xuất vượt thư mục bài");
      fetched[name] = await read(url);
      // Node emits the original function source; the bundled browser reference
      // has minified function text. Check syntax and execute the fetched adapter
      // below instead of equating those two source representations.
      if (name === "js/mock-api.js") {
        new Function(fetched[name]);
      } else if (fetched[name] !== expected[name]) {
        throw new Error(`Tệp dựng không khớp nguồn hiện tại: ${name}`);
      }
    }
    const html = new DOMParser().parseFromString(
      fetched["index.html"],
      "text/html",
    );
    const scriptPaths = [...html.querySelectorAll("script[src]")].map((n) =>
      n.getAttribute("src"),
    );
    const stylePaths = [...html.querySelectorAll('link[rel="stylesheet"]')].map(
      (n) => n.getAttribute("href"),
    );
    for (const path of [...scriptPaths, ...stylePaths]) {
      if (!Object.hasOwn(fetched, path))
        throw new Error(`Tham chiếu tệp không độc lập: ${path}`);
    }
    const expectedScripts = lesson.mockApi
      ? ["js/mock-api.js", "js/script.js"]
      : ["js/script.js"];
    if (JSON.stringify(scriptPaths) !== JSON.stringify(expectedScripts))
      throw new Error("Sai thứ tự hoặc số script trong bản xuất");
    run = launch(
      document.body,
      {
        html: html.body.innerHTML,
        css: stylePaths.map((path) => fetched[path]).join("\n"),
        js: scriptPaths.map((path) => fetched[path]).join("\n;\n"),
      },
      {
        hidden: true,
        tests: lesson.testCases,
        // The fetched js/mock-api.js must supply API behavior itself.
        mockApi: false,
        storageData: lesson.storage ? {} : null,
        reportTimeout: lesson.mockApi ? 30000 : 12000,
      },
    );
    const report = await run.report;
    const ok =
      report.length === lesson.testCases.length && report.every((r) => r.pass);
    if (!ok)
      issues.push({
        id: lesson.id,
        error: "Mã xuất không vượt kiểm tra hành vi",
        report,
      });
    else passed++;
    results.push({
      id: lesson.id,
      pass: ok,
      files: Object.keys(fetched),
      report,
    });
  } catch (error) {
    issues.push({ id: lesson.id, error: error.message });
  } finally {
    run?.stop();
  }
}
const status = document.querySelector("#status");
paint(
  `Hoàn tất: ${passed}/${lessons.length} bản xuất · ${issues.length} vấn đề. p58: lưu bền native cần kiểm tra riêng qua origin HTTP.`,
);
status.dataset.complete = "true";
status.dataset.failures = String(issues.length);
status.dataset.passed = String(passed);
status.dataset.total = String(lessons.length);
window.exportsQA = {
  complete: true,
  filter,
  passed,
  total: lessons.length,
  issues,
  results,
  nativeStoragePersistence: "manual",
};
