# Message Scroller

A chat transcript in a native scroll container. It opens a saved thread at the end or at its last question, follows a streamed reply only while you stay at the end, starts a new turn near the top with a peek of the message before it, keeps the message you're reading in place when content changes, and jumps to any message. Messages are your data: the scroller fetches nothing and connects to no AI.

- Source: `registry/ui/message-scroller.tsx`, which exposes the mixins of `registry/lib/message-scroller-mixins.tsx`. They need `registry/lib/announce.tsx`, `registry/lib/scroll-follow.ts`, `registry/lib/state.ts`, `registry/lib/styles.ts` and `registry/lib/theme.css`. The examples add Button for the jump button's look and an arrow from `registry/lib/icons.tsx`.
- Examples: `registry/examples/message-scroller-example.tsx`. Run them with `bun run message-scroller-examples` (http://localhost:4430/), and `bun run capture:message-scroller-examples` writes the screenshots in `docs/images/message-scroller/`.
- Upstream: shadcn/ui [`message-scroller.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/message-scroller.tsx), the [`@shadcn/react` primitive](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/packages/react/src/message-scroller) it wraps, and its [docs](https://ui.shadcn.com/docs/components/base/message-scroller).

## How it runs

| Part | Your element | Without JavaScript |
| --- | --- | --- |
| `messageScroller.Context` | None. It holds one transcript's scroll state, which the parts share, and renders only its children | — |
| `messageScroller.root()` | A frame around the viewport and the jump buttons, such as a `<div>` | Rendered |
| `messageScroller.viewport()` | A native scroll container, a labelled region in the tab order | Every message is there. The keyboard, the wheel and touch scroll it. It shows the start |
| `messageScroller.content()` | The rows, as a `log`, whose new rows one live region of the Context reads | Rendered |
| `messageScroller.item()` | One row | Rendered |
| `messageScroller.toBottom()`, `messageScroller.toTop()` | A native `<button>` to the end or the start | Hidden, inert and out of the tab order |

Every mixin runs inside a client entry of your app, as every example does. The Context isn't a client entry itself: an entry can't take your mixins, and its component children would render as static HTML. The server renders every message, so nothing depends on the browser to be read.

The server can't scroll. When a transcript opens at the end or at its last question, the viewport carries `data-pending-scroll` and stays hidden until the browser has scrolled it, so it doesn't jump. Two fail-safes keep the messages visible: a browser that runs no script shows the viewport at once (`@media (scripting: none)`), and a page whose script never loads shows it after two seconds, at the start.

## Composition

```tsx
import { ArrowDownIcon } from './lib/icons.tsx'
import { button } from './ui/button.tsx'
import { messageScroller } from './ui/message-scroller.tsx'

<div mix={css({ height: '32rem' })}>
  <messageScroller.Context autoScroll>
    <div mix={messageScroller.root()}>
      <div mix={messageScroller.viewport()}>
        <div mix={messageScroller.content()}>
          {messages.map((message) => (
            <div
              key={message.id}
              mix={messageScroller.item({ messageId: message.id, scrollAnchor: message.role === 'user' })}
            >
              <YourMessage message={message} />
            </div>
          ))}
        </div>
      </div>
      <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>
        <ArrowDownIcon />
      </button>
    </div>
  </messageScroller.Context>
</div>
```

- **Height.** The frame fills its parent, so give the parent a height.
- **Without a frame.** `messageScroller.root()` is optional. Without it, give the element around the viewport and the button a height and `position: relative`, which place them. The viewport then draws its own focus ring.
- **Rows.** Mix `messageScroller.item()` into every direct child of the content: a message, a marker, a typing row or a "load earlier" row. Key rows by their message, so rows added above are new elements, and give message rows a stable `messageId`. Each row joins the Context through its registry when it mounts, so the scroller watches no DOM mutations to find them. Rows you put in another order keep their registration: the content's own children list tells the scroller they moved, so the visible rows and the current turn follow the new order, and a moved row isn't read as new.
- **Turns.** `scrollAnchor` marks the row that starts a turn, usually your own message, or a marker such as "Marcus joined". When one arrives, it lands near the top with `scrollPreviousItemPeek` pixels of the row before it, and the reply grows into the room below. A row that becomes an anchor in place, or a row that replaces a typing row, starts no turn.
- **Following.** With `autoScroll`, new content keeps the view at the end while you're there, through the shared follower of `scroll-follow.ts`. Scrolling toward older messages with the wheel, touch, the scroll keys or the scrollbar pauses it, also while a reply streams. Reaching the end again, the end button, or `scrollToEnd()`, resumes it. Each change dispatches a cancelable `ScrollFollowChangeEvent` on the viewport, which `onScrollFollowChange()` hears. A transcript that fits its viewport is at its end already, also one that opens at the start, so it follows once it grows. Once a reply fills the room below its question, following takes over from the held question.
- **History.** Rows added above the first message, also below a "load earlier" row without a `messageId`, keep the message you're reading in place. So do images and rows above it that change size, also after a jump to a message.
- **Focus.** The scroller never moves focus while it scrolls. A jump button moves focus to the viewport when you press it, since the button goes away once it arrives.
- **Announcements.** The server renders the content as a `log`. In the browser, the shared announcer of `announce.tsx` reads each new row once, from a hidden live region in the viewport, and the log itself gets `aria-live="off"`, so nothing is read twice. It reads a row's text as it arrives, not every streamed word. Set `aria-busy="true"` on the content while a reply streams, and the new rows wait until it's whole. A row that changed while the content was busy, such as a reply a retry writes into its own row again, is read with them once it ends; a change while the content isn't busy, such as a rating, isn't read. The rows a transcript opens with, older rows above the first message, and a live region inside a row, such as a typing row's `role="status"`, aren't read again. Your own `aria-live` or role on the content turns this off. Give the Context a new `key` when it shows another thread, so that thread opens instead of being read. The room a new turn needs below its reply is the content's `::after`, so the scroller adds no node to the log, and a render that changes no row announces nothing.
- **Jump buttons.** Put the button's look in front of the role, such as Button's secondary `icon-sm`, and an arrow or words inside it. Words name the button, and an arrow alone leaves it "Scroll to end" or "Scroll to start". A click handler of yours that comes before the role in `mix` and calls `preventDefault()` cancels the scroll.

Style your elements with `mix={css(...)}`, a `class`, or a rule in `@layer app`, as `AGENTS.md` describes.

## Other components

Upstream's three hooks become helpers that take your component's `handle`. Call them while rendering, in any component inside the Context, also outside the frame.

```tsx
function Toolbar(handle: Handle) {
  return () => {
    let scroller = getMessageScroller(handle)
    let { end } = watchMessageScrollerScrollable(handle)
    let { currentAnchorId } = watchMessageScrollerVisibility(handle)
    return (
      <button disabled={!end} mix={[button(), on('click', () => void scroller.scrollToEnd({ behavior: 'smooth' }))]}>
        Latest message
      </button>
    )
  }
}
```

| Helper | Replaces | Returns |
| --- | --- | --- |
| `getMessageScroller(handle)` | `useMessageScroller()` | The commands and the state: `scrollToMessage`, `scrollToEnd`, `scrollToStart`, `scrollable`, `visibility`, `onScrollableChange` and `onVisibilityChange` |
| `watchMessageScrollerScrollable(handle)` | `useMessageScrollerScrollable()` | `{ start, end }`, and renders the component again when it changes |
| `watchMessageScrollerVisibility(handle)` | `useMessageScrollerVisibility()` | `{ currentAnchorId, visibleMessageIds }`, and renders the component again when it changes |

The watchers stop when the component leaves. Code that isn't a component, such as a mixin, listens with `onScrollableChange(listener, signal)` and `onVisibilityChange(listener, signal)` until its signal aborts. Visibility tracking runs only while something watches it.

## API

### messageScroller.Context

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `autoScroll` | `boolean` | `false` | Follows new content while you're at the end |
| `defaultScrollPosition` | `'start' \| 'end' \| 'last-anchor'` | `'end'` | Where the transcript opens once it has rows. `'last-anchor'` opens at the last anchored row, or at the end when that turn fits or there's none. A changed value opens it again there |
| `scrollEdgeThreshold` | `number` | `8` | Pixels from an edge that still count as at it |
| `scrollPreviousItemPeek` | `number` | `64` | Pixels of the previous row kept in view above a new turn |
| `scrollMargin` | `number` | `0` | Pixels between a jump target and the aligned edge |

### Mixins

| Mixin | Options | Renders |
| --- | --- | --- |
| `messageScroller.root()` | — | `data-slot="message-scroller"` |
| `messageScroller.viewport()` | `preserveScrollOnPrepend` (default `true`). `role` defaults to `region`, `aria-label` to `Messages` unless you pass `aria-label` or `aria-labelledby`, `tabIndex` to `0` | `data-slot="message-scroller-viewport"` |
| `messageScroller.content()` | None. `role` defaults to `log`, `aria-relevant` to `additions`, and in the browser `aria-live` to `off` | `data-slot="message-scroller-content"`, and `data-spacer` with the custom properties `--message-scroller-spacer` and `--message-scroller-spacer-gap` while its `::after` holds room below a new turn |
| `messageScroller.item()` | `messageId`, `scrollAnchor` (default `false`) | `data-slot="message-scroller-item"`, `data-message-id`, `data-scroll-anchor="true"` or `"false"` |
| `messageScroller.toBottom()`, `messageScroller.toTop()` | `behavior` (`'smooth'` by default) | `type="button"`, `data-slot="message-scroller-button"`, `data-direction="end"` or `"start"`, `data-active="true"` or `"false"`, and `aria-label` "Scroll to end" or "Scroll to start" unless you pass one or the button shows words. The browser reads the words, so until the script runs the default label stays, while the button is inert. Inactive, it's `inert` with `tabindex="-1"` |

Each mixin throws when it isn't inside a `messageScroller.Context`.

The frame and the viewport carry the scroll state for styling: `data-scrollable` with `start`, `end` or both (match one with `[data-scrollable~="end"]`), `data-autoscrolling` for a moment while `scrollToEnd()`, the end button or the opening position scrolls to the end (following a reply doesn't set it), and `data-pending-scroll` until the opening position applies. The Context writes them on scroll, outside renders.

### Commands

| Command | Returns |
| --- | --- |
| `scrollToMessage(messageId, options?)` | `true` when it scrolled, or waits for a row that hasn't mounted while the transcript is still empty. `false` when no row has the id. A jump wins over the opening position and pauses following until your next gesture |
| `scrollToEnd(options?)` | `false` before the viewport mounts. Resumes following with `autoScroll` |
| `scrollToStart(options?)` | `false` before the viewport mounts |

Options: `align` (`'start'`, `'center'`, `'end'` or `'nearest'`; default `'start'`), `behavior` (default `'auto'`), and `scrollMargin` (default the Context's). `'smooth'` turns instant for reduced motion.

## Source and behavior map

Upstream: `apps/v4/registry/bases/base/ui/message-scroller.tsx`, its example and demos, `apps/v4/content/docs/components/base/message-scroller.mdx` and `content/docs/react/message-scroller.mdx`, the `.cn-message-scroller-content` class of `apps/v4/registry/styles/style-nova.css`, the `scroll-fade-b` utility of `packages/shadcn/src/tailwind.css`, and the primitive in `packages/react/src/message-scroller/` (`components.tsx`, `use-message-scroller-controller.ts`, `use-message-scroller-commands.ts`, `use-message-scroller-refs.ts`, `geometry.ts`, `stores.ts` and `types.ts`), all at the pinned shadcn/ui commit.

| Upstream | RemixCN |
| --- | --- |
| `MessageScrollerProvider`, `MessageScroller`, `…Viewport`, `…Content`, `…Item`, `…Button` with their props and defaults | `messageScroller.Context` with the provider's props, and the role mixins `root()`, `viewport()`, `content()`, `item()`, `toBottom()` and `toTop()` for the elements you render, with the same defaults and data attributes (R-1667) |
| The controller's modes, following, turn anchoring with a tail spacer, the hand-off from a held turn to following, the opening positions, queued `scrollToMessage`, alignments, margins and the edge threshold | The same rules and numbers, in one scroller per Context that its mixins attach to with `ref`. Its observers, listeners, frames and timers stop when the parts or the Context leave |
| Following releases on an upward scroll only while no scroll to the end is marked automatic, and every followed chunk marks it again | Following is the shared `scroll-follow.ts` follower: the reader's wheel, touch or scroll keys toward older messages, or an upward scroll that leaves the end, release it, and reaching the end again resumes it, each change a cancelable `ScrollFollowChangeEvent`. The scroller cancels a resume while it holds a turn or a jump, or without `autoScroll`. Only a command, the end button or the opening position marks the scroll as automatic. Upstream's rule kept following through a scrollbar drag for as long as a reply streamed, and kept the scrollbar transparent |
| After `scrollToMessage`, rows above the target move it until the reader's next gesture, unless the browser anchors the scroll | Once the jump arrives, the first visible row stays in place as when scrolling freely. A smooth jump that rows above move while it's on its way is aimed at its message again |
| `useMessageScroller`, `useMessageScrollerScrollable`, `useMessageScrollerVisibility` and their stores | `getMessageScroller(handle)`, `watchMessageScrollerScrollable(handle)` and `watchMessageScrollerVisibility(handle)`, plus `onScrollableChange` and `onVisibilityChange` for code outside a component. Visibility still runs only while watched, with an IntersectionObserver on the reading line |
| Rows registered by React ref callbacks; a MutationObserver on the rows; ResizeObservers on the viewport and the rows | Rows join the Context through `registerPart()` and its registry, in document order, so no MutationObserver looks for them. The content's MutationObserver, which already notes edits for announcements, also sees its children move, so rows a render reorders are read in their new order (#1399). The same ResizeObservers. A row whose `messageId` or `scrollAnchor` changes tells the scroller after its render |
| A new turn is the first anchor at or after the old row count; a replaced row anchors the first anchor never handled | A new turn is an anchored row the scroller hasn't seen. Upstream's rule jumped back to the first anchor of a loaded thread when a typing row was replaced, and to an old anchor when a row was inserted in the middle |
| Older rows are detected when the first row moves down, and the first visible row is restored where the browser didn't | Detected when a message row arrives before the first message row, so a "load earlier" row can stay on top. The first visible row is also restored when a row above it resizes or is added or removed, which engines without scroll anchoring need. A row that changed its own size stays as the browser left it |
| `data-pending-scroll` hides the viewport until the opening position applies; an inline script can scroll it first | The same attribute and hiding. It never hides without scripting, and shows after two seconds if the script never runs. The inline script isn't needed for that and isn't documented |
| Item rows with `content-visibility: auto` and `contain-intrinsic-size: auto 10rem` | Every row renders. A skipped row's height is a guess: in tests a jump to a far row landed 520px off in Chromium and 112px off in Firefox, and an image above the reader didn't resize until it came near. The ticket keeps referenced content rendered |
| `scroll-fade-b`: a scroll-driven mask that fades the bottom edge near the end | A mask while `data-scrollable~="end"`, none in forced colors. Since the mask clips the viewport's own outline, the frame draws the focus ring inside its edge. Without a frame, the viewport draws it and drops the fade while it's focused |
| `scrollbar-thin`, `scrollbar-gutter-stable`, `overscroll-contain`, `contain-content`, transparent scrollbars while `data-autoscrolling` | The same, with the scrollbar colors left alone in forced colors |
| `gap-6` between rows, 24px in Nova, `flex h-max min-h-full flex-col` content, `min-w-0 shrink-0` rows | The same |
| The button: secondary Button `icon-sm`, centered, `border-border bg-background`, scales and fades out when inactive, the arrow turned for the start, `inert` and `tabIndex={-1}` when inactive, `blur()` after a click | `messageScroller.toBottom()` and `messageScroller.toTop()` on your own button, with the same placement and motion on the motion tokens, so reduced motion turns the transition off. Its look and its arrow are yours, such as Button's secondary `icon-sm`; the border and background apply to the secondary variant, so another variant looks like itself. A click moves focus to the viewport instead of dropping it to the page. A click handler before the role that calls `preventDefault()` cancels the scroll |
| The log's own live region announces new rows | One shared announcer reads each new row once, as a whole message after `aria-busy`, and a kept row written again while busy, such as a retried reply, once it ends. Older rows loaded above stay quiet, and so does a render that changes no row |
| `hover:` on the button and on the outline's questions | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is, so a tap on a touch screen leaves no hover look behind (#1653) |
| `render` on the button | Not needed: you render the button and mix in its role |
| `spacerClassName` and the spacer `<div>` after the rows | The content's `::after`, sized by custom properties, so no node joins the log. Style it with `[data-slot="message-scroller-content"]::after` in `@layer app` |
| Smooth scrolling regardless of motion settings | Smooth turns instant for reduced motion |
| The virtualization recipe with TanStack Virtual | Not ported: it needs React. The viewport is a plain scroll element, so a virtualizer can own its rows |
| The page's eleven demos: the new chat, anchoring turns, group chat, keeping context visible, following the live edge, opening saved threads, loading earlier messages, animating new messages, jumping to messages, tracking the reader's position and reading scroll state, built on the AI SDK's `useChat`, a scripted transport, `MessageAnimated` with motion presets, and Lucide's icons | The same demos in the page's order, with their text and controls (#254). A scripted chat with timers stands in for `useChat`, and a row with CSS keyframes on the motion tokens for `MessageAnimated`, so reduced motion shows a sent message at once. The icons are Lucide 0.474.0's, the version shadcn pins. Each viewport has a label, the icon-only buttons have names, a send or reset button that turns off keeps its focus with `aria-disabled`, and the outline of the reader's position sits inside the card's edge below 40rem, so a phone doesn't scroll sideways. The Rhea style and blue theme of upstream's previews aren't ported: the examples use the RemixCN theme. A right-to-left version follows them |

## Accessibility checks

Automated (`bun run test`, `bun run test:browser`, `bun run test:e2e`). The browser and end-to-end tests run in Chromium, Firefox, and WebKit:

- axe-core: no WCAG 2.2 A or AA violations on the examples, before and after hydration, in light and dark.
- Server HTML: every message in a labelled region and a log, the jump buttons inert and out of the tab order, the viewport hidden only while scripting is on. Without scripting the transcripts show at once; with a script that never loads, after two seconds.
- Hydration: each transcript opens at its position without console errors: the end, the last question with a 64px peek, or the start.
- Following and turns: appends and a growing reply followed at the end; nothing followed without `autoScroll`; the wheel, touch, keys and a scrollbar drag pause it, also during the scroller's own scroll and while a reply streams; the end button and `autoScroll` changes resume it; a short transcript that opens at the start followed once it grows; several turns at once keep following; a new turn held near the top while its reply streams, then followed; replaced and changed rows.
- Keeping the place: rows prepended at the top or below a "load earlier" row, a row and a real image resizing above the reader, also after an instant or smooth jump, with the browser's scroll anchoring and without it, and container resizes.
- Commands: every alignment and margin, a far row of natural height, a queued jump, jumps that pause following, controls outside the frame, and the visibility outline, also after keyed rows move.
- Announcements: one change of the live region for a new row, for rows that arrive together, for a reply once it's done, and for a retried reply in its kept row once it's done; none for a render that changes no row, older rows, or a typing row with its own status.
- Names: a jump button named by its words, by its direction with an arrow alone, and by your `aria-label`.
- Keyboard and pointer: Tab into the region with its focus ring, also without a frame and without JavaScript, Home and End, Tab to the jump button and Enter, which moves focus to the viewport; the mouse wheel and button clicks. Following never moves focus from a composer or a link in a row.
- Instances and cleanup: two transcripts stay independent, and every observer, frame and timer stops when a transcript leaves in the middle of a scroll.
- Forced colors: the fade drops, borders and the focus ring stay. Reduced motion: transitions take 0s and smooth scrolling turns instant. Right to left: the button stays centered. Reflow: 320px wide without scrolling sideways or clipping a transcript, also at 200% text.

Not checked yet:

- Screen readers. Nobody has listened to the announcements in NVDA, JAWS, VoiceOver, or TalkBack, with or without `aria-busy`.
- Real touch devices, trackpads with momentum scrolling, and Windows High Contrast. Touch was a synthetic `touchmove`, and forced colors were emulated.
- Long transcripts. No benchmark ran here; upstream's measures its primitive without `content-visibility`.

These checks show how the component behaves in three browser engines. They're not an accessibility certification.
