# Batch #1660: The checklist after the last four repairs

[#1660](https://github.com/janhesters/remixcn/issues/1660) is the [combined update](../../README.md#batches-and-shared-records) after [#1653](../1653/README.md#the-checklist). It applies what #1656 to #1659 proposed. Those four repaired the differences that held back the last seven components. It measured nothing new.

| Repair | Finding | Components | Settled in | Change |
| --- | --- | --- | --- | --- |
| [#1656](../1656/README.md#results) | `1653-panel-layout` | Sheet, Trace, Dialog, Alert Dialog | [`1656.json`](../../resolved/1656.json) | [PR #1662](https://github.com/janhesters/remixcn/pull/1662) |
| [#1657](../1657/README.md#results) | `1633-item-link-fill` | Item | [`1657.json`](../../resolved/1657.json) | [PR #1663](https://github.com/janhesters/remixcn/pull/1663) |
| [#1658](../1658/README.md#results) | `1637-choice-fill` | Questionnaire | [`1658.json`](../../resolved/1658.json) | [PR #1661](https://github.com/janhesters/remixcn/pull/1661) |
| [#1659](../1659/README.md#results) | `1635-select-touch-dismissal` | Select | [`1659.json`](../../resolved/1659.json) | [PR #1664](https://github.com/janhesters/remixcn/pull/1664) |

## The checklist

| Result | After #1653 | Now |
| --- | --- | --- |
| Identical | 0 | 0 |
| Differs, for Remix or accessibility | 59 | 65 |
| Pending | 7 | 1 |

- **Six of the seven** now differ only on purpose, as their rows say. None became identical.
- **Questionnaire stays pending.** Its finding is fixed, but #1658 measured [another difference](#still-open) on the way.
- **Sidebar and Command keep their rows.** #1656 measured [both](../1656/README.md#sidebar): their parts moved 0px before and after, as at shadcn.
- **Select keeps one more difference**, which #1659 found. After keys were used earlier on the page, a list opened and closed by presses alone leaves RemixCN's trigger at rest, where shadcn's shows its focus ring. #1659 asks that a tap outside clears the mark, and a mouse press already did ([What still differs](../1659/README.md#what-still-differs)).
- **The 42 pages** of `1547-hover-after-tap` and the home gallery's record stay as they were.

## Still open

| Difference | Holds back | shadcn | RemixCN | Measured | Owner |
| --- | --- | --- | --- | --- | --- |
| A choice's fill in dark, under a mouse, at 1280×800 | Questionnaire | It keeps its fill, picked or not | An unpicked choice gets a hover fill, `rgba(38, 38, 38, 0.5)`, and a picked one goes to half its fill | [#1658](../1658/README.md#what-still-differs) | None yet |

It needs a decision: a fix, or a kept difference with its reason. `outstanding.json` takes only a finding with an open issue as its owner, so until then the row links #1658's batch in `findings`. That's why the two counts of `bun run parity` differ: 1 component is pending, while its outstanding findings hold back 0 of the 66.
