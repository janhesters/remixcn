# attachment: capture summary

Captured 2026-12-02T17:07:37.017Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture attachment`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/attachment, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: http://localhost:4641/docs/components/attachment/, 2e724a5, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | AttachmentDemo |  |
| Image | #image | AttachmentImages |  |
| States | #states | AttachmentStates |  |
| Sizes | #sizes | AttachmentSizes |  |
| Group | #group | AttachmentScrollableGroup |  |
| Trigger | #trigger | AttachmentTriggers |  |
| Files | None | AttachmentFiles |  |
| Content only | None | AttachmentContentOnly |  |
| Image picker | None | AttachmentImagePicker |  |
| Untrusted | None | AttachmentUntrusted |  |
| Composer | None | AttachmentComposer |  |
| Upload | None | AttachmentUpload |  |
| Right to left | None | AttachmentRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Image | desktop | no | no | yes | yes |
| Image | mobile | no | no | yes | yes |
| States | desktop | no | no | yes | yes |
| States | mobile | no | no | yes | yes |
| Sizes | desktop | no | no | yes | yes |
| Sizes | mobile | no | no | yes | yes |
| Group | desktop | no | no | yes | yes |
| Group | mobile | no | no | yes | yes |
| Trigger | desktop | no | no | no | yes |
| Trigger | mobile | no | no | no | yes |
| Files | desktop | n/a | n/a | n/a | n/a |
| Files | mobile | n/a | n/a | n/a | n/a |
| Content only | desktop | n/a | n/a | n/a | n/a |
| Content only | mobile | n/a | n/a | n/a | n/a |
| Image picker | desktop | n/a | n/a | n/a | n/a |
| Image picker | mobile | n/a | n/a | n/a | n/a |
| Untrusted | desktop | n/a | n/a | n/a | n/a |
| Untrusted | mobile | n/a | n/a | n/a | n/a |
| Composer | desktop | n/a | n/a | n/a | n/a |
| Composer | mobile | n/a | n/a | n/a | n/a |
| Upload | desktop | n/a | n/a | n/a | n/a |
| Upload | mobile | n/a | n/a | n/a | n/a |
| Right to left | desktop | n/a | n/a | n/a | n/a |
| Right to left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 24, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 22, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 25, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Image | desktop-light | [rest](pairs/image-desktop-light-rest.webp) | light / light | 28, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Image | desktop-dark | [rest](pairs/image-desktop-dark-rest.webp) | dark / dark | 26, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Image | mobile-light | [rest](pairs/image-mobile-light-rest.webp) | light / light | 29, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Image | mobile-dark | [rest](pairs/image-mobile-dark-rest.webp) | dark / dark | 27, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| States | desktop-light | [rest](pairs/states-desktop-light-rest.webp) | light / light | 17, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| States | desktop-dark | [rest](pairs/states-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| States | mobile-light | [rest](pairs/states-mobile-light-rest.webp) | light / light | 18, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| States | mobile-dark | [rest](pairs/states-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Sizes | desktop-light | [rest](pairs/sizes-desktop-light-rest.webp) | light / light | 13, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Sizes | desktop-dark | [rest](pairs/sizes-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Sizes | mobile-light | [rest](pairs/sizes-mobile-light-rest.webp) | light / light | 14, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Sizes | mobile-dark | [rest](pairs/sizes-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Group | desktop-light | [rest](pairs/group-desktop-light-rest.webp) | light / light | 22, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Group | desktop-dark | [rest](pairs/group-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Group | mobile-light | [rest](pairs/group-mobile-light-rest.webp) | light / light | 23, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Group | mobile-dark | [rest](pairs/group-mobile-dark-rest.webp) | dark / dark | 21, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Trigger | desktop-light | [rest](pairs/trigger-desktop-light-rest.webp) | light / light | 17, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Trigger | desktop-dark | [rest](pairs/trigger-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Trigger | mobile-light | [rest](pairs/trigger-mobile-light-rest.webp) | light / light | 18, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Trigger | mobile-dark | [rest](pairs/trigger-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open | n/a: attachment has no trigger to open |
| Files | desktop-light | [rest](pairs/files-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Files | desktop-dark | [rest](pairs/files-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Files | mobile-light | [rest](pairs/files-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Files | mobile-dark | [rest](pairs/files-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Content only | desktop-light | [rest](pairs/content-only-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Content only | desktop-dark | [rest](pairs/content-only-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Content only | mobile-light | [rest](pairs/content-only-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Content only | mobile-dark | [rest](pairs/content-only-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Image picker | desktop-light | [rest](pairs/image-picker-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Image picker | desktop-dark | [rest](pairs/image-picker-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Image picker | mobile-light | [rest](pairs/image-picker-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Image picker | mobile-dark | [rest](pairs/image-picker-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Untrusted | desktop-light | [rest](pairs/untrusted-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Untrusted | desktop-dark | [rest](pairs/untrusted-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Untrusted | mobile-light | [rest](pairs/untrusted-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Untrusted | mobile-dark | [rest](pairs/untrusted-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Composer | desktop-light | [rest](pairs/composer-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Composer | desktop-dark | [rest](pairs/composer-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Composer | mobile-light | [rest](pairs/composer-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Composer | mobile-dark | [rest](pairs/composer-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Upload | desktop-light | [rest](pairs/upload-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Upload | desktop-dark | [rest](pairs/upload-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Upload | mobile-light | [rest](pairs/upload-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Upload | mobile-dark | [rest](pairs/upload-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Right to left | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Right to left | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Right to left | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |
| Right to left | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: attachment has no trigger to open | n/a | n/a: attachment has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| States | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| States | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| States | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| States | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trigger | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trigger | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trigger | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Trigger | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Files | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Files | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Files | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Files | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Content only | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Content only | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Content only | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Content only | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Image picker | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Image picker | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Image picker | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Image picker | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Untrusted | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Composer | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Composer | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Composer | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Composer | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Upload | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Upload | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Upload | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Upload | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
