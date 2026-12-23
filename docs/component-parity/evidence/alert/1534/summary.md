# Alert's action beside shadcn's Nova, before and after #1534

Captured 2026-12-23T09:52:15.157Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/alert, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: c5eb52ceb. After: 8c1a75cee.

## The Action example on its page

Each site's own width and font.

### Changed, and the same as Nova now

| Size and theme | Alert | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Action example | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Action example | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 75px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Action example | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 75px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| phone light, phone dark | Action example | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| phone light, phone dark | Action example | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 11px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| phone light, phone dark | Action example | description lines | Enable it under your profile / settings to get started. | Enable it under your profile settings to / get started. | Enable it under your profile / settings to get started. |

### The same before and after

| Size and theme | Alert | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, desktop dark | Action example | size | 448px × 60px | 448px × 60px | 448px × 60px |
| desktop light, phone light | Action example | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Action example | corners | 10px | 10px | 10px |
| desktop light, phone light | Action example | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| all | Action example | title lines | Dark mode is now available | Dark mode is now available | Dark mode is now available |
| desktop light, desktop dark | Action example | description lines | Enable it under your profile settings to get started. | Enable it under your profile settings to get started. | Enable it under your profile settings to get started. |
| desktop light, phone light | Action example | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| all | Action example | text under the button | no | no | no |
| all | Action example | runs out of the alert | no | no | no |
| desktop light, desktop dark | Action example | clicks, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |
| all | Action example | Space and Enter | 2 of 2 | 2 of 2 | 2 of 2 |
| all | Action example | focus after a press | on the button | on the button | on the button |
| all | Action example | Tab reaches it | yes | yes | yes |
| desktop dark, phone dark | Action example | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Action example | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Action example | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Action example | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Action example | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| phone light, phone dark | Action example | taps, middle and four edges | 5 of 5 | 5 of 5 | 5 of 5 |

### Still different from Nova

| Size and theme | Alert | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Action example | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Action example | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Action example | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, desktop dark | Action example | button place | 381px from the start, 9px from the end, 9px down | 381px from the start, 11px from the end, 9px down | 383px from the start, 9px from the end, 9px down |
| all | Action example | button size | 58px × 24px | 56px × 24px | 56px × 24px |
| all | Action example | role | alert | none | none |
| phone light, phone dark | Action example | size | 292px × 80px | 308px × 114px | 308px × 80px |
| phone light, phone dark | Action example | button place | 225px from the start, 9px from the end, 9px down | 11px from the start, 241px from the end, 81px down | 243px from the start, 9px from the end, 9px down |

## Copies in one panel

The same words in Inter, 448px wide for the desktop and 292px wide for the phone.

### Changed, and the same as Nova now

