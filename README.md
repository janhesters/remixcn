DB-Eric IX: Screenshots and comparison for #332, the version popover in the Sidebar's mobile sheet.

- **Before:** https://remixcn.com/docs/components/sidebar/ (main), 3 Dec 2026.
- **After:** a local Pages build (`bun run build:site`, `bun run preview:site`) of [`64a09855`](https://github.com/janhesters/remixcn/commit/64a09855d470756396e93524899e1f0c5952dc02).
- **shadcn reference:** https://ui.shadcn.com/view/base-nova/sidebar-demo, the frame on https://ui.shadcn.com/docs/components/base/sidebar. Its demo opens a team menu from the sheet's header, which PR #320 ports. RemixCN's lead example opens a version popover from the same place. Both are anchored popups inside the mobile sheet, so the state compares: the popup shows below its trigger, over the sheet.

Each run: open the docs page, press Enter on Toggle Sidebar (narrow only), press Enter on the version control, read the popup, press Tab, press Escape. `scripts/docs-version.mjs <base URL> <engine> <theme> <width>` reproduces it, with `playwright` 1.64.1.

| Width, theme | Before (live) | After (build) | shadcn |
| --- | --- | --- | --- |
| 390, light | Opens, stays hidden: [Chromium](before/chromium-390-light.png), [Firefox](before/firefox-390-light.png), [WebKit](before/webkit-390-light.png) | Shows 3 options: [Chromium](after/chromium-390-light.png), [Firefox](after/firefox-390-light.png), [WebKit](after/webkit-390-light.png) | [Team menu shows](shadcn/chromium-390-light.png) |
| 390, dark | Opens, stays hidden: [Chromium](before/chromium-390-dark.png) | Shows 3 options: [Chromium](after/chromium-390-dark.png), [Firefox](after/firefox-390-dark.png), [WebKit](after/webkit-390-dark.png) | [Team menu shows](shadcn/chromium-390-dark.png) |
| 1280, light | Shows: [Chromium](before/chromium-1280-light.png) | Unchanged: [Chromium](after/chromium-1280-light.png), [Firefox](after/firefox-1280-light.png), [WebKit](after/webkit-1280-light.png) | [Team menu shows](shadcn/chromium-1280-light.png) |
| 1280, dark | Shows: [Chromium](before/chromium-1280-dark.png) | Unchanged: [Chromium](after/chromium-1280-dark.png), [Firefox](after/firefox-1280-dark.png), [WebKit](after/webkit-1280-dark.png) | [Team menu shows](shadcn/chromium-1280-dark.png) |

What the runs read:

- **Before, 390px, every engine and theme tried:** the popover is open, carries `data-anchor-hidden` and `visibility: hidden`, so no option can be seen or reached.
- **After, 390px, Chromium, Firefox and WebKit, light and dark:** the popover shows without `data-anchor-hidden`, its 3 version links are visible, Tab moves into them, Escape closes it, focus returns to the version control, and the sheet stays open.
- **1280px:** the same before and after: the popover shows, Tab reaches its links, Escape returns focus.
- **shadcn, all four states:** the team menu shows below its trigger, and Escape returns focus to the trigger.
