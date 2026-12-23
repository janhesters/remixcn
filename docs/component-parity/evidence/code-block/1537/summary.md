# Code Block beside shadcn's Nova, before and after #1537

Captured 2026-12-23T10:05:40.708Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/code-block-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: c5eb52ceb. After: 7c4efd1f3.

## Wrap, Diff and RTL on the docs pages

Each block is read by what it shows and does, so its text and names may differ. `copy` is a copy button and `code` the code that takes focus to scroll.

| Example, size and theme | What | shadcn docs | Before | After |
| --- | --- | --- | --- | --- |
| Diff, desktop dark | shows | unwrapped code, copy | unwrapped code | unwrapped code, copy |
| Diff, desktop dark | order | copy, code | code | copy, code |
| Diff, desktop dark | scrolls | the arrow keys scroll it | the arrow keys scroll it | the arrow keys scroll it |
| Diff, desktop dark | copies | copies its code with + and - markers, says it copied, keeps focus | no copy button | copies its code with + and - markers, says it copied, keeps focus |
| Diff, desktop light | shows | unwrapped code, copy | unwrapped code | unwrapped code, copy |
| Diff, desktop light | order | copy, code | code | copy, code |
| Diff, desktop light | scrolls | the arrow keys scroll it | the arrow keys scroll it | the arrow keys scroll it |
| Diff, desktop light | copies | copies its code with + and - markers, says it copied, keeps focus | no copy button | copies its code with + and - markers, says it copied, keeps focus |
| Diff, mobile dark | shows | unwrapped code, copy | unwrapped code | unwrapped code, copy |
| Diff, mobile dark | order | copy, code | code | copy, code |
| Diff, mobile dark | scrolls | the arrow keys scroll it | the arrow keys scroll it | the arrow keys scroll it |
| Diff, mobile dark | copies | copies its code with + and - markers, says it copied, keeps focus | no copy button | copies its code with + and - markers, says it copied, keeps focus |
| Diff, mobile light | shows | unwrapped code, copy | unwrapped code | unwrapped code, copy |
| Diff, mobile light | order | copy, code | code | copy, code |
| Diff, mobile light | scrolls | the arrow keys scroll it | the arrow keys scroll it | the arrow keys scroll it |
| Diff, mobile light | copies | copies its code with + and - markers, says it copied, keeps focus | no copy button | copies its code with + and - markers, says it copied, keeps focus |
| RTL, desktop dark | shows | unwrapped code, a title icon, copy | unwrapped code, copy; then unwrapped code, copy | unwrapped code, a title icon, copy; then unwrapped code, copy |
| RTL, desktop dark | order | copy, code | copy, code, copy, code | copy, code, copy, code |
| RTL, desktop dark | scrolls | fits | the arrow keys scroll it; fits | the arrow keys scroll it; fits |
| RTL, desktop dark | copies | copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus |
| RTL, desktop light | shows | unwrapped code, a title icon, copy | unwrapped code, copy; then unwrapped code, copy | unwrapped code, a title icon, copy; then unwrapped code, copy |
| RTL, desktop light | order | copy, code | copy, code, copy, code | copy, code, copy, code |
| RTL, desktop light | scrolls | fits | the arrow keys scroll it; fits | the arrow keys scroll it; fits |
| RTL, desktop light | copies | copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus |
| RTL, mobile dark | shows | unwrapped code, a title icon, copy | unwrapped code, copy; then unwrapped code, copy | unwrapped code, a title icon, copy; then unwrapped code, copy |
| RTL, mobile dark | order | copy, code | copy, code, copy, code | copy, code, copy, code |
| RTL, mobile dark | scrolls | the arrow keys scroll it | the arrow keys scroll it; fits | the arrow keys scroll it; fits |
| RTL, mobile dark | copies | copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus |
| RTL, mobile light | shows | unwrapped code, a title icon, copy | unwrapped code, copy; then unwrapped code, copy | unwrapped code, a title icon, copy; then unwrapped code, copy |
| RTL, mobile light | order | copy, code | copy, code, copy, code | copy, code, copy, code |
| RTL, mobile light | scrolls | the arrow keys scroll it | the arrow keys scroll it; fits | the arrow keys scroll it; fits |
| RTL, mobile light | copies | copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus | copies its code, says it copied, keeps focus; copies its code, says it copied, keeps focus |
| Wrap, desktop dark | shows | unwrapped code; then wrapped code | wrapped code | unwrapped code; then wrapped code |
| Wrap, desktop dark | order | code, code | code | code, code |
| Wrap, desktop dark | scrolls | the arrow keys scroll it; fits | fits | the arrow keys scroll it; fits |
| Wrap, desktop dark | copies | no copy button | no copy button | no copy button |
| Wrap, desktop light | shows | unwrapped code; then wrapped code | wrapped code | unwrapped code; then wrapped code |
| Wrap, desktop light | order | code, code | code | code, code |
| Wrap, desktop light | scrolls | the arrow keys scroll it; fits | fits | the arrow keys scroll it; fits |
| Wrap, desktop light | copies | no copy button | no copy button | no copy button |
| Wrap, mobile dark | shows | unwrapped code; then wrapped code | wrapped code | unwrapped code; then wrapped code |
| Wrap, mobile dark | order | code, code | code | code, code |
| Wrap, mobile dark | scrolls | the arrow keys scroll it; fits | fits | the arrow keys scroll it; fits |
| Wrap, mobile dark | copies | no copy button | no copy button | no copy button |
| Wrap, mobile light | shows | unwrapped code; then wrapped code | wrapped code | unwrapped code; then wrapped code |
| Wrap, mobile light | order | code, code | code | code, code |
| Wrap, mobile light | scrolls | the arrow keys scroll it; fits | fits | the arrow keys scroll it; fits |
| Wrap, mobile light | copies | no copy button | no copy button | no copy button |

