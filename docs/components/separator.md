# Separator

A horizontal or vertical line, with the separator role and its orientation.

- Source: `registry/ui/separator.tsx`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/separator-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`separator.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/separator.tsx), its [docs](https://ui.shadcn.com/docs/components/base/separator), and [Base UI Separator](https://base-ui.com/react/components/separator.md).

## Usage

```tsx
import { Separator } from '#remixcn/ui/separator.tsx'

<Separator />
<Separator orientation="vertical" />
<Separator role="none" />
```

## API

### `Separator`

A `<div>` that takes every native `<div>` prop, `mix`, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | A line across, or a line down that stretches to the row's height |
| `decorative` | `boolean` | `false` | Renders `role="none"`, the same as passing that role. Kept for blocks and examples copied from an earlier RemixCN |

It renders `role="separator"` and `aria-orientation`, as Base UI does, and always `data-slot="separator"` and `data-orientation`. A `role` you pass replaces the separator role, as in Base UI; a role other than `separator`, such as `none`, renders no `aria-orientation`, which ARIA allows only on a separator.

## Composition

- Separators follow Base UI and upstream's examples and blocks: each line between sections or entries is a separator with its orientation, and the blocks' header lines are too. Pass `role="none"` for a line that only draws, as the site's own header does.
- A list or a description list may hold only its items, so put separators between lists, not in them, or use Item's `ItemSeparator`, which renders `role="none"`.
- **Earlier copies:** blocks and examples copied before #909 pass `decorative`, which still renders `role="none"`, so they keep type-checking and rendering as they did. Drop it to match upstream, or write `role="none"` to keep the line hidden.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Base UI `Separator`: `role="separator"`, `aria-orientation` | Same | |
| Base UI: a `role` prop replaces `separator` | Same | A role other than `separator` renders no `aria-orientation` |
| — | `decorative` | Not in Base UI; shadcn's Radix version had it. Kept for earlier copies; renders `role="none"`, and no RemixCN example or block passes it |
| `bg-border` with `h-px` or `w-px` | A 1px border in `--border` | Stays visible in forced colors |
| `data-horizontal`, `data-vertical` | `data-orientation` | |
| Docs: the demo, then Vertical, Menu, List, RTL | `SeparatorDemo`, `SeparatorVertical`, `SeparatorMenu`, `SeparatorList`, `SeparatorRtl`, in that order, then `SeparatorHorizontal`, `SeparatorVerticalMenu` and `SeparatorInList` | Each row of List is a description list of its own, as upstream's are |

## Accessibility checks

Automated: roles and orientations on the server, the line stays visible in forced colors, and the page passes axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run. This isn't an accessibility certification.
