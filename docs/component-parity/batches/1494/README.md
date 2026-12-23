# Batch #1494: Select

[#1494](https://github.com/janhesters/remixcn/issues/1494) settles rows 24 and 70 of the [earlier decisions](../../prior-decisions.md#decisions) for Select, its size and its focus while the list is open, and every difference the [style comparison](../../style-differences.md) and [the colors](../../colors.md) gave this issue. [`select.md`](../../select.md#nova-measures-1494) has the results, and [`evidence/select/1494/`](../../evidence/select/1494/) the measurements and pictures.

[`select.ts`](select.ts) opens the pages on shadcn's site and on two RemixCN builds, before and after. Its four parts run on their own:

- **`looks`** reads and pictures the trigger, list, labels, options and separators at 1280×800 with a mouse and 390×844 with touch, in light and dark: at rest, under the pointer, with keyboard focus, open and chosen. It clicks or taps just inside each edge of the trigger and of an option, and reads the build after again with more contrast, in forced colors and with reduced motion.
- **`keys`** presses the same keys on each site and reads what the accessibility tree says has focus, which option is active and what's chosen. It also moves the mouse out of the list and presses a key.
- **`rings`** reads the trigger's focus ring after each way to open and close the list, in Chromium and Firefox.
- **`pages`** measures the selects on the Button Group, Combobox, Field, Input, Label and Message Scroller pages.

## Proposals for the shared records

This batch leaves the shared parity records as they are on main. [#1547](https://github.com/janhesters/remixcn/issues/1547) owns those files and applies these proposals once the batch has landed. Until then they still describe Select from before [#1494](https://github.com/janhesters/remixcn/issues/1494).

Checklist rows, each with the text to add to its `summary`, and the links to add to its `evidence` and `fix`:

| Record | Result | Add to the summary | Add to the evidence | Add to the fix |
| --- | --- | --- | --- | --- |
| `rows/249.json`, `select` | stays `pending` | #1494 matched the trigger's, options' and labels' sizes, the shadow, the focus ring's moments and the highlight once the mouse leaves. What's left is the shared ring, colors and font, which #1477 records. | [`select.md#nova-measures-1494`](../../select.md#nova-measures-1494), [`evidence/select/1494/looks.md`](../../evidence/select/1494/looks.md), [`evidence/select/1494/keys.md`](../../evidence/select/1494/keys.md), [`evidence/select/1494/rings.md`](../../evidence/select/1494/rings.md) | [pull/1559](https://github.com/janhesters/remixcn/pull/1559) |
| `rows/249.json`, `combobox` | stays `pending` | #1494 gave the options shadcn's 28px and padding, through the look they share with Select. | [`evidence/select/1494/pages.md`](../../evidence/select/1494/pages.md) | [pull/1559](https://github.com/janhesters/remixcn/pull/1559) |
| `rows/242.json`, `button-group`; `rows/247.json`, `field` and `label`; `rows/253.json`, `input`; `rows/254.json`, `message-scroller` | stays `pending` | #1494 gave the page's Select shadcn's 32px trigger without a shadow and Nova's 28px options. | [`evidence/select/1494/pages.md`](../../evidence/select/1494/pages.md) | [pull/1559](https://github.com/janhesters/remixcn/pull/1559) |

Findings:

| Finding | Components | Proposed disposition | Evidence | Outstanding owner |
| --- | --- | --- | --- | --- |
| Row 24, Select's size and items | button-group, combobox, field, input, label, message-scroller, select | Fixed, as [`resolved/1494.json`](../../resolved/1494.json) says. `outstanding.json` needs no edit | [Select](../../select.md#nova-measures-1494) | None |
| Row 70, Select's focus while open | the same | Keep, as [`resolved/1494.json`](../../resolved/1494.json) says: the browser tells a screen reader the same option, and the control's name too | [Keys](../../evidence/select/1494/keys.md) | None |
| Row 15, the cursor | select | None left: default, and `not-allowed` while disabled, as shadcn's | [Looks](../../evidence/select/1494/looks.md) | None |
| Row 16, the fill of a disabled field | select | Doesn't apply: shadcn's disabled select has no muted fill either | [Looks](../../evidence/select/1494/looks.md) | None |
| Row 23, Vega's measures | select | None left | [Select](../../select.md#nova-measures-1494) | [#1477](https://github.com/janhesters/remixcn/issues/1477) settles the row for every component |
| `select-f1815`, `a8efc`, `81fda`, `317da`, `5a215`, `1ac83`, `447bc`, `911f8`, `0c4b0`, `8920a`, `9eb62` | select | Fixed. `317da`'s remaining 2px are the list's border, which forced colors keep | [Select](../../select.md#nova-measures-1494) | None |
| `select-dfa97`, `ce17e`, `f8cfa` | select | Keep: the same look | [Select](../../select.md#nova-measures-1494) | None |
| `select-c8a1e`, `fcaae`, `8b6fb` | select | Move to Switch, whose control they measure | [Select](../../select.md#nova-measures-1494) | [#1500](https://github.com/janhesters/remixcn/issues/1500) |
| [`colors.md`](../../colors.md), the shadow, the focus border while open, and the highlight once the pointer leaves | select | Fixed | [Looks](../../evidence/select/1494/looks.md), [keys](../../evidence/select/1494/keys.md) | None |
| [`colors.md`](../../colors.md), the highlighted option's dark fill and the list's edge | select | Keep, for the reasons that page gives | The same | None |
| New: an option with two lines, in Combobox's Custom Items, is 45.25px against 47.25px | combobox | Still different: its lines' height | [Pages](../../evidence/select/1494/pages.md) | [#1496](https://github.com/janhesters/remixcn/issues/1496) |
| New: Message Scroller's Select has 28px options against 32px | message-scroller | Still different: shadcn shows that page in its Rhea style | [Pages](../../evidence/select/1494/pages.md) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

Notes for pages of other components:

| Page | Proposed text |
| --- | --- |
| [`popups.md`](../../popups.md), the row about the list's size and focus | #1494 matched the list's size. Focus stays on the trigger, kept with its reason |
| [`button-group.md`](../../button-group.md), Fields in a group | #1494 gave Select 32px without a shadow, so the Select example's input is 32px too |
| [`input.md`](../../input.md), an input beside a Select | Fixed for Select by #1494. Native Select stays with #1495 |
| `docs/block-parity/dashboard-01.md` | #1494 gave the selects shadcn's 28px small size, and hides the trigger's ring while an option is highlighted |

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both. Each part takes about a minute, and two can run side by side:

```sh
PORT=4894 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4895 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1494/select.ts --part looks --before http://localhost:4894 --after http://localhost:4895 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

Then the same with `--part keys`, `--part rings` and `--part pages`. It reaches ui.shadcn.com, so no check lane runs it.
