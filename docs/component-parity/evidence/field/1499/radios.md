# Which plan a press chooses in Field's Radio example

Captured 2026-12-23T19:19:07.912Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/field#radio, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 240986e79. After: e0795bee9.

Real mouse clicks at 1280×800 and touches at 390×844, one on each pixel through the middle of the radios. Before each press, a plan that is not beside it is chosen.

## Clicks

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Above Monthly | 8px choose it | 8px choose it | 8px choose it |
| Between Monthly and Yearly | 3px choose Monthly, 8px Yearly | 6px choose Monthly, 5px Yearly | 6px choose Monthly, 5px Yearly |
| Between Yearly and Lifetime | 3px choose Yearly, 8px Lifetime | 6px choose Yearly, 5px Lifetime | 6px choose Yearly, 5px Lifetime |
| Presses between two that choose the farther one | 4 of 22 | 0 of 22 | 0 of 22 |
| Below Lifetime | 7px choose it | 7px choose it | 7px choose it |
| Beside Monthly | 12px before it, the gap and the label's far end choose it | 12px before it, the gap and the label's far end choose it | 12px before it, the gap and the label's far end choose it |
| Beside Yearly | 12px before it, the gap and the label's far end choose it | 12px before it, the gap and the label's far end choose it | 12px before it, the gap and the label's far end choose it |
| Beside Lifetime | 12px before it, the gap and the label's far end choose it | 12px before it, the gap and the label's far end choose it | 12px before it, the gap and the label's far end choose it |

## Taps

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Above Monthly | 11px choose it | 11px choose it | 11px choose it |
| Between Monthly and Yearly | 3px choose Monthly, 8px Yearly | 6px choose Monthly, 5px Yearly | 6px choose Monthly, 5px Yearly |
| Between Yearly and Lifetime | 4px choose Yearly, 7px Lifetime | 6px choose Yearly, 5px Lifetime | 6px choose Yearly, 5px Lifetime |
| Presses between two that choose the farther one | 3 of 22 | 0 of 22 | 0 of 22 |
| Below Lifetime | 11px choose it | 11px choose it | 11px choose it |
| Beside Monthly | 15px before it, the gap and the label's far end choose it | 15px before it, the gap and the label's far end choose it | 15px before it, the gap and the label's far end choose it |
| Beside Yearly | 15px before it, the gap and the label's far end choose it | 15px before it, the gap and the label's far end choose it | 15px before it, the gap and the label's far end choose it |
| Beside Lifetime | 15px before it, the gap and the label's far end choose it | 15px before it, the gap and the label's far end choose it | 15px before it, the gap and the label's far end choose it |
