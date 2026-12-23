# Input OTP

A one-time code in one real text input. Slots, groups, separators and a caret draw its value and selection; the input takes the typing, autofill, paste, validation, submission and reset.

- Source: `registry/ui/input-otp.tsx`, which exposes the mixins of `registry/lib/input-otp-mixins.tsx`. Needs `registry/lib/theme.css`, `registry/lib/styles.ts`, `registry/lib/aria.ts` and `registry/lib/state.ts`.
- Examples: `registry/examples/input-otp-example.tsx`. Run them with `bun run input-group-examples`.
- Upstream: shadcn/ui [`input-otp.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/input-otp.tsx) and its [docs](https://ui.shadcn.com/docs/components/base/input-otp), and the behavior of [input-otp](https://input-otp.rodz.dev) 1.4.2, the version shadcn/ui pins. No input-otp code is a dependency.

## Usage

```tsx
import { inputOTP, REGEXP_ONLY_DIGITS } from '#remixcn/ui/input-otp.tsx'

<label for="code">Verification code</label>
<inputOTP.Context maxLength={6}>
  <div mix={inputOTP.root()}>
    <input id="code" name="code" pattern={REGEXP_ONLY_DIGITS} required mix={inputOTP.input()} />
    <div mix={inputOTP.group()}>
      <div mix={inputOTP.slot(0)} />
      <div mix={inputOTP.slot(1)} />
      <div mix={inputOTP.slot(2)} />
    </div>
    <div mix={inputOTP.separator()} />
    <div mix={inputOTP.group()}>
      <div mix={inputOTP.slot(3)} />
      <div mix={inputOTP.slot(4)} />
      <div mix={inputOTP.slot(5)} />
    </div>
  </div>
</inputOTP.Context>
```

The code runs in the browser inside your client entry: render it from a `clientEntry(…)` component, as the examples do. `inputOTP.Context` can't be an entry itself, since its parts are live children.

## API

You render each element; its mixin gives it the look, a `data-slot` and its part of the behavior. The input is the one real control: it holds the code, its name and its label, takes the typing, autofill and paste, and submits with its form. The slots, groups and separators only draw it, so they're `aria-hidden`.

### `inputOTP.Context`

Holds the code, its selection and its focus, which the input and the slots share. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `maxLength` | `number` | | Required. How many characters the code has. Typing, pasting and autofill stop there. The input writes it as `maxlength` |
| `value` | `string` | | The controlled code. The slots show only this value, and ask for changes with `InputOTPChangeEvent` |
| `defaultValue` | `string` | | The starting code when the Context owns it, and the code a form reset returns to. A controlled code without one resets to its first value. Until the input's script runs, a reset returns to the code it rendered |
| `placeholder` | `string` | | One character per slot while the code is empty, and the input's native placeholder |
| `mask` | `boolean \| string` | | Shows `•`, or this text, in each filled slot, and makes the input `type="password"` |

A part you build yourself reads `handle.context.get(inputOTP.Context)`, an `InputOTPState` with `maxLength`, `value`, `focused`, `mask`, `placeholder` and `slots`, each an `InputOTPSlotState`: `char`, `placeholderChar`, `isActive` and `hasFakeCaret`. Each part outside the Context throws, naming the Context it needs.

### `inputOTP.root()`

On the `<div>` around the input and the slots. It writes `data-slot="input-otp"`, lays out the groups and separators, wraps them on a narrow screen and dims a disabled code. Without a root, the input stays a plain text box in the page's flow and the slots, groups and separators hide, so the code still works but shows no slots. Put `dir` on it, and on the input, to set the code's direction.

### `inputOTP.input(options?)`

On your native `<input>`, inside the root. Write its `id`, `name`, label, `pattern`, `required`, `minLength`, `disabled`, `readOnly`, `form` and `aria-*` yourself, and your own refs, events and styles in its `mix`. The Context writes `maxlength`, the starting value, the placeholder and, for a mask, `type="password"`. The mixin writes `data-slot="input-otp-input"`, and `autocomplete="one-time-code"`, `spellcheck="false"`, `autocapitalize="off"` and an `inputmode` for the pattern, `numeric` without one or with `REGEXP_ONLY_DIGITS` and `text` otherwise, unless you write your own. Boolean `aria-*` props are written as `"true"` or `"false"`. It lies over the slots with clear text.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `pasteTransformer` | `(text: string) => string` | | Changes pasted text before the pattern filters it |
| `tooShortMessage` | `string` | `'Enter at least <minLength> characters.'` | The message for a code shorter than `minLength` where the browser doesn't check its length itself (see Forms). Translate it into your app's language |
| `pushPasswordManagerStrategy` | `'increase-width' \| 'none'` | `'increase-width'` | Whether the input makes room beside the last slot for a password manager's badge (see Password manager badges) |

Your `pattern` is a regular expression each character must match on its own, such as `REGEXP_ONLY_DIGITS`. Typed, pasted and composed characters it refuses are dropped, and it stays the input's native `pattern`.

### `inputOTP.group()`, `inputOTP.slot(index)` and `inputOTP.separator()`

`inputOTP.group()` makes a `<div>` a joined row of slots. `inputOTP.slot(index)` makes an empty `<div>` show the character at `index`, or a placeholder character, its selection with `data-active="true"`, and the blinking caret while it's active and empty. It writes the character as `data-char` and draws it, and the caret, with CSS, so it has no children of its own. A press on it selects its character. `aria-invalid` on a slot draws it red, as on shadcn's slot; `aria-invalid` on the input draws every slot red and tells assistive technology too. `inputOTP.separator()` makes an empty `<div>` the dash between groups. All three are `aria-hidden`.

### Events

| Event | Bubbles from | Has | When |
| --- | --- | --- | --- |
| `InputOTPChangeEvent` (`'remixcn:input-otp-change'`) | The input | `value`, `reason`: `'input'`, `'paste'` or `'reset'` | Before each change of the code. It's cancelable: `preventDefault()` keeps the code as it was. It takes the place of input-otp's `onChange` |
| `InputOTPCompleteEvent` (`'remixcn:input-otp-complete'`) | The input | `value` | Once the shown code reaches `maxLength` from a shorter one. It takes the place of `onComplete` |

Listen with `onInputOTPChange((event) => …)` and `onInputOTPComplete`, in the input's `mix` or on any ancestor. The input's native `input` events fire as usual, also after a paste, and native `change` events when it loses focus after the user changed the code, by typing or pasting.

### Patterns

`REGEXP_ONLY_DIGITS` (`'^\\d+$'`), `REGEXP_ONLY_CHARS` (`'^[a-zA-Z]+$'`) and `REGEXP_ONLY_DIGITS_AND_CHARS` (`'^[a-zA-Z0-9]+$'`) have input-otp's names and values. `sanitizeOTP(text, { pattern, maxLength })` returns what the input keeps of some text.

## Behavior

- **Typing and selection.** As in input-otp, a caret inside the code selects the character beside it, so typing replaces that character, Backspace deletes it, and the arrow keys step from slot to slot. A caret at the end of a code that isn't full stays, so typing adds a character; a full code selects its last one. Shift with the arrows, and Ctrl or Command with A, select several slots.
- **Pointer.** The input covers the slots, so a press anywhere focuses it. A press on a filled slot selects its character; a press after the code puts the caret at its end.
- **Paste.** Text the browser can paste as it is, such as 123 into an empty code, stays the browser's own paste. Other text loses the characters the pattern refuses, such as the dash in 123-456 or spaces. A paste of a whole code replaces the code; a shorter one goes where the selection is, cut to the room left. A paste without one valid character, or one that leaves the code as it was, changes nothing. The component makes its changes through the browser's editing, as a keystroke would, so the browser fires `input`, and `change` once the user leaves, and Ctrl or Command with Z undoes the paste.
- **Refused characters** never reach the input: the component cancels them in `beforeinput`, so what the user types stays the user's own edit.
- **Input methods.** While an input method composes, the slots show its text as typed. When it commits, the text is normalized with NFKC, so full-width digits become 0 to 9, and filtered once the input method is done: in the `input` event Firefox sends after `compositionend`, or else in the next task, so the edit can't disturb the input method. A full-width digit typed without one becomes a digit at once.
- **Leading zeroes.** The code is text, so 007123 stays 007123 in the slots, the events and the form.
- **Forms.** The input submits under its `name`, resets to the Context's `defaultValue`, and validates natively: `required`, `minLength` and the pattern of the whole code. Browsers check `minLength` only on text the user typed or pasted. Chromium counts the component's own edits, such as a filtered paste or a committed input method's text, as a script's. So when the browser doesn't report a code shorter than `minLength`, the component does, as a custom validity error with `tooShortMessage`, and clears it once the code is long enough. A form can send itself on `InputOTPCompleteEvent` with `requestSubmit()`, which still validates.
- **Before its script runs.** The server's slots show the starting code under the clear input, which takes the theme's focus ring. The input holds the same code, a controlled `value` too, so a form sent or reset before hydration keeps what the slots show. Without scripting, or when the component still doesn't run two seconds later, the input shows itself as a plain text box over the slots, so the code stays visible, editable and valid. A code typed before hydration becomes the component's.
- **Forced colors.** The running input is hidden with opacity, since forced colors would paint its clear text over the first slot. The slots, their borders, the ring of the active slot and the caret stay visible.
- **Reduced motion.** The caret stops blinking.
- **Direction.** Slots follow the text direction: in right-to-left text the first slot is on the right. Set `dir="ltr"` on the root and the input to keep a code left to right.
- **Password manager badges.** Password managers can draw a badge at the input's right edge, over the last slot. As in input-otp's `pushPasswordManagerStrategy="increase-width"`, the default, a focus looks for one at once, after 2 and after 5 seconds, and stops after 6. A LastPass, 1Password, Dashlane or Bitwarden badge that names its field, by sitting beside it in the field's parent as LastPass's icon does, counts only when that field is this code's input, so a badge on another field never widens it. Any other badge counts where badges sit: anything but the code itself, or a known badge that names another field, 18px inside the slots' right edge, halfway down. Once it finds one, and 40px past the slots' right edge stay inside the window, the box and every ancestor that clips or scrolls, the input reaches those 40px further and clips them: the manager moves its badge beside the last slot, and the slots, their ring and the layout keep their size, and nothing past the slots takes presses. Each box is measured as if it weren't scrolled sideways, so the wider input's own overflow never counts as room. It checks that room when the window, the slots or a clipping box changes size, before the next paint, and every second for anything else that moves the code. Each check sets or removes the room at once, from one place, so it follows every change, also two in one task. Without the room, such as in a tight container or a narrow window, the input keeps the slots' size, so nothing scrolls sideways, and the badge stays where its manager put it, over the last slot, as in input-otp. The room is always on the physical right, where badges sit, also in right-to-left text. `pushPasswordManagerStrategy="none"` never looks.
- **Narrow screens.** The slots shrink, down to 0.875rem each. Once they can't shrink further, a group moves to the next line, 8px below. On one line, only the separator stands between two groups. A group takes its sizes from the slots inside it, also when your own component renders them or their number changes. The input covers every line, so each slot stays inside it and takes presses.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `OTPInput` from input-otp, with `data-slot="input-otp"` on its input | `inputOTP.Context` with your native `<input mix={inputOTP.input()}>` in your `<div mix={inputOTP.root()}>` | The box holds the data-slot most parts use; no input-otp package |
| `containerClassName` | Your own `mix` on the root | |
| `className` and other props on the input | Your props and `mix` on your input | |
| `value`, `onChange`, `defaultValue` | `value` and `defaultValue` on the Context, `InputOTPChangeEvent` | `defaultValue` is also the reset value once the script runs; before then the input resets to the code it rendered. The change event is cancelable |
| `onComplete` | `InputOTPCompleteEvent` | Dispatched after the render that shows the full code, so a controlled owner has rendered it |
| `maxLength`, `placeholder`, `inputMode="numeric"`, `autoComplete="one-time-code"` | `maxLength` and `placeholder` on the Context; the input's defaults | Without a pattern or with digits only, the keyboard is numeric; another pattern gets a text keyboard |
| `pattern`: a typed or pasted value that doesn't match as a whole is refused | Characters the pattern refuses on their own are dropped | The ticket asks to ignore invalid pasted characters; a pattern describes one character |
| `pasteTransformer` | `inputOTP.input({ pasteTransformer })` | |
| A paste inserts at the selection and is cut, through `input.value` on iOS or with a `pasteTransformer` | Text the browser can paste as it is stays its own paste; other text goes in through the browser's editing, and a whole code replaces the code | So `minLength`, the native `change` event and undo keep working |
| Selection mirroring on `selectionchange`, focus selecting the last character | Same rule | Also synced on `keyup` and `select` |
| `slots[i]`: `char`, `placeholderChar`, `isActive`, `hasFakeCaret`; `isFocused`, `isHovering` | `InputOTPState` from `handle.context.get(inputOTP.Context)`, without `isHovering` | The `render` prop isn't ported; a custom part reads the Context |
| A press anywhere puts the caret at the end | A press on a filled slot selects it | |
| `noScriptCSSFallback` in a `<noscript>` | `@media (scripting: none)` and a two-second fail-safe | Also covers a page whose script failed |
| Clear text, `letter-spacing: -.5em`, monospace, transparent selection and autofill, the iOS rules | Same, in `css()` | 16px text keeps phones from zooming in; hidden with opacity in forced colors |
| `pushPasswordManagerStrategy`: `'increase-width'` (default) or `'none'` | `inputOTP.input({ pushPasswordManagerStrategy })` | The badge search, its timing and the 40px of room follow input-otp. As in input-otp v1.5.0. A known badge that names another field doesn't count, where input-otp counts one anywhere on the page. A point probe counts only something other than the code itself as a badge, and the room must fit inside every ancestor that clips or scrolls, not only the nearest one |
| `textAlign` | Not ported | The text is clear, and slot presses place the selection |
| `syncTimeouts` re-reading the selection and re-firing `input` after autofill | Not ported | The selection syncs on the input's own events |
| `InputOTPGroup` (`inputOTP.group()`): `flex items-center rounded-lg` (a grid of one column per slot here, so it shrinks with its slots), `has-aria-invalid:border-destructive ring-3 ring-destructive/20` | Same, and also when the input is invalid | The halo is a box shadow; the slots' borders and your error text say it in forced colors |
| `InputOTPSlot` (`inputOTP.slot(index)`), with its character as a child: `size-8 border-y border-r first:border-l first:rounded-l-lg last:rounded-r-lg text-sm dark:bg-input/30` | Same, in logical properties, with the character in `data-char` drawn by CSS | A mixin renders no children. Slots shrink to 0.875rem on narrow screens, then their group wraps |
| `data-[active=true]:border-ring ring-3 ring-ring/50 z-10` | Border in `--ring` and a 2px outline | The outline stays in forced colors |
| Caret: a child `div` with `animate-caret-blink bg-foreground h-4 w-px duration-1000` | A 1px border in the slot's `::after`, blinking every 1.25s, as on shadcn's docs page | Still for reduced motion, visible in forced colors |
| `InputOTPSeparator`: `role="separator"` with an icon library's minus | `inputOTP.separator()`, `aria-hidden`, with Lucide's minus drawn by `indicator()` | The code is one value, so its separators are decoration. The minus turns into a border in forced colors |
| Docs: the demo (#253) | `InputOTPDemo` | Named by `aria-label`, since it has no visible label |
| Example: Simple; docs: Usage | `InputOTPSimple` | |
| Example: Digits Only; docs: Pattern | `InputOTPDigitsOnly` | With a placeholder |
| Example: With Separator; docs: Separator | `InputOTPWithSeparator` | |
| Example: Alphanumeric | `InputOTPAlphanumeric` | |
| Example: Disabled | `InputOTPDisabled` | |
| Example: 4 Digits | `InputOTPFourDigits` | |
| Example: Invalid State | `InputOTPInvalid` | `aria-invalid` on the code instead of each slot |
| Example: Form | `InputOTPForm` | Verify sends the code with the `form` attribute and the browser checks its length; the reference's Verify sends nothing |
| Docs: Controlled | `InputOTPControlled` | Same: the owner shows the code below it |
| Docs: RTL (#253) | `InputOTPRtl`, and the fixture's right-to-left panel | |
| — | `InputOTPMasked` | A masked PIN |

## Accessibility checks

Automated: one labelled native input per code with `autocomplete="one-time-code"`; typing, refused characters, the selection rule with the arrow keys, Backspace, End and select-all; slot presses; real clipboard pastes with separators, a capped length and a whole code, a short paste that keeps failing `minLength`, undo, and the native `change` after a paste but not after an unchanged paste or a reset; leading zeroes in the value, the events and the form; complete and change events; input method composition with full-width digits; reset; native validation; controlled values the owner takes, declines or sets; masking and placeholders; a disabled code and fieldset; a code typed before hydration; the plain text box without JavaScript and two seconds after the script failed; cleanup of listeners and timers; a simulated password manager badge, without an extension, that moves beside the last slot with room, stays over it in a tight container and a 320px window without sideways scrolling, moves once room appears, follows room that leaves and comes back within one task, gives the room back before the next paint when text shrinks at 320px, also after a sideways scroll in the same task, a badge that comes 2 or 5 seconds after the focus, no room for a known badge beside another field, and, through the whole search on a test clock, none with the strategy off or without a badge, with typing, paste and the form beside it; the active slot's ring and the caret, also in forced colors; the caret still for reduced motion; contrast in both themes; slots in right-to-left text; no sideways scrolling at 320px, also with text at 200%, with every slot inside its input and taking presses there; and axe-core's WCAG 2.2 A and AA rules in both schemes, before and after hydration. Real input methods, phones' one-time-code autofill, password managers and screen readers weren't run: the input method tests send the composition events a browser sends. This isn't an accessibility certification.
