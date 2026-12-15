"use strict";
// Mirrors tests/bdd/platform-ui.feature (node:test, Given/When/Then in names).
const { test } = require("node:test");
const assert = require("node:assert/strict");
const ui = require("../../js/ui.js");
test("BDD given 3 tabs focused-last when ArrowRight then first", () => {
  assert.equal(ui.nextTabIndex(2, 3, "ArrowRight"), 0);
});
test("BDD given cap 3 when pushing 4th then newest 3 remain", () => {
  const q = ui.createToastQueue(3);
  ["1", "2", "3", "4"].forEach((m) => q.push(m));
  assert.deepEqual(q.list().map((t) => t.message), ["2", "3", "4"]);
});
