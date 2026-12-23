# Example frames beside shadcn's Nova, before and after #1482

Captured 2026-12-23T14:23:12.449Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 50ad1aae5. After: 87ff7b192.

## Command while filtering

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| The lead at rest, then with "cal" typed | 312, then 312 | 311, then 146 | 312, then 312 |

## The folded frame, what still differs

| Part | Page, state and view | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| View Code size | all | 101 × 32 | 93.5 × 34 | 93.5 × 32 |

## The folded frame, what matches

| Part | Page, state and view | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| code box border | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | 1px 0px 0px rgb(229, 229, 229) | none | 1px 0px 0px rgb(229, 229, 229) |
| code box border | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | 1px 0px 0px rgb(245, 255, 255) 10% | none | 1px 0px 0px rgb(245, 255, 255) 10% |
| code box fill | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | rgb(22, 22, 22) | none | rgb(22, 22, 22) |
| code box fill | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | rgb(248, 248, 248) | none | rgb(248, 248, 248) |
| code box padding | all | 0px | 0px | 0px |
| code box radius | all | 0px 0px 18px 18px | 0px | 0px 0px 18px 18px |
| code box shadow | all | none | none | none |
| code box size | button, folded, mobile-dark; button, folded, mobile-light; card, folded, mobile-dark; card, folded, mobile-light; checkbox, folded, mobile-dark; checkbox, folded, mobile-light; input, folded, mobile-dark; input, folded, mobile-light; select, folded, mobile-dark; select, folded, mobile-light | 340 × 108.5 | 342 × 138 | 340 × 108.5 |
| code box size | button, folded, desktop-dark; button, folded, desktop-light; card, folded, desktop-dark; card, folded, desktop-light; checkbox, folded, desktop-dark; checkbox, folded, desktop-light; input, folded, desktop-dark; input, folded, desktop-light; select, folded, desktop-dark; select, folded, desktop-light | 638 × 108.5 | 640 × 138 | 638 × 108.5 |
| code padding | all | 14px 0px | 16px | 14px 0px |
| code size | button, folded, mobile-dark; button, folded, mobile-light; card, folded, mobile-dark; card, folded, mobile-light; checkbox, folded, mobile-dark; checkbox, folded, mobile-light; input, folded, mobile-dark; input, folded, mobile-light; select, folded, mobile-dark; select, folded, mobile-light | 340 × 107.5 | 340 × 128 | 340 × 107.5 |
| code size | button, folded, desktop-dark; button, folded, desktop-light; card, folded, desktop-dark; card, folded, desktop-light; checkbox, folded, desktop-dark; checkbox, folded, desktop-light; input, folded, desktop-dark; input, folded, desktop-light; select, folded, desktop-dark; select, folded, desktop-light | 638 × 107.5 | 638 × 128 | 638 × 107.5 |
| code text | all | 14px / 24.5px, 400 | 14px / 22.75px, 400 | 14px / 24.5px, 400 |
| copy button | all | none | none | none |
| frame border | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | 1px rgb(229, 229, 229) | none | 1px rgb(229, 229, 229) |
| frame border | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | 1px rgb(245, 255, 255) 10% | none | 1px rgb(245, 255, 255) 10% |
| frame fill | all | none | none | none |
| frame padding | all | 0px | none | 0px |
| frame radius | all | 18px | none | 18px |
| frame shadow | all | none | none | none |
| frame size | button, folded, mobile-dark; button, folded, mobile-light; input, folded, mobile-dark; input, folded, mobile-light; select, folded, mobile-dark; select, folded, mobile-light | 342 × 398.5 | none | 342 × 398.5 |
| frame size | checkbox, folded, mobile-dark; checkbox, folded, mobile-light | 342 × 430.5 | none | 342 × 430.5 |
| frame size | card, folded, mobile-dark; card, folded, mobile-light | 342 × 590.5 | none | 342 × 590.5 |
| frame size | button, folded, desktop-dark; button, folded, desktop-light; input, folded, desktop-dark; input, folded, desktop-light; select, folded, desktop-dark; select, folded, desktop-light | 640 × 398.5 | none | 640 × 398.5 |
| frame size | checkbox, folded, desktop-dark; checkbox, folded, desktop-light | 640 × 430.5 | none | 640 × 430.5 |
| frame size | card, folded, desktop-dark; card, folded, desktop-light | 640 × 590.5 | none | 640 × 590.5 |
| line number | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | 64px wide, 24px after, rgb(116, 116, 116) | none | 64px wide, 24px after, rgb(116, 116, 116) |
| line number | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | 64px wide, 24px after, rgb(164, 164, 164) | none | 64px wide, 24px after, rgb(164, 164, 164) |
| line padding | all | 1px 0px | none | 1px 0px |
| line size | all | 26.5 high | none | 26.5 high |
| line | all | none | none | none |
| preview border | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | none | 1px rgb(229, 229, 229) | none |
| preview border | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | none | 1px rgb(245, 255, 255) 10% | none |
| preview fill | all | none | none | none |
| preview padding | button, folded, mobile-dark; button, folded, mobile-light; card, folded, mobile-dark; card, folded, mobile-light; checkbox, folded, mobile-dark; checkbox, folded, mobile-light; input, folded, mobile-dark; input, folded, mobile-light; select, folded, mobile-dark; select, folded, mobile-light | 40px | 16px | 40px |
| preview padding | button, folded, desktop-dark; button, folded, desktop-light; card, folded, desktop-dark; card, folded, desktop-light; checkbox, folded, desktop-dark; checkbox, folded, desktop-light; input, folded, desktop-dark; input, folded, desktop-light; select, folded, desktop-dark; select, folded, desktop-light | 40px | 24px | 40px |
| preview radius | all | 0px | 10px | 0px |
| preview shadow | all | none | none | none |
| preview size | button, folded, mobile-dark; button, folded, mobile-light; input, folded, mobile-dark; input, folded, mobile-light; select, folded, mobile-dark; select, folded, mobile-light | 340 × 288 | 342 × 288 | 340 × 288 |
| preview size | checkbox, folded, mobile-dark; checkbox, folded, mobile-light | 340 × 320 | 342 × 305.8 | 340 × 320 |
| preview size | card, folded, mobile-dark; card, folded, mobile-light | 340 × 480 | 342 × 393 | 340 × 480 |
| preview size | button, folded, desktop-dark; button, folded, desktop-light; input, folded, desktop-dark; input, folded, desktop-light; select, folded, desktop-dark; select, folded, desktop-light | 638 × 288 | 640 × 288 | 638 × 288 |
| preview size | checkbox, folded, desktop-dark; checkbox, folded, desktop-light | 638 × 320 | 640 × 288 | 638 × 320 |
| preview size | card, folded, desktop-dark; card, folded, desktop-light | 638 × 480 | 640 × 409 | 638 × 480 |
| View Code border | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| View Code border | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | 1px rgb(255, 255, 255) 15% | 1px rgb(245, 255, 255) 10% | 1px rgb(255, 255, 255) 15% |
| View Code fill | button, folded, desktop-dark; button, folded, mobile-dark; card, folded, desktop-dark; card, folded, mobile-dark; checkbox, folded, desktop-dark; checkbox, folded, mobile-dark; input, folded, desktop-dark; input, folded, mobile-dark; select, folded, desktop-dark; select, folded, mobile-dark | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| View Code fill | button, folded, desktop-light; button, folded, mobile-light; card, folded, desktop-light; card, folded, mobile-light; checkbox, folded, desktop-light; checkbox, folded, mobile-light; input, folded, desktop-light; input, folded, mobile-light; select, folded, desktop-light; select, folded, mobile-light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| View Code padding | all | 0px 12px | 6px 12px | 0px 12px |
| View Code radius | all | 10px | 8px | 10px |
| View Code shadow | all | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none |
| View Code text | all | 14px / 20px, 500 | 14px / 20px, 500 | 14px / 20px, 500 |

