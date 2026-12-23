# Batch #1497: Input OTP beside Nova

[#1497](https://github.com/janhesters/remixcn/issues/1497) matches Input OTP's slots, the room between its groups, its caret and its cursor to shadcn's Nova style. [`input-otp.md`](../../input-otp.md#nova-comparison) has the results, and [`evidence/input-otp/1497/`](../../evidence/input-otp/1497/) the measurements and pictures.

[`input-otp.ts`](input-otp.ts) compares the ten codes of shadcn's docs page with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** `https://ui.shadcn.com/docs/components/base/input-otp`, which shows Nova with the Neutral theme. It draws no gap between a group and its separator, as shadcn's CLI installs the component. Only Create's preview page adds 8px there.
- **In the page.** It clicks or taps each code in the middle, one pixel inside each edge and on the first dash, types into the Pattern example, moves back, deletes, pastes, and presses the Form's Verify button. It reads each slot's width there too.
- **In one column.** It copies each code, at rest and in its focused states, into one column with one font and text color, so only the style can differ. It reads the sizes, borders, shadow, ring, caret, cursor and the area that takes a press, and counts the pixels painted differently from Nova.
- **Forced colors and reduced motion.** It reads the active slot's outline and whether the caret blinks.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4897 node apps/docs/preview.ts <before folder>
PORT=4898 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1497/input-otp.ts --before http://localhost:4897 --after http://localhost:4898 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in. The evidence for each is the [Nova comparison](../../input-otp.md#nova-comparison) and its [summary](../../evidence/input-otp/1497/summary.md).

| Record | Finding | Components | Proposed | Still open |
| --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/input-otp.json` | `input-otp-a9d8d`, `bf080`, `18594`, `4de73`, `e0a90` | input-otp | Fixed: remove the exceptions | Nobody |
| The same | `input-otp-c8f11`, `ad363`, the Form's two links | input-otp | Keep: the docs page's font, Geist, is taller. In one font, both links are 16px high and take the same presses | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 9 |
| The same | `input-otp-a5155`, the pointer over a button | input-otp | Compare again | [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| The same | `input-otp-78bd3`, the phone's preview width | input-otp | Fixed by [#1482](https://github.com/janhesters/remixcn/issues/1482): remove the exception | Nobody |
| `states.md`, What still differs | The small shadow | input-otp | Drop Input OTP from the row | [#1477](https://github.com/janhesters/remixcn/issues/1477), for the other parts |
| `states.md`, the colors and cursors table | 15, the cursor of a disabled control | input-otp | Say that a disabled code shows the default cursor, as in Nova, and an enabled one the text cursor | Nobody |
| `prior-decisions.md` | 15, 24 | input-otp | Say that #1497 fixed both for Input OTP | The issues of their other parts |
| `outstanding.json` | 23, the move to Nova | input-otp | Input OTP's own measures match. #1477 settles the row for its family | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `rows/253.json`, `input-otp` | 15, 23, 24 | input-otp | Stays Pending. Drop the slot size, the space around separators and the shadow from the summary, and add this evidence and PR | [#1477](https://github.com/janhesters/remixcn/issues/1477) and [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| `docs/images/input-group/` | The Input OTP parts of the pictures | input-otp, input-group | Run `bun run capture:input-group-examples` once #1497 and [#1492](https://github.com/janhesters/remixcn/issues/1492) are both on main, since both change those pages | Nobody |

[`resolved/1497.json`](../../resolved/1497.json) settles row 24's Input OTP part, so `outstanding.json` needs no change for it.
