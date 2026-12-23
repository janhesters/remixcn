# The Select trigger's focus ring

Captured 2026-12-23T10:52:00.902Z in chromium 156.0.8078.4 and firefox 157.0, headless, by [`select.ts`](../../../batches/1494/select.ts). shadcn is deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, before is `36cbe1784` and after is `efdd7586b`. [`rings.json`](rings.json) has every reading.

Whether the trigger shows its focus ring after the steps, on the first example. The keys that start a row follow keyboard focus.

| Steps | Chromium, shadcn | Chromium, before | Chromium, after | Firefox, shadcn | Firefox, before | Firefox, after |
| --- | --- | --- | --- | --- | --- | --- |
| mouse down | none | ring | none | none | ring | none |
| click | none | ring | none | none | ring | none |
| click, choose | none | ring | none | none | ring | none |
| click, outside | none | ring | none | none | ring | none |
| click, Escape | ring | ring | ring | none | ring | ring |
| click, ArrowDown, Enter | ring | ring | ring | none | ring | ring |
| Enter | none | ring | none | none | ring | none |
| Enter, Escape | ring | ring | ring | ring | ring | ring |
| Enter, choose | ring | ring | ring | ring | ring | ring |
| click, Escape, Shift+Tab, Tab | ring | ring | ring | ring | ring | ring |
