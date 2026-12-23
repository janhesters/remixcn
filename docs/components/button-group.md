# Button Group

Joins related buttons, inputs and text into one control, in a row or a column.

- Source: `registry/ui/button-group.tsx`, which passes on the mixins of `registry/lib/button-group-mixins.ts`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/button-group-example.tsx`. Run them with `bun run button-examples`.
- Upstream: shadcn/ui [`button-group.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/button-group.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/button-group).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { buttonGroup } from '#remixcn/ui/button-group.tsx'

<div aria-label="Text style" mix={buttonGroup({ orientation: 'vertical' })}>
  <button mix={button({ variant: 'secondary' })}>Bold</button>
  <hr mix={buttonGroup.separator({ orientation: 'horizontal' })} />
  <button mix={button({ variant: 'secondary' })}>Italic</button>
</div>
```

You render each element, and the mixins give it its look and the attributes the parts join on. Use Button Group for buttons that act. Use Toggle Group for buttons that switch a state.

## API

### `buttonGroup(options?)`

Makes the element you render a group. `orientation` is `'horizontal'`, the default, or `'vertical'`. It adds `data-slot="button-group"` and `data-orientation`, and on a `<div>` or `<span>` defaults to `role="group"`; another element, such as a `<nav>` of page links, keeps its own role. The label is yours: name it with `aria-label` or `aria-labelledby`. It adds no tab stop and no form: Tab moves from part to part, and each part keeps its own form owner. A row wraps when it can't fit, so a narrow screen or large text never scrolls sideways. Groups inside a group sit apart.

### `buttonGroup.separator(options?)`

Makes an `<hr>` a separator between two parts, with `role="separator"`, `aria-orientation` and `data-slot="button-group-separator"`. `orientation` is `'vertical'` by default, to divide a row; use `'horizontal'` in a column. It draws a border, so it stays visible in forced colors.

### `buttonGroup.text()`

Gives an element the group text look and `data-slot="button-group-text"`, such as a `<div>` with a unit or a count, an `<output>`, or a native `<label for="amount">` that keeps naming its field.

### `buttonGroupItem`, in `styles.ts`

The style object that joins a control to its neighbors. Merge it into a control's own `css()`. `button()`, `input()` and the group text already do.

Each mixin returns its look's rule first, so a `css()` made for your element and mixed in after it wins.

## Composition

```text
<div mix={buttonGroup()}>
├── <button mix={button()}>, or <input mix={input()}>
├── <hr mix={buttonGroup.separator()}>
├── <div mix={buttonGroup.text()}>, or <label mix={buttonGroup.text()}>
└── <div mix={buttonGroup()}>, nested
```

- **Joining.** Only parts with a `data-slot` attribute count as neighbors. So a hidden input, which has none, submits its value without breaking the joins.
- **Separators.** Outline buttons have their own borders. Add a separator between secondary or ghost buttons, as in a split button.
- **Links.** A `<nav mix={buttonGroup()}>` with `button()` links joins them, keeps its landmark and keeps them native links.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `ButtonGroup` | `buttonGroup()` on your element | Same role on a `<div>`, data attributes and default orientation. The wrapper is gone (R-1667) |
| `buttonGroupVariants` (cva) | `buttonGroup()` | Also sets the data attributes the parts join on |
| `ButtonGroupText` with `render` | `buttonGroup.text()` on your element | A mixin on the native element replaces Base UI's `useRender` |
| `ButtonGroupSeparator` on shadcn's `Separator` | `buttonGroup.separator()` on an `<hr>` | Base UI's Separator renders the same `role` and `aria-orientation`. So Button Group doesn't wait for the Separator entry, and the catalog no longer lists it as a dependency |
| `bg-input` separator line | A border in `--input` | A background disappears in forced colors |
| The group styles its children: `*:data-slot:rounded-r-none`, `[&>[data-slot]~[data-slot]]:rounded-l-none border-l-0`, the last-child corners | `buttonGroupItem`, merged into each part's own rule | Remix orders `css()` rules by first render, so a parent rule could lose to its child's. A popup's content, the hidden anchor a portaled one leaves and a running select's native twin aren't parts, so the trigger before them keeps its end corners. Logical corners and borders mirror in right-to-left text |
| `*:focus-visible:relative *:focus-visible:z-10` | Same, in `buttonGroupItem` | |
| `[&>input]:flex-1` | `flex: 1 1 auto` with `min-width: 0`, in `buttonGroupItem` | Grows from the input's own width, so a group never squeezes it to nothing |
| `has-[>[data-slot=button-group]]:gap-2` | Same | |
| `[&>[data-slot=select-trigger]]:w-fit`, the hidden-select corner rule | Left to Select | Select's trigger sets its own width. A hidden select has no `data-slot`, so it already doesn't count as a neighbor |
| No wrapping | Rows wrap when they can't fit | For 320px reflow. A wrapped row keeps its corners as one row |
| Examples: Basic, With Input, With Text, With Icons, Nested, Pagination, Pagination Split, Navigation, Text Alignment, Vertical, Vertical Nested, Orientation, Size, Separator, Split | `ButtonGroupBasic`, `ButtonGroupWithInput`, `ButtonGroupWithText`, `ButtonGroupWithIcons`, `ButtonGroupNested`, `ButtonGroupPagination`, `ButtonGroupLabelled`, `ButtonGroupVertical`, `ButtonGroupSizes`, `ButtonGroupSplit` | Pagination uses native links. Nested and Pagination cover Pagination Split and Navigation, which nest groups of arrow buttons. Labelled replaces Text Alignment, whose buttons would be toggles |
| Example: With Like | `ButtonGroupWithCount` | The count is group text, not a span that looks like a button |
| Examples: With Dropdown, With Select, With Select and Input, With Input Group, With Fields, Popover | `ButtonGroupDropdown`, `ButtonGroupSelect`, `ButtonGroupInputGroup`, `ButtonGroupPopover` | They use RemixCN's Dropdown Menu, Select, Input Group, Field and Popover |
| Docs: the demo, RTL | `ButtonGroupDemo`, `ButtonGroupRtl` | A message toolbar whose last button opens a menu, in English and in Arabic |
| — | `ButtonGroupStepper` | A client entry with its own state, a hidden input, and buttons that keep focus at their limits |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The group has no tab stop; Tab moves Archive, Report, Snooze.
- Each part keeps its form owner, also with a `form` attribute; a grouped input and hidden inputs submit with their form.
- Two steppers keep their own state; a button at its limit keeps focus.
- Rows and columns join with one shared border and round outer corners; text, inputs and separators join as parts; nested groups sit apart; joins mirror in right-to-left text.
- A focused part draws its ring above its neighbors; the separator stays visible in forced colors.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Screen readers weren't tested, such as how each reads a named group.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox.
- A wrapped row keeps the corners of one row, so its parts look less joined. Nothing is cut off.
- This isn't an accessibility certification.
