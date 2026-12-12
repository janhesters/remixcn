# Direction

Direction is plain HTML: `dir` and `lang` on the element that holds the text. In the browser, `directionOf(element)` reads the direction an element takes from itself and its ancestors.

- Source: `registry/ui/direction.tsx`, which passes on `directionOf` from `registry/lib/styles.ts`. Needs `registry/lib/theme.css`.
- Examples: `registry/examples/direction-example.tsx`. Run them with `bun run display-examples`.
- Upstream: shadcn/ui [`direction.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/direction.tsx), its [docs](https://ui.shadcn.com/docs/components/base/direction), and [Base UI DirectionProvider](https://base-ui.com/react/utils/direction-provider.md).

## Usage

```tsx
import { directionOf } from '#remixcn/ui/direction.tsx'

<section dir="rtl" lang="ar">
  <InvoiceSummary locale="ar" />
</section>
```

## API

### `dir` and `lang`

Write them on the element you render, such as `<div dir="rtl" lang="ar">`. The server writes them, so the browser applies the direction before any script runs: text, logical properties and `:dir()` selectors follow it. A nested `dir` sets its own direction for its subtree. For a page that is right to left as a whole, set them on `<html>`. Nothing reads the direction while a component renders: a component that picks its words takes the locale as a prop, and styles with logical properties or `:dir()`.

### `directionOf(element)`

Returns `'ltr'` or `'rtl'`: the direction the browser uses for an element, from its own `dir` attribute or `direction` style or those of its ancestors, also across a shadow root. It lives in the shared styles beside `mirrorInRtl`, and the Direction entry passes it on, so installing Direction installs the styles. Use it in the browser, such as in an event handler that maps arrow keys. Dropdown Menu and Navigation Menu read their arrow keys and placement with it.

### `Direction`

The type `'ltr' | 'rtl'`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `DirectionProvider`, React context only | `dir` and `lang` on the caller's element | The native attribute makes the browser lay the subtree out, on the server's HTML too, and adds no box of its own |
| `useDirection()` | `directionOf(element)` in the browser, a `locale` prop while rendering | A hook can't run in Remix components. Styles follow the direction through logical properties and `:dir()`; words follow the locale the caller passes |
| Docs: the lead, `card-rtl` | `DirectionDemo` | A login card in Arabic, with `dir="rtl"` and `lang="ar"` on the card. The title is a heading, and the login button submits the card's form through `form`. The card handles the submit itself and says nothing was sent. The password field has no name, so its value never joins the form's data, before the script runs or without it, and the docs preview's note never shows it |
| Docs: Usage, useDirection | `DirectionNested`, `DirectionSwitch` | The Switch changes its locale, and with it the words, `dir` and `lang`, then shows what `directionOf()` reads |

## Accessibility checks

Automated: the server HTML writes `dir` and `lang` on each authored host and nested subtree, with words from its locale and no wrapper of its own, and the page lays them out without JavaScript; in the browser, `directionOf` reads the host, an ancestor, the nearest nested `dir`, a changed `dir`, a `direction` style and a shadow root's host, and the Switch changes the words, `dir`, `lang`, `:dir()` mirroring and `aria-pressed` together. `dir` and `lang` are plain attributes. Pair `dir` with a `lang` that matches the text, as the examples do. This isn't an accessibility certification.
