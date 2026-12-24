# Batch #1479: display, layout and content beside Nova

[#1479](https://github.com/janhesters/remixcn/issues/1479) compares the 25 components of this family with shadcn's live pages again, once their repairs are all on main: Alert, Aspect Ratio, Attachment, Avatar, Badge, Bubble, Card, Carousel, Chart, Code Block, Data Table, Direction, Empty, Item, Kbd, Marker, Message, Message Scroller, Progress, Resizable, Separator, Skeleton, Table, Trace and Typography. It changes no component.

**Result.** 22 components are proposed as justified and 3 as pending. [Carousel, Data Table and Trace need repairs](#what-needs-a-repair) that this comparison found, and each has an open issue. Two more repairs, one in Direction and one in Carousel, are on main since. No component counts as identical, since the text color, the font and the focus outline differ on purpose.

[The recorded comparison](../../style-differences.md#to-fix) wanted 227 differences fixed in this family:

| Differences | What became of them |
| --- | --- |
| 134 | Measure the same on both sites now |
| 11 | Are fixed too, but the capture reads them another way |
| 11 | Were never a difference: the capture compared two different parts, or couldn't press shadcn's |
| 71 | Are kept, each with a reason. One of them is fixed apart from the names of some parts |

## Evidence

Main at [`ccdd03589`](https://github.com/janhesters/remixcn/tree/ccdd03589), before Direction's repair and the one of Carousel's buttons, and shadcn's deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, on 24 December 2026 in Chromium 156, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

| Page | What it holds |
| --- | --- |
| [`rows.md`](../../evidence/family/1479/rows.md) | Every recorded Fix and Keep row of the 25 components, measured again: its value now, what becomes of it and why. Also the 275 differences no row records, each with its reason |
| [`family.md`](../../evidence/family/1479/family.md) | The [earlier decisions](../../prior-decisions.md#decisions) about these components, one step at a time on both sites: focus, edges, keys, presses, names and motion, in usual colors, forced colors and reduced motion, and what more contrast changes. Also the size of every example shadcn shows, on both sites |
| [`sizes.md`](../../evidence/family/1479/sizes.md) | Every example with [another size](#the-size-of-each-example) than shadcn's, and why |

In `family.md`, two colors count as the same when their red, green and blue are each at most 1 of 255 apart, which is rounding.

The main examples side by side, shadcn on the left:

| Components | 1280, light | 1280, dark | 390, light | 390, dark |
| --- | --- | --- | --- | --- |
| Alert, Aspect Ratio, Attachment, Avatar, Badge, Bubble | [picture](../../evidence/family/1479/pairs/demos-1-desktop-light.webp) | [picture](../../evidence/family/1479/pairs/demos-1-desktop-dark.webp) | [picture](../../evidence/family/1479/pairs/demos-1-mobile-light.webp) | [picture](../../evidence/family/1479/pairs/demos-1-mobile-dark.webp) |
| Card, Carousel, Chart, Code Block | [picture](../../evidence/family/1479/pairs/demos-2-desktop-light.webp) | [picture](../../evidence/family/1479/pairs/demos-2-desktop-dark.webp) | [picture](../../evidence/family/1479/pairs/demos-2-mobile-light.webp) | [picture](../../evidence/family/1479/pairs/demos-2-mobile-dark.webp) |
| Data Table, Direction, Empty, Item, Kbd, Marker | [picture](../../evidence/family/1479/pairs/demos-3-desktop-light.webp) | [picture](../../evidence/family/1479/pairs/demos-3-desktop-dark.webp) | [picture](../../evidence/family/1479/pairs/demos-3-mobile-light.webp) | [picture](../../evidence/family/1479/pairs/demos-3-mobile-dark.webp) |
| Message, Message Scroller, Progress, Resizable, Separator | [picture](../../evidence/family/1479/pairs/demos-4-desktop-light.webp) | [picture](../../evidence/family/1479/pairs/demos-4-desktop-dark.webp) | [picture](../../evidence/family/1479/pairs/demos-4-mobile-light.webp) | [picture](../../evidence/family/1479/pairs/demos-4-mobile-dark.webp) |
| Skeleton, Table, Trace, Typography | [picture](../../evidence/family/1479/pairs/demos-5-desktop-light.webp) | [picture](../../evidence/family/1479/pairs/demos-5-desktop-dark.webp) | [picture](../../evidence/family/1479/pairs/demos-5-mobile-light.webp) | [picture](../../evidence/family/1479/pairs/demos-5-mobile-dark.webp) |

In forced colors: [light](../../evidence/family/1479/pairs/forced-colors-light.webp) and [dark](../../evidence/family/1479/pairs/forced-colors-dark.webp).

## Results by component

"Fix rows" counts the recorded comparison's rows: the same now, out of all. [`rows.md`](../../evidence/family/1479/rows.md) names the issue that repaired each row. Every component also keeps rows 5, 8, 9, 18 to 21, 43, 44 and 63 where they apply, which are [below](#kept-on-every-page). The proposed result is for [#1547](https://github.com/janhesters/remixcn/issues/1547). Where an example has another size, [the size of each example](#the-size-of-each-example) says why.

| Component | Fix rows | Repairs | What still differs, besides the shared rows | Proposed |
| --- | --- | --- | --- | --- |
| Alert | 7 of 8 | [#1554](https://github.com/janhesters/remixcn/pull/1554), [#1526](https://github.com/janhesters/remixcn/pull/1526), [#1552](https://github.com/janhesters/remixcn/pull/1552) | Only the destructive alert interrupts a screen reader (row 64). With text at 200% on a 320px screen, the action moves below the text (row 65) | Justified |
| Aspect Ratio | 1 of 1 | [#1552](https://github.com/janhesters/remixcn/pull/1552) | Nothing else | Justified |
| Attachment | 2 of 2 | [#1549](https://github.com/janhesters/remixcn/pull/1549), [#1610](https://github.com/janhesters/remixcn/pull/1610), [#1552](https://github.com/janhesters/remixcn/pull/1552) | Long names wrap, so a card can be 17px taller (row 88). Trigger shows a second card, which makes it 70px taller (row 43). A picture opens in a dialog (row 87). [In forced colors](#forced-colors), Download has the link color | Justified |
| Avatar | 1 of 1 | [#1526](https://github.com/janhesters/remixcn/pull/1526) | Badge and count keep an edge in forced colors (row 95) | Justified |
| Badge | 0 of 2 | [#1593](https://github.com/janhesters/remixcn/pull/1593) | Its padding is written another way. Badges are 20px tall on both sites, and their text and icons sit in the same places | Justified |
| Bubble | 1 of 5 | [#1525](https://github.com/janhesters/remixcn/pull/1525), [#1552](https://github.com/janhesters/remixcn/pull/1552) | shadcn's page draws Rhea, with 4px more in each bubble (row 38). Beside Nova they match | Justified |
| Card | 14 of 22 | [#1575](https://github.com/janhesters/remixcn/pull/1575), [#1527](https://github.com/janhesters/remixcn/pull/1527), [#1526](https://github.com/janhesters/remixcn/pull/1526), [#1552](https://github.com/janhesters/remixcn/pull/1552) | 2px for its border (row 10). Image is 1px taller: the border adds 2px, and the picture is 1px shorter | Justified |
| Carousel | 4 of 11 | [#1548](https://github.com/janhesters/remixcn/pull/1548), [#1575](https://github.com/janhesters/remixcn/pull/1575), [#1526](https://github.com/janhesters/remixcn/pull/1526), [#1552](https://github.com/janhesters/remixcn/pull/1552), [#1624](https://github.com/janhesters/remixcn/pull/1624) | 2px for the border of the Card inside, a stop button and keys (row 105), focus stays on the button (row 85). Its buttons are beside the slides on a phone since ([#1621](https://github.com/janhesters/remixcn/issues/1621)). **Open:** the width of Vertical's slides there ([#1627](https://github.com/janhesters/remixcn/issues/1627)) | Pending |
| Chart | 18 of 19 | [#1580](https://github.com/janhesters/remixcn/pull/1580), [#1612](https://github.com/janhesters/remixcn/pull/1612), [#1615](https://github.com/janhesters/remixcn/pull/1615), [#1617](https://github.com/janhesters/remixcn/pull/1617), [#1619](https://github.com/janhesters/remixcn/pull/1619) | Gray bars, a summary and a table (row 97). [Details](#chart) | Justified |
| Code Block | 4 of 8 | [#1556](https://github.com/janhesters/remixcn/pull/1556), [#1552](https://github.com/janhesters/remixcn/pull/1552) | shadcn's page draws Rhea (row 38), and RemixCN's examples show other code (row 21). With the same words, they match beside Nova | Justified |
| Data Table | 14 of 21 | [#1568](https://github.com/janhesters/remixcn/pull/1568), [#1526](https://github.com/janhesters/remixcn/pull/1526) | Page links with the same look (row 51), a named scroll area (row 69). **Open:** the page links on a phone ([#1625](https://github.com/janhesters/remixcn/issues/1625)) | Pending |
| Direction | 6 of 6 | [#1527](https://github.com/janhesters/remixcn/pull/1527), [#1526](https://github.com/janhesters/remixcn/pull/1526), [#1552](https://github.com/janhesters/remixcn/pull/1552), [#1623](https://github.com/janhesters/remixcn/pull/1623) | 2px for the Card's border (row 10), a button that sends its form (row 50). Its 36px of empty space are gone since ([#1620](https://github.com/janhesters/remixcn/issues/1620)) | Justified |
| Empty | 11 of 18 | [#1576](https://github.com/janhesters/remixcn/pull/1576), [#1570](https://github.com/janhesters/remixcn/pull/1570), [#1526](https://github.com/janhesters/remixcn/pull/1526), [#1552](https://github.com/janhesters/remixcn/pull/1552) | Initials for photos (row 21). Its buttons take a press on at least as large an area | Justified |
| Item | 21 of 33 | [#1546](https://github.com/janhesters/remixcn/pull/1546), [#1611](https://github.com/janhesters/remixcn/pull/1611), [#1552](https://github.com/janhesters/remixcn/pull/1552) | Text wraps at other words (row 9) and isn't cut off (row 88), and Avatar's button moves below a text that has under 8rem. So three examples are 19 to 103px taller on a phone. All 17 icons are Lucide's, also the chevrons in Group of links | Justified |
| Kbd | 5 of 5 | [#1560](https://github.com/janhesters/remixcn/pull/1560), [#1526](https://github.com/janhesters/remixcn/pull/1526), [#1552](https://github.com/janhesters/remixcn/pull/1552) | A screen reader hears the keys' names (row 99) | Justified |
| Marker | 2 of 2 | [#1598](https://github.com/janhesters/remixcn/pull/1598), [#1552](https://github.com/janhesters/remixcn/pull/1552) | Separators keep their lines in forced colors (row 95). Status is 72px tall on both sites ([Marker](#the-size-of-each-example)) | Justified |
| Message | 1 of 1 | [#1609](https://github.com/janhesters/remixcn/pull/1609), [#1526](https://github.com/janhesters/remixcn/pull/1526) | shadcn's page draws Rhea (row 38). Copy, Like and Dislike say what they did (row 86). At 390 Avatar is 7px taller: 16px less for Rhea, and a line of 23px more in Inter (row 9). [Pixel counts](#messages-pixel-counts) | Justified |
| Message Scroller | 5 of 12 | [#1577](https://github.com/janhesters/remixcn/pull/1577), [#1570](https://github.com/janhesters/remixcn/pull/1570), [#1541](https://github.com/janhesters/remixcn/pull/1541) | shadcn's page draws Rhea (row 38). A saved thread opens at the last question (row 57). On a phone, Animation is 16px shorter in Inter (row 9), and the outline's button is inside the card, against 7px outside the window. Reset stays a Tab stop. The composer has no shadow on either site now (`message-scroller-719e6`) | Justified |
| Progress | 0 of 2 | [#1557](https://github.com/janhesters/remixcn/pull/1557) | Controlled has one named slider, against two without a name on top of each other. A press moves it, and shadcn's stays (row 62). The track keeps an edge in forced colors. The Arabic example is 5px shorter, from the font alone (row 9) | Justified |
| Resizable | 12 of 17 | [#1561](https://github.com/janhesters/remixcn/pull/1561) | The line is a border (row 10). Labels stay whole on a phone (row 108) | Justified |
| Separator | 0 of 4 | None needed | The line is a border, against a fill (row 10). [It paints the same](#separators-line) | Justified |
| Skeleton | 0 of 2 | [#1575](https://github.com/janhesters/remixcn/pull/1575) | [1px for the border of the Card inside](#skeletons-card). The pulse stops with reduced motion (row 59), and loading is announced (row 96). At 390, shadcn's lead sticks 54px out of its frame, and RemixCN's shapes shrink to fit | Justified |
| Table | 1 of 1 | [#1568](https://github.com/janhesters/remixcn/pull/1568), [#1526](https://github.com/janhesters/remixcn/pull/1526) | A named scroll area (row 69), and menus named after their row. The lead's total is the sum of its rows, $2,250, against $2,500 | Justified |
| Trace | 4 of 7 | [#1598](https://github.com/janhesters/remixcn/pull/1598), [#1552](https://github.com/janhesters/remixcn/pull/1552) | shadcn's page draws Rhea (row 38). Long lines wrap (row 88). Links lead to example.com (row 47). **Open:** the gap above the answer ([#1626](https://github.com/janhesters/remixcn/issues/1626)) | Pending |
| Typography | 0 of 17 | [#1560](https://github.com/janhesters/remixcn/pull/1560), [#1552](https://github.com/janhesters/remixcn/pull/1552) | shadcn has no Typography page now, only a view outside its docs, which is wider (row 110). At one width every style matches. The Headings example's title starts at the edge, against the middle | Justified |

Shared repairs reached many of these pages too: colors in [#1523](https://github.com/janhesters/remixcn/pull/1523), control states in [#1524](https://github.com/janhesters/remixcn/pull/1524), popups in [#1532](https://github.com/janhesters/remixcn/pull/1532), the docs' text in [#1578](https://github.com/janhesters/remixcn/pull/1578) and the language picker in [#1583](https://github.com/janhesters/remixcn/pull/1583).

## What needs a repair

All five are Fixes. The first two landed after these measurements, and [Direction's batch](../1620/README.md#results) and [Carousel's](../1621/README.md#results) measured the results. The other three have open issues, and Carousel, Data Table and Trace stay pending until those land. Each repair measures its own result for [#1547](https://github.com/janhesters/remixcn/issues/1547).

| # | Finding | Component | shadcn | RemixCN | Where it is | Repair |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | The login card is too tall | direction | 357px at 1280, 399px at 390 | 395px and 437px | `registry/examples/direction-example.tsx` | [#1620](https://github.com/janhesters/remixcn/issues/1620), fixed in [#1623](https://github.com/janhesters/remixcn/pull/1623) |
| 2 | On phones 360 to 414px wide, Previous and Next are below the slides | carousel | Beside the slides | Below them | `registry/examples/carousel-example.tsx` | [#1621](https://github.com/janhesters/remixcn/issues/1621), fixed in [#1624](https://github.com/janhesters/remixcn/pull/1624) |
| 3 | On a phone, Vertical's slides are too narrow | carousel | 260px at 390 | 228px | `styles.column` in `registry/examples/carousel-example.tsx` | [#1627](https://github.com/janhesters/remixcn/issues/1627) |
| 4 | On a phone, Previous and Next are too low, in every example with pages | data-table | In a row of 28px, level with it | 5.2px lower, in a row of 33.2px | `styles.pageLinks` in `registry/examples/data-table.tsx` | [#1625](https://github.com/janhesters/remixcn/issues/1625) |
| 5 | The answer is too close to the steps | trace | 16px | 10px | `Answer` in `registry/examples/trace-example.tsx` | [#1626](https://github.com/janhesters/remixcn/issues/1626) |

**Direction.** Of the 38px, 36px were an empty line that waited for the status after signing in: two margins of 14px and a gap of 8px. That was the Fix. Since [#1623](https://github.com/janhesters/remixcn/pull/1623) the card is 359px tall at 1280 and 401px at 390. The 2px left are Card's border, which stays (row 10). `parity:styles` leaves out the height of parts with text, so it never showed this.

**Carousel.** The cards are 184×216px on both sites at 390. The buttons moved below when the example had less than 18rem, and the preview's frame gives it 260px there, as shadcn's does. From 430px up they were beside the slides on both sites. Since [#1624](https://github.com/janhesters/remixcn/pull/1624) they are beside them from 360px too, and the card kept its size. On a build with it, six of the seven examples shadcn shows are as wide as shadcn's at 390, and five as tall. Sizes is 2px taller, for the Card's border (row 10). The seventh is Vertical, below.

**Carousel's Vertical.** Its example has 16px of padding on each side, which shadcn's doesn't. On a wide screen both are 320px, so it shows only on a phone.

**Data Table.** Each page link sits in a list item, which takes the line height of the page around it: 33px on the docs page at 390. shadcn's links sit in the row itself. At 1280 the difference is 0.2px.

**Trace.** shadcn's answer has its own `gap-4`, also at the pinned commit. RemixCN's has Message's usual gap. The lead shows it, and so do Thinking and Tool Calls once their message is sent.

## The size of each example

Every example shadcn shows was measured whole at 1280 and 390: 360 sizes, of which 171 are the same. [`sizes.md`](../../evidence/family/1479/sizes.md) gives each of the other 189 its reason: 177 are kept, 4 belong to the open repairs above, and 8 belong to the two repairs that landed since. To tell the font from the rest, each example was measured a second time with the same font on both sites.

| Example | shadcn | RemixCN | What makes the difference |
| --- | --- | --- | --- |
| Progress, Right to left, 1280 and 390 | 41px tall | 36px | The font alone (row 9). With one font on both sites, both are 36px. shadcn loads an Arabic font with taller lines |
| Marker, Status, 390 | 72px | 75px | Nothing. A turning spinner's box grows and shrinks with its angle, by up to 7px, on both sites. With the spinners at their start, both are 72px |
| Message Scroller, Animation, 390 | 608px | 592px | The font alone (row 9). With one font, both are 592px |
| Message Scroller, Tracking the Reader's Position, 390 | 356px wide | 308px | The outline's button. shadcn's ends 7px outside the window. RemixCN moves it inside the card where the window has no room beside it |
| Message, Avatar, 390 | 417px tall | 424px | Rhea's four bubbles are 16px taller (row 38), and a line more in Inter adds 23px (row 9) |
| Code Block | | | Other code (row 21) and Rhea's space around it (row 38). shadcn draws its Arabic example in Nova, and there the space is 54px on both |

The first measurement, before this check, put Data Table's 5px in Arabic down to the font. With one font it stays, so it's a repair.

## Measured again after the repairs

The component repairs left these readings to this check.

### Separator's line

| Where | shadcn | RemixCN |
| --- | --- | --- |
| Light | 1px, `rgb(229, 229, 229)` | The same |
| Dark | 1px, `rgb(34, 35, 35)` | 1px, `rgb(33, 34, 34)`, which is rounding |
| Forced colors | Nothing | 1px in the text color |

It's the same in all five of its examples.

### Skeleton's Card

| | shadcn | RemixCN |
| --- | --- | --- |
| The card at 1280 | 320×246px | 320×247px |
| The card at 390 | 260×212px | 260×213px |
| The picture's shape at 1280 | 162px tall | 160.88px |
| The picture's shape at 390 | 128.25px tall | 127.13px |

The border is all of it. It adds 2px to the height and takes 2px from the width, and the picture keeps its proportions, so it's 1.12px shorter.

### Message's pixel counts

[Batch #1605](../1605/README.md#results) counts the pixels that differ from Nova: 0 at rest, under the mouse and in forced colors. Those are measurements of a column it builds with the same width, font and words on both sides, not of the docs page. A pixel counts as different when its red, green or blue is more than 8 of 255 away.

### Chart

These come from the reviewed batches [#1608](../1608/README.md), [#1613](../1613/README.md), [#1616](../1616/README.md) and [#1618](../1618/README.md), whose code is on this main. All are kept.

| What | shadcn | RemixCN | Why it stays |
| --- | --- | --- | --- |
| Grid lines in Add legend and Right to left at 390 | 5, 71, 104 and 137px from the top | The same four, and one at 38px | Even lines. An uneven gap reads as a missing value |
| Dates under the interactive gallery charts | | A day off in Bar at 1280, and in Area and Line at 390. The other three have the same dates | shadcn's own dates move with the font too |
| Month names in Negative, text at 200% | | February isn't drawn. The status for the keyboard and the table still name it | It would touch January |
| A tap at 30% of the width in Bar interactive, at 390 | April 27 | April 26 | The tap lands inside April 26's bar |
| The same in Line interactive | April 26 | April 27 | It lands between two points, and April 27 is nearer |
| A tap at half the height in Horizontal, at 390 | April | March | It lands exactly between the two, where there's no bar |

The pictures of those batches show the phone's charts before a tooltip covers the bars, and Area once its whole curve is drawn. The border readings of the first comparison were taken before these repairs, and [`rows.md`](../../evidence/family/1479/rows.md#chart) has today's.

## Kept on every page

| Row | What differs | Why it stays |
| --- | --- | --- |
| 5 | Focus is a 2px outline, against a 3px ring | In forced colors shadcn's focus shows nothing on 10 of the 13 pages with a control in the lead. Chart, Resizable and Typography show an outline there. RemixCN's stays on all |
| 8 | Text is `rgb(10, 10, 10)` in light, against black | shadcn's docs site paints its own theme over Neutral. Where it draws Rhea, its main color is blue. Dark text is the same |
| 9 | Inter, against Geist | RemixCN loads no font. These measurements load Inter, so they compare it at its best |
| 18 | Icons are hidden from screen readers, against up to 36 unnamed images | The text beside them says it |
| 19 | Controls and lists have names | shadcn leaves some unnamed on Bubble, Card, Carousel, Code Block, Item, Message Scroller and Progress. What stays unnamed on both are plain groups |
| 20 | Arabic text says it's Arabic, against English | A screen reader picks the right voice |
| 21 | Invented people and drawn pictures | The repository is public. shadcn's Aspect Ratio, Attachment, Avatar, Card, Empty, Item and Message pages load pictures from other sites |
| 43, 44 | More examples of its own, each with a sentence | shadcn's keep their order. On Table and Data Table, some of RemixCN's sit between them |
| 63 | Native elements, names and row headings | The main parts have shadcn's roles, and the look is the same |

### More contrast

A reader can ask the system for more contrast. **On shadcn's 25 pages nothing changes.** On RemixCN's, secondary text gets darker in light on all 25, and the rest changes where a page shows it:

| Part | Usual | More contrast |
| --- | --- | --- |
| Borders of controls, light and dark | `oklch(0.922 0 0)`, white at 15% | `oklch(0.62 0 0)`, `oklch(0.556 0 0)` |
| Secondary text, light | `oklch(0.556 0 0)` | `oklch(0.54 0 0)` |
| Destructive text, light | `oklch(0.577 0.245 27)` | Darker |
| Destructive text on its own tint, dark | `oklch(0.704 0.191 22)` | Lighter |
| See-through fills, dark | White at 4.5% | Gray at 15 or 30% |

The lines of Separator and Card stay as they are, since they mark no control. The usual colors are shadcn's, so only readers who ask see a difference ([row 1](../../prior-decisions.md#decisions)).

### Forced colors

Forced colors drop fills and shadows. What shadcn draws with one of them has no edge there.

| Part | shadcn | RemixCN | What it costs |
| --- | --- | --- | --- |
| Separator, Resizable's handles | Nothing | The 1px line (row 10) | Nothing |
| Card's edge, also in Skeleton, Carousel and Direction | Nothing | A 1px border (row 10) | 2px of height |
| Avatar's badge and count, Skeleton's shapes | No edge, or a trace of one around the badge in light | An edge (row 95) | Nothing |
| Progress's track | Nothing | A 1px edge. New here, for the reason of row 95 | Nothing |
| Badge, Bubble | An edge | The same | Nothing |
| Keyboard focus on Attachment's buttons | Nothing | The 2px outline (row 5) | Nothing |
| Attachment's Download | The color of a button | The color of a link, since it's a real link to the file ([batch #1606](../1606/README.md#results)) | Nothing |

## Rerun it

```sh
bun run build:site
PORT=4479 node apps/docs/preview.ts dist/site
bun run parity:styles --local --out <folder> alert aspect-ratio attachment avatar badge bubble card carousel chart code-block data-table direction empty item kbd marker message message-scroller progress resizable separator skeleton table trace typography
node docs/component-parity/batches/1479/dispositions.ts --from <folder> --ref <commit> --out <folder>
node docs/component-parity/batches/1479/family.ts --remixcn http://localhost:4479 --ref <commit> --out <folder>
node docs/component-parity/batches/1479/sizes.ts <folder>
node docs/component-parity/batches/1479/pictures.ts --remixcn http://localhost:4479 --out <folder>
```

They reach ui.shadcn.com, so no check lane runs them. `parity:styles` measures both sites and exits with 1 here, as it should: it compares with the records of 23 December, which still list what has been fixed since. In this run two pages of Typography didn't load, and measuring Typography again alone gave both. `dispositions.ts` needs both files of all 25 components, without a failure, and writes nothing otherwise. `family.ts --list` names its steps, and `--only <step>` runs one, on the same commit as the rest. `sizes.ts` stops when an example has another size without a reason.

## Changes to the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) edits the shared parity records once for all the batches, so this batch leaves them as they are. [`resolved/1479.json`](../../resolved/1479.json) settles what `outstanding.json` gives #1479, apart from row 23 for Carousel, Data Table and Trace.

| Record | ID | Components | Proposed | Evidence | Owner until then |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json` | 23 | carousel, data-table, trace | Stays open for these three, so that none counts as done. No measure of Vega is left in them. Close it once the three new Fixes below are in the tracker | [What needs a repair](#what-needs-a-repair) | [#1627](https://github.com/janhesters/remixcn/issues/1627) for carousel, [#1625](https://github.com/janhesters/remixcn/issues/1625) for data-table, [#1626](https://github.com/janhesters/remixcn/issues/1626) for trace |
| `outstanding.json` | New: 36px of empty space in the login card | direction | Fixed in [#1623](https://github.com/janhesters/remixcn/pull/1623). Record it as settled, or leave it out | [Batch #1620](../1620/README.md#results) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json` | New: the buttons on a phone | carousel | Fixed in [#1624](https://github.com/janhesters/remixcn/pull/1624). Record it as settled, or leave it out | [Batch #1621](../1621/README.md#results) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json` | New: the width of Vertical's slides on a phone | carousel | Add as a Fix | [Finding 3](#what-needs-a-repair) | [#1627](https://github.com/janhesters/remixcn/issues/1627) |
| `outstanding.json` | New: the page links on a phone | data-table | Add as a Fix | [Finding 4](#what-needs-a-repair) | [#1625](https://github.com/janhesters/remixcn/issues/1625) |
| `outstanding.json` | New: the gap above the answer | trace | Add as a Fix | [Finding 5](#what-needs-a-repair) | [#1626](https://github.com/janhesters/remixcn/issues/1626) |
| `outstanding.json` | New: the Headings example's title | typography | Add as a Keep, as [batch #1510](../1510/README.md) proposed. shadcn centers it. A centered title over three headings at the edge would read as a mistake | [Pictures](../1510/README.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json`, `prior-decisions.md` | 95 | progress | Add Progress: its track keeps an edge in forced colors | [Forced colors](#forced-colors) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json` | 62, a press on the controlled demo | progress | Kept. A press moves RemixCN's slider, and shadcn's stays at 50. [#1477](https://github.com/janhesters/remixcn/issues/1477) owns the row and settled it for Slider only, so the tracker still lists it for Progress | [Batch #1540](../../evidence/progress/1540/summary.md#mouse), measured on the same shadcn deployment | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 5, 8, 9, 18 to 21, 38, 41, 43, 44, 47, 50 to 52, 57, 59, 63 to 65, 85 to 88, 96, 97, 99, 105, 108, 110 | the ones each lists | Kept, measured again | [`family.md`](../../evidence/family/1479/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 10 | card, separator, resizable | Kept. Say that the line paints the same in both themes | [Separator's line](#separators-line) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 15 | attachment | Fixed in [#1549](https://github.com/janhesters/remixcn/pull/1549): the arrow, as at shadcn. The hand over Image's card belongs to shadcn's link (row 87) | [`family.md`](../../evidence/family/1479/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 23 | the 22 others | Fixed. The move to Nova is complete here | [`rows.md`](../../evidence/family/1479/rows.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 45 | item, marker | Item's links stay on the page on both sites. Marker's link follows its heading since [#1598](https://github.com/janhesters/remixcn/pull/1598), as shadcn's does | [`marker.md`](../../marker.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 65 | alert | Correct it: on a usual phone the action is beside the text on both sites. It moves below only in an alert narrower than 16rem | [`alert.md`](../../alert.md#what-stays-different) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 69 | card, table | Correct the reason: in Chromium, Tab and the arrow keys reach shadcn's scroll area too. RemixCN's also has a name | [`family.md`](../../evidence/family/1479/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 88 | item | Item's Image example cuts its descriptions after some lines on both sites | [`family.md`](../../evidence/family/1479/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 95 | badge, bubble | Both sites show an edge now | [Forced colors](#forced-colors) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | The 227 Fix rows | the 25 | As `rows.md` says for each. Its Repair column names the issue that did the work, where the record still names #1479 | [`rows.md`](../../evidence/family/1479/rows.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | Its Keep and reference rows | the 25 | Drop the 62 that match now, and keep the rest with the values in `rows.md`. Add the 275 it doesn't list, or measure again once the repairs are on main | [`rows.md`](../../evidence/family/1479/rows.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `rows/*.json` | The rows of the 25 | the 25 | The results [above](#results-by-component). Carousel, Data Table and Trace stay pending until their repairs land | [Results](#results-by-component) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `message.md`, `message-scroller.md` | Message's finding 5, Message Scroller's finding 9 | message, message-scroller | They still say RemixCN has Vega's style and wait for the old sweep, #410. It has Nova's, and the rest is row 38 | [Results](#results-by-component) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `AGENTS.md`, `SOURCES.md` | "Its other components still have Vega's measures" and "Rows that name `style-vega.css` keep Vega's measures" | none left in this family | Correct both now: none of the open repairs is a measure of Vega. This batch corrects the credits of Aspect Ratio, Avatar, Card, Chart, Marker, Message, Separator, Skeleton, Table and Trace in `sources/entries/`, and a line each in Chart's and Trace's guides, which named Vega for classes that are the same in Nova | [`sources/entries/`](../../../../sources/entries/) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
