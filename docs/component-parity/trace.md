# Trace

**Result: Pending.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). [#1639](batches/1639/README.md) gave the lead, Thinking and Tool Calls shadcn's 24px above and below. The parts of its example's sheet stay in place while it closes, as shadcn's do, since [#1656](batches/1656/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: shadcn's page draws its Rhea style (row 38), long lines wrap (row 88), and links lead to example.com (row 47).

**Its own batch.** RemixCN's Trace page now leads with the reference's finished demo, with its status icons, its second command open and Replay, and shows the reference's 15 other examples in its order, at its widths, with the same rows and states. Rows open and close without moving anything on either site. This comparison runs on main with [#232](https://github.com/janhesters/remixcn/issues/232)'s default look, Nova with Inter. What still differed then was the look: the reference renders Trace in the `base-rhea` style with Geist, and RemixCN Nova's radius and its outline focus ring, with Inter, which it doesn't load. These belong to the shared styles, so, as [#255's brief](https://github.com/janhesters/remixcn/issues/255) asks under R-1302, they're recorded here for the shared sweep in [#410](https://github.com/janhesters/remixcn/issues/410), and the result stays pending until it verifies them.

## Nova comparison

[#1515](https://github.com/janhesters/remixcn/issues/1515) compared Trace with shadcn's Nova style, the style RemixCN installs, before and after its change. At rest, the two now paint the same pixels but one.

| Input | Value |
| --- | --- |
| Captured | `2026-12-24T16:19:36.002Z` |
| Reference | https://ui.shadcn.com/preview/base/trace-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova with the Neutral theme |
| RemixCN | Static builds of `a14838045`, before, and `0792968ea`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1515/`](batches/1515/README.md) |

[`summary.md`](evidence/trace/1515/summary.md) lists every value that changed or still differs, and [`trace.json`](evidence/trace/1515/trace.json) every reading. Each picture shows the reference, before and after side by side at one scale. Trace's parts are beside Nova in one font, with a row closed and open, and the whole examples beside shadcn's docs page, in Rhea.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest, closed and open | [picture](evidence/trace/1515/pairs/rest-desktop-light.webp) | [picture](evidence/trace/1515/pairs/rest-desktop-dark.webp) | [picture](evidence/trace/1515/pairs/rest-mobile-light.webp) | [picture](evidence/trace/1515/pairs/rest-mobile-dark.webp) |
| Under the pointer and with keyboard focus; on the phone, focus | [picture](evidence/trace/1515/pairs/states-desktop-light.webp) | [picture](evidence/trace/1515/pairs/states-desktop-dark.webp) | [picture](evidence/trace/1515/pairs/states-mobile-light.webp) | [picture](evidence/trace/1515/pairs/states-mobile-dark.webp) |
| Forced colors | [picture](evidence/trace/1515/pairs/forced-desktop-light.webp) | [picture](evidence/trace/1515/pairs/forced-desktop-dark.webp) | [picture](evidence/trace/1515/pairs/forced-mobile-light.webp) | [picture](evidence/trace/1515/pairs/forced-mobile-dark.webp) |
| Status | [picture](evidence/trace/1515/pairs/status-desktop-light.webp) | [picture](evidence/trace/1515/pairs/status-desktop-dark.webp) | [picture](evidence/trace/1515/pairs/status-mobile-light.webp) | [picture](evidence/trace/1515/pairs/status-mobile-dark.webp) |
| Link | [picture](evidence/trace/1515/pairs/link-desktop-light.webp) | [picture](evidence/trace/1515/pairs/link-desktop-dark.webp) | [picture](evidence/trace/1515/pairs/link-mobile-light.webp) | [picture](evidence/trace/1515/pairs/link-mobile-dark.webp) |
| Whole Turn | [picture](evidence/trace/1515/pairs/whole-turn-desktop-light.webp) | [picture](evidence/trace/1515/pairs/whole-turn-desktop-dark.webp) | [picture](evidence/trace/1515/pairs/whole-turn-mobile-light.webp) | [picture](evidence/trace/1515/pairs/whole-turn-mobile-dark.webp) |

Every icon large, beside shadcn's, with those of Code Block's examples: [light](evidence/trace/1515/pairs/icons-light.webp), [dark](evidence/trace/1515/pairs/icons-dark.webp).

### What changed

Every value reads the same at both sizes in both themes.

| Row | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| 22 | 10 icons of Trace's examples, such as the terminal, and 6 of Code Block's | Lucide's | RemixCN's own | Lucide's, with the same shapes |
| 22 | The icon of a step of thinking | A brain | A light bulb | A brain |
| None | Opacity of a line that hasn't started: icon, title, count | 0.6, 0.6, 0.6 | 0.6, 1, 1 | 0.6, 0.6, 0.6 |
| 45 | A click, a tap or Enter on Link's first row | Goes to the example's heading | Stays | Goes to the example's heading |
| 45 | The same in Steps and Turn | Names a heading the page doesn't have | Stays | Goes to the example's heading |
| None | The chevron in forced colors | On the title's middle, 4px from the title | 4px too high and 4px too far out | As in Nova, drawn with 2px borders |
| | Pixels that differ from Nova at rest, at two per CSS pixel | | 3,959 to 4,022 | 1 |

A reader who asks for more contrast keeps the full strength of a waiting line's title and count, as before. Only its icon dims.

These matched Nova before and still do: 14px text on a 20px line, 16px icons, an 8px gap to the title and 4px to a trailing icon or chevron, 8px between rows, 8px corners, the text and failed colors, and the hand over a row that opens or links (row 15).

### Recorded as open, and settled here

| ID | Recorded | Measured now | Result |
| --- | --- | --- | --- |
| `trace-78a1d` | The chevrons of a row that opens are missing | They show. RemixCN draws them in the trigger's `::after`, so a page has no icon element to count, and they paint the same pixels as Nova's, closed and open | **Keep** |
| `trace-7d16b` | Replay is 63px wide, against 73px | In one font, Nova's small button and RemixCN's are both 61.84×28px with 10px of padding. shadcn's docs page draws Rhea's, with 12px | **Keep** |
| `trace-39b3a` | The hand over Replay, Show and Send message | The arrow on both, since [#1490](https://github.com/janhesters/remixcn/issues/1490) | **Fixed** |

### Pointer, keyboard and touch

- A click, or a tap on the phone, works in the middle and one pixel inside each edge of a link row, a button row and a closed, open or failed trigger, 5 of 5 on all three. Enter works on each, and Space on each button.
- The areas that take a press are the same for links and buttons. A trigger's is 8px² smaller of 2,672px² closed, and 115px² larger open, because shadcn's turned chevron leaves gaps.
- After a link to a heading, the heading sits below the header, and Tab goes on from there. RemixCN leaves 96px above the heading, as its outline's links do, and shadcn 23px.

### What still differs

| Difference | Decision | Why | Owner |
| --- | --- | --- | --- |
| Focus shows as a 2px outline, against a 3px ring | Keep | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A trigger's chevron takes padding, against an element of its own | Keep | It paints the same, and an app writes no icon ([Component API](../../AGENTS.md#component-api)) | Nobody |
| A row's detail is always 14px. shadcn's takes the size of the page around it: 14px in a message, 15px elsewhere in its docs | Keep | The detail keeps the size of its row wherever an app puts it, as [the component's map](../components/trace.md) records | Nobody |
| Fonts | Keep | RemixCN names Inter and loads no font (row 9) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Widths and a height on a phone, `trace-fd198`, `trace-08769`, `trace-2c9cb` and `trace-99c79` | Open | The docs site's shared preview owns them | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 3 December 2026, 22:05 Europe/Zurich, by `bun run parity:capture trace`, and its steps at 22:25 by [the batch's script](batches/255/README.md) |
| Reference | https://ui.shadcn.com/docs/components/base/trace, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, as the page ships, in a fresh context. Its previews name `styleName="base-rhea"` and `previewClassName="h-auto"` in [its source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/trace.mdx) |
| RemixCN | The Pages build of commit `4c617bda9f754ad45bcae036ac6d69e88ddf8c84`, from `bun run build:site` and `bun run preview:site`, at http://localhost:4757/docs/components/trace/ |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background |
| Motion | `prefers-reduced-motion: no-preference` |
| Before | The public site, https://remixcn.com/docs/components/trace/, last modified 3 December 2026, 21:19 Europe/Zurich, captured the same way at 22:05 into [`evidence/trace/baseline/`](evidence/trace/baseline/summary.md) |

The evidence is in [`evidence/trace/`](evidence/trace/): [`summary.md`](evidence/trace/summary.md) with every pair, [`capture.json`](evidence/trace/capture.json) with every measured value, and [`interactions.json`](evidence/trace/interactions.json) with the scripted steps and their [pairs](evidence/trace/interaction-pairs/).

## Example inventory

| Reference | Before | After | At 1280 in light | At 390 in dark |
| --- | --- | --- | --- | --- |
| Lead preview: a finished turn | A turn that starts empty, with Send message ([public](evidence/trace/baseline/pairs/lead-desktop-light-rest.webp)) | Lead preview: `TraceDemo`, finished, with Replay | [rest](evidence/trace/pairs/lead-desktop-light-rest.webp), [open](evidence/trace/pairs/lead-desktop-light-open.webp), [replayed](evidence/trace/interaction-pairs/lead-desktop-light-replayed.webp) | [rest](evidence/trace/pairs/lead-mobile-dark-rest.webp), [replayed](evidence/trace/interaction-pairs/lead-mobile-dark-replayed.webp) |
| Trace Line | Trace line, after Status ([public](evidence/trace/baseline/pairs/trace-line-desktop-light-rest.webp)) | Trace line | [rest](evidence/trace/pairs/trace-line-desktop-light-rest.webp) | [rest](evidence/trace/pairs/trace-line-mobile-dark-rest.webp) |
| Status | Status ([public](evidence/trace/baseline/pairs/status-desktop-light-rest.webp)) | Status | [rest](evidence/trace/pairs/status-desktop-light-rest.webp) | [rest](evidence/trace/pairs/status-mobile-dark-rest.webp) |
| Description | Description ([public](evidence/trace/baseline/pairs/description-desktop-light-rest.webp)) | Description | [rest](evidence/trace/pairs/description-desktop-light-rest.webp) | [rest](evidence/trace/pairs/description-mobile-dark-rest.webp) |
| Collapsible | Collapsible ([public](evidence/trace/baseline/pairs/collapsible-desktop-light-rest.webp)) | Collapsible | [rest](evidence/trace/pairs/collapsible-desktop-light-rest.webp), [open](evidence/trace/pairs/collapsible-desktop-light-open.webp), [focus](evidence/trace/pairs/collapsible-desktop-light-focus.webp) | [rest](evidence/trace/pairs/collapsible-mobile-dark-rest.webp), [open](evidence/trace/pairs/collapsible-mobile-dark-open.webp) |
| Open State | Open state ([public](evidence/trace/baseline/pairs/open-state-desktop-light-rest.webp)) | Open state | [rest](evidence/trace/pairs/open-state-desktop-light-rest.webp), [open](evidence/trace/pairs/open-state-desktop-light-open.webp) | [rest](evidence/trace/pairs/open-state-mobile-dark-rest.webp), [open](evidence/trace/pairs/open-state-mobile-dark-open.webp) |
| Link | Link ([public](evidence/trace/baseline/pairs/link-desktop-light-rest.webp)) | Link | [rest](evidence/trace/pairs/link-desktop-light-rest.webp) | [rest](evidence/trace/pairs/link-mobile-dark-rest.webp) |
| Dialog | Dialog ([public](evidence/trace/baseline/pairs/dialog-desktop-light-rest.webp)) | Dialog | [rest](evidence/trace/pairs/dialog-desktop-light-rest.webp), [open](evidence/trace/interaction-pairs/dialog-desktop-light-open.webp), [closed](evidence/trace/interaction-pairs/dialog-desktop-light-closed-escape.webp) | [rest](evidence/trace/pairs/dialog-mobile-dark-rest.webp), [open](evidence/trace/interaction-pairs/dialog-mobile-dark-open.webp), [closed](evidence/trace/interaction-pairs/dialog-mobile-dark-closed-escape.webp) |
| Sheet | Sheet ([public](evidence/trace/baseline/pairs/sheet-desktop-light-rest.webp)) | Sheet | [rest](evidence/trace/pairs/sheet-desktop-light-rest.webp), [open](evidence/trace/interaction-pairs/sheet-desktop-light-open.webp), [closed](evidence/trace/interaction-pairs/sheet-desktop-light-closed-escape.webp) | [rest](evidence/trace/pairs/sheet-mobile-dark-rest.webp), [open](evidence/trace/interaction-pairs/sheet-mobile-dark-open.webp), [closed](evidence/trace/interaction-pairs/sheet-mobile-dark-closed-escape.webp) |
| Group | Group ([public](evidence/trace/baseline/pairs/group-desktop-light-rest.webp)) | Group | [rest](evidence/trace/pairs/group-desktop-light-rest.webp) | [rest](evidence/trace/pairs/group-mobile-dark-rest.webp) |
| Sources | Sources ([public](evidence/trace/baseline/pairs/sources-desktop-light-rest.webp)) | Sources | [rest](evidence/trace/pairs/sources-desktop-light-rest.webp), [open](evidence/trace/pairs/sources-desktop-light-open.webp) | [rest](evidence/trace/pairs/sources-mobile-dark-rest.webp), [open](evidence/trace/pairs/sources-mobile-dark-open.webp) |
| Chain of Thought | Steps ([public](evidence/trace/baseline/pairs/chain-of-thought-desktop-light-rest.webp)) | Steps | [rest](evidence/trace/pairs/chain-of-thought-desktop-light-rest.webp), [open](evidence/trace/pairs/chain-of-thought-desktop-light-open.webp) | [rest](evidence/trace/pairs/chain-of-thought-mobile-dark-rest.webp), [open](evidence/trace/pairs/chain-of-thought-mobile-dark-open.webp) |
| Commit | Commit ([public](evidence/trace/baseline/pairs/commit-desktop-light-rest.webp)) | Commit | [rest](evidence/trace/pairs/commit-desktop-light-rest.webp), [open](evidence/trace/pairs/commit-desktop-light-open.webp) | [rest](evidence/trace/pairs/commit-mobile-dark-rest.webp), [open](evidence/trace/pairs/commit-mobile-dark-open.webp) |
| Whole Turn | Turn ([public](evidence/trace/baseline/pairs/whole-turn-desktop-light-rest.webp)) | Turn | [rest](evidence/trace/pairs/whole-turn-desktop-light-rest.webp), [open](evidence/trace/pairs/whole-turn-desktop-light-open.webp) | [rest](evidence/trace/pairs/whole-turn-mobile-dark-rest.webp), [open](evidence/trace/pairs/whole-turn-mobile-dark-open.webp) |
| Reasoning | Thinking ([public](evidence/trace/baseline/interaction-pairs/reasoning-desktop-light-sent.webp)) | Thinking | [rest](evidence/trace/pairs/reasoning-desktop-light-rest.webp), [sent](evidence/trace/interaction-pairs/reasoning-desktop-light-sent.webp) | [rest](evidence/trace/pairs/reasoning-mobile-dark-rest.webp), [sent](evidence/trace/interaction-pairs/reasoning-mobile-dark-sent.webp) |
| Tool | Tool calls ([public](evidence/trace/baseline/interaction-pairs/tool-desktop-light-sent.webp)) | Tool calls | [rest](evidence/trace/pairs/tool-desktop-light-rest.webp), [sent](evidence/trace/interaction-pairs/tool-desktop-light-sent.webp) | [rest](evidence/trace/pairs/tool-mobile-dark-rest.webp), [sent](evidence/trace/interaction-pairs/tool-mobile-dark-sent.webp) |

Each shared capture pair is one of four states where a row opens: as each page ships it (`rest`), with every row closed, with the same row opened by the pointer, and with the row Tab reaches focused. Examples without a row to open have a rest pair only. Reasoning and Tool start with only a Send message button on both sites, so the shared capture keeps their rest pair and measures no Trace, and the batch's script sends the message, lets the turn play for 9 seconds and pairs the result. It also opens the Dialog and Sheet rows and closes them with Escape. The [summary](evidence/trace/summary.md) links all 148 capture pairs. Each Before cell links the public site's pair from the baseline; its demo starts with Send message, so the baseline records the Replay step as failed.

## Findings

Each finding is a measurement in the evidence. It held in both themes and both windows unless it says otherwise.

1. **Lead (fixed).** The public page started its demo empty, with Send message. Now it starts on the finished turn: the question, Thought for 5s, three commands with the second open, Used 2 sources and the answer. The rows show a check, or an alert for the failed command, and a spinner while they run, as the reference's do. Replay plays the turn again, and the second command opens again once it finishes, on both sites ([replayed](evidence/trace/interaction-pairs/lead-desktop-light-replayed.webp)).
2. **Order and widths (fixed).** The examples follow the reference's order, with Trace Line first. The reference holds each demo to `max-w-sm`, 384px. RemixCN filled the preview; now the demos that fill that width take it, and the others size themselves, so every root has the reference's width at 1280 (`width` has no desktop root difference in [`capture.json`](evidence/trace/capture.json)). At 390 both fill their preview, which leaves 260px on the reference and 308px on RemixCN: the reference's Rhea previews pad their content more, as [Code Block's](code-block.md) do. The shared preview owns that padding.
3. **Placement (same).** With the row 200px from the window's top, opening and closing it by pointer and by keyboard moved neither the trace nor its row nor the page on either site, in every example with a row to open (0px). RemixCN's previews now sit at the top, as the reference's grow with their content (`h-auto`).
4. **Rows (same).** Both sites render the same `data-slot` parts: `trace`, `trace-line`, `trace-icon`, `trace-title`, `trace-description`, and `trace-collapsible` with its trigger and content. A row with detail is a button with `aria-expanded` on both. The focus order is the same in 14 of the 16 examples. In Link, Sources, Chain of Thought and Whole Turn, RemixCN's external links add visually hidden "(opens in a new tab)" text, which changes their names.
5. **Dialog and Sheet (same).** Opening the Dialog row focuses its first link, and the Sheet row its Close button, on both sites, and each names its dialog by the row's title. Escape closes them, and focus returns to the row that opened them, on both sites, in both themes and windows ([closed](evidence/trace/interaction-pairs/dialog-desktop-light-closed-escape.webp)).
6. **Running commands (fixed after review).** A command row RemixCN shows while it runs dropped the reader's choice on every update, so Enter or a click on it did nothing until it finished. Commit `089e0ecf` keeps the choice from the moment it runs: it stays open as its result arrives, and stays closed when the reader closed it, though the demo opens its second command when it finishes. [`test/batch-255.test.e2e.ts`](../../test/batch-255.test.e2e.ts) presses Enter on a running row in Tool Calls and the demo; it failed before the fix.
7. **Focus while a turn plays (Differs: accessibility).** The reference hides Replay and Send message while a turn plays, so focus falls to the page. RemixCN keeps the button in place, disabled with `aria-disabled="true"`, so focus stays on it.
8. **Status words (Differs: accessibility).** RemixCN adds visually hidden "(failed)" or "(in progress)" to a failed or running row's name, so a screen reader hears the state that the color and icon show.
9. **Long titles (Differs: accessibility).** The reference truncates a long trigger title to one line, such as "Ran git diff --stat HEAD~1 -- package.json pnpm-lo…". RemixCN wraps it, as [the component's map](../components/trace.md) records, so the whole command shows, and its icon is one line high, 20px, against the reference's 16px, so it sits on the title's first line.
10. **Look (shared styles, #410).** The reference uses Geist; RemixCN names Inter first, as [R-1228](../../AGENTS.md#accepted-decisions) decided, and loads no font. The page around the reference's previews sets 15px with a 26.25px line height, RemixCN's 16px and 24px; a row's title has the same size on both. A row's text is `rgb(115, 115, 115)` against `rgb(110, 111, 111)`, which keeps RemixCN's contrast fix, and a trigger's radius is Rhea's 10px against Nova's 8px. The reference's focus ring is a 3px shadow, RemixCN's the theme's 2px outline, which forced colors keep. The code blocks inside rows take Code Block's look ([code-block.md](code-block.md)).
11. **Icons (fixed).** RemixCN drew its own icons: a light bulb where the reference's Reasoning shows Lucide's brain, and its own terminal, globe and file icons elsewhere. Since [#1515](#nova-comparison) they're all Lucide's.
12. **Links.** The reference's links go to docs.astro.build, npmjs.com and pnpm.io. RemixCN's name example.com, under the repository's invented-data rule. Whether they should name the real sites is an open question for DB-Remo on [the PR](https://github.com/janhesters/remixcn/pull/310).

## Checks that don't apply

- Reasoning and Tool have no Trace at rest on either site, so the shared capture keeps their rest pair and records the Trace as missing; the batch's script compares them after a send.
- The shared capture opens only top-level rows: a nested row inside a closed one has no box to click.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

The combined update of the shared records. [#1656](batches/1656/README.md#for-the-shared-records) repaired the panel's layout while it closes, the last difference that was open, and has its records ready to copy. Every other one is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.

## After a tap (#1653)

[#1653](batches/1653/README.md) compared these controls with shadcn's live page, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on two builds of 27 December 2026: `77bbf33b8` before and `68cefa951` after. This is the hover look each keeps on a phone's screen once a tap left the pointer on it:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| The sheet's close button | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgb(30, 30, 30)` | **Nothing** |
| A row that opens | Nothing | Text `rgb(10, 10, 10)`; dark: text `rgb(250, 250, 250)` | **Nothing** |
| A linked line | Text `rgb(0, 0, 0)`; dark: text `rgb(250, 250, 250)` | Text `rgb(10, 10, 10)`; dark: text `rgb(250, 250, 250)` | **Nothing** |

The row's reading is of its button. In the pictures, shadcn's label and icon inside it turn dark under a pointer too, as the linked line does. RemixCN's staying gray is [kept](batches/1653/README.md#what-still-differs).

Each tap still does what it did. The mouse's hover and press, the keyboard's focus and Enter read the same before and after. The pictures show each control and state at one scale, shadcn, before and after:

| 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- |
| [picture](evidence/family/1653/pairs/trace-phone-light.webp) | [picture](evidence/family/1653/pairs/trace-phone-dark.webp) | [picture](evidence/family/1653/pairs/trace-desktop-light.webp) | [picture](evidence/family/1653/pairs/trace-desktop-dark.webp) |

The close button's fill while the sheet closes is read too: [light](evidence/family/1653/pairs/trace-closing-light.webp) and [dark](evidence/family/1653/pairs/trace-closing-dark.webp). [How they were taken](batches/1653/README.md#on-the-way-out) says why RemixCN's button isn't in view then.
