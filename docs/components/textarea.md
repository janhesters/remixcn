# Textarea

The look of a native textarea that grows with its text where the browser supports it, as a mixin on the `<textarea>` you render.

- Source: `registry/ui/textarea.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts` and `registry/lib/aria.ts`.
- Examples: `registry/examples/textarea-example.tsx`. Run them with `bun run field-examples`.
- Upstream: shadcn/ui [`textarea.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/textarea.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/textarea).

## Usage

```tsx
import { textarea } from '#remixcn/ui/textarea.tsx'

<textarea id="note" name="note" maxLength={500} defaultValue="Thanks for your order." mix={textarea()} />
```

## API

### `textarea()`

Takes no options and returns the look's rule, then `data-slot="textarea"`, unless you set your own, and boolean `aria-*` props written as `"true"` or `"false"`. Every native attribute stays yours.

It is at least 4rem tall and grows with its text where the browser supports `field-sizing: content`; elsewhere it keeps its rows. The user may resize it up and down, never sideways.

## Composition

- Use `defaultValue` in server-rendered forms, so hydration keeps what the user typed before it.
- Set `aria-invalid` and name the error in `aria-describedby`. See [Field](./field.md).
- The HTML parser drops a newline that starts a textarea's text, and Remix's server writes the text as it is. Start a `defaultValue` with the text, not with a line break.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `field-sizing-content min-h-16 w-full` | `textarea()` on your `<textarea>` | A browser without `field-sizing` keeps the rows |
| Nova's `px-2.5 py-2`, `border-input`, `rounded-lg`, `dark:bg-input/30`, `text-base md:text-sm` | Same tokens, without a shadow (#1493) | 16px text keeps phones from zooming in on focus |
| `transition-colors` | `transition()` over the text, fill and border | The ring shows at once, as shadcn's does |
| Tailwind's preflight `resize: vertical` | Same | |
| `focus-visible:ring`, `aria-invalid:border-destructive aria-invalid:ring-3`, `disabled:bg-input/50 disabled:opacity-50 disabled:cursor-not-allowed` | The theme's outline, `invalidState`, `disabledField` with the not-allowed cursor | |
| Docs (#253): the demo, Field, Disabled, Invalid, Button, RTL | `TextareaBasic`, `TextareaField`, `TextareaDisabled`, `TextareaInvalid`, `TextareaButton`, `TextareaRtl` | In shadcn's order. Invalid's description says what's wrong, as shadcn's does |
| — | `TextareaWithLabel`, `TextareaWithDescription` | RemixCN's own, after shadcn's |

## Accessibility checks

Automated: escaped text and literal ARIA states in the server HTML, native submission, validation, reset and form association, values kept across hydration, growth with its text where supported, contrast in both themes, the 64px height and text size on a wide and a narrow window, a border and focus ring in forced colors, and axe-core's WCAG 2.2 A and AA rules. Screen readers weren't run. This isn't an accessibility certification.
