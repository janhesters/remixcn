# The docs page's rows of #1518, settled

143 rows, measured on Dialog's page: 108 fixed, 35 kept, 0 open. A kept row names its reason below.

| Row | Part | Width | Mode | Property | shadcn | Before | After | Outcome |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| docs-pages-9bdb6 | page / copy page button | desktop | both | padding | 0px 10px | 1px 10px 1px 6px | 0px 10px | fixed |
| docs-pages-ea079 | page / copy page button | desktop | both | gap | 6px | 4px | 6px | fixed |
| docs-pages-d65e5 | wide page / header link | desktop | both | gap | 6px | 4px | 6px | fixed |
| docs-pages-c23a1 | page / copy page button | desktop | both | border-radius | 8px | 8px 0px 0px 8px | 8px | fixed |
| docs-pages-f6aea | wide page / search, search open / dialog | desktop | both | border-width | 0px | 1px / 0px | 0px | fixed |
| docs-pages-5f2fb | wide page / search, search open / dialog | desktop | both | border-style | none | solid / none | none | fixed |
| docs-pages-1179d | page / copy page button, page / page menu button | desktop | light | hover | background-color rgba(245, 245, 245, 0.8) | background-color rgb(231, 231, 231) | background-color rgba(245, 245, 245, 0.8) | fixed |
| docs-pages-dd0c3 | page / next page link | desktop | light | hover | background-color rgba(245, 245, 245, 0.8) | background-color rgb(231, 231, 231) | background-color rgba(245, 245, 245, 0.8) | fixed |
| docs-pages-77964 | page / copy page button | desktop | both | pressed | no change | translate 0px 1px | no change | fixed |
| docs-pages-83e1e | page / next page link | desktop | both | pressed | no change | translate 0px 1px | no change | fixed |
| docs-pages-1da66 | page / theme button, wide page / header link | desktop | both | pressed | no change | translate 0px 1px | no change | fixed |
| docs-pages-f2b22 | page / page menu button | desktop | both | padding | 0px 10px | 4px 0px | 0px | kept: The button holds one icon in a fixed square, so its padding and gap change nothing on screen. |
| docs-pages-18d17 | page / page menu button | desktop | both | gap | 6px | 0px | 0px | kept: The button holds one icon in a fixed square, so its padding and gap change nothing on screen. |
| docs-pages-68458 | page / page menu button | desktop | both | border-radius | 8px | 0px 8px 8px 0px | 8px | fixed |
| docs-pages-ecb24 | page / page menu button | desktop | light | pressed | background-color rgb(245, 245, 245) | no change | background-color rgb(245, 245, 245) | fixed |
| docs-pages-4792c | page / next page link | both | both | padding | 0px | 4px 0px | 0px | fixed |
| docs-pages-a4b32 | page / theme button | both | both | padding | 0px | 4px 0px | 0px | fixed |
| docs-pages-cfd19 | page / next page link | both | both | gap | 8px | 0px | 0px | kept: The button holds one icon in a fixed square, so its padding and gap change nothing on screen. |
| docs-pages-f5979 | page / theme button | both | both | gap | 8px | 0px | 8px | fixed |
| docs-pages-5de1f | page / example title | desktop | both | height | 26.25px | 24px | 26.25px | fixed |
| docs-pages-f2c1b | page / example title | desktop | both | font-size | 18.75px | 16px | 18.75px | fixed |
| docs-pages-dfb89 | page / example title | desktop | both | line-height | 26.25px | 24px | 26.2501px | kept: The browser rounds the same line height to another ten-thousandth of a pixel. |
| docs-pages-50dfb | page / example description | desktop | both | font-size | 15px | 14px | 15px | fixed |
| docs-pages-86afc | page / example description | desktop | both | line-height | 26.25px | 20px | 26.25px | fixed |
| docs-pages-0ab6f | page / example description | both | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | rgb(10, 10, 10) | kept: RemixCN draws the Neutral theme's own foreground, rgb(10, 10, 10). shadcn's site sets pure black over it (decision 8). |
| docs-pages-3dacb | page / theme button, wide page / header link | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(23, 23, 23) | background-color rgb(245, 245, 245) | background-color rgb(245, 245, 245); color rgb(23, 23, 23) | fixed |
| docs-pages-64e64 | page / tab list | both | both | height | 36px | 32px | 36px | fixed |
| docs-pages-7dadb | page / tab list | both | both | padding | 3px 0px | 3px | 3px 0px | fixed |
| docs-pages-0d266 | page / tab list | both | both | gap | 24px | 4px | 0px 24px | kept: The tabs keep shadcn's 24px between them. The 0px is between rows, which large text on a phone may need. |
| docs-pages-0cec4 | page / tab list, page / active tab, page / inactive tab | both | both | font-size | 16px | 14px | 16px | fixed |
| docs-pages-cccbb | page / tab list, page / active tab, page / inactive tab | both | both | line-height | 24px | 19px | 24px | fixed |
| docs-pages-d1e6d | page / active tab, page / inactive tab | both | both | height | 29px | 25px | 29px | fixed |
| docs-pages-8b402 | page / active tab, page / inactive tab | both | both | padding | 4px 0px 12px | 2px 6px | 4px 0px 12px | fixed |
| docs-pages-7bc9b | page / active tab, page / inactive tab | both | both | border-radius | 0px | 8px | 0px | fixed |
| docs-pages-09810 | page / active tab, page / inactive tab | both | both | border-width | 0px \| 0px \| 2px \| 0px | 1px | 0px \| 0px \| 2px \| 0px | fixed |
| docs-pages-8308f | page / active tab, page / inactive tab | both | both | border-style | none \| none \| solid \| none | solid | none \| none \| solid \| none | fixed |
| docs-pages-2c8fe | page / active tab | both | light | border-color | none \| none \| rgb(0, 0, 0) \| none | transparent | none \| none \| rgb(10, 10, 10) \| none | kept: RemixCN draws the Neutral theme's own foreground, rgb(10, 10, 10). shadcn's site sets pure black over it (decision 8). |
| docs-pages-47af5 | page / active tab, page / inactive tab | both | both | target height | 35px | 33px | 37px | kept: RemixCN's control takes a press on a slightly larger area than shadcn's. |
| docs-pages-ccd43 | page / active tab | desktop | light | ArrowRight | now not selected; focus on Manual | nothing; focus on Manual | now not selected; focus on Manual | fixed |
| docs-pages-65799 | page / inactive tab | both | both | border-color | none \| none \| transparent \| none | transparent | none \| none \| transparent \| none | fixed |
| docs-pages-800df | page / inactive tab | both | light | color | rgb(115, 115, 115) | rgba(10, 10, 10, 0.6) | rgb(115, 115, 115) | fixed |
| docs-pages-4d69d | page / inactive tab | desktop | light | hover | no change | color rgb(10, 10, 10) | no change | fixed |
| docs-pages-8e6fa | page / inactive tab | desktop | light | ArrowRight | now not selected; focus on Command | nothing; focus on Command | now not selected; focus on Command | fixed |
| docs-pages-818ed | page / header | both | both | padding | 0px | 0px 24px | 0px 24px | kept: shadcn pads and spaces a box inside its header, RemixCN the header itself, by the same 24px and 8px. |
| docs-pages-0521f | page / header | both | both | gap | 0px | 8px | 8px | kept: shadcn pads and spaces a box inside its header, RemixCN the header itself, by the same 24px and 8px. |
| docs-pages-31d0c | page / header, wide page / header link | desktop | both | font-size | 14px | 12.8px | 14px | fixed |
| docs-pages-0152b | page / header | desktop | both | font-weight | 500 | 600 | 500 | fixed |
| docs-pages-92b27 | page / header, wide page / header link | desktop | both | line-height | 20px | 19.2px | 20px | fixed |
| docs-pages-73b51 | page / theme button | both | both | height | 32px | 28px | 32px | fixed |
| docs-pages-49069 | page / theme button, wide page / header link | desktop | both | target height | 32px | 28px | 32px | fixed |
| docs-pages-d79b0 | wide page / header link | desktop | both | height | 32px | 28px | 32px | fixed |
| docs-pages-5423e | wide page / header link | desktop | both | padding | 0px 10px | 1px 10px | 0px 10px | fixed |
| docs-pages-12665 | wide page / search | desktop | both | padding | 8px 16px 8px 12px | 4px 10px 4px 8px | 4px 6px 4px 12px | kept: The button is shadcn's 256 by 32px with its 12px start. Its end keeps 6px, since it shows the shortcut's keys there, which shadcn's button doesn't have. |
| docs-pages-62d8e | wide page / search | desktop | both | gap | 8px | 6px | 8px | fixed |
| docs-pages-33ea0 | wide page / search | desktop | light | border-color | none | rgb(229, 229, 229) | none | fixed |
| docs-pages-a4b74 | wide page / search | desktop | light | background-color | rgb(245, 245, 245) | rgb(255, 255, 255) | rgb(245, 245, 245) | fixed |
| docs-pages-db21e | wide page / search, search open / dialog, search open / result | desktop | both | font-weight | 500 | 400 | 500 | fixed |
| docs-pages-cb867 | wide page / outline link | desktop | both | font-weight | 500 | 400 | 400 | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-b35a8 | wide page / search | desktop | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | rgb(10, 10, 10) | kept: RemixCN draws the Neutral theme's own foreground, rgb(10, 10, 10). shadcn's site sets pure black over it (decision 8). |
| docs-pages-e387f | wide page / outline link | desktop | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | rgb(115, 115, 115) | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-085e4 | wide page / search | desktop | light | hover | background-color rgba(245, 245, 245, 0.5); color rgb(23, 23, 23) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | background-color rgba(245, 245, 245, 0.5); color rgb(23, 23, 23) | fixed |
| docs-pages-88cb9 | wide page / search | desktop | both | click | opens, now expanded; focus on the popup | opens; focus on the popup | opens, now expanded; focus on the popup | fixed |
| docs-pages-631e0 | wide page / search | desktop | both | outside click | closes, now collapsed; focus on itself | closes; focus on itself | closes, now collapsed; focus on itself | fixed |
| docs-pages-d5250 | wide page / search | desktop | light | edge click | opens, now expanded; focus on the popup | opens; focus on the popup | opens, now expanded; focus on the popup | fixed |
| docs-pages-2b5b2 | wide page / search | desktop | both | Space | opens, now expanded; focus on the popup | opens; focus on the popup | opens, now expanded; focus on the popup | fixed |
| docs-pages-886ad | wide page / search | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes; focus on itself | closes, now collapsed; focus on itself | fixed |
| docs-pages-e811f | wide page / search | desktop | light | Enter | opens, now expanded; focus on the popup | opens; focus on the popup | opens, now expanded; focus on the popup | fixed |
| docs-pages-c1001 | wide page / search | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes; focus on itself | closes, now collapsed; focus on itself | fixed |
| docs-pages-b73b3 | wide page / search | desktop | both | Ctrl+K | opens, now expanded; focus on the popup | opens; focus on the popup | opens, now expanded; focus on the popup | fixed |
| docs-pages-e3d05 | wide page / sidebar group label | desktop | both | gap | 0px | 0px | 0px | fixed |
| docs-pages-df7c8 | wide page / sidebar list, wide page / sidebar current link, wide page / sidebar link | desktop | both | line-height | 18.2857px | 16px | 18.2857px | fixed |
| docs-pages-8fa38 | wide page / sidebar current link, wide page / sidebar link | desktop | both | padding | 8px | 4px 8px | 4px 8px | kept: The row is shadcn's 30px high with its 8px at each side. Its text is centered in that height either way. |
| docs-pages-cc38f | wide page / outline link | desktop | both | height | 18.28px | 22.28px | 18.28px | fixed |
| docs-pages-97366 | wide page / outline link | desktop | both | padding | 0px | 2px 0px | 0px | fixed |
| docs-pages-62903 | wide page / outline link | desktop | both | target width | 192px | 65px | 220px | kept: RemixCN's control takes a press on a slightly larger area than shadcn's. |
| docs-pages-c5b98 | wide page / outline link | desktop | light | hover | no change | color rgb(10, 10, 10); text-decoration underline | color rgb(10, 10, 10) | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-0fddc | search open / dialog | desktop | both | height | 408px | 369px | 408px | fixed |
| docs-pages-8d426 | search open / dialog | desktop | both | padding | 8px 8px 44px | 0px | 8px 8px 0px | kept: shadcn leaves 44px at the dialog's end for a bar it places there. RemixCN's bar takes its own room, so both dialogs are 512 by 408px with the same parts in the same places. |
| docs-pages-1b1f8 | search open / dialog | desktop | both | gap | 16px | 0px | 0px | kept: shadcn leaves 44px at the dialog's end for a bar it places there. RemixCN's bar takes its own room, so both dialogs are 512 by 408px with the same parts in the same places. |
| docs-pages-acbde | search open / dialog | desktop | light | border-color | none | none | none | fixed |
| docs-pages-1670d | search open / dialog | desktop | light | box-shadow | rgba(229, 229, 229, 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px | rgba(10, 10, 10, 0.1) 0px 0px 0px 1px | rgba(229, 229, 229, 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px | fixed |
| docs-pages-3b7c5 | search open / dialog | desktop | both | font-size | 12px | 14px | 14px | kept: The row reads the dialog's first text, on shadcn's page a group's heading. RemixCN draws its headings the same, 12px over 16px and muted, but its dialog's first text is a result. |
| docs-pages-cb46f | search open / dialog | desktop | both | line-height | 16px | 20px | 20px | kept: The row reads the dialog's first text, on shadcn's page a group's heading. RemixCN draws its headings the same, 12px over 16px and muted, but its dialog's first text is a result. |
| docs-pages-b5d5c | search open / dialog | desktop | light | color | rgb(115, 115, 115) | rgb(10, 10, 10) | rgb(23, 23, 23) | kept: The row reads the dialog's first text, on shadcn's page a group's heading. RemixCN draws its headings the same, 12px over 16px and muted, but its dialog's first text is a result. |
| docs-pages-9ed50 | search open / field | desktop | both | height | 36px | 20px | 34px | kept: The field's box is shadcn's 36px with its 8px corners. The row reads the input inside RemixCN's 1px border, which has none of its own. |
| docs-pages-e7b5a | search open / field | desktop | both | padding | 0px | 0px 0px 0px 6px | 0px | fixed |
| docs-pages-a86fe | search open / field | desktop | both | border-radius | 8px | 0px | 0px | kept: The field's box is shadcn's 36px with its 8px corners. The row reads the input inside RemixCN's 1px border, which has none of its own. |
| docs-pages-8021c | search open / result | desktop | both | height | 36px | 32px | 36px | fixed |
| docs-pages-060bf | search open / result | desktop | both | padding | 6px 12px | 6px 8px | 6px 12px | fixed |
| docs-pages-cc915 | search open / result | desktop | both | border-radius | 8px | 10px | 8px | fixed |
| docs-pages-73b03 | search open / result | desktop | both | border-width | 1px | 0px | 1px | fixed |
| docs-pages-f7b01 | search open / result | desktop | both | border-style | solid | none | solid | fixed |
| docs-pages-31603 | search open / result | desktop | light | border-color | rgb(229, 229, 229) | none | rgb(229, 229, 229) | fixed |
| docs-pages-daade | search open / result | desktop | light | background-color | rgba(229, 229, 229, 0.5) | rgb(245, 245, 245) | rgba(229, 229, 229, 0.5) | fixed |
| docs-pages-0a09e | search open / result | desktop | light | outline | none | 2px solid rgb(161, 161, 161) offset -2px | none | fixed |
| docs-pages-32246 | search open / result | desktop | light | color | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) | fixed |
| docs-pages-fb512 | wide page / outline link | desktop | light | hover | no change | color rgb(10, 10, 10); text-decoration underline | color rgb(10, 10, 10) | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-f23e2 | page / copy page button, page / page menu button | desktop | dark | hover | background-color rgba(37, 37, 37, 0.8) | background-color rgb(47, 47, 47) | background-color rgba(37, 37, 37, 0.8) | fixed |
| docs-pages-419c8 | page / next page link | desktop | dark | hover | background-color rgba(37, 37, 37, 0.8) | background-color rgb(47, 47, 47) | background-color rgba(37, 37, 37, 0.8) | fixed |
| docs-pages-b1c23 | page / page menu button | desktop | dark | pressed | background-color rgb(38, 38, 38) | no change | background-color rgb(38, 38, 38) | fixed |
| docs-pages-1b716 | page / example description | both | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | rgb(250, 250, 250) | fixed |
| docs-pages-ed9c2 | page / active tab | both | dark | border-color | none \| none \| rgb(229, 229, 229) \| none | transparent | none \| none \| rgb(229, 229, 229) \| none | fixed |
| docs-pages-73569 | page / inactive tab | desktop | dark | hover | no change | color rgb(250, 250, 250) | no change | fixed |
| docs-pages-4c0d5 | page / theme button, wide page / header link | desktop | dark | hover | background-color rgba(64, 64, 64, 0.5); color rgb(250, 250, 250) | background-color rgba(38, 38, 38, 0.5) | background-color rgba(64, 64, 64, 0.5) | kept: Both end at the same fill and rgb(250, 250, 250) text. RemixCN starts from it, so only the fill changes. |
| docs-pages-51a36 | wide page / search | desktop | dark | border-color | none | rgba(255, 255, 255, 0.15) | none | fixed |
| docs-pages-2df2f | wide page / search | desktop | dark | background-color | rgb(23, 23, 23) | rgba(255, 255, 255, 0.04) | rgb(23, 23, 23) | fixed |
| docs-pages-97363 | wide page / search | desktop | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | rgb(250, 250, 250) | fixed |
| docs-pages-edf25 | wide page / outline link | desktop | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | rgb(161, 161, 161) | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-a6c94 | wide page / search | desktop | dark | hover | background-color rgba(255, 255, 255, 0.07) | background-color rgba(255, 255, 255, 0.07); color rgb(250, 250, 250) | background-color rgba(255, 255, 255, 0.07) | fixed |
| docs-pages-b0464 | wide page / outline link | desktop | dark | hover | no change | color rgb(250, 250, 250); text-decoration underline | color rgb(250, 250, 250) | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-1f654 | search open / dialog | desktop | dark | border-color | none | none | none | fixed |
| docs-pages-23db5 | search open / dialog | desktop | dark | box-shadow | rgb(38, 38, 38) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px | rgb(38, 38, 38) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px | fixed |
| docs-pages-8cd44 | search open / dialog | desktop | dark | color | rgb(161, 161, 161) | rgb(250, 250, 250) | rgb(250, 250, 250) | kept: The row reads the dialog's first text, on shadcn's page a group's heading. RemixCN draws its headings the same, 12px over 16px and muted, but its dialog's first text is a result. |
| docs-pages-9018d | search open / result | desktop | dark | border-color | rgba(255, 255, 255, 0.15) | none | rgba(255, 255, 255, 0.15) | fixed |
| docs-pages-64f42 | search open / result | desktop | dark | background-color | rgba(255, 255, 255, 0.07) | rgb(38, 38, 38) | rgba(255, 255, 255, 0.07) | fixed |
| docs-pages-a1627 | search open / result | desktop | dark | outline | none | 2px solid rgb(115, 115, 115) offset -2px | none | fixed |
| docs-pages-191e2 | wide page / outline link | desktop | dark | hover | no change | color rgb(250, 250, 250); text-decoration underline | color rgb(250, 250, 250) | kept: The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer. |
| docs-pages-44818 | page / next page link | mobile | both | height | 32px | 28px | 32px | fixed |
| docs-pages-0aa63 | page / next page link | mobile | both | target width | 49px | 28px | 49px | fixed |
| docs-pages-3560a | page / theme button | mobile | both | target width | 49px | 28px | 49px | fixed |
| docs-pages-0c6ac | page / next page link | mobile | both | target height | 49px | 28px | 49px | fixed |
| docs-pages-602a9 | page / theme button | mobile | both | target height | 49px | 28px | 49px | fixed |
| docs-pages-c8f41 | page / example title | mobile | both | height | 33.06px | 24px | 33.06px | fixed |
| docs-pages-a7e41 | page / example title | mobile | both | font-size | 23.63px | 16px | 23.63px | fixed |
| docs-pages-28a3a | page / example title | mobile | both | line-height | 33.075px | 24px | 33.0749px | kept: The browser rounds the same line height to another ten-thousandth of a pixel. |
| docs-pages-570b3 | page / example description | mobile | both | font-size | 18.9px | 14px | 18.9px | fixed |
| docs-pages-a9332 | page / example description | mobile | both | line-height | 33.075px | 20px | 33.075px | fixed |
| docs-pages-bd1c2 | page / header | mobile | both | height | 56px | 64px | 56px | fixed |
| docs-pages-8d6e4 | phone page / menu button | mobile | both | padding | 0px | 4px 0px | 0px | fixed |
| docs-pages-47d26 | phone page / menu button | mobile | both | border-radius | 8px | 10px | 8px | fixed |
| docs-pages-955a0 | phone page / menu button | mobile | both | target width | 91px | 77px | 94px | kept: RemixCN's control takes a press on a slightly larger area than shadcn's. |
| docs-pages-f46db | phone page / menu button | mobile | both | target height | 49px | 32px | 49px | fixed |
| docs-pages-dd0f5 | menu open / menu | mobile | both | height | 786px | 780px | 788px | kept: The menu fills the window below the header, and shadcn pads and spaces a box inside it. RemixCN's menu does it itself, by the same 24px and 48px between groups. |
| docs-pages-da149 | menu open / menu | mobile | both | padding | 0px | 24px | 24px | kept: The menu fills the window below the header, and shadcn pads and spaces a box inside it. RemixCN's menu does it itself, by the same 24px and 48px between groups. |
| docs-pages-2753f | menu open / menu | mobile | both | gap | 0px | 10px | 10px | kept: The menu fills the window below the header, and shadcn pads and spaces a box inside it. RemixCN's menu does it itself, by the same 24px and 48px between groups. |
| docs-pages-2978a | menu open / menu | mobile | light | background-color | rgba(254, 255, 255, 0.9) | rgb(255, 255, 255) | rgba(254, 255, 255, 0.9) | fixed |
| docs-pages-897c7 | menu open / menu link | mobile | both | height | 32px | auto | 32px | fixed |
| docs-pages-ff4e5 | menu open / menu link | mobile | both | gap | 8px | 0px | 8px | fixed |
| docs-pages-c2f73 | menu open / menu link | mobile | both | target width | 342px | 68px | 342px | fixed |
| docs-pages-09380 | menu open / menu link | mobile | both | target height | 32px | 29px | 32px | fixed |
| docs-pages-2a9b0 | menu open / menu link | mobile | both | target gap | 11px | 14px | 11px | fixed |
| docs-pages-aff54 | page / example title | mobile | both | height | 33.06px | 24px | 33.06px | fixed |
| docs-pages-b0075 | menu open / menu | mobile | dark | background-color | rgba(10, 10, 10, 0.9) | rgb(10, 10, 10) | rgba(10, 10, 10, 0.9) | fixed |
