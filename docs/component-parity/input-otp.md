# Input OTP

**Result: Pending.** Before #253, the public RemixCN page had no RTL example, and its lead and Form showed other content. Its other examples added labels and hints the reference doesn't show. #253 ports the reference's examples in its order and drops those labels and hints, keeping accessible names. Separator, Controlled, Digits Only and the Form now behave as the reference's do; RemixCN's tests drive the states they had before in a fixture of their own. One difference stays on purpose: the Form's Verify sends the code. On the build with #260's shared styles, the slots' corner radius and the Form's Resend Code button match the reference too. What still differs is the shared look: slot size, the space around separators and the slots' shadow, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies. On the build with [#306](https://github.com/janhesters/remixcn/pull/306)'s Card, the Form's card has the reference's 16px padding and muted footer band too; it draws a 1px border where the reference draws a 1px ring, which Card's row in [#244](https://github.com/janhesters/remixcn/issues/244) records. The row stays Pending until the sweep.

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

[PR #260](https://github.com/janhesters/remixcn/pull/260) brought the reference's corner radius, 10px on each group's outer slots, and the Form's Resend Code button, 24px tall with an 8px radius. These differences remain across the examples and both themes on that build. They belong to the shared styles, which the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks:

- slots 36px square against 32px, so a six-slot group is 216px wide against 192px;
- an 8px gap between the groups and separators, which the reference doesn't have, so Separator is 280px wide against 224px;
- a `shadow-xs` on the slots that the reference doesn't have;
- the text cursor over the slots: auto against text;
- text `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, shadcn's Neutral value, which #260 keeps.

[#306](https://github.com/janhesters/remixcn/pull/306) brought Card's 16px padding and its muted footer band with a top border, so the Form's card now has the reference's layout. Card draws a 1px border where the reference draws a 1px ring, as Card's row in [#244](https://github.com/janhesters/remixcn/issues/244) records, so the slots are 42px wide against 44px at 1280. The card is 326px tall against 316px.
