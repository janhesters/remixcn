# The family's recorded differences, measured again

[`dispositions.ts`](../../../batches/1479/dispositions.ts) wrote this page from what `bun run parity:styles` measured on shadcn's live pages and on main [`ccdd03589`](https://github.com/janhesters/remixcn/tree/ccdd03589), at 1280×800 and 390×844 in light and dark. IDs name the rows of [the recorded comparison](../../../style-differences.md). Values read shadcn → RemixCN. [The batch](../../../batches/1479/README.md) sums them up.

| Component | Fix rows that match now | Other Fix rows | Keep rows that match now | Keep rows that still differ | Not measured | Differences no row records |
| --- | --- | --- | --- | --- | --- | --- |
| [alert](#alert) | 7 | 1 | 0 | 8 | 0 | 0 |
| [aspect-ratio](#aspect-ratio) | 1 | 0 | 2 | 2 | 0 | 0 |
| [attachment](#attachment) | 2 | 0 | 9 | 41 | 0 | 10 |
| [avatar](#avatar) | 1 | 0 | 2 | 11 | 0 | 0 |
| [badge](#badge) | 0 | 2 | 0 | 10 | 0 | 0 |
| [bubble](#bubble) | 1 | 4 | 8 | 42 | 0 | 10 |
| [card](#card) | 14 | 8 | 1 | 38 | 0 | 10 |
| [carousel](#carousel) | 4 | 7 | 4 | 55 | 2 | 13 |
| [chart](#chart) | 18 | 1 | 6 | 24 | 0 | 6 |
| [code-block](#code-block) | 4 | 4 | 4 | 152 | 8 | 106 |
| [data-table](#data-table) | 14 | 7 | 0 | 38 | 1 | 8 |
| [direction](#direction) | 6 | 0 | 0 | 33 | 0 | 3 |
| [empty](#empty) | 11 | 7 | 6 | 28 | 0 | 7 |
| [item](#item) | 21 | 12 | 0 | 20 | 0 | 13 |
| [kbd](#kbd) | 5 | 0 | 3 | 8 | 0 | 0 |
| [marker](#marker) | 2 | 0 | 0 | 6 | 0 | 0 |
| [message](#message) | 1 | 0 | 0 | 45 | 0 | 10 |
| [message-scroller](#message-scroller) | 5 | 7 | 5 | 170 | 4 | 23 |
| [progress](#progress) | 0 | 2 | 2 | 4 | 0 | 0 |
| [resizable](#resizable) | 12 | 5 | 4 | 18 | 0 | 0 |
| [separator](#separator) | 0 | 4 | 0 | 14 | 0 | 0 |
| [skeleton](#skeleton) | 0 | 2 | 2 | 5 | 0 | 1 |
| [table](#table) | 1 | 0 | 0 | 12 | 0 | 5 |
| [trace](#trace) | 4 | 3 | 3 | 59 | 0 | 22 |
| [typography](#typography) | 0 | 17 | 1 | 17 | 0 | 28 |

## alert

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `alert-8eed4` | padding | Action · root: #1 | 8px 72px 8px 10px → 8px 10px | The same | **Fixed.** Both sites measure the same | [#1534](https://github.com/janhesters/remixcn/issues/1534) |
| `alert-22dfd` | gap | Action · root: #1 | 2px → 2px 0px | 2px → 2px 0px | **Fixed.** The same 2px between the lines. RemixCN's has no gap between columns, and there is one column | [#1534](https://github.com/janhesters/remixcn/issues/1534) |
| `alert-ed3df` | cursor | Action · control: Enable | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `alert-befa1` | height | Lead preview · root: #2 | 100px → 80px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `alert-e5d0b` | height | Lead preview · description: #2 | 60px → 40px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `alert-326c9` | height | Action · root: #1 | 80px → 114px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `alert-6aef7` | height | Custom Colors · root: #1 | 120px → 100px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `alert-51d86` | height | Custom Colors · title: #1 | 40px → 20px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN puts the 8px between icon and text on the text instead of the grid. The icon and the text sit at the same places. |  | `-6f538` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-a4964`, `-abf64` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-29b02`, `-c7b34` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-96da8`, `-8d279` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-f83e8` |  |  |

## aspect-ratio

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `aspect-ratio-d82a4` | height | rest · root; rest · image; 4 more | 146.25px → 173.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-2b07e`, `-af517` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-dc433` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-5a2f2` |  |  |

## attachment

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `attachment-8cb79` | cursor | * except Image · control; Image · control: Remove workspace.png; 2 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1528](https://github.com/janhesters/remixcn/issues/1528) |
| `attachment-52bc1` | target width | Trigger · control: Preview research-summary.pdf | 202px → 248px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-5bf67`, `-f3cfe`, `-34c9f`, `-2e7f8`, `-ce7a2`, `-9b50e`, `-8b099` | `-79dcb`, `-f644c`, `-f6252`, `-dfd5f`, `-e8fd9` |  |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-8ed4e`, `-5ff61` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-b9ce7` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-9e15f` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-eb409`, `-81e5d`, `-b0858`, `-13415`, `-7d431`, `-9a976`, `-9040d`, `-2b61d` |  |  |
| RemixCN's scrolling area is a stop of the Tab key, so the keyboard can scroll it. | [row](../../../prior-decisions.md#decisions) 69 |  | `-228d5` |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-b5944` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  | `-43f3b` |  |  |
| RemixCN's picture opens larger in a dialog on the page. shadcn's follows a link to another site. | [row](../../../prior-decisions.md#decisions) 87 | `-ab076`, `-b4e14`, `-ff9af`, `-38080`, `-07f85`, `-a3548`, `-bcfb7`, `-b9ade`, `-d9048` |  |  |
| RemixCN's control does what it says here. shadcn's demo leaves the action out. | [row](../../../prior-decisions.md#decisions) 86 | `-021a7`, `-8d510`, `-d1599`, `-dfa80`, `-6d528`, `-5f712`, `-801ec`, `-53420`, `-d051f`, `-7b692` |  |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-56c2c`, `-2dd78` |  |  |
| A press works on an area of the same size. Only the box around it is larger, so the area starts elsewhere in it. |  |  | `-a7363` |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-53884` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | * except Group · root | Both | 171.5px → 189px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | rest · attachment; Lead preview · attachment: #1; 3 more | Both | 163.5px → 181px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| target height | Image · control: Open workspace.png; Image · control: Open desk-reference.jpg; 1 more | Both | 161.5px → 179px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| cursor | Image · control: Open workspace.png; Image · control: Open desk-reference.jpg; 1 more | Both | pointer → default | **Kept.** The picture opens in a dialog, so its trigger is a button. shadcn's is a link, [row](../../../prior-decisions.md#decisions) 87 |
| focus ring | Image · control: Open workspace.png; Image · control: Open desk-reference.jpg; 1 more | Both, light | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 1px → outline 2px solid rgb(161, 161, 161) offset -2px | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| focus ring | Image · control: Open workspace.png; Image · control: Open desk-reference.jpg; 1 more | Both, dark | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 1px → outline 2px solid rgb(115, 115, 115) offset -2px | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| height | Trigger · attachment: #1 | 390 | 58px → 71px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Trigger · content: #1 | 390 | 35.5px → 53px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Trigger · title: research-summary.pdf | 390 | 17.5px → 35px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| target height | Trigger · control: Preview research-summary.pdf | 390 | 56px → 69px | **Kept.** A long name shows whole on a second line, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |

## avatar

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `avatar-8a0b1` | cursor | Dropdown · control: shadcn | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-9ee16`, `-d8423` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-06b05`, `-e5507` |  |  |
| A transparent border or outline that shows only in forced colors, where the fill disappears. | [row](../../../prior-decisions.md#decisions) 95 | `-8db65`, `-d0f65`, `-7ce3d` |  |  |
| RemixCN's group may wrap onto a second row, 4px below the first. In one row, as here, nothing changes. |  | `-13474` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-0f3b1` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-6e06c` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-7d5dd`, `-5c60c` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-56f67` |  |  |

## badge

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `badge-8baae` | padding | With Icon · badge: Verified; With Spinner · badge: Deleting; 1 more | 2px 8px 2px 6px → 0px 8px 0px 6px | 2px 8px 2px 6px → 0px 8px 0px 6px | **Kept.** The badge is 20px tall on both. shadcn's 2px above and below sit inside its fixed height. RemixCN's grows with long text. [Badge](../../../badge.md) | [#1535](https://github.com/janhesters/remixcn/issues/1535) |
| `badge-abef6` | padding | With Icon · badge: Bookmark; With Spinner · badge: Generating; 2 more | 2px 6px 2px 8px → 0px 6px 0px 8px | 2px 6px 2px 8px → 0px 6px 0px 8px | **Kept.** The badge is 20px tall on both. shadcn's 2px above and below sit inside its fixed height. RemixCN's grows with long text. [Badge](../../../badge.md) | [#1535](https://github.com/janhesters/remixcn/issues/1535) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN sets the 20px as a minimum height without block padding, so long text can wrap instead of being clipped. A badge on one line is as tall as shadcn's. |  | `-acd20` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-46c36`, `-3206b` |  |  |
| Both corners are larger than half the 20px height, so both paint the same pill. |  | `-bf9d5` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-ccd40`, `-8bf1d`, `-549e2` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b4cf8`, `-9c012` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-e11d3` |  |  |

## bubble

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `bubble-71ccd` | target height | Links and Buttons · control: I forgot my password | 44.75px → 40.75px | 44.75px → 40.75px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../bubble.md#nova-comparison) they match | [#1511](https://github.com/janhesters/remixcn/issues/1511) |
| `bubble-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1511](https://github.com/janhesters/remixcn/issues/1511) |
| `bubble-12be7` | target height | Links and Buttons · control: I need help with my subscription; Links and Buttons · control: Something else. Talk to a human. | 44.75px → 40.75px | 44.75px → 40.75px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../bubble.md#nova-comparison) they match | [#1511](https://github.com/janhesters/remixcn/issues/1511) |
| `bubble-793bb` | height | Alignment · root: #2; Reactions · root: #2; 7 more | 90.25px → 63.5px | 90.25px → 86.25px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../bubble.md#nova-comparison) they match | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `bubble-aba5e` | target height | Links and Buttons · control: I need help with my subscription; Links and Buttons · control: Something else. Talk to a human. | 67.5px → 40.75px | 67.5px → 63.5px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../bubble.md#nova-comparison) they match | [#1511](https://github.com/janhesters/remixcn/issues/1511) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-5a0f8`, `-a24a1`, `-8584f`, `-173e0`, `-2dcc6`, `-8c7b4`, `-5288f`, `-6c1dd`, `-f4ed3`, `-837a0`, `-4237b`, `-e3ead`, `-4c7d7`, `-aad6b`, `-bba08`, `-89b16`, `-df791`, `-d1f06`, `-c3807`, `-d5611`, `-42932`, `-b43b6`, `-49beb`, `-f0867`, `-632ef`, `-68017`, `-a1f52` | `-bf791`, `-2167d` |  |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-4fc77`, `-3bc43` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-57dca` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 |  | `-323cd`, `-043d9` |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-76f10`, `-44513`, `-0406b`, `-254d1`, `-fba29`, `-a1314`, `-c25ea` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-08e12`, `-1387e`, `-7aa9e`, `-0405d` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-d7112` |  |  |
| A press or Enter on its trigger closes an open tooltip on both sites. Only here RemixCN's was still open from the action before. |  | `-ffc00` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-234b6` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-1e201`, `-4d693` |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| outline | * · reactions | Both | none → 1px solid transparent offset 0px | **Kept.** It shows only in forced colors, where the bubble and its reactions keep an edge |
| height | Variants · root: #7; Variants · bubble: #7; 1 more | 1280 | 193.25px → 194.41px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| padding | Variants · content: #7 | Both | 0px → 1px | **Kept.** It shows only in forced colors, where the bubble and its reactions keep an edge |
| height | Lead preview · root: #1 | 390 | 165.75px → 157.75px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Lead preview · root: #2; Variants · root: #2; 16 more | 390 | 67.5px → 63.5px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Variants · root: #7; Variants · bubble: #7; 1 more | 390 | 238.75px → 239.91px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Alignment · root: #2; Reactions · root: #2; 7 more | 390 | 90.25px → 86.25px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Links and Buttons · root: #2 | 390 | 195.75px → 183.75px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| target height | Links and Buttons · control: I need help with my subscription; Links and Buttons · control: Something else. Talk to a human. | 390 | 67.5px → 63.5px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Show More / Collapsible · root: #2; Show More / Collapsible · bubble: #2; 1 more | 390 | 258.75px → 254.75px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |

## card

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `card-ee206` | height | rest · root; Lead preview · root: #1; 1 more | 357px → 367px | 357px → 359px | **Kept.** Only the 1px border above and below is left, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-b0177` | height | rest · content; Lead preview · content: #1; 1 more | 138px → 146px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `card-8303e` | height | rest · input; * except rest · input | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `card-b5617` | box-shadow | rest · input; * except rest, focus · input | none → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `card-27649` | cursor | Lead preview · control: Sign Up; Lead preview · control: Login; 10 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `card-89867` | target height | Lead preview · control: Email; Lead preview · control: Password; 4 more | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `card-07082` | height | Size · root: #1 | 260.25px → 262.25px | 260.25px → 262.25px | **Kept.** Only the 1px border above and below is left, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-11388` | height | Edge to edge · root: #1 | 335px → 337px | 335px → 337px | **Kept.** Only the 1px border above and below is left, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-f7b09` | height | Image · root: #1 | 379px → 379.88px | 379px → 379.88px | **Kept.** The border adds 2px, and the picture inside it is 2px narrower, so 1.12px shorter, [row](../../../prior-decisions.md#decisions) 10 | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-47c52` | gap | Image · footer: View Event | 0px → 8px | The same | **Fixed.** Both sites measure the same | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-92fe0` | height | rest · root; Lead preview · root: #1; 1 more | 399px → 367px | 399px → 401px | **Kept.** Only the 1px border above and below is left, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-188bd` | height | rest · header; Lead preview · header: #1; 1 more | 108px → 66px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-00d66` | height | rest · title; * except rest, Size, Edge to edge · title | 44px → 22px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-c7f01` | height | rest · description; Lead preview · description: #1; 1 more | 60px → 40px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-a7272` | target width | Lead preview · control: Email; Lead preview · control: Password; 11 more | 228px → 274px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-0c128` | height | Size · root: #1 | 340.25px → 302.25px | 340.25px → 342.25px | **Kept.** Only the 1px border above and below is left, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-ce723` | height | Size · content: #1 | 152px → 112px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-6ed6d` | target width | Size · control | 236px → 282px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-5212a` | height | Edge to edge · root: #1 | 355px → 357px | 355px → 357px | **Kept.** Only the 1px border above and below is left, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-e6a7b` | height | Image · root: #1 | 371.25px → 357.13px | 371.25px → 372.13px | **Kept.** The border adds 2px, and the picture inside it is 2px narrower, so 1.12px shorter, [row](../../../prior-decisions.md#decisions) 10 | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `card-e34f8` | height | Image · header: #1 | 128px → 86px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `card-3b0a2` | height | Image · description: #1 | 80px → 60px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-845de`, `-6cb5f` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-4d16f`, `-aba8a`, `-787b8`, `-95032`, `-e87c7`, `-dde7d` |  |  |
| RemixCN's card clips its content to its corners, so the footer needs no corner of its own and paints the same. |  | `-86845` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-8d4c4`, `-e0cd0` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-d10fc`, `-cf606`, `-e03bd`, `-4d193` |  |  |
| RemixCN draws focus as an outline, so shadcn's focus shadow is absent. The 1px shadow left is the control's own at rest, a Nova migration difference with a row of its own. | [row](../../../prior-decisions.md#decisions) 5 | `-ae604`, `-15f1a` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-a7174`, `-f08ff`, `-2bc79`, `-c190d`, `-246ba`, `-8e582`, `-043ef`, `-83de9`, `-f11f9`, `-b4d7e`, `-a7922`, `-53f13`, `-53a7d` |  |  |
| RemixCN's button submits its form, and the browser brings the focus to the first field that still needs a value. shadcn's button does nothing. |  | `-3846b`, `-e3cda`, `-f0312`, `-56f04` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-44585` |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-90123`, `-88ea5`, `-9fd76` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-7230a` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | rest · root; Lead preview · root: #1; 1 more | 1280 | 357px → 359px | **Kept.** Card's 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 |
| padding | * · input | Both | 4px 10px → 0px 10px | **Kept.** Input's own. The field is 32px tall on both, and its text starts at the same place. [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| box-shadow | focus · input | Both, light | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| padding | Size · button | Both | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| focus ring | Spacing · control: 16px; Spacing · control: 20px; 2 more | Both, light | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| box-shadow | focus · input | Both, dark | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| focus ring | Spacing · control: 16px; Spacing · control: 20px; 2 more | Both, dark | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| height | rest · root; Lead preview · root: #1; 1 more | 390 | 399px → 401px | **Kept.** Card's 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 |
| height | Size · root: #1 | 390 | 340.25px → 342.25px | **Kept.** Card's 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 |
| height | Image · root: #1 | 390 | 371.25px → 372.13px | **Kept.** Card's 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 |

## carousel

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `carousel-04b90` | cursor | Lead preview · control: Next slide; Sizes · control: Next slide; 5 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `carousel-ea5e9` | height | Orientation · carousel: #1 | 266px → 270px | The same | **Fixed.** Both sites measure the same | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-6a63e` | height | Orientation · item | 135px → 133px | 135px → 131px | **Fixed.** One slide starts 135px after the last on both: RemixCN's 131px and a gap, against padding inside 135px. [Carousel](../../../carousel.md) | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-87ed8` | height | Orientation · card | 116px → 125px | 116px → 118px | **Kept.** The slide's Card has a 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-799c9` | pressed | Orientation · control: Next slide | translate -50% 1px → translate 0px 1px | translate -50% 1px → translate 0px 1px | **Fixed.** Pressed, Vertical's button moves 1px down and stays where it is across, on both. shadcn's rule names the -50% that centers it, RemixCN's doesn't need one | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-7df83` | height | Plugins · carousel: #1 | 352px → 392px | The same | **Fixed.** Both sites measure the same | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-180bb` | height | RTL · carousel: #1 | not there → 352px | not there → 352px | **Fixed.** The capture finds no such part on shadcn's page. [Measured by hand](../../../carousel.md): 352px at 1280 and 224px at 390, on both | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-b2df1` | height | Sizes · carousel: #1; Sizes · item | 124px → 126px | 124px → 126px | **Kept.** The slide's Card has a 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `carousel-e53a4` | height | Sizes · card | 116px → 118px | 116px → 118px | **Kept.** The slide's Card has a 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `carousel-a8336` | height | Plugins · carousel: #1 | 192px → 232px | The same | **Fixed.** Both sites measure the same | [#1512](https://github.com/janhesters/remixcn/issues/1512) |
| `carousel-c81f7` | height | RTL · carousel: #1 | not there → 224px | not there → 224px | **Fixed.** The capture finds no such part on shadcn's page. [Measured by hand](../../../carousel.md): 352px at 1280 and 224px at 390, on both | [#1512](https://github.com/janhesters/remixcn/issues/1512) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-f020a`, `-72c6a` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-f3951`, `-21b9f` |  |  |
| shadcn spaces its slides with padding inside a negative margin, RemixCN with a flex gap of the same 16px. The slides have the same width. |  | `-829ab`, `-80879`, `-74a99`, `-2992a` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-5dd2d`, `-fd902`, `-8290c`, `-caf01`, `-c73af`, `-7592a` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-a57a0` |  |  |
| At the first or last slide shadcn disables the button, so it takes no focus. RemixCN's stays focusable and says it's disabled, so focus isn't lost at an edge. | [row](../../../prior-decisions.md#decisions) 105 | `-5a18d`, `-04247`, `-f6b72`, `-f4360`, `-94913`, `-0e79e`, `-bc83e`, `-1df37` |  | `-956ee` |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-97812`, `-f9494`, `-9f4ae`, `-a1f3c`, `-cc7f0`, `-fa875` |  |  |
| RemixCN's slides are a native scroll area that takes focus, so the arrow keys scroll it. | [row](../../../prior-decisions.md#decisions) 105 | `-e3010`, `-4e114` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-39c8a` |  |  |
| shadcn's disabled control lets the pointer through, and RemixCN's takes it. A press does nothing on either, and the cursor and the look are the same. | [row](../../../prior-decisions.md#decisions) 15 | `-6eb8b`, `-e9bb1`, `-ad6cd`, `-e314f`, `-15c9a`, `-4248d`, `-c5179`, `-fc81b`, `-ad926` |  | `-fbcf2` |
| The capture asks for reduced motion, so RemixCN's slides wait at the first one, where Previous has nothing to do. shadcn's still move on by themselves, so its Previous button works. |  | `-e8e22`, `-a4248`, `-9b00b`, `-6c079`, `-ebb2b`, `-446e3`, `-a94e5` |  |  |
| RemixCN keeps the focus where the keyboard can go on from. On shadcn's page it falls to the page. | [row](../../../prior-decisions.md#decisions) 85 | `-e9eeb`, `-d6501`, `-dd71e`, `-a09b0` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-84577`, `-9cfd1` |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-5d077` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-1a952` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-5b856`, `-9cd1f`, `-5ca90` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | Orientation · item | Both | 135px → 131px | **Kept.** The slides are 135px apart on both, and the Card has a 1px border, [row](../../../prior-decisions.md#decisions) 10 |
| height | Orientation · card | Both | 116px → 118px | **Kept.** The slides are 135px apart on both, and the Card has a 1px border, [row](../../../prior-decisions.md#decisions) 10 |
| target height | Orientation · control: Previous slide | Both | not there → 28px | **Nothing differs.** Both buttons are 28px and answer from edge to edge. The capture can't press shadcn's Previous, which is off, and reads its Next 2px too tall |
| target beyond box | Orientation · control: Previous slide | Both | not there → 0px 0px 0px 0px | **Nothing differs.** Both buttons are 28px and answer from edge to edge. The capture can't press shadcn's Previous, which is off, and reads its Next 2px too tall |
| presence | Plugins · control: Start slide rotation | 1280, dark | missing → shown | **Kept.** Autoplay can be stopped and started, [row](../../../prior-decisions.md#decisions) 105 |
| target height | Orientation · control: Next slide | 390 | 30px → 28px | **Nothing differs.** Both buttons are 28px and answer from edge to edge. The capture can't press shadcn's Previous, which is off, and reads its Next 2px too tall |
| target beyond box | Orientation · control: Next slide | 390 | 2px 0px 0px 0px → 0px 0px 0px 0px | **Nothing differs.** Both buttons are 28px and answer from edge to edge. The capture can't press shadcn's Previous, which is off, and reads its Next 2px too tall |
| target | Plugins · control: Previous slide | 390 | out of reach → not there | **Kept.** With reduced motion RemixCN's slides wait at the first one, and Previous stays focusable while it's off, [row](../../../prior-decisions.md#decisions) 105. shadcn's move on by themselves |
| focus ring | Plugins · control: Previous slide | 390, light | takes no focus → outline 2px solid rgb(10, 10, 10) offset 2px; border rgb(161, 161, 161) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| target width | Plugins · control: Previous slide | 390 | not there → 28px | **Kept.** With reduced motion RemixCN's slides wait at the first one, and Previous stays focusable while it's off, [row](../../../prior-decisions.md#decisions) 105. shadcn's move on by themselves |
| target height | Plugins · control: Previous slide | 390 | not there → 28px | **Kept.** With reduced motion RemixCN's slides wait at the first one, and Previous stays focusable while it's off, [row](../../../prior-decisions.md#decisions) 105. shadcn's move on by themselves |
| target beyond box | Plugins · control: Previous slide | 390 | not there → 0px 0px 0px 0px | **Kept.** With reduced motion RemixCN's slides wait at the first one, and Previous stays focusable while it's off, [row](../../../prior-decisions.md#decisions) 105. shadcn's move on by themselves |
| focus ring | Plugins · control: Previous slide | 390, dark | takes no focus → outline 2px solid rgb(250, 250, 250) offset 2px | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |

## chart

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `chart-47345` | height | rest · card; Lead preview · card: #1 | 437px → 431px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-e8e17` | gap | rest · card; Lead preview · card: #1 | 24px → 16px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-e34ac` | gap | rest · header; Lead preview · header: #1 | 8px → 4px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-c626a` | border-radius | rest · header; Lead preview · header: #1 | 0px → 14px 14px 0px 0px | 0px → 14px 14px 0px 0px | **Kept.** The header paints nothing at its corners, so nothing shows. [Chart](../../../chart.md) | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-ae570` | height | rest · title; Lead preview · title: Bar Chart - Interactive | 15px → 22px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-ad984` | font-size | rest · title; Lead preview · card: #1; 2 more | 15px → 16px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-6fc38` | height | rest · description; Lead preview · description: #1 | 20px → 40px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-4d1dd` | box-shadow | tooltip · tooltip | rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px → rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-27e3a` | presence | Lead preview · tick: #8 | shown → missing | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-21dda` | font-weight | Lead preview · card: #1; Lead preview · header: #1; 1 more | 600 → 500 | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-b41d6` | line-height | Lead preview · card: #1; Lead preview · header: #1; 1 more | 15px → 22px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-10559` | cursor | Lead preview · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `chart-dd817` | height | * except rest, Lead preview · root | 286.31px → 331.88px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-5c1f4` | height | rest · card; Lead preview · card: #1 | 440.91px → 454px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-80f90` | height | rest · header; Lead preview · header: #1 | 150.91px → 170px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-5898c` | height | rest · title; Lead preview · title: Bar Chart - Interactive | 18.91px → 22px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-b2e8d` | font-size | rest · title; Lead preview · card: #1; 2 more | 18.9px → 16px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-03959` | presence | Lead preview · tick: #5 | shown → missing | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| `chart-9086f` | line-height | Lead preview · card: #1; Lead preview · header: #1; 1 more | 18.9px → 22px | The same | **Fixed.** Both sites measure the same | [#1516](https://github.com/janhesters/remixcn/issues/1516) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-c6e4c`, `-a1af4`, `-47189` |  |  |
| shadcn's rule for muted tick labels doesn't reach the text its chart draws, so they keep the chart library's own gray in both modes. RemixCN's have the muted color that rule asks for. |  | `-e2907`, `-f41d5`, `-76cb8`, `-d37d9` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-0318d`, `-8e94a`, `-bab8a` |  |  |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-4d643`, `-946c0` |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 |  | `-a8f07`, `-e1054`, `-e1810`, `-871d3` |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-e84d8`, `-98d21`, `-ebb19`, `-4a9a9` |  |  |
| RemixCN's control does what it says here. shadcn's demo leaves the action out. | [row](../../../prior-decisions.md#decisions) 86 | `-d82c0`, `-46176` |  |  |
| On one of the two sites this part holds no words itself, since another element inside it or beside it does, so it has no text style to compare. |  | `-3d61f`, `-56be8`, `-e56c9`, `-c68be`, `-c974e`, `-466f1` |  |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-ac81b` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-408f1` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| fill | Lead preview · tick: #8 | 1280, light | rgb(102, 102, 102) → rgb(115, 115, 115) | **Kept.** The label's color is the theme's quieter text, and its font Inter, [rows](../../../prior-decisions.md#decisions) 8, 9. Other labels were read before |
| font-family | Lead preview · tick: #8 | 1280 | Geist → Inter | **Kept.** The label's color is the theme's quieter text, and its font Inter, [rows](../../../prior-decisions.md#decisions) 8, 9. Other labels were read before |
| fill | Lead preview · tick: #8 | 1280, dark | rgb(102, 102, 102) → rgb(161, 161, 161) | **Kept.** The label's color is the theme's quieter text, and its font Inter, [rows](../../../prior-decisions.md#decisions) 8, 9. Other labels were read before |
| fill | Lead preview · tick: #5 | 390, light | rgb(102, 102, 102) → rgb(115, 115, 115) | **Kept.** The label's color is the theme's quieter text, and its font Inter, [rows](../../../prior-decisions.md#decisions) 8, 9. Other labels were read before |
| font-family | Lead preview · tick: #5 | 390 | Geist → Inter | **Kept.** The label's color is the theme's quieter text, and its font Inter, [rows](../../../prior-decisions.md#decisions) 8, 9. Other labels were read before |
| fill | Lead preview · tick: #5 | 390, dark | rgb(102, 102, 102) → rgb(161, 161, 161) | **Kept.** The label's color is the theme's quieter text, and its font Inter, [rows](../../../prior-decisions.md#decisions) 8, 9. Other labels were read before |

## code-block

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `code-block-7e36e` | presence | Wrap · root: #2; Wrap · content: #2; 4 more | shown → missing | shown → missing | **Fixed.** Wrap shows both blocks, and Diff and RTL their copy button and icon. The capture still misses the parts whose names or language differ. [Code Block](../../../code-block.md#what-changed) | [#1537](https://github.com/janhesters/remixcn/issues/1537) |
| `code-block-bc2a9` | cursor | * except Diff, Trace, RTL · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `code-block-bf220` | focus order | Wrap · example | a region, a region, maybe more → a region | The same | **Fixed.** Both sites measure the same | [#1537](https://github.com/janhesters/remixcn/issues/1537) |
| `code-block-b810f` | focus order | Diff · example | 1, a region → a region | The same | **Fixed.** Both sites measure the same | [#1537](https://github.com/janhesters/remixcn/issues/1537) |
| `code-block-ce723` | height | Size · content: #1 | 183.25px → 115px | 183.25px → 111px | **Kept.** RemixCN's code has other lines, and shadcn's page draws its Rhea style with more room, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) with the same words they match | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `code-block-400d7` | height | Size · content: #2 | 115.5px → 96px | 115.5px → 94px | **Kept.** RemixCN's code has other lines, and shadcn's page draws its Rhea style with more room, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) with the same words they match | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `code-block-29eaa` | height | Terminal Output · content: #1 | 319.75px → 297px | 319.75px → 384px | **Kept.** RemixCN's code has other lines, and shadcn's page draws its Rhea style with more room, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) with the same words they match | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `code-block-7cd11` | height | Terminal Output · line: #7 | 45.5px → 22.75px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-e8354`, `-98a3e`, `-aa111`, `-d0c3f`, `-cdc80`, `-e2ea1`, `-39ce0`, `-4bc2a`, `-96b26`, `-81ab2`, `-99746`, `-6c800`, `-73a2f`, `-080b3`, `-a5873`, `-b8022`, `-3c801`, `-108d8`, `-1a6d9`, `-69047`, `-608a0`, `-61124`, `-d3d90`, `-0d4d6`, `-e9606`, `-fccfb`, `-c9fff`, `-7ecbd`, `-848b9`, `-b34f1`, `-e5a13`, `-b9800`, `-51ec8`, `-cc375`, `-2be8e`, `-fc408`, `-e2c7b`, `-2e618`, `-07082`, `-8edae`, `-728b1`, `-be8c4`, `-c308b`, `-6469b`, `-ff6b5`, `-f8b7e`, `-a1f02`, `-6fce0`, `-9636d`, `-229b3`, `-dddbf`, `-9f4c8`, `-4672c`, `-059fb`, `-770eb`, `-4f5d9`, `-ad569`, `-c6281`, `-1f613`, `-5f7b9`, `-9e08a`, `-6a68e`, `-97555`, `-2bdee`, `-c8262`, `-57713`, `-b0cc8`, `-f162c`, `-ecf51`, `-62ac8`, `-a06fa`, `-0fa99`, `-6fa99`, `-8a786`, `-bf973`, `-abf45`, `-9e047`, `-13b61`, `-12165`, `-a9f00`, `-787cc`, `-55f95`, `-1bdf5`, `-3bbf9`, `-45efd`, `-74fb3`, `-aa94c`, `-a73b0`, `-bfe29`, `-41956`, `-8a528`, `-8cb1b`, `-b5458`, `-73ef4`, `-cdf0c`, `-eac2d`, `-28329`, `-0c128`, `-b6496`, `-238de`, `-edf5a`, `-38590`, `-766c2` | `-d45e1`, `-ccba9`, `-912b4`, `-9209f` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-bb1fb`, `-3d596` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-1f286`, `-a294a`, `-92aa8`, `-91655`, `-e3028`, `-534f8` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-c94a3` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-69529`, `-e352d`, `-0abfd`, `-e41b7`, `-a3c2c`, `-2f9de`, `-088bd`, `-96188`, `-63644`, `-2cacb`, `-1fb29`, `-84c87`, `-7af5a` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-d6b85`, `-d3ce4`, `-f378b`, `-1cfd9`, `-25c33`, `-21a41`, `-a80bd` |  |  |
| On one of the two sites this part holds no words itself, since another element inside it or beside it does, so it has no text style to compare. |  | `-69554`, `-114a1`, `-aba35`, `-b8504`, `-68570`, `-c7f3d` |  | `-f62c7`, `-ddbb8`, `-a8db6`, `-242bd`, `-7f198`, `-98ea0`, `-a73bd`, `-25c14` |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-5a294`, `-c3d84`, `-180ae`, `-8b3d9`, `-ff185`, `-01272`, `-1c214`, `-18e18` |  |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-b236d`, `-0eab0` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-a5153` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  | `-12420` |  |  |
| RemixCN keeps the focus where the keyboard can go on from. On shadcn's page it falls to the page. | [row](../../../prior-decisions.md#decisions) 85 | `-beeb4`, `-f59bd` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | rest · root; Lead preview · root: #1 | 1280 | 355.75px → 372.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | rest · header; Lead preview · header: app/api/chat/route.ts | 1280 | 36px → 32px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | * except Size, RTL · header; Size · header: Terminal | Both | 16px 16px 0px → 12px 12px 0px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | rest · content; Lead preview · content: #1 | Both | 319.75px → 338.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | * except Basic, Floating Actions, Line Numbers, Wrap, Highlighted Lines, Show More, Max Height, Size, Trace, RTL · content; Size · content: #1 | Both | 8px 16px 16px → 8px 12px 12px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| padding | rest · line; Lead preview · line: #1; 77 more | Both | 0px 16px → 0px 12px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | * except Size, RTL · icon; Size · icon: #1 | Both | 16px → 14px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Basic · root: #1 | Both | 259.5px → 208px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Basic · content: #1 | Both | 259.5px → 206px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | Basic · content: #1; Floating Actions · content: #1; 3 more | Both | 16px → 12px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | Header · root: #1 | Both | 151px → 190.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | * except rest, Lead preview, Size, RTL · header; Size · header: Terminal | Both | 36px → 32px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Header · content: #1 | Both | 115px → 156.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Actions · root: #1 | 1280 | 287.5px → 258.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Actions · content: #1 | 1280 | 251.5px → 224.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Floating Actions · root: #1 | Both | 191.25px → 48.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Floating Actions · content: #1 | Both | 191.25px → 46.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Line Numbers · root: #1 | Both | 214px → 344.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Line Numbers · content: #1 | Both | 214px → 342.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Start Line · root: #1 | Both | 310.25px → 236px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Start Line · content: #1 | Both | 274.25px → 202px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Wrap · root: #1 | Both | 54.75px → 117px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Wrap · root: #2 | 1280 | 145.75px → 139.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| border-radius | Wrap · root: #2 | Both | 18px → 10px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| border-width | Wrap · root: #2 | Both | 0px → 1px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| border-style | Wrap · root: #2 | Both | none → solid | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| border-color | Wrap · root: #2 | Both, light | none → rgb(229, 229, 229) | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| background-color | Wrap · root: #2 | Both, light | rgb(245, 245, 245) → transparent | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| box-shadow | Wrap · root: #2 | Both, light | rgba(0, 0, 0, 0.05) 0px 0px 0px 1px → none | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| font-family | Wrap · root: #2; Wrap · content: #2 | Both | Geist Mono → ui-monospace | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| color | Wrap · root: #2; Wrap · content: #2; 1 more | Both, light | rgb(0, 0, 0) → rgb(10, 10, 10) | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | Wrap · content: #1 | Both | 54.75px → 115px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Wrap · content: #2 | 1280 | 145.75px → 137.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Highlighted Lines · root: #1 | Both | 236.75px → 344.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Highlighted Lines · content: #1 | Both | 236.75px → 342.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Diff · root: #1 | Both | 196.5px → 167.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Diff · content: #1 | Both | 160.5px → 133.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | Diff · copy: #1 | Both | 0px → 4px 0px | **Kept.** Diff's copy button shows now. It's Nova's icon button, against Rhea's, [rows](../../../prior-decisions.md#decisions) 14, 38 |
| border-radius | Diff · copy: #1 | Both | 18px → 8px | **Kept.** Diff's copy button shows now. It's Nova's icon button, against Rhea's, [rows](../../../prior-decisions.md#decisions) 14, 38 |
| focus ring | Diff · control: Copy | Both, light | shadow rgba(162, 162, 162, 0.3) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| hover | Diff · control: Copy | 1280, light | background-color rgba(0, 0, 0, 0.05); color rgb(0, 0, 0) → background-color rgb(245, 245, 245); color rgb(10, 10, 10) | **Kept.** Diff's copy button shows now. It's Nova's icon button, against Rhea's, [rows](../../../prior-decisions.md#decisions) 14, 38 |
| height | Height · root: #1 | Both | 228px → 226px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Show More · root: #1; Max Height · root: #1 | Both | 332px → 326px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | Show More · content: #1; Max Height · content: #1 | Both | 8px 16px → 8px 12px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | Size · root: #1 | 1280 | 151px → 145px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · root: #2 | 1280 | 124px → 122px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · header: Terminal (2) | Both | 28px → 26px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | Size · header: Terminal (2) | Both | 12px 12px 0px → 10px 10px 0px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | Size · content: #1 | 1280 | 115px → 111px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · content: #2 | 1280 | 96px → 94px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | Size · content: #2 | Both | 6px 12px 12px → 6px 10px 10px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | Destructive · root: #1 | 1280 | 196.5px → 167.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Destructive · content: #1 | 1280 | 160.5px → 133.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Trace · root: #1 | Both | 63px → 61px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Trace · root: #2 | 1280 | 102px → 119.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Trace · content: #1 | Both | 63px → 59px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| padding | Trace · content | Both | 12px → 10px | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| height | Trace · content: #2 | 1280 | 102px → 117.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Tabs · root: #1 | Both | 242px → 372.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Tabs · content: #1 | Both | 206px → 338.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| target height | Tabs · control: route.ts; Tabs · control: chat.tsx; 1 more | Both | 25px → 33px | **Kept.** A press works on at least the same area, so it is as easy to hit |
| target beyond box | Tabs · control: route.ts; Tabs · control: chat.tsx; 1 more | Both | 0px 0px 0px 0px → 4px 0px 4px 0px | **Kept.** A press works on at least the same area, so it is as easy to hit |
| height | Message · root: #1 | Both | 333px → 145px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Message · content: #1 | Both | 297px → 111px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Typeset · root: #1 | Both | 242px → 145px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Typeset · content: #1 | Both | 206px → 111px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | RTL · root: #1 | Both | not there → 372.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | RTL · content: #1 | Both | 65.5px → 338.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Syntax Highlighting · root: #1 | Both | 196.5px → 236px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Syntax Highlighting · content: #1 | Both | 160.5px → 202px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Languages · root: #1 | Both | 173.75px → 167.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Languages · root: #2 | Both | 105.5px → 99.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Languages · root: #3 | Both | 82.75px → 76.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Languages · content: #1 | Both | 137.75px → 133.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Languages · content: #2 | Both | 69.5px → 65.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Languages · content: #3 | Both | 46.75px → 42.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Terminal Output · root: #1 | 1280 | 242px → 236px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Terminal Output · content: #1 | 1280 | 206px → 202px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Markdown · root: #1 | Both | 287.5px → 236px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Markdown · content: #1 | Both | 251.5px → 202px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| border-color | Wrap · root: #2 | Both, dark | none → rgba(255, 255, 255, 0.15) | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| background-color | Wrap · root: #2 | Both, dark | rgb(38, 38, 38) → rgba(255, 255, 255, 0.04) | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| box-shadow | Wrap · root: #2 | Both, dark | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px → none | **Kept.** shadcn's page draws its Rhea style, [row](../../../prior-decisions.md#decisions) 38. [Beside Nova](../../../code-block.md#nova-comparison) they match |
| focus ring | Diff · control: Copy | Both, dark | shadow rgba(116, 116, 116, 0.3) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| hover | Diff · control: Copy | 1280, dark | background-color rgba(245, 245, 245, 0.1); color rgb(250, 250, 250) → background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) | **Kept.** Diff's copy button shows now. It's Nova's icon button, against Rhea's, [rows](../../../prior-decisions.md#decisions) 14, 38 |
| height | rest · root; Lead preview · root: #1 | 390 | 355.75px → 392.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | rest · header; Lead preview · header: app/api/chat/route.ts | 390 | 36px → 52px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | rest · title; Lead preview · title: app/api/chat/route.ts | 390 | 20px → 40px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| target height | Lead preview · control | 390 | 22px → 24px | **Kept.** A press works on at least the same area, so it is as easy to hit |
| target beyond box | Lead preview · control | 390 | 0px 0px -2px 0px → 0px 0px 0px 0px | **Kept.** A press works on at least the same area, so it is as easy to hit |
| height | Actions · root: #1 | 390 | 424px → 372.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Actions · content: #1 | 390 | 388px → 338.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Wrap · root: #2 | 390 | 236.75px → 230.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Wrap · content: #2 | 390 | 236.75px → 228.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · root: #1 | 390 | 219.25px → 145px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · root: #2 | 390 | 143.5px → 122px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · content: #1 | 390 | 183.25px → 111px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Size · content: #2 | 390 | 115.5px → 94px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Destructive · root: #1 | 390 | 264.75px → 258.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Destructive · content: #1 | 390 | 228.75px → 224.75px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Trace · root: #2 | 390 | 160.5px → 158.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Trace · content: #2 | 390 | 160.5px → 156.5px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Terminal Output · root: #1 | 390 | 355.75px → 418px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Terminal Output · content: #1 | 390 | 319.75px → 384px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| height | Terminal Output · line: #1; Terminal Output · line: #2; 1 more | 390 | 45.5px → 68.25px | **Kept.** Rhea's room around the code, [row](../../../prior-decisions.md#decisions) 38, and other words in the block: RemixCN's examples show Remix code, [row](../../../prior-decisions.md#decisions) 21. [With the same words](../../../code-block.md#nova-comparison) it's as tall as Nova's |
| tap | Trace · control: Failed to run pnpm dev | 390, dark | nothing; focus on $ node --version v24.18.0 → now collapsed; focus on itself | **Nothing differs.** The two pages name the row's commands differently, so the capture pressed other rows. A press opens and closes a row on both |

## data-table

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `data-table-8303e` | height | rest · input; * except rest · input | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-90f57` | box-shadow | rest · input; Lead preview · input: #1; 1 more | none → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-fa4b9` | height | rest · cell; Lead preview · cell: #1; 6 more | 41px → 40.5px | 41px → 40.5px | **Kept.** The rows are 41px apart on both. The browser gives the half pixel of the shared line to another row | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-551db` | border-radius | rest · checkbox; * except rest · checkbox | 4px → 8px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-b7673` | height | rest · trigger; Lead preview · trigger: Columns; 3 more | 32px → 28px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-d5b67` | padding | rest · trigger; Lead preview · trigger: Columns; 1 more | 0px 10px → 2px 6px 2px 10px | 0px 10px → 4px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-7ebf0` | gap | rest · trigger; Lead preview · trigger: Columns; 3 more | 6px → 4px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-fa035` | font-size | rest · trigger; Lead preview · head: Email; 7 more | 14px → 12.8px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-bec7c` | border-radius | rest · trigger; Lead preview · trigger: Columns; 3 more | 10px → 8px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-2d1f8` | line-height | Lead preview · head: Email; Lead preview · head: Amount; 6 more | 20px → 18.2857px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-2a134` | presence | Lead preview · control: Filter emails...; Lead preview · control: Select all; 22 more | shown → missing | shown → missing | **Fixed, then kept.** The footer, the filter and the checkboxes are there. What's left are parts under another name: the named scroll area, [row](../../../prior-decisions.md#decisions) 69, the sort button on Amount and the menus named after their row, [rows](../../../prior-decisions.md#decisions) 19, 51 | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-19c6e` | padding | Lead preview · cell: #2; Lead preview · cell: #4 | 8px 0px 8px 8px → 8px | 8px 0px 8px 8px → 8px | **Nothing differs.** The capture pairs cells by place. A checkbox cell and a text cell have the same padding as their own counterpart | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-44b30` | height | Lead preview · cell: #5; RTL · cell: #5 | 40.5px → 41px | 40.5px → 41px | **Kept.** The rows are 41px apart on both. The browser gives the half pixel of the shared line to another row | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-13831` | target width | Lead preview · control: Columns | 104px → 90px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-92907` | target height | Lead preview · control: Columns; Lead preview · control: Email; 2 more | 32px → 28px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-89a41` | cursor | Lead preview · control: Columns; Lead preview · control: Email; 2 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `data-table-19608` | target width | Lead preview · control: Email | 81px → 68px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-673c1` | padding | RTL · cell: #2; RTL · cell: #4 | 8px 8px 8px 0px → 8px | 8px 8px 8px 0px → 8px | **Nothing differs.** The capture pairs cells by place. A checkbox cell and a text cell have the same padding as their own counterpart | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-abe95` | padding | RTL · trigger: الأعمدة; RTL · trigger: البريد الإلكتروني | 0px 10px → 2px 10px 2px 6px | 0px 10px → 4px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-f143c` | target width | RTL · control: الأعمدة | 86px → 68px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |
| `data-table-3a92f` | target width | RTL · control: البريد الإلكتروني | 135px → 112px | The same | **Fixed.** Both sites measure the same | [#1514](https://github.com/janhesters/remixcn/issues/1514) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-5b86a`, `-fd7bb` |  |  |
| RemixCN draws focus as an outline, so shadcn's focus shadow is absent. The 1px shadow left is the control's own at rest, a Nova migration difference with a row of its own. | [row](../../../prior-decisions.md#decisions) 5 | `-ae604`, `-15f1a` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-e9d2f`, `-b86a9`, `-3bc8d`, `-07595`, `-d423b`, `-8a5d0`, `-ce4fe` |  |  |
| The hairline is a border here and takes 1px on each side, so the box is 2px taller. shadcn's is a shadow around the box, so both paint equally tall. | [row](../../../prior-decisions.md#decisions) 10 | `-317da` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-1db06` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a` |  |  |
| RemixCN's scrolling area is a stop of the Tab key, so the keyboard can scroll it. | [row](../../../prior-decisions.md#decisions) 69 | `-ae4ec` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-dbc6f` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-3aeaf`, `-413d3`, `-1c261` |  |  |
| shadcn's disabled control lets the pointer through, and RemixCN's takes it. A press does nothing on either, and the cursor and the look are the same. | [row](../../../prior-decisions.md#decisions) 15 | `-517d2`, `-23512`, `-b17ce`, `-974f7`, `-0d7f8`, `-89ed6`, `-d04cc`, `-cd51d`, `-09b91`, `-40b30` |  | `-fbcf2` |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-20fd6` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-d39a3` |  |  |
| RemixCN's control does what it says here. shadcn's demo leaves the action out. | [row](../../../prior-decisions.md#decisions) 86 | `-e57dc`, `-33976` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| padding | * · input | Both | 4px 10px → 0px 10px | **Kept.** Input's own. The field is 32px tall on both, and its text starts at the same place. [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| padding | rest · trigger; Lead preview · trigger: Columns; 3 more | Both | 0px 10px → 4px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| box-shadow | focus · input | Both, light | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| target width | Lead preview · control: Previous | Both | not there → 76px | **Nothing differs.** The capture finds no area to press on shadcn's page, where both buttons are off. They're 28px tall on both, [row](../../../prior-decisions.md#decisions) 51 |
| target height | Lead preview · control: Previous; Lead preview · control: Next; 2 more | Both | not there → 28px | **Nothing differs.** The capture finds no area to press on shadcn's page, where both buttons are off. They're 28px tall on both, [row](../../../prior-decisions.md#decisions) 51 |
| target width | Lead preview · control: Next; RTL · control: السابق | Both | not there → 51px | **Nothing differs.** The capture finds no area to press on shadcn's page, where both buttons are off. They're 28px tall on both, [row](../../../prior-decisions.md#decisions) 51 |
| target width | RTL · control: التالي | Both | not there → 48px | **Nothing differs.** The capture finds no area to press on shadcn's page, where both buttons are off. They're 28px tall on both, [row](../../../prior-decisions.md#decisions) 51 |
| box-shadow | focus · input | Both, dark | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |

## direction

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `direction-bd6dd` | height | rest · input; Lead preview · input | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `direction-a3b45` | box-shadow | rest · input; Lead preview · input | none → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `direction-994f1` | cursor | Lead preview · control: إنشاء حساب; Lead preview · control: تسجيل الدخول; 1 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `direction-ee18d` | target height | Lead preview · control: البريد الإلكتروني; Lead preview · control: كلمة المرور | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `direction-7618c` | height | rest · title; Lead preview · title: تسجيل الدخول إلى حسابك | 44px → 22px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `direction-beda2` | target width | Lead preview · control: البريد الإلكتروني; Lead preview · control: كلمة المرور; 2 more | 228px → 274px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-0070a`, `-4c8e3` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-a8f07`, `-e1054`, `-e1810`, `-327fb`, `-871d3`, `-cd892` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-827fe` |  |  |
| RemixCN's card clips its content to its corners, so the footer needs no corner of its own and paints the same. |  | `-73c3d` |  |  |
| RemixCN draws focus as an outline, so shadcn's focus shadow is absent. The 1px shadow left is the control's own at rest, a Nova migration difference with a row of its own. | [row](../../../prior-decisions.md#decisions) 5 | `-ae604`, `-15f1a` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-a7174`, `-f08ff`, `-0d443`, `-7d8d6`, `-116cf`, `-043ef`, `-83de9`, `-c2865`, `-31488`, `-8abc7`, `-e2c89` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-85c20`, `-eb486`, `-1b8b9`, `-20a32` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-13059`, `-cb96a`, `-37c24` |  |  |
| RemixCN's button submits its form, and the browser brings the focus to the first field that still needs a value. shadcn's button does nothing. |  | `-ef3ec`, `-8d8ea` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-c1501` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| padding | * · input | Both | 4px 10px → 0px 10px | **Kept.** Input's own. The field is 32px tall on both, and its text starts at the same place. [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| box-shadow | focus · input | Both, light | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| box-shadow | focus · input | Both, dark | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |

## empty

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `empty-e6de3` | padding | Lead preview · button: Learn More | 0px 10px → 2px 6px 2px 10px | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-06c1e` | line-height | Lead preview · button: Learn More; RTL · button: تعرف على المزيد | 22.4px → 18.2857px | The same | **Fixed.** Both sites measure the same | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-b302b` | cursor | * except Lead preview, InputGroup, RTL · control; Lead preview · control: Create Project; 3 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `empty-c8a01` | height | Background · root: #1 | 384px → 217.5px | The same | **Fixed.** Both sites measure the same | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-9f214` | font-weight | Avatar · root: #1; Avatar Group · root: #1; 2 more | 500 → 400 | 500 → 400 | **Kept.** The capture reads the first words: shadcn's title, and the initials RemixCN shows for a photo, [row](../../../prior-decisions.md#decisions) 21. Titles and initials match. [Empty](../../../empty.md#what-stays-different) | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-462da` | color | Avatar · root: #1; Avatar Group · root: #1; 2 more | rgb(0, 0, 0) → rgb(115, 115, 115) | rgb(0, 0, 0) → rgb(115, 115, 115) | **Kept.** The capture reads the first words: shadcn's title, and the initials RemixCN shows for a photo, [row](../../../prior-decisions.md#decisions) 21. Titles and initials match. [Empty](../../../empty.md#what-stays-different) | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-efe19` | height | InputGroup · root: #1 | 202.25px → 206.25px | The same | **Fixed.** Both sites measure the same | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| `empty-eda88` | height | InputGroup · content: #1 | 64.75px → 68.75px | The same | **Fixed.** Both sites measure the same | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| `empty-4ac40` | target height | InputGroup · control: Contact support | 20px → 17px | The same | **Fixed.** Both sites measure the same | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-de021` | target beyond box | InputGroup · control: Contact support | 2px 0px 0px 0px → 0px 0px 0px 0px | 2px 0px 0px 0px → 0px 0px 0px 0px | **Fixed.** At least as large to press as shadcn's. [Empty](../../../empty.md#nova-comparison) | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-ff5a6` | target height | RTL · control: تعرف على المزيد | 30px → 28px | 30px → 35px | **Fixed.** At least as large to press as shadcn's. [Empty](../../../empty.md#nova-comparison) | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-f79b6` | target beyond box | RTL · control: تعرف على المزيد | 2px 0px 0px 0px → 0px 0px 0px 0px | 2px 0px 0px 0px → 4px 0px 3px 0px | **Fixed.** At least as large to press as shadcn's. [Empty](../../../empty.md#nova-comparison) | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-329a3` | color | Avatar · root: #1; Avatar Group · root: #1; 2 more | rgb(250, 250, 250) → rgb(161, 161, 161) | rgb(250, 250, 250) → rgb(161, 161, 161) | **Kept.** The capture reads the first words: shadcn's title, and the initials RemixCN shows for a photo, [row](../../../prior-decisions.md#decisions) 21. Titles and initials match. [Empty](../../../empty.md#what-stays-different) | [#1538](https://github.com/janhesters/remixcn/issues/1538) |
| `empty-664fd` | height | Avatar · root: #1 | 229.5px → 252.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `empty-05e91` | height | Avatar · header: #1 | 137.5px → 160.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `empty-cd8d4` | height | InputGroup · root: #1 | 202.25px → 229px | The same | **Fixed.** Both sites measure the same | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| `empty-5a199` | height | InputGroup · header: #1 | 73.5px → 96.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `empty-d60aa` | target width | InputGroup · control: Try searching for pages... | 240.39px → 208.41px | The same | **Fixed.** Both sites measure the same | [#1538](https://github.com/janhesters/remixcn/issues/1538) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-26d67`, `-100c2` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-9f1bf`, `-2319a` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-bab82`, `-36a70`, `-46d3f`, `-f6db3` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-13335`, `-79de7`, `-3ca3d`, `-694a2` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-f08ff`, `-c852c`, `-2912f`, `-c95dc`, `-83de9`, `-9674d`, `-826f1`, `-161b6`, `-46329` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-90151`, `-3399b` |  |  |
| On one of the two sites this part holds no words itself, since another element inside it or beside it does, so it has no text style to compare. |  | `-584ab`, `-c6ace`, `-ead05`, `-fb60d`, `-47a25`, `-9e7e4` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-64221` |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-8b6ac` |  |  |
| At 390px RemixCN's preview leaves the demo 260px for text and shadcn's 292px, so the description wraps onto a third line. |  |  | `-2f4af`, `-80f90`, `-4bca0` |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| padding | Lead preview · button: Learn More; Outline · button: Upload Files; 2 more | Both | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| target height | Lead preview · control: Learn More | Both | 28px → 35px | **Kept.** A press works on a larger area than shadcn's. [Empty](../../../empty.md#nova-comparison) |
| target beyond box | Lead preview · control: Learn More | Both | 0px 0px 0px 0px → 4px 0px 3px 0px | **Kept.** A press works on a larger area than shadcn's. [Empty](../../../empty.md#nova-comparison) |
| padding | RTL · button: تعرف على المزيد | Both | 0px 10px 0px 6px → 1px 10px 1px 6px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| target height | RTL · control: تعرف على المزيد | Both | 30px → 35px | **Kept.** A press works on a larger area than shadcn's. [Empty](../../../empty.md#nova-comparison) |
| target beyond box | RTL · control: تعرف على المزيد | Both | 2px 0px 0px 0px → 4px 0px 3px 0px | **Kept.** A press works on a larger area than shadcn's. [Empty](../../../empty.md#nova-comparison) |
| target height | InputGroup · control: Contact support | 390 | 18px → 21px | **Kept.** A press works on a larger area than shadcn's. [Empty](../../../empty.md#nova-comparison) |

## item

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `item-511e8` | height | rest · item; Lead preview · item: #1; 5 more | 66.25px → 74.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-48c48` | padding | rest · item; * except rest, Lead preview, Size, RTL · item; 3 more | 10px 12px → 14px 16px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-4baa9` | gap | rest · item; * except rest, Lead preview, Size, RTL · item; 3 more | 10px → 14px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-497ba` | cursor | Lead preview · control: Action; Icon · control: Review; 4 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `item-6c332` | height | Size · item: #3 | 55.25px → 53.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-4ac42` | height | Size · content: #3 | 37.25px → 35.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-d80a6` | height | Size · description: #3 | 18px → 16px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-dc703` | line-height | Size · description: #3 | 18px → 16px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-d67e8` | height | Image · item; Group · item | 66.25px → 74.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-f0f89` | target height | Image · control | 66.25px → 74.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-39cdb` | height | Header · item | 246.58px → 256.58px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-b805f` | target height | Link · control | 66.25px → 74.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-6049f` | height | rest · item; Lead preview · item: #1; 5 more | 87.25px → 95.25px | 87.25px → 108.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-24ce6` | height | Lead preview · item: #2 | 60.5px → 42px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-1edb0` | height | Lead preview · content: #2; Lead preview · title: #1; 1 more | 38.5px → 19.25px | 38.5px → 19.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-f72b3` | target width | Lead preview · control: Your profile has been verified.; Image · control; 2 more | 260px → 308px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-31cfe` | target height | Lead preview · control: Your profile has been verified. | 60.5px → 42px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-6accd` | height | Variant · item: #2; Avatar · item: #1 | 87.25px → 74.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-d9904` | height | Variant · content: #2; Size · content: #2; 1 more | 65.25px → 44.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-a9947` | height | Variant · description: #2; Size · description: #2; 1 more | 42px → 21px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-ada07` | height | Size · item: #2 | 87.25px → 66.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-e4bf8` | height | Avatar · item: #2 | 106.5px → 116.25px | 106.5px → 125.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-8bb21` | height | Avatar · content: #2 | 84.5px → 86.25px | 84.5px → 65.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-18bf6` | height | Avatar · description: #1 | 42px → 63px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-476ea` | height | Header · item | 166.5px → 270.5px | 166.5px → 269.75px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-5378f` | height | Header · content: #1 | 65.25px → 147.5px | 65.25px → 168.5px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-cc339` | height | Header · content: #2 | 65.25px → 168.5px | 65.25px → 168.5px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-7e212` | height | Header · content: #3 | 84.5px → 168.5px | 84.5px → 187.75px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-9131d` | height | Header · title: v0-1.5-sm; Header · title: v0-1.5-lg | 19.25px → 38.5px | 19.25px → 38.5px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-40d8b` | height | Header · description: #1 | 42px → 105px | 42px → 126px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-bcbf9` | height | Header · description: #2; Header · description: #3 | 42px → 126px | 42px → 126px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88. The padding, gaps and line heights match. [Item](../../../item.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `item-44d51` | target height | Link · control | 87.25px → 95.25px | The same | **Fixed.** Both sites measure the same | [#1509](https://github.com/janhesters/remixcn/issues/1509) |
| `item-2a82d` | target height | RTL · control: إجراء | 30px → 28px | 30px → 28px | **Fixed.** The button is 28px tall on both and answers from its top edge to its bottom edge | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-e0564`, `-d65a5` |  |  |
| RemixCN's small button keeps 2px of block padding, so a label that wraps has room. It's as tall as shadcn's. |  | `-3a729` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-f08ff`, `-c852c`, `-49030`, `-d67a1`, `-83de9`, `-9674d`, `-ae1ba`, `-0bccc`, `-a2a6b` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-c4a7c` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-d176a` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-025b4`, `-722a9`, `-4f23f`, `-e5252` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-ac044` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-17e3d` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| padding | * except Avatar, Group · button; Avatar · button: Invite | Both | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| focus ring | Lead preview · control: Your profile has been verified.; Image · control; 2 more | Both, light | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(161, 161, 161) offset 2px; border rgb(161, 161, 161) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| focus ring | Lead preview · control: Your profile has been verified.; Image · control; 2 more | Both, dark | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(115, 115, 115) offset 2px; border rgb(115, 115, 115) | **Kept.** The focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| height | Icon · item: #1 | 390 | 87.25px → 108.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Icon · content: #1 | 390 | 65.25px → 86.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Icon · description: #1 | 390 | 42px → 63px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Avatar · item: #2 | 390 | 106.5px → 125.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Avatar · content: #2 | 390 | 84.5px → 65.25px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Header · item | 390 | 166.5px → 269.75px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Header · content: #1 | 390 | 65.25px → 168.5px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Header · content: #3 | 390 | 84.5px → 187.75px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Header · title: v0-2.0-mini | 390 | 38.5px → 57.75px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Header · description: #1 | 390 | 42px → 126px | **Kept.** The text wraps in Inter at another word, [row](../../../prior-decisions.md#decisions) 9, and Header's shows whole, where shadcn's cuts it, [row](../../../prior-decisions.md#decisions) 88 |

## kbd

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `kbd-81913` | height | Lead preview · group: Ctrl + B; RTL · group: Ctrl + B | 26.25px → 24px | The same | **Fixed.** Both sites measure the same | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `kbd-8b4e7` | cursor | * except Input Group · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `kbd-7e614` | border-radius | Input Group · kbd | 5px → 6px | The same | **Fixed.** Both sites measure the same | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `kbd-49796` | height | Lead preview · group: Ctrl + B; RTL · group: Ctrl + B | 33.08px → 24px | The same | **Fixed.** Both sites measure the same | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `kbd-daf29` | target width | Input Group · control: Search... | 180.39px → 228.41px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-4b2ab`, `-f2134` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-0ef63`, `-99b56` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-0c4bc`, `-1280b` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-8a882`, `-41bdb` |  |  |
| A press or Enter on its trigger closes an open tooltip on both sites. Only here RemixCN's was still open from the action before. |  | `-d2183` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-9cdf4` |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-32850` |  |  |

## marker

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `marker-27c88` | cursor | Links and Buttons · control: Revert this change | default → pointer | The same | **Fixed.** Both sites measure the same | [#1515](https://github.com/janhesters/remixcn/issues/1515) |
| `marker-fdd20` | target width | Links and Buttons · control | 260px → 308px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-4cfe4` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-2631f`, `-cc5a2`, `-ede2e`, `-47c53` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-03e5d` |  |  |

## message

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `message-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-113a2`, `-5061c`, `-3580f`, `-620f6`, `-3b53b`, `-c2b63`, `-d60a3`, `-b9ba3`, `-d1b5a`, `-49bf8`, `-3f6c7`, `-6bc07`, `-aef39`, `-e4522`, `-711bd`, `-6a116`, `-06efc`, `-17c77`, `-d4d8c`, `-50dfe`, `-58637`, `-309c6`, `-a1a2f`, `-a05e0`, `-10c29`, `-cbfbd`, `-d2564`, `-63ff0`, `-4d3e4`, `-3d180` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-04ed7` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-d1be8` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-bf7ab`, `-5a1cc` |  |  |
| RemixCN's control does what it says here. shadcn's demo leaves the action out. | [row](../../../prior-decisions.md#decisions) 86 | `-85146`, `-606ec`, `-60a2f`, `-ba3e4`, `-a1d39`, `-42c3c`, `-3bcef`, `-706f0`, `-52ae3`, `-628ca` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-e1320` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | Lead preview · root: #2; Lead preview · message: #2; 3 more | 390 | 67.5px → 63.5px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Lead preview · root: #4; Lead preview · message: #4; 1 more | 390 | 143px → 135px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Avatar · root: #1; Avatar · message: #1; 5 more | 390 | 90.25px → 86.25px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Avatar · root: #3; Avatar · message: #3; 1 more | 390 | 211.25px → 226px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Avatar · bubble: #4 | 390 | 135.75px → 154.5px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Group · root: #1 | 390 | 188.5px → 180.5px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Group · root: #3; Group · message: #2; 2 more | 390 | 113px → 109px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Header and Footer · root: #2; Header and Footer · message: #2; 1 more | 390 | 116.25px → 112.25px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Actions · root: #1; Actions · message: #1; 1 more | 390 | 132.25px → 128.25px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |
| height | Attachment · root: #2; Attachment · message: #2; 1 more | 390 | 158.25px → 154.25px | **Kept.** shadcn's page draws its Rhea style, with 2px more above and below each bubble, [row](../../../prior-decisions.md#decisions) 38. A line may wrap at another word in Inter, [row](../../../prior-decisions.md#decisions) 9 |

## message-scroller

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `message-scroller-719e6` | box-shadow | rest · composer; * except rest · composer | none → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | The same | **Fixed.** Both sites measure the same | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| `message-scroller-a5698` | cursor | Lead preview · control; Anchoring Turns · control: Send Message; 12 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `message-scroller-31c23` | target height | Lead preview · control: Add files; Keeping Context Visible · control: Add files; 1 more | 32px → 28px | The same | **Fixed.** Both sites measure the same | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-3bdb1` | focus order | Anchoring Turns · example | 2, 4 → 1, 2, 4 | 2, 4 → 1, 2, 4 | **Kept.** Reset stays a Tab stop while it's off, so its tooltip can be read, [row](../../../prior-decisions.md#decisions) 85. [Message Scroller](../../../message-scroller.md) | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-3f574` | focus order | Group Chat · example; Loading Earlier Messages · example | a region, 2 → 1, a region, 2 | a region, 2 → 1, a region, 2 | **Kept.** Reset stays a Tab stop while it's off, so its tooltip can be read, [row](../../../prior-decisions.md#decisions) 85. [Message Scroller](../../../message-scroller.md) | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-70968` | focus order | Keeping Context Visible · example | 1, a region, button, 2, 3, 4, maybe more → 1, a region, 2, 3, 4 | 1, a region, button, 2, 3, 4, maybe more → 1, a region, 2, 3, 4 | **Kept.** The transcript rests at its end, so its end button is off. [Message Scroller](../../../message-scroller.md) | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-16f0e` | target height | Keeping Context Visible · control: unnamed | 16px → 12px | 16px → 12px | **Fixed.** The capture reads the track. A press works on a larger area than shadcn's. [Slider](../../../slider.md) | [#1501](https://github.com/janhesters/remixcn/issues/1501) |
| `message-scroller-103af` | focus order | Following the Live Edge · example; Animating New Messages · example | 2, 3 → 1, 2, 3 | 2, 3 → 1, 2, 3 | **Kept.** Reset stays a Tab stop while it's off, so its tooltip can be read, [row](../../../prior-decisions.md#decisions) 85. [Message Scroller](../../../message-scroller.md) | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-6823b` | focus order | Opening Saved Threads · example | a region, 4 → a region, 1, 4 | a region, 4 → a region, 1, 4 | **Kept.** The thread opens at the last question, with more below it, so its end button is on, [row](../../../prior-decisions.md#decisions) 57 | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-63fb6` | target width | Opening Saved Threads · control: end | 112.67px → 95.67px | The same | **Fixed.** Both sites measure the same | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-ad700` | focus order | Tracking the Reader's Position · example | a region, 1 → a region, 1, button, maybe more | a region, 1 → a region, 1, button, maybe more | **Kept.** Tab reaches the outline's questions. At shadcn it leaves them | [#1539](https://github.com/janhesters/remixcn/issues/1539) |
| `message-scroller-975d0` | target width | Opening Saved Threads · control: end | 84px → 70.34px | The same | **Fixed.** Both sites measure the same | [#1539](https://github.com/janhesters/remixcn/issues/1539) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-495c5`, `-23c30`, `-caf01`, `-db6b5`, `-ceac0`, `-38b94`, `-e8bb0`, `-b43a2`, `-0845f`, `-4c9b6`, `-5db0d`, `-05f48`, `-c8465`, `-d7167`, `-23b0a`, `-5fa09`, `-2c474`, `-55651`, `-317da`, `-6cfec`, `-1e7ed`, `-5a5ad`, `-e7f34`, `-20057`, `-479ac`, `-2c6aa`, `-e7e49`, `-ebe2c`, `-587ab`, `-fbe90`, `-911ea`, `-241cc`, `-e461d`, `-a566d`, `-39955`, `-50c51`, `-792eb`, `-21f47`, `-aa8d0`, `-6db7a`, `-4631c`, `-7cbef`, `-3349f`, `-06def`, `-e05a5`, `-8b9ea`, `-18ff5`, `-7592a`, `-931f5`, `-fdb68`, `-ea8bc`, `-65b14`, `-76793`, `-08626`, `-5509a`, `-28970`, `-da315`, `-fb198`, `-89c9e`, `-4d3d4`, `-ec978`, `-a229f`, `-07781`, `-0fd67`, `-9a66d`, `-adf4a`, `-f7429`, `-3de27`, `-0d37a`, `-151fe`, `-b88f2`, `-36ebb`, `-3c1db` | `-74e70`, `-6937d` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-6f266` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-bd2f6`, `-e858e`, `-0ec4d`, `-1bf60` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-be591` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-4ac14`, `-7a592`, `-a649c`, `-6d8c7`, `-17568`, `-db194`, `-bbccd`, `-4ddb2`, `-1e72f`, `-ecb76`, `-387da`, `-d1e5d`, `-8e1bb`, `-25763`, `-69d61` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-1db06` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-77bbe`, `-60f5c`, `-b813e`, `-59141` |  |  |
| A press or Enter on its trigger closes an open tooltip on both sites. Only here RemixCN's was still open from the action before. |  | `-2acf4` |  |  |
| RemixCN keeps the focus where the keyboard can go on from. On shadcn's page it falls to the page. | [row](../../../prior-decisions.md#decisions) 85 | `-e32d6`, `-3adf3` |  |  |
| The button loads, adds, scrolls or resets the same messages on both pages. shadcn's demo draws its transcript or the button anew each time, so the words or the focus change in another way than in RemixCN's, which moves the one it has. |  | `-f7684`, `-a74a1`, `-8e06d`, `-79145`, `-d9b84`, `-7b795`, `-3051e`, `-018d2`, `-ab32b`, `-f59f4`, `-fbe15`, `-bff96`, `-e938d`, `-19da5`, `-c667f`, `-08761`, `-fad90`, `-cd8ca`, `-48551`, `-1e85b`, `-90a26`, `-4a288`, `-513dc`, `-c53f5`, `-bb20c`, `-df15a`, `-d1092`, `-3b725`, `-7701e`, `-12470`, `-f406b`, `-9fa5d`, `-564c9`, `-676ef`, `-811bc`, `-21414`, `-76799`, `-86154`, `-3266c`, `-2abcc`, `-c0d52`, `-d57c6`, `-170ee`, `-70250`, `-3c5df`, `-19bda`, `-914c9`, `-437a0`, `-000a1`, `-68c04`, `-97ff4`, `-1fa77`, `-77799`, `-72da1` |  | `-37ace`, `-e2e11`, `-193cb` |
| shadcn's disabled control lets the pointer through, and RemixCN's takes it. A press does nothing on either, and the cursor and the look are the same. | [row](../../../prior-decisions.md#decisions) 15 | `-34d79`, `-39d6d`, `-78b3f`, `-ca0ce` |  | `-fbcf2` |
| The keyboard reaches RemixCN's control here, so its state can be read. shadcn's takes no focus at this moment. | [row](../../../prior-decisions.md#decisions) 17 | `-0a759`, `-4b3db`, `-89da3` |  |  |
| On a phone, the folded code covers the end of this taller demo on shadcn's page, so the control takes no tap there. RemixCN's preview is as tall as its demo. |  | `-ae8e0`, `-91c56`, `-7e0f2` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  | `-807cc` | `-ffd01`, `-ae979`, `-a9348` |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-100df` |  |  |
| shadcn's slider sits in a text field's frame and shows its beam. RemixCN's shows the arrow, since there's no text to select. | [row](../../../prior-decisions.md#decisions) 15 | `-2f346` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-03e5d` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| border-radius | * · add | Both | 18px → 10px | **Kept.** Rhea's corners and composer, [row](../../../prior-decisions.md#decisions) 38, change what is left for the transcript. The card is as tall on both |
| height | Anchoring Turns · body: #1; Anchoring Turns · empty: #1 | 1280 | 417px → 414px | **Kept.** Rhea's corners and composer, [row](../../../prior-decisions.md#decisions) 38, change what is left for the transcript. The card is as tall on both |
| target height | Opening Saved Threads · control: start; Opening Saved Threads · control: end | Both | 25px → 33px | **Kept.** A press works on a larger area, so the tabs are easier to hit |
| target beyond box | Opening Saved Threads · control: start; Opening Saved Threads · control: end; 1 more | Both | 0px 0px 0px 0px → 4px 0px 4px 0px | **Kept.** A press works on a larger area, so the tabs are easier to hit |
| target height | Opening Saved Threads · control: last-anchor | 1280 | 25px → 33px | **Kept.** A press works on a larger area, so the tabs are easier to hit |
| click | Opening Saved Threads · control: last-anchor | 1280, light | changes what shows; focus on itself → nothing; focus on itself | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| click | Loading Earlier Messages · control: Load History | 1280, light | nothing; focus on nothing → shows a toast; focus on itself | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| edge click | Loading Earlier Messages · control: Load History | 1280, light | shows a toast; focus on nothing → nothing; focus on nothing | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| height | Animating New Messages · body: #1; Animating New Messages · empty: #1 | 1280 | 376px → 394px | **Kept.** Rhea's corners and composer, [row](../../../prior-decisions.md#decisions) 38, change what is left for the transcript. The card is as tall on both |
| pressed | Jumping to Messages · control: Jump to... | 1280, light | background-color rgb(244, 244, 245) → no change | **Kept.** Rhea's colors for the same buttons, [row](../../../prior-decisions.md#decisions) 38, or a button the scrolled transcript covered or uncovered as the capture reached it |
| edge click | Reading Scroll State · control: Scroll to end | 1280, light | changes what shows; focus on nothing → not there | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| hover | Opening Saved Threads · control: Scroll to end | 1280, dark | out of reach → background-color rgb(38, 38, 38) | **Kept.** Rhea's colors for the same buttons, [row](../../../prior-decisions.md#decisions) 38, or a button the scrolled transcript covered or uncovered as the capture reached it |
| pressed | Opening Saved Threads · control: Scroll to end | 1280, dark | out of reach → translate 0px 1px | **Kept.** Rhea's colors for the same buttons, [row](../../../prior-decisions.md#decisions) 38, or a button the scrolled transcript covered or uncovered as the capture reached it |
| click | Loading Earlier Messages · control: Load History | 1280, dark | shows a toast; focus on nothing → shows a toast; focus on itself | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| keys | Loading Earlier Messages · control: Load History | 1280, dark | takes no focus → not there | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| Space | Loading Earlier Messages · control: Load History | 1280, dark | not there → nothing; focus on itself | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |
| pressed | Animating New Messages · control: Animation preset | 1280, dark | no change → background-color rgba(255, 255, 255, 0.04) | **Kept.** Rhea's colors for the same buttons, [row](../../../prior-decisions.md#decisions) 38, or a button the scrolled transcript covered or uncovered as the capture reached it |
| hover | Tracking the Reader's Position · control: Open transcript outline | 1280, dark | background-color rgba(160, 160, 160, 0.4) → no change | **Kept.** Rhea's colors for the same buttons, [row](../../../prior-decisions.md#decisions) 38, or a button the scrolled transcript covered or uncovered as the capture reached it |
| height | Anchoring Turns · body: #1; Anchoring Turns · empty: #1 | 390 | 397px → 394px | **Kept.** Rhea's corners and composer, [row](../../../prior-decisions.md#decisions) 38, change what is left for the transcript. The card is as tall on both |
| height | Opening Saved Threads · body: Scroll to end | 390 | 398px → 396px | **Kept.** Rhea's corners and composer, [row](../../../prior-decisions.md#decisions) 38, change what is left for the transcript. The card is as tall on both |
| target height | Opening Saved Threads · control: last-anchor | 390 | 25px → 52px | **Kept.** A press works on a larger area, so the tabs are easier to hit |
| height | Animating New Messages · body: #1; Animating New Messages · empty: #1 | 390 | 356px → 374px | **Kept.** Rhea's corners and composer, [row](../../../prior-decisions.md#decisions) 38, change what is left for the transcript. The card is as tall on both |
| tap | Opening Saved Threads · control: last-anchor | 390, dark | changes what shows; focus on itself → nothing; focus on itself | **Kept.** The same presses work on both. shadcn's draws its transcript or its button again each time, so the capture reads another change, and the focus goes to the page. RemixCN keeps the focus on the button, [row](../../../prior-decisions.md#decisions) 85 |

## progress

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `progress-097b7` | focus order | Controlled · example | 1, 2 → 1 | 1, 2 → 1 | **Kept.** One named slider, against two without a name on top of each other. The keys do the same. [Progress](../../../progress.md) | [#1540](https://github.com/janhesters/remixcn/issues/1540) |
| `progress-b0b44` | presence | Controlled · control: unnamed; Controlled · control: unnamed (2) | shown → missing | shown → missing | **Kept.** One named slider, against two without a name on top of each other. The keys do the same. [Progress](../../../progress.md) | [#1540](https://github.com/janhesters/remixcn/issues/1540) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-61454`, `-d1bb8` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-daa3c` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-5dcee` |  |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-13314` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-1589d` |  |  |

## resizable

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `resizable-fe3c4` | border-width | rest · handle; focus · handle; 2 more | 0px → 0px \| 0px \| 0px \| 1px | 0px → 0px \| 0px \| 0px \| 1px | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-fec69` | border-style | rest · handle; focus · handle; 2 more | none → none \| none \| none \| solid | none → none \| none \| none \| solid | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-1e520` | line-height | * · group; * · panel | 26.25px → 24px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-cb6ce` | height | Lead preview · panel: Two | 59.25px → 49.75px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-f69e1` | height | Lead preview · panel: Three | 177.75px → 149.25px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-bd69f` | height | Lead preview · handle: #2; Vertical · handle: #1; 1 more | 1px → 0px | 1px → 0px | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-0c659` | height | Vertical · group: Header Content; Handle · group: Sidebar Content | 208px → 200px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-dc66a` | height | Vertical · panel: Header | 51.25px → 49.25px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-8e672` | height | Vertical · panel: Content | 153.75px → 147.75px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-dd2d5` | height | Handle · panel; Handle · handle: #1 | 206px → 198px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-b7131` | height | RTL · group: واحد اثنان ثلاثة | 208px → 202px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-4205a` | height | RTL · group: اثنان ثلاثة; RTL · panel: واحد; 2 more | 206px → 200px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-66f5b` | height | RTL · panel: اثنان | 51.25px → 49.75px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-4d302` | height | RTL · panel: ثلاثة | 153.75px → 149.25px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-7fd19` | border-width | RTL · handle: #1 | 0px → 0px \| 1px \| 0px \| 0px | 0px → 0px \| 1px \| 0px \| 0px | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-cae24` | border-style | RTL · handle: #1 | none → none \| solid \| none \| none | none → none \| solid \| none \| none | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1513](https://github.com/janhesters/remixcn/issues/1513) |
| `resizable-c68a2` | line-height | * · group; * · panel | 33.075px → 24px | The same | **Fixed.** Both sites measure the same | [#1513](https://github.com/janhesters/remixcn/issues/1513) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's example gives its group 200px of content height, shadcn's demo 238px. |  |  | `-200eb`, `-fcaaf` |  |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-b843e`, `-fbf23` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-2df09`, `-15031` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-af36d`, `-68489`, `-c84dd`, `-6cee0` |  |  |
| RemixCN draws the same 1px line as a border, which forced colors keeps. shadcn fills a 1px box. | [row](../../../prior-decisions.md#decisions) 10 | `-c97f3`, `-09e1a`, `-683fd`, `-d8f9f`, `-d2140`, `-a8dfb` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-f922d`, `-50e32`, `-6e10e`, `-675e6` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-fd243` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-73d72` |  |  |

## separator

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `separator-89ec3` | border-width | Vertical · root; Menu · root: #1 | 0px → 0px \| 0px \| 0px \| 1px | 0px → 0px \| 0px \| 0px \| 1px | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `separator-109b8` | border-style | Vertical · root; Menu · root: #1 | none → none \| none \| none \| solid | none → none \| none \| none \| solid | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `separator-2bf1a` | border-width | Menu · root: #2 | 0px → 0px \| 0px \| 0px \| 1px | 0px → 0px \| 0px \| 0px \| 1px | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `separator-eaf11` | border-style | Menu · root: #2 | none → none \| none \| none \| solid | none → none \| none \| none \| solid | **Kept.** The same 1px line in both themes, drawn as a border so that forced colors keep it, [row](../../../prior-decisions.md#decisions) 10 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-b26b9` |  |  |
| RemixCN draws the same 1px line as a border, which forced colors keeps. shadcn fills a 1px box. | [row](../../../prior-decisions.md#decisions) 10 | `-3a352`, `-89a09`, `-6219b`, `-1db3a`, `-6b4b3`, `-6cb58`, `-8fd9d` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-5f636`, `-37bf4`, `-fa7ed`, `-2b8a0`, `-09d13` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-088d6` |  |  |

## skeleton

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `skeleton-d3e4d` | height | Card · root: #3 | 162px → 160.88px | 162px → 160.88px | **Kept.** The Card around it has a 1px border, so the picture's shape is 2px narrower and 1.12px shorter, [row](../../../prior-decisions.md#decisions) 10 | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `skeleton-04c80` | height | Card · root: #3 | 128.25px → 154.13px | 128.25px → 127.13px | **Kept.** The Card around it has a 1px border, so the picture's shape is 2px narrower and 1.12px shorter, [row](../../../prior-decisions.md#decisions) 10 | [#1536](https://github.com/janhesters/remixcn/issues/1536) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-8ed4e`, `-5ff61` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-b26b9` |  |  |
| A transparent border or outline that shows only in forced colors, where the fill disappears. | [row](../../../prior-decisions.md#decisions) 95 | `-4d16f`, `-aba8a`, `-633c9` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-d5195` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | Card · root: #3 | 390 | 128.25px → 127.13px | **Kept.** Card's 1px border above and below, [row](../../../prior-decisions.md#decisions) 10 |

## table

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `table-023aa` | cursor | Actions · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-98612`, `-34417` |  |  |
| RemixCN's scrolling area is a stop of the Tab key, so the keyboard can scroll it. | [row](../../../prior-decisions.md#decisions) 69 | `-c08c3` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-6f67b` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-d302d`, `-510eb`, `-bf0bc`, `-e536c`, `-d171a` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-2f64b` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-f3359`, `-caeac` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| label | Actions · control: Open menu | Both | Open menu → Actions for Wireless Mouse | **Kept.** Each menu is named after its row, [row](../../../prior-decisions.md#decisions) 19 |
| label | Actions · control: Open menu (2) | Both | Open menu (2) → Actions for Mechanical Keyboard | **Kept.** Each menu is named after its row, [row](../../../prior-decisions.md#decisions) 19 |
| label | Actions · control: Open menu (3) | Both | Open menu (3) → Actions for USB-C Hub | **Kept.** Each menu is named after its row, [row](../../../prior-decisions.md#decisions) 19 |
| hover | Actions · control: Open menu (3) | 1280, dark | out of reach → background-color rgba(38, 38, 38, 0.5) | **Nothing differs.** The capture didn't reach shadcn's button. Its first two match |
| pressed | Actions · control: Open menu (3) | 1280, dark | out of reach → no change | **Nothing differs.** The capture didn't reach shadcn's button. Its first two match |

## trace

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `trace-78a1d` | presence | Lead preview · icon: #6; Lead preview · icon: #7; 15 more | shown → missing | shown → missing | **Kept.** The chevron is there, drawn in the trigger's `::after`, which the capture can't read. [Trace](../../../trace.md) | [#1515](https://github.com/janhesters/remixcn/issues/1515) |
| `trace-7d16b` | target width | Lead preview · control: Replay | 73px → 63px | 73px → 63px | **Kept.** Nova's small button, against Rhea's, [row](../../../prior-decisions.md#decisions) 38. [Trace](../../../trace.md) | [#1515](https://github.com/janhesters/remixcn/issues/1515) |
| `trace-39b3a` | cursor | Lead preview · control: Replay; Open State · control: Show the pnpm output; 2 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1515](https://github.com/janhesters/remixcn/issues/1515) |
| `trace-fd198` | target width | Lead preview · control: Ran git diff --stat HEAD~1 -- pa; Lead preview · control: Failed to run pnpm install --fro; 1 more | 260px → 308px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `trace-08769` | target width | Sources · control: Settings: minimumReleaseAge \| pn | 232px → 280px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `trace-2c9cb` | target width | Chain of Thought · control: Searched for the checkout build | 232px → 279px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `trace-99c79` | height | Commit · root: #1 | 80px → 100px | 80px → 140px | **Kept.** Both frames are 260px wide now. shadcn cuts the commit's lines there, and RemixCN wraps them, [row](../../../prior-decisions.md#decisions) 88 | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-afab7`, `-1a27d`, `-e0c48`, `-15a20`, `-a626a`, `-c9330`, `-5b90a`, `-eb086`, `-ddd19`, `-fd7c4`, `-4d735`, `-258c1`, `-c6423`, `-a0398`, `-20b27`, `-a62ad`, `-ccd13`, `-bc793`, `-2b6ea`, `-8ced4`, `-83e5b`, `-5b989`, `-2f4af`, `-bd9d9`, `-59e20`, `-724d9`, `-7f59d`, `-281f4`, `-d9774` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-21e50`, `-52bf5` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-98965`, `-92a7e`, `-6903b`, `-a2146`, `-7cea8`, `-87db6`, `-c9d64` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-731f7`, `-f7852` |  |  |
| RemixCN keeps the focus where the keyboard can go on from. On shadcn's page it falls to the page. | [row](../../../prior-decisions.md#decisions) 85 | `-f9003`, `-478f8`, `-14fcc`, `-a3e34`, `-afa40`, `-7b703` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-a067d`, `-2e901`, `-f01f1`, `-6d1e8`, `-d410b`, `-ab8a0`, `-6414d` |  |  |
| On a phone, the folded code covers the end of this taller demo on shadcn's page, so the control takes no tap there. RemixCN's preview is as tall as its demo. |  | `-6749f`, `-8bcf9` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  | `-9666e`, `-dadcd` | `-9b09a`, `-8281f`, `-f637a` |  |
| RemixCN's control does what it says here. shadcn's demo leaves the action out. | [row](../../../prior-decisions.md#decisions) 86 | `-d038d` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | rest · root; Lead preview · root: #1 | 1280 | 207px → 225px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | rest · panel; Lead preview · panel: #1 | 1280 | 75px → 61px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| height | Open State · panel: #1 | Both | 75px → 61px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| height | rest · root; Lead preview · root: #1 | 390 | 226.5px → 264.5px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | rest · panel; Lead preview · panel: #1 | 390 | 94.5px → 80.5px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| height | Description · root: #1 | 390 | 76px → 136px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Description · line: #1 | 390 | 20px → 80px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Description · title: #1; Sources · title: #3; 1 more | 390 | 20px → 60px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Dialog · root: #1; Dialog · line: #1; 16 more | 390 | 20px → 40px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| target height | Dialog · control: Searched the web for cache keys; Sources · control: Install Astro \| docs.astro.build; 6 more | 390 | 20px → 40px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Sources · root: #1 | 390 | 76px → 156px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Sources · panel: #1 | 390 | 88px → 156px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| target height | Sources · control: Settings: minimumReleaseAge \| pn | 390 | 20px → 60px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Chain of Thought · root: #1 | 390 | 76px → 116px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Chain of Thought · panel: #1 | 390 | 88px → 116px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| height | Commit · root: #1 | 390 | 80px → 140px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Commit · root: #2 | 390 | 48px → 88px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Commit · panel: #1 | 390 | 60px → 88px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| height | Whole Turn · root: #1 | 390 | 108px → 128px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Whole Turn · root: #2 | 390 | 48px → 68px | **Kept.** A long line wraps, where shadcn cuts it, [row](../../../prior-decisions.md#decisions) 88 |
| height | Whole Turn · panel: #1 | 390 | 248.16px → 209.5px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |
| height | Whole Turn · panel: #2 | 390 | 60px → 68px | **Kept.** The panel holds a code block with Nova's room, against Rhea's, [row](../../../prior-decisions.md#decisions) 38, and its lines wrap, where shadcn cuts them, [row](../../../prior-decisions.md#decisions) 88 |

## typography

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `typography-9f3c6` | height | demo · p: #2; demo · p: #3; 3 more | 28px → 56px | 28px → 56px | **Kept.** shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-101d0` | height | demo · p: #4; demo · p: #5; 2 more | 56px → 84px | 56px → 84px | **Kept.** shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-57f3e` | height | p · p: #1 | 28px → 112px | 28px → 112px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-da06d` | font-size | p · p: #1 | 16px → 20px | 16px → 20px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-2a1ba` | color | p · p: #1 | rgb(0, 0, 0) → rgb(115, 115, 115) | rgb(0, 0, 0) → rgb(115, 115, 115) | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-d2372` | height | muted · p: #1 | 20px → 56px | 20px → 56px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-1422c` | font-size | muted · p: #1 | 14px → 20px | 14px → 20px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-d8446` | line-height | muted · p: #1 | 20px → 28px | 20px → 28px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-6f61e` | color | p · p: #1 | rgb(255, 255, 255) → rgb(161, 161, 161) | rgb(255, 255, 255) → rgb(161, 161, 161) | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-61854` | height | demo · p: #3 | 56px → 84px | 56px → 112px | **Kept.** shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-e5220` | height | demo · p: #4; demo · p: #6; 1 more | 112px → 140px | 112px → 196px | **Kept.** shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-89f75` | height | demo · p: #5 | 140px → 168px | 140px → 252px | **Kept.** shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-97649` | height | demo · p: #7; demo · p: #9 | 84px → 112px | 84px → 168px; 84px → 140px | **Kept.** shadcn's view fills the window, so its paragraphs take fewer lines. At one width they're as tall. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-f1fd7` | height | demo · item: #3; list · item: #3 | 24px → 48px | 24px → 66.16px | **Kept.** The docs draw text at 18.9px on a phone, as shadcn's docs do, and shadcn's Typography view stands outside its docs. [Batch 1510](../../../batches/1510/README.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `typography-55266` | height | h2 · h2: #1 | 45px → 81px | 45px → 81px | **Kept.** The docs draw text at 18.9px on a phone, as shadcn's docs do, and shadcn's Typography view stands outside its docs. [Batch 1510](../../../batches/1510/README.md) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `typography-d17a8` | height | p · p: #1 | 84px → 196px | 84px → 224px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |
| `typography-1131c` | height | muted · p: #1 | 20px → 84px | 20px → 112px | **Nothing differs.** The capture pairs shadcn's paragraph and muted text with RemixCN's lead. Beside its own counterpart each has the same size, line and color. [Batch 1510](../../../batches/1510/README.md) | [#1510](https://github.com/janhesters/remixcn/issues/1510) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's view fills the window and RemixCN's demo sits in the docs' preview, so its text wraps more. Sizes, line heights and margins match. |  | `-6de53`, `-679c1`, `-b3da2`, `-36d97`, `-32b33`, `-7d64e`, `-e97e0`, `-617ba` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-bbc82` |  |  |
| RemixCN's scrolling area is a stop of the Tab key, so the keyboard can scroll it. | [row](../../../prior-decisions.md#decisions) 69 | `-687c0`, `-e0795`, `-82277` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-98841`, `-f1cf4` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-2d73e`, `-6fe92` |  |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-b0625` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-359b2` |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | * · blockquote | 1280 | 24px → 52.5px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| font-size | * · blockquote; * · list; 12 more | 1280 | 16px → 15px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · list | 1280 | 88px → 94.75px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · item | 1280 | 24px → 26.25px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · table | 1280 | 165px → 174px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · head; * · cell | 1280 | 41px → 43.25px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| line-height | * · blockquote; * · list; 4 more | 1280 | 24px → 26.25px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| target height | demo · control: a brilliant plan | 1280 | 21px → 19px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · h1 | 390 | 80px → 160px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | rest · p; demo · p: #1 | 390 | 140px → 224px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · blockquote | 390 | 72px → 165.39px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| font-size | * · blockquote; * · list; 12 more | 390 | 16px → 18.9px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · list | 390 | 88px → 214.47px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · item | 390 | 24px → 66.16px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · table | 390 | 165px → 234.39px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · head | 390 | 41px → 83.16px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | * · cell | 390 | 41px → 50.08px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | demo · p: #2; lead · p: #1 | 390 | 84px → 112px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | demo · p: #3 | 390 | 56px → 112px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | demo · p: #4; demo · p: #6; 1 more | 390 | 112px → 196px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | demo · p: #5 | 390 | 140px → 252px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | demo · p: #7 | 390 | 84px → 168px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | demo · p: #9 | 390 | 84px → 140px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| line-height | * · blockquote; * · list; 4 more | 390 | 24px → 33.075px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| target width | demo · control: a brilliant plan | 390 | 103px → 127px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| target height | demo · control: a brilliant plan | 390 | 21px → 23px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | p · p: #1 | 390 | 84px → 224px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
| height | muted · p: #1 | 390 | 20px → 112px | **Kept.** The docs draw text at 15px, and at 18.9px on a phone, as shadcn's docs do. shadcn's Typography view stands outside its docs, at 16px, and fills the window. [Batch 1510](../../../batches/1510/README.md) |
