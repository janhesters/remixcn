# Progress's Controlled example beside shadcn's Nova

Captured 2026-12-23T10:27:41.616Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/progress, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: c5c950b82. After: 36cbe1784.

Each step starts at 50 and reads the bar once its fill has stopped.

## Names

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Accessibility tree without JavaScript | - progressbar: x - group | - progressbar "Monthly goal" - slider "Set the progress": "50" | - progressbar "Monthly goal" - slider "Set the progress": "50" |
| Accessibility tree | - progressbar: x - group: - slider: "50" - slider: "50" | - progressbar "Monthly goal" - slider "Set the progress": "50" | - progressbar "Monthly goal" - slider "Set the progress": "50" |

## Keyboard

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Tab stops | control 1, control 2 | control 1 | control 1 |
| Control 1, ArrowRight from 50 | bar 51, filled 51%, slider 51 and 51 | bar 51, filled 51%, slider 51 | bar 51, filled 51%, slider 51 |
| Control 1, ArrowLeft from 50 | bar 49, filled 49%, slider 49 and 49 | bar 49, filled 49%, slider 49 | bar 49, filled 49%, slider 49 |
| Control 1, ArrowUp from 50 | bar 51, filled 51%, slider 51 and 51 | bar 51, filled 51%, slider 51 | bar 51, filled 51%, slider 51 |
| Control 1, ArrowDown from 50 | bar 49, filled 49%, slider 49 and 49 | bar 49, filled 49%, slider 49 | bar 49, filled 49%, slider 49 |
| Control 1, PageUp from 50 | bar 60, filled 60%, slider 60 and 60 | bar 60, filled 60%, slider 60 | bar 60, filled 60%, slider 60 |
| Control 1, PageDown from 50 | bar 40, filled 40%, slider 40 and 40 | bar 40, filled 40%, slider 40 | bar 40, filled 40%, slider 40 |
| Control 1, Home from 50 | bar 0, filled 0%, slider 0 and 0 | bar 0, filled 0%, slider 0 | bar 0, filled 0%, slider 0 |
| Control 1, End from 50 | bar 100, filled 100%, slider 100 and 100 | bar 100, filled 100%, slider 100 | bar 100, filled 100%, slider 100 |
| Control 2, ArrowRight from 50 | bar 51, filled 51%, slider 51 and 51 | no second control | no second control |
| Control 2, ArrowLeft from 50 | bar 49, filled 49%, slider 49 and 49 | no second control | no second control |
| Control 2, ArrowUp from 50 | bar 51, filled 51%, slider 51 and 51 | no second control | no second control |
| Control 2, ArrowDown from 50 | bar 49, filled 49%, slider 49 and 49 | no second control | no second control |
| Control 2, PageUp from 50 | bar 60, filled 60%, slider 60 and 60 | no second control | no second control |
| Control 2, PageDown from 50 | bar 40, filled 40%, slider 40 and 40 | no second control | no second control |
| Control 2, Home from 50 | bar 0, filled 0%, slider 0 and 0 | no second control | no second control |
| Control 2, End from 50 | bar 100, filled 100%, slider 100 and 100 | no second control | no second control |

## Mouse

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| A press at a quarter of the track, from 50 | bar 50, filled 50%, slider 50 and 50 | bar 24, filled 24%, slider 24 | bar 24, filled 24%, slider 24 |
| A press at 90% of the track, from 50 | bar 50, filled 50%, slider 50 and 50 | bar 91, filled 91%, slider 91 | bar 91, filled 91%, slider 91 |
| A drag from the thumb, 93px right, from 50 | bar 75, filled 75%, slider 75 and 75 | bar 75, filled 75%, slider 75 | bar 75, filled 75%, slider 75 |
| A drag from the thumb, 93px left, from 50 | bar 25, filled 25%, slider 25 and 25 | bar 25, filled 25%, slider 25 | bar 25, filled 25%, slider 25 |
| A drag from 11px beside its middle, 93px right, from 50 | bar 75, filled 75%, slider 75 and 75 | bar 78, filled 78%, slider 78 | bar 75, filled 75%, slider 75 |

## Touch

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| A tap at 90% of the track, from 50 | bar 50, filled 50%, slider 50 and 50 | bar 92, filled 92%, slider 92 | bar 92, filled 92%, slider 92 |
| A drag from the thumb, a quarter of the way right, level, from 50 | bar 75, filled 75%, slider 75 and 75, the page stays | bar 75, filled 75%, slider 75, the page stays | bar 75, filled 75%, slider 75, the page stays |
| A drag from the thumb, a quarter of the way right, at 30°, from 50 | bar 75, filled 75%, slider 75 and 75, the page stays | bar 75, filled 75%, slider 75, the page stays | bar 75, filled 75%, slider 75, the page stays |
| A drag from the thumb, a quarter of the way right, at 60°, from 50 | bar 75, filled 75%, slider 75 and 75, the page stays | bar 50, filled 50%, slider 50, the page scrolls | bar 75, filled 75%, slider 75, the page stays |
| A drag from the thumb, 90px, straight up, from 50 | bar 50, filled 50%, slider 50 and 50, the page stays | bar 50, filled 50%, slider 50, the page scrolls | bar 50, filled 50%, slider 50, the page stays |

