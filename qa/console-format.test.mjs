import { test } from "node:test";
import assert from "node:assert/strict";
import { formatConsoleValue } from "../src/console-format.js";
test("Console preserves primitive semantics rather than JSON coercing NaN or Infinity to null", () => {
  assert.equal(formatConsoleValue(NaN), "NaN");
  assert.equal(formatConsoleValue(Infinity), "Infinity");
  assert.equal(formatConsoleValue(-Infinity), "-Infinity");
  assert.equal(formatConsoleValue(-0), "-0");
  assert.equal(formatConsoleValue(12), "12");
  assert.equal(formatConsoleValue(true), "true");
  assert.equal(formatConsoleValue(undefined), "undefined");
  assert.equal(formatConsoleValue(null), "null");
  assert.equal(formatConsoleValue(10n), "10n");
  assert.equal(formatConsoleValue("65000"), "65000");
  assert.equal(formatConsoleValue([1, 2]), "[1,2]");
  assert.equal(formatConsoleValue({ price: 65000 }), '{"price":65000}');
});
