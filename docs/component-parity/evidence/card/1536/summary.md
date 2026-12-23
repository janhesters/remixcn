# Card beside shadcn's Nova, before and after #1536

Captured 2026-12-23T16:46:43.256Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/card, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 5d3a65003. After: f3983a426. Light and dark read the same unless a row names one.

## The recorded differences

Recorded is what RemixCN had when the comparison was made.

| ID | Where | Window | Property | shadcn Nova | Recorded | Before | After |
| --- | --- | --- | --- | --- | --- | --- | --- |
| card-ee206 | rest · root; Lead preview · root: #1; Spacing · root: #1 | desktop | height | 357px | 367px | 359px | 359px |
| card-b0177 | rest · content; Lead preview · content: #1; Spacing · content: #1 | desktop and mobile | height | 138px | 146px | 138px | 138px |
| card-8303e | rest · input; * except rest · input | desktop and mobile | height | 32px | 36px | 32px | 32px |
| card-b5617 | rest · input; * except rest, focus · input | desktop and mobile | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none | none |
| card-89867 | Lead preview · control: Email; Lead preview · control: Password; Spacing · control: Email; Spacing · control: Password; RTL · control: البريد الإلكتروني; RTL · control: كلمة المرور | desktop and mobile | target height | 32px | 36px | 32px | 32px |
| card-07082 | Size · root: #1 | desktop | height | 260.25px | 262.25px | 262.25px | 262.25px |
| card-11388 | Edge to edge · root: #1 | desktop | height | 335px | 337px | 337px | 337px |
| card-f7b09 | Image · root: #1 | desktop | height | 379px | 379.88px | 379.88px | 379.88px |
| card-47c52 | Image · footer: View Event | desktop and mobile | gap | 0px | 8px | 8px | 0px |
| card-0c128 | Size · root: #1 | mobile | height | 340.25px | 302.25px | 342.25px | 342.25px |
| card-5212a | Edge to edge · root: #1 | mobile | height | 355px | 357px | 357px | 357px |
| card-e6a7b | Image · root: #1 | mobile | height | 371.25px | 357.13px | 372.13px | 372.13px |
| card-92fe0 | rest · root; Lead preview · root: #1; Spacing · root: #1 | mobile | height | 399px | 367px | 401px | 401px |
| card-188bd | rest · header; Lead preview · header: #1; Spacing · header: #1 | mobile | height | 108px | 66px | 108px | 108px |
| card-00d66 | rest · title; * except rest, Size, Edge to edge · title | mobile | height | 44px | 22px | 44px | 44px |
| card-c7f01 | rest · description; Lead preview · description: #1; Spacing · description: #1 | mobile | height | 60px | 40px | 60px | 60px |
| card-a7272 | Lead preview · control: Email; Lead preview · control: Password; Lead preview · control: Login; Lead preview · control: Login with Google; Spacing · control: Email; Spacing · control: Password; Spacing · control: Login; Spacing · control: Login with Google; Image · control: View Event; RTL · control: البريد الإلكتروني; RTL · control: كلمة المرور; RTL · control: تسجيل الدخول; RTL · control: تسجيل الدخول باستخدام Google | mobile | target width | 228px | 274px | 226px | 226px |
| card-ce723 | Size · content: #1 | mobile | height | 152px | 112px | 152px | 152px |
| card-6ed6d | Size · control | mobile | target width | 236px | 282px | 234px | 234px |
| card-e34f8 | Image · header: #1 | mobile | height | 128px | 86px | 128px | 128px |
| card-3b0a2 | Image · description: #1 | mobile | height | 80px | 60px | 80px | 80px |
| skeleton-d3e4d | Card · root: #3 | desktop | height | 162px | 160.88px | 160.88px | 160.88px |
| skeleton-04c80 | Card · root: #3 | mobile | height | 128.25px | 154.13px | 127.13px | 127.13px |

## The card's edge, as painted

Read from the pixels across the side of the login card, at two for each CSS pixel. shadcn's ring lies outside the card's box, RemixCN's border inside it.

