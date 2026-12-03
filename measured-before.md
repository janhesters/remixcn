# Measured before

- dialog: chromium 156.0.8078.4, RemixCN at https://remixcn.com/, phase before, 2026-12-03T02:43:52.527Z to 2026-12-03T02:48:57.761Z
- drawer: chromium 156.0.8078.4, RemixCN at https://remixcn.com/, phase before, 2026-12-03T02:43:54.069Z to 2026-12-03T02:50:25.197Z
- sheet,sidebar: chromium 156.0.8078.4, RemixCN at https://remixcn.com/, phase before, 2026-12-03T02:43:55.575Z to 2026-12-03T02:55:54.191Z
- sidebar: chromium 156.0.8078.4, RemixCN at https://remixcn.com/, phase before, 2026-12-03T03:02:30.351Z to 2026-12-03T03:10:38.275Z

## dialog — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Dialog | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| desktop light | remixcn | Edit customer | 416,230 448×340 | input Acme Labs | closed; focus button[dialog-trigger] Edit customer |  |
| desktop dark | shadcn | Open Dialog | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| desktop dark | remixcn | Edit customer | 416,230 448×340 | input Acme Labs | closed; focus button[dialog-trigger] Edit customer |  |
| mobile light | shadcn | Open Dialog | 16,250 358×345 | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| mobile light | remixcn | Edit customer | 16,230 358×384 | input Acme Labs | closed; focus button[dialog-trigger] Edit customer |  |
| mobile dark | shadcn | Open Dialog |  | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| mobile dark | remixcn | Edit customer |  | input Acme Labs | closed; focus button[dialog-trigger] Edit customer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @peduarte | input billing@acme.example |
| 2 | button[button] Cancel | button[dialog-close] Cancel |
| 3 | button[button] Save changes | button[button] Save changes |
| 4 | button[dialog-close] Close | button[dialog-close] Close |
| 5 | span  | input Acme Labs |
| 6 | — | input billing@acme.example |
| 7 | a[button] Home | button[dialog-close] Cancel |
| 8 | a[button] Docs | button[button] Save changes |
| 9 | input[input] Pedro Duarte | button[dialog-close] Close |
| 10 | input[input] @peduarte | input Acme Labs |
| 11 | button[button] Cancel | input billing@acme.example |
| 12 | button[button] Save changes | button[dialog-close] Cancel |
| 13 | button[dialog-close] Close | button[button] Save changes |
| 14 | span  | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c43-title","aria-describedby":"c43-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 10px |
| padding | 16px | 24px |
| gap | 16px | 24px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 448px |
| maxWidth | 384px | 448px |
| height | 305px | 340px |
| fontSize | 14px | 14px |

## dialog — custom close button

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Share | 416,306 448×189 | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| desktop light | remixcn | Share invoice | 416,268 448×264 | input https://billing.example/i/INV-0042 | closed; focus button[dialog-trigger] Share invoice |  |
| desktop dark | shadcn | Share | 416,306 448×189 | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| desktop dark | remixcn | Share invoice | 416,268 448×264 | input https://billing.example/i/INV-0042 | closed; focus button[dialog-trigger] Share invoice |  |
| mobile light | shadcn | Share | 16,328 358×189 | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| mobile light | remixcn | Share invoice | 16,290 358×264 | input https://billing.example/i/INV-0042 | closed; focus button[dialog-trigger] Share invoice |  |
| mobile dark | shadcn | Share |  | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| mobile dark | remixcn | Share invoice |  | input https://billing.example/i/INV-0042 | closed; focus button[dialog-trigger] Share invoice |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Close | button[button] Copy link |
| 2 | button[dialog-close] Close | button[dialog-close] Close |
| 3 | span  | button[dialog-close] Close |
| 4 | input[input] https://ui.shadcn.com/docs/installation | input https://billing.example/i/INV-0042 |
| 5 | button[button] Close | button[button] Copy link |
| 6 | button[dialog-close] Close | button[dialog-close] Close |
| 7 | span  | button[dialog-close] Close |
| 8 | — | input https://billing.example/i/INV-0042 |
| 9 | a[button] Home | button[button] Copy link |
| 10 | a[button] Docs | button[dialog-close] Close |
| 11 | a[button] Components | button[dialog-close] Close |
| 12 | a[button] Blocks | input https://billing.example/i/INV-0042 |
| 13 | a[button] Charts | button[button] Copy link |
| 14 | input[input] https://ui.shadcn.com/docs/installation | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c57-title","aria-describedby":"c57-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 10px |
| padding | 16px | 24px |
| gap | 16px | 24px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 448px | 448px |
| maxWidth | 448px | 448px |
| height | 189px | 264px |
| fontSize | 14px | 14px |

## dialog — no close button

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | No Close Button | 448,352 384×96 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| desktop light | remixcn | No close button | 416,314 448×172 | button[dialog-close] Close | closed; focus button[dialog-trigger] No close button |  |
| desktop dark | shadcn | No Close Button | 448,352 384×96 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| desktop dark | remixcn | No close button | 416,314 448×172 | button[dialog-close] Close | closed; focus button[dialog-trigger] No close button |  |
| mobile light | shadcn | No Close Button | 16,374 358×96 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| mobile light | remixcn | No close button | 16,336 358×172 | button[dialog-close] Close | closed; focus button[dialog-trigger] No close button |  |
| mobile dark | shadcn | No Close Button |  | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| mobile dark | remixcn | No close button |  | button[dialog-close] Close | closed; focus button[dialog-trigger] No close button |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 2 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 3 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 4 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 5 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 6 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 7 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 8 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 9 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 10 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 11 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 12 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 13 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |
| 14 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c73-title","aria-describedby":"c73-description","data-open":"","open":""} |
| radius | 14px | 10px |
| padding | 16px | 24px |
| gap | 16px | 24px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 448px |
| maxWidth | 384px | 448px |
| height | 96px | 172px |
| fontSize | 14px | 14px |

