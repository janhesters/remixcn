# message: capture summary

Captured 2026-12-03T16:56:33.129Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture message`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/message, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4472/docs/components/message/, 033636f5, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | MessageDemo |  |
| Avatar | #avatar | MessageWithAvatar |  |
| Group | #group | MessageGroupExample |  |
| Header and Footer | #header-and-footer | MessageHeaderFooter |  |
| Actions | #actions | MessageActions |  |
| Attachment | #attachment | MessageAttachment |  |
| Default | None | MessageDefault |  |
| Group chat | None | MessageGroupChat |  |
| Status | None | MessageStatus |  |
| Untrusted | None | MessageUntrusted |  |
| Right to left | None | MessageRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | yes | yes | yes | yes |
| Lead preview | mobile | yes | yes | yes | yes |
| Avatar | desktop | yes | yes | yes | yes |
| Avatar | mobile | yes | yes | yes | yes |
| Group | desktop | yes | yes | yes | yes |
| Group | mobile | yes | yes | yes | yes |
| Header and Footer | desktop | yes | yes | yes | yes |
| Header and Footer | mobile | yes | yes | yes | yes |
| Actions | desktop | no | no | yes | yes |
| Actions | mobile | no | no | yes | yes |
| Attachment | desktop | no | yes | yes | yes |
| Attachment | mobile | no | yes | yes | yes |
| Default | desktop | n/a | n/a | n/a | n/a |
| Default | mobile | n/a | n/a | n/a | n/a |
| Group chat | desktop | n/a | n/a | n/a | n/a |
| Group chat | mobile | n/a | n/a | n/a | n/a |
| Status | desktop | n/a | n/a | n/a | n/a |
| Status | mobile | n/a | n/a | n/a | n/a |
| Untrusted | desktop | n/a | n/a | n/a | n/a |
| Untrusted | mobile | n/a | n/a | n/a | n/a |
| Right to left | desktop | n/a | n/a | n/a | n/a |
| Right to left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 13, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 15, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Avatar | desktop-light | [rest](pairs/avatar-desktop-light-rest.webp) | light / light | 12, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Avatar | desktop-dark | [rest](pairs/avatar-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Avatar | mobile-light | [rest](pairs/avatar-mobile-light-rest.webp) | light / light | 15, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Avatar | mobile-dark | [rest](pairs/avatar-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Group | desktop-light | [rest](pairs/group-desktop-light-rest.webp) | light / light | 18, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Group | desktop-dark | [rest](pairs/group-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Group | mobile-light | [rest](pairs/group-mobile-light-rest.webp) | light / light | 21, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Group | mobile-dark | [rest](pairs/group-mobile-dark-rest.webp) | dark / dark | 16, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Header and Footer | desktop-light | [rest](pairs/header-and-footer-desktop-light-rest.webp) | light / light | 12, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Header and Footer | desktop-dark | [rest](pairs/header-and-footer-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Header and Footer | mobile-light | [rest](pairs/header-and-footer-mobile-light-rest.webp) | light / light | 15, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Header and Footer | mobile-dark | [rest](pairs/header-and-footer-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Actions | desktop-light | [rest](pairs/actions-desktop-light-rest.webp) | light / light | 10, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Actions | desktop-dark | [rest](pairs/actions-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Actions | mobile-light | [rest](pairs/actions-mobile-light-rest.webp) | light / light | 16, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Actions | mobile-dark | [rest](pairs/actions-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Attachment | desktop-light | [rest](pairs/attachment-desktop-light-rest.webp) | light / light | 9, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Attachment | desktop-dark | [rest](pairs/attachment-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Attachment | mobile-light | [rest](pairs/attachment-mobile-light-rest.webp) | light / light | 12, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Attachment | mobile-dark | [rest](pairs/attachment-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open | n/a: message has no trigger to open |
| Default | desktop-light | [rest](pairs/default-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Default | desktop-dark | [rest](pairs/default-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Default | mobile-light | [rest](pairs/default-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Default | mobile-dark | [rest](pairs/default-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Group chat | desktop-light | [rest](pairs/group-chat-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Group chat | desktop-dark | [rest](pairs/group-chat-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Group chat | mobile-light | [rest](pairs/group-chat-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Group chat | mobile-dark | [rest](pairs/group-chat-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Status | desktop-light | [rest](pairs/status-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Status | desktop-dark | [rest](pairs/status-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Status | mobile-light | [rest](pairs/status-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Status | mobile-dark | [rest](pairs/status-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Untrusted | desktop-light | [rest](pairs/untrusted-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Untrusted | desktop-dark | [rest](pairs/untrusted-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Untrusted | mobile-light | [rest](pairs/untrusted-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Untrusted | mobile-dark | [rest](pairs/untrusted-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Right to left | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Right to left | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Right to left | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |
| Right to left | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: message has no trigger to open | n/a | n/a: message has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header and Footer | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header and Footer | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header and Footer | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header and Footer | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Actions | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Attachment | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Attachment | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Attachment | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Attachment | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Default | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Default | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Default | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Default | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group chat | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group chat | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group chat | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group chat | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Status | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Status | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Status | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Status | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
