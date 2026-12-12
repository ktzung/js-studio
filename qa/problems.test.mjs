import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { parser } from "@lezer/javascript";
import { PROBLEMS, MODES, LEVELS } from "../web/problems/index.js";
import { FOUNDATIONS } from "../web/foundations.js";
import { DICTIONARY } from "../web/dictionary.js";
import { DEBUG_CASES } from "../web/debugging.js";
import { instrument } from "../src/instrument.js";
import { cleanMessage } from "../src/messages.js";
import { installProblemRuntime } from "../src/problem-runtime.js";
import { installMockAPI } from "../src/mock-api.js";
import { sourceFiles, zipSource } from "../src/source-export.js";
import {
  readDraft,
  writeDraft,
  draftKey,
  domChanges,
  codeSections,
} from "../web/problem-state.js";

const ids = new Set(PROBLEMS.map((p) => p.id));
const foundationIDs = new Set(FOUNDATIONS.map((p) => p.id));
const dictionaryIDs = new Set(DICTIONARY.map((p) => p.id));
const requiredOperations = ["CREATE", "READ", "UPDATE", "DELETE"];
const memoryStorage = () => {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    data,
  };
};

test("Problem curriculum has exactly 60 stable IDs in six levels and five learning modes", () => {
  assert.equal(
    PROBLEMS.length,
    60,
    "Authors must finish all 60 lessons before release",
  );
  assert.equal(ids.size, 60);
  assert.deepEqual(
    PROBLEMS.map((p) => p.id),
    Array.from({ length: 60 }, (_, i) => "p" + String(i + 1).padStart(2, "0")),
  );
  assert.deepEqual(
    LEVELS.map((_, level) => PROBLEMS.filter((p) => p.level === level).length),
    [12, 8, 12, 12, 12, 4],
  );
  assert.deepEqual(
    MODES.map((m) => m.id),
    ["explore", "guided", "practice", "challenge", "review"],
  );
  assert.deepEqual(
    PROBLEMS.filter((p) => p.storage).map((p) => p.id),
    ["p58"],
  );
  assert.deepEqual(
    PROBLEMS.filter((p) => p.mockApi).map((p) => p.id),
    ["p59", "p60"],
  );
});