| Window | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| desktop dark | 1px rgb(33, 33, 33), outside the box | 1px rgb(45, 45, 45), inside the box | 1px rgb(33, 33, 33), inside the box |
| desktop light | 1px rgb(229, 229, 229), outside the box | 1px rgb(230, 230, 230), inside the box | 1px rgb(230, 230, 230), inside the box |
| desktop, forced colors | no edge | 1px rgb(0, 0, 0), inside the box | 1px rgb(0, 0, 0), inside the box |
| mobile dark | 1px rgb(33, 33, 33), outside the box | 1px rgb(45, 45, 45), inside the box | 1px rgb(33, 33, 33), inside the box |
| mobile light | 1px rgb(229, 229, 229), outside the box | 1px rgb(230, 230, 230), inside the box | 1px rgb(230, 230, 230), inside the box |

## The input of With form, an example only RemixCN has

| Window | Before | After |
| --- | --- | --- |
| desktop dark | 36px tall, 8px corners, 6px under its label | 32px tall, 10px corners, 8px under its label |
| desktop light | 36px tall, 8px corners, 6px under its label | 32px tall, 10px corners, 8px under its label |
| mobile dark | 36px tall, 8px corners, 6px under its label | 32px tall, 10px corners, 8px under its label |
| mobile light | 36px tall, 8px corners, 6px under its label | 32px tall, 10px corners, 8px under its label |

## Examples whose picture changed between before and after

| Pictures | Examples |
| --- | --- |
| desktop dark | Lead preview, Size, Spacing, Edge to edge, Image, RTL |
| desktop light | Lead preview, Size, Spacing, Edge to edge, Image, RTL |
| mobile dark | Lead preview, Size, Spacing, Edge to edge, Image, RTL |
| mobile light | Lead preview, Size, Spacing, Edge to edge, Image, RTL |
| own desktop dark | With form, Sizes, With image, Custom spacing |
| own desktop light | With form, Sizes, With image |
| own mobile dark | With form, Sizes, With image, Custom spacing |
| own mobile light | With form, Sizes, With image |
| skeleton desktop dark | Card |
| skeleton desktop light | none |
| skeleton mobile dark | Card |
| skeleton mobile light | none |

## What still differs

Every difference of Card's page and of Skeleton's Card example after the change, with why it stays. A name in code is a reason of [`style-reasons.json`](../../../style-reasons.json) or of Card's [record](../../../styles/card.json).