## Desktop light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, size | 384 × 4px | 384 × 4px | 384 × 4px |
| bar's track, color | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| bar's track, border | none | none | none |
| bar's track, corners | full | full | full |
| bar's fill, size | 192 × 4px | 192 × 4px | 192 × 4px |
| bar's fill, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| bar's fill, border | none | none | none |
| slider's track, size | 384 × 4px | 384 × 4px | 384 × 4px |
| slider's track, color | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| slider's track, border | none | none | none |
| slider's track, corners | full | full | full |
| slider's range, size | 192 × 4px | 192 × 4px | 192 × 4px |
| slider's range, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| slider's range, border | none | none | none |
| from the bar's track to the slider's | 16px | 16px | 16px |
| bar's fill, motion | 0.15s | 0.15s | 0.15s |
| cursor on the slider's track | default | default | default |
| thumb at rest, from its edge to its middle | 1px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| thumb focused, from its edge to its middle | 1px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 2px rgb(161, 161, 161) / 0.5px rgb(252, 252, 252) / 1.5px rgb(255, 255, 255) / 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 2px rgb(161, 161, 161) / 0.5px rgb(252, 252, 252) / 1.5px rgb(255, 255, 255) / 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| thumb under the mouse, from its edge to its middle | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 1px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |

## Desktop dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, size | 384 × 4px | 384 × 4px | 384 × 4px |
| bar's track, color | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| bar's track, border | none | none | none |
| bar's track, corners | full | full | full |
| bar's fill, size | 192 × 4px | 192 × 4px | 192 × 4px |
| bar's fill, color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| bar's fill, border | none | none | none |
| slider's track, size | 384 × 4px | 384 × 4px | 384 × 4px |
| slider's track, color | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| slider's track, border | none | none | none |
| slider's track, corners | full | full | full |
| slider's range, size | 192 × 4px | 192 × 4px | 192 × 4px |
| slider's range, color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| slider's range, border | none | none | none |
| from the bar's track to the slider's | 16px | 16px | 16px |
| bar's fill, motion | 0.15s | 0.15s | 0.15s |
| cursor on the slider's track | default | default | default |
| thumb at rest, from its edge to its middle | 0.5px rgb(114, 114, 114) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| thumb focused, from its edge to its middle | 0.5px rgb(114, 114, 114) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 2px rgb(115, 115, 115) / 0.5px rgb(13, 13, 13) / 1.5px rgb(10, 10, 10) / 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 2px rgb(115, 115, 115) / 0.5px rgb(13, 13, 13) / 1.5px rgb(10, 10, 10) / 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| thumb under the mouse, from its edge to its middle | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(114, 114, 114) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(111, 111, 111) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(111, 111, 111) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |

## Mobile light

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, size | 260 × 4px | 308 × 4px | 308 × 4px |
| bar's track, color | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| bar's track, border | none | none | none |
| bar's track, corners | full | full | full |
| bar's fill, size | 130 × 4px | 154 × 4px | 154 × 4px |
| bar's fill, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| bar's fill, border | none | none | none |
| slider's track, size | 260 × 4px | 308 × 4px | 308 × 4px |
| slider's track, color | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| slider's track, border | none | none | none |
| slider's track, corners | full | full | full |
| slider's range, size | 130 × 4px | 154 × 4px | 154 × 4px |
| slider's range, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| slider's range, border | none | none | none |
| from the bar's track to the slider's | 16px | 16px | 16px |
| bar's fill, motion | 0.15s | 0.15s | 0.15s |
| cursor on the slider's track | default | default | default |
| thumb at rest, from its edge to its middle | 0.5px rgb(160, 160, 160) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| thumb focused, from its edge to its middle | 0.5px rgb(160, 160, 160) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 2px rgb(161, 161, 161) / 0.5px rgb(252, 252, 252) / 1.5px rgb(255, 255, 255) / 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 2px rgb(161, 161, 161) / 0.5px rgb(252, 252, 252) / 1.5px rgb(255, 255, 255) / 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |

## Mobile dark

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, size | 260 × 4px | 308 × 4px | 308 × 4px |
| bar's track, color | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| bar's track, border | none | none | none |
| bar's track, corners | full | full | full |
| bar's fill, size | 130 × 4px | 154 × 4px | 154 × 4px |
| bar's fill, color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| bar's fill, border | none | none | none |
| slider's track, size | 260 × 4px | 308 × 4px | 308 × 4px |
| slider's track, color | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| slider's track, border | none | none | none |
| slider's track, corners | full | full | full |
| slider's range, size | 130 × 4px | 154 × 4px | 154 × 4px |
| slider's range, color | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| slider's range, border | none | none | none |
| from the bar's track to the slider's | 16px | 16px | 16px |
| bar's fill, motion | 0.15s | 0.15s | 0.15s |
| cursor on the slider's track | default | default | default |
| thumb at rest, from its edge to its middle | 0.5px rgb(114, 114, 114) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| thumb focused, from its edge to its middle | 0.5px rgb(114, 114, 114) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 2px rgb(115, 115, 115) / 0.5px rgb(13, 13, 13) / 1.5px rgb(10, 10, 10) / 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 2px rgb(115, 115, 115) / 0.5px rgb(13, 13, 13) / 1.5px rgb(10, 10, 10) / 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |

## More contrast

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, color | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| bar's track, border | none | none | none |
| bar's fill, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| slider's track, border | none | none | none |
| slider's range, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| bar's fill, motion | 0.15s | 0.15s | 0.15s |

## Forced colors

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, color | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| bar's track, border | none | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| bar's fill, color | rgb(255, 255, 255) | rgb(5, 0, 72) | rgb(5, 0, 72) |
| slider's track, border | none | 1px rgb(0, 0, 0) | 1px rgb(0, 0, 0) |
| slider's range, color | rgb(255, 255, 255) | rgb(5, 0, 72) | rgb(5, 0, 72) |
| bar's fill, motion | 0.15s | 0.15s | 0.15s |

## Reduced motion

| Part or step | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| bar's track, color | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| bar's track, border | none | none | none |
| bar's fill, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| slider's track, border | none | none | none |
| slider's range, color | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| bar's fill, motion | 0.15s | 0s | 0s |
