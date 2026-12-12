import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { formatFiles, formatLesson } from "../src/formatter.js";
import { instrument } from "../src/instrument.js";
import { sourceFiles } from "../src/source-export.js";
import { PROBLEMS } from "../web/problems/index.js";

test("Authored files display nested JS, HTML and CSS on indented lines without changing JS results", async () => {
  const original = {
    js: "function total(items){let sum=0;for(const item of items){if(item.active){sum+=item.price*item.qty;}}return sum;} total([{active:true,price:12000,qty:2},{active:false,price:9000,qty:3}]);",
    html: '<main id="shop"><section><h2>Giỏ hàng</h2><ul><li><strong>Trà</strong></li></ul></section></main>',
    css: ".card{display:grid;gap:12px}.card.active{background:#fff0be;color:#243449}",
  };
  const before = structuredClone(original);
  const formatted = await formatFiles(original);
  assert.match(formatted.js, /function total\(items\) \{\n  let sum = 0;/);
  assert.match(
    formatted.js,
    /\n  for \(const item of items\) \{\n    if \(item.active\) \{\n      sum \+= item.price \* item.qty;/,
  );
  assert.match(
    formatted.html,
    /<main id="shop">\n  <section>\n    <h2>Giỏ hàng<\/h2>\n    <ul>\n      <li>/,
  );
  assert.match(formatted.css, /\.card \{\n  display: grid;\n  gap: 12px;\n\}/);
  assert.equal(vm.runInNewContext(formatted.js), 24000);
  assert.equal(
    vm.runInNewContext(formatted.js),
    vm.runInNewContext(original.js),
  );
  assert.deepEqual(original, before);
  assert.deepEqual(await formatFiles(formatted), formatted);
});

test("A syntax error rejects formatting while the original learner files remain untouched", async () => {
  const files = {
    html: '<div id="x">x</div>',
    css: "div{color:red}",
    js: "function broken( {",
  };
  const before = structuredClone(files);
  await assert.rejects(formatFiles(files));
  assert.deepEqual(files, before);
});

test("All 60 prepared lessons retain metadata identity and valid guarded sources without mutating the bank", async () => {
  const before = structuredClone(PROBLEMS);
  const sourceKeys = new Set([
    "html",
    "css",
    "js",
    "starterCode",
    "brokenCode",
  ]);
  assert.equal(PROBLEMS.length, 60);
  for (const lesson of PROBLEMS) {
    const pending = formatLesson(lesson);
    assert.equal(
      formatLesson(lesson),
      pending,
      `${lesson.id}: shared preparation`,
    );
    const prepared = await pending;
    assert.notEqual(
      prepared,
      lesson,
      `${lesson.id}: preparation returns a copy`,
    );
    for (const key of Object.keys(lesson)) {
      if (!sourceKeys.has(key))
        assert.equal(
          prepared[key],
          lesson[key],
          `${lesson.id}.${key}: metadata identity`,
        );
    }
    for (const key of ["js", "starterCode", "brokenCode"]) {
      assert.doesNotThrow(
        () => new Function(instrument(prepared[key])),
        `${lesson.id}.${key}: formatted guard`,
      );
    }
    const files = { html: prepared.html, css: prepared.css, js: prepared.js };
    assert.deepEqual(
      await formatFiles(files),
      files,
      `${lesson.id}: repeatable formatting`,
    );
  }
  assert.deepEqual(
    PROBLEMS,
    before,
    "preparing all lessons preserves original content",
  );
});

test("Standalone exports accept formatted authored defaults and preserve explicit unfinished drafts", async () => {
  const prepared = await formatLesson(
    PROBLEMS.find((lesson) => lesson.id === "p33"),
  );
  const authored = sourceFiles(prepared);
  assert.equal(authored["js/script.js"], prepared.js + "\n");
  assert(authored["index.html"].includes(prepared.html));
  const draft = {
    html: '<section id="student">  Nháp\n<span>chưa xong</span></section>',
    css: ".student{color:red;display:flex}",
    js: "// Giữ nguyên bài đang sửa\nfunction unfinished( {",
  };
  const before = structuredClone(draft);
  const exported = sourceFiles(prepared, draft);
  assert.equal(exported["js/script.js"], draft.js + "\n");
  assert(exported["index.html"].includes(draft.html));
  assert(exported["css/style.css"].endsWith(draft.css + "\n"));
  assert.deepEqual(draft, before);
});
