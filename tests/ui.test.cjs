"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const ui = require("../js/ui.js");

test("tab keyboard navigation wraps and supports Home/End", () => {
  assert.equal(ui.nextTabIndex(2, 3, "ArrowRight"), 0);
  assert.equal(ui.nextTabIndex(0, 3, "ArrowLeft"), 2);
  assert.equal(ui.nextTabIndex(1, 3, "Home"), 0);
  assert.equal(ui.nextTabIndex(1, 3, "End"), 2);
  assert.equal(ui.nextTabIndex(1, 3, "x"), 1);
});
test("focus trap only moves on Tab", () => {
  assert.equal(ui.trapFocus(3, 2, "Tab"), 0);
  assert.equal(ui.trapFocus(3, 1, "Enter"), 1);
});
test("toast queue caps at max and dismisses", () => {
  const q = ui.createToastQueue(2);
  q.push("a"); q.push("b"); const c = q.push("c");
  assert.deepEqual(q.list().map((t) => t.message), ["b", "c"]);
  q.dismiss(c.id);
  assert.deepEqual(q.list().map((t) => t.message), ["b"]);
});
test("theme toggle + email validation", () => {
  assert.equal(ui.toggleTheme("light"), "dark");
  assert.equal(ui.toggleTheme("dark"), "light");
  assert.equal(ui.validateEmail("dev@example.com"), true);
  assert.equal(ui.validateEmail("nope"), false);
  assert.equal(ui.validateEmail(""), false);
});