| Size and theme | Alert | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Action | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Action | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 75px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Action | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 75px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| desktop light, desktop dark | Action | button place | 383px from the start, 9px from the end, 9px down | 381px from the start, 11px from the end, 9px down | 383px from the start, 9px from the end, 9px down |
| all | Action, right to left | padding | 8px 10px 8px 72px | 8px 10px | 8px 10px 8px 72px |
| desktop light, desktop dark | Action, right to left | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 62px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Action, right to left | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 62px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| desktop light, desktop dark | Action, right to left | button place | 396px from the start, 9px from the end, 9px down | 394px from the start, 11px from the end, 9px down | 396px from the start, 9px from the end, 9px down |
| all | Icon | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Icon | title place | 35px from the start, 73px from the end, 9px down | 35px from the start, 75px from the end, 9px down | 35px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Icon | description place | 35px from the start, 73px from the end, 31px down | 35px from the start, 75px from the end, 31px down | 35px from the start, 73px from the end, 31px down |
| desktop light, desktop dark | Icon | button place | 383px from the start, 9px from the end, 9px down | 381px from the start, 11px from the end, 9px down | 383px from the start, 9px from the end, 9px down |
| all | Icon, right to left | padding | 8px 10px 8px 72px | 8px 10px | 8px 10px 8px 72px |
| desktop light, desktop dark | Icon, right to left | title place | 35px from the start, 73px from the end, 9px down | 35px from the start, 62px from the end, 9px down | 35px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Icon, right to left | description place | 35px from the start, 73px from the end, 31px down | 35px from the start, 62px from the end, 31px down | 35px from the start, 73px from the end, 31px down |
| desktop light, desktop dark | Icon, right to left | description lines | تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى / عنوان بريدك الإلكتروني. | تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان / بريدك الإلكتروني. | تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى / عنوان بريدك الإلكتروني. |
| desktop light, desktop dark | Icon, right to left | button place | 396px from the start, 9px from the end, 9px down | 394px from the start, 11px from the end, 9px down | 396px from the start, 9px from the end, 9px down |
| all | Destructive | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Destructive | title place | 35px from the start, 73px from the end, 9px down | 35px from the start, 68px from the end, 9px down | 35px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Destructive | description place | 35px from the start, 73px from the end, 31px down | 35px from the start, 68px from the end, 31px down | 35px from the start, 73px from the end, 31px down |
| desktop light, desktop dark | Destructive | button place | 390px from the start, 9px from the end, 9px down | 388px from the start, 11px from the end, 9px down | 390px from the start, 9px from the end, 9px down |
| all | Long text | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Long text | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 75px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Long text | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 75px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| desktop light, desktop dark | Long text | button place | 383px from the start, 9px from the end, 9px down | 381px from the start, 11px from the end, 9px down | 383px from the start, 9px from the end, 9px down |
| all | Wide action | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Wide action | button place | 332px from the start, 9px from the end, 9px down | 330px from the start, 11px from the end, 9px down | 332px from the start, 9px from the end, 9px down |
| all | Title only | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| desktop light, desktop dark | Title only | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 75px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| desktop light, desktop dark | Title only | button place | 383px from the start, 9px from the end, 9px down | 381px from the start, 11px from the end, 9px down | 383px from the start, 9px from the end, 9px down |
| all | Narrow, 240px | padding | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| phone light, phone dark | Action | size | 292px × 80px | 292px × 114px | 292px × 80px |
| phone light, phone dark | Action | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| phone light, phone dark | Action | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 11px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| phone light, phone dark | Action | description lines | Enable it under your profile / settings to get started. | Enable it under your profile settings to / get started. | Enable it under your profile / settings to get started. |
| phone light, phone dark | Action | button place | 227px from the start, 9px from the end, 9px down | 11px from the start, 225px from the end, 81px down | 227px from the start, 9px from the end, 9px down |
| phone light, phone dark | Action, right to left | size | 292px × 60px | 292px × 94px | 292px × 60px |
| phone light, phone dark | Action, right to left | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| phone light, phone dark | Action, right to left | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 11px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| phone light, phone dark | Action, right to left | button place | 240px from the start, 9px from the end, 9px down | 11px from the start, 238px from the end, 61px down | 240px from the start, 9px from the end, 9px down |
| phone light, phone dark | Icon | size | 292px × 120px | 292px × 134px | 292px × 120px |
| phone light, phone dark | Icon | title place | 35px from the start, 73px from the end, 9px down | 35px from the start, 11px from the end, 9px down | 35px from the start, 73px from the end, 9px down |
| phone light, phone dark | Icon | title lines | Account updated / successfully | Account updated successfully | Account updated / successfully |
| phone light, phone dark | Icon | description place | 35px from the start, 73px from the end, 51px down | 35px from the start, 11px from the end, 31px down | 35px from the start, 73px from the end, 51px down |
| phone light, phone dark | Icon | description lines | Your profile information has / been saved. Changes will / be reflected immediately. | Your profile information has been / saved. Changes will be reflected / immediately. | Your profile information has / been saved. Changes will / be reflected immediately. |
| phone light, phone dark | Icon | button place | 227px from the start, 9px from the end, 9px down | 35px from the start, 201px from the end, 101px down | 227px from the start, 9px from the end, 9px down |
| phone light, phone dark | Icon, right to left | size | 292px × 100px | 292px × 114px | 292px × 100px |
| phone light, phone dark | Icon, right to left | title place | 35px from the start, 73px from the end, 9px down | 35px from the start, 11px from the end, 9px down | 35px from the start, 73px from the end, 9px down |
| phone light, phone dark | Icon, right to left | description place | 35px from the start, 73px from the end, 31px down | 35px from the start, 11px from the end, 31px down | 35px from the start, 73px from the end, 31px down |
| phone light, phone dark | Icon, right to left | description lines | تمت معالجة دفعتك البالغة / 29.99 دولارًا. تم إرسال إيصال / إلى عنوان بريدك الإلكتروني. | تمت معالجة دفعتك البالغة 29.99 دولارًا. تم / إرسال إيصال إلى عنوان بريدك الإلكتروني. | تمت معالجة دفعتك البالغة / 29.99 دولارًا. تم إرسال إيصال / إلى عنوان بريدك الإلكتروني. |
| phone light, phone dark | Icon, right to left | button place | 240px from the start, 9px from the end, 9px down | 35px from the start, 214px from the end, 81px down | 240px from the start, 9px from the end, 9px down |
| phone light, phone dark | Destructive | size | 292px × 120px | 292px × 134px | 292px × 120px |
| phone light, phone dark | Destructive | title place | 35px from the start, 73px from the end, 9px down | 35px from the start, 11px from the end, 9px down | 35px from the start, 73px from the end, 9px down |
| phone light, phone dark | Destructive | description place | 35px from the start, 73px from the end, 31px down | 35px from the start, 11px from the end, 31px down | 35px from the start, 73px from the end, 31px down |
| phone light, phone dark | Destructive | description lines | Your payment could not / be processed. Please / check your payment / method and try again. | Your payment could not be / processed. Please check your / payment method and try again. | Your payment could not / be processed. Please / check your payment / method and try again. |
| phone light, phone dark | Destructive | button place | 234px from the start, 9px from the end, 9px down | 35px from the start, 208px from the end, 101px down | 234px from the start, 9px from the end, 9px down |
| phone light, phone dark | Long text | button place | 227px from the start, 9px from the end, 9px down | 11px from the start, 225px from the end, 141px down | 227px from the start, 9px from the end, 9px down |
| phone light, phone dark | Wide action | button place | 176px from the start, 9px from the end, 9px down | 11px from the start, 174px from the end, 81px down | 176px from the start, 9px from the end, 9px down |
| phone light, phone dark | Title only | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| phone light, phone dark | Title only | button place | 227px from the start, 9px from the end, 9px down | 11px from the start, 225px from the end, 39px down | 227px from the start, 9px from the end, 9px down |

