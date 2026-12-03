# Dialog, Drawer, Sheet and Sidebar after #232 (round 3)

- dialog: chromium 156.0.8078.4, RemixCN at http://localhost:4561/, phase after, 2026-12-03T19:50:49.702Z to 2026-12-03T19:56:40.542Z
- drawer: chromium 156.0.8078.4, RemixCN at http://localhost:4561/, phase after, 2026-12-03T19:56:40.944Z to 2026-12-03T20:03:49.959Z
- sheet: chromium 156.0.8078.4, RemixCN at http://localhost:4561/, phase after, 2026-12-03T20:36:21.743Z to stopped in its Sidebar part, after all 20 Sheet captures; after-sidebar.json holds Sidebar
- sidebar: chromium 156.0.8078.4, RemixCN at http://localhost:4561/, phase after, 2026-12-03T20:51:52.754Z to 2026-12-03T21:00:18.986Z

## dialog — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Dialog | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| desktop light | remixcn | Open Dialog | 448,235 384×331 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] Open Dialog |  |
| desktop dark | shadcn | Open Dialog | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| desktop dark | remixcn | Open Dialog | 448,235 384×331 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] Open Dialog |  |
| mobile light | shadcn | Open Dialog | 16,250 358×345 | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| mobile light | remixcn | Open Dialog | 16,237 358×371 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] Open Dialog |  |
| mobile dark | shadcn | Open Dialog |  | input[input] Pedro Duarte | closed; focus button[button] Open Dialog |  |
| mobile dark | remixcn | Open Dialog |  | input[input] Pedro Duarte | closed; focus button[dialog-trigger] Open Dialog |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @peduarte | input[input] @peduarte |
| 2 | button[button] Cancel | button[dialog-close] Cancel |
| 3 | button[button] Save changes | button[button] Save changes |
| 4 | button[dialog-close] Close | button[dialog-close] Close |
| 5 | span  | input[input] Pedro Duarte |
| 6 | — | input[input] @peduarte |
| 7 | input[input] Pedro Duarte | button[dialog-close] Cancel |
| 8 | input[input] @peduarte | button[button] Save changes |
| 9 | button[button] Cancel | button[dialog-close] Close |
| 10 | button[button] Save changes | input[input] Pedro Duarte |
| 11 | button[dialog-close] Close | input[input] @peduarte |
| 12 | span  | button[dialog-close] Cancel |
| 13 | — | button[button] Save changes |
| 14 | input[input] Pedro Duarte | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c43-title","aria-describedby":"c43-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 14px |
| padding | 16px | 16px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 305px | 331px |
| fontSize | 14px | 14px |

## dialog — custom close button

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Share | 416,306 448×189 | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| desktop light | remixcn | Share | 416,303 448×195 | input[input] https://remixcn.com/docs/installation/ | closed; focus button[dialog-trigger] Share |  |
| desktop dark | shadcn | Share | 416,306 448×189 | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| desktop dark | remixcn | Share | 416,303 448×195 | input[input] https://remixcn.com/docs/installation/ | closed; focus button[dialog-trigger] Share |  |
| mobile light | shadcn | Share | 16,328 358×189 | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| mobile light | remixcn | Share | 16,315 358×215 | input[input] https://remixcn.com/docs/installation/ | closed; focus button[dialog-trigger] Share |  |
| mobile dark | shadcn | Share |  | input[input] https://ui.shadcn.com/docs/installation | closed; focus button[button] Share |  |
| mobile dark | remixcn | Share |  | input[input] https://remixcn.com/docs/installation/ | closed; focus button[dialog-trigger] Share |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Close | button[dialog-close] Close |
| 2 | button[dialog-close] Close | button[dialog-close] Close |
| 3 | span  | input[input] https://remixcn.com/docs/installation/ |
| 4 | — | button[dialog-close] Close |
| 5 | input[input] https://ui.shadcn.com/docs/installation | button[dialog-close] Close |
| 6 | button[button] Close | input[input] https://remixcn.com/docs/installation/ |
| 7 | button[dialog-close] Close | button[dialog-close] Close |
| 8 | span  | button[dialog-close] Close |
| 9 | — | input[input] https://remixcn.com/docs/installation/ |
| 10 | input[input] https://ui.shadcn.com/docs/installation | button[dialog-close] Close |
| 11 | button[button] Close | button[dialog-close] Close |
| 12 | button[dialog-close] Close | input[input] https://remixcn.com/docs/installation/ |
| 13 | span  | button[dialog-close] Close |
| 14 | — | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c64-title","aria-describedby":"c64-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 14px |
| padding | 16px | 16px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 448px | 448px |
| maxWidth | 448px | 448px |
| height | 189px | 195px |
| fontSize | 14px | 14px |

