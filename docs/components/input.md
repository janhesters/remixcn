# Input

The look of a native input for text, email, numbers, dates, times, files and colors, as a mixin on the `<input>` you render.

- Source: `registry/ui/input.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts` and `registry/lib/aria.ts`.
- Examples: `registry/examples/input-example.tsx`. Run them with `bun run field-examples`.
- Upstream: shadcn/ui [`input.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/input.tsx), its [docs](https://ui.shadcn.com/docs/components/base/input), and [Base UI Input](https://base-ui.com/react/components/input).

## Usage

```tsx
import { input } from '#remixcn/ui/input.tsx'

<input id="email" name="email" type="email" autocomplete="email" required mix={input()} />
```

## API

### `input()`

Takes no options and returns the mixins for your `<input>`: the look's rule first, so a `css()` you mix in after it wins, then `data-slot="input"`, unless you set your own, and boolean `aria-*` props written as `"true"` or `"false"`, so `aria-invalid={true}` reads as invalid in the server HTML too. Every native attribute stays yours, so the browser validates, autofills, suggests, submits and resets the input, also before any script runs. It suits the text-like types, `InputType`; checkboxes, radios, ranges and buttons have their own entries, and a hidden input needs no styles.

## Composition

- **Labels.** Give it an id and a `<label for>` with `field.label()`, or an `aria-label` when no visible text names it.
- **Starting values.** Use `defaultValue` in server-rendered forms. It is the value a form reset returns to, and hydration keeps what the user typed, or the browser filled in, before it. `value` makes the input controlled: Remix puts it back on every change you don't render.
- **Errors.** Set `aria-invalid` and name the error in `aria-describedby`. See [Field](./field.md).
- **Groups.** In a Button Group, an input joins its neighbors and grows; in a Field, it fills a stacked field and takes the room a row leaves.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Base UI `Input` around `<input>` | `input()` on your `<input>` | Base UI adds field state hooks; Field leaves that state to the caller. Remix UI has an `input()` mixin of the same name; RemixCN writes its own, with the look |
| Nova's `h-8`, `px-2.5`, `py-1`, `border-input`, `rounded-lg`, `dark:bg-input/30` | A minimum height of 2rem, and block padding only for a file and a color (#1491) | 32px for every type, as shadcn's fixed height, and it grows with larger text, which a fixed height cuts. The browser centers the text, so it sits where shadcn's 4px padding puts it |
| `text-base md:text-sm` | Same, from 48rem | 16px text keeps phones from zooming in on focus |
| `focus-visible:border-ring` with a 3px `ring-ring/50` | Border in `--ring` and the theme's 2px outline | The outline stays in forced colors |
| `aria-invalid:border-destructive aria-invalid:ring-3` | `invalidState` | The same border and 3px ring |
| `disabled:bg-input/50 disabled:opacity-50 disabled:pointer-events-none` | `disabledField` | The same fill and dimming, and the default cursor, which shadcn's page shows too |
| `file:h-6`, `file:text-sm`, `file:font-medium` and the reset's 4px margin | `::file-selector-button` | The same 24px button, 4px before the file's name |
| `transition-colors` | `transition()` over the text, fill and border | The shadow and ring show at once, as shadcn's do |
| Docs (#253): the demo, Basic, Field, Field Group, Disabled, Invalid, File, Inline, Grid, Required, Badge, Input Group, Button Group, Form, RTL | `InputDemo`, `InputBasic`, `InputField`, `InputFieldGroup`, `InputDisabled`, `InputInvalid`, `InputFile`, `InputInline`, `InputGrid`, `InputRequired`, `InputBadge`, `InputInputGroup`, `InputButtonGroup`, `InputForm`, `InputRtl` | In shadcn's order. Field Group and Form send their fields to the action you pass with GET, as query parameters, Form's Cancel resets it, the required mark is hidden from assistive technology, and Grid stacks below 8rem a column |
| — | `InputWithLabel`, `InputWithDescription`, `InputReadOnly`, `InputTypes`, `InputWithDatalist`, `InputWithButton`, `InputWithNativeSelect` | RemixCN's own, after shadcn's |

## Accessibility checks

Automated: literal ARIA states in the server HTML, native submission, validation, reset and form association, datalist suggestions, values kept across hydration, a changing invalid state, contrast in both themes, the 32px height of every type at both text sizes and its growth with larger text, a focus ring and border in forced colors, and axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run. This isn't an accessibility certification.
