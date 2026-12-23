# Resizable beside shadcn's Nova, before and after #1513

Captured 2026-12-23T11:46:26.243Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/resizable, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 3e8edf63f. After: 6bfbf8b84.

Lines and grips are read from the painted pixels, at two pixels for each CSS pixel. Colors one step of 255 apart count as the same.

## Presses and keys

Real drags of 30px, one from each whole pixel, from 20px before the middle of the line to 20px after it, and to 26px at the edges of the group. On the phone, a finger drags. Chromium counts a finger a few pixels beside an element as on it, which adds to the 12px RemixCN's handle covers. shadcn's library measures from the finger itself. Where a reading leaves pixels out, the browser took the finger for a scroll and canceled the drag.

| With | Example | What is measured | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Finger | Collapsible | Links the handle covers | - | 0 of 335 pixels across, 12px from the line | 0 of 335 pixels across, 12px from the line |
| Finger | Handle | Pixels beside the line where a press moves it | -10 to 10px | -20 to 20px | -20 to 20px |
| Finger | Handle | The same with the first panel closed, counted into the group | -10 to 10px | -10 to 22px | -10 to 26px |
| Finger | Handle | The same with the second panel closed, counted into the group | -9 to 9px, but not -8, -6, -4, -2, 0, 2, 4, 6, 8 | -7 to 21px, but not -2, -1, 0 | -10 to 26px |
| Finger | Lead preview | A drag -4px across and 0px down from where the lines cross moves | the outer | the inner | the outer and the inner |
| Finger | Lead preview | A drag 0px across and 0px down from where the lines cross moves | the outer | the inner | the outer and the inner |
| Finger | Lead preview | A drag 0px across and 3px down from where the lines cross moves | the outer | the inner | the outer and the inner |
| Finger | Lead preview | A drag 0px across and 14px down from where the lines cross moves | the outer | the outer | the outer |
| Finger | Lead preview | A drag 4px across and 0px down from where the lines cross moves | the outer and the inner | the inner | the outer and the inner |
| Finger | Lead preview | A drag 4px across and 4px down from where the lines cross moves | the outer and the inner | the inner | the outer and the inner |
| Finger | Lead preview | A drag 14px across and 0px down from where the lines cross moves | the inner | the inner | the inner |
| Finger | Vertical | Pixels beside the line where a press moves it | -10 to 10px | -20 to 20px | -20 to 20px |
| Finger | Vertical | The same with the first panel closed, counted into the group | -10 to 10px | -10 to 22px, but not -2 | -10 to 26px |
| Finger | Vertical | The same with the second panel closed, counted into the group | -9 to 9px, but not -8, -6, -4, -2, 0, 2, 4, 6, 8 | -9 to 21px, but not -2, -1 | -10 to 26px |
| Keys | Handle | The first panel's share after each key | ArrowRight 30%, ArrowLeft 25%, Home 0%, ArrowRight 5%, End 100% | ArrowRight 30%, ArrowLeft 25%, Home 0%, ArrowRight 5%, End 100% | ArrowRight 30%, ArrowLeft 25%, Home 0%, ArrowRight 5%, End 100% |
| Keys | Lead preview | The first panel's share after each key | ArrowRight 55%, ArrowLeft 50%, Home 0%, ArrowRight 5%, End 100% | ArrowRight 55%, ArrowLeft 50%, Home 0%, ArrowRight 5%, End 100% | ArrowRight 55%, ArrowLeft 50%, Home 0%, ArrowRight 5%, End 100% |
| Keys | Lead preview, inner | The first panel's share after each key | ArrowDown 30%, ArrowUp 25%, Home 0%, ArrowDown 5%, End 100% | ArrowDown 30%, ArrowUp 25%, Home 0%, ArrowDown 5%, End 100% | ArrowDown 30%, ArrowUp 25%, Home 0%, ArrowDown 5%, End 100% |
| Mouse | Collapsible | Links the handle covers | - | 0 of 760 pixels across, 12px from the line | 0 of 760 pixels across, 12px from the line |
| Mouse | Handle | Cursor while dragged, past the right end and past the left end | ew-resize, w-resize, e-resize | col-resize, col-resize, col-resize | ew-resize, w-resize, e-resize |
| Mouse | Handle | Pixels beside the line where a press moves it | -5 to 5px | -4 to 4px | -6 to 5px |
| Mouse | Handle | The first panel's share after a double click | 25% | 25% | 25% |
| Mouse | Handle | The same with the first panel closed, counted into the group | -5 to 5px | -1 to 4px | -1 to 10px |
| Mouse | Handle | The same with the second panel closed, counted into the group | -5 to 5px | 0 to 4px | 0 to 11px |
| Mouse | Lead preview | A drag -4px across and 0px down from where the lines cross moves | the outer, cursor ew-resize | the outer, cursor col-resize | the outer, cursor ew-resize |
| Mouse | Lead preview | A drag 0px across and 0px down from where the lines cross moves | the outer, cursor ew-resize | the inner, cursor row-resize | the outer and the inner, cursor move |
| Mouse | Lead preview | A drag 0px across and 3px down from where the lines cross moves | the outer, cursor ew-resize | the inner, cursor row-resize | the outer and the inner, cursor move |
| Mouse | Lead preview | A drag 0px across and 8px down from where the lines cross moves | the outer, cursor ew-resize | the outer, cursor col-resize | the outer, cursor ew-resize |
| Mouse | Lead preview | A drag 4px across and 0px down from where the lines cross moves | the outer and the inner, cursor move | the inner, cursor row-resize | the outer and the inner, cursor move |
| Mouse | Lead preview | A drag 4px across and 4px down from where the lines cross moves | the outer and the inner, cursor move | the inner, cursor row-resize | the outer and the inner, cursor move |
| Mouse | Lead preview | A drag 8px across and 0px down from where the lines cross moves | the inner, cursor ns-resize | the inner, cursor row-resize | the inner, cursor ns-resize |
| Mouse | Vertical | Pixels beside the line where a press moves it | -5 to 5px | -4 to 4px | -6 to 5px |
| Mouse | Vertical | The same with the first panel closed, counted into the group | -5 to 5px | -1 to 4px | -1 to 10px |
| Mouse | Vertical | The same with the second panel closed, counted into the group | -5 to 5px | 0 to 4px | 0 to 11px |

