# Resizable

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the line is a border (row 10), and labels stay whole on a phone (row 108).

**Its own batch.** Since [#1513](#nova-comparison), a press reaches at least as far beside a line as on shadcn's page, two lines that cross move together, and the four shared examples have shadcn's heights and unbroken labels. The row stayed Pending then for the differences other issues own, such as the focus outline.

The first comparison is in [the batch's page](rows/245-carousel-resizable-scroll-area.md#resizable).

## Nova comparison

[#1513](https://github.com/janhesters/remixcn/issues/1513) compared Resizable with shadcn's page before and after its fix ([PR #1561](https://github.com/janhesters/remixcn/pull/1561)).

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T11:46:26.243Z` |
| Reference | https://ui.shadcn.com/docs/components/base/resizable, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `3e8edf63f`, before, and `6bfbf8b84`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1513/`](batches/1513/README.md) |

[`summary.md`](evidence/resizable/1513/summary.md) lists every value, and [`resizable.json`](evidence/resizable/1513/resizable.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The four examples | [picture](evidence/resizable/1513/pairs/rest-desktop-light.webp) | [picture](evidence/resizable/1513/pairs/rest-desktop-dark.webp) | [picture](evidence/resizable/1513/pairs/rest-mobile-light.webp) | [picture](evidence/resizable/1513/pairs/rest-mobile-dark.webp) |
| With the keyboard's focus on each line of the lead, and on Handle's | [picture](evidence/resizable/1513/pairs/focused-desktop-light.webp) | [picture](evidence/resizable/1513/pairs/focused-desktop-dark.webp) | [picture](evidence/resizable/1513/pairs/focused-mobile-light.webp) | [picture](evidence/resizable/1513/pairs/focused-mobile-dark.webp) |
| The lead's line and grip, enlarged | [picture](evidence/resizable/1513/pairs/closeup-desktop-light.webp) | [picture](evidence/resizable/1513/pairs/closeup-desktop-dark.webp) | [picture](evidence/resizable/1513/pairs/closeup-mobile-light.webp) | [picture](evidence/resizable/1513/pairs/closeup-mobile-dark.webp) |

### What changed

Sizes are at 1280 wide. The heights are the same at 390 wide, and every value but the colors is the same in both themes.

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 155 | A mouse press moves the line from | 5px on each side | 4px on each side | 6px before it, 5px after it |
| 155 | The same with a panel closed, so the line is at the group's edge | 5px on each side, also outside the group | 4px into the group | 10px into the group, 11px at the end |
| 155 | A mouse drag from where the lead's lines cross | Moves both lines from the inner line's end | Moves one | Moves both |
| 155 | Cursor over a line, and where two cross | `ew-resize` or `ns-resize`, `move` | `col-resize` or `row-resize`, one line's | As Nova's |
| 155 | Cursor once dragged past a bound | The way back: `w-resize` or `e-resize` | `col-resize` | As Nova's |
| 23 | Line under the pointer or while dragged | Keeps its color | Turns to the text's color | Keeps its color |
| 23 | Lead: grip beside its 1px line | 2px and 1px | 1px and 2px | 2px and 1px |
| 23 | Lead: group | 384×240px | 384×202px | 384×240px |
| 23 | Vertical, Handle, RTL: group | 384×208px | 384×200px, RTL 384×202px | 384×208px |
| 23 | Vertical: panels | 51.25px and 153.75px tall | 49.25px and 147.75px | 51.25px and 153.75px |
| 108 | Handle: the Sidebar label, 1280 and 390 wide | One line | Two lines, broken inside the word | One line |

### What stayed the same

| Row | Part | Nova | Before and after |
| --- | --- | --- | --- |
| 155 | A finger moves the line from | 10px on each side | At least 20px on each side |
| 23 | Line | 1px, `rgb(229, 229, 229)`, dark `rgb(34, 35, 35)` | The same |
| 23 | Grip | 4 by 24px, in the line's color | The same |
| 23 | Group's border and corners | 1px, 10px | The same |
| 23 | Arrow keys, Home and End on each line | 5% a key, 0% and 100% | The same |
| 23 | Double click | Back to the default size | The same |

### Pointer, keyboard and touch

- **Method.** The script drags from every whole pixel beside a line, with real mouse coordinates and, on the phone, real touch input, and reads whether the panel's share changed.
- **Touch.** RemixCN's handle covers 12px to each side of the line. Chromium also counts a finger that lands a few pixels beside an element, so the drags worked over the whole 20px tested. shadcn's library measures 10px from the finger itself.
- **No overlap.** The area takes nothing from the Collapsible example's links, which end 12px from the line: 0 of their pixels at either size. It stays inside the group, so it never covers a control beside it.
- **At the group's edge.** The group clips what's outside it. shadcn's library measures from the window, so half its area lies outside the group, over whatever is there. RemixCN puts the whole width inside instead, so a closed panel is as easy to grab and a neighbor keeps its presses.
- **Where lines cross.** shadcn's lead moves both lines from 4px beside the outer one, and only the outer one from its middle. RemixCN moves both from there too. With the mouse, 4px to the other side moves only the outer one on both sites.
- **Closed second panel, with a finger.** shadcn's page lost every other drag, since the browser took the finger for a scroll. RemixCN's moved every time.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Focus shows as a 2px outline, against a 1px ring | Forced colors keep outlines (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The line and the grip are borders, against filled boxes. They paint the same | Forced colors keep borders (row 10) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| More contrast draws the line in `--input` | Only for readers who ask for it (row 3) | [#1481](https://github.com/janhesters/remixcn/issues/1481) |
| Labels are 16px, against 15px at 1280 and 18.9px at 390 | shadcn's docs page sets its own text size and font (row 9) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| A label breaks once its panel is narrower than the word, against a clipped one | At 320px with text at 200%, the word stays readable (row 108) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| At 390px, a group is 308px wide, against 260px | The docs pad their previews differently | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

### The recorded catalog comparison

[The comparison of 23 December](style-differences.md) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) gives each difference an ID. These are Resizable's Fix rows. [The Keep rows](style-differences-keep.md) stay as they are.

| ID | Measured difference | Disposition |
| --- | --- | --- |
| `resizable-cb6ce`, `resizable-f69e1` | Lead: Two and Three are 49.75px and 149.25px tall, against 59.25px and 177.75px | Fixed here |
| `resizable-0c659`, `resizable-dc66a`, `resizable-8e672`, `resizable-dd2d5` | Vertical and Handle are 200px tall, against 208px, with their panels | Fixed here |
| `resizable-b7131`, `resizable-4205a`, `resizable-66f5b`, `resizable-4d302` | RTL is 202px tall, against 208px, with its panels | Fixed here |
| `resizable-fe3c4`, `resizable-fec69`, `resizable-7fd19`, `resizable-cae24` | The line is a 1px border, against a 1px box with a fill | Kept: it paints the same 1px in the same color, and forced colors keep it. The Keep rows `resizable-09e1a` and `resizable-c97f3` have the same cause |
| `resizable-bd69f` | A horizontal line's computed height is 0px, against 1px | Kept: the same border again. The painted line is 1px on both |
| `resizable-1e520`, `resizable-c68a2` | The line height is 24px, against 26.25px, and 33.075px on a phone | Kept: it's shadcn's docs text, 1.75 times 15px and 18.9px, which its groups inherit. The component sets none. Each label is one line, and its middle is at the same height on both, to 0.01px |

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
