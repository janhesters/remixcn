# Toast

Short messages that stack in a corner of the window and close by themselves: a `Toaster` for the page with its shared `toastManager` to show, update and close toasts from browser code, and `createToastManager()` with the `toast` role mixins to render your own.

- Source: `registry/ui/toast.tsx`. Needs `registry/ui/button.tsx`, `registry/lib/announce.tsx`, `registry/lib/gesture.ts`, `registry/lib/icons.tsx`, `registry/lib/styles.ts` and `registry/lib/theme.css`.
- Examples: `registry/examples/toast-example.tsx`. Run them with `bun run toast-examples`.
- Upstream: shadcn/ui [`toast.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/toast.tsx), its [docs](https://ui.shadcn.com/docs/components/base/toast), and [Base UI Toast](https://base-ui.com/react/components/toast.md).
- Sonner's names live in [`sonner.md`](sonner.md).

## Usage

Render the `Toaster` once, at the end of `<body>`. It's a client entry, so it hydrates on its own:

```tsx
import { Toaster } from '#remixcn/ui/toast.tsx'

<body>
  {children}
  <Toaster />
</body>
```

Show toasts from browser code, such as an event handler in your client entry:

```tsx
import { on } from 'remix/component'
import { button } from '#remixcn/ui/button.tsx'
import { toastManager } from '#remixcn/ui/toast.tsx'

<button
  mix={[button(), on('click', () => {
    toastManager.add({ title: 'Invoice sent', description: 'INV-0042 to Acme Labs.' })
  })]}
>
  Send
</button>
```

An action is a button you describe with `actionProps`: its label as `children`, and your handler in `mix`:

```tsx
let id = toastManager.add({
  title: 'Invoice archived',
  actionProps: { children: 'Undo', mix: [on('click', () => toastManager.close(id))] },
})
```

`toastManager.promise()` follows a task in one toast:

```tsx
toastManager.promise(sendInvoice(), {
  loading: 'Sending invoice…',
  success: (invoice) => ({ title: `${invoice.number} sent` }),
  error: 'Could not send the invoice.',
})
```

To render the toasts yourself, create a manager in your client entry, render again on its `change` event, and mix the roles into your own elements:

```tsx
import type { Handle } from 'remix/component'
import { button } from '#remixcn/ui/button.tsx'
import { createToastManager, toast } from '#remixcn/ui/toast.tsx'

function EditorToasts(handle: Handle) {
  let toasts = createToastManager({ timeout: 4000 })
  handle.queueTask(() => {
    toasts.addEventListener('change', () => void handle.update(), { signal: handle.signal })
  })

  return () => (
    <section mix={toast.viewport({ manager: toasts, label: 'Editor notifications' })}>
      {toasts.items.map((item) => (
        <article key={item.id} mix={toast.item(item)}>
          <div mix={toast.content()}>
            <h2 mix={toast.title({ type: item.type })}>{item.title}</h2>
            <button
              aria-label="Close"
              mix={[button({ variant: 'ghost', size: 'icon-sm' }), toast.close({ type: item.type })]}
            >
              ×
            </button>
          </div>
        </article>
      ))}
    </section>
  )
}
```

## API

### `createToastManager()` and `toastManager`

`createToastManager({ timeout, limit })` makes the toasts of one viewport and their timers. `toastManager` is the one the `Toaster` shows. A manager takes toasts only while a viewport shows it, so the server never keeps one between requests.

| Member | What it does |
| --- | --- |
| `add(options)` | Shows a toast and returns its id. With the id of an open toast, it updates that toast in place and restarts its timer. Throws while no viewport shows the manager, such as on the server: show toasts from browser code |
| `update(id, options \| (toast) => options)` | Changes an open toast. A closed or unknown toast is ignored, and the function form then never runs |
| `close(id?)` | Closes one toast, or every open toast without an id |
| `promise(promise, { loading, success, error })` | Shows a `loading` toast, then updates it to `success` or `error`. Each option is a string, which becomes the description, options, or a function of the result. Returns a promise that settles as yours does |
| `items` | The toasts, newest first, closing ones too until their exit ends. Render one `toast.item()` for each, keyed by its id |
| `configure({ timeout, limit })` | Changes the defaults. A new limit applies at once |
| `pause(reason)`, `resume(reason)`, `paused`, `expanded` | The timers' pauses, which the viewport sets |
| `timeout`, `limit`, `height(id)`, `layout()`, `remove(id)` | What the item mixin reads and calls |

It dispatches `change` after every change, `close` (a `ToastCloseEvent` with the `toast` and its `reason`, `'timeout'` or `'dismiss'`) when a toast starts to close, and `remove` (a `ToastRemoveEvent`) once it left: after its exit, or when the last viewport showing the manager goes away. A listener that throws is reported, and the manager goes on.

The options of `add()` and `update()`:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `id` | `string` | generated | A stable id, `add()` only |
| `title`, `description` | Remix nodes | | The text. The title names the toast, or the description without one |
| `type` | `'success' \| 'info' \| 'warning' \| 'error' \| 'loading'` or your own string | | Sets the icon and `data-type`. A loading toast never closes by itself |
| `timeout` | `number` | the manager's, `5000` | Milliseconds until it closes. `0` or `Infinity` keeps it until it's closed |
| `priority` | `'low' \| 'high'` | `'low'` | `low` is announced politely, as a status. `high` is announced at once, as an alert, and the toast is an `alertdialog` |
| `actionProps` | `Props<'button'>` | | The props of an action button. The Toaster renders it; put your `on('click')` in `mix` |
| `data` | anything | | Your own data. An update replaces it as a whole |

### `Toaster`

A client entry that shows `toastManager` in a viewport, each toast with its icon, title, description, action and close button. Its props are serializable:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `position` | `'top-start' \| 'top-center' \| 'top-end' \| 'bottom-start' \| 'bottom-center' \| 'bottom-end'` | `'bottom-end'` | Where the stack sits. Start and end follow the text direction |
| `timeout` | `number` | `5000` | The default timeout |
| `limit` | `number` | `3` | How many toasts show at once |
| `label` | `string` | `'Notifications'` | The region's name. The hotkey is added to it, as `Notifications (F6)` |
| `hotkey` | `string[]` | `['F6']` | Moves focus to the newest toast and back. Each entry is a modifier, such as `altKey`, or a key code, such as `KeyT` |
| `expanded` | `boolean` | `false` | Keeps the stack open |
| `closeLabel` | `string` | `'Close toast'` | The close buttons' name |

### `toast.viewport({ manager, position, label, hotkey, expanded })`

Makes your `<section>` the fixed region a manager's toasts show in, named `Notifications (F6)` unless you write your own `aria-label`. It takes the Toaster's `position`, `label`, `hotkey` and `expanded`, and the `manager` it connects to once it's in the page. Render the manager's items inside it. A new `manager` connects the new one and lets go of the old.

Once its script runs, it adds two hidden live regions right after your section, a status and an alert, and announces each toast's title and description there once. A toast without a title or description isn't announced until an update gives it text. When it goes away, so do the regions.

It pauses the timers while a pointer is over the stack, keyboard focus is in it, a pointer presses a toast, the page is hidden, or the window is in the background, and resumes them with the time that was left once the last of those ends. It reads whether its own document is hidden and has focus when it connects, so a viewport that mounts in a window in the background waits from the start. Each reason ends on its own: the window coming back doesn't end a hover. Hover and keyboard focus also expand the stack. On a touch screen, a tap expands it until a tap lands outside. It marks itself `data-expanded` and `data-position`, and sets `--toast-frontmost-height`. When the last viewport of a manager goes away, it lifts every pause, and the manager's toasts leave with a `remove` event each.

### `toast.item(t, { swipeDirection, dismissible })`

Makes your element, such as an `<article>`, one toast of `manager.items`: `role="dialog"`, or `alertdialog` for high priority, `aria-modal="false"`, named by its `toast.title()` and described by its `toast.description()`, and focusable. Key it by the toast's id.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `swipeDirection` | `'up' \| 'down' \| 'left' \| 'right'` or a list | toward the edge and the end of the line | The directions a swipe of 40px or more dismisses it in, through `drag()`. An empty list turns swiping off. A press on a button, link, form control or an element marked `data-swipe-ignore` never starts a swipe |
| `dismissible` | `boolean` | `true` | Whether Escape and swipes close it |

It renders `data-type`, `data-priority`, `data-front`, `data-expanded`, `data-limited`, `data-ending-style`, `data-swiping` and `data-swipe-direction`, and the CSS variables `--toast-index`, `--toast-offset-y`, `--toast-height`, `--toast-swipe-movement-x` and `--toast-swipe-movement-y`, as Base UI does. Limited toasts are `inert`. A closing toast takes no pointer, hands focus to the next toast, and then turns `inert` for the rest of its exit, so its buttons can't run. Once the exit ends, it calls `manager.remove()`.

### Parts

| Mixin | On | What it does |
| --- | --- | --- |
| `toast.content()` | `<div>` | The row of icon, text and buttons. Behind the front toast of a closed stack, it fades out |
| `toast.title({ type })` | `<h2>` | Names its toast and is announced. Keeps an `id` you write |
| `toast.description({ type })` | `<p>` | Describes its toast, or names it without a title, and is announced |
| `toast.action({ type })` | `<button>` | Marks the action, which doesn't shrink. Your `on('click')` says what it does; mix `button({ variant: 'outline', size: 'sm' })` in for its look |
| `toast.close({ type })` | `<button>` | Closes its toast, unless your click handler calls `preventDefault()`. Write its name, such as `aria-label="Close toast"`; mix `button({ variant: 'ghost', size: 'icon-sm' })` in for its look |
| `toast.icon({ type })` | `<span>` | Holds a status icon, hidden from assistive technology. The error icon is `--destructive`, and the loading ring turns, except for reduced motion |

Pass each part its toast's `type`, such as `{ type: item.type }`, and it writes `data-type`, as Base UI's parts do, so a style can target a part by its toast's type. Each part keeps its own `data-slot`, such as `toast-action` and `toast-close`, also beside `button()`.

### Also exported

`toastTypes` and `toastPositions` list the options. `applyLimit()`, `layoutToasts()`, `resolvePromiseOption()`, `describeHotkey()` and `matchesHotkey()` are the pure pieces the mixins use. The types are `ToastManager`, `ToastManagerOptions`, `ToastOptions`, `ToastUpdate`, `ToastObject`, `ToastPromiseOptions`, `ToastType`, `ToastPriority`, `ToastPosition`, `ToastSwipeDirection`, `ToastCloseReason`, `ToastPauseReason`, `ToastActionProps`, `ToastLayout`, the options of each mixin and `ToasterProps`, beside the `ToastCloseEvent` and `ToastRemoveEvent` classes.

## Composition

- **Your own viewport.** Inside a client entry, create a manager, update on its `change` event, and render your `<section mix={toast.viewport({ manager })}>` with an element per item, as the Own viewport example shows. The roles take no render prop: your component reads `manager.items` and renders what it wants.
- **Several viewports.** Give each viewport its own manager, label and hotkey. Their toasts and timers stay apart.
- **Why the Toaster is an entry.** Remix serializes an entry's props, so the `Toaster` shows the shared `toastManager` and can't take another one from the server. A viewport with your own manager goes in your own client entry.
- **No portal.** The viewport is `position: fixed`, so it needs no `ToastPortal`. Render it as the last child of `<body>`, outside any element with a `transform`, which would move its fixed box. A modal dialog makes everything outside it inert, toasts included, as the platform does.
- **Server HTML.** The server renders the empty, named region and no toast: a manager refuses toasts until a viewport in the browser shows them, so nothing about one request reaches another. Before the viewport hydrates, `add()` throws. Toasts need JavaScript; a message the user must see without a script belongs in the page, such as an Alert.
- **Overrides.** Each element is yours: write attributes and add your own `mix`. A rule in `@layer app` or a token such as `--popover` restyles every toast.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Toaster`, with the module's `toast` manager | `Toaster`, a client entry, with the module's `toastManager` | |
| `toast.add`, `close`, `update`, `promise` (`createToastManager`) | Same methods on the manager | The manager holds the toasts and their timers. `add()` throws while no viewport shows it |
| `onClose`, `onRemove` toast callbacks | The manager's `close` and `remove` events | `close` carries the reason |
| `useToastManager()` | Your component listens to the manager's `change` event | No hook: the manager is an event target |
| `ToastProvider` (`timeout`, `limit`, `toastManager`) | `createToastManager({ timeout, limit })` | No Context: the viewport takes the manager |
| `ToastPortal` | Not needed | The fixed viewport sits at the end of `<body>` |
| `ToastViewport` (`role="region"`, `aria-live="polite"`, F6) | `toast.viewport()` on your `<section>` | A region named with its hotkey. Announcements go to two hidden live regions it adds beside it instead of the region itself, so the buttons aren't read out and a render never repeats one. F6 focuses the newest toast instead of the region, so the ring shows |
| `Toast` (`Toast.Root`): roles, Escape, swipe, `inert` when limited, data attributes and CSS variables | `toast.item()` on your element | Same. Swipes run on `drag()` from `gesture.ts`. `dismissible` is new, for Sonner. Closing toasts take no pointer, hand focus to the next toast, and then turn `inert` until their exit ends |
| `data-starting-style` | CSS `@starting-style` | The entry needs no attribute |
| `ToastContent` (`data-behind`, `data-expanded`) | `toast.content()` | Fades by the item's attributes, without `data-behind` |
| `ToastTitle` (`<h2>`), `ToastDescription` (`<p>`) | `toast.title({ type })`, `toast.description({ type })` on your elements | They tell their item they're there, so it names itself by their ids |
| `ToastAction` (`actionProps`) | `toast.action()` on your button; `actionProps` as Remix button props for the Toaster | Your handler goes in `mix` instead of `onClick` |
| `ToastClose`, `aria-hidden` while collapsed | `toast.close({ type })` on your button, never hidden | A focusable element must not be `aria-hidden` |
| `ToastIcon` per type, `IconPlaceholder` | `toast.icon()` on your span; the Toaster draws RemixCN's icons | |
| Stacking classes: `--toast-index`, `--peek`, `--scale`, expanded `--offset-y`, swipe exits | The same rules in `css()` | Top positions stack downward. The 500ms transforms derive from `--duration-normal`, so reduced motion makes them 0s |
| `rounded-2xl`, `bg-popover`, `shadow-lg`, `max-w-sm`, `inset-x-4 bottom-4`, `sm:right-4` | `--radius-2xl`, `--popover`, `--shadow-lg`, `24rem`, logical insets | Logical insets for right-to-left text |
| `Toast.Positioner`, `Toast.Arrow`, `positionerProps` (anchored toasts) | Not ported | Neither shadcn's toast nor its docs use them. Anchor a Popover instead |
| Docs: lead preview (`toast-demo`), Types, Action, Promise | `ToastBasic`, `ToastTypes`, `ToastWithAction`, `ToastPromise` | The lead, Types and Promise keep the reference's text; Action is code only there, and `ToastWithAction` runs it. The parity comparison is in `docs/component-parity/toast.md` (#252) |
| Base UI examples: Undo, Promise, Deduplicated, Custom | `ToastWithAction`, `ToastPromise`, `ToastDeduplicated`, `ToastOwnViewport` | |
| — | `ToastPersistent`, `ToastCloseAll`, `ToastRightToLeft` | An urgent toast that stays, closing all, and right-to-left text |

### Where it looks or works different from shadcn

- **Positions** are logical: `bottom-end` is bottom right in left-to-right text and bottom left in right-to-left text. shadcn only has bottom right.
- **Buttons wrap** below the text on a narrow screen or with large text, instead of squeezing it.
- **The close button stays** in the accessibility tree while the stack is collapsed.
- **No toast before hydration.** `add()` throws instead of keeping the toast for later, so the state never outlives its page.
- **Live regions in the browser.** The viewport adds its live regions once its script runs, since a mixin renders no children; before that, no toast can show.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`), with the mixins on authored hosts:

- Each toast is announced once: a status for low priority, an alert for high. Hovering, new data, other toasts and other renders don't repeat it; a new title or description does.
- The region is named with its hotkey. F6 moves focus to the newest toast and back, Escape closes a focused toast, and focus then moves to the next toast or back to where it was. A toast or a place that can't take focus, such as a hidden toast or a disabled button, is skipped, and focus goes back to the page when nothing else can take it. F6 stays the page's when no toast can take focus, such as while a modal dialog is open, and when the place focus came from can't take it back, such as a button that is now disabled: focus then stays on the toast.
- Action and close buttons have names, run on Enter and click, and an action never runs on hover, focus or timeout. An action that throws is reported, and the toast and its timer go on.
- Timers pause while a pointer is over the stack or presses a toast, while keyboard focus is in it, while the page is hidden and while the window is in the background, also when the window was already in the background as the viewport mounted. They go on with the time that was left once the last reason ends. Persistent and loading toasts stay.
- Past the limit, older toasts are hidden and inert until newer ones close.
- Updates to closing toasts, promises that settle after a toast closed, a toast re-added while it closes, and a viewport that goes away change nothing else and leave no timer.
- No WCAG 2.2 A or AA violations from axe-core with several toasts open, in both themes. The description is 4.5:1 or more on the toast in both themes.
- The focus ring and the borders show in forced colors.
- Transitions and the loading ring stop for reduced motion.
- The toasts fit a 320px wide screen without scrolling sideways, also with text at 200%.
- In right-to-left text, the start is on the right, and the parts mirror.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested. Live regions vary between them.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows.
- On a short screen with text at 200%, an expanded stack of three toasts can be taller than the window. The older toasts then reach past the edge until newer ones close.
- Toasts that close by themselves are a timing challenge (WCAG 2.2.1). Hover, focus and a hidden page pause them; give anything a person must act on `timeout: 0`.
- This isn't an accessibility certification.