test("Problem metadata supplies the teaching sections, real CRUD analysis, tests and valid links", () => {
  for (const p of PROBLEMS) {
    for (const field of [
      "title",
      "slug",
      "description",
      "realWorldProblem",
      "html",
      "js",
      "starterCode",
      "brokenCode",
    ])
      assert.equal(typeof p[field], "string", `${p.id}.${field}`);
    assert(p.realWorldProblem.length > 70, `${p.id}: explain a real situation`);
    assert(p.learningOutcomes.length >= 3, `${p.id}: outcomes`);
    assert(
      p.uiElements.length &&
        p.eventMappings.length &&
        p.practiceTasks.length &&
        p.challenges.length,
      `${p.id}: missing teaching section`,
    );
    assert(
      p.commonMistakes.length >= 2 && p.checklist.length >= 3,
      `${p.id}: review/checklist`,
    );
    assert.equal(p.checks.length, 3, `${p.id}: knowledge checks`);
    assert(
      p.teacherNotes.sequence.length &&
        p.teacherNotes.questions.length &&
        p.teacherNotes.extension,
      `${p.id}: teacher notes`,
    );
    for (const field of ["step1", "step2", "step3"]) {
      assert(
        p[field].explanation.length > 35 && p[field].focus.length,
        `${p.id}.${field}`,
      );
    }
    for (const item of p.uiElements)
      assert(
        item.id && item.tag && item.role && item.description,
        `${p.id}: anatomy`,
      );
    for (const item of p.eventMappings)
      assert(
        item.element && item.event && item.handler && item.result,
        `${p.id}: event mapping`,
      );
    for (const item of p.checks) {
      assert.equal(item.options.length, 4, p.id);
      assert.equal(new Set(item.options).size, 4, p.id);
      assert(
        Number.isInteger(item.answer) && item.answer >= 0 && item.answer < 4,
        p.id,
      );
      assert(item.question && item.explanation, p.id);
    }
    if (p.number >= 13) {
      assert.deepEqual(
        [...p.crudOperations.map((o) => o.operation)].sort(),
        [...requiredOperations].sort(),
        `${p.id}: all CRUD operations`,
      );
      for (const op of p.crudOperations)
        for (const key of [
          "action",
          "input",
          "result",
          "element",
          "event",
          "handler",
          "test",
        ])
          assert(op[key], `${p.id}:${op.operation}:${key}`);
    }
    assert(
      p.testCases.length > 0 && p.testCases.length <= 30,
      `${p.id}: runner report capacity`,
    );
    for (const t of p.testCases) {
      assert(t.name && [1, 2, 3].includes(t.step), `${p.id}: test identity`);
      assert(
        t.expect?.length || t.logs?.length,
        `${p.id}: observable expectation`,
      );
      for (const a of t.actions || []) {
        assert(
          [
            "click",
            "input",
            "change",
            "submit",
            "key",
            "wait",
            "waitFor",
          ].includes(a.type),
          `${p.id}: unsupported action ${a.type}`,
        );
        if (a.type === "wait") assert(a.ms > 0 && a.ms <= 2000, p.id);
        else assert(a.selector, p.id);
        if (a.type === "waitFor") {
          assert(
            [
              "count",
              "text",
              "includes",
              "value",
              "attr",
              "classes",
              "visible",
              "css",
            ].some((key) => Object.hasOwn(a, key)),
            `${p.id}: waitFor needs an observable DOM condition`,
          );
        }
      }
    }
    assert.equal(
      p.assessmentRubric.reduce((sum, r) => sum + r.points, 0),
      100,
      p.id,
    );
    assert(
      p.assessmentRubric.some(
        (r) => r.mode === "teacher" && /SELECT/.test(r.criterion),
      ),
      `${p.id}: SELECT is not inferred from DOM`,
    );
    assert(
      p.assessmentRubric.some(
        (r) => r.mode === "teacher" && /LISTEN/.test(r.criterion),
      ),
      `${p.id}: LISTEN is not inferred from DOM`,
    );
    for (const id of [...p.prerequisites, ...p.relatedLessons])
      assert(ids.has(id), `${p.id}: lesson link ${id}`);
    for (const id of p.prerequisites)
      assert(
        Number(id.slice(1)) < p.number,
        `${p.id}: prerequisites must precede the lesson`,
      );
    for (const id of p.foundationIds)
      assert(foundationIDs.has(id), `${p.id}: foundation ${id}`);
    for (const id of p.glossaryReferences)
      assert(dictionaryIDs.has(id), `${p.id}: dictionary ${id}`);
  }
});

test("Every solution/starter/broken source parses through the real guard; early lessons stay simple", () => {
  for (const p of PROBLEMS) {
    for (const kind of ["js", "starterCode", "brokenCode"]) {
      assert(p[kind].length <= 60000, `${p.id}.${kind}: runner length limit`);
      assert.doesNotThrow(
        () => new Function(instrument(p[kind])),
        `${p.id}.${kind}`,
      );
    }
    assert.notEqual(
      p.starterCode,
      p.js,
      `${p.id}: starter is not the solution`,
    );
    assert.notEqual(p.brokenCode, p.js, `${p.id}: broken is not the solution`);
    assert(
      codeSections(p.js).every((s) => s.length > 30),
      `${p.id}: three ordered STEP sections`,
    );
    assert(
      !/\bon(?:click|input|change|submit)\s*=/i.test(p.html),
      `${p.id}: no inline handlers`,
    );
    assert(
      !/\b(?:studioStorage|studioFetch|__studio|__tick_)\b/.test(p.js),
      `${p.id}: standalone learner code`,
    );
    if (p.number <= 20) {
      const advanced = [];
      parser.parse(p.js).iterate({
        enter(node) {
          if (
            [
              "ArrowFunction",
              "ClassDeclaration",
              "ClassExpression",
              "ObjectPattern",
              "ArrayPattern",
              "Spread",
              "SpreadExpression",
            ].includes(node.name)
          )
            advanced.push(node.name);
        },
      });
      assert.deepEqual(
        advanced,
        [],
        `${p.id}: no advanced syntax in early stage`,
      );
      for (const m of p.eventMappings)
        assert(
          p.js.includes(`function ${m.handler}(`),
          `${p.id}: named handler ${m.handler}`,
        );
    }
  }
});

