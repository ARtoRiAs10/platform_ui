# platform_ui — framework-free UI component platform

A tiny design system you can drop into any static or framework page: **design tokens** (light/dark theming), **10 accessible components**, and framework-free JS behaviour — ~5 KB gzipped total, zero runtime dependencies, no build step.

## Quick start
```bash
npm run serve        # showcase at http://localhost:8080 (any static server works)
# or just open index.html / deploy the folder to GitHub Pages or Vercel (vercel.json included)
<link rel="stylesheet" href="css/components.css">
<script src="js/ui.js"></script>
<!-- use data-tabs / data-modal-root / data-dropdown attributes; PlatformUI.initAll() wires them -->
```

## Components
Buttons (primary/secondary/danger/ghost) · inputs & fields · cards · badges · alerts · tabs (keyboard nav) · modal (focus-trapped) · dropdown · toasts (capped queue) · data tables — plus tokens for colour/spacing/radius/shadow and dark mode via `[data-theme="dark"]`.

## Tests & benchmarks
```bash
npm test             # 6 tests (unit + BDD)
bash benchmarks/bench.sh
```

## Benchmark results (measured — [BENCHMARKS.md](BENCHMARKS.md))
| Asset | Raw | Gzip |
|---|---|---|
| index.html + CSS + JS (whole platform) | 14,411 B | **~5.1 KB** |
| Tests | 0 (empty repo) | **6 passing** |

## What improved — X improved Y by doing Z
| X (before) | Improved Y (after) | By doing Z |
|---|---|---|
| Empty repo | Working component platform + live showcase | Tokens + components CSS + UMD `js/ui.js` + showcase `index.html` |
| Ad-hoc per-project UI copy-paste (risk) | One tested source of truth | Pure logic functions (tab wrap, focus trap, toast cap) unit-tested in Node, same file ships to browser |
| Keyboard traps in custom widgets (typical) | WCAG-shaped interactions | Roving-tabindex tabs, focus-trapped modal, aria-expanded dropdown, focus-visible rings, reduced-motion support |
| Framework lock-in | Drop-anywhere | Zero deps, no build step; Vercel/Pages/nginx all work |

## Architecture
```mermaid
flowchart LR
  TOK["css/tokens.css<br/>[data-theme] overrides"] --> COMP["css/components.css<br/>10 components"]
  JS["js/ui.js (UMD)<br/>pure helpers + DOM adapters"] --> COMP
  PAGE["index.html showcase"] --> COMP
```

## Deployment (best fit: static hosting)
Any static host: **GitHub Pages** (serve repo root), **Vercel** (included — security headers + CSP), **Netlify**, or the included nginx `Dockerfile` (`docker build -t platform-ui .`). No server code, no env vars.

## Docs & license
[AUDIT.md](AUDIT.md) · [BENCHMARKS.md](BENCHMARKS.md) · [SECURITY.md](SECURITY.md) (OWASP) · [CONTRIBUTING.md](CONTRIBUTING.md) · [CHANGELOG.md](CHANGELOG.md)
License: **GPL-3.0-or-later** (see [LICENSE](LICENSE)).
