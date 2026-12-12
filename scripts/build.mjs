import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { build } from "esbuild";
import { PROBLEMS } from "../web/problems/index.js";
import { sourceFiles, zipSource } from "../src/source-export.js";
import { formatLesson } from "../src/formatter.js";
const root = path.resolve(import.meta.dirname, ".."),
  output = path.join(root, "docs");
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
if (fs.existsSync(path.join(root, "web/journals")))
  fs.cpSync(path.join(root, "web/journals"), path.join(output, "journals"), {
    recursive: true,
  });
for (const name of [
  "index.html",
  "styles.css",
  "foundations.css",
  "problems.css",
  "studio.css",
  "icon.svg",
  "deployment.md",
])
  fs.copyFileSync(path.join(root, "web", name), path.join(output, name));
await build({
  entryPoints: [path.join(root, "src/formatter.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "formatter.js"),
  legalComments: "eof",
});
const formatterVersion = createHash("sha256")
  .update(fs.readFileSync(path.join(output, "formatter.js")))
  .digest("hex")
  .slice(0, 12);
await build({
  entryPoints: [path.join(root, "web/app.js")],
  plugins: [
    {
      name: "version-formatter",
      setup(builder) {
        builder.onResolve({ filter: /^\.\/formatter\.js$/ }, () => ({
          path: "./formatter.js?v=" + formatterVersion,
          external: true,
        }));
      },
    },
  ],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "app.js"),
  legalComments: "eof",
});
// A changed bundle gets a new URL so Pages/browser caches cannot keep old code.
let indexHTML = fs.readFileSync(path.join(output, "index.html"), "utf8");
for (const asset of [
  "app.js",
  "styles.css",
  "foundations.css",
  "problems.css",
  "studio.css",
]) {
  const version = createHash("sha256")
    .update(fs.readFileSync(path.join(output, asset)))
    .digest("hex")
    .slice(0, 12);
  indexHTML = indexHTML.replace(
    new RegExp(
      `(src|href)="${asset.replaceAll(".", "\\.")}(?:\\?[^\"]*)?"`,
      "g",
    ),
    `$1="${asset}?v=${version}"`,
  );
}
fs.writeFileSync(path.join(output, "index.html"), indexHTML);
await build({
  entryPoints: [path.join(root, "qa/browser.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "qa.js"),
  legalComments: "eof",
});
await build({
  entryPoints: [path.join(root, "qa/foundations-browser.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "qa-foundations.js"),
  legalComments: "eof",
});
fs.writeFileSync(
  path.join(output, "qa-foundations.html"),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>JS Studio · Kiểm chứng nền tảng</title><h1>Kiểm chứng mã nền tảng</h1><p id="status">Đang chạy…</p><pre id="issues"></pre><script type="module" src="qa-foundations.js"></script></html>',
);
await build({
  entryPoints: [path.join(root, "qa/problems-browser.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "qa-problems.js"),
  legalComments: "eof",
});
fs.writeFileSync(
  path.join(output, "qa-problems.html"),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>JS Studio · Kiểm chứng bài toán</title><h1>Kiểm chứng bài toán thực hành</h1><p id="status">Đang chạy…</p><pre id="issues"></pre><script type="module" src="qa-problems.js"></script></html>',
);
await build({
  entryPoints: [path.join(root, "qa/exports-browser.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "qa-exports.js"),
  legalComments: "eof",
});
fs.writeFileSync(
  path.join(output, "qa-exports.html"),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>JS Studio · Kiểm chứng bản xuất</title><h1>Kiểm chứng mã nguồn độc lập</h1><p id="status">Đang chạy…</p><pre id="issues"></pre><script type="module" src="qa-exports.js"></script></html>',
);
await build({
  entryPoints: [path.join(root, "qa/repairs-browser.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "qa-repairs.js"),
  legalComments: "eof",
});
fs.writeFileSync(
  path.join(output, "qa-repairs.html"),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>QA sửa mã JS–DOM</title><h1>Kiểm chứng ngân hàng sửa mã</h1><p id="status">Đang chạy…</p><pre id="issues"></pre><script type="module" src="qa-repairs.js"></script></html>',
);
for (const original of PROBLEMS) {
  const lesson = await formatLesson(original);
  const folder = path.join(output, "examples", lesson.id),
    files = sourceFiles(lesson);
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(folder, name)), { recursive: true });
    fs.writeFileSync(path.join(folder, name), content);
  }
  fs.writeFileSync(path.join(folder, "source.zip"), zipSource(files));
  fs.writeFileSync(
    path.join(folder, "starter.zip"),
    zipSource(
      sourceFiles(lesson, {
        html: lesson.html,
        css: lesson.css || "",
        js: lesson.starterCode,
      }),
    ),
  );
}
fs.writeFileSync(path.join(output, ".nojekyll"), "");
fs.copyFileSync(
  path.join(root, "qa/responsive.html"),
  path.join(output, "qa-responsive.html"),
);
fs.writeFileSync(
  path.join(output, "qa.html"),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>JS Studio · Kiểm chứng nội dung</title><h1>Kiểm chứng tương tác</h1><p id="status">Đang chạy…</p><pre id="issues"></pre><script type="module" src="qa.js"></script></html>',
);
for (const name of [
  "qa",
  "qa-foundations",
  "qa-problems",
  "qa-exports",
  "qa-repairs",
]) {
  const version = createHash("sha256")
    .update(fs.readFileSync(path.join(output, name + ".js")))
    .digest("hex")
    .slice(0, 12);
  const file = path.join(output, name + ".html");
  fs.writeFileSync(
    file,
    fs
      .readFileSync(file, "utf8")
      .replace(name + '.js"', name + ".js?v=" + version + '"'),
  );
}
console.log("JS Studio built in docs/ (relative assets, no backend).");
