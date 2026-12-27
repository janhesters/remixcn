# Dialog

A window over the page, modal or not, built on the native `<dialog>` element. Alert Dialog and Sheet are its looks: `alertDialog.content()` and `sheet.content()` take the place of `dialog.content()`.

- Source: `registry/ui/dialog.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `state.ts`, `layer.ts`, `focus-scope.ts`, `modal.ts`, `native-dialog.ts`, `top-layer.ts` and `portal.tsx`. The examples add `registry/ui/button.tsx` and `registry/lib/icons.tsx` for the buttons' look and the close icon.
- Examples: `registry/examples/dialog-example.tsx`. Run them with `bun run dialog-examples`.
- Upstream: shadcn/ui [`dialog.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/dialog.tsx), its [docs](https://ui.shadcn.com/docs/components/base/dialog), and [Base UI Dialog](https://base-ui.com/react/components/dialog.md).

## Usage

```tsx
import { XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { dialog } from '#remixcn/ui/dialog.tsx'

<dialog.Context>
  <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Edit customer</button>
  <dialog mix={dialog.content()}>
    <div mix={dialog.header()}>
      <h2 mix={dialog.title()}>Edit customer</h2>
      <p mix={dialog.description()}>Change the billing contact of Acme Labs.</p>
    </div>
    …
    <div mix={dialog.footer()}>
      <button mix={[button({ variant: 'outline' }), dialog.close()]}>Cancel</button>
    </div>
    <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
      <XIcon label="Close" />
    </button>
  </dialog>
</dialog.Context>
```

You render every element and mix in its role (R-1667). The close button in the corner is yours too: write its name, and put it last, so focus starts on the dialog's first field.

## How it runs

- **A native dialog.** `dialog.content()` and `dialog.surface()` go on your `<dialog>`. A modal dialog opens with `showModal()`, which puts it in the browser's top layer, above every stacking context, makes the rest of the page inert, and draws its `::backdrop`, the overlay. So it needs no focus guards. The shared helpers add what the element lacks: Escape and outside presses for the topmost layer only (`layer.ts`), initial focus, return focus with a fallback and a Tab trap (`focus-scope.ts`), and the scroll lock (`modal.ts`).
- **On the server.** A closed dialog renders as a closed `<dialog>`: it takes no space, no tab stop and no place in the accessibility tree. Its trigger and close buttons carry invoker commands, `commandfor` with `command="show-modal"` or `command="close"`. In browsers with invoker commands (Chrome and Edge 135, Firefox 144, Safari 26.2 and later), the dialog opens modally, closes from its buttons and Escape, and submits its form before any script runs, also on a page that renders it outside any client entry. In older browsers the trigger does nothing until the script runs, and the content stays hidden.
- **Starts open.** A dialog whose `dialog.Context` has `defaultOpen` or `open` renders the `open` attribute on the server, so it reads without a script, as a dialog that isn't modal. Once it runs in the browser it becomes modal.
- **In the browser.** The parts run inside your client entry, as the examples do. They aren't client entries themselves: Remix serializes an entry's props to JSON, which drops your handlers and mixins, and renders an entry's component children to static HTML, which would freeze the dialog's content. Once running, `dialog.Context` owns the open state: the triggers and close buttons cancel their native commands and ask the Context instead, so each change goes out as a `DialogChangeEvent` on the dialog first.
- **Where it renders.** A modal dialog renders where you put it: the top layer shows it above everything. Wrap a dialog that isn't modal in `dialog.Portal`: once its client entry runs, in Remix 3.4.0 and later, the `<dialog>` then renders through Remix's `Portal` into the end of the body, as Base UI's portal does, or into the dialog, popover or form around it, or an element marked with `data-portal-container` (`portal.tsx`). So a form around the dialog still owns its fields, a dialog or popover opened from it stays inside its modal subtree, and a listener on a marked wrapper still hears it. It keeps the `dir`, `lang` and `data-theme` it had where you declared it, and Tab leaves a dialog that isn't modal for the page after that place. A listener or theme token on an unmarked wrapper around it no longer reaches it: set tokens on a marked wrapper or the dialog's own rule. It decides once, when it starts to run: a dialog the browser opened, focused or took input in before the script ran stays where it is, with the focus a control inside it holds and its fields, while focus on the dialog itself moves to its first field, as on any open, and one the browser opened stays open, so an uncontrolled Context takes it as open and a controlled owner hears a `DialogChangeEvent` with `open` and the reason `none`. A dialog the browser renders first, such as the Sidebar's sheet once the window narrows, renders only a hidden anchor where you declared it, then mounts once, where it goes, before it opens. The server marks its dialog with `data-server-rendered` until the browser takes it over, so a render tells the two apart: while a marked dialog inside a client entry still waits to hydrate, a new dialog starts in place, closed, and moves before it opens. A marked dialog the page renders outside every client entry never hydrates, so it doesn't count. Without `Portal`, as in an app locked to a `remix/component` from before Remix 3.4.0, it renders in place.

## API

`dialog` holds the Context, the Portal and the mixin of each role.

### `dialog.Context`

Holds the open state the parts share and renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | The open state, for a dialog you control. Render the new value from `DialogChangeEvent` |
| `role` | `'dialog' \| 'alertdialog'` | `'dialog'` | `alertdialog` gives the dialog that role, keeps it modal whatever `modal` says, and turns `disablePointerDismissal` on by default, as Alert Dialog needs |
| `defaultOpen` | `boolean` | `false` | The first open state, for a dialog that keeps its own |
| `modal` | `boolean` | `true` | Whether the page is inert behind the dialog, with Tab kept inside and scrolling stopped. A dialog that isn't modal also closes when focus leaves it |
| `disablePointerDismissal` | `boolean` | `false`, `true` for `alertdialog` | Keeps it open on presses outside, and, when it isn't modal, when focus leaves it |

### Events

- `DialogChangeEvent` proposes that the dialog open or close, before it does. It's dispatched on the dialog, or on the trigger while there's none, bubbles and is cancelable: `preventDefault()` keeps the current state. It holds `open`, the next state, `reason`, the `cause`, the event that asked, and the `trigger` that opened the dialog. `onDialogChange(listener)` listens on the element it's mixed into, such as the dialog, and inside it: compare `event.target` with `event.currentTarget` to skip a nested dialog's.
- `DialogChangeCompleteEvent` tells that an opening or closing finished, after the transitions of the dialog and its backdrop. `onDialogChangeComplete(listener)` listens for it.

The reasons are Base UI's `trigger-press`, `close-press`, `outside-press`, `escape-key` and `focus-out`, plus `close-request` (a close request that isn't Escape, such as the Android back gesture), `parent-dismissed` (the dialog around it closed), `action-press` (no RemixCN part reports it since Alert Dialog's action became a plain button in #909; it stays for owners that compare with it and for parts you build), `swipe` (a Drawer swiped closed) and `none` (the page closed the native dialog itself, such as a form with `method="dialog"`).

### `dialog.trigger()`

Goes on a native `<button>` that opens the dialog, as many as you need inside the Context. It brings no look; mix in `button({ variant: 'outline' })` for one. It writes `type="button"`, `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`, `data-popup-open` while open, `data-disabled`, the invoker command and `data-slot="dialog-trigger"` unless you write another slot. A trigger of a dialog that isn't modal toggles it. `preventDefault()` in a click handler you mix in before it cancels the opening.

### `dialog.content(options)` and `dialog.surface(options)`

Go on your native `<dialog>`. `dialog.surface()` makes it the dialog of its Context without a look: the id its triggers name, `aria-labelledby` and `aria-describedby` for its title and description, `data-open` or `data-closed`, `data-nested` inside another dialog, and the behavior. `dialog.content()` adds Dialog's look, in the middle of the screen, and `data-slot="dialog-content"`. Alert Dialog's `alertDialog.content()`, Sheet's `sheet.content()` and Drawer's `drawer.content()` put their own look on `dialog.surface()`. With the Context's `alertdialog` role, it writes `role="alertdialog"`. `aria-label` or your own `aria-labelledby` replaces the title.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `initialFocus` | `HTMLElement \| (() => HTMLElement \| null) \| false` | first `[autofocus]` or tabbable element | What to focus on open. A dialog opened by touch focuses itself, so no virtual keyboard opens |
| `finalFocus` | the same | the trigger that opened it, else its first trigger, else a neighbor | What to focus on close |

### `dialog.close(options)`

Goes on a native `<button>` that closes the dialog, with the reason `close-press`. Unstyled, like the trigger. Write its name: visible text, or text only screen readers read beside an icon. `{ corner: true }` places it in the dialog's top end corner, as shadcn's close X sits, and the first line of `dialog.header()`, usually the title, leaves room for it.

### `dialog.header()`, `dialog.footer()`, `dialog.title()`, `dialog.description()`

A column for the title and description; the actions, in a column on a narrow screen and a row at the end from 40rem, in a muted band; the heading that names the dialog; and the paragraph that describes it. The title and description take their ids from the Context. The title's line height is `--dialog-title-line-height`, 1 by default, which Alert Dialog and Sheet set on their surface.

### `dialog.Portal`

Renders the `<dialog>` inside it at the end of the body once it runs, or in the dialog, popover or form around it, as Base UI's portal does. Use it for a dialog that isn't modal, which shows in the page, so a box around it that clips or scrolls can't cut it off. A modal dialog needs none.

### Also exported

- `dialogOverlayStyles`, `dialogSurfaceStyles`, `centeredDialogStyles` and `dialogFooterBandStyles`: style objects for `css()`, from the backdrop alone to the whole centered surface and the footer's band. `descriptionLinkStyles` underlines the links in a description.
- `getDialogState(handle, part)` returns the nearest Context's `DialogState`: the open state, ids, trigger, surface and `setOpen()`. Parts you build on Dialog read it.
- The types `DialogRole`, `DialogContextProps`, `DialogState`, `DialogChangeReason`, `DialogChangeRequest`, `DialogButtonProps`, `DialogCloseOptions`, `DialogSurfaceOptions` and `DialogPortalProps`.

## Composition

- **Triggers and close buttons** are your native buttons. Style them with `button()` beside the role's mixin. A native button with `button()` and your own `on('click')` works too, for actions that aren't open or close.
- **Forms.** A modal dialog stays where you render it in the document, and `dialog.Portal` keeps one that isn't modal in the form around it, so its fields belong to a form around it and a submit button sends them, also without a script. A form inside with `method="dialog"` closes it natively, with the reason `none`, and that closing and the next opening each report `DialogChangeCompleteEvent` once, as any other does.
- **Controlled.** Pass `open` to `dialog.Context` and render the new value from `onDialogChange()` on the dialog. When you keep the old value, the dialog stays as it was, also after a native close.
- **Several triggers** sit inside one Context. Focus returns to the one that opened the dialog.
- **Nested.** A `dialog.Context` and its dialog inside another dialog open above it. Escape and outside presses close the inner one first, closing the outer one closes the inner one, and the inner one draws no second backdrop.
- **Popovers and menus** built on `layer.ts` inside the dialog close first on Escape, and focus in them counts as inside.
- **Long content.** Put it in a scroll region of its own, such as `maxHeight: '50vh'; overflowY: 'auto'`, so the title and footer stay in view. Give the region `tabIndex={0}`, a role and a name, so the keyboard can scroll it. Without one, the whole dialog scrolls once it reaches the screen's height.
- **Overrides.** A `css()` you mix in after `dialog.content()` renders after the dialog's own rule, so it wins, for example `mix={css({ '@media (min-width: 40rem)': { maxWidth: '40rem' } })}`. Change the overlay with `'&::backdrop'` in that rule.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Dialog` on Base UI's `Dialog.Root` | `dialog.Context` | Renders no element |
| `open`, `defaultOpen`, `onOpenChange(open, eventDetails)` | `open` and `defaultOpen` on `dialog.Context`; `DialogChangeEvent` with `onDialogChange()` | The event has `open`, `reason`, `cause` and `trigger`, and `preventDefault()` cancels it. `allowPropagation` and `preventUnmountOnClose` aren't needed: the dialog stops no events and never unmounts its content |
| `onOpenChangeComplete` | `DialogChangeCompleteEvent` with `onDialogChangeComplete()` | After the finite transitions and animations of the native dialog and its backdrop, once per opening or closing: a child's animation, such as a spinner's, never holds it, and a newer opening or closing supersedes it, as in Remix UI's dialog |
| `modal: true \| false` | Same | `showModal()` or `show()`. Changing it while open switches the native dialog and its focus trap, and keeps focus where it was |
| `modal: 'trap-focus'` | Not ported | A native modal dialog can't trap focus without making the page inert. Use `true` or `false` |
| `disablePointerDismissal` | Same | Also keeps a dialog that isn't modal open when focus leaves it, as in Base UI |
| `actionsRef` (`close`, `unmount`) | Not ported | Control `open` instead. The content stays mounted, so there's nothing to unmount |
| `handle`, `Dialog.createHandle()`, detached triggers, `payload`, function children | Not ported | Triggers sit inside the Context. For a dialog opened from elsewhere, control `open` from your own state, which can also hold what the payload held |
| `triggerId`, `defaultTriggerId` | Not needed | Focus returns to the trigger that opened the dialog, without ids |
| `Dialog.Trigger` | `dialog.trigger()` on your native button | `aria-haspopup="dialog"`, `aria-expanded`, `data-popup-open`, `data-disabled` |
| `render`, `nativeButton` | Not needed | You render the native button and mix in `button()` for its look |
| `Dialog.Portal`, `DialogPortal` | The top layer, and `dialog.Portal` through `portal.tsx` once it runs | A modal dialog paints above everything, wherever you render it. Once its client entry runs, `dialog.Portal` renders a dialog that isn't modal into the body, or the dialog, popover or form around it, or an element marked with `data-portal-container`, which stand in for `container`. Server HTML, and a dialog that's open, focused or edited before hydration, stays in place. The closed content stays in the document as a closed `<dialog>`, which replaces `keepMounted`. A dialog that isn't modal stays in the page with `z-index: 50`, so an ancestor with a transform or a filter can clip it |
| `Dialog.Backdrop`, `DialogOverlay` | The native `::backdrop`, drawn by `dialogOverlayStyles` | shadcn's `bg-black/10` and `backdrop-blur-xs`, with the same fade. Restyle it with `'&::backdrop'` |
| `forceRender` on the backdrop | Not ported | Nested dialogs draw a transparent backdrop, as Base UI's default. Style `'&[data-nested]::backdrop'` to draw one |
| `Dialog.Popup` | `dialog.surface()` on your `<dialog>`, styled by `dialog.content()` | |
| `initialFocus`, `finalFocus` | Same, as an element, a function or `false` | Base UI passes the interaction type to the function. RemixCN handles its touch case itself: a dialog opened by touch focuses itself |
| `data-open`, `data-closed`, `data-nested` | Same | |
| `data-nested-dialog-open`, `--nested-dialogs` | Not set | Style a dialog with an open nested dialog with `:has(dialog[data-nested][open])` |
| `data-starting-style`, `data-ending-style` | `@starting-style` and transitions with `transition-behavior: allow-discrete` | So the attributes aren't needed. Firefox can't keep a closing dialog in the top layer during its fade-out, which takes 100ms |
| `Dialog.Viewport` | Not ported | The dialog scrolls itself once it reaches the screen's height |
| `Dialog.Title`, `Dialog.Description` | `dialog.title()` and `dialog.description()` on your heading and paragraph | The dialog points to them with `aria-labelledby` and `aria-describedby` |
| `Dialog.Close` | `dialog.close()` on your native button | |
| `DialogContent` `showCloseButton` | Your button with `dialog.close({ corner: true })` | The examples write a ghost `icon-sm` button with an X and the hidden text "Close", last in the dialog |
| `DialogFooter` `showCloseButton` | Your button with `dialog.close()` in the footer | The examples write an outline Close button |
| `cn-dialog-*` classes in `style-nova.css`, shadcn's default style (#232) | The same measures in one `css()` rule per part: `p-4`, `gap-4`, `sm:max-w-sm`, a `ring-1 ring-foreground/10` edge, a `text-base` title, the close button at `top-2 right-2`, and a footer band in `--muted` at 50% with a top border | Tailwind classes become theme tokens, such as `p-4` to `calc(var(--spacing) * 4)`. `right-2` becomes `inset-inline-end`, so the close button mirrors in right-to-left text. Alert Dialog shares the surface, with a border for the ring, and the footer band |
| Docs: Demo, With Form | `DialogWithForm` | |
| Docs: Scrollable Content | `DialogScrollableContent` | |
| Docs: Sticky Footer | `DialogWithStickyFooter` | |
| Docs: No Close Button | `DialogNoCloseButton` | |
| Docs: Custom Close Button | `DialogCustomCloseButton` | |
| Docs: RTL | `DialogRtl` | The fixture's Direction section shows more |
| Example file: Chat Settings | Not ported | It was left out before the components it uses shipped |
| — | `DialogWithChoices`, `DialogNonModal`, `DialogControlled`, `DialogStartsOpen` | A dialog that opens on a native radio group, one that isn't modal, a controlled one with two triggers, and one that starts open |

### Where it looks different from shadcn

- **The edge in forced colors is a 1px outline.** Elsewhere it's shadcn's 1px ring, a box shadow that takes no room, so the panel has shadcn's size (#1543). Forced colors drop shadows, so shadcn's dialog has no edge there. Alert Dialog keeps a border in both. To restyle the edge, set `boxShadow`, and `outline` in forced colors.
- **Long content scrolls inside the dialog** once it reaches the screen's height, so text at 200% never runs off the screen. shadcn's centered dialog grows past it.
- **The header's first line leaves room for the close button**, so a long title wraps before it instead of running under it. The description starts below the button and takes the whole width, as in shadcn's (#1543).
- **The footer's row wraps** from 40rem when its buttons don't fit.
- **Motion** takes 100ms, two thirds of `--duration-fast`, on `ease`, as shadcn's does (#1585), and stops for reduced motion. An app's own `--ease-out` on the root or an ancestor of the dialog sets the curve of both. For one dialog, set `transitionTimingFunction` on it and its `'&::backdrop'`. A browser without style queries always uses `--ease-out`.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The server renders a closed dialog, out of the tab order, with its name and description, and triggers and close buttons with invoker commands. Each instance has its own ids.
- Without JavaScript, and on a page that renders it outside any client entry, the dialog opens modally, closes from its buttons and Escape, and submits its form. A dialog that starts open reads without a script and becomes modal once hydrated.
- A modal dialog makes the page inert, stops scrolling, and keeps Tab and Shift+Tab inside, wrapping at both ends, also when a native radio group comes first. Changing `modal` while open turns the trap and the scroll lock on or off and keeps focus in place. Focus starts on the first field, or on the dialog after a touch, and returns to the trigger that opened it, or to a neighbor when that trigger was removed or disabled.
- A Remix frame update behind an open modal dialog, a named frame's reload, the top frame's or a navigation, keeps the page inert, its scroll lock and focus in the dialog: the lock is a constructed stylesheet that no change of `<html>`'s attributes removes, and when the update drops focus on the page, it comes back to the last control focused in the dialog (`dialog-frame-reload.test.browser.tsx`, after Remix UI's `dialog-frame-reload.test.tsx`). Closing the last of two nested dialogs restores the page's own styles and scroll position.
- In a dialog that scrolls, Tab and Shift+Tab wrap to a control the dialog shows, also two frames later in Firefox, without scrolling the page (`focus-scope.test.browser.tsx`).
- In a frame, such as a gallery's preview, a wheel over a modal dialog's backdrop scrolls neither the frame nor the page around it (`modal.test.browser.tsx`, and Sidebar 08's drawer in `test/blocks/sidebar-08.ts`). Neither does a wheel inside the dialog that nothing in it can scroll that way, while a part of it that can scroll, such as a list, still takes the wheel both ways (Sidebar 09's drawer in `test/blocks/sidebar-09.ts`). A wheel with Ctrl held, the browser's zoom gesture, stays the browser's over the backdrop and inside the dialog alike (`modal.test.browser.tsx`).
- Escape, close buttons and presses on the backdrop close it; presses inside don't; `disablePointerDismissal` keeps it open on presses. A dialog that isn't modal leaves the page usable and closes when focus leaves it.
- Controlled dialogs, canceled changes, several triggers, nested dialogs and popovers, rapid opening and closing, unmounting while open, native closes, changing content, and `DialogChangeCompleteEvent`.
- Each role's mixin on a plain element: the trigger's server wiring, its proposal and cancellation without a dialog, the close button's corner option as it changes, and a bare surface that takes over the server's dialog and lets go of the page when it's removed while open (`dialog.test.browser.tsx`).
- axe-core finds no WCAG 2.2 A or AA violation with the dialog open, in both themes.
- While a dialog or a sheet closes, its parts stay where they are in the panel and presses reach the page behind it. Then the panel takes no space, and its trigger has focus (#1656).
- The focus ring and the dialog's edge show, also in forced colors. Transitions stop for reduced motion. The close button mirrors in right-to-left text.
- The dialog fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows.
- Browsers without invoker commands weren't run, so their no-script behavior, a trigger that does nothing, is inferred from the HTML standard.
- This isn't an accessibility certification.
