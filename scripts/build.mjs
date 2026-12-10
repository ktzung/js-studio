import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
const root = path.resolve(import.meta.dirname, ".."),
  output = path.join(root, "docs");
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const name of [
  "index.html",
  "styles.css",
  "foundations.css",
  "icon.svg",
  "deployment.md",
])
  fs.copyFileSync(path.join(root, "web", name), path.join(output, name));
await build({
  entryPoints: [path.join(root, "web/app.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "app.js"),
  legalComments: "eof",
});
await build({
  entryPoints: [path.join(root, "src/formatter.js")],
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  outfile: path.join(output, "formatter.js"),
  legalComments: "eof",
});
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
fs.writeFileSync(path.join(output, ".nojekyll"), "");
fs.writeFileSync(
  path.join(output, "qa.html"),
  '<!doctype html><html lang="vi"><meta charset="utf-8"><title>JS Studio · Kiểm chứng nội dung</title><h1>Kiểm chứng tương tác</h1><p id="status">Đang chạy…</p><pre id="issues"></pre><script type="module" src="qa.js"></script></html>',
);
console.log("JS Studio built in docs/ (relative assets, no backend).");
