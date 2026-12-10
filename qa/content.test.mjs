import { test } from "node:test";
import assert from "node:assert/strict";
import { LABS, TOPICS, API_CATALOG } from "../web/curriculum.js";
import { PROJECTS } from "../web/projects.js";
import { QUESTIONS } from "../web/questions.js";
import {
  planQuestions,
  planRepairs,
  LADDER,
  roundOf,
  safetyScore,
  olympiaPoints,
  rescuePoints,
} from "../web/assessment.js";
import { instrument } from "../src/instrument.js";
import { cleanMessage } from "../src/messages.js";
import { mergeProgress } from "../web/progress.js";
test("Backup restores completed work and game history, rejects malformed data and deduplicates", () => {
  const empty = { version: 1, done: [], assisted: [], attempts: [] },
    incoming = {
      version: 1,
      done: ["lab"],
      assisted: ["lab"],
      attempts: [
        {
          mode: "rescue",
          score: 3000,
          answered: 30,
          date: "2026-12-10T00:00:00Z",
        },
      ],
    };
  const merged = mergeProgress(empty, incoming, new Set(["lab"]));
  assert.deepEqual(merged, incoming);
  assert.deepEqual(mergeProgress(merged, incoming, new Set(["lab"])), incoming);
  assert.throws(() =>
    mergeProgress(
      empty,
      { ...incoming, attempts: [{ mode: "other" }] },
      new Set(["lab"]),
    ),
  );
});
test("Instrumentation preserves strict directives and counts expression-arrow calls", async () => {
  let n = 0;
  assert.equal(
    new Function(
      "__studioTick",
      instrument(
        "function f(){'use strict';return this===undefined;} return f();",
      ),
    )(() => {
      n++;
    }),
    true,
  );
  assert(n);
  n = 0;
  assert.equal(
    new Function("__studioTick", instrument("const add=x=>x+1;return add(2);"))(
      () => {
        n++;
      },
    ),
    3,
  );
  assert.equal(n, 1);
  n = 0;
  await assert.rejects(
    new Function(
      "__studioTick",
      instrument(
        "const repeat = () => Promise.resolve().then(repeat); return repeat();",
      ),
    )(() => {
      if (++n > 50) throw new Error("budget");
    }),
    /budget/,
  );
});
test("Comments before strict directives do not change strict-mode semantics", () => {
  for (const comment of ["/* comment */", "// comment\n"])
    assert.equal(
      new Function(
        "__studioTick",
        instrument(
          "function f(){" +
            comment +
            ' "use strict";return this===undefined;}return f();',
        ),
      )(() => {}),
      true,
    );
});
test("Untrusted child messages cannot inject parent attributes or malformed inspector data", () => {
  const [n] = cleanMessage("dom", [
    {
      tag: "p",
      depth: '0" onclick="alert(1)',
      classes: null,
      text: "<script>1</script>",
    },
  ]);
  assert.equal(n.depth, 0);
  assert.deepEqual(n.classes, []);
  assert.equal(cleanMessage("dom", {}).length, 0);
  assert.equal(cleanMessage("unexpected", {}), null);
  assert.equal(
    cleanMessage("console", { level: 'x" onclick="x', text: "value" }).level,
    "log",
  );
});
test("Curriculum covers all chapter 6 areas and has runnable examples, broken starters and behavior checks", () => {
  assert.equal(LABS.length, 36);
  assert.equal(TOPICS.length, 8);
  assert.equal(new Set(LABS.map((l) => l.id)).size, 36);
  for (const l of [...LABS, ...PROJECTS.flatMap((p) => p.steps)]) {
    assert(l.tests.length);
    assert(l.steps.length >= 2);
    assert.notEqual(l.js, l.broken);
    assert(l.source.startsWith("https://developer.mozilla.org/"));
    new Function(instrument(l.js));
    new Function(instrument(l.broken));
    for (const t of l.tests) assert(t.expect?.length || t.logs?.length);
  }
});
test("Every API links to an existing experiment; all question groups and answers are complete", () => {
  assert(API_CATALOG.length >= 48);
  for (const a of API_CATALOG) {
    assert(LABS.some((l) => l.id === a.labId));
    assert(a.syntax && a.pitfall && a.description);
  }
  assert.equal(QUESTIONS.length, 240);
  assert.equal(new Set(QUESTIONS.map((q) => q.id)).size, 240);
  for (const q of QUESTIONS) {
    assert.equal(q.answer, 0);
    assert.equal(new Set(q.options).size, 4);
    assert(q.explain.length >= 30);
  }
  for (const topic of TOPICS)
    for (const level of [1, 2, 3])
      assert.equal(
        QUESTIONS.filter((q) => q.topic === topic.id && q.level === level)
          .length,
        10,
      );
});
test("All games have 30 unique questions, focus and difficulty are honored, independent runs differ", () => {
  const signatures = new Set();
  for (let i = 0; i < 30; i++) {
    const plan = planQuestions(QUESTIONS);
    assert.equal(plan.length, 30);
    assert.equal(new Set(plan.map((q) => q.id)).size, 30);
    for (let j = 0; j < 30; j++)
      assert.equal(plan[j].level, Math.floor(j / 10) + 1);
    signatures.add(plan.map((q) => q.id).join(","));
    assert.equal(new Set(planRepairs(LABS).map((q) => q.id)).size, 30);
  }
  assert(signatures.size > 25);
  for (const t of TOPICS) {
    const p = planQuestions(QUESTIONS, { focus: t.id, codeOnly: true });
    assert.equal(p.length, 30);
    assert(p.every((q) => q.topic === t.id && q.code));
  }
});
test("Game points agree at round and safety boundaries", () => {
  assert.deepEqual(
    [0, 5, 6, 13, 14, 21, 22, 29].map(roundOf),
    [0, 0, 1, 1, 2, 2, 3, 3],
  );
  assert.equal(
    Array.from({ length: 30 }, (_, i) =>
      olympiaPoints(i, true, { untimed: true }),
    ).reduce((a, b) => a + b),
    540,
  );
  assert.equal(olympiaPoints(22, false, { risk: true }), -30);
  assert.equal(olympiaPoints(14, true, { seconds: 99 }), 20);
  assert.equal(olympiaPoints(14, true, { untimed: true, seconds: 99 }), 10);
  assert.deepEqual(
    [0, 9, 10, 19, 20, 29].map(safetyScore),
    [0, 0, 1000, 1000, 10000, 10000],
  );
  assert.equal(LADDER.length, 30);
  assert.equal(LADDER.at(-1), 100000);
  assert.equal(rescuePoints(1, true, false), 70);
  assert.equal(rescuePoints(20, true, false), 40);
  assert.equal(rescuePoints(0, false, true), 0);
});
test("Loop instrumentation stops braced, unbraced, nested and do loops without changing strings", () => {
  for (const s of [
    "while(true) {}",
    "for(;;);",
    "do {} while(true);",
    "for(;;) while(true) {}",
  ]) {
    let ticks = 0;
    assert.throws(
      () =>
        new Function("__studioTick", instrument(s))(() => {
          if (++ticks > 100) throw new Error("budget");
        }),
      /budget/,
    );
  }
  assert.equal(
    new Function("__studioTick", instrument('return "while(true) {}"'))(
      () => {},
    ),
    "while(true) {}",
  );
  assert.equal(
    new Function(
      "__studioTick",
      instrument("let x=0; for(let i=0;i<3;i++)x+=i; return x"),
    )(() => {}),
    3,
  );
  assert.throws(() => instrument("const = "), /Cú pháp/);
});
