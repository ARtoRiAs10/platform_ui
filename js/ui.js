"use strict";
/* PlatformUI — framework-free component logic.
   Pure helpers are exported for Node tests (UMD); DOM wiring runs only in browsers. */
(function (global) {
  function nextTabIndex(current, count, key) {
    if (count <= 0) return -1;
    if (key === "ArrowRight") return (current + 1) % count;
    if (key === "ArrowLeft") return (current - 1 + count) % count;
    if (key === "Home") return 0;
    if (key === "End") return count - 1;
    return current;
  }
  function trapFocus(focusableCount, currentIndex, key) {
    if (key !== "Tab" || focusableCount <= 0) return currentIndex;
    return (currentIndex + 1) % focusableCount;
  }
  function createToastQueue(max = 3) {
    let items = [], seq = 0;
    return {
      push(message) {
        const toast = { id: ++seq, message };
        items = [...items, toast].slice(-max);
        return toast;
      },
      dismiss(id) { items = items.filter((t) => t.id !== id); },
      list() { return [...items]; },
    };
  }
  function toggleTheme(current) { return current === "dark" ? "light" : "dark"; }
  function validateEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "")); }

  const api = { nextTabIndex, trapFocus, createToastQueue, toggleTheme, validateEmail };

  function initTabs(root) {
    const tabs = [...root.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i));
      tab.addEventListener("keydown", (e) => {
        const n = nextTabIndex(i, tabs.length, e.key);
        if (n !== i) { e.preventDefault(); select(n); tabs[n].focus(); }
      });
    });
    function select(i) {
      tabs.forEach((t, j) => {
        t.setAttribute("aria-selected", String(i === j));
        t.tabIndex = i === j ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = i !== j;
      });
    }
  }
  function initModal(root) {
    const openBtn = root.querySelector("[data-modal-open]");
    const backdrop = root.querySelector("[data-modal]");
    const closeBtn = root.querySelector("[data-modal-close]");
    if (!openBtn || !backdrop) return;
    const focusables = () => [...backdrop.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")].filter((el) => !el.disabled);
    openBtn.addEventListener("click", () => { backdrop.hidden = false; (focusables()[0] || closeBtn)?.focus(); });
    const close = () => { backdrop.hidden = true; openBtn.focus(); };
    closeBtn?.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
    backdrop.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const f = focusables(); if (!f.length) return;
        const idx = trapFocus(f.length, f.indexOf(document.activeElement), "Tab");
        e.preventDefault(); f[idx].focus();
      }
    });
  }
  function initDropdown(root) {
    const btn = root.querySelector("[data-dropdown-btn]");
    const menu = root.querySelector("[data-dropdown-menu]");
    if (!btn || !menu) return;
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", () => {
      const open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!root.contains(e.target)) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });
  }
  function initThemeToggle(root) {
    const btn = root.querySelector("[data-theme-toggle]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = toggleTheme(document.documentElement.dataset.theme || "light");
      document.documentElement.dataset.theme = next;
      btn.setAttribute("aria-pressed", String(next === "dark"));
    });
  }
  function initAll(doc = document) {
    doc.querySelectorAll("[data-tabs]").forEach(initTabs);
    doc.querySelectorAll("[data-modal-root]").forEach(initModal);
    doc.querySelectorAll("[data-dropdown]").forEach(initDropdown);
    initThemeToggle(doc);
  }
  api.initAll = initAll;
  api.initTabs = initTabs; api.initModal = initModal; api.initDropdown = initDropdown; api.initThemeToggle = initThemeToggle;

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.PlatformUI = api;
  if (typeof document !== "undefined") document.addEventListener("DOMContentLoaded", () => initAll());
})(typeof window !== "undefined" ? window : globalThis);
