# Benchmarks — platform_ui

Reproduce: `bash benchmarks/bench.sh` (asset sizes + test run).

| Asset | Raw | Gzip |
|---|---|---|
| index.html (showcase) | 5,367 B | 2,075 B |
| css/tokens.css | 778 B | 425 B |
| css/components.css | 3,684 B | 1,024 B |
| js/ui.js | 4,582 B | 1,576 B |
| **Total payload** | **14,411 B** | **~5.1 KB** |

Before: empty repo (0 bytes of UI). After: a complete component set in ~5 KB gzipped
total — no framework runtime. Tests: 6 passing (tabs keyboard wrap, focus trap,
toast cap, theme/email) in ~150 ms. JS logic is UMD: same file powers the page and
the Node tests, so tested code is shipped code.
