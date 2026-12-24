# Attachment's example icons beside shadcn's Nova, before and after #1606

Captured 2026-12-24T17:59:02.142Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/attachment-example?preset=b0, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2, and lucide-react 0.474.0. Before: a6e4b8789. After: e18cc4ac2.

An icon is named after the Lucide icon with exactly its shapes and attributes. A number after a card names its icons in order. A place is the middle of the icon, from the card’s corner.

## Changed, and the same as Nova now

| Icon and property | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| selected-file.pdf: 1, shape | all | clock | own drawing | clock |
| selected-file.pdf: 2, shape | all | x | own drawing | x |
| design-system.zip: 2, shape | all | x | own drawing | x |
| market-research.pdf: 1, shape | all | file-text | own drawing | file-text |
| market-research.pdf: 2, shape | all | x | own drawing | x |
| financial-model.xlsx: 1, shape | all | file-warning | own drawing | file-warning |
| financial-model.xlsx: 2, shape | all | refresh-cw | own drawing | refresh-cw |
| financial-model.xlsx: 3, shape | all | x | own drawing | x |
| uploaded-report.pdf: 2, shape | all | x | own drawing | x |
| Default attachment: 1, shape | all | file-text | own drawing | file-text |
| Small attachment: 1, shape | all | file-text | own drawing | file-text |
| Extra small attachment: 1, shape | all | file-text | own drawing | file-text |
| customers.csv: 1, shape | all | table | own drawing | table |
| customers.csv: 2, shape | all | x | own drawing | x |
| renderer.tsx: 1, shape | all | file-code | own drawing | file-code |
| renderer.tsx: 2, shape | all | x | own drawing | x |
| research-summary.pdf: 1, shape | all | file-search | own drawing | file-search |
| research-summary.pdf: 3, shape | all | x | own drawing | x |
| contract-review.pdf: 1, shape | all | file-text | own drawing | file-text |
| contract-review.pdf: 2, shape | all | download | own drawing | download |
| contract-review.pdf: 3, shape | all | x | own drawing | x |

## Still different from Nova

Nothing: every icon’s shape, size, place, stroke and color, its button or media, and its card read the same.

## Pixels that differ from Nova

| Column | Before | After |
| --- | --- | --- |
| rest desktop light | 5583 of 1379456 | 0 of 1379456 |
| forced desktop light | 6008 of 1379456 | 555 of 1379456 |
| rest desktop dark | 5529 of 1379456 | 0 of 1379456 |
| forced desktop dark | 6009 of 1379456 | 555 of 1379456 |
| rest mobile light | 5742 of 1293240 | 0 of 1293240 |
| forced mobile light | 6152 of 1293240 | 555 of 1293240 |
| rest mobile dark | 5637 of 1293240 | 0 of 1293240 |
| forced mobile dark | 6153 of 1293240 | 555 of 1293240 |

## Every icon the docs page’s examples show

| Example | Before | After |
| --- | --- | --- |
| AttachmentDemo | own drawing, own drawing, own drawing, loader-circle, own drawing, own drawing, own drawing | image, image, image, loader-circle, x, file-code, x |
| AttachmentFiles | own drawing, own drawing, own drawing, own drawing, own drawing, own drawing | file-text, x, table, x, file-code, x |
| AttachmentImagePicker | own drawing | image |
| AttachmentImages | own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing | image, x, x, image, x, x, image, x, x |
| AttachmentRtl | own drawing, own drawing, own drawing, own drawing | file-text, x, image, x |
| AttachmentScrollableGroup | own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing | file-text, x, image, x, table, x, file-code, x |
| AttachmentSizes | own drawing, own drawing, own drawing | file-text, file-text, file-text |
| AttachmentStates | own drawing, own drawing, loader-circle, own drawing, own drawing, own drawing, own drawing, own drawing, own drawing, check, own drawing | clock, x, loader-circle, x, file-text, x, file-warning, refresh-cw, x, check, x |
| AttachmentTriggers | own drawing, copy, own drawing, own drawing, own drawing, own drawing, own drawing | file-search, copy, x, x, file-text, download, x |
| AttachmentUntrusted | own drawing | file-warning |
| AttachmentUpload | own drawing, own drawing, own drawing | file-text, upload, x |

## Under the pointer and with keyboard focus

| Action | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Copy, focus | desktop dark, mobile dark | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) |
| Copy, focus | desktop light, mobile light | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) |
| Copy, hover | desktop dark | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none |
| Copy, hover | desktop light | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none |
| Download, focus | desktop dark, mobile dark | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) |
| Download, focus | desktop light, mobile light | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) |
| Download, hover | desktop dark | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none |
| Download, hover | desktop light | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none |
| Remove, focus | desktop dark, mobile dark | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) |
| Remove, focus | desktop light, mobile light | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) |
| Remove, hover | desktop dark | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none |
| Remove, hover | desktop light | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none |
| Retry, focus | desktop dark, mobile dark | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) | icon 12px, oklch(0.985 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.556 0 0) |
| Retry, focus | desktop light, mobile light | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline none | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) | icon 12px, oklch(0.145 0 0); fill rgba(0, 0, 0, 0); outline 2px oklch(0.708 0 0) |
| Retry, hover | desktop dark | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none | icon 12px, oklch(0.985 0 0); fill oklab(0.269 0 0 / 0.5); outline none |
| Retry, hover | desktop light | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none | icon 12px, oklch(0.145 0 0); fill oklch(0.97 0 0); outline none |

## Using the real examples

The 32 buttons and links on the examples’ cards have the same names, order and sizes before and after, at both sizes in both themes.

| Step | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Arrow keys in the group | all | not used | scroll it | scroll it |
| Close in the dialog | all | x, 16px × 16px, 2px, named Close | own drawing, 16px × 16px, 2px, named Close | x, 16px × 16px, 2px, named Close |
| Icons a screen reader hears | all | not used | 0 unnamed, 4 named Close, 56 hidden | 0 unnamed, 4 named Close, 56 hidden |
| Press an image, then Close | all | not used | opens workspace.png, focus back on Open workspace.png | opens workspace.png, focus back on Open workspace.png |
| Press Copy link | all | not used | the dialog stays closed | the dialog stays closed |
| Press Remove contract-review.txt, then Enter | all | not used | focus on Restore attachment, then on Remove contract-review.txt | focus on Restore attachment, then on Remove contract-review.txt |
| Press Remove workspace.png | all | not used | 3 left, focus on Remove customers.csv | 3 left, focus on Remove customers.csv |
| Press Upload, then Enter | all | not used | focus on Cancel upload of quarterly-report.pdf, then on Retry upload of quarterly-report.pdf | focus on Cancel upload of quarterly-report.pdf, then on Retry upload of quarterly-report.pdf |
| Spinner, motion no-preference | all | not used | turns | turns |
| Spinner, motion reduce | all | not used | stands still | stands still |
| Then Enter | all | not used | 2 left, focus on Remove renderer.tsx | 2 left, focus on Remove renderer.tsx |

## In forced colors, what differs from Nova after the change

Every other icon has the same shape, color and stroke as on shadcn’s page.

| Icon | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| contract-review.pdf: 2 | desktop light, mobile light | download, rgb(0, 0, 0), 2px, round, round | own drawing, rgb(0, 0, 159), 2px, round, round | download, rgb(0, 0, 159), 2px, round, round |
| contract-review.pdf: 2 | desktop dark, mobile dark | download, rgb(255, 255, 255), 2px, round, round | own drawing, rgb(255, 255, 0), 2px, round, round | download, rgb(255, 255, 0), 2px, round, round |
