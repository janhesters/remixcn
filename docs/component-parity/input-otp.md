# Input OTP

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: one native input behind the slots (row 48), a form that works (row 50), and spoken error messages (row 90).

**Its own batch.** Before #253, the public RemixCN page had no RTL example, and its lead and Form showed other content. Its other examples added labels and hints the reference doesn't show. #253 ports the reference's examples in its order and drops those labels and hints, keeping accessible names. Separator, Controlled, Digits Only and the Form now behave as the reference's do; RemixCN's tests drive the states they had before in a fixture of their own. One difference stays on purpose: the Form's Verify sends the code. On the build with #260's shared styles, the slots' corner radius and the Form's Resend Code button match the reference too. Since [#1497](https://github.com/janhesters/remixcn/issues/1497), so do the slot size, the space around separators, the missing shadow, the caret and the cursor: see the [Nova comparison](#nova-comparison). On the build with [#306](https://github.com/janhesters/remixcn/pull/306)'s Card, the Form's card has the reference's 16px padding and muted footer band too; it draws a 1px border where the reference draws a 1px ring, which Card's row in [#244](https://github.com/janhesters/remixcn/issues/244) records. The row stayed Pending then for the differences other issues own, such as the focus outline and the font.

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

## Nova comparison

[#1497](https://github.com/janhesters/remixcn/issues/1497) compared Input OTP with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1571](https://github.com/janhesters/remixcn/pull/1571)). The other sections date from the first batch.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T15:47:16.560Z` |
| Reference | https://ui.shadcn.com/docs/components/base/input-otp, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. Its slots are the pinned [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css#L682-L700)'s |
| RemixCN | Static builds of `e5aedfb51`, main with [#1482](https://github.com/janhesters/remixcn/issues/1482)'s frames, before, and `a99250ccd`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1497/`](batches/1497/README.md) |

[`summary.md`](evidence/input-otp/1497/summary.md) lists every value that changed or still differs, and [`input-otp.json`](evidence/input-otp/1497/input-otp.json) every reading. Each picture shows the reference, before and after side by side at one scale. The first two rows show the codes in one font. The Form stands in its own page, and shadcn's loads Geist.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest, all ten codes | [picture](evidence/input-otp/1497/pairs/rest-desktop-light.webp) | [picture](evidence/input-otp/1497/pairs/rest-desktop-dark.webp) | [picture](evidence/input-otp/1497/pairs/rest-mobile-light.webp) | [picture](evidence/input-otp/1497/pairs/rest-mobile-dark.webp) |
| Focused: empty, half typed, full and invalid | [picture](evidence/input-otp/1497/pairs/states-desktop-light.webp) | [picture](evidence/input-otp/1497/pairs/states-desktop-dark.webp) | [picture](evidence/input-otp/1497/pairs/states-mobile-light.webp) | [picture](evidence/input-otp/1497/pairs/states-mobile-dark.webp) |
| The Form in the page | [picture](evidence/input-otp/1497/pairs/form-desktop-light.webp) | [picture](evidence/input-otp/1497/pairs/form-desktop-dark.webp) | [picture](evidence/input-otp/1497/pairs/form-mobile-light.webp) | [picture](evidence/input-otp/1497/pairs/form-mobile-dark.webp) |

### What changed

Row numbers are those of the [earlier decisions](prior-decisions.md#decisions), and the IDs are the [recorded comparison](style-differences.md)'s, without their `input-otp-` prefix. Every value is the same at both sizes and in both themes, unless a row says otherwise.

| Row or ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 24, `a9d8d`, `18594` | Slot | 32×32px | 36×36px | 32×32px |
| 24 | Room between two groups | 16px, the separator | 32px | 16px |
| 24 | Six slots in one group | 192px wide | 216px | 192px |
| 24 | Three groups of two: Separator and Invalid | 224px wide | 280px | 224px |
| 24 | Two groups of three: Disabled and Alphanumeric | 208px wide | 248px | 208px |
| 24 | Four Digits | 128px wide | 144px | 128px |
| 24, `bf080` | Slot's shadow | None | Black at 5%, 0 1px 2px | None |
| 23 | What fades over 150ms | Text and border | Text, border and shadow | Text and border |
| `4de73`, `e0a90` | Outer edge of an invalid group's first slot | Red | Gray | Red |
| 15 | Cursor of the slots, which another element inside the code inherits | Text, and default when disabled | The browser's choice | Text, and default when disabled |
| 23 | Caret in the first slot | 15.5px from the left, every 1.25s | 18px, every second | 15.5px, every 1.25s |
| None | Form: slot, in the same width | 44×48px | 42.7×48px | 44×48px |
| None | Form: dash, and the room between the groups | 24px, 40px | 16px, 48px | 24px, 40px |
| 22 | Form: icon of Resend Code | Lucide's | Drawn by hand | Lucide 0.474.0's |
| None | Form: the address, and the end of the support line | Muted, no period | Dark, a period | Muted, no period |

In the same font, nine of the ten codes paint every pixel as Nova's do at rest. Invalid differs in 4 pixels.

A code too wide for its place still wraps between its groups, and its lines then stand 8px apart. shadcn's doesn't wrap.

### Pointer, touch and keys

- **Presses.** The same area takes a press as in Nova at rest. A click or tap focuses the code from its middle, one pixel inside each edge and its dash, on every example but the disabled one. shadcn's misses one of six taps on the phone's Form, where the last slot is cut off, and one of five clicks on its right-to-left code at 1280.
- **Keys.** Typing `12a3`, then `456`, moving Left twice, typing over a digit, Backspace and pasting `654321` leave the same digits and the same active slot on both sites.
- **Phone.** The Form's code shrinks to 31px slots and stays inside its card, which is as wide as shadcn's. shadcn's keeps 44px and runs past the card's edge, which cuts off its last slot.

### What stays different

| Row or ID | Difference | Why | Owner |
| --- | --- | --- | --- |
| 5 | The active slot shows a 2px outline, against a 3px ring. The focused codes differ from Nova in 1,472 to 1,680 pixels, all from it | Forced colors keep outlines and drop shadows: there, RemixCN's active slot has a solid outline and shadcn's has none | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| None | Pasting `123-456` gives 123456. shadcn's refuses the whole paste | Codes are often sent with a dash | Kept here |
| 50 | The Form's Verify sends the code. shadcn's sends nothing | [A Remix form works](#kept-on-purpose-remix-or-accessibility) with and without JavaScript | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| None | The caret stands still with reduced motion. shadcn's blinks | It follows the reader's setting | Kept here |
| None | In the Form's own card, a slot is 43.7px wide against 44px at 1280 | [Card](card.md) draws a 1px border inside its width, where shadcn's draws a ring outside it | Kept with Card |
| `c8f11`, `ad363` | The Form's two links take presses on 17px of height, against 20px | Geist is taller. With one font on both pages, the links are 16px high and take the same presses | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 9 |
| None | A focused code takes presses on 6,369px² against 6,144px² | That is one more row and column of pixels at the edge, 193×33 against 192×32. The slots are the same size, and at rest both take presses on 6,369px² | Kept here |
| 19 | Each code has a name | [Most of shadcn's have none](#kept-on-purpose-remix-or-accessibility) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `a5155` | Cursor over the Form's buttons | Button's | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| 27 | The Form's gaps around the code | Field's | [#1499](https://github.com/janhesters/remixcn/issues/1499) |

## Capture inputs

| Input | Value |
| --- | --- |
| Baseline | 2026-12-03 02:43 Europe/Zurich (`2026-12-03T01:43:53Z`): the live sites. RemixCN at https://remixcn.com/docs/components/input-otp/, last modified Thu, 03 Dec 2026 01:14:09 GMT, still without #253 |
| Fix | 2026-12-04 01:35 Europe/Zurich (`2026-12-04T00:35:58Z`): the Pages build of commit `6054975f`, this branch on main after #260's shared styles, #307's Badge and Kbd sizes and #306's Card landed, from `bun run build:site`, served as GitHub Pages serves it |
| Round 2 | Both captures ran again after review: the earlier ones took the reference's `<noscript>`, which comes before its code in six previews, as the example, so they measured no slots there. The example's root is now the first child of the preview that renders |
| Scripted steps | Round 7, after #260, #307 and #306 landed: 2026-12-04 from 01:34 Europe/Zurich. The baseline ran on the live sites, and the fix on the Pages build of commit `6054975f`. See [`interactions.json`](evidence/input-otp/interactions.json) for each run's time |
| Reference | https://ui.shadcn.com/docs/components/base/input-otp, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` for the baseline and `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` for the fix: the uncustomized Base UI view, in a fresh context without cookies or storage |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each theme was read back from the preview |
| Motion | `prefers-reduced-motion: no-preference` |
| Commits | Commit IDs before `6054975f` name this branch's commits before it was rebased onto main: early on 3 December 2026, after #260 merged that evening, and after #307 merged later that evening. None changed #253's examples or fixtures. The second kept the wait main added to the pressed-slot test, pointed at the fixture's code, and the third kept #307's source credit and comparison entries beside #253's. `22b0af3c` itself is this branch before its history was cleaned into three commits and rebased onto main after [#320](https://github.com/janhesters/remixcn/pull/320), the Dialog, Drawer, Sheet and Sidebar batch, [#418](https://github.com/janhesters/remixcn/pull/418) and [#308](https://github.com/janhesters/remixcn/pull/308), the Checkbox, Radio Group, Switch, Label and Field batch, merged late on 3 December 2026 and early on 4 December. That rebase changed none of #253's examples, nor the components and preview styles they use; #308 dropped the shadow of Checkbox, Radio Group and Switch, which these examples don't use. It kept #320's and #308's source credit and #308's example list for Field beside #253's, and recaptured `docs/images/field/`, whose fixture shows both batches' examples. `6054975f` is this branch rebased onto main again after [#306](https://github.com/janhesters/remixcn/pull/306), the Card, Empty, Separator, Skeleton and Spinner batch, merged on 4 December 2026, keeping #306's source credit and comparison specs beside #253's. Card's new padding and footer changed the Form's card and RemixCN's own In a card example, so this page and `docs/images/input-group/` were captured again on its build. |
| Reproduce | [`batches/253/README.md`](batches/253/README.md); [`batches/253/specs.ts`](batches/253/specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/input-otp/`](evidence/input-otp/):

- [`summary.md`](evidence/input-otp/summary.md) and [`capture.json`](evidence/input-otp/capture.json) hold the fix's screenshot pairs, and the computed styles of the code, its groups, slots and separators. They also hold the HTML, ARIA, `data-slot` and focus order.
- [`baseline/`](evidence/input-otp/baseline/) holds the same for the public site before the fix.
- [`interactions.json`](evidence/input-otp/interactions.json) holds the scripted steps on both sites, in both runs: hover, Tab, the active slot's ring, typing digits, any submit typing caused, Backspace, and the Form's Verify. Their screenshots are in `interaction-pairs/` and `baseline/interaction-pairs/`.

## Example inventory

The reference has a lead preview and 9 examples.

| Reference | Before: public site | After | At 1280 in light: before, after | Scripted at 1280 in light, after | At 390 in dark, after |
| --- | --- | --- | --- | --- | --- |
| Lead preview | InputOTPSimple | InputOTPDemo | [before](evidence/input-otp/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/input-otp/pairs/lead-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/lead-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/lead-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/lead-mobile-dark-rest.webp) |
| Pattern | InputOTPDigitsOnly | InputOTPDigitsOnly | [before](evidence/input-otp/baseline/pairs/pattern-desktop-light-rest.webp), [after](evidence/input-otp/pairs/pattern-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/pattern-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/pattern-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/pattern-mobile-dark-rest.webp) |
| Separator | InputOTPWithSeparator | InputOTPWithSeparator | [before](evidence/input-otp/baseline/pairs/separator-desktop-light-rest.webp), [after](evidence/input-otp/pairs/separator-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/separator-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/separator-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/separator-mobile-dark-rest.webp) |
| Disabled | InputOTPDisabled | InputOTPDisabled | [before](evidence/input-otp/baseline/pairs/disabled-desktop-light-rest.webp), [after](evidence/input-otp/pairs/disabled-desktop-light-rest.webp) |  | [rest](evidence/input-otp/pairs/disabled-mobile-dark-rest.webp) |
| Controlled | InputOTPControlled | InputOTPControlled | [before](evidence/input-otp/baseline/pairs/controlled-desktop-light-rest.webp), [after](evidence/input-otp/pairs/controlled-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/controlled-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/controlled-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/controlled-mobile-dark-rest.webp) |
| Invalid | InputOTPInvalid | InputOTPInvalid | [before](evidence/input-otp/baseline/pairs/invalid-desktop-light-rest.webp), [after](evidence/input-otp/pairs/invalid-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/invalid-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/invalid-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/invalid-mobile-dark-rest.webp) |
| Four Digits | InputOTPFourDigits | InputOTPFourDigits | [before](evidence/input-otp/baseline/pairs/four-digits-desktop-light-rest.webp), [after](evidence/input-otp/pairs/four-digits-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/four-digits-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/four-digits-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/four-digits-mobile-dark-rest.webp) |
| Alphanumeric | InputOTPAlphanumeric | InputOTPAlphanumeric | [before](evidence/input-otp/baseline/pairs/alphanumeric-desktop-light-rest.webp), [after](evidence/input-otp/pairs/alphanumeric-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/alphanumeric-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/alphanumeric-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/alphanumeric-mobile-dark-rest.webp) |
| Form | InputOTPForm | InputOTPForm | [before](evidence/input-otp/baseline/pairs/form-desktop-light-rest.webp), [after](evidence/input-otp/pairs/form-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/form-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/form-desktop-light-typed.webp), [submitted](evidence/input-otp/interaction-pairs/form-desktop-light-submitted.webp) | [rest](evidence/input-otp/pairs/form-mobile-dark-rest.webp) |
| RTL | **Missing** | InputOTPRtl | [before](evidence/input-otp/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/input-otp/pairs/rtl-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/rtl-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/rtl-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/rtl-mobile-dark-rest.webp) |
| None | InputOTPSimple | InputOTPSimple (RemixCN only) | [before](evidence/input-otp/baseline/pairs/simple-desktop-light-rest.webp), [after](evidence/input-otp/pairs/simple-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/simple-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/simple-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/simple-mobile-dark-rest.webp) |
| None | InputOTPMasked | InputOTPMasked (RemixCN only) | [before](evidence/input-otp/baseline/pairs/masked-desktop-light-rest.webp), [after](evidence/input-otp/pairs/masked-desktop-light-rest.webp) | [focus](evidence/input-otp/interaction-pairs/masked-desktop-light-focus.webp), [typed](evidence/input-otp/interaction-pairs/masked-desktop-light-typed.webp) | [rest](evidence/input-otp/pairs/masked-mobile-dark-rest.webp) |

Each pair is shadcn on the left and RemixCN on the right. `rest` is each page as it loads. Where an example has a form, `submitted` and `reset` show it after its submit and reset button. The other scripted pairs show the code after Tab (`focus`) and after typing (`typed`). [The fix summary](evidence/input-otp/summary.md) and [the baseline summary](evidence/input-otp/baseline/summary.md) link every pair in all four combinations.

## Scripted steps

The same steps ran on both sites for each of the 10 shared previews in all four combinations, 40 runs on each site ([`interactions.json`](evidence/input-otp/interactions.json)):

- Hover changed nothing on either site.
- Tab from just before each example reached the code's input on both, or in the Form, its Resend Code button first, as on the reference.
- Typing 123456, or as many digits as the code takes, filled the same slots on both sites, and moved neither the preview nor the page. Disabled takes no typing on either site.
- Typing a whole code submitted nothing on either site, the Form included. Before the fix, RemixCN's Form sent itself as the last digit went in ([baseline](evidence/input-otp/interactions.json)).
- Backspace then removed the last digit on both, leaving 12345.
- In the Form, Verify sent nothing on the reference, since its button belongs to no form, and the card looked as before. On RemixCN, it sends the code, as [below](#kept-on-purpose-remix-or-accessibility) says, and the preview's status line under the card reads "The example's form stayed on this page. It would send code=123456." ([after Verify](evidence/input-otp/interaction-pairs/form-desktop-light-submitted.webp)).
- The script counts only the animations on the example. Both sites fade the active slot's border and ring in: over 150ms on the reference, 100ms on RemixCN.
- The active slot's ring differs, as [below](#kept-on-purpose-remix-or-accessibility) says.

## Fixed

1. **Lead.** It is the reference's six slots holding 123456. Before, it was RemixCN's labeled Simple code.
2. **RTL.** The reference's Arabic code is new: its label sits on the right, and the first slot too.
3. **Form.** It has the reference's text: "Verify your login", the address in the text's own color, "Resend Code", the link for a lost address under the code, Verify and the support link. Its card is the reference's 336px at 1280, and its slots the reference's Nova size, 44px by 48px, with large digits. Typing the code sends nothing, as on the reference. Before, it had RemixCN's own text and 48px by 64px slots, and sent itself once the code was complete.
4. **Separator, Controlled and Digits Only.** Separator starts empty, Digits Only's empty slots are blank, and Controlled shows only the code with its status line below, as on the reference. Before, Separator started with 123456, Digits Only showed `○` placeholders, and Controlled had a Clear button. [`test/fixtures/input-group/otp-states.tsx`](../../test/fixtures/input-group/otp-states.tsx) keeps those states for the end-to-end tests: a filled code, a code cleared from outside, and a form that sends itself.
5. **Labels and hints.** Digits Only has the reference's label. Separator, Disabled, Invalid, Four Digits and Alphanumeric no longer show RemixCN's own labels and hints, as on the reference.
6. **Order.** Pattern, Separator, Disabled, Controlled, Invalid, Four Digits, Alphanumeric, Form and RTL follow the lead, as on the reference. RemixCN's Simple and Masked follow them, and every earlier example keeps its link.

## Kept on purpose: Remix or accessibility

1. **Names.** The reference's codes have no accessible name, apart from Digits Only and RTL: their text box is unnamed. RemixCN names each with `aria-label`, such as "One-time password" or "Backup code".
2. **Invalid's message.** RemixCN's Invalid code says "That code is not valid. Try again." beside the red slots, so the state doesn't rely on color alone (contributor guide, Conventions).
3. **One native input.** The reference renders input-otp's input. RemixCN renders one native `<input data-slot="input-otp-input">` with the slots drawn behind it, so typing, autofill, paste, validation and submission are the browser's, also without JavaScript.
4. **Verify sends the code.** The reference's Verify button sits in the card's footer, outside any form, so it sends nothing. RemixCN's names the form with its `form` attribute, so it sends `code` and the browser checks the code's length first, also without JavaScript, as a Remix form should. On the static site, the preview's guard stops the send and says what it would have sent.
5. **Focus ring.** The reference draws a 3px ring with a box shadow on the active slot. RemixCN draws a 2px outline, which stays visible in forced colors.
6. **Border tone.** The light border is `rgb(134, 134, 134)` against the reference's `rgb(229, 229, 229)`. That keeps control borders at 3:1 or more ([`theme.test.ts`](../../registry/lib/theme.test.ts), WCAG 2.2 AA).
7. **Fonts.** RemixCN names Inter first, shadcn's default theme font, and loads no font (R-1228), so the capture machine, without Inter, drew the system font. The reference's docs site sets Geist and Noto Sans Arabic for itself.

## Still open: the shared look

[PR #260](https://github.com/janhesters/remixcn/pull/260) brought the reference's corner radius, 10px on each group's outer slots, and the Form's Resend Code button, 24px tall with an 8px radius. These differences remain across the examples and both themes on that build. They belong to the shared styles, which the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks. [#1497](#nova-comparison) has since fixed the first four:

- slots 36px square against 32px, so a six-slot group is 216px wide against 192px;
- an 8px gap between the groups and separators, which the reference doesn't have, so Separator is 280px wide against 224px;
- a `shadow-xs` on the slots that the reference doesn't have;
- the text cursor over the slots: auto against text;
- text `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, shadcn's Neutral value, which #260 keeps.

[#306](https://github.com/janhesters/remixcn/pull/306) brought Card's 16px padding and its muted footer band with a top border, so the Form's card now has the reference's layout. Card draws a 1px border where the reference draws a 1px ring, as Card's row in [#244](https://github.com/janhesters/remixcn/issues/244) records, so the slots are 42px wide against 44px at 1280. The card is 326px tall against 316px.
