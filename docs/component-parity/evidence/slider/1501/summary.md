# Slider beside shadcn's Nova, before and after #1501

Captured 2026-12-23T07:41:56.413Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/slider, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 2cc648d39. After: a5adc5a30.

## Controlled

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| Controlled, a press at 90% | 0.3, 0.7, then 0.3, 0.9 | 0.3, 0.7, then 0.3, 0.9 | 0.3, 0.7, then 0.3, 0.9 |
| Progress's Controlled, a press at 90% | 50, 50, then 50, 50 | 50, then 91 | 50, then 91 |

## Disabled

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| A press at 80% | 50 | 50 | 50 |

## Mouse

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| From 75, a press 5px right of its middle, then 30px left | 75, then 65 | 77, then 67 | 75, then 65 |
| From 75, a press 8px above the track, 40px right, then 30px left | 75, then 75 | 88, then 78 | 88, then 78 |
| From 75, a press on the track, 40px right, then 30px left | 88, then 78 | 88, then 78 | 88, then 78 |
| The thumb is taken this far down and left of its middle | 12px | 0px | 12px |
| The thumb is taken this far down of its middle | 12px | 10px | 12px |
| The thumb is taken this far left of its middle | 13px | 0px | 13px |
| The thumb is taken this far right of its middle | 12px | 0px | 13px |
| The thumb is taken this far up and right of its middle | 12px | 0px | 13px |
| The thumb is taken this far up of its middle | 13px | 12px | 13px |

## Other pages

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| field | 200, 800, pressed 200, 800, dragged 360, 800 | 200, 800, pressed 250, 800, dragged 200, 800, page scrolls | 200, 800, pressed 200, 800, dragged 390, 800 |
| message-scroller | 64, pressed 64, dragged 64, page scrolls | 64, pressed 75, dragged 64, page scrolls | 64, pressed 64, dragged 103 |
| progress | 50, 50, pressed 50, 50, dragged 66, 66 | 50, pressed 54, dragged 50, page scrolls | 50, pressed 50, dragged 64 |

## Range

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| From 25, 50, the lower thumb to 80 | 80, 80 | 80, 80 | 80, 80 |
| Then right, left, Page Down, Page Up, Home and End | 80, 80 / 75, 80 / 65, 80 / 75, 80 / 0, 80 / 80, 80 | 80, 80 / 75, 80 / 65, 80 / 75, 80 / 0, 80 / 80, 80 | 80, 80 / 75, 80 / 65, 80 / 75, 80 / 0, 80 / 80, 80 |

## Touch, 80px left at an angle from 75

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| From the band 9px above the track, 0° | 75 | 28 | 28 |
| From the band 9px above the track, 15° | 75 | 29 | 29 |
| From the band 9px above the track, 30° | 75 | 31 | 31 |
| From the band 9px above the track, 45° | 75, page scrolls | 75, page scrolls | 75, page scrolls |
| From the band 9px above the track, 60° | 75, page scrolls | 75, page scrolls | 75, page scrolls |
| From the band 9px above the track, 90° | 75, page scrolls | 75, page scrolls | 75, page scrolls |
| From the band 9px above the track, steep, then level | 75, page scrolls | 75, page scrolls | 75, page scrolls |
| From the edge of the thumb's area, 0° | 43 | 48 | 48 |
| From the edge of the thumb's area, 15° | 44 | 49 | 49 |
| From the edge of the thumb's area, 30° | 47 | 52 | 52 |
| From the edge of the thumb's area, 45° | 52 | 56 | 56 |
| From the edge of the thumb's area, 60° | 59 | 75, page scrolls | 61 |
| From the edge of the thumb's area, 90° | 75 | 75, page scrolls | 75 |
| From the edge of the thumb's area, steep, then level | 43 | 75, page scrolls | 48 |
| From the thumb, 0° | 43 | 48 | 48 |
| From the thumb, 15° | 44 | 49 | 49 |
| From the thumb, 30° | 47 | 52 | 52 |
| From the thumb, 45° | 52 | 56 | 56 |
| From the thumb, 60° | 59 | 75, page scrolls | 61 |
| From the thumb, 90° | 75 | 75, page scrolls | 75 |
| From the thumb, steep, then level | 43 | 75, page scrolls | 48 |
| From the track, 0° | 19 | 28 | 28 |
| From the track, 15° | 20 | 29 | 29 |
| From the track, 30° | 23 | 31 | 31 |
| From the track, 45° | 28 | 75, page scrolls | 36 |
| From the track, 60° | 35 | 75, page scrolls | 41 |
| From the track, 90° | 51 | 75, page scrolls | 55 |
| From the track, steep, then level | 19 | 75, page scrolls | 28 |

