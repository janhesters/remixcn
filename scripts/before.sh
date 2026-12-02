#!/bin/sh
# Runs the scripted interactions on remixcn.com, the published baseline, whose Resizable lead was ResizableHorizontal.
# Usage: sh before.sh; run from the repository, for its Playwright.
rm -rf "$TMPDIR/parity/states-before"
RESIZABLE_LEAD=ResizableHorizontal node "$TMPDIR/parity/scripts/interact.mjs" "$PWD/node_modules/playwright/index.mjs" "https://remixcn.com/" "$TMPDIR/parity/interact-before.json" "$TMPDIR/parity/states-before"
