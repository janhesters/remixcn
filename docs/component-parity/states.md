# Control states and motion

[#1487](https://github.com/janhesters/remixcn/issues/1487) gave RemixCN's shared styles shadcn's own invalid ring, disabled fill, disabled cursors and transition length. This page holds the comparison for 21 components, the check of every component page, and what still differs. It settles the shared part of rows 11, 12, 15 and 16 of the [earlier decisions](prior-decisions.md#decisions).

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-23T05:25:04Z, Chromium 156.0.8078.4, headless |
| Reference | shadcn's live Base UI pages, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | Commit [`332eb139f`](https://github.com/janhesters/remixcn/tree/332eb139f), with [#1481](https://github.com/janhesters/remixcn/issues/1481)'s colors |
| After | Commit [`9c9585619`](https://github.com/janhesters/remixcn/tree/9c9585619), built with `bun run build:site` |
| Windows and themes | 1280×800 and 390×844, light and dark, by `prefers-color-scheme`. All three sites are pictured at one scale |
| Reproduce | [`batches/1487/`](batches/1487/README.md) |

[#1520](https://github.com/janhesters/remixcn/pull/1520), at `72e95aaac`, measured the same deployment at rest, focused and open. It has no record of an invalid or disabled control, a cursor or a transition, so this capture measured those itself. A difference is named by its part and state in [`summary.md`](evidence/states/1487/summary.md), such as `input: Invalid, rest`.

## Pictures

Each one shows shadcn, before and after beside each other, for each part and state: at rest, with keyboard focus, invalid, checked and disabled. A state that shadcn's page doesn't show was set on all three sites with the same attribute. These controls open nothing in the states changed here. [`summary.md`](evidence/states/1487/summary.md#overlays) also lists how the overlay behind Dialog, Alert Dialog, Sheet and Drawer fades in.

| Component | Pictures |
| --- | --- |
| Button | [1280×800 light](evidence/states/1487/pairs/button-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/button-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/button-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/button-mobile-dark.webp) |
| Input | [1280×800 light](evidence/states/1487/pairs/input-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/input-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/input-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/input-mobile-dark.webp) |
| Textarea | [1280×800 light](evidence/states/1487/pairs/textarea-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/textarea-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/textarea-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/textarea-mobile-dark.webp) |
| Input Group | [1280×800 light](evidence/states/1487/pairs/input-group-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/input-group-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/input-group-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/input-group-mobile-dark.webp) |
| Input OTP | [1280×800 light](evidence/states/1487/pairs/input-otp-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/input-otp-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/input-otp-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/input-otp-mobile-dark.webp) |
| Select | [1280×800 light](evidence/states/1487/pairs/select-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/select-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/select-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/select-mobile-dark.webp) |
| Native Select | [1280×800 light](evidence/states/1487/pairs/native-select-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/native-select-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/native-select-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/native-select-mobile-dark.webp) |
| Combobox | [1280×800 light](evidence/states/1487/pairs/combobox-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/combobox-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/combobox-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/combobox-mobile-dark.webp) |
| Checkbox | [1280×800 light](evidence/states/1487/pairs/checkbox-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/checkbox-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/checkbox-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/checkbox-mobile-dark.webp) |
| Radio Group | [1280×800 light](evidence/states/1487/pairs/radio-group-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/radio-group-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/radio-group-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/radio-group-mobile-dark.webp) |
| Switch | [1280×800 light](evidence/states/1487/pairs/switch-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/switch-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/switch-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/switch-mobile-dark.webp) |
| Toggle | [1280×800 light](evidence/states/1487/pairs/toggle-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/toggle-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/toggle-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/toggle-mobile-dark.webp) |
| Badge | [1280×800 light](evidence/states/1487/pairs/badge-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/badge-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/badge-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/badge-mobile-dark.webp) |
| Tabs | [1280×800 light](evidence/states/1487/pairs/tabs-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/tabs-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/tabs-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/tabs-mobile-dark.webp) |
| Accordion | [1280×800 light](evidence/states/1487/pairs/accordion-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/accordion-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/accordion-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/accordion-mobile-dark.webp) |
| Slider | [1280×800 light](evidence/states/1487/pairs/slider-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/slider-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/slider-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/slider-mobile-dark.webp) |
| Calendar | [1280×800 light](evidence/states/1487/pairs/calendar-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/calendar-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/calendar-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/calendar-mobile-dark.webp) |
| Field | [1280×800 light](evidence/states/1487/pairs/field-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/field-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/field-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/field-mobile-dark.webp) |
| Label | [1280×800 light](evidence/states/1487/pairs/label-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/label-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/label-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/label-mobile-dark.webp) |
| Spinner | [1280×800 light](evidence/states/1487/pairs/spinner-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/spinner-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/spinner-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/spinner-mobile-dark.webp) |
| Date Picker | [1280×800 light](evidence/states/1487/pairs/date-picker-desktop-light.webp) · [1280×800 dark](evidence/states/1487/pairs/date-picker-desktop-dark.webp) · [390×844 light](evidence/states/1487/pairs/date-picker-mobile-light.webp) · [390×844 dark](evidence/states/1487/pairs/date-picker-mobile-dark.webp) |

RemixCN names Inter and loads no font, so the captured machine draws its text in its own sans-serif. Its text and sizes belong to other issues.

## What changed

[`summary.md`](evidence/states/1487/summary.md) lists every changed value and [`states.json`](evidence/states/1487/states.json) every reading.

| Row | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| 11 | Ring of an invalid control, light | 3px, rgb(230, 0, 10) at 20% | None | The same as shadcn |
| 11 | Ring of an invalid control, dark | 3px, rgb(255, 100, 103) at 40% | None | The same as shadcn |
| 11 | Border of an invalid control, dark | Half the destructive color | The whole color | The same as shadcn. An Input Group, a Badge and a Toggle keep the whole color, as shadcn's do |
| 12 | Color changes of controls | 150ms, `cubic-bezier(0.4, 0, 0.2, 1)` | 100ms, `cubic-bezier(0, 0, 0.2, 1)` | The same as shadcn |
| 15 | Cursor of a disabled control | Default, and not-allowed on Textarea, Select, Switch and Input OTP | Not-allowed | The same as shadcn, apart from the parts listed below |
| 16 | Fill of a disabled text field | `--input` at 50% in light and 80% in dark | None | The same as shadcn |
| 16 | A disabled Input Group | The whole group dims to 50% and fills | Only its addons and control dimmed | The same as shadcn |
| 16 | The input or textarea in it | Dims again inside the group, so its text paints at 25% | 50% | The same as shadcn |
| 16 | The addons in it | Dim with the group only, at 50% | 50% | The same as shadcn |
| 15 | Cursor over a disabled textarea in it | Not-allowed | Not-allowed | The same as shadcn |

- **Buttons, menu items and other widgets take no fill.** `disabledField` holds the fill, apart from `disabledState`.
- **An Input Group marked twice dims its addons once.** `data-disabled="true"` dims only the addons, such as while a check runs. shadcn's rule dims them again, to 25%, when the control is disabled too. No page of shadcn's marks a group that way, and RemixCN's own examples do, so RemixCN's addons stay at 50%, as in every disabled group of shadcn's pages.
- **Popups and dialogs still open in 100ms, and Item's colors still change in 100ms**, as shadcn's do. They take two thirds of `--duration-fast`, so an app that sets the token changes both.
- **More contrast.** An invalid border is the whole destructive color in both themes for readers who ask for more contrast.
- **Forced colors** drop the ring and keep the border and the focus outline. **Reduced motion** stops every change.
- **Size and press areas** don't change: the ring is a shadow and takes no room.

[`test/control-states.test.e2e.ts`](../../test/control-states.test.e2e.ts) checks these as the browser paints them, with the pointer, the keyboard, a form and a phone's touch.

## Every component page

[`catalog.md`](evidence/states/1487/catalog.md) reads the length of each color change and the cursor over each control on all 66 component pages, built from the same commits. 2,770 parts changed color over 100ms before. After, 47 do, all of them Item, which takes 100ms at shadcn too, on the Item, Progress, Select and Spinner pages. The 200ms of Message Scroller's button didn't change. shadcn's Sidebar and Typography pages show no live preview, so their rows read the demos' own pages, `/view/base-nova/sidebar-demo` and `/view/new-york-v4/typography-demo`.

## What still differs

This is what the comparison found. [#1490](button.md#nova-measures-1490) settled the pointer over Button, on 48 pages, after it, and the component batches and [the family comparisons](batches/1547/README.md) settled every row below: an "until" names the change that removed the difference, and "Kept" where it's on purpose. Button's hover look after a tap came up later: [#1633](batches/1633/README.md) and [#1653](batches/1653/README.md) removed it, [#1657](batches/1657/README.md) and [#1658](batches/1658/README.md) did the same for Item's links and Questionnaire's choices, [#1635](batches/1635/README.md) kept an invalid Select's border red while it's pressed, and [#1659](batches/1659/README.md) cleared Select's focus mark after a tap outside. [What's still open](batches/1660/README.md#still-open) lists the rest.

| Difference | Where | Why it stays | Owner |
| --- | --- | --- | --- |
| The pointer shows over a control that works, against the default cursor | Accordion and Tabs, until [#1488](accordion.md#nova-comparison) removed it | Each component sets it itself | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| The same | Calendar, until [#1503](calendar.md#nova-comparison) removed it | The same | [#1503](https://github.com/janhesters/remixcn/issues/1503) |
| The same | Navigation Menu, until [#1505](navigation-menu.md#nova-comparison) removed it | The same | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| The same | Sidebar, until [#1507](sidebar.md#nova-comparison) removed it. Links keep the pointer on both sites | The same | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| The same | Bubble, until [#1511](bubble.md#nova-comparison) removed it | The same | [#1511](https://github.com/janhesters/remixcn/issues/1511) |
| The same | Trace and Marker, until [#1515](trace.md#nova-comparison) removed it | The same | [#1515](https://github.com/janhesters/remixcn/issues/1515) |
| The same | Attachment's trigger, until [#1528](attachment.md#nova-comparison) removed it | The same | [#1528](https://github.com/janhesters/remixcn/issues/1528) |
| The same, and not-allowed over its disabled input and chips | Combobox, until [#1496](combobox.md#nova-measures-1496) removed them | The same | [#1496](https://github.com/janhesters/remixcn/issues/1496) |
| Not-allowed over a disabled control, against the default cursor | Slider, until [#1501](slider.md#nova-comparison) removed it | The same | [#1501](https://github.com/janhesters/remixcn/issues/1501) |
| The same | Calendar's arrows, until [#1503](calendar.md#nova-comparison) removed it | The same | [#1503](https://github.com/janhesters/remixcn/issues/1503) |
| The trigger changes at once, against 150ms. It has no focus border or shadow to fade | Accordion, until [#1488](accordion.md#nova-comparison) gave it 150ms | The component's own style | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| Its buttons' colors change over 150ms, against at once | Sidebar, until [#1507](sidebar.md#nova-comparison) made them change at once | The component's own style | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| Its rail moves on `cubic-bezier(0.4, 0, 0.2, 1)`, against `linear`, both over 150ms | Sidebar, until [#1507](sidebar.md#nova-comparison) made it `linear` | The component's own style, also in [Sidebar 03's record](../block-parity/sidebar-03.md#differences-that-remain) | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| The backdrop fades in 100ms, against 150ms | Sheet, and Sidebar's drawer on a phone, until [#1506](sheet.md#nova-comparison) fixed it | Sheet shares Dialog's backdrop, which takes 100ms at shadcn too. [Sidebar 03's record](../block-parity/sidebar-03.md#differences-that-remain) found it first | [#1506](https://github.com/janhesters/remixcn/issues/1506) |
| The backdrop fades on `cubic-bezier(0, 0, 0.2, 1)`, against `ease`, both over 100ms | Dialog, Alert Dialog, until [#1585](batches/1585/README.md) gave it shadcn's curve | They share one backdrop | [#1585](https://github.com/janhesters/remixcn/issues/1585) |
| The backdrop fades in 400ms on `cubic-bezier(0, 0, 0.2, 1)`, against 450ms on `cubic-bezier(0.32, 0.72, 0, 1)` | Drawer, until [#1586](batches/1586/README.md) gave it shadcn's time and curve | The component's own style | [#1586](https://github.com/janhesters/remixcn/issues/1586) |
| A disabled button dims only itself, to 50% under the default cursor. shadcn dims and fills the whole group for it, so the button paints at 25% and the enabled text beside it at 50%, and shows the addon's text cursor | Input Group | The enabled text stays readable, such as in a composer whose Send button waits for text | [Kept in #1492](input-group.md#nova-comparison) |
| A booked day isn't dimmed | Calendar, until [#1503](calendar.md#nova-comparison) dimmed it | The component's own style | [#1503](https://github.com/janhesters/remixcn/issues/1503) |
| A disabled radio and disabled chips are dimmed, against not at all | Radio Group, Combobox | RemixCN's look disabled, and shadcn's look the same as enabled ones | [Kept in #1500](radio-group.md#nova-comparison) and [#1496](combobox.md#nova-measures-1496) |
| A small shadow, black at 5% | Textarea, Input Group, Input OTP, Select, Native Select, Combobox, Toggle, until each one's Nova change removed it | A leftover of the former style ([row 23](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| A 2px outline shows focus, against a 3px ring | Every control | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | Kept in [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1478](https://github.com/janhesters/remixcn/issues/1478) and [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Primary fills are rgb(23, 23, 23) in light, against black | Button, Checkbox, Radio Group, Switch, Badge | shadcn's docs site paints its own theme ([row 8](prior-decisions.md#decisions)) | Kept in [#1477](https://github.com/janhesters/remixcn/issues/1477) and [#1479](https://github.com/janhesters/remixcn/issues/1479) |