## Vertical

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| 10px off its middle, then 37px up | 50, 50, 75 | 50, 43, 68 | 50, 50, 75 |

## Looks that still differ

A thumb is read from its painted pixels across the track, from the outside in, half a pixel at a time.

| Part | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| controlled: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| controlled: range, size | mobile dark, mobile light | 99.2 × 4px | 118.4 × 4px | 118.4 × 4px |
| controlled: root, layout size | mobile dark, mobile light | 260 × 4px | 308 × 24px | 308 × 24px |
| controlled: root, layout size | desktop dark, desktop light | 320 × 4px | 320 × 24px | 320 × 24px |
| controlled: track, size | mobile dark, mobile light | 260 × 4px | 308 × 4px | 308 × 4px |
| disabled: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| disabled: range, size | mobile dark, mobile light | 130 × 4px | 154 × 4px | 154 × 4px |
| disabled: root, layout size | mobile dark, mobile light | 260 × 4px | 308 × 24px | 308 × 24px |
| disabled: root, layout size | desktop dark, desktop light | 320 × 4px | 320 × 24px | 320 × 24px |
| disabled: track, size | mobile dark, mobile light | 260 × 4px | 308 × 4px | 308 × 4px |
| lead focused: thumb, from its edge to its middle | desktop dark, mobile dark | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 2px rgb(115, 115, 115) / 0.5px rgb(13, 13, 13) / 1.5px rgb(10, 10, 10) / 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 2px rgb(115, 115, 115) / 0.5px rgb(13, 13, 13) / 1.5px rgb(10, 10, 10) / 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| lead focused: thumb, from its edge to its middle | desktop light, mobile light | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 2px rgb(161, 161, 161) / 0.5px rgb(252, 252, 252) / 1.5px rgb(255, 255, 255) / 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 2px rgb(161, 161, 161) / 0.5px rgb(252, 252, 252) / 1.5px rgb(255, 255, 255) / 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| lead: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| lead: range, size | mobile dark, mobile light | 192 × 4px | 228 × 4px | 228 × 4px |
| lead: root, layout size | mobile dark, mobile light | 260 × 4px | 308 × 24px | 308 × 24px |
| lead: root, layout size | desktop dark, desktop light | 320 × 4px | 320 × 24px | 320 × 24px |
| lead: track, size | mobile dark, mobile light | 260 × 4px | 308 × 4px | 308 × 4px |
| multiple: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| multiple: range, size | mobile dark, mobile light | 148.8 × 4px | 177.6 × 4px | 177.6 × 4px |
| multiple: root, layout size | mobile dark, mobile light | 260 × 4px | 308 × 24px | 308 × 24px |
| multiple: root, layout size | desktop dark, desktop light | 320 × 4px | 320 × 24px | 320 × 24px |
| multiple: track, size | mobile dark, mobile light | 260 × 4px | 308 × 4px | 308 × 4px |
| range: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| range: range, size | mobile dark, mobile light | 62 × 4px | 74 × 4px | 74 × 4px |
| range: root, layout size | mobile dark, mobile light | 260 × 4px | 308 × 24px | 308 × 24px |
| range: root, layout size | desktop dark, desktop light | 320 × 4px | 320 × 24px | 320 × 24px |
| range: track, size | mobile dark, mobile light | 260 × 4px | 308 × 4px | 308 × 4px |
| rtl: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| rtl: range, size | mobile dark, mobile light | 192 × 4px | 228 × 4px | 228 × 4px |
| rtl: root, layout size | mobile dark, mobile light | 260 × 4px | 308 × 24px | 308 × 24px |
| rtl: root, layout size | desktop dark, desktop light | 320 × 4px | 320 × 24px | 320 × 24px |
| rtl: track, size | mobile dark, mobile light | 260 × 4px | 308 × 4px | 308 × 4px |
| vertical: range, color | desktop light, mobile light | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| vertical: root, layout size | all | 4 × 160px | 24 × 160px | 24 × 160px |

## Looks that match Nova

