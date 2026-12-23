# Kbd

Mixins for the native `<kbd>` elements of single keys and key combinations.

- Source: `registry/ui/kbd.tsx`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/kbd-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`kbd.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/kbd.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/kbd).

## Usage

```tsx
import { kbd } from '#remixcn/ui/kbd.tsx'

<kbd mix={kbd.group()}>
  <kbd mix={kbd()}>Ctrl</kbd>
  <span>+</span>
  <kbd mix={kbd()}>B</kbd>
</kbd>
```

## API

- `kbd()` gives a `<kbd>` for one key its look and `data-slot="kbd"`. Its corners read `--radius-sm`, 6px, and directly in an Input Group's addon take `--radius` less 5px, unless your app sets `--radius-sm`. It passes pointer presses through to the control around it, and inside a Tooltip (`data-slot="tooltip-content"`) takes the tooltip's colors.
- `kbd.group()` gives the outer `<kbd>` of a combination, as HTML marks one up, `data-slot="kbd-group"` and the theme's mono font at the size of the text around it, so a `+` between its keys keeps the sentence's size.

## Composition

- **Symbols.** A `<kbd>` takes no `aria-label`. Show a symbol such as ⌘ `aria-hidden`, with its name in visually hidden text and a `title`, as the `Key` example component does. An arrow icon names its key the same way.
- **What the screen shows.** Put menu items and other output in `<samp>` inside `<kbd>`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Kbd`, `KbdGroup` (both `<kbd>`) | `kbd()` and `kbd.group()` on the `<kbd>` you render (R-1667) | |
| `h-5 min-w-5 px-1 rounded-sm bg-muted text-xs` | Same measures, `min-height` instead of a fixed height | |
| Input Group's addon: `[&>kbd]:rounded-[calc(var(--radius)-5px)]` | Same corner, 5px, in the key's own rule: it reacts to `data-slot="input-group-addon"` on its parent. Keys inside a `kbd.group()` there keep 6px, as upstream's | An app's own `--radius-sm` still reaches these keys |
| `pointer-events-none select-none` | Same | |
| `in-data-[slot=tooltip-content]` colors | Same | |
| — | A border in forced colors | The background drops there |
| Docs: Demo, Group, Button, Tooltip, Input Group, RTL | `KbdDemo`, `KbdCombinations`, `KbdButton`, `KbdTooltip`, `KbdInputGroup`, `KbdRtl`, in that order | Symbol keys carry their names for screen readers, and the search field a label |
| Examples: Arrow Keys, With Icons, With samp | `KbdWithIcons`, `KbdWithSamp` | |

## Accessibility checks

Automated: native `kbd` nesting on the server; key text is 4.5:1 or more in both themes with more contrast; keys keep an outline in forced colors; the page passes axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run, so how each reads symbols is untested. This isn't an accessibility certification.