## dialog — sticky footer

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Sticky Footer | 448,112 384×577 | button[button] Close | closed; focus button[button] Sticky Footer |  |
| desktop light | remixcn | Terms with footer | 416,112 448×576 | div[role=region] Terms | closed; focus button[dialog-trigger] Terms with footer |  |
| desktop dark | shadcn | Sticky Footer | 448,112 384×577 | button[button] Close | closed; focus button[button] Sticky Footer |  |
| desktop dark | remixcn | Terms with footer | 416,112 448×576 | div[role=region] Terms | closed; focus button[dialog-trigger] Terms with footer |  |
| mobile light | shadcn | Sticky Footer | 16,123 358×599 | button[button] Close | closed; focus button[button] Sticky Footer |  |
| mobile light | remixcn | Terms with footer | 16,123 358×598 | div[role=region] Terms | closed; focus button[dialog-trigger] Terms with footer |  |
| mobile dark | shadcn | Sticky Footer |  | button[button] Close | closed; focus button[button] Sticky Footer |  |
| mobile dark | remixcn | Terms with footer |  | div[role=region] Terms | closed; focus button[dialog-trigger] Terms with footer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[dialog-close] Close | button[dialog-close] Close |
| 2 | span  | button[dialog-close] Close |
| 3 | — | div[role=region] Terms |
| 4 | a[button] Home | button[dialog-close] Close |
| 5 | button[dialog-close] Close | button[dialog-close] Close |
| 6 | span  | div[role=region] Terms |
| 7 | — | button[dialog-close] Close |
| 8 | a[button] Home | button[dialog-close] Close |
| 9 | a[button] Docs | div[role=region] Terms |
| 10 | a[button] Components | button[dialog-close] Close |
| 11 | a[button] Blocks | button[dialog-close] Close |
| 12 | a[button] Charts | div[role=region] Terms |
| 13 | a[button] Directory | button[dialog-close] Close |
| 14 | a[button] Typeset | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c82-title","aria-describedby":"c82-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 10px |
| padding | 16px | 24px |
| gap | 16px | 24px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 448px |
| maxWidth | 384px | 448px |
| height | 577px | 576px |
| fontSize | 14px | 14px |

## dialog — scrollable content

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Scrollable Content | 448,154 384×492 | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| desktop light | remixcn | Payment terms | 416,142 448×516 | div[role=region] Terms | closed; focus button[dialog-trigger] Payment terms |  |
| desktop dark | shadcn | Scrollable Content | 448,154 384×492 | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| desktop dark | remixcn | Payment terms | 416,142 448×516 | div[role=region] Terms | closed; focus button[dialog-trigger] Payment terms |  |
| mobile light | shadcn | Scrollable Content | 16,165 358×514 | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| mobile light | remixcn | Payment terms | 16,153 358×538 | div[role=region] Terms | closed; focus button[dialog-trigger] Payment terms |  |
| mobile dark | shadcn | Scrollable Content |  | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| mobile dark | remixcn | Payment terms |  | div[role=region] Terms | closed; focus button[dialog-trigger] Payment terms |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[dialog-close] Close | button[dialog-close] Close |
| 2 | span  | div[role=region] Terms |
| 3 | — | button[dialog-close] Close |
| 4 | a[button] Home | div[role=region] Terms |
| 5 | a[button] Docs | button[dialog-close] Close |
| 6 | button[dialog-close] Close | div[role=region] Terms |
| 7 | span  | button[dialog-close] Close |
| 8 | — | div[role=region] Terms |
| 9 | a[button] Home | button[dialog-close] Close |
| 10 | a[button] Docs | div[role=region] Terms |
| 11 | a[button] Components | button[dialog-close] Close |
| 12 | button[dialog-close] Close | div[role=region] Terms |
| 13 | span  | button[dialog-close] Close |
| 14 | — | div[role=region] Terms |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c95-title","aria-describedby":"c95-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 10px |
| padding | 16px | 24px |
| gap | 16px | 24px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 448px |
| maxWidth | 384px | 448px |
| height | 492px | 516px |
| fontSize | 14px | 14px |

## dialog — rtl

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | فتح الحوار | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| desktop light | remixcn | no counterpart | | | | |
| desktop dark | shadcn | فتح الحوار | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| desktop dark | remixcn | no counterpart | | | | |
| mobile light | shadcn | فتح الحوار | 16,250 358×345 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| mobile light | remixcn | no counterpart | | | | |
| mobile dark | shadcn | فتح الحوار |  | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| mobile dark | remixcn | no counterpart | | | | |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @peduarte | — |
| 2 | button[dialog-close] إلغاء | — |
| 3 | button[button] حفظ التغييرات | — |
| 4 | button[dialog-close] Close | — |
| 5 | span  | — |
| 6 | — | — |
| 7 | a[button] Home | — |
| 8 | a[button] Docs | — |
| 9 | a[button] Components | — |
| 10 | a[button] Blocks | — |
| 11 | a[button] Charts | — |
| 12 | a[button] Directory | — |
| 13 | a[button] Typeset | — |
| 14 | a[button] Create | — |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","dir":"rtl","data-lang":"ar","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | — |
| radius | 14px | — |
| padding | 16px | — |
| gap | 16px | — |
| background | rgb(255 255 255) | — |
| border | none | — |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | — |
| width | 384px | — |
| maxWidth | 384px | — |
| height | 305px | — |
| fontSize | 14px | — |

