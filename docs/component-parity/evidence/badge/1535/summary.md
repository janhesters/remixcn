# Badge's icons beside shadcn's Nova, before and after #1535

Captured 2026-12-24T13:58:14.453Z in Chromium 156.0.8078.4, headless. Reference: https://ui.shadcn.com/docs/components/base/badge, build dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: cc7b3a12b. After: f6f990fa3.

## Padding, and where the text and the icon paint

Distances are from the outside of the border. The left edge is the physical one, also in right-to-left text. A row names a window and theme only where they differ.

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Link: Open Link, icon last | padding 2px 6px 2px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 10px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |
| RTL: إشارة مرجعية, icon last, right to left | padding 2px 8px 2px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 8px 0px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 8px 0px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |
| RTL: متحقق, icon first, right to left | padding 2px 6px 2px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |
| With Icon: Bookmark, icon last | padding 2px 6px 2px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 10px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |
| With Icon: Verified, icon first | padding 2px 8px 2px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 10px from the top | padding 0px 8px 0px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 8px 0px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |
| With Spinner: Deleting, icon first | padding 2px 8px 2px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 10px from the top | padding 0px 8px 0px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 8px 0px 6px; 20px tall; left edge to icon 7px; gap 4px; text to right edge 9px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |
| With Spinner: Generating, icon last | padding 2px 6px 2px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 10px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top | padding 0px 6px 0px 8px; 20px tall; left edge to text 9px; gap 4px; icon to right edge 7px; icon 12px by 12px, 4px from the top; text's middle 9.5px from the top |

## A long label

With Icon's first badge, with other text in a row 140px wide. The last two show what the reference's block padding would do, set on the badge as an inline style.

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Long label in 140px (desktop) | 387px wide, 20px tall; its text 355px by 16px | 140px wide, 66px tall; its text 93px by 63px | 140px wide, 66px tall; its text 93px by 63px |
| Long label in 140px (mobile) | 387px wide, 20px tall; its text 355px by 16px | 140px wide, 66px tall; its text 93px by 63px | 140px wide, 66px tall; its text 93px by 63px |
| Long label with 2px block padding (desktop) | 20px | 70px | 70px |
| Long label with 2px block padding (mobile) | 20px | 70px | 70px |
| One line with 2px block padding (desktop) | 20px | 22px | 22px |
| One line with 2px block padding (mobile) | 20px | 22px | 22px |
| The same, told to wrap (desktop) | 20px tall for text of 64px | 66px tall for text of 63px | 66px tall for text of 63px |
| The same, told to wrap (mobile) | 20px tall for text of 64px | 66px tall for text of 63px | 66px tall for text of 63px |

## Each variant as a link under the mouse