test("Dictionary and debugging cards have complete content, links and literal transforms", () => {
  assert(DICTIONARY.length >= 80);
  assert.equal(dictionaryIDs.size, DICTIONARY.length);
  for (const d of DICTIONARY) {
    for (const key of [
      "term",
      "pronunciation",
      "meaning",
      "category",
      "explanation",
      "syntax",
      "returns",
      "example",
      "context",
      "mistake",
    ])
      assert(
        typeof d[key] === "string" && d[key].trim().length,
        `${d.id}.${key}`,
      );
    assert(d.explanation.length > 50 && d.mistake.length > 15, d.id);
    assert(
      Array.isArray(d.parameters) &&
        d.parameters.every((p) => p.name && p.description),
      d.id,
    );
    assert(d.steps.length && d.steps.every((n) => [1, 2, 3].includes(n)), d.id);
    assert(d.url.startsWith("https://developer.mozilla.org/"), d.id);
    for (const id of d.related)
      assert(dictionaryIDs.has(id), `${d.id}:related:${id}`);
    for (const id of d.foundationIds)
      assert(foundationIDs.has(id), `${d.id}:foundation:${id}`);
  }
  assert(DEBUG_CASES.length >= 15);
  assert.equal(new Set(DEBUG_CASES.map((d) => d.id)).size, DEBUG_CASES.length);
  for (const d of DEBUG_CASES) {
    const p = PROBLEMS.find((p) => p.id === d.lessonId);
    assert(p, d.id);
    assert(
      [1, 2, 3].includes(d.step) &&
        d.symptom &&
        d.cause &&
        d.hint &&
        d.solution &&
        d.diagnose.length >= 3,
      d.id,
    );
    if (d.kind === "code") {
      assert.equal(
        p.js.split(d.brokenTransform.find).length - 1,
        1,
        `${d.id}: unique literal match`,
      );
      assert.doesNotThrow(
        () =>
          new Function(
            instrument(
              p.js.replace(d.brokenTransform.find, d.brokenTransform.replace),
            ),
          ),
        d.id,
      );
    } else
      assert(
        d.kind === "diagnosis" &&
          d.brokenTransform === null &&
          d.sourceBad &&
          d.sourceGood,
        d.id,
      );
  }
});

test("Drafts restore after reload, isolate lesson and mode, and preserve the assisted flag", () => {
  const storage = memoryStorage(),
    files = { html: "<p>Nháp</p>", css: "p{color:blue}", js: "const n=1;" };
  assert(writeDraft(storage, "p13", "practice", files, true));
  const restored = readDraft(storage, "p13", "practice");
  assert.deepEqual(restored.files, files);
  assert.equal(restored.assisted, true);
  files.js = "Đã đổi biến bên gọi";
  assert.equal(readDraft(storage, "p13", "practice").files.js, "const n=1;");
  assert.equal(readDraft(storage, "p13", "challenge"), null);
  assert.equal(readDraft(storage, "p14", "practice"), null);
  assert.notEqual(draftKey("p13", "practice"), draftKey("p13", "challenge"));
});

test("Draft limits, corrupt saves and storage quota never destroy the last valid draft", () => {
  const storage = memoryStorage(),
    valid = { html: "<p>OK</p>", css: "", js: "x".repeat(60000) };
  assert(writeDraft(storage, "p13", "practice", valid));
  const old = storage.getItem(draftKey("p13", "practice"));
  assert.equal(
    writeDraft(storage, "p13", "practice", { ...valid, js: "x".repeat(60001) }),
    false,
  );
  assert.equal(storage.getItem(draftKey("p13", "practice")), old);
  const quota = {
    ...storage,
    setItem() {
      throw new DOMException("Full", "QuotaExceededError");
    },
  };
  assert.equal(
    writeDraft(quota, "p13", "practice", { html: "", css: "", js: "new" }),
    false,
  );
  assert.equal(storage.getItem(draftKey("p13", "practice")), old);
  for (const bad of [
    "{",
    "null",
    JSON.stringify({ version: 2, files: valid }),
    JSON.stringify({ version: 1, files: { html: "", css: "" } }),
    JSON.stringify({ version: 1, files: { ...valid, css: "x".repeat(60001) } }),
  ]) {
    storage.setItem(draftKey("p13", "practice"), bad);
    assert.equal(readDraft(storage, "p13", "practice"), null);
  }
  assert.equal(
    readDraft(
      {
        getItem() {
          throw new Error("Unavailable");
        },
      },
      "p13",
      "practice",
    ),
    null,
  );
});

