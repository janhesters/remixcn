# Progress

Shows how far a task has come, as a bar on an element you render. It is determinate with a value, and indeterminate without one.

- Source: `registry/ui/progress.tsx`, which delegates to `registry/lib/progress-mixin.ts`. Needs `registry/lib/theme.css` and `registry/lib/styles.ts`.
- Examples: `registry/examples/progress-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`progress.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/progress.tsx), its [docs](https://ui.shadcn.com/docs/components/base/progress), and [Base UI Progress](https://base-ui.com/react/components/progress.md).

## Usage

```tsx
import { progress } from '#remixcn/ui/progress.tsx'

<div aria-label="Upload" mix={progress({ value: 40 })}>
  <div mix={progress.indicator()} />
</div>
<div aria-label="Preparing the export" mix={progress({ value: null })}>
  <div mix={progress.indicator()} />
</div>
```

## API

### `progress(options)`

Makes the element you render, usually a `<div>`, the bar and its track. Options:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number \| null` | | The current value. `null`, or a value that isn't finite, makes the bar indeterminate |
| `min`, `max` | `number` | `0`, `100` | The range |
| `format` | `Intl.NumberFormatOptions` | | Formats the value for `aria-valuetext`. Without it, the value reads as a percentage of the range |
| `locale` | `Intl.LocalesArgument` | The runtime's | The formatting locale |

It renders `role="progressbar"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow` (clamped to the range, and left out while indeterminate) and `aria-valuetext` (the formatted value, or "indeterminate progress"). An `aria-valuetext` you write, such as "Step 3 of 4", stays. It sets one of `data-indeterminate`, `data-progressing` or `data-complete`, `data-slot="progress"` unless you set your own, and `--progress-value`, the value's share of the range, such as `40%`, before your own `style`.

### `progress.indicator()`

The fill, on the bar's one child. Its width is the bar's `--progress-value`, from the inline start, so it fills from the right in right-to-left text. It reads the bar's `data-indeterminate`, so it slides while the bar has no value.

The status attributes stay on the bar, the one element the mixins share. To style the fill by status, select it under its bar, such as `[data-complete] > [data-slot="progress-indicator"]`, which matches the server's HTML too.

### Label and value

The name is yours: `aria-label` on the bar, or `aria-labelledby` pointing at a visible label. A value you show is plain text beside the bar; hide it with `aria-hidden="true"`, since the bar's `aria-valuetext` says the same. The With Label example lays them out as shadcn's parts do: the label at the start, the value at the end, and the bar below them.

## Behavior

- The fill animates its width with the motion tokens, so it jumps for reduced motion.
- Without a value, a short bar slides along the track. For reduced motion, it stays still as a full, faint bar.
- In forced colors, the track draws a border and the fill takes `Highlight`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Base UI `Progress.Root`: value, min, max, format, locale, `aria-valuetext` | `progress()` | Same clamping, status and formatting rules. `getAriaValueText` becomes the `aria-valuetext` you write on the element |
| `Track` | `progress()` | The bar is its own track |
| `Indicator` | `progress.indicator()` | Reads the bar's status and share from CSS, not a context |
| `Label`, `Value` | Your own text | Name the bar with `aria-labelledby`; hide a shown value with `aria-hidden="true"` |
| Base UI's hidden "x" for NVDA | Not ported | |
| `data-indeterminate`, `data-progressing`, `data-complete` on every part | On the bar | The indicator reads them from its own rule, and a fill style selects it under the bar. A mixin can't change its host's children, so the bar can't stamp its indicator, and the label and value are your own text |
| shadcn's Nova track `h-1 rounded-full bg-muted`, fill `bg-primary transition-all` | Same, with `transition()` | The docs' Base UI previews use the Nova style |
| No indeterminate style | A sliding bar, still for reduced motion | |
| Docs: the demo, Label, Controlled, RTL; examples: Progress Bar, With Label, File Upload List | `ProgressDemo`, `ProgressWithLabel`, `ProgressControlled`, `ProgressRtl`, in the docs' order, then `ProgressValues` and `ProgressFileList` | The bars without a visible label are named with `aria-label`. `ProgressRtl` shows Arabic digits. `ProgressDemo` and `ProgressControlled` are client entries, which run in the browser: the demo's timer moves its bar, and the slider sets the other. The other examples render on the server only, and their bars don't change |
| — | `ProgressIndeterminate`, `ProgressFormatted` | |

## Accessibility checks

Automated: role, range, value and text on the server at 0, in between, at and beyond both ends, in any range; indeterminate without a finite value; formats and a written `aria-valuetext`; a style string or object keeps `--progress-value`; in the browser, from the server's HTML, a changing value moves through progressing, complete and indeterminate and back, the fill follows the value and starts at the inline start, and the mixin's attributes go with it; a range input sets it from the keyboard and a pointer; the fill stays visible in forced colors; animations stop for reduced motion; axe-core on the examples. Screen readers weren't run. This isn't an accessibility certification.
