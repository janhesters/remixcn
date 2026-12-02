#!/bin/sh
# Builds the site as Pages would, serves it as preview:site does, captures the after pairs and interactions, and stops the preview.
# Usage: sh after.sh <port>; exits with the capture's status.
PORT_USED=${1:-4541}
bun run build:site || exit 1
PORT=$PORT_USED node apps/docs/preview.ts > "$TMPDIR/preview.log" 2>&1 &
PREVIEW=$!
for i in $(seq 1 60); do curl -sf "http://localhost:$PORT_USED/" >/dev/null && break; sleep 1; done
rm -rf "$TMPDIR/parity/after"
RESIZABLE_LEAD=ResizableNested RESIZABLE_EXTRAS=ResizableHorizontal,ResizableControlled,ResizableCollapsible \
  node "$TMPDIR/parity/scripts/compare.mjs" "$PWD/node_modules/playwright/index.mjs" "http://localhost:$PORT_USED/" "$TMPDIR/parity/after" after
STATUS=$?
node "$TMPDIR/parity/scripts/interact.mjs" "$PWD/node_modules/playwright/index.mjs" "http://localhost:$PORT_USED/" "$TMPDIR/parity/interact-after.json" || STATUS=1
kill "$PREVIEW"
wait "$PREVIEW" 2>/dev/null
exit $STATUS
