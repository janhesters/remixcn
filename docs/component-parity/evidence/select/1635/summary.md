# An invalid Select's border beside shadcn's Nova, before and after #1635

Captured 2026-12-27T01:36:11.806Z in Chromium 156.0.8078.4, headless, by [`invalid.ts`](../../../batches/1635/invalid.ts). Reference: https://ui.shadcn.com/docs/components/base/select, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`. Before: `e4e493acd`. After: `55f76b51b`.

`ring` is the trigger's shadow, and `outline` RemixCN's focus outline. The desktop window uses a mouse, the phone touch.

## Desktop, light, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Pressed | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(229, 229, 229); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Released, list open | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(229, 229, 229); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Opened and highlighted with keys | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(229, 229, 229); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) |
| Banana chosen | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) |
| Banana chosen, focus gone | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |

## Desktop, dark, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Pressed | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 255, 255) at 15%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Released, list open | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 255, 255) at 15%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Opened and highlighted with keys | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 255, 255) at 15%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen, focus gone | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |

## Desktop, light, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |
| Pressed | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |
| Released, list open | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |
| Opened and highlighted with keys | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Banana chosen | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Banana chosen, focus gone | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |

## Desktop, dark, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |
| Pressed | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |
| Released, list open | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |
| Opened and highlighted with keys | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen, focus gone | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |

## Desktop, forced colors, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |
| Pressed | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| Released, list open | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| A key highlighted an option | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| Opened and highlighted with keys | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen, focus gone | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |

## Desktop, light, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Pressed | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Released, list open | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Opened and highlighted with keys | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) |
| Banana chosen | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) |
| Banana chosen, focus gone | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |

## Desktop, dark, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Pressed | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Released, list open | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Opened and highlighted with keys | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen, focus gone | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |

## Desktop, light, more contrast, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |
| Pressed | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |
| Released, list open | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |
| Opened and highlighted with keys | border rgb(229, 229, 229); ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen, focus gone | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |

## Desktop, dark, more contrast, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |
| Pressed | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |
| Released, list open | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |
| Opened and highlighted with keys | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen, focus gone | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |

## Desktop, forced colors, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |
| Pressed | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| Released, list open | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| A key highlighted an option | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| Opened and highlighted with keys | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen, focus gone | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |

## Phone, light, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Tapped open | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(229, 229, 229); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(229, 229, 229); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) |
| Opened and highlighted with keys | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(229, 229, 229); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) |
| Banana chosen | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline 2px rgb(231, 0, 11) |
| Banana chosen, focus gone | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none |

## Phone, dark, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Tapped open | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 255, 255) at 15%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 255, 255) at 15%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Opened and highlighted with keys | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 255, 255) at 15%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen, focus gone | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none |

## Phone, light, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |
| Tapped open | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |
| A key highlighted an option | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Closed with a press outside | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Opened and highlighted with keys | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Closed with Escape | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Banana chosen | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline 2px rgb(225, 0, 0) |
| Banana chosen, focus gone | border rgb(231, 0, 11); ring 3px rgb(230, 0, 10) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none | border rgb(225, 0, 0); ring 3px rgb(225, 0, 0) at 20%; outline none |

## Phone, dark, more contrast, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |
| Tapped open | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |
| A key highlighted an option | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Closed with a press outside | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Opened and highlighted with keys | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Closed with Escape | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline 2px rgb(255, 100, 103) |
| Banana chosen, focus gone | border rgb(255, 100, 102) at 50%; ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none | border rgb(255, 100, 103); ring 3px rgb(255, 100, 103) at 40%; outline none |

## Phone, forced colors, Invalid

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |
| Tapped open | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| A key highlighted an option | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Opened and highlighted with keys | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen, focus gone | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |

## Phone, light, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Tapped open | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) |
| Opened and highlighted with keys | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) |
| Banana chosen | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) | border rgb(161, 161, 161); ring none; outline 2px rgb(161, 161, 161) |
| Banana chosen, focus gone | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none | border rgb(229, 229, 229); ring none; outline none |

## Phone, dark, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Tapped open | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Opened and highlighted with keys | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen, focus gone | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(255, 255, 255) at 15%; ring none; outline none |

## Phone, light, more contrast, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |
| Tapped open | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |
| A key highlighted an option | border rgb(229, 229, 229); ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with a press outside | border rgb(229, 229, 229); ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Opened and highlighted with keys | border rgb(229, 229, 229); ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with Escape | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen | border rgb(161, 161, 161); ring 3px rgb(161, 161, 161) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen, focus gone | border rgb(229, 229, 229); ring none; outline none | border rgb(134, 134, 134); ring none; outline none | border rgb(134, 134, 134); ring none; outline none |

## Phone, dark, more contrast, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |
| Tapped open | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |
| A key highlighted an option | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with a press outside | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Opened and highlighted with keys | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Closed with Escape | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen | border rgb(115, 115, 115); ring 3px rgb(116, 116, 116) at 50%; outline none | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) | border rgb(115, 115, 115); ring none; outline 2px rgb(115, 115, 115) |
| Banana chosen, focus gone | border rgb(255, 255, 255) at 15%; ring none; outline none | border rgb(115, 115, 115); ring none; outline none | border rgb(115, 115, 115); ring none; outline none |

## Phone, forced colors, Lead, a valid select

| Step | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| At rest | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |
| Tapped open | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline none |
| A key highlighted an option | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with a press outside | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Opened and highlighted with keys | border rgb(0, 0, 0); ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Closed with Escape | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen | border rgb(5, 0, 73) at 80%; ring none; outline none | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% | border rgb(5, 0, 73) at 80%; ring none; outline 2px rgb(5, 0, 73) at 80% |
| Banana chosen, focus gone | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none | border rgb(0, 0, 0); ring none; outline none |
