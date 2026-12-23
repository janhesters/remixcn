# Native Select

The look of a native select, with its chevron and two sizes, as a mixin on the `<select>` you render.

- Source: `registry/ui/native-select.tsx`, whose mixins delegate to `registry/lib/native-select-mixin.ts`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts` and `registry/lib/aria.ts`.
- Examples: `registry/examples/native-select-example.tsx`. Run them with `bun run field-examples`.
- Upstream: shadcn/ui [`native-select.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/native-select.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/native-select).

## Usage

```tsx
import { nativeSelect } from '#remixcn/ui/native-select.tsx'

<select id="country" name="country" mix={nativeSelect()}>
  <option value="at">Austria</option>
  <option value="ch" mix={nativeSelect.option({ selected: true })}>
    Switzerland
  </option>
</select>
```

## API

### `nativeSelect(options?)`

Returns the mixins for your `<select>`: the look's rule, then `data-slot="native-select"`, unless you set your own, and `data-size`, and boolean `aria-*` props written as `"true"` or `"false"`, so `aria-invalid={true}` reads as invalid in the server HTML too. Every native attribute stays yours: `id`, `name`, `value`, `multiple`, `required`, `disabled`, `autocomplete`, `form` and the native `size`. The browser draws the list, so it works with the keyboard, on touch screens and before any script runs.

Remix orders each `css()` rule by where the page first renders it. A rule made for your select and mixed in after `nativeSelect()` first renders after the look's, so it wins, but a rule that another element rendered first loses, whatever its place in `mix`. To change the look for sure, use the style attribute, a rule in `@layer app`, or a token such as `--input`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'default'` | `'default'` | 1.75rem or 2rem tall at least, written as `data-size`. Larger text makes it grow |

### `nativeSelect.option(options?)`

Marks the `<option>` a form starts on. The server writes `selected`, so the browser shows, submits and resets to it without a script, on every Remix 3 release. In the browser it changes only the option's reset default, `defaultSelected`, and only when that differs: hydration keeps a choice made before the script ran, and a later render that starts on another option, such as a refused form's values, moves the reset default there.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `selected` | `boolean` | `false` | Whether the form starts on this option |

`<option>` and `<optgroup>` stay plain elements. The select's rule gives them the system colors `Canvas` and `CanvasText`, so the browser's list stays readable in either scheme.

## Composition

- **Values.** Mark the option a form starts on with `nativeSelect.option({ selected: true })`, as the examples do, also in a `multiple` select. `value` on the select makes it controlled: once the script runs, Remix shows the owner's value and puts it back after every change you don't render. Leave out the select's `defaultValue` and an option's plain `selected`: Remix writes a select's `value` or `defaultValue` into the server HTML only from Remix 3.3, either one wins over an option's `selected`, Remix reads `defaultValue` once, so a later change doesn't move the reset default, and on Remix 3.2 a plain `selected` takes back a choice made before hydration.
- **Width.** The select is as wide as its longest option, and never wider than its container. It fills a stacked Field, and your `css()` or an app class sizes it anywhere else.
- **Errors.** Set `aria-invalid` and name the error in `aria-describedby`. A disabled select dims.
- **Groups.** A disabled `<optgroup>` disables its options natively.
- **Multiple.** `multiple`, or a native `size` above 1, shows a list box. The chevron hides, since there is no menu to open.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Wrapper `div` with `className`, `<select>` with the other props | `nativeSelect()` on your `<select>`; no wrapper | Your `class`, `style` and mixins go to the select |
| `size: 'sm' \| 'default'`, `data-size` | `nativeSelect({ size })`, `data-size` on the select | The native `size` attribute stays yours |
| `IconPlaceholder` with an icon library's chevron | Lucide's `chevron-down` as two gradient strokes on the select's background, in `--muted-foreground` | A `<select>` draws no `::after` in Chromium or Firefox, so `indicator()` can't draw it. The strokes sit at the line's end in either direction, and forced colors, which drop gradients, show the browser's own arrow |
| `appearance-none`, `py-1 pr-8 pl-2.5`, `h-8`, small `h-7 py-0.5`, `transition-colors`, `dark:bg-input/30`, `dark:hover:bg-input/50` | Same tokens, with minimum heights | shadcn's Nova style: 32px, or 28px small, without a shadow. Larger text grows it, where a fixed height would cut it off |
| `has-[select:disabled]:opacity-50` | `disabledState` on the select | Replaces the browser's own disabled dimming |
| `focus-visible:ring`, `aria-invalid:border-destructive aria-invalid:ring-3` | The theme's outline, `invalidState` | |
| `NativeSelectOption`, `NativeSelectOptGroup` with `bg-[Canvas] text-[CanvasText]` | Plain `<option>` and `<optgroup>` | The select's rule colors them |
| React's `defaultValue` on `<select>` | `nativeSelect.option({ selected })` on the starting option | Reaches the server HTML on every Remix 3 release, keeps a choice made before hydration, and follows later renders |
| React's `value` on `<select>` | Remix's `value` on `<select>` | Controlled from the moment the script runs |
| Docs: Basic, Groups, Disabled, Invalid, RTL | `NativeSelectBasic`, `NativeSelectWithGroups`, `NativeSelectDisabled`, `NativeSelectInvalid`, `NativeSelectRtl` | In the docs' order, with their data (#249); the RTL example's `language` picks Arabic, Hebrew or English |
| Examples: Sizes, With Field | `NativeSelectSizes`, `NativeSelectWithField` | From shadcn's example file |
| — | `NativeSelectControlled` | A controlled value that the text follows |

## Accessibility checks

Automated: the selected option in the server HTML for starting options, controlled and multiple values; reset, also to a starting option a later render moved; a choice made before hydration stays; a controlled value returns when the owner declines a change; form association; a disabled group's options; the chevron's place in both directions from its pixels; a focus ring, border and the browser's arrow in forced colors; and axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run. This isn't an accessibility certification.