## Changed, and the same as Nova now

| Property | Part, state | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| size | default plain block, rest<br>default floating block, rest<br>default floating block, focus | desktop light, desktop dark | 416px × 48.75px | 416px × 56.75px | 416px × 48.75px |
| size | default plain code, rest<br>default floating code, rest | desktop light, desktop dark | 414px × 46.75px | 414px × 54.75px | 414px × 46.75px |
| padding | default plain code, rest<br>default wrapped code, rest<br>default numbered code, rest<br>default floating code, rest | all | 12px | 16px | 12px |
| size | default wrapped block, rest<br>default numbered block, rest | desktop light, desktop dark | 416px × 117px | 416px × 125px | 416px × 117px |
| size | default wrapped code, rest<br>default numbered code, rest | desktop light, desktop dark | 414px × 115px | 414px × 123px | 414px × 115px |
| size | default diff block, rest | desktop light, desktop dark | 416px × 145px | 416px × 153px | 416px × 145px |
| size | default diff header, rest<br>default error header, rest<br>default footer footer, rest | desktop light, desktop dark | 414px × 32px | 414px × 36px | 414px × 32px |
| padding | default diff header, rest<br>default error header, rest | all | 12px 12px 0px | 16px 16px 0px | 12px 12px 0px |
| size | default diff title, rest<br>default error title, rest | all | 72.91px × 20px | 74.91px × 20px | 72.91px × 20px |
| place | default diff title, rest<br>default error title, rest | all | 13px, 13px | 17px, 17px | 13px, 13px |
| size | default diff title icon, rest<br>default error title icon, rest | all | 14px × 14px | 16px × 16px | 14px × 14px |
| place | default diff title icon, rest<br>default error title icon, rest | all | 13px, 17.3px | 17px, 20.3px | 13px, 17.3px |
| place | default diff actions, rest<br>default error actions, rest | desktop light, desktop dark | 385px, 11px | 381px, 15px | 385px, 11px |
| margin | default diff actions, rest<br>default error actions, rest | desktop light, desktop dark | -4px -6px -4px 291.094px | -4px -6px -4px 281.094px | -4px -6px -4px 291.094px |
| size | default diff code, rest | desktop light, desktop dark | 414px × 111px | 414px × 115px | 414px × 111px |
| place | default diff code, rest<br>default error code, rest | all | 1px, 33px | 1px, 37px | 1px, 33px |
| padding | default diff code, rest<br>default error code, rest | all | 8px 12px 12px | 8px 16px 16px | 8px 12px 12px |
| place | default diff default line, rest | all | 1px, 41px | 1px, 45px | 1px, 41px |
| padding | default diff default line, rest<br>default diff removed line, rest<br>default diff added line, rest<br>default diff highlighted line, rest<br>default numbered default line, rest<br>default numbered removed line, rest<br>default numbered added line, rest<br>default numbered highlighted line, rest | all | 0px 12px | 0px 16px | 0px 12px |
| margin | default diff default line, rest<br>default diff removed line, rest<br>default diff added line, rest<br>default diff highlighted line, rest<br>default numbered default line, rest<br>default numbered removed line, rest<br>default numbered added line, rest<br>default numbered highlighted line, rest | all | 0px -12px | 0px -16px | 0px -12px |
| place | default diff removed line, rest | all | 1px, 63.75px | 1px, 67.75px | 1px, 63.75px |
| place | default diff added line, rest | all | 1px, 86.5px | 1px, 90.5px | 1px, 86.5px |
| place | default diff highlighted line, rest | all | 1px, 109.25px | 1px, 113.25px | 1px, 109.25px |
| place | default numbered default line, rest | all | 1px, 13px | 1px, 17px | 1px, 13px |
| place | default numbered removed line, rest | all | 1px, 35.75px | 1px, 39.75px | 1px, 35.75px |
| place | default numbered added line, rest | all | 1px, 58.5px | 1px, 62.5px | 1px, 58.5px |
| place | default numbered highlighted line, rest | all | 1px, 81.25px | 1px, 85.25px | 1px, 81.25px |
| size | default error block, rest<br>default footer block, rest | desktop light, desktop dark | 416px × 76.75px | 416px × 84.75px | 416px × 76.75px |
| size | default error code, rest<br>default footer code, rest | desktop light, desktop dark | 414px × 42.75px | 414px × 46.75px | 414px × 42.75px |
| padding | default footer code, rest | all | 12px 12px 8px | 16px 16px 8px | 12px 12px 8px |
| place | default footer footer, rest | all | 1px, 43.75px | 1px, 47.75px | 1px, 43.75px |
| padding | default footer footer, rest | all | 0px 12px 12px | 0px 16px 16px | 0px 12px 12px |
| place | default floating actions, rest<br>default floating actions, hover<br>default floating actions, focus | desktop light, desktop dark | 383px, 9px | 379px, 13px | 383px, 9px |
| size | sm plain block, rest<br>sm floating block, rest<br>sm floating block, focus | desktop light, desktop dark | 416px × 41.5px | 416px × 45.5px | 416px × 41.5px |
| size | sm plain code, rest<br>sm floating code, rest | desktop light, desktop dark | 414px × 39.5px | 414px × 43.5px | 414px × 39.5px |
| padding | sm plain code, rest<br>sm wrapped code, rest<br>sm numbered code, rest<br>sm floating code, rest | all | 10px | 12px | 10px |
| size | sm wrapped block, rest | desktop light, desktop dark | 416px × 80.5px | 416px × 84.5px | 416px × 80.5px |
| size | sm wrapped code, rest | desktop light, desktop dark | 414px × 78.5px | 414px × 82.5px | 414px × 78.5px |
| size | sm diff block, rest | desktop light, desktop dark | 416px × 122px | 416px × 126px | 416px × 122px |
| size | sm diff header, rest<br>sm error header, rest<br>sm footer footer, rest | desktop light, desktop dark | 414px × 26px | 414px × 28px | 414px × 26px |
| padding | sm diff header, rest<br>sm error header, rest | all | 10px 10px 0px | 12px 12px 0px | 10px 10px 0px |
| place | sm diff title, rest<br>sm error title, rest | all | 11px, 11px | 13px, 13px | 11px, 11px |
| place | sm diff title icon, rest<br>sm error title icon, rest | all | 11px, 12.83px | 13px, 14.83px | 11px, 12.83px |
| place | sm diff actions, rest<br>sm error actions, rest | desktop light, desktop dark | 387px, 7px | 385px, 9px | 387px, 7px |
| margin | sm diff actions, rest<br>sm error actions, rest | desktop light, desktop dark | -4px -6px -4px 302.641px | -4px -6px -4px 298.641px | -4px -6px -4px 302.641px |
| size | sm diff code, rest | desktop light, desktop dark | 414px × 94px | 414px × 96px | 414px × 94px |
| place | sm diff code, rest<br>sm error code, rest | all | 1px, 27px | 1px, 29px | 1px, 27px |
| padding | sm diff code, rest<br>sm error code, rest | all | 6px 10px 10px | 6px 12px 12px | 6px 10px 10px |
| place | sm diff default line, rest | all | 1px, 33px | 1px, 35px | 1px, 33px |
| padding | sm diff default line, rest<br>sm diff removed line, rest<br>sm diff added line, rest<br>sm diff highlighted line, rest<br>sm numbered default line, rest<br>sm numbered removed line, rest<br>sm numbered added line, rest<br>sm numbered highlighted line, rest | all | 0px 10px | 0px 12px | 0px 10px |
| margin | sm diff default line, rest<br>sm diff removed line, rest<br>sm diff added line, rest<br>sm diff highlighted line, rest<br>sm numbered default line, rest<br>sm numbered removed line, rest<br>sm numbered added line, rest<br>sm numbered highlighted line, rest | all | 0px -10px | 0px -12px | 0px -10px |
| place | sm diff removed line, rest | all | 1px, 52.5px | 1px, 54.5px | 1px, 52.5px |
| place | sm diff added line, rest | all | 1px, 72px | 1px, 74px | 1px, 72px |
| place | sm diff highlighted line, rest | all | 1px, 91.5px | 1px, 93.5px | 1px, 91.5px |
| size | sm numbered block, rest | desktop light, desktop dark | 416px × 100px | 416px × 104px | 416px × 100px |
| size | sm numbered code, rest | desktop light, desktop dark | 414px × 98px | 414px × 102px | 414px × 98px |
| place | sm numbered default line, rest | all | 1px, 11px | 1px, 13px | 1px, 11px |
| place | sm numbered removed line, rest | all | 1px, 30.5px | 1px, 32.5px | 1px, 30.5px |
| place | sm numbered added line, rest | all | 1px, 50px | 1px, 52px | 1px, 50px |
| place | sm numbered highlighted line, rest | all | 1px, 69.5px | 1px, 71.5px | 1px, 69.5px |
| size | sm error block, rest | desktop light, desktop dark | 416px × 63.5px | 416px × 67.5px | 416px × 63.5px |
| size | sm error code, rest | desktop light, desktop dark | 414px × 35.5px | 414px × 37.5px | 414px × 35.5px |
| size | sm footer block, rest | desktop light, desktop dark | 416px × 67.5px | 416px × 69.5px | 416px × 67.5px |
| padding | sm footer code, rest | all | 10px | 12px 12px 8px | 10px |
| padding | sm footer footer, rest | all | 0px 10px 10px | 0px 12px 12px | 0px 10px 10px |
| size | default plain block, rest<br>default floating block, rest<br>default floating block, focus | mobile light, mobile dark | 358px × 48.75px | 358px × 56.75px | 358px × 48.75px |
| size | default plain code, rest<br>default floating code, rest | mobile light, mobile dark | 356px × 46.75px | 356px × 54.75px | 356px × 46.75px |
| size | default wrapped block, rest | mobile light, mobile dark | 358px × 117px | 358px × 170.5px | 358px × 117px |
| size | default wrapped code, rest | mobile light, mobile dark | 356px × 115px | 356px × 168.5px | 356px × 115px |
| size | default diff block, rest | mobile light, mobile dark | 358px × 145px | 358px × 153px | 358px × 145px |
| size | default diff header, rest<br>default error header, rest<br>default footer footer, rest | mobile light, mobile dark | 356px × 32px | 356px × 36px | 356px × 32px |
| place | default diff actions, rest<br>default error actions, rest | mobile light, mobile dark | 327px, 11px | 323px, 15px | 327px, 11px |
| margin | default diff actions, rest<br>default error actions, rest | mobile light, mobile dark | -4px -6px -4px 233.094px | -4px -6px -4px 223.094px | -4px -6px -4px 233.094px |
| size | default diff code, rest | mobile light, mobile dark | 356px × 111px | 356px × 115px | 356px × 111px |
| size | default numbered block, rest | mobile light, mobile dark | 358px × 117px | 358px × 125px | 358px × 117px |
| size | default numbered code, rest | mobile light, mobile dark | 356px × 115px | 356px × 123px | 356px × 115px |
| size | default error block, rest<br>default footer block, rest | mobile light, mobile dark | 358px × 76.75px | 358px × 84.75px | 358px × 76.75px |
| size | default error code, rest<br>default footer code, rest | mobile light, mobile dark | 356px × 42.75px | 356px × 46.75px | 356px × 42.75px |
| place | default floating actions, rest<br>default floating actions, focus | mobile light, mobile dark | 325px, 9px | 321px, 13px | 325px, 9px |
| size | sm plain block, rest<br>sm floating block, rest<br>sm floating block, focus | mobile light, mobile dark | 358px × 41.5px | 358px × 45.5px | 358px × 41.5px |
| size | sm plain code, rest<br>sm floating code, rest | mobile light, mobile dark | 356px × 39.5px | 356px × 43.5px | 356px × 39.5px |
| size | sm wrapped block, rest<br>sm numbered block, rest | mobile light, mobile dark | 358px × 100px | 358px × 104px | 358px × 100px |
| size | sm wrapped code, rest<br>sm numbered code, rest | mobile light, mobile dark | 356px × 98px | 356px × 102px | 356px × 98px |
| size | sm diff block, rest | mobile light, mobile dark | 358px × 122px | 358px × 126px | 358px × 122px |
| size | sm diff header, rest<br>sm error header, rest<br>sm footer footer, rest | mobile light, mobile dark | 356px × 26px | 356px × 28px | 356px × 26px |
| place | sm diff actions, rest<br>sm error actions, rest | mobile light, mobile dark | 329px, 7px | 327px, 9px | 329px, 7px |
| margin | sm diff actions, rest<br>sm error actions, rest | mobile light, mobile dark | -4px -6px -4px 244.641px | -4px -6px -4px 240.641px | -4px -6px -4px 244.641px |
| size | sm diff code, rest | mobile light, mobile dark | 356px × 94px | 356px × 96px | 356px × 94px |
| size | sm error block, rest | mobile light, mobile dark | 358px × 63.5px | 358px × 67.5px | 358px × 63.5px |
| size | sm error code, rest | mobile light, mobile dark | 356px × 35.5px | 356px × 37.5px | 356px × 35.5px |
| size | sm footer block, rest | mobile light, mobile dark | 358px × 67.5px | 358px × 69.5px | 358px × 67.5px |