## The open frame, what still differs

| Part | Page, state and view | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| code box size | card, open, mobile-dark; card, open, mobile-light | 340 × 289 | 342 × 255.3 | 340 × 214.5 |
| code box size | card, open, desktop-dark; card, open, desktop-light | 638 × 289 | 640 × 255.3 | 638 × 214.5 |
| code size | card, open, mobile-dark; card, open, mobile-light | 340 × 288 | 340 × 179.3 | 340 × 213.5 |
| code size | card, open, desktop-dark; card, open, desktop-light | 638 × 288 | 638 × 179.3 | 638 × 213.5 |
| copy button border | all | none | 1px none | 1px none |
| copy button padding | all | 0px | 4px 0px | 4px 0px |
| frame size | card, open, mobile-dark; card, open, mobile-light | 342 × 771 | none | 342 × 696.5 |
| frame size | card, open, desktop-dark; card, open, desktop-light | 640 × 771 | none | 640 × 696.5 |

## The open frame, what matches

| Part | Page, state and view | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| code box border | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | 1px 0px 0px rgb(229, 229, 229) | none | 1px 0px 0px rgb(229, 229, 229) |
| code box border | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | 1px 0px 0px rgb(245, 255, 255) 10% | none | 1px 0px 0px rgb(245, 255, 255) 10% |
| code box fill | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | rgb(22, 22, 22) | none | rgb(22, 22, 22) |
| code box fill | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | rgb(248, 248, 248) | none | rgb(248, 248, 248) |
| code box padding | all | 0px | 0px | 0px |
| code box radius | all | 0px 0px 18px 18px | 0px | 0px 0px 18px 18px |
| code box shadow | all | none | none | none |
| code box size | button, open, mobile-dark; button, open, mobile-light | 340 × 289 | 342 × 346.3 | 340 × 289 |
| code box size | checkbox, open, mobile-dark; checkbox, open, mobile-light; input, open, mobile-dark; input, open, mobile-light; select, open, mobile-dark; select, open, mobile-light | 340 × 289 | 342 × 460 | 340 × 289 |
| code box size | button, open, desktop-dark; button, open, desktop-light | 638 × 289 | 640 × 346.3 | 638 × 289 |
| code box size | checkbox, open, desktop-dark; checkbox, open, desktop-light; input, open, desktop-dark; input, open, desktop-light; select, open, desktop-dark; select, open, desktop-light | 638 × 289 | 640 × 460 | 638 × 289 |
| code padding | all | 14px 0px | 8px 12px 12px | 14px 0px |
| code size | button, open, mobile-dark; button, open, mobile-light | 340 × 288 | 340 × 270.3 | 340 × 288 |
| code size | checkbox, open, mobile-dark; checkbox, open, mobile-light; input, open, mobile-dark; input, open, mobile-light; select, open, mobile-dark; select, open, mobile-light | 340 × 288 | 340 × 384 | 340 × 288 |
| code size | button, open, desktop-dark; button, open, desktop-light | 638 × 288 | 638 × 270.3 | 638 × 288 |
| code size | checkbox, open, desktop-dark; checkbox, open, desktop-light; input, open, desktop-dark; input, open, desktop-light; select, open, desktop-dark; select, open, desktop-light | 638 × 288 | 638 × 384 | 638 × 288 |
| code text | all | 14px / 24.5px, 400 | 14px / 22.75px, 400 | 14px / 24.5px, 400 |
| copy button fill | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | rgb(22, 22, 22) | none | rgb(22, 22, 22) |
| copy button fill | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | rgb(248, 248, 248) | none | rgb(248, 248, 248) |
| copy button radius | all | 8px | 8px | 8px |
| copy button shadow | all | none | none | none |
| copy button size | all | 28 × 28 | 24 × 24 | 28 × 28 |
| frame border | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | 1px rgb(229, 229, 229) | none | 1px rgb(229, 229, 229) |
| frame border | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | 1px rgb(245, 255, 255) 10% | none | 1px rgb(245, 255, 255) 10% |
| frame fill | all | none | none | none |
| frame padding | all | 0px | none | 0px |
| frame radius | all | 18px | none | 18px |
| frame shadow | all | none | none | none |
| frame size | button, open, mobile-dark; button, open, mobile-light; input, open, mobile-dark; input, open, mobile-light; select, open, mobile-dark; select, open, mobile-light | 342 × 579 | none | 342 × 579 |
| frame size | checkbox, open, mobile-dark; checkbox, open, mobile-light | 342 × 611 | none | 342 × 611 |
| frame size | button, open, desktop-dark; button, open, desktop-light; input, open, desktop-dark; input, open, desktop-light; select, open, desktop-dark; select, open, desktop-light | 640 × 579 | none | 640 × 579 |
| frame size | checkbox, open, desktop-dark; checkbox, open, desktop-light | 640 × 611 | none | 640 × 611 |
| line number | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | 64px wide, 24px after, rgb(116, 116, 116) | 24px wide, 0px after, rgb(115, 115, 115) | 64px wide, 24px after, rgb(116, 116, 116) |
| line number | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | 64px wide, 24px after, rgb(164, 164, 164) | 24px wide, 0px after, rgb(161, 161, 161) | 64px wide, 24px after, rgb(164, 164, 164) |
| line padding | all | 1px 0px | 0px 12px | 1px 0px |
| line size | all | 26.5 high | 22.8 high | 26.5 high |
| preview border | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | none | 1px rgb(229, 229, 229) | none |
| preview border | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | none | 1px rgb(245, 255, 255) 10% | none |
| preview fill | all | none | none | none |
| preview padding | button, open, mobile-dark; button, open, mobile-light; card, open, mobile-dark; card, open, mobile-light; checkbox, open, mobile-dark; checkbox, open, mobile-light; input, open, mobile-dark; input, open, mobile-light; select, open, mobile-dark; select, open, mobile-light | 40px | 16px | 40px |
| preview padding | button, open, desktop-dark; button, open, desktop-light; card, open, desktop-dark; card, open, desktop-light; checkbox, open, desktop-dark; checkbox, open, desktop-light; input, open, desktop-dark; input, open, desktop-light; select, open, desktop-dark; select, open, desktop-light | 40px | 24px | 40px |
| preview radius | all | 0px | 10px | 0px |
| preview shadow | all | none | none | none |
| preview size | button, open, mobile-dark; button, open, mobile-light; input, open, mobile-dark; input, open, mobile-light; select, open, mobile-dark; select, open, mobile-light | 340 × 288 | 342 × 288 | 340 × 288 |
| preview size | checkbox, open, mobile-dark; checkbox, open, mobile-light | 340 × 320 | 342 × 305.8 | 340 × 320 |
| preview size | card, open, mobile-dark; card, open, mobile-light | 340 × 480 | 342 × 393 | 340 × 480 |
| preview size | button, open, desktop-dark; button, open, desktop-light; input, open, desktop-dark; input, open, desktop-light; select, open, desktop-dark; select, open, desktop-light | 638 × 288 | 640 × 288 | 638 × 288 |
| preview size | checkbox, open, desktop-dark; checkbox, open, desktop-light | 638 × 320 | 640 × 288 | 638 × 320 |
| preview size | card, open, desktop-dark; card, open, desktop-light | 638 × 480 | 640 × 409 | 638 × 480 |
| View Code border | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | none | 1px rgb(229, 229, 229) | none |
| View Code border | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | none | 1px rgb(245, 255, 255) 10% | none |
| View Code fill | button, open, desktop-dark; button, open, mobile-dark; card, open, desktop-dark; card, open, mobile-dark; checkbox, open, desktop-dark; checkbox, open, mobile-dark; input, open, desktop-dark; input, open, mobile-dark; select, open, desktop-dark; select, open, mobile-dark | none | rgb(10, 10, 10) | none |
| View Code fill | button, open, desktop-light; button, open, mobile-light; card, open, desktop-light; card, open, mobile-light; checkbox, open, desktop-light; checkbox, open, mobile-light; input, open, desktop-light; input, open, mobile-light; select, open, desktop-light; select, open, mobile-light | none | rgb(255, 255, 255) | none |
| View Code padding | all | none | 6px 12px | none |
| View Code radius | all | none | 8px | none |
| View Code shadow | all | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none |
| View Code size | all | none | 92.2 × 34 | none |
| View Code text | all | none | 14px / 20px, 500 | none |
| View Code | all | none | none | none |

