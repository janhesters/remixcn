# Popover

A non-modal dialog beside its trigger, in a native `popover` element in the top layer. A click opens it and moves focus inside, and with `openOnHover` the pointer resting on its trigger opens it too; Escape, a press elsewhere, focus leaving it and its trigger, and its close button close it. Escape and the close button return focus to the trigger.

- Source: `registry/ui/popover.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `state.ts`, `popup.tsx` and the helpers it builds on: `layer.ts`, `focus-scope.ts`, `modal.ts`, `anchor-position.ts`, `hover-intent.ts`, `portal.tsx` and `top-layer.ts`.
- Examples: `registry/examples/popover-example.tsx`. Run them with `bun run overlays`.
- Upstream: shadcn/ui [`popover.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/popover.tsx), its [docs](https://ui.shadcn.com/docs/components/base/popover), [Base UI Popover](https://base-ui.com/react/components/popover.md), and Remix's [`popover.ts`](https://github.com/remix-run/remix/blob/6ab529634e35cac4eff786b048800831d1c5cf99/packages/ui/src/popover.ts).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { popover } from '#remixcn/ui/popover.tsx'

<popover.Context>
  <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Payment terms</button>
  <popover.Portal>
    <div mix={popover.content({ align: 'start' })}>
      <div mix={popover.header()}>
        <h2 mix={popover.title()}>Payment terms</h2>
        <p mix={popover.description()}>Invoices are due 30 days after they are sent.</p>
      </div>
      <button mix={[button({ variant: 'outline', size: 'sm' }), popover.close()]}>Close</button>
    </div>
  </popover.Portal>
</popover.Context>
```

You render every element and give it its role through `mix` (R-1667). The roles stack with your other mixins, so one button can be a styled Button and the trigger at once. They run in the browser inside your client entry, like Button: they take your mixins, which can't cross from the server into an entry. Put the popover in a component you mark with `clientEntry(...)`, as the examples do.

## API

### `popover.Context`

Holds whether the popover is open, and the ids its trigger, content, title and description share. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | Whether it's open, for a popover you control. Update it from `PopoverOpenChangeEvent` |
| `defaultOpen` | `boolean` | `false` | Whether it starts open |
| `modal` | `boolean` | `false` | Whether the page behind it waits: it can't be scrolled or used, and focus stays in the popover and its trigger |
| `id` | `string` | the content's own id, else one the Context makes | The content's id, which the trigger names on the server too. A title or description without an id of its own takes `<id>-title` or `<id>-description` |

### `popover.Portal`

Renders the content at the end of the page once its client entry runs, as Base UI's Portal does. See [Where it renders](#composition). Content outside it renders in place.

### `popover.trigger(options?)`

Makes the element you render open and close the popover. On a `<button>`, it defaults to `type="button"` and opens the content natively with `popovertarget` before the script runs. It keeps the element's own `data-slot`, so `button()` before it keeps Button's.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `openOnHover` | `boolean` | `false` | Whether the pointer resting on the trigger opens it. Keyboard focus doesn't |
| `delay` | `number` | `300` | With `openOnHover`, milliseconds the pointer rests on the trigger before it opens |
| `closeDelay` | `number` | `0` | With `openOnHover`, milliseconds before a popover hover opened closes once the pointer has left it and the trigger |

A popover hover opened stays open while the pointer is on the trigger, the popover or the way between them, and closes once it leaves both, wherever focus is. It leaves focus where it is and isn't modal, even with `modal`. A click, Enter or Space on the trigger keeps it open as if pressed: focus moves inside, a `modal` popover turns modal, and leaving no longer closes it. Touch never hovers, so a tap opens it as a press. A trigger that's disabled, by its own `disabled`, a disabled `<fieldset>` around it, or `aria-disabled="true"`, doesn't open on hover. Hover leaves focus where it is also with an `[autofocus]` element inside, which a press then focuses. Escape and a press elsewhere close it as usual, also after a press made while the hover delay ran, and the pointer resting on the trigger opens it again only once it comes back. A controlled popover that its owner keeps open after a hover close request stays a hover popover, without focus moving or the page waiting.

The trigger renders `aria-haspopup="dialog"`, `aria-controls` with the content's id, `aria-expanded` once the popover runs, and `data-popup-open` while open.

### `popover.content(options?)`

Makes the element you render, such as a `<div>`, the popover: `role="dialog"` in the top layer, with the id its trigger names. An `id` of your own on it stays, and the trigger and close button name it, also on the server, unless the Context's `id` gives another. Its look comes first, so a `css()` you mix in after it wins. It takes:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-start' \| 'inline-end'` | `'bottom'` | The side of the trigger. Inline sides follow the text direction |
| `sideOffset` | `number` | `4` | The gap to the trigger, in pixels |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | The alignment along that side. Start and end follow the text direction |
| `alignOffset` | `number` | `0` | A shift away from the aligned edge, in pixels |
| `collisionPadding` | `number` | `5` | Space to keep from the viewport's edges, in pixels |
| `collisionBoundary` | `Element \| null` | | An element whose box also limits where it goes |
| `collisionAvoidance` | `{ side?: 'flip' \| 'none'; align?: 'shift' \| 'none'; fallbackAxisSide?: 'start' \| 'end' \| 'none' }` | flip, shift and `'end'` | Whether it flips to the other side and shifts along the edge to stay in view, and where it goes once neither side has room: `'end'` tries below, then above the trigger, or the end, then the start side, `'start'` the other order, and `'none'` stays |
| `anchor` | `Element \| { x, y, width?, height? } \| () => …` | the trigger | What to place it against instead |
| `initialFocus` | `HTMLElement \| (() => HTMLElement \| null) \| false` | first `[autofocus]` or tabbable element, else the popover | What to focus when it opens, or `false` to leave focus alone |
| `finalFocus` | `HTMLElement \| (() => HTMLElement \| null) \| false` | the trigger | What to focus when it closes, or `false` to leave focus alone |

It renders `data-open` or `data-closed`, and while open `data-side`, `data-align`, `data-anchor-hidden` while the trigger is scrolled out of view, and the CSS variables `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height` and `--transform-origin`. It's never wider or taller than the room beside the trigger, and scrolls what doesn't fit.

Its title names the dialog and its description describes it, through `aria-labelledby` and `aria-describedby`. On the server and until the script runs, the content names the ids the Context gives them, so the server HTML carries the links. When you give the title or description an `id` of your own, name it on the content with `aria-labelledby` or `aria-describedby`, so the link also holds before the script runs. Once it runs, it names the title and description that joined the Context as they mounted, wherever your own components render them, and drops a link whose part left. A label of your own on the content, `aria-label` or `aria-labelledby`, takes the title's place, and your own `aria-describedby` the description's.

### `popover.header()`, `popover.title()`, `popover.description()`

`popover.header()` stacks the title and description, on the element you render around them, such as a `<div>`. `popover.title()` makes your element, such as an `<h2>`, the heading that names the popover, and `popover.description()` your element, such as a `<p>`, the sentence that describes it. The title and description keep an `id` of your own, or take theirs from the Context.

### `popover.close()`

Makes the element you render close the popover with focus back on the trigger. On a `<button>`, it defaults to `type="button"` and closes the content natively with `popovertarget` before the script runs. Style it with `button()`.

### `PopoverOpenChangeEvent` and `onPopoverOpenChange()`

Dispatched on the content before the popover opens or closes, with `open`, the next state, `reason` and `cause`, the event that asked. It's cancelable: `preventDefault()` keeps the current state. It bubbles, so `onPopoverOpenChange()` on the content or any element around it hears it; a listener around a nested popover hears that one's too, so compare `event.target` with `event.currentTarget` when only its own counts.

```tsx
<div mix={[popover.content(), onPopoverOpenChange((event) => { open = event.open; handle.update() })]}>
```

`reason` is `'trigger-press'`, `'trigger-hover'` (the pointer arrived on or left a trigger with `openOnHover`), `'trigger-focus'`, `'close-press'`, `'escape-key'`, `'outside-press'`, `'focus-out'`, `'parent-dismissed'` (its parent popover closed) or `'trigger-removed'`.

### Also exported

The types `PopoverContextProps`, `PopoverTriggerOptions`, `PopoverContentOptions`, `PopoverOpenChangeReason` and `CollisionAvoidance`.

## Composition

- **Without JavaScript.** Until the popover runs, the trigger opens it natively with `popovertarget`, and the close button closes it the same way. The browser shows it in the middle of the screen, and Escape or a press elsewhere closes it. A popover the browser opened before the script ran stays open and moves beside its trigger. A page that renders a popover outside any client entry keeps the native behavior.
- **Open by default.** On the server and until the popover runs, it renders closed: nothing places it beside its trigger before then.
- **Stays in the document.** The content renders while closed, hidden, so the trigger's `aria-controls` always points at it and fields keep what you typed. Base UI unmounts it unless you ask it to keep it mounted.
- **Nested popovers.** Put one popover in another's content. Presses and focus in the inner one count as inside the outer one, Escape closes the inner one first, and a press outside both closes both.
- **Modal.** With `modal`, the rest of the page is inert and doesn't scroll. The trigger stays usable, so it can close the popover.
- **Where it renders.** Once its client entry runs, content inside `popover.Portal` renders through Remix's `Portal` into the body, or into the dialog, popover or form around its trigger, or an element marked with `data-portal-container`. So a nested popover and one inside a modal dialog stay usable, and a field in it still submits and resets with the form around its trigger. It keeps the `dir`, `lang` and `data-theme` it had beside its trigger, and Tab moves between it and the page as if it sat there. A listener or theme token on a wrapper around the trigger reaches it only once you mark that wrapper with `data-portal-container`, or set the token on the root or on the content with `mix`. Server HTML stays in place, and so does a popover that's open, focused or edited before the script runs. Without `Portal`, as in an app locked to a `remix/component` from before Remix 3.4.0, it renders in place.
- **Clipping.** The popover sits in the top layer, so a box with `overflow: hidden` around the trigger doesn't clip it.
- **Overrides.** A `css()` you mix in after `popover.content()` renders after the content's own rule, so it wins, as in `mix={[popover.content(), css({ width: '10rem' })]}`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Popover` on Base UI's `Popover.Root` | `popover.Context` | Renders no element |
| Root `open`, `defaultOpen` | Same | |
| Root `onOpenChange` | `PopoverOpenChangeEvent` on the content, with `onPopoverOpenChange()` | Cancelable, like `eventDetails.cancel()`, and bubbling |
| Root `modal` | `modal: boolean` | `'trap-focus'` isn't ported: `inert` traps focus and blocks the page together |
| Root `actionsRef`, `onOpenChangeComplete` | Not ported | `top-layer.ts` ends the exit on its own, so nothing waits for it |
| Root `handle`, `triggerId`, `defaultTriggerId`, Trigger `payload` | Not ported | One trigger per popover |
| `PopoverTrigger` on `Popover.Trigger` | `popover.trigger()` on your element | Your own element replaces `render` and `nativeButton` |
| Trigger `openOnHover`, `delay`, `closeDelay` | Same, with Base UI's defaults: off, 300 ms and 0 ms | The pointer's safe path and timers come from `hover-intent.ts`. A press keeps a popover hover opened, as Base UI's `stickIfOpen`. Hover opening skips the focus manager and the modal backdrop, as Base UI's popup does for `'trigger-hover'` |
| Trigger `data-popup-open` | Same | `data-pressed` isn't ported |
| `PopoverContent` on `Portal`, `Positioner` and `Popup` | `popover.Portal` around your element with `popover.content()`, a native popover, rendered through `portal.tsx` | The positioner's props are `popover.content()`'s options. Once its client entry runs, Remix's `Portal` renders it into the body, or the dialog, popover or form around its trigger, or an element marked with `data-portal-container`, which stand in for `container`. Server HTML, and content that's open, focused or edited before hydration, stays in place. Without `Portal`, it renders in place |
| Positioner `side`, `align`, `sideOffset`, `alignOffset` | Same, with shadcn's defaults | Offsets are numbers; the offset functions aren't ported |
| Positioner `collisionPadding`, `collisionBoundary`, `anchor` | Same | `collisionBoundary` takes an element |
| Positioner `collisionAvoidance` | `side: 'flip' \| 'none'`, `align: 'shift' \| 'none'`, `fallbackAxisSide: 'start' \| 'end' \| 'none'` | The same defaults, so a popover without room beside its trigger opens below it at its own width. Shifting on the side axis and flipping only the alignment aren't ported |
| Positioner `sticky`, `positionMethod`, `disableAnchorTracking`, `arrowPadding` | Not ported | Always fixed, tracked, and hidden while the anchor is out of view |
| Popup `initialFocus`, `finalFocus` | Same | Elements, functions or `false`; the interaction-type function form isn't ported |
| `data-open`, `data-closed`, `data-side`, `data-align`, `data-anchor-hidden`, CSS variables | Same | `data-starting-style`, `data-ending-style` and `data-instant` aren't ported |
| `PopoverHeader`, `PopoverTitle`, `PopoverDescription` | `popover.header()`, `popover.title()`, `popover.description()` on your elements | Title and description join the Context as they mount and link to the dialog through `aria-labelledby` and `aria-describedby` |
| Base UI's `Popover.Close` | `popover.close()` on your element | shadcn doesn't export one |
| `Popover.Arrow`, `Backdrop`, `Viewport` | Not ported | shadcn's popover doesn't draw them |
| Classes in `style-vega.css` | Same measures and colors | `ring-1` becomes a border, drawn in `CanvasText` in forced colors; `w-72` stays, within the room on screen |
| Fade, zoom and slide in, fade and zoom out | `popupMotion()` from `styles.ts` | The same: it fades and grows from 95% out of its trigger, 8px closer to it, and fades and shrinks as it closes, over 100ms. `anchor-position.ts` measures the box without that motion, so the popup doesn't jump. `top-layer.ts` keeps the closing popup shown, `inert` and where it was, also while its trigger scrolls, until its transitions end, as Remix UI's popover does at commit `9681e82`; a popover the browser opened before the script ran closes at once |
| Docs: lead preview (`popover-demo`), Basic, Align, With Form, RTL | `PopoverDemo`, `PopoverBasic`, `PopoverAlignments`, `PopoverWithForm`, `PopoverRtl`, in the reference's order and with its text | The demo names its dialog with `popover.title()`, where the reference's has a plain heading and no name. The parity comparison is in `docs/component-parity/popover.md` (#252) |
| Example: Sides | `PopoverSides` | |
| Example: In Dialog | `PopoverNested`, `PopoverModal` | No dialog example |
| — | `PopoverControlled` | The open-change event and an outside button |
| Base UI demo: Open on hover | `PopoverOpenOnHover` | |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The trigger is a button with `aria-haspopup="dialog"`, `aria-controls` and `aria-expanded`; the content is a dialog named by its title and described by its description, in the server HTML too.
- Enter and a click open it with focus on the first field; Tab moves through it; Escape closes it with focus back on the trigger; Tab out of it, and Shift+Tab out through the trigger, close it with focus where it went; the close button returns focus. Focus returns as it closes, not after its fade, and only while it's on the page's body or inside the popover or a popup opened from it, portaled or in a shadow tree: a press or focus move onto an outside button during the fade keeps focus there.
- With `openOnHover`, the pointer opens it after the delay without moving focus, the way into it keeps it open, leaving closes it after the close delay, and coming back cancels that; a quick pass, keyboard focus, touch and a disabled trigger open nothing; a press or Enter keeps it open with focus inside, and Escape's close holds after a press made during the delay; an `[autofocus]` element inside doesn't take focus on hover; a trigger in a disabled fieldset opens nothing; it stays non-modal until pressed, also when a controlled owner keeps it open after a close request; a controlled owner hears `'trigger-hover'`.
- A press outside closes it without pulling focus back; a press in a nested popover keeps the outer one open, and Escape closes the nested one first.
- On a touch screen, a tap on plain content outside closes it once and leaves focus on its trigger, or where `finalFocus` says, also after the mouse events the browser sends for that tap, so Tab goes on from there. A tap on a field moves focus to the field, and a touch that scrolls or is canceled leaves it open (#1599).
- `initialFocus={false}` leaves focus on the trigger; `finalFocus` picks where focus goes, or nowhere.
- A modal popover makes the page inert and stops scrolling until it closes.
- Without JavaScript, the trigger and close button open and close it natively; a popover opened that way before the script ran stays open after hydration, beside its trigger.
- It follows its trigger in a scrolling box and hides while the trigger is out of view; a box that clips its overflow doesn't clip it; it flips at the viewport's edge, and on a phone opens below its trigger at its own width where neither side has room; start alignment mirrors in right-to-left text.
- Its trigger removed while open closes it, with focus on a neighbor.
- axe-core finds no WCAG 2.2 A or AA violation with one open, in both themes.
- An open popover fits a 320px viewport with text at 200%, and scrolls what doesn't fit.
- Without reduced motion it grows, slides and fades in from its trigger, and shrinks and fades out where it was; meanwhile it takes no presses, focus or Tab, a reopen keeps it, and with no motion it hides at once; its border is drawn in `CanvasText` in forced colors.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows.
- This isn't an accessibility certification.