## Still different from Nova

| Property | Part, state | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| radius | default floating actions, rest<br>sm floating actions, rest<br>default floating actions, focus<br>sm floating actions, focus | all | 0px | 8px | 8px |
| radius | default floating actions, hover<br>sm floating actions, hover | desktop light, desktop dark | 0px | 8px | 8px |
| fill | default floating actions, rest<br>sm floating actions, rest<br>default floating actions, focus<br>sm floating actions, focus | desktop light, mobile light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| fill | default floating actions, hover<br>sm floating actions, hover | desktop light | transparent | rgb(255, 255, 255) | rgb(255, 255, 255) |
| ring | default floating actions, rest<br>sm floating actions, rest<br>default floating actions, focus<br>sm floating actions, focus | desktop light, mobile light | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| ring | default floating actions, hover<br>sm floating actions, hover | desktop light | none | rgb(10, 10, 10) at 10% 0px 0px 0px 1px | rgb(10, 10, 10) at 10% 0px 0px 0px 1px |
| place | sm floating actions, rest<br>sm floating actions, hover<br>sm floating actions, focus | desktop light, desktop dark | 383px, 9px | 383px, 9px | 385px, 7px |
| ring | default floating block, focus<br>sm floating block, focus | desktop light, mobile light | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| outline | default floating block, focus<br>sm floating block, focus | desktop light, mobile light | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| fill | default floating actions, rest<br>sm floating actions, rest<br>default floating actions, focus<br>sm floating actions, focus | desktop dark, mobile dark | transparent | rgb(10, 10, 10) | rgb(10, 10, 10) |
| fill | default floating actions, hover<br>sm floating actions, hover | desktop dark | transparent | rgb(10, 10, 10) | rgb(10, 10, 10) |
| ring | default floating actions, rest<br>sm floating actions, rest<br>default floating actions, focus<br>sm floating actions, focus | desktop dark, mobile dark | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| ring | default floating actions, hover<br>sm floating actions, hover | desktop dark | none | rgb(245, 245, 245) at 10% 0px 0px 0px 1px | rgb(245, 245, 245) at 10% 0px 0px 0px 1px |
| ring | default floating block, focus<br>sm floating block, focus | desktop dark, mobile dark | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| outline | default floating block, focus<br>sm floating block, focus | desktop dark, mobile dark | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| place | sm floating actions, rest<br>sm floating actions, focus | mobile light, mobile dark | 325px, 9px | 325px, 9px | 327px, 7px |
