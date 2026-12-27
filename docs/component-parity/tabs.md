# Tabs

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a list that wraps on a phone, Shift+Tab and the vertical arrow keys (row 82), and the 2px border of the Card inside.

**Its own batch.** RemixCN's Tabs page now shows the reference's lead preview and five examples, in its order and with its text and cards, and its list and tabs take Nova's sizes. What still differed then was the shared look and two keyboard rules. The radius and colors belong to the shared styles, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies once #260 lands, and the cards inside the lead and RTL panels belong to Card's row in [#244](https://github.com/janhesters/remixcn/issues/244). The keyboard rules have their reasons below. The row stayed Pending then until that sweep. Since then, [#1488](#nova-comparison) matched the tab's height, cursor and disabled item, and a vertical list takes both pairs of arrow keys.

## Nova comparison

[#1488](https://github.com/janhesters/remixcn/issues/1488) compared Tabs with shadcn's Nova again, for its tabs' height, their press area, and the disabled tab. [`summary.md`](evidence/menus/1488/summary.md#tabs-steps) has every reading, on shadcn's live page (`dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`), and in the RemixCN builds of `50ad1aae5`, before, and `bb8444bd2`, after. [`batches/1488/`](batches/1488/README.md) reproduces it. Each picture shows shadcn's page, before and after side by side at one scale: the lead and Vertical, and the disabled tab after Arrow Right.

| 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- |
| [picture](evidence/menus/1488/pairs/tabs-desktop-light.webp) | [picture](evidence/menus/1488/pairs/tabs-desktop-dark.webp) | [picture](evidence/menus/1488/pairs/tabs-phone-light.webp) | [picture](evidence/menus/1488/pairs/tabs-phone-dark.webp) |

### What changed

| Recorded as | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Row 17, `tabs-66412` | Arrow Right from Home, in Disabled | The disabled tab | Stays on Home | The disabled tab |
| Row 17, `tabs-f7d2a`, `tabs-0c81e` | The disabled tab's focus | A ring | Takes no focus | An outline |
| Row 17 | Enter and a click on it | Home stays selected | Home stays selected | Home stays selected |
| Row 17 | It without JavaScript | `aria-disabled` | `disabled` | `disabled` |
| Row 35, `tabs-4219e` | A horizontal tab's height | 25px | 26px | 25px |
| `tabs-24619` | How far a press reaches a tab past its box, in RTL | 4px above and below | 1px above | 4px above and below |
| `tabs-b628e` | The same beside a vertical tab | 0 to 3px at its end | 0 | 3px at its end and 4px at its start |
| `tabs-32812`, `tabs-2f5a0` | Arrow Right in Vertical | The next tab | Nothing | The next tab |
| Row 15, `tabs-3cfe2` | Cursor over a tab | default | pointer | default |

A press 1px inside the lead list's top or bottom edge selects the tab beside it now, at 1280 with the mouse and at 390 with a finger. On shadcn's page, the mouse does so at the bottom edge only. [`pages.md`](evidence/menus/1488/pages.md#tab-height) reads the same 25px and the default cursor on Code Block's, Collapsible's and Message Scroller's pages.

### What still differs

| Difference | Decision | Why | Owner |
| --- | --- | --- | --- |
| Arrow Up and Down move through a vertical list, and shadcn's ignore them | Keep | The keys follow the direction the tabs run in, as ARIA's tabs pattern describes ([row 82](prior-decisions.md#decisions)). Left and Right now work too | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| Shift+Tab comes back to the selected tab, and shadcn's to the last one focused | Keep | ARIA's tabs pattern ([row 82](prior-decisions.md#decisions)) | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| The lead's root and panel are 2px taller (`tabs-afab7`, `tabs-c9330`, `tabs-2f4af`, `tabs-bd9d9`) | Open | The Card in the panel draws its edge as a border, against a ring | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| A vertical tab is 90px wide, against 101px | Keep | RemixCN names Inter and loads no font ([row 9](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus shows as a 2px outline, against a 3px ring | Keep | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| In forced colors, a disabled tab takes the system's gray text color, and shadcn's keeps the usual one | Keep | A reader with forced colors still sees that it's disabled, as before | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| Text is `rgb(10, 10, 10)` in light, against `rgb(0, 0, 0)` | Keep | shadcn's docs site overrides Neutral's own `--foreground`, which RemixCN draws | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

## Capture inputs

| Input | After the fix | Baseline |
| --- | --- | --- |
| Captured | 3 December 2026, 18:09 Europe/Zurich, by `bun run parity:capture tabs --examples lead,line,vertical,disabled,icons,rtl,icon-only,automatic` and [the batch's script](batches/248/README.md) | 3 December 2026, 18:18 Europe/Zurich, every example |
| Reference | https://ui.shadcn.com/docs/components/base/tabs, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, uncustomized Base UI view (`base-nova`, Lucide), in a fresh context | The same |
| RemixCN | The Pages build of commit `f74515d3ccac74422b817145680128b4a4a26207`, rebased on main's `d0574af`, from `bun run build:site` and `bun run preview:site`, at http://localhost:4461/docs/components/tabs/ | https://remixcn.com/docs/components/tabs/, the deployed site, the deployment of main's `d0574af`, last modified Thu, 03 Dec 2026 15:54 GMT, the same before and after the baseline |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |

The evidence after the fix is in [`evidence/tabs/`](evidence/tabs/): [`summary.md`](evidence/tabs/summary.md) with every pair, [`capture.json`](evidence/tabs/capture.json) with every measured value, and [`interactions.json`](evidence/tabs/interactions.json) with every scripted step, with the [pairs](evidence/tabs/interaction-pairs/) of hovered, focused, keyboard-selected and pointer-selected tabs. The baseline is in [`evidence/tabs/baseline/`](evidence/tabs/baseline/), with its own [summary](evidence/tabs/baseline/summary.md).

## Example inventory

| Reference | Before | After | Pairs at 1280 in light, at rest | At 390 in dark | Scripted states at 1280 |
| --- | --- | --- | --- | --- | --- |
| Lead preview: Overview, Analytics, Reports, Settings, each with a card | Basic: Invoices and Quotes | Lead preview: `TabsDemo` | [rest](evidence/tabs/pairs/lead-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/lead-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/lead-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/lead-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/lead-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/lead-desktop-pointer-selected.webp) |
| Line | Line, with RemixCN's labels | Line | [rest](evidence/tabs/pairs/line-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/line-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/line-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/line-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/line-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/line-desktop-pointer-selected.webp) |
| Vertical | Vertical, with panels | Vertical | [rest](evidence/tabs/pairs/vertical-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/vertical-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/vertical-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/vertical-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/vertical-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/vertical-desktop-pointer-selected.webp) |
| Disabled | Disabled, with both of shadcn's disabled examples | Disabled | [rest](evidence/tabs/pairs/disabled-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/disabled-mobile-dark-rest.webp) | [focus](evidence/tabs/interaction-pairs/disabled-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/disabled-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/disabled-desktop-pointer-selected.webp) |
| Icons | With icons, with RemixCN's labels | With icons | [rest](evidence/tabs/pairs/icons-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/icons-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/icons-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/icons-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/icons-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/icons-desktop-pointer-selected.webp) |
| RTL | **Missing** | RTL | [rest](evidence/tabs/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/rtl-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/rtl-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/rtl-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/rtl-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/rtl-desktop-pointer-selected.webp) |
| None | Icon only | Icon only (RemixCN only) | [rest](evidence/tabs/pairs/icon-only-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/icon-only-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/icon-only-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/icon-only-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/icon-only-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/icon-only-desktop-pointer-selected.webp) |
| None | Automatic | Automatic (RemixCN only) | [rest](evidence/tabs/pairs/automatic-desktop-light-rest.webp) | [rest](evidence/tabs/pairs/automatic-mobile-dark-rest.webp) | [hover](evidence/tabs/interaction-pairs/automatic-desktop-hover.webp), [focus](evidence/tabs/interaction-pairs/automatic-desktop-focus.webp), [keyboard](evidence/tabs/interaction-pairs/automatic-desktop-keyboard-selected.webp), [pointer](evidence/tabs/interaction-pairs/automatic-desktop-pointer-selected.webp) |
| None | Variants alignment, Multiple, With content, Line with content, With input and button | Removed; their links land on the lead preview or Line | The [baseline](evidence/tabs/baseline/summary.md) has their pairs | | |

The reference's order holds: its six come first. Icon only and Automatic follow, since RemixCN's own docs describe them, and Automatic is the one example of `activateOnFocus`. The five removed examples had no counterpart; their behavior stays in the component's tests and the disclosure fixture. Their published links still work: `#example-basic`, `#example-multiple`, `#example-with-content` and `#example-with-input-and-button` land on the lead preview, and `#example-variants-alignment` and `#example-line-with-content` on Line, also without JavaScript.

## Findings

Each finding is a measurement in the evidence. It held in both themes and both windows unless it says otherwise.

1. **Examples (fixed).** Before, RemixCN led with Basic, had no RTL example, showed its own labels, and listed eight examples the reference doesn't have. Now the lead preview and the five examples match the reference's tabs, labels, disabled tab, icons and cards, in its order, and the RTL example is in Arabic, right to left.
2. **Sizes (fixed).** Before, RemixCN's list was 36px tall and its tabs 30px with 4px by 8px padding, Vega's measures. Now the list is 32px with 3px padding and the tabs have 2px by 6px padding and 6px icon gaps, as in `style-nova.css`. A horizontal tab is 26px tall where the reference's is 25px: the reference forces each tab to 1px less than its fixed-height list, so its 20px line overflows by a pixel, while RemixCN's list keeps a minimum height so labels can wrap at 320px. With icons, both sites pad the tab 6px on each side.
3. **Radius and colors (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** The list's radius is 6px on RemixCN and 10px on the reference, a tab's 4px against 8px. In light mode, the selected label is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and the list's text `rgb(110, 111, 111)` against `rgb(115, 115, 115)`. The theme's radius and color tokens are #232's.
4. **Cards ([#244](https://github.com/janhesters/remixcn/issues/244)).** The lead and RTL panels each hold a Card. RemixCN's is 28px taller, from Card's 24px padding where Nova's is 16px.
5. **Type.** The reference uses Geist at 15px, RemixCN the system font stack at 16px, so the labels are a little narrower on RemixCN: the lead's list is 276px wide against 305px. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and loads no font.
6. **Keyboard.** In the lead preview, Line, Icons and RTL, every scripted step up to leaving the list gave the same result on both sites: Tab enters the list at the selected tab, the arrow key moves focus without selecting (ArrowLeft in right-to-left text), Enter and Space select, Home and End jump to the ends, and Tab leaves the list, into the panel where it can take focus. Three rules differ:
   - **Coming back with Shift+Tab.** After Space selects the last tab and Home moves focus to the first, Tab leaves and Shift+Tab comes back. The reference returns to the first tab, the last one focus was on, in every example but Disabled, where that tab is also the selected one. RemixCN returns to the selected tab, as ARIA's tabs pattern describes and as its roving focus's `resetOnLeave` does.
   - **A vertical list.** The reference's Vertical list moves with ArrowRight and ignores ArrowDown, since Base UI marks its list `data-orientation="horizontal"` while the root is vertical. RemixCN's list says `aria-orientation="vertical"` and moves with ArrowDown and ArrowUp, as ARIA's tabs pattern describes for a vertical list. **Fixed since by [#1488](#nova-comparison):** the list moves with Arrow Right and Arrow Left too, and keeps Arrow Down and Arrow Up.
   - **A disabled tab.** On the reference, ArrowRight from Home focuses the disabled tab, which Base UI keeps reachable with `aria-disabled="true"`. RemixCN's disabled tab is a native `disabled` button, so the arrow keys skip it and focus stays on Home. Neither site selects it, by keyboard or pointer. RemixCN's other composite widgets, such as Accordion, skip disabled items the same way; whether they keep it or follow Base UI is one decision across the batches. **Fixed since by [#1488](#nova-comparison):** the arrow keys reach the disabled tab, which still selects nothing.
7. **Pointer.** Hovering an unselected tab turns its label from 60% to full foreground on both sites. A click selects the tab and leaves no focus ring on both. The disabled tab's cursor is `not-allowed` on RemixCN and `default` on the reference; a tab's cursor is `pointer` on RemixCN, from its disabled-state and button conventions. **Fixed since by [#1488](#nova-comparison):** both cursors are the reference's `default`.
8. **Focus ring.** The reference draws a 3px ring shadow and a 1px outline, RemixCN the theme's 2px outline, which forced colors keep. The shared styles own that choice, and the sweep in #410 checks it.
9. **Structure and names.** Both render a `tabs` root, a `tablist` of `tab` buttons with `aria-selected`, and `tabpanel`s named by their tabs, with the same `data-slot` and `data-orientation` attributes. RemixCN names each list with `aria-label`, such as "Project", since no heading says what the tabs are for. Base UI adds `aria-disabled="false"` to every tab. At rest, before any key is pressed, the docs page shows RemixCN's lead with every tab at `tabindex="-1"`, where the other examples have their selected tab at `0`; the deployed site's lead shows the same. Roving focus checks the tab stop again before Tab moves focus, so the keyboard still enters at the selected tab, as the focus order in [`capture.json`](evidence/tabs/capture.json) shows.

## Checks that don't apply

- Icon only and Automatic have no reference counterpart, so they're measured on RemixCN only.
- Tabs open no panel the shared capture could open, so its open and closed states don't apply. The batch's script drives the selection instead.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.
