# Scroll Area

A native scroll container with thin scrollbars and a corner in shadcn's style, on elements you render. The browser keeps scrolling it, and the system's scrollbars return wherever the thin ones can't reach all the content.

- Source: `registry/ui/scroll-area.tsx`, which exposes the roles of `registry/lib/scroll-area-mixins.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/state.ts` and `registry/lib/gesture.ts`.
- Examples: `registry/examples/scroll-area-example.tsx`. Run them with `bun run layout` (http://localhost:4402/), and `bun run capture:layout` writes the screenshots in `docs/images/layout/`.
- Upstream: shadcn/ui [`scroll-area.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/scroll-area.tsx), its [docs](https://ui.shadcn.com/docs/components/base/scroll-area), and [Base UI Scroll Area](https://base-ui.com/react/components/scroll-area.md).

## How it runs

| Entry | Element | Without JavaScript |
| --- | --- | --- |
| Scroll Area | Your elements: a positioned root, a native `overflow: auto` viewport inside it, and thin scrollbars beside it. Alone, the root is the scroll container | The content scrolls with the system's scrollbars. The keyboard, the wheel, touch, and focus all work |

Its roles are mixins, so they run inside a client entry of your app, as every example does, and never are one: an entry's props must serialize to JSON, which mixins don't, and the server renders an entry's component children to static HTML, so the content would hydrate frozen.

Once the browser runs it, each scroll area shows the scrollbars you rendered for the axes that overflow and hides the native ones. If an axis overflows without its own scrollbar, the native scrollbars stay, so the overflow is always reachable. In forced colors, the native scrollbars come back and the thin ones step aside.

## Composition

```tsx
import { scrollArea } from './ui/scroll-area.tsx'

// The simple path: thin system scrollbars, no script.
<div tabIndex={0} role="region" aria-label="Tags" mix={[scrollArea(), css({ height: '18rem' })]}>…</div>

// shadcn's own scrollbars.
<scrollArea.Context>
  <div mix={[scrollArea(), css({ width: '24rem' })]}>
    <div aria-label="Photos" mix={scrollArea.viewport()}>
      <div mix={[scrollArea.content(), css({ display: 'flex', gap: '1rem' })]}>…</div>
    </div>
    <div mix={scrollArea.scrollbar('horizontal')}>
      <div mix={scrollArea.thumb()} />
    </div>
  </div>
</scrollArea.Context>
```

- **Root alone.** `scrollArea()` on an element without a viewport makes it the scroll container, with thin system scrollbars in `--border`, or `--input` with more contrast. Give it `tabIndex={0}`, `role="region"` and a name, so a keyboard reaches it.
- **Context.** `scrollArea.Context` holds the state the root, viewport, content, scrollbars and thumbs share. Each part joins the nearest one, so nested scroll areas each need their own, and a viewport, content, scrollbar or thumb outside one is an error. The root alone needs none.
- **Viewport.** With `scrollArea.viewport()` as the root's child, the content sits in a native scroll container that fills the root. Scroll chaining stays on: at an edge, the wheel and touch scroll the page. Nothing blocks ordinary scrolling.
- **Content.** `scrollArea.content()` on the viewport's child lets it grow wider than the viewport. The scroll area measures the viewport, its direct children and the content whenever their size changes, and notices a child that joins and text directly inside the viewport that changes, so content that grows shows its scrollbar, also without `scrollArea.content()`.
- **Scrollbars.** Render `scrollArea.scrollbar('vertical')` or `('horizontal')` as the root's child, with a `scrollArea.thumb()` inside, for each axis you want drawn. An axis that overflows without one keeps the system's scrollbars. `scrollArea.corner()`, also the root's child, fills the corner where two scrollbars meet.
- **Labels.** `aria-label` or `aria-labelledby` on the viewport name it, and it then has `role="region"`, unless you give another role. A viewport that scrolls is in the tab order, so keyboard users can scroll it. One with nothing to scroll leaves the tab order.
- **State for styling.** The root has `data-has-overflow-x` and `-y`, `data-overflow-x-start` and `-end`, `data-overflow-y-start` and `-end`, `data-scrolling` for half a second after each scroll, `data-hovering`, and `data-scrollbars="custom"` or `"native"`. The viewport has `--scroll-area-overflow-{x,y}-{start,end}` in pixels, for fades. The root has `--scroll-area-corner-width` and `-height`. These follow Base UI's names. The scroll area writes them on scroll, outside renders, so scrolling stays cheap.

Each role returns its rule first, so a `css()` mixed in after it wins; a `class` or a rule in `@layer app` works too, as `AGENTS.md` describes.

## API

### scrollArea and its roles

| Role | Element | Renders |
| --- | --- | --- |
| `scrollArea.Context` | A component around the root | Nothing of its own. Holds the state its parts share, which they join in document order |
| `scrollArea()` | The root | `data-slot="scroll-area"`, `position: relative`, and the state attributes in the browser. Alone, `overflow: auto` with thin system scrollbars |
| `scrollArea.viewport()` | The root's child | `data-slot="scroll-area-viewport"`, `tabindex="0"` unless you give one, and `role="region"` once it's named |
| `scrollArea.content()` | The viewport's child | `data-slot="scroll-area-content"`, `min-width: fit-content` |
| `scrollArea.scrollbar(orientation = 'vertical')` | The root's child | `data-slot="scroll-area-scrollbar"`, `data-orientation`, `aria-hidden="true"`, and `data-dragging`, `data-scrolling` and `data-hovering` in the browser. Drag its thumb, press its track to jump there, or turn the wheel over it |
| `scrollArea.thumb()` | Inside a scrollbar | `data-slot="scroll-area-thumb"`, sized and placed by `--scroll-area-thumb-height` or `-width` and `--scroll-area-thumb-offset` |
| `scrollArea.corner()` | The root's child | `data-slot="scroll-area-corner"`, `aria-hidden="true"`, shown only while both scrollbars are |

## Source and behavior map

Upstream: `apps/v4/registry/bases/base/ui/scroll-area.tsx`, its example and the `cn-scroll-area-*` classes of `apps/v4/registry/styles/style-vega.css` at the pinned shadcn/ui commit, and Base UI's Scroll Area at the pinned Base UI commit. RemixCN copies no code from Base UI. It maps the behavior to the platform.

| Upstream | RemixCN |
| --- | --- |
| `ScrollArea` over `ScrollArea.Root` and `ScrollArea.Viewport`, with a `ScrollBar` and `ScrollArea.Corner` | `scrollArea()`, `scrollArea.viewport()`, `.scrollbar()`, `.thumb()` and `.corner()` on elements you render. The root is `position: relative`. The viewport has `overflow: auto` and the theme's focus ring in place of the translucent 3px ring |
| shadcn's `ScrollArea` always renders a vertical `ScrollBar` | You render each scrollbar you want; an overflowing axis without one keeps the system's |
| `ScrollArea.Content` | `scrollArea.content()`, with `min-width: fit-content`, so content wider than the viewport reports its size |
| `ScrollBar` over `ScrollArea.Scrollbar` and `ScrollArea.Thumb`, with `orientation` | `scrollArea.scrollbar(orientation)` and `scrollArea.thumb()`, 2.5 spacing steps thick with 1px padding, as in `.cn-scroll-area-scrollbar`. The thumb is round, in `--border`, or `--input` with more contrast, darker on hover and while dragged |
| A thumb keeps the length it had until the scroll area measures again, so for one frame after the area narrows it reaches past its track | The track clips its thumb (`overflow: clip`), so a page that narrows, such as a window turned to 320px, never scrolls sideways meanwhile |
| Native scrollbars always hidden | Hidden only once the browser runs the scroll area, only while its own scrollbars cover every overflowing axis, and never in forced colors |
| Thumb drag, track press that jumps the thumb under the pointer, wheel over a scrollbar that chains at the edges, scroll snapping paused during a drag, no focus change on press | The same behaviors, with the drag on `drag()` from `registry/lib/gesture.ts`, which captures the pointer. Right-to-left text mirrors the horizontal thumb and its drag. A drag ends when its scrollbar leaves |
| Viewport `tabIndex` 0 when it overflows, -1 when it doesn't | The same. The server renders 0, since it can't measure |
| `data-has-overflow-*`, `data-overflow-*-start` and `-end`, `data-scrolling`, `data-hovering`, the overflow and corner CSS variables, `MIN_THUMB_SIZE` of 16px | The same names and values. `data-scrolling` marks every scroll, not only those a user starts |
| Each part reads the root's context | `scrollArea.Context` holds the shared state, and each part joins its registry with `registerPart()` from `registry/lib/state.ts`. A thumb belongs to the scrollbar that holds it |
| `overflowEdgeThreshold`, `keepMounted`, `render`, the thumb shrinking on Safari's overscroll bounce | Not ported. The scrollbars stay in the document and CSS hides them when their axis doesn't overflow |
| The page's demos, in order: Demo, Horizontal, RTL | `ScrollAreaVertical` (the lead, 50 tags), `ScrollAreaHorizontal` (three 300 by 400 pictures in a 24rem strip, its padding inside the viewport), `ScrollAreaRightToLeft` (the same tags under an Arabic title, with its own `dir="rtl"`). Then `ScrollAreaBothAxes` and `ScrollAreaNative`, `scrollArea()` alone. The pictures are invented gradients, not upstream's Unsplash photos |

## Accessibility checks

Automated (`bun run test`, `bun run test:browser`, `bun run test:e2e`). The browser and end-to-end tests run in Chromium, Firefox, and WebKit:

- axe-core: no WCAG 2.2 A or AA violations on the examples, before and after hydration, in light and dark.
- Server HTML: the content in a native scroll container with the system's scrollbars and a labelled region, and `scrollArea()` alone with thin system scrollbars that the keyboard scrolls. Hydration: the thin scrollbars in place of the native ones, and no console errors.
- Scrolling: long content in both axes with a corner, the wheel over the viewport and over a scrollbar, the page scrolling on at an edge, End from the keyboard, focus moving into view, and nested scroll areas. Touch scrolls the viewport and not the page, checked in Chromium, where Playwright drives real touch.
- Pointer: a thumb drag, a track press that keeps focus where it was, scroll snapping paused while dragging, and right-to-left text.
- Fallback: the system's scrollbars stay while an axis overflows without its own scrollbar.
- Plain elements: each role on the element a test renders, hydrated from the server's HTML, a scrollbar whose orientation changes, the root alone, and a part outside its Context.
- Measuring: a direct child of the viewport that grows or joins, and text directly inside it that grows in place, without `scrollArea.content()`, with scrollbars that take no room, as overlay scrollbars don't.
- Cleanup: observers disconnect and a drag stops once the scroll area, or only the dragged scrollbar, is removed in the middle of it.
- Forced colors: the system's scrollbars return and the thin ones step aside. Reduced motion: transitions take 0s. Reflow: 320px wide without scrolling sideways, also at 200% text.

Not checked yet:

- Screen readers. Nobody has listened to the regions in NVDA, JAWS, VoiceOver, or TalkBack.
- Real touch devices and Windows High Contrast. Touch and forced colors were emulated.

These checks show how the component behaves in three browser engines. They're not an accessibility certification.
