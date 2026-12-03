#!/bin/sh
# Builds the submitted commit's site as Pages would, serves it as preview:site does, and captures the pairs,
# the measurements at both sizes in both themes, and the interactions on it. Then stops the preview.
# Usage: sh current.sh <port>. Exits with the first failure's status.
PORT_USED=${1:-4541}
PW="$PWD/node_modules/playwright/index.mjs"
S="$TMPDIR/parity/scripts"
bun run build:site || exit 1
PORT=$PORT_USED node apps/docs/preview.ts > "$TMPDIR/preview.log" 2>&1 &
PREVIEW=$!
for i in $(seq 1 60); do curl -sf "http://localhost:$PORT_USED/" >/dev/null && break; sleep 1; done
rm -rf "$TMPDIR/parity/after" "$TMPDIR/parity/states-after"
RESIZABLE_LEAD=ResizableNested RESIZABLE_EXTRAS=ResizableHorizontal,ResizableControlled,ResizableCollapsible \
  node "$S/compare.mjs" "$PW" "http://localhost:$PORT_USED/" "$TMPDIR/parity/after" after
STATUS=$?
RESIZABLE_LEAD=ResizableNested node "$S/interact.mjs" "$PW" "http://localhost:$PORT_USED/" "$TMPDIR/parity/interact-after.json" "$TMPDIR/parity/states-after" || STATUS=1
kill "$PREVIEW"
wait "$PREVIEW" 2>/dev/null
exit $STATUS
