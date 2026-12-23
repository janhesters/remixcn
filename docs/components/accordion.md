# Accordion

Mixins that make your headings' native buttons open and close their panels, one item at a time unless `multiple` allows more. `accordion.Context` holds which items are open.

- Source: `registry/ui/accordion.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/state.ts` and `registry/lib/disclosure.ts`.
- Examples: `registry/examples/accordion-example.tsx`. Run them with `bun run disclosure-examples` (http://localhost:4405/).
- Upstream: shadcn/ui [`accordion.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/accordion.tsx), its [docs](https://ui.shadcn.com/docs/components/base/accordion), and [Base UI Accordion](https://base-ui.com/react/components/accordion.md).

## Usage

```tsx
import { accordion, onAccordionChange } from '#remixcn/ui/accordion.tsx'

<accordion.Context id="faq" defaultValue={['due']}>
  <div mix={[accordion.root(), onAccordionChange((event) => save(event.value))]}>
    <h3><button mix={accordion.trigger({ value: 'due' })}>When is an invoice due?</button></h3>
    <div mix={accordion.panel({ value: 'due' })}>Thirty days after it goes out.</div>
    <h3><button mix={accordion.trigger({ value: 'reminders' })}>Do customers get reminders?</button></h3>
    <div mix={accordion.panel({ value: 'reminders' })}>Three days before the due date.</div>
  </div>
</accordion.Context>
```

Without JavaScript, native `<details>` that share a `name` open one at a time. The trigger and panel roles without a `value` give them the accordion's look:

```tsx
<div mix={accordion.root()}>
  <details name="faq" open>
    <summary mix={accordion.trigger()}>When is an invoice due?</summary>
    <div mix={accordion.panel()}>Thirty days after it goes out.</div>
  </details>
</div>
```

## How it runs

Like Collapsible, the mixins run in the browser inside your client entry, and none is a client entry itself. Before that, and on a page that only renders on the server, the server HTML shows the items that start open, closed panels stay in the page hidden, and the triggers do nothing. Hydration keeps that state. The `<details>` form needs no script.

## API

### `accordion.Context`

Holds the open items for the triggers and panels inside it, and renders nothing of its own.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `id` | `string` | a generated id | The triggers' and panels' ids are `<id>-<value>-trigger` and `<id>-<value>-panel`, so they survive reordering. Give one that stays the same on the server and in the browser |
| `value` | `string[]` | not set: it keeps its own value | The open items, for an accordion you control |
| `defaultValue` | `string[]` | `[]` | The items open at first |
| `multiple` | `boolean` | `false` | Lets several items be open. Without it, opening one closes the other, and only the first value counts |
| `disabled` | `boolean` | `false` | Disables every trigger |
| `orientation` | `'vertical'` or `'horizontal'` | `'vertical'` | Marks the root with `data-orientation`, which your styles can read. The keys stay the same |

### `accordion.root()`

On the element around the items, such as a `<div>`: a column with a line between items, which also lays out the headings around the triggers. Your items may be headings and panels, wrappers of your own or `<details>`. It renders `data-slot="accordion"`, `data-orientation` and `data-disabled`, and works outside a Context too.

### `accordion.trigger({ value, disabled })`

On your `<button>`, inside the heading level you choose: `type="button"`, an id, `aria-expanded`, and `aria-controls` naming the panel while it's open, from `disclosureTrigger()`. A click proposes the other state, and a click handler of yours earlier in `mix` keeps it with `preventDefault()`. `disabled` disables this item: natively in the server's HTML, and with `aria-disabled="true"` once the script runs, so the keyboard still reaches the question. The chevron, drawn with `indicator()`, turns up while the item is open. Without `value`, it only styles a `<summary>`. It renders `data-slot="accordion-trigger"` and `data-panel-open`.

### `accordion.panel({ value, hiddenUntilFound })`

On the panel element: a `role="region"` named by its trigger, from `disclosurePanel()`. A closed panel stays in the document, hidden, or with `hiddenUntilFound` `hidden="until-found"`, so find in page opens its item. It moves with `--collapsible-panel-height` and styles its own links and paragraphs. Without `value`, it only styles a `<details>`'s content. It renders `data-slot="accordion-content"`, `data-open` or `data-closed`.

### Change event

`AccordionChangeEvent` (type `'remixcn:accordion-change'`) fires on the trigger, or on the panel find in page matched, before an item opens or closes, and bubbles to the root. `event.value` lists the open items after the change, `event.item` is the item that changes, and `event.open` its next state. `event.preventDefault()` keeps the current items open. Listen with `onAccordionChange()` on the root. A controlled accordion (`value`) changes only when you render the new value.

### Also exported

`AccordionOrientation`, `AccordionContextProps`, `AccordionTriggerOptions` and `AccordionPanelOptions`.

## Composition

- **Keyboard.** Tab and Shift+Tab move between triggers, and Enter or Space opens and closes an item. They reach a disabled trigger too, which stays as it is. The arrow keys don't move between triggers: the WAI-ARIA Authoring Practices dropped that pattern, and Base UI at the pinned commit deprecated it (`loopFocus` and `orientation` "no longer affect keyboard focus behavior"), so `rovingFocus()` doesn't apply.
- **Orientation.** `orientation="horizontal"` only marks the root. Lay the items out in a row with your own styles, such as `'&[data-orientation="horizontal"]': { flexDirection: 'row' }` in a `css()` on the root.
- **Headings.** You write the heading, so pick the level that fits your page's outline.
- **Styles.** A `css()` you mix in after a role renders after its rule and wins, such as `paddingInline` on the root for bordered items.
- **Rich panels.** Panels hold any content, such as links and buttons. Focus inside a panel that closes moves to its trigger.
- **Nesting.** A collapsible or another accordion inside a panel keeps its own state.
- **Changing items.** Key items by value. Open state, ids and focus stay with each item when items are reordered, removed or added.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Accordion` on Base UI's `Accordion.Root` | `accordion.Context` for the state, and `accordion.root()` on your element | |
| `value`, `defaultValue`, `multiple`, `disabled` | Same props | Values are strings. Single mode honors only the first value |
| `onValueChange(value, details)` | `AccordionChangeEvent`, cancelable, with `onAccordionChange()` | One event replaces the root's `onValueChange` and the item's `onOpenChange` |
| `keepMounted` | Always on | Closed panels stay in the document, hidden, so find in page and reading without JavaScript reach them |
| `hiddenUntilFound` | An option of `accordion.panel()` | Set it on each panel |
| `orientation` | Same prop on the Context, rendered as `data-orientation` on the root | Base UI keeps it as state only: it no longer affects keyboard focus |
| `loopFocus` | Not ported | Base UI deprecated it after the APG dropped arrow keys from accordions |
| `AccordionItem` on `Accordion.Item` | No element: the trigger and panel name their item with `value` | Both build on `disclosure.ts`, as Collapsible's roles do. Wrap an item in an element of your own if your layout needs one |
| `Accordion.Header` (`<h3>`) | Your own heading around the trigger | You pick its level |
| `AccordionTrigger` on `Accordion.Trigger` | `accordion.trigger()` on your native button | `render` and `nativeButton` aren't ported |
| A disabled trigger keeps `tabindex="0"` with `aria-disabled="true"` | The same once the script runs, and the native `disabled` attribute before | So the server's HTML is right without JavaScript, and the Disabled example has Base UI's three tab stops |
| Two chevrons, down and up, swapped on `aria-expanded` | One chevron that `indicator()` draws in the trigger's `::after`, and turns | Looks the same at rest. The turn uses the motion tokens, and forced colors draw it with borders. A preset's icon library doesn't redraw the mark |
| `AccordionContent` on `Accordion.Panel` | `accordion.panel()` on your element, built on `disclosurePanel()` | Same `role="region"` and `aria-labelledby` |
| `--accordion-panel-height` | `--collapsible-panel-height` | One custom property for both |
| `data-open`, `data-disabled`, `data-panel-open`, `data-starting-style`, `data-ending-style` | On the panel, the trigger and the root | Panels also render `data-closed` |
| `data-index` | Not rendered | Style by position with `:nth-child()` |
| Accordion classes in `style-nova.css`, the style shadcn's docs render | Same measures | The line between items, drawn by the root above each item but the first, `py-2.5`, `text-sm font-medium`, `hover:underline`, the `pb-2.5` space under a panel's text, and its link and paragraph rules (#235) |
| `focus-visible:ring-3` | The theme's 2px outline in `--ring` | Stays visible in forced colors |
| `aria-disabled:opacity-50` | `disabledState` from `styles.ts` | On a disabled trigger, before the script runs too |
| Docs: the lead demo, Basic, Multiple, Disabled, Borders, Card, RTL | `AccordionDemo`, `AccordionBasic`, `AccordionMultiple`, `AccordionWithDisabled`, `AccordionWithBorders`, `AccordionCard`, `AccordionRtl` | shadcn's text, starting state and widths, in its order (#235). Disabled and Borders keep their earlier headings, With disabled and With borders, so their published links still land |
| — | `AccordionRichContent` | Paragraphs, a link and a button in the panels, in a Card, with the item headings one level below its title |
| — | `AccordionControlled`, `AccordionHiddenUntilFound`, `AccordionDetails` | A controlled accordion that keeps one item open, Base UI's find-in-page demo, and native `<details>` that open one at a time without JavaScript |

### Where it looks different from shadcn

- **The chevron turns** instead of swapping for another icon. At rest it looks the same.
- **Long triggers wrap** next to the chevron, with a gap between them, instead of running into it.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Each trigger is a native button inside the caller's heading, with `aria-expanded`. An open panel is a region named by its trigger, and the trigger's `aria-controls` names it.
- Tab and Shift+Tab move between triggers, disabled ones too, which neither keys nor clicks open. Enter and Space open and close items. Single mode closes the other item.
- A horizontal accordion keeps those keys and its open items, the arrows, Home and End leave focus where it is, and a click still opens an item.
- Every `aria-controls` and `aria-labelledby` on the example page points at an element, ids are unique, and the server's ids pair up after hydration too.
- The server renders the first state, and hydration keeps it. An accordion the page renders outside any client entry stays as the server rendered it.
- Changes can be cancelled. A controlled accordion changes only when its owner renders it.
- Open state, ids and focus stay with each item when items are reordered, removed and added. Separate accordions keep separate state.
- Closed panels hold nothing focusable, and closing ones are `inert`: Tab skips a panel while it shrinks. Focus in a closing panel moves to its trigger.
- Find in page opens a `hiddenUntilFound` item through `beforematch`, and leaves a disabled item closed.
- Native `<details>` that share a `name` open one at a time without JavaScript, and the open one's chevron turns.
- Each role works on a plain element: `accordion.trigger()` on a `<button>` and a `<summary>`, `accordion.panel()` and `accordion.root()` on any element, with their server HTML, events, cancellation and cleanup.
- Trigger text is 4.5:1 or more in both themes. The focus ring shows, also in forced colors.
- Panels move over `--duration-normal`, and in 0s with reduced motion.
- The chevron sits on the left in right-to-left text.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme, with items open.
- The page fits 320px without scrolling sideways, with normal text and at 200%.

Not checked, so not claimed:

- Real find in page (Ctrl+F) can't be driven by Playwright. The tests fire `beforematch` themselves.
- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested. Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