## dialog — no close button

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | No Close Button | 448,352 384×96 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| desktop light | remixcn | No Close Button | 448,351 384×98 | dialog[dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[dialog-trigger] No Close Button |  |
| desktop dark | shadcn | No Close Button | 448,352 384×96 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| desktop dark | remixcn | No Close Button | 448,351 384×98 | dialog[dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[dialog-trigger] No Close Button |  |
| mobile light | shadcn | No Close Button | 16,374 358×96 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| mobile light | remixcn | No Close Button | 16,373 358×98 | dialog[dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[dialog-trigger] No Close Button |  |
| mobile dark | shadcn | No Close Button |  | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[button] No Close Button |  |
| mobile dark | remixcn | No Close Button |  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  | closed; focus button[dialog-trigger] No Close Button |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 2 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 3 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 4 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 5 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 6 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 7 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 8 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 9 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 10 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 11 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 12 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 13 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |
| 14 | div[role=dialog][dialog-content] No Close ButtonThis dialog doesn't have  | dialog[dialog-content] No Close ButtonThis dialog doesn't have  |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c143-title","aria-describedby":"c143-description","data-open":"","open":""} |
| radius | 14px | 14px |
| padding | 16px | 16px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 96px | 98px |
| fontSize | 14px | 14px |

## dialog — sticky footer

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Sticky Footer | 448,112 384×577 | button[button] Close | closed; focus button[button] Sticky Footer |  |
| desktop light | remixcn | Sticky Footer | 448,111 384×579 | div[role=region] Content | closed; focus button[dialog-trigger] Sticky Footer |  |
| desktop dark | shadcn | Sticky Footer | 448,112 384×577 | button[button] Close | closed; focus button[button] Sticky Footer |  |
| desktop dark | remixcn | Sticky Footer | 448,111 384×579 | div[role=region] Content | closed; focus button[dialog-trigger] Sticky Footer |  |
| mobile light | shadcn | Sticky Footer | 16,123 358×599 | button[button] Close | closed; focus button[button] Sticky Footer |  |
| mobile light | remixcn | Sticky Footer | 16,122 358×601 | div[role=region] Content | closed; focus button[dialog-trigger] Sticky Footer |  |
| mobile dark | shadcn | Sticky Footer |  | button[button] Close | closed; focus button[button] Sticky Footer |  |
| mobile dark | remixcn | Sticky Footer |  | div[role=region] Content | closed; focus button[dialog-trigger] Sticky Footer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[dialog-close] Close | button[dialog-close] Close |
| 2 | span  | button[dialog-close] Close |
| 3 | — | div[role=region] Content |
| 4 | button[button] Close | button[dialog-close] Close |
| 5 | button[dialog-close] Close | button[dialog-close] Close |
| 6 | span  | div[role=region] Content |
| 7 | — | button[dialog-close] Close |
| 8 | button[button] Close | button[dialog-close] Close |
| 9 | button[dialog-close] Close | div[role=region] Content |
| 10 | button[button] Close | button[dialog-close] Close |
| 11 | button[dialog-close] Close | button[dialog-close] Close |
| 12 | span  | div[role=region] Content |
| 13 | — | button[dialog-close] Close |
| 14 | button[dialog-close] Close | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c86-title","aria-describedby":"c86-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 14px |
| padding | 16px | 16px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 577px | 579px |
| fontSize | 14px | 14px |

## dialog — scrollable content

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Scrollable Content | 448,154 384×492 | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| desktop light | remixcn | Scrollable Content | 448,153 384×494 | div[role=region] Content | closed; focus button[dialog-trigger] Scrollable Content |  |
| desktop dark | shadcn | Scrollable Content | 448,154 384×492 | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| desktop dark | remixcn | Scrollable Content | 448,153 384×494 | div[role=region] Content | closed; focus button[dialog-trigger] Scrollable Content |  |
| mobile light | shadcn | Scrollable Content | 16,165 358×514 | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| mobile light | remixcn | Scrollable Content | 16,164 358×516 | div[role=region] Content | closed; focus button[dialog-trigger] Scrollable Content |  |
| mobile dark | shadcn | Scrollable Content |  | button[dialog-close] Close | closed; focus button[button] Scrollable Content |  |
| mobile dark | remixcn | Scrollable Content |  | div[role=region] Content | closed; focus button[dialog-trigger] Scrollable Content |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | span  | button[dialog-close] Close |
| 2 | span  | div[role=region] Content |
| 3 | — | button[dialog-close] Close |
| 4 | button[dialog-close] Close | div[role=region] Content |
| 5 | span  | button[dialog-close] Close |
| 6 | — | div[role=region] Content |
| 7 | a[button] Home | button[dialog-close] Close |
| 8 | a[button] Docs | div[role=region] Content |
| 9 | a[button] Components | button[dialog-close] Close |
| 10 | button[dialog-close] Close | div[role=region] Content |
| 11 | span  | button[dialog-close] Close |
| 12 | — | div[role=region] Content |
| 13 | a[button] Home | button[dialog-close] Close |
| 14 | a[button] Docs | div[role=region] Content |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c99-title","aria-describedby":"c99-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 14px |
| padding | 16px | 16px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 492px | 494px |
| fontSize | 14px | 14px |

## dialog — rtl

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | فتح الحوار | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| desktop light | remixcn | فتح الحوار | 448,235 384×331 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| desktop dark | shadcn | فتح الحوار | 448,248 384×305 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| desktop dark | remixcn | فتح الحوار | 448,235 384×331 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| mobile light | shadcn | فتح الحوار | 16,250 358×345 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| mobile light | remixcn | فتح الحوار | 16,237 358×371 | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| mobile dark | shadcn | فتح الحوار |  | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |
| mobile dark | remixcn | فتح الحوار |  | input[input] Pedro Duarte | closed; focus button[dialog-trigger] فتح الحوار |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @peduarte | input[input] @peduarte |
| 2 | button[dialog-close] إلغاء | button[dialog-close] إلغاء |
| 3 | button[button] حفظ التغييرات | button[button] حفظ التغييرات |
| 4 | button[dialog-close] Close | button[dialog-close] Close |
| 5 | span  | input[input] Pedro Duarte |
| 6 | — | input[input] @peduarte |
| 7 | input[input] Pedro Duarte | button[dialog-close] إلغاء |
| 8 | input[input] @peduarte | button[button] حفظ التغييرات |
| 9 | button[dialog-close] إلغاء | button[dialog-close] Close |
| 10 | button[button] حفظ التغييرات | input[input] Pedro Duarte |
| 11 | button[dialog-close] Close | input[input] @peduarte |
| 12 | span  | button[dialog-close] إلغاء |
| 13 | input[input] Pedro Duarte | button[button] حفظ التغييرات |
| 14 | input[input] @peduarte | button[dialog-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","dir":"rtl","data-lang":"ar","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c111-title","aria-describedby":"c111-description","data-close-button":"","data-open":"","open":""} |
| radius | 14px | 14px |
| padding | 16px | 16px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | none |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 305px | 331px |
| fontSize | 14px | 14px |

## dialog — with choices (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Reminder schedule | 448,269 384×263 | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Reminder schedule | 448,269 384×263 | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Reminder schedule | 16,271 358×303 | input biweekly | closed; focus button[dialog-trigger] Reminder schedule |  |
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
| tag and attributes | — | dialog {"data-slot":"dialog-content","aria-labelledby":"c132-title","aria-describedby":"c132-description","data-close-button":"","data-open":"","open":""} |
| radius | — | 14px |
| padding | — | 16px |
| gap | — | 16px |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | — | none |
| width | — | 384px |
| maxWidth | — | 384px |
| height | — | 263px |
| fontSize | — | 14px |

## dialog — non modal (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Keyboard shortcuts | 448,351 384×98 | button[dialog-close] Close | closed; focus a registry/ui/dialog.tsx |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Keyboard shortcuts | 448,351 384×98 | button[dialog-close] Close | closed; focus button[dialog-trigger] Keyboard shortcuts |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Keyboard shortcuts | 16,373 358×98 | button[dialog-close] Close | closed; focus button[dialog-trigger] Keyboard shortcuts |  |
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
| tag and attributes | — | dialog {"data-slot":"dialog-content","aria-labelledby":"c146-title","aria-describedby":"c146-description","data-close-button":"","data-open":"","open":""} |
| radius | — | 14px |
| padding | — | 16px |
| gap | — | 16px |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | — | none |
| width | — | 384px |
| maxWidth | — | 384px |
| height | — | 98px |
| fontSize | — | 14px |

## dialog — controlled (RemixCN extra)

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | no counterpart | | | | |
| desktop light | remixcn | Open from the list | 448,329 384×143 | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Open from the list | 448,329 384×143 | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Open from the list | 16,351 358×143 | button[dialog-close] Close | closed; focus button[dialog-trigger] Open from the list |  |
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
| tag and attributes | — | dialog {"data-slot":"dialog-content","aria-labelledby":"c157-title","aria-describedby":"c157-description","data-close-button":"","data-open":"","open":""} |
| radius | — | 14px |
| padding | — | 16px |
| gap | — | 16px |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | — | none |
| width | — | 384px |
| maxWidth | — | 384px |
| height | — | 143px |
| fontSize | — | 14px |

## drawer — lead

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop light | remixcn | Open Drawer | 896,0 384×800 | dialog[drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | remixcn | Open Drawer | 896,0 384×800 | dialog[drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | shadcn | Open Drawer | 8,211 374×625 | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | remixcn | Open Drawer | 0,263 390×581 | dialog[drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | shadcn | Open Drawer |  | div[role=dialog][drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | remixcn | Open Drawer |  | dialog[drawer-popup] Pick a delivery timeWe'll prepare your o | closed; focus button[drawer-trigger] Open Drawer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | span[role=radio][radio-group-item]  | input[radio-group-item] asap |
| 2 | button[button] Confirm Delivery Time | button[button] Confirm Delivery Time |
| 3 | button[drawer-close] Cancel | button[drawer-close] Cancel |
| 4 | span  | input[radio-group-item] asap |
| 5 | — | button[button] Confirm Delivery Time |
| 6 | span[role=radio][radio-group-item]  | button[drawer-close] Cancel |
| 7 | button[button] Confirm Delivery Time | input[radio-group-item] asap |
| 8 | button[drawer-close] Cancel | button[button] Confirm Delivery Time |
| 9 | span  | button[drawer-close] Cancel |
| 10 | — | input[radio-group-item] asap |
| 11 | a[button] Home | button[button] Confirm Delivery Time |
| 12 | a[button] Docs | button[drawer-close] Cancel |
| 13 | button[button] Confirm Delivery Time | input[radio-group-item] asap |
| 14 | button[drawer-close] Cancel | button[button] Confirm Delivery Time |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"right","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c44-title","aria-describedby":"c44-description","data-swipe-direction":"right","data-swipe-axis":"x","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 14px 0px 0px 14px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | left 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 384px |
| maxWidth | none | none |
| height | 784px | 800px |
| fontSize | 14px | 14px |

## drawer — position

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Left Drawer | 8,8 384×784 | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| desktop light | remixcn | Open Left Drawer | 0,0 384×800 | dialog[drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[drawer-trigger] Open Left Drawer |  |
| desktop dark | shadcn | Open Left Drawer | 8,8 384×784 | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| desktop dark | remixcn | Open Left Drawer | 0,0 384×800 | dialog[drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[drawer-trigger] Open Left Drawer |  |
| mobile light | shadcn | Open Left Drawer | 8,8 293×828 | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| mobile light | remixcn | Open Left Drawer | 0,0 293×844 | dialog[drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[drawer-trigger] Open Left Drawer |  |
| mobile dark | shadcn | Open Left Drawer |  | div[role=dialog][drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[button] Open Left Drawer |  |
| mobile dark | remixcn | Open Left Drawer |  | dialog[drawer-popup] Move GoalSet your daily activity goal.Cl | closed; focus button[drawer-trigger] Open Left Drawer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Close | button[drawer-close] Close |
| 2 | span  | button[drawer-close] Close |
| 3 | — | button[drawer-close] Close |
| 4 | a[button] Home | button[drawer-close] Close |
| 5 | a[button] Docs | button[drawer-close] Close |
| 6 | a[button] Components | button[drawer-close] Close |
| 7 | span  | button[drawer-close] Close |
| 8 | — | button[drawer-close] Close |
| 9 | a[button] Home | button[drawer-close] Close |
| 10 | a[button] Docs | button[drawer-close] Close |
| 11 | a[button] Components | button[drawer-close] Close |
| 12 | button[button] Close | button[drawer-close] Close |
| 13 | span  | button[drawer-close] Close |
| 14 | — | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"left","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c94-title","aria-describedby":"c94-description","data-swipe-direction":"left","data-swipe-axis":"x","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 0px 14px 14px 0px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | right 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 384px |
| maxWidth | none | none |
| height | 784px | 800px |
| fontSize | 14px | 14px |

## drawer — swipe handle

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Drawer | 8,312 1264×480 | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop light | remixcn | Open Drawer | 0,321 1280×479 | dialog[drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | shadcn | Open Drawer | 8,312 1264×480 | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | remixcn | Open Drawer | 0,321 1280×479 | dialog[drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | shadcn | Open Drawer | 8,360 374×476 | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | remixcn | Open Drawer | 0,369 390×475 | dialog[drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | shadcn | Open Drawer |  | div[role=dialog][drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | remixcn | Open Drawer |  | dialog[drawer-popup] DrawerDrawer with a swipe handle.Close | closed; focus button[drawer-trigger] Open Drawer |  |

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
| 9 | button[drawer-close] Close | button[drawer-close] Close |
| 10 | span  | button[drawer-close] Close |
| 11 | — | button[drawer-close] Close |
| 12 | a[button] Home | button[drawer-close] Close |
| 13 | a[button] Docs | button[drawer-close] Close |
| 14 | a[button] Components | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"down","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"y","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c106-title","aria-describedby":"c106-description","data-swipe-direction":"down","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 14px 14px 0px 0px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | top 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 1264px | 1280px |
| maxWidth | none | none |
| height | 480px | 479px |
| fontSize | 14px | 14px |

## drawer — nested

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop light | remixcn | Open Drawer | 896,0 384×800 | dialog[drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | shadcn | Open Drawer | 888,8 384×784 | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| desktop dark | remixcn | Open Drawer | 896,0 384×800 | dialog[drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | shadcn | Open Drawer | 8,449 374×387 | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile light | remixcn | Open Drawer | 0,448 390×396 | dialog[drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | shadcn | Open Drawer |  | div[role=dialog][drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |
| mobile dark | remixcn | Open Drawer |  | dialog[drawer-popup] DrawerOpen another drawer from the same  | closed; focus button[drawer-trigger] Open Drawer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[drawer-trigger] Open Nested Drawer | button[drawer-trigger] Open Nested Drawer |
| 2 | button[drawer-close] Close | button[drawer-close] Close |
| 3 | span  | button[drawer-trigger] Open Nested Drawer |
| 4 | — | button[drawer-close] Close |
| 5 | a[button] Home | button[drawer-trigger] Open Nested Drawer |
| 6 | button[drawer-trigger] Open Nested Drawer | button[drawer-close] Close |
| 7 | button[drawer-close] Close | button[drawer-trigger] Open Nested Drawer |
| 8 | span  | button[drawer-close] Close |
| 9 | button[drawer-trigger] Open Nested Drawer | button[drawer-trigger] Open Nested Drawer |
| 10 | button[drawer-close] Close | button[drawer-close] Close |
| 11 | span  | button[drawer-trigger] Open Nested Drawer |
| 12 | — | button[drawer-close] Close |
| 13 | button[drawer-trigger] Open Nested Drawer | button[drawer-trigger] Open Nested Drawer |
| 14 | button[drawer-close] Close | button[drawer-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"right","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c119-title","aria-describedby":"c119-description","data-swipe-direction":"right","data-swipe-axis":"x","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 14px 0px 0px 14px |
| padding | 0px | 0px |
| gap | normal | normal |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | top 1px solid rgb(255 255 255), right 1px solid rgb(255 255 255), bottom 1px solid rgb(255 255 255), left 1px solid rgb(255 255 255) | left 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 384px | 384px |
| maxWidth | none | none |
| height | 784px | 800px |
| fontSize | 14px | 14px |

## drawer — non modal

| View | Site | Trigger | Popup box | Focus on open | After Escape | Sidebar state |
| --- | --- | --- | --- | --- | --- | --- |
| desktop light | shadcn | Non Modal | 888,8 384×784 | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus pre Copy- npm install vaul + npm install @ba |  |
| desktop light | remixcn | Non Modal | 896,0 384×800 | dialog[drawer-popup] Non Modal DrawerClose | closed; focus button[drawer-trigger] Left |  |
| desktop dark | shadcn | Non Modal | 888,8 384×784 | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus button[button] Non Modal |  |
| desktop dark | remixcn | Non Modal | 896,0 384×800 | dialog[drawer-popup] Non Modal DrawerClose | closed; focus button[drawer-trigger] Non Modal |  |
| mobile light | shadcn | Non Modal | 90,8 293×828 | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus button[button] Non Modal |  |
| mobile light | remixcn | Non Modal | 98,0 293×844 | dialog[drawer-popup] Non Modal DrawerClose | closed; focus button[drawer-trigger] Non Modal |  |
| mobile dark | shadcn | Non Modal |  | div[role=dialog][drawer-popup] Non Modal DrawerClose | closed; focus button[button] Non Modal |  |
| mobile dark | remixcn | Non Modal |  | dialog[drawer-popup] Non Modal DrawerClose | closed; focus button[drawer-trigger] Non Modal |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Close | button[drawer-close] Close |
| 2 | pre import { Button } from "@/components/ui/ | summary /** A drawer beside the page: the page s |
| 3 | button[button] View Code | button[drawer-trigger] Open Snap Drawer |
| 4 | a Snap Points# | summary /** * Snap points: the drawer opens at a |
| 5 | button[drawer-trigger] Open Snap Drawer | button[dialog-trigger] Edit Profile |
| 6 | pre "use client" import { Button } from "@/c | summary /** * A Dialog on a wide screen and a Dr |
| 7 | button[button] View Code | button[drawer-trigger] Up |
| 8 | a Responsive# | button[drawer-trigger] Right |
| 9 | button[dialog-trigger] Edit Profile | button[drawer-trigger] Down |
| 10 | pre "use client" import * as React from "rea | button[drawer-trigger] Left |
| 11 | button[button] View Code | summary /** Long content in a scroll region of i |
| 12 | a Migrating from Vaul# | button[drawer-trigger] Down |
| 13 | a Base UI | button[drawer-trigger] Up |
| 14 | pre Copy- npm install vaul + npm install @ba | button[drawer-trigger] Left |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"right","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"x","aria-labelledby":"base-ui-_r_3_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c171-title","aria-describedby":"c171-description","data-swipe-direction":"right","data-swipe-axis":"x","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 14px 0px 0px 14px |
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
| desktop light | remixcn | Open Snap Drawer | 0,304 1280×704 | dialog[drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| desktop dark | shadcn | Open Snap Drawer | 8,296 1264×704 | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| desktop dark | remixcn | Open Snap Drawer | 0,304 1280×704 | dialog[drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| mobile light | shadcn | Open Snap Drawer | 8,340 374×748 | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| mobile light | remixcn | Open Snap Drawer | 0,348 390×748 | dialog[drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| mobile dark | shadcn | Open Snap Drawer |  | div[role=dialog][drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |
| mobile dark | remixcn | Open Snap Drawer |  | dialog[drawer-popup] Snap pointsDrag the drawer to snap betwe | closed; focus button[drawer-trigger] Open Snap Drawer |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[drawer-close] Close | button[drawer-snap-point-button] Peek |
| 2 | span  | button[drawer-snap-point-button] Full height |
| 3 | — | button[drawer-close] Close |
| 4 | button[drawer-close] Close | button[drawer-snap-point-button] Peek |
| 5 | span  | button[drawer-snap-point-button] Full height |
| 6 | — | button[drawer-close] Close |
| 7 | a[button] Home | button[drawer-snap-point-button] Peek |
| 8 | a[button] Docs | button[drawer-snap-point-button] Full height |
| 9 | a[button] Components | button[drawer-close] Close |
| 10 | a[button] Blocks | button[drawer-snap-point-button] Peek |
| 11 | button[drawer-close] Close | button[drawer-snap-point-button] Full height |
| 12 | span  | button[drawer-close] Close |
| 13 | — | button[drawer-snap-point-button] Peek |
| 14 | a[button] Home | button[drawer-snap-point-button] Full height |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","data-swipe-direction":"down","role":"dialog","tabindex":"-1","data-slot":"drawer-popup","data-swipe-axis":"y","data-snap-points":"","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"drawer-popup","aria-labelledby":"c182-title","aria-describedby":"c182-description","data-swipe-direction":"down","data-swipe-axis":"y","data-snap-points":"","data-open":"","open":"","tabindex":"-1"} |
| radius | 24px | 14px 14px 0px 0px |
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
| desktop light | remixcn | Edit Profile | 428,241 425×318 | input[input] shadcn@example.com | closed; focus button[dialog-trigger] Edit Profile |  |
| desktop dark | shadcn | Edit Profile | 428,235 425×330 | input[input] shadcn@example.com | closed; focus button[dialog-trigger] Edit Profile |  |
| desktop dark | remixcn | Edit Profile | 428,241 425×318 | input[input] shadcn@example.com | closed; focus button[dialog-trigger] Edit Profile |  |
| mobile light | shadcn | Edit Profile | 8,524 374×312 | div[role=dialog][drawer-popup] Edit profileMake changes to your profile | closed; focus button[drawer-trigger] Edit Profile |  |
| mobile light | remixcn | Edit Profile | 0,525 390×319 | dialog[drawer-popup] Edit profileMake changes to your profile | closed; focus button[drawer-trigger] Edit Profile |  |
| mobile dark | shadcn | Edit Profile |  | div[role=dialog][drawer-popup] Edit profileMake changes to your profile | closed; focus button[drawer-trigger] Edit Profile |  |
| mobile dark | remixcn | Edit Profile |  | dialog[drawer-popup] Edit profileMake changes to your profile | closed; focus button[drawer-trigger] Edit Profile |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @shadcn | input[input] @shadcn |
| 2 | button[button] Save changes | button[button] Save changes |
| 3 | button[dialog-close] Close | button[dialog-close] Close |
| 4 | input[input] shadcn@example.com | input[input] shadcn@example.com |
| 5 | input[input] @shadcn | input[input] @shadcn |
| 6 | button[button] Save changes | button[button] Save changes |
| 7 | button[dialog-close] Close | button[dialog-close] Close |
| 8 | span  | input[input] shadcn@example.com |
| 9 | input[input] shadcn@example.com | input[input] @shadcn |
| 10 | input[input] @shadcn | button[button] Save changes |
| 11 | button[button] Save changes | button[dialog-close] Close |
| 12 | button[dialog-close] Close | input[input] shadcn@example.com |
| 13 | input[input] shadcn@example.com | input[input] @shadcn |
| 14 | input[input] @shadcn | button[button] Save changes |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"dialog-content","aria-labelledby":"base-ui-_r_3_","aria-describedby":"base-ui-_r_4_"} | dialog {"data-slot":"dialog-content","aria-labelledby":"c211-title","aria-describedby":"c211-description","data-close-button":"","data-open":"","open":""} |
| radius | 24px | 14px |
| padding | 24px | 16px |
| gap | 24px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none |
| width | 425px | 425px |
| maxWidth | 425px | 425px |
| height | 330px | 318px |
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
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c230-title","aria-describedby":"c230-description","data-swipe-direction":"up","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 0px 0px 14px 14px |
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
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c282-title","aria-describedby":"c282-description","data-swipe-direction":"down","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 14px 14px 0px 0px |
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
| desktop light | remixcn | Edit customer | 0,469 1280×331 | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |
| desktop dark | shadcn | no counterpart | | | | |
| desktop dark | remixcn | Edit customer | 0,469 1280×331 | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |
| mobile light | shadcn | no counterpart | | | | |
| mobile light | remixcn | Edit customer | 0,497 390×347 | dialog[drawer-popup] Edit customerChange the billing contact  | closed; focus button[drawer-trigger] Edit customer |  |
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
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c333-title","aria-describedby":"c333-description","data-swipe-direction":"down","data-swipe-axis":"y","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 14px 14px 0px 0px |
| padding | — | 0px |
| gap | — | normal |
| background | — | rgb(255 255 255) |
| border | — | top 1px solid rgb(229 229 229) |
| shadow | — | none |
| width | — | 1280px |
| maxWidth | — | none |
| height | — | 331px |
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
| tag and attributes | — | dialog {"data-slot":"drawer-popup","aria-labelledby":"c149-title","aria-describedby":"c149-description","data-swipe-direction":"down","data-swipe-axis":"y","data-snap-points":"","data-open":"","open":"","tabindex":"-1"} |
| radius | — | 14px 14px 0px 0px |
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
| desktop light | remixcn | Open | 896,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] Open |  |
| desktop dark | shadcn | Open | 896,0 384×800 | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| desktop dark | remixcn | Open | 896,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] Open |  |
| mobile light | shadcn | Open | 98,0 293×844 | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| mobile light | remixcn | Open | 98,0 293×844 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] Open |  |
| mobile dark | shadcn | Open |  | input[input] Pedro Duarte | closed; focus button[button] Open |  |
| mobile dark | remixcn | Open |  | input[input] Pedro Duarte | closed; focus button[sheet-trigger] Open |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] @peduarte | input[input] @peduarte |
| 2 | button[button] Save changes | button[button] Save changes |
| 3 | button[button] Close | button[sheet-close] Close |
| 4 | button[sheet-close] Close | button[sheet-close] Close |
| 5 | span  | input[input] Pedro Duarte |
| 6 | — | input[input] @peduarte |
| 7 | a[button] Home | button[button] Save changes |
| 8 | a[button] Docs | button[sheet-close] Close |
| 9 | a[button] Components | button[sheet-close] Close |
| 10 | a[button] Blocks | input[input] Pedro Duarte |
| 11 | input[input] Pedro Duarte | input[input] @peduarte |
| 12 | input[input] @peduarte | button[button] Save changes |
| 13 | button[button] Save changes | button[sheet-close] Close |
| 14 | button[button] Close | button[sheet-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"right","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c44-title","aria-describedby":"c44-description","data-side":"right","data-close-button":"","data-open":"","open":""} |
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
| desktop light | remixcn | Top | 0,0 1280×400 | div[role=region] Content | closed; focus button[sheet-trigger] Top |  |
| desktop dark | shadcn | top | 0,0 1280×400 | button[button] Save changes | closed; focus button[button] top |  |
| desktop dark | remixcn | Top | 0,0 1280×400 | div[role=region] Content | closed; focus button[sheet-trigger] Top |  |
| mobile light | shadcn | top | 0,0 390×422 | button[button] Save changes | closed; focus button[button] top |  |
| mobile light | remixcn | Top | 0,0 390×422 | div[role=region] Content | closed; focus button[sheet-trigger] Top |  |
| mobile dark | shadcn | top |  | button[button] Save changes | closed; focus button[button] top |  |
| mobile dark | remixcn | Top |  | div[role=region] Content | closed; focus button[sheet-trigger] Top |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | button[button] Cancel | button[button] Save changes |
| 2 | button[sheet-close] Close | button[sheet-close] Cancel |
| 3 | span  | button[sheet-close] Close |
| 4 | — | div[role=region] Content |
| 5 | a[button] Home | button[button] Save changes |
| 6 | a[button] Docs | button[sheet-close] Cancel |
| 7 | a[button] Components | button[sheet-close] Close |
| 8 | a[button] Blocks | div[role=region] Content |
| 9 | a[button] Charts | button[button] Save changes |
| 10 | a[button] Directory | button[sheet-close] Cancel |
| 11 | a[button] Typeset | button[sheet-close] Close |
| 12 | button[button] Save changes | div[role=region] Content |
| 13 | button[button] Cancel | button[button] Save changes |
| 14 | button[sheet-close] Close | button[sheet-close] Cancel |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"top","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c318-title","aria-describedby":"c318-description","data-side":"top","data-close-button":"","data-open":"","open":""} |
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
| desktop light | remixcn | Open Sheet | 896,0 384×800 | dialog[sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[sheet-trigger] Open Sheet |  |
| desktop dark | shadcn | Open Sheet | 896,0 384×800 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| desktop dark | remixcn | Open Sheet | 896,0 384×800 | dialog[sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[sheet-trigger] Open Sheet |  |
| mobile light | shadcn | Open Sheet | 98,0 293×844 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| mobile light | remixcn | Open Sheet | 98,0 293×844 | dialog[sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[sheet-trigger] Open Sheet |  |
| mobile dark | shadcn | Open Sheet |  | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[button] Open Sheet |  |
| mobile dark | remixcn | Open Sheet |  | dialog[sheet-content] No Close ButtonThis sheet doesn't have a | closed; focus button[sheet-trigger] Open Sheet |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 2 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 3 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 4 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 5 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 6 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 7 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 8 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 9 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 10 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 11 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 12 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 13 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |
| 14 | div[role=dialog][sheet-content] No Close ButtonThis sheet doesn't have a | dialog[sheet-content] No Close ButtonThis sheet doesn't have a |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"right","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c382-title","aria-describedby":"c382-description","data-side":"right","data-open":"","open":""} |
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
| desktop light | remixcn | فتح | 0,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| desktop dark | shadcn | فتح | 0,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| desktop dark | remixcn | فتح | 0,0 384×800 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| mobile light | shadcn | فتح | 0,0 293×844 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| mobile light | remixcn | فتح | 0,0 293×844 | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| mobile dark | shadcn | فتح |  | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |
| mobile dark | remixcn | فتح |  | input[input] Pedro Duarte | closed; focus button[sheet-trigger] فتح |  |

Tab order inside the open popup, desktop light:

| # | shadcn | RemixCN |
| --- | --- | --- |
| 1 | input[input] peduarte | input[input] peduarte |
| 2 | button[button] حفظ التغييرات | button[button] حفظ التغييرات |
| 3 | button[sheet-close] إغلاق | button[sheet-close] إغلاق |
| 4 | button[sheet-close] Close | button[sheet-close] Close |
| 5 | span  | input[input] Pedro Duarte |
| 6 | — | input[input] peduarte |
| 7 | a[button] Home | button[button] حفظ التغييرات |
| 8 | a[button] Docs | button[sheet-close] إغلاق |
| 9 | input[input] Pedro Duarte | button[sheet-close] Close |
| 10 | input[input] peduarte | input[input] Pedro Duarte |
| 11 | button[button] حفظ التغييرات | input[input] peduarte |
| 12 | button[sheet-close] إغلاق | button[button] حفظ التغييرات |
| 13 | button[sheet-close] Close | button[sheet-close] إغلاق |
| 14 | span  | button[sheet-close] Close |

The popup itself, desktop light:

| Style | shadcn | RemixCN |
| --- | --- | --- |
| tag and attributes | div {"data-open":"","role":"dialog","tabindex":"-1","data-slot":"sheet-content","data-side":"left","dir":"rtl","data-lang":"ar","aria-labelledby":"base-ui-_r_1_","aria-describedby":"base-ui-_r_2_"} | dialog {"data-slot":"sheet-content","aria-labelledby":"c392-title","aria-describedby":"c392-description","data-side":"left","data-close-button":"","data-open":"","open":""} |
| radius | 0px | 0px |
| padding | 0px | 0px |
| gap | 16px | 16px |
| background | rgb(255 255 255) | rgb(255 255 255) |
| border | left 1px solid rgb(229 229 229) | right 1px solid rgb(229 229 229) |
| shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px |
| width | 384px | 384px |
| maxWidth | 384px | 384px |
| height | 800px | 800px |
| fontSize | 14px | 14px |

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
| tag and attributes | — | dialog {"data-slot":"sheet-content","aria-labelledby":"c417-title","aria-describedby":"c417-description","data-side":"right","data-close-button":"","data-open":"","open":""} |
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
| desktop light | remixcn |  |  | — |  | collapsed icon |
| desktop dark | shadcn |  |  | — |  | collapsed icon |
| desktop dark | remixcn |  |  | — |  | collapsed icon |
| mobile light | shadcn | Toggle Sidebar |  | — |  |   |
| mobile light | remixcn | Toggle Sidebar |  | — |  |   |
| mobile dark | shadcn | Toggle Sidebar |  | — |  |   |
| mobile dark | remixcn | Toggle Sidebar |  | — |  |   |

## sidebar — docs (RemixCN extra)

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

