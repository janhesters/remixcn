# Select's trigger after a press outside the open list, beside shadcn's Nova, before and after #1659

Captured 2026-12-27T07:56:23.729Z in Chromium 156.0.8078.4, headless, by [`dismissal.ts`](../../../batches/1659/dismissal.ts). Reference: https://ui.shadcn.com/docs/components/base/select, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`. Before: `54a7e50c1`. After: `58e293005`.

`ring` is the trigger's shadow, `outline` RemixCN's focus outline, and `focus` what has focus: the trigger, the list, another control (`elsewhere`) or nothing (`page`). The phone window uses touch, the desktop a mouse.

## Phone, light, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none; focus page | border rgb(229, 229, 229); ring none; outline none; focus page | border rgb(229, 229, 229); ring none; outline none; focus page |
| Closed with a press outside, before any key | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Opened again with a key | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(229, 229, 229); ring none; outline none; focus elsewhere | border rgb(229, 229, 229); ring none; outline none; focus elsewhere | border rgb(229, 229, 229); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |

## Phone, dark, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Opened again with a key | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |

## Phone, light, more contrast, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none; focus page | border rgb(134, 134, 134); ring none; outline none; focus page | border rgb(134, 134, 134); ring none; outline none; focus page |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger |
| Opened again with a key | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(229, 229, 229); ring none; outline none; focus elsewhere | border rgb(134, 134, 134); ring none; outline none; focus elsewhere | border rgb(134, 134, 134); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger |

## Phone, dark, more contrast, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page | border rgb(115, 115, 115); ring none; outline none; focus page | border rgb(115, 115, 115); ring none; outline none; focus page |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger |
| Opened again with a key | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere | border rgb(115, 115, 115); ring none; outline none; focus elsewhere | border rgb(115, 115, 115); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger |

## Phone, forced colors, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page |
| A key highlighted an option | border rgb(5, 0, 73) at 80%; ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Opened again with a key | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then pressed open again | border rgb(5, 0, 73) at 80%; ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |

## Phone, light, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Opened again with a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |

## Phone, dark, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Opened again with a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |

## Phone, light, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus page | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus page |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger |
| Opened again with a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus elsewhere | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger |

## Phone, dark, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus page |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Opened again with a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |

## Phone, forced colors, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page |
| A key highlighted an option | border rgb(5, 0, 73) at 80%; ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Opened again with a key | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then pressed open again | border rgb(5, 0, 73) at 80%; ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |

## Desktop, light, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none; focus page | border rgb(229, 229, 229); ring none; outline none; focus page | border rgb(229, 229, 229); ring none; outline none; focus page |
| Closed with a press outside, before any key | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Opened again with a key | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(229, 229, 229); ring none; outline none; focus elsewhere | border rgb(229, 229, 229); ring none; outline none; focus elsewhere | border rgb(229, 229, 229); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(229, 229, 229); ring none; outline none; focus trigger |

## Desktop, dark, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Opened again with a key | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger |

## Desktop, light, more contrast, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none; focus page | border rgb(134, 134, 134); ring none; outline none; focus page | border rgb(134, 134, 134); ring none; outline none; focus page |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none; focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger |
| Opened again with a key | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(229, 229, 229); ring none; outline none; focus elsewhere | border rgb(134, 134, 134); ring none; outline none; focus elsewhere | border rgb(134, 134, 134); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(229, 229, 229); ring none; outline none; focus list | border rgb(134, 134, 134); ring none; outline none; focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none; focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger | border rgb(134, 134, 134); ring none; outline none; focus trigger |

## Desktop, dark, more contrast, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none; focus page | border rgb(115, 115, 115); ring none; outline none; focus page | border rgb(115, 115, 115); ring none; outline none; focus page |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger |
| Opened again with a key | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 255, 255) at 15%; ring none; outline none; focus elsewhere | border rgb(115, 115, 115); ring none; outline none; focus elsewhere | border rgb(115, 115, 115); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 255, 255) at 15%; ring none; outline none; focus list | border rgb(115, 115, 115); ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger | border rgb(115, 115, 115); ring none; outline none; focus trigger |

## Desktop, forced colors, Valid (the lead example)

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page |
| A key highlighted an option | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Opened again with a key | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then pressed open again | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |

## Desktop, light, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Opened again with a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger |

## Desktop, dark, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Opened again with a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |

## Desktop, light, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus page | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus page | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus page |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger |
| Opened again with a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus elsewhere | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus elsewhere | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus list | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none; focus trigger |

## Desktop, dark, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus page | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus page |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Opened again with a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103); focus trigger |
| Closed with a press outside, then pressed open again | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus list | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none; focus trigger |

## Desktop, forced colors, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page | border rgb(0, 0, 0); ring none; outline none; focus page |
| A key highlighted an option | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Opened again with a key | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then Tab to the next control | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere | border rgb(0, 0, 0); ring none; outline none; focus elsewhere |
| Shift+Tab back to the trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80%; focus trigger |
| Closed with a press outside, then pressed open again | border rgb(0, 0, 0); ring none; outline none; focus list | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
| Closed with a press outside, without a key | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger | border rgb(5, 0, 73) at 80%; ring none; outline none; focus trigger |