| ID | Where | Window and theme | Property | shadcn Nova | RemixCN | Reason |
| --- | --- | --- | --- | --- | --- | --- |
| card-ee206 | rest · root; Lead preview · root: #1; Spacing · root: #1 | desktop, light and dark | height | 357px | 359px | Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height |
| card-23425 | every example · root; every example · header; every example · title; * except RTL · description; * except RTL · action; * except RTL · content; * except RTL · footer; * except RTL · label; * except RTL · input; * except RTL · button | desktop and mobile, light and dark | font-family | Geist | Inter | Keep: `font` |
| card-e46ac | every example · root | desktop and mobile, light and dark | border-width | 0px | 1px | Keep: `hairline` |
| card-9a5da | every example · root | desktop and mobile, light and dark | border-style | none | solid | Keep: `hairline` |
| card-bcb8c | every example · root | desktop and mobile, light | border-color | none | rgba(10, 10, 10, 0.1) | Keep: `hairline` |
| card-f9d94 | every example · root | desktop and mobile, light | box-shadow | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px | none | Keep: `hairline` |
| card-69853 | every example · footer | desktop and mobile, light and dark | border-radius | 0px 0px 14px 14px | 0px | Keep: `footer-corner` |
| card-2af49 | every example · input | desktop and mobile, light and dark | padding | 4px 10px | 0px 10px | Keep, from #1491: the height is a minimum, so the text gets the room |
| card-b5d81 | * except Size · button | desktop and mobile, light and dark | padding | 0px 10px | 4px 10px | Keep: `button-padding` |
| card-d10fc | rest · button; focus · button; Lead preview · button: Login; Size · button: Set up scheduled reports; Spacing · button: Login; Edge to edge · button: Accept; Image · button: View Event; RTL · button: تسجيل الدخول | desktop and mobile, light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep: `docs-tokens` |
| card-ae604 | focus · input | desktop and mobile, light | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | none | Keep, row 5: the 2px focus outline, which forced colors keep |
| card-a7174 | focus · input; focus · button | desktop and mobile, light | outline | none | 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| card-f08ff | focus · button | desktop and mobile, light | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | none | Keep: `focus-outline` |
| card-cf606 | * except Image · root; * except Image · header; every example · title; every example · content; every example · label; every example · input; Lead preview · button: Login with Google; Size · button: See what's new; Spacing · button: Login with Google; Edge to edge · button: Decline; RTL · button: #1; Edge to edge · footer: Decline Accept | desktop and mobile, light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep: `docs-tokens` |
| card-e03bd | * except Image · action | desktop and mobile, light | color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep: `docs-tokens` |
| card-2bc79 | Lead preview · control: Sign Up; Lead preview · control: Email; Lead preview · control: Password; Lead preview · control: Login; Lead preview · control: Login with Google; Size · control; Spacing · control: Sign Up; Spacing · control: Email; Spacing · control: Password; Spacing · control: Login; Spacing · control: Login with Google; Edge to edge · control; Image · control: View Event; RTL · control: إنشاء حساب; RTL · control: البريد الإلكتروني; RTL · control: كلمة المرور; RTL · control: تسجيل الدخول; RTL · control: تسجيل الدخول باستخدام Google | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | Keep: `focus-outline` |
| card-c190d | Lead preview · control: Email; Lead preview · control: Password; Spacing · control: Email; Spacing · control: Password; RTL · control: البريد الإلكتروني; RTL · control: كلمة المرور | desktop, light | pressed | border-color rgb(161, 161, 161); box-shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | border-color rgb(161, 161, 161) | Keep: `focus-outline` |
| card-246ba | Lead preview · control: Forgot your password?; Spacing · control: Forgot your password?; RTL · control: نسيت كلمة المرور؟ | desktop and mobile, light | focus ring | outline 1px auto rgba(161, 161, 161, 0.5) offset 1px | outline 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| card-4d193 | Lead preview · control: Login; Size · control: Set up scheduled reports; Spacing · control: Login; Edge to edge · control: Accept; Image · control: View Event; RTL · control: تسجيل الدخول | desktop, light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep: `docs-tokens` |
| card-3846b | Lead preview · control: Login; Spacing · control: Login | desktop, light and dark | click | nothing; focus on itself | nothing; focus on Email | Keep: `validates` |
| card-07082 | Size · root: #1 | desktop, light and dark | height | 260.25px | 262.25px | Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height |
| card-e0cd0 | Size · button | desktop and mobile, light and dark | padding | 0px 10px | 1px 10px | Keep, row 14: the small button's height is a minimum, so a long label can wrap |
| card-8e582 | Spacing · control: 16px; Spacing · control: 20px; Spacing · control: 24px; Spacing · control: 32px | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | Keep, row 5: the 2px focus outline, which forced colors keep |
| card-11388 | Edge to edge · root: #1 | desktop, light and dark | height | 335px | 337px | Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height |
| card-f7b09 | Image · root: #1 | desktop, light and dark | height | 379px | 379.88px | Keep: the border makes the picture 2px narrower, so it's 1.1px shorter at 16:9 |
| card-6cb5f | RTL · description: #1; RTL · action: إنشاء حساب; RTL · content: #1; RTL · footer: #1; RTL · label; RTL · input; RTL · button | desktop and mobile, light and dark | font-family | Noto Sans Arabic | Inter | Keep: `font` |
| card-90123 | RTL · control: نسيت كلمة المرور؟ | desktop and mobile, light and dark | target width | 110px | 94px | Keep: `arabic-font` |
| card-88ea5 | RTL · control: نسيت كلمة المرور؟ | desktop and mobile, light and dark | target height | 30px | 20px | Keep: `arabic-font` |
| card-9fd76 | RTL · control: نسيت كلمة المرور؟ | desktop and mobile, light and dark | target beyond box | 6px 0px 4px 0px | 0px 0px 0px 0px | Keep: `arabic-font` |
| card-e3cda | RTL · control: تسجيل الدخول | desktop, light and dark | click | nothing; focus on itself | nothing; focus on البريد الإلكتروني | Keep: `validates` |
| card-7230a | With form · example; Sizes · example; With image · example; Custom spacing · example | desktop and mobile, light and dark | presence | missing | shown | Keep: `extra-example` |
| card-96d6b | every example · root | desktop and mobile, dark | border-color | none | rgba(245, 245, 245, 0.1) | Keep: `hairline` |
| card-d442a | every example · root | desktop and mobile, dark | box-shadow | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px | none | Keep: `hairline` |
| card-15f1a | focus · input | desktop and mobile, dark | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | none | Keep, row 5: the 2px focus outline, which forced colors keep |
| card-043ef | focus · input; focus · button | desktop and mobile, dark | outline | none | 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| card-83de9 | focus · button | desktop and mobile, dark | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | none | Keep: `focus-outline` |
| card-f11f9 | Lead preview · control: Sign Up; Lead preview · control: Email; Lead preview · control: Password; Lead preview · control: Login; Size · control: Set up scheduled reports; Spacing · control: Sign Up; Spacing · control: Email; Spacing · control: Password; Spacing · control: Login; Edge to edge · control: Accept; Image · control: View Event; RTL · control: إنشاء حساب; RTL · control: البريد الإلكتروني; RTL · control: كلمة المرور; RTL · control: تسجيل الدخول | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | Keep: `focus-outline` |
| card-b4d7e | Lead preview · control: Email; Lead preview · control: Password; Spacing · control: Email; Spacing · control: Password; RTL · control: البريد الإلكتروني; RTL · control: كلمة المرور | desktop, dark | pressed | border-color rgb(115, 115, 115); box-shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | border-color rgb(115, 115, 115) | Keep: `focus-outline` |
| card-a7922 | Lead preview · control: Forgot your password?; Spacing · control: Forgot your password?; RTL · control: نسيت كلمة المرور؟ | desktop and mobile, dark | focus ring | outline 1px auto rgba(116, 116, 116, 0.5) offset 1px | outline 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| card-53f13 | Lead preview · control: Login with Google; Size · control: See what's new; Spacing · control: Login with Google; Edge to edge · control: Decline; RTL · control: تسجيل الدخول باستخدام Google | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | outline 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| card-53a7d | Spacing · control: 16px; Spacing · control: 20px; Spacing · control: 24px; Spacing · control: 32px | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | Keep, row 5: the 2px focus outline, which forced colors keep |
| card-92fe0 | rest · root; Lead preview · root: #1; Spacing · root: #1 | mobile, light and dark | height | 399px | 401px | Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height |
| card-f0312 | Lead preview · control: Login; Spacing · control: Login | mobile, light and dark | tap | nothing; focus on itself | nothing; focus on Email | Keep: `validates` |
| card-0c128 | Size · root: #1 | mobile, light and dark | height | 340.25px | 342.25px | Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height |
| card-5212a | Edge to edge · root: #1 | mobile, light and dark | height | 355px | 357px | Keep: the border's 1px above and below. shadcn's ring adds the same outside its box, so both paint one height |
| card-e6a7b | Image · root: #1 | mobile, light and dark | height | 371.25px | 372.13px | Keep: the border makes the picture 2px narrower, so it's 1.1px shorter at 16:9 |
| card-56f04 | RTL · control: تسجيل الدخول | mobile, light and dark | tap | nothing; focus on itself | nothing; focus on البريد الإلكتروني | Keep: `validates` |
| skeleton-d3e4d | Card · root: #3 | desktop, light and dark | height | 162px | 160.88px | Keep: the border makes the picture 2px narrower, so it's 1.1px shorter at 16:9 |
| skeleton-04c80 | Card · root: #3 | mobile, light and dark | height | 128.25px | 127.13px | Keep: the border makes the picture 2px narrower, so it's 1.1px shorter at 16:9 |
