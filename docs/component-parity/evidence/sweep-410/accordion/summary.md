# accordion: capture summary

Captured 2026-12-06T07:23:23.216Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture accordion`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/accordion, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/accordion/, e41a89e9, last modified unknown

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
| Lead preview | desktop-light | rest, closed, open, focus | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | desktop-dark | rest, closed, open, focus | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-light | rest, closed, open, focus | light / light | 22, 22 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-dark | rest, closed, open, focus | dark / dark | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | desktop-light | rest, closed, open, focus | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | desktop-dark | rest, closed, open, focus | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | mobile-light | rest, closed, open, focus | light / light | 24, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | mobile-dark | rest, closed, open, focus | dark / dark | 19, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | desktop-light | rest, closed, open, focus | light / light | 20, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | desktop-dark | rest, closed, open, focus | dark / dark | 15, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | mobile-light | rest, closed, open, focus | light / light | 21, 21 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Multiple | mobile-dark | rest, closed, open, focus | dark / dark | 16, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | desktop-light | rest, closed, open, focus | light / light | 15, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | desktop-dark | rest, closed, open, focus | dark / dark | 11, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | mobile-light | rest, closed, open, focus | light / light | 18, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Disabled | mobile-dark | rest, closed, open, focus | dark / dark | 14, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | desktop-light | rest, closed, open, focus | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | desktop-dark | rest, closed, open, focus | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | mobile-light | rest, closed, open, focus | light / light | 24, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Borders | mobile-dark | rest, closed, open, focus | dark / dark | 19, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | desktop-light | rest, closed, open, focus | light / light | 17, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | desktop-dark | rest, closed, open, focus | dark / dark | 12, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | mobile-light | rest, closed, open, focus | light / light | 21, 21 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Card | mobile-dark | rest, closed, open, focus | dark / dark | 16, 16 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | desktop-light | rest, closed, open, focus | light / light | 20, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | desktop-dark | rest, closed, open, focus | dark / dark | 15, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | mobile-light | rest, closed, open, focus | light / light | 24, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | mobile-dark | rest, closed, open, focus | dark / dark | 19, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Rich content | desktop-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Rich content | desktop-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Rich content | mobile-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Rich content | mobile-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Controlled | desktop-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Controlled | desktop-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Controlled | mobile-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Controlled | mobile-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (true→true) | n/a | 0, 0, 0 (true→true) |
| Hidden until found | desktop-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Hidden until found | desktop-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Hidden until found | mobile-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Hidden until found | mobile-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |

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
