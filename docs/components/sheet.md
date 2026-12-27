# Sheet

A Dialog that slides in from an edge of the screen, for content that complements the page, such as filters or details. It's Dialog's look along an edge: Dialog's Context and roles run it, so `dialog.md` describes how it runs, its focus and its dismissal.

- Source: `registry/ui/sheet.tsx`. Needs `registry/ui/dialog.tsx`, `styles.ts` and `theme.css`.
- Examples: `registry/examples/sheet-example.tsx`. Run them with `bun run dialog-examples`.
- Upstream: shadcn/ui [`sheet.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/sheet.tsx), its [docs](https://ui.shadcn.com/docs/components/base/sheet), and [Base UI Dialog](https://base-ui.com/react/components/dialog.md).

## Usage

```tsx
import { XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'
import { sheet } from '#remixcn/ui/sheet.tsx'

<dialog.Context>
  <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Filters</button>
  <dialog mix={sheet.content({ side: 'left' })}>
    <div mix={sheet.header()}>
      <h2 mix={dialog.title()}>Filter invoices</h2>
      <p mix={dialog.description()}>Show only the invoices you need.</p>
    </div>
    …
    <div mix={sheet.footer()}>
      <button mix={[button({ variant: 'outline' }), dialog.close()]}>Done</button>
    </div>
    <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sheet.close()]}>
      <XIcon label="Close" />
    </button>
  </dialog>
</dialog.Context>
```

## API

A sheet is `dialog.Context` with Dialog's `trigger()`, `close()`, `title()` and `description()` roles, so it can be modal or not, controlled or not, and nested, exactly as a dialog. Its changes are Dialog's `DialogChangeEvent` and `DialogChangeCompleteEvent`. Wrap one that isn't modal in `dialog.Portal`.

### `sheet.content(options?)`

`dialog.surface()` with Sheet's look on your `<dialog>`: the panel along one edge of the screen, with `data-slot="sheet-content"` and `data-side`. It takes Dialog's `initialFocus` and `finalFocus`, and:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | The edge it slides in from. Physical, so `right` stays right in right-to-left text |

Side sheets take 75% of the width, at most 24rem from 40rem, and the whole height. Top and bottom sheets take the whole width and the height of their content, at most the screen's. It sets the title's line height through `--dialog-title-line-height`.

### `sheet.close()`

`dialog.close({ corner: true })` with Sheet's corner: your button sticks to the top end corner, 12px from both edges, while the whole sheet scrolls, on the panel's background. It keeps the header in place for the 28px of an `icon-sm` button; give a button of another height its own `margin-block-end`. Name it, such as with `<XIcon label="Close" />`, put it last, so Tab reaches it after the content, and give it a look with `button({ variant: 'ghost', size: 'icon-sm' })`. Leave it out for a sheet without one.

### `sheet.header()`, `sheet.footer()`

A padded column for the title and description, 2px apart, in the foreground color, whose first line, usually the title, leaves room for the corner close button, and a padded column of actions pushed to the bottom.

`SheetSide` and `SheetContentOptions` are the types.

## Composition

- **Long content.** Put it in a scroll region between the header and the footer, with `flex: '1 1 auto'; minHeight: 0; overflowY: 'auto'`, as `SheetSides` does, so both stay in view. Give the region a name and `tabIndex={0}`, so Tab reaches it in every browser, and put `autofocus` on the control that takes the first focus, or the region takes it. Without one, the whole sheet scrolls, and the close button sticks to its corner. The accessible name stays the title either way.
- **Forms.** The sheet stays where you render it, so its fields submit with a form around it, as `SheetWithForm` shows.
- Everything else in Dialog's Composition applies.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Sheet` on Base UI's `Dialog.Root` | `dialog.Context` | |
| `SheetTrigger`, `SheetClose` | Your buttons with `dialog.trigger()` and `dialog.close()` | Native buttons, as for Dialog |
| `SheetPortal`, `SheetOverlay` | The top layer and the native `::backdrop` | As for Dialog. shadcn doesn't export them for Sheet either |
| `SheetContent` with `side` | `sheet.content({ side })` on your `<dialog>` | |
| `SheetContent`'s `showCloseButton` | Your button with `sheet.close()`, or none | The close button is yours to render and name |
| `cn-sheet-content` side classes | One `css()` rule per side | `inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm` and the rest map one to one |
| `data-starting-style` and `data-ending-style` with `translate-x-[2.5rem]` and opacity 0 | `@starting-style` and transitions with `translate` and `opacity` | 200ms with `--ease-in-out`, off for reduced motion. The overlay fades in 150ms, `--duration-fast`, slower than Dialog's 100ms |
| `cn-sheet-close` in Nova: `absolute top-3 right-3` | `sheet.close()`: a sticky close button 12px from the top corner, at the inline end | It stays in view when the whole sheet scrolls, on the panel's background. It comes last in the tab order, as upstream |
| `SheetHeader`, `SheetFooter`, in Nova `gap-0.5 p-4` and `gap-2 p-4` | `sheet.header()`, `sheet.footer()` | |
| `SheetTitle`, `SheetDescription` | `dialog.title()`, `dialog.description()` | The title takes the foreground color from the header |
| Docs and example file: Demo, With Form | `SheetWithForm` | |
| Docs: Side, example: Sides | `SheetSides` | With long content in a scroll region, top and bottom sheets at most half the screen, and focus on Save changes, as upstream |
| Docs: No Close Button | `SheetNoCloseButton` | Upstream's text names a button below that it doesn't render; RemixCN's has one |
| Docs: RTL | `SheetRtl` | The fixture's Direction section shows more |
| — | `SheetLongContent` | Content without a scroll region of its own |
| `hover:` on the close button | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves none behind (#1653) |

### Where it looks different from shadcn

- **The close button sticks to its corner** when the whole sheet scrolls, instead of scrolling away.
- **The header's first line leaves room for the close button**, so a long title wraps before it. shadcn's runs under it. The description takes the whole width, as shadcn's.
- **A side sheet keeps its 75% width on a narrow screen** and never grows past the screen.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit, besides Dialog's:

- On each edge, at 1280px and at 320px, the sheet opens modally inside the screen, with its title and close button in view and its name from the title.
- The close button is 12px from the corner at 1280px and 390px, and the title, also one of several lines, and the description stay clear of it.
- With content longer than the screen, the close button stays inside the visible sheet, isn't covered, and closes it.
- With content in a scroll region, focus starts on Save changes, and Shift+Tab reaches the region, which Page Down scrolls.
- Browser tests mount `sheet.content()`, `sheet.close()`, `sheet.header()` and `sheet.footer()` on plain elements, from the server's HTML, and remove them again.
- axe-core finds no violation with a sheet open, in both themes. It fits 320px, also with text at 200%.

Not checked: screen readers, Safari itself, and Windows forced colors, as for Dialog. This isn't an accessibility certification.