## Every shared preview

On 64 component pages, in both windows, 966 previews show on both sites. Of these, 964 have the reference's padding and 838 its padding and height too. These differ:

| Window | Example | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| desktop | trace, Description | 156 high, 40px padding | 288 high, 24px padding | 196 high, 40px padding |
| desktop | code-block, Header | 231 high, 40px padding | 288 high, 24px padding | 270.5 high, 40px padding |
| desktop | attachment, Trigger | 234 high, 40px padding | 288 high, 24px padding | 304 high, 40px padding |
| desktop | trace, Open State | 255 high, 40px padding | 288 high, 24px padding | 253 high, 40px padding |
| desktop | code-block, Floating Actions | 271.3 high, 40px padding | 288 high, 24px padding | 128.8 high, 40px padding |
| desktop | code-block, Destructive; code-block, Diff | 276.5 high, 40px padding | 288 high, 24px padding | 247.8 high, 40px padding |
| desktop | code-block, Syntax Highlighting | 276.5 high, 40px padding | 288 high, 24px padding | 316 high, 40px padding |
| desktop | bubble, Popover; bubble, Tooltip | 281.5 high, 40px padding | 288 high, 24px padding | 273.5 high, 40px padding |
| desktop | chart, Tooltip | 288 high, 40px padding | 324 high, 24px padding | 306 high, 40px padding |
| desktop | scroll-area, Horizontal | 288 high, 40px padding | 508 high, 24px padding | 538 high, 40px padding |
| desktop | code-block, RTL | 288 high, 40px padding | 649.5 high, 24px padding | 679.5 high, 40px padding |
| desktop | code-block, Line Numbers | 294 high, 40px padding | 394.5 high, 24px padding | 424.5 high, 40px padding |
| desktop | message, Group | 296.3 high, 40px padding | 288 high, 24px padding | 288.3 high, 40px padding |
| desktop | code-block, Wrap | 296.5 high, 40px padding | 322.8 high, 24px padding | 352.8 high, 40px padding |
| desktop | trace, Whole Turn | 304.8 high, 40px padding | 288 high, 24px padding | 301.5 high, 40px padding |
| desktop | code-block, Height | 308 high, 40px padding | 288 high, 24px padding | 306 high, 40px padding |
| desktop | code-block, Highlighted Lines | 316.8 high, 40px padding | 394.5 high, 24px padding | 424.5 high, 40px padding |
| desktop | code-block, Trace | 317 high, 40px padding | 302.5 high, 24px padding | 332.5 high, 40px padding |
| desktop | chart, Add a Grid; chart, Add an Axis; chart, Add Legend; chart, Add Tooltip; chart, Your First Chart | 320 high, 40px padding | 381.9 high, 24px padding | 345.9 high, 40px padding |
| desktop | code-block, Terminal Output | 322 high, 40px padding | 288 high, 24px padding | 316 high, 40px padding |
| desktop | code-block, Basic | 339.5 high, 40px padding | 288 high, 24px padding | 288 high, 40px padding |
| desktop | bubble, Alignment | 343 high, 40px padding | 305 high, 24px padding | 335 high, 40px padding |
| desktop | attachment, Image | 347.5 high, 40px padding | 331 high, 24px padding | 361 high, 40px padding |
| desktop | code-block, Tabs | 362 high, 40px padding | 462.5 high, 24px padding | 492.5 high, 40px padding |
| desktop | code-block, Actions | 367.5 high, 40px padding | 308.8 high, 24px padding | 338.8 high, 40px padding |
| desktop | code-block, Size | 371 high, 40px padding | 333 high, 24px padding | 363 high, 40px padding |
| desktop | message, Header and Footer | 372.3 high, 40px padding | 334.3 high, 24px padding | 364.3 high, 40px padding |
| desktop | code-block, Start Line | 390.3 high, 40px padding | 288 high, 24px padding | 316 high, 40px padding |
| desktop | message, Actions | 396.3 high, 40px padding | 358.3 high, 24px padding | 388.3 high, 40px padding |
| desktop | bubble, Links and Buttons | 403 high, 40px padding | 357 high, 24px padding | 387 high, 40px padding |
| desktop | code-block, Max Height; code-block, Show More | 412 high, 40px padding | 376 high, 24px padding | 406 high, 40px padding |
| desktop | code-block, Lead preview | 435.8 high, 40px padding | 422.5 high, 24px padding | 452.5 high, 40px padding |
| desktop | chart, Lead preview | 437 high, 0px padding | 481 high, 24px padding | 511 high, 40px padding |
| desktop | direction, Lead preview | 437 high, 40px padding | 445 high, 24px padding | 475 high, 40px padding |
| desktop | data-table, RTL | 450.5 high, 40px 32px padding | 452.5 high, 24px padding | 482.5 high, 40px 32px padding |
| desktop | data-table, Lead preview | 450.7 high, 40px 32px padding | 452.5 high, 24px padding | 482.5 high, 40px 32px padding |
| desktop | code-block, Typeset | 453.3 high, 40px padding | 443 high, 24px padding | 473 high, 40px padding |
| desktop | bubble, Show More / Collapsible | 466 high, 40px padding | 428 high, 24px padding | 458 high, 40px padding |
| desktop | code-block, Languages | 474 high, 40px padding | 426 high, 24px padding | 456 high, 40px padding |
| desktop | message, Avatar | 479.3 high, 40px padding | 433.3 high, 24px padding | 463.3 high, 40px padding |
| desktop | attachment, Lead preview | 487.5 high, 40px padding | 471 high, 24px padding | 501 high, 40px padding |
| desktop | bubble, Bubble Group | 502.5 high, 40px padding | 452.5 high, 24px padding | 482.5 high, 40px padding |
| desktop | trace, Lead preview | 515.8 high, 40px padding | 445.8 high, 24px padding | 475.8 high, 40px padding |
| desktop | code-block, Message | 537.8 high, 40px padding | 315.8 high, 24px padding | 345.8 high, 40px padding |
| desktop | bubble, Reactions | 544.5 high, 40px padding | 498.5 high, 24px padding | 528.5 high, 40px padding |
| desktop | bubble, Lead preview | 549.3 high, 40px padding | 499.3 high, 24px padding | 529.3 high, 40px padding |
| desktop | message, Lead preview | 549.8 high, 40px padding | 499.8 high, 24px padding | 529.8 high, 40px padding |
| desktop | message, Attachment | 593.8 high, 40px padding | 551.8 high, 24px padding | 581.8 high, 40px padding |
| desktop | code-block, Markdown | 612.3 high, 40px padding | 544.7 high, 24px padding | 574.7 high, 40px padding |
| desktop | field, RTL | 691.3 high, 24px padding | 797.3 high, 24px padding | 795.3 high, 24px padding |
| desktop | label, Label in Field | 704 high, 40px padding | 749.3 high, 24px padding | 731.3 high, 40px padding |
| desktop | bubble, Variants | 971.3 high, 40px padding | 918.4 high, 24px padding | 948.4 high, 40px padding |
| mobile | trace, Dialog | 100 high, 40px padding | 288 high, 16px padding | 120 high, 40px padding |
| mobile | bubble, Variants | 1153.3 high, 40px padding | 1061.7 high, 16px padding | 1130.4 high, 40px padding |
| mobile | trace, Description | 156 high, 40px padding | 288 high, 16px padding | 216 high, 40px padding |
| mobile | trace, Commit | 160 high, 40px padding | 288 high, 16px padding | 220 high, 40px padding |
| mobile | trace, Chain of Thought | 188 high, 40px padding | 288 high, 16px padding | 228 high, 40px padding |
| mobile | trace, Sources | 188 high, 40px padding | 288 high, 16px padding | 268 high, 40px padding |
| mobile | code-block, Header | 231 high, 40px padding | 288 high, 16px padding | 270.5 high, 40px padding |
| mobile | attachment, Trigger | 234 high, 40px padding | 288 high, 16px padding | 317 high, 40px padding |
| mobile | trace, Open State | 255 high, 40px padding | 288 high, 16px padding | 253 high, 40px padding |
| mobile | code-block, Floating Actions | 271.3 high, 40px padding | 288 high, 16px padding | 128.8 high, 40px padding |
| mobile | code-block, Diff | 276.5 high, 40px padding | 288 high, 16px padding | 247.8 high, 40px padding |
| mobile | code-block, Syntax Highlighting | 276.5 high, 40px padding | 288 high, 16px padding | 316 high, 40px padding |
| mobile | bubble, Popover | 281.5 high, 40px padding | 288 high, 16px padding | 273.5 high, 40px padding |
| mobile | field, Choice Card | 288 high, 40px padding | 288 high, 16px padding | 296.5 high, 40px padding |
| mobile | carousel, API | 288 high, 40px padding | 288 high, 16px padding | 308 high, 40px padding |
| mobile | empty, RTL | 288 high, 40px padding | 295.5 high, 16px padding | 293.5 high, 40px padding |
| mobile | chart, Tooltip | 288 high, 40px padding | 445 high, 16px padding | 443 high, 40px padding |
| mobile | scroll-area, Horizontal | 288 high, 40px padding | 492 high, 16px padding | 538 high, 40px padding |
| mobile | code-block, RTL | 288 high, 40px padding | 633.5 high, 16px padding | 679.5 high, 40px padding |
| mobile | code-block, Line Numbers | 294 high, 40px padding | 378.5 high, 16px padding | 424.5 high, 40px padding |
| mobile | accordion, Basic | 300 high, 40px padding | 288 high, 16px padding | 334 high, 40px padding |
| mobile | accordion, Borders | 300 high, 40px padding | 294 high, 16px padding | 356 high, 40px padding |
| mobile | code-block, Height | 308 high, 40px padding | 288 high, 16px padding | 306 high, 40px padding |
| mobile | code-block, Highlighted Lines | 316.8 high, 40px padding | 378.5 high, 16px padding | 424.5 high, 40px padding |
| mobile | bubble, Tooltip | 327 high, 40px padding | 288 high, 16px padding | 319 high, 40px padding |
| mobile | code-block, Basic | 339.5 high, 40px padding | 288 high, 16px padding | 288 high, 40px padding |
| mobile | code-block, Destructive | 344.8 high, 40px padding | 288 high, 16px padding | 338.8 high, 40px padding |
| mobile | attachment, Image | 347.5 high, 40px padding | 315 high, 16px padding | 361 high, 40px padding |
| mobile | trace, Whole Turn | 348.2 high, 40px padding | 288 high, 16px padding | 341.5 high, 40px padding |
| mobile | code-block, Tabs | 362 high, 40px padding | 446.5 high, 16px padding | 492.5 high, 40px padding |
| mobile | message, Group | 364.5 high, 40px padding | 288 high, 16px padding | 356.5 high, 40px padding |
| mobile | code-block, Trace | 375.5 high, 40px padding | 288 high, 16px padding | 371.5 high, 40px padding |
| mobile | card, Edge to edge | 384 high, 40px padding | 391 high, 16px padding | 389 high, 40px padding |
| mobile | code-block, Wrap | 387.5 high, 40px padding | 352.3 high, 16px padding | 443.8 high, 40px padding |
| mobile | bubble, Alignment | 388.5 high, 40px padding | 311.8 high, 16px padding | 380.5 high, 40px padding |
| mobile | code-block, Start Line | 390.3 high, 40px padding | 288 high, 16px padding | 316 high, 40px padding |
| mobile | message, Header and Footer | 395 high, 40px padding | 318.3 high, 16px padding | 387 high, 40px padding |
| mobile | code-block, Max Height; code-block, Show More | 412 high, 40px padding | 360 high, 16px padding | 406 high, 40px padding |
| mobile | questionnaire, Freeform Answer | 420 high, 16px padding | 426.5 high, 16px padding | 424.5 high, 16px padding |
| mobile | accordion, Card | 435 high, 40px padding | 428 high, 16px padding | 510 high, 40px padding |
| mobile | code-block, Terminal Output | 435.8 high, 40px padding | 361 high, 16px padding | 498 high, 40px padding |
| mobile | code-block, Lead preview | 435.8 high, 40px padding | 406.5 high, 16px padding | 472.5 high, 40px padding |
| mobile | chart, Lead preview | 440.9 high, 0px padding | 488 high, 16px padding | 534 high, 40px padding |
| mobile | message, Actions | 441.8 high, 40px padding | 365 high, 16px padding | 433.8 high, 40px padding |
| mobile | bubble, Links and Buttons | 448.5 high, 40px padding | 341 high, 16px padding | 432.5 high, 40px padding |
| mobile | data-table, RTL | 450.5 high, 40px 16px padding | 474.5 high, 16px padding | 520.5 high, 40px 16px padding |
| mobile | data-table, Lead preview | 455.7 high, 40px 16px padding | 474.5 high, 16px padding | 520.5 high, 40px 16px padding |
| mobile | code-block, Size | 458.8 high, 40px padding | 317 high, 16px padding | 363 high, 40px padding |
| mobile | code-block, Languages | 474 high, 40px padding | 410 high, 16px padding | 456 high, 40px padding |
| mobile | direction, Lead preview | 479 high, 40px padding | 429 high, 16px padding | 517 high, 40px padding |
| mobile | attachment, Lead preview | 487.5 high, 40px padding | 455 high, 16px padding | 501 high, 40px padding |
| mobile | attachment, States | 498 high, 40px padding | 452 high, 16px padding | 527 high, 40px padding |
| mobile | code-block, Actions | 504 high, 40px padding | 338.3 high, 16px padding | 452.5 high, 40px padding |
| mobile | bubble, Show More / Collapsible | 511.5 high, 40px padding | 412 high, 16px padding | 503.5 high, 40px padding |
| mobile | input, Form | 512 high, 40px padding | 468 high, 16px padding | 566.3 high, 40px padding |
| mobile | bubble, Bubble Group | 570.8 high, 40px padding | 482 high, 16px padding | 550.8 high, 40px padding |
| mobile | code-block, Message | 580.5 high, 40px padding | 342.5 high, 16px padding | 408.5 high, 40px padding |
| mobile | message, Avatar | 593 high, 40px padding | 485.5 high, 16px padding | 599.8 high, 40px padding |
| mobile | trace, Lead preview | 598 high, 40px padding | 489.3 high, 16px padding | 578 high, 40px padding |
| mobile | bubble, Reactions | 635.5 high, 40px padding | 528 high, 16px padding | 619.5 high, 40px padding |
| mobile | message, Attachment | 639.3 high, 40px padding | 558.5 high, 16px padding | 627.3 high, 40px padding |
| mobile | message-scroller, Animating New Messages | 640 high, 16px padding | 722 high, 16px padding | 624 high, 16px padding |
| mobile | bubble, Lead preview | 640.3 high, 40px padding | 551.5 high, 16px padding | 620.3 high, 40px padding |
| mobile | message, Lead preview | 640.8 high, 40px padding | 529.3 high, 16px padding | 620.8 high, 40px padding |
| mobile | code-block, Typeset | 656.8 high, 40px padding | 455 high, 16px padding | 501 high, 40px padding |
| mobile | field, RTL | 691.3 high, 24px padding | 781.3 high, 16px padding | 795.3 high, 24px padding |
| mobile | code-block, Markdown | 695 high, 40px padding | 591.5 high, 16px padding | 637.5 high, 40px padding |
| mobile | label, Label in Field | 704 high, 40px padding | 754.3 high, 16px padding | 773.3 high, 40px padding |
