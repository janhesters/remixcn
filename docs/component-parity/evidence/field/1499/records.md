# Field's recorded differences, before and after #1499

Measured by `bun run parity:styles` at 1280×800 with a mouse and 390×844 with touch. Reference: https://ui.shadcn.com/docs/components/base/field. Before: 240986e79. After: e0795bee9.

## The recorded differences

Recorded is what RemixCN had when the comparison was made. Of 101: 51 fixed here, 12 matched before, 38 differs.

| ID | Where | Window and theme | Property | shadcn Nova | Recorded | Before | After | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| field-1eff2 | rest · fieldSet; Lead preview · fieldSet: #1 | desktop and mobile, light and dark | height | 307.75px | 367.75px | 355.75px | 307.75px | Fixed here |
| field-30789 | rest · fieldSet; * except rest, Radio, Choice Card, Field Group · fieldSet | desktop and mobile, light and dark | gap | 16px | 24px | 24px | 16px | Fixed here |
| field-b171a | rest · group; Lead preview · group: #1 | desktop, light and dark | height | 595.25px | 707.25px | 695.25px | 595.25px | Fixed here |
| field-e35b5 | rest · group; * except rest, Checkbox · group; Checkbox · group: #1 | desktop and mobile, light and dark | gap | 20px | 28px | 28px | 20px | Fixed here |
| field-d1481 | rest · field; Lead preview · field: Name on Card; Lead preview · field: Month MM; Lead preview · field: Year YYYY; Lead preview · field: CVV; Fieldset · field; RTL · field: الاسم على البطاقة; RTL · field: CVV | desktop and mobile, light and dark | height | 59.25px | 67.25px | 63.25px | 59.25px | Fixed here |
| field-a73c4 | rest · field; * except rest · field | desktop and mobile, light and dark | gap | 8px | 12px | 12px | 8px | Fixed here |
| field-6d5f3 | rest · separator; * except rest · separator | desktop and mobile, light and dark | gap | 0px | 8px | 8px | 0px | Fixed here |
| field-33b22 | rest · input; rest · select; * except rest · input; Lead preview · select; RTL · select | desktop and mobile, light and dark | height | 32px | 36px | 32px | 32px | Matched before |
| field-0ea56 | rest · input; rest · select; rest · textarea; * except rest, focus · input; Lead preview · select; RTL · select; * except rest, focus · textarea | desktop and mobile, light and dark | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | none | none | Matched before |
| field-f5a0e | rest · select; Lead preview · select | desktop and mobile, light and dark | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | 4px 30px 4px 10px | 4px 30px 4px 10px | Differs |
| field-551db | rest · checkbox; * except rest · checkbox | desktop and mobile, light and dark | border-radius | 4px | 8px | 4px | 4px | Matched before |
| field-18688 | Lead preview · fieldSet: #2 | desktop, light and dark | height | 80.25px | 96.25px | 96.25px | 80.25px | Fixed here |
| field-423a7 | Lead preview · fieldSet: Comments; RTL · fieldSet: تعليقات; Lead preview · group: Comments; RTL · group: تعليقات; Lead preview · field: Comments; RTL · field: تعليقات | desktop and mobile, light and dark | height | 91.25px | 95.25px | 95.25px | 91.25px | Fixed here |
| field-b4795 | Lead preview · group: #2 | desktop and mobile, light and dark | height | 246.75px | 290.75px | 278.75px | 246.75px | Fixed here |
| field-154cd | Lead preview · field: #1; Select · field: #1 | desktop and mobile, light and dark | height | 88.25px | 100.25px | 96.25px, 117.25px | 88.25px, 109.25px | Differs |
| field-661bb | Lead preview · control: Name on Card; Lead preview · control: Card Number; Lead preview · control: Month; Lead preview · control: Year; Lead preview · control: CVV; Input · control; Select · control: Choose department; Fieldset · control; RTL · control: الاسم على البطاقة; RTL · control: رقم البطاقة; RTL · control: الشهر; RTL · control: السنة; RTL · control: CVV; Responsive Layout · control: Name | desktop and mobile, light and dark | target height | 32px | 36px | 32px | 32px | Matched before |
| field-61327 | Lead preview · control: Year; Select · control: Choose department; RTL · control: السنة | desktop, light | pressed | no change | border-color rgb(161, 161, 161) | no change, border-color rgb(161, 161, 161) | no change | Fixed here |
| field-5dbee | Lead preview · control: Same as shipping address; Checkbox · control; Radio · control; Field Group · control: Push notifications; Field Group · control: Push notifications (2); Field Group · control: Email notifications; RTL · control: نفس عنوان الشحن | desktop and mobile, light and dark | target width | 39px | 16px | 39px | 460px, 332px, 272px, 39px, 304px | Differs |
| field-df925 | Lead preview · control: Same as shipping address; Checkbox · control; Radio · control: Lifetime ($299.99); Field Group · control: Push notifications; Field Group · control: Push notifications (2); Field Group · control: Email notifications; RTL · control: نفس عنوان الشحن | desktop and mobile, light and dark | target height | 31px | 16px | 31px, 29px | 31px, 29px | Differs |
| field-b5da2 | Lead preview · control: Same as shipping address; Checkbox · control; Radio · control: Lifetime ($299.99); Switch · control: Multi-factor authentication; Field Group · control: Push notifications; Field Group · control: Push notifications (2); Field Group · control: Email notifications; RTL · control: نفس عنوان الشحن | desktop and mobile, light and dark | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | 8px 11px 7px 12px, 6px 11px 7px 12px | 8px 432px 7px 12px, 8px 304px 7px 12px, 8px 244px 7px 12px, 6px 304px 7px 12px, 8px 11px 7px 187px, 8px 11px 7px 12px, 8px 11px 7px 433px, 8px 276px 7px 12px, 6px 244px 7px 12px, 8px 11px 7px 277px | Differs |
| field-17516 | Input · fieldSet: #1; Input · group: #1 | desktop, light and dark | height | 192.5px | 224.5px | 216.5px | 192.5px | Fixed here |
| field-d914c | Input · field: #1 | desktop, light and dark | height | 88.25px | 100.25px | 96.25px | 88.25px | Fixed here |
| field-e2598 | Input · field: #2 | desktop and mobile, light and dark | height | 84.25px | 96.25px | 92.25px | 84.25px | Fixed here |
| field-cb638 | Textarea · fieldSet: #1; Textarea · group: #1; Textarea · field: #1 | desktop, light and dark | height | 120.25px | 128.25px | 128.25px | 120.25px | Fixed here |
| field-bb64c | Select · select: Choose department; Field Group · label: Responses; Field Group · label: Tasks | desktop and mobile, light and dark | presence | shown | missing | missing | shown, missing | Differs |
| field-c932d | Select · control: Choose department | desktop, light and dark | target width | 320px | 262px | 262px | 320px | Fixed here |
| field-9580b | Select · control: Choose department | desktop, light and dark | click | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | opens, now expanded, value empty; focus on itself | opens, now expanded; focus on itself | Differs |
| field-81201 | Select · control: Choose department | desktop, light and dark | outside click | closes, now collapsed; focus on itself | closes, now collapsed, value empty; focus on nothing | closes, now collapsed, value empty; focus on nothing | closes, now collapsed; focus on itself | Fixed here |
| field-c46c3 | Select · control: Choose department | desktop, light | edge click | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | opens, now expanded, value empty; focus on itself | opens, now expanded; focus on itself | Differs |
| field-7bd99 | Select · control: Choose department | desktop, light and dark | Space | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | opens, now expanded, value empty; focus on itself | opens, now expanded; focus on itself | Differs |
| field-de781 | Select · control: Choose department | desktop, light and dark | Escape after Space | closes, now collapsed; focus on itself | closes, now collapsed, value empty; focus on itself | closes, now collapsed, value empty; focus on itself | closes, now collapsed; focus on itself | Fixed here |
| field-79405 | Select · control: Choose department | desktop, light | Enter | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | opens, now expanded, value empty; focus on itself | opens, now expanded; focus on itself | Differs |
| field-a553d | Select · control: Choose department | desktop, light | Escape after Enter | closes, now collapsed; focus on itself | closes, now collapsed, value empty; focus on itself | closes, now collapsed, value empty; focus on itself | closes, now collapsed; focus on itself | Fixed here |
| field-9a1f4 | Select · control: Choose department | desktop, light | ArrowDown | opens, now expanded; focus on the popup | now collapsed, value engineering; focus on itself | now collapsed, value engineering; focus on itself | opens, now expanded; focus on itself | Differs |
| field-51ea1 | Select · control: Choose department | desktop, light | Escape after ArrowDown | closes, now collapsed; focus on itself | not there | not there | closes, now collapsed; focus on itself | Fixed here |
| field-938aa | Select · control: Choose department | desktop, light | ArrowRight | nothing; focus on itself | now collapsed, value design; focus on itself | now collapsed, value design; focus on itself | nothing; focus on itself | Fixed here |
| field-0bb7f | Slider · field: #1 | desktop and mobile, light and dark | height | 65px | 92.25px | 92.25px | 65px | Fixed here |
| field-2c014 | Slider · field: #1; Choice Card · field; Slider · label: Price Range; Choice Card · label | desktop and mobile, light and dark | line-height | 20px | 19.25px | 19.25px | 20px | Fixed here |
| field-8ee7d | Slider · label: Price Range; Choice Card · label: Kubernetes; Choice Card · label: Virtual Machine | desktop and mobile, light and dark | height | 20px | 19.25px | 19.25px | 20px | Fixed here |
| field-4d937 | Fieldset · fieldSet: #1 | desktop, light and dark | height | 199.5px | 239.5px | 231.5px | 199.5px | Fixed here |
| field-b2080 | Fieldset · group: #1 | desktop and mobile, light and dark | height | 138.5px | 162.5px | 154.5px | 138.5px | Fixed here |
| field-efa71 | Checkbox · fieldSet: #1 | desktop and mobile, light and dark | height | 193px | 207px | 207px | 193px | Fixed here |
| field-b1d1e | Checkbox · group: #1 | desktop, light and dark | height | 321.25px | 353.25px | 353.25px | 321.25px | Fixed here |
| field-a99aa | Checkbox · field: #1 | desktop, light and dark | height | 84.25px | 86.25px | 86.25px | 84.25px | Fixed here |
| field-4fe2f | Radio · fieldSet: #1 | desktop, light and dark | height | 128.75px | 163.75px | 155.75px | 149.75px | Differs |
| field-3d3b5 | Radio · description: #1; Responsive Layout · description: #2 | desktop, light and dark | height | 21px | 42px | 42px | 42px | Differs |
| field-bcdd9 | Radio · control: Monthly ($9.99/month); Radio · control: Yearly ($99.99/year) | desktop and mobile, light and dark | target height | 28px | 16px | 30px, 28px | 30px, 28px | Differs |
| field-052fd | Radio · control: Monthly ($9.99/month); Radio · control: Yearly ($99.99/year) | desktop and mobile, light and dark | target beyond box | 8px 11px 4px 12px | 0px 0px 0px 0px | 8px 11px 6px 12px, 6px 11px 6px 12px | 8px 304px 6px 12px, 6px 304px 6px 12px, 8px 244px 6px 12px, 6px 244px 6px 12px | Differs |
| field-ee4f8 | Switch · control: Multi-factor authentication | desktop and mobile, light and dark | target width | 55px | 32px | 55px | 230px | Differs |
| field-771d3 | Switch · control: Multi-factor authentication | desktop and mobile, light and dark | target height | 33.39px | 18.39px | 33.39px | 33.39px | Matched before |
| field-78fe0 | Choice Card · fieldSet: #1; Choice Card · group: #1 | desktop, light and dark | height | 193px | 213.5px | 201.5px | 193px | Fixed here |
| field-d21c5 | Choice Card · field | desktop, light and dark | height | 63px | 68.25px | 64.25px | 63px | Fixed here |
| field-6d75b | Choice Card · field | desktop and mobile, light and dark | padding | 10px | 12px | 10px | 10px | Matched before |
| field-d3baf | Choice Card · label: #1; Choice Card · label: #2 | desktop, light and dark | height | 65px | 70.25px | 66.25px | 65px | Fixed here |
| field-cd294 | Field Group · fieldSet: #1 | desktop, light and dark | height | 100.5px | 122.25px | 122.25px | 121.5px | Differs |
| field-2d666 | Field Group · fieldSet; Field Group · group: #1 | desktop and mobile, light and dark | line-height | 19.25px | 20px | 20px | 19.25px | Fixed here |
| field-d6d86 | Field Group · fieldSet: #2 | desktop and mobile, light and dark | height | 131.75px | 132.5px | 132.5px | 131.75px | Fixed here |
| field-be762 | Field Group · group: #1 | desktop, light and dark | height | 276.25px | 314.75px | 314.75px | 297.25px | Differs |
| field-78af3 | Field Group · description: #1 | desktop, light and dark | height | 42px | 63px | 63px | 63px | Differs |
| field-8013a | Field Group · control: Push notifications | desktop and mobile, light and dark | cursor | default | not-allowed | default | default | Matched before |
| field-12259 | Field Group · control: Push notifications | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | takes no focus | takes no focus | Differs |
| field-2919f | Field Group · control: Push notifications | desktop, light and dark | Space | nothing; focus on itself | not there | not there | not there | Differs |
| field-e5d1a | Field Group · control: Push notifications | desktop, light | Enter | nothing; focus on itself | not there | not there | not there | Differs |
| field-4c64d | Field Group · control: Push notifications | desktop, light | ArrowDown | nothing; focus on itself | not there | not there | not there | Differs |
| field-4a432 | Field Group · control: Push notifications | desktop, light | ArrowRight | nothing; focus on itself | not there | not there | not there | Differs |
| field-65366 | Field Group · control: Push notifications | desktop, light and dark | keys | not there | takes no focus | takes no focus | takes no focus | Differs |
| field-a6980 | Field Group · control: Manage tasks | desktop and mobile, light and dark | target height | 20px | 17px | 17px | 21px | Fixed here |
| field-12b6f | Field Group · control: Manage tasks | desktop and mobile, light and dark | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 0px 0px | 0px 0px 0px 0px | Differs |
| field-866b1 | RTL · field: الشهر MM; RTL · field: السنة YYYY | desktop and mobile, light and dark | height | 59.25px | not there | not there | not there | Differs |
| field-892ea | RTL · select | desktop and mobile, light and dark | padding | 8px 10px 8px 8px | 4px 10px 4px 30px | 4px 10px 4px 30px | 4px 10px 4px 30px | Differs |
| field-1e47b | Responsive Layout · fieldSet: #1 | desktop, light and dark | height | 155.25px | 202.25px | 202.25px | 176.25px | Differs |
| field-8a2ea | Responsive Layout · group: #1 | desktop, light and dark | height | 94.25px | 125.25px | 125.25px | 115.25px | Differs |
| field-1a67a | Responsive Layout · field: #1 | desktop, light and dark | height | 42.25px | 65.25px | 65.25px | 63.25px | Differs |
| field-85420 | Lead preview · control: Year; RTL · control: السنة | desktop, dark | pressed | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04); border-color rgb(115, 115, 115) | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04) | Matched before |
| field-aab62 | Select · control: Choose department | desktop, dark | pressed | background-color rgba(255, 255, 255, 0.04) | border-color rgb(115, 115, 115) | border-color rgb(115, 115, 115) | background-color rgba(255, 255, 255, 0.04) | Fixed here |
| field-26760 | Field Group · control: Push notifications | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | takes no focus | takes no focus | Differs |
| field-a3f9a | rest · group; Lead preview · group: #1 | mobile, light and dark | height | 616.25px | 728.25px | 716.25px | 616.25px | Fixed here |
| field-a401a | Lead preview · fieldSet: #2 | mobile, light and dark | height | 101.25px | 117.25px | 117.25px | 101.25px | Fixed here |
| field-38649 | Input · fieldSet: #1; Input · group: #1 | mobile, light and dark | height | 213.5px | 224.5px | 237.5px | 213.5px | Fixed here |
| field-f8465 | Input · field: #1 | mobile, light and dark | height | 109.25px | 100.25px | 117.25px | 109.25px | Fixed here |
| field-e3530 | Textarea · fieldSet: #1; Textarea · group: #1; Textarea · field: #1 | mobile, light and dark | height | 122.25px | 128.25px | 130.25px | 122.25px | Fixed here |
| field-bd4ec | Select · control: Choose department | mobile, light and dark | tap | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | opens, now expanded, value empty; focus on itself | opens, now expanded; focus on itself | Differs |
| field-12ec2 | Select · control: Choose department | mobile, light | edge tap | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | opens, now expanded, value empty; focus on itself | opens, now expanded; focus on itself | Differs |
| field-49108 | Fieldset · fieldSet: #1 | mobile, light and dark | height | 220.5px | 239.5px | 252.5px | 220.5px | Fixed here |
| field-5e89a | Checkbox · group: #1 | mobile, light and dark | height | 361.5px | 353.25px | 393.5px | 342.25px | Differs |
| field-c5eea | Checkbox · field: #1 | mobile, light and dark | height | 124.5px | 86.25px | 126.5px | 105.25px | Differs |
| field-b1a2d | Radio · fieldSet: #1 | mobile, light and dark | height | 149.75px | 163.75px | 155.75px | 149.75px | Fixed here |
| field-433b6 | Choice Card · fieldSet: #1; Choice Card · group: #1 | mobile, light and dark | height | 256px | 255.5px | 264.5px | 256px | Fixed here |
| field-4fcb1 | Choice Card · label: #1 | mobile, light and dark | height | 86px | 70.25px | 87.25px | 86px | Fixed here |
| field-72e82 | Choice Card · label: #2 | mobile, light and dark | height | 86px | 91.25px | 87.25px | 86px | Fixed here |
| field-3c270 | Field Group · fieldSet: #1 | mobile, light and dark | height | 121.5px | 122.25px | 122.25px | 121.5px | Fixed here |
| field-53886 | Field Group · group: #1 | mobile, light and dark | height | 297.25px | 314.75px | 314.75px | 297.25px | Fixed here |
| field-cf5eb | Responsive Layout · fieldSet: #1 | mobile, light and dark | height | 235.25px | 273.25px | 269.25px | 235.25px | Fixed here |
| field-c1c20 | Responsive Layout · group: #1 | mobile, light and dark | height | 174.25px | 196.25px | 192.25px | 174.25px | Fixed here |
| field-1abf5 | Responsive Layout · field: #1 | mobile, light and dark | height | 82.25px | 92.25px | 88.25px | 82.25px | Fixed here |
| label-0d05f | rest · control; * except rest · control | desktop and mobile, light and dark | border-radius | 4px | 8px | 4px | 4px | Matched before |
| label-53efe | * except Label in Field · control; Label in Field · control: Same as shipping address | desktop and mobile, light and dark | target width | 39px | 16px | 229px, 39px, 151px | 229px, 460px, 151px, 272px | Differs |
| label-b05e0 | * except Label in Field · control; Label in Field · control: Same as shipping address | desktop and mobile, light and dark | target height | 31px | 16px | 31px | 31px | Matched before |
| label-36220 | * except Label in Field · control; Label in Field · control: Same as shipping address | desktop and mobile, light and dark | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | 8px 201px 7px 12px, 8px 11px 7px 12px, 8px 11px 7px 124px | 8px 201px 7px 12px, 8px 432px 7px 12px, 8px 11px 7px 124px, 8px 244px 7px 12px | Differs |
| label-b9b6c | Label in Field · control: Year | desktop, light | pressed | no change | border-color rgb(161, 161, 161) | no change | no change | Matched before |
| label-5ee5c | Label in Field · control: Year | desktop, dark | pressed | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04); border-color rgb(115, 115, 115) | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04) | Matched before |

