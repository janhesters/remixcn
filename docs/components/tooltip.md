# Tooltip

A short description of its trigger. Hover and keyboard focus open it, Escape and a press elsewhere close it, and touch never opens it. The trigger's `aria-describedby` points at the tooltip's text, which stays in the document while hidden, so the description works before any script runs and while the tooltip is closed.

- Source: `registry/ui/tooltip.tsx`, with its roles' behavior in `registry/lib/tooltip-roles.tsx`: `tooltip.trigger()` and `tooltip.content()` pass `tooltip.Context` to its mixins, and add the tooltip's look. Needs `registry/lib/theme.css`, `styles.ts`, `tooltip-roles.tsx`, `popup.tsx`, `portal.tsx`, `state.ts` and `top-layer.ts`, and through `popup.tsx` `layer.ts`, `anchor-position.ts`, `hover-intent.ts`, `focus-scope.ts` and `modal.ts`.
- Examples: `registry/examples/tooltip-example.tsx`. Run them with `bun run overlays`.
- Upstream: shadcn/ui [`tooltip.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/tooltip.tsx), its [docs](https://ui.shadcn.com/docs/components/base/tooltip), and [Base UI Tooltip](https://base-ui.com/react/components/tooltip.md).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

<tooltip.Context>
  <button type="button" mix={[button({ variant: 'outline' }), tooltip.trigger()]}>Archive</button>
  <tooltip.Portal>
    <div mix={tooltip.content()}>Moves the invoice to the archive</div>
  </tooltip.Portal>
</tooltip.Context>
```

You render the trigger and the content, and attach the roles with `mix`. The roles run in the browser inside your client entry. shadcn asks for a `TooltipProvider` around the app; here `tooltip.GroupContext` is optional, and goes inside your client entry when you want one.

## API

### `tooltip.GroupContext`

Shares delays among the tooltips inside it, and opens the next one at once while one is open or just closed, as shadcn's `TooltipProvider` does. Tooltips outside a group share one with the same defaults. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `delay` | `number` | `0` | Milliseconds before a tooltip opens on hover, as shadcn's provider sets it |
| `closeDelay` | `number` | `0` | Milliseconds before it closes once the pointer has left |
| `timeout` | `number` | `400` | The next tooltip opens at once if the last one closed less than this ago |

### `tooltip.Context`

Holds whether the tooltip is open, which its trigger and content share. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | Whether it's open, for a tooltip you control |
| `defaultOpen` | `boolean` | `false` | Whether it starts open |
| `disabled` | `boolean` | `false` | Whether hover and focus leave it closed. A disabled tooltip closes, and its trigger renders `data-trigger-disabled` |
| `disableHoverablePopup` | `boolean` | `false` | Whether it closes as the pointer leaves the trigger, instead of staying while the pointer is on it |
| `trackCursorAxis` | `'none' \| 'x' \| 'y' \| 'both'` | `'none'` | Which axes it follows the pointer on once hover opened it. On the other axes, and when keyboard focus opened it, it points at the trigger. With `'both'`, the pointer passes through it, so it closes as the pointer leaves the trigger |

### `tooltip.trigger()`

`tooltip.trigger({ delay, closeDelay, closeOnClick, describe })` makes the focusable element you render the trigger, such as a button, a link or a button that stays focusable while disabled: `<button disabled mix={[button({ focusableWhenDisabled: true }), tooltip.trigger()]}>`. It stacks with other mixins on the same element, such as another popup's trigger. It adds the content's id to the element's `aria-describedby`, keeping yours, and renders `data-popup-open` while open. Disable the tooltip with the Context's `disabled`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `delay` | `number` | the group's `delay` | Milliseconds before it opens on hover. Keyboard focus opens it at once |
| `closeDelay` | `number` | the group's `closeDelay` | Milliseconds before it closes once the pointer has left |
| `closeOnClick` | `boolean` | `true` | Whether a click closes it until the pointer or focus comes back |
| `describe` | `boolean` | `true` | Whether the trigger's `aria-describedby` points at the tooltip. Turn it off when the tooltip only shows the trigger's own name, as a sidebar collapsed to icons does, so screen readers don't hear it twice |

### `tooltip.content()`

`tooltip.content({ side, sideOffset, align, alignOffset, collisionPadding, collisionBoundary, collisionAvoidance, anchor })` makes the element you render the tooltip, with its look: `role="tooltip"`, a native manual popover in the top layer, with an arrow drawn in its own `::before` that points at the trigger. The options are [Popover's placement options](popover.md), with `side` defaulting to `'top'`, `sideOffset` to `4` and `alignOffset` to `0`. It keeps an `id` you give it, which the trigger's `aria-describedby` names on the server and once it runs, and otherwise makes one. It's as wide as its text, up to 20rem and the room on screen. Its look is a rule of its own, so a `css()` you mix in after it wins.

Keep it to text. A tooltip only describes its trigger, and nothing in it can take focus; use a Popover for links or buttons.

### `tooltip.Portal`

Moves the content it holds to the end of the page once the script runs, or of the dialog or popover around the trigger, as Base UI's does. Leave it out to keep the content where you put it.

### `TooltipOpenChangeEvent` and `onTooltipOpenChange()`

Dispatched on the content before the tooltip opens or closes, with `open`, `reason` and `cause`. Cancelable, and it bubbles, so compare `event.target` when you listen around several tooltips. `reason` is `'trigger-hover'`, `'trigger-focus'`, `'trigger-press'`, `'focus-out'`, `'escape-key'`, `'outside-press'`, `'parent-dismissed'`, `'trigger-removed'`, or `'none'` when another tooltip of its group opened. `onTooltipOpenChange(listener)` is its mixin. Also exported: the types, `TooltipTrackCursorAxis` among them.

## Composition

- **Icon buttons.** Name the action with `aria-label`; the tooltip describes it. Don't repeat the name in the tooltip.
- **Disabled buttons.** Pass `focusableWhenDisabled: true` to `button()` beside `tooltip.trigger()`, so keyboard users reach the tooltip that says why. shadcn wraps the button in a span instead, which keyboard focus never reaches.
- **Links.** Put `tooltip.trigger()` on a native link. It navigates as always, also on the first tap.
- **Hovering the tooltip.** The pointer can move onto the tooltip without closing it, as WCAG 1.4.13 asks, unless `disableHoverablePopup` is set or it follows the pointer on both axes.
- **Following the pointer.** `trackCursorAxis` keeps a tooltip that hover opened at the pointer on the axes it names, such as along a wide timeline with `'x'`. Placement still flips and shifts it into the room there is, and on the other axes it stays with the trigger as the page scrolls. It starts from the pointer anew each time it opens; when the option changes while it's open, it waits at the trigger for the next move.
- **Inside a popover.** Escape closes the tooltip first.
- **After Escape.** Escape, or a press elsewhere, keeps it closed while the pointer and focus stay where they are: the pointer resting on the trigger or the tooltip, also a tooltip that covers its trigger and uncovers it as it goes, and keyboard focus on the trigger, don't open it again. The pointer opens it once it leaves the trigger and comes back, and focus once it leaves and returns. A pointer that was elsewhere at Escape opens it with its first hover. A controlled tooltip that cancels the close stays open, and its hover and focus keep counting.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `TooltipProvider` on `Tooltip.Provider`, with shadcn's `delay={0}` | `tooltip.GroupContext` | Optional: tooltips outside one share a default group |
| Provider `delay`, `closeDelay`, `timeout` | Same | |
| `Tooltip` on `Tooltip.Root` | `tooltip.Context` | `open`, `defaultOpen`, `disabled`, `disableHoverablePopup` |
| Root `onOpenChange` | `TooltipOpenChangeEvent` on the content | |
| Root `trackCursorAxis` | `trackCursorAxis` | Same values and default. A virtual anchor in `anchor-position.ts` measures the pointer on the tracked axes and the trigger on the others, in place of Floating UI's `useClientPoint`. With `'both'`, the content takes no pointer and isn't hoverable, as Base UI's positioner. `data-instant="tracking-cursor"` isn't ported: the motion runs only as it opens |
| Root `actionsRef`, `onOpenChangeComplete`, `handle`, `triggerId`, `defaultTriggerId`, Trigger `payload` | Not ported | One trigger per tooltip; `top-layer.ts` ends the exit on its own, so nothing waits for it |
| `TooltipTrigger` on `Tooltip.Trigger` | `tooltip.trigger()` on the element you render | Replaces `render`; the options are the trigger's props |
| Trigger `delay`, `closeDelay`, `closeOnClick` | Same, as `tooltip.trigger()` options | Defaults come from the group |
| Trigger `disabled` | `tooltip.Context`'s `disabled` | On the trigger, `disabled` is the native button's |
| `data-popup-open`, `data-trigger-disabled` | Same | |
| `TooltipContent` on `Portal`, `Positioner`, `Popup` and `Arrow` | `tooltip.content()` on the element you render, a native popover with its arrow in `::before`, inside `tooltip.Portal` | Same placement options and defaults as shadcn. Once its client entry runs, `tooltip.Portal` moves it into the body, or the dialog, popover or form around its trigger, or an element marked with `data-portal-container`. Without it, the content stays where you put it |
| Arrow's position from Floating UI | `--anchor-center-x` and `--anchor-center-y` from `anchor-position.ts` | It points at the trigger's center, 10px from the corners. `data-uncentered` isn't ported |
| `aria-describedby` while open | `aria-describedby` at all times | The hidden text still describes the trigger. `describe: false` leaves it out for a tooltip that repeats the trigger's name |
| Classes in `style-vega.css` | Same measures and colors, and the tighter end padding around a Kbd | An outline in `CanvasText` draws the edge in forced colors, where the arrow hides |
| Escape and a press elsewhere, from Base UI's dismissal | Same, and the hover and focus on it then no longer open it | After Remix UI's dismissal suppression in `tooltip.ts` at commit `9681e82` (#1054): a close that takes effect calls `dismiss()` in `hover-intent.ts`, which drops the pointer and keyboard focus on the trigger and the tooltip, the bridge across the gap and any pending change, and ignores the pointer entering the trigger until it moves off the trigger, since a tooltip that covered the trigger makes the browser send that entry to a pointer that never moved. Remix UI releases its one flag when either the pointer or focus leaves; RemixCN counts each again on its own, so the pointer leaving doesn't hand the tooltip back to the focus Escape dismissed. Remix UI's own dismissal on every press of the trigger stays Base UI's `closeOnClick`, which already worked this way. Remix UI lets presses elsewhere through to the page and closes only on Escape; RemixCN keeps Base UI's close on them. Its skip of the focus a window gets back isn't ported. Hover Card, Popover and the menus don't call it |
| Fade, zoom and slide in, fade and zoom out | `popupMotion()` from `styles.ts`, over `--duration-fast` | As in Popover, over 150ms. A closing tooltip leaves the layer stack, so Escape reaches what's under it, and a tooltip of the same provider that opens ends the previous one's motion at once, as Remix UI's tooltip does at commit `9681e82`. Whether a close moves is decided as it starts, from the group's state then, with the lazy exit callback of Remix UI's `animateExit()` (remix-run/remix#12481): a tooltip whose group already moved to another one hides at once, as Base UI's delay group switches instantly |
| Docs: lead preview (`tooltip-demo`), Side, With Keyboard Shortcut, Disabled Button, RTL | `TooltipBasic`, `TooltipSides`, `TooltipWithKeyboard`, `TooltipDisabled`, `TooltipRtl`, in the reference's order and with its text | `TooltipWithKeyboard` shows the shortcut with Kbd and names its icon button with `aria-label`. `TooltipDisabled` keeps the disabled button focusable instead of wrapping it in a span, so keyboard users reach the tooltip too. The parity comparison is in `docs/component-parity/tooltip.md` (#252) |
| Examples: With Icon, Long Content, On Link, Formatted, Toolbar | `TooltipWithIcon`, `TooltipLongContent`, `TooltipOnLink`, `TooltipFormatted`, `TooltipToolbar` | RemixCN's own, after the reference's |
| — | `TooltipToolbar` | A group with a delay: the next tooltip opens at once |
| — | `TooltipTrackCursor` | One trigger per axis that follows the pointer: across, up and down, and both |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit:

- The trigger's `aria-describedby` names the tooltip's text in the server HTML, with and without JavaScript, keeping the caller's own descriptions and only those with `describe: false`; the content has `role="tooltip"` and an arrow in its `::before`.
- Hover opens it after its delay, not when the pointer leaves first; keyboard focus opens it at once, also while a hover delay runs; Escape closes it with focus kept, and it reopens only when focus or the pointer comes back: the pointer resting on the trigger or the tooltip, or leaving it while focus stays, opens nothing, and an owner that cancels the close keeps its hover counting. The end-to-end test checks the same with a real mouse and keyboard, through the exit.
- The pointer can cross to the tooltip and rest on it, unless it isn't hoverable; a click on the trigger and a press elsewhere close it.
- The group opens the next tooltip at once and closes the one before.
- A disabled tooltip stays closed; a focusable disabled Button shows its tooltip on keyboard focus.
- Touch opens nothing, and a link trigger follows the first tap.
- Its trigger removed while open closes it; a delay running when it unmounts opens nothing.
- It shows in full inside a box that clips its overflow; its arrow points at the trigger when it shifts from the edge; inline sides mirror in right-to-left text.
- With `trackCursorAxis`, the same pointer moves move it only on the axes it tracks, and its arrow points at the pointer there; keyboard focus opens it at the trigger, and moves don't move it then; it still flips and shifts at the window's edges; it starts from the pointer anew when it opens again, and points at the trigger once the option goes, until the next move after it comes back; with `'both'`, the pointer passes through it and leaving the trigger closes it. The end-to-end test checks the same with real mouse moves.
- axe-core finds no WCAG 2.2 A or AA violation with one open, in both themes; its edge is drawn in `CanvasText` in forced colors.

Not checked, so not claimed:

- Screen readers weren't tested.
- Safari itself and Windows forced colors weren't tested.
- This isn't an accessibility certification.
