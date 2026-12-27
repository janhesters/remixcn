# Pagination

Mixins for native page links in a nav you render: the current page, Previous and Next, and an ellipsis for pages left out. It needs no JavaScript, fetches nothing and owns no routing. Your app builds the URLs, and its routes decide what each page shows.

- Source: `registry/ui/pagination.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts` and `registry/ui/button.tsx`.
- Examples: `registry/examples/pagination-example.tsx`. Run them with `bun run disclosure-examples` (http://localhost:4405/); `?page=N` picks the current page.
- Upstream: shadcn/ui [`pagination.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/pagination.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/pagination).

## Usage

```tsx
import { EllipsisIcon } from '#remixcn/lib/icons.tsx'
import { pagination } from '#remixcn/ui/pagination.tsx'

<nav aria-label="Invoice pages" mix={pagination()}>
  <ul mix={pagination.content()}>
    <li>
      <a href="?page=1" mix={pagination.previous()}>Previous</a>
    </li>
    <li>
      <a href="?page=2" aria-current="page" mix={pagination.link()}>2</a>
    </li>
    <li>
      <span mix={pagination.ellipsis()}><EllipsisIcon />More pages</span>
    </li>
    <li>
      <a href="?page=3" mix={pagination.next()}>Next</a>
    </li>
  </ul>
</nav>
```

## API

| Mixin | On | Gives |
| --- | --- | --- |
| `pagination()` | the `<nav>` | Centers the list |
| `pagination.content()` | the `<ul>` | A wrapping row |
| `pagination.link()` | an `<a>` | A square ghost button, or the outline look with `data-active` while `aria-current` marks it |
| `pagination.previous()`, `pagination.next()` | an `<a>` | A ghost button with an arrow before or after your text. Below 640px only the arrow shows, and the text still names the link |
| `pagination.ellipsis()` | a `<span>` around your icon and text | A 2rem square that shows the icon; the text stays for screen readers |

Each mixin also renders shadcn's `data-slot`, unless you set your own, and the links Button's `data-variant` and `data-size`. You render the names, the URLs and `aria-current`.

## Composition

- **URLs.** Build them from your routes, with the query your list needs. Pagination never changes them.
- **Boundaries.** On the first or last page, leave out the boundary link's `href` and give it `role="link"` and `aria-disabled="true"`: there is nothing to follow and no tab stop, and assistive technology still announces it.
- **Without JavaScript.** The links work as plain HTML. With Remix's client runtime, same-origin links navigate in place through frame navigation.
- **Direction.** The arrows mirror in right-to-left text, and the list flows from the right.
- **Rows per page.** Put a GET form with a [Select](select.md) beside the pagination, as the With rows example does. It sends `?rows=N`, also without JavaScript, where the Select's native select is the control. Only the Select needs a client entry: the example keeps it in one of its own, `RowsSelect`, so the page links stay server HTML and `href` still builds their URLs.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Pagination` (`<nav role="navigation" aria-label="pagination">`) | Your `<nav aria-label>` with `pagination()` | A nav already has the navigation role |
| `PaginationContent`, `PaginationItem` | `pagination.content()` on your `<ul>`, and your `<li>`s | |
| `PaginationLink` on `Button` with `render={<a />}` | `pagination.link()`, with `button()` | Base UI's Button would add `role="button"` to the link |
| `isActive` | Your `aria-current="page"` | The look and `data-active` follow it |
| — | A boundary link without `href` | shadcn's links can't be turned off |
| `PaginationPrevious`, `PaginationNext`, with `text` and an English `aria-label` | `pagination.previous()` and `pagination.next()` on your link | Your text names it, or your `aria-label` |
| `hidden sm:block` on the text | Text at zero size below 640px, in a line of the same 20px, after an empty `::before` as tall as the arrow | The text keeps naming the link on a narrow screen. The `::before` gives the link the baseline of shadcn's icon, so the list is as tall as shadcn's (#1590) |
| Chevron icons with `cn-rtl-flip` | Arrows that `indicator()` draws, mirrored in right-to-left text | No icon child |
| `PaginationEllipsis` with `aria-hidden` around "More pages" | Your text stays readable | shadcn's `aria-hidden` also hides its screen reader text |
| Pagination classes in `style-nova.css` | Same measures | `gap-0.5`, a `size-8` ellipsis, and `ps-1.5` before the previous arrow and `pe-1.5` after the next one (#248) |
| Docs: Basic, Simple | `PaginationBasic`, `PaginationSimple` | Links to `?page=N`. Basic turns off Previous and Next at the ends |
| Docs: Icons Only | `PaginationWithRows` | The same Select, in a GET form with a Show button that sends the choice. shadcn's sends nothing. Without JavaScript, the Select's native select is the control (#1545) |
| Docs: RTL | `PaginationRtl` | Arabic labels and digits. The visible text names each link, where shadcn's keeps the English `aria-label` |
| `hover:` on the current page's link | As on Button's, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves none behind (#1653) |

### Where it looks different from shadcn

- **Boundary links can be turned off**, and then look dimmed.
- **The list wraps** on a narrow screen or with large text, instead of running off the side.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Each mixin on a plain element, with and without hydration. The current look follows `aria-current` as it changes.
- Links keep the caller's URLs, query and hash included, and navigate with and without JavaScript.
- Previous and Next keep their names at a phone's width, and their arrows point the right way in both directions, also without JavaScript.
- At a phone's width, the rows of Previous and Next are as tall as a row with shadcn's icon link, whatever the size of the text around them, also without JavaScript.
- A turned-off link has no `href`, takes no focus, and is announced as a disabled link.
- The rows-per-page Select opens with a click, Enter, Space and Arrow Down, closes with Escape and a press outside without changing its value, and gives focus back. Its form sends each choice, with and without JavaScript.
- Beside the rows, Previous and Next reach every page and turn off at the first and last one, with `?page=N` and with the caller's own `href`, with and without JavaScript.
- Screen readers get "More pages" for the ellipsis.
- Link text is 4.5:1 or more in both themes. The focus ring shows, also in forced colors.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
