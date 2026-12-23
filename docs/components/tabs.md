# Tabs

A tab list with its panels, built from your own elements. The list is one tab stop, and the arrow keys move between tabs.

- Source: `registry/ui/tabs.tsx`, which exposes `registry/lib/tabs-mixins.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/state.ts` and `registry/lib/composite.ts`.
- Examples: `registry/examples/tabs-example.tsx`. Run them with `bun run disclosure-examples` (http://localhost:4405/).
- Upstream: shadcn/ui [`tabs.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/tabs.tsx), its [docs](https://ui.shadcn.com/docs/components/base/tabs), and [Base UI Tabs](https://base-ui.com/react/components/tabs.md).

## Usage

```tsx
import { onTabsChange, tabs } from '#remixcn/ui/tabs.tsx'

<tabs.Context id="settings" defaultValue="account">
  <div mix={[tabs.root(), onTabsChange((event) => remember(event.value))]}>
    <div aria-label="Settings" mix={tabs.list({ variant: 'line' })}>
      <button mix={tabs.tab({ value: 'account' })}>Account</button>
      <button mix={tabs.tab({ value: 'password' })}>Password</button>
    </div>
    <section mix={tabs.panel({ value: 'account' })}>…</section>
    <section mix={tabs.panel({ value: 'password' })}>…</section>
  </div>
</tabs.Context>
```

You render every element and mix in its role (R-1667). The shape follows Remix UI's tabs, with `value` where it says `name`, and RemixCN's own code.

## How it runs

- **On the server.** The server HTML holds every panel. The selected tab's panel shows, and the others carry `hidden`. Every tab is in the tab order, and the other tabs do nothing until the script runs, unless a tab is a link, such as `<a href="?tab=password" mix={tabs.tab({ value: 'password' })}>`: then the browser follows it, and your route renders `tabs.Context` with that `value`. Without a `value` or `defaultValue`, the first enabled tab is selected. Hydration keeps the selection.
- **In the browser.** The parts run inside your client entry, as the examples do. They aren't client entries themselves. Each tab and panel joins its Context's registry (`createRegistry()` and `registerPart()` from `state.ts`) once it's in the document, so the Context knows the tabs in document order, which are disabled, and which panels exist, without querying the DOM. A tab names its panel in `aria-controls` once that panel is in the document. Keyboard focus comes from `rovingFocus()` in `composite.ts`.

## API

`tabs` holds the Context and the mixin of each role.

### `tabs.Context`

Holds the selected tab the parts share and renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string \| null` | not set: the tabs keep their own value | The selected tab, for tabs you control. `null` selects none. Render the new value from `TabsChangeEvent` |
| `defaultValue` | `string \| null` | the first enabled tab | The tab selected at first |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | A row of tabs above the panels, or a column beside them. Without room beside the column, the panel moves below it |
| `id` | `string` | a generated id | Tab and panel ids derive from it and each value, such as `settings-tab-account` |

### Events

`TabsChangeEvent` (type `'remixcn:tabs-change'`) proposes another selected tab, before it changes. It's dispatched on the element with `tabs.root()`, or on the list without one, and bubbles. `event.value` is the next tab, or `null` when no enabled tab is left. `event.reason` is `'none'` when the user picks a tab, and `event.preventDefault()` then keeps the current one. `onTabsChange(listener)` listens on the element it's mixed into and inside it: compare `event.target` with `event.currentTarget` to skip a nested Tabs' events. A controlled Context (`value`) changes only when you render the new value.

Like Base UI, tabs that keep their own value move to the first enabled tab when the selected tab is removed or disabled. That change fires with `reason` `'missing'` or `'disabled'` and goes ahead even when cancelled. Controlled tabs keep their value.

### `tabs.root()`

Goes on the element around the list and the panels: a column, or a row with a vertical list that wraps the panel below it when there's no room. It writes `data-orientation` and `data-slot="tabs"` unless you write another slot. Optional: without it, `TabsChangeEvent` fires on the list.

### `tabs.list(options)`

Goes on the element around the tabs. It writes `role="tablist"`, `aria-orientation`, `data-orientation`, `data-variant` and `data-slot="tabs-list"`. Name it with `aria-label` or `aria-labelledby`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'line'` | `'default'` | A muted pill, or a line under the selected tab |
| `activateOnFocus` | `boolean` | `false` | Selects a tab as soon as the arrow keys reach it. Otherwise Enter or Space selects it |
| `loopFocus` | `boolean` | `true` | Whether the arrow keys wrap from the last tab to the first |

### `tabs.tab({ value })`

Goes on each tab, best a native `<button>`, where it writes `type="button"`. Any other element works too: a link keeps its navigation and the browser's Enter, with its modifier keys, unless a listener cancels the change, which cancels the navigation too, and another element gets `tabindex="0"` until the list's roving focus runs, and selects on Enter and Space. It writes `role="tab"`, its id, `aria-selected`, `aria-controls` once its panel is in the document unless you write your own, `data-active`, `data-disabled`, `data-orientation` and `data-slot="tabs-trigger"`. Disable a button with `disabled`, and another element with `aria-disabled="true"`. A click handler you mix in before it runs first: `event.preventDefault()` keeps the current tab.

### `tabs.panel({ value })`

Goes on each panel. It writes `role="tabpanel"`, its id, `aria-labelledby` for its tab, `hidden` and `data-hidden` while another tab is selected, `tabindex="0"` while it shows unless you write your own, `data-orientation` and `data-slot="tabs-content"`. Pass `tabindex={-1}` when the panel starts with something focusable. When the selected tab changes while focus is in the panel, focus moves to the new tab.

### Also exported

- `getTabsState(handle, part)` returns the nearest Context's `TabsState`: the selected `value`, the `orientation`, the `ids` of each tab and panel, `hasPanel()` and `select()`. Parts you build on Tabs read it.
- The types `TabsOrientation`, `TabsListVariant`, `TabsChangeReason`, `TabsContextProps`, `TabsState`, `TabsListOptions`, `TabsTabOptions` and `TabsPanelOptions`.

## Composition

- **Keyboard.** Tab enters the list at the selected tab, also after its owner selects another tab, and leaves it with the next Tab. Left and right move in a row and a column, swapped in right-to-left text, and up and down move in a column too. Home and End jump to the ends. They reach a disabled tab, which nothing selects. The arrow keys come from `rovingFocus` in `composite.ts`.
- **Manual or automatic.** By default, the arrow keys only move focus, and Enter or Space selects. Set `activateOnFocus` when panels show at once, so the arrow keys select as they move.
- **Changing tabs.** Key tabs and panels by value. When the focused tab is removed, focus moves to the new tab stop. One that becomes disabled keeps focus. When the selected tab changes while focus is in its panel, focus moves to the new tab.
- **Tabs without panels.** A tab list may stand alone, such as a segmented control, or show panels that live elsewhere on the page: write the tab's `aria-controls` yourself. A tab names its own panel in `aria-controls` only when that panel is in the document.
- **Icons.** Put an icon before or after the label and mark it `data-icon="inline-start"` or `"inline-end"`, which tightens the padding on that side. Name an icon-only tab with `aria-label`.
- **Styles.** Each role's rule comes first, so a `css()` you mix in after it wins, such as `width: '100%'` on the list. A tab reads the line variant from its list, through `data-variant` on the `tabs-list` slot around it.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Tabs` on Base UI's `Tabs.Root` | `tabs.Context` with `tabs.root()` on your element | The Context holds the state; the root mixin the layout |
| `value`, `defaultValue`, `orientation` | Same props of `tabs.Context` | Values are strings. Without a value, the first enabled tab is selected, as Base UI's default of the first tab does |
| `onValueChange(value, details)` | `TabsChangeEvent`, `onTabsChange()` | `reason` is `'none'`, `'disabled'` or `'missing'`. Base UI's `'initial'` notification isn't sent |
| `TabsList` on `Tabs.List`, with `variant` | `tabs.list()` | `activateOnFocus` and `loopFocus` keep Base UI's defaults |
| `tabsListVariants` (cva class names) | `variant` | shadcn exports the cva function. RemixCN renders `data-variant` for your rules instead |
| `TabsTrigger` on `Tabs.Tab` | `tabs.tab()` on your element, best a `<button>` | Your element takes the place of `render` and `nativeButton` |
| `TabsContent` on `Tabs.Panel` | `tabs.panel()` on your element | Every panel stays in the document, `hidden` while another tab is selected, as `keepMounted` keeps it, so `keepMounted` isn't ported |
| `Tabs.Indicator` | Not ported | shadcn doesn't use it. The line variant draws its line on each tab |
| `data-activation-direction` | Not rendered | |
| `data-active`, `data-disabled`, `data-orientation`, `data-hidden` | Same | |
| Tabs classes in `style-nova.css` | Same measures | The list's `h-8` and `p-[3px]`, the tab's `px-1.5 py-0.5`, `text-sm font-medium`, `text-foreground/60` and the selected tab's background, border and shadow (#248) |
| The tab's `h-[calc(100%-1px)]` | A line height 1px shorter | So a tab is 25px tall, as shadcn's is, and still grows when its label wraps |
| `whitespace-nowrap` | Labels wrap only when a tab can't fit | So a narrow screen never scrolls sideways |
| `focus-visible:ring-[3px]` | The theme's 2px outline in `--ring` | Stays visible in forced colors |
| `TabsContent` `outline-none` | The theme's focus ring | A focused panel shows where focus is |
| The line `::after` drawn with a background | Drawn with a border | Forced colors keep borders. There, every selected tab shows the line |
| Docs: the lead preview, Line, Vertical, Disabled, Icons, RTL (#248) | `TabsDemo`, `TabsLine`, `TabsVertical`, `TabsDisabled`, `TabsWithIcons`, `TabsRtl` | The same tabs, text and cards as shadcn's Base UI examples, in its order |
| — | `TabsIconOnly` | Icon-only tabs, each with a name |
| — | `TabsAutomatic` | `activateOnFocus` |
| Earlier links to the examples #248 removed | `#example-basic`, `#example-multiple`, `#example-with-content` and `#example-with-input-and-button` land on `TabsDemo`, `#example-variants-alignment` and `#example-line-with-content` on `TabsLine` | A published link still reaches the closest example, also without JavaScript |

### Where it looks different from shadcn

- **Long labels wrap**, and a list wraps its tabs, when they can't fit. Normal tabs look the same as shadcn's.
- **A narrow vertical Tabs** puts its panel below the tab column when the panel would have less than 10rem beside it.
- **Icon-only tabs have names.** shadcn's Icon Only example leaves them unnamed.
- **A vertical list moves with the Up and Down arrows** beside Left and Right, and says it's vertical with `aria-orientation="vertical"`. Base UI marks shadcn's vertical list horizontal, so there only Left and Right move.
- **A focused panel shows the focus ring.** shadcn removes it.
- **In forced colors**, the selected tab shows the line under it in both variants.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The list is a `tablist` with `aria-orientation`, each tab a native button with `role="tab"` and `aria-selected`, and each panel a `tabpanel` labelled by its tab. A tab's `aria-controls` names its panel only while the panel is in the document.
- The arrow keys, Home and End move focus, with wrapping, in both orientations and in right-to-left text. They reach a disabled tab, which stays unselected. Enter and Space select in manual mode; the arrow keys select in automatic mode.
- Tab enters the list at the selected tab, also when a controlled Tabs selects another tab while focus is elsewhere, and leaves it with the next Tab.
- The server renders the selected tab, and every panel with the others `hidden`, and hydration keeps them. Tabs the page renders outside any client entry stay as the server rendered them.
- Each role's mixin is tested on a plain element: a button, a `span` and a link as tabs, a link whose change is cancelled, a panel added and removed, server HTML that hydrates, and the change event's target.
- Changes can be cancelled, and controlled tabs change only when their owner renders them.
- Removing or disabling the selected tab selects the first enabled tab, and focus stays in the list. Controlled tabs keep their value. Reordering keeps the selection and focus.
- Focus in a panel that hides moves to the new tab. Hidden panels hold nothing focusable.
- Separate and nested tabs keep separate state and unique ids.
- Tab text is 4.5:1 or more in both themes and both variants, selected or not. The focus ring shows, also in forced colors, where the selected tab keeps its line.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
