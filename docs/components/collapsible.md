# Collapsible

A native button that shows and hides a panel, on elements you render. Accordion, Trace and the AI Elements rows build on the same disclosure mixins.

- Source: `registry/ui/collapsible.tsx`. Needs `registry/lib/theme.css`, `registry/lib/disclosure.ts` and `registry/lib/state.ts`.
- Examples: `registry/examples/collapsible-example.tsx`. Run them with `bun run disclosure-examples` (http://localhost:4405/).
- Upstream: shadcn/ui [`collapsible.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/collapsible.tsx), its [docs](https://ui.shadcn.com/docs/components/base/collapsible), and [Base UI Collapsible](https://base-ui.com/react/components/collapsible.md).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

<collapsible.Context id="filters">
  <div mix={onCollapsibleChange((event) => save(event.open))}>
    <button mix={[button({ variant: 'ghost', size: 'sm' }), collapsible.trigger()]}>Filters</button>
    <div mix={collapsible.panel({ hiddenUntilFound: true })}>…</div>
  </div>
</collapsible.Context>
```

## How it runs

You render the button and the panel and give them their roles with `collapsible.trigger()` and `collapsible.panel()`. `collapsible.Context` holds the open state they share and renders nothing. The trigger handles clicks, so the roles work once the browser runs them, inside a client entry of your app, as the examples are. A Context can't be an entry: Remix serializes an entry's props to JSON and renders its component children to static HTML.

Both mixins render on the server. Before the browser runs them, and on a page that only renders on the server, the server HTML shows the first state: the trigger's `aria-expanded`, and the panel in the document, open, or closed and `hidden` or `hidden="until-found"`, so find in page and reading without JavaScript reach its text. The trigger is a `type="button"` that does nothing, so it never submits a form. Hydration keeps that state, also for a panel find in page revealed before it, as long as `collapsible.Context` has an `id` that stays the same on the server and in the browser: Remix gives a component inside a client entry a new id when it hydrates, so without one the panel can't recognize its server node.

## API

### `collapsible.Context`

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | not set: it keeps its own state | Whether the panel is open, for a collapsible you control |
| `defaultOpen` | `boolean` | `false` | Whether the panel starts open |
| `disabled` | `boolean` | `false` | Disables the trigger, which the keyboard still reaches once the script runs |
| `id` | `string` | a generated id | The trigger's and panel's ids derive from it: `<id>-trigger` and `<id>-panel` |

It renders nothing of its own. A role outside one throws.

### `collapsible.trigger()`

For a native `<button>`. It sets `type="button"`, the trigger's `id`, `aria-expanded`, and `aria-controls` naming the panel while it's open, with `data-panel-open`, and `disabled` while the Context is, which becomes `aria-disabled="true"` once the script runs, so the keyboard still reaches it. It gives the button `data-slot="collapsible-trigger"` unless you give it a slot of your own. A click proposes the other state. A click handler of yours earlier in `mix` keeps the state with `event.preventDefault()`.

### `collapsible.panel(options)`

For any element. It sets the panel's `id`, `data-open` or `data-closed`, and `hidden` while it's closed, and while it moves, `data-starting-style`, `data-ending-style` and `data-animating`. While it closes with a transition of yours, it's `inert`; otherwise your own `inert` applies. It gives the element `data-slot="collapsible-content"` unless you give it a slot of your own.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `hiddenUntilFound` | `boolean` | `false` | Hides a closed panel with `hidden="until-found"`, so the browser's find in page searches it and opens it on a match |

### Change event

`CollapsibleChangeEvent` (`'remixcn:collapsible-change'`) fires from the trigger, or from the panel find in page matched, before the collapsible opens or closes, and bubbles. Listen with `onCollapsibleChange()` on an element around them. `event.open` is the next state. `event.preventDefault()` keeps the current one. A controlled collapsible (`open`) changes only when you render the new value.

## Composition

- **Trigger looks.** Give the trigger a button's look with `button(...)` from `button.tsx` in the same `mix`. It stays one native button. This replaces Base UI's `render={<Button />}`.
- **Placement.** The trigger and the panel may sit anywhere inside the Context, in any order, such as a trigger after its panel in a row. They find each other through the Context.
- **The open look.** The Context renders no element, so style the element around them with `:has(> [aria-expanded="true"])`, as Basic does, or the trigger and panel themselves.
- **Icons.** Turn a chevron with a rule on `[aria-expanded="true"]`, as the File tree example does. Mirror one that points onward with `mirrorInRtl`.
- **Motion.** The panel opens and closes at once. To move it, give it a transition of its `height` with your own `css()`, such as `css({ transition: 'height var(--duration-normal) var(--ease-out)' })`: the panel then grows and shrinks through `--collapsible-panel-height`, and reduced motion sets that duration to 0s. Trace's content does so.
- **Focus.** When a panel closes while focus is inside it, focus moves to its trigger first. While it shrinks with a transition of yours, the panel is `inert`, so Tab skips it.
- **Nesting.** Collapsibles nest. Each trigger and panel follows its nearest Context. A change event bubbles through the outer ones, so a listener around an outer one checks `event.target` when it holds inner ones.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Collapsible` on Base UI's `Collapsible.Root` | `collapsible.Context`, which renders nothing | Render your own element around the parts. Its `data-open` and `data-closed` go with it: the trigger's `aria-expanded` and the panel's attributes say the state |
| `open`, `defaultOpen`, `disabled` | Same props on `collapsible.Context` | |
| `onOpenChange(open, details)` | `CollapsibleChangeEvent` with `onCollapsibleChange()`, cancelable | Base UI's `details.cancel()` becomes `event.preventDefault()` |
| `CollapsibleTrigger` on `Collapsible.Trigger` | `collapsible.trigger()` on your `<button>` | `aria-expanded` and `aria-controls` from `disclosureTrigger()` in `registry/lib/disclosure.ts` |
| `render`, `nativeButton` | Not ported | `button()` on the trigger gives it a button's look. The trigger is always a native button |
| `CollapsibleContent` on `Collapsible.Panel` | `collapsible.panel()` on your element | From `disclosurePanel()` in `registry/lib/disclosure.ts` |
| `keepMounted` | Always on | A closed panel stays in the document, `hidden`, so find in page and reading without JavaScript reach it, and what you typed in it stays |
| `hiddenUntilFound` | The panel's option | `beforematch` opens the panel. If a listener cancels the change, or a controlled owner keeps it closed, the panel hides again. A match found before hydration keeps the panel open when the Context's `id` is stable |
| `data-open`, `data-closed`, `data-panel-open`, `data-starting-style`, `data-ending-style` | Same attributes on the trigger and panel | |
| `--collapsible-panel-height` | Same | Set only while the panel moves. Otherwise the panel takes its natural height, so it follows its content |
| `--collapsible-panel-width` | Not set | Nothing in shadcn animates the width |
| shadcn's styles | None for the trigger, and only the clipping a transition needs for the panel | shadcn's Collapsible has no styles, so its panel opens and closes at once (#1508) |
| Docs: the lead preview, Basic (#248) | `CollapsibleDemo`, `CollapsibleBasic` | The order with its square trigger, and the full-width trigger on a muted background, with shadcn's text |
| Docs: Settings Panel | `CollapsibleSettings` | A controlled collapsible in a Card, with Field and Input and visually hidden labels. The trigger names its action |
| Docs: File Tree | `CollapsibleFileTree` | Nested collapsibles under Tabs, in a small Card, with shadcn's files and Lucide's icons. As in shadcn's, the tabs have no panels |
| — | `CollapsibleRecoveryKeys` | Base UI's demo, with `hiddenUntilFound` in place of `keepMounted`, and an `id` prop, `recovery-keys` by default, so a key found before hydration keeps it open |
| Docs: RTL | `CollapsibleRtl` | The order in Arabic |
| `hover:` on the File Tree's folders | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves none behind (#1653) |

### Where it looks different from shadcn

- **File Tree's chevrons turn.** shadcn's carry `group-data-[state=open]:rotate-90`, but Base UI sets no `data-state`, so they stay still. RemixCN turns them on `aria-expanded="true"`, as the class intends and as Basic's chevron turns on both sites.
- **Settings names its trigger.** shadcn's square trigger has only an icon. RemixCN's says "Show the bottom corners" or "Hide the bottom corners".

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The trigger is a native button with `aria-expanded`, and `aria-controls` names the panel while it's open.
- Enter, Space and clicks toggle the panel. A disabled trigger is natively disabled before the script runs, then takes focus and does nothing.
- A closed panel is in the document and `hidden`, and a closing one is `inert`, so nothing in them takes focus, also with Tab during a slow transition. Focus in a closing panel moves to its trigger.
- The server renders the first state, with closed panels hidden in the HTML, and hydration keeps it. Without JavaScript, the trigger does nothing and submits nothing.
- Each role runs on a plain element in browser tests: the trigger's ids, ARIA, click proposal and a caller's cancel, the panel's hidden states, its find in page proposal and its cleanup on unmount.
- A change can be cancelled, and a controlled collapsible changes only when its owner renders it.
- Separate instances keep separate state and ids. Nested collapsibles toggle only themselves.
- A panel removed while it moves stops its transition without errors.
- `hidden="until-found"` panels open when `beforematch` fires.
- The panel opens and closes at once, and grows through its measured height with a transition of the caller's. File Tree's chevrons turn over `--duration-fast`, and in 0s with reduced motion.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme, with panels open.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Real find in page (Ctrl+F) can't be driven by Playwright. The browser tests fire `beforematch` themselves, and `test/disclosure-mixins.test.e2e.ts` opens the shared panel through a text directive.
- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
