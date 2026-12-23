# Batch #1534: Alert's action beside Nova

[#1534](https://github.com/janhesters/remixcn/issues/1534) matches the place of Alert's action, and the room its text leaves for it, to shadcn's Nova style. [`alert.md`](../../alert.md#nova-comparison) has the results, and [`evidence/alert/1534/`](../../evidence/alert/1534/) the measurements and pictures.

[`alert.ts`](alert.ts) compares shadcn's Alert page with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The page's own example.** It measures the Action example as each page shows it, clicks or taps the button's middle and its four edges, and presses Space, Enter and Tab.
- **One panel.** It copies each page's own alerts into a panel of one width, 448px and 292px, shadcn's own at those sizes, with the same words in Inter. So only their style can differ. The cases are the action alone, with an icon, destructive, right to left, with long text, wider than its room, beside a title alone, and in a 240px alert.
- **Right to left.** shadcn shows no such alert with an action, so its action joins a copy of its right-to-left example, with `end-2` in place of `right-2`, as its right-to-left build writes it.
- **Reader settings.** It measures the panel again with text at 200%, more contrast and forced colors.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4861 node apps/docs/preview.ts <before folder>
PORT=4862 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1534/alert.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. #1547 takes these in:

| Record | Finding | Components | Proposed | Evidence | Open with |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/alert.json` | `alert-8eed4`, padding | alert | Fixed: remove the exception | [Nova comparison](../../alert.md#nova-comparison) | Nobody |
| The same | `alert-22dfd`, gap | alert | Keep, with the record's own `gap` reason: both leave 2px between the lines, and the column gap RemixCN doesn't set separates nothing | [Nova comparison](../../alert.md#nova-comparison) | Nobody |
| The same | `alert-326c9`, height on a phone | alert | Fixed: 80px on both, though the previews' widths still differ | [Summary](../../evidence/alert/1534/summary.md) | #1482, for the preview's width |
| `outstanding.json` | Row 65, the action on a narrow screen | alert | Kept, for alerts narrower than 16rem only. It was 19.4rem before | [What stays different](../../alert.md#what-stays-different) | #1479 |
| `outstanding.json` | Row 23, the move to Nova | alert | Alert's own measures match. #1479 settles the row for its family | [Nova comparison](../../alert.md#nova-comparison) | #1479 |
| New, on no record | Line breaks of a description on a phone: shadcn balances them, RemixCN didn't | alert | Fixed here | [Nova comparison](../../alert.md#nova-comparison) | Nobody |
| New, on no record | An alert with a title and an action but no description is 42px tall, shadcn's 38px | alert | Keep: the button has 8px on every side, where shadcn's has 5px below it | [What stays different](../../alert.md#what-stays-different) | #1479 |
| `rows/235.json` | Alert's checklist row | alert | Stays Pending, for the shared findings #1479 and #1482 own | [Nova comparison](../../alert.md#nova-comparison) | #1479 |

`resolved/1534.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.
