# message-scroller: capture summary

Captured 2026-12-06T07:23:23.078Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture message-scroller`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/message-scroller, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/message-scroller/, e41a89e9, last modified unknown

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
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Anchoring Turns | desktop | no | no | yes | yes |
| Anchoring Turns | mobile | no | no | yes | yes |
| Group Chat | desktop | no | no | no | yes |
| Group Chat | mobile | no | no | no | yes |
| Keeping Context Visible | desktop | no | no | no | yes |
| Keeping Context Visible | mobile | no | no | no | yes |
| Following the Live Edge | desktop | no | no | yes | yes |
| Following the Live Edge | mobile | no | no | yes | yes |
| Opening Saved Threads | desktop | no | no | no | yes |
| Opening Saved Threads | mobile | no | no | no | yes |
| Loading Earlier Messages | desktop | no | no | no | yes |
| Loading Earlier Messages | mobile | no | no | no | yes |
| Animating New Messages | desktop | no | no | yes | yes |
| Animating New Messages | mobile | no | no | yes | yes |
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
| Lead preview | desktop-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | desktop-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | desktop-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | mobile-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Anchoring Turns | mobile-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Group Chat | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Keeping Context Visible | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | desktop-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | desktop-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | mobile-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Following the Live Edge | mobile-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Opening Saved Threads | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Loading Earlier Messages | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | desktop-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | desktop-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | mobile-light | rest | light / light | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Animating New Messages | mobile-dark | rest | dark / dark | 5, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Jumping to Messages | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Tracking the Reader's Position | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | desktop-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | desktop-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | mobile-light | rest | light / light | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Reading Scroll State | mobile-dark | rest | dark / dark | 17, n/a | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open | n/a: message-scroller has no trigger to open |
| Right to left | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |
| Right to left | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |
| Right to left | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |
| Right to left | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: message-scroller has no trigger to open | n/a | n/a: message-scroller has no trigger to open |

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
