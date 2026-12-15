# Contributing

```bash
npm test            # node:test suites (unit + BDD)
bash benchmarks/bench.sh
npm run serve       # showcase at http://localhost:8080
```

Rules: new components go in `components.css` using tokens only (no hard-coded colours), logic as pure functions in `ui.js` + tests, keep everything dependency-free. GPL-3.0-or-later.
