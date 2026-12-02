# message-scroller: capture summary

Captured 2026-12-02T17:24:02.345Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture message-scroller`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/message-scroller, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: http://localhost:4641/docs/components/message-scroller/, d53c80c, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | MessageScrollerDemo |  |
| Anchoring Turns | #anchoring-turns | MessageScrollerAnchoring |  |
| Group Chat | #group-chat | MessageScrollerGroupChat |  |
| Keeping Context Visible | #keeping-context-visible | MessageScrollerPreviousContext |  |
| Following the Live Edge | #following-the-live-edge | MessageScrollerStreaming |  |
| Opening Saved Threads | #opening-saved-threads | MessageScrollerOpeningPosition |  |
| Loading Earlier Messages | #loading-earlier-messages | MessageScrollerLoadHistory |  |
| Animating New Messages | #animating-new-messages | MessageScrollerAnimation |  |
| Jumping to Messages | #jumping-to-messages | MessageScrollerCommands |  |
| Tracking the Reader's Position | #tracking-the-readers-position | MessageScrollerVisibility |  |
| Reading Scroll State | #reading-scroll-state | MessageScrollerScrollable |  |
| Right to left | None | MessageScrollerRightToLeft |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | yes | yes | no | yes |
| Lead preview | mobile | yes | yes | no | yes |
| Anchoring Turns | desktop | yes | yes | no | yes |
| Anchoring Turns | mobile | yes | yes | no | yes |
| Group Chat | desktop | no | no | no | yes |
| Group Chat | mobile | no | no | no | yes |
| Keeping Context Visible | desktop | no | no | no | yes |
| Keeping Context Visible | mobile | no | no | no | yes |
| Following the Live Edge | desktop | yes | yes | no | yes |
| Following the Live Edge | mobile | yes | yes | no | yes |
| Opening Saved Threads | desktop | no | no | no | yes |
| Opening Saved Threads | mobile | no | no | no | yes |
| Loading Earlier Messages | desktop | no | no | no | yes |
| Loading Earlier Messages | mobile | no | no | no | yes |
| Animating New Messages | desktop | yes | yes | no | yes |
| Animating New Messages | mobile | yes | yes | no | yes |
| Jumping to Messages | desktop | no | no | no | yes |
| Jumping to Messages | mobile | no | no | no | yes |
| Tracking the Reader's Position | desktop | no | no | no | yes |
| Tracking the Reader's Position | mobile | no | no | no | yes |
| Reading Scroll State | desktop | no | no | no | yes |
| Reading Scroll State | mobile | no | no | no | yes |
| Right to left | desktop | n/a | n/a | n/a | n/a |
| Right to left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | desktop-light | [rest](pairs/anchoring-desktop-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | desktop-dark | [rest](pairs/anchoring-desktop-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | mobile-light | [rest](pairs/anchoring-mobile-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | mobile-dark | [rest](pairs/anchoring-mobile-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | desktop-light | [rest](pairs/group-chat-desktop-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | desktop-dark | [rest](pairs/group-chat-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | mobile-light | [rest](pairs/group-chat-mobile-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | mobile-dark | [rest](pairs/group-chat-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | desktop-light | [rest](pairs/previous-context-desktop-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | desktop-dark | [rest](pairs/previous-context-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | mobile-light | [rest](pairs/previous-context-mobile-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | mobile-dark | [rest](pairs/previous-context-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | desktop-light | [rest](pairs/streaming-desktop-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | desktop-dark | [rest](pairs/streaming-desktop-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | mobile-light | [rest](pairs/streaming-mobile-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | mobile-dark | [rest](pairs/streaming-mobile-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | desktop-light | [rest](pairs/opening-position-desktop-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | desktop-dark | [rest](pairs/opening-position-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | mobile-light | [rest](pairs/opening-position-mobile-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | mobile-dark | [rest](pairs/opening-position-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | desktop-light | [rest](pairs/load-history-desktop-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | desktop-dark | [rest](pairs/load-history-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | mobile-light | [rest](pairs/load-history-mobile-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | mobile-dark | [rest](pairs/load-history-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | desktop-light | [rest](pairs/animation-desktop-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | desktop-dark | [rest](pairs/animation-desktop-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | mobile-light | [rest](pairs/animation-mobile-light-rest.webp) | light / light | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | mobile-dark | [rest](pairs/animation-mobile-dark-rest.webp) | dark / dark | n/a, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | desktop-light | [rest](pairs/commands-desktop-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | desktop-dark | [rest](pairs/commands-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | mobile-light | [rest](pairs/commands-mobile-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | mobile-dark | [rest](pairs/commands-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | desktop-light | [rest](pairs/visibility-desktop-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | desktop-dark | [rest](pairs/visibility-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | mobile-light | [rest](pairs/visibility-mobile-light-rest.webp) | light / light | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | mobile-dark | [rest](pairs/visibility-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | desktop-light | [rest](pairs/scrollable-desktop-light-rest.webp) | light / light | 20, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | desktop-dark | [rest](pairs/scrollable-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | mobile-light | [rest](pairs/scrollable-mobile-light-rest.webp) | light / light | 20, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | mobile-dark | [rest](pairs/scrollable-mobile-dark-rest.webp) | dark / dark | 20, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Right to left | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |
| Right to left | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |
| Right to left | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |
| Right to left | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Anchoring Turns | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Anchoring Turns | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Anchoring Turns | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Anchoring Turns | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group Chat | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group Chat | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group Chat | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group Chat | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Keeping Context Visible | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Keeping Context Visible | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Keeping Context Visible | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Keeping Context Visible | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Following the Live Edge | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Following the Live Edge | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Following the Live Edge | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Following the Live Edge | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Opening Saved Threads | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Opening Saved Threads | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Opening Saved Threads | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Opening Saved Threads | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Loading Earlier Messages | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Loading Earlier Messages | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Loading Earlier Messages | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Loading Earlier Messages | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animating New Messages | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animating New Messages | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animating New Messages | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Animating New Messages | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Jumping to Messages | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Jumping to Messages | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Jumping to Messages | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Jumping to Messages | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tracking the Reader's Position | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tracking the Reader's Position | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tracking the Reader's Position | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tracking the Reader's Position | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reading Scroll State | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reading Scroll State | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reading Scroll State | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reading Scroll State | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Right to left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