## dialog — with choices (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Reminder schedule | 416,260 448×280 | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Reminder schedule | 416,260 448×280 | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Reminder schedule | 16,250 358×344 | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Reminder schedule |  | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | button[dialog-close] Cancel |
| 2 | — | button[dialog-close] Save |
| 3 | — | button[dialog-close] Close |
| 4 | — | input biweekly |
| 5 | — | button[dialog-close] Cancel |
| 6 | — | button[dialog-close] Save |
| 7 | — | button[dialog-close] Close |
| 8 | — | input biweekly |
| 9 | — | button[dialog-close] Cancel |
| 10 | — | button[dialog-close] Save |
| 11 | — | button[dialog-close] Close |
| 12 | — | input biweekly |
| 13 | — | button[dialog-close] Cancel |
| 14 | — | button[dialog-close] Save |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"dialog-content","aria-labelledby":"c106-title","aria-describedby":"c106-description","data-close-button":"","data-open":"","open":""} |
| radius | — | 10px |
| padding | — | 24px |
| gap | — | 24px |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | — | none |
| width | — | 448px |
| maxWidth | — | 448px |
| height | — | 280px |
| fontSize | — | 14px |

## dialog — non modal (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Keyboard shortcuts | 416,354 448×92 | button[dialog-close] Close | closed; focus a registry/ui/dialog.tsx |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Keyboard shortcuts | 416,354 448×92 | button[dialog-close] Close | closed; focus button[dialog-trigger] Keyboard shortcuts |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Keyboard shortcuts | 16,366 358×112 | button[dialog-close] Close | closed; focus button[dialog-trigger] Keyboard shortcuts |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Keyboard shortcuts |  | button[dialog-close] Close | closed; focus button[dialog-trigger] Keyboard shortcuts |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | button[dialog-trigger] Keyboard shortcuts |
| 2 | — | summary /** * A dialog that isn't modal: the pag |
| 3 | — | button[dialog-trigger] Open from the list |
| 4 | — | button[dialog-trigger] Open from the toolbar |
| 5 | — | summary /** * A dialog its owner controls, with  |
| 6 | — | a registry/ui/dialog.tsx |
| 7 | — | div[role=region][table-container] Dialog props |
| 8 | — | div[role=region][table-container] DialogPopup props |
| 9 | — | div[role=region][table-container] DialogContent props |
| 10 | — | div[role=region][table-container] DialogFooter props |
| 11 | — | div[role=region][table-container] Dialog functions and values |
| 12 | — | div[role=region][table-container] Dialog types |
| 13 | — | div[role=region][table-container] Dialog keys |
| 14 | — | a registry/ui/dialog.tsx |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"dialog-content","aria-labelledby":"c120-title","aria-describedby":"c120-description","data-close-button":"","data-open":"","open":""} |
| radius | — | 10px |
| padding | — | 24px |
| gap | — | 24px |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | — | none |
| width | — | 448px |
| maxWidth | — | 448px |
| height | — | 92px |
| fontSize | — | 14px |

## dialog — controlled (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Open from the list | 416,324 448×152 | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Open from the list | 416,324 448×152 | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Open from the list | 16,346 358×152 | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Open from the list |  | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | button[dialog-close] Close |
| 2 | — | button[dialog-close] Close |
| 3 | — | button[dialog-close] Close |
| 4 | — | button[dialog-close] Close |
| 5 | — | button[dialog-close] Close |
| 6 | — | button[dialog-close] Close |
| 7 | — | button[dialog-close] Close |
| 8 | — | button[dialog-close] Close |
| 9 | — | button[dialog-close] Close |
| 10 | — | button[dialog-close] Close |
| 11 | — | button[dialog-close] Close |
| 12 | — | button[dialog-close] Close |
| 13 | — | button[dialog-close] Close |
| 14 | — | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"dialog-content","aria-labelledby":"c131-title","aria-describedby":"c131-description","data-close-button":"","data-open":"","open":""} |
| radius | — | 10px |
| padding | — | 24px |
| gap | — | 24px |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | — | none |
| width | — | 448px |
| maxWidth | — | 448px |
| height | — | 152px |
| fontSize | — | 14px |

## drawer — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop light | remixcn | Pay invoice | 0,289 1280×511 | dialog[drawer-popup] Pay INV-0042CHF 1,250.00 to Acme Labs, d | closed; focus button[drawer-trigger] Pay invoice |  |
| desktop dark | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | remixcn | Pay invoice | 0,289 1280×511 | dialog[drawer-popup] Pay INV-0042CHF 1,250.00 to Acme Labs, d | closed; focus button[drawer-trigger] Pay invoice |  |
| mobile light | shadcn | Open Drawer | 8,211 374×625 | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | remixcn | Pay invoice | 0,337 390×507 | dialog[drawer-popup] Pay INV-0042CHF 1,250.00 to Acme Labs, d | closed; focus button[drawer-trigger] Pay invoice |  |
| mobile dark | shadcn | Open Drawer |  | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | remixcn | Pay invoice |  | dialog[drawer-popup] Pay INV-0042CHF 1,250.00 to Acme Labs, d | closed; focus button[drawer-trigger] Pay invoice |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | span[role=radio][radio-group-item]  | button[button] Pay now |
| 2 | button[button] Confirm Delivery Time | button[drawer-close] Cancel |
| 3 | button[drawer-close] Cancel | button[button] Pay now |
| 4 | span  | button[drawer-close] Cancel |
| 5 | — | button[button] Pay now |
| 6 | a[button] Home | button[drawer-close] Cancel |
| 7 | a[button] Docs | button[button] Pay now |
| 8 | a[button] Components | button[drawer-close] Cancel |
| 9 | button[button] Confirm Delivery Time | button[button] Pay now |
| 10 | button[drawer-close] Cancel | button[drawer-close] Cancel |
| 11 | span  | button[button] Pay now |
| 12 | — | button[drawer-close] Cancel |
| 13 | a[button] Home | button[button] Pay now |
| 14 | a[button] Docs | button[drawer-close] Cancel |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"right","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c1685-title","aria-describedby":"c1685-description","data-swipe-direction":"down","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 10px 10px 0px 0px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | top 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 1280px |
| maxWidth | none | none |
| height | 784px | 511px |
| fontSize | 14px | 14px |

## drawer — position

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Left Drawer | 8,8 384×784 | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| desktop light | remixcn | Up | 0,0 1280×511 | dialog[drawer-popup] Payment goalSet how much you want to col | closed; focus button[drawer-trigger] Up |  |
| desktop dark | shadcn | Open Left Drawer | 8,8 384×784 | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| desktop dark | remixcn | Up | 0,0 1280×511 | dialog[drawer-popup] Payment goalSet how much you want to col | closed; focus button[drawer-trigger] Up |  |
| mobile light | shadcn | Open Left Drawer | 8,8 293×828 | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| mobile light | remixcn | Up | 0,0 390×507 | dialog[drawer-popup] Payment goalSet how much you want to col | closed; focus button[drawer-trigger] Up |  |
| mobile dark | shadcn | Open Left Drawer |  | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| mobile dark | remixcn | Up |  | dialog[drawer-popup] Payment goalSet how much you want to col | closed; focus button[drawer-trigger] Up |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Close | button[button] Save goal |
| 2 | span  | button[drawer-close] Cancel |
| 3 | — | button[button] Save goal |
| 4 | a[button] Home | button[drawer-close] Cancel |
| 5 | a[button] Docs | button[button] Save goal |
| 6 | a[button] Components | button[drawer-close] Cancel |
| 7 | a[button] Blocks | button[button] Save goal |
| 8 | a[button] Charts | button[drawer-close] Cancel |
| 9 | a[button] Directory | button[button] Save goal |
| 10 | a[button] Typeset | button[drawer-close] Cancel |
| 11 | button[button] Close | button[button] Save goal |
| 12 | span  | button[drawer-close] Cancel |
| 13 | — | button[button] Save goal |
| 14 | a[button] Home | button[drawer-close] Cancel |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"left","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c441-title","aria-describedby":"c441-description","data-swipe-direction":"up","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 0px 0px 10px 10px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | bottom 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 1280px |
| maxWidth | none | none |
| height | 784px | 511px |
| fontSize | 14px | 14px |

## drawer — swipe handle

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Drawer | 8,312 1264×480 | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop light | remixcn | Up | 0,0 1280×479 | dialog[drawer-popup] DrawerDrag it by its handle, or swipe it | closed; focus button[drawer-trigger] Up |  |
| desktop dark | shadcn | Open Drawer | 8,312 1264×480 | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | remixcn | Up | 0,0 1280×479 | dialog[drawer-popup] DrawerDrag it by its handle, or swipe it | closed; focus button[drawer-trigger] Up |  |
| mobile light | shadcn | Open Drawer | 8,360 374×476 | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | remixcn | Up | 0,0 390×475 | dialog[drawer-popup] DrawerDrag it by its handle, or swipe it | closed; focus button[drawer-trigger] Up |  |
| mobile dark | shadcn | Open Drawer |  | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | remixcn | Up |  | dialog[drawer-popup] DrawerDrag it by its handle, or swipe it | closed; focus button[drawer-trigger] Up |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[drawer-close] Close | button[drawer-close] Close |
| 2 | span  | button[drawer-close] Close |
| 3 | — | button[drawer-close] Close |
| 4 | a[button] Home | button[drawer-close] Close |
| 5 | a[button] Docs | button[drawer-close] Close |
| 6 | a[button] Components | button[drawer-close] Close |
| 7 | a[button] Blocks | button[drawer-close] Close |
| 8 | a[button] Charts | button[drawer-close] Close |
| 9 | a[button] Directory | button[drawer-close] Close |
| 10 | button[drawer-close] Close | button[drawer-close] Close |
| 11 | span  | button[drawer-close] Close |
| 12 | — | button[drawer-close] Close |
| 13 | a[button] Home | button[drawer-close] Close |
| 14 | a[button] Docs | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"down","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"y","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c153-title","aria-describedby":"c153-description","data-swipe-direction":"up","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 0px 0px 10px 10px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | bottom 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 1264px | 1280px |
| maxWidth | none | none |
| height | 480px | 479px |
| fontSize | 14px | 14px |

## drawer — nested

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop light | remixcn | Up | 0,0 1280×523 | dialog[drawer-popup] Invoice INV-0042Open the payments made t | closed; focus button[drawer-trigger] Up |  |
| desktop dark | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | remixcn | Up | 0,0 1280×523 | dialog[drawer-popup] Invoice INV-0042Open the payments made t | closed; focus button[drawer-trigger] Up |  |
| mobile light | shadcn | Open Drawer | 8,449 374×387 | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | remixcn | Up | 0,0 390×519 | dialog[drawer-popup] Invoice INV-0042Open the payments made t | closed; focus button[drawer-trigger] Up |  |
| mobile dark | shadcn | Open Drawer |  | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | remixcn | Up |  | dialog[drawer-popup] Invoice INV-0042Open the payments made t | closed; focus button[drawer-trigger] Up |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[drawer-trigger] Open Nested Drawer | button[drawer-trigger] Open payment |
| 2 | button[drawer-close] Close | button[drawer-close] Close |
| 3 | span  | button[drawer-trigger] Open payment |
| 4 | — | button[drawer-close] Close |
| 5 | a[button] Home | button[drawer-trigger] Open payment |
| 6 | button[drawer-trigger] Open Nested Drawer | button[drawer-close] Close |
| 7 | button[drawer-close] Close | button[drawer-trigger] Open payment |
| 8 | span  | button[drawer-close] Close |
| 9 | — | button[drawer-trigger] Open payment |
| 10 | a[button] Home | button[drawer-close] Close |
| 11 | a[button] Docs | button[drawer-trigger] Open payment |
| 12 | a[button] Components | button[drawer-close] Close |
| 13 | a[button] Blocks | button[drawer-trigger] Open payment |
| 14 | a[button] Charts | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"right","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c317-title","aria-describedby":"c317-description","data-swipe-direction":"up","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 0px 0px 10px 10px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | bottom 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 1280px |
| maxWidth | none | none |
| height | 784px | 523px |
| fontSize | 14px | 14px |

## drawer — non modal

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Non Modal | 888,8 384×784 | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus pre Copy- npm install vaul + npm install @ba |  |
| desktop light | remixcn | Not modal | 896,0 384×800 | dialog[drawer-popup] Reminder scheduleThe page stays usable b | closed; focus div[role=region][table-container] DrawerSnapPointButton props |  |
| desktop dark | shadcn | Non Modal | 888,8 384×784 | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus button[button] Non Modal |  |
| desktop dark | remixcn | Not modal | 896,0 384×800 | dialog[drawer-popup] Reminder scheduleThe page stays usable b | closed; focus button[drawer-trigger] Not modal |  |
| mobile light | shadcn | Non Modal | 90,8 293×828 | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus button[button] Non Modal |  |
| mobile light | remixcn | Not modal | 98,0 293×844 | dialog[drawer-popup] Reminder scheduleThe page stays usable b | closed; focus button[drawer-trigger] Not modal |  |
| mobile dark | shadcn | Non Modal |  | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus button[button] Non Modal |  |
| mobile dark | remixcn | Not modal |  | dialog[drawer-popup] Reminder scheduleThe page stays usable b | closed; focus button[drawer-trigger] Not modal |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Close | button[drawer-close] Close |
| 2 | pre import { Button } from "@/components/ui/ | summary /** A drawer beside the page: the page s |
| 3 | button[button] View Code | button[drawer-trigger] Open invoices |
| 4 | a Snap Points# | summary /** * Snap points: the drawer opens at a |
| 5 | button[drawer-trigger] Open Snap Drawer | button[drawer-trigger] Edit customer |
| 6 | pre "use client" import { Button } from "@/c | summary /** A form in a drawer. The drawer stays |
| 7 | button[button] View Code | button[drawer-trigger] Open controlled drawer |
| 8 | a Responsive# | summary /** * A drawer whose owner keeps its ope |
| 9 | button[dialog-trigger] Edit Profile | button[dialog-trigger] Edit contact |
| 10 | pre "use client" import * as React from "rea | summary /** * A Dialog on a wide screen and a Dr |
| 11 | button[button] View Code | a registry/ui/drawer.tsx |
| 12 | a Migrating from Vaul# | div[role=region][table-container] Drawer props |
| 13 | a Base UI | div[role=region][table-container] DrawerPortal props |
| 14 | pre Copy- npm install vaul + npm install @ba | div[role=region][table-container] DrawerSnapPointButton props |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"right","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c500-title","aria-describedby":"c500-description","data-swipe-direction":"right","data-swipe-axis":"x","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 10px 0px 0px 10px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | left 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 384px |
| maxWidth | none | none |
| height | 784px | 800px |
| fontSize | 14px | 14px |

## drawer — snap points

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Snap Drawer | 8,296 1264×704 | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| desktop light | remixcn | Open invoices | 0,480 1280×704 | dialog[drawer-popup] Open invoicesDrag the drawer between a p | closed; focus button[drawer-trigger] Open invoices |  |
| desktop dark | shadcn | Open Snap Drawer | 8,296 1264×704 | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| desktop dark | remixcn | Open invoices | 0,480 1280×704 | dialog[drawer-popup] Open invoicesDrag the drawer between a p | closed; focus button[drawer-trigger] Open invoices |  |
| mobile light | shadcn | Open Snap Drawer | 8,340 374×748 | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| mobile light | remixcn | Open invoices | 0,524 390×748 | dialog[drawer-popup] Open invoicesDrag the drawer between a p | closed; focus button[drawer-trigger] Open invoices |  |
| mobile dark | shadcn | Open Snap Drawer |  | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| mobile dark | remixcn | Open invoices |  | dialog[drawer-popup] Open invoicesDrag the drawer between a p | closed; focus button[drawer-trigger] Open invoices |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[drawer-close] Close | button[drawer-snap-point-button] Peek |
| 2 | span  | button[drawer-snap-point-button] Full height |
| 3 | span  | a INV-0043 |
| 4 | — | a INV-0044 |
| 5 | a[button] Home | a INV-0045 |
| 6 | a[button] Docs | a INV-0046 |
| 7 | a[button] Components | a INV-0047 |
| 8 | a[button] Blocks | a INV-0048 |
| 9 | a[button] Charts | a INV-0049 |
| 10 | button[drawer-close] Close | a INV-0050 |
| 11 | span  | a INV-0051 |
| 12 | — | a INV-0052 |
| 13 | a[button] Home | a INV-0053 |
| 14 | a[button] Docs | a INV-0054 |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"down","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"y","data-snap-points":"","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c514-title","aria-describedby":"c514-description","data-swipe-direction":"down","data-swipe-axis":"y","data-snap-points":"","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 10px 10px 0px 0px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | top 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 1264px | 1280px |
| maxWidth | none | none |
| height | 704px | 704px |
| fontSize | 14px | 14px |

## drawer — responsive

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Edit Profile | 428,235 425×330 | input[input] shadcn@example.com | closed; focus button[dialog-trigger] Edit Profile |  |
| desktop light | remixcn | Edit contact | 416,240 448×320 | input billing@acme.example | closed; focus button[dialog-trigger] Edit contact |  |
| desktop dark | shadcn | Edit Profile | 428,235 425×330 | input[input] shadcn@example.com | closed; focus button[dialog-trigger] Edit Profile |  |
| desktop dark | remixcn | Edit contact | 416,240 448×320 | input billing@acme.example | closed; focus button[dialog-trigger] Edit contact |  |
| mobile light | shadcn | Edit Profile | 8,524 374×312 | div[role=dialog][drawer-popup] Edit profileMake changes to your profile | closed; focus button[drawer-trigger] Edit Profile |  |
| mobile light | remixcn | Edit contact | 0,513 390×331 | dialog[drawer-popup] Edit contactChange who gets the invoices | closed; focus button[drawer-trigger] Edit contact |  |
| mobile dark | shadcn | Edit Profile |  | div[role=dialog][drawer-popup] Edit profileMake changes to your profile | closed; focus button[drawer-trigger] Edit Profile |  |
| mobile dark | remixcn | Edit contact |  | dialog[drawer-popup] Edit contactChange who gets the invoices | closed; focus button[drawer-trigger] Edit contact |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @shadcn | input Mira Keller |
| 2 | button[button] Save changes | button[dialog-close] Cancel |
| 3 | button[dialog-close] Close | button[button] Save changes |
| 4 | span  | button[dialog-close] Close |
| 5 | — | input billing@acme.example |
| 6 | input[input] shadcn@example.com | input Mira Keller |
| 7 | input[input] @shadcn | button[dialog-close] Cancel |
| 8 | button[button] Save changes | button[button] Save changes |
| 9 | button[dialog-close] Close | button[dialog-close] Close |
| 10 | span  | input billing@acme.example |
| 11 | — | input Mira Keller |
| 12 | input[input] shadcn@example.com | button[dialog-close] Cancel |
| 13 | input[input] @shadcn | button[button] Save changes |
| 14 | button[button] Save changes | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c567-title","aria-describedby":"c567-description","data-close-button":"","data-open":"","open":""} |
| radius | 24px | 10px |
| padding | 24px | 24px |
| gap | 24px | 24px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 425px | 448px |
| maxWidth | 425px | 448px |
| height | 330px | 320px |
| fontSize | 14px | 14px |

## drawer — scrollable content (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Up | 0,0 1280×704 | dialog[drawer-popup] Invoice historyEverything that happened  | closed; focus button[drawer-trigger] Up |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Up | 0,0 1280×704 | dialog[drawer-popup] Invoice historyEverything that happened  | closed; focus button[drawer-trigger] Up |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Up | 0,0 390×748 | dialog[drawer-popup] Invoice historyEverything that happened  | closed; focus button[drawer-trigger] Up |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Up |  | dialog[drawer-popup] Invoice historyEverything that happened  | closed; focus button[drawer-trigger] Up |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | div[role=region] History |
| 2 | — | button[drawer-close] Close |
| 3 | — | div[role=region] History |
| 4 | — | button[drawer-close] Close |
| 5 | — | div[role=region] History |
| 6 | — | button[drawer-close] Close |
| 7 | — | div[role=region] History |
| 8 | — | button[drawer-close] Close |
| 9 | — | div[role=region] History |
| 10 | — | button[drawer-close] Close |
| 11 | — | div[role=region] History |
| 12 | — | button[drawer-close] Close |
| 13 | — | div[role=region] History |
| 14 | — | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c92-title","aria-describedby":"c92-description","data-swipe-direction":"up","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 0px 0px 10px 10px |
| padding | — | 0px |
| gap | — | normal |
| background | — | rgb(255 255 255) |
| border | — | bottom 1px solid rgb(229 229 229) |
| shadow | — | none |
| width | — | 1280px |
| maxWidth | — | none |
| height | — | 704px |
| fontSize | — | 14px |

## drawer — custom size (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Down | 0,544 1280×256 | dialog[drawer-popup] Down drawerA drawer with a custom height | closed; focus button[drawer-trigger] Down |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Down | 0,544 1280×256 | dialog[drawer-popup] Down drawerA drawer with a custom height | closed; focus button[drawer-trigger] Down |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Down | 0,588 390×256 | dialog[drawer-popup] Down drawerA drawer with a custom height | closed; focus button[drawer-trigger] Down |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Down |  | dialog[drawer-popup] Down drawerA drawer with a custom height | closed; focus button[drawer-trigger] Down |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | div[role=region] Notes |
| 2 | — | button[drawer-close] Close |
| 3 | — | div[role=region] Notes |
| 4 | — | button[drawer-close] Close |
| 5 | — | div[role=region] Notes |
| 6 | — | button[drawer-close] Close |
| 7 | — | div[role=region] Notes |
| 8 | — | button[drawer-close] Close |
| 9 | — | div[role=region] Notes |
| 10 | — | button[drawer-close] Close |
| 11 | — | div[role=region] Notes |
| 12 | — | button[drawer-close] Close |
| 13 | — | div[role=region] Notes |
| 14 | — | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c265-title","aria-describedby":"c265-description","data-swipe-direction":"down","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 10px 10px 0px 0px |
| padding | — | 0px |
| gap | — | normal |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(229 229 229) |
| shadow | — | none |
| width | — | 1280px |
| maxWidth | — | none |
| height | — | 256px |
| fontSize | — | 14px |

## drawer — with form (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Edit customer | 0,465 1280×335 | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Edit customer | 0,465 1280×335 | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Edit customer | 0,493 390×351 | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Edit customer |  | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | input Acme Labs |
| 2 | — | input billing@acme.example |
| 3 | — | button[button] Save changes |
| 4 | — | button[drawer-close] Cancel |
| 5 | — | input Acme Labs |
| 6 | — | input billing@acme.example |
| 7 | — | button[button] Save changes |
| 8 | — | button[drawer-close] Cancel |
| 9 | — | input Acme Labs |
| 10 | — | input billing@acme.example |
| 11 | — | button[button] Save changes |
| 12 | — | button[drawer-close] Cancel |
| 13 | — | input Acme Labs |
| 14 | — | input billing@acme.example |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c526-title","aria-describedby":"c526-description","data-swipe-direction":"down","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 10px 10px 0px 0px |
| padding | — | 0px |
| gap | — | normal |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(229 229 229) |
| shadow | — | none |
| width | — | 1280px |
| maxWidth | — | none |
| height | — | 335px |
| fontSize | — | 14px |

## drawer — controlled (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Open controlled drawer | 0,480 1280×704 | dialog[drawer-popup] Invoice INV-0042CHF 1,250.00, due on 30  | closed; focus button[drawer-trigger] Open controlled drawer |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Open controlled drawer | 0,480 1280×704 | dialog[drawer-popup] Invoice INV-0042CHF 1,250.00, due on 30  | closed; focus button[drawer-trigger] Open controlled drawer |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Open controlled drawer | 0,524 390×748 | dialog[drawer-popup] Invoice INV-0042CHF 1,250.00, due on 30  | closed; focus button[drawer-trigger] Open controlled drawer |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Open controlled drawer |  | dialog[drawer-popup] Invoice INV-0042CHF 1,250.00, due on 30  | closed; focus button[drawer-trigger] Open controlled drawer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | button[drawer-snap-point-button] Peek |
| 2 | — | button[drawer-snap-point-button] Full height |
| 3 | — | div[role=region] History |
| 4 | — | button[drawer-close] Close |
| 5 | — | button[drawer-snap-point-button] Peek |
| 6 | — | button[drawer-snap-point-button] Full height |
| 7 | — | div[role=region] History |
| 8 | — | button[drawer-close] Close |
| 9 | — | button[drawer-snap-point-button] Peek |
| 10 | — | button[drawer-snap-point-button] Full height |
| 11 | — | div[role=region] History |
| 12 | — | button[drawer-close] Close |
| 13 | — | button[drawer-snap-point-button] Peek |
| 14 | — | button[drawer-snap-point-button] Full height |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c539-title","aria-describedby":"c539-description","data-swipe-direction":"down","data-swipe-axis":"y","data-snap-points":"","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 10px 10px 0px 0px |
| padding | — | 0px |
| gap | — | normal |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(229 229 229) |
| shadow | — | none |
| width | — | 1280px |
| maxWidth | — | none |
| height | — | 704px |
| fontSize | — | 14px |

## sheet — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open | 896,0 384×800 | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| desktop light | remixcn | Edit customer | 896,0 384×800 | input Acme Labs | closed; focus button[sheet-trigger] Edit customer |  |
| desktop dark | shadcn | Open | 896,0 384×800 | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| desktop dark | remixcn | Edit customer | 896,0 384×800 | input Acme Labs | closed; focus button[sheet-trigger] Edit customer |  |
| mobile light | shadcn | Open | 98,0 293×844 | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| mobile light | remixcn | Edit customer | 98,0 293×844 | input Acme Labs | closed; focus button[sheet-trigger] Edit customer |  |
| mobile dark | shadcn | Open |  | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| mobile dark | remixcn | Edit customer |  | input Acme Labs | closed; focus button[sheet-trigger] Edit customer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @peduarte | input billing@acme.example |
| 2 | button[button] Save changes | button[button] Save changes |
| 3 | button[button] Close | button[sheet-close] Close |
| 4 | button[sheet-close] Close | button[sheet-close] Close |
| 5 | span  | input Acme Labs |
| 6 | — | input billing@acme.example |
| 7 | a[button] Home | button[button] Save changes |
| 8 | a[button] Docs | button[sheet-close] Close |
| 9 | input[input] @peduarte | button[sheet-close] Close |
| 10 | button[button] Save changes | input Acme Labs |
| 11 | button[button] Close | input billing@acme.example |
| 12 | button[sheet-close] Close | button[button] Save changes |
| 13 | span  | button[sheet-close] Close |
| 14 | — | button[sheet-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"right","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c897-title","aria-describedby":"c897-description","data-side":"right","data-close-button":"","data-open":"","open":""} |
| radius | 0px | 0px |
| padding | 0px | 0px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | left 1px solid rgb(229 229 229) | left 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 800px | 800px |
| fontSize | 14px | 14px |

## sheet — side

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | top | 0,0 1280×400 | button[button] Save changes | closed; focus button[button] top |  |
| desktop light | remixcn | Top | 0,0 1280×400 | div[role=region] History | closed; focus button[sheet-trigger] Top |  |
| desktop dark | shadcn | top | 0,0 1280×400 | button[button] Save changes | closed; focus button[button] top |  |
| desktop dark | remixcn | Top | 0,0 1280×400 | div[role=region] History | closed; focus button[sheet-trigger] Top |  |
| mobile light | shadcn | top | 0,0 390×422 | button[button] Save changes | closed; focus button[button] top |  |
| mobile light | remixcn | Top | 0,0 390×422 | div[role=region] History | closed; focus button[sheet-trigger] Top |  |
| mobile dark | shadcn | top |  | button[button] Save changes | closed; focus button[button] top |  |
| mobile dark | remixcn | Top |  | div[role=region] History | closed; focus button[sheet-trigger] Top |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Cancel | button[sheet-close] Close |
| 2 | button[sheet-close] Close | button[sheet-close] Close |
| 3 | span  | div[role=region] History |
| 4 | button[button] Cancel | button[sheet-close] Close |
| 5 | button[sheet-close] Close | button[sheet-close] Close |
| 6 | span  | div[role=region] History |
| 7 | — | button[sheet-close] Close |
| 8 | a[button] Home | button[sheet-close] Close |
| 9 | button[button] Save changes | div[role=region] History |
| 10 | button[button] Cancel | button[sheet-close] Close |
| 11 | button[sheet-close] Close | button[sheet-close] Close |
| 12 | span  | div[role=region] History |
| 13 | — | button[sheet-close] Close |
| 14 | a[button] Home | button[sheet-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"top","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c232-title","aria-describedby":"c232-description","data-side":"top","data-close-button":"","data-open":"","open":""} |
| radius | 0px | 0px |
| padding | 0px | 0px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | bottom 1px solid rgb(229 229 229) | bottom 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| width | 1280px | 1280px |
| maxWidth | none | 100% |
| height | 400px | 400px |
| fontSize | 14px | 14px |

## sheet — no close button

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Sheet | 896,0 384×800 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| desktop light | remixcn | No close button | 896,0 384×800 | button[sheet-close] Done | closed; focus button[sheet-trigger] No close button |  |
| desktop dark | shadcn | Open Sheet | 896,0 384×800 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| desktop dark | remixcn | No close button | 896,0 384×800 | button[sheet-close] Done | closed; focus button[sheet-trigger] No close button |  |
| mobile light | shadcn | Open Sheet | 98,0 293×844 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| mobile light | remixcn | No close button | 98,0 293×844 | button[sheet-close] Done | closed; focus button[sheet-trigger] No close button |  |
| mobile dark | shadcn | Open Sheet |  | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| mobile dark | remixcn | No close button |  | button[sheet-close] Done | closed; focus button[sheet-trigger] No close button |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 2 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 3 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 4 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 5 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 6 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 7 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 8 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 9 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 10 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 11 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 12 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 13 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |
| 14 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | button[sheet-close] Done |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"right","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c333-title","aria-describedby":"c333-description","data-side":"right","data-open":"","open":""} |
| radius | 0px | 0px |
| padding | 0px | 0px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | left 1px solid rgb(229 229 229) | left 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 800px | 800px |
| fontSize | 14px | 14px |

## sheet — rtl

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | فتح | 0,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| desktop light | remixcn | no counterpart | | | | |
| desktop dark | shadcn | فتح | 0,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| desktop dark | remixcn | no counterpart | | | | |
| mobile light | shadcn | فتح | 0,0 293×844 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| mobile light | remixcn | no counterpart | | | | |
| mobile dark | shadcn | فتح |  | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| mobile dark | remixcn | no counterpart | | | | |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] peduarte | — |
| 2 | button[button] حفظ التغييرات | — |
| 3 | button[sheet-close] إغلاق | — |
| 4 | button[sheet-close] Close | — |
| 5 | span  | — |
| 6 | — | — |
| 7 | input[input] Pedro Duarte | — |
| 8 | input[input] peduarte | — |
| 9 | button[button] حفظ التغييرات | — |
| 10 | button[sheet-close] إغلاق | — |
| 11 | button[sheet-close] Close | — |
| 12 | span  | — |
| 13 | — | — |
| 14 | input[input] Pedro Duarte | — |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"left","dir":"rtl","data-lang":"ar","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | — |
| radius | 0px | — |
| padding | 0px | — |
| gap | 16px | — |
| background | rgb(255 255 255) | — |
| border | left 1px solid rgb(229 229 229) | — |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | — |
| width | 384px | — |
| maxWidth | 384px | — |
| height | 800px | — |
| fontSize | 14px | — |

## sheet — long content (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Long content | 896,0 384×800 | button[sheet-close] Close | closed; focus button[sheet-trigger] Long content |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Long content | 896,0 384×800 | button[sheet-close] Close | closed; focus button[sheet-trigger] Long content |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Long content | 98,0 293×844 | button[sheet-close] Close | closed; focus button[sheet-trigger] Long content |  |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Long content |  | button[sheet-close] Close | closed; focus button[sheet-trigger] Long content |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | — | button[sheet-close] Close |
| 2 | — | button[sheet-close] Close |
| 3 | — | button[sheet-close] Close |
| 4 | — | button[sheet-close] Close |
| 5 | — | button[sheet-close] Close |
| 6 | — | button[sheet-close] Close |
| 7 | — | button[sheet-close] Close |
| 8 | — | button[sheet-close] Close |
| 9 | — | button[sheet-close] Close |
| 10 | — | button[sheet-close] Close |
| 11 | — | button[sheet-close] Close |
| 12 | — | button[sheet-close] Close |
| 13 | — | button[sheet-close] Close |
| 14 | — | button[sheet-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | — | dialog {"data-slot":"sheet-content","aria-labelledby":"c345-title","aria-describedby":"c345-description","data-side":"right","data-close-button":"","data-open":"","open":""} |
| radius | — | 0px |
| padding | — | 0px |
| gap | — | 16px |
| background | — | rgb(255 255 255) |
| border | — | left 1px solid rgb(229 229 229) |
| shadow | — | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| width | — | 384px |
| maxWidth | — | 384px |
| height | — | 800px |
| fontSize | — | 14px |

## sidebar — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn |  |  | — |  | collapsed icon |
| desktop light | remixcn |  |  | — |  | collapsed offcanvas |
| desktop dark | shadcn |  |  | — |  | collapsed icon |
| desktop dark | remixcn |  |  | — |  | collapsed offcanvas |
| mobile light | shadcn | not captured: TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 4996.557000000001ms exceeded. | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | not captured: TimeoutError: locator.scrollIntoViewIfNeeded: Timeout 4996.623999999982ms exceeded. | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — icons (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn |  |  | — |  | collapsed icon |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn |  |  | — |  | collapsed icon |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — floating right (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Toggle Sidebar |  | — |  | collapsed icon |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Toggle Sidebar |  | — |  | collapsed icon |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — inset layout (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Toggle Sidebar |  | — |  | collapsed offcanvas |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Toggle Sidebar |  | — |  | collapsed offcanvas |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — controlled (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn |  |  | — |  | collapsed offcanvas |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn |  |  | — |  | collapsed offcanvas |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — settings (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |

## sidebar — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn |  |  | — |  | collapsed icon |
| desktop light | remixcn |  |  | — |  | collapsed offcanvas |
| desktop dark | shadcn |  |  | — |  | collapsed icon |
| desktop dark | remixcn |  |  | — |  | collapsed offcanvas |
| mobile light | shadcn | Toggle Sidebar |  | — |  |   |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | Toggle Sidebar |  | — |  |   |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — icons (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn |  |  | — |  | collapsed icon |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn |  |  | — |  | collapsed icon |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — floating right (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Toggle Sidebar |  | — |  | collapsed icon |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Toggle Sidebar |  | — |  | collapsed icon |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — inset layout (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Toggle Sidebar |  | — |  | collapsed offcanvas |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Toggle Sidebar |  | — |  | collapsed offcanvas |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — controlled (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn |  |  | — |  | collapsed offcanvas |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn |  |  | — |  | collapsed offcanvas |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — settings (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |
| mobile dark | shadcn | no counterpart | | | | |
| mobile dark | remixcn | not captured: TimeoutError: locator.textContent: Timeout 30000ms exceeded. | | | | |

