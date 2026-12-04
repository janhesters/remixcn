# Batch #255: Code Block, Trace and Questionnaire

[#255](https://github.com/janhesters/remixcn/issues/255) compares Code Block, Trace and Questionnaire with the shadcn Base UI reference, matches their examples, and records the evidence in [`code-block.md`](../../code-block.md), [`trace.md`](../../trace.md) and [`questionnaire.md`](../../questionnaire.md).

## How to reproduce

1. Build and serve the commit's Pages site: `bun run build:site`, then `PORT=4755 bun run preview:site`. Any free port works.
2. Run the shared capture for each component: `bun run parity:capture code-block --remixcn http://localhost:4755 --ref <commit> --out <dir>/code-block`, and the same for `trace` and `questionnaire`. [`specs.ts`](../../specs.ts) maps their examples.
3. Run this batch's scripted steps: `node docs/component-parity/batches/255/interactions.ts --out <dir> --remixcn http://localhost:4755 --ref <commit>`. Add `--only trace` to run one component.
4. Copy each component's `capture.json`, `summary.md` and `pairs/`, and its `interactions.json` and `interaction-pairs/`, into `evidence/<component>/`. The raw PNGs stay in scratch.
5. For the Before columns, run steps 2 and 3 again without `--remixcn` and `--ref`, so RemixCN's side is the public site at https://remixcn.com, and copy the results into `evidence/<component>/baseline/`. A step whose example the public site doesn't have records it as missing.

The shared [`capture.ts`](../../capture.ts) runs unchanged. It waits only for the docs' canvases and previews to lose `inert`, so a running Questionnaire, which keeps its other questions `inert` on purpose, doesn't hold it. A preview that starts as a lone button, such as Trace's Reasoning and Tool, keeps its rest screenshot and is recorded as `rootless`: found, without the component to measure.

Both scripts reach the live reference, so no check lane runs them.

## What the scripted steps cover

The shared capture opens and closes triggers and panels. [`interactions.ts`](interactions.ts) drives what it can't, on both sites, in light and dark at 1280×800 and 390×844. It records each preview's `data-slot` names, its controls' ARIA states, the focused element, an open dialog's name and description, and the code's height and wrapping, before and after each step:

| Component | Example | Step |
| --- | --- | --- |
| Code Block | Actions | Wrap lines, then Copy |
| Code Block | Show More, Max Height | Show more |
| Code Block | Tabs | The second tab |
| Code Block | Markdown | Replay, then the fence while it streams, read once it shows three lines with Copy still disabled, and again once Copy is enabled. Each record keeps how long after Replay its state showed |
| Code Block | Line Numbers, RTL | Long lines at their start, scrolled halfway along their reading direction, and at their end, screenshotted with animations running so the scroll-driven fade shows. Each record keeps how far the code scrolled, how far it can, its direction and the mask it paints, or that nothing scrolls |
| Trace | Lead preview | Replay, then 9 seconds of playback |
| Trace | Reasoning, Tool | Send message, then 9 seconds of playback. Both start with only that button, so the shared capture has no Trace to measure at rest |
| Trace | Dialog, Sheet | Open the row's dialog or sheet, then close it with Escape and read where focus returns |
| Questionnaire | Lead preview | The first choice, then Next |
| Questionnaire | Explicit Skip | The first choice, Next, then Skip, which shows from the second question |
| Questionnaire | Dialog | Open clarification, then close it with Escape, and again with Cancel, and read where focus returns. The reference renders the questionnaire only once the dialog opens |