test("DOM changes distinguish create/update/delete by identity, including input state", () => {
  const first = {
    uid: 1,
    selector: "li:nth-child(1)",
    tag: "li",
    id: "a",
    text: "A",
    attrs: "",
    classes: [],
    state: "",
  };
  const second = {
    ...first,
    uid: 2,
    id: "b",
    text: "B",
    selector: "li:nth-child(2)",
  };
  const newer = {
    ...second,
    selector: "li:nth-child(1)",
    state: "checked=true",
  };
  const added = {
    ...first,
    uid: 3,
    id: "c",
    text: "C",
    selector: "li:nth-child(2)",
  };
  const result = domChanges([first, second], [newer, added]);
  assert.deepEqual(
    result.created.map((n) => n.uid),
    [3],
  );
  assert.deepEqual(
    result.updated.map((n) => n.uid),
    [2],
  );
  assert.deepEqual(
    result.deleted.map((n) => n.uid),
    [1],
  );
  assert.deepEqual(
    domChanges([second], [{ ...second, selector: "li:nth-child(1)" }]),
    { created: [], updated: [], deleted: [] },
  );
});

test("ZIP exports are independently readable with CRCs and contain complete relative standalone source", () => {
  for (const p of PROBLEMS) {
    const files = sourceFiles(p),
      expected = [
        "README.txt",
        "css/style.css",
        "index.html",
        "js/script.js",
        ...(p.mockApi ? ["js/mock-api.js"] : []),
      ].sort();
    assert.deepEqual(Object.keys(files).sort(), expected, p.id);
    for (const name of Object.keys(files))
      assert(
        !name.startsWith("/") && !name.includes("..") && !name.includes("\\"),
        `${p.id}: unsafe path`,
      );
    assert.equal(files["js/script.js"], p.js + "\n", p.id);
    assert(files["index.html"].includes(p.html));
    const refs = [
      ...files["index.html"].matchAll(/(?:src|href)="([^"]+)"/g),
    ].map((m) => m[1]);
    for (const ref of refs)
      assert(
        files[ref] !== undefined,
        `${p.id}: missing exported asset ${ref}`,
      );
    if (p.mockApi)
      assert(
        files["index.html"].indexOf('src="js/mock-api.js"') <
          files["index.html"].indexOf('src="js/script.js"'),
      );
    assert(
      !/\b(?:studioStorage|studioFetch|__studio|__tick_)\b/.test(
        files["js/script.js"],
      ),
      p.id,
    );
    const check = spawnSync(
      "python3",
      [
        "-c",
        "import sys,io,zipfile,json; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); assert z.testzip() is None; print(json.dumps({n:z.read(n).decode('utf8') for n in z.namelist()}))",
      ],
      { input: zipSource(files), encoding: "utf8" },
    );
    assert.equal(
      check.status,
      0,
      `${p.id}: independent ZIP reader ${check.stderr}`,
    );
    assert.deepEqual(
      JSON.parse(check.stdout),
      files,
      `${p.id}: Unicode file bytes/CRC`,
    );
  }
  const hostile = sourceFiles({
    ...PROBLEMS[0],
    title: '<img src="x" onerror="oops"> & test',
  });
  assert(!hostile["index.html"].includes("<title><img"));
  assert(hostile["index.html"].includes("&lt;img"));
});

function mockContext() {
  const context = vm.createContext({
    window: {},
    URL,
    Response,
    DOMException,
    setTimeout,
    requests: [],
  });
  vm.runInContext(
    `(${installMockAPI.toString()})(function (data) { requests.push(data); });`,
    context,
  );
  return context;
}
test("REST mock performs real CRUD with stable IDs, proper PATCH/PUT and deletion", async () => {
  const c = mockContext(),
    fetch = c.window.fetch;
  assert.deepEqual(await (await fetch("/students")).json(), []);
  const created = await fetch("/students", {
    method: "POST",
    body: JSON.stringify({ id: 999, name: "An", group: "A" }),
  });
  assert.equal(created.status, 201);
  const item = await created.json();
  assert.notEqual(item.id, 999);
  assert.equal((await (await fetch(`/students/${item.id}`)).json()).name, "An");
  const patched = await (
    await fetch(`/students/${item.id}`, {
      method: "PATCH",
      body: '{"name":"Bình"}',
    })
  ).json();
  assert.equal(patched.group, "A");
  assert.equal(patched.name, "Bình");
  const replaced = await (
    await fetch(`/students/${item.id}`, {
      method: "PUT",
      body: '{"name":"Chi"}',
    })
  ).json();
  assert.equal(replaced.group, undefined);
  assert.equal(replaced.id, item.id);
  assert.equal(
    (await fetch(`/students/${item.id}`, { method: "DELETE" })).status,
    200,
  );
  assert.equal((await fetch(`/students/${item.id}`)).status, 404);
  assert.deepEqual(await (await fetch("/students")).json(), []);
  assert(c.requests.some((r) => r.method === "PATCH" && r.status === 200));
});

