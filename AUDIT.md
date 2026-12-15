# AUDIT — platform_ui (SKILL.md Phase 0; Module A)

Detected: **empty repo** (README + LICENSE only) named *platform_ui* — built from the name as a framework-free UI component platform/design system others can consume.

## Design decisions
- **Zero dependencies, zero build step**: CSS custom-property tokens (`css/tokens.css`, light/dark via `[data-theme]`) + component stylesheet + one UMD `js/ui.js`. Consumers `<link>`/`<script>` it or copy files; no bundler required (works on GitHub Pages, Vercel, nginx, file://).
- **Accessibility as structure, not bolt-on**: tabs use real `role=tablist/tab/tabpanel` with roving tabindex + Arrow/Home/End keys; modal traps Tab, closes on Escape/backdrop, restores focus; dropdown uses aria-expanded + outside-click close; `:focus-visible` rings everywhere; `prefers-reduced-motion` respected.
- **Testable logic separation**: keyboard/focus/queue math are pure functions exported for Node tests; DOM wiring is thin adapters over them.
- **Theming by tokens**: dark mode = token overrides only, zero component CSS changes.

Gates: node --test 6 ✓ | bench (sizes) ✓ | docker build (CI) ✓
