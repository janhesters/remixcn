# trace: capture summary

Captured 2026-12-03T21:05:11.094Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture trace`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/trace, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4757/docs/components/trace/, 4c617bda9f754ad45bcae036ac6d69e88ddf8c84, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Trace Line | #trace-line | TraceStatic |  |
| Status | #status | TraceStatus |  |
| Description | #description | TraceDescriptionDemo |  |
| Collapsible | #collapsible | TraceCollapsibleDemo |  |
| Open State | #open-state | TraceOpen |  |
| Link | #link | TraceLink |  |
| Dialog | #dialog | TraceDialog |  |
| Sheet | #sheet | TraceSheet |  |
| Group | #group | TraceGroupDemo |  |
| Sources | #sources | TraceSources |  |
| Chain of Thought | #chain-of-thought | TraceSteps |  |
| Commit | #commit | TraceCommit |  |
| Whole Turn | #whole-turn | TraceTurn |  |
| Reasoning | #reasoning | TraceThinking | Both sites start with only a Send message button, so the capture keeps its rest screenshot and measures no Trace. batches/255/interactions.ts compares it after a send. |
| Tool | #tool | TraceToolCalls | Both sites start with only a Send message button, so the capture keeps its rest screenshot and measures no Trace. batches/255/interactions.ts compares it after a send. |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Trace Line | desktop | no | yes | yes | yes |
| Trace Line | mobile | no | yes | yes | yes |
| Status | desktop | no | no | yes | no |
| Status | mobile | no | no | yes | no |
| Description | desktop | no | yes | yes | yes |
| Description | mobile | no | yes | yes | yes |
| Collapsible | desktop | no | yes | yes | yes |
| Collapsible | mobile | no | yes | yes | yes |
| Open State | desktop | no | yes | yes | yes |
| Open State | mobile | no | yes | yes | yes |
| Link | desktop | no | no | no | yes |
| Link | mobile | no | no | no | yes |
| Dialog | desktop | no | yes | yes | yes |
| Dialog | mobile | no | yes | yes | yes |
| Sheet | desktop | no | yes | yes | yes |
| Sheet | mobile | no | yes | yes | yes |
| Group | desktop | no | yes | yes | yes |
| Group | mobile | no | yes | yes | yes |
| Sources | desktop | no | no | no | yes |
| Sources | mobile | no | no | no | yes |
| Chain of Thought | desktop | no | no | no | yes |
| Chain of Thought | mobile | no | no | no | yes |
| Commit | desktop | no | yes | yes | yes |
| Commit | mobile | no | yes | yes | yes |
| Whole Turn | desktop | no | no | no | yes |
| Whole Turn | mobile | no | no | no | yes |
| Reasoning | desktop | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN |
| Reasoning | mobile | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN |
| Tool | desktop | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN |
| Tool | mobile | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp), [closed](pairs/lead-desktop-light-closed.webp), [open](pairs/lead-desktop-light-open.webp), [focus](pairs/lead-desktop-light-focus.webp) | light / light | 20, 13 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp), [closed](pairs/lead-desktop-dark-closed.webp), [open](pairs/lead-desktop-dark-open.webp), [focus](pairs/lead-desktop-dark-focus.webp) | dark / dark | 14, 8 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp), [closed](pairs/lead-mobile-light-closed.webp), [open](pairs/lead-mobile-light-open.webp), [focus](pairs/lead-mobile-light-focus.webp) | light / light | 22, 18 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp), [closed](pairs/lead-mobile-dark-closed.webp), [open](pairs/lead-mobile-dark-open.webp), [focus](pairs/lead-mobile-dark-focus.webp) | dark / dark | 16, 13 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Trace Line | desktop-light | [rest](pairs/trace-line-desktop-light-rest.webp) | light / light | 14, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Trace Line | desktop-dark | [rest](pairs/trace-line-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Trace Line | mobile-light | [rest](pairs/trace-line-mobile-light-rest.webp) | light / light | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Trace Line | mobile-dark | [rest](pairs/trace-line-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Status | desktop-light | [rest](pairs/status-desktop-light-rest.webp) | light / light | 14, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Status | desktop-dark | [rest](pairs/status-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Status | mobile-light | [rest](pairs/status-mobile-light-rest.webp) | light / light | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Status | mobile-dark | [rest](pairs/status-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Description | desktop-light | [rest](pairs/description-desktop-light-rest.webp) | light / light | 19, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Description | desktop-dark | [rest](pairs/description-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Description | mobile-light | [rest](pairs/description-mobile-light-rest.webp) | light / light | 21, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Description | mobile-dark | [rest](pairs/description-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Collapsible | desktop-light | [rest](pairs/collapsible-desktop-light-rest.webp), [closed](pairs/collapsible-desktop-light-closed.webp), [open](pairs/collapsible-desktop-light-open.webp), [focus](pairs/collapsible-desktop-light-focus.webp) | light / light | 20, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Collapsible | desktop-dark | [rest](pairs/collapsible-desktop-dark-rest.webp), [closed](pairs/collapsible-desktop-dark-closed.webp), [open](pairs/collapsible-desktop-dark-open.webp), [focus](pairs/collapsible-desktop-dark-focus.webp) | dark / dark | 15, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Collapsible | mobile-light | [rest](pairs/collapsible-mobile-light-rest.webp), [closed](pairs/collapsible-mobile-light-closed.webp), [open](pairs/collapsible-mobile-light-open.webp), [focus](pairs/collapsible-mobile-light-focus.webp) | light / light | 21, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Collapsible | mobile-dark | [rest](pairs/collapsible-mobile-dark-rest.webp), [closed](pairs/collapsible-mobile-dark-closed.webp), [open](pairs/collapsible-mobile-dark-open.webp), [focus](pairs/collapsible-mobile-dark-focus.webp) | dark / dark | 16, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Open State | desktop-light | [rest](pairs/open-state-desktop-light-rest.webp), [closed](pairs/open-state-desktop-light-closed.webp), [open](pairs/open-state-desktop-light-open.webp), [focus](pairs/open-state-desktop-light-focus.webp) | light / light | 26, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Open State | desktop-dark | [rest](pairs/open-state-desktop-dark-rest.webp), [closed](pairs/open-state-desktop-dark-closed.webp), [open](pairs/open-state-desktop-dark-open.webp), [focus](pairs/open-state-desktop-dark-focus.webp) | dark / dark | 20, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Open State | mobile-light | [rest](pairs/open-state-mobile-light-rest.webp), [closed](pairs/open-state-mobile-light-closed.webp), [open](pairs/open-state-mobile-light-open.webp), [focus](pairs/open-state-mobile-light-focus.webp) | light / light | 28, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Open State | mobile-dark | [rest](pairs/open-state-mobile-dark-rest.webp), [closed](pairs/open-state-mobile-dark-closed.webp), [open](pairs/open-state-mobile-dark-open.webp), [focus](pairs/open-state-mobile-dark-focus.webp) | dark / dark | 22, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Link | desktop-light | [rest](pairs/link-desktop-light-rest.webp) | light / light | 14, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Link | desktop-dark | [rest](pairs/link-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Link | mobile-light | [rest](pairs/link-mobile-light-rest.webp) | light / light | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Link | mobile-dark | [rest](pairs/link-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Dialog | desktop-light | [rest](pairs/dialog-desktop-light-rest.webp) | light / light | 14, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Dialog | desktop-dark | [rest](pairs/dialog-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Dialog | mobile-light | [rest](pairs/dialog-mobile-light-rest.webp) | light / light | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Dialog | mobile-dark | [rest](pairs/dialog-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Sheet | desktop-light | [rest](pairs/sheet-desktop-light-rest.webp) | light / light | 14, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Sheet | desktop-dark | [rest](pairs/sheet-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Sheet | mobile-light | [rest](pairs/sheet-mobile-light-rest.webp) | light / light | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Sheet | mobile-dark | [rest](pairs/sheet-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Group | desktop-light | [rest](pairs/group-desktop-light-rest.webp) | light / light | 14, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Group | desktop-dark | [rest](pairs/group-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Group | mobile-light | [rest](pairs/group-mobile-light-rest.webp) | light / light | 15, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Group | mobile-dark | [rest](pairs/group-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites | n/a: no trigger is enabled on both sites |
| Sources | desktop-light | [rest](pairs/sources-desktop-light-rest.webp), [closed](pairs/sources-desktop-light-closed.webp), [open](pairs/sources-desktop-light-open.webp), [focus](pairs/sources-desktop-light-focus.webp) | light / light | 24, 18 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Sources | desktop-dark | [rest](pairs/sources-desktop-dark-rest.webp), [closed](pairs/sources-desktop-dark-closed.webp), [open](pairs/sources-desktop-dark-open.webp), [focus](pairs/sources-desktop-dark-focus.webp) | dark / dark | 18, 14 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Sources | mobile-light | [rest](pairs/sources-mobile-light-rest.webp), [closed](pairs/sources-mobile-light-closed.webp), [open](pairs/sources-mobile-light-open.webp), [focus](pairs/sources-mobile-light-focus.webp) | light / light | 28, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Sources | mobile-dark | [rest](pairs/sources-mobile-dark-rest.webp), [closed](pairs/sources-mobile-dark-closed.webp), [open](pairs/sources-mobile-dark-open.webp), [focus](pairs/sources-mobile-dark-focus.webp) | dark / dark | 22, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Chain of Thought | desktop-light | [rest](pairs/chain-of-thought-desktop-light-rest.webp), [closed](pairs/chain-of-thought-desktop-light-closed.webp), [open](pairs/chain-of-thought-desktop-light-open.webp), [focus](pairs/chain-of-thought-desktop-light-focus.webp) | light / light | 26, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Chain of Thought | desktop-dark | [rest](pairs/chain-of-thought-desktop-dark-rest.webp), [closed](pairs/chain-of-thought-desktop-dark-closed.webp), [open](pairs/chain-of-thought-desktop-dark-open.webp), [focus](pairs/chain-of-thought-desktop-dark-focus.webp) | dark / dark | 20, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Chain of Thought | mobile-light | [rest](pairs/chain-of-thought-mobile-light-rest.webp), [closed](pairs/chain-of-thought-mobile-light-closed.webp), [open](pairs/chain-of-thought-mobile-light-open.webp), [focus](pairs/chain-of-thought-mobile-light-focus.webp) | light / light | 28, 21 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Chain of Thought | mobile-dark | [rest](pairs/chain-of-thought-mobile-dark-rest.webp), [closed](pairs/chain-of-thought-mobile-dark-closed.webp), [open](pairs/chain-of-thought-mobile-dark-open.webp), [focus](pairs/chain-of-thought-mobile-dark-focus.webp) | dark / dark | 22, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Commit | desktop-light | [rest](pairs/commit-desktop-light-rest.webp), [closed](pairs/commit-desktop-light-closed.webp), [open](pairs/commit-desktop-light-open.webp), [focus](pairs/commit-desktop-light-focus.webp) | light / light | 27, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Commit | desktop-dark | [rest](pairs/commit-desktop-dark-rest.webp), [closed](pairs/commit-desktop-dark-closed.webp), [open](pairs/commit-desktop-dark-open.webp), [focus](pairs/commit-desktop-dark-focus.webp) | dark / dark | 21, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Commit | mobile-light | [rest](pairs/commit-mobile-light-rest.webp), [closed](pairs/commit-mobile-light-closed.webp), [open](pairs/commit-mobile-light-open.webp), [focus](pairs/commit-mobile-light-focus.webp) | light / light | 29, 23 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Commit | mobile-dark | [rest](pairs/commit-mobile-dark-rest.webp), [closed](pairs/commit-mobile-dark-closed.webp), [open](pairs/commit-mobile-dark-open.webp), [focus](pairs/commit-mobile-dark-focus.webp) | dark / dark | 23, 18 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Whole Turn | desktop-light | [rest](pairs/whole-turn-desktop-light-rest.webp), [closed](pairs/whole-turn-desktop-light-closed.webp), [open](pairs/whole-turn-desktop-light-open.webp), [focus](pairs/whole-turn-desktop-light-focus.webp) | light / light | 31, 21 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Whole Turn | desktop-dark | [rest](pairs/whole-turn-desktop-dark-rest.webp), [closed](pairs/whole-turn-desktop-dark-closed.webp), [open](pairs/whole-turn-desktop-dark-open.webp), [focus](pairs/whole-turn-desktop-dark-focus.webp) | dark / dark | 25, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Whole Turn | mobile-light | [rest](pairs/whole-turn-mobile-light-rest.webp), [closed](pairs/whole-turn-mobile-light-closed.webp), [open](pairs/whole-turn-mobile-light-open.webp), [focus](pairs/whole-turn-mobile-light-focus.webp) | light / light | 33, 22 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Whole Turn | mobile-dark | [rest](pairs/whole-turn-mobile-dark-rest.webp), [closed](pairs/whole-turn-mobile-dark-closed.webp), [open](pairs/whole-turn-mobile-dark-open.webp), [focus](pairs/whole-turn-mobile-dark-focus.webp) | dark / dark | 27, 18 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Reasoning | desktop-light | [rest](pairs/reasoning-desktop-light-rest.webp) | light / light | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Reasoning | desktop-dark | [rest](pairs/reasoning-desktop-dark-rest.webp) | dark / dark | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Reasoning | mobile-light | [rest](pairs/reasoning-mobile-light-rest.webp) | light / light | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Reasoning | mobile-dark | [rest](pairs/reasoning-mobile-dark-rest.webp) | dark / dark | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Tool | desktop-light | [rest](pairs/tool-desktop-light-rest.webp) | light / light | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Tool | desktop-dark | [rest](pairs/tool-desktop-dark-rest.webp) | dark / dark | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Tool | mobile-light | [rest](pairs/tool-mobile-light-rest.webp) | light / light | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |
| Tool | mobile-dark | [rest](pairs/tool-mobile-dark-rest.webp) | dark / dark | no root on shadcn and RemixCN, no root on shadcn and RemixCN | no root | no root | no root | no root |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | #1: button[trace-collapsible-trigger] "Thought for 5s" / button[trace-collapsible-trigger] "Thought for 5s" | 0 / 0 | 1 / 1 | 103px, no role, not linked / 103px, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | desktop-dark | #1: button[trace-collapsible-trigger] "Thought for 5s" / button[trace-collapsible-trigger] "Thought for 5s" | 0 / 0 | 1 / 1 | 103px, no role, not linked / 103px, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | mobile-light | #1: button[trace-collapsible-trigger] "Thought for 5s" / button[trace-collapsible-trigger] "Thought for 5s" | 0 / 0 | 1 / 1 | 149px, no role, not linked / 126px, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | mobile-dark | #1: button[trace-collapsible-trigger] "Thought for 5s" / button[trace-collapsible-trigger] "Thought for 5s" | 0 / 0 | 1 / 1 | 149px, no role, not linked / 126px, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Trace Line | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trace Line | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trace Line | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trace Line | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Description | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Collapsible | desktop-light | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Collapsible | desktop-dark | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Collapsible | mobile-light | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Collapsible | mobile-dark | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Open State | desktop-light | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Open State | desktop-dark | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Open State | mobile-light | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Open State | mobile-dark | #1: button[trace-collapsible-trigger] "Ran node --version" / button[trace-collapsible-trigger] "Ran node --version" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Link | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dialog | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dialog | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dialog | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dialog | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sheet | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sheet | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sheet | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sheet | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sources | desktop-light | #1: button[trace-collapsible-trigger] "Used 3 sources" / button[trace-collapsible-trigger] "Used 3 sources" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Sources | desktop-dark | #1: button[trace-collapsible-trigger] "Used 3 sources" / button[trace-collapsible-trigger] "Used 3 sources" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Sources | mobile-light | #1: button[trace-collapsible-trigger] "Used 3 sources" / button[trace-collapsible-trigger] "Used 3 sources" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Sources | mobile-dark | #1: button[trace-collapsible-trigger] "Used 3 sources" / button[trace-collapsible-trigger] "Used 3 sources" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Chain of Thought | desktop-light | #1: button[trace-collapsible-trigger] "Looking into the slow deploy" / button[trace-collapsible-trigger] "Looking into the slow deploy (in progres" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Chain of Thought | desktop-dark | #1: button[trace-collapsible-trigger] "Looking into the slow deploy" / button[trace-collapsible-trigger] "Looking into the slow deploy (in progres" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Chain of Thought | mobile-light | #1: button[trace-collapsible-trigger] "Looking into the slow deploy" / button[trace-collapsible-trigger] "Looking into the slow deploy (in progres" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Chain of Thought | mobile-dark | #1: button[trace-collapsible-trigger] "Looking into the slow deploy" / button[trace-collapsible-trigger] "Looking into the slow deploy (in progres" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Commit | desktop-light | #1: button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" / button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" | 0 / 0 | 1 / 1 | 60px, no role, not linked / 60px, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Commit | desktop-dark | #1: button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" / button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" | 0 / 0 | 1 / 1 | 60px, no role, not linked / 60px, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Commit | mobile-light | #1: button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" / button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" | 0 / 0 | 1 / 1 | 60px, no role, not linked / 60px, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Commit | mobile-dark | #1: button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" / button[trace-collapsible-trigger] "Committed a1b2c3: Fix the login redirect" | 0 / 0 | 1 / 1 | 60px, no role, not linked / 60px, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Whole Turn | desktop-light | #1: button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed" / button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed (fail" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Whole Turn | desktop-dark | #1: button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed" / button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed (fail" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Whole Turn | mobile-light | #1: button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed" / button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed (fail" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Whole Turn | mobile-dark | #1: button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed" / button[trace-collapsible-trigger] "Worked for 2m 4s, 1 command failed (fail" | 0 / 0 | 1 / 1 | hidden, no role, not linked / hidden, no role, not linked | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Reasoning | desktop-light | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Reasoning | desktop-dark | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Reasoning | mobile-light | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Reasoning | mobile-dark | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Tool | desktop-light | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Tool | desktop-dark | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Tool | mobile-light | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |
| Tool | mobile-dark | none: no root on shadcn and RemixCN | no root / no root | no root / no root | no root / no root | no root / no root |

## Previews without the component's root

These previews show on the page but don't hold the component's root, `[data-slot="trace"], [data-slot="trace-collapsible"]`. Their rest screenshots are kept. Their styles, structure, accessibility tree, focus order and interactions need the root, so they aren't measured, and their cells above read "no root".

| Example | Combination | Site | Screenshot |
| --- | --- | --- | --- |
| Reasoning | desktop-light | shadcn | [rest](pairs/reasoning-desktop-light-rest.webp) |
| Reasoning | desktop-light | RemixCN | [rest](pairs/reasoning-desktop-light-rest.webp) |
| Reasoning | desktop-dark | shadcn | [rest](pairs/reasoning-desktop-dark-rest.webp) |
| Reasoning | desktop-dark | RemixCN | [rest](pairs/reasoning-desktop-dark-rest.webp) |
| Reasoning | mobile-light | shadcn | [rest](pairs/reasoning-mobile-light-rest.webp) |
| Reasoning | mobile-light | RemixCN | [rest](pairs/reasoning-mobile-light-rest.webp) |
| Reasoning | mobile-dark | shadcn | [rest](pairs/reasoning-mobile-dark-rest.webp) |
| Reasoning | mobile-dark | RemixCN | [rest](pairs/reasoning-mobile-dark-rest.webp) |
| Tool | desktop-light | shadcn | [rest](pairs/tool-desktop-light-rest.webp) |
| Tool | desktop-light | RemixCN | [rest](pairs/tool-desktop-light-rest.webp) |
| Tool | desktop-dark | shadcn | [rest](pairs/tool-desktop-dark-rest.webp) |
| Tool | desktop-dark | RemixCN | [rest](pairs/tool-desktop-dark-rest.webp) |
| Tool | mobile-light | shadcn | [rest](pairs/tool-mobile-light-rest.webp) |
| Tool | mobile-light | RemixCN | [rest](pairs/tool-mobile-light-rest.webp) |
| Tool | mobile-dark | shadcn | [rest](pairs/tool-mobile-dark-rest.webp) |
| Tool | mobile-dark | RemixCN | [rest](pairs/tool-mobile-dark-rest.webp) |