Each badge of Variants, put on a link. Fills and text are as painted over the preview. The last number is the text's contrast while hovered.

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Default, dark | fill rgb(229, 229, 229) to rgb(185, 185, 185); text rgb(23, 23, 23), no change; 9.14:1 | fill rgb(229, 229, 229) to rgb(185, 185, 185); text rgb(23, 23, 23), no change; 9.14:1 | fill rgb(229, 229, 229) to rgb(185, 185, 185); text rgb(23, 23, 23), no change; 9.14:1 |
| Default, dark, more contrast | fill rgb(229, 229, 229) to rgb(185, 185, 185); text rgb(23, 23, 23), no change; 9.14:1 | fill rgb(229, 229, 229) to rgb(185, 185, 185); text rgb(23, 23, 23), no change; 9.14:1 | fill rgb(229, 229, 229) to rgb(185, 185, 185); text rgb(23, 23, 23), no change; 9.14:1 |
| Default, light | fill rgb(0, 0, 0) to rgb(51, 51, 51); text rgb(250, 250, 250), no change; 12.1:1 | fill rgb(23, 23, 23) to rgb(69, 69, 69); text rgb(250, 250, 250), no change; 9.19:1 | fill rgb(23, 23, 23) to rgb(69, 69, 69); text rgb(250, 250, 250), no change; 9.19:1 |
| Default, light, more contrast | fill rgb(0, 0, 0) to rgb(51, 51, 51); text rgb(250, 250, 250), no change; 12.1:1 | fill rgb(23, 23, 23) to rgb(69, 69, 69); text rgb(250, 250, 250), no change; 9.19:1 | fill rgb(23, 23, 23) to rgb(69, 69, 69); text rgb(250, 250, 250), no change; 9.19:1 |
| Destructive, dark | fill rgb(59, 28, 29), no change; text rgb(255, 100, 103), no change; 5.31:1 | fill rgb(59, 28, 29) to rgb(84, 37, 38); text rgb(255, 100, 103), no change; 4.35:1 | fill rgb(59, 28, 29) to rgb(84, 37, 38); text rgb(255, 100, 103), no change; 4.35:1 |
| Destructive, dark, more contrast | fill rgb(59, 28, 29), no change; text rgb(255, 100, 103), no change; 5.31:1 | fill rgb(59, 28, 29) to rgb(84, 37, 38); text rgb(255, 142, 139), no change; 5.69:1 | fill rgb(59, 28, 29) to rgb(84, 37, 38); text rgb(255, 142, 139), no change; 5.69:1 |
| Destructive, light | fill rgb(252, 229, 230) to rgb(250, 204, 206); text rgb(231, 0, 11), no change; 3.31:1 | fill rgb(252, 229, 230) to rgb(250, 204, 206); text rgb(231, 0, 11), no change; 3.31:1 | fill rgb(252, 229, 230) to rgb(250, 204, 206); text rgb(231, 0, 11), no change; 3.31:1 |
| Destructive, light, more contrast | fill rgb(252, 229, 230) to rgb(250, 204, 206); text rgb(231, 0, 11), no change; 3.31:1 | fill rgb(251, 229, 229) to rgb(249, 204, 204); text rgb(165, 5, 15), no change; 5.53:1 | fill rgb(251, 229, 229) to rgb(249, 204, 204); text rgb(165, 5, 15), no change; 5.53:1 |
| Ghost, dark | fill rgb(10, 10, 10) to rgb(24, 24, 24); text rgb(250, 250, 250) to rgb(161, 161, 161); 6.87:1 | fill rgb(10, 10, 10) to rgb(24, 24, 24); text rgb(250, 250, 250), no change; 17.01:1 | fill rgb(10, 10, 10) to rgb(24, 24, 24); text rgb(250, 250, 250) to rgb(161, 161, 161); 6.87:1 |
| Ghost, dark, more contrast | fill rgb(10, 10, 10) to rgb(24, 24, 24); text rgb(250, 250, 250) to rgb(161, 161, 161); 6.87:1 | fill rgb(10, 10, 10) to rgb(24, 24, 24); text rgb(250, 250, 250), no change; 17.01:1 | fill rgb(10, 10, 10) to rgb(24, 24, 24); text rgb(250, 250, 250) to rgb(161, 161, 161); 6.87:1 |
| Ghost, light | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(0, 0, 0) to rgb(115, 115, 115); 4.35:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10), no change; 18.16:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10) to rgb(115, 115, 115); 4.35:1 |
| Ghost, light, more contrast | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(0, 0, 0) to rgb(115, 115, 115); 4.35:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10), no change; 18.16:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10) to rgb(110, 111, 111); 4.62:1 |
| Outline, dark | fill rgb(10, 10, 10) to rgb(38, 38, 38); text rgb(250, 250, 250) to rgb(161, 161, 161); 5.86:1 | fill rgb(10, 10, 10) to rgb(38, 38, 38); text rgb(250, 250, 250), no change; 14.5:1 | fill rgb(10, 10, 10) to rgb(38, 38, 38); text rgb(250, 250, 250) to rgb(161, 161, 161); 5.86:1 |
| Outline, dark, more contrast | fill rgb(10, 10, 10) to rgb(38, 38, 38); text rgb(250, 250, 250) to rgb(161, 161, 161); 5.86:1 | fill rgb(10, 10, 10) to rgb(38, 38, 38); text rgb(250, 250, 250), no change; 14.5:1 | fill rgb(10, 10, 10) to rgb(38, 38, 38); text rgb(250, 250, 250) to rgb(161, 161, 161); 5.86:1 |
| Outline, light | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(0, 0, 0) to rgb(115, 115, 115); 4.35:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10), no change; 18.16:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10) to rgb(115, 115, 115); 4.35:1 |
| Outline, light, more contrast | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(0, 0, 0) to rgb(115, 115, 115); 4.35:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10), no change; 18.16:1 | fill rgb(255, 255, 255) to rgb(245, 245, 245); text rgb(10, 10, 10) to rgb(110, 111, 111); 4.62:1 |
| Secondary, dark | fill rgb(38, 38, 38) to rgb(32, 32, 32); text rgb(250, 250, 250), no change; 15.61:1 | fill rgb(38, 38, 38) to rgb(47, 47, 47); text rgb(250, 250, 250), no change; 12.83:1 | fill rgb(38, 38, 38) to rgb(47, 47, 47); text rgb(250, 250, 250), no change; 12.83:1 |
| Secondary, dark, more contrast | fill rgb(38, 38, 38) to rgb(32, 32, 32); text rgb(250, 250, 250), no change; 15.61:1 | fill rgb(38, 38, 38) to rgb(47, 47, 47); text rgb(250, 250, 250), no change; 12.83:1 | fill rgb(38, 38, 38) to rgb(47, 47, 47); text rgb(250, 250, 250), no change; 12.83:1 |
| Secondary, light | fill rgb(245, 245, 245) to rgb(247, 247, 247); text rgb(23, 23, 23), no change; 16.73:1 | fill rgb(245, 245, 245) to rgb(231, 231, 231); text rgb(23, 23, 23), no change; 14.5:1 | fill rgb(245, 245, 245) to rgb(231, 231, 231); text rgb(23, 23, 23), no change; 14.5:1 |
| Secondary, light, more contrast | fill rgb(245, 245, 245) to rgb(247, 247, 247); text rgb(23, 23, 23), no change; 16.73:1 | fill rgb(245, 245, 245) to rgb(231, 231, 231); text rgb(23, 23, 23), no change; 14.5:1 | fill rgb(245, 245, 245) to rgb(231, 231, 231); text rgb(23, 23, 23), no change; 14.5:1 |

