import * as examples from '../../../../../registry/examples/input-otp-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'input-otp',
  keywords: ['one-time code', 'otp', 'verification code', 'pin', '2fa', 'slots'],
  usage: `import { inputOTP, REGEXP_ONLY_DIGITS } from '#remixcn/ui/input-otp.tsx'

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
</inputOTP.Context>`,
  usageNotes: () => (
    <P>
      You render each element and mix in its role. Your native <Code>{'<input>'}</Code> with{' '}
      <Code>inputOTP.input()</Code> holds the code, its name and its label; the slots only draw it, inside{' '}
      <Code>inputOTP.root()</Code>, the box the input lies over. Without it, the input stays a plain text box.{' '}
      <Code>inputOTP.Context</Code> runs inside your client entry: its parts are live children, so it can't be an entry
      itself.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Pattern, Separator, Disabled, Controlled, Invalid, Four Digits,
    // Alphanumeric, Form and RTL. RemixCN's own examples follow.
    lead: 'InputOTPDemo',
    order: [
      'InputOTPDigitsOnly',
      'InputOTPWithSeparator',
      'InputOTPDisabled',
      'InputOTPControlled',
      'InputOTPInvalid',
      'InputOTPFourDigits',
      'InputOTPAlphanumeric',
      'InputOTPForm',
      'InputOTPRtl',
    ],
    module: examples,
    titles: { InputOTPRtl: 'RTL' },
    widths: { InputOTPForm: '21rem', InputOTPRtl: '20rem' },
    props: { InputOTPForm: { action: '/verify' } },
  },
  keyboard: [
    ['Characters', 'Fill the next slot, or replace the selected character. Refused characters never arrive.'],
    ['Backspace', 'Deletes the selected character.'],
    ['Arrow keys', 'Step from slot to slot. Shift with an arrow selects several.'],
    ['Ctrl or Command with V', 'Pastes, dropping characters the pattern refuses, such as a dash.'],
    ['Ctrl or Command with Z', 'Undoes a paste.'],
  ],
  accessibility: () => (
    <List>
      <li>
        One labelled native input per code, with <Code>autocomplete="one-time-code"</Code>, so phones offer a code from
        a message.
      </li>
      <li>Input methods compose as usual, and full-width digits become 0 to 9 once they commit.</li>
    </List>
  ),
  forms: () => (
    <P>
      The input submits the code as text under its <Code>name</Code>, so leading zeroes stay. It resets to the Context's{' '}
      <Code>defaultValue</Code> and validates natively: <Code>required</Code>, <Code>minLength</Code> and the pattern.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server's slots show the starting code under the input, which holds the same code, so a form sends it before
      hydration too. Without scripting, or when the component still doesn't run two seconds later, the input shows
      itself as a plain text box, so the code stays visible, editable and valid. A code typed before hydration becomes
      the component's.
    </P>
  ),
})
