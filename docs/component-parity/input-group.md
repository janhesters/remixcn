# Input Group

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the info button and the growing field (row 94), a disabled button dims only itself, and the search field's type.

**Its own batch.** Before #253, the public RemixCN page lacked 8 of the reference's 13 examples, and the rest said other things. #253 ports all 13 and the reference's lead preview, in its order, and they now show the same content and layout. On the build with #260's shared styles, the corner radii match the reference too. Since [#1492](https://github.com/janhesters/remixcn/issues/1492), so do the group's height, the missing shadow, the addons, the small icons and the examples' Lucide icons: see the [Nova comparison](#nova-comparison). What still differs belongs to [#1477](https://github.com/janhesters/remixcn/issues/1477), the focus ring and the font, and to [#1482](https://github.com/janhesters/remixcn/issues/1482), the width of a phone's preview. The row stayed Pending then until those are settled.

## Nova comparison

[#1492](https://github.com/janhesters/remixcn/issues/1492) compared Input Group with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1570](https://github.com/janhesters/remixcn/pull/1570)). The other sections date from the first batch.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T15:21:30.596Z` |
| Reference | https://ui.shadcn.com/preview/base/input-group-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. Its classes are the pinned [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css#L1397-L1447)'s |
| RemixCN | Static builds of `92e122601`, before, and `3e2053415`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1492/`](batches/1492/README.md) |

[`summary.md`](evidence/input-group/1492/summary.md) lists every value that changed or still differs, and [`input-group.json`](evidence/input-group/1492/input-group.json) every reading. Each picture shows the reference, before and after side by side at one scale. The docs examples and the popover stand beside shadcn's docs page, which loads Geist.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest, every addon and state | [picture](evidence/input-group/1492/pairs/rest-desktop-light.webp) | [picture](evidence/input-group/1492/pairs/rest-desktop-dark.webp) | [picture](evidence/input-group/1492/pairs/rest-mobile-light.webp) | [picture](evidence/input-group/1492/pairs/rest-mobile-dark.webp) |
| With keyboard focus | [picture](evidence/input-group/1492/pairs/focus-desktop-light.webp) | [picture](evidence/input-group/1492/pairs/focus-desktop-dark.webp) | [picture](evidence/input-group/1492/pairs/focus-mobile-light.webp) | [picture](evidence/input-group/1492/pairs/focus-mobile-dark.webp) |
| The docs page's examples with icons, text and buttons | [picture](evidence/input-group/1492/pairs/docs-examples-desktop-light.webp) | [picture](evidence/input-group/1492/pairs/docs-examples-desktop-dark.webp) | [picture](evidence/input-group/1492/pairs/docs-examples-mobile-light.webp) | [picture](evidence/input-group/1492/pairs/docs-examples-mobile-dark.webp) |
| The info button's popover, open | [picture](evidence/input-group/1492/pairs/popover-desktop-light.webp) | [picture](evidence/input-group/1492/pairs/popover-desktop-dark.webp) | [picture](evidence/input-group/1492/pairs/popover-mobile-light.webp) | [picture](evidence/input-group/1492/pairs/popover-mobile-dark.webp) |

### What changed

Row numbers are those of the [earlier decisions](prior-decisions.md#decisions), and the IDs are the [recorded comparison](style-differences.md)'s, without their `input-group-` prefix.

| Row or ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 24, `164ef` | Group's height | 32px | 36px | 32px |
| 24, `bca74` | Group's shadow | None | Black at 5%, 0 1px 2px | None |
| 23 | What fades over 150ms | Text, fill and border | Text, border and shadow | Text, fill and border |
| 24, `89e94`, `c3703` | Input's height, all of it taking presses | 32px | 34px | 32px |
| 24, `57783`, `27c2f`, `7451a` | Addon with an icon | 28px, 6px above and below | 16px, no padding | 28px, 6px |
| `26d77` | Addon with text | 32px | 20px | 32px |
| `834e9` | Addon with a key | 32px | 20px | 32px |
| `9a157`, `69c19`, `9ab7b` | Addon with an icon button | 36px | 24px | 36px |
| `5b34e` | Addon with a text button, and the button | 36px and 24px | 26px and 26px | 36px and 24px |
| `69c19` | A button from the group's edge | 4.2px | 5px | 4.2px |
| `db094`, `7cd63`, `77c19`, `ad738`, `f8b4c`, `32ac2` | A group with text above or below its input, in the same font | 68px, 70px on the phone | 72px, 76px | 68px, 70px |
| `6bcce` | Line of "Search In..." | 16px | 17.1px | 16px |
| `5b961` | Line of the growing textarea | 20px | 21px | 20px |
| 22 | Icons of the examples | Lucide's in the default style | Drawn by hand | Lucide 0.474.0's |
| None | The info and star buttons in the pill-shaped group | Round, 12px corners | 7px corners | Round, 12px corners |
| None | The info popover | 5px below the group, 4px between its lines | On the group's edge, 14px | 5px, 4px |

shadcn's docs page draws a stacked group 70px tall, and 73px on the phone. Its input there is as tall as its font's line, and Geist's is taller. In one font, both are the same.

In the same font, 10 of the 14 compared groups paint every pixel as Nova's do. The two with a text button differ in at most 351 of 41,984 pixels, where a word falls between two pixels. The other two are the disabled button and the right-to-left group, [below](#what-stays-different).

### Fields and addons take presses as far as Nova's

- Inside the group's box, the same area reaches the field as in Nova. Beside a button or key, the addon leaves the 1px border to the group, which focuses the field too.
- A click, or a tap on the phone, focuses the field from the middle and one pixel inside the top and bottom edge of the input, the icon's addon, the text's addon and a footer below an input: 3 of 3 on each.
- The group has no fixed height, so larger text grows it: 32px text fits in RemixCN's box and reaches past Nova's.

### The info button and the growing field

Row 94 may stay.

- **Info button.** A click or a tap opens the popover inside the window, and Escape closes it and gives the focus back to its trigger, as on shadcn's page. That and its place are the same in light and dark. Tab stops once on it, and twice on shadcn's, whose addon around the button is a second, unnamed stop (`b40f6`).
- **Growing field.** Five typed lines grow it from 64px to 120px, and to 140px on the phone, as shadcn's does with a React library.

### What stays different

| Row or ID | Difference | Why | Owner |
| --- | --- | --- | --- |
| `1487-disabled-group-button` | A disabled button dims only itself, under the default cursor. shadcn dims and fills the whole group, though its field still works | The field stays readable. Its text has a contrast of 19.8:1 against 3.67:1 in light, and 17.5:1 against 5.03:1 in dark. Its placeholder has 4.74:1 against 1.91:1, and 7.07:1 against 2.67:1. The button is dimmed in both, and shadcn's copy looks like a disabled field | Kept here |
| 94, `b40f6` | One Tab stop on the info button | One stop fewer for the same popover, with a name | Kept here |
| `2e5e0` | The info button doesn't move while it's pressed | It's the popover's own trigger, and shadcn's Button keeps those still too. shadcn's example wraps its trigger around the button | Kept here |
| `b9717`, `f6c5e`, `09158` | None. The comparison paired shadcn's second addon with RemixCN's third | shadcn's info addon has the popover trigger's `data-slot`, so the script missed it | None |
| `3a37e` | None anymore. Both buttons have the same fill under the pointer, `rgb(231, 231, 231)` in Nova | [#1490](https://github.com/janhesters/remixcn/issues/1490) settled Button's states | None |
| None | An input has no padding above and below its text, against 4px. A text button has 1px or 4px, against none | They are as tall as Nova's, with their text in the same place. The input's lets a phone's time field stay 32px tall, and the buttons' lets them grow with larger text | Kept here |
| None | An addon with a button or key ends inside the group. shadcn's reaches 3.8px or 1.4px past its edge | The button sits in the same place. The strip outside the box is invisible, would take presses from a neighbor in a Button Group and can make a flush container scroll sideways | Kept here |
| None | Right-to-left groups keep their padding on the outer side | shadcn's preview pads left and right by name. Its installer swaps them for right-to-left apps, which gives RemixCN's result | Kept here |
| None | The code example's file icon is Lucide's code file, not a JavaScript logo | Lucide has no brand logos (R-1228) | Kept here |
| None | RemixCN's search fields are `type="search"`, which #1510 asked about | A phone shows its search key and Chromium a clear button once there's text | Kept here |
| 5 | Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows, and shadcn's focused group has no ring there | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| 1 | With more contrast, the border is stronger | Only readers who ask for it get it. The default border is shadcn's | Settled in [#1481](colors.md) |
| `6f65e`, `5d929` and the other target widths | At 390, a field is about 48px wider | The docs preview's own padding | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| 9 | Font of shadcn's docs page | Geist, which RemixCN doesn't load | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

### Other pages with an Input Group

The groups on the Button Group, Calendar, Combobox, Date Picker, Empty, Input, Kbd, Message Scroller and Spinner pages, the ones row 24 names, now have Nova's height and no shadow, at both sizes. [The summary](evidence/input-group/1492/summary.md#every-component-page-with-an-input-group-row-24) lists them. Combobox's page has one group in the server's HTML and 21 once its script runs, all 32px tall, so its count depends on the moment it's read.

## Capture inputs

| Input | Value |
| --- | --- |
| Baseline | 2026-12-03 00:40 Europe/Zurich (`2026-12-02T23:40:30Z`): the live sites. RemixCN at https://remixcn.com/docs/components/input-group/, last modified Wed, 02 Dec 2026 21:04:25 GMT |
| Fix | 2026-12-04 01:34 Europe/Zurich (`2026-12-04T00:34:15Z`): the Pages build of commit `6054975f`, this branch on main after #260's shared styles, #307's Badge and Kbd sizes and #306's Card landed, from `bun run build:site`, served as GitHub Pages serves it |
| Scripted steps | Round 7, after #260, #307 and #306 landed: 2026-12-04 from 01:34 Europe/Zurich. The baseline ran on the live sites, and the fix on the Pages build of commit `6054975f`. See [`interactions.json`](evidence/input-group/interactions.json) for each run's time |
| Reference | https://ui.shadcn.com/docs/components/base/input-group, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` for the baseline and `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` for the fix: the uncustomized Base UI view, in a fresh context without cookies or storage |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each theme was read back from the preview |
| Motion | `prefers-reduced-motion: no-preference` |
| Commits | Commit IDs before `6054975f` name this branch's commits before it was rebased onto main: early on 3 December 2026, after #260 merged that evening, and after #307 merged later that evening. None changed #253's examples or fixtures. The second kept the wait main added to the pressed-slot test, pointed at the fixture's code, and the third kept #307's source credit and comparison entries beside #253's. `22b0af3c` itself is this branch before its history was cleaned into three commits and rebased onto main after [#320](https://github.com/janhesters/remixcn/pull/320), the Dialog, Drawer, Sheet and Sidebar batch, [#418](https://github.com/janhesters/remixcn/pull/418) and [#308](https://github.com/janhesters/remixcn/pull/308), the Checkbox, Radio Group, Switch, Label and Field batch, merged late on 3 December 2026 and early on 4 December. That rebase changed none of #253's examples, nor the components and preview styles they use; #308 dropped the shadow of Checkbox, Radio Group and Switch, which these examples don't use. It kept #320's and #308's source credit and #308's example list for Field beside #253's, and recaptured `docs/images/field/`, whose fixture shows both batches' examples. `6054975f` is this branch rebased onto main again after [#306](https://github.com/janhesters/remixcn/pull/306), the Card, Empty, Separator, Skeleton and Spinner batch, merged on 4 December 2026, keeping #306's source credit and comparison specs beside #253's. Card's new padding and footer changed the Form's card and RemixCN's own In a card example, so this page and `docs/images/input-group/` were captured again on its build. |
| Reproduce | [`batches/253/README.md`](batches/253/README.md); [`batches/253/specs.ts`](batches/253/specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/input-group/`](evidence/input-group/):

- [`summary.md`](evidence/input-group/summary.md) and [`capture.json`](evidence/input-group/capture.json) hold the fix's screenshot pairs, and the computed styles of the group, control, addon, icon, button and kbd. They also hold the HTML, ARIA, `data-slot` and focus order.
- [`baseline/`](evidence/input-group/baseline/) holds the same for the public site before the fix.
- [`interactions.json`](evidence/input-group/interactions.json) holds the scripted steps on both sites, in both runs. They are hover, Tab, the group's focus ring, typing, and a press on the first addon with where focus went. They also open the Button example's info popover and the Dropdown example's menus, close them with Escape, and record where focus went. Their screenshots are in `interaction-pairs/` and `baseline/interaction-pairs/`.

## Example inventory

The reference has a lead preview and 13 examples.

| Reference | Before: public site | After | At 1280 in light: before, after | Scripted at 1280 in light, after | At 390 in dark, after |
| --- | --- | --- | --- | --- | --- |
| Lead preview | InputGroupBasic | InputGroupDemo | [before](evidence/input-group/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/input-group/pairs/lead-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/lead-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/lead-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/lead-mobile-dark-rest.webp) |
| inline-start | **Missing** | InputGroupInlineStart | [before](evidence/input-group/baseline/pairs/inline-start-desktop-light-rest.webp), [after](evidence/input-group/pairs/inline-start-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/inline-start-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/inline-start-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/inline-start-mobile-dark-rest.webp) |
| inline-end | **Missing** | InputGroupInlineEnd | [before](evidence/input-group/baseline/pairs/inline-end-desktop-light-rest.webp), [after](evidence/input-group/pairs/inline-end-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/inline-end-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/inline-end-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/inline-end-mobile-dark-rest.webp) |
| block-start | **Missing** | InputGroupBlockStart | [before](evidence/input-group/baseline/pairs/block-start-desktop-light-rest.webp), [after](evidence/input-group/pairs/block-start-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/block-start-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/block-start-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/block-start-mobile-dark-rest.webp) |
| block-end | **Missing** | InputGroupBlockEnd | [before](evidence/input-group/baseline/pairs/block-end-desktop-light-rest.webp), [after](evidence/input-group/pairs/block-end-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/block-end-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/block-end-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/block-end-mobile-dark-rest.webp) |
| Icon | InputGroupWithAddons | InputGroupIcon | [before](evidence/input-group/baseline/pairs/icon-desktop-light-rest.webp), [after](evidence/input-group/pairs/icon-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/icon-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/icon-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/icon-mobile-dark-rest.webp) |
| Text | **Missing** | InputGroupTextAddons | [before](evidence/input-group/baseline/pairs/text-desktop-light-rest.webp), [after](evidence/input-group/pairs/text-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/text-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/text-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/text-mobile-dark-rest.webp) |
| Button | InputGroupWithButtons | InputGroupButtons | [before](evidence/input-group/baseline/pairs/button-desktop-light-rest.webp), [after](evidence/input-group/pairs/button-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/button-desktop-light-focus.webp), [popup-open](evidence/input-group/interaction-pairs/button-desktop-light-popup-open.webp), [typed](evidence/input-group/interaction-pairs/button-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/button-mobile-dark-rest.webp) |
| Kbd | InputGroupWithKbd | InputGroupKbd | [before](evidence/input-group/baseline/pairs/kbd-desktop-light-rest.webp), [after](evidence/input-group/pairs/kbd-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/kbd-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/kbd-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/kbd-mobile-dark-rest.webp) |
| Dropdown | **Missing** | InputGroupDropdown | [before](evidence/input-group/baseline/pairs/dropdown-desktop-light-rest.webp), [after](evidence/input-group/pairs/dropdown-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/dropdown-desktop-light-focus.webp), [popup-open](evidence/input-group/interaction-pairs/dropdown-desktop-light-popup-open.webp), [popup-open-2](evidence/input-group/interaction-pairs/dropdown-desktop-light-popup-open-2.webp), [typed](evidence/input-group/interaction-pairs/dropdown-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/dropdown-mobile-dark-rest.webp) |
| Spinner | **Missing** | InputGroupSpinner | [before](evidence/input-group/baseline/pairs/spinner-desktop-light-rest.webp), [after](evidence/input-group/pairs/spinner-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/spinner-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/spinner-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/spinner-mobile-dark-rest.webp) |
| Textarea | InputGroupTextareas | InputGroupCodeEditor | [before](evidence/input-group/baseline/pairs/textarea-desktop-light-rest.webp), [after](evidence/input-group/pairs/textarea-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/textarea-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/textarea-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/textarea-mobile-dark-rest.webp) |
| Custom Input | InputGroupCustomControl | InputGroupCustom | [before](evidence/input-group/baseline/pairs/custom-input-desktop-light-rest.webp), [after](evidence/input-group/pairs/custom-input-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/custom-input-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/custom-input-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/custom-input-mobile-dark-rest.webp) |
| RTL | **Missing** | InputGroupRtl | [before](evidence/input-group/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/input-group/pairs/rtl-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/rtl-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/rtl-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/rtl-mobile-dark-rest.webp) |
| None | Not shown | InputGroupBasic (RemixCN only) | [after](evidence/input-group/pairs/basic-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/basic-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/basic-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/basic-mobile-dark-rest.webp) |
| None | Not shown | InputGroupWithAddons (RemixCN only) | [after](evidence/input-group/pairs/with-addons-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/with-addons-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/with-addons-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/with-addons-mobile-dark-rest.webp) |
| None | Not shown | InputGroupWithButtons (RemixCN only) | [after](evidence/input-group/pairs/with-buttons-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/with-buttons-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/with-buttons-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/with-buttons-mobile-dark-rest.webp) |
| None | InputGroupCopyLink | InputGroupCopyLink (RemixCN only) | [before](evidence/input-group/baseline/pairs/copy-link-desktop-light-rest.webp), [after](evidence/input-group/pairs/copy-link-desktop-light-rest.webp) |  | [rest](evidence/input-group/pairs/copy-link-mobile-dark-rest.webp) |
| None | Not shown | InputGroupWithKbd (RemixCN only) | [after](evidence/input-group/pairs/with-kbd-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/with-kbd-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/with-kbd-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/with-kbd-mobile-dark-rest.webp) |
| None | InputGroupInCard | InputGroupInCard (RemixCN only) | [before](evidence/input-group/baseline/pairs/in-card-desktop-light-rest.webp), [after](evidence/input-group/pairs/in-card-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/in-card-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/in-card-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/in-card-mobile-dark-rest.webp) |
| None | Not shown | InputGroupTextareas (RemixCN only) | [after](evidence/input-group/pairs/textareas-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/textareas-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/textareas-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/textareas-mobile-dark-rest.webp) |
| None | InputGroupInButtonGroup | InputGroupInButtonGroup (RemixCN only) | [before](evidence/input-group/baseline/pairs/in-button-group-desktop-light-rest.webp), [after](evidence/input-group/pairs/in-button-group-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/in-button-group-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/in-button-group-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/in-button-group-mobile-dark-rest.webp) |
| None | InputGroupSearchForm | InputGroupSearchForm (RemixCN only) | [before](evidence/input-group/baseline/pairs/search-form-desktop-light-rest.webp), [after](evidence/input-group/pairs/search-form-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/search-form-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/search-form-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/search-form-mobile-dark-rest.webp) |
| None | InputGroupCounter | InputGroupCounter (RemixCN only) | [before](evidence/input-group/baseline/pairs/counter-desktop-light-rest.webp), [after](evidence/input-group/pairs/counter-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/counter-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/counter-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/counter-mobile-dark-rest.webp) |
| None | Not shown | InputGroupCustomControl (RemixCN only) | [after](evidence/input-group/pairs/custom-control-desktop-light-rest.webp) | [focus](evidence/input-group/interaction-pairs/custom-control-desktop-light-focus.webp), [typed](evidence/input-group/interaction-pairs/custom-control-desktop-light-typed.webp) | [rest](evidence/input-group/pairs/custom-control-mobile-dark-rest.webp) |

Each pair is shadcn on the left and RemixCN on the right. `rest` is each page as it loads. Where an example has a form, `submitted` and `reset` show it after its submit and reset button. The other scripted pairs show the control after Tab (`focus`), after typing (`typed`) and, where one opens, with its popup open (`popup-open`, then `popup-open-2` for a second trigger). [The fix summary](evidence/input-group/summary.md) and [the baseline summary](evidence/input-group/baseline/summary.md) link every pair in all four combinations.

## Scripted steps

The same steps ran on both sites for each of the 14 shared previews in all four combinations, 56 runs on each site ([`interactions.json`](evidence/input-group/interactions.json)):

- Hover changed nothing on either site.
- Tab from just before each example reached the same control on both.
- Typing "Hello 123" gave the same value on both sites and moved neither the preview nor the page. In Custom Input, four more lines grew the textarea from 112px to 168px on the reference and from 108px to 169px on RemixCN at 1280. RemixCN's starts 4px shorter because its `sm` button is 28px tall, as [below](#still-open-the-shared-look) says.
- A press on each example's first addon focused its control on both sites.
- In Button, the info popover opened as a dialog with the same text on both sites. Escape closed it, and focus went back to the trigger. On the reference, that's the focusable wrapper around its button.
- In Dropdown, the script opened both menus in turn. "More" showed Settings, Copy path and Open location on both sites, and "Search In..." showed Documentation, Blog Posts and Changelog on both. After each, Escape closed the menu and focus went back to its trigger on both. Their screenshots are `popup-open` and `popup-open-2`.
- The script counts only the animations on the example and on a popup it opened. Spinner's and RTL's spinners turn once a second on both sites, and no other example animates while typing. Opening a menu or the popover fades it in over 100ms on both, with the trigger's color changes: 150ms on the reference and 100ms on RemixCN. Where RemixCN's record lists none, the fade most likely ended before the script's first frame.
- None of the reference's examples has a form or a submit button, so there was no submit to compare. RemixCN's own In a card and Search form send their named fields, which the preview's status line names, and their reset buttons empty them; their `submitted` and `reset` pairs show RemixCN alone.
- RemixCN's own Custom control is an incomplete result: the script's step that presses an addon timed out in every run, on all four combinations, since its group has a native select and no addon. The script now skips that step where a group has no addon, so a later run records the example's other steps. It has no reference counterpart.
- The focus ring differs, as [below](#kept-on-purpose-remix-or-accessibility) says.

## Fixed

1. **Examples and their order.** The lead is the reference's search field with its result count. inline-start, inline-end, block-start, block-end, Icon, Text, Button, Kbd, Dropdown, Spinner, Textarea, Custom Input and RTL follow, as on the reference. Eight were missing before: the four alignments, Text, Dropdown, Spinner and RTL. Icon, Button, Kbd, Textarea and Custom Input had RemixCN's own content. RemixCN's own examples follow the reference's, and every earlier example keeps its link.
2. **Width.** The examples now take the reference's widths: 20rem for the lead, 28rem for Textarea, and 24rem for the rest. Before, the lead was 512px wide at 1280.
3. **The Button example's notice.** In this batch's first fix capture, its "Your connection is not secure." popover showed over the page before anything opened it. Its style set a `display`, which beats the browser's rule that hides a closed popover. It now opens only from its trigger. [`input-group-example.test.browser.tsx`](../../registry/examples/input-group-example.test.browser.tsx) keeps that popover and the Dropdown example's menus closed until a trigger opens them.

## Kept on purpose: Remix or accessibility

1. **Names.** Most of the reference's controls have no label: only their placeholder names them, and the Button example's middle field has no name at all. RemixCN names each with `aria-label` and keeps the placeholder.
2. **Icons.** Decorative icons are hidden from assistive technology. The reference exposes them as unnamed images.
3. **The info button.** The reference wraps its popover trigger in a focusable element, so Tab stops twice on it. RemixCN's is one button, named "Connection", with one Tab stop. Its favorite button is named and says whether it's pressed.
4. **Menu triggers.** The Dropdown example's triggers are Input Group buttons that open the menu, so their `data-slot` is `button` rather than `dropdown-menu-trigger`.
5. **Custom Input.** The reference uses a React autosize library. RemixCN's textarea grows with its text through `field-sizing: content` where the browser supports it.
6. **Focus ring.** The reference draws a 3px ring with a box shadow. RemixCN draws a 2px outline on the group, which stays visible in forced colors (contributor guide, Conventions).
7. **Border tone.** The light border is `rgb(134, 134, 134)` against the reference's `rgb(229, 229, 229)`. That keeps control borders at 3:1 or more ([`theme.test.ts`](../../registry/lib/theme.test.ts), WCAG 2.2 AA).
8. **Fonts.** RemixCN names Inter first, shadcn's default theme font, and loads no font (R-1228), so the capture machine, without Inter, drew the system font. The reference's docs site sets Geist and Noto Sans Arabic for itself.

## Still open: the shared look

This list describes the first batch's build. The [Nova comparison](#nova-comparison) says what #1492 fixed and what's left.

[PR #260](https://github.com/janhesters/remixcn/pull/260) brought the reference's corner radii: 10px on the group and 7px on the small icon buttons. A fresh comparison on that build, as the review asked, finds these differences across the examples and both themes. They belong to the shared styles, which the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks:

- **Height.** The group is 36px tall against 32px, and its control 34px against 32px. The block examples' groups are 72px against 70px.
- **Shadow.** The group has a `shadow-xs`, `0 1px 2px` at 5% black, that the reference doesn't have.
- **`sm` buttons.** In Block End, Textarea, Custom Input and RTL, the `sm` buttons are 28px tall with an 8px radius against the reference's 32px and 10px. The reference's Input Group gives `sm` no measures of its own, so its button keeps Button's default size. RemixCN passes `sm` on to Button, whose `sm` is Nova's 28px since #260. Before #260, both were 32px.
- **Addons.** The inline addons have no block padding against 6px, so they're 16px tall against 28px.
- **Small icons.** The icons in the small buttons are 12px or 14px against 16px.
- **Kbd.** Its radius is 6px against 5px. [#307](https://github.com/janhesters/remixcn/pull/307)'s Kbd sizes left it as it was: the key reads the theme's `--radius-sm`, and the Kbd page records the same difference for the default look.
- **Field spacing.** Field's gap is 12px against 8px, and the gap between the block examples' fields is 28px against 20px.
- **Colors.** The addons' and icons' gray is `rgb(110, 111, 111)` against `rgb(115, 115, 115)`, the contrast fix #260 keeps. Text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, shadcn's Neutral value, which #260 keeps.

At 390 the reference's preview leaves less room for the example than RemixCN's, because the preview's own padding differs. The docs renderer owns that, not this batch.