### The same before and after

| Size and theme | Alert | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| desktop light, desktop dark | Action | size | 448px × 60px | 448px × 60px | 448px × 60px |
| desktop light, phone light | Action | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Action | corners | 10px | 10px | 10px |
| desktop light, phone light | Action | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| all | Action | title lines | Dark mode is now available | Dark mode is now available | Dark mode is now available |
| desktop light, desktop dark | Action | description lines | Enable it under your profile settings to get started. | Enable it under your profile settings to get started. | Enable it under your profile settings to get started. |
| desktop light, phone light | Action | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| all | Action | button size | 56px × 24px | 56px × 24px | 56px × 24px |
| all | Action | text under the button | no | no | no |
| all | Action | runs out of the alert | no | no | no |
| desktop light, desktop dark | Action, right to left | size | 448px × 60px | 448px × 60px | 448px × 60px |
| desktop light, phone light | Action, right to left | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Action, right to left | corners | 10px | 10px | 10px |
| desktop light, phone light | Action, right to left | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| all | Action, right to left | title lines | الوضع الداكن متاح الآن | الوضع الداكن متاح الآن | الوضع الداكن متاح الآن |
| all | Action, right to left | description lines | فعّله من إعدادات ملفك الشخصي للبدء. | فعّله من إعدادات ملفك الشخصي للبدء. | فعّله من إعدادات ملفك الشخصي للبدء. |
| desktop light, phone light | Action, right to left | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| all | Action, right to left | button size | 43px × 24px | 43px × 24px | 43px × 24px |
| all | Action, right to left | text under the button | no | no | no |
| all | Action, right to left | runs out of the alert | no | no | no |
| desktop light, desktop dark | Icon | size | 448px × 80px | 448px × 80px | 448px × 80px |
| desktop light, phone light | Icon | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Icon | corners | 10px | 10px | 10px |
| desktop light, phone light | Icon | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| desktop light, desktop dark | Icon | title lines | Account updated successfully | Account updated successfully | Account updated successfully |
| desktop light, desktop dark | Icon | description lines | Your profile information has been saved. Changes / will be reflected immediately. | Your profile information has been saved. Changes / will be reflected immediately. | Your profile information has been saved. Changes / will be reflected immediately. |
| desktop light, phone light | Icon | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| desktop light, desktop dark | Icon | icon place | 11px from the start, 421px from the end, 11px down | 11px from the start, 421px from the end, 11px down | 11px from the start, 421px from the end, 11px down |
| all | Icon | button size | 56px × 24px | 56px × 24px | 56px × 24px |
| all | Icon | text under the button | no | no | no |
| all | Icon | runs out of the alert | no | no | no |
| desktop light, desktop dark | Icon, right to left | size | 448px × 80px | 448px × 80px | 448px × 80px |
| desktop light, phone light | Icon, right to left | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Icon, right to left | corners | 10px | 10px | 10px |
| desktop light, phone light | Icon, right to left | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| all | Icon, right to left | title lines | تم الدفع بنجاح | تم الدفع بنجاح | تم الدفع بنجاح |
| desktop light, phone light | Icon, right to left | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| desktop light, desktop dark | Icon, right to left | icon place | 11px from the start, 421px from the end, 11px down | 11px from the start, 421px from the end, 11px down | 11px from the start, 421px from the end, 11px down |
| all | Icon, right to left | button size | 43px × 24px | 43px × 24px | 43px × 24px |
| all | Icon, right to left | text under the button | no | no | no |
| all | Icon, right to left | runs out of the alert | no | no | no |
| desktop light, desktop dark | Destructive | size | 448px × 80px | 448px × 80px | 448px × 80px |
| desktop light, phone light | Destructive | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Destructive | corners | 10px | 10px | 10px |
| desktop light, phone light | Destructive | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| desktop light, phone light | Destructive | color | rgb(231, 0, 11) | rgb(231, 0, 11) | rgb(231, 0, 11) |
| all | Destructive | title lines | Payment failed | Payment failed | Payment failed |
| desktop light, phone light | Destructive | title color | rgb(231, 0, 11) | rgb(231, 0, 11) | rgb(231, 0, 11) |
| desktop light, desktop dark | Destructive | description lines | Your payment could not be processed. Please / check your payment method and try again. | Your payment could not be processed. Please / check your payment method and try again. | Your payment could not be processed. Please / check your payment method and try again. |
| desktop light, phone light | Destructive | description color | rgb(231, 0, 11, 0.90) | rgb(231, 0, 11, 0.90) | rgb(231, 0, 11, 0.90) |
| desktop light, desktop dark | Destructive | icon place | 11px from the start, 421px from the end, 11px down | 11px from the start, 421px from the end, 11px down | 11px from the start, 421px from the end, 11px down |
| all | Destructive | button size | 49px × 24px | 49px × 24px | 49px × 24px |
| all | Destructive | text under the button | no | no | no |
| all | Destructive | runs out of the alert | no | no | no |
| desktop light, desktop dark | Long text | size | 448px × 120px | 448px × 120px | 448px × 120px |
| desktop light, phone light | Long text | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Long text | corners | 10px | 10px | 10px |
| desktop light, phone light | Long text | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| all | Long text | title lines | Bank feed disconnected | Bank feed disconnected | Bank feed disconnected |
| desktop light, desktop dark | Long text | description lines | We could not reach your bank for three days, so new / payments wait here until you connect it again. / Reference: / PAYMENTRECONCILIATIONBATCH20261223 | We could not reach your bank for three days, so new / payments wait here until you connect it again. / Reference: / PAYMENTRECONCILIATIONBATCH20261223 | We could not reach your bank for three days, so new / payments wait here until you connect it again. / Reference: / PAYMENTRECONCILIATIONBATCH20261223 |
| desktop light, phone light | Long text | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| all | Long text | button size | 56px × 24px | 56px × 24px | 56px × 24px |
| desktop light, desktop dark | Long text | text under the button | no | no | no |
| desktop light, desktop dark | Long text | runs out of the alert | no | no | no |
| desktop light, phone light | Wide action | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Wide action | corners | 10px | 10px | 10px |
| desktop light, phone light | Wide action | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| desktop light, desktop dark | Wide action | title lines | Dark mode is now available | Dark mode is now available | Dark mode is now available |
| desktop light, phone light | Wide action | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| all | Wide action | button size | 107px × 24px | 107px × 24px | 107px × 24px |
| all | Wide action | runs out of the alert | no | no | no |
| desktop light, phone light | Title only | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Title only | corners | 10px | 10px | 10px |
| desktop light, phone light | Title only | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| all | Title only | title lines | Dark mode is now available | Dark mode is now available | Dark mode is now available |
| all | Title only | button size | 56px × 24px | 56px × 24px | 56px × 24px |
| all | Title only | text under the button | no | no | no |
| all | Title only | runs out of the alert | no | no | no |
| desktop light, phone light | Narrow, 240px | border | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) | 1px solid rgb(229, 229, 229) |
| all | Narrow, 240px | corners | 10px | 10px | 10px |
| desktop light, phone light | Narrow, 240px | fill | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| desktop light, phone light | Narrow, 240px | description color | rgb(115, 115, 115) | rgb(115, 115, 115) | rgb(115, 115, 115) |
| all | Narrow, 240px | button size | 56px × 24px | 56px × 24px | 56px × 24px |
| all | Narrow, 240px | text under the button | no | no | no |
| all | Narrow, 240px | runs out of the alert | no | no | no |
| desktop dark, phone dark | Action | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Action | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Action | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Action | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Action | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| desktop dark, phone dark | Action, right to left | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Action, right to left | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Action, right to left | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Action, right to left | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Action, right to left | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| desktop dark, phone dark | Icon | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Icon | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Icon | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Icon | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Icon | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| desktop dark, phone dark | Icon, right to left | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Icon, right to left | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Icon, right to left | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Icon, right to left | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Icon, right to left | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| desktop dark, phone dark | Destructive | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Destructive | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Destructive | color | rgb(255, 100, 103) | rgb(255, 100, 103) | rgb(255, 100, 103) |
| desktop dark, phone dark | Destructive | title color | rgb(255, 100, 103) | rgb(255, 100, 103) | rgb(255, 100, 103) |
| desktop dark, phone dark | Destructive | description color | rgb(255, 100, 103, 0.90) | rgb(255, 100, 103, 0.90) | rgb(255, 100, 103, 0.90) |
| desktop dark, phone dark | Long text | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Long text | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Long text | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Long text | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Long text | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| desktop dark, phone dark | Wide action | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Wide action | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Wide action | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Wide action | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Wide action | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| desktop dark, phone dark | Title only | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Title only | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Title only | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Title only | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Narrow, 240px | border | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) | 1px solid rgb(245, 255, 255, 0.10) |
| desktop dark, phone dark | Narrow, 240px | fill | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| desktop dark, phone dark | Narrow, 240px | color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Narrow, 240px | title color | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| desktop dark, phone dark | Narrow, 240px | description color | rgb(161, 161, 161) | rgb(161, 161, 161) | rgb(161, 161, 161) |
| phone light, phone dark | Icon | icon place | 11px from the start, 265px from the end, 11px down | 11px from the start, 265px from the end, 11px down | 11px from the start, 265px from the end, 11px down |
| phone light, phone dark | Icon, right to left | icon place | 11px from the start, 265px from the end, 11px down | 11px from the start, 265px from the end, 11px down | 11px from the start, 265px from the end, 11px down |
| phone light, phone dark | Destructive | icon place | 11px from the start, 265px from the end, 11px down | 11px from the start, 265px from the end, 11px down | 11px from the start, 265px from the end, 11px down |

