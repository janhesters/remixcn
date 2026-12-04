# accordion: capture summary

Captured 2026-12-04T10:40:15.808Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture accordion`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/accordion, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4735/docs/components/accordion/, 59a07d23, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | AccordionDemo |  |
| Basic | #basic | AccordionBasic |  |
| Multiple | #multiple | AccordionMultiple |  |
| Disabled | #disabled | AccordionWithDisabled |  |
| Borders | #borders | AccordionWithBorders |  |
| Card | #card | AccordionCard |  |
| RTL | #rtl | AccordionRtl |  |
| Rich content | None | AccordionRichContent |  |
| Controlled | None | AccordionControlled |  |
| Hidden until found | None | AccordionHiddenUntilFound |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Basic | desktop | no | no | yes | yes |
| Basic | mobile | no | no | yes | yes |
| Multiple | desktop | no | no | yes | yes |
| Multiple | mobile | no | no | yes | yes |
| Disabled | desktop | no | no | no | yes |
| Disabled | mobile | no | no | no | yes |
| Borders | desktop | no | no | yes | yes |
| Borders | mobile | no | no | yes | yes |
| Card | desktop | no | no | yes | yes |
| Card | mobile | no | no | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Rich content | desktop | n/a | n/a | n/a | n/a |
| Rich content | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Hidden until found | desktop | n/a | n/a | n/a | n/a |
| Hidden until found | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp), [closed](pairs/lead-desktop-light-closed.webp), [open](pairs/lead-desktop-light-open.webp), [focus](pairs/lead-desktop-light-focus.webp) | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp), [closed](pairs/lead-desktop-dark-closed.webp), [open](pairs/lead-desktop-dark-open.webp), [focus](pairs/lead-desktop-dark-focus.webp) | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp), [closed](pairs/lead-mobile-light-closed.webp), [open](pairs/lead-mobile-light-open.webp), [focus](pairs/lead-mobile-light-focus.webp) | light / light | 22, 22 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp), [closed](pairs/lead-mobile-dark-closed.webp), [open](pairs/lead-mobile-dark-open.webp), [focus](pairs/lead-mobile-dark-focus.webp) | dark / dark | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp), [closed](pairs/basic-desktop-light-closed.webp), [open](pairs/basic-desktop-light-open.webp), [focus](pairs/basic-desktop-light-focus.webp) | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp), [closed](pairs/basic-desktop-dark-closed.webp), [open](pairs/basic-desktop-dark-open.webp), [focus](pairs/basic-desktop-dark-focus.webp) | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp), [closed](pairs/basic-mobile-light-closed.webp), [open](pairs/basic-mobile-light-open.webp), [focus](pairs/basic-mobile-light-focus.webp) | light / light | 24, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp), [closed](pairs/basic-mobile-dark-closed.webp), [open](pairs/basic-mobile-dark-open.webp), [focus](pairs/basic-mobile-dark-focus.webp) | dark / dark | 19, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | desktop-light | [rest](pairs/multiple-desktop-light-rest.webp), [closed](pairs/multiple-desktop-light-closed.webp), [open](pairs/multiple-desktop-light-open.webp), [focus](pairs/multiple-desktop-light-focus.webp) | light / light | 20, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | desktop-dark | [rest](pairs/multiple-desktop-dark-rest.webp), [closed](pairs/multiple-desktop-dark-closed.webp), [open](pairs/multiple-desktop-dark-open.webp), [focus](pairs/multiple-desktop-dark-focus.webp) | dark / dark | 15, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | mobile-light | [rest](pairs/multiple-mobile-light-rest.webp), [closed](pairs/multiple-mobile-light-closed.webp), [open](pairs/multiple-mobile-light-open.webp), [focus](pairs/multiple-mobile-light-focus.webp) | light / light | 21, 21 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | mobile-dark | [rest](pairs/multiple-mobile-dark-rest.webp), [closed](pairs/multiple-mobile-dark-closed.webp), [open](pairs/multiple-mobile-dark-open.webp), [focus](pairs/multiple-mobile-dark-focus.webp) | dark / dark | 16, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp), [closed](pairs/disabled-desktop-light-closed.webp), [open](pairs/disabled-desktop-light-open.webp), [focus](pairs/disabled-desktop-light-focus.webp) | light / light | 15, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp), [closed](pairs/disabled-desktop-dark-closed.webp), [open](pairs/disabled-desktop-dark-open.webp), [focus](pairs/disabled-desktop-dark-focus.webp) | dark / dark | 11, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp), [closed](pairs/disabled-mobile-light-closed.webp), [open](pairs/disabled-mobile-light-open.webp), [focus](pairs/disabled-mobile-light-focus.webp) | light / light | 18, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp), [closed](pairs/disabled-mobile-dark-closed.webp), [open](pairs/disabled-mobile-dark-open.webp), [focus](pairs/disabled-mobile-dark-focus.webp) | dark / dark | 14, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | desktop-light | [rest](pairs/borders-desktop-light-rest.webp), [closed](pairs/borders-desktop-light-closed.webp), [open](pairs/borders-desktop-light-open.webp), [focus](pairs/borders-desktop-light-focus.webp) | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | desktop-dark | [rest](pairs/borders-desktop-dark-rest.webp), [closed](pairs/borders-desktop-dark-closed.webp), [open](pairs/borders-desktop-dark-open.webp), [focus](pairs/borders-desktop-dark-focus.webp) | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | mobile-light | [rest](pairs/borders-mobile-light-rest.webp), [closed](pairs/borders-mobile-light-closed.webp), [open](pairs/borders-mobile-light-open.webp), [focus](pairs/borders-mobile-light-focus.webp) | light / light | 24, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | mobile-dark | [rest](pairs/borders-mobile-dark-rest.webp), [closed](pairs/borders-mobile-dark-closed.webp), [open](pairs/borders-mobile-dark-open.webp), [focus](pairs/borders-mobile-dark-focus.webp) | dark / dark | 19, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | desktop-light | [rest](pairs/card-desktop-light-rest.webp), [closed](pairs/card-desktop-light-closed.webp), [open](pairs/card-desktop-light-open.webp), [focus](pairs/card-desktop-light-focus.webp) | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | desktop-dark | [rest](pairs/card-desktop-dark-rest.webp), [closed](pairs/card-desktop-dark-closed.webp), [open](pairs/card-desktop-dark-open.webp), [focus](pairs/card-desktop-dark-focus.webp) | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | mobile-light | [rest](pairs/card-mobile-light-rest.webp), [closed](pairs/card-mobile-light-closed.webp), [open](pairs/card-mobile-light-open.webp), [focus](pairs/card-mobile-light-focus.webp) | light / light | 21, 21 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | mobile-dark | [rest](pairs/card-mobile-dark-rest.webp), [closed](pairs/card-mobile-dark-closed.webp), [open](pairs/card-mobile-dark-open.webp), [focus](pairs/card-mobile-dark-focus.webp) | dark / dark | 16, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp), [closed](pairs/rtl-desktop-light-closed.webp), [open](pairs/rtl-desktop-light-open.webp), [focus](pairs/rtl-desktop-light-focus.webp) | light / light | 20, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp), [closed](pairs/rtl-desktop-dark-closed.webp), [open](pairs/rtl-desktop-dark-open.webp), [focus](pairs/rtl-desktop-dark-focus.webp) | dark / dark | 15, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp), [closed](pairs/rtl-mobile-light-closed.webp), [open](pairs/rtl-mobile-light-open.webp), [focus](pairs/rtl-mobile-light-focus.webp) | light / light | 24, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp), [closed](pairs/rtl-mobile-dark-closed.webp), [open](pairs/rtl-mobile-dark-open.webp), [focus](pairs/rtl-mobile-dark-focus.webp) | dark / dark | 19, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Rich content | desktop-light | [rest](pairs/rich-content-desktop-light-rest.webp), [closed](pairs/rich-content-desktop-light-closed.webp), [open](pairs/rich-content-desktop-light-open.webp), [focus](pairs/rich-content-desktop-light-focus.webp) | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Rich content | desktop-dark | [rest](pairs/rich-content-desktop-dark-rest.webp), [closed](pairs/rich-content-desktop-dark-closed.webp), [open](pairs/rich-content-desktop-dark-open.webp), [focus](pairs/rich-content-desktop-dark-focus.webp) | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Rich content | mobile-light | [rest](pairs/rich-content-mobile-light-rest.webp), [closed](pairs/rich-content-mobile-light-closed.webp), [open](pairs/rich-content-mobile-light-open.webp), [focus](pairs/rich-content-mobile-light-focus.webp) | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Rich content | mobile-dark | [rest](pairs/rich-content-mobile-dark-rest.webp), [closed](pairs/rich-content-mobile-dark-closed.webp), [open](pairs/rich-content-mobile-dark-open.webp), [focus](pairs/rich-content-mobile-dark-focus.webp) | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp), [closed](pairs/controlled-desktop-light-closed.webp), [open](pairs/controlled-desktop-light-open.webp), [focus](pairs/controlled-desktop-light-focus.webp) | - / light | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp), [closed](pairs/controlled-desktop-dark-closed.webp), [open](pairs/controlled-desktop-dark-open.webp), [focus](pairs/controlled-desktop-dark-focus.webp) | - / dark | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp), [closed](pairs/controlled-mobile-light-closed.webp), [open](pairs/controlled-mobile-light-open.webp), [focus](pairs/controlled-mobile-light-focus.webp) | - / light | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp), [closed](pairs/controlled-mobile-dark-closed.webp), [open](pairs/controlled-mobile-dark-open.webp), [focus](pairs/controlled-mobile-dark-focus.webp) | - / dark | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Hidden until found | desktop-light | [rest](pairs/hidden-until-found-desktop-light-rest.webp), [closed](pairs/hidden-until-found-desktop-light-closed.webp), [open](pairs/hidden-until-found-desktop-light-open.webp), [focus](pairs/hidden-until-found-desktop-light-focus.webp) | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Hidden until found | desktop-dark | [rest](pairs/hidden-until-found-desktop-dark-rest.webp), [closed](pairs/hidden-until-found-desktop-dark-closed.webp), [open](pairs/hidden-until-found-desktop-dark-open.webp), [focus](pairs/hidden-until-found-desktop-dark-focus.webp) | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Hidden until found | mobile-light | [rest](pairs/hidden-until-found-mobile-light-rest.webp), [closed](pairs/hidden-until-found-mobile-light-closed.webp), [open](pairs/hidden-until-found-mobile-light-open.webp), [focus](pairs/hidden-until-found-mobile-light-focus.webp) | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Hidden until found | mobile-dark | [rest](pairs/hidden-until-found-mobile-dark-rest.webp), [closed](pairs/hidden-until-found-mobile-dark-closed.webp), [open](pairs/hidden-until-found-mobile-dark-open.webp), [focus](pairs/hidden-until-found-mobile-dark-focus.webp) | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | #1: button[accordion-trigger] "What are your shipping options?" / button[accordion-trigger] "What are your shipping options?" | 0 / 0 | 1 / 1 | 50px, region, linked / 50px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | desktop-dark | #1: button[accordion-trigger] "What are your shipping options?" / button[accordion-trigger] "What are your shipping options?" | 0 / 0 | 1 / 1 | 50px, region, linked / 50px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | mobile-light | #1: button[accordion-trigger] "What are your shipping options?" / button[accordion-trigger] "What are your shipping options?" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | mobile-dark | #1: button[accordion-trigger] "What are your shipping options?" / button[accordion-trigger] "What are your shipping options?" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | desktop-light | #1: button[accordion-trigger] "How do I reset my password?" / button[accordion-trigger] "How do I reset my password?" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | desktop-dark | #1: button[accordion-trigger] "How do I reset my password?" / button[accordion-trigger] "How do I reset my password?" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | mobile-light | #1: button[accordion-trigger] "How do I reset my password?" / button[accordion-trigger] "How do I reset my password?" | 0 / 0 | 1 / 1 | 110px, region, linked / 90px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | mobile-dark | #1: button[accordion-trigger] "How do I reset my password?" / button[accordion-trigger] "How do I reset my password?" | 0 / 0 | 1 / 1 | 110px, region, linked / 90px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Multiple | desktop-light | #1: button[accordion-trigger] "Notification Settings" / button[accordion-trigger] "Notification Settings" | 0 / 0 | 1 / 1 | 70px, region, linked / 50px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Multiple | desktop-dark | #1: button[accordion-trigger] "Notification Settings" / button[accordion-trigger] "Notification Settings" | 0 / 0 | 1 / 1 | 70px, region, linked / 50px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Multiple | mobile-light | #1: button[accordion-trigger] "Notification Settings" / button[accordion-trigger] "Notification Settings" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Multiple | mobile-dark | #1: button[accordion-trigger] "Notification Settings" / button[accordion-trigger] "Notification Settings" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Disabled | desktop-light | #1: button[accordion-trigger] "Can I access my account history?" / button[accordion-trigger] "Can I access my account history?" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Disabled | desktop-dark | #1: button[accordion-trigger] "Can I access my account history?" / button[accordion-trigger] "Can I access my account history?" | 0 / 0 | 1 / 1 | 70px, region, linked / 70px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Disabled | mobile-light | #1: button[accordion-trigger] "Can I access my account history?" / button[accordion-trigger] "Can I access my account history?" | 0 / 0 | 1 / 1 | 110px, region, linked / 90px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Disabled | mobile-dark | #1: button[accordion-trigger] "Can I access my account history?" / button[accordion-trigger] "Can I access my account history?" | 0 / 0 | 1 / 1 | 110px, region, linked / 90px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Borders | desktop-light | #1: button[accordion-trigger] "How does billing work?" / button[accordion-trigger] "How does billing work?" | 0 / 0 | 1 / 1 | 90px, region, linked / 90px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Borders | desktop-dark | #1: button[accordion-trigger] "How does billing work?" / button[accordion-trigger] "How does billing work?" | 0 / 0 | 1 / 1 | 90px, region, linked / 90px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Borders | mobile-light | #1: button[accordion-trigger] "How does billing work?" / button[accordion-trigger] "How does billing work?" | 0 / 0 | 1 / 1 | 150px, region, linked / 110px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Borders | mobile-dark | #1: button[accordion-trigger] "How does billing work?" / button[accordion-trigger] "How does billing work?" | 0 / 0 | 1 / 1 | 150px, region, linked / 110px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Card | desktop-light | #1: button[accordion-trigger] "What subscription plans do you offer?" / button[accordion-trigger] "What subscription plans do you offer?" | 0 / 0 | 1 / 1 | 110px, region, linked / 110px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Card | desktop-dark | #1: button[accordion-trigger] "What subscription plans do you offer?" / button[accordion-trigger] "What subscription plans do you offer?" | 0 / 0 | 1 / 1 | 110px, region, linked / 110px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Card | mobile-light | #1: button[accordion-trigger] "What subscription plans do you offer?" / button[accordion-trigger] "What subscription plans do you offer?" | 0 / 0 | 1 / 1 | 150px, region, linked / 130px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Card | mobile-dark | #1: button[accordion-trigger] "What subscription plans do you offer?" / button[accordion-trigger] "What subscription plans do you offer?" | 0 / 0 | 1 / 1 | 150px, region, linked / 130px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | desktop-light | #1: button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" / button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" | 0 / 0 | 1 / 1 | 70px, region, linked / 50px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | desktop-dark | #1: button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" / button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" | 0 / 0 | 1 / 1 | 70px, region, linked / 50px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | mobile-light | #1: button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" / button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" | 0 / 0 | 1 / 1 | 90px, region, linked / 70px, region, linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | mobile-dark | #1: button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" / button[accordion-trigger] "كيف يمكنني إعادة تعيين كلمة المرور؟" | 0 / 0 | 1 / 1 | 90px, region, linked / 70px, region, linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Rich content | desktop-light | #1: - / button[accordion-trigger] "Which plans are there?" | - / 0 | - / 1 | - / 150px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Rich content | desktop-dark | #1: - / button[accordion-trigger] "Which plans are there?" | - / 0 | - / 1 | - / 150px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Rich content | mobile-light | #1: - / button[accordion-trigger] "Which plans are there?" | - / 0 | - / 1 | - / 170px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Rich content | mobile-dark | #1: - / button[accordion-trigger] "Which plans are there?" | - / 0 | - / 1 | - / 170px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Controlled | desktop-light | #1: - / button[accordion-trigger] "When is an invoice due?" | - / 1 | - / 1 | - / 50px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Controlled | desktop-dark | #1: - / button[accordion-trigger] "When is an invoice due?" | - / 1 | - / 1 | - / 50px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Controlled | mobile-light | #1: - / button[accordion-trigger] "When is an invoice due?" | - / 1 | - / 1 | - / 50px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Controlled | mobile-dark | #1: - / button[accordion-trigger] "When is an invoice due?" | - / 1 | - / 1 | - / 50px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Hidden until found | desktop-light | #1: - / button[accordion-trigger] "How long does delivery take?" | - / 0 | - / 1 | - / 30px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Hidden until found | desktop-dark | #1: - / button[accordion-trigger] "How long does delivery take?" | - / 0 | - / 1 | - / 30px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Hidden until found | mobile-light | #1: - / button[accordion-trigger] "How long does delivery take?" | - / 0 | - / 1 | - / 30px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
| Hidden until found | mobile-dark | #1: - / button[accordion-trigger] "How long does delivery take?" | - / 0 | - / 1 | - / 30px, region, linked | - / outline rgb(115, 115, 115) solid 2px |
