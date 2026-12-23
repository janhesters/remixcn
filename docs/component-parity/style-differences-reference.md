# Differences shadcn's pages cause, 23 December 2026

These are the 895 differences that come from shadcn's own page, such as its font, its theme colors or a demo in another style, so there's nothing to fix in RemixCN. The rows to fix, the inputs and the pictures are in [Recorded differences](style-differences.md), and the [README](README.md#recorded-comparison) explains how to read a row.

| Row | Example or state · part | Width | Mode | Property | shadcn | RemixCN | Recommendation | Reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accordion-8ed4e | main demo · root | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| accordion-97d90 | main demo · root, trigger, icon, panel<br>every example except RTL · root, trigger, panel | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| accordion-6fc58 | every example · root, trigger, panel | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| accordion-7d2da | RTL · root: #1, trigger, panel: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| accordion-5ff61 | main demo · root | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| alert-a4964 | main demo · root, icon, title, description<br>every example except RTL · root, title, description | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| alert-29b02 | every example except Destructive, Custom Colors · root, icon, title | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| alert-c7b34 | Action · control: Enable | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| alert-abf64 | RTL · root, title, description | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| alert-dialog-4f4f9 | main demo · root<br>main demo, open · popup, overlay, header, title, description, footer, cancel, action<br>every example except RTL · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| alert-dialog-b2288 | main demo, open · action | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| alert-dialog-2b253 | every example except Destructive · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| alert-dialog-10cdf | RTL · root | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| aspect-ratio-2b07e | main demo · root, image | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| aspect-ratio-dc433 | main demo · root, image | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| aspect-ratio-af517 | main demo · root, image | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| attachment-5bf67 | main demo · root<br>Lead preview · root: #1<br>Image · root: #1 | both | both | height | 171.5px | 185px | Keep | [4](#reason-4) |
| attachment-79dcb | main demo · root<br>every example · root | both | both | padding | 4px 0px | 4px | Keep | [4](#reason-4) |
| attachment-8ed4e | main demo · root | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| attachment-b9ce7 | main demo · root, attachment, media, content, title, description, action, icon<br>every example · root, attachment, content, title, description | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| attachment-f3cfe | main demo · attachment<br>Lead preview · attachment: #1, attachment: #2, attachment: #3<br>Image · attachment | both | both | height | 163.5px | 177px | Keep | [4](#reason-4) |
| attachment-f644c | main demo · attachment<br>every example except Sizes · attachment<br>Sizes · attachment: #1 | both | both | padding | 8px | 8px 10px | Keep | [4](#reason-4) |
| attachment-34c9f | main demo · attachment<br>every example except Sizes · attachment<br>Sizes · attachment: #1, attachment: #2 | both | both | border-radius | 18px | 14px | Keep | [4](#reason-4) |
| attachment-f6252 | main demo · media<br>Lead preview · media: #1, media: #2, media: #3<br>Image · media | both | both | height | 102px | 98px | Keep | [4](#reason-4) |
| attachment-2e7f8 | main demo · content<br>Lead preview · content: #1, content: #2, content: #3<br>Image · content | both | both | height | 35.5px | 53px | Keep | [4](#reason-4) |
| attachment-ce7a2 | main demo · title<br>Lead preview · title: workspace.png, title: desk-reference.jpg, title: office-reference.jpg<br>Image · title | both | both | height | 17.5px | 35px | Keep | [4](#reason-4) |
| attachment-9b50e | main demo · action<br>every example · action | both | both | border-radius | 18px | 8px | Keep | [4](#reason-4) |
| attachment-dfd5f | Sizes · attachment: #2 | both | both | padding | 6px | 6px 8px | Keep | [4](#reason-4) |
| attachment-e8fd9 | Sizes · attachment: Extra small attachment | both | both | padding | 4px | 4px 6px | Keep | [4](#reason-4) |
| attachment-8b099 | Sizes · attachment: Extra small attachment | both | both | border-radius | 14px | 10px | Keep | [4](#reason-4) |
| attachment-5ff61 | main demo · root | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| avatar-9ee16 | main demo · avatar, image, badge, group | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| avatar-06b05 | main demo · avatar, image, badge, count, group<br>Lead preview · count: +3, group: +3<br>Avatar Group Count · count: +3, group: +3 | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| avatar-0f3b1 | Badge with Icon · badge: #1 | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| avatar-e5507 | RTL · count: +٣, group: +٣ | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| avatar-d8423 | main demo · avatar, image, badge, group | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| badge-46c36 | main demo · badge<br>every example except RTL · badge | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| badge-ccd40 | main demo · badge<br>Lead preview · badge: Badge<br>Variants · badge: Default<br>Link · badge: Open Link<br>RTL · badge: شارة | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| badge-8bf1d | Lead preview · badge: Outline<br>Variants · badge: Outline, badge: Ghost<br>With Icon · badge: Bookmark<br>RTL · badge: مخطط, badge: إشارة مرجعية | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| badge-549e2 | Link · control: Open Link | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| badge-3206b | RTL · badge | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| breadcrumb-4ed84 | main demo · list, item, link, ellipsis, page, button, separator mark<br>main demo, open · item, popup<br>every example except RTL · list, item, link, page<br>Dropdown · button: Components | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| breadcrumb-a7843 | Lead preview · item: Breadcrumb<br>Basic · item: Breadcrumb<br>Custom separator · item: Breadcrumb<br>Dropdown · item: Breadcrumb<br>Collapsed · item: Breadcrumb<br>Link component · item: Breadcrumb<br>RTL · item: مسار التنقل<br>every example · page | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| breadcrumb-670ab | Lead preview · control: Home, control: Components<br>Basic · control: Home, control: Components<br>Custom separator · control: Home, control: Components<br>Dropdown · control: Home<br>Collapsed · control: Home, control: Components<br>Link component · control: Home, control: Components<br>RTL · control: الرئيسية | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| breadcrumb-5dac6 | Lead preview · control: More Toggle menu | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| breadcrumb-30bcb | Custom separator · separator mark<br>Dropdown · separator mark<br>RTL · separator mark | both | both | presence | shown | missing | Keep | [5](#reason-5) |
| breadcrumb-e1d43 | RTL · list: #1, item, link: الرئيسية, page: مسار التنقل, button: المكونات | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| breadcrumb-79710 | RTL · control | both | both | target height | 30px | 20px | Keep | [6](#reason-6) |
| breadcrumb-24619 | RTL · control | both | both | target beyond box | 6px 0px 4px 0px | 0px 0px 0px 0px | Keep | [6](#reason-6) |
| breadcrumb-06378 | RTL · control: مسار التنقل | both | both | target width | 67px | 56px | Keep | [6](#reason-6) |
| bubble-5a0f8 | main demo · root, bubble, content<br>Lead preview · root: Hey there! what's up?, bubble: Hey there! what's up?, content: Hey there! what's up?<br>Bubble Group · root: You tell me!, root: #4, bubble: You tell me!, bubble: #3, content: You tell me!, content: Find the bug and fix it.<br>Links and Buttons · root: #1, root: I forgot my password, bubble: #1, bubble: I forgot my password, content: #1, content: I forgot my password<br>Show More / Collapsible · root: #1, bubble: #1, content: #1<br>Popover · root, bubble, content | both | both | height | 44.75px | 40.75px | Keep | [4](#reason-4) |
| bubble-4fc77 | main demo · root, bubble | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| bubble-57dca | main demo · root, bubble, content, reactions<br>every example · root, bubble, content, reactions | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| bubble-a24a1 | main demo · content<br>every example except Variants · content<br>Variants · content: #1, content: #2, content: #3, content: #4, content: #5, content: #6 | both | both | padding | 10px 12px | 8px 12px | Keep | [4](#reason-4) |
| bubble-8584f | main demo · content<br>every example except Variants · content<br>Variants · content: #1, content: #2, content: #3, content: #4, content: #5, content: #6 | both | both | border-radius | 22px | 14px | Keep | [4](#reason-4) |
| bubble-173e0 | main demo · content | both | light | background-color | rgb(20, 71, 230) | rgb(23, 23, 23) | Keep | [4](#reason-4) |
| bubble-bf791 | main demo · reactions<br>every example · reactions | both | both | height | 24px | 26px | Keep | [4](#reason-4) |
| bubble-2167d | main demo · reactions<br>every example · reactions | both | both | border-color | none | transparent | Keep | [4](#reason-4) |
| bubble-2dcc6 | Lead preview · root: Hey there! what's up?, root: #4, bubble: Hey there! what's up?, bubble: #3, content: Hey there! what's up?, content: #3<br>Variants · root: #1, bubble: #1, content: #1<br>Alignment · root: #2, bubble: #2, content: #2<br>Bubble Group · root: #2, root: You tell me!, root: #3, root: #4, bubble: You tell me!, bubble: #2, bubble: #3, content: You tell me!, content: #2, content: Find the bug and fix it.<br>Reactions · root: #3, bubble: #3, content: #3<br>Tooltip · root: #2, bubble: #2, content: #2<br>Popover · root: Run the build script., bubble: Run the build script., content: Run the build script. | both | light | color | rgb(239, 246, 255) | rgb(250, 250, 250) | Keep | [4](#reason-4) |
| bubble-8c7b4 | Lead preview · root: #1 | desktop | both | height | 120.25px | 112.25px | Keep | [4](#reason-4) |
| bubble-76f10 | Lead preview · root: #1, root: #2, root: #3, root: #5, bubble: #1, bubble: #2, bubble: #4, content: #1, content: #2, content: #4<br>Variants · root: #3, root: #5, root: #7, bubble: #3, bubble: #5, bubble: #7, content: #3, content: #5, content: #7<br>Alignment · root: #1, bubble: #1, content: #1<br>Bubble Group · root: #1, root: #5, bubble: #1, bubble: #4, content: #1, content: #3<br>Links and Buttons · root: #1, bubble: #1, content: #1<br>Reactions · root: #1, root: #2, bubble: #1, bubble: #2, content: #1, content: #2<br>Show More / Collapsible · root, bubble, content<br>every example · reactions | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| bubble-5288f | Lead preview · root: #2, root: #4, bubble: #1, bubble: #3, content: #1, content: #3<br>Variants · root: #1, root: #2, root: #5, root: #6, bubble: #1, bubble: #2, bubble: #5, bubble: #6, content: #1, content: #2, content: #5, content: #6<br>Bubble Group · root: #1, root: #3, bubble: #1, bubble: #2, content: #1, content: #2<br>Links and Buttons · root: #3, root: #4, bubble: #2, bubble: #3, content: #2, content: #3<br>Reactions · root: #1, root: #4, bubble: #1, bubble: #4, content: #1, content: #4<br>Tooltip · root, bubble, content | desktop | both | height | 44.75px | 40.75px | Keep | [4](#reason-4) |
| bubble-6c1dd | Lead preview · root: #3, root: #5, bubble: #2, bubble: #4, content: #2, content: #4<br>Variants · root: #3, root: #4, bubble: #3, bubble: #4, content: #3, content: #4<br>Alignment · root, bubble, content<br>Bubble Group · root: #5, bubble: #4, content: #3<br>Reactions · root: #2, root: #3, bubble: #2, bubble: #3, content: #2, content: #3 | desktop | both | height | 67.5px | 63.5px | Keep | [4](#reason-4) |
| bubble-44513 | Lead preview · content: Hey there! what's up?, content: #3<br>Variants · content: #1<br>Alignment · content: #2<br>Bubble Group · content: You tell me!, content: #2, content: Find the bug and fix it.<br>Reactions · content: #3<br>Tooltip · content: #2<br>Popover · content: Run the build script. | both | light | background-color | rgb(20, 71, 230) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| bubble-f4ed3 | Variants · root: #2, bubble: #2, content: #2<br>Tooltip · root: #1, bubble: #1, content: #1 | both | light | color | rgb(24, 24, 27) | rgb(23, 23, 23) | Keep | [4](#reason-4) |
| bubble-837a0 | Variants · root: #7, bubble: #7, content: #7 | desktop | both | height | 193.25px | 192.41px | Keep | [4](#reason-4) |
| bubble-0406b | Variants · content: #4<br>Links and Buttons · content: I forgot my password, content: #2, content: #3 | both | light | background-color | rgb(199, 232, 255) | rgb(232, 232, 232) | Keep | [3](#reason-3) |
| bubble-4237b | Variants · content: #7 | both | both | border-width | 1px | 0px | Keep | [4](#reason-4) |
| bubble-e3ead | Variants · content: #7 | both | both | border-style | solid | none | Keep | [4](#reason-4) |
| bubble-4c7d7 | Variants · content: #7 | both | both | border-color | transparent | none | Keep | [4](#reason-4) |
| bubble-aad6b | Bubble Group · root: #2<br>Links and Buttons · root: #2 | desktop | both | height | 150.25px | 138.25px | Keep | [4](#reason-4) |
| bubble-254d1 | Links and Buttons · control | desktop | light | hover | background-color rgb(175, 214, 255) | background-color rgb(215, 215, 215) | Keep | [3](#reason-3) |
| bubble-bba08 | every example except Links and Buttons, Show More / Collapsible · control | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | background-color rgb(245, 245, 245) | Keep | [4](#reason-4) |
| bubble-89b16 | Show More / Collapsible · root: #2, bubble: #2, content: #2 | desktop | both | height | 213.25px | 209.25px | Keep | [4](#reason-4) |
| bubble-ffc00 | Tooltip · control: unnamed | desktop | light | Enter | nothing; focus on itself | closes; focus on itself | Keep | [7](#reason-7) |
| bubble-df791 | main demo · content | both | dark | background-color | rgb(25, 60, 184) | rgb(229, 229, 229) | Keep | [4](#reason-4) |
| bubble-d1f06 | Lead preview · root: Hey there! what's up?, root: #4, bubble: Hey there! what's up?, bubble: #3, content: Hey there! what's up?, content: #3<br>Variants · root: #1, bubble: #1, content: #1<br>Alignment · root: #2, bubble: #2, content: #2<br>Bubble Group · root: #2, root: You tell me!, root: #3, root: #4, bubble: You tell me!, bubble: #2, bubble: #3, content: You tell me!, content: #2, content: Find the bug and fix it.<br>Reactions · root: #3, bubble: #3, content: #3<br>Tooltip · root: #2, bubble: #2, content: #2<br>Popover · root: Run the build script., bubble: Run the build script., content: Run the build script. | both | dark | color | rgb(239, 246, 255) | rgb(23, 23, 23) | Keep | [4](#reason-4) |
| bubble-fba29 | Lead preview · content: Hey there! what's up?, content: #3<br>Variants · content: #1<br>Alignment · content: #2<br>Bubble Group · content: You tell me!, content: #2, content: Find the bug and fix it.<br>Reactions · content: #3<br>Tooltip · content: #2<br>Popover · content: Run the build script. | both | dark | background-color | rgb(25, 60, 184) | rgb(229, 229, 229) | Keep | [3](#reason-3) |
| bubble-c3807 | Variants · content: #2<br>Tooltip · content: #1 | both | dark | background-color | rgb(39, 39, 42) | rgb(38, 38, 38) | Keep | [4](#reason-4) |
| bubble-a1314 | Variants · content: #4<br>Links and Buttons · content: I forgot my password, content: #2, content: #3 | both | dark | background-color | rgb(26, 43, 85) | rgb(46, 46, 46) | Keep | [3](#reason-3) |
| bubble-c25ea | Links and Buttons · control | desktop | dark | hover | background-color rgb(33, 55, 110) | background-color rgb(58, 58, 58) | Keep | [3](#reason-3) |
| bubble-3bc43 | main demo · root, bubble | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| bubble-d5611 | Lead preview · root: #1 | mobile | both | height | 165.75px | 135px | Keep | [4](#reason-4) |
| bubble-42932 | Lead preview · root: #2, bubble: #1, content: #1<br>Variants · root: #2, bubble: #2, content: #2<br>Bubble Group · root: #1, bubble: #1, content: #1<br>Links and Buttons · root: #3, root: #4, bubble: #2, bubble: #3, content: #2, content: #3<br>Tooltip · root, bubble, content | mobile | both | height | 67.5px | 40.75px | Keep | [4](#reason-4) |
| bubble-b43b6 | Lead preview · root: #3, root: #5, bubble: #2, bubble: #4, content: #2, content: #4<br>Variants · root: #3, root: #4, bubble: #3, bubble: #4, content: #3, content: #4<br>Alignment · root: #1, bubble: #1, content: #1<br>Bubble Group · root: #5, bubble: #4, content: #3 | mobile | both | height | 90.25px | 86.25px | Keep | [4](#reason-4) |
| bubble-49beb | Lead preview · root: #4, bubble: #3, content: #3<br>Variants · root: #1, root: #5, root: #6, bubble: #1, bubble: #5, bubble: #6, content: #1, content: #5, content: #6<br>Bubble Group · root: #3, bubble: #2, content: #2<br>Reactions · root: #1, root: #4, bubble: #1, bubble: #4, content: #1, content: #4 | mobile | both | height | 67.5px | 63.5px | Keep | [4](#reason-4) |
| bubble-f0867 | Variants · root: #7, bubble: #7, content: #7 | mobile | both | height | 238.75px | 237.91px | Keep | [4](#reason-4) |
| bubble-632ef | Bubble Group · root: #2 | mobile | both | height | 173px | 161px | Keep | [4](#reason-4) |
| bubble-68017 | Links and Buttons · root: #2 | mobile | both | height | 195.75px | 138.25px | Keep | [4](#reason-4) |
| bubble-a1f52 | Show More / Collapsible · root: #2, bubble: #2, content: #2 | mobile | both | height | 258.75px | 209.25px | Keep | [4](#reason-4) |
| button-8807d | main demo · button, icon<br>every example except RTL · button | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| button-d3f38 | Lead preview · button: Button<br>Size · button<br>Outline · button: Outline<br>Ghost · button: Ghost<br>With Icon · button<br>Spinner · button: Generating, icon: #1<br>Button Group · button<br>RTL · button: زر, button: إرسال, icon: #1, icon: #2<br>every example except Spinner, Button Group, RTL · icon | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| button-874a1 | Default · button: Button<br>Rounded · button: Get Started | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| button-a58c9 | Default · control: Button<br>Rounded · control: Get Started | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| button-68233 | Link · button: Link | both | light | color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| button-6b616 | Button Group · icon: #1 | desktop | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| button-c16df | RTL · button | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| button-group-4b2ab | main demo · group | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| button-group-a60e8 | main demo · group, button, icon<br>main demo, open · popup, item, separator<br>every example except Select, RTL · group<br>every example except RTL · button | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| button-group-9a7d2 | main demo · back button | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| button-group-ca1a8 | every example except Separator, Split, Select · group<br>Select · group: $<br>every example except Separator, Split · button<br>every example · icon | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| button-group-02441 | Input Group · control: unnamed (2) | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| button-group-bd1f4 | Select · group: $ | both | both | font-family | Geist Mono | ui-monospace | Keep | [2](#reason-2) |
| button-group-02231 | Select · group: $ (2) | both | both | font-size | 14px | not there | Keep | [8](#reason-8) |
| button-group-40da3 | Select · group: $ (2) | both | both | font-family | Geist Mono | not there | Keep | [8](#reason-8) |
| button-group-b91e8 | Select · group: $ (2) | both | both | font-weight | 400 | not there | Keep | [8](#reason-8) |
| button-group-5044b | Select · group: $ (2) | both | both | line-height | 20px | not there | Keep | [8](#reason-8) |
| button-group-517b7 | Select · group: $ (2) | both | light | color | rgb(0, 0, 0) | not there | Keep | [8](#reason-8) |
| button-group-dd2ef | Select · group: #1 | both | both | font-size | not there | 14px | Keep | [8](#reason-8) |
| button-group-21ea0 | Select · group: #1 | both | both | font-family | not there | ui-monospace | Keep | [8](#reason-8) |
| button-group-39216 | Select · group: #1 | both | both | font-weight | not there | 400 | Keep | [8](#reason-8) |
| button-group-6db63 | Select · group: #1 | both | both | line-height | not there | 20px | Keep | [8](#reason-8) |
| button-group-b79b4 | Select · group: #1 | both | light | color | not there | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| button-group-ec1fa | RTL · group, button | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| button-group-fd80e | RTL · control: أرشفة | both | both | target width | 57px | 50px | Keep | [6](#reason-6) |
| button-group-475ce | Select · group: $ (2) | both | dark | color | rgb(250, 250, 250) | not there | Keep | [8](#reason-8) |
| button-group-cee28 | Select · group: #1 | both | dark | color | not there | rgb(250, 250, 250) | Keep | [8](#reason-8) |
| button-group-f2134 | main demo · group | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| button-group-c17d9 | Select · control: 10.00 | mobile | light | edge tap | opens; focus on the popup | nothing; focus on itself | Keep | [9](#reason-9) |
| calendar-cf957 | main demo · calendar | desktop | both | font-size | 15px | 14px | Keep | [1](#reason-1) |
| calendar-1b6b5 | main demo · calendar, day, previous, caption, weekday, dropdown<br>every example except RTL · calendar, day, dropdown<br>every example except Week Numbers, RTL · weekday<br>every example · caption | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| calendar-3d5b9 | every example · calendar, dropdown, caption<br>Lead preview · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 12, day: 13, day: 14, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31<br>Basic · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 12, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31<br>Range Calendar · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28 (2), day: 29 (2), day: 30 (2), day: 31 (2), day: 1 (2), day: 2 (2), day: 3 (2), day: 4 (2), day: 5 (2), day: 6 (2), day: 7 (2), day: 8 (2), day: 9 (2), day: 10 (2), day: 12 (2), day: 13 (2), day: 14 (2), day: 15 (2), day: 16 (2), day: 17 (2), day: 18 (2), day: 19 (2), day: 20 (2), day: 21 (2), day: 22 (2), day: 23 (2), day: 24 (2), day: 25 (2), day: 26 (2), day: 27 (2), day: 28 (3)<br>Month and Year Selector · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 12, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31<br>Presets · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 12, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31<br>Date and Time Picker · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31<br>Booked dates · day: 1, day: 2, day: 3, day: 4, day: 5, day: 7, day: 8, day: 9, day: 10, day: 11, day: 27, day: 28 (2), day: 29 (2), day: 30 (2), day: 31 (2)<br>Custom Cell Size · day: 1 $100, day: 2 $100, day: 3 $100, day: 4 $100, day: 5 $120, day: 6 $120, day: 7 $100, day: 9 $100, day: 10 $100, day: 11 $100, day: 12 $120, day: 13 $120, day: 14 $100, day: 15 $100, day: 16 $100, day: 17 $100, day: 19 $120, day: 20 $120, day: 21 $100, day: 22 $100, day: 23 $100, day: 24 $100, day: 25 $100, day: 26 $120, day: 27 $120, day: 28 $100, day: 29 $100, day: 30 $100, day: 31 $100<br>Week Numbers · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28 (2), day: 29 (2), day: 30 (2), day: 31 (2)<br>RTL · day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 12, day: 13, day: 14, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| calendar-1aeb6 | Lead preview · control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026<br>Basic · control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Friday, January 1st, 2027, control: Saturday, January 2nd, 2027<br>Range Calendar · control: Sunday, December 28th, 2025, control: Monday, December 29th, 2025, control: Tuesday, December 30th, 2025, control: Wednesday, December 31st, 2025<br>Month and Year Selector · control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026<br>Presets · control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Friday, January 1st, 2027, control: Saturday, January 2nd, 2027, control: Sunday, January 3rd, 2027, control: Monday, January 4th, 2027, control: Tuesday, January 5th, 2027, control: Wednesday, January 6th, 2027, control: Thursday, January 7th, 2027, control: Friday, January 8th, 2027, control: Saturday, January 9th, 2027<br>Date and Time Picker · control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Friday, January 1st, 2027, control: Saturday, January 2nd, 2027<br>Booked dates · control: Sunday, December 28th, 2025, control: Monday, December 29th, 2025, control: Tuesday, December 30th, 2025, control: Wednesday, December 31st, 2025<br>Week Numbers · control: Sunday, December 28th, 2025, control: Monday, December 29th, 2025, control: Tuesday, December 30th, 2025, control: Wednesday, December 31st, 2025<br>RTL · control: الأحد, نوفمبر 29, 2026, control: الاثنين, نوفمبر 30, 2026 | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| calendar-99be5 | Basic · example | desktop | light | focus order | 1, 2, 19 | 1, 2, 26 | Keep | [10](#reason-10) |
| calendar-5ff2f | Range Calendar · day: 12, day: 11 (2)<br>Date and Time Picker · day: 12<br>Booked dates · day: 6<br>Custom Cell Size · day: 8 $100, day: 18 $100<br>Week Numbers · day: 12 | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| calendar-6bf63 | Presets · example | desktop | light | focus order | 1, 2, 19, 45, 46, 47, 48, 49 | 1, 2, 26, 45, 46, 47, 48, 49 | Keep | [10](#reason-10) |
| calendar-34372 | RTL · calendar: #1, day, weekday, dropdown | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| calendar-9788a | main demo · calendar | mobile | both | font-size | 18.9px | 14px | Keep | [1](#reason-1) |
| card-845de | main demo · root, header, title, description, action, content, footer, label, input, button<br>every example · root, header, title<br>every example except RTL · description, action, content, footer, button<br>Lead preview · label, input<br>Spacing · label, input | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| card-d10fc | main demo · button<br>main demo, focused · button<br>Lead preview · button: Login<br>Size · button: Set up scheduled reports<br>Spacing · button: Login<br>Edge to edge · button: Accept<br>Image · button: View Event<br>RTL · button: تسجيل الدخول | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| card-cf606 | every example except Image · root, header<br>every example · title, content, label, input<br>Lead preview · button: Login with Google<br>Size · button: See what's new<br>Spacing · button: Login with Google<br>Edge to edge · button: Decline, footer: Decline Accept<br>RTL · button: #1 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| card-e03bd | every example except Image · action | both | light | color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| card-4d193 | Lead preview · control: Login<br>Size · control: Set up scheduled reports<br>Spacing · control: Login<br>Edge to edge · control: Accept<br>Image · control: View Event<br>RTL · control: تسجيل الدخول | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| card-6cb5f | RTL · description: #1, action: إنشاء حساب, content: #1, footer: #1, label, input, button | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| card-90123 | RTL · control: نسيت كلمة المرور؟ | both | both | target width | 110px | 94px | Keep | [6](#reason-6) |
| card-88ea5 | RTL · control: نسيت كلمة المرور؟ | both | both | target height | 30px | 20px | Keep | [6](#reason-6) |
| card-9fd76 | RTL · control: نسيت كلمة المرور؟ | both | both | target beyond box | 6px 0px 4px 0px | 0px 0px 0px 0px | Keep | [6](#reason-6) |
| carousel-f020a | main demo · carousel, item | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| carousel-f3951 | main demo · carousel, item, card, previous, next<br>every example except RTL · carousel, item, card | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| carousel-39c8a | every example · carousel, item, card | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| carousel-21b9f | RTL · carousel: #1, item, card | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| carousel-72c6a | main demo · carousel, item | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| chart-c6e4c | main demo · root, tick, bar, card, header, title, description, toggle<br>main demo, tooltip · tooltip<br>Lead preview · root: #1, tick: #1, tick: #2, tick: #3, tick: #4, card: #1, header: #1, title: Bar Chart - Interactive, description: #1, toggle<br>Add an Axis · root: Jan Feb Mar Apr May Jun, tick<br>Add Tooltip · root: Jan Feb Mar Apr May Jun, tick<br>Add Legend · root: #1, tick | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| chart-e2907 | every example except Lead preview · tick<br>Lead preview · tick: #1, tick: #2, tick: #3, tick: #4 | both | light | fill | rgb(102, 102, 102) | rgb(115, 115, 115) | Keep | [11](#reason-11) |
| chart-0318d | main demo · bar<br>Lead preview · bar<br>RTL · bar: #1, bar: #2, bar: #3, bar: #4, bar: #5, bar: #6 | both | both | fill | rgb(43, 127, 255) | rgb(115, 115, 115) | Keep | [3](#reason-3) |
| chart-4d643 | main demo · card, header, toggle | desktop | both | font-size | 15px | 14px | Keep | [1](#reason-1) |
| chart-f41d5 | Lead preview · tick: #5, tick: #6, tick: #7 | desktop | light | fill | rgb(102, 102, 102) | rgb(115, 115, 115) | Keep | [11](#reason-11) |
| chart-a1af4 | Lead preview · tick: #5, tick: #6, tick: #7 | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| chart-3d61f | Your First Chart · root: #1<br>Add a Grid · root: #1 | both | both | font-size | not there | 12px | Keep | [8](#reason-8) |
| chart-56be8 | Your First Chart · root: #1<br>Add a Grid · root: #1 | both | both | font-family | not there | Inter | Keep | [8](#reason-8) |
| chart-e56c9 | Your First Chart · root: #1<br>Add a Grid · root: #1 | both | both | font-weight | not there | 400 | Keep | [8](#reason-8) |
| chart-c68be | Your First Chart · root: #1<br>Add a Grid · root: #1 | both | both | line-height | not there | 16px | Keep | [8](#reason-8) |
| chart-c974e | Your First Chart · root: #1<br>Add a Grid · root: #1 | both | light | color | not there | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| chart-8e94a | every example except Lead preview · bar, tick<br>every example except Lead preview, Your First Chart, Add a Grid · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| chart-47189 | RTL · root: #1, tick | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| chart-bab8a | RTL · bar: #7, bar: #8, bar: #9, bar: #10, bar: #11, bar: #12 | both | both | fill | rgb(142, 197, 255) | rgb(212, 212, 212) | Keep | [3](#reason-3) |
| chart-76cb8 | main demo · tick<br>every example except Lead preview · tick<br>Lead preview · tick: #1, tick: #2, tick: #3, tick: #4 | both | dark | fill | rgb(102, 102, 102) | rgb(161, 161, 161) | Keep | [11](#reason-11) |
| chart-d37d9 | Lead preview · tick: #5, tick: #6, tick: #7 | desktop | dark | fill | rgb(102, 102, 102) | rgb(161, 161, 161) | Keep | [11](#reason-11) |
| chart-466f1 | Your First Chart · root: #1<br>Add a Grid · root: #1 | both | dark | color | not there | rgb(250, 250, 250) | Keep | [8](#reason-8) |
| chart-946c0 | main demo · card, header, toggle | mobile | both | font-size | 18.9px | 14px | Keep | [1](#reason-1) |
| checkbox-b8adc | main demo · root, control, field, checked, mark, disabled | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| checkbox-c4b33 | main demo · root, control, field, label, description, checked, mark, disabled, card<br>every example except RTL · root, field, label, description<br>Lead preview · card: #1 | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| checkbox-a6f4c | main demo · checked<br>Lead preview · control: #2<br>Description · control: #1<br>Group · control: #1, control: #2<br>Table · control: #2<br>RTL · control: #2<br>every example · checked | both | light | border-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| checkbox-7a6b3 | main demo · checked<br>main demo, focused · checked<br>Lead preview · control: #2<br>Description · control: #1<br>Group · control: #1, control: #2<br>Table · control: #2<br>RTL · control: #2<br>every example · checked | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| checkbox-bf8b6 | every example except Invalid State · root, field, label<br>every example · card | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| checkbox-a61e5 | RTL · root: #1, field, label, description, card: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| checkbox-21084 | main demo · root, control, field, checked, mark, disabled | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| code-block-e8354 | main demo · root<br>Lead preview · root: #1 | both | both | height | 355.75px | 380.5px | Keep | [4](#reason-4) |
| code-block-bb1fb | main demo · root, header, title, copy, icon<br>every example except Basic, Floating Actions, Line Numbers, Wrap, Highlighted Lines, Trace · root<br>every example · header, title | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| code-block-98a3e | main demo · root<br>every example except Wrap, Size, Trace, RTL · root<br>Wrap · root: #1<br>Size · root: #1 | both | both | border-radius | 18px | 10px | Keep | [4](#reason-4) |
| code-block-aa111 | main demo · root<br>every example except Wrap, Destructive, Trace, RTL · root<br>Wrap · root: #1<br>Trace · root: #1 | both | light | background-color | rgb(245, 245, 245) | transparent | Keep | [4](#reason-4) |
| code-block-d0c3f | main demo · root<br>every example except Wrap, Destructive, Trace, RTL · root<br>Wrap · root: #1<br>Trace · root: #1 | both | light | box-shadow | rgba(0, 0, 0, 0.05) 0px 0px 0px 1px | none | Keep | [4](#reason-4) |
| code-block-cdc80 | main demo · content<br>Lead preview · content: #1 | both | both | height | 319.75px | 342.5px | Keep | [4](#reason-4) |
| code-block-3d596 | main demo · content, line<br>every example except Wrap · content<br>Wrap · content: #1, root: #1<br>Lead preview · line: #1, line: #3, line: #7, line: #8, line: })<br>Start Line · line: }, line: #2, line: #3, line: #4<br>Highlighted Lines · line: #1, root: #1<br>Diff · line: #1, line: #2, line: }<br>Show More · line: #3, line: #5, line: #8, line: #9, line: #11, line: #14, line: #15, line: #16, line: #17, line: }<br>Max Height · line: #3, line: #5, line: #8, line: #9, line: #11, line: #14, line: #15, line: #16, line: #17, line: }<br>Tabs · line: #1, line: #3, line: #5, line: #7<br>Typeset · line: #1, line: #3, line: }<br>RTL · line: #1<br>Syntax Highlighting · line: #1, line: #2, line: }<br>Languages · line<br>Terminal Output · line<br>Markdown · line: #1, line: #2, line: #4, line: }<br>Basic · root: #1<br>Floating Actions · root: #1<br>Line Numbers · root: #1<br>Trace · root | both | both | font-family | Geist Mono | ui-monospace | Keep | [2](#reason-2) |
| code-block-e2ea1 | main demo · copy<br>every example except Diff, RTL · copy | both | both | border-radius | 18px | 8px | Keep | [4](#reason-4) |
| code-block-d6b85 | every example except Wrap, Destructive, Trace · root<br>Wrap · root: #1, content: #1<br>Trace · root: #1, content: #1<br>every example except Destructive · header, title<br>every example except RTL · icon<br>Basic · content: #1<br>Header · content: #1<br>Actions · content: #1<br>Floating Actions · content: #1<br>Line Numbers · content: #1<br>Highlighted Lines · content: #1, line: #1<br>Diff · content: #1, line: #1, line: #2, line: }<br>Height · content: #1<br>Size · content<br>Languages · content: #3, line: #3 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| code-block-39ce0 | Lead preview · content: #1, line: #1, line: #3<br>Start Line · content: #1, line: #2<br>Tabs · content: #1, line: #1, line: #3, line: #5, line: #7<br>Message · content: #1<br>Typeset · content: #1, line: #1, line: #3<br>Show More · line: #3, line: #5, line: #8, line: #9<br>Max Height · line: #3, line: #5, line: #8, line: #9<br>Markdown · line: #4 | both | light | color | rgb(215, 58, 73) | rgb(10, 10, 10) | Keep | [4](#reason-4) |
| code-block-f62c7 | Lead preview · line: #4, line: #6, line: #10<br>Show More · line: #2, line: #6, line: #12, line: #13<br>Max Height · line: #2, line: #6, line: #12, line: #13<br>Tabs · line: #4 | both | both | font-size | 14px | not there | Keep | [8](#reason-8) |
| code-block-ddbb8 | Lead preview · line: #4, line: #6, line: #10<br>Show More · line: #2, line: #6, line: #12, line: #13<br>Max Height · line: #2, line: #6, line: #12, line: #13<br>Tabs · line: #4 | both | both | font-family | Geist Mono | not there | Keep | [8](#reason-8) |
| code-block-a8db6 | Lead preview · line: #4, line: #6, line: #10<br>Show More · line: #2, line: #6, line: #12, line: #13<br>Max Height · line: #2, line: #6, line: #12, line: #13<br>Tabs · line: #4 | both | both | font-weight | 400 | not there | Keep | [8](#reason-8) |
| code-block-242bd | Lead preview · line: #4, line: #6, line: #10<br>Show More · line: #2, line: #6, line: #12, line: #13<br>Max Height · line: #2, line: #6, line: #12, line: #13<br>Tabs · line: #4 | both | both | line-height | 22.75px | not there | Keep | [8](#reason-8) |
| code-block-7f198 | Lead preview · line: #4, line: #6, line: #10<br>Show More · line: #2, line: #6<br>Max Height · line: #2, line: #6<br>Tabs · line: #4 | both | light | color | rgb(215, 58, 73) | not there | Keep | [8](#reason-8) |
| code-block-4bc2a | Lead preview · line: #5, line: #9 | both | light | background-color | transparent | rgb(245, 245, 245) | Keep | [4](#reason-4) |
| code-block-69554 | Lead preview · line: #5, line: #9<br>Start Line · line: #1<br>Show More · line: #1, line: #7<br>Max Height · line: #1, line: #7<br>Typeset · line: #2 | both | both | font-size | not there | 14px | Keep | [8](#reason-8) |
| code-block-114a1 | Lead preview · line: #5, line: #9<br>Start Line · line: #1<br>Show More · line: #1, line: #7<br>Max Height · line: #1, line: #7<br>Typeset · line: #2 | both | both | font-family | not there | ui-monospace | Keep | [8](#reason-8) |
| code-block-aba35 | Lead preview · line: #5, line: #9<br>Start Line · line: #1<br>Show More · line: #1, line: #7<br>Max Height · line: #1, line: #7<br>Typeset · line: #2 | both | both | font-weight | not there | 400 | Keep | [8](#reason-8) |
| code-block-b8504 | Lead preview · line: #5, line: #9<br>Start Line · line: #1<br>Show More · line: #1, line: #7<br>Max Height · line: #1, line: #7<br>Typeset · line: #2 | both | both | line-height | not there | 22.75px | Keep | [8](#reason-8) |
| code-block-68570 | Lead preview · line: #5, line: #9<br>Start Line · line: #1<br>Show More · line: #1, line: #7<br>Max Height · line: #1, line: #7<br>Typeset · line: #2 | both | light | color | not there | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| code-block-96b26 | Lead preview · line: #6, line: #7, line: #8 | both | light | background-color | rgba(0, 0, 0, 0.05) | rgb(245, 245, 245) | Keep | [4](#reason-4) |
| code-block-81ab2 | Lead preview · line: #7, line: #8, line: })<br>Start Line · line: }, line: #3, line: #4<br>Show More · line: #11, line: #14, line: #16, line: #17, line: }<br>Max Height · line: #11, line: #14, line: #16, line: #17, line: }<br>Typeset · line: }<br>Syntax Highlighting · line: }<br>Languages · line: }<br>Terminal Output · line: $ pnpm test, line: #7, content: #1<br>Markdown · line: } | both | light | color | rgb(36, 41, 46) | rgb(10, 10, 10) | Keep | [4](#reason-4) |
| code-block-99746 | Lead preview · line: }) | both | light | background-color | rgba(0, 0, 0, 0.05) | transparent | Keep | [4](#reason-4) |
| code-block-6c800 | Lead preview · control<br>Header · control: Copy<br>Actions · control: Download, control: Copy<br>Height · control: Copy<br>Show More · control: Copy<br>Max Height · control: Copy<br>Size · control<br>Destructive · control: Copy<br>Tabs · control: Copy<br>Message · control: Copy<br>Typeset · control: Copy<br>Terminal Output · control: Copy<br>Markdown · control: Copy | desktop | light | hover | background-color rgba(0, 0, 0, 0.05); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [4](#reason-4) |
| code-block-73a2f | Basic · root: #1 | both | both | height | 259.5px | 216px | Keep | [4](#reason-4) |
| code-block-080b3 | Basic · content: #1 | both | both | height | 259.5px | 214px | Keep | [4](#reason-4) |
| code-block-a5873 | Header · root: #1 | both | both | height | 151px | 198.5px | Keep | [4](#reason-4) |
| code-block-b8022 | Header · content: #1 | both | both | height | 115px | 160.5px | Keep | [4](#reason-4) |
| code-block-3c801 | Actions · root: #1 | desktop | both | height | 287.5px | 266.75px | Keep | [4](#reason-4) |
| code-block-108d8 | Actions · content: #1 | desktop | both | height | 251.5px | 228.75px | Keep | [4](#reason-4) |
| code-block-1a6d9 | Actions · control: Wrap lines | desktop | light | hover | background-color rgba(0, 0, 0, 0.05) | background-color rgb(245, 245, 245) | Keep | [4](#reason-4) |
| code-block-69047 | Floating Actions · root: #1 | both | both | height | 191.25px | 56.75px | Keep | [4](#reason-4) |
| code-block-608a0 | Floating Actions · content: #1 | both | both | height | 191.25px | 54.75px | Keep | [4](#reason-4) |
| code-block-61124 | Floating Actions · copy: #1 | both | light | background-color | rgb(255, 255, 255) | transparent | Keep | [4](#reason-4) |
| code-block-d3d90 | Floating Actions · copy: #1 | both | light | box-shadow | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px | none | Keep | [4](#reason-4) |
| code-block-0d4d6 | Floating Actions · control: Copy | desktop | light | hover | no change | background-color rgb(245, 245, 245) | Keep | [4](#reason-4) |
| code-block-e9606 | Line Numbers · root: #1 | both | both | height | 214px | 352.5px | Keep | [4](#reason-4) |
| code-block-fccfb | Line Numbers · content: #1 | both | both | height | 214px | 350.5px | Keep | [4](#reason-4) |
| code-block-c9fff | Start Line · root: #1 | both | both | height | 310.25px | 244px | Keep | [4](#reason-4) |
| code-block-7ecbd | Start Line · content: #1 | both | both | height | 274.25px | 206px | Keep | [4](#reason-4) |
| code-block-848b9 | Wrap · root: #1 | desktop | both | height | 54.75px | 147.75px | Keep | [4](#reason-4) |
| code-block-b34f1 | Wrap · content: #1 | desktop | both | height | 54.75px | 145.75px | Keep | [4](#reason-4) |
| code-block-e5a13 | Highlighted Lines · root: #1 | both | both | height | 236.75px | 352.5px | Keep | [4](#reason-4) |
| code-block-b9800 | Highlighted Lines · content: #1 | both | both | height | 236.75px | 350.5px | Keep | [4](#reason-4) |
| code-block-51ec8 | Diff · root: #1 | both | both | height | 196.5px | 175.75px | Keep | [4](#reason-4) |
| code-block-cc375 | Diff · content: #1 | both | both | height | 160.5px | 137.75px | Keep | [4](#reason-4) |
| code-block-2be8e | Diff · line: #1, line: #2, line: }<br>Syntax Highlighting · line: #1, line: #2, line: } | both | both | gap | 0px | 0px 12px | Keep | [4](#reason-4) |
| code-block-fc408 | Diff · line: #2 | both | light | background-color | rgba(226, 0, 10, 0.1) | rgb(245, 245, 245) | Keep | [4](#reason-4) |
| code-block-e2c7b | Height · root: #1 | both | both | height | 228px | 230px | Keep | [4](#reason-4) |
| code-block-2e618 | Show More · root: #1<br>Max Height · root: #1 | both | both | height | 332px | 334px | Keep | [4](#reason-4) |
| code-block-d3ce4 | Show More · content: #1<br>Max Height · content: #1 | both | light | color | rgb(3, 47, 98) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| code-block-98ea0 | Show More · line: #12, line: #13<br>Max Height · line: #12, line: #13 | both | light | color | rgb(36, 41, 46) | not there | Keep | [8](#reason-8) |
| code-block-f378b | Show More · line: #15<br>Max Height · line: #15<br>RTL · line: #1, content: #1 | both | light | color | rgb(111, 66, 193) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| code-block-1cfd9 | Show More · control: Show more<br>Max Height · control: Show more | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| code-block-07082 | Size · root: #1 | desktop | both | height | 151px | 153px | Keep | [4](#reason-4) |
| code-block-8edae | Size · root: #2 | desktop | both | height | 124px | 126px | Keep | [4](#reason-4) |
| code-block-728b1 | Size · root: #2<br>Trace · root | both | both | border-radius | 14px | 10px | Keep | [4](#reason-4) |
| code-block-be8c4 | Destructive · root: #1 | desktop | both | height | 196.5px | 175.75px | Keep | [4](#reason-4) |
| code-block-c308b | Destructive · root: #1<br>Trace · root: #2 | both | light | background-color | rgba(235, 0, 20, 0.05) | transparent | Keep | [4](#reason-4) |
| code-block-6469b | Destructive · root: #1<br>Trace · root: #2 | both | light | box-shadow | rgba(235, 0, 13, 0.15) 0px 0px 0px 1px | none | Keep | [4](#reason-4) |
| code-block-ff6b5 | Destructive · content: #1 | desktop | both | height | 160.5px | 137.75px | Keep | [4](#reason-4) |
| code-block-f8b7e | Trace · root: #1 | both | both | height | 63px | 65px | Keep | [4](#reason-4) |
| code-block-a1f02 | Trace · root: #2 | desktop | both | height | 102px | 123.5px | Keep | [4](#reason-4) |
| code-block-6fce0 | Trace · content: #2 | desktop | both | height | 102px | 121.5px | Keep | [4](#reason-4) |
| code-block-25c33 | Trace · control: Ran node --version<br>Tabs · control: chat.tsx, control: .env.local | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| code-block-9636d | Tabs · root: #1 | both | both | height | 242px | 380.5px | Keep | [4](#reason-4) |
| code-block-229b3 | Tabs · content: #1 | both | both | height | 206px | 342.5px | Keep | [4](#reason-4) |
| code-block-dddbf | Message · root: #1 | both | both | height | 333px | 153px | Keep | [4](#reason-4) |
| code-block-9f4c8 | Message · content: #1 | both | both | height | 297px | 115px | Keep | [4](#reason-4) |
| code-block-4672c | Typeset · root: #1 | both | both | height | 242px | 153px | Keep | [4](#reason-4) |
| code-block-059fb | Typeset · content: #1 | both | both | height | 206px | 115px | Keep | [4](#reason-4) |
| code-block-770eb | RTL · root: #1 | both | both | height | not there | 380.5px | Keep | [4](#reason-4) |
| code-block-d45e1 | RTL · header: الطرفية | both | both | height | 32px | 36px | Keep | [4](#reason-4) |
| code-block-ccba9 | RTL · header: الطرفية | both | both | padding | 12px 12px 0px | 16px 16px 0px | Keep | [4](#reason-4) |
| code-block-4f5d9 | RTL · content: #1 | both | both | height | 65.5px | 342.5px | Keep | [4](#reason-4) |
| code-block-912b4 | RTL · content: #1 | both | both | padding | 8px 12px 12px | 8px 16px 16px | Keep | [4](#reason-4) |
| code-block-9209f | RTL · line: #1 | both | both | padding | 0px 12px | 0px 16px | Keep | [4](#reason-4) |
| code-block-ad569 | Syntax Highlighting · root: #1 | both | both | height | 196.5px | 244px | Keep | [4](#reason-4) |
| code-block-c6281 | Syntax Highlighting · content: #1 | both | both | height | 160.5px | 206px | Keep | [4](#reason-4) |
| code-block-1f613 | Syntax Highlighting · content: #1 | both | light | color | rgb(36, 41, 46) | rgb(87, 96, 106) | Keep | [4](#reason-4) |
| code-block-5f7b9 | Syntax Highlighting · line: #1 | both | light | color | rgb(0, 92, 197) | rgb(87, 96, 106) | Keep | [4](#reason-4) |
| code-block-9e08a | Syntax Highlighting · line: #2 | both | light | color | rgb(0, 92, 197) | rgb(164, 14, 38) | Keep | [4](#reason-4) |
| code-block-6a68e | Languages · root: #1 | both | both | height | 173.75px | 175.75px | Keep | [4](#reason-4) |
| code-block-97555 | Languages · root: #2 | both | both | height | 105.5px | 107.5px | Keep | [4](#reason-4) |
| code-block-2bdee | Languages · root: #3 | both | both | height | 82.75px | 84.75px | Keep | [4](#reason-4) |
| code-block-c8262 | Languages · content: #1, content: #2, line: @import "tailwindcss";, line: #2, line: return f"Hello, {name}!"<br>Markdown · content: #1, line: #1, line: #2<br>Terminal Output · line: #3, line: #5 | both | light | color | rgb(215, 58, 73) | rgb(164, 14, 38) | Keep | [4](#reason-4) |
| code-block-57713 | Languages · line: :root { | both | light | color | rgb(111, 66, 193) | rgb(130, 80, 223) | Keep | [4](#reason-4) |
| code-block-b0cc8 | Languages · line: --radius: 0.625rem; | both | light | color | rgb(227, 98, 9) | rgb(130, 80, 223) | Keep | [4](#reason-4) |
| code-block-f162c | Terminal Output · root: #1 | desktop | both | height | 242px | 244px | Keep | [4](#reason-4) |
| code-block-ecf51 | Terminal Output · line: #1, line: #2 | both | light | color | rgb(40, 167, 69) | rgb(17, 99, 41) | Keep | [4](#reason-4) |
| code-block-62ac8 | Markdown · root: #1 | both | both | height | 287.5px | 244px | Keep | [4](#reason-4) |
| code-block-a06fa | Markdown · content: #1 | both | both | height | 251.5px | 206px | Keep | [4](#reason-4) |
| code-block-0fa99 | every example except Wrap, Destructive, Trace, RTL · root<br>Wrap · root: #1<br>Trace · root: #1 | both | dark | background-color | rgb(38, 38, 38) | rgba(255, 255, 255, 0.04) | Keep | [4](#reason-4) |
| code-block-6fa99 | main demo · root<br>every example except Wrap, Destructive, Trace, RTL · root<br>Wrap · root: #1<br>Trace · root: #1<br>Floating Actions · copy: #1 | both | dark | box-shadow | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px | none | Keep | [4](#reason-4) |
| code-block-8a786 | Lead preview · content: #1, line: #1, line: #3<br>Start Line · content: #1, line: #2<br>Tabs · content: #1, line: #1, line: #3, line: #5, line: #7<br>Message · content: #1<br>Typeset · content: #1, line: #1, line: #3<br>Show More · line: #3, line: #5, line: #8, line: #9<br>Max Height · line: #3, line: #5, line: #8, line: #9<br>Markdown · line: #4 | both | dark | color | rgb(249, 117, 131) | rgb(250, 250, 250) | Keep | [4](#reason-4) |
| code-block-a73bd | Lead preview · line: #4, line: #6, line: #10<br>Show More · line: #2, line: #6<br>Max Height · line: #2, line: #6<br>Tabs · line: #4 | both | dark | color | rgb(249, 117, 131) | not there | Keep | [8](#reason-8) |
| code-block-bf973 | Lead preview · line: #5, line: #9 | both | dark | background-color | transparent | rgb(38, 38, 38) | Keep | [4](#reason-4) |
| code-block-c7f3d | Lead preview · line: #5, line: #9<br>Start Line · line: #1<br>Show More · line: #1, line: #7<br>Max Height · line: #1, line: #7<br>Typeset · line: #2 | both | dark | color | not there | rgb(250, 250, 250) | Keep | [8](#reason-8) |
| code-block-abf45 | Lead preview · line: #6, line: #7, line: #8 | both | dark | background-color | rgba(255, 255, 255, 0.05) | rgb(38, 38, 38) | Keep | [4](#reason-4) |
| code-block-9e047 | Lead preview · line: #7, line: #8, line: })<br>Start Line · line: }, line: #3, line: #4<br>Show More · line: #11, line: #14, line: #16, line: #17, line: }<br>Max Height · line: #11, line: #14, line: #16, line: #17, line: }<br>Typeset · line: }<br>Syntax Highlighting · line: }<br>Languages · line: }<br>Terminal Output · line: $ pnpm test, line: #7, content: #1<br>Markdown · line: } | both | dark | color | rgb(225, 228, 232) | rgb(250, 250, 250) | Keep | [4](#reason-4) |
| code-block-13b61 | Lead preview · line: }) | both | dark | background-color | rgba(255, 255, 255, 0.05) | transparent | Keep | [4](#reason-4) |
| code-block-12165 | Lead preview · control<br>Header · control: Copy<br>Actions · control: Download, control: Copy<br>Height · control: Copy<br>Show More · control: Copy<br>Max Height · control: Copy<br>Size · control<br>Destructive · control: Copy<br>Tabs · control: Copy<br>Message · control: Copy<br>Typeset · control: Copy<br>Terminal Output · control: Copy<br>Markdown · control: Copy | desktop | dark | hover | background-color rgba(245, 245, 245, 0.1); color rgb(250, 250, 250) | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) | Keep | [4](#reason-4) |
| code-block-a9f00 | Actions · control: Wrap lines<br>Floating Actions · control: Copy | desktop | dark | hover | background-color rgba(245, 245, 245, 0.1) | background-color rgba(38, 38, 38, 0.5) | Keep | [4](#reason-4) |
| code-block-787cc | Floating Actions · copy: #1 | both | dark | background-color | rgb(10, 10, 10) | transparent | Keep | [4](#reason-4) |
| code-block-55f95 | Diff · line: #2 | both | dark | background-color | rgba(255, 98, 98, 0.1) | rgb(38, 38, 38) | Keep | [4](#reason-4) |
| code-block-21a41 | Show More · content: #1<br>Max Height · content: #1 | both | dark | color | rgb(158, 203, 255) | rgb(250, 250, 250) | Keep | [3](#reason-3) |
| code-block-25c14 | Show More · line: #12, line: #13<br>Max Height · line: #12, line: #13 | both | dark | color | rgb(225, 228, 232) | not there | Keep | [8](#reason-8) |
| code-block-a80bd | Show More · line: #15<br>Max Height · line: #15<br>RTL · line: #1, content: #1 | both | dark | color | rgb(179, 146, 240) | rgb(250, 250, 250) | Keep | [3](#reason-3) |
| code-block-1bdf5 | Destructive · root: #1<br>Trace · root: #2 | both | dark | background-color | rgba(255, 98, 98, 0.1) | transparent | Keep | [4](#reason-4) |
| code-block-3bbf9 | Destructive · root: #1<br>Trace · root: #2 | both | dark | box-shadow | rgba(255, 100, 105, 0.2) 0px 0px 0px 1px | none | Keep | [4](#reason-4) |
| code-block-45efd | Syntax Highlighting · content: #1 | both | dark | color | rgb(225, 228, 232) | rgb(139, 148, 158) | Keep | [4](#reason-4) |
| code-block-74fb3 | Syntax Highlighting · line: #1 | both | dark | color | rgb(121, 184, 255) | rgb(139, 148, 158) | Keep | [4](#reason-4) |
| code-block-aa94c | Syntax Highlighting · line: #2 | both | dark | color | rgb(121, 184, 255) | rgb(255, 123, 114) | Keep | [4](#reason-4) |
| code-block-a73b0 | Languages · content: #1, content: #2, line: @import "tailwindcss";, line: #2, line: return f"Hello, {name}!"<br>Markdown · content: #1, line: #1, line: #2 | both | dark | color | rgb(249, 117, 131) | rgb(255, 123, 114) | Keep | [4](#reason-4) |
| code-block-bfe29 | Languages · line: :root { | both | dark | color | rgb(179, 146, 240) | rgb(210, 168, 255) | Keep | [4](#reason-4) |
| code-block-41956 | Languages · line: --radius: 0.625rem; | both | dark | color | rgb(255, 171, 112) | rgb(210, 168, 255) | Keep | [4](#reason-4) |
| code-block-8a528 | Terminal Output · line: #1, line: #2 | both | dark | color | rgb(52, 208, 88) | rgb(86, 211, 100) | Keep | [4](#reason-4) |
| code-block-8cb1b | Terminal Output · line: #3, line: #5 | both | dark | color | rgb(234, 74, 90) | rgb(255, 123, 114) | Keep | [4](#reason-4) |
| code-block-b5458 | Markdown · control: Replay | desktop | dark | hover | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.07) | Keep | [4](#reason-4) |
| code-block-73ef4 | Actions · root: #1 | mobile | both | height | 424px | 312.25px | Keep | [4](#reason-4) |
| code-block-cdf0c | Actions · content: #1 | mobile | both | height | 388px | 274.25px | Keep | [4](#reason-4) |
| code-block-eac2d | Wrap · root: #1 | mobile | both | height | 54.75px | 238.75px | Keep | [4](#reason-4) |
| code-block-28329 | Wrap · content: #1 | mobile | both | height | 54.75px | 236.75px | Keep | [4](#reason-4) |
| code-block-0c128 | Size · root: #1 | mobile | both | height | 219.25px | 153px | Keep | [4](#reason-4) |
| code-block-b6496 | Size · root: #2 | mobile | both | height | 143.5px | 126px | Keep | [4](#reason-4) |
| code-block-238de | Destructive · root: #1 | mobile | both | height | 264.75px | 266.75px | Keep | [4](#reason-4) |
| code-block-edf5a | Trace · root: #2 | mobile | both | height | 160.5px | 123.5px | Keep | [4](#reason-4) |
| code-block-38590 | Trace · content: #2 | mobile | both | height | 160.5px | 121.5px | Keep | [4](#reason-4) |
| code-block-766c2 | Terminal Output · root: #1 | mobile | both | height | 355.75px | 335px | Keep | [4](#reason-4) |
| collapsible-9d3fc | main demo · root<br>main demo, open · panel | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| collapsible-0c513 | main demo · root, trigger, icon<br>main demo, open · panel<br>Lead preview · root: #1<br>Basic · root: Product details<br>File Tree · root<br>every example · trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| collapsible-6f4ce | every example except Settings Panel · root<br>every example · icon, trigger | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| collapsible-600f2 | Settings Panel · root: Radius X Radius Y | both | both | font-size | 14px | not there | Keep | [8](#reason-8) |
| collapsible-d197a | Settings Panel · root: Radius X Radius Y | both | both | font-family | Geist | not there | Keep | [8](#reason-8) |
| collapsible-20e2b | Settings Panel · root: Radius X Radius Y | both | both | font-weight | 500 | not there | Keep | [8](#reason-8) |
| collapsible-9258a | Settings Panel · root: Radius X Radius Y | both | both | line-height | 19.25px | not there | Keep | [8](#reason-8) |
| collapsible-003ef | Settings Panel · root: Radius X Radius Y | both | light | color | rgb(0, 0, 0) | not there | Keep | [8](#reason-8) |
| collapsible-cf233 | File Tree · control: Outline | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| collapsible-eaef4 | RTL · root: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| collapsible-8b546 | Settings Panel · root: Radius X Radius Y | both | dark | color | rgb(250, 250, 250) | not there | Keep | [8](#reason-8) |
| collapsible-aa8fd | main demo · root<br>main demo, open · panel | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| combobox-8ed4e | main demo · root | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| combobox-27e90 | main demo · root, input, trigger, icon<br>main demo, open · popup, list, item<br>main demo, highlighted · highlighted item<br>Lead preview · input: #1<br>Basic · input: #1<br>Multiple · input: #1<br>Clear Button · input: #1<br>Groups · input: #1<br>Custom Items · input: #1<br>Invalid · input: #1<br>Disabled · input: #1<br>Auto Highlight · input: #1<br>Input Group · input: #1<br>Popup · trigger: Select country | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| combobox-ad5d9 | Lead preview · input: #1<br>Basic · input: #1<br>Multiple · input: #1<br>Clear Button · input: #1<br>Groups · input: #1<br>Custom Items · input: #1<br>Invalid · input: #1<br>Disabled · input: #1<br>Auto Highlight · input: #1<br>Input Group · input: #1<br>RTL · input: #1<br>Popup · trigger: Select country | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| combobox-e593c | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Clear Button · control: unnamed<br>Groups · control: unnamed<br>Custom Items · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed<br>Input Group · control: unnamed | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| combobox-471ca | RTL · input: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| combobox-88215 | main demo, highlighted · highlighted item | both | dark | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) | Keep | [3](#reason-3) |
| combobox-5ff61 | main demo · root | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| command-16014 | main demo · root, list, group, separator, field | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| command-d7652 | main demo · root, input, icon, list, group, heading, item, itemIcon, shortcut, separator, field, selected item<br>Lead preview · input: #1, list: #1, group, heading, item, shortcut, selected item: Calendar | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| command-ff43f | Lead preview · root: #1<br>RTL · root: #1<br>every example · list, group | both | both | font-size | 12px | 14px | Keep | [8](#reason-8) |
| command-8fffb | every example except RTL · root | both | both | font-family | Geist | Inter | Keep | [8](#reason-8) |
| command-a9507 | Lead preview · root: #1<br>RTL · root: #1<br>every example · list, group | both | both | font-weight | 500 | 400 | Keep | [8](#reason-8) |
| command-adade | Lead preview · root: #1<br>RTL · root: #1<br>every example · list, group | both | both | line-height | 16px | 20px | Keep | [8](#reason-8) |
| command-a572e | Lead preview · root: #1<br>RTL · root: #1<br>every example · list, group | both | light | color | rgb(115, 115, 115) | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| command-e15e5 | every example · input, item, selected item<br>Lead preview · itemIcon: #1, itemIcon: #2, itemIcon: #3, itemIcon: #4, itemIcon: #5, itemIcon: #6<br>RTL · itemIcon: #1, itemIcon: #2, itemIcon: #3, itemIcon: #4, itemIcon: #5, itemIcon: #6 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| command-b87e2 | every example except Lead preview, RTL · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| command-eaef4 | RTL · root: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [8](#reason-8) |
| command-2a600 | RTL · input: #1, list: #1, group, heading, item, shortcut, selected item: التقويم | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| command-37ceb | Lead preview · root: #1<br>RTL · root: #1<br>every example · list, group | both | dark | color | rgb(161, 161, 161) | rgb(250, 250, 250) | Keep | [8](#reason-8) |
| command-c3e68 | main demo · root, list, group, separator, field | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| context-menu-d8588 | main demo · area<br>main demo, open · popup, item, shortcut, separator, submenu | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| context-menu-bafed | every example except RTL · area | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| context-menu-063bf | every example · area | desktop | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| context-menu-88cd4 | RTL · area: #1 | desktop | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| context-menu-86e55 | every example except RTL · area | mobile | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| context-menu-932cc | every example · area | mobile | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| context-menu-ffc6d | RTL · area: اضغط مطولاً هنا | mobile | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| data-table-5b86a | main demo · input, table, head, cell, checkbox, trigger<br>main demo, open · popup, item<br>Lead preview · input: #1, table: #1, head, cell: Success, cell: $316.00, cell: Success (2), cell: $242.00, cell: Processing, cell: $837.00, cell: Success (3), cell: $874.00, cell: Failed, cell: $721.00, trigger: Columns, trigger: Email | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| data-table-dbc6f | every example · input, table, head<br>Lead preview · cell: Success, cell: $316.00, cell: Success (2), cell: $242.00, cell: Processing, cell: $837.00, cell: Success (3), cell: $874.00, cell: Failed, cell: $721.00, trigger: Columns, trigger: Email<br>RTL · cell: ناجح, cell: ناجح (2), cell: قيد المعالجة, cell: ناجح (3), cell: فشل, trigger: الأعمدة, trigger: البريد الإلكتروني | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| data-table-fd7bb | RTL · input: #1, table: #1, head, cell: ناجح, cell: ناجح (2), cell: قيد المعالجة, cell: ناجح (3), cell: فشل, trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| date-picker-67456 | main demo · trigger<br>main demo, open · popup, calendar, previous, caption, weekday, day<br>every example except RTL · trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| date-picker-513c1 | every example except Lead preview, RTL · trigger | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| date-picker-b86a1 | RTL · trigger: اختر تاريخًا | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| dialog-b292d | main demo · trigger<br>main demo, open · popup, overlay, header, title, description, footer, label, input, cancel, submit, close<br>every example except RTL · trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| dialog-5327b | main demo, open · submit | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| dialog-8ed6d | every example · trigger | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| dialog-d55d5 | RTL · trigger: فتح الحوار | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| direction-0070a | main demo · card, header, description, label, input, button, content, footer<br>Lead preview · description: #1, label, input, button, content: #1, footer: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| direction-4c8e3 | main demo · title<br>Lead preview · card: #1, header: #1, title: تسجيل الدخول إلى حسابك | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| direction-85c20 | Lead preview · card: #1, header: #1, title: تسجيل الدخول إلى حسابك, label, input, button: #1, content: #1 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| direction-eb486 | Lead preview · button: إنشاء حساب | both | light | color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| direction-1b8b9 | Lead preview · button: تسجيل الدخول | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| direction-13059 | Lead preview · control: نسيت كلمة المرور؟ | both | both | target width | 110px | 94px | Keep | [6](#reason-6) |
| direction-cb96a | Lead preview · control: نسيت كلمة المرور؟ | both | both | target height | 30px | 20px | Keep | [6](#reason-6) |
| direction-37c24 | Lead preview · control: نسيت كلمة المرور؟ | both | both | target beyond box | 6px 0px 4px 0px | 0px 0px 0px 0px | Keep | [6](#reason-6) |
| direction-20a32 | Lead preview · control: تسجيل الدخول | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| drawer-15a20 | main demo · trigger<br>every example · trigger | both | both | padding | 0px 12px | 4px 10px | Keep | [4](#reason-4) |
| drawer-37df4 | main demo · trigger<br>main demo, open · popup, overlay, content, header, title, description, footer<br>every example · trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| drawer-a626a | main demo · trigger<br>every example · trigger | both | both | border-radius | 18px | 10px | Keep | [4](#reason-4) |
| drawer-7af5b | main demo, open · popup | desktop | both | height | 784px | 800px | Keep | [4](#reason-4) |
| drawer-ba681 | main demo, open · popup, content | desktop | both | border-radius | 24px | 14px 0px 0px 14px | Keep | [4](#reason-4) |
| drawer-d0001 | main demo, open · popup | desktop | both | border-width | 1px | 0px \| 0px \| 0px \| 1px | Keep | [4](#reason-4) |
| drawer-d7741 | main demo, open · popup | desktop | both | border-style | solid | none \| none \| none \| solid | Keep | [4](#reason-4) |
| drawer-cd992 | main demo, open · popup | desktop | light | border-color | rgb(255, 255, 255) | none \| none \| none \| rgb(229, 229, 229) | Keep | [4](#reason-4) |
| drawer-b8aab | main demo, open · popup | both | both | box-shadow | rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | none | Keep | [4](#reason-4) |
| drawer-d7d0f | main demo, open · overlay | both | both | background-color | rgba(0, 0, 0, 0.3) | rgba(0, 0, 0, 0.1) | Keep | [4](#reason-4) |
| drawer-975b8 | main demo, open · content | desktop | both | height | 782px | 800px | Keep | [4](#reason-4) |
| drawer-a22cc | main demo, open · footer | both | both | height | 90px | 88px | Keep | [4](#reason-4) |
| drawer-43548 | every example except Non-modal, Snap Points, Responsive · control | desktop | light | hover | background-color rgb(229, 229, 229) | background-color rgb(231, 231, 231) | Keep | [4](#reason-4) |
| drawer-cea5b | Non-modal · trigger: Non Modal<br>Snap Points · trigger: Open Snap Drawer<br>Responsive · trigger: Edit Profile | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| drawer-33faf | main demo, open · popup | desktop | dark | border-color | rgba(245, 255, 255, 0.1) | none \| none \| none \| rgba(245, 255, 255, 0.1) | Keep | [4](#reason-4) |
| drawer-a15c3 | Non-modal · trigger: Non Modal<br>Snap Points · trigger: Open Snap Drawer<br>Responsive · trigger: Edit Profile | both | dark | border-color | rgba(245, 255, 255, 0.1) | rgba(255, 255, 255, 0.15) | Keep | [4](#reason-4) |
| drawer-25ed1 | Non-modal · trigger: Non Modal<br>Snap Points · trigger: Open Snap Drawer<br>Responsive · trigger: Edit Profile | both | dark | background-color | transparent | rgba(255, 255, 255, 0.04) | Keep | [4](#reason-4) |
| drawer-c2f31 | Non-modal · control: Non Modal<br>Snap Points · control: Open Snap Drawer<br>Responsive · control: Edit Profile | desktop | dark | hover | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.07) | Keep | [4](#reason-4) |
| drawer-dc674 | main demo, open · popup | mobile | both | height | 625px | 579px | Keep | [4](#reason-4) |
| drawer-465bc | main demo, open · popup, content | mobile | both | border-radius | 24px | 14px 14px 0px 0px | Keep | [4](#reason-4) |
| drawer-e9ef4 | main demo, open · popup | mobile | both | border-width | 1px | 1px \| 0px \| 0px \| 0px | Keep | [4](#reason-4) |
| drawer-dfe2e | main demo, open · popup | mobile | both | border-style | solid | solid \| none \| none \| none | Keep | [4](#reason-4) |
| drawer-376f4 | main demo, open · popup | mobile | light | border-color | rgb(255, 255, 255) | rgb(229, 229, 229) \| none \| none \| none | Keep | [4](#reason-4) |
| drawer-55166 | main demo, open · content | mobile | both | height | 611px | 566px | Keep | [4](#reason-4) |
| drawer-504fb | main demo, open · popup | mobile | dark | border-color | rgba(245, 255, 255, 0.1) | rgba(245, 255, 255, 0.1) \| none \| none \| none | Keep | [4](#reason-4) |
| dropdown-menu-4898d | main demo · trigger<br>main demo, open · popup, item, label, separator, shortcut, submenu<br>main demo, highlighted · highlighted item<br>every example except RTL · trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| dropdown-menu-8ed6d | every example · trigger | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| dropdown-menu-b6c3a | RTL · trigger: افتح القائمة | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| dropdown-menu-88215 | main demo, highlighted · highlighted item | both | dark | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) | Keep | [3](#reason-3) |
| empty-26d67 | main demo · root, header, media, icon | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| empty-9f1bf | main demo · root, header, media, icon, title, description, content, button<br>every example · root, header, title<br>every example except RTL · description, content, button | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| empty-13335 | main demo · button<br>main demo, focused · button<br>Lead preview · button: Create Project<br>Avatar · button: Leave Message<br>Avatar Group · button: Invite Members<br>RTL · button: إنشاء مشروع | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| empty-79de7 | every example except Avatar, Avatar Group · root, header<br>every example · icon, title<br>Lead preview · button: Import Project<br>Outline · button: Upload Files, content: Upload Files<br>Background · button: Refresh, content: Refresh<br>RTL · button: استيراد مشروع | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| empty-3ca3d | Lead preview · control: Create Project<br>Avatar · control: Leave Message<br>Avatar Group · control: Invite Members<br>RTL · control: إنشاء مشروع | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| empty-584ab | every example · media | both | both | font-size | not there | 14px | Keep | [8](#reason-8) |
| empty-c6ace | every example · media | both | both | font-family | not there | Inter | Keep | [8](#reason-8) |
| empty-ead05 | every example · media | both | both | font-weight | not there | 400 | Keep | [8](#reason-8) |
| empty-fb60d | every example · media | both | both | line-height | not there | 20px | Keep | [8](#reason-8) |
| empty-47a25 | every example · media | both | light | color | not there | rgb(115, 115, 115) | Keep | [8](#reason-8) |
| empty-694a2 | InputGroup · control: Contact support | desktop | light | hover | color rgb(0, 0, 0) | color rgb(23, 23, 23) | Keep | [3](#reason-3) |
| empty-2319a | RTL · description: #1, content: #1, button | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| empty-9e7e4 | every example · media | both | dark | color | not there | rgb(161, 161, 161) | Keep | [8](#reason-8) |
| empty-2f4af | main demo · root<br>Lead preview · root: #1 | mobile | both | height | 261.5px | 284.25px | Keep | [12](#reason-12) |
| empty-100c2 | main demo · root, header, media, icon | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| empty-80f90 | main demo · header<br>Lead preview · header: #1 | mobile | both | height | 121.5px | 144.25px | Keep | [12](#reason-12) |
| empty-4bca0 | main demo · description<br>Lead preview · description: #1<br>Avatar · description: #1<br>InputGroup · description: #1 | mobile | both | height | 45.5px | 68.25px | Keep | [12](#reason-12) |
| field-dc0a9 | main demo · fieldSet, group, field, checkbox | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| field-ad59c | main demo · fieldSet, legend, group, field, label, description, separator, input, select, checkbox, textarea, button<br>every example except RTL · fieldSet, legend, group, field, description, input<br>every example except Field Group, RTL · label<br>Field Group · label: Push notifications, label: Push notifications (2), label: Email notifications<br>Lead preview · select, textarea: #1, button: Submit<br>Textarea · textarea: #1<br>Responsive Layout · button: Submit | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| field-1c157 | main demo · checkbox<br>Lead preview · checkbox: #1<br>Checkbox · checkbox: #5<br>Field Group · checkbox: #1<br>RTL · checkbox: #1 | both | light | border-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| field-ced3b | main demo · checkbox, button<br>main demo, focused · checkbox, button<br>Lead preview · checkbox: #1<br>Checkbox · checkbox: #5<br>Field Group · checkbox: #1<br>RTL · checkbox: #1<br>every example · button | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| field-02b6d | every example · fieldSet, legend, group, input, textarea<br>every example except Lead preview, RTL, Responsive Layout · field<br>Lead preview · field: Name on Card, field: #1, field: Month MM, field: Year YYYY, field: CVV, field: Same as shipping address, field: Comments<br>RTL · field: الاسم على البطاقة, field: #1, field: الشهر MM, field: السنة YYYY, field: CVV, field: نفس عنوان الشحن, field: تعليقات<br>Responsive Layout · field: #1<br>every example except Field Group · label<br>Field Group · label: Push notifications, label: Push notifications (2), label: Email notifications | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| field-0b858 | Lead preview · control: Submit<br>RTL · control: إرسال<br>Responsive Layout · control: Submit | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| field-87d7c | Choice Card · label: #1 | both | light | border-color | rgba(0, 0, 0, 0.3) | rgba(23, 23, 23, 0.3) | Keep | [3](#reason-3) |
| field-6a447 | Choice Card · label: #1 | both | light | background-color | rgba(0, 0, 0, 0.05) | rgba(20, 20, 20, 0.05) | Keep | [3](#reason-3) |
| field-04028 | Field Group · control: Manage tasks | desktop | light | hover | color rgb(0, 0, 0) | color rgb(23, 23, 23) | Keep | [3](#reason-3) |
| field-e1c37 | RTL · fieldSet, legend, group, field, label, description, input, select, textarea: #1, button: إرسال | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| field-76f0b | main demo · fieldSet, group, field, checkbox | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| hover-card-b65c4 | main demo · root<br>main demo, open · popup<br>every example except RTL · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| hover-card-f603a | Lead preview · root: Hover Here<br>Basic · root: Hover Here | both | light | color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| hover-card-dbfe8 | Sides · root<br>RTL · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| hover-card-10cdf | RTL · root | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| hover-card-140a6 | RTL · control: أسفل | both | both | target width | 55px | 47px | Keep | [6](#reason-6) |
| input-1480d | main demo · input, label, description<br>every example except RTL · input, label, description | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| input-96601 | every example except Invalid · input, label | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| input-938f1 | Field Group · control: Submit<br>Inline · control: Search<br>Form · control: Submit | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| input-b6142 | RTL · input: #1, label: مفتاح API, description: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| input-group-4b2ab | main demo · group | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| input-group-cab42 | main demo · group, control, addon, icon<br>every example except block-start, RTL · group, control<br>block-start · group: Full Name, control: #1, addon: Full Name<br>every example except block-start, Textarea, RTL · addon<br>Textarea · addon: Line 1, Column 1 Run | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| input-group-c651e | every example · control | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| input-group-3104b | block-start · group: script.js Copy, control: #2, addon: script.js Copy<br>Textarea · addon: script.js | both | both | font-family | Geist Mono | ui-monospace | Keep | [2](#reason-2) |
| input-group-f1ce8 | block-start · control: Copy<br>Button · control: Copy, control: unnamed (3)<br>Dropdown · control: More, control: Search In...<br>Textarea · control: unnamed, control: unnamed (2) | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(0, 0, 0) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| input-group-fc3a3 | block-end · control: Post<br>Textarea · control: Run<br>Custom Input · control: Submit<br>RTL · control: نشر | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| input-group-632de | RTL · group, control, addon | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| input-group-f2134 | main demo · group | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| input-otp-4b2ab | main demo · group | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| input-otp-d3dbb | main demo · group, slot | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| input-otp-dc0ae | every example · group, slot | both | both | font-size | 14px | not there | Keep | [8](#reason-8) |
| input-otp-943b2 | every example except RTL · group, slot | both | both | font-family | Geist | not there | Keep | [8](#reason-8) |
| input-otp-5b338 | every example · group, slot | both | both | font-weight | 400 | not there | Keep | [8](#reason-8) |
| input-otp-2b71e | every example · group, slot | both | both | line-height | 20px | not there | Keep | [8](#reason-8) |
| input-otp-f645a | every example · group, slot | both | light | color | rgb(0, 0, 0) | not there | Keep | [8](#reason-8) |
| input-otp-5b5db | Form · control: I no longer have access to this, control: Contact support | desktop | light | hover | color rgb(0, 0, 0) | color rgb(23, 23, 23) | Keep | [3](#reason-3) |
| input-otp-df4e7 | Form · control: Verify | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| input-otp-4b116 | RTL · group: 1 2 3 4 5 6, slot | both | both | font-family | Noto Sans Arabic | not there | Keep | [8](#reason-8) |
| input-otp-00b0a | RTL · control: رمز التحقق | desktop | both | target width | 320px | 216px | Keep | [6](#reason-6) |
| input-otp-1cb91 | every example · group, slot | both | dark | color | rgb(250, 250, 250) | not there | Keep | [8](#reason-8) |
| input-otp-f2134 | main demo · group | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| input-otp-64ef0 | RTL · control: رمز التحقق | mobile | both | target width | 260px | 216px | Keep | [6](#reason-6) |
| item-e0564 | main demo · item, media, mediaIcon, content, title, description, actions, button, icon<br>every example except RTL · item, content, title, description, actions, button | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| item-c4a7c | every example · item, mediaIcon, title, actions, button, icon<br>every example except Image · content<br>Image · content: #1, content: #2, content: #3 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| item-d65a5 | RTL · item, content, title, description: #1, actions: إجراء, button: إجراء | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| item-17e3d | RTL · control: إجراء | mobile | both | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | Keep | [6](#reason-6) |
| kbd-4b2ab | main demo · group | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| kbd-0ef63 | main demo · group | both | both | font-family | Geist Mono | ui-monospace | Keep | [2](#reason-2) |
| kbd-99b56 | main demo · kbd<br>every example · group, kbd | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| kbd-d2183 | Tooltip · control: Save | desktop | light | Enter | nothing; focus on itself | closes; focus on itself | Keep | [7](#reason-7) |
| kbd-f2134 | main demo · group | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| label-b2c30 | main demo · label, control<br>Lead preview · label: #1<br>Label in Field · label | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| label-df216 | main demo · control | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| label-5a772 | every example · label | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| label-900fa | Label in Field · control: #1 | both | light | border-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| label-b5880 | Label in Field · control: #1 | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| label-4fa5a | Label in Field · control: Submit | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| label-273b0 | RTL · label: قبول الشروط والأحكام | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| label-3c467 | main demo · control | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| marker-4cfe4 | main demo · root, icon, svg, content<br>every example · root, content | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| menubar-2529d | main demo · bar | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| menubar-7251c | main demo · bar, trigger<br>main demo, open · popup, item, separator, shortcut, submenu, open trigger<br>every example except RTL · bar, trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| menubar-c2c9b | every example · bar, trigger | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| menubar-729a9 | RTL · bar: #1, trigger | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| menubar-8def4 | RTL · control: ملف | both | both | target width | 41px | 36px | Keep | [6](#reason-6) |
| menubar-b2ded | RTL · control: ملف, control: تعديل, control: عرض | both | both | target height | 30px | 28px | Keep | [6](#reason-6) |
| menubar-24619 | RTL · control | both | both | target beyond box | 4px 0px 2px 0px | 0px 0px 0px 0px | Keep | [6](#reason-6) |
| menubar-6b4e2 | RTL · control: الملفات الشخصية | desktop | both | target width | 116px | 101px | Keep | [6](#reason-6) |
| menubar-e71f2 | RTL · control: الملفات الشخصية | desktop | both | target height | 30px | 28px | Keep | [6](#reason-6) |
| menubar-3c094 | main demo · bar | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| menubar-ec111 | RTL · control: الملفات الشخصية | mobile | both | target height | 50px | 28px | Keep | [6](#reason-6) |
| message-113a2 | main demo · root, message, content, bubble<br>Lead preview · root: #1, root: #2, message: #1, message: #2, content: #1, content: #2, bubble: #1, bubble: #2, bubble: #3, bubble: #4<br>Avatar · root: #2, message: #2, content: #2, bubble: #2, bubble: #3<br>Group · root: #2, message: #1, content: #1, bubble: #1<br>Actions · bubble: #2 | desktop | both | height | 44.75px | 40.75px | Keep | [4](#reason-4) |
| message-04ed7 | main demo · root, message, avatar, content, footer, bubble<br>every example · root, message, content, footer, bubble | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| message-5061c | Lead preview · root: #1, root: #3, message: #1, message: #3, content: #1, content: #3, bubble: #1, bubble: It's a one-line change.<br>Avatar · root: #2, message: #2, content: #2, bubble: #2<br>Header and Footer · root: #2, message: #2, content: #2, bubble: #2<br>Actions · root: #2, message: #2, content: #2, bubble: #2<br>Attachment · root: #1, root: Thanks. Looks good., message: #1, message: Thanks. Looks good., content: #1, content: Thanks. Looks good., bubble: #1, bubble: Thanks. Looks good. | both | light | color | rgb(239, 246, 255) | rgb(250, 250, 250) | Keep | [4](#reason-4) |
| message-d1be8 | Lead preview · root: #2, root: #4, message: #2, message: #4, content: #2, content: #4, bubble: #2, bubble: #3, bubble: #4<br>Avatar · root: #1, root: #3, message: #1, message: #3, content: #1, content: #3, bubble: #1, bubble: #3, bubble: #4<br>Group · root, message, content, bubble<br>Actions · root: #1, message: #1, content: #1, bubble: #1<br>Attachment · root: #2, message: #2, content: #2, bubble: #2<br>Header and Footer · bubble: #1 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| message-3580f | Lead preview · root: #3, message: #3, content: #3<br>Header and Footer · root: #1, message: #1, content: #1 | both | both | height | 70.75px | 66.75px | Keep | [4](#reason-4) |
| message-620f6 | Lead preview · root: #4, message: #4, content: #4 | desktop | both | height | 97.5px | 89.5px | Keep | [4](#reason-4) |
| message-3b53b | Lead preview · bubble: It's a one-line change.<br>Header and Footer · bubble: #1<br>Attachment · bubble: Thanks. Looks good., root: Thanks. Looks good., message: Thanks. Looks good., content: Thanks. Looks good. | both | both | height | 44.75px | 40.75px | Keep | [4](#reason-4) |
| message-c2b63 | Avatar · root: #1, message: #1, content: #1, bubble: #1<br>Group · root: #3, message: #2, content: #2, bubble: #2<br>Header and Footer · bubble: #2<br>Actions · bubble: #1<br>Attachment · bubble: #1, bubble: #2 | desktop | both | height | 67.5px | 63.5px | Keep | [4](#reason-4) |
| message-d60a3 | Avatar · root: #3, message: #3, content: #3 | desktop | both | height | 143px | 135px | Keep | [4](#reason-4) |
| message-b9ba3 | Avatar · bubble: #4 | desktop | both | height | 90.25px | 86.25px | Keep | [4](#reason-4) |
| message-d1b5a | Group · root: #1 | desktop | both | height | 120.25px | 112.25px | Keep | [4](#reason-4) |
| message-49bf8 | Header and Footer · root: #2, message: #2, content: #2 | desktop | both | height | 93.5px | 89.5px | Keep | [4](#reason-4) |
| message-3f6c7 | Actions · root: #1, message: #1, content: #1 | desktop | both | height | 109.5px | 105.5px | Keep | [4](#reason-4) |
| message-6bc07 | Actions · root: #2, message: #2, content: #2 | desktop | both | height | 78.75px | 74.75px | Keep | [4](#reason-4) |
| message-aef39 | Attachment · root: #1, message: #1, content: #1 | desktop | both | height | 173.5px | 169.5px | Keep | [4](#reason-4) |
| message-e4522 | Attachment · root: #2, message: #2, content: #2 | desktop | both | height | 135.5px | 131.5px | Keep | [4](#reason-4) |
| message-711bd | Lead preview · root: #1, root: #3, message: #1, message: #3, content: #1, content: #3, bubble: #1, bubble: It's a one-line change.<br>Avatar · root: #2, message: #2, content: #2, bubble: #2<br>Header and Footer · root: #2, message: #2, content: #2, bubble: #2<br>Actions · root: #2, message: #2, content: #2, bubble: #2<br>Attachment · root: #1, root: Thanks. Looks good., message: #1, message: Thanks. Looks good., content: #1, content: Thanks. Looks good., bubble: #1, bubble: Thanks. Looks good. | both | dark | color | rgb(239, 246, 255) | rgb(23, 23, 23) | Keep | [4](#reason-4) |
| message-6a116 | Attachment · control: Download | desktop | dark | hover | background-color rgb(51, 47, 48) | background-color rgb(47, 47, 47) | Keep | [4](#reason-4) |
| message-06efc | main demo · root, message, content, bubble<br>Lead preview · root: #1, message: #1, content: #1, bubble: #1, bubble: #3<br>Avatar · root: #2, message: #2, content: #2, bubble: #2, bubble: #3<br>Group · root: #2, message: #1, content: #1, bubble: #1<br>Actions · bubble: #2 | mobile | both | height | 67.5px | 63.5px | Keep | [4](#reason-4) |
| message-17c77 | Lead preview · root: #2, message: #2, content: #2, bubble: #2, bubble: #4 | mobile | both | height | 67.5px | 40.75px | Keep | [4](#reason-4) |
| message-d4d8c | Lead preview · root: #4, message: #4, content: #4 | mobile | both | height | 143px | 112.25px | Keep | [4](#reason-4) |
| message-50dfe | Avatar · root: #1, message: #1, content: #1, bubble: #1<br>Header and Footer · bubble: #2<br>Actions · bubble: #1<br>Attachment · bubble: #2 | mobile | both | height | 90.25px | 63.5px | Keep | [4](#reason-4) |
| message-58637 | Avatar · root: #3, message: #3, content: #3 | mobile | both | height | 211.25px | 180.5px | Keep | [4](#reason-4) |
| message-309c6 | Avatar · bubble: #4 | mobile | both | height | 135.75px | 109px | Keep | [4](#reason-4) |
| message-a1a2f | Group · root: #1 | mobile | both | height | 188.5px | 157.75px | Keep | [4](#reason-4) |
| message-a05e0 | Group · root: #3, message: #2, content: #2, bubble: #2 | mobile | both | height | 113px | 86.25px | Keep | [4](#reason-4) |
| message-10c29 | Header and Footer · root: #2, message: #2, content: #2 | mobile | both | height | 116.25px | 89.5px | Keep | [4](#reason-4) |
| message-cbfbd | Actions · root: #1, message: #1, content: #1 | mobile | both | height | 132.25px | 105.5px | Keep | [4](#reason-4) |
| message-d2564 | Actions · root: #2, message: #2, content: #2 | mobile | both | height | 101.5px | 97.5px | Keep | [4](#reason-4) |
| message-63ff0 | Attachment · root: #1, message: #1, content: #1 | mobile | both | height | 196.25px | 192.25px | Keep | [4](#reason-4) |
| message-4d3e4 | Attachment · root: #2, message: #2, content: #2 | mobile | both | height | 158.25px | 131.5px | Keep | [4](#reason-4) |
| message-3d180 | Attachment · bubble: #1 | mobile | both | height | 90.25px | 86.25px | Keep | [4](#reason-4) |
| message-scroller-495c5 | main demo · card<br>every example except Jumping to Messages, Tracking the Reader's Position · card | both | both | padding | 20px 0px | 16px 0px 0px | Keep | [4](#reason-4) |
| message-scroller-6f266 | main demo · card, header, title, reset, body, empty, media, composer, add, send<br>main demo, open · popup, item<br>every example · card, header, title, body, empty, composer<br>Jumping to Messages · reset: Jump to... | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| message-scroller-23c30 | main demo · card<br>every example · card | both | both | border-radius | 24px | 14px | Keep | [4](#reason-4) |
| message-scroller-caf01 | main demo · card<br>every example · card | both | light | box-shadow | rgba(20, 20, 20, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none | Keep | [4](#reason-4) |
| message-scroller-db6b5 | main demo · header<br>Lead preview · header: #1<br>Opening Saved Threads · header: #1<br>Tracking the Reader's Position · header: #1 | both | both | height | 69px | 63px | Keep | [4](#reason-4) |
| message-scroller-ceac0 | main demo · header<br>every example · header | both | both | padding | 0px 20px 20px | 0px 16px 16px | Keep | [4](#reason-4) |
| message-scroller-38b94 | main demo · header<br>every example · header | both | both | border-radius | 24px 24px 0px 0px | 14px 14px 0px 0px | Keep | [4](#reason-4) |
| message-scroller-e8bb0 | main demo · title<br>every example · title | both | both | height | 24px | 22px | Keep | [4](#reason-4) |
| message-scroller-b43a2 | main demo · reset, composer, send<br>main demo, open · popup<br>every example · reset, composer, send | both | both | border-radius | 18px | 10px | Keep | [4](#reason-4) |
| message-scroller-0845f | main demo · body, empty<br>Lead preview · body: #1, empty: #1 | both | both | height | 349px | 344px | Keep | [4](#reason-4) |
| message-scroller-4c9b6 | main demo · empty<br>every example · empty | both | both | padding | 48px | 24px | Keep | [4](#reason-4) |
| message-scroller-5db0d | main demo · empty<br>every example · empty | both | both | border-radius | 22px | 14px | Keep | [4](#reason-4) |
| message-scroller-05f48 | main demo · media<br>every example · media | both | both | height | 40px | 32px | Keep | [4](#reason-4) |
| message-scroller-c8465 | main demo · media<br>every example · media | both | both | border-radius | 14px | 10px | Keep | [4](#reason-4) |
| message-scroller-d7167 | every example · composer | both | light | border-color | transparent | rgb(229, 229, 229) | Keep | [4](#reason-4) |
| message-scroller-23b0a | main demo · composer<br>every example · composer | both | light | background-color | rgba(229, 229, 229, 0.5) | transparent | Keep | [4](#reason-4) |
| message-scroller-5fa09 | main demo · add<br>main demo, open · item<br>every example · add | both | both | height | 32px | 28px | Keep | [4](#reason-4) |
| message-scroller-74e70 | main demo · add<br>every example · add | both | both | gap | 8px | 0px | Keep | [4](#reason-4) |
| message-scroller-2c474 | main demo · add<br>every example · add | both | both | border-radius | 18px | 8px | Keep | [4](#reason-4) |
| message-scroller-55651 | main demo · send<br>main demo, focused · send | both | light | background-color | rgb(20, 71, 230) | rgb(23, 23, 23) | Keep | [4](#reason-4) |
| message-scroller-317da | main demo, open · popup | both | both | height | 145px | 131px | Keep | [4](#reason-4) |
| message-scroller-6cfec | main demo, open · popup | both | light | box-shadow | rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | Keep | [4](#reason-4) |
| message-scroller-1e7ed | main demo, open · item | both | both | padding | 6px 8px | 4px 6px | Keep | [4](#reason-4) |
| message-scroller-5a5ad | main demo, open · item | both | both | gap | 8px | 6px | Keep | [4](#reason-4) |
| message-scroller-e7f34 | main demo, open · item | both | both | border-radius | 14px | 8px | Keep | [4](#reason-4) |
| message-scroller-20057 | every example · card, header, title | both | both | line-height | 24px | 22px | Keep | [4](#reason-4) |
| message-scroller-479ac | Lead preview · body: #1<br>Anchoring Turns · body: #1<br>Following the Live Edge · body: #1<br>Animating New Messages · body: #1<br>every example · empty | both | both | font-size | 18px | 14px | Keep | [4](#reason-4) |
| message-scroller-2c6aa | Lead preview · body: #1<br>Anchoring Turns · body: #1<br>Following the Live Edge · body: #1<br>Animating New Messages · body: #1<br>every example · empty | both | both | line-height | 28px | 20px | Keep | [4](#reason-4) |
| message-scroller-77bbe | every example · send | both | light | background-color | rgb(20, 71, 230) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| message-scroller-2acf4 | Lead preview · control: Reset conversation | desktop | light | Enter | nothing; focus on itself | closes; focus on itself | Keep | [7](#reason-7) |
| message-scroller-60f5c | Lead preview · control: Send<br>Anchoring Turns · control: Send Message<br>Keeping Context Visible · control: Send<br>Following the Live Edge · control: Send<br>Animating New Messages · control: Send Message | desktop | light | hover | background-color rgba(20, 71, 230, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| message-scroller-f7684 | Keeping Context Visible · control: Send<br>Following the Live Edge · control: Send | desktop | both | click | submits its form; focus on nothing | submits its form; focus on itself | Keep | [13](#reason-13) |
| message-scroller-e7e49 | Anchoring Turns · header: #1 | desktop | both | height | 71px | 63px | Keep | [4](#reason-4) |
| message-scroller-ebe2c | Anchoring Turns · header: #1<br>Animating New Messages · header: #1 | both | both | gap | 6px | 4px | Keep | [4](#reason-4) |
| message-scroller-587ab | Anchoring Turns · body: #1, empty: #1 | desktop | both | height | 417px | 410px | Keep | [4](#reason-4) |
| message-scroller-a74a1 | Anchoring Turns · control: Reset anchored turns<br>Group Chat · control: Reset conversation<br>Following the Live Edge · control: Reset stream<br>Loading Earlier Messages · control: Reset loaded messages<br>Animating New Messages · control: Reset animated messages | desktop | both | click | out of reach | opens; focus on nothing | Keep | [13](#reason-13) |
| message-scroller-8e06d | Anchoring Turns · control: Reset anchored turns<br>Group Chat · control: Reset conversation<br>Following the Live Edge · control: Reset stream<br>Loading Earlier Messages · control: Reset loaded messages<br>Animating New Messages · control: Reset animated messages<br>Tracking the Reader's Position · control: Open transcript outline | desktop | both | outside click | not there | closes; focus on nothing | Keep | [13](#reason-13) |
| message-scroller-fbe90 | Group Chat · header: #1 | desktop | both | height | 89px | 83px | Keep | [4](#reason-4) |
| message-scroller-911ea | Group Chat · body: Scroll to end | desktop | both | height | 354px | 370px | Keep | [4](#reason-4) |
| message-scroller-79145 | Group Chat · control: Add Rocky<br>Animating New Messages · control: Send Message | desktop | both | click | changes what shows; focus on nothing | changes what shows; focus on itself | Keep | [13](#reason-13) |
| message-scroller-d9b84 | Group Chat · control: Add Rocky | desktop | light | Space | changes what shows; focus on nothing | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-37ace | every example except Opening Saved Threads, Reading Scroll State · control | desktop | light | keys | takes no focus | not there | Keep | [13](#reason-13) |
| message-scroller-7b795 | Group Chat · control: Add Rocky<br>Loading Earlier Messages · control: Load History<br>Animating New Messages · control: Send Message | desktop | light | Enter | not there | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-3051e | Group Chat · control: Add Rocky<br>Following the Live Edge · control: Send<br>Loading Earlier Messages · control: Load History<br>Animating New Messages · control: Send Message | desktop | light | ArrowDown | not there | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-018d2 | Group Chat · control: Add Rocky<br>Following the Live Edge · control: Send<br>Loading Earlier Messages · control: Load History<br>Animating New Messages · control: Send Message | desktop | light | ArrowRight | not there | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-241cc | Keeping Context Visible · header: #1<br>Following the Live Edge · header: #1<br>Reading Scroll State · header: #1 | both | both | height | 89px | 83px | Keep | [4](#reason-4) |
| message-scroller-e461d | Keeping Context Visible · body: Scroll to end<br>Following the Live Edge · body: #1, empty: #1 | both | both | height | 329px | 324px | Keep | [4](#reason-4) |
| message-scroller-ab32b | Keeping Context Visible · control: Reset context example | desktop | both | click | changes what shows; focus on elsewhere | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-f59f4 | Keeping Context Visible · control: Reset context example | desktop | light | edge click | changes what shows; focus on elsewhere | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-fbe15 | Keeping Context Visible · control: Reset context example | desktop | both | Space | nothing; focus on elsewhere | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-bff96 | Keeping Context Visible · control: Reset context example | desktop | light | Enter | nothing; focus on elsewhere | closes; focus on itself | Keep | [13](#reason-13) |
| message-scroller-a566d | Keeping Context Visible · control: unnamed | desktop | light | hover | box-shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 4px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | box-shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | Keep | [4](#reason-4) |
| message-scroller-e938d | Keeping Context Visible · control: unnamed | desktop | both | click | changes what shows; focus on itself | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-19da5 | Keeping Context Visible · control: unnamed | desktop | both | Space | changes what shows; focus on itself | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-c667f | Following the Live Edge · control: Send | desktop | light | edge click | submits its form; focus on nothing | submits its form; focus on itself | Keep | [13](#reason-13) |
| message-scroller-08761 | Following the Live Edge · control: Send | desktop | both | Space | submits its form; focus on nothing | submits its form; focus on itself | Keep | [13](#reason-13) |
| message-scroller-fad90 | Following the Live Edge · control: Send | desktop | light | Enter | submits its form; focus on nothing | submits its form; focus on itself | Keep | [13](#reason-13) |
| message-scroller-39955 | Opening Saved Threads · body: Scroll to end | both | both | height | 398px | 414px | Keep | [4](#reason-4) |
| message-scroller-cd8ca | Opening Saved Threads · control: Scroll to end | desktop | light | hover | out of reach | background-color rgb(245, 245, 245) | Keep | [13](#reason-13) |
| message-scroller-48551 | Opening Saved Threads · control: Scroll to end | desktop | light | pressed | out of reach | translate 0px 1px | Keep | [13](#reason-13) |
| message-scroller-1e85b | Opening Saved Threads · control: Scroll to end | desktop | both | click | changes what shows; focus on end | nothing; focus on Saved thread messages | Keep | [13](#reason-13) |
| message-scroller-90a26 | Opening Saved Threads · control: start, control: end | desktop | both | click | changes what shows; focus on nothing | now selected; focus on itself | Keep | [13](#reason-13) |
| message-scroller-4a288 | Opening Saved Threads · control: start | desktop | light | edge click | now selected; focus on itself | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-513dc | Opening Saved Threads · control: last-anchor | desktop | both | click | changes what shows; focus on nothing | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-50c51 | Loading Earlier Messages · header: #1 | desktop | both | height | 69px | 63px | Keep | [4](#reason-4) |
| message-scroller-792eb | Loading Earlier Messages · body: Scroll to end | desktop | both | height | 374px | 390px | Keep | [4](#reason-4) |
| message-scroller-c53f5 | Loading Earlier Messages · control: Load History | desktop | light | click | shows a toast; focus on nothing | shows a toast; focus on itself | Keep | [13](#reason-13) |
| message-scroller-bb20c | Loading Earlier Messages · control: Load History | desktop | light | edge click | not there | nothing; focus on nothing | Keep | [13](#reason-13) |
| message-scroller-df15a | Loading Earlier Messages · control: Load History | desktop | light | Space | not there | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-21f47 | Animating New Messages · header: #1 | desktop | both | height | 91px | 83px | Keep | [4](#reason-4) |
| message-scroller-aa8d0 | Animating New Messages · body: #1, empty: #1 | desktop | both | height | 376px | 390px | Keep | [4](#reason-4) |
| message-scroller-6937d | Animating New Messages · control: Animation preset | desktop | light | pressed | no change | border-color rgb(161, 161, 161) | Keep | [4](#reason-4) |
| message-scroller-d1092 | Animating New Messages · control: Animation preset | desktop | both | click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-3b725 | Animating New Messages · control: Animation preset | desktop | light | edge click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-7701e | Animating New Messages · control: Animation preset | desktop | both | Space | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-12470 | Animating New Messages · control: Animation preset | desktop | light | Enter | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-f406b | Animating New Messages · control: Animation preset | desktop | light | ArrowDown | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-9fa5d | Animating New Messages · control: Send Message | desktop | light | edge click | changes what shows; focus on nothing | changes what shows; focus on itself | Keep | [13](#reason-13) |
| message-scroller-564c9 | Animating New Messages · control: Send Message | desktop | both | Space | changes what shows; focus on nothing | changes what shows; focus on itself | Keep | [13](#reason-13) |
| message-scroller-6db7a | Jumping to Messages · card: #1<br>Tracking the Reader's Position · card: #1 | both | both | padding | 20px 0px | 16px 0px | Keep | [4](#reason-4) |
| message-scroller-4631c | Jumping to Messages · header: #1 | desktop | both | height | 89px | 63px | Keep | [4](#reason-4) |
| message-scroller-7cbef | Jumping to Messages · reset: Jump to... | both | both | padding | 0px 12px | 4px 10px | Keep | [4](#reason-4) |
| message-scroller-3349f | Jumping to Messages · reset: Jump to... | both | light | color | rgb(24, 24, 27) | rgb(23, 23, 23) | Keep | [4](#reason-4) |
| message-scroller-06def | Jumping to Messages · body: Scroll to end | desktop | both | height | 431px | 463px | Keep | [4](#reason-4) |
| message-scroller-e05a5 | Tracking the Reader's Position · body: Scroll to end | both | both | height | 451px | 463px | Keep | [4](#reason-4) |
| message-scroller-676ef | Tracking the Reader's Position · control: Open transcript outline | desktop | both | click | changes what shows; focus on itself | opens; focus on itself | Keep | [13](#reason-13) |
| message-scroller-811bc | Tracking the Reader's Position · control: Open transcript outline | desktop | light | edge click | nothing; focus on itself | opens; focus on itself | Keep | [13](#reason-13) |
| message-scroller-8b9ea | Reading Scroll State · body: Scroll to end | desktop | both | height | 390px | 410px | Keep | [4](#reason-4) |
| message-scroller-18ff5 | Reading Scroll State · control: Scroll to end | desktop | both | pressed | translate -50% 1px | translate 0px 1px | Keep | [4](#reason-4) |
| message-scroller-21414 | Reading Scroll State · control: Scroll to end | desktop | both | click | changes what shows; focus on nothing | changes what shows; focus on Checkpoint messages | Keep | [13](#reason-13) |
| message-scroller-e2e11 | Reading Scroll State · control: Scroll to end | desktop | light | edge click | nothing; focus on nothing | not there | Keep | [13](#reason-13) |
| message-scroller-7592a | main demo · card<br>every example · card | both | dark | box-shadow | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none | Keep | [4](#reason-4) |
| message-scroller-931f5 | every example except Jumping to Messages · reset<br>every example · add | both | dark | border-color | rgba(245, 255, 255, 0.1) | rgba(255, 255, 255, 0.15) | Keep | [4](#reason-4) |
| message-scroller-fdb68 | every example except Jumping to Messages · reset<br>every example · add | both | dark | background-color | transparent | rgba(255, 255, 255, 0.04) | Keep | [4](#reason-4) |
| message-scroller-ea8bc | every example · composer | both | dark | border-color | transparent | rgba(255, 255, 255, 0.15) | Keep | [4](#reason-4) |
| message-scroller-65b14 | every example · composer | both | dark | background-color | rgba(255, 255, 255, 0.07) | rgba(255, 255, 255, 0.04) | Keep | [4](#reason-4) |
| message-scroller-76793 | main demo · send<br>main demo, focused · send | both | dark | background-color | rgb(25, 60, 184) | rgb(229, 229, 229) | Keep | [4](#reason-4) |
| message-scroller-08626 | main demo, focused · reset, add | both | dark | border-color | rgb(115, 115, 115) | rgba(255, 255, 255, 0.15) | Keep | [4](#reason-4) |
| message-scroller-5509a | main demo, open · popup | both | dark | box-shadow | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | Keep | [4](#reason-4) |
| message-scroller-b813e | every example · send | both | dark | background-color | rgb(25, 60, 184) | rgb(229, 229, 229) | Keep | [3](#reason-3) |
| message-scroller-28970 | Lead preview · control: Reset conversation<br>Keeping Context Visible · control: Reset context example | desktop | dark | hover | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.07) | Keep | [4](#reason-4) |
| message-scroller-da315 | Lead preview · control: Add files<br>Keeping Context Visible · control: Add files<br>Following the Live Edge · control: Add files | desktop | dark | hover | background-color rgba(255, 255, 255, 0.04); color rgb(250, 250, 250) | background-color rgba(255, 255, 255, 0.07); color rgb(250, 250, 250) | Keep | [4](#reason-4) |
| message-scroller-59141 | Lead preview · control: Send<br>Anchoring Turns · control: Send Message<br>Keeping Context Visible · control: Send<br>Following the Live Edge · control: Send<br>Animating New Messages · control: Send Message | desktop | dark | hover | background-color rgba(25, 60, 184, 0.8) | background-color rgba(229, 229, 229, 0.8) | Keep | [3](#reason-3) |
| message-scroller-fb198 | Group Chat · control: Add Rocky<br>Loading Earlier Messages · control: Load History<br>Jumping to Messages · control: Jump to... | desktop | dark | hover | background-color rgb(51, 47, 48) | background-color rgb(47, 47, 47) | Keep | [4](#reason-4) |
| message-scroller-89c9e | Keeping Context Visible · control: unnamed | desktop | dark | hover | box-shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 4px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | box-shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | Keep | [4](#reason-4) |
| message-scroller-4d3d4 | Opening Saved Threads · control: Scroll to end | desktop | dark | pressed | translate -50% 1px | translate 0px 1px | Keep | [4](#reason-4) |
| message-scroller-76799 | Opening Saved Threads · control: start | desktop | dark | Space | now selected; focus on itself | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-86154 | Loading Earlier Messages · control: Load History | desktop | dark | click | nothing; focus on nothing | shows a toast; focus on itself | Keep | [13](#reason-13) |
| message-scroller-3266c | Loading Earlier Messages · control: Load History | desktop | dark | Space | shows a toast; focus on nothing | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-ec978 | Animating New Messages · control: Animation preset | desktop | dark | hover | no change | background-color rgba(255, 255, 255, 0.07) | Keep | [4](#reason-4) |
| message-scroller-a229f | Animating New Messages · control: Animation preset | desktop | dark | pressed | no change | background-color rgba(255, 255, 255, 0.04); border-color rgb(115, 115, 115) | Keep | [4](#reason-4) |
| message-scroller-07781 | Jumping to Messages · reset: Jump to... | both | dark | background-color | rgb(39, 39, 42) | rgb(38, 38, 38) | Keep | [4](#reason-4) |
| message-scroller-193cb | Reading Scroll State · control: Scroll to end | desktop | dark | Space | changes what shows; focus on nothing | not there | Keep | [13](#reason-13) |
| message-scroller-2abcc | Reading Scroll State · control: Scroll to end | desktop | dark | keys | not there | takes no focus | Keep | [13](#reason-13) |
| message-scroller-c0d52 | Keeping Context Visible · control: Send<br>Following the Live Edge · control: Send | mobile | both | tap | submits its form; focus on nothing | submits its form; focus on itself | Keep | [13](#reason-13) |
| message-scroller-0fd67 | Anchoring Turns · header: #1 | mobile | both | height | 91px | 83px | Keep | [4](#reason-4) |
| message-scroller-9a66d | Anchoring Turns · body: #1, empty: #1 | mobile | both | height | 397px | 390px | Keep | [4](#reason-4) |
| message-scroller-adf4a | Group Chat · header: #1 | mobile | both | height | 109px | 103px | Keep | [4](#reason-4) |
| message-scroller-f7429 | Group Chat · body: Scroll to end | mobile | both | height | 318px | 350px | Keep | [4](#reason-4) |
| message-scroller-d57c6 | Group Chat · control: Add Rocky<br>Animating New Messages · control: Send Message | mobile | light | edge tap | changes what shows; focus on nothing | changes what shows; focus on itself | Keep | [13](#reason-13) |
| message-scroller-170ee | Keeping Context Visible · control: Reset context example | mobile | both | tap | changes what shows; focus on elsewhere | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-70250 | Keeping Context Visible · control: Reset context example | mobile | light | edge tap | changes what shows; focus on elsewhere | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-3c5df | Keeping Context Visible · control: unnamed<br>Tracking the Reader's Position · control: Open transcript outline | mobile | both | tap | changes what shows; focus on itself | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-19bda | Following the Live Edge · control: Send | mobile | light | edge tap | submits its form; focus on nothing | submits its form; focus on itself | Keep | [13](#reason-13) |
| message-scroller-914c9 | Opening Saved Threads · control: Scroll to end | mobile | both | tap | changes what shows; focus on nothing | nothing; focus on Saved thread messages | Keep | [13](#reason-13) |
| message-scroller-437a0 | Opening Saved Threads · control: last-anchor | mobile | light | tap | changes what shows; focus on itself | nothing; focus on itself | Keep | [13](#reason-13) |
| message-scroller-3de27 | Loading Earlier Messages · header: #1<br>Jumping to Messages · header: #1 | mobile | both | height | 89px | 83px | Keep | [4](#reason-4) |
| message-scroller-0d37a | Loading Earlier Messages · body: Scroll to end | mobile | both | height | 338px | 354px | Keep | [4](#reason-4) |
| message-scroller-000a1 | Loading Earlier Messages · control: Load History | mobile | both | tap | shows a toast; focus on nothing | shows a toast; focus on itself | Keep | [13](#reason-13) |
| message-scroller-151fe | Animating New Messages · header: #1 | mobile | both | height | 111px | 103px | Keep | [4](#reason-4) |
| message-scroller-b88f2 | Animating New Messages · body: #1, empty: #1 | mobile | both | height | 356px | 370px | Keep | [4](#reason-4) |
| message-scroller-68c04 | Animating New Messages · control: Animation preset | mobile | both | tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-97ff4 | Animating New Messages · control: Animation preset | mobile | light | edge tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep | [13](#reason-13) |
| message-scroller-1fa77 | Animating New Messages · control: Send Message | mobile | both | tap | changes what shows; focus on nothing | changes what shows; focus on itself | Keep | [13](#reason-13) |
| message-scroller-36ebb | Jumping to Messages · body: Scroll to end | mobile | both | height | 431px | 443px | Keep | [4](#reason-4) |
| message-scroller-3c1db | Reading Scroll State · body: Scroll to end | mobile | both | height | 370px | 410px | Keep | [4](#reason-4) |
| message-scroller-77799 | Reading Scroll State · control: Scroll to end | mobile | both | tap | changes what shows; focus on nothing | changes what shows; focus on Checkpoint messages | Keep | [13](#reason-13) |
| message-scroller-72da1 | Reading Scroll State · control: Scroll to end | mobile | light | edge tap | changes what shows; focus on nothing | out of reach | Keep | [13](#reason-13) |
| native-select-191c4 | main demo · select<br>every example except RTL · select | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| native-select-969d3 | every example · select | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| native-select-8f8e8 | RTL · select: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| navigation-menu-ca998 | main demo · root, list | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| navigation-menu-f9ed2 | main demo · root, list, trigger, icon, link<br>main demo, open · link, popup, content, open trigger<br>Lead preview · root: #1, list: #1, trigger: Getting started, trigger: With Icon, link: Docs | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| navigation-menu-7b0a7 | Lead preview · root: #1, list: #1, trigger: Getting started, trigger: With Icon<br>RTL · trigger: البدء, trigger: مع أيقونة<br>every example · link | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| navigation-menu-bbadf | Lead preview · trigger: Components | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| navigation-menu-f6ebc | Lead preview · trigger: Components<br>RTL · trigger: المكونات, root: #1, list: #1 | desktop | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| navigation-menu-77755 | RTL · root: #1, list: #1, trigger: المكونات | desktop | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| navigation-menu-73970 | RTL · trigger: البدء, trigger: مع أيقونة, link: الوثائق | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| navigation-menu-3a376 | main demo · root, list | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| navigation-menu-21855 | RTL · root: البدء مع أيقونة الوثائق, list: البدء مع أيقونة الوثائق | mobile | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| navigation-menu-3ca9d | RTL · root: البدء مع أيقونة الوثائق, list: البدء مع أيقونة الوثائق | mobile | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| pagination-ab0fc | main demo · root, content, previous, link, current, ellipsis, next, icon<br>Lead preview · link, current: 2<br>Simple · link: 3, current: 2, root: 1 2 3 4 5, content: 1 2 3 4 5, previous: 1, next: 5 | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| pagination-836de | Lead preview · root: #1, content: #1, previous: Previous, next: Next<br>Icons Only · root: Previous Next, content: Previous Next, previous: Previous, next: Next | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| pagination-db82c | every example except Simple · root, content, previous, next | desktop | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| pagination-64cbe | every example · link, current<br>Simple · root: 1 2 3 4 5, content: 1 2 3 4 5, previous: 1, next: 5 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| pagination-65025 | every example · ellipsis | both | both | font-size | not there | 0px | Keep | [8](#reason-8) |
| pagination-ec52b | every example · ellipsis | both | both | font-family | not there | Inter | Keep | [8](#reason-8) |
| pagination-9659f | every example · ellipsis | both | both | font-weight | not there | 400 | Keep | [8](#reason-8) |
| pagination-9062e | every example · ellipsis | both | both | line-height | not there | 0px | Keep | [8](#reason-8) |
| pagination-66a4a | every example · ellipsis | both | light | color | not there | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| pagination-aeb90 | RTL · root: #1, content: #1, previous: السابق, next: التالي | desktop | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| pagination-46962 | RTL · link, current: ٢ | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| pagination-097e7 | every example · ellipsis | both | dark | color | not there | rgb(250, 250, 250) | Keep | [8](#reason-8) |
| pagination-284c3 | Lead preview · root: 1 2 3 More pages, content: 1 2 3 More pages | mobile | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| pagination-da6e9 | Lead preview · root: 1 2 3 More pages, content: 1 2 3 More pages<br>RTL · root: ١ ٢ ٣ More pages, content: ١ ٢ ٣ More pages | mobile | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| pagination-4eb36 | every example except Simple · previous, next<br>Icons Only · root: #1, content: #1 | mobile | both | font-size | not there | 0px | Keep | [8](#reason-8) |
| pagination-82119 | every example except Simple · previous, next<br>Icons Only · root: #1, content: #1 | mobile | both | font-family | not there | Inter | Keep | [8](#reason-8) |
| pagination-993ff | every example except Simple · previous, next<br>Icons Only · root: #1, content: #1 | mobile | both | font-weight | not there | 500 | Keep | [8](#reason-8) |
| pagination-d4401 | every example except Simple · previous, next<br>Icons Only · root: #1, content: #1 | mobile | both | line-height | not there | 0px | Keep | [8](#reason-8) |
| pagination-d8189 | every example except Simple · previous, next<br>Icons Only · root: #1, content: #1 | mobile | light | color | not there | rgb(10, 10, 10) | Keep | [8](#reason-8) |
| pagination-3d29c | RTL · root: ١ ٢ ٣ More pages, content: ١ ٢ ٣ More pages | mobile | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| pagination-548bd | every example except Simple · previous, next<br>Icons Only · root: #1, content: #1 | mobile | dark | color | not there | rgb(250, 250, 250) | Keep | [8](#reason-8) |
| popover-bcd6c | main demo · root<br>main demo, open · popup, title, description, label, input<br>every example except RTL · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| popover-8bad3 | every example · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| popover-10cdf | RTL · root | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| popover-140a6 | RTL · control: أسفل | both | both | target width | 55px | 47px | Keep | [6](#reason-6) |
| progress-61454 | main demo · track, indicator | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| progress-daa3c | main demo · track, indicator | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| progress-5dcee | main demo · indicator<br>every example · indicator | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| progress-d1bb8 | main demo · track, indicator | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| questionnaire-cfbbf | main demo · root, item, actions | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| questionnaire-eb59b | main demo · root, item, progress, title, description, choice, actions<br>every example · root, item, progress, choice, actions<br>every example except Card · title, description | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| questionnaire-df071 | every example · item, choice<br>every example except Card · title<br>Multiple Selection · root: #1<br>Freeform Answer · root: #1<br>Shortcuts · root: #1<br>Custom Validation · root: #1<br>Card · root: #1<br>Resume · actions: #1 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| questionnaire-3b508 | Lead preview · control: Next<br>Multiple Selection · control: Share context<br>Freeform Answer · control: Use this approach<br>Explicit Skip · control: Next<br>Shortcuts · control: Confirm action<br>Custom Validation · control: Next<br>Controlled · control: Next<br>Resume · control: Next<br>Conditional Items · control: Next<br>Custom Progress · control: Next<br>Animated Items · control: Next<br>Card · control: Next | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| questionnaire-35b92 | Resume · choice: Run migration tests, choice: Run the typecheck<br>Conditional Items · choice: Local workspace | both | light | border-color | rgba(0, 0, 0, 0.4) | rgba(22, 22, 22, 0.4) | Keep | [3](#reason-3) |
| questionnaire-2f26a | main demo · root, item, actions | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| radio-group-639f6 | main demo · root, control, checked, mark | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| radio-group-acb9d | main demo · root, control, label, checked, mark<br>every example except RTL · root, label | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| radio-group-3773c | main demo · checked<br>Lead preview · control: #2<br>Description · control: #2<br>Choice Card · control: #1<br>Fieldset · control: #1<br>Disabled · control: #2<br>RTL · control: #2<br>every example except Invalid · checked | both | light | border-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| radio-group-a4a60 | main demo · checked<br>main demo, focused · checked<br>Lead preview · control: #2<br>Description · control: #2<br>Choice Card · control: #1<br>Fieldset · control: #1<br>Disabled · control: #2<br>Invalid · control: #1<br>RTL · control: #2<br>every example · checked | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| radio-group-f5d7c | every example except Invalid · root, label | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| radio-group-87d7c | Choice Card · label: #1 | both | light | border-color | rgba(0, 0, 0, 0.3) | rgba(23, 23, 23, 0.3) | Keep | [3](#reason-3) |
| radio-group-6a447 | Choice Card · label: #1 | both | light | background-color | rgba(0, 0, 0, 0.05) | rgba(20, 20, 20, 0.05) | Keep | [3](#reason-3) |
| radio-group-531cb | RTL · root: #1, label | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| radio-group-793fe | main demo · root, control, checked, mark | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| resizable-200eb | main demo · group<br>Lead preview · group: One Two Three | both | both | height | 240px | 202px | Keep | [14](#reason-14) |
| resizable-b843e | main demo · group, panel, handle<br>every example · group, panel | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| resizable-2df09 | main demo · group, panel, handle<br>every example except RTL · group, panel | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| resizable-fcaaf | main demo · panel, handle<br>Lead preview · group: Two Three, panel: One, panel: Two Three, handle: #1 | both | both | height | 238px | 200px | Keep | [14](#reason-14) |
| resizable-fd243 | every example · group, panel | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| resizable-15031 | RTL · group, panel | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| resizable-fbf23 | main demo · group, panel, handle<br>every example · group, panel | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| scroll-area-a5e07 | main demo · area, viewport | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| scroll-area-b0779 | main demo · area, viewport, separator, title<br>Lead preview · area: #1, viewport: #1, title: Tags<br>Horizontal · area: #1, viewport: #1 | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| scroll-area-0de2c | main demo · separator | desktop | both | font-size | 15px | 14px | Keep | [1](#reason-1) |
| scroll-area-c6b01 | every example except Horizontal · area, viewport<br>every example · title | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| scroll-area-d3f2c | RTL · area: #1, viewport: #1, title: العلامات | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| scroll-area-746c3 | main demo · area, viewport | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| scroll-area-dfd68 | main demo · separator | mobile | both | font-size | 18.9px | 14px | Keep | [1](#reason-1) |
| select-88cfe | main demo · trigger, value, icon<br>main demo, open · popup, label, item<br>main demo, highlighted · highlighted item<br>every example except RTL · trigger, value | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| select-c9364 | Align Item With Trigger · trigger: Banana, value: Banana | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| select-d7b1d | RTL · trigger: اختر فاكهة, value: اختر فاكهة | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| select-52136 | main demo, open · item<br>main demo, highlighted · highlighted item | both | dark | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) | Keep | [3](#reason-3) |
| separator-b26b9 | main demo · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| sheet-e163b | main demo · trigger<br>main demo, open · popup, overlay, header, title, description, footer, label, input, submit, close<br>every example except RTL · trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| sheet-5327b | main demo, open · submit | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| sheet-8ed6d | every example · trigger | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| sheet-c9997 | RTL · trigger: فتح | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| sidebar-03b55 | main demo · sidebar, inset<br>Lead preview · sidebar: #1, inset: Toggle Sidebar | desktop | both | height | 800px | 576px | Keep | [15](#reason-15) |
| sidebar-d3eaf | main demo · sidebar, header, team switcher, group, group label, menu button, submenu button, footer<br>Lead preview · sidebar: #1, header: Acme Inc Enterprise, team switcher, group, group label, menu button, submenu button, footer: shadcn m@example.com | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| sidebar-b2871 | main demo · inset, trigger | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| sidebar-16a44 | Lead preview · sidebar: #1, header: Acme Inc Enterprise, team switcher: Acme Inc Enterprise, menu button: Playground, menu button: Models, menu button: Documentation, menu button: Settings, menu button: Design Engineering, menu button: Sales & Marketing, menu button: Travel, submenu button | desktop | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| sidebar-84d26 | Lead preview · group, group label, menu button: More | desktop | light | color | rgba(0, 0, 0, 0.7) | rgba(10, 10, 10, 0.7) | Keep | [3](#reason-3) |
| sidebar-ec718 | Lead preview · control: Toggle Sidebar | desktop | both | target height | 800px | 576px | Keep | [16](#reason-16) |
| sidebar-86af4 | main demo · inset<br>Lead preview · inset: Toggle Sidebar | mobile | both | height | 844px | 576px | Keep | [15](#reason-15) |
| sidebar-d499e | main demo, sheet · popup | mobile | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| skeleton-8ed4e | main demo · root | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| skeleton-b26b9 | main demo · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| skeleton-5ff61 | main demo · root | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| slider-8229f | main demo · root, track, range, thumb | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| slider-1d769 | main demo · root, track, range, thumb | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| slider-c7911 | main demo · range<br>every example · range | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| slider-fd253 | main demo · root, track, range, thumb | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| spinner-b26b9 | main demo · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| spinner-9b279 | Lead preview · root: #1<br>Size · root<br>Button · root: #2<br>Badge · root: #3<br>Empty · root: #1<br>RTL · root: #1 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| spinner-0a359 | Customization · root: #1 | both | light | color | rgb(0, 0, 0) | not there | Keep | [8](#reason-8) |
| spinner-3309c | Input Group · control: Send | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| spinner-6970d | Customization · root: #1 | both | dark | color | rgb(250, 250, 250) | not there | Keep | [8](#reason-8) |
| switch-7b30d | main demo · control, thumb | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| switch-6251e | main demo · control, thumb, label<br>every example except RTL · label | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| switch-1d791 | every example except Invalid · label | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| switch-a6db5 | Choice Card · control: #2 | both | light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep | [3](#reason-3) |
| switch-df2d4 | Choice Card · label: #2 | both | light | border-color | rgba(0, 0, 0, 0.3) | rgba(23, 23, 23, 0.3) | Keep | [3](#reason-3) |
| switch-3adf3 | Choice Card · label: #2 | both | light | background-color | rgba(0, 0, 0, 0.05) | rgba(20, 20, 20, 0.05) | Keep | [3](#reason-3) |
| switch-ce000 | RTL · label: المشاركة عبر الأجهزة | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| switch-71da6 | main demo · control, thumb | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| table-98612 | main demo · table, head, cell, caption, row<br>every example except RTL · table, head, row<br>Lead preview · cell: Paid, cell: Credit Card, cell: $250.00, cell: Pending, cell: PayPal, cell: $150.00, cell: Unpaid, cell: Bank Transfer, cell: $350.00, cell: Paid (2), cell: Credit Card (2), cell: $450.00, cell: Paid (3), cell: PayPal (2), cell: $550.00, cell: Pending (2), cell: Bank Transfer (2), cell: $200.00, cell: Unpaid (2), cell: Credit Card (3), cell: $300.00, caption: #1<br>Footer · cell: Paid, cell: Credit Card, cell: $250.00, cell: Pending, cell: PayPal, cell: $150.00, cell: Unpaid, cell: Bank Transfer, cell: $350.00, caption: #1<br>Actions · cell: $29.99, cell: $129.99, cell: $49.99 | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| table-6f67b | every example · head, row<br>Lead preview · cell: Paid, cell: Credit Card, cell: $250.00, cell: Pending, cell: PayPal, cell: $150.00, cell: Unpaid, cell: Bank Transfer, cell: $350.00, cell: Paid (2), cell: Credit Card (2), cell: $450.00, cell: Paid (3), cell: PayPal (2), cell: $550.00, cell: Pending (2), cell: Bank Transfer (2), cell: $200.00, cell: Unpaid (2), cell: Credit Card (3), cell: $300.00<br>Footer · cell: Paid, cell: Credit Card, cell: $250.00, cell: Pending, cell: PayPal, cell: $150.00, cell: Unpaid, cell: Bank Transfer, cell: $350.00<br>Actions · cell: $29.99, cell: $129.99, cell: $49.99, table: #1<br>RTL · cell: مدفوع, cell: بطاقة ائتمانية, cell: $250.00, cell: قيد الانتظار, cell: PayPal, cell: $150.00, cell: غير مدفوع, cell: تحويل بنكي, cell: $350.00, cell: مدفوع (2), cell: بطاقة ائتمانية (2), cell: $450.00, cell: مدفوع (3), cell: PayPal (2), cell: $550.00, cell: قيد الانتظار (2), cell: تحويل بنكي (2), cell: $200.00, cell: غير مدفوع (2), cell: بطاقة ائتمانية (3), cell: $300.00 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| table-34417 | RTL · table: #1, head, cell: مدفوع, cell: بطاقة ائتمانية, cell: $250.00, cell: قيد الانتظار, cell: PayPal, cell: $150.00, cell: غير مدفوع, cell: تحويل بنكي, cell: $350.00, cell: مدفوع (2), cell: بطاقة ائتمانية (2), cell: $450.00, cell: مدفوع (3), cell: PayPal (2), cell: $550.00, cell: قيد الانتظار (2), cell: تحويل بنكي (2), cell: $200.00, cell: غير مدفوع (2), cell: بطاقة ائتمانية (3), cell: $300.00, caption: قائمة بفواتيرك الأخيرة., row | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| tabs-ca998 | main demo · root, list | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| tabs-cdcc8 | main demo · root, list, selected, tab, panel<br>every example except RTL · root, list, selected, tab<br>every example · panel | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| tabs-13d14 | every example · root, list, selected, panel | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| tabs-4b37f | every example · tab | both | light | color | rgba(0, 0, 0, 0.6) | rgba(10, 10, 10, 0.6) | Keep | [3](#reason-3) |
| tabs-106d0 | Lead preview · control: Analytics, control: Reports, control: Settings<br>Line · control: Analytics, control: Reports<br>Vertical · control: Password, control: Notifications<br>Icons · control: Code<br>RTL · control: التحليلات, control: التقارير, control: الإعدادات | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| tabs-a7337 | RTL · root: #1, list: #1, selected: نظرة عامة, tab | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| tabs-79710 | RTL · control | both | both | target height | 32px | 26px | Keep | [6](#reason-6) |
| tabs-3a376 | main demo · root, list | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| textarea-3159a | main demo · textarea<br>every example except RTL · textarea | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| textarea-2063f | every example except Invalid · textarea | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| textarea-670af | Button · control: Send message | desktop | light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep | [3](#reason-3) |
| textarea-5cfca | RTL · textarea: #1 | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| toast-a10ea | main demo · root<br>main demo, open · toast, title, description, action<br>every example · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| toast-8bad3 | every example · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| toggle-6b300 | main demo · toggle, icon<br>every example except RTL · toggle | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| toggle-42237 | every example · toggle, icon | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| toggle-7c0fb | RTL · toggle: إشارة مرجعية | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| toggle-f0693 | RTL · control: Toggle bookmark | both | both | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | Keep | [6](#reason-6) |
| toggle-group-4b2ab | main demo · group | desktop | both | font-size | 15px | 16px | Keep | [1](#reason-1) |
| toggle-group-c08da | main demo · group, item, icon<br>every example except RTL · group, item | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| toggle-group-39862 | every example · icon, group, item | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| toggle-group-6eead | RTL · group: قائمة شبكة بطاقات, item | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| toggle-group-dc3aa | RTL · control: شبكة | both | both | target width | 54px | 47px | Keep | [6](#reason-6) |
| toggle-group-f2134 | main demo · group | mobile | both | font-size | 18.9px | 16px | Keep | [1](#reason-1) |
| tooltip-611e5 | main demo · root<br>main demo, open · popup<br>Lead preview · root: Hover<br>Side · root | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| tooltip-ad309 | main demo, open · popup | both | light | background-color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| tooltip-00322 | Disabled Button · root: Disabled | both | both | font-family | Geist | Inter | Keep | [17](#reason-17) |
| tooltip-ec7d8 | every example except Disabled Button · root | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| tooltip-e5c99 | Disabled Button · root: Disabled | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [17](#reason-17) |
| tooltip-2e1ce | every example · control | desktop | light | Enter | nothing; focus on itself | closes; focus on itself | Keep | [7](#reason-7) |
| tooltip-60c3d | Side · control: Left | desktop | light | click | nothing; focus on itself | closes; focus on itself | Keep | [7](#reason-7) |
| tooltip-b1391 | Disabled Button · root: Disabled | both | both | padding | 0px | 4px 10px | Keep | [17](#reason-17) |
| tooltip-c0335 | Disabled Button · root: Disabled | both | both | gap | 0px | 6px | Keep | [17](#reason-17) |
| tooltip-7d885 | Disabled Button · root: Disabled | both | both | border-radius | 0px | 10px | Keep | [17](#reason-17) |
| tooltip-6dab3 | Disabled Button · root: Disabled | both | both | border-width | 0px | 1px | Keep | [17](#reason-17) |
| tooltip-2e4c1 | Disabled Button · root: Disabled | both | both | border-style | none | solid | Keep | [17](#reason-17) |
| tooltip-d9787 | Disabled Button · root: Disabled | both | light | border-color | none | rgb(229, 229, 229) | Keep | [17](#reason-17) |
| tooltip-58af9 | Disabled Button · root: Disabled | both | light | background-color | transparent | rgb(255, 255, 255) | Keep | [17](#reason-17) |
| tooltip-a5642 | Disabled Button · root: Disabled (2) | both | both | presence | shown | missing | Keep | [17](#reason-17) |
| tooltip-c02ea | Disabled Button · control: Disabled | both | both | target | out of reach | not there | Keep | [17](#reason-17) |
| tooltip-918ba | Disabled Button · control: Disabled | desktop | both | hover | out of reach | no change | Keep | [17](#reason-17) |
| tooltip-dd754 | Disabled Button · control: Disabled | desktop | both | pressed | out of reach | no change | Keep | [17](#reason-17) |
| tooltip-923e6 | Disabled Button · control: Disabled | desktop | light | click | out of reach | nothing; focus on nothing | Keep | [17](#reason-17) |
| tooltip-9f105 | Disabled Button · control: Disabled | both | both | target width | not there | 82px | Keep | [17](#reason-17) |
| tooltip-e3326 | Disabled Button · control: Disabled | both | both | target height | not there | 32px | Keep | [17](#reason-17) |
| tooltip-a77ea | Disabled Button · control: Disabled | both | both | target beyond box | not there | 0px 0px 0px 0px | Keep | [17](#reason-17) |
| tooltip-10cdf | RTL · root | both | both | font-family | Noto Sans Arabic | Inter | Keep | [2](#reason-2) |
| tooltip-140a6 | RTL · control: أسفل | both | both | target width | 55px | 47px | Keep | [6](#reason-6) |
| tooltip-38c83 | Disabled Button · root: Disabled | both | dark | border-color | none | rgba(255, 255, 255, 0.15) | Keep | [17](#reason-17) |
| tooltip-8feff | Disabled Button · root: Disabled | both | dark | background-color | transparent | rgba(255, 255, 255, 0.04) | Keep | [17](#reason-17) |
| tooltip-29774 | Disabled Button · control: Disabled | desktop | dark | click | out of reach | opens; focus on nothing | Keep | [17](#reason-17) |
| tooltip-ab3af | Disabled Button · control: Disabled | desktop | dark | outside click | not there | closes; focus on nothing | Keep | [17](#reason-17) |
| tooltip-79cab | Disabled Button · root: Disabled | mobile | both | height | 34px | 32px | Keep | [17](#reason-17) |
| tooltip-31470 | Disabled Button · control: Disabled | mobile | both | tap | out of reach | nothing; focus on nothing | Keep | [17](#reason-17) |
| trace-afab7 | main demo · root<br>Lead preview · root: #1 | desktop | both | height | 207px | 248.5px | Keep | [4](#reason-4) |
| trace-21e50 | main demo · root, line, icon, title, trigger, panel<br>every example · root, line, title, trigger<br>every example except Lead preview, Open State · panel | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| trace-1a27d | main demo · line<br>every example · line | both | both | gap | 8px | 0px 8px | Keep | [4](#reason-4) |
| trace-e0c48 | main demo · icon<br>Lead preview · icon: #1, icon: #2, icon: #3, icon: #4, icon: #5<br>Trace Line · icon: #1<br>Status · icon<br>Description · icon<br>Collapsible · icon: #1<br>Open State · icon: #1, icon: #2<br>Link · icon<br>Dialog · icon<br>Sheet · icon<br>Group · icon<br>Sources · icon: #1, icon: #2, icon: #3, icon: #4, icon: #5, icon: #6, icon: #7<br>Chain of Thought · icon: #1, icon: #2, icon: #3, icon: #4<br>Commit · icon: #1, icon: #2, icon: #3, icon: #4, icon: #5<br>Whole Turn · icon: #1, icon: #2, icon: #3, icon: #4, icon: #5, icon: #6 | both | both | height | 16px | 20px | Keep | [4](#reason-4) |
| trace-15a20 | main demo · trigger<br>every example · trigger | both | both | padding | 0px | 0px 20px 0px 0px | Keep | [4](#reason-4) |
| trace-a626a | main demo · trigger<br>every example · trigger | both | both | border-radius | 10px | 8px | Keep | [4](#reason-4) |
| trace-c9330 | main demo · panel<br>Lead preview · panel: #1 | desktop | both | height | 75px | 84.5px | Keep | [4](#reason-4) |
| trace-5b90a | main demo · panel<br>every example · panel | both | both | padding | 0px | 0px 4px 0px 16px | Keep | [4](#reason-4) |
| trace-eb086 | main demo · panel<br>every example · panel | both | both | border-width | 0px | 0px \| 0px \| 0px \| 1px | Keep | [4](#reason-4) |
| trace-ddd19 | main demo · panel<br>every example · panel | both | both | border-style | none | none \| none \| none \| solid | Keep | [4](#reason-4) |
| trace-fd7c4 | main demo · panel<br>every example · panel | both | light | border-color | none | none \| none \| none \| rgb(229, 229, 229) | Keep | [4](#reason-4) |
| trace-4d735 | Lead preview · line: #1, title: #1, trigger: #1<br>Description · title: #1 | both | both | height | 20px | 40px | Keep | [4](#reason-4) |
| trace-52bf5 | Lead preview · panel: #1<br>Open State · panel: #1 | both | both | font-family | Geist Mono | ui-monospace | Keep | [2](#reason-2) |
| trace-731f7 | Lead preview · panel: #1<br>Open State · panel: #1 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| trace-f7852 | every example except Lead preview, Open State, Whole Turn, Reasoning, Tool · control<br>Lead preview · control: Thought for 5s, control: Ran pnpm --version, control: Ran git diff --stat HEAD~1 -- pa, control: Used 2 sources<br>Open State · control: Ran node --version, control: Ran pnpm --version<br>Whole Turn · control: Thought 12s, control: Read apps/v4/lib/docs.ts | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10) | Keep | [3](#reason-3) |
| trace-258c1 | Lead preview · control: Ran git diff --stat HEAD~1 -- pa | both | both | target height | 20px | 40px | Keep | [4](#reason-4) |
| trace-c6423 | Description · root: #1 | both | both | height | 76px | 116px | Keep | [4](#reason-4) |
| trace-a0398 | Description · line: #1 | both | both | height | 20px | 60px | Keep | [4](#reason-4) |
| trace-20b27 | Open State · panel: #1 | both | both | height | 75px | 65px | Keep | [4](#reason-4) |
| trace-a62ad | Sources · panel: #1 | desktop | both | height | 88px | 76px | Keep | [4](#reason-4) |
| trace-ccd13 | Chain of Thought · panel: #1 | both | both | height | 88px | 76px | Keep | [4](#reason-4) |
| trace-bc793 | Commit · panel: #1<br>Whole Turn · panel: #2 | both | both | height | 60px | 48px | Keep | [4](#reason-4) |
| trace-2b6ea | Whole Turn · panel: #1 | desktop | both | height | 204.75px | 189.5px | Keep | [4](#reason-4) |
| trace-8ced4 | Whole Turn · panel: #1 | both | both | gap | 0px | 8px | Keep | [4](#reason-4) |
| trace-83e5b | main demo · panel<br>every example · panel | both | dark | border-color | none | none \| none \| none \| rgba(245, 255, 255, 0.1) | Keep | [4](#reason-4) |
| trace-5b989 | Lead preview · control: Replay<br>Open State · control: Show the pnpm output<br>Reasoning · control: Send message<br>Tool · control: Send message | desktop | dark | hover | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.07) | Keep | [4](#reason-4) |
| trace-2f4af | main demo · root<br>Lead preview · root: #1 | mobile | both | height | 226.5px | 268.5px | Keep | [4](#reason-4) |
| trace-bd9d9 | main demo · panel<br>Lead preview · panel: #1 | mobile | both | height | 94.5px | 84.5px | Keep | [4](#reason-4) |
| trace-59e20 | Lead preview · line: #2, title: #2, trigger: #2<br>Sources · line: #2, line: #3, title: #2, title: #3<br>Commit · line: #1, title: #1, trigger: #1 | mobile | both | height | 20px | 40px | Keep | [4](#reason-4) |
| trace-724d9 | Lead preview · control: Failed to run pnpm install --fro<br>Sources · control: create-astro \| npmjs.com (opens, control: Settings: minimumReleaseAge \| pn<br>Commit · control: Committed a1b2c3: Fix the login | mobile | both | target height | 20px | 40px | Keep | [4](#reason-4) |
| trace-7f59d | Sources · root: #1 | mobile | both | height | 76px | 116px | Keep | [4](#reason-4) |
| trace-281f4 | Sources · panel: #1 | mobile | both | height | 88px | 116px | Keep | [4](#reason-4) |
| trace-d9774 | Whole Turn · panel: #1 | mobile | both | height | 248.16px | 189.5px | Keep | [4](#reason-4) |
| typography-6de53 | main demo · h1<br>every example · h1 | desktop | both | height | 40px | 80px | Keep | [18](#reason-18) |
| typography-bbc82 | main demo · h1, h2, h3, p, blockquote, list, item, table, head, cell<br>every example · h1, h2, h3, p, blockquote, list, item, table, head, cell | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| typography-679c1 | main demo · p<br>demo · p: #1 | desktop | both | height | 56px | 112px | Keep | [18](#reason-18) |
| typography-b3da2 | main demo · blockquote<br>every example · blockquote | desktop | both | height | 24px | 48px | Keep | [18](#reason-18) |
| typography-98841 | every example · h1, h2, h3, blockquote, list, item, table, head, cell<br>demo · p: #2, p: #3, p: #4, p: #5, p: #6, p: #7, p: #8, p: #9 | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| typography-f1cf4 | every example · h1, h2, h3, blockquote, list, item, table, head, cell<br>demo · p: #2, p: #3, p: #4, p: #5, p: #6, p: #7, p: #8, p: #9 | both | dark | color | rgb(255, 255, 255) | rgb(250, 250, 250) | Keep | [3](#reason-3) |
| typography-36d97 | main demo · h1<br>every example · h1 | mobile | both | height | 80px | 120px | Keep | [18](#reason-18) |
| typography-32b33 | main demo · p<br>demo · p: #1 | mobile | both | height | 140px | 196px | Keep | [18](#reason-18) |
| typography-7d64e | main demo · list<br>every example · list | mobile | both | height | 88px | 112px | Keep | [18](#reason-18) |
| typography-e97e0 | main demo · table<br>every example · table | mobile | both | height | 165px | 189px | Keep | [18](#reason-18) |
| typography-617ba | main demo · head<br>every example · head | mobile | both | height | 41px | 65px | Keep | [18](#reason-18) |
| docs-pages-a6efb | every page · page / title, page / summary, page / example title, page / example description, page / view code label, page / header<br>every page except data-table · page / tab list, page / active tab, page / inactive tab | both | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| docs-pages-0f47f | every page · page / title, page / example title, page / tab list, page / active tab, page / header | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| docs-pages-b93ff | typography · wide page / outline link | desktop | both | presence | missing | shown | Keep | [19](#reason-19) |
| docs-pages-07e46 | every page · page / copy page button, wide page / header link, wide page / search, wide page / sidebar, wide page / sidebar group label, wide page / sidebar list, wide page / sidebar current link, wide page / sidebar link, wide page / outline link, search open / dialog, search open / field, search open / result<br>breadcrumb · page / breadcrumb | desktop | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| docs-pages-a4b4c | every page · page / code text, code open / code text | both | both | font-family | Geist Mono | ui-monospace | Keep | [2](#reason-2) |
| docs-pages-6739b | every page · wide page / header link, wide page / sidebar link, search open / field<br>every page except accordion · wide page / sidebar list | desktop | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| docs-pages-bc4b5 | data-table · page / code box, page / code text, page / view code label, page / view code, code open / code box, code open / code text, code open / copy button<br>direction · page / code box, page / code text, page / view code label, page / view code, code open / code box, code open / code text, code open / copy button, page / example title, page / example description<br>sidebar · page / code box, page / code text, page / view code label, page / view code, code open / code box, code open / code text, code open / copy button, page / example title, page / example description, page / example frame, page / preview box, page / preview padding box<br>typography · page / code box, page / code text, page / view code label, page / view code, code open / code box, code open / code text, code open / copy button, page / tab list, page / active tab, page / inactive tab, page / example title, page / example description, page / example frame, page / preview box, page / preview padding box<br>date-picker · page / tab list, page / active tab, page / inactive tab | both | both | presence | missing | shown | Keep | [19](#reason-19) |
| docs-pages-2ba10 | data-table · page / tab list | both | both | padding | 0px | 3px | Keep | [20](#reason-20) |
| docs-pages-f4f06 | data-table · page / tab list<br>tabs · page / tab list | both | both | gap | 0px | 4px | Keep | [20](#reason-20) |
| docs-pages-a05c1 | data-table · page / tab list, page / active tab, page / inactive tab | both | both | font-family | Geist Mono | Inter | Keep | [20](#reason-20) |
| docs-pages-d1e3a | data-table · page / active tab, page / inactive tab | both | both | height | 28px | 26px | Keep | [20](#reason-20) |
| docs-pages-873a3 | data-table · page / active tab, page / inactive tab | both | both | padding | 2px 8px 4px | 2px 6px | Keep | [20](#reason-20) |
| docs-pages-d9e3d | data-table · page / active tab | both | light | border-color | rgb(229, 229, 229) | transparent | Keep | [20](#reason-20) |
| docs-pages-add69 | data-table · page / active tab<br>tabs · page / active tab | both | light | background-color | rgb(255, 255, 255) | transparent | Keep | [20](#reason-20) |
| docs-pages-92e45 | data-table · page / active tab | both | both | target width | 50px | 81px | Keep | [20](#reason-20) |
| docs-pages-c4aa6 | data-table · page / active tab, page / inactive tab | both | both | target height | 28px | 26px | Keep | [20](#reason-20) |
| docs-pages-1e53d | data-table · page / active tab | desktop | both | click | changes what shows; focus on itself | nothing; focus on itself | Keep | [20](#reason-20) |
| docs-pages-57a47 | data-table · page / active tab | desktop | light | ArrowRight | now not selected; focus on npm | nothing; focus on Manual | Keep | [20](#reason-20) |
| docs-pages-5df52 | data-table · page / inactive tab<br>tabs · page / inactive tab | both | light | color | rgba(0, 0, 0, 0.6) | rgba(10, 10, 10, 0.6) | Keep | [20](#reason-20) |
| docs-pages-742ba | data-table · page / inactive tab | both | both | target width | 42px | 63px | Keep | [20](#reason-20) |
| docs-pages-f4084 | data-table · page / inactive tab | desktop | light | ArrowRight | now not selected; focus on yarn | nothing; focus on Command | Keep | [20](#reason-20) |
| docs-pages-2f49c | tabs · page / tab list | both | both | border-radius | 10px | 0px | Keep | [20](#reason-20) |
| docs-pages-39ac6 | tabs · page / tab list | both | light | background-color | rgb(245, 245, 245) | transparent | Keep | [20](#reason-20) |
| docs-pages-a5654 | tabs · page / active tab, page / inactive tab | both | both | height | 25px | 26px | Keep | [20](#reason-20) |
| docs-pages-8aeef | tabs · page / active tab | both | both | box-shadow | rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | none | Keep | [20](#reason-20) |
| docs-pages-7303d | tabs · page / active tab | both | light | focus ring | outline 1px solid rgb(161, 161, 161) offset 0px; shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; border rgb(161, 161, 161) | outline 2px solid rgb(161, 161, 161) offset 2px | Keep | [20](#reason-20) |
| docs-pages-42267 | tabs · page / active tab | desktop | light | ArrowRight | nothing; focus on Analytics | nothing; focus on Manual | Keep | [20](#reason-20) |
| docs-pages-d4503 | tabs · page / inactive tab | both | both | target width | 78px | 63px | Keep | [20](#reason-20) |
| docs-pages-8d430 | tabs · page / inactive tab | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10) | Keep | [20](#reason-20) |
| docs-pages-3d36a | tabs · page / inactive tab | desktop | light | ArrowRight | nothing; focus on Reports | nothing; focus on Command | Keep | [20](#reason-20) |
| docs-pages-31285 | every page · page / header | both | dark | color | rgb(255, 255, 255) | rgb(250, 250, 250) | Keep | [3](#reason-3) |
| docs-pages-addf6 | every page · wide page / header link | desktop | dark | color | rgb(255, 255, 255) | rgb(250, 250, 250) | Keep | [3](#reason-3) |
| docs-pages-5d765 | every page · wide page / sidebar current link | desktop | dark | border-color | rgb(64, 64, 64) | rgb(38, 38, 38) | Keep | [3](#reason-3) |
| docs-pages-4ae24 | every page · wide page / sidebar current link | desktop | dark | background-color | rgb(64, 64, 64) | rgb(38, 38, 38) | Keep | [3](#reason-3) |
| docs-pages-086c6 | data-table · page / active tab | both | dark | background-color | rgb(10, 10, 10) | transparent | Keep | [20](#reason-20) |
| docs-pages-9f02d | chart · wide page / header link<br>code-block · wide page / header link<br>message-scroller · wide page / header link<br>trace · wide page / header link<br>toast · page / next page link | desktop | dark | Space | changes what shows; focus on itself | nothing; focus on itself | Keep | [21](#reason-21) |
| docs-pages-86810 | data-table · page / active tab<br>tabs · page / active tab | both | dark | border-color | rgba(255, 255, 255, 0.15) | transparent | Keep | [20](#reason-20) |
| docs-pages-b96ac | tabs · page / tab list | both | dark | background-color | rgb(38, 38, 38) | transparent | Keep | [20](#reason-20) |
| docs-pages-b77b7 | tabs · page / active tab | both | dark | background-color | rgba(255, 255, 255, 0.04) | transparent | Keep | [20](#reason-20) |
| docs-pages-8bca1 | tabs · page / active tab | both | dark | focus ring | outline 1px solid rgb(115, 115, 115) offset 0px; shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | outline 2px solid rgb(115, 115, 115) offset 2px | Keep | [20](#reason-20) |
| docs-pages-a49ce | every page · phone page / menu button, menu open / menu, menu open / menu label, menu open / menu link | mobile | both | font-family | Geist | Inter | Keep | [2](#reason-2) |
| docs-pages-134ef | every page · phone page / menu button, menu open / menu link | mobile | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep | [3](#reason-3) |
| docs-pages-f661e | data-table · page / active tab | mobile | both | tap | changes what shows; focus on itself | nothing; focus on itself | Keep | [20](#reason-20) |
| docs-pages-8e3cd | every page · phone page / menu button | mobile | dark | color | rgb(255, 255, 255) | rgb(250, 250, 250) | Keep | [3](#reason-3) |

## Reasons

<a id="reason-1"></a>**1. Reference page, keep.** This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. Evidence: [README.md#recorded-styles](README.md#recorded-styles). In: accordion, aspect-ratio, attachment, avatar, bubble, button-group, calendar, carousel, chart, checkbox, collapsible, combobox, command, empty, field, input-group, input-otp, kbd, label, menubar, navigation-menu, progress, questionnaire, radio-group, resizable, scroll-area, skeleton, slider, switch, tabs, toggle-group.

<a id="reason-2"></a>**2. Reference page, keep.** shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. Evidence: [../../AGENTS.md#tokens](../../AGENTS.md#tokens), [README.md#recorded-styles](README.md#recorded-styles). In: accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, badge, breadcrumb, bubble, button, button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible, combobox, command, context-menu, data-table, date-picker, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, kbd, label, marker, menubar, message, message-scroller, native-select, navigation-menu, pagination, popover, progress, questionnaire, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner, switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, trace, typography, docs-pages.

<a id="reason-3"></a>**3. Reference page, keep.** shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. Evidence: [../../SOURCES.md](../../SOURCES.md), [../../registry/lib/theme.css](../../registry/lib/theme.css). In: accordion, alert, alert-dialog, avatar, badge, breadcrumb, bubble, button, button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible, combobox, command, context-menu, data-table, date-picker, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, label, menubar, message, message-scroller, native-select, navigation-menu, pagination, popover, progress, questionnaire, radio-group, resizable, scroll-area, select, sheet, sidebar, slider, spinner, switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, trace, typography, docs-pages.

<a id="reason-4"></a>**4. Reference page, keep.** shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. Evidence: [README.md#recorded-styles](README.md#recorded-styles). In: attachment, bubble, code-block, drawer, message, message-scroller, trace.

<a id="reason-5"></a>**5. Reference page, keep.** RemixCN's example passes its own icon or dot as the separator's child, which this part doesn't read. Both pages show one. Evidence: [../../registry/examples/breadcrumb-example.tsx](../../registry/examples/breadcrumb-example.tsx). In: breadcrumb.

<a id="reason-6"></a>**6. Reference page, keep.** shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. Evidence: [README.md#how-it-reads-them](README.md#how-it-reads-them). In: breadcrumb, button-group, card, direction, hover-card, input-otp, item, menubar, popover, tabs, toggle, toggle-group, tooltip.

<a id="reason-7"></a>**7. Reference page, keep.** A press or Enter on its trigger closes an open tooltip on both sites. Only here RemixCN's was still open from the action before. Evidence: [page-capture.ts](page-capture.ts). In: bubble, kbd, message-scroller, tooltip.

<a id="reason-8"></a>**8. Reference page, keep.** On one of the two sites this part holds no words itself, since another element inside it or beside it does, so it has no text style to compare. Evidence: [page-capture.ts](page-capture.ts). In: button-group, chart, code-block, collapsible, command, empty, input-otp, pagination, spinner.

<a id="reason-9"></a>**9. Reference page, keep.** shadcn's group is narrower on a phone, and the point 2px inside this field's edge already belongs to the control beside it. Evidence: [page-helpers.ts](page-helpers.ts). In: button-group.

<a id="reason-10"></a>**10. Reference page, keep.** shadcn's page marks the day it was built, 15 December, as today, and RemixCN's the capture's own, 22 December. Tab reaches today on both. Evidence: [page-capture.ts](page-capture.ts). In: calendar.

<a id="reason-11"></a>**11. Reference page, keep.** shadcn's rule for muted tick labels doesn't reach the text its chart draws, so they keep the chart library's own gray in both modes. RemixCN's have the muted color that rule asks for. Evidence: [../../registry/ui/chart.tsx](../../registry/ui/chart.tsx). In: chart.

<a id="reason-12"></a>**12. Reference page, keep.** At 390px RemixCN's preview leaves the demo 260px for text and shadcn's 292px, so the description wraps onto a third line. Evidence: [sweep-410.md#empty](sweep-410.md#empty). In: empty.

<a id="reason-13"></a>**13. Reference page, keep.** The button loads, adds, scrolls or resets the same messages on both pages. shadcn's demo draws its transcript or the button anew each time, so the words or the focus change in another way than in RemixCN's, which moves the one it has. Evidence: [../../registry/examples/message-scroller-example.tsx](../../registry/examples/message-scroller-example.tsx). In: message-scroller.

<a id="reason-14"></a>**14. Reference page, keep.** RemixCN's example gives its group 200px of content height, shadcn's demo 238px. Evidence: [rows/245-carousel-resizable-scroll-area.md](rows/245-carousel-resizable-scroll-area.md), [sweep-410.md#resizable](sweep-410.md#resizable). In: resizable.

<a id="reason-15"></a>**15. Reference page, keep.** RemixCN's docs show the demo inside a 576px tall preview. shadcn's stands alone and fills the window. Evidence: [../../apps/docs/app/content/components/sidebar.tsx](../../apps/docs/app/content/components/sidebar.tsx). In: sidebar.

<a id="reason-16"></a>**16. Reference page, keep.** shadcn's demo is a page of its own, as tall as the window. RemixCN's preview is 576px tall, and so is the rail. Evidence: [README.md#reference-pages-that-arent-nova](README.md#reference-pages-that-arent-nova). In: sidebar.

<a id="reason-17"></a>**17. Reference page, keep.** shadcn's trigger is a span around the disabled button. RemixCN's trigger is the button itself, so its own border, fill, size and presses count here. Evidence: [../../registry/examples/tooltip-example.tsx](../../registry/examples/tooltip-example.tsx). In: tooltip.

<a id="reason-18"></a>**18. Reference page, keep.** shadcn's view fills the window and RemixCN's demo sits in the docs' preview, so its text wraps more. Sizes, line heights and margins match. Evidence: [sweep-410.md#typography](sweep-410.md#typography), [rows/256-table-data-table-typography.md](rows/256-table-data-table-typography.md). In: typography.

<a id="reason-19"></a>**19. Reference page, keep.** shadcn's page of this component doesn't have the part, such as an example under a title, so there's nothing to compare it with. Evidence: [page-specs.ts](page-specs.ts). In: docs-pages.

<a id="reason-20"></a>**20. Reference page, keep.** The first tabs on this page of shadcn's are others, its demo's own or the package managers', so there are no such tabs to compare with. Evidence: [page-specs.ts](page-specs.ts). In: docs-pages.

<a id="reason-21"></a>**21. Reference page, keep.** Something else on the page changed its words while the capture watched this control, which does the same on both sites. Evidence: [page-helpers.ts](page-helpers.ts). In: docs-pages.