## Changed

| Examples | Size and theme | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Handle, Vertical | desktop light, desktop dark | group size | 384×208px | 384×200px | 384×208px |
| Handle | desktop light, desktop dark | label 1 | 15px, 600, on 1 line(s) | 16px, 600, on 2 line(s) | 16px, 600, on 1 line(s) |
| Handle | desktop light, desktop dark | label 1: its middle, from the top | 104px | 100px | 104px |
| Handle | desktop light, desktop dark | label 2: its middle, from the top | 104px | 100px | 104px |
| Handle | desktop light, desktop dark | panel 1 size | 95.25×206px | 95.25×198px | 95.25×206px |
| Handle | desktop light, desktop dark | panel 2 size | 285.75×206px | 285.75×198px | 285.75×206px |
| Lead preview | desktop light, desktop dark | group size | 384×240px | 384×202px | 384×240px |
| Lead preview | all | handle 1: grip beside the line | 2px and 1px | 1px and 2px | 2px and 1px |
| Lead preview | all | label 3: its middle, from the top | 30.63px | 25.88px | 30.63px |
| Lead preview | desktop light, desktop dark | label 4: its middle, from the top | 150.13px | 126.38px | 150.13px |
| Lead preview | desktop light, desktop dark | panel 1 size | 190.5×238px | 190.5×200px | 190.5×238px |
| Lead preview | desktop light, desktop dark | panel 2 size | 190.5×238px | 190.5×200px | 190.5×238px |
| Lead preview | desktop light, desktop dark | panel 3 size | 190.5×59.25px | 190.5×49.75px | 190.5×59.25px |
| Lead preview | desktop light, desktop dark | panel 4 size | 190.5×177.75px | 190.5×149.25px | 190.5×177.75px |
| RTL | desktop light, desktop dark | group size | 384×208px | 384×202px | 384×208px |
| RTL | all | label 3: its middle, from the top | 26.63px | 25.88px | 26.63px |
| RTL | desktop light, desktop dark | label 4: its middle, from the top | 130.13px | 126.38px | 130.13px |
| RTL | desktop light, desktop dark | panel 1 size | 190.5×206px | 190.5×200px | 190.5×206px |
| RTL | desktop light, desktop dark | panel 2 size | 190.5×206px | 190.5×200px | 190.5×206px |
| RTL | desktop light, desktop dark | panel 3 size | 190.5×51.25px | 190.5×49.75px | 190.5×51.25px |
| RTL | desktop light, desktop dark | panel 4 size | 190.5×153.75px | 190.5×149.25px | 190.5×153.75px |
| Vertical | all | label 1: its middle, from the top | 26.63px | 25.63px | 26.63px |
| Vertical | desktop light, desktop dark | label 2: its middle, from the top | 130.13px | 125.13px | 130.13px |
| Vertical | desktop light, desktop dark | panel 1 size | 382×51.25px | 382×49.25px | 382×51.25px |
| Vertical | desktop light, desktop dark | panel 2 size | 382×153.75px | 382×147.75px | 382×153.75px |
| Handle, Vertical | mobile light, mobile dark | group size | 260×208px | 308×200px | 308×208px |
| Handle | mobile light, mobile dark | label 1 | 18.9px, 600, on 1 line(s) | 16px, 600, on 2 line(s) | 16px, 600, on 1 line(s) |
| Handle | mobile light, mobile dark | label 1: its middle, from the top | 103.99px | 100px | 104px |
| Handle | mobile light, mobile dark | label 2: its middle, from the top | 103.99px | 100px | 104px |
| Handle | mobile light, mobile dark | panel 1 size | 64.25×206px | 76.25×198px | 76.25×206px |
| Handle | mobile light, mobile dark | panel 2 size | 192.75×206px | 228.75×198px | 228.75×206px |
| Lead preview | mobile light, mobile dark | group size | 260×240px | 308×202px | 308×240px |
| Lead preview | mobile light, mobile dark | handle 2: grip beside the line | 2px and 1px | 1px and 2px | 2px and 1px |
| Lead preview | mobile light, mobile dark | label 4: its middle, from the top | 150.12px | 126.38px | 150.13px |
| Lead preview | mobile light, mobile dark | panel 1 size | 128.5×238px | 152.5×200px | 152.5×238px |
| Lead preview | mobile light, mobile dark | panel 2 size | 128.5×238px | 152.5×200px | 152.5×238px |
| Lead preview | mobile light, mobile dark | panel 3 size | 128.5×59.25px | 152.5×49.75px | 152.5×59.25px |
| Lead preview | mobile light, mobile dark | panel 4 size | 128.5×177.75px | 152.5×149.25px | 152.5×177.75px |
| RTL | mobile light, mobile dark | group size | 260×208px | 308×202px | 308×208px |
| RTL | mobile light, mobile dark | label 4: its middle, from the top | 130.12px | 126.38px | 130.13px |
| RTL | mobile light, mobile dark | panel 1 size | 128.5×206px | 152.5×200px | 152.5×206px |
| RTL | mobile light, mobile dark | panel 2 size | 128.5×206px | 152.5×200px | 152.5×206px |
| RTL | mobile light, mobile dark | panel 3 size | 128.5×51.25px | 152.5×49.75px | 152.5×51.25px |
| RTL | mobile light, mobile dark | panel 4 size | 128.5×153.75px | 152.5×149.25px | 152.5×153.75px |
| Vertical | mobile light, mobile dark | label 2: its middle, from the top | 130.12px | 125.13px | 130.13px |
| Vertical | mobile light, mobile dark | panel 1 size | 258×51.25px | 306×49.25px | 306×51.25px |
| Vertical | mobile light, mobile dark | panel 2 size | 258×153.75px | 306×147.75px | 306×153.75px |