## Forced colors

The border and height of each badge with an icon.

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Link: Open Link | 1px solid rgb(0, 0, 159), 20px tall | 1px solid rgb(0, 0, 159), 20px tall | 1px solid rgb(0, 0, 159), 20px tall |
| RTL: إشارة مرجعية | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall |
| RTL: متحقق | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall |
| With Icon: Bookmark | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall |
| With Icon: Verified | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall |
| With Spinner: Deleting | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall |
| With Spinner: Generating | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall | 1px solid rgb(0, 0, 0), 20px tall |

## What assistive technology gets

Each icon's or spinner's own role and name.

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Link: Open Link, icon last | role none, name none, exposed | role none, name none, hidden | role none, name none, hidden |
| RTL: إشارة مرجعية, icon last, right to left | role none, name none, exposed | role none, name none, hidden | role none, name none, hidden |
| RTL: متحقق, icon first, right to left | role none, name none, exposed | role none, name none, hidden | role none, name none, hidden |
| With Icon: Bookmark, icon last | role none, name none, exposed | role none, name none, hidden | role none, name none, hidden |
| With Icon: Verified, icon first | role none, name none, exposed | role none, name none, hidden | role none, name none, hidden |
| With Spinner: Deleting, icon first | role status, name Loading, exposed | role none, name none, hidden | role none, name none, hidden |
| With Spinner: Generating, icon last | role status, name Loading, exposed | role none, name none, hidden | role none, name none, hidden |

## The icons' drawings

Whether each icon's paths equal the ones shadcn's page draws.

| Where | shadcn Nova | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| Link: Open Link, icon last | Lucide's | Another drawing | Lucide's |
| RTL: إشارة مرجعية, icon last, right to left | Lucide's | Another drawing | Lucide's |
| RTL: متحقق, icon first, right to left | Lucide's | Another drawing | Lucide's |
| With Icon: Bookmark, icon last | Lucide's | Another drawing | Lucide's |
| With Icon: Verified, icon first | Lucide's | Another drawing | Lucide's |
| With Spinner: Deleting, icon first | Lucide's | Lucide's | Lucide's |
| With Spinner: Generating, icon last | Lucide's | Lucide's | Lucide's |
