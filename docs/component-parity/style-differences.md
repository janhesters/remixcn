# Recorded differences, 23 December 2026

This table lists where RemixCN's component pages differ from shadcn's Base UI docs, taken before any component's own Nova change ([#1476](https://github.com/janhesters/remixcn/issues/1476)). The shared colors ([#1481](https://github.com/janhesters/remixcn/issues/1481)) and control states ([#1487](https://github.com/janhesters/remixcn/issues/1487)) had landed already. All 66 component pages were measured at 1280×800 and 390×844, in light and dark: the main demo, the examples both sites have, how their controls take a pointer, a key and a tap, and the docs page around them. That isn't everything: [what wasn't measured](#not-measured) has its own list, and no conclusion here covers it. Every row says to fix or to keep the difference, and why.

The 1172 rows to fix are [below](#to-fix). The rows to keep have pages of their own, since GitHub doesn't show one this long: 1828 are [choices of RemixCN's](style-differences-keep.md), and shadcn's page itself causes [the other 895](style-differences-reference.md). `bun run parity:styles --table` prints both as one table from the records in [`styles/`](styles/), and the [README](README.md#recorded-comparison) explains how everything is measured. This page is a dated snapshot. The records hold every exact value, and the manual command compares later builds with them.

## Inputs

| | shadcn | RemixCN |
| --- | --- | --- |
| Pages | `https://ui.shadcn.com/docs/components/base/<name>` | `https://remixcn.com/docs/components/<name>/` |
| Build | Deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, from the page's `data-dpl-id` | Local `dist/site`, whose sources last changed in [`c5c950b82`](https://github.com/janhesters/remixcn/commit/c5c950b82c55b1aa6414e5738d01492ab759e409) |
| Look | Nova, Neutral, Lucide, 10px radius, in the docs' own Geist font | Default theme, 10px radius, with the pinned Inter |

- **Browser.** Chromium 156.0.8078.4 of the locked Playwright 1.64.1, headless, with a fresh context for each page and width.
- **The sidebar's larger links ([#1484](https://github.com/janhesters/remixcn/pull/1484)).** The local build measured here has them, so a sidebar link takes a press on its whole row, 206.5 by 32px, without a gap to the next. The first baseline, remixcn.com as [this run](https://github.com/janhesters/remixcn/actions/runs/51160056740) deployed it from [`732d7e193`](https://github.com/janhesters/remixcn/commit/732d7e1937ef07f8df492ac69985bcdd84642ea2), didn't: Kbd's link took one on 41.5 by 30px, with 2px between two links that followed neither.
- **Local and deployed.** Both are main at [`ac6133cc5`](https://github.com/janhesters/remixcn/commit/ac6133cc5d3b75c2cf2db8f843840bd7b840bd28), which remixcn.com serves since [this run](https://github.com/janhesters/remixcn/actions/runs/51264665192). Its pages have the same content as the local build's, apart from the random IDs each build writes, so only the local build was measured, since remixcn.com answers 429 after about 30 page loads. Between the first baseline and this build lie the sidebar's links, [#1481](https://github.com/janhesters/remixcn/issues/1481)'s colors, [#1487](https://github.com/janhesters/remixcn/issues/1487)'s control states and the home page. Repairs that landed later aren't in it, such as [#1511](https://github.com/janhesters/remixcn/issues/1511)'s for Bubble, so check a row against today's page before you fix it.
- **Failures.** No page failed to load or measure in the captures behind these records. An example or part only one site has says so in the row of its presence. The final capture of 27 RemixCN pages, taken a second time, gave the same value everywhere. Seven pages with long or cut-off Tab orders were measured once more later: Code Block, Context Menu, Data Table, Date Picker, Message Scroller, Resizable and Sidebar. All matched but Sidebar, whose trigger had kept a focus ring from the step before in dark. That was no difference, so its row is gone.
- **Pages without Nova.** shadcn shows Attachment, Bubble, Code Block, Drawer, Marker, Message, Message Scroller and Trace in its Rhea style, so their rows are no Nova target. Typography's page redirects to Typeset, so its demos are measured on their own pages, and Sidebar's demo in its frame. The [README](README.md#reference-pages-that-arent-nova) explains each.
- **Companions.** Form and Sonner have no component page of their own at shadcn, so they have no rows. The home page isn't part of this table.
- **Same enough to count as equal.** Two heights under 0.5px apart, two color channels one step apart, and two pressable widths within 12%. The [README](README.md#how-it-reads-them) lists what else is written alike.

## What it found

| Status | Fix | Keep | Means |
| --- | --- | --- | --- |
| Nova migration | 452 | 0 | RemixCN uses other measures than Nova's, mostly Vega's. |
| Docs page | 391 | 0 | The docs page around the example looks different. |
| Interaction gap | 329 | 0 | A control is smaller, or does less, than shadcn's. |
| Accepted choice | 0 | 1828 | RemixCN differs for a stated reason. |
| Reference page | 0 | 895 | shadcn's page causes it, such as its font or a demo in another style. |

A row covers every example, width and mode it names, always with the same two values. Its ID, such as `accordion-1a2b3`, stays the same while its place does. A `focus order` is what Tab reached at 1280×800 in light, up to a limit, and `maybe more` marks one that got that far. A `region order` comes from the docs page's markup, not from pressing Tab.

The differences that reach most pages, largest first:

- **The example's frame and code.** shadcn draws the preview and its code as one box with an 18px corner, 40px around the demo and numbered lines. RemixCN draws two boxes with 10px corners, 12px apart, with 24px around the demo, 16px on a phone, and no line numbers. Its copy button takes a press on 22px of height against 28px. That's [#1482](https://github.com/janhesters/remixcn/issues/1482).
- **The docs page's controls.** RemixCN's are smaller to press: 28px of height against 32px in the header, 28 by 28px against 49 by 49px on a phone, 26px against 35px for the installation tabs, and only the words of a link in the phone's menu and under On This Page. An arrow key moves between shadcn's tabs and opens the next, and in RemixCN it only moves the focus. The search button doesn't tell assistive technology that its dialog is open. That's [#1518](https://github.com/janhesters/remixcn/issues/1518).
- **Right-to-left examples.** shadcn's let the reader pick a language and open a note about the translation. RemixCN's have neither. That's [#1517](https://github.com/janhesters/remixcn/issues/1517).
- **Checkbox, Radio Group and Switch.** RemixCN's take a press on their own box alone: 16 by 16px for a checkbox or radio button, 32 by 18px for a switch. shadcn's reach past it, to a width of 36 to 39px and of 55px. Enter toggles shadcn's switch and not RemixCN's. That's [#1500](https://github.com/janhesters/remixcn/issues/1500).
- **Slider.** RemixCN's thumb takes a press on its own 12 by 12px. shadcn's reaches 7 to 8px past it, 27 by 27px. That's [#1501](https://github.com/janhesters/remixcn/issues/1501).
- **Settled since the first baseline.** That build differed from Nova in the colors of borders, muted text, the destructive color and the focus ring, on 236 rows, and in the ring of invalid controls and the fill of disabled fields, on 25. [#1481](https://github.com/janhesters/remixcn/issues/1481) and [#1487](https://github.com/janhesters/remixcn/issues/1487) matched them. The build measured here has both, and none of those rows is left.
- **Disabled controls and cursors.** Many of shadcn's disabled controls keep their place in the Tab order, and RemixCN's don't. RemixCN's buttons show the hand, and Nova's an arrow. Each component's own ticket has its part, and Button's is [#1490](https://github.com/janhesters/remixcn/issues/1490).
- **Sizes.** What still has Vega's measures, such as 36px controls against 32px and a 1px shadow, belongs to each component's own ticket below.

Each ticket has its rows [below](#who-fixes-what).

The largest groups to keep are the focus ring as an outline, 1px lines drawn as borders, invented content, larger press areas, and controls that keep the focus or do what they say where shadcn's demo doesn't.

### Who fixes what

| Ticket | Rows | Of them behavior | Pages |
| --- | --- | --- | --- |
| [#1477](https://github.com/janhesters/remixcn/issues/1477) | 8 | 2 | command |
| [#1478](https://github.com/janhesters/remixcn/issues/1478) | 20 | 15 | breadcrumb, dialog, pagination |
| [#1479](https://github.com/janhesters/remixcn/issues/1479) | 55 | 18 | alert, attachment, badge, card, code-block, direction, empty, message-scroller, progress, separator, skeleton |
| [#1482](https://github.com/janhesters/remixcn/issues/1482) | 274 | 4 | 33 pages |
| [#1488](https://github.com/janhesters/remixcn/issues/1488) | 44 | 12 | accordion, context-menu, dropdown-menu, menubar, tabs |
| [#1489](https://github.com/janhesters/remixcn/issues/1489) | 8 | 1 | hover-card, popover, tooltip |
| [#1490](https://github.com/janhesters/remixcn/issues/1490) | 55 | 45 | 37 pages |
| [#1491](https://github.com/janhesters/remixcn/issues/1491) | 5 | 0 | input |
| [#1492](https://github.com/janhesters/remixcn/issues/1492) | 27 | 3 | input-group |
| [#1493](https://github.com/janhesters/remixcn/issues/1493) | 1 | 0 | textarea |
| [#1494](https://github.com/janhesters/remixcn/issues/1494) | 17 | 6 | select |
| [#1495](https://github.com/janhesters/remixcn/issues/1495) | 3 | 0 | native-select |
| [#1496](https://github.com/janhesters/remixcn/issues/1496) | 46 | 36 | combobox |
| [#1497](https://github.com/janhesters/remixcn/issues/1497) | 7 | 2 | input-otp |
| [#1498](https://github.com/janhesters/remixcn/issues/1498) | 45 | 16 | toggle, toggle-group |
| [#1499](https://github.com/janhesters/remixcn/issues/1499) | 101 | 38 | field, label |
| [#1500](https://github.com/janhesters/remixcn/issues/1500) | 76 | 48 | checkbox, field, radio-group, select, switch |
| [#1501](https://github.com/janhesters/remixcn/issues/1501) | 13 | 12 | field, message-scroller, slider |
| [#1503](https://github.com/janhesters/remixcn/issues/1503) | 42 | 19 | calendar |
| [#1504](https://github.com/janhesters/remixcn/issues/1504) | 10 | 4 | date-picker |
| [#1505](https://github.com/janhesters/remixcn/issues/1505) | 11 | 0 | navigation-menu |
| [#1506](https://github.com/janhesters/remixcn/issues/1506) | 3 | 0 | sheet |
| [#1507](https://github.com/janhesters/remixcn/issues/1507) | 11 | 3 | sidebar |
| [#1508](https://github.com/janhesters/remixcn/issues/1508) | 3 | 1 | collapsible |
| [#1509](https://github.com/janhesters/remixcn/issues/1509) | 14 | 0 | item |
| [#1510](https://github.com/janhesters/remixcn/issues/1510) | 18 | 0 | kbd, typography |
| [#1511](https://github.com/janhesters/remixcn/issues/1511) | 4 | 4 | bubble |
| [#1512](https://github.com/janhesters/remixcn/issues/1512) | 8 | 1 | carousel |
| [#1513](https://github.com/janhesters/remixcn/issues/1513) | 17 | 0 | resizable |
| [#1514](https://github.com/janhesters/remixcn/issues/1514) | 20 | 5 | data-table |
| [#1515](https://github.com/janhesters/remixcn/issues/1515) | 4 | 3 | marker, trace |
| [#1516](https://github.com/janhesters/remixcn/issues/1516) | 58 | 8 | chart, questionnaire |
| [#1517](https://github.com/janhesters/remixcn/issues/1517) | 1 | 1 | the docs pages |
| [#1518](https://github.com/janhesters/remixcn/issues/1518) | 143 | 22 | the docs pages |

### Decisions behind the rows to keep

510 of the rows to keep have a decision on record, and 1074 name none, so their choice still needs a review. Each reason says which, and links the [earlier decision](prior-decisions.md) where there is one. The rest come from shadcn's own page, or paint the same another way, and need no decision.

## Not measured

The comparison is partial. Nothing in the rows or the findings above says anything about these:

- **Examples only one site has.** 228 of RemixCN's examples and 2 of shadcn's have no counterpart, so only their presence is recorded. The table below names them.
- **What opens in the other examples.** Menus, dialogs, lists and other panels are measured open in the main demo. In the other examples, the record says whether a press or key opens something, not how it looks.
- **Repeated controls.** Of an example's like controls, such as a calendar's days, only the first four are clicked or tapped. 460 of the 1446 controls weren't. Their area, cursor and ring are measured, and on the wide window how they look hovered and pressed. The first of a kind gets every action in light, and only a click and Space in dark.
- **The rest of a long Tab order.** `focus order` rows come from pressing Tab at 1280×800 in light, and the walk stops after two stops more than the example has controls, or after 14. These orders got that far on at least one site, so they end in `maybe more` and nothing here says what follows: Code Block's Wrap, Size, Trace, RTL and Languages, Context Menu's Sides, Data Table's Lead preview and RTL, Date Picker's Time Picker, Message Scroller's Keeping Context Visible and Tracking the Reader's Position, Resizable's Lead preview and RTL, and Sidebar's Lead preview. Data Table has 16 controls at shadcn, and its order ends at 14.
- **Tab order in dark, on a phone and backwards.** No example was walked in dark, at 390×844 or with Shift+Tab.
- **Tab order of the docs page.** Nobody pressed Tab through a whole page. The two `region order` rows list its regions in the order of the markup, so where Tab goes between them is an inference.
- **Keys and gestures.** The Up and Left arrows, Page Up, Page Down, Home, End, typing to find an item, dragging, swiping, a wheel, a long press, a right click outside the main demos, and how long a hover or press takes to open something. The phone's window gets taps, and no hover or keys.
- **Properties.** Width, margin, position, letter spacing, text wording, text alignment, and the length and curve of motion, since the pages run with reduced motion. [`states.md`](states.md) has the transition lengths. Opacity is only read for a hovered or pressed control.
- **Settings.** More contrast, forced colors, 200% text, other window sizes, other presets, and Firefox and WebKit. The `prefers-contrast: more` values of a kept color stay open until someone measures them here. [`colors.md`](colors.md) has those of [#1481](https://github.com/janhesters/remixcn/issues/1481).
- **Nova on eight pages.** shadcn's Attachment, Bubble, Code Block, Drawer, Marker, Message, Message Scroller and Trace pages show Rhea, so no live page gives their Nova values. Their records link Nova's source.
- **Arabic and Hebrew text.** The height of such a text of more than 24 characters depends on the machine's fonts, so it's left out.
- **What a press does in shadcn's self-running demos.** Message Scroller's demos and Carousel's autoplay one move by themselves, so a press may read differently from run to run. Message Scroller's rows hold what two of three runs gave.
- **Other pages.** Form and Sonner, which shadcn has no component page for, AI Elements, Blocks, Charts, Create, the guides and the home page.
- **A second full run.** It stopped after 27 of RemixCN's 66 pages, so most of the others were measured once.

| Component | Only at shadcn | Only at RemixCN | Controls not clicked |
| --- | --- | --- | --- |
| accordion | – | Rich content; Controlled; Hidden until found | – |
| alert | – | With icons; Live status | – |
| alert-dialog | – | With form; In a dialog | – |
| aspect-ratio | – | Ratios; Video | – |
| attachment | – | Files; Content only; Image picker; Untrusted; Composer; Upload; Right to left | 2 of 24 |
| avatar | – | Fallbacks; Picker | – |
| badge | – | Long text; Invalid | – |
| bubble | – | Sizes; Reaction buttons; Right to left | – |
| button | – | Variants and sizes; Icon only; As link; With icons; Loading; Invalid; Disabled; Form; Overrides | 4 of 34 |
| button-group | – | Basic; Vertical; With text; With icons; Sizes; With count; Pagination; Labelled; Stepper | 8 of 42 |
| calendar | Persian / Hijri / Jalali Calendar | Single; Multiple; Range, two months; In card; In popover | 323 of 414 |
| card | – | With form; Sizes; With image; Custom spacing | – |
| carousel | – | Loop; Invoices | – |
| chart | – | Area; Bar; Bar stacked; Bar negative; Line; Area stacked; Pie; Radial; Radar | – |
| checkbox | – | With title | 23 of 44 |
| code-block | – | Empty; Small Destructive; Wrap and Line Numbers; Diff Wrap; Header Edges; Single Line; Small Combinations; Streaming; Untrusted; In a Form | – |
| collapsible | – | Recovery keys | 4 of 20 |
| combobox | – | Sides; Large list; With form; Multiple, disabled; Multiple, invalid; Multiple, no remove; In a dialog; With other inputs; Disabled items; Controlled; Async | – |
| command | – | With a keyboard shortcut; Your filter; Checked | 2 of 18 |
| context-menu | – | With icons; With groups; On rows | – |
| data-table | – | Controlled; Server; States | 8 of 36 |
| date-picker | Natural Language Picker | – | – |
| dialog | – | With choices; Non-modal; Controlled | – |
| direction | – | Nested; Switch | – |
| drawer | – | Scrollable content; Custom size; With form; Controlled | – |
| dropdown-menu | – | Theme picker | – |
| empty | – | Basic; Outline and background; With avatars; With search; Loading | – |
| field | – | Horizontal; Sign in; Invoice form; Recipients | – |
| hover-card | – | Delays | 2 of 12 |
| input | – | With label; With description; Read only; Types; With datalist; With button; With native select | – |
| input-group | – | Basic; With addons; With buttons; Copy link; With kbd; In card; Textareas; In button group; Search form; Counter; Custom control | 33 of 77 |
| input-otp | – | Simple; Masked | – |
| item | – | Variants and sizes; With media; Group of links; With header and footer | – |
| kbd | – | Basic; With icons; In controls; With samp | – |
| label | – | With input; Disabled; With textarea | 5 of 16 |
| marker | – | Right to left | – |
| menubar | – | Basic; Sides; Vertical; Controlled | – |
| message | – | Default; Group chat; Status; Untrusted; Right to left | – |
| message-scroller | – | Right to left | – |
| native-select | – | Sizes; With a field; Controlled | – |
| navigation-menu | – | Basic; With indicator; Vertical | – |
| pagination | – | – | 3 of 19 |
| popover | – | Sides; Open on hover; Controlled; Nested; Modal | 2 of 12 |
| progress | – | Values; Indeterminate; Formatted; File list | – |
| questionnaire | – | Dialog; Async Validation; Submitting; Disabled; Native Form; Right to Left | – |
| radio-group | – | Grid; Controlled | 22 of 43 |
| resizable | – | Horizontal; Controlled; Collapsible | – |
| scroll-area | – | Both axes | – |
| select | – | Sides; With icons; Multiple; Sizes; Plan; With a button; With a field; Inline; In a dialog; Controlled; Form | – |
| separator | – | Horizontal; Vertical menu; In list | – |
| sheet | – | Long content | – |
| sidebar | – | – | 3 of 18 |
| skeleton | – | Reload | – |
| slider | – | Price form | – |
| spinner | – | In field | – |
| switch | – | With label; Controlled | 11 of 20 |
| table | – | Simple; With badges; With select; With input; Scrolling | – |
| tabs | – | Icon only; Automatic | – |
| textarea | – | With label; With description | – |
| toast | – | With action; Persistent; Deduplicated; Close all; Own viewport; Right to left | 1 of 7 |
| toggle | – | Basic; With icon; Formatting | – |
| toggle-group | – | Basic; Joined; Filter | 2 of 30 |
| tooltip | – | With icon; Long content; On a link; Formatted; Toolbar | 2 of 13 |

## Pictures

Both sites side by side, shadcn on the left: the page at its own size, and close-ups cut at the same place and size and shown at four times their size.

| Page | Wide, light | Wide, dark | Phone, light | Phone, dark |
| --- | --- | --- | --- | --- |
| Button | [page](evidence/styles/button-page-desktop-light.webp), [Default](evidence/styles/button-default-desktop-light.webp), [Outline](evidence/styles/button-outline-desktop-light.webp), [Outline focused](evidence/styles/button-outline-focused-desktop-light.webp), [frame](evidence/styles/button-frame-desktop-light.webp) | [page](evidence/styles/button-page-desktop-dark.webp), [Default](evidence/styles/button-default-desktop-dark.webp), [Outline](evidence/styles/button-outline-desktop-dark.webp), [Outline focused](evidence/styles/button-outline-focused-desktop-dark.webp), [frame](evidence/styles/button-frame-desktop-dark.webp) | [page](evidence/styles/button-page-mobile-light.webp), [Default](evidence/styles/button-default-mobile-light.webp), [Outline](evidence/styles/button-outline-mobile-light.webp), [Outline focused](evidence/styles/button-outline-focused-mobile-light.webp), [frame](evidence/styles/button-frame-mobile-light.webp) | [page](evidence/styles/button-page-mobile-dark.webp), [Default](evidence/styles/button-default-mobile-dark.webp), [Outline](evidence/styles/button-outline-mobile-dark.webp), [Outline focused](evidence/styles/button-outline-focused-mobile-dark.webp), [frame](evidence/styles/button-frame-mobile-dark.webp) |
| Input | [page](evidence/styles/input-page-desktop-light.webp), [input](evidence/styles/input-input-desktop-light.webp), [focused](evidence/styles/input-input-focused-desktop-light.webp), [frame](evidence/styles/input-frame-desktop-light.webp) | [page](evidence/styles/input-page-desktop-dark.webp), [input](evidence/styles/input-input-desktop-dark.webp), [focused](evidence/styles/input-input-focused-desktop-dark.webp), [frame](evidence/styles/input-frame-desktop-dark.webp) | [page](evidence/styles/input-page-mobile-light.webp), [input](evidence/styles/input-input-mobile-light.webp), [focused](evidence/styles/input-input-focused-mobile-light.webp), [frame](evidence/styles/input-frame-mobile-light.webp) | [page](evidence/styles/input-page-mobile-dark.webp), [input](evidence/styles/input-input-mobile-dark.webp), [focused](evidence/styles/input-input-focused-mobile-dark.webp), [frame](evidence/styles/input-frame-mobile-dark.webp) |
| Select | [page](evidence/styles/select-page-desktop-light.webp), [trigger](evidence/styles/select-trigger-desktop-light.webp), [open list](evidence/styles/select-list-open-desktop-light.webp), [frame](evidence/styles/select-frame-desktop-light.webp) | [page](evidence/styles/select-page-desktop-dark.webp), [trigger](evidence/styles/select-trigger-desktop-dark.webp), [open list](evidence/styles/select-list-open-desktop-dark.webp), [frame](evidence/styles/select-frame-desktop-dark.webp) | [page](evidence/styles/select-page-mobile-light.webp), [trigger](evidence/styles/select-trigger-mobile-light.webp), [open list](evidence/styles/select-list-open-mobile-light.webp), [frame](evidence/styles/select-frame-mobile-light.webp) | [page](evidence/styles/select-page-mobile-dark.webp), [trigger](evidence/styles/select-trigger-mobile-dark.webp), [open list](evidence/styles/select-list-open-mobile-dark.webp), [frame](evidence/styles/select-frame-mobile-dark.webp) |
| Checkbox | [page](evidence/styles/checkbox-page-desktop-light.webp), [checkbox](evidence/styles/checkbox-checkbox-desktop-light.webp), [focused](evidence/styles/checkbox-checkbox-focused-desktop-light.webp), [frame](evidence/styles/checkbox-frame-desktop-light.webp) | [page](evidence/styles/checkbox-page-desktop-dark.webp), [checkbox](evidence/styles/checkbox-checkbox-desktop-dark.webp), [focused](evidence/styles/checkbox-checkbox-focused-desktop-dark.webp), [frame](evidence/styles/checkbox-frame-desktop-dark.webp) | [page](evidence/styles/checkbox-page-mobile-light.webp), [checkbox](evidence/styles/checkbox-checkbox-mobile-light.webp), [focused](evidence/styles/checkbox-checkbox-focused-mobile-light.webp), [frame](evidence/styles/checkbox-frame-mobile-light.webp) | [page](evidence/styles/checkbox-page-mobile-dark.webp), [checkbox](evidence/styles/checkbox-checkbox-mobile-dark.webp), [focused](evidence/styles/checkbox-checkbox-focused-mobile-dark.webp), [frame](evidence/styles/checkbox-frame-mobile-dark.webp) |
| Card | [page](evidence/styles/card-page-desktop-light.webp), [card](evidence/styles/card-card-desktop-light.webp), [frame](evidence/styles/card-frame-desktop-light.webp) | [page](evidence/styles/card-page-desktop-dark.webp), [card](evidence/styles/card-card-desktop-dark.webp), [frame](evidence/styles/card-frame-desktop-dark.webp) | [page](evidence/styles/card-page-mobile-light.webp), [card](evidence/styles/card-card-mobile-light.webp), [frame](evidence/styles/card-frame-mobile-light.webp) | [page](evidence/styles/card-page-mobile-dark.webp), [card](evidence/styles/card-card-mobile-dark.webp), [frame](evidence/styles/card-frame-mobile-dark.webp) |

## To fix

| Row | Example or state · part | Width | Mode | Property | shadcn | RemixCN | Recommendation | Reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accordion-c6e17 | every example except Disabled · control<br>Disabled · control: Can I access my account history?, control: How do I update my email address | both | both | cursor | default | pointer | **Fix** [#1488] | [1](#reason-1) |
| accordion-00dbd | Disabled · example | desktop | light | focus order | 1, 2, 3 | 1, 3 | **Fix** [#1488] | [2](#reason-2) |
| accordion-be82f | Disabled · control: Premium feature information | both | light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | **Fix** [#1488] | [2](#reason-2) |
| accordion-a13f2 | Borders · root: #1 | desktop | both | height | 220px | 240px | **Fix** [#1488] | [3](#reason-3) |
| accordion-f57ee | Borders · root: #1 | both | both | padding | 0px | 0px 16px | **Fix** [#1488] | [4](#reason-4) |
| accordion-99b80 | Borders · panel: #1 | desktop | both | height | 90px | 110px | **Fix** [#1488] | [3](#reason-3) |
| accordion-846f3 | RTL · icon | both | both | height | 16px | not there | **Fix** [#1488] | [3](#reason-3) |
| accordion-c0179 | Disabled · control: Premium feature information | both | dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | **Fix** [#1488] | [2](#reason-2) |
| accordion-2f4af | main demo · root<br>Lead preview · root: #1 | mobile | both | height | 218px | 198px | **Fix** [#1482] | [5](#reason-5) |
| accordion-3fb73 | Lead preview · trigger: #3<br>Basic · trigger: #3<br>Borders · trigger: #1<br>Card · trigger: #2 | mobile | both | height | 62px | 42px | **Fix** [#1482] | [5](#reason-5) |
| accordion-527a2 | every example except Disabled, Borders, Card · control<br>Disabled · control: Can I access my account history?, control: How do I update my email address | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| accordion-069d7 | Lead preview · control: How can I contact customer suppo<br>Basic · control: What payment methods do you acce<br>RTL · control: هل يمكنني تغيير خطة الاشتراك الخ | mobile | both | target height | 62px | 42px | **Fix** [#1482] | [5](#reason-5) |
| accordion-bcff2 | Basic · root: #1 | mobile | both | height | 258px | 218px | **Fix** [#1482] | [5](#reason-5) |
| accordion-b3855 | Basic · panel: #1 | mobile | both | height | 110px | 90px | **Fix** [#1482] | [5](#reason-5) |
| accordion-b776c | Borders · root: #1 | mobile | both | height | 300px | 260px | **Fix** [#1488] | [3](#reason-3) |
| accordion-68207 | Borders · panel: #1 | mobile | both | height | 150px | 130px | **Fix** [#1488] | [3](#reason-3) |
| accordion-cf12e | Card · panel: #1 | mobile | both | height | 150px | 130px | **Fix** [#1482] | [5](#reason-5) |
| accordion-2579c | Borders · control: How does billing work?, control: Is my data secure? | mobile | both | target width | 226px | 274px | **Fix** [#1482] | [5](#reason-5) |
| accordion-72bdd | Card · root: #1 | mobile | both | height | 318px | 278px | **Fix** [#1482] | [5](#reason-5) |
| accordion-45a23 | Card · control: What subscription plans do you o, control: How does billing work? | mobile | both | target width | 228px | 274px | **Fix** [#1482] | [5](#reason-5) |
| alert-8eed4 | Action · root: #1 | both | both | padding | 8px 72px 8px 10px | 8px 10px | **Fix** [#1479] | [4](#reason-4) |
| alert-22dfd | Action · root: #1 | both | both | gap | 2px | 2px 0px | **Fix** [#1479] | [4](#reason-4) |
| alert-ed3df | Action · control: Enable | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| alert-befa1 | Lead preview · root: #2 | mobile | both | height | 100px | 80px | **Fix** [#1482] | [5](#reason-5) |
| alert-e5d0b | Lead preview · description: #2 | mobile | both | height | 60px | 40px | **Fix** [#1482] | [5](#reason-5) |
| alert-326c9 | Action · root: #1 | mobile | both | height | 80px | 114px | **Fix** [#1482] | [5](#reason-5) |
| alert-6aef7 | Custom Colors · root: #1 | mobile | both | height | 120px | 100px | **Fix** [#1482] | [5](#reason-5) |
| alert-51d86 | Custom Colors · title: #1 | mobile | both | height | 40px | 20px | **Fix** [#1482] | [5](#reason-5) |
| alert-dialog-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| aspect-ratio-d82a4 | main demo · root, image<br>Lead preview · root: #1, image: #1<br>RTL · root: #1, image: #1 | mobile | both | height | 146.25px | 173.25px | **Fix** [#1482] | [5](#reason-5) |
| attachment-8cb79 | every example except Image · control<br>Image · control: Remove workspace.png, control: Remove desk-reference.jpg, control: Remove office-reference.jpg | both | both | cursor | default | pointer | **Fix** [#1479] | [1](#reason-1) |
| attachment-52bc1 | Trigger · control: Preview research-summary.pdf | mobile | both | target width | 202px | 248px | **Fix** [#1482] | [5](#reason-5) |
| avatar-8a0b1 | Dropdown · control: shadcn | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| badge-8baae | With Icon · badge: Verified<br>With Spinner · badge: Deleting<br>RTL · badge: إشارة مرجعية | both | both | padding | 2px 8px 2px 6px | 0px 8px 0px 6px | **Fix** [#1479] | [4](#reason-4) |
| badge-abef6 | With Icon · badge: Bookmark<br>With Spinner · badge: Generating<br>Link · badge: Open Link<br>RTL · badge: متحقق | both | both | padding | 2px 6px 2px 8px | 0px 6px 0px 8px | **Fix** [#1479] | [4](#reason-4) |
| breadcrumb-80857 | Lead preview · control: More Toggle menu | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| breadcrumb-e7cde | Collapsed · list: #1, item: More | both | both | height | 20px | 24px | **Fix** [#1478] | [3](#reason-3) |
| breadcrumb-cf9bf | Dropdown · list: #1 | mobile | both | height | 46px | 20px | **Fix** [#1482] | [5](#reason-5) |
| bubble-71ccd | Links and Buttons · control: I forgot my password | both | both | target height | 44.75px | 40.75px | **Fix** [#1511] | [7](#reason-7) |
| bubble-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1511] | [1](#reason-1) |
| bubble-12be7 | Links and Buttons · control: I need help with my subscription, control: Something else. Talk to a human. | desktop | both | target height | 44.75px | 40.75px | **Fix** [#1511] | [7](#reason-7) |
| bubble-793bb | Alignment · root: #2, bubble: #2, content: #2<br>Reactions · root: #2, root: #3, bubble: #2, bubble: #3, content: #2, content: #3 | mobile | both | height | 90.25px | 63.5px | **Fix** [#1482] | [5](#reason-5) |
| bubble-aba5e | Links and Buttons · control: I need help with my subscription, control: Something else. Talk to a human. | mobile | both | target height | 67.5px | 40.75px | **Fix** [#1511] | [7](#reason-7) |
| button-4063a | every example except Spinner, Button Group, As Link, RTL · control<br>Button Group · control: Archive, control: Report, control: Snooze, control: More Options<br>RTL · control: زر, control: حذف, control: إرسال, control: Add | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| button-197bd | Size · button: Small | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1490] | [4](#reason-4) |
| button-76d37 | Secondary · control: Secondary<br>As Link · control: Login | desktop | light | hover | background-color rgb(229, 229, 229) | background-color rgb(231, 231, 231) | **Fix** [#1490] | [8](#reason-8) |
| button-025d2 | Spinner · button: Downloading | both | both | padding | 0px 10px 0px 8px | 4px 8px 4px 10px | **Fix** [#1490] | [4](#reason-4) |
| button-f3815 | Button Group · control: Go Back | desktop | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| button-group-14ec9 | Lead preview · control: Go Back<br>RTL · control: Go Back | desktop | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| button-group-dc958 | Lead preview · control: Archive, control: Report, control: Snooze, control: More Options<br>Orientation · control<br>Size · control<br>Nested · control: unnamed<br>Separator · control<br>Split · control<br>Input · control: Search<br>Input Group · control: unnamed, control: unnamed (2)<br>Dropdown Menu · control<br>Select · control: Send<br>Popover · control<br>RTL · control: أرشفة, control: تقرير, control: تأجيل, control: More Options | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| button-group-fe4a7 | Size · group: Small Button Group, button: Small, button: Button, button: Group<br>Separator · group: Copy Paste, button | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1490] | [4](#reason-4) |
| button-group-b05d5 | Nested · group: #1, group: #2<br>Input Group · group: #1, group: #2<br>Select · group: $ (2), group: #1 | desktop | both | height | 32px | 36px | **Fix** [#1490] | [3](#reason-3) |
| button-group-f80da | Nested · group: #3<br>Input · group: #1, button: #1<br>Input Group · group: #3<br>Select · group: $ | both | both | height | 32px | 36px | **Fix** [#1490] | [3](#reason-3) |
| button-group-15aec | Separator · control<br>Split · control | desktop | light | hover | background-color rgb(229, 229, 229) | background-color rgb(231, 231, 231) | **Fix** [#1490] | [8](#reason-8) |
| button-group-32f74 | Input · control<br>Select · control: $, control: 10.00 | both | both | target height | 32px | 36px | **Fix** [#1490] | [3](#reason-3) |
| button-group-6aeb5 | Input Group · control: unnamed (2) | desktop | light | Enter | now not pressed; focus on itself | closes, now not pressed; focus on itself | **Fix** [#1490] | [9](#reason-9) |
| button-group-bedca | Select · group: $ | both | both | gap | 8px | 0px | **Fix** [#1490] | [4](#reason-4) |
| button-group-250d2 | Select · group: #1 | both | both | gap | 0px | 8px | **Fix** [#1490] | [4](#reason-4) |
| button-group-b7672 | Select · control: $ | desktop | light | pressed | no change | border-color rgb(161, 161, 161) | **Fix** [#1490] | [8](#reason-8) |
| button-group-faab5 | RTL · back button: #1 | desktop | both | presence | shown | missing | **Fix** [#1490] | [10](#reason-10) |
| button-group-26d01 | Select · control: $ | desktop | dark | pressed | no change | border-color rgb(115, 115, 115) | **Fix** [#1490] | [8](#reason-8) |
| button-group-ffda8 | Nested · group: #1<br>Input Group · group: #1<br>Select · group: #1 | mobile | both | height | 32px | 76px | **Fix** [#1490] | [3](#reason-3) |
| calendar-ff902 | main demo · calendar<br>Lead preview · calendar: #1<br>Basic · calendar: #1<br>Month and Year Selector · calendar: #1 | both | both | height | 264.39px | 260.28px | **Fix** [#1503] | [11](#reason-11) |
| calendar-a3e55 | main demo · day<br>every example except Range Calendar, Date and Time Picker, Custom Cell Size · day<br>Range Calendar · day: 28, day: 29, day: 30, day: 31, day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 12 (2), day: 13 (2), day: 14 (2), day: 15 (2), day: 16 (2), day: 17 (2), day: 18 (2), day: 19 (2), day: 20 (2), day: 21 (2), day: 22 (2), day: 23 (2), day: 24 (2), day: 25 (2), day: 26 (2), day: 27 (2), day: 28 (3)<br>Date and Time Picker · day: 29, day: 30, day: 1, day: 2, day: 3, day: 4, day: 5, day: 6, day: 7, day: 8, day: 9, day: 10, day: 11, day: 13, day: 14, day: 15, day: 16, day: 17, day: 18, day: 19, day: 20, day: 21, day: 22, day: 23, day: 24, day: 25, day: 26, day: 27, day: 28, day: 29 (2), day: 30 (2), day: 31, day: 1 (2), day: 2 (2)<br>Custom Cell Size · day: 29, day: 30, day: 1 $100, day: 2 $100, day: 3 $100, day: 4 $100, day: 5 $120, day: 6 $120, day: 7 $100, day: 19 $120, day: 20 $120, day: 21 $100, day: 22 $100, day: 23 $100, day: 24 $100, day: 25 $100, day: 26 $120, day: 27 $120, day: 28 $100, day: 29 $100, day: 30 $100, day: 31 $100 | both | both | border-radius | 10px | 8px | **Fix** [#1503] | [12](#reason-12) |
| calendar-c49ed | main demo · previous<br>every example · previous | both | both | gap | 6px | 0px | **Fix** [#1503] | [13](#reason-13) |
| calendar-df977 | main demo · weekday<br>Lead preview · weekday<br>Basic · weekday<br>Range Calendar · weekday<br>Month and Year Selector · weekday<br>RTL · weekday | both | both | height | 22.39px | 18.28px | **Fix** [#1503] | [11](#reason-11) |
| calendar-52099 | Lead preview · example<br>Month and Year Selector · example<br>RTL · example | desktop | light | focus order | 1, 3, 4, 21 | 1, 2, 3, 4, 28 | **Fix** [#1503] | [14](#reason-14) |
| calendar-9149f | every example · day | both | both | line-height | 14px | 20px | **Fix** [#1503] | [4](#reason-4) |
| calendar-04049 | Lead preview · day: 15<br>RTL · day: 15 | both | light | background-color | rgb(0, 0, 0) | transparent | **Fix** [#1503] | [4](#reason-4) |
| calendar-11f35 | Lead preview · day: 15<br>RTL · day: 15 | both | light | color | rgb(250, 250, 250) | rgb(10, 10, 10) | **Fix** [#1503] | [4](#reason-4) |
| calendar-ce539 | Lead preview · day: 22, day: 23<br>RTL · day: 22, day: 23 | both | light | background-color | transparent | rgb(23, 23, 23) | **Fix** [#1503] | [4](#reason-4) |
| calendar-f999b | Lead preview · day: 22, day: 23<br>Basic · day: 22, day: 23<br>Month and Year Selector · day: 22, day: 23<br>Presets · day: 22, day: 23<br>Date and Time Picker · day: 22, day: 23<br>Custom Cell Size · day: 22 $100, day: 23 $100<br>RTL · day: 22, day: 23 | both | both | font-weight | 400 | 600 | **Fix** [#1503] | [4](#reason-4) |
| calendar-03742 | Lead preview · day: 22, day: 23<br>RTL · day: 22, day: 23 | both | light | color | rgb(0, 0, 0) | rgb(250, 250, 250) | **Fix** [#1503] | [4](#reason-4) |
| calendar-6ecf3 | Persian / Hijri / Jalali Calendar · example | both | both | presence | shown | missing | **Fix** [#1503] | [15](#reason-15) |
| calendar-3e640 | Custom Cell Size · control: Go to the Previous Month, control: Go to the Next Month, control: Choose the Month, control: Choose the Year, control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Tuesday, December 1st, 2026, control: Wednesday, December 2nd, 2026, control: Thursday, December 3rd, 2026, control: Friday, December 4th, 2026, control: Saturday, December 5th, 2026, control: Sunday, December 6th, 2026, control: Monday, December 7th, 2026, control: Tuesday, December 8th, 2026, sel, control: Wednesday, December 9th, 2026, s, control: Thursday, December 10th, 2026, s, control: Friday, December 11th, 2026, sel, control: Saturday, December 12th, 2026, s, control: Sunday, December 13th, 2026, sel, control: Monday, December 14th, 2026, sel, control: Today, Tuesday, December 15th, 2, control: Wednesday, December 16th, 2026,, control: Thursday, December 17th, 2026, s, control: Friday, December 18th, 2026, sel, control: Saturday, December 19th, 2026, control: Sunday, December 20th, 2026, control: Monday, December 21st, 2026, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026, control: Thursday, December 24th, 2026, control: Friday, December 25th, 2026, control: Saturday, December 26th, 2026, control: Sunday, December 27th, 2026, control: Monday, December 28th, 2026, control: Tuesday, December 29th, 2026, control: Wednesday, December 30th, 2026, control: Thursday, December 31st, 2026 | both | both | presence | shown | missing | **Fix** [#1503] | [10](#reason-10) |
| calendar-395f6 | Lead preview · weekday<br>Basic · weekday<br>Range Calendar · weekday<br>Month and Year Selector · weekday<br>RTL · weekday | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1503] | [4](#reason-4) |
| calendar-f8a4a | Lead preview · control: Go to the Previous Month, control: Choose the Month, control: Choose the Year, control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Tuesday, December 1st, 2026, control: Wednesday, December 2nd, 2026, control: Thursday, December 3rd, 2026, control: Friday, December 4th, 2026, control: Saturday, December 5th, 2026, control: Sunday, December 6th, 2026, control: Monday, December 7th, 2026, control: Tuesday, December 8th, 2026, control: Wednesday, December 9th, 2026, control: Thursday, December 10th, 2026, control: Friday, December 11th, 2026, control: Saturday, December 12th, 2026, control: Sunday, December 13th, 2026, control: Monday, December 14th, 2026, control: Today, Tuesday, December 15th, 2, control: Wednesday, December 16th, 2026, control: Thursday, December 17th, 2026, control: Friday, December 18th, 2026, control: Saturday, December 19th, 2026, control: Sunday, December 20th, 2026, control: Monday, December 21st, 2026, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026, control: Thursday, December 24th, 2026, control: Friday, December 25th, 2026, control: Saturday, December 26th, 2026, control: Sunday, December 27th, 2026, control: Monday, December 28th, 2026, control: Tuesday, December 29th, 2026, control: Wednesday, December 30th, 2026, control: Thursday, December 31st, 2026<br>Basic · control<br>Range Calendar · control<br>Month and Year Selector · control: Go to the Previous Month, control: Choose the Month, control: Choose the Year, control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Tuesday, December 1st, 2026, control: Wednesday, December 2nd, 2026, control: Thursday, December 3rd, 2026, control: Friday, December 4th, 2026, control: Saturday, December 5th, 2026, control: Sunday, December 6th, 2026, control: Monday, December 7th, 2026, control: Tuesday, December 8th, 2026, control: Wednesday, December 9th, 2026, control: Thursday, December 10th, 2026, control: Friday, December 11th, 2026, control: Saturday, December 12th, 2026, control: Sunday, December 13th, 2026, control: Monday, December 14th, 2026, control: Today, Tuesday, December 15th, 2, control: Wednesday, December 16th, 2026, control: Thursday, December 17th, 2026, control: Friday, December 18th, 2026, control: Saturday, December 19th, 2026, control: Sunday, December 20th, 2026, control: Monday, December 21st, 2026, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026, control: Thursday, December 24th, 2026, control: Friday, December 25th, 2026, control: Saturday, December 26th, 2026, control: Sunday, December 27th, 2026, control: Monday, December 28th, 2026, control: Tuesday, December 29th, 2026, control: Wednesday, December 30th, 2026, control: Thursday, December 31st, 2026<br>Presets · control<br>Date and Time Picker · control: Go to the Previous Month, control: Go to the Next Month, control: Sunday, November 29th, 2026, control: Monday, November 30th, 2026, control: Tuesday, December 1st, 2026, control: Wednesday, December 2nd, 2026, control: Thursday, December 3rd, 2026, control: Friday, December 4th, 2026, control: Saturday, December 5th, 2026, control: Sunday, December 6th, 2026, control: Monday, December 7th, 2026, control: Tuesday, December 8th, 2026, control: Wednesday, December 9th, 2026, control: Thursday, December 10th, 2026, control: Friday, December 11th, 2026, control: Saturday, December 12th, 2026, s, control: Sunday, December 13th, 2026, control: Monday, December 14th, 2026, control: Today, Tuesday, December 15th, 2, control: Wednesday, December 16th, 2026, control: Thursday, December 17th, 2026, control: Friday, December 18th, 2026, control: Saturday, December 19th, 2026, control: Sunday, December 20th, 2026, control: Monday, December 21st, 2026, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026, control: Thursday, December 24th, 2026, control: Friday, December 25th, 2026, control: Saturday, December 26th, 2026, control: Sunday, December 27th, 2026, control: Monday, December 28th, 2026, control: Tuesday, December 29th, 2026, control: Wednesday, December 30th, 2026, control: Thursday, December 31st, 2026, control: Friday, January 1st, 2027, control: Saturday, January 2nd, 2027<br>Booked dates · control: Go to the Previous Month, control: Go to the Next Month, control: Sunday, December 28th, 2025, control: Monday, December 29th, 2025, control: Tuesday, December 30th, 2025, control: Wednesday, December 31st, 2025, control: Thursday, January 1st, 2026, control: Friday, January 2nd, 2026, control: Saturday, January 3rd, 2026, control: Sunday, January 4th, 2026, control: Monday, January 5th, 2026, control: Tuesday, January 6th, 2026, sele, control: Wednesday, January 7th, 2026, control: Thursday, January 8th, 2026, control: Friday, January 9th, 2026, control: Saturday, January 10th, 2026, control: Sunday, January 11th, 2026, control: Tuesday, January 27th, 2026, control: Wednesday, January 28th, 2026, control: Thursday, January 29th, 2026, control: Friday, January 30th, 2026, control: Saturday, January 31st, 2026<br>Week Numbers · control<br>RTL · control: Go to the Previous Month, control: Choose the Month, control: Choose the Year, control: الأحد, نوفمبر 29, 2026, control: الاثنين, نوفمبر 30, 2026, control: الثلاثاء, ديسمبر 1, 2026, control: الأربعاء, ديسمبر 2, 2026, control: الخميس, ديسمبر 3, 2026, control: الجمعة, ديسمبر 4, 2026, control: السبت, ديسمبر 5, 2026, control: الأحد, ديسمبر 6, 2026, control: الاثنين, ديسمبر 7, 2026, control: الثلاثاء, ديسمبر 8, 2026, control: الأربعاء, ديسمبر 9, 2026, control: الخميس, ديسمبر 10, 2026, control: الجمعة, ديسمبر 11, 2026, control: السبت, ديسمبر 12, 2026, control: الأحد, ديسمبر 13, 2026, control: الاثنين, ديسمبر 14, 2026, control: Today, الثلاثاء, ديسمبر 15, 2026, control: الأربعاء, ديسمبر 16, 2026, control: الخميس, ديسمبر 17, 2026, control: الجمعة, ديسمبر 18, 2026, control: السبت, ديسمبر 19, 2026, control: الأحد, ديسمبر 20, 2026, control: الاثنين, ديسمبر 21, 2026, control: الثلاثاء, ديسمبر 22, 2026, control: الأربعاء, ديسمبر 23, 2026, control: الخميس, ديسمبر 24, 2026, control: الجمعة, ديسمبر 25, 2026, control: السبت, ديسمبر 26, 2026, control: الأحد, ديسمبر 27, 2026, control: الاثنين, ديسمبر 28, 2026, control: الثلاثاء, ديسمبر 29, 2026, control: الأربعاء, ديسمبر 30, 2026, control: الخميس, ديسمبر 31, 2026 | both | both | cursor | default | pointer | **Fix** [#1503] | [1](#reason-1) |
| calendar-42c52 | Lead preview · control: Go to the Next Month<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month | both | both | cursor | default | not-allowed | **Fix** [#1503] | [1](#reason-1) |
| calendar-f3058 | Lead preview · control: Go to the Next Month, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026<br>Basic · control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026<br>Month and Year Selector · control: Go to the Next Month, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026<br>Presets · control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026<br>Date and Time Picker · control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026<br>RTL · control: Go to the Next Month, control: الثلاثاء, ديسمبر 22, 2026, control: الأربعاء, ديسمبر 23, 2026 | desktop | light | hover | background-color rgb(245, 245, 245) | no change | **Fix** [#1503] | [8](#reason-8) |
| calendar-49e46 | Lead preview · control: Go to the Next Month<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month | desktop | both | pressed | translate 0px 1px | no change | **Fix** [#1503] | [8](#reason-8) |
| calendar-5e83d | Lead preview · control: Go to the Next Month<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month | desktop | both | click | nothing; focus on itself | nothing; focus on nothing | **Fix** [#1503] | [14](#reason-14) |
| calendar-6308a | Lead preview · control: Go to the Next Month<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month | desktop | light | edge click | nothing; focus on itself | nothing; focus on nothing | **Fix** [#1503] | [14](#reason-14) |
| calendar-88055 | Lead preview · control: Today, Tuesday, December 15th, 2<br>RTL · control: Today, الثلاثاء, ديسمبر 15, 2026 | desktop | light | hover | no change | background-color rgb(245, 245, 245) | **Fix** [#1503] | [8](#reason-8) |
| calendar-32646 | Basic · day: 22, day: 23<br>Month and Year Selector · day: 22, day: 23<br>Presets · day: 22, day: 23<br>Date and Time Picker · day: 22, day: 23<br>Custom Cell Size · day: 22 $100, day: 23 $100 | both | light | background-color | transparent | rgb(245, 245, 245) | **Fix** [#1503] | [4](#reason-4) |
| calendar-9bf7e | Range Calendar · calendar: #1 | desktop | both | height | 264.39px | 260.28px | **Fix** [#1503] | [11](#reason-11) |
| calendar-6fa2a | Range Calendar · day: 17, day: 24, day: 31 (2), day: 7 (2)<br>Custom Cell Size · day: 12 $120 | both | both | border-radius | 0px 8px 8px 0px | 0px | **Fix** [#1503] | [4](#reason-4) |
| calendar-4578f | Range Calendar · day: 18, day: 25, day: 1 (2), day: 8 (2)<br>Custom Cell Size · day: 13 $120 | both | both | border-radius | 8px 0px 0px 8px | 0px | **Fix** [#1503] | [4](#reason-4) |
| calendar-f5de5 | Presets · control: Today | desktop | both | target width | 86.66px | 71.66px | **Fix** [#1503] | [7](#reason-7) |
| calendar-07d0b | Date and Time Picker · day: 12 | both | both | border-radius | 10px 8px 8px 10px | 8px | **Fix** [#1503] | [4](#reason-4) |
| calendar-baba5 | Custom Cell Size · example | desktop | light | focus order | 1, 3, 4, 14 | 1, 2, 3, 4, 14 | **Fix** [#1503] | [14](#reason-14) |
| calendar-8b1ff | Lead preview · day: 15<br>RTL · day: 15 | both | dark | color | rgb(23, 23, 23) | rgb(250, 250, 250) | **Fix** [#1503] | [4](#reason-4) |
| calendar-ecd61 | Lead preview · day: 22, day: 23<br>RTL · day: 22, day: 23 | both | dark | background-color | transparent | rgb(229, 229, 229) | **Fix** [#1503] | [4](#reason-4) |
| calendar-56435 | Lead preview · day: 22, day: 23<br>RTL · day: 22, day: 23 | both | dark | color | rgb(250, 250, 250) | rgb(23, 23, 23) | **Fix** [#1503] | [4](#reason-4) |
| calendar-41aad | Lead preview · control: Go to the Next Month, control: Tuesday, December 22nd, 2026, control: Wednesday, December 23rd, 2026<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month, control: الثلاثاء, ديسمبر 22, 2026, control: الأربعاء, ديسمبر 23, 2026 | desktop | dark | hover | background-color rgba(38, 38, 38, 0.5) | no change | **Fix** [#1503] | [8](#reason-8) |
| calendar-6fcff | Lead preview · control: Today, Tuesday, December 15th, 2<br>RTL · control: Today, الثلاثاء, ديسمبر 15, 2026 | desktop | dark | hover | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) | background-color rgba(38, 38, 38, 0.5) | **Fix** [#1503] | [8](#reason-8) |
| calendar-8fcfc | Basic · day: 22, day: 23<br>Month and Year Selector · day: 22, day: 23<br>Presets · day: 22, day: 23<br>Date and Time Picker · day: 22, day: 23<br>Custom Cell Size · day: 22 $100, day: 23 $100 | both | dark | background-color | transparent | rgb(38, 38, 38) | **Fix** [#1503] | [4](#reason-4) |
| calendar-cb0aa | Range Calendar · control: Monday, January 12th, 2026, sele, control: Wednesday, February 11th, 2026,<br>Date and Time Picker · control: Saturday, December 12th, 2026, s<br>Booked dates · control: Tuesday, January 6th, 2026, sele<br>Week Numbers · control: Monday, January 12th, 2026, sele | desktop | dark | hover | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) | no change | **Fix** [#1503] | [8](#reason-8) |
| calendar-8e2e5 | Lead preview · control: Go to the Next Month<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month | mobile | both | tap | nothing; focus on itself | nothing; focus on nothing | **Fix** [#1503] | [14](#reason-14) |
| calendar-b92a2 | Lead preview · control: Go to the Next Month<br>Month and Year Selector · control: Go to the Next Month<br>RTL · control: Go to the Next Month | mobile | light | edge tap | nothing; focus on itself | nothing; focus on nothing | **Fix** [#1503] | [14](#reason-14) |
| calendar-5c460 | Range Calendar · calendar: #1 | mobile | both | height | 490.78px | 482.56px | **Fix** [#1503] | [3](#reason-3) |
| calendar-58613 | Presets · control: Today | mobile | both | target width | 114px | 71.66px | **Fix** [#1503] | [7](#reason-7) |
| calendar-6f851 | Presets · control: Tomorrow | mobile | both | target width | 114px | 97.67px | **Fix** [#1503] | [7](#reason-7) |
| calendar-29c4d | Presets · control: In 3 days | mobile | both | target width | 114px | 88.67px | **Fix** [#1503] | [7](#reason-7) |
| calendar-42cee | Presets · control: In 2 weeks | mobile | both | target width | 236px | 137px | **Fix** [#1503] | [7](#reason-7) |
| calendar-3f1a4 | Custom Cell Size · calendar: #1 | mobile | both | height | 330.28px | 335.98px | **Fix** [#1482] | [5](#reason-5) |
| calendar-993d9 | Custom Cell Size · day: 1 $100, day: 2 $100, day: 3 $100, day: 4 $100, day: 5 $120, day: 6 $120, day: 7 $100, day: 8 $100, day: 9 $100, day: 10 $100, day: 11 $100, day: 12 $120, day: 13 $120, day: 14 $100, day: 15 $100, day: 16 $100, day: 17 $100, day: 18 $100, day: 19 $120, day: 20 $120, day: 21 $100, day: 22 $100, day: 23 $100, day: 24 $100, day: 25 $100, day: 26 $120, day: 27 $120, day: 28 $100, day: 29 $100, day: 30 $100, day: 31 $100 | mobile | both | height | 40px | 41.14px | **Fix** [#1482] | [5](#reason-5) |
| card-ee206 | main demo · root<br>Lead preview · root: #1<br>Spacing · root: #1 | desktop | both | height | 357px | 367px | **Fix** [#1479] | [16](#reason-16) |
| card-b0177 | main demo · content<br>Lead preview · content: #1<br>Spacing · content: #1 | both | both | height | 138px | 146px | **Fix** [#1479] | [16](#reason-16) |
| card-8303e | main demo · input<br>every example · input | both | both | height | 32px | 36px | **Fix** [#1479] | [17](#reason-17) |
| card-b5617 | main demo · input<br>every example · input | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1479] | [18](#reason-18) |
| card-27649 | Lead preview · control: Sign Up, control: Login, control: Login with Google<br>Size · control<br>Spacing · control: Sign Up, control: Login, control: Login with Google<br>Edge to edge · control<br>Image · control: View Event<br>RTL · control: إنشاء حساب, control: تسجيل الدخول, control: تسجيل الدخول باستخدام Google | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| card-89867 | Lead preview · control: Email, control: Password<br>Spacing · control: Email, control: Password<br>RTL · control: البريد الإلكتروني, control: كلمة المرور | both | both | target height | 32px | 36px | **Fix** [#1479] | [17](#reason-17) |
| card-07082 | Size · root: #1 | desktop | both | height | 260.25px | 262.25px | **Fix** [#1479] | [3](#reason-3) |
| card-11388 | Edge to edge · root: #1 | desktop | both | height | 335px | 337px | **Fix** [#1479] | [3](#reason-3) |
| card-f7b09 | Image · root: #1 | desktop | both | height | 379px | 379.88px | **Fix** [#1479] | [3](#reason-3) |
| card-47c52 | Image · footer: View Event | both | both | gap | 0px | 8px | **Fix** [#1479] | [4](#reason-4) |
| card-92fe0 | main demo · root<br>Lead preview · root: #1<br>Spacing · root: #1 | mobile | both | height | 399px | 367px | **Fix** [#1482] | [5](#reason-5) |
| card-188bd | main demo · header<br>Lead preview · header: #1<br>Spacing · header: #1 | mobile | both | height | 108px | 66px | **Fix** [#1482] | [5](#reason-5) |
| card-00d66 | main demo · title<br>every example except Size, Edge to edge · title | mobile | both | height | 44px | 22px | **Fix** [#1482] | [5](#reason-5) |
| card-c7f01 | main demo · description<br>Lead preview · description: #1<br>Spacing · description: #1 | mobile | both | height | 60px | 40px | **Fix** [#1482] | [5](#reason-5) |
| card-a7272 | Lead preview · control: Email, control: Password, control: Login, control: Login with Google<br>Spacing · control: Email, control: Password, control: Login, control: Login with Google<br>Image · control: View Event<br>RTL · control: البريد الإلكتروني, control: كلمة المرور, control: تسجيل الدخول, control: تسجيل الدخول باستخدام Google | mobile | both | target width | 228px | 274px | **Fix** [#1482] | [5](#reason-5) |
| card-0c128 | Size · root: #1 | mobile | both | height | 340.25px | 302.25px | **Fix** [#1479] | [3](#reason-3) |
| card-ce723 | Size · content: #1 | mobile | both | height | 152px | 112px | **Fix** [#1482] | [5](#reason-5) |
| card-6ed6d | Size · control | mobile | both | target width | 236px | 282px | **Fix** [#1482] | [5](#reason-5) |
| card-5212a | Edge to edge · root: #1 | mobile | both | height | 355px | 357px | **Fix** [#1479] | [3](#reason-3) |
| card-e6a7b | Image · root: #1 | mobile | both | height | 371.25px | 357.13px | **Fix** [#1479] | [3](#reason-3) |
| card-e34f8 | Image · header: #1 | mobile | both | height | 128px | 86px | **Fix** [#1482] | [5](#reason-5) |
| card-3b0a2 | Image · description: #1 | mobile | both | height | 80px | 60px | **Fix** [#1482] | [5](#reason-5) |
| carousel-04b90 | Lead preview · control: Next slide<br>Sizes · control: Next slide<br>Spacing · control: Next slide<br>Orientation · control: Next slide<br>API · control: Next slide<br>Plugins · control: Next slide<br>RTL · control: Next slide | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| carousel-ea5e9 | Orientation · carousel: #1 | both | both | height | 266px | 270px | **Fix** [#1512] | [3](#reason-3) |
| carousel-6a63e | Orientation · item | both | both | height | 135px | 133px | **Fix** [#1512] | [3](#reason-3) |
| carousel-87ed8 | Orientation · card | both | both | height | 116px | 125px | **Fix** [#1512] | [3](#reason-3) |
| carousel-799c9 | Orientation · control: Next slide | desktop | both | pressed | translate -50% 1px | translate 0px 1px | **Fix** [#1512] | [8](#reason-8) |
| carousel-7df83 | Plugins · carousel: #1 | desktop | both | height | 352px | 392px | **Fix** [#1512] | [3](#reason-3) |
| carousel-180bb | RTL · carousel: #1 | desktop | both | height | not there | 352px | **Fix** [#1512] | [3](#reason-3) |
| carousel-b2df1 | Sizes · carousel: #1, item | mobile | both | height | 124px | 126px | **Fix** [#1482] | [5](#reason-5) |
| carousel-e53a4 | Sizes · card | mobile | both | height | 116px | 118px | **Fix** [#1482] | [5](#reason-5) |
| carousel-a8336 | Plugins · carousel: #1 | mobile | both | height | 192px | 232px | **Fix** [#1512] | [3](#reason-3) |
| carousel-c81f7 | RTL · carousel: #1 | mobile | both | height | not there | 224px | **Fix** [#1512] | [3](#reason-3) |
| chart-47345 | main demo · card<br>Lead preview · card: #1 | desktop | both | height | 437px | 431px | **Fix** [#1516] | [19](#reason-19) |
| chart-e8e17 | main demo · card<br>Lead preview · card: #1 | both | both | gap | 24px | 16px | **Fix** [#1516] | [19](#reason-19) |
| chart-e34ac | main demo · header<br>Lead preview · header: #1 | both | both | gap | 8px | 4px | **Fix** [#1516] | [19](#reason-19) |
| chart-c626a | main demo · header<br>Lead preview · header: #1 | both | both | border-radius | 0px | 14px 14px 0px 0px | **Fix** [#1516] | [19](#reason-19) |
| chart-ae570 | main demo · title<br>Lead preview · title: Bar Chart - Interactive | desktop | both | height | 15px | 22px | **Fix** [#1516] | [19](#reason-19) |
| chart-ad984 | main demo · title<br>Lead preview · card: #1, header: #1, title: Bar Chart - Interactive | desktop | both | font-size | 15px | 16px | **Fix** [#1516] | [19](#reason-19) |
| chart-6fc38 | main demo · description<br>Lead preview · description: #1 | both | both | height | 20px | 40px | **Fix** [#1516] | [19](#reason-19) |
| chart-4d1dd | main demo, tooltip · tooltip | both | both | box-shadow | rgba(0, 0, 0, 0.1) 0px 20px 25px -5px, rgba(0, 0, 0, 0.1) 0px 8px 10px -6px | rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px | **Fix** [#1516] | [20](#reason-20) |
| chart-27e3a | Lead preview · tick: #8 | desktop | both | presence | shown | missing | **Fix** [#1516] | [10](#reason-10) |
| chart-21dda | Lead preview · card: #1, header: #1, title: Bar Chart - Interactive | both | both | font-weight | 600 | 500 | **Fix** [#1516] | [4](#reason-4) |
| chart-b41d6 | Lead preview · card: #1, header: #1, title: Bar Chart - Interactive | desktop | both | line-height | 15px | 22px | **Fix** [#1516] | [4](#reason-4) |
| chart-10559 | Lead preview · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| chart-dd817 | every example except Lead preview · root | desktop | both | height | 286.31px | 331.88px | **Fix** [#1516] | [3](#reason-3) |
| chart-5c1f4 | main demo · card<br>Lead preview · card: #1 | mobile | both | height | 440.91px | 454px | **Fix** [#1516] | [19](#reason-19) |
| chart-80f90 | main demo · header<br>Lead preview · header: #1 | mobile | both | height | 150.91px | 170px | **Fix** [#1516] | [19](#reason-19) |
| chart-5898c | main demo · title<br>Lead preview · title: Bar Chart - Interactive | mobile | both | height | 18.91px | 22px | **Fix** [#1516] | [19](#reason-19) |
| chart-b2e8d | main demo · title<br>Lead preview · card: #1, header: #1, title: Bar Chart - Interactive | mobile | both | font-size | 18.9px | 16px | **Fix** [#1516] | [19](#reason-19) |
| chart-03959 | Lead preview · tick: #5 | mobile | both | presence | shown | missing | **Fix** [#1516] | [10](#reason-10) |
| chart-9086f | Lead preview · card: #1, header: #1, title: Bar Chart - Interactive | mobile | both | line-height | 18.9px | 22px | **Fix** [#1516] | [4](#reason-4) |
| checkbox-afab7 | main demo · root<br>Lead preview · root: #1 | desktop | both | height | 202.5px | 254.75px | **Fix** [#1500] | [16](#reason-16) |
| checkbox-002dd | main demo · root<br>every example except Group · root | both | both | gap | 20px | 28px | **Fix** [#1500] | [17](#reason-17) |
| checkbox-1164d | main demo · control, checked, disabled<br>every example · control, checked, disabled | both | both | border-radius | 4px | 8px | **Fix** [#1500] | [21](#reason-21) |
| checkbox-a73c4 | main demo · field<br>every example · field | both | both | gap | 8px | 12px | **Fix** [#1500] | [17](#reason-17) |
| checkbox-04e2b | main demo · card<br>Lead preview · label: #3, card: #1 | desktop | both | height | 65px | 91.25px | **Fix** [#1500] | [22](#reason-22) |
| checkbox-ccc5a | Lead preview · field: #2 | desktop | both | height | 42.25px | 44.25px | **Fix** [#1500] | [3](#reason-3) |
| checkbox-63f16 | Lead preview · field: #3 | desktop | both | height | 63px | 89.25px | **Fix** [#1500] | [3](#reason-3) |
| checkbox-615a5 | Lead preview · field: #3<br>RTL · field: #2 | both | both | padding | 10px | 12px | **Fix** [#1500] | [4](#reason-4) |
| checkbox-a0643 | Lead preview · field: #3, label: #3<br>RTL · field: #2, label: #1<br>every example · card | both | both | line-height | 20px | 19.25px | **Fix** [#1500] | [4](#reason-4) |
| checkbox-70863 | Lead preview · description: #2 | desktop | both | height | 21px | 42px | **Fix** [#1500] | [3](#reason-3) |
| checkbox-9bcac | Lead preview · control: Accept terms and conditions, control: Accept terms and conditions (2)<br>Invalid State · control: Accept terms and conditions<br>Basic · control: Accept terms and conditions<br>Description · control: Accept terms and conditions<br>Group · control<br>RTL · control: قبول الشروط والأحكام, control: قبول الشروط والأحكام (2) | both | both | target width | 39px | 16px | **Fix** [#1500] | [7](#reason-7) |
| checkbox-06ad1 | every example except Lead preview, RTL · control<br>Lead preview · control: Accept terms and conditions, control: Accept terms and conditions (2), control: Enable notifications<br>RTL · control: قبول الشروط والأحكام, control: قبول الشروط والأحكام (2), control: تفعيل الإشعارات | both | both | target height | 31px | 16px | **Fix** [#1500] | [7](#reason-7) |
| checkbox-127f5 | Lead preview · control: Accept terms and conditions, control: Accept terms and conditions (2)<br>Invalid State · control: Accept terms and conditions<br>Basic · control: Accept terms and conditions<br>Description · control: Accept terms and conditions<br>Group · control<br>RTL · control: قبول الشروط والأحكام, control: قبول الشروط والأحكام (2) | both | both | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| checkbox-4a413 | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>Table · control<br>RTL · control: تفعيل الإشعارات | both | both | target width | 36px | 16px | **Fix** [#1500] | [7](#reason-7) |
| checkbox-c2278 | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications | both | both | target beyond box | 8px 8px 7px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| checkbox-016f3 | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | both | both | cursor | default | not-allowed | **Fix** [#1500] | [1](#reason-1) |
| checkbox-4ad4a | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | both | light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| checkbox-d5057 | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | desktop | both | Space | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| checkbox-8c4dc | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | desktop | light | Enter | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| checkbox-bbfbb | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | desktop | light | ArrowDown | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| checkbox-4e792 | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | desktop | light | ArrowRight | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| checkbox-e8362 | every example · control | desktop | both | keys | not there | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| checkbox-2df11 | Invalid State · root: #1 | both | both | height | 19.25px | 67.25px | **Fix** [#1500] | [3](#reason-3) |
| checkbox-2a490 | Description · root: #1, field: #1 | both | both | height | 63.25px | 65.25px | **Fix** [#1500] | [3](#reason-3) |
| checkbox-59b56 | Table · control<br>RTL · control: تفعيل الإشعارات | both | both | target beyond box | 8px 11px 7px 9px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| checkbox-15a66 | Lead preview · control: Enable notifications<br>Disabled · control: Enable notifications<br>RTL · control: تفعيل الإشعارات | both | dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| checkbox-2f4af | main demo · root<br>Lead preview · root: #1 | mobile | both | height | 244.5px | 275.75px | **Fix** [#1500] | [16](#reason-16) |
| checkbox-d5650 | main demo · card<br>Lead preview · label: #3, card: #1 | mobile | both | height | 86px | 91.25px | **Fix** [#1500] | [22](#reason-22) |
| checkbox-f6e7b | Lead preview · field: #2 | mobile | both | height | 63.25px | 65.25px | **Fix** [#1500] | [3](#reason-3) |
| checkbox-aa6f9 | Lead preview · field: #3 | mobile | both | height | 84px | 89.25px | **Fix** [#1500] | [3](#reason-3) |
| code-block-7e36e | Wrap · root: #2, content: #2<br>Diff · copy: #1, control: Copy<br>RTL · control: Copy, icon: #1 | both | both | presence | shown | missing | **Fix** [#1479] | [10](#reason-10) |
| code-block-bc2a9 | every example except Diff, Trace, RTL · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| code-block-bf220 | Wrap · example | desktop | light | focus order | a region, a region, maybe more | a region | **Fix** [#1479] | [23](#reason-23) |
| code-block-b810f | Diff · example | desktop | light | focus order | 1, a region | a region | **Fix** [#1479] | [23](#reason-23) |
| code-block-ce723 | Size · content: #1 | mobile | both | height | 183.25px | 115px | **Fix** [#1482] | [5](#reason-5) |
| code-block-400d7 | Size · content: #2 | mobile | both | height | 115.5px | 96px | **Fix** [#1482] | [5](#reason-5) |
| code-block-29eaa | Terminal Output · content: #1 | mobile | both | height | 319.75px | 297px | **Fix** [#1482] | [5](#reason-5) |
| code-block-7cd11 | Terminal Output · line: #7 | mobile | both | height | 45.5px | 22.75px | **Fix** [#1482] | [5](#reason-5) |
| collapsible-7858c | every example except Settings Panel · control<br>Settings Panel · control: unnamed | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| collapsible-0c3de | Settings Panel · root: Radius X Radius Y | both | both | height | 32px | 36px | **Fix** [#1508] | [3](#reason-3) |
| collapsible-de37c | Settings Panel · control: 0, control: 0 (2) | both | both | target height | 32px | 36px | **Fix** [#1508] | [3](#reason-3) |
| collapsible-36c14 | File Tree · control: components, control: lib, control: hooks, control: types, control: public | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(23, 23, 23) | background-color rgb(245, 245, 245) | **Fix** [#1508] | [8](#reason-8) |
| collapsible-08b23 | Basic · control: Product details | mobile | both | target width | 228px | 274px | **Fix** [#1482] | [5](#reason-5) |
| combobox-9ec15 | main demo · root<br>every example · root | both | both | height | 32px | 36px | **Fix** [#1496] | [17](#reason-17) |
| combobox-cd350 | main demo · root<br>every example except Invalid · root | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1496] | [18](#reason-18) |
| combobox-e0906 | main demo · input<br>Lead preview · input: #1<br>Basic · input: #1<br>Clear Button · input: #1<br>Groups · input: #1<br>Custom Items · input: #1<br>Invalid · input: #1<br>Disabled · input: #1<br>Auto Highlight · input: #1<br>Input Group · input: #1 | both | both | height | 32px | 34px | **Fix** [#1496] | [17](#reason-17) |
| combobox-317da | main demo, open · popup | both | both | height | 148px | 170px | **Fix** [#1496] | [16](#reason-16) |
| combobox-2bc1c | main demo, open · list | both | both | height | 148px | 168px | **Fix** [#1496] | [16](#reason-16) |
| combobox-447bc | main demo, open · item<br>main demo, highlighted · highlighted item | both | both | height | 28px | 32px | **Fix** [#1496] | [17](#reason-17) |
| combobox-911f8 | main demo, open · item<br>main demo, highlighted · highlighted item | both | both | padding | 4px 32px 4px 6px | 6px 32px 6px 8px | **Fix** [#1496] | [17](#reason-17) |
| combobox-08327 | every example except Multiple, Clear Button, Disabled, Popup, RTL · example | desktop | light | focus order | 1, 2 | 1 | **Fix** [#1496] | [2](#reason-2) |
| combobox-ff30c | Lead preview · input: #2<br>Basic · input: #2<br>Multiple · input: #2, icon: #1<br>Clear Button · input: #2, icon: #1<br>Groups · input: #2<br>Custom Items · input: #2<br>Invalid · input: #2<br>Disabled · input: #2<br>Auto Highlight · input: #2<br>Popup · input: #1, icon: #1<br>Input Group · input: #2, icon: #2<br>RTL · input: #2, icon: #1 | both | both | presence | shown | missing | **Fix** [#1496] | [10](#reason-10) |
| combobox-d7fff | Lead preview · control: Select a framework<br>Basic · control: Select a framework<br>Clear Button · control: Select a framework<br>Groups · control: Select a timezone<br>Custom Items · control: Search countries...<br>Invalid · control: Select a framework<br>Auto Highlight · control: Select a framework<br>Input Group · control: Select a timezone | both | both | target height | 32px | 34px | **Fix** [#1496] | [17](#reason-17) |
| combobox-e1324 | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Clear Button · control: unnamed<br>Groups · control: unnamed<br>Custom Items · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed<br>Input Group · control: unnamed | both | both | cursor | default | pointer | **Fix** [#1496] | [1](#reason-1) |
| combobox-b47ea | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | desktop | both | Space | opens, now expanded; focus on itself | opens, now expanded; focus on Select a framework | **Fix** [#1496] | [23](#reason-23) |
| combobox-e978c | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes, now collapsed; focus on Select a framework | **Fix** [#1496] | [23](#reason-23) |
| combobox-e1b0a | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | desktop | light | Enter | opens, now expanded; focus on itself | opens, now expanded; focus on Select a framework | **Fix** [#1496] | [23](#reason-23) |
| combobox-9edd8 | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes, now collapsed; focus on Select a framework | **Fix** [#1496] | [23](#reason-23) |
| combobox-7f054 | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | desktop | light | ArrowDown | opens, now expanded; focus on Select a framework | nothing; focus on itself | **Fix** [#1496] | [24](#reason-24) |
| combobox-1f98e | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | desktop | light | Escape after ArrowDown | closes, now collapsed; focus on Select a framework | not there | **Fix** [#1496] | [24](#reason-24) |
| combobox-d86e6 | Multiple · control: unnamed<br>RTL · control: unnamed | desktop | light | cursor | default | pointer | **Fix** [#1496] | [1](#reason-1) |
| combobox-0e14a | Multiple · control: unnamed<br>RTL · control: unnamed | mobile | both | cursor | default | pointer | **Fix** [#1496] | [1](#reason-1) |
| combobox-1c557 | Multiple · control: unnamed | desktop | light | ArrowDown | opens; focus on unnamed (2) | nothing; focus on itself | **Fix** [#1496] | [24](#reason-24) |
| combobox-e756a | Multiple · control: unnamed | desktop | light | Escape after ArrowDown | closes; focus on unnamed (2) | not there | **Fix** [#1496] | [24](#reason-24) |
| combobox-5dee7 | Multiple · control: unnamed | desktop | light | ArrowRight | nothing; focus on unnamed (2) | nothing; focus on itself | **Fix** [#1496] | [23](#reason-23) |
| combobox-fc908 | Groups · control: unnamed<br>Input Group · control: unnamed | desktop | both | Space | opens, now expanded; focus on itself | opens, now expanded; focus on Select a timezone | **Fix** [#1496] | [23](#reason-23) |
| combobox-1b263 | Groups · control: unnamed<br>Input Group · control: unnamed | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes, now collapsed; focus on Select a timezone | **Fix** [#1496] | [23](#reason-23) |
| combobox-b7e20 | Groups · control: unnamed<br>Input Group · control: unnamed | desktop | light | Enter | opens, now expanded; focus on itself | opens, now expanded; focus on Select a timezone | **Fix** [#1496] | [23](#reason-23) |
| combobox-29c51 | Groups · control: unnamed<br>Input Group · control: unnamed | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes, now collapsed; focus on Select a timezone | **Fix** [#1496] | [23](#reason-23) |
| combobox-0d0cf | Groups · control: unnamed<br>Input Group · control: unnamed | desktop | light | ArrowDown | opens, now expanded; focus on Select a timezone | nothing; focus on itself | **Fix** [#1496] | [24](#reason-24) |
| combobox-3c430 | Groups · control: unnamed<br>Input Group · control: unnamed | desktop | light | Escape after ArrowDown | closes, now collapsed; focus on Select a timezone | not there | **Fix** [#1496] | [24](#reason-24) |
| combobox-11c38 | Custom Items · control: unnamed | desktop | both | Space | opens, now expanded; focus on itself | opens, now expanded; focus on Search countries... | **Fix** [#1496] | [23](#reason-23) |
| combobox-e58fd | Custom Items · control: unnamed | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes, now collapsed; focus on Search countries... | **Fix** [#1496] | [23](#reason-23) |
| combobox-1886a | Custom Items · control: unnamed | desktop | light | Enter | opens, now expanded; focus on itself | opens, now expanded; focus on Search countries... | **Fix** [#1496] | [23](#reason-23) |
| combobox-0957e | Custom Items · control: unnamed | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes, now collapsed; focus on Search countries... | **Fix** [#1496] | [23](#reason-23) |
| combobox-e9228 | Custom Items · control: unnamed | desktop | light | ArrowDown | opens, now expanded; focus on Search countries... | nothing; focus on itself | **Fix** [#1496] | [24](#reason-24) |
| combobox-6f2ff | Custom Items · control: unnamed | desktop | light | Escape after ArrowDown | closes, now collapsed; focus on Search countries... | not there | **Fix** [#1496] | [24](#reason-24) |
| combobox-53141 | Disabled · control: unnamed | both | both | cursor | text | default | **Fix** [#1496] | [1](#reason-1) |
| combobox-75c14 | Auto Highlight · control: unnamed<br>Input Group · control: unnamed | desktop | light | pressed | background-color rgba(0, 0, 0, 0) | no change | **Fix** [#1496] | [8](#reason-8) |
| combobox-9e02e | RTL · control: unnamed | desktop | light | ArrowDown | opens; focus on أضف فئات | nothing; focus on itself | **Fix** [#1496] | [24](#reason-24) |
| combobox-a8c38 | RTL · control: unnamed | desktop | light | Escape after ArrowDown | closes; focus on أضف فئات | not there | **Fix** [#1496] | [24](#reason-24) |
| combobox-4398e | RTL · control: unnamed | desktop | light | ArrowRight | nothing; focus on أضف فئات | nothing; focus on itself | **Fix** [#1496] | [23](#reason-23) |
| combobox-91eb3 | Multiple · control: unnamed, control: unnamed (2)<br>RTL · control: unnamed, control: أضف فئات | desktop | dark | presence | shown | missing | **Fix** [#1496] | [10](#reason-10) |
| combobox-0de56 | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | mobile | both | tap | opens, now expanded; focus on itself | opens, now expanded; focus on Select a framework | **Fix** [#1496] | [23](#reason-23) |
| combobox-61f25 | Lead preview · control: unnamed<br>Basic · control: unnamed<br>Invalid · control: unnamed<br>Auto Highlight · control: unnamed | mobile | light | edge tap | opens, now expanded; focus on itself | opens, now expanded; focus on Select a framework | **Fix** [#1496] | [23](#reason-23) |
| combobox-87906 | Groups · control: unnamed<br>Input Group · control: unnamed | mobile | both | tap | opens, now expanded; focus on itself | opens, now expanded; focus on Select a timezone | **Fix** [#1496] | [23](#reason-23) |
| combobox-e786c | Groups · control: unnamed<br>Input Group · control: unnamed | mobile | light | edge tap | opens, now expanded; focus on itself | opens, now expanded; focus on Select a timezone | **Fix** [#1496] | [23](#reason-23) |
| combobox-7ce1c | Custom Items · control: unnamed | mobile | both | tap | opens, now expanded; focus on itself | opens, now expanded; focus on Search countries... | **Fix** [#1496] | [23](#reason-23) |
| combobox-57616 | Custom Items · control: unnamed | mobile | light | edge tap | opens, now expanded; focus on itself | opens, now expanded; focus on Search countries... | **Fix** [#1496] | [23](#reason-23) |
| command-8303e | main demo · input<br>every example · input | both | both | height | 20px | 30px | **Fix** [#1477] | [25](#reason-25) |
| command-74667 | main demo · input<br>Lead preview · input: #1 | both | both | padding | 0px 0px 0px 6px | 0px 8px 0px 6px | **Fix** [#1477] | [25](#reason-25) |
| command-31155 | Lead preview · itemIcon: #7, itemIcon: #8, itemIcon: #9<br>RTL · itemIcon: #7, itemIcon: #8, itemIcon: #9 | both | both | presence | shown | missing | **Fix** [#1477] | [10](#reason-10) |
| command-1d9eb | Lead preview · control: unnamed<br>RTL · control: unnamed | both | both | target height | 20px | 30px | **Fix** [#1477] | [25](#reason-25) |
| command-35d5c | Lead preview · control: unnamed<br>RTL · control: unnamed | desktop | both | Space | changes what shows; focus on itself | nothing; focus on itself | **Fix** [#1477] | [24](#reason-24) |
| command-2c20b | every example except Lead preview, RTL · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| command-c2760 | every example except Lead preview, RTL · control | desktop | both | pressed | translate 0px 1px | no change | **Fix** [#1477] | [8](#reason-8) |
| command-6bb75 | RTL · input: #1 | both | both | padding | 0px 6px 0px 0px | 0px 6px 0px 8px | **Fix** [#1477] | [25](#reason-25) |
| command-67250 | RTL · heading | both | both | height | 28px | not there | **Fix** [#1477] | [3](#reason-3) |
| command-52508 | Lead preview · control: unnamed<br>RTL · control: unnamed | mobile | both | target width | 216px | 264px | **Fix** [#1482] | [5](#reason-5) |
| command-d8dd2 | Lead preview · control: Calendar, control: Search Emoji, control: Profile ⌘P, control: Billing ⌘B, control: Settings ⌘S<br>RTL · control: التقويم, control: البحث عن الرموز التعبيرية, control: الملف الشخصي ⌘P, control: الفوترة ⌘B, control: الإعدادات ⌘S | mobile | both | target width | 242px | 290px | **Fix** [#1482] | [5](#reason-5) |
| context-menu-2c464 | main demo, open · shortcut | both | both | padding | 0px | 0px 0px 0px 8px | **Fix** [#1488] | [26](#reason-26) |
| context-menu-39795 | main demo, open · submenu | both | both | padding | 4px 6px | 4px 28px 4px 6px | **Fix** [#1488] | [26](#reason-26) |
| context-menu-56eed | main demo · area<br>every example except Sides · area | mobile | both | height | 146.25px | 173.25px | **Fix** [#1482] | [5](#reason-5) |
| context-menu-1b1cb | Sides · area | mobile | both | height | 68.63px | 82.13px | **Fix** [#1482] | [5](#reason-5) |
| data-table-8303e | main demo · input<br>every example · input | both | both | height | 32px | 36px | **Fix** [#1514] | [17](#reason-17) |
| data-table-90f57 | main demo · input<br>Lead preview · input: #1<br>RTL · input: #1 | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1514] | [18](#reason-18) |
| data-table-fa4b9 | main demo · cell<br>Lead preview · cell: #1, cell: Success, cell: $316.00, cell: #2<br>RTL · cell: #1, cell: ناجح, cell: #2 | both | both | height | 41px | 40.5px | **Fix** [#1514] | [27](#reason-27) |
| data-table-551db | main demo · checkbox<br>every example · checkbox | both | both | border-radius | 4px | 8px | **Fix** [#1514] | [21](#reason-21) |
| data-table-b7673 | main demo · trigger<br>Lead preview · trigger: Columns, trigger: Email<br>RTL · trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | height | 32px | 28px | **Fix** [#1514] | [28](#reason-28) |
| data-table-d5b67 | main demo · trigger<br>Lead preview · trigger: Columns, trigger: Email | both | both | padding | 0px 10px | 2px 6px 2px 10px | **Fix** [#1514] | [28](#reason-28) |
| data-table-7ebf0 | main demo · trigger<br>Lead preview · trigger: Columns, trigger: Email<br>RTL · trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | gap | 6px | 4px | **Fix** [#1514] | [28](#reason-28) |
| data-table-fa035 | main demo · trigger<br>Lead preview · head: Email, head: Amount, trigger: Columns, trigger: Email<br>RTL · head: البريد الإلكتروني, head: المبلغ, trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | font-size | 14px | 12.8px | **Fix** [#1514] | [28](#reason-28) |
| data-table-bec7c | main demo · trigger<br>Lead preview · trigger: Columns, trigger: Email<br>RTL · trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | border-radius | 10px | 8px | **Fix** [#1514] | [28](#reason-28) |
| data-table-2d1f8 | Lead preview · head: Email, head: Amount, trigger: Columns, trigger: Email<br>RTL · head: البريد الإلكتروني, head: المبلغ, trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | line-height | 20px | 18.2857px | **Fix** [#1514] | [4](#reason-4) |
| data-table-2a134 | Lead preview · control: Filter emails..., control: Select all, control: Select row, control: Open menu, control: Select row (2), control: Open menu (2), control: Select row (3), control: Open menu (3), control: Select row (4), control: Open menu (4), control: Select row (5), control: Open menu (5)<br>RTL · control: تصفية البريد الإلكتروني..., control: تحديد الكل, control: تحديد الصف, control: فتح القائمة, control: تحديد الصف (2), control: فتح القائمة (2), control: تحديد الصف (3), control: فتح القائمة (3), control: تحديد الصف (4), control: فتح القائمة (4), control: تحديد الصف (5), control: فتح القائمة (5) | both | both | presence | shown | missing | **Fix** [#1514] | [10](#reason-10) |
| data-table-19c6e | Lead preview · cell: #2, cell: #4 | both | both | padding | 8px 0px 8px 8px | 8px | **Fix** [#1514] | [4](#reason-4) |
| data-table-44b30 | Lead preview · cell: #5<br>RTL · cell: #5 | both | both | height | 40.5px | 41px | **Fix** [#1514] | [3](#reason-3) |
| data-table-13831 | Lead preview · control: Columns | both | both | target width | 104px | 90px | **Fix** [#1514] | [7](#reason-7) |
| data-table-92907 | Lead preview · control: Columns, control: Email<br>RTL · control: الأعمدة, control: البريد الإلكتروني | both | both | target height | 32px | 28px | **Fix** [#1514] | [7](#reason-7) |
| data-table-89a41 | Lead preview · control: Columns, control: Email<br>RTL · control: الأعمدة, control: البريد الإلكتروني | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| data-table-19608 | Lead preview · control: Email | both | both | target width | 81px | 68px | **Fix** [#1514] | [7](#reason-7) |
| data-table-673c1 | RTL · cell: #2, cell: #4 | both | both | padding | 8px 8px 8px 0px | 8px | **Fix** [#1514] | [4](#reason-4) |
| data-table-abe95 | RTL · trigger: الأعمدة, trigger: البريد الإلكتروني | both | both | padding | 0px 10px | 2px 10px 2px 6px | **Fix** [#1514] | [28](#reason-28) |
| data-table-f143c | RTL · control: الأعمدة | both | both | target width | 86px | 68px | **Fix** [#1514] | [7](#reason-7) |
| data-table-3a92f | RTL · control: البريد الإلكتروني | both | both | target width | 135px | 112px | **Fix** [#1514] | [7](#reason-7) |
| date-picker-1f794 | main demo, open · popup | both | both | gap | 10px | 16px | **Fix** [#1504] | [17](#reason-17) |
| date-picker-d5cd9 | main demo, open · previous | both | both | gap | 6px | 0px | **Fix** [#1504] | [13](#reason-13) |
| date-picker-49077 | main demo, open · day | both | both | border-radius | 10px | 8px | **Fix** [#1504] | [12](#reason-12) |
| date-picker-ca710 | every example except Input, Time Picker · control<br>Time Picker · control: Date | both | both | cursor | default | pointer | **Fix** [#1504] | [1](#reason-1) |
| date-picker-7cebf | Lead preview · control: Pick a date<br>RTL · control: اختر تاريخًا | desktop | light | hover | background-color rgb(245, 245, 245) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | **Fix** [#1504] | [8](#reason-8) |
| date-picker-0fd1e | Range Picker · trigger: #1 | both | both | padding | 0px 10px 0px 8px | 4px 10px | **Fix** [#1504] | [4](#reason-4) |
| date-picker-db135 | Input · control: Select date | both | both | presence | shown | missing | **Fix** [#1504] | [10](#reason-10) |
| date-picker-364fd | Natural Language Picker · example | both | both | presence | shown | missing | **Fix** [#1504] | [15](#reason-15) |
| date-picker-4456b | Input · control: Subscription Date | both | both | target width | 162.8px | 130px | **Fix** [#1504] | [7](#reason-7) |
| date-picker-24336 | Lead preview · control: Pick a date<br>RTL · control: اختر تاريخًا | desktop | dark | hover | background-color rgba(255, 255, 255, 0.07) | background-color rgba(255, 255, 255, 0.07); color rgb(250, 250, 250) | **Fix** [#1504] | [8](#reason-8) |
| date-picker-cd7ab | Time Picker · control: Date | mobile | both | target width | 115px | 160px | **Fix** [#1482] | [5](#reason-5) |
| dialog-7af5b | main demo, open · popup | desktop | both | height | 305px | 331px | **Fix** [#1478] | [16](#reason-16) |
| dialog-b27f8 | main demo, open · input | both | both | height | 32px | 36px | **Fix** [#1478] | [17](#reason-17) |
| dialog-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| dialog-dc674 | main demo, open · popup | mobile | both | height | 345px | 371px | **Fix** [#1478] | [16](#reason-16) |
| direction-bd6dd | main demo · input<br>Lead preview · input | both | both | height | 32px | 36px | **Fix** [#1479] | [17](#reason-17) |
| direction-a3b45 | main demo · input<br>Lead preview · input | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1479] | [18](#reason-18) |
| direction-994f1 | Lead preview · control: إنشاء حساب, control: تسجيل الدخول, control: تسجيل الدخول باستخدام Google | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| direction-ee18d | Lead preview · control: البريد الإلكتروني, control: كلمة المرور | both | both | target height | 32px | 36px | **Fix** [#1479] | [17](#reason-17) |
| direction-7618c | main demo · title<br>Lead preview · title: تسجيل الدخول إلى حسابك | mobile | both | height | 44px | 22px | **Fix** [#1482] | [5](#reason-5) |
| direction-beda2 | Lead preview · control: البريد الإلكتروني, control: كلمة المرور, control: تسجيل الدخول, control: تسجيل الدخول باستخدام Google | mobile | both | target width | 228px | 274px | **Fix** [#1482] | [5](#reason-5) |
| drawer-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| dropdown-menu-7af5b | main demo, open · popup | desktop | both | height | 339px | 295px | **Fix** [#1488] | [29](#reason-29) |
| dropdown-menu-2c464 | main demo, open · shortcut | both | both | padding | 0px | 0px 0px 0px 8px | **Fix** [#1488] | [26](#reason-26) |
| dropdown-menu-39795 | main demo, open · submenu | both | both | padding | 4px 6px | 4px 28px 4px 6px | **Fix** [#1488] | [26](#reason-26) |
| dropdown-menu-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| dropdown-menu-dc674 | main demo, open · popup | mobile | both | height | 339px | 223.13px | **Fix** [#1488] | [29](#reason-29) |
| empty-e6de3 | Lead preview · button: Learn More | both | both | padding | 0px 10px | 2px 6px 2px 10px | **Fix** [#1479] | [4](#reason-4) |
| empty-06c1e | Lead preview · button: Learn More<br>RTL · button: تعرف على المزيد | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1479] | [4](#reason-4) |
| empty-b302b | every example except Lead preview, InputGroup, RTL · control<br>Lead preview · control: Create Project, control: Import Project<br>RTL · control: إنشاء مشروع, control: استيراد مشروع | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| empty-c8a01 | Background · root: #1 | both | both | height | 384px | 217.5px | **Fix** [#1479] | [3](#reason-3) |
| empty-9f214 | Avatar · root: #1, header: #1<br>Avatar Group · root: #1, header: #1 | both | both | font-weight | 500 | 400 | **Fix** [#1479] | [4](#reason-4) |
| empty-462da | Avatar · root: #1, header: #1<br>Avatar Group · root: #1, header: #1 | both | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | **Fix** [#1479] | [4](#reason-4) |
| empty-efe19 | InputGroup · root: #1 | desktop | both | height | 202.25px | 206.25px | **Fix** [#1479] | [3](#reason-3) |
| empty-eda88 | InputGroup · content: #1 | both | both | height | 64.75px | 68.75px | **Fix** [#1479] | [3](#reason-3) |
| empty-4ac40 | InputGroup · control: Contact support | desktop | both | target height | 20px | 17px | **Fix** [#1479] | [7](#reason-7) |
| empty-de021 | InputGroup · control: Contact support | desktop | both | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | **Fix** [#1479] | [7](#reason-7) |
| empty-ff5a6 | RTL · control: تعرف على المزيد | both | both | target height | 30px | 28px | **Fix** [#1479] | [7](#reason-7) |
| empty-f79b6 | RTL · control: تعرف على المزيد | both | both | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | **Fix** [#1479] | [7](#reason-7) |
| empty-329a3 | Avatar · root: #1, header: #1<br>Avatar Group · root: #1, header: #1 | both | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | **Fix** [#1479] | [4](#reason-4) |
| empty-664fd | Avatar · root: #1 | mobile | both | height | 229.5px | 252.25px | **Fix** [#1482] | [5](#reason-5) |
| empty-05e91 | Avatar · header: #1 | mobile | both | height | 137.5px | 160.25px | **Fix** [#1482] | [5](#reason-5) |
| empty-cd8d4 | InputGroup · root: #1 | mobile | both | height | 202.25px | 229px | **Fix** [#1479] | [3](#reason-3) |
| empty-5a199 | InputGroup · header: #1 | mobile | both | height | 73.5px | 96.25px | **Fix** [#1482] | [5](#reason-5) |
| empty-d60aa | InputGroup · control: Try searching for pages... | mobile | both | target width | 240.39px | 208.41px | **Fix** [#1479] | [7](#reason-7) |
| field-1eff2 | main demo · fieldSet<br>Lead preview · fieldSet: #1 | both | both | height | 307.75px | 367.75px | **Fix** [#1499] | [16](#reason-16) |
| field-30789 | main demo · fieldSet<br>every example except Radio, Choice Card, Field Group · fieldSet | both | both | gap | 16px | 24px | **Fix** [#1499] | [17](#reason-17) |
| field-b171a | main demo · group<br>Lead preview · group: #1 | desktop | both | height | 595.25px | 707.25px | **Fix** [#1499] | [16](#reason-16) |
| field-e35b5 | main demo · group<br>every example except Checkbox · group<br>Checkbox · group: #1 | both | both | gap | 20px | 28px | **Fix** [#1499] | [17](#reason-17) |
| field-d1481 | main demo · field<br>Lead preview · field: Name on Card, field: Month MM, field: Year YYYY, field: CVV<br>Fieldset · field<br>RTL · field: الاسم على البطاقة, field: CVV | both | both | height | 59.25px | 67.25px | **Fix** [#1499] | [16](#reason-16) |
| field-a73c4 | main demo · field<br>every example · field | both | both | gap | 8px | 12px | **Fix** [#1499] | [17](#reason-17) |
| field-6d5f3 | main demo · separator<br>every example · separator | both | both | gap | 0px | 8px | **Fix** [#1499] | [30](#reason-30) |
| field-33b22 | main demo · input, select<br>every example · input<br>Lead preview · select<br>RTL · select | both | both | height | 32px | 36px | **Fix** [#1499] | [17](#reason-17) |
| field-0ea56 | main demo · input, select, textarea<br>every example · input, textarea<br>Lead preview · select<br>RTL · select | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1499] | [18](#reason-18) |
| field-f5a0e | main demo · select<br>Lead preview · select | both | both | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | **Fix** [#1499] | [31](#reason-31) |
| field-551db | main demo · checkbox<br>every example · checkbox | both | both | border-radius | 4px | 8px | **Fix** [#1499] | [21](#reason-21) |
| field-18688 | Lead preview · fieldSet: #2 | desktop | both | height | 80.25px | 96.25px | **Fix** [#1499] | [3](#reason-3) |
| field-423a7 | Lead preview · fieldSet: Comments, group: Comments, field: Comments<br>RTL · fieldSet: تعليقات, group: تعليقات, field: تعليقات | both | both | height | 91.25px | 95.25px | **Fix** [#1499] | [3](#reason-3) |
| field-b4795 | Lead preview · group: #2 | both | both | height | 246.75px | 290.75px | **Fix** [#1499] | [3](#reason-3) |
| field-154cd | Lead preview · field: #1<br>Select · field: #1 | both | both | height | 88.25px | 100.25px | **Fix** [#1499] | [3](#reason-3) |
| field-661bb | Lead preview · control: Name on Card, control: Card Number, control: Month, control: Year, control: CVV<br>Input · control<br>Select · control: Choose department<br>Fieldset · control<br>RTL · control: الاسم على البطاقة, control: رقم البطاقة, control: الشهر, control: السنة, control: CVV<br>Responsive Layout · control: Name | both | both | target height | 32px | 36px | **Fix** [#1499] | [17](#reason-17) |
| field-61327 | Lead preview · control: Year<br>Select · control: Choose department<br>RTL · control: السنة | desktop | light | pressed | no change | border-color rgb(161, 161, 161) | **Fix** [#1499] | [8](#reason-8) |
| field-5dbee | Lead preview · control: Same as shipping address<br>Checkbox · control<br>Radio · control<br>Field Group · control: Push notifications, control: Push notifications (2), control: Email notifications<br>RTL · control: نفس عنوان الشحن | both | both | target width | 39px | 16px | **Fix** [#1499] | [7](#reason-7) |
| field-df925 | Lead preview · control: Same as shipping address<br>Checkbox · control<br>Radio · control: Lifetime ($299.99)<br>Field Group · control: Push notifications, control: Push notifications (2), control: Email notifications<br>RTL · control: نفس عنوان الشحن | both | both | target height | 31px | 16px | **Fix** [#1499] | [7](#reason-7) |
| field-b5da2 | Lead preview · control: Same as shipping address<br>Checkbox · control<br>Radio · control: Lifetime ($299.99)<br>Switch · control: Multi-factor authentication<br>Field Group · control: Push notifications, control: Push notifications (2), control: Email notifications<br>RTL · control: نفس عنوان الشحن | both | both | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | **Fix** [#1499] | [7](#reason-7) |
| field-a9210 | Lead preview · control: Submit, control: Cancel<br>RTL · control: إرسال, control: إلغاء<br>Responsive Layout · control: Submit, control: Cancel | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| field-17516 | Input · fieldSet: #1, group: #1 | desktop | both | height | 192.5px | 224.5px | **Fix** [#1499] | [3](#reason-3) |
| field-d914c | Input · field: #1 | desktop | both | height | 88.25px | 100.25px | **Fix** [#1499] | [3](#reason-3) |
| field-e2598 | Input · field: #2 | both | both | height | 84.25px | 96.25px | **Fix** [#1499] | [3](#reason-3) |
| field-cb638 | Textarea · fieldSet: #1, group: #1, field: #1 | desktop | both | height | 120.25px | 128.25px | **Fix** [#1499] | [3](#reason-3) |
| field-bb64c | Select · select: Choose department<br>Field Group · label: Responses, label: Tasks | both | both | presence | shown | missing | **Fix** [#1499] | [10](#reason-10) |
| field-c932d | Select · control: Choose department | desktop | both | target width | 320px | 262px | **Fix** [#1499] | [7](#reason-7) |
| field-9580b | Select · control: Choose department | desktop | both | click | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-81201 | Select · control: Choose department | desktop | both | outside click | closes, now collapsed; focus on itself | closes, now collapsed, value empty; focus on nothing | **Fix** [#1499] | [32](#reason-32) |
| field-c46c3 | Select · control: Choose department | desktop | light | edge click | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-7bd99 | Select · control: Choose department | desktop | both | Space | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-de781 | Select · control: Choose department | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes, now collapsed, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-79405 | Select · control: Choose department | desktop | light | Enter | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-a553d | Select · control: Choose department | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes, now collapsed, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-9a1f4 | Select · control: Choose department | desktop | light | ArrowDown | opens, now expanded; focus on the popup | now collapsed, value engineering; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-51ea1 | Select · control: Choose department | desktop | light | Escape after ArrowDown | closes, now collapsed; focus on itself | not there | **Fix** [#1499] | [32](#reason-32) |
| field-938aa | Select · control: Choose department | desktop | light | ArrowRight | nothing; focus on itself | now collapsed, value design; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-0bb7f | Slider · field: #1 | both | both | height | 65px | 92.25px | **Fix** [#1499] | [3](#reason-3) |
| field-2c014 | Slider · field: #1, label: Price Range<br>Choice Card · field, label | both | both | line-height | 20px | 19.25px | **Fix** [#1499] | [4](#reason-4) |
| field-8ee7d | Slider · label: Price Range<br>Choice Card · label: Kubernetes, label: Virtual Machine | both | both | height | 20px | 19.25px | **Fix** [#1499] | [3](#reason-3) |
| field-a5e08 | Slider · control | both | both | target width | 27px | 12px | **Fix** [#1501] | [33](#reason-33) |
| field-9599b | Slider · control | both | both | target height | 27px | 12px | **Fix** [#1501] | [33](#reason-33) |
| field-27d28 | Slider · control | both | both | target beyond box | 8px 7px 7px 8px | 0px 0px 0px 0px | **Fix** [#1501] | [33](#reason-33) |
| field-4d937 | Fieldset · fieldSet: #1 | desktop | both | height | 199.5px | 239.5px | **Fix** [#1499] | [3](#reason-3) |
| field-b2080 | Fieldset · group: #1 | both | both | height | 138.5px | 162.5px | **Fix** [#1499] | [3](#reason-3) |
| field-efa71 | Checkbox · fieldSet: #1 | both | both | height | 193px | 207px | **Fix** [#1499] | [3](#reason-3) |
| field-b1d1e | Checkbox · group: #1 | desktop | both | height | 321.25px | 353.25px | **Fix** [#1499] | [3](#reason-3) |
| field-a99aa | Checkbox · field: #1 | desktop | both | height | 84.25px | 86.25px | **Fix** [#1499] | [3](#reason-3) |
| field-4fe2f | Radio · fieldSet: #1 | desktop | both | height | 128.75px | 163.75px | **Fix** [#1499] | [3](#reason-3) |
| field-3d3b5 | Radio · description: #1<br>Responsive Layout · description: #2 | desktop | both | height | 21px | 42px | **Fix** [#1499] | [3](#reason-3) |
| field-bcdd9 | Radio · control: Monthly ($9.99/month), control: Yearly ($99.99/year) | both | both | target height | 28px | 16px | **Fix** [#1499] | [7](#reason-7) |
| field-052fd | Radio · control: Monthly ($9.99/month), control: Yearly ($99.99/year) | both | both | target beyond box | 8px 11px 4px 12px | 0px 0px 0px 0px | **Fix** [#1499] | [7](#reason-7) |
| field-ee4f8 | Switch · control: Multi-factor authentication | both | both | target width | 55px | 32px | **Fix** [#1499] | [7](#reason-7) |
| field-771d3 | Switch · control: Multi-factor authentication | both | both | target height | 33.39px | 18.39px | **Fix** [#1499] | [7](#reason-7) |
| field-ce6bd | Switch · control: Multi-factor authentication | desktop | light | Enter | now unchecked; focus on itself | nothing; focus on itself | **Fix** [#1500] | [34](#reason-34) |
| field-78fe0 | Choice Card · fieldSet: #1, group: #1 | desktop | both | height | 193px | 213.5px | **Fix** [#1499] | [3](#reason-3) |
| field-d21c5 | Choice Card · field | desktop | both | height | 63px | 68.25px | **Fix** [#1499] | [3](#reason-3) |
| field-6d75b | Choice Card · field | both | both | padding | 10px | 12px | **Fix** [#1499] | [4](#reason-4) |
| field-d3baf | Choice Card · label: #1, label: #2 | desktop | both | height | 65px | 70.25px | **Fix** [#1499] | [3](#reason-3) |
| field-cd294 | Field Group · fieldSet: #1 | desktop | both | height | 100.5px | 122.25px | **Fix** [#1499] | [3](#reason-3) |
| field-2d666 | Field Group · fieldSet, group: #1 | both | both | line-height | 19.25px | 20px | **Fix** [#1499] | [4](#reason-4) |
| field-d6d86 | Field Group · fieldSet: #2 | both | both | height | 131.75px | 132.5px | **Fix** [#1499] | [3](#reason-3) |
| field-be762 | Field Group · group: #1 | desktop | both | height | 276.25px | 314.75px | **Fix** [#1499] | [3](#reason-3) |
| field-78af3 | Field Group · description: #1 | desktop | both | height | 42px | 63px | **Fix** [#1499] | [3](#reason-3) |
| field-8013a | Field Group · control: Push notifications | both | both | cursor | default | not-allowed | **Fix** [#1499] | [1](#reason-1) |
| field-12259 | Field Group · control: Push notifications | both | light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | **Fix** [#1499] | [2](#reason-2) |
| field-2919f | Field Group · control: Push notifications | desktop | both | Space | nothing; focus on itself | not there | **Fix** [#1499] | [2](#reason-2) |
| field-e5d1a | Field Group · control: Push notifications | desktop | light | Enter | nothing; focus on itself | not there | **Fix** [#1499] | [2](#reason-2) |
| field-4c64d | Field Group · control: Push notifications | desktop | light | ArrowDown | nothing; focus on itself | not there | **Fix** [#1499] | [2](#reason-2) |
| field-4a432 | Field Group · control: Push notifications | desktop | light | ArrowRight | nothing; focus on itself | not there | **Fix** [#1499] | [2](#reason-2) |
| field-65366 | Field Group · control: Push notifications | desktop | both | keys | not there | takes no focus | **Fix** [#1499] | [2](#reason-2) |
| field-a6980 | Field Group · control: Manage tasks | both | both | target height | 20px | 17px | **Fix** [#1499] | [7](#reason-7) |
| field-12b6f | Field Group · control: Manage tasks | both | both | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | **Fix** [#1499] | [7](#reason-7) |
| field-866b1 | RTL · field: الشهر MM, field: السنة YYYY | both | both | height | 59.25px | not there | **Fix** [#1499] | [3](#reason-3) |
| field-892ea | RTL · select | both | both | padding | 8px 10px 8px 8px | 4px 10px 4px 30px | **Fix** [#1499] | [31](#reason-31) |
| field-1e47b | Responsive Layout · fieldSet: #1 | desktop | both | height | 155.25px | 202.25px | **Fix** [#1499] | [3](#reason-3) |
| field-8a2ea | Responsive Layout · group: #1 | desktop | both | height | 94.25px | 125.25px | **Fix** [#1499] | [3](#reason-3) |
| field-1a67a | Responsive Layout · field: #1 | desktop | both | height | 42.25px | 65.25px | **Fix** [#1499] | [3](#reason-3) |
| field-85420 | Lead preview · control: Year<br>RTL · control: السنة | desktop | dark | pressed | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04); border-color rgb(115, 115, 115) | **Fix** [#1499] | [8](#reason-8) |
| field-aab62 | Select · control: Choose department | desktop | dark | pressed | background-color rgba(255, 255, 255, 0.04) | border-color rgb(115, 115, 115) | **Fix** [#1499] | [8](#reason-8) |
| field-26760 | Field Group · control: Push notifications | both | dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | **Fix** [#1499] | [2](#reason-2) |
| field-a3f9a | main demo · group<br>Lead preview · group: #1 | mobile | both | height | 616.25px | 728.25px | **Fix** [#1499] | [16](#reason-16) |
| field-a401a | Lead preview · fieldSet: #2 | mobile | both | height | 101.25px | 117.25px | **Fix** [#1499] | [3](#reason-3) |
| field-38649 | Input · fieldSet: #1, group: #1 | mobile | both | height | 213.5px | 224.5px | **Fix** [#1499] | [3](#reason-3) |
| field-f8465 | Input · field: #1 | mobile | both | height | 109.25px | 100.25px | **Fix** [#1499] | [3](#reason-3) |
| field-b80b7 | Input · description: #1<br>Fieldset · description: #1<br>Choice Card · description: #2 | mobile | both | height | 42px | 21px | **Fix** [#1482] | [5](#reason-5) |
| field-10909 | Input · control<br>Textarea · control: Feedback<br>Fieldset · control: Street Address | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| field-e3530 | Textarea · fieldSet: #1, group: #1, field: #1 | mobile | both | height | 122.25px | 128.25px | **Fix** [#1499] | [3](#reason-3) |
| field-d843b | Textarea · textarea: #1 | mobile | both | height | 66px | 64px | **Fix** [#1482] | [5](#reason-5) |
| field-9a227 | Textarea · control: Feedback | mobile | both | target height | 66px | 64px | **Fix** [#1482] | [5](#reason-5) |
| field-bd4ec | Select · control: Choose department | mobile | both | tap | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-12ec2 | Select · control: Choose department | mobile | light | edge tap | opens, now expanded; focus on the popup | opens, now expanded, value empty; focus on itself | **Fix** [#1499] | [32](#reason-32) |
| field-49108 | Fieldset · fieldSet: #1 | mobile | both | height | 220.5px | 239.5px | **Fix** [#1499] | [3](#reason-3) |
| field-5e89a | Checkbox · group: #1 | mobile | both | height | 361.5px | 353.25px | **Fix** [#1499] | [3](#reason-3) |
| field-c5eea | Checkbox · field: #1 | mobile | both | height | 124.5px | 86.25px | **Fix** [#1499] | [3](#reason-3) |
| field-15063 | Checkbox · label: #1 | mobile | both | height | 38.5px | 19.25px | **Fix** [#1482] | [5](#reason-5) |
| field-dec0b | Checkbox · description: #2 | mobile | both | height | 84px | 63px | **Fix** [#1482] | [5](#reason-5) |
| field-b1a2d | Radio · fieldSet: #1 | mobile | both | height | 149.75px | 163.75px | **Fix** [#1499] | [3](#reason-3) |
| field-433b6 | Choice Card · fieldSet: #1, group: #1 | mobile | both | height | 256px | 255.5px | **Fix** [#1499] | [3](#reason-3) |
| field-f9723 | Choice Card · field: #1 | mobile | both | height | 84px | 68.25px | **Fix** [#1482] | [5](#reason-5) |
| field-1aecb | Choice Card · field: #2 | mobile | both | height | 84px | 89.25px | **Fix** [#1482] | [5](#reason-5) |
| field-4fcb1 | Choice Card · label: #1 | mobile | both | height | 86px | 70.25px | **Fix** [#1499] | [3](#reason-3) |
| field-72e82 | Choice Card · label: #2 | mobile | both | height | 86px | 91.25px | **Fix** [#1499] | [3](#reason-3) |
| field-3c270 | Field Group · fieldSet: #1 | mobile | both | height | 121.5px | 122.25px | **Fix** [#1499] | [3](#reason-3) |
| field-53886 | Field Group · group: #1 | mobile | both | height | 297.25px | 314.75px | **Fix** [#1499] | [3](#reason-3) |
| field-cf5eb | Responsive Layout · fieldSet: #1 | mobile | both | height | 235.25px | 273.25px | **Fix** [#1499] | [3](#reason-3) |
| field-c1c20 | Responsive Layout · group: #1 | mobile | both | height | 174.25px | 196.25px | **Fix** [#1499] | [3](#reason-3) |
| field-1abf5 | Responsive Layout · field: #1 | mobile | both | height | 82.25px | 92.25px | **Fix** [#1499] | [3](#reason-3) |
| field-54974 | Responsive Layout · field: Submit Cancel | mobile | both | height | 72px | 76px | **Fix** [#1482] | [5](#reason-5) |
| hover-card-317da | main demo, open · popup | both | both | height | 104px | 118px | **Fix** [#1489] | [16](#reason-16) |
| hover-card-36880 | main demo, open · popup | both | both | padding | 10px | 16px | **Fix** [#1489] | [17](#reason-17) |
| hover-card-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| input-bac36 | main demo · input<br>every example except File · input | both | both | height | 32px | 36px | **Fix** [#1491] | [17](#reason-17) |
| input-7cbc3 | main demo · input<br>every example except Invalid · input | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1491] | [18](#reason-18) |
| input-b7a44 | every example except Field Group, Disabled, File, Inline, Input Group, Form · control<br>Field Group · control: Name, control: Email<br>Inline · control: Search...<br>Form · control: Name, control: Email, control: Phone, control: Country, control: Address | both | both | target height | 32px | 36px | **Fix** [#1491] | [17](#reason-17) |
| input-e6fe9 | Field Group · control: Reset, control: Submit<br>Inline · control: Search<br>Button Group · control: Search (2)<br>Form · control: Cancel, control: Submit | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| input-9dda7 | File · input: #1 | both | both | height | 32px | 38px | **Fix** [#1491] | [3](#reason-3) |
| input-8f20d | File · control: Picture | both | both | target height | 32px | 38px | **Fix** [#1491] | [3](#reason-3) |
| input-8a0cb | main demo · description<br>Lead preview · description: #1<br>Field · description: #1<br>Form · description: #1 | mobile | both | height | 42px | 21px | **Fix** [#1482] | [5](#reason-5) |
| input-9e371 | every example except Field Group, Disabled, Inline, Grid, Input Group, Button Group, Form · control<br>Field Group · control: Name, control: Email<br>Form · control: Name, control: Email, control: Address | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| input-98266 | Inline · control: Search... | mobile | both | target width | 183px | 228px | **Fix** [#1482] | [5](#reason-5) |
| input-7ab38 | Input Group · control: Website URL | mobile | both | target width | 176px | 225px | **Fix** [#1482] | [5](#reason-5) |
| input-08f90 | Button Group · control: Search | mobile | both | target width | 192px | 241px | **Fix** [#1482] | [5](#reason-5) |
| input-group-164ef | main demo · group<br>every example except block-start, block-end, Text, Textarea, Custom Input, RTL · group<br>Text · group: $ USD, group: https:// .com, group: @company.com<br>RTL · group: ١٢ نتيجة, group: #1, group: جاري الحفظ... | both | both | height | 32px | 36px | **Fix** [#1492] | [17](#reason-17) |
| input-group-bca74 | main demo · group<br>every example · group | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1492] | [18](#reason-18) |
| input-group-89e94 | main demo · control<br>every example except block-start, block-end, Text, Textarea, Custom Input, RTL · control<br>Text · control: #1, control: #2, control: #3<br>RTL · control: #1, control: #2, control: #3 | both | both | height | 32px | 34px | **Fix** [#1492] | [17](#reason-17) |
| input-group-57783 | main demo · addon<br>Lead preview · addon: #1<br>inline-start · addon: #1<br>inline-end · addon: #1<br>Icon · addon<br>Kbd · addon: #1<br>Spinner · addon: #1, addon: #2, addon: #3<br>RTL · addon: #1, addon: #2 | both | both | height | 28px | 16px | **Fix** [#1492] | [35](#reason-35) |
| input-group-27c2f | main demo · addon<br>Lead preview · addon: #1<br>inline-start · addon: #1<br>Icon · addon: #1, addon: #2, addon: #3<br>Text · addon: $, addon: https://<br>Kbd · addon: #1<br>Spinner · addon: #2, addon: #3<br>RTL · addon: ١٢ نتيجة, addon: #2, addon: جاري الحفظ... | both | both | padding | 6px 0px 6px 8px | 0px 0px 0px 8px | **Fix** [#1492] | [35](#reason-35) |
| input-group-26d77 | Lead preview · addon: 12 results<br>Text · addon: $, addon: USD, addon: https://, addon: .com, addon: @company.com<br>Button · addon: https://<br>Kbd · addon: ⌘K<br>Spinner · addon: Saving..., addon: Please wait...<br>RTL · addon: ١٢ نتيجة, addon: جاري الحفظ... | both | both | height | 32px | 20px | **Fix** [#1492] | [3](#reason-3) |
| input-group-7451a | Lead preview · addon: 12 results<br>inline-end · addon: #1<br>Icon · addon: #4, addon: #5<br>Text · addon: USD, addon: .com, addon: @company.com<br>Spinner · addon: #1, addon: Saving..., addon: Please wait...<br>RTL · addon: #1 | both | both | padding | 6px 8px 6px 0px | 0px 8px 0px 0px | **Fix** [#1492] | [35](#reason-35) |
| input-group-c3703 | Lead preview · control: Search...<br>inline-start · control: Input<br>inline-end · control: Input<br>Icon · control<br>Text · control: 0.00, control: example.com, control: Enter your username<br>Button · control: https://x.com/shadcn, control: unnamed (2), control: Type to search...<br>Kbd · control: Search...<br>Dropdown · control: Enter file name, control: Enter search query<br>Spinner · control<br>RTL · control: بحث..., control: جاري البحث..., control: جاري حفظ التغييرات... | both | both | target height | 32px | 34px | **Fix** [#1492] | [17](#reason-17) |
| input-group-db094 | block-start · group: Full Name<br>block-end · group: USD | desktop | both | height | 70px | 72px | **Fix** [#1492] | [3](#reason-3) |
| input-group-7cd63 | block-start · control: #1<br>block-end · control: #1 | desktop | both | height | 34px | 36px | **Fix** [#1492] | [3](#reason-3) |
| input-group-77c19 | block-start · control: Input<br>block-end · control: Input | desktop | both | target height | 34px | 36px | **Fix** [#1492] | [3](#reason-3) |
| input-group-4732d | block-start · control: Copy<br>block-end · control: Post<br>Button · control: Copy, control: unnamed, control: unnamed (3), control: Search<br>Dropdown · control: More, control: Search In...<br>Textarea · control: Run, control: unnamed, control: unnamed (2)<br>Custom Input · control: Submit<br>RTL · control: نشر | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| input-group-b40f6 | Button · example | desktop | light | focus order | 1, 2, group, 3, 4, 5, 6, 7 | 1, 2, 3, 4, 5, 6, 7 | **Fix** [#1492] | [23](#reason-23) |
| input-group-9a157 | Button · addon: #1, addon: #2<br>Dropdown · addon | both | both | height | 36px | 24px | **Fix** [#1492] | [3](#reason-3) |
| input-group-69c19 | Button · addon: #1, addon: Search<br>Dropdown · addon | both | both | padding | 6px 8px 6px 0px | 0px 4px 0px 0px | **Fix** [#1492] | [4](#reason-4) |
| input-group-9ab7b | Button · addon: https:// | both | both | padding | 6px 0px 6px 6px | 0px 0px 0px 6px | **Fix** [#1492] | [4](#reason-4) |
| input-group-b9717 | Button · addon: #2 | both | both | padding | 6px 8px 6px 0px | 0px 0px 0px 4px | **Fix** [#1492] | [4](#reason-4) |
| input-group-5b34e | Button · addon: Search | both | both | height | 36px | 26px | **Fix** [#1492] | [3](#reason-3) |
| input-group-f6c5e | Button · icon: #2 | both | light | color | rgb(115, 115, 115) | rgb(23, 23, 23) | **Fix** [#1492] | [4](#reason-4) |
| input-group-3a37e | Button · control: unnamed, control: Search | desktop | light | hover | background-color rgb(229, 229, 229) | background-color rgb(231, 231, 231) | **Fix** [#1492] | [8](#reason-8) |
| input-group-2e5e0 | Button · control: unnamed | desktop | both | pressed | translate 0px 1px | no change | **Fix** [#1492] | [8](#reason-8) |
| input-group-834e9 | Kbd · addon: ⌘K | both | both | padding | 6px 8px 6px 0px | 0px 5.6px 0px 0px | **Fix** [#1492] | [4](#reason-4) |
| input-group-6bcce | Dropdown · group: Search In..., addon: Search In... | both | both | line-height | 16px | 17.1429px | **Fix** [#1492] | [4](#reason-4) |
| input-group-5b961 | Custom Input · control: #1 | desktop | both | line-height | 20px | 21px | **Fix** [#1492] | [4](#reason-4) |
| input-group-09158 | Button · icon: #2 | both | dark | color | rgb(161, 161, 161) | rgb(250, 250, 250) | **Fix** [#1492] | [4](#reason-4) |
| input-group-6f65e | Lead preview · control: Search... | mobile | both | target width | 161px | 209px | **Fix** [#1482] | [5](#reason-5) |
| input-group-5d929 | inline-start · control: Input<br>inline-end · control: Input<br>Icon · control: Search..., control: Enter your email<br>RTL · control: جاري البحث... | mobile | both | target width | 234px | 282px | **Fix** [#1482] | [5](#reason-5) |
| input-group-ad738 | block-start · group: Full Name<br>block-end · group: USD | mobile | both | height | 73px | 76px | **Fix** [#1492] | [3](#reason-3) |
| input-group-f8b4c | block-start · control: #1<br>block-end · control: #1 | mobile | both | height | 37px | 40px | **Fix** [#1492] | [3](#reason-3) |
| input-group-f0c0f | block-start · control: Input, control: Textarea<br>block-end · control: Input, control: Textarea<br>Text · control: Enter your message<br>Textarea · control: console.log('Hello, world!');<br>Custom Input · control: Autoresize textarea...<br>RTL · control: منطقة النص | mobile | both | target width | 258px | 306px | **Fix** [#1482] | [5](#reason-5) |
| input-group-32ac2 | block-start · control: Input<br>block-end · control: Input | mobile | both | target height | 37px | 40px | **Fix** [#1492] | [3](#reason-3) |
| input-group-50e21 | Icon · control: Card number, control: Card number (2) | mobile | both | target width | 210px | 258px | **Fix** [#1482] | [5](#reason-5) |
| input-group-f00d1 | Text · control: 0.00 | mobile | both | target width | 204px | 252px | **Fix** [#1482] | [5](#reason-5) |
| input-group-998f7 | Text · control: example.com | mobile | both | target width | 159px | 209px | **Fix** [#1482] | [5](#reason-5) |
| input-group-a56d7 | Text · control: Enter your username | mobile | both | target width | 141px | 192px | **Fix** [#1482] | [5](#reason-5) |
| input-group-f5fd4 | Button · control: https://x.com/shadcn<br>Dropdown · control: Enter file name | mobile | both | target width | 230.8px | 278px | **Fix** [#1482] | [5](#reason-5) |
| input-group-bb231 | Button · control: unnamed (2) | mobile | both | target width | 147.59px | 195px | **Fix** [#1482] | [5](#reason-5) |
| input-group-122b3 | Button · control: Type to search... | mobile | both | target width | 193.8px | 242px | **Fix** [#1482] | [5](#reason-5) |
| input-group-a2fea | Kbd · control: Search... | mobile | both | target width | 205.39px | 253.41px | **Fix** [#1482] | [5](#reason-5) |
| input-group-831d6 | Dropdown · control: Enter search query | mobile | both | target width | 160.8px | 206px | **Fix** [#1482] | [5](#reason-5) |
| input-group-5df13 | Spinner · control: Searching..., control: Processing... | mobile | light | target width | 232px | 282px | **Fix** [#1482] | [5](#reason-5) |
| input-group-94dc9 | Spinner · control: Saving changes... | mobile | both | target width | 171px | 216px | **Fix** [#1482] | [5](#reason-5) |
| input-group-709f0 | Spinner · control: Refreshing data... | mobile | light | target width | 136px | 184px | **Fix** [#1482] | [5](#reason-5) |
| input-group-62645 | RTL · control: جاري حفظ التغييرات... | mobile | both | target width | 151px | 200px | **Fix** [#1482] | [5](#reason-5) |
| input-group-68b52 | Spinner · control: Searching..., control: Processing... | mobile | dark | target width | 234px | 282px | **Fix** [#1482] | [5](#reason-5) |
| input-group-98025 | Spinner · control: Refreshing data... | mobile | dark | target width | 138px | 184px | **Fix** [#1482] | [5](#reason-5) |
| input-otp-a9d8d | main demo · group, slot<br>every example except Form · group, slot | both | both | height | 32px | 36px | **Fix** [#1497] | [17](#reason-17) |
| input-otp-bf080 | main demo · slot<br>main demo, focused · slot<br>every example · slot | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1497] | [18](#reason-18) |
| input-otp-18594 | every example except Form · control | both | both | target height | 32px | 36px | **Fix** [#1497] | [17](#reason-17) |
| input-otp-4de73 | Invalid · slot: 0, slot: 0 (3), slot: 0 (5) | both | light | border-color | rgb(231, 0, 11) | rgb(231, 0, 11) \| rgb(231, 0, 11) \| rgb(231, 0, 11) \| rgb(229, 229, 229) | **Fix** [#1497] | [4](#reason-4) |
| input-otp-a5155 | Form · control: Resend Code, control: Verify | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| input-otp-c8f11 | Form · control: I no longer have access to this, control: Contact support | both | both | target height | 20px | 17px | **Fix** [#1497] | [7](#reason-7) |
| input-otp-ad363 | Form · control: I no longer have access to this, control: Contact support | both | both | target beyond box | 2px 0px 0px 0px | 0px 0px 0px 0px | **Fix** [#1497] | [7](#reason-7) |
| input-otp-e0a90 | Invalid · slot: 0, slot: 0 (3), slot: 0 (5) | both | dark | border-color | rgb(255, 100, 103) | rgb(255, 100, 103) \| rgb(255, 100, 103) \| rgb(255, 100, 103) \| rgba(255, 255, 255, 0.15) | **Fix** [#1497] | [4](#reason-4) |
| input-otp-78bd3 | Form · control: Verification code, control: Verify | mobile | both | target width | 228px | 274px | **Fix** [#1482] | [5](#reason-5) |
| item-511e8 | main demo · item<br>Lead preview · item: #1<br>Variant · item<br>Size · item: #1<br>Icon · item: #1<br>Avatar · item<br>Link · item | desktop | both | height | 66.25px | 74.25px | **Fix** [#1509] | [17](#reason-17) |
| item-48c48 | main demo · item<br>every example except Lead preview, Size, RTL · item<br>Lead preview · item: #1<br>Size · item: #1<br>RTL · item: #1 | both | both | padding | 10px 12px | 14px 16px | **Fix** [#1509] | [17](#reason-17) |
| item-4baa9 | main demo · item<br>every example except Lead preview, Size, RTL · item<br>Lead preview · item: #1<br>Size · item: #1<br>RTL · item: #1 | both | both | gap | 10px | 14px | **Fix** [#1509] | [17](#reason-17) |
| item-497ba | Lead preview · control: Action<br>Icon · control: Review<br>Avatar · control<br>Group · control<br>Dropdown · control: Select<br>RTL · control: إجراء | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| item-6c332 | Size · item: #3 | both | both | height | 55.25px | 53.25px | **Fix** [#1509] | [3](#reason-3) |
| item-4ac42 | Size · content: #3 | both | both | height | 37.25px | 35.25px | **Fix** [#1509] | [3](#reason-3) |
| item-d80a6 | Size · description: #3 | both | both | height | 18px | 16px | **Fix** [#1509] | [3](#reason-3) |
| item-dc703 | Size · description: #3 | both | both | line-height | 18px | 16px | **Fix** [#1509] | [4](#reason-4) |
| item-d67e8 | Image · item<br>Group · item | both | both | height | 66.25px | 74.25px | **Fix** [#1509] | [17](#reason-17) |
| item-f0f89 | Image · control | both | both | target height | 66.25px | 74.25px | **Fix** [#1509] | [17](#reason-17) |
| item-39cdb | Header · item | desktop | both | height | 246.58px | 256.58px | **Fix** [#1509] | [3](#reason-3) |
| item-b805f | Link · control | desktop | both | target height | 66.25px | 74.25px | **Fix** [#1509] | [17](#reason-17) |
| item-6049f | main demo · item<br>Lead preview · item: #1<br>Variant · item: #1, item: #3<br>Size · item: #1<br>Icon · item: #1<br>Link · item | mobile | both | height | 87.25px | 95.25px | **Fix** [#1509] | [17](#reason-17) |
| item-24ce6 | Lead preview · item: #2 | mobile | both | height | 60.5px | 42px | **Fix** [#1482] | [5](#reason-5) |
| item-1edb0 | Lead preview · content: #2, title: #1<br>Avatar · title: No Team Members | mobile | both | height | 38.5px | 19.25px | **Fix** [#1482] | [5](#reason-5) |
| item-f72b3 | Lead preview · control: Your profile has been verified.<br>Image · control<br>Link · control<br>RTL · control: تم التحقق من ملفك الشخصي. | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| item-31cfe | Lead preview · control: Your profile has been verified. | mobile | both | target height | 60.5px | 42px | **Fix** [#1482] | [5](#reason-5) |
| item-6accd | Variant · item: #2<br>Avatar · item: #1 | mobile | both | height | 87.25px | 74.25px | **Fix** [#1482] | [5](#reason-5) |
| item-d9904 | Variant · content: #2<br>Size · content: #2<br>Avatar · content: #1 | mobile | both | height | 65.25px | 44.25px | **Fix** [#1482] | [5](#reason-5) |
| item-a9947 | Variant · description: #2<br>Size · description: #2<br>Avatar · description: Last seen 5 months ago | mobile | both | height | 42px | 21px | **Fix** [#1482] | [5](#reason-5) |
| item-ada07 | Size · item: #2 | mobile | both | height | 87.25px | 66.25px | **Fix** [#1482] | [5](#reason-5) |
| item-e4bf8 | Avatar · item: #2 | mobile | both | height | 106.5px | 116.25px | **Fix** [#1482] | [5](#reason-5) |
| item-8bb21 | Avatar · content: #2 | mobile | both | height | 84.5px | 86.25px | **Fix** [#1482] | [5](#reason-5) |
| item-18bf6 | Avatar · description: #1 | mobile | both | height | 42px | 63px | **Fix** [#1482] | [5](#reason-5) |
| item-476ea | Header · item | mobile | both | height | 166.5px | 270.5px | **Fix** [#1509] | [3](#reason-3) |
| item-5378f | Header · content: #1 | mobile | both | height | 65.25px | 147.5px | **Fix** [#1482] | [5](#reason-5) |
| item-cc339 | Header · content: #2 | mobile | both | height | 65.25px | 168.5px | **Fix** [#1482] | [5](#reason-5) |
| item-7e212 | Header · content: #3 | mobile | both | height | 84.5px | 168.5px | **Fix** [#1482] | [5](#reason-5) |
| item-9131d | Header · title: v0-1.5-sm, title: v0-1.5-lg | mobile | both | height | 19.25px | 38.5px | **Fix** [#1482] | [5](#reason-5) |
| item-40d8b | Header · description: #1 | mobile | both | height | 42px | 105px | **Fix** [#1482] | [5](#reason-5) |
| item-bcbf9 | Header · description: #2, description: #3 | mobile | both | height | 42px | 126px | **Fix** [#1482] | [5](#reason-5) |
| item-44d51 | Link · control | mobile | both | target height | 87.25px | 95.25px | **Fix** [#1509] | [17](#reason-17) |
| item-2a82d | RTL · control: إجراء | mobile | both | target height | 30px | 28px | **Fix** [#1482] | [5](#reason-5) |
| kbd-81913 | Lead preview · group: Ctrl + B<br>RTL · group: Ctrl + B | desktop | both | height | 26.25px | 24px | **Fix** [#1510] | [3](#reason-3) |
| kbd-8b4e7 | every example except Input Group · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| kbd-7e614 | Input Group · kbd | both | both | border-radius | 5px | 6px | **Fix** [#1510] | [4](#reason-4) |
| kbd-49796 | Lead preview · group: Ctrl + B<br>RTL · group: Ctrl + B | mobile | both | height | 33.08px | 24px | **Fix** [#1510] | [3](#reason-3) |
| kbd-daf29 | Input Group · control: Search... | mobile | both | target width | 180.39px | 228.41px | **Fix** [#1482] | [5](#reason-5) |
| label-0d05f | main demo · control<br>every example · control | both | both | border-radius | 4px | 8px | **Fix** [#1499] | [21](#reason-21) |
| label-53efe | every example except Label in Field · control<br>Label in Field · control: Same as shipping address | both | both | target width | 39px | 16px | **Fix** [#1499] | [7](#reason-7) |
| label-b05e0 | every example except Label in Field · control<br>Label in Field · control: Same as shipping address | both | both | target height | 31px | 16px | **Fix** [#1499] | [7](#reason-7) |
| label-36220 | every example except Label in Field · control<br>Label in Field · control: Same as shipping address | both | both | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | **Fix** [#1499] | [7](#reason-7) |
| label-b9b6c | Label in Field · control: Year | desktop | light | pressed | no change | border-color rgb(161, 161, 161) | **Fix** [#1499] | [8](#reason-8) |
| label-b0699 | Label in Field · control: Submit, control: Cancel | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| label-5ee5c | Label in Field · control: Year | desktop | dark | pressed | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04); border-color rgb(115, 115, 115) | **Fix** [#1499] | [8](#reason-8) |
| label-940a5 | Label in Field · control: Name on Card, control: Card Number, control: Comments | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| marker-27c88 | Links and Buttons · control: Revert this change | both | both | cursor | default | pointer | **Fix** [#1515] | [1](#reason-1) |
| marker-fdd20 | Links and Buttons · control | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| menubar-16a3c | main demo · bar<br>every example · bar | both | both | height | 32px | 38px | **Fix** [#1488] | [17](#reason-17) |
| menubar-8803b | main demo · bar<br>every example · bar | both | both | padding | 3px | 4px | **Fix** [#1488] | [17](#reason-17) |
| menubar-68fd9 | main demo · bar<br>every example · bar | both | both | gap | 2px | 4px | **Fix** [#1488] | [17](#reason-17) |
| menubar-b6edc | main demo · bar<br>every example · bar | both | light | background-color | transparent | rgb(255, 255, 255) | **Fix** [#1488] | [36](#reason-36) |
| menubar-f88d6 | main demo · bar<br>every example · bar | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1488] | [18](#reason-18) |
| menubar-627e1 | main demo · trigger<br>main demo, open · open trigger<br>every example except RTL · trigger<br>RTL · trigger: ملف, trigger: تعديل, trigger: عرض | both | both | height | 24px | 28px | **Fix** [#1488] | [17](#reason-17) |
| menubar-834ad | main demo · trigger<br>main demo, open · open trigger<br>every example · trigger | both | both | padding | 2px 6px | 4px 8px | **Fix** [#1488] | [17](#reason-17) |
| menubar-c4304 | main demo · trigger<br>main demo, open · open trigger<br>every example · trigger | both | both | border-radius | 6px | 8px | **Fix** [#1488] | [17](#reason-17) |
| menubar-317da | main demo, open · popup | both | both | height | 186px | 168px | **Fix** [#1488] | [37](#reason-37) |
| menubar-2c464 | main demo, open · shortcut | both | both | padding | 0px | 0px 0px 0px 8px | **Fix** [#1488] | [26](#reason-26) |
| menubar-39795 | main demo, open · submenu | both | both | padding | 4px 6px | 4px 28px 4px 6px | **Fix** [#1488] | [26](#reason-26) |
| menubar-93ade | every example except RTL · control | both | both | target height | 24px | 28px | **Fix** [#1488] | [17](#reason-17) |
| menubar-70dbd | RTL · trigger: الملفات الشخصية | desktop | both | height | 24px | 28px | **Fix** [#1488] | [17](#reason-17) |
| menubar-47bf0 | main demo · bar<br>every example · bar | both | dark | background-color | transparent | rgb(10, 10, 10) | **Fix** [#1488] | [36](#reason-36) |
| menubar-70aa5 | RTL · trigger: الملفات الشخصية | mobile | both | height | 44px | 28px | **Fix** [#1488] | [3](#reason-3) |
| message-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| message-scroller-719e6 | main demo · composer<br>every example · composer | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1479] | [18](#reason-18) |
| message-scroller-a5698 | Lead preview · control<br>Anchoring Turns · control: Send Message<br>Group Chat · control: Add Rocky<br>Keeping Context Visible · control: Reset context example, control: Add files, control: Send<br>Following the Live Edge · control: Add files, control: Send<br>Opening Saved Threads · control<br>Loading Earlier Messages · control: Load History<br>Animating New Messages · control: Send Message<br>Jumping to Messages · control: Jump to...<br>Tracking the Reader's Position · control: Open transcript outline<br>Reading Scroll State · control: Scroll to end | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| message-scroller-31c23 | Lead preview · control: Add files<br>Keeping Context Visible · control: Add files<br>Following the Live Edge · control: Add files | both | both | target height | 32px | 28px | **Fix** [#1479] | [7](#reason-7) |
| message-scroller-3bdb1 | Anchoring Turns · example | desktop | light | focus order | 2, 4 | 1, 2, 4 | **Fix** [#1479] | [23](#reason-23) |
| message-scroller-3f574 | Group Chat · example<br>Loading Earlier Messages · example | desktop | light | focus order | a region, 2 | 1, a region, 2 | **Fix** [#1479] | [23](#reason-23) |
| message-scroller-70968 | Keeping Context Visible · example | desktop | light | focus order | 1, a region, button, 2, 3, 4, maybe more | 1, a region, 2, 3, 4 | **Fix** [#1479] | [23](#reason-23) |
| message-scroller-16f0e | Keeping Context Visible · control: unnamed | both | both | target height | 16px | 12px | **Fix** [#1501] | [33](#reason-33) |
| message-scroller-103af | Following the Live Edge · example<br>Animating New Messages · example | desktop | light | focus order | 2, 3 | 1, 2, 3 | **Fix** [#1479] | [23](#reason-23) |
| message-scroller-6823b | Opening Saved Threads · example | desktop | light | focus order | a region, 4 | a region, 1, 4 | **Fix** [#1479] | [23](#reason-23) |
| message-scroller-63fb6 | Opening Saved Threads · control: end | desktop | both | target width | 112.67px | 95.67px | **Fix** [#1479] | [7](#reason-7) |
| message-scroller-ad700 | Tracking the Reader's Position · example | desktop | light | focus order | a region, 1 | a region, 1, button, maybe more | **Fix** [#1479] | [23](#reason-23) |
| message-scroller-975d0 | Opening Saved Threads · control: end | mobile | both | target width | 84px | 70.34px | **Fix** [#1479] | [7](#reason-7) |
| native-select-ceb5e | main demo · select<br>every example · select | both | both | height | 32px | 36px | **Fix** [#1495] | [17](#reason-17) |
| native-select-712a0 | main demo · select<br>every example except Invalid · select | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1495] | [18](#reason-18) |
| native-select-d250d | every example except Disabled · control | both | both | target height | 32px | 36px | **Fix** [#1495] | [17](#reason-17) |
| navigation-menu-1829f | main demo · trigger<br>main demo, open · open trigger<br>Lead preview · trigger: Getting started, trigger: With Icon | both | both | padding | 6px 10px | 8px 32px 8px 16px | **Fix** [#1505] | [38](#reason-38) |
| navigation-menu-e10aa | main demo · trigger<br>main demo, open · open trigger<br>Lead preview · trigger: Getting started, trigger: With Icon<br>RTL · trigger: البدء, trigger: مع أيقونة | both | both | gap | 0px | 6px | **Fix** [#1505] | [38](#reason-38) |
| navigation-menu-2a27a | main demo · link<br>Lead preview · link: Docs<br>RTL · link: الوثائق | both | both | padding | 6px 10px | 8px 16px | **Fix** [#1505] | [17](#reason-17) |
| navigation-menu-0318e | main demo · link<br>main demo, open · link<br>Lead preview · link: Docs<br>RTL · link: الوثائق | both | both | gap | 8px | 6px | **Fix** [#1505] | [39](#reason-39) |
| navigation-menu-6cfec | main demo, open · popup | both | light | box-shadow | rgba(0, 0, 0, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | **Fix** [#1505] | [40](#reason-40) |
| navigation-menu-2c72a | Lead preview · trigger: Components | desktop | both | padding | 6px 10px | 8px 32px 8px 16px | **Fix** [#1505] | [38](#reason-38) |
| navigation-menu-72fde | Lead preview · trigger: Components<br>RTL · trigger: المكونات | desktop | both | gap | 0px | 6px | **Fix** [#1505] | [38](#reason-38) |
| navigation-menu-07865 | RTL · trigger: البدء, trigger: مع أيقونة | both | both | padding | 6px 10px | 8px 16px 8px 32px | **Fix** [#1505] | [38](#reason-38) |
| navigation-menu-ed9f8 | RTL · trigger: المكونات | desktop | both | padding | 6px 10px | 8px 16px 8px 32px | **Fix** [#1505] | [38](#reason-38) |
| navigation-menu-5509a | main demo, open · popup | both | dark | box-shadow | rgba(245, 245, 245, 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | **Fix** [#1505] | [40](#reason-40) |
| navigation-menu-8f230 | main demo · root, list<br>Lead preview · root: #1, list: #1 | mobile | both | height | 36px | 72px | **Fix** [#1505] | [41](#reason-41) |
| pagination-7a959 | Icons Only · example | desktop | light | focus order | 1, 2, 3 | 1, 2, 4 | **Fix** [#1478] | [23](#reason-23) |
| pagination-9a36f | Icons Only · control: Rows per page | desktop | light | pressed | no change | border-color rgb(161, 161, 161) | **Fix** [#1478] | [8](#reason-8) |
| pagination-274eb | Icons Only · control: Rows per page | desktop | both | click | opens, now expanded; focus on the popup | opens, now expanded, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-b5369 | Icons Only · control: Rows per page | desktop | both | outside click | closes, now collapsed; focus on itself | closes, now collapsed, value 25; focus on nothing | **Fix** [#1478] | [42](#reason-42) |
| pagination-af486 | Icons Only · control: Rows per page | desktop | light | edge click | opens, now expanded; focus on the popup | opens, now expanded, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-ff1ad | Icons Only · control: Rows per page | desktop | both | Space | opens, now expanded; focus on the popup | opens, now expanded, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-66ca2 | Icons Only · control: Rows per page | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes, now collapsed, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-427f7 | Icons Only · control: Rows per page | desktop | light | Enter | opens, now expanded; focus on the popup | opens, now expanded, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-f2cc1 | Icons Only · control: Rows per page | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes, now collapsed, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-5ab2e | Icons Only · control: Rows per page | desktop | light | ArrowDown | opens, now expanded; focus on the popup | now collapsed, value 50; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-95230 | Icons Only · control: Rows per page | desktop | light | Escape after ArrowDown | closes, now collapsed; focus on itself | not there | **Fix** [#1478] | [42](#reason-42) |
| pagination-815f1 | Icons Only · control: Rows per page | desktop | light | ArrowRight | nothing; focus on itself | now collapsed, value 100; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-f08dd | Icons Only · control: Go to previous page | both | both | cursor | pointer | default | **Fix** [#1490] | [6](#reason-6) |
| pagination-49954 | Icons Only · control: Rows per page | desktop | dark | pressed | background-color rgba(255, 255, 255, 0.04) | border-color rgb(115, 115, 115) | **Fix** [#1478] | [8](#reason-8) |
| pagination-9c958 | Lead preview · root: 1 2 3 More pages, content: 1 2 3 More pages<br>RTL · root: ١ ٢ ٣ More pages, content: ١ ٢ ٣ More pages | mobile | both | line-height | 20px | 0px | **Fix** [#1478] | [4](#reason-4) |
| pagination-09504 | Simple · root: 1 2 3 4 5, content: 1 2 3 4 5 | mobile | both | height | 34px | 32px | **Fix** [#1482] | [5](#reason-5) |
| pagination-97d0c | Icons Only · control: Rows per page | mobile | both | tap | opens, now expanded; focus on the popup | opens, now expanded, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-e3301 | Icons Only · control: Rows per page | mobile | light | edge tap | opens, now expanded; focus on the popup | opens, now expanded, value 25; focus on itself | **Fix** [#1478] | [42](#reason-42) |
| pagination-8f755 | RTL · root: ١ ٢ ٣ More pages, content: ١ ٢ ٣ More pages | mobile | both | height | 35.08px | not there | **Fix** [#1482] | [5](#reason-5) |
| popover-317da | main demo, open · popup | both | both | height | 230px | 260px | **Fix** [#1489] | [16](#reason-16) |
| popover-36880 | main demo, open · popup | both | both | padding | 10px | 16px | **Fix** [#1489] | [17](#reason-17) |
| popover-1f794 | main demo, open · popup | both | both | gap | 10px | 16px | **Fix** [#1489] | [17](#reason-17) |
| popover-b27f8 | main demo, open · input | both | both | height | 32px | 36px | **Fix** [#1489] | [17](#reason-17) |
| popover-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| popover-2a740 | Align · root | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1489] | [4](#reason-4) |
| progress-097b7 | Controlled · example | desktop | light | focus order | 1, 2 | 1 | **Fix** [#1479] | [23](#reason-23) |
| progress-b0b44 | Controlled · control: unnamed, control: unnamed (2) | both | both | presence | shown | missing | **Fix** [#1479] | [10](#reason-10) |
| questionnaire-afab7 | main demo · root<br>Lead preview · root: #1 | desktop | both | height | 381.5px | 383.5px | **Fix** [#1516] | [43](#reason-43) |
| questionnaire-98ada | main demo · item<br>Lead preview · item: #1 | desktop | both | height | 301.5px | 299.5px | **Fix** [#1516] | [43](#reason-43) |
| questionnaire-7fe48 | main demo · choice<br>Lead preview · choice | desktop | both | height | 62.5px | 60.5px | **Fix** [#1516] | [44](#reason-44) |
| questionnaire-cce1f | main demo · actions<br>every example · actions | desktop | both | height | 32px | 36px | **Fix** [#1516] | [17](#reason-17) |
| questionnaire-c4755 | Lead preview · control: Tool call timelineShow what the, control: Approval checkpointsAsk before s, control: Sub-agent handoffsMake delegated<br>Multiple Selection · control: Relevant source filesA, control: Existing testsB, control: Architecture documentationC, control: Recent commit historyD<br>Freeform Answer · control: Make the smallest safe changeA, control: Refactor one module at a timeB, control: Replace the implementation compl<br>Explicit Skip · control: New feature, control: Bug fix, control: Refactor<br>Shortcuts · control: Inspect the implementationA, control: Run the relevant testsB, control: Prepare the patchC<br>Custom Validation · control: Concise summary, control: Complete answer<br>Controlled · control: Only the target component, control: Component and related tests, control: The complete feature area<br>Resume · control: Run migration tests, control: Run the typecheck, control: Perform a manual smoke test<br>Conditional Items · control: Local workspace, control: Cloud workspace<br>Navigation State · control: Project files, control: Project files and tests, control: Files, tests, and configuration<br>Custom Progress · control: Small patch, control: Feature-sized change, control: Cross-package change<br>Animated Items · control: Implement the requested change, control: Debug the current behavior, control: Review the implementation<br>Card · control: Fix the failing tests1, control: Refactor the data layer2, control: Update the integration guide3 | both | both | cursor | pointer | default | **Fix** [#1490] | [6](#reason-6) |
| questionnaire-cc820 | Lead preview · control: Another agent feature<br>Freeform Answer · control: Another refactoring approach | desktop | both | target height | 32px | 36px | **Fix** [#1516] | [17](#reason-17) |
| questionnaire-23707 | Lead preview · control: Next<br>Multiple Selection · control: Share context<br>Freeform Answer · control: Use this approach<br>Explicit Skip · control: Next<br>Shortcuts · control: Confirm action<br>Custom Validation · control: Next<br>Controlled · control: Next<br>Resume · control: Reset changes, control: Previous, control: Next<br>Conditional Items · control: Next<br>Custom Progress · control: Next<br>Animated Items · control: Next<br>Card · control: Next | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| questionnaire-84b17 | Multiple Selection · root: #1<br>Controlled · root: #1 | desktop | both | height | 306px | 310px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-2980e | Multiple Selection · control: Relevant source filesA<br>Freeform Answer · control: Make the smallest safe changeA<br>Shortcuts · control: Inspect the implementationA | desktop | light | Enter | submits its form, shows a toast; focus on itself | submits its form; focus on itself | **Fix** [#1516] | [9](#reason-9) |
| questionnaire-9e483 | Freeform Answer · root: #1 | desktop | both | height | 294px | 302px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-e72ee | Freeform Answer · item: #1 | desktop | both | height | 246px | 250px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-0d6b7 | Explicit Skip · root: #1<br>Resume · root: #1<br>Navigation State · root: #1<br>Animated Items · root: #1 | desktop | both | height | 286px | 290px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-60fd4 | Shortcuts · root: #1 | desktop | both | height | 254px | 258px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-4afed | Shortcuts · control: Shortcut style | both | both | target height | 32px | 36px | **Fix** [#1516] | [17](#reason-17) |
| questionnaire-81591 | Custom Validation · root: #1 | desktop | both | height | 255px | 261px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-b1145 | Resume · control: Reset changes | desktop | both | click | shows a toast; focus on itself | changes what shows; focus on How should the migration be veri | **Fix** [#1516] | [9](#reason-9) |
| questionnaire-e1fca | Resume · control: Reset changes | desktop | light | edge click | shows a toast; focus on itself | nothing; focus on How should the migration be veri | **Fix** [#1516] | [24](#reason-24) |
| questionnaire-0dd34 | Resume · control: Reset changes | desktop | both | Space | shows a toast; focus on itself | nothing; focus on How should the migration be veri | **Fix** [#1516] | [24](#reason-24) |
| questionnaire-34942 | Resume · control: Reset changes | desktop | light | Enter | shows a toast; focus on itself | nothing; focus on How should the migration be veri | **Fix** [#1516] | [24](#reason-24) |
| questionnaire-2d1b0 | Conditional Items · root: #1 | desktop | both | height | 234px | 238px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-e9e5f | Custom Progress · root: #1 | desktop | both | height | 280px | 284px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-bfcc0 | Card · root: #1 | desktop | both | height | 327px | 313px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-15c70 | Card · item: #1 | desktop | both | height | 230px | 210px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-cb6c1 | Card · title: #1, description: #1 | both | both | presence | shown | missing | **Fix** [#1516] | [10](#reason-10) |
| questionnaire-2f4af | main demo · root<br>Lead preview · root: #1 | mobile | both | height | 463.25px | 441.25px | **Fix** [#1516] | [45](#reason-45) |
| questionnaire-3872f | main demo · item<br>Lead preview · item: #1 | mobile | both | height | 371.25px | 357.25px | **Fix** [#1516] | [45](#reason-45) |
| questionnaire-0c731 | main demo · choice<br>Lead preview · choice | mobile | both | height | 81.75px | 79.75px | **Fix** [#1516] | [44](#reason-44) |
| questionnaire-7513f | main demo · actions<br>every example except Resume · actions | mobile | both | height | 44px | 36px | **Fix** [#1516] | [46](#reason-46) |
| questionnaire-68e24 | Lead preview · control: Another agent feature<br>Freeform Answer · control: Another refactoring approach | mobile | both | target height | 44px | 36px | **Fix** [#1516] | [7](#reason-7) |
| questionnaire-c50c4 | Lead preview · control: Next<br>Multiple Selection · control: Share context<br>Freeform Answer · control: Use this approach<br>Explicit Skip · control: Next<br>Shortcuts · control: Confirm action<br>Custom Validation · control: Next<br>Controlled · control: Next<br>Resume · control: Next<br>Conditional Items · control: Next<br>Custom Progress · control: Next<br>Animated Items · control: Next<br>Card · control: Next | mobile | both | target height | 44px | 32px | **Fix** [#1482] | [5](#reason-5) |
| questionnaire-053a0 | Multiple Selection · root: #1 | mobile | both | height | 338px | 330px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-db73d | Freeform Answer · root: #1 | mobile | both | height | 376.5px | 360.5px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-8a963 | Freeform Answer · item: #1 | mobile | both | height | 316.5px | 308.5px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-2230b | Explicit Skip · root: #1<br>Controlled · root: #1<br>Navigation State · root: #1 | mobile | both | height | 318px | 310px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-1beb7 | Explicit Skip · control: New feature, control: Bug fix, control: Refactor<br>Resume · control: Run migration tests, control: Run the typecheck, control: Perform a manual smoke test<br>Animated Items · control: Implement the requested change, control: Debug the current behavior, control: Review the implementation | mobile | both | target height | 44px | 46px | **Fix** [#1482] | [5](#reason-5) |
| questionnaire-39527 | Shortcuts · root: #1 | mobile | both | height | 286px | 278px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-60a2c | Custom Validation · root: #1 | mobile | both | height | 289px | 283px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-c71cb | Resume · control: Reset changes | mobile | both | tap | shows a toast; focus on itself | changes what shows; focus on How should the migration be veri | **Fix** [#1516] | [9](#reason-9) |
| questionnaire-33c4f | Resume · control: Reset changes | mobile | light | edge tap | shows a toast; focus on itself | nothing; focus on How should the migration be veri | **Fix** [#1516] | [24](#reason-24) |
| questionnaire-88bd6 | Conditional Items · root: #1 | mobile | both | height | 266px | 258px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-73317 | Custom Progress · root: #1 | mobile | both | height | 292px | 284px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-fc0db | Animated Items · root: #1 | mobile | both | height | 298px | 290px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-72bdd | Card · root: #1 | mobile | both | height | 381px | 355px | **Fix** [#1516] | [3](#reason-3) |
| questionnaire-d3fb6 | Card · item: #1 | mobile | both | height | 272px | 252px | **Fix** [#1516] | [3](#reason-3) |
| radio-group-e8354 | main demo · root<br>Lead preview · root: #1 | both | both | height | 64px | 72px | **Fix** [#1500] | [17](#reason-17) |
| radio-group-6a4ea | main demo · root<br>every example · root | both | both | gap | 8px | 12px | **Fix** [#1500] | [17](#reason-17) |
| radio-group-bb31a | every example except Choice Card, Disabled · control<br>Disabled · control: Option 2, control: Option 3 | both | both | target width | 39px | 16px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-3e3d3 | Lead preview · control: Default, control: Comfortable | both | both | target height | 24px | 16px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-98a1f | Lead preview · control: Default, control: Comfortable | both | both | target beyond box | 8px 11px 0px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-a9804 | Lead preview · control: Compact<br>Description · control<br>Fieldset · control: Lifetime ($299.99)<br>Disabled · control: Option 3<br>Invalid · control: Both Email & SMS<br>RTL · control | both | both | target height | 31px | 16px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-4a15a | Lead preview · control: Compact<br>Description · control<br>Fieldset · control: Lifetime ($299.99)<br>Disabled · control: Option 3<br>Invalid · control: Both Email & SMS<br>RTL · control | both | both | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-4279a | Description · root: #1 | desktop | both | height | 142.75px | 156.75px | **Fix** [#1500] | [3](#reason-3) |
| radio-group-079e7 | Choice Card · root: #1 | both | both | height | 211px | 234.75px | **Fix** [#1500] | [3](#reason-3) |
| radio-group-312ee | Choice Card · root: #1, label | both | both | line-height | 20px | 19.25px | **Fix** [#1500] | [4](#reason-4) |
| radio-group-5f5bd | Choice Card · label | both | both | height | 65px | 70.25px | **Fix** [#1500] | [3](#reason-3) |
| radio-group-6465f | Fieldset · root: #1<br>Disabled · root: #1<br>Invalid · root: #1 | both | both | height | 73.75px | 81.75px | **Fix** [#1500] | [3](#reason-3) |
| radio-group-ae3ba | Fieldset · control: Monthly ($9.99/month), control: Yearly ($99.99/year)<br>Disabled · control: Disabled, control: Option 2<br>Invalid · control: Email only, control: SMS only | both | both | target height | 28px | 16px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-4084e | Fieldset · control: Monthly ($9.99/month), control: Yearly ($99.99/year)<br>Disabled · control: Option 2<br>Invalid · control: Email only, control: SMS only | both | both | target beyond box | 8px 11px 4px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-2c555 | Disabled · control: Disabled | both | both | target width | 36px | 16px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-dffdc | Disabled · control: Disabled | both | both | target beyond box | 8px 8px 4px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| radio-group-f7d2a | Disabled · control: Disabled | both | light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| radio-group-d81e8 | Disabled · control: Disabled | desktop | both | Space | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| radio-group-b9151 | Disabled · control: Disabled | desktop | light | Enter | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| radio-group-9231f | Disabled · control: Disabled | desktop | light | ArrowDown | nothing; focus on Option 2 | not there | **Fix** [#1500] | [2](#reason-2) |
| radio-group-cda86 | Disabled · control: Disabled | desktop | light | ArrowRight | nothing; focus on Option 2 | not there | **Fix** [#1500] | [2](#reason-2) |
| radio-group-c7001 | Disabled · control: Disabled | desktop | both | keys | not there | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| radio-group-2d377 | Invalid · control: #1, checked: #1 | both | light | border-color | rgb(0, 0, 0) | rgb(231, 0, 11) | **Fix** [#1500] | [4](#reason-4) |
| radio-group-0c81e | Disabled · control: Disabled | both | dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| radio-group-f0321 | Description · root: #1 | mobile | both | height | 163.75px | 156.75px | **Fix** [#1500] | [3](#reason-3) |
| resizable-fe3c4 | main demo · handle<br>main demo, focused · handle<br>Lead preview · handle: #1<br>Handle · handle: #1 | both | both | border-width | 0px | 0px \| 0px \| 0px \| 1px | **Fix** [#1513] | [4](#reason-4) |
| resizable-fec69 | main demo · handle<br>main demo, focused · handle<br>Lead preview · handle: #1<br>Handle · handle: #1 | both | both | border-style | none | none \| none \| none \| solid | **Fix** [#1513] | [4](#reason-4) |
| resizable-1e520 | every example · group, panel | desktop | both | line-height | 26.25px | 24px | **Fix** [#1513] | [4](#reason-4) |
| resizable-cb6ce | Lead preview · panel: Two | both | both | height | 59.25px | 49.75px | **Fix** [#1513] | [3](#reason-3) |
| resizable-f69e1 | Lead preview · panel: Three | both | both | height | 177.75px | 149.25px | **Fix** [#1513] | [3](#reason-3) |
| resizable-bd69f | Lead preview · handle: #2<br>Vertical · handle: #1<br>RTL · handle: #2 | both | both | height | 1px | 0px | **Fix** [#1513] | [3](#reason-3) |
| resizable-0c659 | Vertical · group: Header Content<br>Handle · group: Sidebar Content | both | both | height | 208px | 200px | **Fix** [#1513] | [3](#reason-3) |
| resizable-dc66a | Vertical · panel: Header | both | both | height | 51.25px | 49.25px | **Fix** [#1513] | [3](#reason-3) |
| resizable-8e672 | Vertical · panel: Content | both | both | height | 153.75px | 147.75px | **Fix** [#1513] | [3](#reason-3) |
| resizable-dd2d5 | Handle · panel, handle: #1 | both | both | height | 206px | 198px | **Fix** [#1513] | [3](#reason-3) |
| resizable-b7131 | RTL · group: واحد اثنان ثلاثة | both | both | height | 208px | 202px | **Fix** [#1513] | [3](#reason-3) |
| resizable-4205a | RTL · group: اثنان ثلاثة, panel: واحد, panel: اثنان ثلاثة, handle: #1 | both | both | height | 206px | 200px | **Fix** [#1513] | [3](#reason-3) |
| resizable-66f5b | RTL · panel: اثنان | both | both | height | 51.25px | 49.75px | **Fix** [#1513] | [3](#reason-3) |
| resizable-4d302 | RTL · panel: ثلاثة | both | both | height | 153.75px | 149.25px | **Fix** [#1513] | [3](#reason-3) |
| resizable-7fd19 | RTL · handle: #1 | both | both | border-width | 0px | 0px \| 1px \| 0px \| 0px | **Fix** [#1513] | [4](#reason-4) |
| resizable-cae24 | RTL · handle: #1 | both | both | border-style | none | none \| solid \| none \| none | **Fix** [#1513] | [4](#reason-4) |
| resizable-c68a2 | every example · group, panel | mobile | both | line-height | 33.075px | 24px | **Fix** [#1513] | [4](#reason-4) |
| select-f1815 | main demo · trigger<br>every example · trigger | both | both | height | 32px | 36px | **Fix** [#1494] | [17](#reason-17) |
| select-dfa97 | main demo · trigger<br>every example except RTL · trigger | both | both | padding | 8px 8px 8px 10px | 4px 30px 4px 10px | **Fix** [#1494] | [31](#reason-31) |
| select-81fda | main demo · trigger<br>every example except Invalid · trigger | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1494] | [18](#reason-18) |
| select-317da | main demo, open · popup | both | both | height | 200px | 230px | **Fix** [#1494] | [16](#reason-16) |
| select-5a215 | main demo, open · label | both | both | height | 24px | 28px | **Fix** [#1494] | [17](#reason-17) |
| select-1ac83 | main demo, open · label | both | both | padding | 4px 6px | 6px 8px | **Fix** [#1494] | [17](#reason-17) |
| select-447bc | main demo, open · item<br>main demo, highlighted · highlighted item | both | both | height | 28px | 32px | **Fix** [#1494] | [17](#reason-17) |
| select-911f8 | main demo, open · item<br>main demo, highlighted · highlighted item | both | both | padding | 4px 32px 4px 6px | 6px 32px 6px 8px | **Fix** [#1494] | [17](#reason-17) |
| select-f8cfa | main demo, open · item<br>main demo, highlighted · highlighted item | both | both | gap | 6px | 8px | **Fix** [#1494] | [17](#reason-17) |
| select-a8efc | every example except Align Item With Trigger · control<br>Align Item With Trigger · control: Banana | both | both | target height | 32px | 36px | **Fix** [#1494] | [17](#reason-17) |
| select-0c4b0 | every example except Align Item With Trigger, Disabled, Invalid · control | desktop | light | pressed | no change | border-color rgb(161, 161, 161) | **Fix** [#1494] | [8](#reason-8) |
| select-c8a1e | Align Item With Trigger · control: Align Item | both | both | target width | 55px | 32px | **Fix** [#1494] | [7](#reason-7) |
| select-fcaae | Align Item With Trigger · control: Align Item | both | both | target height | 33.39px | 18.39px | **Fix** [#1494] | [7](#reason-7) |
| select-8b6fb | Align Item With Trigger · control: Align Item | both | both | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | **Fix** [#1494] | [7](#reason-7) |
| select-1f9f9 | Align Item With Trigger · control: Align Item | desktop | light | Enter | now checked; focus on itself | nothing; focus on itself | **Fix** [#1500] | [34](#reason-34) |
| select-ce17e | RTL · trigger: اختر فاكهة | both | both | padding | 8px 10px 8px 8px | 4px 10px 4px 30px | **Fix** [#1494] | [31](#reason-31) |
| select-8920a | every example except Align Item With Trigger, Disabled, Invalid · control | desktop | dark | pressed | background-color rgba(255, 255, 255, 0.04) | background-color rgba(255, 255, 255, 0.04); border-color rgb(115, 115, 115) | **Fix** [#1494] | [8](#reason-8) |
| select-9eb62 | Disabled · control: Select a fruit | desktop | dark | hover | background-color rgba(255, 255, 255, 0.07) | no change | **Fix** [#1494] | [8](#reason-8) |
| select-9f2cf | Align Item With Trigger · control: Banana | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| separator-89ec3 | Vertical · root<br>Menu · root: #1 | both | both | border-width | 0px | 0px \| 0px \| 0px \| 1px | **Fix** [#1479] | [4](#reason-4) |
| separator-109b8 | Vertical · root<br>Menu · root: #1 | both | both | border-style | none | none \| none \| none \| solid | **Fix** [#1479] | [4](#reason-4) |
| separator-2bf1a | Menu · root: #2 | desktop | both | border-width | 0px | 0px \| 0px \| 0px \| 1px | **Fix** [#1479] | [4](#reason-4) |
| separator-eaf11 | Menu · root: #2 | desktop | both | border-style | none | none \| none \| none \| solid | **Fix** [#1479] | [4](#reason-4) |
| sheet-7a9c8 | main demo, open · header | desktop | both | height | 98px | 102px | **Fix** [#1506] | [17](#reason-17) |
| sheet-1d811 | main demo, open · header | both | both | gap | 2px | 6px | **Fix** [#1506] | [17](#reason-17) |
| sheet-b27f8 | main demo, open · input | both | both | height | 32px | 36px | **Fix** [#1506] | [17](#reason-17) |
| sheet-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| sidebar-b171a | main demo · group<br>Lead preview · group: #1 | desktop | both | height | 272px | 284px | **Fix** [#1507] | [47](#reason-47) |
| sidebar-4fed5 | main demo · group label<br>Lead preview · group label | desktop | both | gap | 0px | 8px | **Fix** [#1507] | [48](#reason-48) |
| sidebar-abfda | Lead preview · team switcher: shadcn m@example.com, footer: shadcn m@example.com | desktop | both | font-weight | 500 | 400 | **Fix** [#1507] | [4](#reason-4) |
| sidebar-dc557 | Lead preview · team switcher: shadcn m@example.com, footer: shadcn m@example.com | desktop | both | line-height | 17.5px | 20px | **Fix** [#1507] | [4](#reason-4) |
| sidebar-9a940 | Lead preview · team switcher: shadcn m@example.com, footer: shadcn m@example.com | desktop | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | **Fix** [#1507] | [4](#reason-4) |
| sidebar-28d12 | Lead preview · group: #2 | desktop | both | height | 176px | 188px | **Fix** [#1507] | [3](#reason-3) |
| sidebar-6010b | Lead preview · menu button: Design Engineering, menu button: Sales & Marketing, menu button: Travel | desktop | both | padding | 8px 32px 8px 8px | 6px 32px 6px 8px | **Fix** [#1507] | [4](#reason-4) |
| sidebar-d318f | Lead preview · control: Acme Inc Enterprise, control: Playground, control: Models, control: Documentation, control: Settings (2), control: More, control: More (2), control: More (3), control: More (4), control: shadcn m@example.com, control: Toggle Sidebar (2) | desktop | both | cursor | default | pointer | **Fix** [#1507] | [1](#reason-1) |
| sidebar-ebb99 | Lead preview · team switcher: shadcn m@example.com, footer: shadcn m@example.com | desktop | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | **Fix** [#1507] | [4](#reason-4) |
| sidebar-62dc7 | Lead preview · control: Toggle Sidebar (2) | desktop | dark | hover | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) | background-color rgba(38, 38, 38, 0.5) | **Fix** [#1507] | [8](#reason-8) |
| sidebar-576c0 | Lead preview · control: Toggle Sidebar | mobile | both | cursor | default | pointer | **Fix** [#1507] | [1](#reason-1) |
| skeleton-d3e4d | Card · root: #3 | desktop | both | height | 162px | 160.88px | **Fix** [#1479] | [3](#reason-3) |
| skeleton-04c80 | Card · root: #3 | mobile | both | height | 128.25px | 154.13px | **Fix** [#1479] | [3](#reason-3) |
| slider-65732 | every example · thumb | both | both | presence | shown | missing | **Fix** [#1501] | [10](#reason-10) |
| slider-cf47c | every example except Multiple Thumbs, Disabled · control<br>Multiple Thumbs · control: unnamed (2), control: unnamed (3) | both | both | target width | 27px | 12px | **Fix** [#1501] | [7](#reason-7) |
| slider-d250d | every example except Disabled · control | both | both | target height | 27px | 12px | **Fix** [#1501] | [7](#reason-7) |
| slider-8842e | every example except Multiple Thumbs, Disabled · control<br>Multiple Thumbs · control: unnamed (2), control: unnamed (3) | both | both | target beyond box | 8px 7px 7px 8px | 0px 0px 0px 0px | **Fix** [#1501] | [7](#reason-7) |
| slider-2af08 | Multiple Thumbs · control: unnamed | desktop | both | target width | 27px | 12px | **Fix** [#1501] | [7](#reason-7) |
| slider-1fb97 | Multiple Thumbs · control: unnamed | desktop | both | target beyond box | 8px 7px 7px 8px | 0px 0px 0px 0px | **Fix** [#1501] | [7](#reason-7) |
| slider-53141 | Disabled · control: unnamed | both | both | cursor | default | not-allowed | **Fix** [#1501] | [1](#reason-1) |
| slider-6ddf5 | Multiple Thumbs · control: unnamed | mobile | both | target width | 25px | 12px | **Fix** [#1501] | [7](#reason-7) |
| slider-bff32 | Multiple Thumbs · control: unnamed | mobile | both | target beyond box | 8px 5px 7px 8px | 0px 0px 0px 0px | **Fix** [#1501] | [7](#reason-7) |
| spinner-7c809 | Input Group · control: Send<br>Empty · control: Cancel | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| spinner-0eda9 | Input Group · control: Send a message... (2) | mobile | both | target width | 258px | 306px | **Fix** [#1482] | [5](#reason-5) |
| switch-0de87 | every example except Choice Card, Disabled, Size · control<br>Size · control: Default | both | both | target width | 55px | 32px | **Fix** [#1500] | [7](#reason-7) |
| switch-6292e | every example except Choice Card, Size · control<br>Size · control: Default | both | both | target height | 33.39px | 18.39px | **Fix** [#1500] | [7](#reason-7) |
| switch-6023e | every example except Choice Card, Disabled · control | both | both | target beyond box | 8px 11px 7px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| switch-39679 | every example except Choice Card, Disabled · control<br>Choice Card · control: Share across devicesFocus is sha | desktop | light | Enter | now unchecked; focus on itself | nothing; focus on itself | **Fix** [#1500] | [34](#reason-34) |
| switch-1677d | Choice Card · label: #1 | desktop | both | height | 86px | 91.25px | **Fix** [#1500] | [3](#reason-3) |
| switch-0fb7e | Choice Card · label | both | both | line-height | 20px | 19.25px | **Fix** [#1500] | [4](#reason-4) |
| switch-e56fc | Choice Card · label: #2 | desktop | both | height | 86px | 70.25px | **Fix** [#1500] | [3](#reason-3) |
| switch-60988 | Choice Card · control: Enable notificationsReceive noti | desktop | light | Enter | now checked; focus on itself | nothing; focus on itself | **Fix** [#1500] | [34](#reason-34) |
| switch-2c555 | Disabled · control: Disabled | both | both | target width | 52px | 32px | **Fix** [#1500] | [7](#reason-7) |
| switch-dffdc | Disabled · control: Disabled | both | both | target beyond box | 8px 8px 7px 12px | 0px 0px 0px 0px | **Fix** [#1500] | [7](#reason-7) |
| switch-f7d2a | Disabled · control: Disabled | both | light | focus ring | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| switch-d81e8 | Disabled · control: Disabled | desktop | both | Space | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| switch-b9151 | Disabled · control: Disabled | desktop | light | Enter | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| switch-9231f | Disabled · control: Disabled | desktop | light | ArrowDown | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| switch-cda86 | Disabled · control: Disabled | desktop | light | ArrowRight | nothing; focus on itself | not there | **Fix** [#1500] | [2](#reason-2) |
| switch-c7001 | Disabled · control: Disabled | desktop | both | keys | not there | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| switch-7d07a | Size · control: Small | both | both | target width | 47px | 24px | **Fix** [#1500] | [7](#reason-7) |
| switch-56c98 | Size · control: Small | both | both | target height | 29px | 14px | **Fix** [#1500] | [7](#reason-7) |
| switch-0c81e | Disabled · control: Disabled | both | dark | focus ring | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | **Fix** [#1500] | [2](#reason-2) |
| switch-f3998 | Choice Card · label | mobile | both | height | 107px | 91.25px | **Fix** [#1482] | [5](#reason-5) |
| table-023aa | Actions · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| tabs-afab7 | main demo · root<br>Lead preview · root: #1 | desktop | both | height | 174px | 176px | **Fix** [#1488] | [49](#reason-49) |
| tabs-4219e | main demo · selected, tab<br>every example except Vertical · selected, tab | both | both | height | 25px | 26px | **Fix** [#1488] | [49](#reason-49) |
| tabs-c9330 | main demo · panel<br>Lead preview · panel: #1 | desktop | both | height | 134px | 136px | **Fix** [#1488] | [49](#reason-49) |
| tabs-3cfe2 | every example except Disabled · control<br>Disabled · control: Home | both | both | cursor | default | pointer | **Fix** [#1488] | [1](#reason-1) |
| tabs-b628e | Vertical · control | both | both | target beyond box | 0px 3px 0px 0px | 0px 0px 0px 0px | **Fix** [#1488] | [7](#reason-7) |
| tabs-32812 | Vertical · control: Account | desktop | light | ArrowRight | nothing; focus on Password | nothing; focus on itself | **Fix** [#1488] | [23](#reason-23) |
| tabs-2f5a0 | Vertical · control: Password | desktop | light | ArrowRight | nothing; focus on Notifications | nothing; focus on itself | **Fix** [#1488] | [23](#reason-23) |
| tabs-66412 | Disabled · control: Home | desktop | light | ArrowRight | nothing; focus on Disabled | nothing; focus on itself | **Fix** [#1488] | [23](#reason-23) |
| tabs-f7d2a | Disabled · control: Disabled | both | light | focus ring | outline 1px solid rgb(161, 161, 161) offset 0px; shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px; border rgb(161, 161, 161) | takes no focus | **Fix** [#1488] | [2](#reason-2) |
| tabs-24619 | RTL · control | both | both | target beyond box | 3px 0px 4px 0px | 0px 0px 0px 0px | **Fix** [#1488] | [7](#reason-7) |
| tabs-0c81e | Disabled · control: Disabled | both | dark | focus ring | outline 1px solid rgb(115, 115, 115) offset 0px; shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px; border rgb(115, 115, 115) | takes no focus | **Fix** [#1488] | [2](#reason-2) |
| tabs-2f4af | main demo · root<br>Lead preview · root: #1 | mobile | both | height | 214px | 216px | **Fix** [#1488] | [49](#reason-49) |
| tabs-bd9d9 | main demo · panel<br>Lead preview · panel: #1 | mobile | both | height | 174px | 176px | **Fix** [#1488] | [49](#reason-49) |
| textarea-851dd | main demo · textarea<br>every example except Invalid · textarea | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1493] | [18](#reason-18) |
| textarea-f3f6d | Button · control: Send message | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| textarea-d974c | every example · control | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| toast-a1903 | every example · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| toggle-990e3 | main demo · toggle<br>Lead preview · toggle: Bookmark<br>Size · toggle: Small<br>RTL · toggle: إشارة مرجعية | both | both | height | 28px | 32px | **Fix** [#1498] | [17](#reason-17) |
| toggle-0261f | main demo · toggle<br>every example · toggle | both | both | padding | 0px 10px | 1px 10px | **Fix** [#1498] | [17](#reason-17) |
| toggle-a540b | main demo · toggle<br>Lead preview · toggle: Bookmark<br>Outline · toggle<br>Size · toggle<br>Disabled · toggle: Disabled (2)<br>RTL · toggle: إشارة مرجعية | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1498] | [18](#reason-18) |
| toggle-72d55 | main demo · icon<br>Lead preview · icon: #1<br>RTL · icon: #1 | both | both | height | 14px | 16px | **Fix** [#1498] | [17](#reason-17) |
| toggle-1df26 | main demo, focused · toggle | both | light | border-color | rgb(161, 161, 161) | rgb(229, 229, 229) | **Fix** [#1498] | [4](#reason-4) |
| toggle-2c0b1 | Lead preview · toggle: Bookmark<br>Size · toggle: Small<br>RTL · toggle: إشارة مرجعية | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1498] | [4](#reason-4) |
| toggle-6b0c0 | Lead preview · control: Toggle bookmark<br>Size · control: Toggle small | both | both | target height | 28px | 32px | **Fix** [#1498] | [17](#reason-17) |
| toggle-62533 | Outline · toggle<br>With Text · toggle: Italic<br>Size · toggle: Default<br>Disabled · toggle | both | both | height | 32px | 36px | **Fix** [#1498] | [3](#reason-3) |
| toggle-a60b2 | Outline · control<br>With Text · control: Toggle italic<br>Size · control: Toggle default | both | both | target height | 32px | 36px | **Fix** [#1498] | [3](#reason-3) |
| toggle-d6fa2 | Size · toggle: Large | both | both | height | 36px | 40px | **Fix** [#1498] | [3](#reason-3) |
| toggle-4560a | Size · control: Toggle large | both | both | target height | 36px | 40px | **Fix** [#1498] | [3](#reason-3) |
| toggle-41590 | main demo, focused · toggle | both | dark | border-color | rgb(115, 115, 115) | rgba(255, 255, 255, 0.15) | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-09359 | main demo · group, item<br>Lead preview · group: #1<br>Outline · group: All Missed<br>Size · group: Top Bottom Left Right (2), item: Top (2), item: Bottom (2), item: Left (2), item: Right (2)<br>Disabled · group: #1<br>RTL · group: قائمة شبكة بطاقات<br>every example except Size, Spacing, Custom · item | both | both | height | 32px | 36px | **Fix** [#1498] | [17](#reason-17) |
| toggle-group-9cdcc | main demo · item<br>every example · item | both | both | padding | 0px 10px | 1px 10px | **Fix** [#1498] | [17](#reason-17) |
| toggle-group-73406 | main demo · item<br>Lead preview · item<br>Outline · item: Missed<br>Size · item: Bottom, item: Left, item: Right, item: Bottom (2), item: Left (2), item: Right (2)<br>Spacing · item: Bottom, item: Left, item: Right<br>Custom · item: Aa Light, item: Aa Medium, item: Aa Bold<br>RTL · item: شبكة, item: بطاقات | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1498] | [18](#reason-18) |
| toggle-group-5df5b | main demo, focused · item | both | light | border-color | rgb(161, 161, 161) | rgb(229, 229, 229) | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-8cc1f | every example except Size, Spacing, Custom · control<br>Size · control: Toggle top (2), control: Toggle bottom (2), control: Toggle left (2), control: Toggle right (2) | both | both | target height | 32px | 36px | **Fix** [#1498] | [17](#reason-17) |
| toggle-group-67378 | Outline · item: All<br>Size · item: Top, item: Top (2)<br>Spacing · item: Top<br>Custom · item: Aa Normal<br>RTL · item: قائمة | both | light | box-shadow | none | rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1498] | [18](#reason-18) |
| toggle-group-c46fe | Size · group: Top Bottom Left Right, item: Top, item: Bottom, item: Left, item: Right<br>Spacing · group: Top Bottom Left Right, item | both | both | height | 28px | 32px | **Fix** [#1498] | [3](#reason-3) |
| toggle-group-d65ad | Size · group: Top Bottom Left Right<br>Spacing · group: Top Bottom Left Right | both | both | border-radius | 8px | 10px | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-ba045 | Size · group: Top Bottom Left Right, item: Top, item: Bottom, item: Left, item: Right<br>Spacing · group: Top Bottom Left Right, item | both | both | line-height | 22.4px | 18.2857px | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-3839e | Size · control: Toggle top, control: Toggle bottom, control: Toggle left, control: Toggle right<br>Spacing · control | both | both | target height | 28px | 32px | **Fix** [#1498] | [3](#reason-3) |
| toggle-group-38d1b | Vertical · group: #1 | both | both | height | 104px | 116px | **Fix** [#1498] | [3](#reason-3) |
| toggle-group-68e29 | Vertical · item: #1, item: #2 | both | light | box-shadow | none | rgb(10, 10, 10) 0px -2px 0px 0px inset | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-8f3a7 | Vertical · control: Toggle bold | desktop | light | ArrowRight | nothing; focus on Toggle italic | nothing; focus on itself | **Fix** [#1498] | [23](#reason-23) |
| toggle-group-e04a4 | Vertical · control: Toggle underline | desktop | light | ArrowRight | nothing; focus on Toggle bold | nothing; focus on itself | **Fix** [#1498] | [23](#reason-23) |
| toggle-group-128bf | Custom · example | desktop | light | focus order | 1 | 2 | **Fix** [#1498] | [23](#reason-23) |
| toggle-group-02b10 | Custom · group: #1, item | both | both | height | 64px | 40px | **Fix** [#1498] | [3](#reason-3) |
| toggle-group-054dc | Custom · item | both | both | border-radius | 14px | 10px | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-0f742 | Custom · control | both | both | target height | 64px | 48px | **Fix** [#1498] | [7](#reason-7) |
| toggle-group-a9ddb | Custom · control: Light | desktop | light | edge click | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-edafa | Custom · control: Light | desktop | light | Space | now pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-22718 | Custom · control: Light | desktop | light | Enter | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-c0176 | Custom · control: Normal | desktop | both | click | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-fcfbb | Custom · control: Normal | desktop | light | edge click | now pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-481ab | Custom · control: Normal | desktop | light | Space | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-6cdf1 | Custom · control: Normal | desktop | light | Enter | now pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-8e948 | main demo, focused · item | both | dark | border-color | rgb(115, 115, 115) | rgba(255, 255, 255, 0.15) | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-e2a85 | Outline · item: All<br>Size · item: Top, item: Top (2)<br>Spacing · item: Top<br>Custom · item: Aa Normal<br>RTL · item: قائمة | both | dark | box-shadow | none | rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1498] | [18](#reason-18) |
| toggle-group-25470 | Vertical · item: #1, item: #2 | both | dark | box-shadow | none | rgb(250, 250, 250) 0px -2px 0px 0px inset | **Fix** [#1498] | [4](#reason-4) |
| toggle-group-bf858 | Custom · control: Light | desktop | dark | Space | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-73b24 | Custom · control: Normal | desktop | dark | Space | now pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-4e854 | Custom · control: Light | mobile | light | edge tap | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-ea46c | Custom · control: Normal | mobile | both | tap | now not pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| toggle-group-7d3b3 | Custom · control: Normal | mobile | light | edge tap | now pressed; focus on itself | nothing; focus on itself | **Fix** [#1498] | [24](#reason-24) |
| tooltip-9f015 | every example except Disabled Button · control | both | both | cursor | default | pointer | **Fix** [#1490] | [6](#reason-6) |
| tooltip-7e969 | Disabled Button · example | desktop | light | focus order | none | 1 | **Fix** [#1489] | [23](#reason-23) |
| trace-78a1d | Lead preview · icon: #6, icon: #7, icon: #8, icon: #9, icon: #10<br>Collapsible · icon: #2<br>Open State · icon: #3, icon: #4<br>Sources · icon: #8<br>Chain of Thought · icon: #5, icon: #6, icon: #7<br>Commit · icon: #6<br>Whole Turn · icon: #7, icon: #8, icon: #9, icon: #10 | both | both | presence | shown | missing | **Fix** [#1515] | [10](#reason-10) |
| trace-7d16b | Lead preview · control: Replay | both | both | target width | 73px | 63px | **Fix** [#1515] | [7](#reason-7) |
| trace-39b3a | Lead preview · control: Replay<br>Open State · control: Show the pnpm output<br>Reasoning · control: Send message<br>Tool · control: Send message | both | both | cursor | default | pointer | **Fix** [#1515] | [1](#reason-1) |
| trace-fd198 | Lead preview · control: Ran git diff --stat HEAD~1 -- pa, control: Failed to run pnpm install --fro<br>Commit · control: Committed a1b2c3: Fix the login | mobile | both | target width | 260px | 308px | **Fix** [#1482] | [5](#reason-5) |
| trace-08769 | Sources · control: Settings: minimumReleaseAge \| pn | mobile | both | target width | 232px | 280px | **Fix** [#1482] | [5](#reason-5) |
| trace-2c9cb | Chain of Thought · control: Searched for the checkout build | mobile | both | target width | 232px | 279px | **Fix** [#1482] | [5](#reason-5) |
| trace-99c79 | Commit · root: #1 | mobile | both | height | 80px | 100px | **Fix** [#1482] | [5](#reason-5) |
| typography-9f3c6 | demo · p: #2, p: #3, p: #7, p: #9<br>lead · p: #1 | desktop | both | height | 28px | 56px | **Fix** [#1510] | [3](#reason-3) |
| typography-101d0 | demo · p: #4, p: #5, p: #6, p: #8 | desktop | both | height | 56px | 84px | **Fix** [#1510] | [3](#reason-3) |
| typography-57f3e | p · p: #1 | desktop | both | height | 28px | 112px | **Fix** [#1510] | [3](#reason-3) |
| typography-da06d | p · p: #1 | both | both | font-size | 16px | 20px | **Fix** [#1510] | [4](#reason-4) |
| typography-2a1ba | p · p: #1 | both | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | **Fix** [#1510] | [4](#reason-4) |
| typography-d2372 | muted · p: #1 | desktop | both | height | 20px | 56px | **Fix** [#1510] | [3](#reason-3) |
| typography-1422c | muted · p: #1 | both | both | font-size | 14px | 20px | **Fix** [#1510] | [4](#reason-4) |
| typography-d8446 | muted · p: #1 | both | both | line-height | 20px | 28px | **Fix** [#1510] | [4](#reason-4) |
| typography-6f61e | p · p: #1 | both | dark | color | rgb(255, 255, 255) | rgb(161, 161, 161) | **Fix** [#1510] | [4](#reason-4) |
| typography-61854 | demo · p: #3 | mobile | both | height | 56px | 84px | **Fix** [#1510] | [3](#reason-3) |
| typography-e5220 | demo · p: #4, p: #6, p: #8 | mobile | both | height | 112px | 140px | **Fix** [#1510] | [3](#reason-3) |
| typography-89f75 | demo · p: #5 | mobile | both | height | 140px | 168px | **Fix** [#1510] | [3](#reason-3) |
| typography-97649 | demo · p: #7, p: #9 | mobile | both | height | 84px | 112px | **Fix** [#1510] | [3](#reason-3) |
| typography-f1fd7 | demo · item: #3<br>list · item: #3 | mobile | both | height | 24px | 48px | **Fix** [#1482] | [5](#reason-5) |
| typography-55266 | h2 · h2: #1 | mobile | both | height | 45px | 81px | **Fix** [#1482] | [5](#reason-5) |
| typography-d17a8 | p · p: #1 | mobile | both | height | 84px | 196px | **Fix** [#1510] | [3](#reason-3) |
| typography-1131c | muted · p: #1 | mobile | both | height | 20px | 84px | **Fix** [#1510] | [3](#reason-3) |
| docs-pages-0fe11 | every page · page / view code label | both | light | color | rgb(0, 0, 0) | rgb(10, 10, 10) | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-9bdb6 | every page · page / copy page button | desktop | both | padding | 0px 10px | 2px 10px 2px 6px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-ea079 | every page · page / copy page button | desktop | both | gap | 6px | 4px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-d65e5 | every page · wide page / header link | desktop | both | gap | 6px | 4px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-c23a1 | every page · page / copy page button | desktop | both | border-radius | 8px | 8px 0px 0px 8px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-f6aea | every page · wide page / search, search open / dialog | desktop | both | border-width | 0px | 1px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-5f2fb | every page · wide page / search, search open / dialog | desktop | both | border-style | none | solid | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-d084c | every page · page / copy page button, page / page menu button, wide page / search | desktop | both | cursor | default | pointer | **Fix** [#1482] | [1](#reason-1) |
| docs-pages-1179d | every page · page / copy page button, page / page menu button | desktop | light | hover | background-color rgba(245, 245, 245, 0.8) | background-color rgb(231, 231, 231) | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-dd0c3 | every page · page / next page link | desktop | light | hover | background-color rgba(245, 245, 245, 0.8) | background-color rgb(231, 231, 231) | **Fix** [#1518] | [54](#reason-54) |
| docs-pages-77964 | every page · page / copy page button | desktop | both | pressed | no change | translate 0px 1px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-83e1e | every page · page / next page link | desktop | both | pressed | no change | translate 0px 1px | **Fix** [#1518] | [54](#reason-54) |
| docs-pages-1da66 | every page · page / theme button, wide page / header link | desktop | both | pressed | no change | translate 0px 1px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-39019 | every page · code open / copy button | desktop | both | pressed | no change | translate 0px 1px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-f2b22 | every page · page / page menu button | desktop | both | padding | 0px 10px | 4px 0px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-18d17 | every page · page / page menu button | desktop | both | gap | 6px | 0px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-68458 | every page · page / page menu button | desktop | both | border-radius | 8px | 0px 8px 8px 0px | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-ecb24 | every page · page / page menu button | desktop | light | pressed | background-color rgb(245, 245, 245) | no change | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-4792c | every page · page / next page link | both | both | padding | 0px | 4px 0px | **Fix** [#1518] | [54](#reason-54) |
| docs-pages-a4b32 | every page · page / theme button | both | both | padding | 0px | 4px 0px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-2b27e | every page · code open / copy button | both | both | padding | 0px | 4px 0px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-cfd19 | every page · page / next page link | both | both | gap | 8px | 0px | **Fix** [#1518] | [54](#reason-54) |
| docs-pages-f5979 | every page · page / theme button | both | both | gap | 8px | 0px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-a5b37 | every page · code open / copy button | both | both | gap | 8px | 0px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-6316c | every page · page / preview box, page / preview padding box | both | both | border-width | 0px | 1px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-cdbe4 | every page · page / preview box, page / preview padding box | both | both | border-style | none | solid | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-5de1f | every page · page / example title | desktop | both | height | 26.25px | 24px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-f2c1b | every page · page / example title | desktop | both | font-size | 18.75px | 16px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-dfb89 | every page · page / example title | desktop | both | line-height | 26.25px | 24px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-50dfb | every page · page / example description | desktop | both | font-size | 15px | 14px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-86afc | every page · page / example description | desktop | both | line-height | 26.25px | 20px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-0ab6f | every page · page / example description | both | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-f4a35 | accordion · page / example frame | both | both | height | 410.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-6dc13 | every page · page / example frame | both | both | gap | 0px | 12px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-09fd8 | every page except message-scroller · page / example frame | both | both | border-radius | 18px | 0px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-2a50d | every page · page / example frame | both | both | border-width | 1px | 0px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-57aab | every page · page / example frame | both | both | border-style | solid | none | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-dadf9 | every page · page / example frame | both | light | border-color | rgb(229, 229, 229) | none | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-73caf | accordion · page / preview box, page / preview padding box | both | both | height | 300px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-f0b44 | every page · page / preview box<br>chart · page / preview padding box<br>empty · page / preview padding box | desktop | both | padding | 0px | 24px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-c83fc | every page · page / preview box, page / preview padding box | both | both | gap | 0px | 16px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e6ba4 | every page · page / preview box, page / preview padding box | both | both | border-radius | 0px | 10px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-b3814 | every page · page / preview box, page / preview padding box | both | light | border-color | none | rgb(229, 229, 229) | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e6f7c | every page except alert, breadcrumb, chart, data-table, empty, field, message-scroller, questionnaire · page / preview padding box | desktop | both | padding | 40px | 24px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-354b9 | every page · page / code box | both | both | height | 108.5px | 130px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-c106e | every page · page / code box, code open / code box | both | both | border-radius | 0px 0px 18px 18px | 10px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-169a0 | every page · page / code box, code open / code box | both | both | border-width | 1px \| 0px \| 0px \| 0px | 1px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-46e84 | every page · page / code box, code open / code box | both | both | border-style | solid \| none \| none \| none | solid | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-475e9 | every page · page / code box, code open / code box | both | light | border-color | rgb(229, 229, 229) \| none \| none \| none | rgb(229, 229, 229) | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-d06ab | every page · page / code box, code open / code box, code open / copy button<br>attachment · page / preview padding box<br>message-scroller · page / preview padding box | both | light | background-color | rgb(248, 248, 248) | transparent | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-d5739 | every page · page / code box | both | both | line numbers | shown | none | **Fix** [#1482] | [59](#reason-59) |
| docs-pages-ab8e6 | every page except chart · page / code box | both | both | space above | 0px | 12px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-c88e2 | every page · page / code text | both | both | padding | 14px 0px | 16px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-14fb3 | every page · page / code text, code open / code text | both | both | line-height | 24.5px | 22.75px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-c262c | every page except button-group, calendar, chart, checkbox, code-block, collapsible, combobox, date-picker, drawer, dropdown-menu, message-scroller, navigation-menu, progress, questionnaire, scroll-area, toast, trace · page / code text, code open / code text | both | light | color | rgb(215, 58, 73) | rgb(87, 96, 106) | **Fix** [#1482] | [60](#reason-60) |
| docs-pages-191db | every page · page / view code label | both | both | height | 32px | 34px | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-19488 | every page · page / view code label | both | both | padding | 0px 12px | 6px 12px | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-03c04 | every page · page / view code label | both | both | border-radius | 10px | 8px | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-51536 | every page · page / view code label | both | both | box-shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-367fe | every page · page / view code, page / active tab, page / inactive tab, page / theme button, code open / copy button | both | both | cursor | default | pointer | **Fix** [#1482] | [1](#reason-1) |
| docs-pages-bb321 | every page · page / view code | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(23, 23, 23) | background-color rgb(245, 245, 245) | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-3dacb | every page · page / theme button, wide page / header link | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(23, 23, 23) | background-color rgb(245, 245, 245) | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-18cf6 | every page except attachment, bubble, drawer, marker, message-scroller, message, questionnaire, sidebar, toast, trace, typography · page / language picker, page / translation note button | both | both | presence | shown | missing | **Fix** [#1517] | [61](#reason-61) |
| docs-pages-64e64 | every page except tabs · page / tab list | both | both | height | 36px | 32px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-7dadb | every page except data-table, tabs · page / tab list | both | both | padding | 3px 0px | 3px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-0d266 | every page except data-table, tabs · page / tab list | both | both | gap | 24px | 4px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-0cec4 | every page except data-table, tabs · page / tab list, page / active tab, page / inactive tab | both | both | font-size | 16px | 14px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-cccbb | every page except data-table, tabs · page / tab list, page / active tab, page / inactive tab | both | both | line-height | 24px | 20px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-d1e6d | every page except data-table, tabs · page / active tab, page / inactive tab | both | both | height | 29px | 26px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-8b402 | every page except data-table, tabs · page / active tab, page / inactive tab | both | both | padding | 4px 0px 12px | 2px 6px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-7bc9b | every page except data-table, tabs · page / active tab, page / inactive tab | both | both | border-radius | 0px | 8px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-09810 | every page except data-table, tabs · page / active tab, page / inactive tab | both | both | border-width | 0px \| 0px \| 2px \| 0px | 1px | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-8308f | every page except data-table, tabs · page / active tab, page / inactive tab | both | both | border-style | none \| none \| solid \| none | solid | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-2c8fe | every page except data-table, tabs · page / active tab | both | light | border-color | none \| none \| rgb(0, 0, 0) \| none | transparent | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-47af5 | every page except data-table, tabs · page / active tab, page / inactive tab | both | both | target height | 35px | 26px | **Fix** [#1518] | [63](#reason-63) |
| docs-pages-ccd43 | every page except data-table, tabs · page / active tab | desktop | light | ArrowRight | now not selected; focus on Manual | nothing; focus on Manual | **Fix** [#1518] | [64](#reason-64) |
| docs-pages-65799 | every page except data-table, tabs · page / inactive tab | both | both | border-color | none \| none \| transparent \| none | transparent | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-800df | every page except data-table, tabs · page / inactive tab | both | light | color | rgb(115, 115, 115) | rgba(10, 10, 10, 0.6) | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-4d69d | every page except tabs · page / inactive tab | desktop | light | hover | no change | color rgb(10, 10, 10) | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-8e6fa | every page except data-table, tabs · page / inactive tab | desktop | light | ArrowRight | now not selected; focus on Command | nothing; focus on Command | **Fix** [#1518] | [64](#reason-64) |
| docs-pages-818ed | every page · page / header | both | both | padding | 0px | 0px 24px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-0521f | every page · page / header | both | both | gap | 0px | 8px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-31d0c | every page · page / header, wide page / header link | desktop | both | font-size | 14px | 12.8px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-0152b | every page · page / header | desktop | both | font-weight | 500 | 600 | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-92b27 | every page · page / header, wide page / header link | desktop | both | line-height | 20px | 18.2857px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-73b51 | every page · page / theme button | both | both | height | 32px | 28px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-49069 | every page · page / theme button, wide page / header link | desktop | both | target height | 32px | 28px | **Fix** [#1518] | [65](#reason-65) |
| docs-pages-d79b0 | every page · wide page / header link | desktop | both | height | 32px | 28px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-5423e | every page · wide page / header link | desktop | both | padding | 0px 10px | 2px 10px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-12665 | every page · wide page / search | desktop | both | padding | 8px 16px 8px 12px | 4px 10px 4px 8px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-62d8e | every page · wide page / search | desktop | both | gap | 8px | 6px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-33ea0 | every page · wide page / search | desktop | light | border-color | none | rgb(229, 229, 229) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-a4b74 | every page · wide page / search | desktop | light | background-color | rgb(245, 245, 245) | rgb(255, 255, 255) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-db21e | every page · wide page / search, search open / dialog, search open / result | desktop | both | font-weight | 500 | 400 | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-cb867 | every page except chart, code-block, data-table, sidebar, tabs · wide page / outline link | desktop | both | font-weight | 500 | 400 | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-b35a8 | every page · wide page / search | desktop | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-e387f | every page except chart, code-block, data-table, sidebar, tabs · wide page / outline link | desktop | light | color | rgb(0, 0, 0) | rgb(115, 115, 115) | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-085e4 | every page · wide page / search | desktop | light | hover | background-color rgba(245, 245, 245, 0.5); color rgb(23, 23, 23) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-88cb9 | every page · wide page / search | desktop | both | click | opens, now expanded; focus on the popup | opens; focus on the popup | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-631e0 | every page · wide page / search | desktop | both | outside click | closes, now collapsed; focus on itself | closes; focus on itself | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-d5250 | every page · wide page / search | desktop | light | edge click | opens, now expanded; focus on the popup | opens; focus on the popup | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-2b5b2 | every page · wide page / search | desktop | both | Space | opens, now expanded; focus on the popup | opens; focus on the popup | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-886ad | every page · wide page / search | desktop | both | Escape after Space | closes, now collapsed; focus on itself | closes; focus on itself | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-e811f | every page · wide page / search | desktop | light | Enter | opens, now expanded; focus on the popup | opens; focus on the popup | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-c1001 | every page · wide page / search | desktop | light | Escape after Enter | closes, now collapsed; focus on itself | closes; focus on itself | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-b73b3 | every page · wide page / search | desktop | both | Ctrl+K | opens, now expanded; focus on the popup | opens; focus on the popup | **Fix** [#1518] | [67](#reason-67) |
| docs-pages-e3d05 | every page · wide page / sidebar group label | desktop | both | gap | 0px | 8px | **Fix** [#1518] | [68](#reason-68) |
| docs-pages-df7c8 | every page · wide page / sidebar list, wide page / sidebar current link, wide page / sidebar link | desktop | both | line-height | 18.2857px | 16px | **Fix** [#1518] | [68](#reason-68) |
| docs-pages-8fa38 | every page · wide page / sidebar current link, wide page / sidebar link | desktop | both | padding | 8px | 4px 8px | **Fix** [#1518] | [68](#reason-68) |
| docs-pages-cc38f | every page · wide page / outline link | desktop | both | height | 18.28px | 22.28px | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-97366 | every page · wide page / outline link | desktop | both | padding | 0px | 2px 0px | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-62903 | every page · wide page / outline link | desktop | both | target width | 192px | 65px | **Fix** [#1518] | [69](#reason-69) |
| docs-pages-c5b98 | every page except chart, code-block, data-table, sidebar, tabs · wide page / outline link | desktop | light | hover | no change | color rgb(10, 10, 10); text-decoration underline | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-697be | every page except chart · code open / code box | both | both | space above | 0px | 54px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-18826 | every page · code open / code text | both | both | padding | 14px 0px | 8px 16px 16px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-bfcbc | every page · code open / copy button | both | both | height | 28px | 24px | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-3e0a1 | every page · code open / copy button | both | both | target height | 28px | 22px | **Fix** [#1482] | [70](#reason-70) |
| docs-pages-3d52c | every page · code open / copy button | desktop | light | hover | background-color rgb(245, 245, 245); color rgb(23, 23, 23) | background-color rgb(245, 245, 245); color rgb(10, 10, 10) | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-0fddc | every page · search open / dialog | desktop | both | height | 408px | 371px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-8d426 | every page · search open / dialog | desktop | both | padding | 8px 8px 44px | 0px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-1b1f8 | every page · search open / dialog | desktop | both | gap | 16px | 0px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-acbde | every page · search open / dialog | desktop | light | border-color | none | rgba(10, 10, 10, 0.1) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-1670d | every page · search open / dialog | desktop | light | box-shadow | rgba(229, 229, 229, 0.8) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px | none | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-3b7c5 | every page · search open / dialog | desktop | both | font-size | 12px | 14px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-cb46f | every page · search open / dialog | desktop | both | line-height | 16px | 20px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-b5d5c | every page · search open / dialog | desktop | light | color | rgb(115, 115, 115) | rgb(10, 10, 10) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-9ed50 | every page · search open / field | desktop | both | height | 36px | 30px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-e7b5a | every page · search open / field | desktop | both | padding | 0px | 0px 8px 0px 6px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-a86fe | every page · search open / field | desktop | both | border-radius | 8px | 0px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-8021c | every page · search open / result | desktop | both | height | 36px | 32px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-060bf | every page · search open / result | desktop | both | padding | 6px 12px | 6px 8px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-cc915 | every page · search open / result | desktop | both | border-radius | 8px | 10px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-73b03 | every page · search open / result | desktop | both | border-width | 1px | 0px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-f7b01 | every page · search open / result | desktop | both | border-style | solid | none | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-31603 | every page · search open / result | desktop | light | border-color | rgb(229, 229, 229) | none | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-daade | every page · search open / result | desktop | light | background-color | rgba(229, 229, 229, 0.5) | rgb(245, 245, 245) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-0a09e | every page · search open / result | desktop | light | outline | none | 2px solid rgb(161, 161, 161) offset -2px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-32246 | every page · search open / result | desktop | light | color | rgb(23, 23, 23) | rgb(10, 10, 10) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-221f3 | alert-dialog · page / example frame | both | both | height | 334.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-7dfe2 | alert-dialog · page / preview box, page / preview padding box | both | both | height | 224px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-87b3c | alert · page / example frame | desktop | both | height | 398.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-832e3 | every page except accordion, alert-dialog, alert, attachment, bubble, calendar, card, carousel, chart, checkbox, code-block, command, data-table, empty, field, hover-card, input-group, marker, message-scroller, message, navigation-menu, questionnaire, resizable, scroll-area, table, tabs, trace · page / example frame | both | both | height | 398.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-0afd0 | attachment · page / example frame | desktop | both | height | 598px | 621px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-13315 | attachment · page / preview box, page / preview padding box | desktop | both | height | 487.5px | 471px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-d1446 | breadcrumb · page / preview padding box | desktop | both | padding | 8px | 24px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-809ff | bubble · page / example frame | desktop | both | height | 659.75px | 649.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-fe422 | bubble · page / preview box, page / preview padding box | desktop | both | height | 549.25px | 499.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-3bbcd | button-group · page / code text, code open / code text<br>calendar · page / code text, code open / code text<br>chart · page / code text, code open / code text<br>checkbox · page / code text, code open / code text<br>code-block · page / code text, code open / code text<br>collapsible · page / code text, code open / code text<br>combobox · page / code text, code open / code text<br>date-picker · page / code text, code open / code text<br>drawer · page / code text, code open / code text<br>dropdown-menu · page / code text, code open / code text<br>message-scroller · page / code text, code open / code text<br>navigation-menu · page / code text, code open / code text<br>progress · page / code text, code open / code text<br>questionnaire · page / code text, code open / code text<br>toast · page / code text, code open / code text<br>trace · page / code text, code open / code text | both | light | color | rgb(3, 47, 98) | rgb(87, 96, 106) | **Fix** [#1482] | [60](#reason-60) |
| docs-pages-2301d | calendar · page / example frame | desktop | both | height | 494.5px | 460.28px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-db2c4 | calendar · page / preview box, page / preview padding box | desktop | both | height | 384px | 310.28px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-a88ec | card · page / example frame | desktop | both | height | 590.5px | 567px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-23956 | card · page / preview box, page / preview padding box | desktop | both | height | 480px | 417px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-a722b | carousel · page / example frame | desktop | both | height | 622.5px | 552px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-977a7 | carousel · page / preview box, page / preview padding box | desktop | both | height | 512px | 402px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-a4b89 | chart · page / example frame | desktop | both | height | 439px | 631px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-36aae | chart · page / preview box, page / preview padding box | desktop | both | height | 437px | 481px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-79a1a | chart · page / code box | desktop | both | space above | 3115px | 12px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-fb512 | chart · wide page / outline link<br>code-block · wide page / outline link<br>data-table · wide page / outline link<br>sidebar · wide page / outline link<br>tabs · wide page / outline link | desktop | light | hover | color rgb(0, 0, 0) | color rgb(10, 10, 10); text-decoration underline | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-7d02b | chart · code open / code box | desktop | both | space above | 4118px | 54px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-7227f | checkbox · page / example frame | desktop | both | height | 430.5px | 454.75px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-3bd9c | checkbox · page / preview box, page / preview padding box | desktop | both | height | 320px | 304.75px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-ec0db | code-block · page / example frame | desktop | both | height | 546.25px | 580.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-a6660 | code-block · page / preview box, page / preview padding box | desktop | both | height | 435.75px | 430.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-df185 | command · page / example frame | desktop | both | height | 502.5px | 511px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-cf836 | command · page / preview box, page / preview padding box | desktop | both | height | 392px | 361px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-1fe9b | data-table · page / example frame | desktop | both | height | 452.7px | 606.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-cd6de | data-table · page / preview box, page / preview padding box | desktop | both | height | 450.7px | 456.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-27967 | data-table · page / preview padding box | desktop | both | padding | 40px 32px | 24px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-943a3 | empty · page / example frame | desktop | both | height | 494.5px | 461.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-648a5 | empty · page / preview box, page / preview padding box | desktop | both | height | 384px | 311.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-1811f | field · page / example frame | desktop | both | height | 960.5px | 907.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-b28c5 | field · page / preview box, page / preview padding box | desktop | both | height | 850px | 757.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-31715 | hover-card · page / example frame<br>resizable · page / example frame | both | both | height | 430.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-89a14 | hover-card · page / preview box, page / preview padding box<br>resizable · page / preview box, page / preview padding box | both | both | height | 320px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e2963 | input-group · page / example frame | both | both | height | 526.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-45a02 | input-group · page / preview box, page / preview padding box | both | both | height | 416px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-fcd40 | marker · page / example frame | desktop | both | height | 462.5px | 472px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-ab372 | marker · page / preview box, page / preview padding box | desktop | both | height | 352px | 322px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-f909e | message-scroller · page / example frame | desktop | both | height | 830.5px | 888px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-27ca6 | message-scroller · page / example frame | desktop | both | border-radius | 26px | 0px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e56a1 | message-scroller · page / preview box, page / preview padding box | desktop | both | height | 720px | 738px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-3ff6d | message-scroller · page / preview padding box | desktop | both | padding | 64px 40px | 24px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-02de4 | message · page / example frame | desktop | both | height | 660.25px | 649.75px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-fe28b | message · page / preview box, page / preview padding box | desktop | both | height | 549.75px | 499.75px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e7809 | navigation-menu · page / example frame<br>tabs · page / example frame | both | both | height | 494.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-53cee | navigation-menu · page / preview box, page / preview padding box<br>tabs · page / preview box, page / preview padding box | both | both | height | 384px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-0f84e | questionnaire · page / example frame | desktop | both | height | 670.5px | 619.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-6d3e5 | questionnaire · page / preview box, page / preview padding box | desktop | both | height | 560px | 469.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-575a4 | questionnaire · page / preview padding box | desktop | both | padding | 32px | 24px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-b4477 | scroll-area · page / example frame | desktop | both | height | 494.5px | 488px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-872fd | scroll-area · page / preview box, page / preview padding box | desktop | both | height | 384px | 338px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-70655 | scroll-area · page / code text, code open / code text | both | light | color | rgb(215, 58, 73) | rgb(164, 14, 38) | **Fix** [#1482] | [60](#reason-60) |
| docs-pages-78f9e | table · page / example frame | desktop | both | height | 590.5px | 571.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-6924b | table · page / preview box, page / preview padding box | desktop | both | height | 480px | 421.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-18f88 | trace · page / example frame | desktop | both | height | 626.25px | 619.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-08ba5 | trace · page / preview box, page / preview padding box | desktop | both | height | 515.75px | 469.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-f23e2 | every page · page / copy page button, page / page menu button | desktop | dark | hover | background-color rgba(37, 37, 37, 0.8) | background-color rgb(47, 47, 47) | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-419c8 | every page · page / next page link | desktop | dark | hover | background-color rgba(37, 37, 37, 0.8) | background-color rgb(47, 47, 47) | **Fix** [#1518] | [54](#reason-54) |
| docs-pages-b1c23 | every page · page / page menu button | desktop | dark | pressed | background-color rgb(38, 38, 38) | no change | **Fix** [#1518] | [51](#reason-51) |
| docs-pages-1b716 | every page · page / example description | both | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-9da84 | every page · page / example frame | both | dark | border-color | rgba(245, 255, 255, 0.1) | none | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-cd129 | every page · page / preview box, page / preview padding box | both | dark | border-color | none | rgba(245, 255, 255, 0.1) | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-b7a01 | every page · page / code box, code open / code box | both | dark | border-color | rgba(245, 255, 255, 0.1) \| none \| none \| none | rgba(255, 255, 255, 0.15) | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-98ea1 | every page · page / code box | both | dark | background-color | rgb(22, 22, 22) | rgba(255, 255, 255, 0.02) | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-5340b | every page except button-group, calendar, chart, checkbox, code-block, collapsible, combobox, date-picker, drawer, dropdown-menu, message-scroller, navigation-menu, progress, questionnaire, scroll-area, toast, trace · page / code text, code open / code text | both | dark | color | rgb(249, 117, 131) | rgb(139, 148, 158) | **Fix** [#1482] | [60](#reason-60) |
| docs-pages-c2381 | every page · page / view code label | both | dark | border-color | rgba(255, 255, 255, 0.15) | rgba(245, 255, 255, 0.1) | **Fix** [#1482] | [50](#reason-50) |
| docs-pages-ed9c2 | every page except data-table, tabs · page / active tab | both | dark | border-color | none \| none \| rgb(229, 229, 229) \| none | transparent | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-73569 | every page except tabs · page / inactive tab | desktop | dark | hover | no change | color rgb(250, 250, 250) | **Fix** [#1518] | [62](#reason-62) |
| docs-pages-4c0d5 | every page · page / theme button, wide page / header link | desktop | dark | hover | background-color rgba(64, 64, 64, 0.5); color rgb(250, 250, 250) | background-color rgba(38, 38, 38, 0.5) | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-51a36 | every page · wide page / search | desktop | dark | border-color | none | rgba(255, 255, 255, 0.15) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-2df2f | every page · wide page / search | desktop | dark | background-color | rgb(23, 23, 23) | rgba(255, 255, 255, 0.04) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-97363 | every page · wide page / search | desktop | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-edf25 | every page except chart, code-block, data-table, sidebar, tabs · wide page / outline link | desktop | dark | color | rgb(250, 250, 250) | rgb(161, 161, 161) | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-a6c94 | every page · wide page / search | desktop | dark | hover | background-color rgba(255, 255, 255, 0.07) | background-color rgba(255, 255, 255, 0.07); color rgb(250, 250, 250) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-b0464 | every page except chart, code-block, data-table, sidebar, tabs · wide page / outline link | desktop | dark | hover | no change | color rgb(250, 250, 250); text-decoration underline | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-f841b | every page · code open / code box | both | dark | background-color | rgb(22, 22, 22) | rgba(255, 255, 255, 0.04) | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-b31a1 | every page · code open / copy button | both | dark | background-color | rgb(22, 22, 22) | transparent | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-4e547 | every page · code open / copy button | desktop | dark | hover | background-color rgba(64, 64, 64, 0.5); color rgb(250, 250, 250) | background-color rgba(38, 38, 38, 0.5); color rgb(250, 250, 250) | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-1f654 | every page · search open / dialog | desktop | dark | border-color | none | rgba(245, 245, 245, 0.1) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-23db5 | every page · search open / dialog | desktop | dark | box-shadow | rgb(38, 38, 38) 0px 0px 0px 4px, rgba(0, 0, 0, 0.25) 0px 25px 50px -12px | none | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-8cd44 | every page · search open / dialog | desktop | dark | color | rgb(161, 161, 161) | rgb(250, 250, 250) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-9018d | every page · search open / result | desktop | dark | border-color | rgba(255, 255, 255, 0.15) | none | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-64f42 | every page · search open / result | desktop | dark | background-color | rgba(255, 255, 255, 0.07) | rgb(38, 38, 38) | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-a1627 | every page · search open / result | desktop | dark | outline | none | 2px solid rgb(115, 115, 115) offset -2px | **Fix** [#1518] | [53](#reason-53) |
| docs-pages-a365e | attachment · page / preview padding box<br>message-scroller · page / preview padding box | both | dark | background-color | rgb(10, 10, 10) | transparent | **Fix** [#1482] | [55](#reason-55) |
| docs-pages-f47ff | button-group · page / code text, code open / code text<br>calendar · page / code text, code open / code text<br>chart · page / code text, code open / code text<br>checkbox · page / code text, code open / code text<br>code-block · page / code text, code open / code text<br>collapsible · page / code text, code open / code text<br>combobox · page / code text, code open / code text<br>date-picker · page / code text, code open / code text<br>drawer · page / code text, code open / code text<br>dropdown-menu · page / code text, code open / code text<br>message-scroller · page / code text, code open / code text<br>navigation-menu · page / code text, code open / code text<br>progress · page / code text, code open / code text<br>questionnaire · page / code text, code open / code text<br>toast · page / code text, code open / code text<br>trace · page / code text, code open / code text | both | dark | color | rgb(158, 203, 255) | rgb(139, 148, 158) | **Fix** [#1482] | [60](#reason-60) |
| docs-pages-191e2 | chart · wide page / outline link<br>code-block · wide page / outline link<br>data-table · wide page / outline link<br>sidebar · wide page / outline link<br>tabs · wide page / outline link | desktop | dark | hover | color rgb(250, 250, 250) | color rgb(250, 250, 250); text-decoration underline | **Fix** [#1518] | [66](#reason-66) |
| docs-pages-be7d9 | scroll-area · page / code text, code open / code text | both | dark | color | rgb(249, 117, 131) | rgb(255, 123, 114) | **Fix** [#1482] | [60](#reason-60) |
| docs-pages-44818 | every page · page / next page link | mobile | both | height | 32px | 28px | **Fix** [#1518] | [54](#reason-54) |
| docs-pages-0aa63 | every page · page / next page link | mobile | both | target width | 49px | 28px | **Fix** [#1518] | [71](#reason-71) |
| docs-pages-3560a | every page · page / theme button | mobile | both | target width | 49px | 28px | **Fix** [#1518] | [65](#reason-65) |
| docs-pages-0c6ac | every page · page / next page link | mobile | both | target height | 49px | 28px | **Fix** [#1518] | [71](#reason-71) |
| docs-pages-602a9 | every page · page / theme button | mobile | both | target height | 49px | 28px | **Fix** [#1518] | [65](#reason-65) |
| docs-pages-c8f41 | every page except message-scroller · page / example title | mobile | both | height | 33.06px | 24px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-a7e41 | every page · page / example title | mobile | both | font-size | 23.63px | 16px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-28a3a | every page · page / example title | mobile | both | line-height | 33.075px | 24px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-570b3 | every page · page / example description | mobile | both | font-size | 18.9px | 14px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-a9332 | every page · page / example description | mobile | both | line-height | 33.075px | 20px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-1a4dd | every page · page / preview box<br>chart · page / preview padding box<br>empty · page / preview padding box | mobile | both | padding | 0px | 16px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-a50c7 | every page except alert, breadcrumb, chart, data-table, empty, field, message-scroller, questionnaire · page / preview padding box | mobile | both | padding | 40px | 16px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-bd1c2 | every page · page / header | mobile | both | height | 56px | 64px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-8d6e4 | every page · phone page / menu button | mobile | both | padding | 0px | 4px 0px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-47d26 | every page · phone page / menu button | mobile | both | border-radius | 8px | 10px | **Fix** [#1518] | [52](#reason-52) |
| docs-pages-955a0 | every page · phone page / menu button | mobile | both | target width | 91px | 77px | **Fix** [#1518] | [65](#reason-65) |
| docs-pages-f46db | every page · phone page / menu button | mobile | both | target height | 49px | 32px | **Fix** [#1518] | [65](#reason-65) |
| docs-pages-f5bf6 | every page · phone page / menu button | mobile | both | cursor | default | pointer | **Fix** [#1482] | [1](#reason-1) |
| docs-pages-dd0f5 | every page · menu open / menu | mobile | both | height | 786px | 780px | **Fix** [#1518] | [72](#reason-72) |
| docs-pages-da149 | every page · menu open / menu | mobile | both | padding | 0px | 24px | **Fix** [#1518] | [72](#reason-72) |
| docs-pages-2753f | every page · menu open / menu | mobile | both | gap | 0px | 16px | **Fix** [#1518] | [72](#reason-72) |
| docs-pages-2978a | every page · menu open / menu | mobile | light | background-color | rgba(254, 255, 255, 0.9) | rgb(255, 255, 255) | **Fix** [#1518] | [72](#reason-72) |
| docs-pages-897c7 | every page · menu open / menu link | mobile | both | height | 32px | auto | **Fix** [#1518] | [72](#reason-72) |
| docs-pages-ff4e5 | every page · menu open / menu link | mobile | both | gap | 8px | 0px | **Fix** [#1518] | [72](#reason-72) |
| docs-pages-c2f73 | every page · menu open / menu link | mobile | both | target width | 342px | 68px | **Fix** [#1518] | [73](#reason-73) |
| docs-pages-09380 | every page · menu open / menu link | mobile | both | target height | 32px | 29px | **Fix** [#1518] | [73](#reason-73) |
| docs-pages-2a9b0 | every page · menu open / menu link | mobile | both | target gap | 11px | 14px | **Fix** [#1518] | [73](#reason-73) |
| docs-pages-ff906 | alert · page / example frame | mobile | both | height | 374.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-4b881 | alert · page / preview box, page / preview padding box | mobile | both | height | 264px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-3626d | alert · page / preview padding box<br>field · page / preview padding box | mobile | both | padding | 24px | 16px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-59d38 | attachment · page / example frame | mobile | both | height | 598px | 605px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-49a04 | attachment · page / preview box, page / preview padding box | mobile | both | height | 487.5px | 455px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-ea467 | breadcrumb · page / preview padding box | mobile | both | padding | 8px | 16px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-e9aef | bubble · page / example frame | mobile | both | height | 750.75px | 701.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-7056b | bubble · page / preview box, page / preview padding box | mobile | both | height | 640.25px | 551.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-4bbd8 | calendar · page / example frame | mobile | both | height | 494.5px | 444.28px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e8795 | calendar · page / preview box, page / preview padding box | mobile | both | height | 384px | 294.28px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-51ce9 | card · page / example frame | mobile | both | height | 590.5px | 551px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-7e4b7 | card · page / preview box, page / preview padding box | mobile | both | height | 480px | 401px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-e0d20 | carousel · page / example frame | mobile | both | height | 430.5px | 438px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-9c672 | carousel · page / preview box, page / preview padding box | mobile | both | height | 320px | 288px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-0a423 | chart · page / example frame | mobile | both | height | 442.91px | 638px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-81dce | chart · page / preview box, page / preview padding box | mobile | both | height | 440.91px | 488px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-dbd82 | chart · page / code box | mobile | both | space above | 4341px | 12px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-47fb6 | chart · code open / code box | mobile | both | space above | 5497px | 54px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-60efd | checkbox · page / example frame | mobile | both | height | 430.5px | 459.75px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-8d344 | checkbox · page / preview box, page / preview padding box | mobile | both | height | 320px | 309.75px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-b5a13 | code-block · page / example frame | mobile | both | height | 546.25px | 564.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-ef76c | code-block · page / preview box, page / preview padding box | mobile | both | height | 435.75px | 414.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-4da59 | command · page / example frame | mobile | both | height | 502.5px | 495px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-1e6a8 | command · page / preview box, page / preview padding box | mobile | both | height | 392px | 345px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-1ef28 | data-table · page / example frame | mobile | both | height | 457.7px | 628.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-fd23b | data-table · page / preview box, page / preview padding box | mobile | both | height | 455.7px | 478.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-caf44 | data-table · page / preview padding box | mobile | both | padding | 40px 16px | 16px | **Fix** [#1482] | [58](#reason-58) |
| docs-pages-4e170 | empty · page / example frame | mobile | both | height | 494.5px | 468.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-b97c5 | empty · page / preview box, page / preview padding box | mobile | both | height | 384px | 318.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-4102c | field · page / example frame | mobile | both | height | 910.5px | 912.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-f3b28 | field · page / preview box, page / preview padding box | mobile | both | height | 800px | 762.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-97fb5 | marker · page / example frame | mobile | both | height | 462.5px | 456px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-840d6 | marker · page / preview box, page / preview padding box | mobile | both | height | 352px | 306px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-aff54 | message-scroller · page / example title | mobile | both | height | 66.13px | 24px | **Fix** [#1518] | [57](#reason-57) |
| docs-pages-a0c3b | message-scroller · page / example frame | mobile | both | height | 734.5px | 872px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-fd602 | message-scroller · page / example frame | mobile | both | border-radius | 34px | 0px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-8466b | message-scroller · page / preview box, page / preview padding box | mobile | both | height | 624px | 722px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-24e15 | message · page / example frame | mobile | both | height | 751.25px | 679.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-94722 | message · page / preview box, page / preview padding box | mobile | both | height | 640.75px | 529.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-3b8b5 | questionnaire · page / example frame | mobile | both | height | 670.5px | 661.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-f97f2 | questionnaire · page / preview box, page / preview padding box | mobile | both | height | 560px | 511.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-d9bcc | scroll-area · page / example frame | mobile | both | height | 494.5px | 472px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-04890 | scroll-area · page / preview box, page / preview padding box | mobile | both | height | 384px | 322px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-36d4b | table · page / example frame | mobile | both | height | 590.5px | 555.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-6b498 | table · page / preview box, page / preview padding box | mobile | both | height | 480px | 405.5px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-5acef | trace · page / example frame | mobile | both | height | 708.5px | 643.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-293c6 | trace · page / preview box, page / preview padding box | mobile | both | height | 598px | 493.25px | **Fix** [#1482] | [56](#reason-56) |
| docs-pages-b0075 | every page · menu open / menu | mobile | dark | background-color | rgba(10, 10, 10, 0.9) | rgb(10, 10, 10) | **Fix** [#1518] | [72](#reason-72) |

## Reasons to fix

<a id="reason-1"></a>**1. Interaction gap, fix.** This component sets its own cursor: the hand over a control that works, or the not-allowed sign over a disabled one. Nova's shows the default cursor, and no recorded reason keeps the difference. Evidence: [states.md#what-still-differs](states.md#what-still-differs), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: accordion, attachment, bubble, calendar, checkbox, combobox, date-picker, field, marker, sidebar, slider, tabs, trace, docs-pages.

<a id="reason-2"></a>**2. Interaction gap, fix.** The keyboard can stand on shadcn's disabled control, which says it's disabled. RemixCN's uses the native disabled attribute, so Tab and the arrow keys skip it. Evidence: [../../registry/lib/composite.ts](../../registry/lib/composite.ts), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: accordion, checkbox, combobox, field, radio-group, switch, tabs.

<a id="reason-3"></a>**3. Nova migration, fix.** This box is as tall as what's inside it, and parts inside it have rows of their own. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: accordion, breadcrumb, button-group, calendar, card, carousel, chart, checkbox, collapsible, command, data-table, empty, field, input, input-group, item, kbd, menubar, questionnaire, radio-group, resizable, sidebar, skeleton, switch, toggle, toggle-group, typography.

<a id="reason-4"></a>**4. Nova migration, fix.** RemixCN's measure isn't Nova's here, and no recorded reason keeps it. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: accordion, alert, badge, button, button-group, calendar, card, chart, checkbox, data-table, date-picker, empty, field, input-group, input-otp, item, kbd, pagination, popover, radio-group, resizable, separator, sidebar, switch, toggle, toggle-group, typography.

<a id="reason-5"></a>**5. Docs page, fix.** The two docs give the demo different widths: at 390px most of shadcn's previews are 260px wide and RemixCN's 308px. Text wraps at another place, and a box with a fixed ratio gets another height. Evidence: [README.md#recorded-styles](README.md#recorded-styles), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: accordion, alert, aspect-ratio, attachment, breadcrumb, bubble, calendar, card, carousel, code-block, collapsible, command, context-menu, date-picker, direction, empty, field, input, input-group, input-otp, item, kbd, label, marker, pagination, questionnaire, select, spinner, switch, textarea, trace, typography.

<a id="reason-6"></a>**6. Interaction gap, fix.** RemixCN's Button shows the hand. Nova's shows the default cursor, and no recorded reason keeps the difference. Evidence: [states.md#what-still-differs](states.md#what-still-differs), [../../registry/ui/button.tsx](../../registry/ui/button.tsx), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: alert, alert-dialog, avatar, breadcrumb, button, button-group, card, carousel, chart, code-block, collapsible, command, data-table, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, kbd, label, message, message-scroller, pagination, popover, questionnaire, sheet, spinner, table, textarea, toast, tooltip.

<a id="reason-7"></a>**7. Interaction gap, fix.** A press works on a smaller area than at shadcn. The area was found by asking the browser, one pixel at a time, which element a press would reach. Evidence: [page-helpers.ts](page-helpers.ts), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: bubble, calendar, checkbox, data-table, date-picker, empty, field, input-otp, label, message-scroller, questionnaire, radio-group, select, slider, switch, tabs, toggle-group, trace.

<a id="reason-8"></a>**8. Interaction gap, fix.** RemixCN's control changes another way than Nova's as the pointer hovers over it or presses it. Evidence: [../../registry/lib/styles.ts](../../registry/lib/styles.ts), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css). In: button, button-group, calendar, carousel, collapsible, combobox, command, date-picker, field, input-group, label, pagination, select, sidebar.

<a id="reason-9"></a>**9. Interaction gap, fix.** The same action does something else on the two sites, and no recorded reason keeps RemixCN's way. Evidence: [prior-decisions.md#decisions](prior-decisions.md#decisions). In: button-group, questionnaire.

<a id="reason-10"></a>**10. Nova migration, fix.** shadcn's example shows this part and RemixCN's doesn't, or draws it without an element of its own. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: button-group, calendar, chart, code-block, combobox, command, data-table, date-picker, field, progress, questionnaire, slider, trace.

<a id="reason-11"></a>**11. Nova migration, fix.** RemixCN's weekday row is about 4px lower than shadcn's. Evidence: [sweep-410.md#calendar](sweep-410.md#calendar), [../../registry/ui/calendar.tsx](../../registry/ui/calendar.tsx). In: calendar.

<a id="reason-12"></a>**12. Nova migration, fix.** shadcn's day keeps its button's 10px corner. RemixCN's reads the calendar's cell radius, 8px. Evidence: [sweep-410.md#calendar](sweep-410.md#calendar), [../../registry/ui/calendar.tsx](../../registry/ui/calendar.tsx). In: calendar, date-picker.

<a id="reason-13"></a>**13. Nova migration, fix.** The arrow button holds one icon, so its gap separates nothing. RemixCN's sets none. Evidence: [../../registry/ui/calendar.tsx](../../registry/ui/calendar.tsx). In: calendar, date-picker.

<a id="reason-14"></a>**14. Interaction gap, fix.** At the last month, shadcn takes the Next button out of the Tab order and a press still focuses it. RemixCN's stays a Tab stop, and a press on it goes to the page behind. Evidence: [../../registry/ui/calendar.tsx](../../registry/ui/calendar.tsx). In: calendar.

<a id="reason-15"></a>**15. Nova migration, fix.** shadcn's page has this example and RemixCN's doesn't. Evidence: [prior-decisions.md#decisions](prior-decisions.md#decisions). In: calendar, date-picker.

<a id="reason-16"></a>**16. Nova migration, fix.** The box is taller because parts inside it keep Vega's measures, each with a row of its own where it's measured. A box with a hairline border instead of shadcn's shadow is 2px taller for it too. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [../../SOURCES.md](../../SOURCES.md). In: card, checkbox, combobox, dialog, field, hover-card, popover, select.

<a id="reason-17"></a>**17. Nova migration, fix.** RemixCN keeps Vega's measure for this part, and Nova's is smaller. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [../../SOURCES.md](../../SOURCES.md). In: card, checkbox, combobox, data-table, date-picker, dialog, direction, field, hover-card, input, input-group, input-otp, item, menubar, native-select, navigation-menu, popover, questionnaire, radio-group, select, sheet, toggle, toggle-group.

<a id="reason-18"></a>**18. Nova migration, fix.** RemixCN keeps Vega's --shadow-xs on this control. Nova has no shadow here. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [../../SOURCES.md](../../SOURCES.md). In: card, combobox, data-table, direction, field, input, input-group, input-otp, menubar, message-scroller, native-select, select, textarea, toggle, toggle-group.

<a id="reason-19"></a>**19. Nova migration, fix.** shadcn's demo sets its card's and header's gaps and its title without the card's text styles, and its description is shorter. RemixCN's uses Card's own gaps, title and rounded top, and its longer description wraps. Evidence: [sweep-410.md#chart](sweep-410.md#chart), [chart.md](chart.md). In: chart.

<a id="reason-20"></a>**20. Nova migration, fix.** RemixCN's tooltip has --shadow-lg, shadcn's --shadow-xl. Evidence: [../../registry/ui/chart.tsx](../../registry/ui/chart.tsx), [sweep-410.md#chart](sweep-410.md#chart). In: chart.

<a id="reason-21"></a>**21. Nova migration, fix.** Nova's checkbox has a fixed 4px corner. RemixCN's reads --radius-md, which is 8px in the default radius scale. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [../../registry/ui/checkbox.tsx](../../registry/ui/checkbox.tsx), [sweep-410.md#checkbox](sweep-410.md#checkbox). In: checkbox, data-table, field, label.

<a id="reason-22"></a>**22. Nova migration, fix.** Vega pads a choice card by 12px, Nova by 10px. Inter also sets the description wider than Geist, so it wraps onto one more line. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [checkbox.md](checkbox.md). In: checkbox.

<a id="reason-23"></a>**23. Interaction gap, fix.** The action does the same on both sites and leaves the focus at another place, or Tab visits the controls in another order. Evidence: [prior-decisions.md#decisions](prior-decisions.md#decisions). In: code-block, combobox, input-group, message-scroller, pagination, progress, tabs, toggle-group, tooltip.

<a id="reason-24"></a>**24. Interaction gap, fix.** shadcn's control does something here that RemixCN's doesn't. Evidence: [prior-decisions.md#decisions](prior-decisions.md#decisions). In: combobox, command, questionnaire, toggle-group.

<a id="reason-25"></a>**25. Nova migration, fix.** RemixCN's input fills its 32px field, shadcn's is one text line tall inside it. The field has the same height. Evidence: [sweep-410.md#command](sweep-410.md#command). In: command.

<a id="reason-26"></a>**26. Nova migration, fix.** RemixCN keeps room at the item's end for the mark or shortcut the menu draws there itself, and its padding isn't Nova's. Evidence: [../../AGENTS.md#component-api](../../AGENTS.md#component-api), [../../registry/lib/styles.ts](../../registry/lib/styles.ts). In: context-menu, dropdown-menu, menubar.

<a id="reason-27"></a>**27. Nova migration, fix.** The first row is half a pixel lower, from how the table splits the collapsed line between header and row. Evidence: [sweep-410.md#data-table](sweep-410.md#data-table). In: data-table.

<a id="reason-28"></a>**28. Nova migration, fix.** RemixCN's example uses Button's small size for its Columns menu, shadcn's the default size. Evidence: [sweep-410.md#data-table](sweep-410.md#data-table), [../../registry/examples/data-table.tsx](../../registry/examples/data-table.tsx). In: data-table.

<a id="reason-29"></a>**29. Nova migration, fix.** Both menus need 339px. shadcn's opens above its trigger, where it fits. RemixCN's opens below, takes the room there and scrolls. Evidence: [dropdown-menu.md](dropdown-menu.md). In: dropdown-menu.

<a id="reason-30"></a>**30. Nova migration, fix.** RemixCN's separator is a flex row with an 8px gap. Here it holds only a line, so nothing moves. Evidence: [../../registry/ui/field.tsx](../../registry/ui/field.tsx), [sweep-410.md#field](sweep-410.md#field). In: field.

<a id="reason-31"></a>**31. Nova migration, fix.** RemixCN keeps Vega's padding, where Nova's is smaller, and reserves room at the end for the chevron it draws itself. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [../../AGENTS.md#component-api](../../AGENTS.md#component-api). In: field, select.

<a id="reason-32"></a>**32. Interaction gap, fix.** RemixCN's example shows the browser's own select where shadcn's shows Select. So it opens another list, tells its value, and leaves the focus elsewhere. Evidence: [field.md#what-the-comparison-found-and-what-changed](field.md#what-the-comparison-found-and-what-changed), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: field.

<a id="reason-33"></a>**33. Interaction gap, fix.** This example has a slider, whose thumb takes a press on a smaller area than shadcn's. Slider's own ticket covers it. Evidence: [../../registry/ui/slider.tsx](../../registry/ui/slider.tsx), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: field, message-scroller.

<a id="reason-34"></a>**34. Interaction gap, fix.** Enter toggles shadcn's switch. RemixCN's is a native checkbox, which only Space toggles. Evidence: [prior-decisions.md#decisions](prior-decisions.md#decisions). In: field, select, switch.

<a id="reason-35"></a>**35. Nova migration, fix.** RemixCN's addon is as tall as its icon and centered, shadcn's has 6px of block padding. The icon sits at the same place. Evidence: [sweep-410.md#input-group](sweep-410.md#input-group). In: input-group.

<a id="reason-36"></a>**36. Nova migration, fix.** RemixCN fills the bar with --background, as Vega did. Nova's bar has no fill. On the page's own background both look the same. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [../../registry/lib/menubar-mixins.tsx](../../registry/lib/menubar-mixins.tsx). In: menubar.

<a id="reason-37"></a>**37. Nova migration, fix.** shadcn's menu is narrower, so "New Incognito Window" wraps onto a second line, which adds 20px. RemixCN's hairline is a border, which adds 2px. Evidence: [menubar.md](menubar.md), [sweep-410.md#menubar](sweep-410.md#menubar). In: menubar.

<a id="reason-38"></a>**38. Nova migration, fix.** RemixCN keeps Vega's trigger padding, where Nova's is smaller, and reserves room at the end for the chevron it draws itself, which it spaces with a gap. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [sweep-410.md#navigation-menu](sweep-410.md#navigation-menu). In: navigation-menu.

<a id="reason-39"></a>**39. Nova migration, fix.** RemixCN spaces an icon in a link by 6px, shadcn by 8px. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [../../registry/ui/navigation-menu.tsx](../../registry/ui/navigation-menu.tsx). In: navigation-menu.

<a id="reason-40"></a>**40. Nova migration, fix.** RemixCN's popup has the menus' --shadow-md, Nova's the smaller --shadow. Its hairline is a border instead of a shadow. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [../../registry/ui/navigation-menu.tsx](../../registry/ui/navigation-menu.tsx). In: navigation-menu.

<a id="reason-41"></a>**41. Nova migration, fix.** With Vega's padding the three triggers don't fit one line at 390px, so the list wraps. Nova's fit. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [sweep-410.md#navigation-menu](sweep-410.md#navigation-menu). In: navigation-menu.

<a id="reason-42"></a>**42. Interaction gap, fix.** RemixCN's example shows the browser's own select where shadcn's shows Select. So it opens another list, tells its value, and leaves the focus elsewhere. Evidence: [../../registry/examples/pagination-example.tsx](../../registry/examples/pagination-example.tsx), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: pagination.

<a id="reason-43"></a>**43. Nova migration, fix.** RemixCN's choices are 2px lower each, and its actions keep Vega's height, so the whole differs by their sum. Evidence: [questionnaire.md](questionnaire.md), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css). In: questionnaire.

<a id="reason-44"></a>**44. Nova migration, fix.** Nova puts 2px between a choice's label and its description. RemixCN's example puts none, so the choice is 2px lower. Evidence: [questionnaire.md](questionnaire.md), [sweep-410.md#questionnaire](sweep-410.md#questionnaire). In: questionnaire.

<a id="reason-45"></a>**45. Nova migration, fix.** The choices are 2px lower each, the previews' text wraps at another place, and Nova's actions are 8px taller on a phone. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [questionnaire.md](questionnaire.md). In: questionnaire.

<a id="reason-46"></a>**46. Nova migration, fix.** On a phone Nova makes the actions 44px tall for touch. RemixCN's are 36px at every width. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [sweep-410.md#questionnaire](sweep-410.md#questionnaire). In: questionnaire.

<a id="reason-47"></a>**47. Nova migration, fix.** RemixCN's group is 12px taller, from the 4px gaps Vega puts between its menu's sections. Nova has none. Evidence: [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-vega.css), [../../registry/lib/sidebar-mixins.tsx](../../registry/lib/sidebar-mixins.tsx). In: sidebar.

<a id="reason-48"></a>**48. Nova migration, fix.** RemixCN's group label is a flex row with an 8px gap. Here it holds only text, so nothing moves. Evidence: [../../registry/lib/sidebar-mixins.tsx](../../registry/lib/sidebar-mixins.tsx). In: sidebar.

<a id="reason-49"></a>**49. Nova migration, fix.** RemixCN's tabs are 26px tall in the same 32px list, shadcn's 25px. Evidence: [tabs.md](tabs.md), [shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/a](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css). In: tabs.

<a id="reason-50"></a>**50. Docs page, fix.** shadcn's View Code is a small outline button over the folded code. RemixCN's label over it is 2px taller and has a shadow. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx). In: docs-pages.

<a id="reason-51"></a>**51. Docs page, fix.** The buttons beside the title have another look than shadcn's. Evidence: [../../apps/docs/app/public/copy-page.tsx](../../apps/docs/app/public/copy-page.tsx). In: docs-pages.

<a id="reason-52"></a>**52. Docs page, fix.** The header's bar and controls have other sizes and spacing than shadcn's: 28px tall controls against 32px. Evidence: [../../apps/docs/app/public/chrome.tsx](../../apps/docs/app/public/chrome.tsx), [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css). In: docs-pages.

<a id="reason-53"></a>**53. Docs page, fix.** The search button and its dialog have another fill, border, size and spacing than shadcn's. Evidence: [../../apps/docs/app/public/search.tsx](../../apps/docs/app/public/search.tsx). In: docs-pages.

<a id="reason-54"></a>**54. Docs page, fix.** The arrow button to the next page is 28px in RemixCN and 32px on shadcn's phone page, with another fill under the pointer. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx). In: docs-pages.

<a id="reason-55"></a>**55. Docs page, fix.** The code box has another line height, padding and fill than shadcn's. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx), [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css). In: docs-pages.

<a id="reason-56"></a>**56. Docs page, fix.** shadcn frames the preview and its code in one box with an 18px corner, a 1px border and a line between them. RemixCN draws two boxes with 10px corners, 12px apart, each with a border of its own. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx), [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: docs-pages.

<a id="reason-57"></a>**57. Docs page, fix.** RemixCN's docs set this text in another size, weight, color or line height than shadcn's. Evidence: [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: docs-pages.

<a id="reason-58"></a>**58. Docs page, fix.** shadcn's preview keeps 40px around its demo at both widths. RemixCN's keeps 24px on a wide window and 16px on a phone, so a demo gets another width. Evidence: [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css), [prior-decisions.md#decisions](prior-decisions.md#decisions). In: docs-pages.

<a id="reason-59"></a>**59. Docs page, fix.** shadcn numbers the lines of the code it shows below a preview, folded or open. RemixCN's folded code has no numbers. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx). In: docs-pages.

<a id="reason-60"></a>**60. Docs page, fix.** RemixCN colors code with tones of its own, so the first word has another color here. Evidence: [../../apps/docs/app/public/highlight.ts](../../apps/docs/app/public/highlight.ts). In: docs-pages.

<a id="reason-61"></a>**61. Interaction gap, fix.** shadcn's right-to-left examples let the reader pick Arabic, Hebrew or English and open a note about the translation. RemixCN's have neither. Evidence: [prior-decisions.md#decisions](prior-decisions.md#decisions). In: docs-pages.

<a id="reason-62"></a>**62. Docs page, fix.** shadcn's Command and Manual tabs are 16px text over a 2px line that marks the open one. RemixCN's are the registry's filled tabs in 14px text. Evidence: [../../apps/docs/app/public/install-tabs.tsx](../../apps/docs/app/public/install-tabs.tsx). In: docs-pages.

<a id="reason-63"></a>**63. Interaction gap, fix.** shadcn's tabs take a press on 35px of height, RemixCN's on 26px. Evidence: [../../apps/docs/app/public/install-tabs.tsx](../../apps/docs/app/public/install-tabs.tsx). In: docs-pages.

<a id="reason-64"></a>**64. Interaction gap, fix.** On shadcn's page an arrow key opens the next tab. On RemixCN's it only moves the focus, and Space or Enter opens it. Evidence: [../../apps/docs/app/public/install-tabs.tsx](../../apps/docs/app/public/install-tabs.tsx). In: docs-pages.

<a id="reason-65"></a>**65. Interaction gap, fix.** The header's controls take a press on a smaller area than shadcn's: 28px against 32px on a wide window. On a phone shadcn widens its buttons' area to 49px. Evidence: [../../apps/docs/app/public/chrome.tsx](../../apps/docs/app/public/chrome.tsx). In: docs-pages.

<a id="reason-66"></a>**66. Docs page, fix.** The links under On This Page have another weight, color or spacing than shadcn's. Evidence: [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css). In: docs-pages.

<a id="reason-67"></a>**67. Interaction gap, fix.** shadcn's search button tells assistive technology whether its dialog is open. RemixCN's doesn't. Evidence: [../../apps/docs/app/public/search.tsx](../../apps/docs/app/public/search.tsx). In: docs-pages.

<a id="reason-68"></a>**68. Docs page, fix.** The sidebar's rows, labels and current page have other spacing, line height or color than shadcn's. Evidence: [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css). In: docs-pages.

<a id="reason-69"></a>**69. Interaction gap, fix.** shadcn's links under On This Page take a press across the column, 192px. RemixCN's take it only on their words. Evidence: [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css). In: docs-pages.

<a id="reason-70"></a>**70. Interaction gap, fix.** shadcn's copy button over the code takes a press on 28 by 28px. RemixCN's is 24px wide and gets 22px of height, since the box around it cuts it off. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx). In: docs-pages.

<a id="reason-71"></a>**71. Interaction gap, fix.** On a phone shadcn's link to the next page takes a tap on 49 by 49px, RemixCN's on 28 by 28px. Evidence: [../../apps/docs/app/ui.tsx](../../apps/docs/app/ui.tsx). In: docs-pages.

<a id="reason-72"></a>**72. Docs page, fix.** The phone's menu has other spacing, labels and fill than shadcn's. Evidence: [../../apps/docs/app/public/chrome.tsx](../../apps/docs/app/public/chrome.tsx), [../../apps/docs/app/public/docs.css](../../apps/docs/app/public/docs.css). In: docs-pages.

<a id="reason-73"></a>**73. Interaction gap, fix.** A link in shadcn's phone menu takes a tap across the menu, 342px. RemixCN's takes it only on its words, so most of a row does nothing. Evidence: [../../apps/docs/app/public/chrome.tsx](../../apps/docs/app/public/chrome.tsx). In: docs-pages.

[#1477]: https://github.com/janhesters/remixcn/issues/1477
[#1478]: https://github.com/janhesters/remixcn/issues/1478
[#1479]: https://github.com/janhesters/remixcn/issues/1479
[#1482]: https://github.com/janhesters/remixcn/issues/1482
[#1488]: https://github.com/janhesters/remixcn/issues/1488
[#1489]: https://github.com/janhesters/remixcn/issues/1489
[#1490]: https://github.com/janhesters/remixcn/issues/1490
[#1491]: https://github.com/janhesters/remixcn/issues/1491
[#1492]: https://github.com/janhesters/remixcn/issues/1492
[#1493]: https://github.com/janhesters/remixcn/issues/1493
[#1494]: https://github.com/janhesters/remixcn/issues/1494
[#1495]: https://github.com/janhesters/remixcn/issues/1495
[#1496]: https://github.com/janhesters/remixcn/issues/1496
[#1497]: https://github.com/janhesters/remixcn/issues/1497
[#1498]: https://github.com/janhesters/remixcn/issues/1498
[#1499]: https://github.com/janhesters/remixcn/issues/1499
[#1500]: https://github.com/janhesters/remixcn/issues/1500
[#1501]: https://github.com/janhesters/remixcn/issues/1501
[#1503]: https://github.com/janhesters/remixcn/issues/1503
[#1504]: https://github.com/janhesters/remixcn/issues/1504
[#1505]: https://github.com/janhesters/remixcn/issues/1505
[#1506]: https://github.com/janhesters/remixcn/issues/1506
[#1507]: https://github.com/janhesters/remixcn/issues/1507
[#1508]: https://github.com/janhesters/remixcn/issues/1508
[#1509]: https://github.com/janhesters/remixcn/issues/1509
[#1510]: https://github.com/janhesters/remixcn/issues/1510
[#1511]: https://github.com/janhesters/remixcn/issues/1511
[#1512]: https://github.com/janhesters/remixcn/issues/1512
[#1513]: https://github.com/janhesters/remixcn/issues/1513
[#1514]: https://github.com/janhesters/remixcn/issues/1514
[#1515]: https://github.com/janhesters/remixcn/issues/1515
[#1516]: https://github.com/janhesters/remixcn/issues/1516
[#1517]: https://github.com/janhesters/remixcn/issues/1517
[#1518]: https://github.com/janhesters/remixcn/issues/1518
