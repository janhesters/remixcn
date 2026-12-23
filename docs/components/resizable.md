# Resizable

Panel groups in a row or a column that resize with the pointer and the keyboard, with nested groups, minimum, maximum and default sizes, collapsible panels, and layout events. It replaces react-resizable-panels 4.5.8, the version shadcn's lockfile pins.

- Source: `registry/ui/resizable.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/state.ts` and `registry/lib/gesture.ts`.
- Examples: `registry/examples/resizable-example.tsx`. Run them with `bun run layout` (http://localhost:4402/), and `bun run capture:layout` writes the screenshots in `docs/images/layout/`.
- Upstream: shadcn/ui [`resizable.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/resizable.tsx), its [docs](https://ui.shadcn.com/docs/components/base/resizable), and [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) 4.5.8 for the behavior.

## How it runs

| Entry | Element | Without JavaScript |
| --- | --- | --- |
| Resizable | Your own elements: a group, its panels in a flex row or column, and `role="separator"` handles between them, inside `resizable.Context` | The server renders the layout in CSS: each panel's default size, or its share of the Context's layout, within its minimum and maximum, filling the group. The handles are static separators: not focusable, no resize cursor |

`resizable.Context` holds the layout its parts share and renders nothing of its own. `resizable.group()`, `resizable.panel()` and `resizable.handle()` are mixins on the elements you render (R-1667, #1217). The panels and handles join the Context through `registerPart()` of `state.ts`, and each handle drags through `drag()` of `gesture.ts`. The mixins run inside a client entry of your app, as every example does, so the panels stay live. None of them is a client entry itself: a Context with live children can't be one, since the server renders an entry's component children to static HTML.

Once the browser runs it, each handle becomes a focusable separator with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and `aria-controls` pointing at the panel before it.

## Composition

```tsx
import { onResizableLayoutChanged, resizable } from './ui/resizable.tsx'

<resizable.Context direction="horizontal">
  <div mix={[resizable.group(), onResizableLayoutChanged((event) => save(event.layout))]}>
    <nav id="sidebar" mix={resizable.panel({ defaultSize: '25%', minSize: '12rem', collapsible: true })}>
      …
    </nav>
    <div aria-label="Resize the sidebar" mix={resizable.handle({ withHandle: true })} />
    <main id="content" mix={resizable.panel()}>…</main>
  </div>
</resizable.Context>
```

- **Your elements.** You render the group, each panel and each handle, and mix in its role, so a panel can be a `<nav>`, a `<main>` or a `<section>` with its own attributes, styles and mixins. Panels and handles are direct children of their group, in the order they show, as in react-resizable-panels. Each Context holds one group. A group, panel or handle outside its Context fails its render with an error that names it. Nest a Context and its group inside a panel for a two-way layout.
- **Sizes.** A string such as `"25%"` or `"25"` counts percent of the group. A number counts pixels, and strings may say `px`, `rem`, `em`, `vh`, or `vw`. Before the browser runs the group, as on the server, each panel lays itself out with CSS: its share of the Context's layout, or its `defaultSize` in its own unit, is its flex basis and, for a share, its flex-grow, so sizes that leave room grow in proportion and sizes that overfill shrink in proportion; a panel without one takes what the others leave. Every panel's `minSize` and `maxSize` are its CSS minimum and maximum on the group's axis, in their own units, whether it has a size or not, and flexbox keeps them by moving the difference to the other panels. A collapsible panel below halfway to its minimum renders collapsed. The browser tests check this against the layout `fitLayout` gives for a controlled share below a minimum or above a maximum, defaults that leave room or overfill, a panel without a size beside defaults in a row and a column, including one at its maximum or minimum, a pixel default, and a collapsed panel, and that the panels fill the group. CSS counts a percentage of the whole group, handles included, so a share may differ by about a handle's width. Once it measures the group, the group lays the panels out with `fitLayout` itself. From that first measured layout on, each change starts from the current layout, so panels that come and go keep the others' proportions.
- **Bounds.** `checkPanels` rejects sizes that can never work: a size it can't read, a negative one, more than 100%, a minimum above the maximum, a collapsed size above the minimum, a default outside the bounds, or minimums and maximums that can't fill the group. A panel's own impossible sizes fail its render with a `RangeError` that names the panel and the prop, on the server too; the group's totals are checked once the browser runs it. Mixed units only compare at the measured size. There, a minimum wins over a smaller maximum, minimums that overfill the group shrink in proportion, and maximums that can't fill it grow in proportion.
- **Identity.** A panel's element `id` names it in the layout, so keep ids unique on the page. A panel without one gets a generated id. Give panels that come and go an `id`. When a panel joins, it takes its default size or an equal share, and the others shrink in proportion. When one leaves, the others share its space in proportion.
- **Events in place of callbacks.** `ResizableLayoutChangeEvent` (`'remixcn:resizable-layout-change'`) fires on the group before each change while you drag or press a key. It bubbles and is cancelable: `preventDefault()` keeps the current layout. `ResizableLayoutChangedEvent` (`'remixcn:resizable-layout-changed'`) fires once the drag, key, or double click is done and the group has rendered the result. Listen with `onResizableLayoutChange()` and `onResizableLayoutChanged()` on the group or an ancestor. With a controlled `layout`, the changed event reports what the owner rendered, and doesn't fire when the owner kept the old layout. A nested group's events bubble through its parent group, so check `event.target` when you listen on an ancestor.
- **Controlled layout.** Pass `layout` to the Context to own it. The group renders it within the panels' bounds and only changes when you render a new one, usually from the change event. This replaces the imperative `groupRef.setLayout()`, and `panelRef.collapse()`, `expand()`, and `resize()`. The Collapsible example hides and shows a panel from a button this way.
- **Persistence.** The Context stores nothing. To restore a layout, keep `event.layout` from the changed event where you like, and pass it back as `defaultLayout`.
- **Handlers.** Listeners you mix in before `resizable.handle()` run before the handle's own. Call `preventDefault()` on a `pointerdown`, `keydown`, or `dblclick` to keep the handle from acting on it, for example to turn off the double-click reset.

## API

### resizable.Context

| Prop | Type | Default |
| --- | --- | --- |
| `direction` | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `layout` | `ResizableLayout` (panel id to percent) | not set: the Context keeps its own layout |
| `defaultLayout` | `ResizableLayout` | not set: the panels' default sizes |
| `disabled` | `boolean` | `false` |

### resizable.group()

Takes no options. Renders `data-slot="resizable-panel-group"`, `data-direction`, `data-disabled`, and `data-dragging` while a handle is dragged, and lays its panels out in a flex row or column.

### resizable.panel(options)

| Option | Type | Default |
| --- | --- | --- |
| `defaultSize` | `ResizableSize` | an equal share of what the other defaults leave |
| `minSize` | `ResizableSize` | `0%` |
| `maxSize` | `ResizableSize` | `100%` |
| `collapsible` | `boolean` | `false` |
| `collapsedSize` | `ResizableSize` | `0%` |

Renders the panel's `id`, `data-slot="resizable-panel"`, its `flex` beside your own styles, and `data-collapsed` while collapsed. A panel at 0% is `inert`, so focus can't move into content nobody sees.

### resizable.handle(options)

| Option | Type | Default |
| --- | --- | --- |
| `withHandle` | `boolean`: draws a grip on the line, in the handle's own `::before` | `false` |
| `disabled` | `boolean` | `false` |

Renders `role="separator"`, `data-slot="resizable-handle"`, `aria-orientation` (vertical in a horizontal group), `aria-disabled`, `data-dragging`, `data-with-handle`, and `data-edge="start"` or `"end"` while every panel on that side is closed. Give it an `aria-label`, such as "Resize the sidebar": a separator has no name of its own. It draws its grip itself, so leave the element empty.

Keys, once the browser runs it:

| Key | Action |
| --- | --- |
| Left and Right arrows, in a horizontal group | Move the line 5% that way, mirrored in right-to-left text |
| Up and Down arrows, in a vertical group | Move the line 5% that way |
| Home and End | Shrink or grow the panel before the line as far as it goes. At its minimum, Home collapses a collapsible panel |
| Enter | Collapse the panel before the line, or else the one after it, if it's collapsible. Again, restore it to its earlier size |
| F6, Shift+F6 | Move focus to the next or previous handle of the group |
| Escape, while dragging | Put the layout back as it was when the drag started |

A double click puts the first neighbor with a default size back to it.

The pointer reaches further than the 1px line: 5px to each side of it, and 12px on a touch screen. Where the line of a nested group meets the line around it, one press moves both, and a double click resets both. The cursor shows it: both ways along one line, all four ways where two meet, and only the way back once the pointer is past a panel's bound. When a closed panel leaves the line at the group's edge, which clips the outer half, the area reaches 10px into the group, and 20px on a touch screen. Keep small controls that far from a line, since it takes the press first. A handle you draw wider, such as 12px, adds only what's missing.

The file also exports the layout math it uses: `checkPanels`, `resolveBounds`, `fitLayout`, `adjustLayout`, and `separatorValues`, with their types. They're pure functions, so you can compute a layout for `layout` with the same rules.

## Source and behavior map

Upstream: `apps/v4/registry/bases/base/ui/resizable.tsx`, its example and the `cn-resizable-*` classes of `apps/v4/registry/styles/style-nova.css` at the pinned shadcn/ui commit, and react-resizable-panels 4.5.8. RemixCN copies no code from react-resizable-panels. It maps the behavior to the platform.

| Upstream | RemixCN |
| --- | --- |
| `ResizablePanelGroup` over `Group` | `resizable.Context`, which holds the layout, and `resizable.group()` on your element, a flex row or column. `orientation` becomes the Context's `direction`, and `aria-orientation` on the group `data-direction`, since ARIA doesn't allow it on a plain element |
| `ResizablePanel` over `Panel` | `resizable.panel()` on your element. Once the browser runs it, sizes are `flex-grow` values that add up to 100, with `flex-basis: 0`, as in the library |
| `ResizableHandle` over `Separator`, with `withHandle` | `resizable.handle({ withHandle })` on your element. The 1px line is a border, so it stays in forced colors, in `--border`, or in `--input` at 3:1 with more contrast. The grip is a 4 by 24px pill in the handle's `::before`, since a mixin adds no children, drawn with borders and centered on the line. The line keeps its color under the pointer, as shadcn's does |
| `orientation`, `defaultSize`, `minSize`, `maxSize`, `collapsible`, `collapsedSize`, `id`, `disabled` on the group and the handle | `direction` and `disabled` on the Context, the sizes as the panel's options, its element `id`, and `disabled` as the handle's option, with the library's units: numbers in pixels, unitless strings in percent, and `%`, `px`, `rem`, `em`, `vh`, `vw` |
| `defaultLayout` | The same prop, on the Context |
| `onLayoutChange`, `onLayoutChanged` | `ResizableLayoutChangeEvent` and `ResizableLayoutChangedEvent`, which bubble, with their `onResizableLayoutChange()` and `onResizableLayoutChanged()` mixins, through `state.ts`. The first is cancelable |
| `groupRef` (`getLayout`, `setLayout`), `panelRef` (`collapse`, `expand`, `getSize`, `isCollapsed`, `resize`) | The Context's controlled `layout` and the change events. `data-collapsed` shows a collapsed panel |
| `elementRef` | `mix={ref(...)}` on your element |
| Arrow keys by 5%, Home, End, Enter to collapse and restore, F6 between separators | The same keys. RemixCN mirrors Left and Right in right-to-left text, where the library doesn't. Enter also collapses the panel after the line when only that one is collapsible |
| Collapse below halfway between the collapsed size and the minimum | The same rule for collapsing. Expanding a collapsed panel by drag uses the same halfway point, as `collapsedThreshold` describes in later versions |
| Double click resets to the default size | The same. Cancel the `dblclick` event to turn it off, in place of `disableDoubleClick` |
| Pointer drag with a global cursor and hit regions around separators | `drag()` of `gesture.ts`: Pointer Events with pointer capture on the handle, `touch-action: none`, the library's cursors on the group and the handle while dragging, and no text selection. The library takes a press within 5px of the line, and 10px on touch, by measuring from the window. Here the handle's `::after` covers 5px and 12px to each side, so the press lands on the handle itself. Nested groups find the lines that cross at the press through their Contexts and move them together. Pointer cancel and Escape put the layout back; a lost capture or released buttons keep the layout the drag reached. A drag ends when its handle leaves the group |
| `onResize` on a panel | Not ported. Read `event.layout[id]` from the group's change event |
| `collapsedThreshold`, `groupResizeBehavior`, `disabled` on a panel, `disableCursor`, `resizeTargetMinimumSize`, `resizePreviewMode` | Not ported. The press area has the size `resizeTargetMinimumSize` starts with, or more. A panel keeps its share in percent when the group resizes, and bounds in pixels refit. Disable the handles next to a panel to fix its size |
| Server rendering with a layout shift for percentages | The server renders the layout in CSS, in each size's own unit, within each panel's bounds. Handles turn on after hydration |
| The page's demos, in order: Demo, Vertical, Handle, RTL, each `max-w-sm` | `ResizableNested` (the lead: One beside Two over Three, a grip on each line), `ResizableVertical`, `ResizableWithHandle` and `ResizableRightToLeft` (the lead demo in Arabic, with its own `dir="rtl"`), each 24rem wide at most and as tall as on shadcn's page. Then `ResizableHorizontal`, `ResizableControlled` and `ResizableCollapsible` from `resizable-example.tsx` |

## Accessibility checks

Automated (`bun run test`, `bun run test:browser`, `bun run test:e2e`). The browser and end-to-end tests run in Chromium, Firefox, and WebKit:

- axe-core: no WCAG 2.2 A or AA violations on the examples, before and after hydration, in light and dark.
- Server HTML: the layout from default sizes in each unit and static separators without a tab stop. Hydration: the same layout, focusable separators with values and `aria-controls`, and no console errors.
- Keyboard: arrows, Home, End, Enter, F6, and Escape on the handles, mirrored in right-to-left text.
- Pointer: mouse drags past the group, presses 4.5px and 9px beside a line, at the group's edge and where two lines cross, touch drags on a handle, and pointer cancel. Playwright drives real touch only in Chromium, so the other engines get the touch pointer events a finger sends.
- Bounds and changes: minimums and maximums, impossible sizes, collapse, nested groups, a resized group with pixel bounds, panels that come and go, a controlled layout, canceled changes, and two groups that stay apart.
- Plain elements: each mixin on its own host, hydrated from the server's HTML, following new options, and leaving no listener once unmounted.
- Cleanup: the observer disconnects and a drag stops once the group, or only the dragged handle, is removed in the middle of it.
- Forced colors: the handle lines and the grip keep their borders. Light and dark: the handle line uses `--border`, and with more contrast `--input`, which `theme.test.ts` keeps at 3:1. Focus: the theme's 2px outline on a handle. Reduced motion: nothing on it moves by itself. Reflow: 320px wide without scrolling sideways, also at 200% text.

Not checked yet:

- Screen readers. Nobody has listened to the separators in NVDA, JAWS, VoiceOver, or TalkBack.
- Real touch devices and Windows High Contrast. Touch and forced colors were emulated.
- Narrow panels at 200% text. On a 390px screen, a 25% panel is narrower than the word Sidebar, so the word breaks. The page doesn't scroll sideways, and dragging the handle widens the panel.

These checks show how the component behaves in three browser engines. They're not an accessibility certification.