## The same before and after, and different from Nova

| Examples | Size and theme | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Handle, Vertical | desktop light, desktop dark | label 2 | 15px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Lead preview | all | handle 1 focused | a ring of 1px | an outline of 2px | an outline of 2px |
| Lead preview, RTL, Vertical | desktop light, desktop dark | label 1 | 15px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Lead preview, RTL | desktop light, desktop dark | label 3 | 15px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Lead preview, RTL | desktop light, desktop dark | label 4 | 15px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Handle, Vertical | mobile light, mobile dark | label 2 | 18.9px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Lead preview, RTL, Vertical | mobile light, mobile dark | label 1 | 18.9px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Lead preview, RTL | mobile light, mobile dark | label 1: its middle, from the top | 100.99px | 101px | 101px |
| Lead preview, RTL | mobile light, mobile dark | label 3 | 18.9px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |
| Lead preview, RTL | mobile light, mobile dark | label 4 | 18.9px, 600, on 1 line(s) | 16px, 600, on 1 line(s) | 16px, 600, on 1 line(s) |

## The same as Nova before and after

| Examples | Size and theme | Measure | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| Handle, Lead preview, RTL, Vertical | all | group border | 1px solid | 1px solid | 1px solid |
| Handle, Lead preview, RTL, Vertical | all | group corners | 10px | 10px | 10px |
| Handle, Lead preview, RTL | all | handle 1: grip | 4 by 24px | 4 by 24px | 4 by 24px |
| Handle | all | handle 1: grip beside the line | 1px and 2px | 1px and 2px | 1px and 2px |
| Handle, Lead preview, RTL | desktop light, mobile light | handle 1: grip color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| Handle, Lead preview, RTL, Vertical | desktop light, mobile light | handle 1: line color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| Handle, Lead preview, RTL, Vertical | all | handle 1: line thickness | 1px | 1px | 1px |
| Lead preview, RTL | all | handle 2: grip | 4 by 24px | 4 by 24px | 4 by 24px |
| Lead preview | desktop light, desktop dark | handle 2: grip beside the line | 1px and 2px | 1px and 2px | 1px and 2px |
| RTL | all | handle 2: grip beside the line | 1px and 2px | 1px and 2px | 1px and 2px |
| Lead preview, RTL | desktop light, mobile light | handle 2: grip color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| Lead preview, RTL | desktop light, mobile light | handle 2: line color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| Lead preview, RTL | all | handle 2: line thickness | 1px | 1px | 1px |
| Lead preview, RTL | desktop light, desktop dark | label 1: its middle, from the top | 101px | 101px | 101px |
| RTL | all | handle 1: grip beside the line | 2px and 1px | 2px and 1px | 2px and 1px |
| Vertical | all | handle 1: grip | none | none | none |
| Vertical | all | handle 1: grip beside the line | none | none | none |
| Vertical | all | handle 1: grip color | none | none | none |
| Handle, Lead preview, RTL | desktop dark | handle 1: grip color | rgb(34, 35, 35) | rgb(34, 35, 35) | rgb(33, 34, 34) |
| Handle, Lead preview, RTL, Vertical | desktop dark | handle 1: line color | rgb(34, 35, 35) | rgb(33, 34, 34) | rgb(33, 34, 34) |
| Lead preview, RTL | desktop dark | handle 2: grip color | rgb(34, 35, 35) | rgb(34, 35, 35) | rgb(33, 34, 34) |
| Lead preview, RTL | desktop dark | handle 2: line color | rgb(34, 35, 35) | rgb(33, 34, 34) | rgb(33, 34, 34) |
| Handle, Lead preview | mobile dark | handle 1: grip color | rgb(34, 35, 35) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| Handle, Lead preview, Vertical | mobile dark | handle 1: line color | rgb(34, 35, 35) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| Lead preview | mobile dark | handle 2: grip color | rgb(34, 35, 35) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| Lead preview | mobile dark | handle 2: line color | rgb(34, 35, 35) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| RTL | mobile dark | handle 1: grip color | rgb(33, 34, 34) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| RTL | mobile dark | handle 1: line color | rgb(33, 34, 34) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| RTL | mobile dark | handle 2: grip color | rgb(33, 34, 34) | rgb(34, 35, 35) | rgb(34, 35, 35) |
| RTL | mobile dark | handle 2: line color | rgb(33, 34, 34) | rgb(34, 35, 35) | rgb(34, 35, 35) |
