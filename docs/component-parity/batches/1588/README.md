# Batch #1588: Sidebar 11's current file beside Nova

[#1588](https://github.com/janhesters/remixcn/issues/1588) repairs [finding 4 of #1478's comparison](../1478/README.md#what-needs-a-repair): Sidebar 11's current file, `button.tsx`, had no fill. Now it has shadcn's, in both themes.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`sidebar-11.ts`](sidebar-11.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/preview/base/sidebar-11?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. `b0` is Nova, Neutral, Inter, Lucide and a 0.625rem radius. Without it, that page draws Rhea |
| Before | A static build of `991027fe7`, main's commit this change starts from. It reproduces the finding: no fill, weight 500 |
| After | A static build of `46adb52b0`, this change's code |

[`summary.md`](../../evidence/sidebar/1588/summary.md) lists the values, and [`sidebar-11.json`](../../evidence/sidebar/1588/sidebar-11.json) has every reading.

## Results

| `button.tsx` | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Fill, light | `oklch(0.97 0 0)` | None | `oklch(0.97 0 0)` | **Fixed here** |
| Fill, dark | `oklch(0.269 0 0)` | None | `oklch(0.269 0 0)` | **Fixed here** |
| Hovered, pressed, focused with the keyboard | The same fill | None | The same fill | **Fixed here** |
| After its folder, or the sidebar, closed and opened | The same fill | None | The same fill | **Fixed here** |
| With an app's own `--sidebar-accent` | The app's color | None | The app's color | **Fixed here** |
| Without a script | No page | None | The same fill | **Fixed here** |
| Weight and text color | 500, `rgb(23, 23, 23)`, in dark `rgb(250, 250, 250)` | The same | The same | Same |
| Size, place, radius, border | 141×32px, in the drawer 173×32px, at 60, 284, 8px, none | The same | The same | Same |
| Padding | 8px | 6px 8px | 6px 8px | Keep: the same height, from the shared row |
| `aria-current` | None | `true` | `true` | Keep: a screen reader hears which file is open |
| Keyboard focus | A 2px ring | A 2px outline, 2px away | The same as before | Keep: row 5 |
| Forced colors | A 2px outline, on every row | A 1px outline, on this file only | The same as before | Keep: it marks the current file |
| Reduced motion | Colors still change over 150ms | At once | At once | Keep |

- **The file below it**, `card.tsx`, and their folder have no fill at rest on either site. `card.tsx` gets the accent when it's hovered or pressed, as before.
- **Pressing.** A click, Enter or tap on a file leaves the address, the tree and the drawer as they are, and focus on the file, on both sites.
- **Tab** goes from `ui` to `button.tsx` and then `card.tsx`, on both sites.
- **Collapsed**, the row is outside the window, on both sites.
- **Nothing else changed.** Of the 652 elements that show over both windows and themes, only this row's background differs between the builds.

### Why it happened

shadcn's block asks for a clear fill with `data-[active=true]:bg-transparent`. Its Base row writes an empty `data-active`, so the class never applies and the fill shows. RemixCN's block had ported the class as a rule that did apply. Without that rule, `sidebar.menuButton()` fills the row from `--sidebar-accent`, so the API, the tokens and an app's overrides stay as they were.

### Seen, not changed

In these pictures, shadcn's chevrons point right beside open folders. RemixCN's turn down, which is [row 53's](../../prior-decisions.md#decisions) kept icon turn.

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | Light | Dark |
| --- | --- | --- |
| At rest, 1280×800 | [picture](../../evidence/sidebar/1588/pairs/desktop-light-at-rest.webp) | [picture](../../evidence/sidebar/1588/pairs/desktop-dark-at-rest.webp) |
| Drawer open, 390×844 | [picture](../../evidence/sidebar/1588/pairs/mobile-light-at-rest.webp) | [picture](../../evidence/sidebar/1588/pairs/mobile-dark-at-rest.webp) |
| `button.tsx` focused, 1280×800 | [picture](../../evidence/sidebar/1588/pairs/desktop-light-focused.webp) | [picture](../../evidence/sidebar/1588/pairs/desktop-dark-focused.webp) |
| `button.tsx` focused, 390×844 | [picture](../../evidence/sidebar/1588/pairs/mobile-light-focused.webp) | [picture](../../evidence/sidebar/1588/pairs/mobile-dark-focused.webp) |
| `card.tsx` hovered, 1280×800 | [picture](../../evidence/sidebar/1588/pairs/desktop-light-card-tsx-hovered.webp) | [picture](../../evidence/sidebar/1588/pairs/desktop-dark-card-tsx-hovered.webp) |
| Forced colors, 1280×800 | [picture](../../evidence/sidebar/1588/pairs/desktop-light-forced-colors.webp) | [picture](../../evidence/sidebar/1588/pairs/desktop-dark-forced-colors.webp) |
| Drawer closed, 390×844 | [picture](../../evidence/sidebar/1588/pairs/mobile-light-page.webp) | [picture](../../evidence/sidebar/1588/pairs/mobile-dark-page.webp) |
| Sidebar collapsed, 1280×800 | [picture](../../evidence/sidebar/1588/pairs/desktop-light-collapsed.webp) | Not taken |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4861 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4862 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1588/sidebar-11.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about a minute. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Part | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch | Finding 4 | Blocks | Fixed by this batch | [Results](#results) | None |
| `outstanding.json` | New: Sidebar 11's file | Blocks | Don't add it: it's fixed. Sidebar 02's chevron, beside it in #1478's proposal, stays [#1589](https://github.com/janhesters/remixcn/issues/1589)'s | [Results](#results) | None for Sidebar 11 |
| `sidebar.md` | "Sidebar 11's current file, `button.tsx`, has no highlight" | sidebar | Fixed by this batch | [Results](#results) | None |

`resolved/1588.json` doesn't exist: `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.