### Still different from Nova

| Size and theme | Alert | Property | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- | --- |
| all | Action | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Action | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Action | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Action, right to left | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Action, right to left | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Action, right to left | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Icon | gap | 2px 8px | 2px normal | 2px normal |
| desktop light, phone light | Icon | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Icon | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Icon, right to left | gap | 2px 8px | 2px normal | 2px normal |
| desktop light, phone light | Icon, right to left | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Icon, right to left | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Destructive | gap | 2px 8px | 2px normal | 2px normal |
| all | Long text | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Long text | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Long text | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, desktop dark | Wide action | size | 448px × 60px | 448px × 80px | 448px × 80px |
| all | Wide action | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Wide action | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, desktop dark | Wide action | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 126px from the end, 9px down | 11px from the start, 122px from the end, 9px down |
| desktop light, phone light | Wide action | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, desktop dark | Wide action | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 126px from the end, 31px down | 11px from the start, 122px from the end, 31px down |
| desktop light, desktop dark | Wide action | description lines | Enable it under your profile settings to get started. | Enable it under your profile settings to / get started. | Enable it under your profile settings to / get started. |
| all | Wide action | text under the button | yes | no | no |
| desktop light, desktop dark | Title only | size | 448px × 38px | 448px × 42px | 448px × 42px |
| all | Title only | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Title only | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| desktop light, phone light | Title only | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Narrow, 240px | size | 240px × 120px | 240px × 114px | 240px × 114px |
| all | Narrow, 240px | gap | 2px | 2px normal | 2px normal |
| desktop light, phone light | Narrow, 240px | color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Narrow, 240px | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 11px from the end, 9px down |
| all | Narrow, 240px | title lines | Dark mode is now / available | Dark mode is now available | Dark mode is now available |
| desktop light, phone light | Narrow, 240px | title color | rgb(0, 0, 0) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| all | Narrow, 240px | description place | 11px from the start, 73px from the end, 51px down | 11px from the start, 11px from the end, 31px down | 11px from the start, 11px from the end, 31px down |
| desktop light, desktop dark | Narrow, 240px | description lines | Enable it under your / profile settings to / get started. | Enable it under your profile / settings to get started. | Enable it under your profile / settings to get started. |
| all | Narrow, 240px | button place | 175px from the start, 9px from the end, 9px down | 11px from the start, 173px from the end, 81px down | 11px from the start, 173px from the end, 81px down |
| phone light, phone dark | Long text | size | 292px × 120px | 292px × 174px | 292px × 160px |
| phone light, phone dark | Long text | title place | 11px from the start, -22px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 73px from the end, 9px down |
| phone light, phone dark | Long text | description place | 11px from the start, -22px from the end, 31px down | 11px from the start, 11px from the end, 31px down | 11px from the start, 73px from the end, 31px down |
| phone light, phone dark | Long text | description lines | We could not reach your bank for three / days, so new payments wait here / until you connect it again. Reference: / PAYMENTRECONCILIATIONBATCH20261223 | We could not reach your bank for three / days, so new payments wait here until / you connect it again. Reference: / PAYMENTRECONCILIATIONBATCH2026 / 1223 | We could not reach your bank / for three days, so new / payments wait here until you / connect it again. Reference: / PAYMENTRECONCILIATIONBA / TCH20261223 |
| phone light, phone dark | Long text | text under the button | yes | no | no |
| phone light, phone dark | Long text | runs out of the alert | yes | no | no |
| phone light, phone dark | Wide action | size | 292px × 80px | 292px × 114px | 292px × 120px |
| phone light, phone dark | Wide action | title place | 11px from the start, 73px from the end, 9px down | 11px from the start, 11px from the end, 9px down | 11px from the start, 122px from the end, 9px down |
| phone light, phone dark | Wide action | title lines | Dark mode is now available | Dark mode is now available | Dark mode is now / available |
| phone light, phone dark | Wide action | description place | 11px from the start, 73px from the end, 31px down | 11px from the start, 11px from the end, 31px down | 11px from the start, 122px from the end, 51px down |
| phone light, phone dark | Wide action | description lines | Enable it under your profile / settings to get started. | Enable it under your profile settings to / get started. | Enable it under / your profile settings / to get started. |
| phone light, phone dark | Title only | size | 292px × 38px | 292px × 72px | 292px × 42px |
| phone light, phone dark | Narrow, 240px | description lines | Enable it under / your profile settings / to get started. | Enable it under your profile / settings to get started. | Enable it under your profile / settings to get started. |

## Text at 200%, more contrast and forced colors

[alert.json](alert.json) holds every value. The table shows where the text runs under the button or out of the alert.

| Setting | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| text at 200%, desktop light | Long text; Wide action; Narrow, 240px | none | none |
| text at 200%, desktop dark | Long text; Wide action; Narrow, 240px | none | none |
| text at 200%, phone light | Icon; Destructive; Long text; Wide action; Narrow, 240px | none | none |
| text at 200%, phone dark | Icon; Destructive; Long text; Wide action; Narrow, 240px | none | none |
| more contrast, desktop light | Wide action | none | none |
| more contrast, desktop dark | Wide action | none | none |
| more contrast, phone light | Long text; Wide action | none | none |
| more contrast, phone dark | Long text; Wide action | none | none |
| forced colors, desktop light | Wide action | none | none |
| forced colors, desktop dark | Wide action | none | none |
| forced colors, phone light | Long text; Wide action | none | none |
| forced colors, phone dark | Long text; Wide action | none | none |
