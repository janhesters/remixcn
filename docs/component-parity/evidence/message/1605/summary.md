# Message's icons beside shadcn's Nova, before and after #1605

Captured 2026-12-24T17:57:58.381Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/preview/base/message-example?preset=b0, and https://ui.shadcn.com/docs/components/base/message for the examples, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: a6e4b8789. After: 4172bfe27.

## The symbols

Whether each icon's shapes equal Lucide's. shadcn's example has no icon behind its image, so that row's reference is Lucide's `image` from lucide-react 0.474.0.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Copy | Lucide's copy | Lucide's copy | Lucide's copy |
| Like | Lucide's thumbs-up | Own drawing | Lucide's thumbs-up |
| Dislike | Lucide's thumbs-down | Own drawing | Lucide's thumbs-down |
| Retry | Lucide's refresh-ccw | Own drawing | Lucide's refresh-ccw |
| File | Lucide's file-text | Own drawing | Lucide's file-text |
| Download | Lucide's download | Own drawing | Lucide's download |
| Failed image | Lucide's image | Own drawing | Lucide's image |

## Pixels that differ from Nova

Each picture of the column, or of its buttons, in one font.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| focus desktop dark | - | 11347 of 62720 | 9692 of 62720 |
| focus desktop light | - | 11291 of 62720 | 9647 of 62720 |
| focus mobile dark | - | 11347 of 62720 | 9692 of 62720 |
| focus mobile light | - | 11291 of 62720 | 9647 of 62720 |
| forced desktop dark | - | 2619 of 857600 | 0 of 857600 |
| forced desktop light | - | 2619 of 857600 | 0 of 857600 |
| forced mobile dark | - | 2619 of 836160 | 0 of 836160 |
| forced mobile light | - | 2619 of 836160 | 0 of 836160 |
| hover desktop dark | - | 1669 of 62720 | 0 of 62720 |
| hover desktop light | - | 1668 of 62720 | 0 of 62720 |
| rest desktop dark | - | 2602 of 857600 | 0 of 857600 |
| rest desktop light | - | 2595 of 857600 | 0 of 857600 |
| rest mobile dark | - | 2602 of 836160 | 0 of 836160 |
| rest mobile light | - | 2595 of 836160 | 0 of 836160 |

## Sizes, places, colors, borders and corners that differ

Of 86 readings, the ones where the three don't agree. message-icons.json has them all.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |

## Presses

The middle and one pixel inside each edge, then Enter and Space.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Copy, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Copy, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Copy, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Copy, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Dislike, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Dislike, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Dislike, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Dislike, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Download, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Download, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Download, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Download, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Like, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Like, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Like, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Like, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Retry, desktop dark | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Retry, desktop light | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys | 5 of 5 clicks, 2 of 2 keys |
| Retry, mobile dark | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |
| Retry, mobile light | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys | 5 of 5 taps, 2 of 2 keys |

## Reduced motion

The longest transition of a button or icon.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| desktop dark | 0.15s | 0s | 0s |
| desktop light | 0.15s | 0s | 0s |
| mobile dark | 0.15s | 0s | 0s |
| mobile light | 0.15s | 0s | 0s |

## What assistive technology gets

On the docs pages.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Copy | button named "Copy", icon exposed | button named "Copy", icon hidden | button named "Copy", icon hidden |
| Dislike | button named "Dislike", icon exposed | button named "Dislike", icon hidden | button named "Dislike", icon hidden |
| Download | button named "Download", icon exposed | button named "Download", icon hidden | button named "Download", icon hidden |
| Failed image | - | no button, icon hidden | no button, icon hidden |
| File | no button, icon exposed | no button, icon hidden | no button, icon hidden |
| Like | button named "Like", icon exposed | button named "Like", icon hidden | button named "Like", icon hidden |
| Retry | button named "Retry", icon exposed | button named "Retry", icon hidden | button named "Retry", icon hidden |

## Behavior

On RemixCN's docs page. shadcn's buttons do nothing.

| Where | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Actions by keyboard | - | Copy: Copied, says "Copied"; refused copy: says "Couldn't copy"; Like/Dislike pressed at first, then after Like, Dislike, Dislike: false/false, true/false, false/true, false/false; Retry: Failed to send, Sending…, Delivered | Copy: Copied, says "Copied"; refused copy: says "Couldn't copy"; Like/Dislike pressed at first, then after Like, Dislike, Dislike: false/false, true/false, false/true, false/false; Retry: Failed to send, Sending…, Delivered |
| Actions by mouse | - | Copy: Copied, says "Copied"; refused copy: says "Couldn't copy"; Like/Dislike pressed at first, then after Like, Dislike, Dislike: false/false, true/false, false/true, false/false; Retry: Failed to send, Sending…, Delivered | Copy: Copied, says "Copied"; refused copy: says "Couldn't copy"; Like/Dislike pressed at first, then after Like, Dislike, Dislike: false/false, true/false, false/true, false/false; Retry: Failed to send, Sending…, Delivered |
| Actions by touch | - | Copy: Copied, says "Copied"; refused copy: says "Couldn't copy"; Like/Dislike pressed at first, then after Like, Dislike, Dislike: false/false, true/false, false/true, false/false; Retry: Failed to send, Sending…, Delivered | Copy: Copied, says "Copied"; refused copy: says "Couldn't copy"; Like/Dislike pressed at first, then after Like, Dislike, Dislike: false/false, true/false, false/true, false/false; Retry: Failed to send, Sending…, Delivered |
| The image, then a broken one | - | the image covers the icon, then the icon shows | the image covers the icon, then the icon shows |
