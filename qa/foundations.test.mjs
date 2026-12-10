import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FOUNDATIONS,
  FOUNDATION_GROUPS,
  PREREQUISITES,
} from "../web/foundations.js";
import { LABS } from "../web/curriculum.js";
import { PROJECTS } from "../web/projects.js";
import { instrument } from "../src/instrument.js";
import {
  createStudyState,
  answerStudyQuestion,
  retryStudyQuestion,
  studyComplete,
} from "../web/foundations-state.js";
import { mergeProgress } from "../web/progress.js";

test("28 substantive theory chapters cover every core day 1–23 and bridge to real DOM labs", () => {
  assert.equal(FOUNDATIONS.length, 28);
  assert.equal(new Set(FOUNDATIONS.map((l) => l.id)).size, 28);
  const days = new Set();
  for (const [index, l] of FOUNDATIONS.entries()) {
    assert.equal(l.order, index + 1);
    assert(FOUNDATION_GROUPS.includes(l.group));
    assert(l.id.startsWith("f-"));
    assert(l.outcomes.length >= 3);
    assert(l.sections.length >= 3);
    assert(l.sections.every((s) => s.paragraphs.length >= 2));
    const words = l.sections
      .flatMap((s) => s.paragraphs)
      .join(" ")
      .split(/\s+/).length;
    assert(words >= 300, l.id + " needs substantive explanations");
    assert(l.examples.length >= 2);
    assert(l.examples.some((e) => e.runnable !== false));
    assert(l.pitfalls.length >= 2);
    assert(l.labIds.length > 0);
    assert(
      l.labIds.every((id) => LABS.some((t) => t.id === id)),
      l.id + " has a broken lab link",
    );
    assert(l.sourceRefs.length > 0);
    assert(
      l.sourceRefs.every((r) =>
        r.url.startsWith("https://developer.mozilla.org/"),
      ),
    );
    for (const day of l.referenceDays) {
      assert(day >= 1 && day <= 30);
      days.add(day);
    }
    for (const e of l.examples) {
      assert(e.expected.length);
      assert(e.explanation.length >= 2);
      assert(e.experiment);
      if (e.runnable !== false) new Function(instrument(e.code));
    }
    const e = l.exercise;
    assert(e.task && e.hint && e.explanation);
    assert(e.expected.length);
    assert.notEqual(e.starter, e.solution);
    new Function(instrument(e.starter));
    new Function(instrument(e.solution));
    assert.equal(l.checks.length, 3);
    for (const q of l.checks) {
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4);
      assert(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
      assert(q.explanation.length > 25);
    }
  }
  for (let day = 1; day <= 23; day++)
    assert(days.has(day), "Missing core reference day " + day);
  for (const ids of Object.values(PREREQUISITES))
    assert(ids.every((id) => FOUNDATIONS.some((l) => l.id === id)));
});
test("Theory progress requires all three correct checks; wrong choices need explicit retry and options can shuffle", () => {
  for (const lesson of FOUNDATIONS) {
    const state = createStudyState(lesson, () => 0.3);
    assert(!studyComplete(lesson, state));
    const wrong = (lesson.checks[0].answer + 1) % 4;
    assert(answerStudyQuestion(lesson, state, 0, wrong));
    assert(!answerStudyQuestion(lesson, state, 0, lesson.checks[0].answer));
    assert(!studyComplete(lesson, state));
    retryStudyQuestion(lesson, state, 0);
    assert(answerStudyQuestion(lesson, state, 0, lesson.checks[0].answer));
    assert(!studyComplete(lesson, state));
    for (let i = 1; i < 3; i++)
      answerStudyQuestion(lesson, state, i, lesson.checks[i].answer);
    assert(studyComplete(lesson, state));
    assert(!answerStudyQuestion(lesson, state, -1, 0));
    assert(!answerStudyQuestion(lesson, state, 1, 99));
    for (const order of state.orders)
      assert.equal(new Set(order.map((x) => x.original)).size, 4);
  }
});
test("Adding theory preserves old lab and challenge progress, saved attempts and version 1 backups", () => {
  const valid = new Set([
    ...LABS.map((l) => l.id),
    ...LABS.map((l) => "c-" + l.id),
    ...PROJECTS.flatMap((p) => p.steps.map((s) => s.id)),
    ...FOUNDATIONS.map((l) => l.id),
  ]);
  const old = {
    version: 1,
    done: ["event-counter", "c-js-number"],
    assisted: ["c-js-number"],
    attempts: [
      {
        mode: "olympia",
        score: 150,
        answered: 30,
        date: "2026-12-10T00:00:00Z",
      },
    ],
  };
  const current = mergeProgress(
    old,
    { version: 1, done: [FOUNDATIONS[0].id], assisted: [], attempts: [] },
    valid,
  );
  assert.deepEqual(current.done, [
    "event-counter",
    "c-js-number",
    FOUNDATIONS[0].id,
  ]);
  assert.deepEqual(current.attempts, old.attempts);
  assert.equal(current.version, 1);
  assert.deepEqual(
    mergeProgress(
      { version: 1, done: [], assisted: [], attempts: [] },
      current,
      valid,
    ),
    current,
  );
});
