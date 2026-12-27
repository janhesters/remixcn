# Home page gallery: RemixCN against shadcn/ui

[#434](https://github.com/janhesters/remixcn/issues/434), under R-1316, checks the home page's examples gallery against shadcn/ui's current home page, with the [checklist's](README.md) look, structure and behavior method. The gallery isn't a component docs page, so it has no row, and the checklist still counts 66 components. [#228](https://github.com/janhesters/remixcn/issues/228) and [PR #258](https://github.com/janhesters/remixcn/pull/258) made the gallery and its first comparison, against shadcn/ui at the pinned commit `96da9cc`. This check compares the live sites as they are today.

**Result: every earlier decision about the home page is settled.** From 768px, RemixCN's gallery has shadcn's cards in the same columns and order, up to the fifth column from 1900px, which [#1642](https://github.com/janhesters/remixcn/issues/1642) added. What still differs is kept: [Nova's cards](#look), the [accessibility differences](#differences-for-remix-or-accessibility), the results the cards show, and the margins without shadcn's [placeholder rails](#the-margins-from-2200px).

**On December 4, the result was pending.** Every card shadcn shows from 768px to 1899px has a RemixCN card in the same column and order, and the column breakpoints, the fade's heights and its footer line match. They still differ in the cards' look, some cards' content, the sidebars' layout at 1440, the fifth column and the rails of very wide screens, and the narrow layout. Some differences are on purpose, for accessibility, and the rest are [gaps](#other-gaps).

**Since then:** [#571](https://github.com/janhesters/remixcn/issues/571) and [#1519](https://github.com/janhesters/remixcn/issues/1519) fixed the sidebars' layout, Forgot? and the cards' content, and #1642 added the fifth column. The tables below keep what the December 4 capture measured. [Fixed in #1642](#fixed-in-1642) and [Fixed in #1519](#fixed-in-1519) have the current values.

## Fixed in #1642

Row 114 of the [earlier decisions](prior-decisions.md#decisions) had three parts. [PR #1522](https://github.com/janhesters/remixcn/pull/1522) fixed the stacked sidebars for #1519. This adds the fifth column, and the rails stay out on purpose. [`resolved/1642.json`](resolved/1642.json) settles the row.

- **Reference:** https://ui.shadcn.com/, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on 27 December 2026 (UTC).
- **RemixCN:** local Pages builds of main at `c24d72074` (before) and of this change (after), in headless Chromium 156, in light and dark.
- **Evidence:** [`summary.md`](evidence/homepage/1642/summary.md), [`gallery.json`](evidence/homepage/1642/gallery.json) and three-way [`pairs/`](evidence/homepage/1642/pairs/), made by [`batches/1642/gallery.ts`](batches/1642/README.md).

### The fifth column

One window, resized up through these widths and back down to 1900px and 1899px, gives the same values both ways, and light and dark measure the same. Nothing scrolls sideways.

| Width | shadcn | Before | After |
| --- | --- | --- | --- |
| 1899 | 4 columns of 444.8px, 15 cards, 24px gaps, 24px margins | The same | The same |
| 1900 | 5 columns of 338.4px, 19 cards, 40px gaps, 24px margins | 4 columns of 445px, 15 cards, 24px gaps | As shadcn |
| 1920 | 5 columns of 342.4px, 19 cards, 40px gaps, 24px margins | 4 columns of 450px, 15 cards, 24px gaps | As shadcn |
| 2199 | 5 columns of 348px, 19 cards, 40px gaps, 149.5px margins | 4 columns of 457px, 15 cards, 24px gaps, the same margins | As shadcn |
| 2200 | As at 2199, with 150px margins and the rails | 4 columns of 457px, 15 cards, 24px gaps, the same margins | As shadcn, without the rails |
| 2300 | As at 2199, with 200px margins and the rails | 4 columns of 457px, 15 cards, 24px gaps, the same margins | As shadcn, without the rails |

- **The order** is shadcn's: Distribute Track, Analytics, Notifications, Power Usage. Below 1900px the whole column is `display: none`, so Tab and assistive technology skip it.
- **1900px counts window pixels** on both sites, whatever the default text size. At 24px and 32px default text, the five columns still fit without sideways scroll.
- **390, 1280, 1440 and 1899** measure as before.
- **What remains:** at 1900px the columns end up to 97px apart, against 26px on shadcn, since Nova's cards have less padding ([card look](#look)).

### The four cards

| Card | shadcn | RemixCN | Pairs |
| --- | --- | --- | --- |
| Distribute Track | Create Release does nothing | It says on the card what an app would open. The text names no real streaming service | [light](evidence/homepage/1642/pairs/card-distribute-track-light.webp), [dark](evidence/homepage/1642/pairs/card-distribute-track-dark.webp) |
| Analytics | View Analytics does nothing. The trend is named "Visitor trend" | It says what an app would open. The trend's name also gives each month's number | [light](evidence/homepage/1642/pairs/card-analytics-light.webp), [dark](evidence/homepage/1642/pairs/card-analytics-dark.webp) |
| Notifications | Four checkboxes, the first two checked. Save Preferences does nothing | The same four and the same start. Save Preferences names the alerts it saved | [light](evidence/homepage/1642/pairs/card-notifications-light.webp), [dark](evidence/homepage/1642/pairs/card-notifications-dark.webp) |
| Power Usage | Eight bars and two figures, no controls | The same bars and figures | [light](evidence/homepage/1642/pairs/card-power-usage-light.webp), [dark](evidence/homepage/1642/pairs/card-power-usage-dark.webp) |

- **Tab order:** Create Release, View Analytics, the four alerts, Save Preferences, on both. The focus ring is a 2px outline, where shadcn's is a shadow ([why](#differences-for-remix-or-accessibility)). [Focused, light](evidence/homepage/1642/pairs/focused-notifications-light.webp), [dark](evidence/homepage/1642/pairs/focused-notifications-dark.webp).
- **Checkboxes:** a press counts on 39×31px around the 16px box on both. A click on the box, a click on its label and Space each toggle it, and focus stays.
- **After each action:** [light](evidence/homepage/1642/pairs/used-column-light.webp), [dark](evidence/homepage/1642/pairs/used-column-dark.webp). Pointer and Enter give the same answer, and focus stays on the button. Nothing is sent.
- **Fade:** it lets presses through to this column too, and the card that holds focus rises above it, as in the other columns.
- **Reduced motion:** nothing in the column moves. shadcn's buttons still fade their fill.

### The margins from 2200px

This is a difference on purpose, apart from the column's fix. From 2200px, shadcn fills the margins with 23 faded skeleton cards, hidden from assistive technology. They hold no example, so RemixCN leaves them out and keeps both margins clear at every width. The repository owner may still review this choice. [2300 light](evidence/homepage/1642/pairs/gallery-2300-light.webp), [dark](evidence/homepage/1642/pairs/gallery-2300-dark.webp).

## Fixed in #1519

Rows 114 and 115 of the [earlier decisions](prior-decisions.md#decisions) name these fixes. [#1476](https://github.com/janhesters/remixcn/issues/1476)'s comparison leaves the home page out, so it has no difference IDs for it, and this page is the measurement. [`resolved/1519.json`](resolved/1519.json) settles rows 113, 115 and 116, and the stacking of row 114 ([PR #1522](https://github.com/janhesters/remixcn/pull/1522)). [#1642](#fixed-in-1642) settles the rest of row 114.

- **Reference:** https://ui.shadcn.com/, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, on 22 December 2026 (UTC).
- **RemixCN:** local Pages builds of main at `28e37f5` (before) and of the fix (after), in headless Chromium 156.
- **Evidence:** [`summary.md`](evidence/homepage/1519/summary.md), [`gallery.json`](evidence/homepage/1519/gallery.json) and three-way [`pairs/`](evidence/homepage/1519/pairs/), made by [`batches/1519/gallery.ts`](batches/1519/README.md).

### The columns

Light and dark measure the same. No label is cut off and nothing scrolls sideways at any width from 320px to 1920px, in a separate sweep one pixel apart, in light.

| Width | shadcn's sidebars | Before | After | Columns end within: shadcn / before / after |
| --- | --- | --- | --- | --- |
| 1440 | Two by two, 153px each | Two by two, 153px ([#571](https://github.com/janhesters/remixcn/issues/571)) | Two by two, 153px | 46 / 238 / 71px |
| 1280 | Two by two, 185px | Two by two, 185px | Two by two, 185px | 44 / 196 / 49px |
| 1024 | Two by two, 147px | One per row, 309px | Two by two, 147px | 34 / 527 / 79px |
| 768 | Two by two, 152px | Two by two, 152px | Two by two, 152px | 10 / 175 / 79px |
| 640 | A picture | Three, and Account alone below | Two by two, 296px | One column |
| 500 | A picture | Two by two, 226px | Two by two, 226px | One column |
| 390 | A picture | Two by two, 171px | Two by two, 171px | One column |
| 360 | A picture | One per row, 328px | Two by two, 156px | One column |
| 320 | A picture | One per row, 288px | One per row, 288px | One column |

- **The sidebars** sit two by two at every width from 328px to 1920px, never more than two in a row. Before, they stood three and one from 544px to 719px, four in a row from 720px to 767px, and one per row below 368px and from 1024px to 1031px. Where column 1 is between 296px and 320px wide, each group's inline padding is 4px instead of 8px, so the longest label, Transactions, still fits.
- **At 320px, and with much larger text,** two cards would cut off their labels, so each takes a row. The gallery has one column there, so nothing is uneven.
- **New Chat** brought the 48px its docs preview pads above and below. The gallery takes that off, so every column has one gap between its cards.
- **Q2 Dividend Income** has its fourth holding, which makes column 2 longer.
- **What remains:** the columns end up to 79px apart, against 46px on shadcn, and up to 99px against 50px at 1009px, the room a scrollbar leaves in a 1024px window. The cards' own heights cause it, since Nova's padding is smaller than the home page's style on shadcn ([card look](#look)), and RemixCN shows a caption below New Chat.

### The content

| Card | shadcn | After | Result |
| --- | --- | --- | --- |
| Contribution History: bars | Dec 800, Jan 1,100, Feb 900, Mar 1,300, Apr 750 | The same, after Nov 950 | Fixed. The sixth month is kept, since the card says "Last 6 months" |
| Contribution History: Upcoming | May 2024 | May 2027 | Fixed: the month after the last bar, with its year. 2024 is past |
| Claimable Balance | $1,248.75 less $37.46, so $1,211.29 | The same | Fixed |
| Q2 Dividend Income | Four holdings: 450, 112, 85 and 320 Shares | The same shares and bars, under made-up names | Fixed. The names are invented, so no real company shows |
| Payout Threshold: currencies | "USD — United States Dollar", and EUR, GBP and JPY | The same four, in the same form | Fixed. The Swiss franc is gone, and yen amounts show no cents |
| Payout Threshold: amount | $2500.00 | $2,500.00 | Kept: the same card writes $10,000 with a comma on both sites |
| Set a new milestone: Target Date | Dec 2025 | Dec 2027 | Kept: a target in the past reads as a mistake |
| Savings Targets | "for 2024" | "for this year" | Kept: it doesn't go out of date |

### Forgot?

It stands beside the password's label, as on shadcn, between the email and the password in the Tab order. No page of the site resets a password, so it's a button that says so on the card, as Danger Zone does: "Forgot? opens the password reset in an app. Nothing was sent."

| | shadcn | After |
| --- | --- | --- |
| Text | 64×16px | 62×16px |
| Area that takes a press | 65×17px | 71×25px, 4px around the text |
| A press 2px above the text | Misses | Answers |
| Pointer, Enter | Goes to `#` | Shows the answer; the address and the focus stay |
| Focus ring | The browser's own, 1px | 2px outline in `--ring` |

It shows from 1400px, with column 3, so no phone shows it on either site. [Focused, light](evidence/homepage/1519/pairs/forgot-focused-light.webp), [dark](evidence/homepage/1519/pairs/forgot-focused-dark.webp). On a touch phone at 390px and 360px, a tap near a sidebar row's corner marks that row.

## How it was compared

- **Reference:** https://ui.shadcn.com/, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, in a fresh context without cookies or storage.
- **RemixCN:** https://remixcn.com/. Every page load served the build whose `Last-Modified` is 05:55:07 UTC, which [Pages run 47277242419](https://github.com/janhesters/remixcn/actions/runs/47277242419) deployed from the push of [`52e7f19`](https://github.com/janhesters/remixcn/commit/52e7f195224f53e92ca43ad6995aacb8f3e04ad8) to main, between 05:54:03 and 05:55:16 UTC. No other Pages run was queued or running at the capture's start or end.
- **Deployment lag:** main stood at [`9a036cd`](https://github.com/janhesters/remixcn/commit/9a036cd174dd169eb17b1086165c2b38bdc2aa81) at the capture's start and end, 4 commits past the served build ([compare](https://github.com/janhesters/remixcn/compare/52e7f19...9a036cd)). They change 20 files, none in `apps/docs`, `registry` or `packages/cli/src`, which the site is built from, so the lag changes nothing the home page shows, and no Pages preview build was needed. One of them, `4de33ed`, makes the Pages workflow deploy only when Jan starts it by hand, so pushes to main no longer redeploy the site.
- **Capture:** 4 December 2026, 06:27 to 06:38 UTC, headless Chromium 156.0.8078.4, at 1280×800 and 390×844 as the method asks, and at 1440×900 too, the narrowest size at which both sites show all four shared columns. Light and dark come from the browser's color scheme, which both sites follow by default. Reduced motion for the screens, styles, structure and Tab order; full motion for the scripted presses.
- **Script:** [`batches/434/homepage.ts`](batches/434/homepage.ts); [`batches/434/README.md`](batches/434/README.md) says what it records and how to rerun it.
- **Evidence:** [`evidence/homepage/`](evidence/homepage/): [`summary.md`](evidence/homepage/summary.md), [`homepage.json`](evidence/homepage/homepage.json) and the side-by-side [`pairs/`](evidence/homepage/pairs/), shadcn on the left. `homepage.json`'s `inputs` hold the served builds, the Pages runs and main's head, as the script read them from GitHub's public API.
- **Breakpoints:** read from the reference's rendered classes, then checked at 390, 768, 1024, 1280, 1440, 1920 and 2300px wide.

Jan's earlier recording of the home page stays private and isn't used here. No check lane reaches either live site.

## The grid inventory

shadcn's gallery has 19 cards in five columns, plus two rails of 23 skeleton cards that show only from 2200px. RemixCN's had 15 cards in four columns on December 4, and has all 19 in five since [#1642](#fixed-in-1642), without the rails and with no RemixCN-only card. Columns are numbered as shadcn's source orders them, and the Column cell says from which width each shows.

The look, structure and behavior columns read: **match**, **differs** with the difference, or **—** when the card has nothing of that kind. The pairs are each card at 1440 in light and dark.

| Card | Column | Look | Structure | Behavior | Pairs |
| --- | --- | --- | --- | --- | --- |
| UI elements: buttons, field, message, badges, radios, checkbox, switch, Alert Dialog, Button Group with quick actions | 1, every width ≥48rem (RemixCN: every width) | Differs: [card look](#look); the Outline badge doesn't show on either at 330px; Button Group's menu button shows a chevron on shadcn, an arrow on RemixCN | Differs: native radios, checkbox and switch against Base UI's spans; shadcn's hidden second checkbox and switch; names, icons and closed popups, see [Structure](#structure) | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-ui-elements-wide-light.webp), [dark](evidence/homepage/pairs/card-ui-elements-wide-dark.webp) |
| Sidebar: Planning | 1 | Differs: [card look](#look); [two by two on shadcn, stacked on RemixCN at 1440](#columns-order-and-visibility) | Differs: RemixCN names the list after its section and gives each row a pressed state, all false here | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-sidebar-planning-wide-light.webp), [dark](evidence/homepage/pairs/card-sidebar-planning-wide-dark.webp) |
| Sidebar: Support | 1 | As Planning | As Planning | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-sidebar-support-wide-light.webp), [dark](evidence/homepage/pairs/card-sidebar-support-wide-dark.webp) |
| Sidebar: Overview | 1 | As Planning; first in shadcn's source, third in RemixCN's; both show it in the second row at 1280 | As Planning, with its first row pressed; [Tab order](#differences-for-remix-or-accessibility) | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-sidebar-overview-wide-light.webp), [dark](evidence/homepage/pairs/card-sidebar-overview-wide-dark.webp) |
| Sidebar: Account | 1 | As Planning | As Planning | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-sidebar-account-wide-light.webp), [dark](evidence/homepage/pairs/card-sidebar-account-wide-dark.webp) |
| Savings Targets | 1 | Differs: [card look](#look); "for 2024" reads "for this year" on RemixCN | Differs: the title is a heading; the progress bar is named "Real Estate savings progress" against "Real estate …", and shadcn's holds two presentational spans | — | [light](evidence/homepage/pairs/card-savings-targets-wide-light.webp), [dark](evidence/homepage/pairs/card-savings-targets-wide-dark.webp) |
| Contribution History | 2, from 64rem | Differs: [card look](#look); shadcn draws 5 bars, Dec to Apr, and Upcoming May 2024; RemixCN 6 bars, Jan to Jun, and July | Differs: the title is a heading, and View Full Report says whether its report is open (`aria-expanded`) | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-contribution-history-wide-light.webp), [dark](evidence/homepage/pairs/card-contribution-history-wide-dark.webp) |
| Claimable Balance | 2 | Differs: [card look](#look); $1,211.29 against $1,805.65, and their parts | Differs: the title, the amount, is a heading with a part hidden from assistive technology, and the separator before the total is decorative (`role=none`), where shadcn's is a separator | — | [light](evidence/homepage/pairs/card-claimable-balance-wide-light.webp), [dark](evidence/homepage/pairs/card-claimable-balance-wide-dark.webp) |
| Q2 Dividend Income | 2 | Differs: [card look](#look); four holdings on shadcn (Vanguard, S&P 500 VOO, Apple AAPL, Realty Income), three made-up ones on RemixCN, so it's 100px shorter | Differs: the title is a heading, and the list has three items against four, each chart named after its holding | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-dividend-income-wide-light.webp), [dark](evidence/homepage/pairs/card-dividend-income-wide-dark.webp) |
| Set a new milestone | 3, from 87.5rem | Differs: [card look](#look); Target Date Dec 2025 against Dec 2027 | Differs: the title is a heading, and RemixCN adds a status region | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-new-milestone-wide-light.webp), [dark](evidence/homepage/pairs/card-new-milestone-wide-dark.webp) |
| Payout Threshold | 3 | Differs: [card look](#look); "USD — United States Dollar" and "$2500.00" against "USD (US Dollar)" and "$2,500.00" | Differs: the title is a heading; a native select against Base UI's Select, a combobox button with a hidden input; a status region | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-payout-threshold-wide-light.webp), [dark](evidence/homepage/pairs/card-payout-threshold-wide-dark.webp) |
| Account Access | 3 | Differs: [card look](#look); no Forgot? link on RemixCN; the placeholder email is artist@studio.example | Differs: the title is a heading; Danger Zone is a button, not a link; no Forgot? link; a status region | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-account-access-wide-light.webp), [dark](evidence/homepage/pairs/card-account-access-wide-dark.webp) |
| QR code | 4, from 48rem | Differs: [card look](#look); its text says the code opens remixcn.com, where shadcn's asks for a made-up mobile app | Differs: the title is a heading, and the code is named "QR code of remixcn.com" against "Connect device QR code" | — | [light](evidence/homepage/pairs/card-qr-connect-wide-light.webp), [dark](evidence/homepage/pairs/card-qr-connect-wide-dark.webp) |
| New Chat | 4 | Differs: [card look](#look); the composer is bordered on RemixCN and filled on shadcn; RemixCN adds "Demo is read only" below the card | Differs: RemixCN names the composer's group "Next message", where shadcn's has no name; Reset's tooltip stays in the page, linked with `aria-describedby`; Send is named by `aria-label`, shadcn's by a text span inside it | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-chat-wide-light.webp), [dark](evidence/homepage/pairs/card-chat-wide-dark.webp) |
| Payments | 4 | Differs: [card look](#look); the rows' icons differ | Differs: the rows are buttons, not links to `#`; Home links to `/`; the breadcrumb is named "Payments breadcrumb" against "breadcrumb" | See [Behavior](#behavior) | [light](evidence/homepage/pairs/card-payments-wide-light.webp), [dark](evidence/homepage/pairs/card-payments-wide-dark.webp) |
| Distribute Track | 5, from 1900px | Differs: [card look](#look) | Differs: the title is a heading, and an answer shows in a status line | See [The four cards](#the-four-cards) | [light](evidence/homepage/1642/pairs/card-distribute-track-light.webp), [dark](evidence/homepage/1642/pairs/card-distribute-track-dark.webp) |
| Analytics | 5, from 1900px | Differs: [card look](#look) | Differs: the title is a heading, and an answer shows in a status line | See [The four cards](#the-four-cards) | [light](evidence/homepage/1642/pairs/card-analytics-light.webp), [dark](evidence/homepage/1642/pairs/card-analytics-dark.webp) |
| Notifications | 5, from 1900px | Differs: [card look](#look) | Differs: the title is a heading, and an answer shows in a status line | See [The four cards](#the-four-cards) | [light](evidence/homepage/1642/pairs/card-notifications-light.webp), [dark](evidence/homepage/1642/pairs/card-notifications-dark.webp) |
| Power Usage | 5, from 1900px | Differs: [card look](#look) | Differs: the title is a heading | — | [light](evidence/homepage/1642/pairs/card-power-usage-light.webp), [dark](evidence/homepage/1642/pairs/card-power-usage-dark.webp) |
| 23 skeleton cards in two rails | Beside the grid, from 2200px, shadcn only | Not compared: RemixCN [leaves the rails out](#the-margins-from-2200px). They're placeholders at half opacity, hidden from assistive technology | — | — | [2300 light](evidence/homepage/pairs/top-rails-light.webp), [dark](evidence/homepage/pairs/top-rails-dark.webp); [gap](#other-gaps) |

## Layout

### Columns, order and visibility

| Width | shadcn | RemixCN | Result |
| --- | --- | --- | --- |
| 390 | A 546px-wide screenshot of the desktop gallery ("Dashboard"), cropped at the side, no live cards | Column 1 live: UI elements, the four sidebars, Savings Targets | Differs on purpose, see [Narrow screens](#narrow-screens) |
| 768 (48rem) | Columns 1 and 4 | Columns 1 and 4 | Match |
| 1024 (64rem) | Columns 1, 2 and 4 | Columns 1, 2 and 4 | Match |
| 1280 | Columns 1, 2 and 4, 395px each | Columns 1, 2 and 4, 395px each | Match |
| 1400 (87.5rem) and 1440 | Columns 1 to 4, 330px each | Columns 1 to 4, 330px each | Match |
| 1900 | Column 5 joins: Distribute Track, Analytics, Notifications, Power Usage | Still four columns on December 4. Column 5 joins since #1642 | Match, see [The fifth column](#the-fifth-column) |
| 2200 | Skeleton rails beside the grid, at half opacity, hidden from assistive technology | No rails | Differs on purpose, see [The margins](#the-margins-from-2200px) |

Within each column, both sites keep the cards in the same order at every width. The one exception is the four sidebars:

- **Their order.** shadcn's source lists Overview first, and the grid places it in the second row, below Planning and Support. So Tab goes Overview, Planning, Support, Account, from the second row up to the first and back. RemixCN lists them as they show, Planning, Support, Overview, Account, so reading and Tab follow the screen. [Differs: accessibility](#differences-for-remix-or-accessibility).
- **Their layout.** shadcn keeps them two by two at every width, down to 147px each at 1024, and no label in them is cut off. RemixCN's grid wants 10rem (160px) per sidebar, so whenever column 1 is narrower than about 340px it stacks them one per row: at 768, 1024, 1440 and 1464 wide. They sit two by two at 1280, 1700 and 1920. At 1440 the stack makes RemixCN's gallery 1827px tall, where shadcn's is 1402px. [Gap](#other-gaps).

### Panel, fade and footer

Measured at each size and theme:

| | shadcn | RemixCN | Result |
| --- | --- | --- | --- |
| Panel | `muted` in light, `background` in dark; 48px padding at 768, 24px at 1024 and up; none at the bottom | The same colors and padding; 16px at 390 | Match |
| Gap between cards | 32px at 768, 24px at 1024 and up | The same; 16px at 390 | Match |
| Top wash | 480px from `background` through `muted` to transparent; hidden in dark | 480px, the same stops; in dark it draws `background` to `background`, so nothing shows | Match by eye |
| Bottom fade | Its classes give 192px, 320px from 64rem and 256px from 80rem, from `background` through `muted` at 80%; measured 256px at 1280, 1440, 1920 and 2300 | The same heights and stops in `docs.css`; measured 256px at 1280, 1440, 1920 and 2300, and 192px at 390 | Match |
| Fade and footer | Ends exactly on the footer's top line (0px) at 1280, 1440, 1920 and 2300 | Ends exactly on it (0px) at 390, 1280, 1440, 1920 and 2300 | Match |
| Fade and pointers | Takes pointer presses: at the gallery's end, a press on Scheduled transfers, Recurring card payments, Update Security, Danger Zone or the password field reaches the fade, not the control | Lets presses through: every control under it gets the press | Differs on purpose, see below |
| What the fade covers | The bottoms of all columns, which end within 45px of each other | At 1280, column 4's end: columns 1 and 2 end about 140px and 195px above the gallery's end. At 1440, column 1's: columns 2, 3 and 4 end about 575px, 440px and 335px above it, over the bare panel | [Gap](#other-gaps) |

### Focus and scroll under the fade

Tab from just before the gallery to just after it, at each size:

| | shadcn | RemixCN |
| --- | --- | --- |
| Tab stops at 1280 / 1440 / 390 | 41 / 55 / 0 | 41 / 54 / 31 |
| Stops the fade covers once the browser scrolls to them | 2 at 1280, 5 at 1440 | 3 at 1280, 0 at 1440 |
| A pointer at a covered stop reaches it | 0 of 2, 0 of 5 | 3 of 3 |
| A covered stop shows above the fade | No: the fade sits over it at z-index 20 | Yes: the cell that holds focus rises above it ([#258](https://github.com/janhesters/remixcn/pull/258)'s tests check it) |
| Stops without a focus ring | 0 | 0 |

At 1440 none of RemixCN's stops is covered, because its gallery is taller and the fade covers only Savings Targets' figures, which have no controls. The stops are the same controls in the same order on both sites, apart from the sidebars' order and shadcn's Forgot? link, which makes its count one higher at 1440.

### Narrow screens

Below 48rem, shadcn shows a picture of the desktop gallery, 2560×2764 pixels, scaled to 140% of the window's width and cropped, with the alternative text "Dashboard". Its cards' text and controls reach no one: the picture has no other text, and nothing in it can be pressed or focused. RemixCN shows column 1 live at the window's width, with its controls, 31 Tab stops and no sideways scroll, and fades its end the same way. [Differs: accessibility](#differences-for-remix-or-accessibility).

## Look

All cards differ from the reference in the same ways, at every size and in both themes ([`summary.md`](evidence/homepage/summary.md) lists each card's values):

| | shadcn's home page | RemixCN |
| --- | --- | --- |
| Card corners | 24px (`rounded-[min(var(--radius-4xl),24px)]`; the sidebars 22px) | 14px, Nova's `--radius-xl` |
| Card padding and gap | 20px (`--card-spacing: --spacing(5)`) | 16px, Nova's |
| Card edge | No border: a 1px ring at 5% `foreground` (10% in dark) and `shadow-sm` | A 1px border at 10% `foreground`, no shadow |
| Font | Geist | Inter, then the system's |
| Card title | 16px, weight 500, line height 24px | 16px, weight 500, line height 22px |
| Buttons | Pill-shaped | Nova's rounded rectangles |
| Text fields and select | Filled with `muted`, no border | Nova's bordered fields |
| Focus ring | A 3px ring drawn as a box shadow, such as `rgba(162, 162, 162, 0.3)` around the Name field's group, about 1.3:1 against the white card, and `rgb(161, 161, 161)` around a sidebar row, about 2.6:1 | A 2px outline in `--ring`, `rgb(115, 115, 115)`, about 4.7:1 |

The focus ring differs on purpose, for accessibility: RemixCN draws it as an outline, which forced colors keep and box shadows lose, at 3:1 or more (WCAG 1.4.11 Non-text Contrast), as AGENTS.md's focus convention says. The rest is a gap: shadcn's home page draws its gallery in a style of its own, not the Nova style of its Base UI docs, which RemixCN's default look follows (R-1228, [#232](https://github.com/janhesters/remixcn/issues/232)). Colors, the panel, the fade, the card widths and the type sizes match. [Gap](#other-gaps).

## Structure

The capture reads each card's rendered HTML at every size that shows it: one line per element with its tag, part slot, role, ARIA and state attributes. [`summary.md`](evidence/homepage/summary.md#rendered-structure) shows the lines only one site renders, card by card at 1440 in light, and `homepage.json` holds every outline under `structure`. On each site, every card renders the same structure at 1280 and 1440, in light and in dark, and RemixCN's column 1 renders it at 390 too. Each card's accessibility tree at 1440 is under `trees`. They differ in these ways:

- **Card titles:** RemixCN's are `h3` headings, under the gallery's hidden "Examples" heading; shadcn's are `div`s, plain text in the tree. Screen reader users can move from card to card by heading on RemixCN.
- **Radios, checkbox and switch:** RemixCN renders native inputs: `type=radio` and `type=checkbox`, the switch a checkbox with `role=switch`, each named with `aria-label`. shadcn renders Base UI's spans with `role=radio`, `checkbox` or `switch` and `aria-checked`, each beside a native input hidden from assistive technology (`aria-hidden`, `tabindex=-1`). Both trees show the same roles, names and checked states.
- **Payout Threshold's currency:** shadcn's is Base UI's Select, a `button` with `role=combobox` and `aria-haspopup=listbox`, beside a hidden input, whose options exist only while its list is open. RemixCN's is a native `select`, whose three options are always in the tree. Both are named "Preferred Currency". The interaction sweep keys shadcn's button by the text it shows, so [`summary.md`](evidence/homepage/summary.md#payout-threshold-1) lists the two on separate rows.
- **Parts that don't show:** shadcn's UI elements card also renders a second checkbox, "Enable push alerts", and a switch, "Enable advanced setting", that show at none of the captured sizes; RemixCN renders neither. RemixCN keeps its closed alert dialog and menus in the page, hidden, linked from their triggers with `aria-controls`; shadcn's Base UI mounts them only while open.
- **Icons:** shadcn's `svg`s carry no `aria-hidden`, so they show in the tree as images without a name; RemixCN hides its decorative icons with `aria-hidden`.
- **Names:** RemixCN names the Name and Message fields with `aria-label`, where shadcn's take their names from their placeholders; the chat's composer group "Next message", where shadcn's has none; the breadcrumb "Payments breadcrumb", against "breadcrumb"; and the QR code "QR code of remixcn.com", against "Connect device QR code". Savings Targets' progress bar reads "Real Estate" against "Real estate".
- **States:** RemixCN's sidebar rows say whether they're pressed (`aria-pressed`), Overview's first row true, and View Full Report whether its report is open (`aria-expanded`). shadcn's say neither.
- **Results:** Set a new milestone, Payout Threshold, Account Access and Payments each have a status region (`role=status`) on RemixCN, which announces the result an action shows.
- **Links and buttons:** shadcn's Payments rows and Danger Zone are links to `#`, and the breadcrumb's Home links to `#`; RemixCN's rows and Danger Zone are buttons, and Home links to `/`. shadcn's Account Access has a Forgot? link beside the password label; RemixCN's has none.
- **Claimable Balance:** RemixCN's amount is the card's heading, with a part hidden from assistive technology, and its separator is decorative (`role=none`); shadcn's separator is a `separator` in the tree.
- **Attributes no reader meets:** RemixCN's buttons carry `data-variant` and `data-size`, and shadcn's carry `tabindex=0`.

## Behavior

At 1440×900 in light, the capture pressed every control of the 15 shared cards by pointer and by keyboard, on both sites, then every control a press showed, such as Undo, and it chose EUR as Payout Threshold's currency before pressing Save Threshold ([`summary.md`](evidence/homepage/summary.md#interactions-1440900-light) has each press). Every press has a result; none is marked not captured. Neither site sent a request for any press, apart from RemixCN's breadcrumb Home, which opens the home page in place.

**The same on both:**

- **UI elements:** the buttons take focus and do nothing else; both fields take typed text; Banana's radio, the checkbox and the switch change state by pointer and by Space. Alert Dialog opens an alert dialog with focus on Don't allow, and the quick actions menu opens with focus on its content by pointer and on Mute Conversation by keyboard. Escape closes both and gives focus back to the trigger. [Alert dialog](evidence/homepage/pairs/pressed-ui-elements---alert-dialog--wide-light.webp), [quick actions](evidence/homepage/pairs/pressed-ui-elements---open-quick-actions--wide-light.webp).
- **The text fields** of Set a new milestone, Payout Threshold and Account Access take typed text.
- **New Chat:** Add files opens the same menu, Escape closes it and gives focus back; Reset conversation changes nothing in the empty demo. [Add files](evidence/homepage/pairs/pressed-chat---add-files--wide-light.webp).
- **New Chat's Send:** both send the queued message, stream the same reply and put the next message in the field, and both show Scroll to end while the reply streams. [Send, settled](evidence/homepage/pairs/pressed-chat---send--wide-light.webp). Focus differs: see below.
- **Payments:** Account options opens the same three-item menu, and Escape gives focus back. [Account options](evidence/homepage/pairs/pressed-payments---account-options--wide-light.webp).

**Different:**

| Card | Control | shadcn | RemixCN |
| --- | --- | --- | --- |
| Sidebars | A row | Takes focus; the highlighted row stays as it was, and no row has a current state for assistive technology | Becomes the current row, marked pressed |
| Contribution History | View Full Report | Takes focus, nothing else | Opens the month-by-month report and becomes Hide Full Report, which closes it again; focus stays on the button |
| Q2 Dividend Income, Payout Threshold | Dismiss | Takes focus, nothing else | Hides the card and shows "Dividend income dismissed." or "Payout threshold dismissed." with Undo, which takes focus. Undo brings the card back as it was and gives focus back to Dismiss. The same by pointer and by keyboard |
| Set a new milestone | Create Goal, Cancel | Take focus, nothing else | Create Goal asks for the missing name and moves focus to it; Cancel says nothing was saved |
| Payout Threshold | Currency | Base UI's Select: opens a listbox (USD, EUR, GBP, …), and Escape closes it. Choosing EUR with a click, or with Enter, ArrowDown and Enter, shows "EUR — Euro" and leaves focus on the button | A native select of USD, EUR and CHF, whose list the browser draws outside the page. ArrowDown on the closed select chooses EUR and keeps focus on it. A pointer can't reach the browser's list in the capture, so the pointer choice is made with Playwright's `selectOption`, and focus is then on the page's body |
| Payout Threshold | Save Threshold | Takes focus, nothing else, also after choosing EUR | Says what it saved, with the chosen currency: "Saved: payouts start at $2,500.00, in USD (US Dollar). Nothing left this page.", or "in EUR (Euro)" after choosing EUR; focus stays on the button |
| Account Access | Update Security | Takes focus by keyboard; a pointer press lands on the fade | Asks for the missing email and password and moves focus to the first |
| Account Access | Forgot? | Goes to `#` | No such link |
| Account Access, Payments | Danger Zone and the three rows | Go to `#`; the pointer presses on Danger Zone and the two lower rows land on the fade | Say on the card what an app would open |
| Payments | Home | Goes to `#` | Opens RemixCN's home page in place |

So RemixCN gives each action a result on the page, as [PR #258](https://github.com/janhesters/remixcn/pull/258) chose, where shadcn's cards are mostly still. That's a difference in RemixCN's favor for a reader trying the cards, but not a match: it's listed under [Other gaps](#other-gaps). After Send, shadcn's button greys out while the reply streams and focus falls to the page's body; RemixCN keeps focus on Send. Pressing Scroll to end while the reply streams leaves shadcn's focus on the body; on RemixCN a pointer press moves focus to the messages, and Enter moves it to Send. That's [for accessibility](#differences-for-remix-or-accessibility). 600ms after the press, RemixCN's card text also holds the status line "No messages queued. Reset the conversation.", which the settled screenshot doesn't show.

## Differences for Remix or accessibility

Each is a difference on purpose, with the reason the capture observed:

- **The sidebars' Tab order** follows the screen on RemixCN, where shadcn's moves from the second row to the first (WCAG 2.4.3 Focus Order, 1.3.2 Meaningful Sequence). Observed in each Tab walk.
- **Below 48rem,** RemixCN runs column 1 live, where shadcn's picture reaches assistive technology only as "Dashboard" and has nothing to press (WCAG 1.1.1 Non-text Content, 1.4.5 Images of Text). Observed at 390 in both themes.
- **The fade lets pointers through, and a focused card rises above it.** On shadcn, the fade takes the press of every control under it, and keyboard focus lands on controls it covers and fades (WCAG 2.4.11 Focus Not Obscured). Observed: 0 of 5 covered controls reachable by pointer on shadcn at 1440, 3 of 3 on RemixCN at 1280.
- **The focus ring** is a 2px outline at about 4.7:1 against the card, where shadcn's is a box shadow at about 1.3:1 around a field and 2.6:1 around a sidebar row (WCAG 1.4.11 Non-text Contrast), and an outline stays in forced colors. Measured on every Tab stop.
- **Card titles are headings, decorative icons are hidden, and results are announced.** Observed in the accessibility trees above.
- **Focus stays on Send** after the chat sends, where shadcn's falls to the page's body, so a screen reader user loses their place (WCAG 2.4.3 Focus Order). Observed by pointer and by keyboard.

## Other gaps

None of these is tied to Remix or accessibility. The Owner column says which are fixed since. Changes to the gallery need their own approved scope, as [#434](https://github.com/janhesters/remixcn/issues/434)'s brief says.

| Gap | Where | Owner |
| --- | --- | --- |
| The cards' look: 24px corners, 20px padding, ring and shadow instead of a border, Geist, pill buttons and filled fields | Every card | None yet. The home page's style isn't the Nova style R-1228 chose for RemixCN, so matching it is Jan's choice |
| The sidebars stack one per row where column 1 is narrower than about 340px, at 768, 1024 and 1440 among others; at 1440 this makes the gallery 425px taller and leaves columns 2 to 4 ending far above the fade | Column 1 | Fixed by [#571](https://github.com/janhesters/remixcn/issues/571) at 1440 and by [#1519](https://github.com/janhesters/remixcn/issues/1519) at the rest, see [The columns](#the-columns) |
| The fifth column, from 1900px: Distribute Track, Analytics, Notifications, Power Usage | Column 5 | Fixed by [#1642](https://github.com/janhesters/remixcn/issues/1642), see [Fixed in #1642](#fixed-in-1642) |
| The skeleton rails from 2200px | Beside the grid | Kept out on purpose, so the margins stay clear: the 23 faded cards are decorative placeholders. [The margins](#the-margins-from-2200px) records the choice, which the repository owner may still review. [PR #258](https://github.com/janhesters/remixcn/pull/258) left them out |
| Content: Contribution History's bars and months, Upcoming's date, Claimable Balance's figures, Q2 Dividend Income's holdings, Target Date, the currency's label and the amount's format, as the [inventory](#the-grid-inventory) lists. [PR #258](https://github.com/janhesters/remixcn/pull/258) noted the live site had already changed some of them since `96da9cc` | Columns 1 to 3 | Fixed by [#1519](https://github.com/janhesters/remixcn/issues/1519), apart from the ones it keeps with a reason, see [The content](#the-content) |
| Account Access's Forgot? link | Column 3 | Fixed by [#1519](https://github.com/janhesters/remixcn/issues/1519), see [Forgot?](#forgot) |
| Payout Threshold's currency is a native select, not Select | Column 3 | None yet; [PR #258](https://github.com/janhesters/remixcn/pull/258) chose it |
| Payments' rows and Danger Zone are buttons that show a result, not links | Columns 3 and 4 | None yet; [PR #258](https://github.com/janhesters/remixcn/pull/258) chose it so nothing leaves the page |
| Every action shows a result on RemixCN, where most of shadcn's do nothing, and the sidebars mark the current row: see [Behavior](#behavior) | Most cards | None yet; [PR #258](https://github.com/janhesters/remixcn/pull/258) chose it |
| The chart's monthly values in its accessible description; Message Scroller loading while its column is hidden; phrasing content in the row buttons; the sample password; the currency in Payout Threshold's message | Columns 2, 3 and 4 | [#283](https://github.com/janhesters/remixcn/issues/283) |