test("REST mock rejects foreign URLs, malformed data and network failures while exposing HTTP failures", async () => {
  const fetch = mockContext().window.fetch;
  await assert.rejects(fetch("https://outside.example/students"), /chỉ nhận/);
  await assert.rejects(fetch("//outside.example/products"), /chỉ nhận/);
  await assert.rejects(fetch("/students?fail=1"), /Mất kết nối/);
  const failed = await fetch("/students?status=500");
  assert.equal(failed.status, 500);
  assert.equal(failed.ok, false);
  assert.equal((await fetch("/not-an-endpoint")).status, 404);
  assert.equal((await fetch("/products", { method: "TRACE" })).status, 405);
  for (const body of ["{", "[]", "null", '"text"'])
    assert.equal(
      (await fetch("/products", { method: "POST", body })).status,
      400,
    );
  const controller = new AbortController();
  controller.abort();
  await assert.rejects(fetch("/products", { signal: controller.signal }), {
    name: "AbortError",
  });
  assert.deepEqual(await (await fetch("/products")).json(), []);
});

test("Storage bridge isolates runs, preserves string semantics and rejects quota overflow atomically", () => {
  function make(snapshot) {
    const c = vm.createContext({ window: {}, DOMException, sent: [] });
    c.config = { storageData: snapshot, trace: false };
    vm.runInContext(
      `(${installProblemRuntime.toString()})(config, function (type, data) { sent.push({type,data}); }, function () { return ''; });`,
      c,
    );
    return c;
  }
  const original = { note: "A" },
    preview = make(original),
    reference = make({ note: "A" });
  preview.window.localStorage.setItem("note", 12);
  assert.equal(preview.window.localStorage.getItem("note"), "12");
  assert.equal(reference.window.localStorage.getItem("note"), "A");
  assert.equal(original.note, "A");
  assert.equal(preview.sent.at(-1).type, "storage");
  assert.throws(
    () => preview.window.localStorage.setItem("large", "x".repeat(21000)),
    { name: "QuotaExceededError" },
  );
  assert.equal(preview.window.localStorage.getItem("large"), null);
  assert.equal(preview.window.localStorage.getItem("note"), "12");
  for (let i = 0; i < 31; i++)
    preview.window.localStorage.setItem("k" + i, "v");
  assert.equal(preview.window.localStorage.length, 32);
  assert.throws(() => preview.window.localStorage.setItem("overflow", "v"), {
    name: "QuotaExceededError",
  });
  preview.window.localStorage.removeItem("note");
  assert.equal(preview.window.localStorage.getItem("note"), null);
  preview.window.localStorage.clear();
  assert.equal(preview.window.localStorage.length, 0);
  assert.equal(make(null).window.localStorage, undefined);
});

test("Untrusted trace/storage messages are normalized with strict type and size limits", () => {
  assert.equal(cleanMessage("storage", []), null);
  assert.equal(cleanMessage("storage", { note: { nested: true } }), null);
  assert.equal(
    cleanMessage(
      "storage",
      Object.fromEntries(Array.from({ length: 33 }, (_, i) => [i, "x"])),
    ),
    null,
  );
  assert.equal(cleanMessage("storage", { note: "x".repeat(20001) }), null);
  assert.equal(cleanMessage("storage", { ["x".repeat(1001)]: "v" }), null);
  assert.deepEqual(cleanMessage("storage", { note: "A" }), { note: "A" });
  assert.equal(
    cleanMessage("trace", { kind: "navigate", detail: "outside" }),
    null,
  );
  const trace = cleanMessage("trace", {
    kind: "handler",
    step: '<svg onload="x">',
    handler: "h".repeat(1000),
    selector: "x".repeat(1000),
    injected: "ignore",
  });
  assert.equal(trace.step, 3);
  assert.equal(trace.handler.length, 120);
  assert.equal(trace.selector.length, 400);
  assert.equal(trace.injected, undefined);
  assert.equal(cleanMessage("anything-else", {}), null);
});
