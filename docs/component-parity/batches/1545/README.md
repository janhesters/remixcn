# Batch #1545: Pagination's rows per page and phone links beside Nova

[#1545](https://github.com/janhesters/remixcn/issues/1545) gives Pagination's With rows example RemixCN's Select, as shadcn's Icons Only has shadcn's, and gives Previous and Next a 20px line on a phone. [`pagination.md`](../../pagination.md#nova-comparison) has the results, and [`evidence/pagination/1545/`](../../evidence/pagination/1545/) the measurements and pictures.

[`pagination.ts`](pagination.ts) compares shadcn's Pagination page with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **At rest.** It measures the rows-per-page control, its gap to the label and the heights in its row, then the links of the lead preview and RTL and the line height of their first shown text.
- **Pressed and focused.** It holds the mouse down on the control and reads what changes, then focuses it with the keyboard and follows Tab to the end of the example.
- **Opening and closing.** It opens the control with a click or tap in its middle and at its edge, and with Space, Enter and the arrow keys. It closes it with Escape, a press beside the article and a press on it. After each step it reads whether the list is open, the value, and what has focus or is the active option.
- **Choosing.** It picks 10, 50, 100 and 25.
- **Reader settings.** It reads the control with more contrast, forced colors and reduced motion, and the form without a script.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4861 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4862 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1545/pagination.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in. Unless it names another file, a finding is in `style-differences.md`, and its evidence is the [Nova comparison](../../pagination.md#nova-comparison).

| Finding or record | Component | Proposed | Open with |
| --- | --- | --- | --- |
| `pagination-9a36f`, `pagination-49954`, pressed | pagination | Fixed. Remove the exceptions | Nobody |
| `pagination-66ca2`, `pagination-f2cc1`, `pagination-95230`, Escape | pagination | Fixed. Remove the exceptions | Nobody |
| `pagination-815f1`, ArrowRight | pagination | Fixed. Remove the exception | Nobody |
| `pagination-b5369`, outside click | pagination | Fixed where it was recorded, beside the article. Remove the exception | Nobody |
| `pagination-9c958`, line height on a phone | pagination | Fixed: 20px. Remove the exception | Nobody |
| `pagination-274eb`, `pagination-af486`, `pagination-ff1ad`, `pagination-427f7`, `pagination-5ab2e`, `pagination-97d0c`, `pagination-e3301`, opening | pagination | Keep, with Select's reason in place of reason 42: the same list opens on the same option, and focus stays on the control, which names the active option. [`select.md`](../../select.md#nova-measures-1494) and row 70 of `prior-decisions.md` have it | Nobody |
| `pagination-7a959`, focus order | pagination | Keep, with a reason of its own: page 1 has no previous page, so its link is off and Tab skips it, and Show sends the form | Nobody |
| `pagination-d4401` in `style-differences-reference.md`, Previous's and Next's line height on a phone | pagination | Keep, with new values: RemixCN's own box moved from 0px to 20px with `pagination-9c958` | Nobody |
| New: a click on the article while the list is open, on a desktop window | pagination, select | Open: focus goes to the page's focusable `<main>`, where shadcn's returns to the control. Select's own page does the same | [#1478](https://github.com/janhesters/remixcn/issues/1478), to confirm |
| `pagination-f08dd`, cursor of Go to previous page | pagination | Not measured by this batch | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `pagination-09504`, `pagination-8f755`, height of the lists on a phone | pagination | Not measured by this batch | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `outstanding.json`, row 24, Native Select's size | pagination | Pagination has no Native Select any more, so drop it from the row's components | [#1495](https://github.com/janhesters/remixcn/issues/1495), for the others |
| `rows/248.json`, Pagination's checklist row | pagination | Stays Pending. Add this evidence | #1478 and #1482 |

`resolved/1545.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.
