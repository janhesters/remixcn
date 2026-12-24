# Batch #1606: Attachment's example icons beside Nova

[#1606](https://github.com/janhesters/remixcn/issues/1606) repairs `1528-example-icons`, which [#1528's comparison](../1528/README.md#for-the-shared-records) found, and Attachment's part of [row 22](../../prior-decisions.md#decisions): Attachment's examples drew icons of their own. Now they draw Lucide's, as shadcn's do.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`icons.ts`](icons.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/preview/base/attachment-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. `b0` is Nova, Neutral, Inter, Lucide and a 0.625rem radius. shadcn's docs page draws Rhea |
| Source | [`attachment-example.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/attachment-example.tsx) and the docs page's [`attachment-*.tsx`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base) at the pinned commit |
| Icons | The published `lucide-react` 0.474.0, the version shadcn pins |
| Before | A static build of `a6e4b8789`, main's commit this change starts from |
| After | A static build of `e18cc4ac2`, this change's code |

[`summary.md`](../../evidence/attachment/1606/summary.md) lists the values, and [`icons.json`](../../evidence/attachment/1606/icons.json) has every reading.

## The icons

The script calls an icon by a Lucide name only when all its shapes and their attributes equal that release's.

| Lucide icon | Where the examples show it | Name in the source before | Now from |
| --- | --- | --- | --- |
| `file-text` | Documents | `FileTextIcon` | The example file |
| `table` | CSV files | `SheetIcon` | The example file, as `TableIcon` |
| `file-code` | Code files | `FileCodeIcon` | The example file |
| `file-warning` | A failed upload, an unsafe name | `FileAlertIcon` | The example file, as `FileWarningIcon` |
| `file-search` | Trigger's preview card | `FileSearchIcon` | The example file |
| `refresh-cw` | Retry | `RetryIcon` | The example file, as `RefreshCwIcon` |
| `download` | Download | `DownloadIcon` | The example file |
| `image` | Behind each picture, and for a failed one | `ImageIcon` | The example file |
| `upload` | Upload | `UploadIcon` | The example file |
| `clock` | A file that waits | `ClockIcon` | `icons.tsx` |
| `x` | Remove, Cancel and Close | `XIcon` | `icons.tsx` |
| `check`, `copy`, `loader-circle` | Done, Copy link, the spinner | Lucide's already | `icons.tsx`, unchanged |

shadcn's Attachment examples show no `image` or `upload` icon, so those two compare with Lucide's release only.

## Results

The script copies the same 12 cards from each page into one column of the same width, font and words.

| Part | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Shapes of the 24 icons on the cards | Lucide's | 21 of RemixCN's own | Lucide's | **Fixed here** |
| Pixels that differ from shadcn's at rest | | 5,529 to 5,742 | 0 | **Fixed here** |
| Close in the Trigger example's dialog | `x`, 16px | RemixCN's own, 16px | `x`, 16px | **Fixed here** |
| Size, place, color and stroke of each icon | As in [`icons.json`](../../evidence/attachment/1606/icons.json) | The same | The same | Same |
| Size, padding, border, corners and fill around each icon | The same file | The same | The same | Same |
| Under the pointer: icon and fill of Retry, Remove, Copy and Download | The accent fill | The same | The same | Same |
| Keyboard focus on those four | A 3px ring | A 2px outline | The same as before | Keep: row 5, [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Forced colors: Download | The button's color | The link's color | The same as before | Keep: RemixCN's Download is a real link to the file, so the system colors it as one. It's all of the 555 pixels that differ there |

### What stayed as it was

Measured on RemixCN's docs page, before and after, at both sizes in both themes:

- **Names and targets.** The 32 buttons and links on the cards have the same names, order and sizes.
- **Screen readers.** No icon is unnamed. The 4 dialogs' Close icons carry their name, and the other 56 icons are hidden.
- **Remove.** A click or a tap takes a card out of the group, and focus moves to the next card's Remove, where Enter takes that one out. Trigger's Remove hands focus to Restore, and back.
- **Dialogs.** A press on an image opens it, and Close gives focus back to the card. Copy link opens nothing.
- **Keyboard scrolling.** The arrow keys scroll the focused group.
- **Upload.** Upload hands focus to Cancel, and Cancel to Retry.
- **Reduced motion.** The spinner turns, and stands still with reduced motion.
- **Pictures.** The invented pictures are the same.

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](../../evidence/attachment/1606/pairs/rest-desktop-light.webp) | [picture](../../evidence/attachment/1606/pairs/rest-desktop-dark.webp) | [picture](../../evidence/attachment/1606/pairs/rest-mobile-light.webp) | [picture](../../evidence/attachment/1606/pairs/rest-mobile-dark.webp) |
| Under the pointer, at 1280 only, and with keyboard focus | [picture](../../evidence/attachment/1606/pairs/states-desktop-light.webp) | [picture](../../evidence/attachment/1606/pairs/states-desktop-dark.webp) | [picture](../../evidence/attachment/1606/pairs/states-mobile-light.webp) | [picture](../../evidence/attachment/1606/pairs/states-mobile-dark.webp) |
| The preview dialog, with focus on Close | [picture](../../evidence/attachment/1606/pairs/dialog-desktop-light.webp) | [picture](../../evidence/attachment/1606/pairs/dialog-desktop-dark.webp) | [picture](../../evidence/attachment/1606/pairs/dialog-mobile-light.webp) | [picture](../../evidence/attachment/1606/pairs/dialog-mobile-dark.webp) |
| Forced colors | [picture](../../evidence/attachment/1606/pairs/forced-desktop-light.webp) | [picture](../../evidence/attachment/1606/pairs/forced-desktop-dark.webp) | [picture](../../evidence/attachment/1606/pairs/forced-mobile-light.webp) | [picture](../../evidence/attachment/1606/pairs/forced-mobile-dark.webp) |
| A canceled upload with focus on Retry, RemixCN only | [picture](../../evidence/attachment/1606/pairs/upload-canceled-desktop-light.webp) | [picture](../../evidence/attachment/1606/pairs/upload-canceled-desktop-dark.webp) | [picture](../../evidence/attachment/1606/pairs/upload-canceled-mobile-light.webp) | [picture](../../evidence/attachment/1606/pairs/upload-canceled-mobile-dark.webp) |

Every icon at 96px beside Lucide's release: [light](../../evidence/attachment/1606/pairs/icons-light.webp), [dark](../../evidence/attachment/1606/pairs/icons-dark.webp).

## Rerun it

Build each commit with `bun run build:site`, keep a copy of each site, and unpack `lucide-react` 0.474.0 from npm into a scratch folder:

```sh
PORT=<free port> node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=<another> node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1606/icons.ts --before http://localhost:<free port> --after http://localhost:<another> --lucide <lucide-react folder> --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

Check that both previews started: a port that's taken serves another build. The script takes about 40 seconds. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Component | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json` | `1528-example-icons`, which #1528's batch proposes to add as an open fix | attachment | Add it with #1606 as its owner, and settle it as fixed in `resolved/1606.json` | [Results](#results) | None |
| `prior-decisions.md`, `outstanding.json` | Row 22, Lucide's icons | attachment | Done for Attachment's examples | [The icons](#the-icons) | Other components' examples, with their owners |
| `rows/254.json` | Attachment's checklist row | attachment | Stays Pending. Add this evidence and pull request, and drop "the examples' icons" from its summary | [Results](#results) | [#1479](https://github.com/janhesters/remixcn/issues/1479), for the kept differences and row 23 |

`resolved/1606.json` doesn't exist yet: `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.

The gallery pictures in `docs/images/conversation/` still show the old icons. [#1598](https://github.com/janhesters/remixcn/pull/1598) rewrites the same files, so they're best captured once after both land.
