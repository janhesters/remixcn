# toast: capture summary

Captured 2026-12-02T23:48:02.700Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture toast`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/toast, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/toast/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ToastBasic |  |
| Types | #types | ToastTypes |  |
| Promise | #promise | ToastPromise |  |
| With action | None | ToastWithAction |  |
| Persistent | None | ToastPersistent |  |
| Deduplicated | None | ToastDeduplicated |  |
| Close all | None | ToastCloseAll |  |
| Own provider | None | ToastOwnProvider |  |
| Right to left | None | ToastRightToLeft |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Types | desktop | no | no | no | yes |
| Types | mobile | no | no | no | yes |
| Promise | desktop | no | no | no | yes |
| Promise | mobile | no | no | no | yes |
| With action | desktop | n/a | n/a | n/a | n/a |
| With action | mobile | n/a | n/a | n/a | n/a |
| Persistent | desktop | n/a | n/a | n/a | n/a |
| Persistent | mobile | n/a | n/a | n/a | n/a |
| Deduplicated | desktop | n/a | n/a | n/a | n/a |
| Deduplicated | mobile | n/a | n/a | n/a | n/a |
| Close all | desktop | n/a | n/a | n/a | n/a |
| Close all | mobile | n/a | n/a | n/a | n/a |
| Own provider | desktop | n/a | n/a | n/a | n/a |
| Own provider | mobile | n/a | n/a | n/a | n/a |
| Right to left | desktop | n/a | n/a | n/a | n/a |
| Right to left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 8, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 8, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Types | desktop-light | [rest](pairs/types-desktop-light-rest.webp) | light / light | 8, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Types | desktop-dark | [rest](pairs/types-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Types | mobile-light | [rest](pairs/types-mobile-light-rest.webp) | light / light | 8, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Types | mobile-dark | [rest](pairs/types-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Promise | desktop-light | [rest](pairs/promise-desktop-light-rest.webp) | light / light | 8, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Promise | desktop-dark | [rest](pairs/promise-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Promise | mobile-light | [rest](pairs/promise-mobile-light-rest.webp) | light / light | 8, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| Promise | mobile-dark | [rest](pairs/promise-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open | n/a: toast has no trigger to open |
| With action | desktop-light | [rest](pairs/with-action-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| With action | desktop-dark | [rest](pairs/with-action-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| With action | mobile-light | [rest](pairs/with-action-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| With action | mobile-dark | [rest](pairs/with-action-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Persistent | desktop-light | [rest](pairs/persistent-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Persistent | desktop-dark | [rest](pairs/persistent-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Persistent | mobile-light | [rest](pairs/persistent-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Persistent | mobile-dark | [rest](pairs/persistent-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Deduplicated | desktop-light | [rest](pairs/deduplicated-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Deduplicated | desktop-dark | [rest](pairs/deduplicated-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Deduplicated | mobile-light | [rest](pairs/deduplicated-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Deduplicated | mobile-dark | [rest](pairs/deduplicated-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Close all | desktop-light | [rest](pairs/close-all-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Close all | desktop-dark | [rest](pairs/close-all-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Close all | mobile-light | [rest](pairs/close-all-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Close all | mobile-dark | [rest](pairs/close-all-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Own provider | desktop-light | [rest](pairs/own-provider-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Own provider | desktop-dark | [rest](pairs/own-provider-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Own provider | mobile-light | [rest](pairs/own-provider-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Own provider | mobile-dark | [rest](pairs/own-provider-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Right to left | desktop-light | [rest](pairs/right-to-left-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Right to left | desktop-dark | [rest](pairs/right-to-left-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Right to left | mobile-light | [rest](pairs/right-to-left-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |
| Right to left | mobile-dark | [rest](pairs/right-to-left-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: toast has no trigger to open | n/a | n/a: toast has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Types | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Types | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Types | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Types | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Promise | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Promise | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Promise | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Promise | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With action | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With action | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With action | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With action | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Persistent | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Persistent | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Persistent | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Persistent | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Deduplicated | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Deduplicated | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Deduplicated | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Deduplicated | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Close all | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Close all | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Close all | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Close all | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Own provider | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Own provider | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Own provider | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Own provider | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
