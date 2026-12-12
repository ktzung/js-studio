import { test } from "node:test";
import assert from "node:assert/strict";
import { REPAIR_TASKS } from "../web/repairs-extra.js";
import { LABS, TOPICS } from "../web/curriculum.js";
import { instrument } from "../src/instrument.js";
import { formatFiles } from "../src/formatter.js";
import { planRepairs } from "../web/assessment.js";

const legacy = LABS.map((l) => ({ ...l, id: "c-" + l.id }));
const bank = [...legacy, ...REPAIR_TASKS];
test("Expanded repair bank gives 30 distinct tasks per difficulty with stable legacy IDs", () => {
  assert.equal(REPAIR_TASKS.length, 54);
  assert.equal(bank.length, 90);
  assert.equal(new Set(bank.map((q) => q.id)).size, 90);
  for (const level of [1, 2, 3])
    assert.equal(bank.filter((q) => q.level === level).length, 30);
  assert.equal(new Set(REPAIR_TASKS.map((q) => q.js)).size, 54);
  assert.equal(new Set(REPAIR_TASKS.map((q) => q.broken)).size, 54);
  for (const q of REPAIR_TASKS) {
    assert(q.id.startsWith("r-dom-"));
    assert(TOPICS.some((t) => t.id === q.topic));
    assert(q.html && q.summary.length > 30 && q.hint.length > 25);
    assert(q.tests.length && q.tests.every((t) => t.expect.length));
    assert(
      q.steps.length >= 2 && q.theory.length >= 2 && q.predict && q.extension,
    );
    assert(q.source.startsWith("https://developer.mozilla.org/"));
  }
});
test("Every new solution and deliberately broken source survives the actual formatter and runner parser", async () => {
  for (const q of REPAIR_TASKS) {
    assert.notEqual(q.js, q.broken, q.id);
    for (const kind of ["js", "broken"]) {
      const pretty = await formatFiles({
        js: q[kind],
        html: q.html,
        css: q.css,
      });
      assert.doesNotThrow(
        () => new Function(instrument(pretty.js)),
        q.id + " " + kind,
      );
    }
  }
});
test("A 30-task repair run remains unique at each difficulty and mixed level", () => {
  for (let run = 0; run < 10; run++) {
    const mixed = planRepairs(bank);
    assert.equal(mixed.length, 30);
    assert.equal(new Set(mixed.map((q) => q.id)).size, 30);
    for (const level of [1, 2, 3]) {
      const result = planRepairs(bank, Math.random, { level: String(level) });
      assert.equal(result.length, 30);
      assert.equal(new Set(result.map((q) => q.id)).size, 30);
      assert(result.every((q) => q.level === level));
    }
  }
});
