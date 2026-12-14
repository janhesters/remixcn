// Input OTP states the end-to-end tests drive that the registry examples no
// longer show, since #253 matched them to shadcn's: a code that starts filled,
// an owner that clears its code from outside, and a form that sends itself
// once its code is complete. Each is a client entry with ids of its own.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  onInputOTPChange,
  onInputOTPComplete,
  REGEXP_ONLY_DIGITS,
} from '#remixcn/ui/input-otp.tsx'

const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--spacing) * 3)' })

export const FilledPairs = clientEntry(import.meta.url, function FilledPairs() {
  return () => (
    <InputOTP id="input-otp-filled-pairs" maxLength={6} defaultValue="123456" aria-label="Backup code">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
})

export const ClearableCode = clientEntry(import.meta.url, function ClearableCode(handle: Handle) {
  let value = ''

  return () => (
    <div mix={field()}>
      <div mix={rowStyles}>
        <InputOTP
          id="input-otp-clearable"
          maxLength={6}
          value={value}
          aria-label="One-time password"
          aria-describedby="input-otp-clearable-status"
          mix={onInputOTPChange((event) => {
            value = event.value
            void handle.update()
          })}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
        <button
          disabled={value === ''}
          mix={[
            button({ variant: 'outline', size: 'sm' }),
            on('click', () => {
              value = ''
              void handle.update()
            }),
          ]}
        >
          Clear
        </button>
      </div>
      <p id="input-otp-clearable-status" mix={field.description()}>
        {value === '' ? 'Enter your one-time password.' : `You entered: ${value}`}
      </p>
    </div>
  )
})

export const AutoSubmitCode = clientEntry(import.meta.url, function AutoSubmitCode(handle: Handle<{ action: string }>) {
  return () => (
    <form action={handle.props.action} method="post">
      <div mix={field()}>
        <label for="input-otp-auto-code" mix={field.label()}>
          Sign-in code
        </label>
        <InputOTP
          id="input-otp-auto-code"
          name="code"
          maxLength={6}
          minLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          required
          mix={onInputOTPComplete((event) => event.currentTarget.form?.requestSubmit())}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    </form>
  )
})
