# The family's recorded differences, measured again

[`dispositions.ts`](../../../batches/1478/dispositions.ts) wrote this page from what `bun run parity:styles` measured on shadcn's live pages and on main [`cc7b3a12b`](https://github.com/janhesters/remixcn/tree/cc7b3a12b), at 1280×800 and 390×844 in light and dark. IDs name the rows of [the recorded comparison](../../../style-differences.md). Values read shadcn → RemixCN. [The batch](../../../batches/1478/README.md) sums them up.

| Component | Fix rows that match now | Other Fix rows | Keep rows that match now | Keep rows that still differ | Not measured | Differences no row records |
| --- | --- | --- | --- | --- | --- | --- |
| [accordion](#accordion) | 13 | 7 | 2 | 35 | 2 | 10 |
| [alert-dialog](#alert-dialog) | 1 | 0 | 0 | 23 | 0 | 4 |
| [breadcrumb](#breadcrumb) | 3 | 0 | 0 | 35 | 2 | 0 |
| [collapsible](#collapsible) | 4 | 1 | 3 | 30 | 6 | 5 |
| [context-menu](#context-menu) | 4 | 0 | 0 | 25 | 0 | 0 |
| [dialog](#dialog) | 4 | 0 | 6 | 17 | 0 | 4 |
| [drawer](#drawer) | 1 | 0 | 0 | 34 | 0 | 2 |
| [dropdown-menu](#dropdown-menu) | 3 | 2 | 0 | 29 | 0 | 2 |
| [hover-card](#hover-card) | 2 | 1 | 0 | 24 | 0 | 1 |
| [menubar](#menubar) | 13 | 2 | 2 | 27 | 0 | 8 |
| [navigation-menu](#navigation-menu) | 10 | 1 | 18 | 31 | 0 | 3 |
| [pagination](#pagination) | 9 | 10 | 2 | 63 | 4 | 9 |
| [popover](#popover) | 5 | 1 | 0 | 21 | 0 | 5 |
| [scroll-area](#scroll-area) | 0 | 0 | 2 | 16 | 0 | 0 |
| [sheet](#sheet) | 4 | 0 | 3 | 18 | 0 | 3 |
| [sidebar](#sidebar) | 5 | 6 | 0 | 38 | 0 | 2 |
| [tabs](#tabs) | 6 | 7 | 3 | 27 | 1 | 16 |
| [toast](#toast) | 1 | 0 | 0 | 11 | 0 | 3 |
| [tooltip](#tooltip) | 1 | 1 | 0 | 42 | 1 | 0 |

## accordion

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `accordion-c6e17` | cursor | * except Disabled · control; Disabled · control: Can I access my account history?; 1 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-00dbd` | focus order | Disabled · example | 1, 2, 3 → 1, 3 | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-be82f` | focus ring | Disabled · control: Premium feature information | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → takes no focus | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(10, 10, 10) offset 2px | **Fixed, then kept.** The disabled question takes focus now, as at shadcn. Its focus is an outline, [row](../../../prior-decisions.md#decisions) 5 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-a13f2` | height | Borders · root: #1 | 220px → 240px | 220px → 240px | **Kept.** The same padding, text size and line height. Inter is wider than Geist, so the answer takes one more line, [row](../../../prior-decisions.md#decisions) 9 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-f57ee` | padding | Borders · root: #1 | 0px → 0px 16px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-99b80` | height | Borders · panel: #1 | 90px → 110px | 90px → 110px | **Kept.** The same padding, text size and line height. Inter is wider than Geist, so the answer takes one more line, [row](../../../prior-decisions.md#decisions) 9 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-846f3` | height | RTL · icon | 16px → not there | Not measured: the part isn't on both pages, or has no element | **Fixed.** The trigger draws the 16px chevron in its `::after`, which the capture can't read. [Measured by hand](../../../accordion.md#nova-comparison) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-c0179` | focus ring | Disabled · control: Premium feature information | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → takes no focus | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(250, 250, 250) offset 2px | **Fixed, then kept.** The disabled question takes focus now, as at shadcn. Its focus is an outline, [row](../../../prior-decisions.md#decisions) 5 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-2f4af` | height | rest · root; Lead preview · root: #1 | 218px → 198px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-3fb73` | height | Lead preview · trigger: #3; Basic · trigger: #3; 2 more | 62px → 42px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-527a2` | target width | * except Disabled, Borders, Card · control; Disabled · control: Can I access my account history?; 1 more | 260px → 308px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-069d7` | target height | Lead preview · control: How can I contact customer suppo; Basic · control: What payment methods do you acce; 1 more | 62px → 42px | 62px → 42px | **Kept.** Both previews are 260px wide now ([#1482](https://github.com/janhesters/remixcn/issues/1482)). Other questions wrap in Inter, which leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-bcff2` | height | Basic · root: #1 | 258px → 218px | 258px → 278px | **Kept.** Both previews are 260px wide now ([#1482](https://github.com/janhesters/remixcn/issues/1482)). Other questions wrap in Inter, which leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-b3855` | height | Basic · panel: #1 | 110px → 90px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-b776c` | height | Borders · root: #1 | 300px → 260px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-68207` | height | Borders · panel: #1 | 150px → 130px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `accordion-cf12e` | height | Card · panel: #1 | 150px → 130px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-2579c` | target width | Borders · control: How does billing work?; Borders · control: Is my data secure? | 226px → 274px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-72bdd` | height | Card · root: #1 | 318px → 278px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `accordion-45a23` | target width | Card · control: What subscription plans do you o; Card · control: How does billing work? | 228px → 274px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-8ed4e`, `-5ff61` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-97d90`, `-7d2da` |  |  |
| RemixCN's items need no element of their own: each trigger and panel names its item by value, so there's nothing to pair with shadcn's item box. |  | `-edfcc` |  |  |
| The mixin draws the icon in its host's own pseudo-element, so the caller needs no icon element: the color is a background behind the icon's mask, and the host reserves room for it with padding. shadcn renders an svg. |  | `-dfa97`, `-b8d88`, `-a5829`, `-1127d`, `-286a4`, `-d2f32`, `-9b704`, `-b6b22`, `-65ed1`, `-bd381` |  |  |
| shadcn also colors the border with --ring on focus. RemixCN's outline marks focus, so the border keeps its color or takes RemixCN's --ring, which is darker in light for 3:1 contrast. | [row](../../../prior-decisions.md#decisions) 5 | `-3f353`, `-2578e` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-98965`, `-280bf`, `-a2146`, `-7cea8`, `-45d1c` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-6fc58` |  |  |
| shadcn's disabled control lets the pointer through, and RemixCN's takes it. A press does nothing on either, and the cursor and the look are the same. | [row](../../../prior-decisions.md#decisions) 15 | `-61339`, `-8743e`, `-ef258`, `-fdad1`, `-6c732`, `-05e28`, `-0d626`, `-bdb9e` |  | `-ad2ec`, `-14ead` |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-cd52c` |  |  |
| On a phone, the folded code covers the end of this taller demo on shadcn's page, so the control takes no tap there. RemixCN's preview is as tall as its demo. |  | `-27a5b`, `-42d42`, `-c6911`, `-0b62f` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| focus ring | Disabled · control: Premium feature information | Both, light | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(10, 10, 10) offset 2px | **Kept.** The disabled question takes focus and a press now, as at shadcn. Its focus is an outline and its text wraps in Inter, [rows](../../../prior-decisions.md#decisions) 5, 9 |
| padding | Borders · panel: #1 | Both | 0px → 0px 16px | **Kept.** The panel has the padding shadcn's gives to the box inside it. The text starts at the same place |
| focus ring | Disabled · control: Premium feature information | Both, dark | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(250, 250, 250) offset 2px | **Kept.** The disabled question takes focus and a press now, as at shadcn. Its focus is an outline and its text wraps in Inter, [rows](../../../prior-decisions.md#decisions) 5, 9 |
| height | Basic · root: #1 | 390 | 258px → 278px | **Kept.** Inter wraps a question or an answer at another word, and a question leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 |
| height | Basic · trigger: #2; Disabled · trigger: #3 | 390 | 42px → 62px | **Kept.** Inter wraps a question or an answer at another word, and a question leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 |
| target height | Basic · control: Can I change my subscription pla; Disabled · control: How do I update my email address | 390 | 42px → 62px | **Kept.** Inter wraps a question or an answer at another word, and a question leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 |
| height | Disabled · root: #1 | 390 | 128px → 148px | **Kept.** The disabled question takes focus and a press now, as at shadcn. Its focus is an outline and its text wraps in Inter, [rows](../../../prior-decisions.md#decisions) 5, 9 |
| target width | Disabled · control: Premium feature information | 390 | not there → 260px | **Kept.** The disabled question takes focus and a press now, as at shadcn. Its focus is an outline and its text wraps in Inter, [rows](../../../prior-decisions.md#decisions) 5, 9 |
| target width | Borders · control: What integrations do you support; Card · control: How do I cancel my subscription? | 390 | not there → 226px | **Kept.** Inter wraps a question or an answer at another word, and a question leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 |
| target height | Borders · control: What integrations do you support; Card · control: How do I cancel my subscription? | 390 | not there → 62px | **Kept.** Inter wraps a question or an answer at another word, and a question leaves room for the chevron, [rows](../../../prior-decisions.md#decisions) 9, 54 |

## alert-dialog

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `alert-dialog-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-3e24b` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-4f4f9`, `-10cdf` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-475fc`, `-5bb9d`, `-58da8`, `-9f416`, `-cd29c`, `-f9c71`, `-8b752`, `-e6bda` |  |  |
| The hairline is a border here and takes 1px on each side, so the box is 2px taller. shadcn's is a shadow around the box, so both paint equally tall. | [row](../../../prior-decisions.md#decisions) 10 | `-7af5b`, `-dc674` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-b2288`, `-2b253` |  |  |
| RemixCN keeps the focus where the keyboard can go on from. On shadcn's page it falls to the page. | [row](../../../prior-decisions.md#decisions) 85 | `-fa1ec` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-5836f` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| font-size | open · popup; open · overlay; 2 more | 1280 | 16px → 15px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |
| font-size | open · popup; open · overlay; 2 more | 390 | 16px → 18.9px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |
| background-color | open · cancel | 390, light | rgb(255, 255, 255) → rgb(245, 245, 245) | **Nothing differs.** Read while the tap that opened the dialog still changed the color. At rest both are white in light and 4.5% white in dark |
| background-color | open · cancel | 390, dark | rgba(255, 255, 255, 0.04) → rgba(255, 255, 255, 0.07) | **Nothing differs.** Read while the tap that opened the dialog still changed the color. At rest both are white in light and 4.5% white in dark |

## breadcrumb

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `breadcrumb-80857` | cursor | Lead preview · control: More Toggle menu | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `breadcrumb-e7cde` | height | Collapsed · list: #1; Collapsed · item: More | 20px → 24px | The same | **Fixed.** Both sites measure the same | [#1544](https://github.com/janhesters/remixcn/issues/1544) |
| `breadcrumb-cf9bf` | height | Dropdown · list: #1 | 46px → 20px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-4ed84`, `-e1d43` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-a2ce4` |  |  |
| The mixin draws the icon in its host's own pseudo-element, so the caller needs no icon element: the color is a background behind the icon's mask, and the host reserves room for it with padding. shadcn renders an svg. |  | `-3a630`, `-489a6` |  | `-3c495`, `-24703` |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-0edb7`, `-f08ff`, `-c852c`, `-8e712`, `-ef915`, `-71616`, `-9c145`, `-83de9`, `-9674d`, `-080d1`, `-f3cf0`, `-081ed` |  |  |
| The hairline is a border here and takes 1px on each side, so the box is 2px taller. shadcn's is a shadow around the box, so both paint equally tall. | [row](../../../prior-decisions.md#decisions) 10 | `-317da` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-1db06` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-a7843`, `-670ab`, `-5dac6` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-fb26e` |  |  |
| RemixCN's example passes its own icon or dot as the separator's child, which this part doesn't read. Both pages show one. |  | `-30bcb` |  |  |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-169f3`, `-870b2` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-79710`, `-24619`, `-06378` |  |  |

## collapsible

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `collapsible-7858c` | cursor | * except Settings Panel · control; Settings Panel · control: unnamed | default → pointer | default → pointer | **Kept.** The buttons show the default cursor now. The File Tree's files are links, which keep the pointer. [Collapsible](../../../collapsible.md#what-still-differs) | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `collapsible-0c3de` | height | Settings Panel · root: Radius X Radius Y | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `collapsible-de37c` | target height | Settings Panel · control: 0; Settings Panel · control: 0 (2) | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `collapsible-36c14` | hover | File Tree · control: components; File Tree · control: lib; 3 more | background-color rgb(245, 245, 245); color rgb(23, 23, 23) → background-color rgb(245, 245, 245) | The same | **Fixed.** Both sites measure the same | [#1508](https://github.com/janhesters/remixcn/issues/1508) |
| `collapsible-08b23` | target width | Basic · control: Product details | 228px → 274px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-9d3fc`, `-aa8fd` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-0c513`, `-eaef4` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-dd2ec`, `-64423`, `-a6cba` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-98965`, `-f1156`, `-d2cff`, `-4f19a`, `-4910c`, `-a2146`, `-7cea8`, `-7627e`, `-303f5`, `-75245`, `-5edf1`, `-59d63` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-6f4ce`, `-cf233` |  |  |
| On one of the two sites this part holds no words itself, since another element inside it or beside it does, so it has no text style to compare. |  |  |  | `-600f2`, `-d197a`, `-20e2b`, `-9258a`, `-003ef`, `-8b546` |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-2f095`, `-85a4d`, `-b6d44`, `-c691c` |  |  |
| RemixCN's control does what it says here. shadcn's demo leaves the action out. | [row](../../../prior-decisions.md#decisions) 86 | `-0f7c4`, `-00ec5`, `-44f78`, `-28096`, `-814c9` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-8769d` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-4e276` |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| padding | File Tree · trigger | Both | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| target height | File Tree · control: Explorer; File Tree · control: Outline | Both | 25px → 33px | **Kept.** A press works 4px above and below the small button too, so it is easier to hit |
| target beyond box | File Tree · control: Explorer; File Tree · control: Outline | Both | 0px 0px 0px 0px → 4px 0px 4px 0px | **Kept.** A press works 4px above and below the small button too, so it is easier to hit |
| height | RTL · trigger: Toggle details | Both | 32px → not there | **Kept.** The trigger has an Arabic name, against an English one, [row](../../../prior-decisions.md#decisions) 20 |
| label | RTL · control: Toggle details | Both | Toggle details → إظهار التفاصيل أو إخفاؤها | **Kept.** The trigger has an Arabic name, against an English one, [row](../../../prior-decisions.md#decisions) 20 |

## context-menu

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `context-menu-2c464` | padding | open · shortcut | 0px → 0px 0px 0px 8px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `context-menu-39795` | padding | open · submenu | 4px 6px → 4px 28px 4px 6px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `context-menu-56eed` | height | rest · area; * except rest, Sides · area | 146.25px → 173.25px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `context-menu-1b1cb` | height | Sides · area | 68.63px → 82.13px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-d8588`, `-bafed`, `-88cd4`, `-86e55`, `-ffc6d` |  |  |
| RemixCN's right-click area takes focus, so the keyboard can open its menu. shadcn's doesn't. |  | `-d1ee7` |  |  |
| The hairline is a border here and takes 1px on each side, so the box is 2px taller. shadcn's is a shadow around the box, so both paint equally tall. | [row](../../../prior-decisions.md#decisions) 10 | `-317da` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-904cd` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a`, `-c36b5` |  |  |
| RemixCN draws the same 1px line as a border, which forced colors keeps. shadcn fills a 1px box. | [row](../../../prior-decisions.md#decisions) 10 | `-8a8fa`, `-e612d`, `-4eb46`, `-bf709`, `-1bb30` |  |  |
| RemixCN's scrolling area is a stop of the Tab key, so the keyboard can scroll it. | [row](../../../prior-decisions.md#decisions) 69 | `-8ad07`, `-f1910` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-063bf`, `-932cc` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-7bdb5` |  |  |

## dialog

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `dialog-7af5b` | height | open · popup | 305px → 331px | The same | **Fixed.** Both sites measure the same. The edge was 2px of it ([#1543](https://github.com/janhesters/remixcn/issues/1543)), Field's gaps 16px ([#1499](https://github.com/janhesters/remixcn/issues/1499)) and the inputs 8px ([#1491](https://github.com/janhesters/remixcn/issues/1491)). [Dialog](../../../dialog.md#where-the-forms-height-comes-from) | [#1543](https://github.com/janhesters/remixcn/issues/1543), [#1499](https://github.com/janhesters/remixcn/issues/1499), [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `dialog-b27f8` | height | open · input | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `dialog-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `dialog-dc674` | height | open · popup | 345px → 371px | The same | **Fixed.** Both sites measure the same. The edge was 2px of it ([#1543](https://github.com/janhesters/remixcn/issues/1543)), Field's gaps 16px ([#1499](https://github.com/janhesters/remixcn/issues/1499)) and the inputs 8px ([#1491](https://github.com/janhesters/remixcn/issues/1491)). [Dialog](../../../dialog.md#where-the-forms-height-comes-from) | [#1543](https://github.com/janhesters/remixcn/issues/1543), [#1499](https://github.com/janhesters/remixcn/issues/1499), [#1491](https://github.com/janhesters/remixcn/issues/1491) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-bd267`, `-3ab7e` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-b292d`, `-d55d5` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-5af02`, `-bf7ab`, `-a2146`, `-18626`, `-5a1cc` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-6cfec` | `-8b93e`, `-ede42`, `-6c92d`, `-c802b`, `-5509a` |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-f2a4f` |  |  |
| RemixCN's header keeps room for the close button in the corner, so a long title never runs under it. |  |  | `-b995c` |  |
| RemixCN draws focus as an outline, so shadcn's focus shadow is absent. The 1px shadow left is the control's own at rest, a Nova migration difference with a row of its own. | [row](../../../prior-decisions.md#decisions) 5 | `-a8ad8`, `-373fe` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-5327b`, `-8ed6d` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-bcc78` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| box-shadow | open · popup | Both, light | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px → rgba(10, 10, 10, 0.1) 0px 0px 0px 1px | **Kept.** The same ring. Its color comes from the text color, [row](../../../prior-decisions.md#decisions) 8 |
| padding | open · input | Both | 4px 10px → 0px 10px | **Kept.** Input's own. The field is 32px tall on both. [#1477](https://github.com/janhesters/remixcn/issues/1477) owns it |
| box-shadow | open · input | Both, light | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| box-shadow | open · input | Both, dark | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |

## drawer

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `drawer-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| shadcn's page renders this demo in its Rhea style, not in Nova, so this value is no Nova target. Take Nova's from the component's own source in shadcn's base-nova registry, which the record's note links. | [row](../../../prior-decisions.md#decisions) 38 | `-15a20`, `-a626a`, `-7af5b`, `-ba681`, `-d0001`, `-d7741`, `-cd992`, `-b8aab`, `-d7d0f`, `-975b8`, `-a22cc`, `-43548`, `-33faf`, `-a15c3`, `-25ed1`, `-c2f31`, `-dc674`, `-465bc`, `-e9ef4`, `-dfe2e`, `-376f4`, `-55166`, `-504fb` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-37df4` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-98965`, `-bf7ab`, `-a2146`, `-7cea8`, `-a067f`, `-eea30` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-f2a4f` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-cea5b` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-de724` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | open · popup | 390 | 625px → 552px | **Kept.** shadcn's page draws its Rhea style, with larger parts, [row](../../../prior-decisions.md#decisions) 38 |
| height | open · content | 390 | 611px → 539px | **Kept.** shadcn's page draws its Rhea style, with larger parts, [row](../../../prior-decisions.md#decisions) 38 |

## dropdown-menu

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `dropdown-menu-7af5b` | height | open · popup | 339px → 295px | 339px → 294px | **Kept.** The menu takes the room its trigger's place on the page leaves. With the same room it's 2px taller, for its border, [row](../../../prior-decisions.md#decisions) 10. [Dropdown Menu](../../../dropdown-menu.md#nova-comparison) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `dropdown-menu-2c464` | padding | open · shortcut | 0px → 0px 0px 0px 8px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `dropdown-menu-39795` | padding | open · submenu | 4px 6px → 4px 28px 4px 6px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `dropdown-menu-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `dropdown-menu-dc674` | height | open · popup | 339px → 223.13px | 339px → 230.13px | **Kept.** The menu takes the room its trigger's place on the page leaves. With the same room it's 2px taller, for its border, [row](../../../prior-decisions.md#decisions) 10. [Dropdown Menu](../../../dropdown-menu.md#nova-comparison) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-57938`, `-21318` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-4898d`, `-b6c3a` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-5a4db`, `-bf7ab`, `-a2146`, `-7cea8`, `-bfad4`, `-1cef6` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-904cd` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a`, `-c36b5` |  |  |
| RemixCN draws the same 1px line as a border, which forced colors keeps. shadcn fills a 1px box. | [row](../../../prior-decisions.md#decisions) 10 | `-8a8fa`, `-e612d`, `-4eb46`, `-bf709`, `-1bb30` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-8ed6d`, `-88215` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-d5900` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-acb22` |  |  |
| RemixCN also outlines the item that has the keyboard's focus, which forced colors keeps. shadcn only fills it. |  | `-5a8ba` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | open · popup | 1280 | 339px → 294px | **Kept.** The room its trigger's place on the page leaves, and 2px of border, [row](../../../prior-decisions.md#decisions) 10 |
| height | open · popup | 390 | 339px → 230.13px | **Kept.** The room its trigger's place on the page leaves, and 2px of border, [row](../../../prior-decisions.md#decisions) 10 |

## hover-card

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `hover-card-317da` | height | open · popup | 104px → 118px | 104px → 106px | **Kept.** Only the 1px border on each side is left, [row](../../../prior-decisions.md#decisions) 10 | [#1489](https://github.com/janhesters/remixcn/issues/1489) |
| `hover-card-36880` | padding | open · popup | 10px → 16px | The same | **Fixed.** Both sites measure the same | [#1489](https://github.com/janhesters/remixcn/issues/1489) |
| `hover-card-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-79dcb` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-b65c4`, `-10cdf` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-475fc`, `-5bb9d`, `-bf7ab`, `-cd29c`, `-f9c71`, `-bbbe4`, `-bcf8c` |  |  |
| RemixCN stacks the card's content in a wrapper inside the card, which has the gap. shadcn's card stacks it itself. |  | `-1f794` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-f603a`, `-dbfe8` |  |  |
| A click opens RemixCN's card as well, so it works for people who can't hover. shadcn's opens on hover and focus alone. |  | `-5bf74`, `-b7efe`, `-fa1ec` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-140a6` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-ac7ef` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | open · popup | Both | 104px → 106px | **Kept.** The 1px border on each side, [row](../../../prior-decisions.md#decisions) 10 |

## menubar

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `menubar-16a3c` | height | rest · bar; * except rest · bar | 32px → 38px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-8803b` | padding | rest · bar; * except rest · bar | 3px → 4px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-68fd9` | gap | rest · bar; * except rest · bar | 2px → 4px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-b6edc` | background-color | rest · bar; * except rest · bar | transparent → rgb(255, 255, 255) | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-f88d6` | box-shadow | rest · bar; * except rest · bar | none → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-627e1` | height | rest · trigger; open · open trigger; 4 more | 24px → 28px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-834ad` | padding | rest · trigger; open · open trigger; 1 more | 2px 6px → 4px 8px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-c4304` | border-radius | rest · trigger; open · open trigger; 1 more | 6px → 8px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-317da` | height | open · popup | 186px → 168px | 186px → 188px | **Kept.** Only the 1px border on each side is left, [row](../../../prior-decisions.md#decisions) 10 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-2c464` | padding | open · shortcut | 0px → 0px 0px 0px 8px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-39795` | padding | open · submenu | 4px 6px → 4px 28px 4px 6px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-93ade` | target height | * except RTL · control | 24px → 28px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-70dbd` | height | RTL · trigger: الملفات الشخصية | 24px → 28px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-47bf0` | background-color | rest · bar; * except rest · bar | transparent → rgb(10, 10, 10) | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `menubar-70aa5` | height | RTL · trigger: الملفات الشخصية | 44px → 28px | 44px → 24px | **Kept.** The label takes one line, as it did on shadcn's page at 1280. At 390 shadcn's Arabic web font is too wide for one line, [row](../../../prior-decisions.md#decisions) 9 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-2529d`, `-3c094` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-7251c`, `-729a9` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-98965`, `-bf7ab`, `-7cea8`, `-5a1cc` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-904cd` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a`, `-c36b5` |  |  |
| RemixCN draws the same 1px line as a border, which forced colors keeps. shadcn fills a 1px box. | [row](../../../prior-decisions.md#decisions) 10 | `-8a8fa`, `-e612d`, `-4eb46`, `-bf709`, `-1bb30` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-c2c9b` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-8def4`, `-b2ded`, `-24619`, `-6b4e2`, `-e71f2`, `-ec111` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-99df3` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | open · popup | Both | 186px → 188px | **Kept.** The 1px border on each side, [row](../../../prior-decisions.md#decisions) 10 |
| target width | RTL · control: ملف | Both | 41px → 32px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |
| target height | RTL · control: ملف; RTL · control: تعديل; 1 more | Both | 30px → 24px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |
| target width | RTL · control: الملفات الشخصية | 1280 | 116px → 97px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |
| target height | RTL · control: الملفات الشخصية | 1280 | 30px → 24px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |
| height | RTL · trigger: الملفات الشخصية | 390 | 44px → 24px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |
| target width | RTL · control: الملفات الشخصية | 390 | 113px → 97px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |
| target height | RTL · control: الملفات الشخصية | 390 | 50px → 24px | **Kept.** The same 24px button. shadcn's Arabic web font is wider and taller than its line, so its letters take a press above and below it, [row](../../../prior-decisions.md#decisions) 9 |

## navigation-menu

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `navigation-menu-1829f` | padding | rest · trigger; open · open trigger; 2 more | 6px 10px → 8px 32px 8px 16px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-e10aa` | gap | rest · trigger; open · open trigger; 4 more | 0px → 6px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-2a27a` | padding | rest · link; Lead preview · link: Docs; 1 more | 6px 10px → 8px 16px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-0318e` | gap | rest · link; open · link; 2 more | 8px → 6px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-6cfec` | box-shadow | open · popup | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(10, 10, 10, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | **Kept.** The same shadow. Its color comes from the text color, [row](../../../prior-decisions.md#decisions) 8 | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-2c72a` | padding | Lead preview · trigger: Components | 6px 10px → 8px 32px 8px 16px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-72fde` | gap | Lead preview · trigger: Components; RTL · trigger: المكونات | 0px → 6px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-07865` | padding | RTL · trigger: البدء; RTL · trigger: مع أيقونة | 6px 10px → 8px 16px 8px 32px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-ed9f8` | padding | RTL · trigger: المكونات | 6px 10px → 8px 16px 8px 32px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-5509a` | box-shadow | open · popup | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| `navigation-menu-8f230` | height | rest · root; rest · list; 2 more | 36px → 72px | The same | **Fixed.** Both sites measure the same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-ca998`, `-3a376` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-f9ed2`, `-bbadf`, `-77755`, `-73970`, `-21855` |  |  |
| The mixin draws the icon in its host's own pseudo-element, so the caller needs no icon element: the color is a background behind the icon's mask, and the host reserves room for it with padding. shadcn renders an svg. |  | `-64317`, `-56489`, `-b284d`, `-896c0`, `-50d5c`, `-cf60a`, `-94118`, `-d343e`, `-f1992`, `-1d412`, `-7803c`, `-964bf`, `-4c72c`, `-710eb` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-f797a`, `-00f70`, `-2fee9`, `-9d09d`, `-24608`, `-dde62`, `-ce1b8`, `-b6c9d` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 |  | `-42d4d`, `-af19f`, `-deabc` |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 |  | `-8b93e`, `-ede42`, `-6c92d`, `-c802b` |  |
| A transparent border or outline that shows only in forced colors, where the fill disappears. | [row](../../../prior-decisions.md#decisions) 95 |  | `-ec9f4`, `-b8ee4`, `-40c3b` |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-7b0a7`, `-f6ebc`, `-3ca9d` |  |  |
| RemixCN keeps the focus on the control that opened the list and names the current option with aria-activedescendant. shadcn's moves the focus into the list. Opening, moving, choosing and closing work with the same keys. | [row](../../../prior-decisions.md#decisions) 70 |  | `-bbea2`, `-4159c` |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  |  | `-829d8`, `-11dbb` |  |
| RemixCN's button submits its form, and the browser brings the focus to the first field that still needs a value. shadcn's button does nothing. |  |  | `-2320e`, `-a3860` |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-d39a3` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| font-size | open · popup; open · content | 1280 | 16px → 15px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |
| box-shadow | open · popup | Both, light | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(10, 10, 10, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | **Kept.** The same ring. Its color comes from the text color, [row](../../../prior-decisions.md#decisions) 8 |
| font-size | open · popup; open · content | 390 | 16px → 18.9px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |

## pagination

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `pagination-7a959` | focus order | Icons Only · example | 1, 2, 3 → 1, 2, 4 | 1, 2, 3 → 1, 2, 4 | **Kept.** The demo starts on its first page, so the link to the previous one is off: Tab skips it and it shows the default cursor. [Pagination](../../../pagination.md#findings) | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-9a36f` | pressed | Icons Only · control: Rows per page | no change → border-color rgb(161, 161, 161) | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-274eb` | click | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → opens, now expanded, value 25; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now, and the list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-b5369` | outside click | Icons Only · control: Rows per page | closes, now collapsed; focus on itself → closes, now collapsed, value 25; focus on nothing | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-af486` | edge click | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → opens, now expanded, value 25; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now, and the list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-ff1ad` | Space | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → opens, now expanded, value 25; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now, and the list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-66ca2` | Escape after Space | Icons Only · control: Rows per page | closes, now collapsed; focus on itself → closes, now collapsed, value 25; focus on itself | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-427f7` | Enter | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → opens, now expanded, value 25; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now, and the list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-f2cc1` | Escape after Enter | Icons Only · control: Rows per page | closes, now collapsed; focus on itself → closes, now collapsed, value 25; focus on itself | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-5ab2e` | ArrowDown | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → now collapsed, value 50; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now, and the list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-95230` | Escape after ArrowDown | Icons Only · control: Rows per page | closes, now collapsed; focus on itself → not there | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-815f1` | ArrowRight | Icons Only · control: Rows per page | nothing; focus on itself → now collapsed, value 100; focus on itself | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-f08dd` | cursor | Icons Only · control: Go to previous page | pointer → default | pointer → default | **Kept.** The demo starts on its first page, so the link to the previous one is off: Tab skips it and it shows the default cursor. [Pagination](../../../pagination.md#findings) | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `pagination-49954` | pressed | Icons Only · control: Rows per page | background-color rgba(255, 255, 255, 0.04) → border-color rgb(115, 115, 115) | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-9c958` | line-height | Lead preview · root: 1 2 3 More pages; RTL · root: ١ ٢ ٣ More pages; 2 more | 20px → 0px | The same | **Fixed.** Both sites measure the same | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-09504` | height | Simple · root: 1 2 3 4 5; Simple · content: 1 2 3 4 5 | 34px → 32px | The same | **Fixed.** Both sites measure the same | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `pagination-97d0c` | tap | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → opens, now expanded, value 25; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now. The focus stays on the control, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-e3301` | edge tap | Icons Only · control: Rows per page | opens, now expanded; focus on the popup → opens, now expanded, value 25; focus on itself | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The example shows Select now. The focus stays on the control, [row](../../../prior-decisions.md#decisions) 70 | [#1545](https://github.com/janhesters/remixcn/issues/1545) |
| `pagination-8f755` | height | RTL · root: ١ ٢ ٣ More pages; RTL · content: ١ ٢ ٣ More pages | 35.08px → not there | Not measured: the part isn't on both pages, or has no element | **Open.** The capture finds no matching part in RemixCN's list. [Measured on both sites](../../../evidence/family/1478/family.md): 35.08px → 39px on a phone, in light and dark. Finding 6 of [this batch](../../../batches/1478/README.md#what-needs-a-repair) | [#1590](https://github.com/janhesters/remixcn/issues/1590) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN hides this visible label with a text size of 0, so its words stay in the link for assistive technology. shadcn wraps them in a hidden element or names the link. |  | `-16441`, `-589ae`, `-2696a` | `-95dee`, `-7f587` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-ab0fc`, `-836de`, `-aeb90`, `-46962`, `-284c3`, `-3d29c` |  |  |
| The mixin draws the icon in its host's own pseudo-element, so the caller needs no icon element: the color is a background behind the icon's mask, and the host reserves room for it with padding. shadcn renders an svg. |  | `-3142a`, `-d8f86`, `-77e1a`, `-a5829`, `-286a4`, `-4885b`, `-d2f32`, `-e05d5`, `-65ed1`, `-ddfc8`, `-0677e`, `-bd0c7`, `-77435` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-4fc2a` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-d663e`, `-2a1b6`, `-ac124`, `-3d780`, `-f32e8`, `-b0898`, `-4e000`, `-44585` |  |  |
| shadcn also colors the border with --ring on focus. RemixCN's outline marks focus, so the border keeps its color or takes RemixCN's --ring, which is darker in light for 3:1 contrast. | [row](../../../prior-decisions.md#decisions) 5 | `-4b419` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-db82c`, `-64cbe`, `-da6e9` |  |  |
| On one of the two sites this part holds no words itself, since another element inside it or beside it does, so it has no text style to compare. |  | `-65025`, `-ec52b`, `-9659f`, `-9062e`, `-66a4a`, `-097e7`, `-4eb36`, `-82119`, `-993ff`, `-d4401`, `-d8189`, `-548bd` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-a2be0`, `-58c69`, `-3de4b` |  |  |
| RemixCN's demo starts on its first page, so the link to the previous one is off and takes no focus. shadcn's demo links to # on every page. |  | `-1030f`, `-694fe`, `-09706`, `-c6818`, `-62000`, `-5905b`, `-c5e3e`, `-da959`, `-c9785`, `-249bf`, `-21246`, `-b29fe` |  | `-d93cc`, `-48b63`, `-a1b00`, `-04ab6` |
| RemixCN's example shows this part and shadcn's doesn't. |  | `-eb6e3` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| click | Icons Only · control: Rows per page | 1280 | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |
| edge click | Icons Only · control: Rows per page | 1280, light | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |
| Space | Icons Only · control: Rows per page | 1280 | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |
| Enter | Icons Only · control: Rows per page | 1280, light | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |
| ArrowDown | Icons Only · control: Rows per page | 1280, light | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |
| height | * except Simple, RTL · root; * except Simple, RTL · content | 390 | 34.08px → 39px | **Open.** The hidden labels move the links' baseline, so the list is 4.92px taller on a phone. Finding 6 of [this batch](../../../batches/1478/README.md#what-needs-a-repair), which [#1590](https://github.com/janhesters/remixcn/issues/1590) owns |
| line-height | * except Simple · previous; * except Simple · next; 3 more | 390 | not there → 20px | **Kept.** The hidden label of a link that shows only its icon on a phone. It draws no text |
| tap | Icons Only · control: Rows per page | 390 | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |
| edge tap | Icons Only · control: Rows per page | 390, light | opens, now expanded; focus on the popup → opens, now expanded; focus on itself | **Kept.** The list opens the same way. The focus stays on the control, which names the current option, [row](../../../prior-decisions.md#decisions) 70 |

## popover

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `popover-317da` | height | open · popup | 230px → 260px | 230px → 232px | **Kept.** Only the 1px border on each side is left, [row](../../../prior-decisions.md#decisions) 10 | [#1489](https://github.com/janhesters/remixcn/issues/1489) |
| `popover-36880` | padding | open · popup | 10px → 16px | The same | **Fixed.** Both sites measure the same | [#1489](https://github.com/janhesters/remixcn/issues/1489) |
| `popover-1f794` | gap | open · popup | 10px → 16px | The same | **Fixed.** Both sites measure the same | [#1489](https://github.com/janhesters/remixcn/issues/1489) |
| `popover-b27f8` | height | open · input | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `popover-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `popover-2a740` | line-height | Align · root | 22.4px → 18.2857px | The same | **Fixed.** Both sites measure the same | [#1489](https://github.com/janhesters/remixcn/issues/1489) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-18942`, `-b610a` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-bcd6c`, `-10cdf` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-475fc`, `-6de33`, `-bf7ab`, `-cd29c`, `-8c40a`, `-5a1cc` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-8b93e`, `-ede42`, `-6c92d`, `-6cfec`, `-c802b`, `-5509a` |  |  |
| RemixCN draws focus as an outline, so shadcn's focus shadow is absent. The 1px shadow left is the control's own at rest, a Nova migration difference with a row of its own. | [row](../../../prior-decisions.md#decisions) 5 | `-a8ad8`, `-373fe` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-8bad3` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-140a6` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-aabba` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| height | open · popup | Both | 230px → 232px | **Kept.** The 1px border on each side, [row](../../../prior-decisions.md#decisions) 10 |
| padding | open · input | Both | 4px 10px → 0px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| box-shadow | open · input | Both, light | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| padding | Align · root | Both | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| box-shadow | open · input | Both, dark | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |

## scroll-area

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 | `-0de2c`, `-dfd68` | `-a5e07`, `-746c3` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-b0779`, `-d3f2c` |  |  |
| RemixCN draws the same 1px line as a border, which forced colors keeps. shadcn fills a 1px box. | [row](../../../prior-decisions.md#decisions) 10 | `-5ea0f`, `-719b3`, `-48793`, `-56af7`, `-4594c` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-4948f`, `-2066c`, `-50163`, `-6aaf2` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-c6b01` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-12afe` |  |  |
| RemixCN draws the same hairline as a real 1px border, which forced colors keeps. shadcn draws it as a shadow. | [row](../../../prior-decisions.md#decisions) 10 | `-b955d` |  |  |

## sheet

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `sheet-7a9c8` | height | open · header | 98px → 102px | The same | **Fixed.** Both sites measure the same | [#1506](https://github.com/janhesters/remixcn/issues/1506) |
| `sheet-1d811` | gap | open · header | 2px → 6px | The same | **Fixed.** Both sites measure the same | [#1506](https://github.com/janhesters/remixcn/issues/1506) |
| `sheet-b27f8` | height | open · input | 32px → 36px | The same | **Fixed.** Both sites measure the same | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| `sheet-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-d2eb8`, `-3ab7e` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-e163b`, `-c9997` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-b2ef5`, `-5af02`, `-bf7ab`, `-a2146`, `-18626`, `-5a1cc` |  |  |
| RemixCN sets the 14px text size on the container, shadcn on each part that holds text. Those parts have the same size, so nothing paints differently. |  | `-f2a4f` |  |  |
| RemixCN's header keeps room for the close button in the corner, so a long title never runs under it. |  |  | `-b995c` |  |
| RemixCN draws focus as an outline, so shadcn's focus shadow is absent. The 1px shadow left is the control's own at rest, a Nova migration difference with a row of its own. | [row](../../../prior-decisions.md#decisions) 5 | `-a8ad8`, `-373fe` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-5327b`, `-8ed6d` |  |  |
| The close button takes the panel's background, so content that scrolls under it doesn't show through. |  | `-46342`, `-b9422` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-4cb5a` |  |  |
| The room for the close button makes the description wrap onto one more line on a phone. |  |  | `-07720`, `-8b05e` |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| padding | open · input | Both | 4px 10px → 0px 10px | **Kept.** Input's own. The field is 32px tall on both. [#1477](https://github.com/janhesters/remixcn/issues/1477) owns it |
| box-shadow | open · input | Both, light | rgba(161, 161, 161, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |
| box-shadow | open · input | Both, dark | rgba(116, 116, 116, 0.5) 0px 0px 0px 3px → none | **Kept.** The field has the focus, drawn as an outline, [row](../../../prior-decisions.md#decisions) 5 |

## sidebar

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `sidebar-b171a` | height | rest · group; Lead preview · group: #1 | 272px → 284px | The same | **Fixed.** Both sites measure the same | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-4fed5` | gap | rest · group label; Lead preview · group label | 0px → 8px | The same | **Fixed.** Both sites measure the same | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-abfda` | font-weight | Lead preview · team switcher: shadcn m@example.com; Lead preview · footer: shadcn m@example.com | 500 → 400 | 500 → 400 | **Kept.** The capture reads the account's initials, which stand where shadcn has a photo, [row](../../../prior-decisions.md#decisions) 111. The name and address match. [Batch 1507](../../../batches/1507/shared-records.md) | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-dc557` | line-height | Lead preview · team switcher: shadcn m@example.com; Lead preview · footer: shadcn m@example.com | 17.5px → 20px | 17.5px → 20px | **Kept.** The capture reads the account's initials, which stand where shadcn has a photo, [row](../../../prior-decisions.md#decisions) 111. The name and address match. [Batch 1507](../../../batches/1507/shared-records.md) | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-9a940` | color | Lead preview · team switcher: shadcn m@example.com; Lead preview · footer: shadcn m@example.com | rgb(0, 0, 0) → rgb(115, 115, 115) | rgb(0, 0, 0) → rgb(115, 115, 115) | **Kept.** The capture reads the account's initials, which stand where shadcn has a photo, [row](../../../prior-decisions.md#decisions) 111. The name and address match. [Batch 1507](../../../batches/1507/shared-records.md) | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-28d12` | height | Lead preview · group: #2 | 176px → 188px | The same | **Fixed.** Both sites measure the same | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-6010b` | padding | Lead preview · menu button: Design Engineering; Lead preview · menu button: Sales & Marketing; 1 more | 8px 32px 8px 8px → 6px 32px 6px 8px | 8px 32px 8px 8px → 6px 32px 6px 8px | **Kept.** Rows are 32px tall on both. The smaller padding lets a long label wrap inside its row, [row](../../../prior-decisions.md#decisions) 89 | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-d318f` | cursor | Lead preview · control: Acme Inc Enterprise; Lead preview · control: Playground; 9 more | default → pointer | The same | **Fixed.** Both sites measure the same | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-ebb99` | color | Lead preview · team switcher: shadcn m@example.com; Lead preview · footer: shadcn m@example.com | rgb(250, 250, 250) → rgb(161, 161, 161) | rgb(250, 250, 250) → rgb(161, 161, 161) | **Kept.** The capture reads the account's initials, which stand where shadcn has a photo, [row](../../../prior-decisions.md#decisions) 111. The name and address match. [Batch 1507](../../../batches/1507/shared-records.md) | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-62dc7` | hover | Lead preview · control: Toggle Sidebar (2) | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) → background-color rgba(38, 38, 38, 0.5) | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) → background-color rgba(38, 38, 38, 0.5) | **Fixed.** Both paint rgb(38, 38, 38) at 50% behind rgb(250, 250, 250) text. shadcn's text changes to that color on hover, RemixCN's has it at rest. [Batch 1507](../../../batches/1507/shared-records.md) | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| `sidebar-576c0` | cursor | Lead preview · control: Toggle Sidebar | default → pointer | The same | **Fixed.** Both sites measure the same | [#1507](https://github.com/janhesters/remixcn/issues/1507) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's docs show the demo inside a 576px tall preview. shadcn's stands alone and fills the window. |  | `-03b55`, `-86af4` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-d3eaf`, `-b2871`, `-d499e` |  |  |
| RemixCN sets the button's 32px as a minimum height with 6px of block padding, so a wrapped label has room. It's as tall as shadcn's. |  | `-ea593`, `-3e52e` |  |  |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-3406c` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-e2ef4`, `-cbeab`, `-b2ef5`, `-98965`, `-dc8d7`, `-3c4a4`, `-c4cd3`, `-296d9`, `-b68b1`, `-a2146`, `-7cea8`, `-598b9`, `-68346`, `-f52cc`, `-62cf7`, `-36b87` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-16a44`, `-84d26` |  |  |
| On a phone, the folded code covers the end of this taller demo on shadcn's page, so the control takes no tap there. RemixCN's preview is as tall as its demo. |  | `-0a4a0` |  |  |
| A press works on an area of the same size. Only the box around it is larger, so the area starts elsewhere in it. |  | `-b4e4c` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-6463f`, `-24d73`, `-68a5f`, `-d74b9`, `-016ee` |  |  |
| A press works on a larger area than at shadcn, which is easier to hit and takes nothing away. |  | `-ac102` |  |  |
| shadcn's demo is a page of its own, as tall as the window. RemixCN's preview is 576px tall, and so is the rail. |  | `-ec718` |  |  |
| The action does the same, and RemixCN's control also tells assistive technology its new state. | [row](../../../prior-decisions.md#decisions) 151 | `-25282`, `-37b9c`, `-c4de8` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| font-size | rest · sidebar; rest · header; 3 more | 1280 | 16px → 15px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |
| font-size | rest · inset | 390 | 16px → 18.9px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |

## tabs

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `tabs-afab7` | height | rest · root; Lead preview · root: #1 | 174px → 176px | 174px → 176px | **Kept.** The Card in the panel draws its edge as a 1px border on each side, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-4219e` | height | rest · selected; rest · tab; 2 more | 25px → 26px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-c9330` | height | rest · panel; Lead preview · panel: #1 | 134px → 136px | 134px → 136px | **Kept.** The Card in the panel draws its edge as a 1px border on each side, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-3cfe2` | cursor | * except Disabled · control; Disabled · control: Home | default → pointer | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-b628e` | target beyond box | Vertical · control | 0px 3px 0px 0px → 0px 0px 0px 0px | 0px 3px 0px 0px → 0px 3px 0px 4px | **Fixed.** A press works 3px before the tab, as at shadcn, and 4px after it too | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-32812` | ArrowRight | Vertical · control: Account | nothing; focus on Password → nothing; focus on itself | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-2f5a0` | ArrowRight | Vertical · control: Password | nothing; focus on Notifications → nothing; focus on itself | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-66412` | ArrowRight | Disabled · control: Home | nothing; focus on Disabled → nothing; focus on itself | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-f7d2a` | focus ring | Disabled · control: Disabled | outline 1px solid rgb(161, 161, 161) offset 0px; shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → takes no focus | outline 1px solid rgb(161, 161, 161) offset 0px; shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(10, 10, 10) offset 2px | **Fixed, then kept.** The disabled tab takes focus now, as at shadcn. Its focus is an outline, [row](../../../prior-decisions.md#decisions) 5 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-24619` | target beyond box | RTL · control | 3px 0px 4px 0px → 0px 0px 0px 0px | The same | **Fixed.** Both sites measure the same | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-0c81e` | focus ring | Disabled · control: Disabled | outline 1px solid rgb(115, 115, 115) offset 0px; shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → takes no focus | outline 1px solid rgb(115, 115, 115) offset 0px; shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(250, 250, 250) offset 2px | **Fixed, then kept.** The disabled tab takes focus now, as at shadcn. Its focus is an outline, [row](../../../prior-decisions.md#decisions) 5 | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-2f4af` | height | rest · root; Lead preview · root: #1 | 214px → 216px | 214px → 240px | **Kept.** The Card's border takes 2px, and the list's second line on a phone 24px. The list wraps so that every tab stays inside a narrow box. shadcn's is 305px wide in its 260px box | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| `tabs-bd9d9` | height | rest · panel; Lead preview · panel: #1 | 174px → 176px | 174px → 176px | **Kept.** The Card in the panel draws its edge as a 1px border on each side, [row](../../../prior-decisions.md#decisions) 10. [Card](../../../batches/1536/README.md) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| This part sets no text size and inherits the docs page's: 15px on a wide window and 18.9px on a phone at shadcn. Parts that hold text set their own size, and each has a row of its own where it differs. | [row](../../../prior-decisions.md#decisions) 40 |  | `-ca998`, `-3a376` |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-cdcc8`, `-a7337` |  |  |
| shadcn also colors the border with --ring on focus. RemixCN's outline marks focus, so the border keeps its color or takes RemixCN's --ring, which is darker in light for 3:1 contrast. | [row](../../../prior-decisions.md#decisions) 5 | `-808ed` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-27ca7`, `-092b3`, `-d22e9`, `-e44dd`, `-551a3`, `-bbe51`, `-fc2bd`, `-4b172`, `-cd5b9`, `-2e6e0`, `-d7604` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-13d14`, `-4b37f`, `-106d0` |  |  |
| RemixCN's button submits its form, and the browser brings the focus to the first field that still needs a value. shadcn's button does nothing. |  | `-ee253`, `-76f09` |  |  |
| shadcn's disabled control lets the pointer through, and RemixCN's takes it. A press does nothing on either, and the cursor and the look are the same. | [row](../../../prior-decisions.md#decisions) 15 | `-664e3`, `-654c5`, `-6ff6f`, `-2c555`, `-a1af9`, `-dffdc`, `-f6892` |  | `-de49d` |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  |  | `-79710` |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-3c11a` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| line-height | * except Vertical · root; * except Vertical · list; 2 more | Both | 20px → 19px | **Kept.** The box holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |
| target height | Lead preview · control | 1280 | 25px → 33px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| target beyond box | Lead preview · control | 1280 | 0px 0px 0px 0px → 4px 0px 4px 0px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| target height | Line · control; Disabled · control: Home; 1 more | Both | 25px → 33px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| target beyond box | Line · control; Disabled · control: Home; 1 more | Both | 0px 0px 0px 0px → 4px 0px 4px 0px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| target beyond box | Vertical · control | Both | 0px 3px 0px 0px → 0px 3px 0px 4px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| focus ring | Disabled · control: Disabled | Both, light | outline 1px solid rgb(161, 161, 161) offset 0px; shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) → outline 2px solid rgb(10, 10, 10) offset 2px | **Kept.** The disabled tab takes focus now, as at shadcn. Its focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| target height | Disabled · control: Disabled | Both | not there → 33px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| target beyond box | Disabled · control: Disabled | Both | not there → 4px 0px 4px 0px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| focus ring | Disabled · control: Disabled | Both, dark | outline 1px solid rgb(115, 115, 115) offset 0px; shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) → outline 2px solid rgb(250, 250, 250) offset 2px | **Kept.** The disabled tab takes focus now, as at shadcn. Its focus is an outline, [row](../../../prior-decisions.md#decisions) 5 |
| height | rest · root; Lead preview · root: #1 | 390 | 214px → 240px | **Kept.** The list wraps onto a second line, so every tab stays inside the 260px box. shadcn's list is 305px wide there and sticks out of it |
| height | rest · list; Lead preview · list: #1 | 390 | 32px → 56px | **Kept.** The list wraps onto a second line, so every tab stays inside the 260px box. shadcn's list is 305px wide there and sticks out of it |
| target height | Lead preview · control | 390 | 25px → 29px | **Kept.** The list wraps onto a second line, so every tab stays inside the 260px box. shadcn's list is 305px wide there and sticks out of it |
| target beyond box | Lead preview · control: Overview; Lead preview · control: Analytics; 1 more | 390 | 0px 0px 0px 0px → 4px 0px 0px 0px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |
| target width | Lead preview · control: Settings | 390 | 71px → 254px | **Kept.** The list wraps onto a second line, so every tab stays inside the 260px box. shadcn's list is 305px wide there and sticks out of it |
| target beyond box | Lead preview · control: Settings | 390 | 0px 0px 0px 0px → 0px 0px 4px 0px | **Kept.** A press works a few pixels above and below the tab too, so it is easier to hit |

## toast

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `toast-a1903` | cursor | * · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-79dcb` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-a10ea` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-475fc`, `-5bb9d`, `-bf7ab`, `-cd29c`, `-f9c71`, `-5a1cc` |  |  |
| RemixCN's small button keeps 2px of block padding, so a label that wraps has room. It's as tall as shadcn's. |  | `-f1419` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-8bad3` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-c80c6` |  |  |

| No row records | Where | Size | shadcn → RemixCN | Disposition |
| --- | --- | --- | --- | --- |
| font-size | open · toast | 1280 | 16px → 15px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |
| padding | open · action | Both | 0px 10px → 1px 10px | **Kept.** Button's padding: a label that wraps has room, and the button is as tall as shadcn's, [row](../../../prior-decisions.md#decisions) 14 |
| font-size | open · toast | 390 | 16px → 18.9px | **Kept.** The box inherits the docs page's size and holds no text of its own, [row](../../../prior-decisions.md#decisions) 40 |

## tooltip

| Fix row | What | Where | Recorded | Now | Disposition | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| `tooltip-9f015` | cursor | * except Disabled Button · control | default → pointer | The same | **Fixed.** Both sites measure the same | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| `tooltip-7e969` | focus order | Disabled Button · example | none → 1 | none → 1 | **Kept.** Tab reaches the disabled button, so the keyboard can read its tooltip, [row](../../../prior-decisions.md#decisions) 81 | [#1489](https://github.com/janhesters/remixcn/issues/1489) |

| Kept: the recorded reason | Decision | Still differ | Match now | Not measured |
| --- | --- | --- | --- | --- |
| RemixCN's buttons keep block padding, so a label that wraps with large text has room. They're as tall as shadcn's at rest. | [row](../../../prior-decisions.md#decisions) 14 | `-cc399`, `-60d21` |  |  |
| shadcn's docs load the Geist fonts. RemixCN names Inter, the default look's font, first and loads none, so the capture gives it the pinned Inter file. Text without glyphs in those fonts, such as Arabic, and code take each page's next font. | [row](../../../prior-decisions.md#decisions) 9 | `-611e5`, `-10cdf` |  |  |
| RemixCN draws focus as a 2px outline in --ring with a 2px offset, which forced colors keeps. shadcn draws a translucent 3px shadow, which forced colors drops. | [row](../../../prior-decisions.md#decisions) 5 | `-475fc`, `-5bb9d`, `-00dc2`, `-cd29c`, `-f9c71`, `-78479` |  |  |
| shadcn's docs site sets its own theme colors over the Neutral theme: a pure black light --primary and --foreground, a lighter dark --accent and blue chart colors. RemixCN draws the Neutral theme's own values. | [row](../../../prior-decisions.md#decisions) 8 | `-ad309`, `-ec7d8` |  |  |
| A transparent border or outline that shows only in forced colors, where the fill disappears. | [row](../../../prior-decisions.md#decisions) 95 | `-b3221` |  |  |
| shadcn's trigger is a span around the disabled button. RemixCN's trigger is the button itself, so its own border, fill, size and presses count here. |  | `-00322`, `-e5c99`, `-b1391`, `-c0335`, `-7d885`, `-6dab3`, `-2e4c1`, `-d9787`, `-58af9`, `-a5642`, `-918ba`, `-dd754`, `-923e6`, `-9f105`, `-e3326`, `-a77ea`, `-38c83`, `-8feff`, `-29774`, `-ab3af`, `-79cab`, `-31470` |  | `-c02ea` |
| A press or Enter on its trigger closes an open tooltip on both sites. Only here RemixCN's was still open from the action before. |  | `-2e1ce`, `-60c3d` |  |  |
| RemixCN's examples use invented people, products and pictures, and name controls shadcn leaves unnamed. | [rows](../../../prior-decisions.md#decisions) 19, 21 | `-05ae5` |  |  |
| The keyboard reaches RemixCN's control here, so its state can be read. shadcn's takes no focus at this moment. | [row](../../../prior-decisions.md#decisions) 17 | `-420c8`, `-3a71e` |  |  |
| shadcn's right-to-left examples draw Arabic in a web font with taller lines and other widths. RemixCN's take the machine's own, so a control that's only as large as its words gets another size. |  | `-140a6` |  |  |
| RemixCN shows this example of its own after shadcn's. | [row](../../../prior-decisions.md#decisions) 43 | `-e2a52` |  |  |