| Part | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| controlled: cursor | all | default | default | default |
| controlled: opacity | all | 1 | 1 | 1 |
| controlled: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| controlled: range, size | desktop dark, desktop light | 123.2 × 4px | 123.2 × 4px | 123.2 × 4px |
| controlled: thumb, from its edge to its middle | desktop dark, mobile dark | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| controlled: thumb, from its edge to its middle | desktop light, mobile light | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| controlled: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| controlled: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| controlled: track, corners | all | full | full | full |
| controlled: track, size | desktop dark, desktop light | 320 × 4px | 320 × 4px | 320 × 4px |
| disabled: cursor | all | default | not-allowed | default |
| disabled: opacity | all | 0.5 | 0.5 | 0.5 |
| disabled: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| disabled: range, size | desktop dark, desktop light | 160 × 4px | 160 × 4px | 160 × 4px |
| disabled: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| disabled: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| disabled: track, corners | all | full | full | full |
| disabled: track, size | desktop dark, desktop light | 320 × 4px | 320 × 4px | 320 × 4px |
| lead, mouse 11px off its middle: thumb, from its edge to its middle | desktop light | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| lead, mouse 11px off its middle: thumb, from its edge to its middle | desktop dark | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(112, 112, 112) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(111, 111, 111) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| lead, mouse on its middle: thumb, from its edge to its middle | desktop light | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(210, 210, 210) / 2.5px rgb(208, 208, 208) / 0.5px rgb(163, 163, 163) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| lead, mouse on its middle: thumb, from its edge to its middle | desktop dark | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(112, 112, 112) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(111, 111, 111) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(60, 60, 60) / 2.5px rgb(63, 63, 63) / 0.5px rgb(111, 111, 111) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| lead: cursor | all | default | default | default |
| lead: opacity | all | 1 | 1 | 1 |
| lead: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| lead: range, size | desktop dark, desktop light | 237 × 4px | 237 × 4px | 237 × 4px |
| lead: thumb, from its edge to its middle | desktop dark, mobile dark | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| lead: thumb, from its edge to its middle | desktop light, mobile light | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| lead: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| lead: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| lead: track, corners | all | full | full | full |
| lead: track, size | desktop dark, desktop light | 320 × 4px | 320 × 4px | 320 × 4px |
| multiple: cursor | all | default | default | default |
| multiple: opacity | all | 1 | 1 | 1 |
| multiple: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| multiple: range, size | desktop dark, desktop light | 184.8 × 4px | 184.8 × 4px | 184.8 × 4px |
| multiple: thumb, from its edge to its middle | desktop dark, mobile dark | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| multiple: thumb, from its edge to its middle | desktop light, mobile light | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| multiple: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| multiple: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| multiple: track, corners | all | full | full | full |
| multiple: track, size | desktop dark, desktop light | 320 × 4px | 320 × 4px | 320 × 4px |
| range: cursor | all | default | default | default |
| range: opacity | all | 1 | 1 | 1 |
| range: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| range: range, size | desktop dark, desktop light | 77 × 4px | 77 × 4px | 77 × 4px |
| range: thumb, from its edge to its middle | mobile dark | 0.5px rgb(107, 107, 107) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| range: thumb, from its edge to its middle | desktop dark | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| range: thumb, from its edge to its middle | desktop light | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| range: thumb, from its edge to its middle | mobile light | 0.5px rgb(167, 167, 167) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| range: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| range: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| range: track, corners | all | full | full | full |
| range: track, size | desktop dark, desktop light | 320 × 4px | 320 × 4px | 320 × 4px |
| rtl: cursor | all | default | default | default |
| rtl: opacity | all | 1 | 1 | 1 |
| rtl: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| rtl: range, size | desktop dark, desktop light | 237 × 4px | 237 × 4px | 237 × 4px |
| rtl: thumb, from its edge to its middle | desktop dark, mobile dark | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) | 0.5px rgb(109, 109, 109) / 0.5px rgb(115, 115, 115) / 0.5px rgb(242, 242, 242) / 9px rgb(255, 255, 255) |
| rtl: thumb, from its edge to its middle | desktop light, mobile light | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) | 0.5px rgb(165, 165, 165) / 0.5px rgb(161, 161, 161) / 0.5px rgb(246, 246, 246) / 9px rgb(255, 255, 255) |
| rtl: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| rtl: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| rtl: track, corners | all | full | full | full |
| rtl: track, size | desktop dark, desktop light | 320 × 4px | 320 × 4px | 320 × 4px |
| vertical: cursor | all | default | default | default |
| vertical: opacity | all | 1 | 1 | 1 |
| vertical: range, color | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| vertical: range, size | all | 4 × 80px | 4 × 80px | 4 × 80px |
| vertical: track, color | desktop light, mobile light | rgb(245, 245, 245) | rgb(245, 245, 245) | rgb(245, 245, 245) |
| vertical: track, color | desktop dark, mobile dark | rgb(38, 38, 38) | rgb(38, 38, 38) | rgb(38, 38, 38) |
| vertical: track, corners | all | full | full | full |
| vertical: track, size | all | 4 × 160px | 4 × 160px | 4 × 160px |
