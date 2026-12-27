# Trace

A list of lines for the steps an agent takes, such as calling a tool, reading a file or thinking. A line can expand to show more, link to a page, or open a dialog or sheet.

- Source: `registry/ui/trace.tsx`, which exposes the mixins of `registry/lib/trace-mixins.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts` and `registry/lib/announce.tsx`. A row that expands uses `registry/ui/collapsible.tsx` beside it.
- Examples: `registry/examples/trace-example.tsx`. Run them with `bun run trace-examples` (http://localhost:4429/).
- Upstream: shadcn/ui [`trace.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/trace.tsx), its Trace classes in `apps/v4/registry/styles/style-nova.css`, and its [docs](https://ui.shadcn.com/docs/components/base/trace).

Use Trace for the steps, [Message](message.md) for the reply, and [Marker](marker.md) for notes and dividers between turns. The AI Elements patterns built on Trace, such as Plan, Queue or Tool, are catalog patterns of their own (R-1154).

## Usage

```tsx
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

<div mix={trace()}>
  <span mix={trace.line()}>
    <span mix={trace.icon()}>
      <SearchIcon />
    </span>
    <span mix={trace.title()}>Searched for minimumReleaseAge</span>
  </span>
  <collapsible.Context>
    <div>
      <button mix={[trace.trigger(), collapsible.trigger()]}>
        <span mix={trace.line({ status: 'error' })}>
          <span mix={trace.icon()}>
            <TerminalIcon />
          </span>
          <span mix={trace.title()}>Failed to run pnpm --version</span>
          <span mix={trace.status()}>{traceStatusWords('error')}</span>
        </span>
      </button>
      <div mix={[trace.content(), collapsible.panel()]}>command not found: pnpm</div>
    </div>
  </collapsible.Context>
</div>
```

You render every element, and the mixins give it its look and behavior. `trace.line()` is always the line. To make a line do something, wrap it in that thing's trigger or in a link:

```text
<div mix={trace()}>                       the list
├── <span mix={trace.line()}>             text, not a tab stop
│   ├── <span mix={trace.icon()}>
│   ├── <span mix={trace.title()}>
│   ├── <span mix={trace.status()}>       hidden status words
│   ├── <span mix={trace.description()}>
│   └── <span mix={trace.icon()}>
├── collapsible.Context > <div>           a row that expands
│   ├── <button mix={[trace.trigger(), collapsible.trigger()]}>
│   │   └── trace.line()
│   └── <div mix={[trace.content(), collapsible.panel()]}>
├── <a href> → trace.line()               a link
└── dialog.trigger() → trace.line()       a dialog, sheet or drawer
```

## How it runs

Every mixin renders its attributes and styles on the server, so the lines, icons, titles, descriptions and status words are in the server's HTML, and so is the detail of a closed row, hidden. A row's trigger and panel are RemixCN's [Collapsible](collapsible.md) roles: they work once the browser runs them inside your client entry, as the examples do. Before that, the server HTML shows each row as it starts, open or closed, and the triggers are `type="button"` and do nothing. Hydration keeps that state. A link row is a native link, so it works without JavaScript. The live region of a list that announces joins the list once its script runs, before any line can change.

## API

Each mixin goes on an element you render, beside your own mixins.

### `trace(options?)`

A list or one row, such as a `<div>` (`data-slot="trace"`), which stacks its children with a gap. It adds no role. It also styles a link or trigger that wraps a line directly inside it: the element becomes a row of text that fits its line, and a button drops its native box. These rules sit in `:where()`, so your own styles on the element win.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `announce` | `boolean` | not set: it follows the nearest outer list, which is off unless set | Reads status changes aloud. See [Announcing status](#announcing-status) |
| `status` | `'running' \| 'error' \| 'pending'` | not set: done | The state of the work a row reports, written as `data-status`. Its own lines, directly inside it or inside its trigger or link, take it when they set none, and its trigger turns red on `error`. A change is announced like a line's, with the text of its first line, or without one its trigger's or link's text and the status words |

### `trace.line(options?)`

A line, such as a `<span>` (`data-slot="trace-line"`): an icon, a title, and maybe status words, a description and a trailing icon. It's text, not a tab stop. Long titles wrap; a description and a trailing icon move under a long title instead of squeezing it.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `status` | `'running' \| 'error' \| 'pending'` | not set: the work is done | Colors the line and, while running, shimmers its title. It renders as `data-status`. When it changes, the list around it hears the line's text |

| Status | Use for | Looks | Assistive technology hears |
| --- | --- | --- | --- |
| none | Work that is done: "Ran pnpm install" | Muted text | The title |
| `error` | Work that failed. Say so in the title: "Failed to run pnpm lint" | `--destructive` text, on hover too | The title, then "(failed)" |
| `running` | Work in progress, in the present tense: "Running pnpm build" | The title shimmers, still for reduced motion and plain in forced colors | The title, then "(in progress)" |
| `pending` | Work that hasn't started, such as a plan step: "Run pnpm test" | Its icons, title and description dim to 60%. For readers who ask for more contrast, only the icons do | The title, then "(not started)" |

`traceStatuses` lists the statuses, and `traceStatusLabels` holds the default words.

### `trace.status()` and `traceStatusWords(status?, label?)`

The status words assistive technology hears after the title go in a visually hidden span with `trace.status()` (`data-slot="trace-status"`). `traceStatusWords()` gives them with their leading space, such as " (failed)", from `traceStatusLabels`, your own `label`, or nothing for a done line or an empty label, for a title that already says it. A mixin can't add text, so the words are yours to render.

### `trace.icon()`

An icon's wrapper, such as a `<span>` (`data-slot="trace-icon"`, `aria-hidden="true"`), 1rem wide and one line high, so it sits on the first line of a title that wraps. Before the title it names the action. After it, it's the indicator, such as a chevron for a dialog row or an arrow for a link to another site, and sits a little closer. Mirror an icon that points onward with `mirrorInRtl` from `styles.ts`, as the examples' chevrons and arrows do.

### `trace.title()`

The title (`data-slot="trace-title"`). It names the line, so write a sentence that says what happened: "Edited trace.tsx", not "trace.tsx". It wraps, and breaks a long word such as a path, instead of truncating.

### `trace.description()`

A description after the title (`data-slot="trace-description"`), for a count, a duration or a diff stat. It uses tabular figures. It moves under a long title instead of squeezing it.

### `trace.trigger({ status })`

A row's trigger, a native `<button>` (`data-slot="trace-trigger"`) beside [collapsible.trigger()](collapsible.md#collapsibletrigger), which gives it `type="button"`, `aria-expanded` and `aria-controls`. Put a line in it. It draws a chevron in its own `::after`, after the line and on its first line, that turns down while the row is open, and takes the `--destructive` color when its line failed. A disabled row's trigger is natively disabled and dimmed.

A trigger may also hold a line's icon, title and status directly, without the line, as [Terminal](terminal.md) and [Test Results](test-results.md) rows do. Then `status` is the line's: it sets `data-status`, colors the trigger `--destructive` for `error`, shimmers its title while `running`, dims its icon, title and description while `pending`, and in an announcing `trace()`, reads each change once, as a line does: its own text, with the words of its `trace.status()`.

### `trace.content()`

A row's detail (`data-slot="trace-content"`) beside [collapsible.panel()](collapsible.md#collapsiblepaneloptions), which draws a line down its start edge and mutes its text. Its margins close with its height. Style it with your own mixins on the same element, such as `white-space: pre-wrap` for reasoning, or a flex row of badges in an element inside it. A closed panel stays in the document, hidden, so nested rows keep their state.

### `announceTrace(element, words)`

Asks the list around `element` to announce `words`, as a line whose status changes does. Use it for a line that replaces another, such as a tool call that becomes a row, whose first status a list never reads. Without a list that announces, it says nothing.

### Rows

A row that expands is a [`collapsible.Context`](collapsible.md) around an element of your own, such as a `<div>`, with the trigger and the panel inside it: `open`, `defaultOpen`, `disabled` and `id` go on the Context. The trigger announces `CollapsibleChangeEvent`, and the panel does when find in page opens it, so listen with `onCollapsibleChange(…)` from `collapsible.tsx` on the row's element. That element may take `trace({ status })`, as in `<div mix={trace({ status: 'running' })}><collapsible.Context>…</collapsible.Context></div>`: its gap then stands in for the detail's top margin.

## Composition

- **Links.** Wrap the line in a native `<a>`. For a link to another site, add an arrow icon after the title and visually hidden " (opens in a new tab)" text inside the title, as `SourceLink` in the examples does.
- **Dialogs, sheets and drawers.** Wrap the line in a button with `dialog.trigger()`, also for a sheet, or with `drawer.trigger()`. The dialog owns its open state, Escape and the return of focus.
- **Nested rows.** Put a list inside the row's panel. Each row toggles only itself. A row's change event bubbles through the rows around it, so a listener on one row's element checks that the event's target is one of its own children, as `onOwnChange` in the examples does.
- **Open while streaming.** To open a row while it streams and let the reader's click win, keep the reader's choice and pass `open={choice ?? running}` to the Context, as `ThinkingRow` in the examples does. This replaces shadcn's `open ?? running` with `onOpenChange`.
- **Static or expandable.** A row with nothing to show is a line. Once it has detail, wrap the line in a row's trigger.
- **Muted detail.** The detail mutes its text. A block with its own background inside it, such as a Code Block, sets its own text color.

### Announcing status

Colors and the shimmer show a status, and the hidden words after the title say it to assistive technology when someone reads the line. A change of status isn't read aloud by default, so a busy list doesn't talk over everything else.

Inside a [Message Scroller](message-scroller.md), new rows are read as they're added, because its content is a log. Set `trace({ announce: true })` on a list to read changes of status aloud too. Once its script runs, the list adds a visually hidden `role="status"` region (`data-slot="trace-announcer"`), which screen readers read politely, through `createAnnouncer()` from `registry/lib/announce.tsx`. When a line's `status` changes, the region says the line's text once the change renders, such as "Ran node --version" or "Failed to run pnpm --version (failed)". Lines that change in the same update are read as one message. The region says nothing when the page loads or when a line first appears. Nested lists follow their outer list; set `trace({ announce: false })` on one to keep it quiet.

A line is announced when the same line changes. Keep it in place while its status changes: render a tool call as a row from the start, as `CommandRow` in the examples does, or announce its replacement with `announceTrace()`. A line that moves into a trigger, or remounts, starts over, and its first status isn't read.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Trace` | `trace()`, a mixin on your list element | `*:has-[>[data-slot=trace-line]]` becomes `& > :where(:has(> [data-slot="trace-line"]))` in its own rule, with a reset for native buttons that Tailwind's preflight gave upstream |
| — | `announce` on `trace()` | New. The ticket asks for an announcement option instead of an always-on live region. Its region joins the list in the browser, since a mixin can't render children |
| `TraceLine` with `status` | `trace.line({ status })` | `in-[a,button]` becomes `:where(a[href], button:enabled) &` in the line's own rule |
| — | `trace.status()`, `traceStatusWords()`, `traceStatusLabels`, `traceStatuses` | New: hidden words for the status, which you render, since a mixin can't add text |
| `data-[status=pending]:opacity-60` | Dims the line's icon, title and description, each to 60% | A line beside them, such as a trigger's focus ring, isn't dimmed. With `prefers-contrast: more`, only the icons dim, since text at 60% opacity falls to about 2.4:1 in light mode |
| `data-[status=running]:*:data-[slot=trace-title]:shimmer` | `shimmer()` from `styles.ts` on the title, keyed to the running line | Still for reduced motion, plain in forced colors. Its highlight is shadcn's, and keeps 4.5:1 with more contrast |
| `TraceIcon` | `trace.icon()` | `[[data-slot=trace-title]~&]:-ml-1` becomes the icon's own rule. One line high instead of `size-4`, so it sits on a wrapped title's first line |
| `TraceTitle` with `truncate` | `trace.title()`, which wraps | Truncated text is lost on a narrow screen. A long title keeps the room its icons leave, and a description moves under it |
| `TraceDescription` with `text-muted-foreground/70` | `trace.description()`, the same, and in `--muted-foreground` with more contrast | 70% of the muted color misses 4.5:1. It moves under a long title instead of `shrink-0` |
| `TraceCollapsible` on Base UI's Collapsible | A `collapsible.Context` around your row element | `onOpenChange` becomes `CollapsibleChangeEvent`, which `onCollapsibleChange()` listens for. Upstream's type that requires `onOpenChange` with `open` has no equivalent: a controlled row changes when its owner renders it |
| `TraceCollapsibleTrigger` with a chevron | `trace.trigger()` beside `collapsible.trigger()` on your button | The chevron is `indicator('chevron')` from `styles.ts` in the button's `::after`, turns over `--duration-normal`, and points to the inline end, mirrored in right-to-left text, while closed |
| `TraceCollapsibleContent` with `className` on the inner div | `trace.content()` beside `collapsible.panel()` on your panel element, without an inner div | It moves its height and margins itself over `--duration-normal` (shadcn's `duration-200`), and in 0s for reduced motion. The detail sets `text-sm` and `leading-relaxed`, so its size doesn't depend on the page |
| `focus-visible:ring-3 ring-ring/50`, `outline-none` | The theme's 2px outline | Stays visible in forced colors |
| `in-[a:hover,button:hover]:text-foreground`, `hover:text-foreground` | Same, only on enabled buttons and links with `href` | Inside `@media (hover: hover)`, so a tap on a touch screen leaves none behind (#1653) |
| `has-[[data-status=error]]:text-destructive` on the trigger | Same | |
| Docs: Demo, Trace Line, Status, Description, Collapsible, Open State, Link, Dialog, Sheet, Group, Sources, Chain of Thought, Commit, Whole Turn, Reasoning, Tool | `TraceDemo`, `TraceStatic`, `TraceStatus`, `TraceDescriptionDemo`, `TraceCollapsibleDemo`, `TraceOpen`, `TraceLink`, `TraceDialog`, `TraceSheet`, `TraceGroupDemo`, `TraceSources`, `TraceSteps`, `TraceCommit`, `TraceTurn`, `TraceThinking`, `TraceToolCalls` | The AI SDK's `useChat` and its scripted transport become timers that stop when the example leaves or starts again. Upstream's kitchen-sink `trace-example.tsx` shows the same compositions: Chat is `TraceDemo`, Rows are `TraceLink`, `TraceDialog`, `TraceSheet` and `TraceCollapsibleDemo`, Task is `TraceSteps` |
| Docs: Accessibility, "Inside a Message Scroller, each line is announced once" | Same, and `announce` | RemixCN's Message Scroller content is a `role="log"` that reads new rows. `announce` adds the changes of status, which a log doesn't read |

### Where it looks different from shadcn

- **Titles wrap.** A long title wraps instead of ending in an ellipsis, and a description or trailing icon that doesn't fit beside it moves under it.
- **Pending text is dimmed, as shadcn's is.** It keeps its full color for readers who ask for more contrast, and "(not started)" says the state in words.
- **Descriptions are as dark as the line with more contrast.** By default they're lighter, as shadcn's are, below 4.5:1.
- **Chevrons mirror.** In right-to-left text, the trigger's chevron and the examples' onward icons point left.
- **The examples use invented sites.** Links point to `example.com` addresses.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Lines are text and no tab stop. Icons are hidden from assistive technology. A row's trigger, link or dialog trigger is named by its line: the title, the hidden status words and the description.
- Enter, Space and clicks open and close a row. Tab reaches link rows and triggers.
- A controlled row changes through its owner, from the row's trigger or another button. Nested rows report only their own changes to a listener that checks the target.
- When a row closes while focus is inside it, also from a nested row, focus moves to its trigger, and Tab skips the closed detail. A kept panel keeps nested rows' state.
- A dialog row opens with Enter and returns focus to the row on Escape.
- With `trace({ announce: true })`, status changes are read through one polite region, together when they change at once, and the same words again. Nothing is read on load, when a call starts, or in a list set to `trace({ announce: false })`.
- Each mixin is tested on a plain element of its own, from the server's HTML through hydration, updates and removal.
- The server renders the first state with a closed row's detail in its HTML, and hydration keeps it. Without JavaScript, triggers do nothing and submit nothing, link rows work, and no live region shows.
- Titles, descriptions and detail text reach 4.5:1 in every status and both themes with more contrast, and so does a running title through its whole shimmer.
- The shimmer and the chevron's turn stop for reduced motion. Running titles are plain text in forced colors. Triggers, link rows and dialog rows show the 2px focus ring, also in forced colors.
- Chevrons and onward icons mirror, and lines start on the right, in right-to-left text.
- Long titles, long words and long detail wrap, and a description moves under a long title. The page fits 320px without scrolling sideways, with normal text and at 200%.
- axe-core finds no WCAG 2.2 A or AA violations on the example page in either color scheme, with rows open and a run finished.

Not checked, so not claimed:

- How screen readers (NVDA, JAWS, VoiceOver, TalkBack) read the hidden status words and the announcements. Safari itself wasn't run, only Playwright's WebKit. Forced colors were emulated, not tested in Windows.
- This isn't an accessibility certification.
