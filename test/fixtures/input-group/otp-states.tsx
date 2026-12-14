// Input OTP states the end-to-end tests drive that the registry examples no
// longer show, since #253 matched them to shadcn's: a code that starts filled,
// an owner that clears its code from outside, and a form that sends itself
// once its code is complete. Each is a client entry with ids of its own.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { inputOTP, onInputOTPChange, onInputOTPComplete, REGEXP_ONLY_DIGITS } from '#remixcn/ui/input-otp.tsx'

const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'calc(var(--spacing) * 3)' })

export const FilledPairs = clientEntry(import.meta.url, function FilledPairs() {
  return () => (
    <inputOTP.Context maxLength={6} defaultValue="123456">
      <div mix={inputOTP.root()}>
        <input id="input-otp-filled-pairs" aria-label="Backup code" mix={inputOTP.input()} />
        <div mix={inputOTP.group()}>
          <div mix={inputOTP.slot(0)} />
          <div mix={inputOTP.slot(1)} />
        </div>
        <div mix={inputOTP.separator()} />
        <div mix={inputOTP.group()}>
          <div mix={inputOTP.slot(2)} />
          <div mix={inputOTP.slot(3)} />
        </div>
        <div mix={inputOTP.separator()} />
        <div mix={inputOTP.group()}>
          <div mix={inputOTP.slot(4)} />
          <div mix={inputOTP.slot(5)} />
        </div>
      </div>
    </inputOTP.Context>
  )
})

export const ClearableCode = clientEntry(import.meta.url, function ClearableCode(handle: Handle) {
  let value = ''

  return () => (
    <div mix={field()}>
      <div mix={rowStyles}>
        <inputOTP.Context maxLength={6} value={value}>
          <div mix={inputOTP.root()}>
            <input
              id="input-otp-clearable"
              aria-label="One-time password"
              aria-describedby="input-otp-clearable-status"
              mix={[
                inputOTP.input(),
                onInputOTPChange((event) => {
                  value = event.value
                  void handle.update()
                }),
              ]}
            />
            <div mix={inputOTP.group()}>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <div mix={inputOTP.slot(index)} />
              ))}
            </div>
          </div>
        </inputOTP.Context>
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
        <inputOTP.Context maxLength={6}>
          <div mix={inputOTP.root()}>
            <input
              id="input-otp-auto-code"
              name="code"
              minLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              required
              mix={[
                inputOTP.input(),
                onInputOTPComplete((event) => (event.currentTarget as HTMLInputElement).form?.requestSubmit()),
              ]}
            />
            <div mix={inputOTP.group()}>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <div mix={inputOTP.slot(index)} />
              ))}
            </div>
          </div>
        </inputOTP.Context>
      </div>
    </form>
  )
})
