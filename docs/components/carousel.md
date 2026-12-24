# Carousel

Slides in a native scroll container with CSS scroll snapping, previous and next buttons, arrow keys, mouse drags, optional autoplay, and a typed API. It replaces Embla Carousel, which shadcn's Carousel wraps.

- Source: `registry/ui/carousel.tsx`. Needs `registry/lib/gesture.ts`, `registry/lib/state.ts`, `registry/lib/styles.ts` and `registry/lib/theme.css`. The examples add `registry/ui/button.tsx` and `registry/lib/icons.tsx` for the buttons.
- Examples: `registry/examples/carousel-example.tsx`. Run them with `bun run carousel-examples` (http://localhost:4423/), and `bun run capture:carousel-examples` writes the screenshots in `docs/images/carousel/`.
- Upstream: shadcn/ui [`carousel.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/carousel.tsx), its [docs](https://ui.shadcn.com/docs/components/base/carousel), and [Embla Carousel](https://www.embla-carousel.com/get-started/react) for the behavior.

## How it runs

| Part | Your element | Without JavaScript |
| --- | --- | --- |
| `carousel.Context` | None: it holds the state | |
| `carousel.root()` | A `<div>` or `<section>`, which gets `role="region"` and `aria-roledescription="carousel"` | The same region, named by you |
| `carousel.content()` | A `<div>` that scrolls, focusable, and lays the slides out in a row or column | Scrolls natively with its scrollbar, touch, a trackpad, and the keyboard, and stops at each slide |
| `carousel.item()` | A `<div>`, which gets `role="group"`, `aria-roledescription="slide"` and `aria-label="2 of 5"`. Not an `<li>`: a list may hold only list items, so the group role would break it | The same, with the position the server counted |
| `carousel.previous()`, `carousel.next()` | A `<button>`, such as one with `button({ variant: 'outline', size: 'icon-sm' })` and a chevron | Natively disabled |
| `carousel.autoplayToggle()` | An empty `<button>`; it draws its pause or play mark | Natively disabled; nothing rotates |

The slides scroll natively, so the page works before the script runs and on a page that never hydrates. In the browser, `carousel.Context` measures the snap positions, tracks the selected one, turns the buttons on, hides the scrollbar, and adds the keys, the mouse drag, autoplay and the announcements to the elements you render.

It runs inside a client entry of your app, as every example does. Neither the Context nor a mixin is a client entry: an entry's props must serialize to JSON, so it couldn't take `setApi` or `messages`, and the server would render the slides of an entry to static HTML.

## Usage

```tsx
import { ChevronLeftIcon, ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { carousel } from '#remixcn/ui/carousel.tsx'

<carousel.Context loop>
  <div aria-label="Featured invoices" mix={carousel.root()}>
    <div mix={carousel.content()}>
      <div mix={carousel.item()}>…</div>
      <div mix={carousel.item()}>…</div>
      <div mix={carousel.item()}>…</div>
    </div>
    <button mix={[button({ variant: 'outline', size: 'icon-sm' }), carousel.previous()]}>
      <ChevronLeftIcon />
    </button>
    <button mix={[button({ variant: 'outline', size: 'icon-sm' }), carousel.next()]}>
      <ChevronRightIcon />
    </button>
  </div>
</carousel.Context>
```

## Composition

```text
carousel.Context
└── carousel.root()
    ├── carousel.content()
    │   ├── carousel.item()
    │   └── carousel.item()
    ├── carousel.previous()
    ├── carousel.next()
    └── carousel.autoplayToggle(), with autoplay
```

- **Name.** Give the root `aria-label` or `aria-labelledby`.
- **Slides.** Each child of the content is one slide, also through arrays, fragments and your own component that renders an element with `carousel.item()`. `carousel.Context` counts the children of the element you mix `carousel.content()` into on the server, so each slide is named by its position, such as "2 of 5", before any script runs. Where your own component renders the content, the Context can't see the slides, since a mixin never gets its element's children: give the content their count, `carousel.content({ count: invoices.length })`, and the server names them too. Without it, they're named once the carousel runs. Give a slide `aria-label` to name it yourself.
- **Sizes.** shadcn sets `basis-1/3` on each item. Set `--carousel-slides` instead: the number of slides that fit the view. It's 1 by default. Set it on the root, the content or any ancestor, in a media query for responsive sizes: `css({ '@media (min-width: 40rem)': { '--carousel-slides': '2' } })`. `--carousel-item-size` gives every slide one size, such as `12rem`.
- **Spacing.** shadcn uses a negative margin on the content and padding on each item. Set `--carousel-gap` instead, `1rem` by default. The slide sizes take the gap into account.
- **Height of a column.** A vertical carousel scrolls inside the height you give its content: `<div mix={[carousel.content(), css({ height: '17rem' })]}>`. All of it shows. shadcn's content sits behind a negative margin as wide as its gap, so its `h-[270px]` with a 4px gap shows 266px: take the gap off a height you bring along.
- **Nested carousels.** Give the inner one a `carousel.Context` of its own. The custom properties inherit, so set them again on an inner carousel. The inner carousel takes its arrow keys first. Its select events bubble through the outer one, so check `event.target`.
- **Buttons.** `carousel.previous()` and `carousel.next()` sit outside the slides, 3rem before and after them, as in shadcn. Leave room for them, such as with a margin around the carousel, or place them with your own `css()` after the role. RemixCN's examples keep them beside the slides on a phone too, where they may reach into the 2.5rem the page leaves around an example, and move them below the slides when a container query finds too little room for both and their focus outline: under 13.75rem beside slides of 12rem, and under 11.75rem beside slides of 10rem. Their look is yours, such as `button({ variant: 'outline', size: 'icon-sm' })` with a chevron. They're named "Previous slide" and "Next slide" unless you give them an `aria-label`.
- **Custom parts.** A part inside the carousel reads `getCarouselState(handle, 'my part')` while it renders, in place of `useCarousel()`. It gets the orientation, the selected snap, the snap count, whether each button can scroll, the autoplay state, `scrollTo`, `scrollPrevious`, `scrollNext`, `play`, `pause`, and the API. It renders again on every change.

## API

### carousel.Context

Holds the state its parts share and renders no element. It takes:

| Prop | Type | Default |
| --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `align` | `'start' \| 'center' \| 'end'` | `'center'`, as Embla |
| `loop` | `boolean` | `false` |
| `startIndex` | `number` | `0` |
| `autoplay` | `boolean \| { delay?: number }` | off; `delay` is 4000 ms |
| `mouseDrag` | `boolean` | `true` |
| `setApi` | `(api: CarouselApi) => void` | |
| `messages` | `Partial<CarouselMessages>` | English |

`orientation`, `align`, `loop`, `autoplay`, `mouseDrag` and `messages` may change from render to render. `startIndex` and `setApi` count once, when the carousel starts running in the browser.

### carousel.root()

Renders `role="region"`, `aria-roledescription="carousel"`, `data-slot="carousel"`, `data-orientation`, `data-ready` once it runs in the browser, `data-autoplay` (`running`, `paused` or `stopped`) with autoplay, and `data-dragging` while a mouse drags. Once it runs, it adds a visually hidden `data-slot="carousel-status"` live region at its end, which holds the announcements.

### carousel.content()

Renders `data-slot="carousel-content"`, `data-orientation`, `tabindex="0"` and `data-ready`, and lays the slides out in a flex row or column with `--carousel-gap` between them. A mouse drags it with the shared `drag()` mixin of `registry/lib/gesture.ts`. `count` gives the number of slides, for their names on the server where your own component renders the content. Once it runs, it adds a hidden `data-slot="carousel-gap"` probe at its end, as wide as the gap, which takes no room.

### carousel.item()

Renders `role="group"`, `aria-roledescription="slide"`, its name, `data-slot="carousel-item"`, `data-orientation`, `data-align`, and `data-selected` on the slides of the selected snap, in place of Embla's ClassNames plugin. Each slide joins the carousel through `registerPart()` from `registry/lib/state.ts`, in document order.

### carousel.previous() and carousel.next()

Render `data-slot="carousel-previous"` or `"carousel-next"` unless a mixin before them names the slot, as `button()` does, `data-orientation`, `type="button"`, and the name from `messages.previous` or `messages.next` unless you give one. Until the carousel runs, they're natively disabled. At the first or last snap of a carousel that doesn't loop, they render `aria-disabled="true"` and keep focus.

### carousel.autoplayToggle()

Renders `data-slot="carousel-autoplay-toggle"` unless a mixin before it names the slot, `type="button"`, `data-state` (`playing` or `stopped`), and its name from `messages.stopRotation` or `messages.startRotation`. It draws a pause or a play mark in its `::before`, with borders in forced colors, so leave it empty. A press does what the toggle said as the press began, also when a tap on it stops autoplay first. It's disabled without autoplay.

### CarouselApi

`setApi` receives it once the carousel runs in the browser:

| Member | Does |
| --- | --- |
| `root` | The element with `carousel.root()`, which dispatches the select event |
| `connected` | `false` once the carousel is removed. The methods then do nothing, and no event fires |
| `selectedIndex`, `previousIndex` | The selected snap and the one before it, from 0 |
| `snapCount` | The snap positions. With several slides in view, fewer than the slides |
| `slides`, `slidesInSnap(index)` | The slide elements, and the slides a snap shows from its start |
| `canScrollPrevious`, `canScrollNext` | Whether the buttons can move |
| `scrollTo(index, { instant })`, `scrollPrevious()`, `scrollNext()` | Scroll smoothly, or jump with `instant`. Reduced motion always jumps |
| `playing`, `autoplayState`, `play()`, `pause()` | Autoplay's state, and the rotation control's actions |

### CarouselSelectEvent

`CarouselSelectEvent`, of type `'remixcn:carousel-select'` and made with `defineChangeEvent()` from `registry/lib/state.ts`, fires on the root once the carousel runs, and whenever the selected snap or the number of snaps changes. It bubbles and carries `index`, `previousIndex`, `snapCount` and `reason`: `'init'`, `'user'` (buttons, keys, drags, touch, wheel and focus), `'api'`, `'autoplay'` or `'layout'` (a resize, or slides that came or went). The scroll moved already, so `preventDefault()` changes nothing. Listen with `onCarouselSelect(…)` in the root's `mix`, or with `api.root.addEventListener`.

### Messages

`messages.slide(position, count)` names a slide without an `aria-label` ("2 of 5"), and `messages.selected(first, last, count)` is the announcement ("Slide 2 of 5", or "Slides 2 to 4 of 5" with several in view). When the messages change, such as with the page's language, the last announcement changes with them. `messages.previous`, `messages.next`, `messages.stopRotation` and `messages.startRotation` name the buttons. Pass your own to translate them, as the right-to-left example does in Arabic.

### Snap math

The file also exports the pure functions it uses: `carouselSnaps`, `nearestSnap`, `stepSnap`, `carouselKeyStep` and `autoplayRuns`, with their types.

## Behavior

- **Snap positions.** Each slide lines up by `align` and stops at the ends of the scroll range, and slides that land on one position share a snap, as Embla's default `containScroll: 'trimSnaps'`. The snaps end where the last slide ends: content that overflows a slide, such as a long word, still scrolls into view, but makes no snap of its own. `scroll-snap-stop: always` keeps a fast swipe from skipping a snap.
- **Keys.** Left and Right move one snap, swapped in right-to-left text. In a vertical carousel, Up and Down do too, and Left and Right work as at shadcn. They work from anywhere in the carousel: the scroll container, the buttons, and links in a slide. They stay with fields and widgets that use them: inputs, text areas, selects, editable content, and elements with the roles combobox, grid, listbox, menu, menubar, radiogroup, scrollbar, slider, spinbutton, tablist, textbox, tree and treegrid. Keys with a modifier, and keys a nested carousel or your own handler already handled (`defaultPrevented`), stay the browser's.
- **Pointer.** Touch, pens, trackpads and wheels scroll natively, and the carousel selects the snap the scroll stops at. A mouse drags the slides with the shared `drag()` mixin once it moves 8px, mostly along the axis: the drag ends at the nearest snap, or one snap on after 24px, and the click that ends it doesn't reach a link or button. The move that crosses the threshold moves the slides too, so a short flick with one move still moves on. A press on a field, or one a part in a slide cancels with `preventDefault()`, never starts a drag, and a press that moves across the axis is left to text selection. A wheel or a swipe along the axis while the carousel scrolls on its own, such as for autoplay, takes that scroll over: the snap it stops at is your change, and is announced, also when it's the one the carousel was going to. A swipe decides from its first 8px, as the browser does. One that moves more across the axis scrolls the page, one a slide cancels scrolls nothing, and one a scroll container in a slide can take, such as a code block or a nested carousel, scrolls that container until its end. With `overscroll-behavior: contain` the container keeps it for good, also when its content fits or it hides its overflow. Each leaves the scroll the carousel's. Should the browser move the carousel anyway, past its target or back after it made headway, the scroll is yours too: Playwright's Firefox passes a wheel on past a contained box that can't scroll, and WebKit sometimes gives one to the carousel's running scroll.
- **Focus.** The carousel never moves focus, also not when autoplay advances. Every slide stays in the tab order and the accessibility tree. When focus moves to something in a slide out of view, such as with Tab, the browser scrolls it into view and the carousel selects that snap. At an end, the buttons keep focus.
- **Announcements.** After a change you make, by button, key, drag, touch, focus or the API, the live region says "Slide 2 of 5" once the scroll stops. Autoplay, the start and layout changes say nothing, so a screen reader isn't interrupted while the slides rotate. The carousel's own smooth scroll ends with the browser's `scrollend` event, not a timer, so it stays its own on a page busy for a second too. Browsers without `scrollend` count a scroll as done once its scroll events stop for a moment.
- **Resizing and slides that change.** A ResizeObserver measures again when the scroll container or a slide changes size, and when the gap probe does, so a new `--carousel-gap` counts wherever it's set, also on an element around the carousel. The registry of slides measures again when slides come and go. After a window resize, the carousel also measures again when its scroll range changed, such as from padding or a gap in a media query. A new `align` or `orientation` measures again too, and the parts and `data-selected` follow. The first slide of the selected snap stays selected and in view. When it's removed, the snap keeps its index, as in Embla.
- **Loop.** `loop` lets the buttons, the keys, the API and autoplay go from the last snap to the first and back, scrolling back across the slides. Embla's seamless loop moves slides around with transforms; native scrolling can't, so a touch or wheel scroll stops at the ends.
- **Autoplay.** Off unless you pass `autoplay`. It moves on one snap each `delay`, back to the first after the last, as Embla's Autoplay. A mouse over the carousel holds it, and it stays stopped once the mouse leaves. A finger that presses the carousel, also one that scrolls the page from there, stops it too. Both follow shadcn's demo, whose Embla plugin stops for good. While the mouse is inside, the state is `paused` and the toggle still says Stop, so a reader on the way to it can press what it says. Autoplay also waits while focus is inside, while the page is hidden, and while reduced motion is preferred, and then goes on. shadcn's rotates on under the keyboard's focus and with reduced motion. A change you make without a pointer starts the delay over. The toggle, `pause()` and `play()` stop and start it; starting it wins over the hover and focus that pressing the toggle took, so it runs on after the mouse leaves. Without reduced motion the scroll is smooth.
- **Reduced motion.** Scrolls jump instead of scrolling smoothly, and autoplay doesn't run.
- **Cleanup.** Removing the carousel or its content removes its listeners, observers and timers, and ends a drag. The API then does nothing and no event fires.

## Source and behavior map

Upstream: `apps/v4/registry/bases/base/ui/carousel.tsx`, its examples in `apps/v4/registry/bases/base/examples/carousel-example.tsx` and `apps/v4/examples/base/carousel-*.tsx`, and the Carousel page at the pinned shadcn/ui commit; Embla Carousel's documented options, API, events and Autoplay plugin. RemixCN copies no code from Embla. It maps the behavior to the platform.

| Upstream | RemixCN |
| --- | --- |
| `Carousel` with `role="region"`, `aria-roledescription="carousel"` and `data-slot` | `carousel.Context` for the state, and `carousel.root()` on your element for the same attributes, plus the live region. Name it |
| `CarouselContent`: an `overflow-hidden` viewport with Embla's ref, around a flex row | `carousel.content()`: your element is both the native scroll container, with `scroll-snap-type: x mandatory` or `y mandatory` and focusable, and the flex row |
| `CarouselItem` with `role="group"`, `aria-roledescription="slide"`, `basis-full` | `carousel.item()` with the same roles, named by its position, with `scroll-snap-align` from `align` |
| `CarouselPrevious`, `CarouselNext` on Button, outline `icon-sm`, round (`.cn-carousel-previous` and `.cn-carousel-next` in `style-nova.css`), `absolute -left-12`, `rotate-90` in a column, disabled at the ends | `carousel.previous()` and `carousel.next()` on your button, with the same placement, round, with logical insets and `translate`. In a column the icon turns and the button doesn't, so a press moves the button down, as at shadcn. Your `button()` gives the look. They keep focus at the ends with `aria-disabled`, whose presses Button cancels |
| Buttons beside the slides in every example | The same on a phone. The examples move them below the slides only where they would be cut off or cover something, such as on a phone with large text, so they stay usable |
| `IconPlaceholder` chevrons, `cn-rtl-flip` | Your chevrons, such as `ChevronLeftIcon` and `ChevronRightIcon` from `icons.tsx`, mirrored in right-to-left text in a row |
| `onKeyDownCapture`: Left and Right only, also from inputs | A bubbling listener: Left and Right, swapped in right-to-left text, and in a column Up and Down too; never from fields or widgets that use the arrows |
| `orientation` | The same prop on `carousel.Context`. Embla's `axis` follows it |
| `opts.align`, `opts.loop`, `opts.startIndex` | The Context's props `align`, `loop` (going back across the slides), `startIndex` |
| `opts.direction` | Read from the page's `dir`, so nothing to pass |
| `opts.containScroll: 'trimSnaps'` | Always, from native snapping and `carouselSnaps` |
| `opts.slidesToScroll`, `dragFree`, `skipSnaps`, `duration`, `inViewThreshold`, `dragThreshold`, `active` | Not ported. One snap per step, snapping is mandatory, `scroll-snap-stop: always`, the browser's smooth scroll, and a fixed 8px drag threshold |
| `opts.watchDrag`, `watchResize`, `watchSlides`, `watchFocus` | `mouseDrag` for the mouse; touch always scrolls natively. Resizes, slide changes and focus are always watched |
| `opts.breakpoints` | Media queries that set `--carousel-slides` and `--carousel-gap` |
| `basis-*` on items, `-ml-*` and `pl-*` for spacing | `--carousel-slides`, `--carousel-item-size` and `--carousel-gap` |
| `setApi` with Embla's API: `scrollPrev`, `scrollNext`, `scrollTo`, `canScrollPrev`, `canScrollNext`, `selectedScrollSnap`, `previousScrollSnap`, `scrollSnapList`, `slideNodes`, `rootNode` | `setApi` with `CarouselApi`: `scrollPrevious`, `scrollNext`, `scrollTo`, `canScrollPrevious`, `canScrollNext`, `selectedIndex`, `previousIndex`, `snapCount`, `slidesInSnap`, `slides`, `root` |
| Embla events `init`, `select`, `reInit` with `api.on()` | `CarouselSelectEvent` with `reason`, on the root, through `onCarouselSelect()` |
| `useCarousel()` | `getCarouselState(handle, part)` in a part's render |
| `plugins` with Embla Autoplay (`delay`, `stopOnInteraction`, `stopOnMouseEnter`, `stopOnFocusIn`, `play`, `stop`, `reset`) | The Context's `autoplay` prop with `delay`, `carousel.autoplayToggle()`, and `play()` and `pause()`. As with shadcn's demo, a hover or a touch stops it for good. It waits for focus, a hidden page and reduced motion |
| Other Embla plugins: Fade, Class Names, Auto Height, Auto Scroll, Wheel Gestures | Not ported. `data-selected` replaces Class Names, and wheels and trackpads scroll natively. Fade, Auto Height and Auto Scroll have no native equivalent here |
| The page's demos, in order: Demo, Sizes, Spacing, Orientation, API, Plugin, RTL | `CarouselBasic` (the lead), `CarouselSizes`, `CarouselSpacing`, `CarouselVertical`, `CarouselWithApi`, `CarouselAutoplay`, `CarouselRightToLeft`, at the demos' widths, slides per view and number sizes, each number in an element with `card()` and `card.content()`. Then `CarouselLoop` and `CarouselInvoices` with links and fields. `CarouselAutoplay` adds a toggle that stops and starts it, since content that moves on its own needs one (WCAG 2.2.2), in the slides' corner, where it takes no height |

## Accessibility checks

Automated (`bun run test`, `bun run test:browser`, `bun run test:e2e`). The browser and end-to-end tests run in Chromium, Firefox and WebKit:

- axe-core: no WCAG 2.2 A or AA violations on the examples, before and after hydration, in light and dark.
- Server HTML: the named region, slides named by position from arrays, fragments, components and nested carousels, natively disabled and named buttons, and no live region until it runs. Hydration: no console errors or warnings.
- Keyboard: Left and Right, swapped in right-to-left text; Up and Down in a column, beside Left and Right; keys from the scroll container, the buttons and links; none from inputs, text areas or a slider; modifiers; a nested carousel; Tab into a slide out of view; focus kept on a button at an end.
- Pointer: a mouse drag, a drag from a link that doesn't follow it, a click that stays a click, no drag from a field or with `mouseDrag` off, a touch swipe in Chromium, and a sideways wheel in the other engines, since Playwright drives real touch only in Chromium.
- Snaps and changes: alignments with several slides in view, content that overflows the last slide, a new alignment, loop, `startIndex`, the API, a resize, a window resize that re-snaps, a new gap, a gap for narrower windows, slides added and removed, and two carousels that stay apart.
- Autoplay: rotation and its end, the stop after a hover or a touch, pauses on focus, a hidden page (stubbed in the browser tests) and reduced motion, the toggle by mouse, tap and key and the API, no announcement and no focus move while it rotates, also when the page runs its timers before the smooth scroll has moved (Playwright's clock), off by default. A wheel that interrupts its scroll is announced as your change, in each engine's way of ending it, and so is a finger that moves along it (synthetic touches in the browser tests). A real page swipe in Chromium, a wheel up or down in the other engines, and a swipe or wheel a slide cancels leave it silent. So does a real wheel over a scroll container in a slide, or over a contained box that fits its content or hides its overflow, when it reaches the page as the rotation starts. Where the browser passes that wheel on to the carousel instead, the carousel moves past the rotation's target and announces where it rests. Playwright's Firefox does this for the contained boxes, and WebKit sometimes does it for any of them. A scroll moved past its target or back is the user's in the browser tests too.
- Cleanup: no events, scrolls or timers after removal.
- Without JavaScript: the region and slides, a visible scrollbar, disabled buttons, and keyboard scrolling that snaps.
- Focus: the theme's 2px outline on the scroll container and the buttons, also in forced colors, where the buttons keep their borders. Reduced motion: scrolls jump. Reflow: 320px wide without scrolling sideways, also at 200% text.

Not checked yet:

- Screen readers. Nobody has listened to the slides or the announcements in NVDA, JAWS, VoiceOver or TalkBack.
- Real touch devices, Safari itself and Windows High Contrast. Touch and forced colors were emulated, and WebKit runs in CI only.
- A hidden page in a real browser: the end-to-end tests can't hide a page, so the browser tests stub `document.visibilityState`.

These checks show how the component behaves in three browser engines. They're not an accessibility certification.
