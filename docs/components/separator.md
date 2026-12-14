# Separator

A horizontal or vertical line, with the separator role and its orientation.

- Source: `registry/ui/separator.tsx`, which exposes `registry/lib/separator-mixins.ts`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/separator-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`separator.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/separator.tsx), its [docs](https://ui.shadcn.com/docs/components/base/separator), and [Base UI Separator](https://base-ui.com/react/components/separator.md).

## Usage

```tsx
import { separator } from '#remixcn/ui/separator.tsx'

<hr mix={separator()} />
<div mix={separator({ orientation: 'vertical' })} />
<div mix={separator({ decorative: true })} />
```

## API

### `separator(options?)`

Mixins for the element you render, an `<hr>` or a `<div>`:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | A line across, or a line down that stretches to the row's height |
| `decorative` | `boolean` | `false` | Renders `aria-hidden="true"` and no role, for a line that only draws |

It renders `data-slot="separator"`, unless your element names its own slot, and `data-orientation`. An `<hr>` is a separator already, so it keeps its own role and gets `aria-orientation` only when it's vertical. Any other element gets `role="separator"` and `aria-orientation`, as Base UI does. A `role` you write replaces the separator role, as in Base UI; a role other than `separator`, such as `none`, renders no `aria-orientation`, which ARIA allows only on a separator. Every attribute and mixin of yours stays; a `css()` mixed in after it wins.

## Composition

- Separators follow Base UI and upstream's examples and blocks: each line between sections or entries is a separator with its orientation, and the blocks' header lines are too. Write `role="none"` or pass `decorative: true` for a line that only draws, as the site's own header does.
- A list or a description list may hold only its items, so put separators between lists, not in them, or use Item's `item.separator()`, which is hidden from assistive technology.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Base UI `Separator`, a component | `separator()`, a mixin on the element you render | An `<hr>` keeps its own separator role |
| Base UI: `role="separator"`, `aria-orientation` | Same | |
| Base UI: a `role` prop replaces `separator` | Same | A role other than `separator` renders no `aria-orientation` |
| — | `decorative` | Not in Base UI; shadcn's Radix version had it. Renders `aria-hidden="true"` without a role |
| `bg-border` with `h-px` or `w-px` | A 1px border in `--border` | Stays visible in forced colors |
| `data-horizontal`, `data-vertical` | `data-orientation` | |
| Docs: the demo, then Vertical, Menu, List, RTL | `SeparatorDemo`, `SeparatorVertical`, `SeparatorMenu`, `SeparatorList`, `SeparatorRtl`, in that order, then `SeparatorHorizontal`, `SeparatorVerticalMenu` and `SeparatorInList` | Each row of List is a description list of its own, as upstream's are |

## Accessibility checks

Automated: roles and orientations on the server, on a `<div>` and an `<hr>`, also as options change in the browser, the line stays visible in forced colors, and the page passes axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run. This isn't an accessibility certification.
