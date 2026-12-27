# Batch #1547: the shared records after the move to Nova

[#1547](https://github.com/janhesters/remixcn/issues/1547) puts what each component batch and the three family comparisons ([#1477](../1477/README.md), [#1478](../1478/README.md) and [#1479](../1479/README.md)) found into the records they share, once. It also measured again what those batches had left open, had not measured, or had told apart differently. It changes no component.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, in headless Chromium, by [`taps.ts`](taps.ts), [`open-findings.ts`](open-findings.ts), [`dashboard-controls.ts`](dashboard-controls.ts) and #1477's [`decisions.ts`](../1477/decisions.ts) |
| Reference | shadcn's live Base UI pages, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, and its live Dashboard 01 view, which is in the New York style |
| RemixCN | A static build of `f635350cb`, whose components are those of main at `ece713a2c` |

[`taps.json`](../../evidence/family/1547/taps.json), [`open-findings.json`](../../evidence/family/1547/open-findings.json), [`presses.json`](../../evidence/family/1547/presses.json) and [`dashboard-controls.json`](../../evidence/family/1547/dashboard-controls.json) hold the readings.

## The result

No component counts as identical. 23 differ only on purpose, for Remix or for accessibility, and 43 are pending: 42 show a Button that keeps its hover fill after a tap, and Select has a difference of its own. `bun run parity --table` prints each row.

## Still open

**Since then**, #1633 to #1640 and #1653 settled every row of this table. [#1653's batch](../1653/README.md#the-checklist) has the counts after them, and [#1660's](../1660/README.md) what's open now.

Each of these was still there in this measurement, and the last column names its issue. A component stays pending until its issue settles it in `resolved/<issue>.json`.

| Difference | Holds back | shadcn | RemixCN | Owner |
| --- | --- | --- | --- | --- |
| [Button's hover fill after a tap](#buttons-after-a-tap) | 42 components | The fill goes back | The fill stays until the next tap elsewhere | [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| [A press on a command before the search has focus](#a-press-outside) | Command | The list takes focus, and the arrow keys go on from there | Focus is on nothing, and Arrow Down doesn't move on in the list | [#1634](https://github.com/janhesters/remixcn/issues/1634) |
| An invalid Select's border while it's pressed, or once a key highlighted an option | Select | Stays red | Turns gray, `oklch(0.922 0 0)` | [#1635](https://github.com/janhesters/remixcn/issues/1635) |
| A pressed day | Calendar, Date Picker | Moves down 1px | Stays in place | [#1636](https://github.com/janhesters/remixcn/issues/1636) |
| The cursor over a choice's radio | Questionnaire | The hand, as over the rest of the choice | The arrow | [#1637](https://github.com/janhesters/remixcn/issues/1637) |
| The cursor over a choice's checkbox, in Multiple Selection | Questionnaire | The hand, as over the rest of the choice | The arrow | [#1637](https://github.com/janhesters/remixcn/issues/1637) |
| The header of a drawer from the top or bottom, from 768px | Drawer | Centered | At the start | [#1638](https://github.com/janhesters/remixcn/issues/1638) |
| The space above and below the lead, Thinking and Tool Calls | Trace | 24px each | None | [#1639](https://github.com/janhesters/remixcn/issues/1639) |
| The corners of the demo's item | Spinner | 16px | 10px | [#1640](https://github.com/janhesters/remixcn/issues/1640) |

Row 114 of the earlier decisions is about the home page, outside the 66 components. Its three parts have three results:

- **The stacking is fixed.** [PR #1522](https://github.com/janhesters/remixcn/pull/1522) for #1519 did it, and [#1519's batch](../1519/README.md) has the measurements.
- **The fifth column is open.** From 1900px, shadcn shows Distribute Track, Analytics, Notifications and Power Usage in a column RemixCN doesn't have. [#1642](https://github.com/janhesters/remixcn/issues/1642) adds it.
- **The side rails stay out on purpose.** From 2200px, shadcn's two rails show 23 faded cards. They're decorative placeholders, so RemixCN keeps its margins clear. [#1642](https://github.com/janhesters/remixcn/issues/1642) records that choice, which the repository owner may still review.

## Buttons after a tap

A touch screen has no pointer to leave a button, so a hover style that isn't limited to `@media (hover: hover)` stays after a tap. `button.tsx` styles `&:hover` without that limit. Toggle, Select, Combobox, Native Select and Sidebar have it.

`taps.ts` tapped the enabled buttons of the examples both sites show on 64 pages at 390×844, in light, and compared each fill before the tap and after it. It ends a page at the first fill that stays, or after six taps. Toggles aren't counted, since a tap turns them on.

| | shadcn | RemixCN |
| --- | --- | --- |
| Pages with a button to tap | 41 | 41 |
| Pages where a fill stayed | 1: Message Scroller's Send Message, which turned disabled | 39 |

Bubble and Table each showed no fill that stayed among the buttons tapped, and no tap reached a button in Collapsible's examples. Their examples have the same Button, so they wait for the same fix.

## A press outside

[#1477](../1477/README.md#still-open) left four kinds of press to measure again once [PR #1597](https://github.com/janhesters/remixcn/pull/1597) had changed what takes focus on the docs page. In light and dark, at 1280×800 and 390×844:

| Press | shadcn | RemixCN | Result |
| --- | --- | --- | --- |
| Beside an open Select | Closes, focus on the select, Tab goes on after it | The same | **Fixed** |
| Beside an open Date Picker | Closes, focus on its button, Tab goes on after it | The same | **Fixed** |
| On the article's text beside an open Combobox | Closes, focus on nothing | The same. At 390px, the next Tab stop is the field, where shadcn's is a link in its own text | **Fixed** |
| On a command before the search has focus | Focus on the list. Arrow Down goes on to Search Emoji | Focus on nothing. Arrow Down leads to Calendar, the first command | **Open** |

## Dashboard 01's controls

Row 124 of the [earlier decisions](../../prior-decisions.md#decisions) asked whether each control is as large as shadcn's. Both sites show the same 99 controls at 1280px and 71 at 390px. The row actions are 24×24px against 20×20px. The sidebar's home link is 36px tall against 32px. The other buttons, selects and tabs that differ are 3 or 4px lower and somewhat narrower, such as Customize Columns, 105×28px against 128×32px, and the time ranges, 32px tall against 36px. shadcn's public view draws New York, whose controls are 4px taller than Nova's (row 117), and RemixCN's are Nova's.

## Two results that changed

- **The three family comparisons proposed more components as justified.** [The taps](#buttons-after-a-tap) then found that Button keeps its hover fill, which holds back every page whose examples show an enabled Button. So 23 are justified.
- **A difference that a family listed as a fix, and a later repair settled**, takes the repair's result: Carousel ([#1621](../1621/README.md), [#1627](../1627/README.md)), Data Table ([#1625](../1625/README.md)), Trace ([#1626](../1626/README.md)), Popover ([#1599](../1599/README.md)), Drawer ([#1586](../1586/README.md)), Pagination ([#1590](../1590/README.md)) and Chart ([#1608](../1608/README.md) to [#1618](../1618/README.md)).

## Rerun it

Build the site with `bun run build:site`, then name a scratch folder:

```sh
node docs/component-parity/batches/1547/taps.ts --out <dir>
node docs/component-parity/batches/1547/open-findings.ts --out <dir>
node docs/component-parity/batches/1547/dashboard-controls.ts --out <dir>
```

They open shadcn's live pages, so no check lane runs them.
