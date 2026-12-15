#!/usr/bin/env bash
set -euo pipefail
echo "== asset sizes (gzip) =="
for f in index.html css/tokens.css css/components.css js/ui.js; do
  printf "%-28s raw=%6sB gzip=%6sB\n" "$f" "$(wc -c < "$f")" "$(gzip -c "$f" | wc -c)"
done
echo "== tests =="
node --test tests/ui.test.cjs tests/bdd/platform-ui.bdd.test.cjs