## What still differs

Every difference of Field's and Label's pages after the change. A name in code is a reason of [`style-reasons.json`](../../../style-reasons.json) or of the page's [record](../../../styles/). [The batch](../../../batches/1499/README.md) gives the reason of each new value.

| ID | Where | Window and theme | Property | shadcn Nova | RemixCN | Reason |
| --- | --- | --- | --- | --- | --- | --- |
| field-dc0a9 | rest · fieldSet; rest · group; rest · field; rest · checkbox | desktop, light and dark | font-size | 15px | 16px | Keep: `docs-text-size` |
| field-84e71 | * except RTL · fieldSet; * except RTL · legend; * except RTL · group; * except RTL · field; * except Field Group, RTL · label; Field Group · label: Push notifications; Field Group · label: Push notifications (2); Field Group · label: Email notifications; * except RTL · description; rest · separator; * except RTL · input; rest · select; Lead preview · select; rest · checkbox; * except RTL · textarea; * except RTL · button | desktop and mobile, light and dark | font-family | Geist | Inter | Keep: `font` |
| field-2af49 | every example · input | desktop and mobile, light and dark | padding | 4px 10px | 0px 10px | New value |
| field-f5a0e | rest · select; Lead preview · select | desktop and mobile, light and dark | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | Fix, #1499: `highlight-room` |
| field-1c157 | rest · checkbox; Lead preview · checkbox: #1; Checkbox · checkbox: #5; Field Group · checkbox: #1; RTL · checkbox: #1 | desktop and mobile, light | border-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep: `docs-tokens` |
| field-dbe00 | * except Checkbox, Field Group · checkbox; Checkbox · checkbox: #5; Field Group · checkbox: #1; every example · button | desktop and mobile, light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep: `docs-tokens` |
| field-d1ccf | every example · button | desktop and mobile, light and dark | padding | 0px 10px | 4px 10px | Keep: `button-padding` |
| field-7e61c | focus · input; focus · select; focus · textarea | desktop and mobile, light | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | none | New value |
| field-19101 | focus · input; focus · select; focus · checkbox; focus · textarea; focus · button | desktop and mobile, light | outline | none | 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| field-7a739 | focus · checkbox; focus · button | desktop and mobile, light | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | none | Keep: `focus-outline` |
| field-02b6d | every example · fieldSet; every example · legend; every example · group; * except Lead preview, RTL, Responsive Layout · field; Lead preview · field: Name on Card; Lead preview · field: #1; Lead preview · field: Month MM; Lead preview · field: Year YYYY; Lead preview · field: CVV; Lead preview · field: Same as shipping address; Lead preview · field: Comments; RTL · field: الاسم على البطاقة; RTL · field: #1; RTL · field: الشهر MM; RTL · field: السنة YYYY; RTL · field: CVV; RTL · field: نفس عنوان الشحن; RTL · field: تعليقات; Responsive Layout · field: #1; * except Field Group · label; Field Group · label: Push notifications; Field Group · label: Push notifications (2); Field Group · label: Email notifications; every example · input; every example · textarea | desktop and mobile, light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep: `docs-tokens` |
| field-d6025 | * except Slider, Radio, Switch, Choice Card, Field Group · control; Field Group · control: Push notifications (2); Field Group · control: Email notifications | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | Keep: `focus-outline` |
| field-7ce42 | Lead preview · control: Name on Card; Lead preview · control: Card Number; Lead preview · control: CVV; Lead preview · control: Comments; Input · control; Textarea · control: Feedback; Fieldset · control; RTL · control: الاسم على البطاقة; RTL · control: رقم البطاقة; RTL · control: CVV; RTL · control: تعليقات; Responsive Layout · control: Name | desktop, light | pressed | border-color rgb(161, 161, 161); box-shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | border-color rgb(161, 161, 161) | Keep: `focus-outline` |
| field-dbe7f | Lead preview · control: Month; Lead preview · control: Year; RTL · control: الشهر; RTL · control: السنة | desktop, light and dark | click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-65125 | Lead preview · control: Month; RTL · control: الشهر | desktop, light | edge click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-79cda | Lead preview · control: Month; RTL · control: الشهر | desktop, light and dark | Space | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-5ece6 | Lead preview · control: Month; RTL · control: الشهر | desktop, light | Enter | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-8c0b5 | Lead preview · control: Month; RTL · control: الشهر | desktop, light | ArrowDown | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-54e6a | Lead preview · control: Same as shipping address; RTL · control: نفس عنوان الشحن | desktop, light and dark | target width | 39px | 460px | New value |
| field-64c0b | Lead preview · control: Same as shipping address | desktop, light and dark | target beyond box | 8px 11px 7px 12px | 8px 432px 7px 12px | New value |
| field-0b858 | Lead preview · control: Submit; RTL · control: إرسال; Responsive Layout · control: Submit | desktop, light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep: `docs-tokens` |
| field-2bcf3 | Select · select: Choose department | desktop and mobile, light and dark | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | New value |
| field-fa9c6 | Select · select: Choose department | desktop and mobile, light and dark | font-family | Geist | Inter | New value |
| field-46d82 | Select · control: Choose department | desktop and mobile, light and dark | label | Choose department | Department | Keep: `content` |
| field-9580b | Select · control: Choose department | desktop, light and dark | click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-c46c3 | Select · control: Choose department | desktop, light | edge click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-7bd99 | Select · control: Choose department | desktop, light and dark | Space | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-79405 | Select · control: Choose department | desktop, light | Enter | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-9a1f4 | Select · control: Choose department | desktop, light | ArrowDown | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-5d3bc | Slider · control: unnamed | desktop and mobile, light and dark | label | unnamed | Minimum price | Keep: `content` |
| field-a5e08 | Slider · control | desktop and mobile, light and dark | target width | 27px | 12px | Fix, #1501: `slider-thumb` |
| field-9599b | Slider · control | desktop and mobile, light and dark | target height | 27px | 12px | Fix, #1501: `slider-thumb` |
| field-27d28 | Slider · control | desktop and mobile, light and dark | target beyond box | 8px 7px 7px 8px | 0px 0px 0px 0px | Fix, #1501: `slider-thumb` |
| field-a370d | Slider · control | desktop and mobile, light | focus ring | none | outline 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| field-8b0fb | Slider · control: unnamed (2) | desktop and mobile, light and dark | label | unnamed (2) | Maximum price | Keep: `content` |
| field-0815c | Checkbox · control: Hard disks; Checkbox · control: External disks; Checkbox · control: CDs, DVDs, and iPods; Checkbox · control: Connected servers; Radio · control; Field Group · control: Push notifications (2); Field Group · control: Email notifications | desktop, light and dark | target width | 39px | 332px | New value |
| field-446e9 | Checkbox · control: Hard disks; Checkbox · control: External disks; Checkbox · control: CDs, DVDs, and iPods; Checkbox · control: Connected servers; Field Group · control: Push notifications (2); Field Group · control: Email notifications | desktop, light and dark | target beyond box | 8px 11px 7px 12px | 8px 304px 7px 12px | New value |
| field-1ba14 | Checkbox · control: Sync Desktop & Documents folders | desktop and mobile, light and dark | target width | 39px | 272px | New value |
| field-0ce47 | Checkbox · control: Sync Desktop & Documents folders | desktop and mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 244px 7px 12px | New value |
| field-4fe2f | Radio · fieldSet: #1 | desktop, light and dark | height | 128.75px | 149.75px | New value |
| field-3d3b5 | Radio · description: #1; Responsive Layout · description: #2 | desktop, light and dark | height | 21px | 42px | Fix, #1499: `follows` |
| field-08df7 | Radio · control: Monthly ($9.99/month) | desktop and mobile, light and dark | target height | 28px | 30px | New value |
| field-bd28f | Radio · control: Monthly ($9.99/month) | desktop, light and dark | target beyond box | 8px 11px 4px 12px | 8px 304px 6px 12px | New value |
| field-68763 | Radio · control; Switch · control: Multi-factor authentication; Choice Card · control: Virtual MachineAccess a cluster | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | New value |
| field-dbe2d | Radio · control: Yearly ($99.99/year) | desktop, light and dark | target beyond box | 8px 11px 4px 12px | 6px 304px 6px 12px | New value |
| field-ff217 | Radio · control: Lifetime ($299.99) | desktop and mobile, light and dark | target height | 31px | 29px | New value |
| field-99ed5 | Radio · control: Lifetime ($299.99) | desktop, light and dark | target beyond box | 8px 11px 7px 12px | 6px 304px 7px 12px | New value |
| field-ee4f8 | Switch · control: Multi-factor authentication | desktop and mobile, light and dark | target width | 55px | 230px | New value |
| field-acff4 | Switch · control: Multi-factor authentication | desktop and mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 11px 7px 187px | New value |
| field-ce6bd | Switch · control: Multi-factor authentication | desktop, light | Enter | now unchecked; focus on itself | nothing; focus on itself | Fix, #1500: `enter-toggles` |
| field-87d7c | Choice Card · label: #1 | desktop and mobile, light | border-color | rgba(0, 0, 0, 0.3) | rgba(23, 23, 23, 0.3) | Keep: `docs-tokens` |
| field-6a447 | Choice Card · label: #1 | desktop and mobile, light | background-color | rgba(0, 0, 0, 0.05) | rgba(20, 20, 20, 0.05) | Keep: `docs-tokens` |
| field-73cc3 | Choice Card · control: KubernetesRun GPU workloads on a | desktop and mobile, light and dark | label | KubernetesRun GPU workloads on a | Kubernetes | Keep: `content` |
| field-a8b21 | Choice Card · control | desktop, light and dark | target width | 39px | 321px | Keep: `larger-target` |
| field-6a53c | Choice Card · control | desktop, light and dark | target height | 31px | 66px | New value |
| field-907b3 | Choice Card · control | desktop, light and dark | target beyond box | 8px 11px 7px 12px | 13px 11px 37px 294px | New value |
| field-62cef | Choice Card · control: KubernetesRun GPU workloads on a | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | outline 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| field-07ff3 | Choice Card · control: Virtual MachineAccess a cluster | desktop and mobile, light and dark | label | Virtual MachineAccess a cluster | Virtual Machine | Keep: `content` |
| field-cd294 | Field Group · fieldSet: #1 | desktop, light and dark | height | 100.5px | 121.5px | New value |
| field-be762 | Field Group · group: #1 | desktop, light and dark | height | 276.25px | 297.25px | New value |
| field-a3e9b | Field Group · label: Responses; Field Group · label: Tasks | desktop and mobile, light and dark | presence | shown | missing | Fix, #1499: `missing-part` |
| field-78af3 | Field Group · description: #1 | desktop, light and dark | height | 42px | 63px | Fix, #1499: `follows` |
| field-12259 | Field Group · control: Push notifications | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | Fix, #1499: `disabled-focus` |
| field-2919f | Field Group · control: Push notifications | desktop, light and dark | Space | nothing; focus on itself | not there | Fix, #1499: `disabled-focus` |
| field-e5d1a | Field Group · control: Push notifications | desktop, light | Enter | nothing; focus on itself | not there | Fix, #1499: `disabled-focus` |
| field-4c64d | Field Group · control: Push notifications | desktop, light | ArrowDown | nothing; focus on itself | not there | Fix, #1499: `disabled-focus` |
| field-4a432 | Field Group · control: Push notifications | desktop, light | ArrowRight | nothing; focus on itself | not there | Fix, #1499: `disabled-focus` |
| field-65366 | Field Group · control: Push notifications | desktop, light and dark | keys | not there | takes no focus | Fix, #1499: `disabled-focus` |
| field-12b6f | Field Group · control: Manage tasks | desktop and mobile, light and dark | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | Fix, #1499: `smaller-target` |
| field-0655b | Field Group · control: Manage tasks | desktop and mobile, light | focus ring | outline 1px auto rgba(161, 161, 161, 0.5) offset 1px | outline 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| field-04028 | Field Group · control: Manage tasks | desktop, light | hover | color rgb(0, 0, 0) | color rgb(23, 23, 23) | Keep: `docs-tokens` |
| field-565c5 | Field Group · legend | desktop and mobile, light and dark | presence | missing | shown | Keep: `extra-part` |
| field-e1c37 | RTL · fieldSet; RTL · legend; RTL · group; RTL · field; RTL · label; RTL · description; RTL · input; RTL · select; RTL · textarea: #1; RTL · button: إرسال | desktop and mobile, light and dark | font-family | Noto Sans Arabic | Inter | Keep: `font` |
| field-866b1 | RTL · field: الشهر MM; RTL · field: السنة YYYY | desktop and mobile, light and dark | height | 59.25px | not there | Fix, #1499: `follows` |
| field-892ea | RTL · select | desktop and mobile, light and dark | padding | 8px 10px 8px 8px | 4px 10px 4px 30px | Fix, #1499: `highlight-room` |
| field-4ef9f | RTL · control: نفس عنوان الشحن | desktop, light and dark | target beyond box | 8px 11px 7px 12px | 8px 11px 7px 433px | New value |
| field-1e47b | Responsive Layout · fieldSet: #1 | desktop, light and dark | height | 155.25px | 176.25px | New value |
| field-8a2ea | Responsive Layout · group: #1 | desktop, light and dark | height | 94.25px | 115.25px | New value |
| field-1a67a | Responsive Layout · field: #1 | desktop, light and dark | height | 42.25px | 63.25px | New value |
| field-c1728 | Responsive Layout · control: Name | desktop, light and dark | target width | 213px | 252px | New value |
| field-636e2 | Horizontal · example; Sign in · example; Invoice form · example; Recipients · example | desktop and mobile, light and dark | presence | missing | shown | Keep: `extra-example` |
| field-43849 | focus · input; focus · select; focus · textarea | desktop and mobile, dark | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | none | New value |
| field-231b2 | focus · input; focus · select; focus · checkbox; focus · textarea; focus · button | desktop and mobile, dark | outline | none | 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| field-49406 | focus · checkbox; focus · button | desktop and mobile, dark | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | none | Keep: `focus-outline` |
| field-fc7f0 | Lead preview · control: Name on Card; Lead preview · control: Card Number; Lead preview · control: Month; Lead preview · control: Year; Lead preview · control: CVV; Lead preview · control: Same as shipping address; Lead preview · control: Comments; Lead preview · control: Submit; Input · control; Textarea · control: Feedback; Select · control: Choose department; Fieldset · control; Checkbox · control; Field Group · control: Push notifications (2); Field Group · control: Email notifications; RTL · control: الاسم على البطاقة; RTL · control: رقم البطاقة; RTL · control: الشهر; RTL · control: السنة; RTL · control: CVV; RTL · control: نفس عنوان الشحن; RTL · control: تعليقات; RTL · control: إرسال; Responsive Layout · control: Name; Responsive Layout · control: Submit | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | Keep: `focus-outline` |
| field-46651 | Lead preview · control: Name on Card; Lead preview · control: Card Number; Lead preview · control: CVV; Lead preview · control: Comments; Input · control; Textarea · control: Feedback; Fieldset · control; RTL · control: الاسم على البطاقة; RTL · control: رقم البطاقة; RTL · control: CVV; RTL · control: تعليقات; Responsive Layout · control: Name | desktop, dark | pressed | border-color rgb(115, 115, 115); box-shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | border-color rgb(115, 115, 115) | Keep: `focus-outline` |
| field-65654 | Lead preview · control: Cancel; Choice Card · control: KubernetesRun GPU workloads on a; RTL · control: إلغاء; Responsive Layout · control: Cancel | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | outline 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| field-ad18c | Slider · control | desktop and mobile, dark | focus ring | none | outline 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| field-913c9 | Radio · control; Switch · control: Multi-factor authentication; Choice Card · control: Virtual MachineAccess a cluster | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | New value |
| field-26760 | Field Group · control: Push notifications | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | Fix, #1499: `disabled-focus` |
| field-4691d | Field Group · control: Manage tasks | desktop and mobile, dark | focus ring | outline 1px auto rgba(116, 116, 116, 0.5) offset 1px | outline 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| field-76f0b | rest · fieldSet; rest · group; rest · field; rest · checkbox | mobile, light and dark | font-size | 18.9px | 16px | Keep: `docs-text-size` |
| field-2bc2b | Lead preview · control: Month; Lead preview · control: Year; RTL · control: الشهر; RTL · control: السنة | mobile, light and dark | tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-53a88 | Lead preview · control: Month; RTL · control: الشهر | mobile, light | edge tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| field-35c45 | Lead preview · control: Same as shipping address; RTL · control: نفس عنوان الشحن | mobile, light and dark | target width | 39px | 304px | New value |
| field-13f23 | Lead preview · control: Same as shipping address | mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 276px 7px 12px | New value |
| field-b5677 | Select · field: #1 | mobile, light and dark | height | 88.25px | 109.25px | New value |
| field-196ea | Select · description: #1 | mobile, light and dark | height | 21px | 42px | New value |
| field-bd4ec | Select · control: Choose department | mobile, light and dark | tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-12ec2 | Select · control: Choose department | mobile, light | edge tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | New value |
| field-5e89a | Checkbox · group: #1 | mobile, light and dark | height | 361.5px | 342.25px | New value |
| field-c5eea | Checkbox · field: #1 | mobile, light and dark | height | 124.5px | 105.25px | New value |
| field-15063 | Checkbox · label: #1 | mobile, light and dark | height | 38.5px | 19.25px | Fix, #1482: `preview-width` |
| field-5f687 | Checkbox · control: Hard disks; Checkbox · control: External disks; Checkbox · control: CDs, DVDs, and iPods; Checkbox · control: Connected servers; Radio · control; Field Group · control: Push notifications (2); Field Group · control: Email notifications | mobile, light and dark | target width | 39px | 272px | New value |
| field-6e7ee | Checkbox · control: Hard disks; Checkbox · control: External disks; Checkbox · control: CDs, DVDs, and iPods; Checkbox · control: Connected servers; Field Group · control: Push notifications (2); Field Group · control: Email notifications | mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 244px 7px 12px | New value |
| field-5d2f2 | Radio · control: Monthly ($9.99/month) | mobile, light and dark | target beyond box | 8px 11px 4px 12px | 8px 244px 6px 12px | New value |
| field-ca8c0 | Radio · control: Yearly ($99.99/year) | mobile, light and dark | target beyond box | 8px 11px 4px 12px | 6px 244px 6px 12px | New value |
| field-ffd77 | Radio · control: Lifetime ($299.99) | mobile, light and dark | target beyond box | 8px 11px 7px 12px | 6px 244px 7px 12px | New value |
| field-21641 | Choice Card · control | mobile, light and dark | target width | 39px | 261px | New value |
| field-981a4 | Choice Card · control | mobile, light and dark | target height | 31px | 87px | New value |
| field-0d639 | Choice Card · control | mobile, light and dark | target beyond box | 8px 11px 7px 12px | 13px 11px 58px 234px | New value |
| field-1ed4d | RTL · control: نفس عنوان الشحن | mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 11px 7px 277px | New value |
| label-624e6 | * except RTL · label; rest · control | desktop and mobile, light and dark | font-family | Geist | Inter | Keep: `font` |
| label-df216 | rest · control | desktop, light and dark | font-size | 15px | 16px | Keep: `docs-text-size` |
| label-0e94a | focus · control | desktop and mobile, light | box-shadow | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | none | Keep: `focus-outline` |
| label-e6ad6 | focus · control | desktop and mobile, light | outline | none | 2px solid rgb(161, 161, 161) offset 2px | Keep: `focus-outline` |
| label-5a772 | every example · label | desktop and mobile, light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | Keep: `docs-tokens` |
| label-c1973 | Lead preview · control: Accept terms and conditions | desktop and mobile, light and dark | target width | 39px | 229px | New value |
| label-907cf | Lead preview · control: Accept terms and conditions | desktop and mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 201px 7px 12px | New value |
| label-bf7ab | every example · control | desktop and mobile, light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | Keep: `focus-outline` |
| label-900fa | Label in Field · control: #1 | desktop and mobile, light | border-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep: `docs-tokens` |
| label-b5880 | Label in Field · control: #1 | desktop and mobile, light | background-color | rgb(0, 0, 0) | rgb(23, 23, 23) | Keep: `docs-tokens` |
| label-77a2b | Label in Field · control: Name on Card; Label in Field · control: Card Number; Label in Field · control: CVV; Label in Field · control: Comments | desktop, light | pressed | border-color rgb(161, 161, 161); box-shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px | border-color rgb(161, 161, 161) | Keep: `focus-outline` |
| label-12885 | Label in Field · control: Month; Label in Field · control: Year | desktop, light and dark | click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-39b1d | Label in Field · control: Month | desktop, light | edge click | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-dd435 | Label in Field · control: Month | desktop, light and dark | Space | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-07221 | Label in Field · control: Month | desktop, light | Enter | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-d52e2 | Label in Field · control: Month | desktop, light | ArrowDown | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-cdb62 | Label in Field · control: Same as shipping address | desktop, light and dark | target width | 39px | 460px | New value |
| label-c2f6b | Label in Field · control: Same as shipping address | desktop, light and dark | target beyond box | 8px 11px 7px 12px | 8px 432px 7px 12px | New value |
| label-4fa5a | Label in Field · control: Submit | desktop, light | hover | background-color rgba(0, 0, 0, 0.8) | background-color rgba(22, 22, 22, 0.8) | Keep: `docs-tokens` |
| label-273b0 | RTL · label: قبول الشروط والأحكام | desktop and mobile, light and dark | font-family | Noto Sans Arabic | Inter | Keep: `font` |
| label-bc2f5 | RTL · control: قبول الشروط والأحكام | desktop and mobile, light and dark | target width | 39px | 151px | New value |
| label-8d6d9 | RTL · control: قبول الشروط والأحكام | desktop and mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 11px 7px 124px | New value |
| label-ae66c | With input · example; Disabled · example; With textarea · example | desktop and mobile, light and dark | presence | missing | shown | Keep: `extra-example` |
| label-0b0e3 | focus · control | desktop and mobile, dark | box-shadow | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | none | Keep: `focus-outline` |
| label-d8925 | focus · control | desktop and mobile, dark | outline | none | 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| label-c5a6d | * except Label in Field · control; Label in Field · control: Name on Card; Label in Field · control: Card Number; Label in Field · control: Month; Label in Field · control: Year; Label in Field · control: CVV; Label in Field · control: Same as shipping address; Label in Field · control: Comments; Label in Field · control: Submit | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | Keep: `focus-outline` |
| label-ac7ed | Label in Field · control: Name on Card; Label in Field · control: Card Number; Label in Field · control: CVV; Label in Field · control: Comments | desktop, dark | pressed | border-color rgb(115, 115, 115); box-shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | border-color rgb(115, 115, 115) | Keep: `focus-outline` |
| label-b5d2b | Label in Field · control: Cancel | desktop and mobile, dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px | outline 2px solid rgb(115, 115, 115) offset 2px | Keep: `focus-outline` |
| label-3c467 | rest · control | mobile, light and dark | font-size | 18.9px | 16px | Keep: `docs-text-size` |
| label-dbd12 | Label in Field · control: Month; Label in Field · control: Year | mobile, light and dark | tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-cdc95 | Label in Field · control: Month | mobile, light | edge tap | opens, now expanded; focus on the popup | opens, now expanded; focus on itself | Keep: `active-option` |
| label-10d7e | Label in Field · control: Same as shipping address | mobile, light and dark | target width | 39px | 272px | New value |
| label-e6706 | Label in Field · control: Same as shipping address | mobile, light and dark | target beyond box | 8px 11px 7px 12px | 8px 244px 7px 12px | New value |
