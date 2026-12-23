# Hover Card

Previews what's behind a link for sighted pointer and keyboard users. It opens while the pointer rests on the link or the link has keyboard focus, and stays open while the pointer or focus is on the card, so links in it work. The link works as always, also on the first tap: touch never opens the card.

- Source: `registry/ui/hover-card.tsx`, with its roles' behavior in `registry/lib/hover-card-roles.tsx`: `hoverCard.trigger()` and `hoverCard.content()` pass `hoverCard.Context` to its mixins, and add the card's look. Needs `registry/lib/theme.css`, `styles.ts`, `hover-card-roles.tsx`, `popup.tsx`, `portal.tsx` and `state.ts`, and through `popup.tsx` `layer.ts`, `anchor-position.ts`, `hover-intent.ts`, `focus-scope.ts`, `modal.ts` and `top-layer.ts`.
- Examples: `registry/examples/hover-card-example.tsx`. Run them with `bun run overlays`.
- Upstream: shadcn/ui [`hover-card.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/hover-card.tsx), its [docs](https://ui.shadcn.com/docs/components/base/hover-card), and [Base UI Preview Card](https://base-ui.com/react/components/preview-card.md).

## Usage

```tsx
import { hoverCard } from '#remixcn/ui/hover-card.tsx'

<hoverCard.Context>
  <a href="/customers/acme-labs" mix={hoverCard.trigger()}>Acme Labs</a>
  <hoverCard.Portal>
    <div mix={hoverCard.content({ side: 'bottom' })}>Lab equipment, billed monthly.</div>
  </hoverCard.Portal>
</hoverCard.Context>
```

You render the link and the card, and attach the roles with `mix`. The roles run in the browser inside your client entry. Until then, and without JavaScript, the link works and no card opens.

## API

### `hoverCard.Context`

Holds whether the card is open, which its trigger and content share. It renders no element. Takes `open`, for a card you control, and `defaultOpen`.

### `hoverCard.trigger()`

`hoverCard.trigger({ delay, closeDelay })` makes the element you render the trigger, usually a native `<a href>`, or a button with `button()` beside it. It adds no ARIA: the card is extra. The trigger renders `data-popup-open` while the card is open.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `delay` | `number` | `600` | Milliseconds the pointer rests on the link before the card opens. Keyboard focus opens it at once |
| `closeDelay` | `number` | `300` | Milliseconds before it closes once the pointer has left the link and the card |

### `hoverCard.content()`

`hoverCard.content({ side, sideOffset, align, alignOffset, collisionPadding, collisionBoundary, collisionAvoidance, anchor })` makes the element you render the card, with its look: a native manual popover in the top layer, positioned, dismissed with Escape or a press outside, and the card the trigger's hover and focus reach. The options are [Popover's placement options](popover.md): `side` (`'bottom'`), `sideOffset` (`4`), `align` (`'center'`), `alignOffset` (`4`, as shadcn sets it), `collisionPadding` (`5`), `collisionBoundary`, `collisionAvoidance` and `anchor`. It renders the same data attributes and CSS variables, never grows wider or taller than the room beside the trigger, and scrolls what doesn't fit. It keeps an `id` you give it. Its look is a rule of its own, so a `css()` you mix in after it wins. Any element works, such as a `<span>` inside a paragraph, as Inline Citation does.

### `hoverCard.Portal`

Moves the card it holds to the end of the page once the script runs, or of the dialog or popover around the trigger, as Base UI's does, and keeps Tab moving from the trigger into the card. Leave it out to keep the card where you put it, right after the trigger.

### `HoverCardOpenChangeEvent` and `onHoverCardOpenChange()`

Dispatched on the card before it opens or closes, with `open`, `reason` and `cause`. Cancelable, and it bubbles, so compare `event.target` when you listen around several cards. `reason` is `'trigger-hover'`, `'trigger-focus'`, `'focus-out'`, `'escape-key'`, `'outside-press'`, `'parent-dismissed'` or `'trigger-removed'`. `onHoverCardOpenChange(listener)` is its mixin.

## Composition

- **What it's for.** A hover card adds a preview for people who can see it; it has no role and isn't announced. Keep everything it shows reachable behind the link too.
- **Keyboard.** Focus on the link opens the card, also while a hover delay runs. It stays in the document after the link while hidden, so Tab moves into its links next, and the card stays open while focus is inside. Escape from inside the card closes it and puts focus back on the link.
- **Hovering the card.** The pointer can cross the gap from the link to the card, and back, without closing it, also with no close delay.
- **Touch.** Touch never opens the card, so the first tap follows the link. Base UI may open it on touch.
- **Inside a popover.** A press in the card counts as inside the popover, and Escape closes the card first.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `HoverCard` on Base UI's `PreviewCard.Root` | `hoverCard.Context` | `open` and `defaultOpen` |
| Root `onOpenChange` | `HoverCardOpenChangeEvent` on the card | |
| Root `actionsRef`, `onOpenChangeComplete`, `handle`, `triggerId`, `defaultTriggerId`, Trigger `payload` | Not ported | One trigger per card; `top-layer.ts` ends the exit on its own, so nothing waits for it |
| `HoverCardTrigger` on `PreviewCard.Trigger` | `hoverCard.trigger()` on the link you render | Replaces `render`; the options are the trigger's props |
| Trigger `delay`, `closeDelay` | Same, with Base UI's defaults of 600 and 300 | |
| Hover with Base UI's safe polygon | `hover-intent.ts`: a bridge across the gap the size of both boxes | Simpler than a polygon; diagonal moves rely on the close delay |
| Focus opens it | Same, on keyboard focus only (`:focus-visible`) | A click that focuses the link doesn't |
| `HoverCardContent` on `Portal`, `Positioner` and `Popup` | `hoverCard.content()` on the element you render, a native popover, inside `hoverCard.Portal` | Same placement options and defaults as shadcn. Once its client entry runs, `hoverCard.Portal` moves it into the body, or the dialog, popover or form around its trigger, or an element marked with `data-portal-container`. Without it, the card stays where you put it |
| Classes in `style-vega.css` | Same measures and colors | `ring-1` becomes a border, drawn in `CanvasText` in forced colors; `w-64` stays within the room on screen |
| Fade, zoom and slide in, fade and zoom out | `popupMotion()` from `styles.ts` | As in Popover; a hover while it closes keeps it open |
| `PreviewCard.Arrow`, `Backdrop`, `Viewport` | Not ported | shadcn's hover card doesn't draw them |
| Docs: lead preview and Basic (`hover-card-demo`), Sides, RTL | `HoverCardBasic`, `HoverCardSides`, `HoverCardRtl`, in the reference's order and with its text | The demo's trigger is a Button styled as a link, as the reference renders it. The parity comparison is in `docs/component-parity/hover-card.md` (#252) |
| Docs: Trigger Delays, Positioning | `HoverCardDelays`, and `side` and `align` on `hoverCard.content()` | The reference shows these as code only; `HoverCardDelays` runs them |
| Example: In Dialog | Not ported | A hover card inside a popover is tested instead |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit:

- The trigger is a native link that navigates as always, also on the first tap; touch opens no card.
- The card opens after its delay under a resting pointer, not when the pointer leaves first, and after Base UI's 600ms by default.
- The pointer can cross to the card and use its link; the card closes once the pointer leaves both, after the close delay.
- Keyboard focus opens it at once; focus can move into its links; it closes when focus leaves both.
- Escape and a press elsewhere close it, and the open-change event names the reason. Escape from a link in the card puts focus back on the trigger; a press elsewhere leaves focus where it went.
- Its trigger removed while open closes it; a delay running when it unmounts opens nothing.
- axe-core finds no WCAG 2.2 A or AA violation with one open, in both themes; its border is drawn in `CanvasText` in forced colors.

Not checked, so not claimed:

- Screen readers weren't tested; the card isn't meant to be announced.
- Safari itself and Windows forced colors weren't tested.
- This isn't an accessibility certification.
