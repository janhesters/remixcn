// RemixCN Input OTP examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import { inputOTP, onInputOTPChange, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from '#remixcn/ui/input-otp.tsx'

// The input's mixin runs in the browser inside a client entry, so every example is one.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formStyles = css({ width: '100%', margin: 0 })
const labelRowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(2),
})
const largeSlotStyles = css({
  width: space(11),
  height: space(12),
  fontSize: 'var(--text-xl)',
  lineHeight: 'var(--text-xl--line-height)',
})
const largeSeparatorStyles = css({
  width: space(6),
  height: space(6),
  marginInline: space(2),
  '&::after': { scale: '1.5' },
})
const footerStyles = css({ display: 'grid', gap: space(2), width: '100%' })
const fullStyles = css({ width: '100%' })
const mediumStyles = css({ fontWeight: 500 })
const mutedStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& a': { color: 'inherit', textUnderlineOffset: '4px' },
  '& a:hover': { color: 'var(--primary)' },
})
const stackStyles = css({ display: 'grid', gap: space(2) })
const statusStyles = css({ margin: 0, fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' })

function RefreshIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </Icon>
  )
}

/** Six slots in one group, starting with a code. Without a visible label, aria-label names it. */
export const InputOTPDemo = clientEntry(import.meta.url, function InputOTPDemo() {
  return () => (
    <inputOTP.Context maxLength={6} defaultValue="123456">
      <div mix={inputOTP.root()}>
        <input name="code" aria-label="One-time password" mix={inputOTP.input()} />
        <div mix={inputOTP.group()}>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div mix={inputOTP.slot(index)} />
          ))}
        </div>
      </div>
    </inputOTP.Context>
  )
})

/** Digits only: typed and pasted letters and dashes, such as the dash of 123-456, are dropped. */
export const InputOTPDigitsOnly = clientEntry(import.meta.url, function InputOTPDigitsOnly() {
  return () => (
    <div mix={field()}>
      <label for="input-otp-demo-digits" mix={field.label()}>
        Digits Only
      </label>
      <inputOTP.Context maxLength={6}>
        <div mix={inputOTP.root()}>
          <input id="input-otp-demo-digits" pattern={REGEXP_ONLY_DIGITS} mix={inputOTP.input()} />
          <div mix={inputOTP.group()}>
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div mix={inputOTP.slot(index)} />
            ))}
          </div>
        </div>
      </inputOTP.Context>
    </div>
  )
})

/** Three pairs with separators between them. Without a visible label, aria-label names it. */
export const InputOTPWithSeparator = clientEntry(import.meta.url, function InputOTPWithSeparator() {
  return () => (
    <inputOTP.Context maxLength={6}>
      <div mix={inputOTP.root()}>
        <input id="input-otp-demo-pairs" aria-label="Backup code" mix={inputOTP.input()} />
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

/** A disabled code dims, is skipped by the keyboard and sends nothing. */
export const InputOTPDisabled = clientEntry(import.meta.url, function InputOTPDisabled() {
  return () => (
    <inputOTP.Context maxLength={6} defaultValue="123456">
      <div mix={inputOTP.root()}>
        <input id="input-otp-demo-disabled" name="expired" disabled aria-label="Expired code" mix={inputOTP.input()} />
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
  )
})

/** The owner keeps the code and shows it below. */
export const InputOTPControlled = clientEntry(import.meta.url, function InputOTPControlled(handle: Handle) {
  let value = ''

  return () => (
    <div mix={stackStyles}>
      <inputOTP.Context maxLength={6} value={value}>
        <div mix={inputOTP.root()}>
          <input
            id="input-otp-demo-controlled"
            aria-label="One-time password"
            aria-describedby="input-otp-demo-controlled-status"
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
      <p id="input-otp-demo-controlled-status" mix={statusStyles}>
        {value === '' ? 'Enter your one-time password.' : `You entered: ${value}`}
      </p>
    </div>
  )
})

/** An invalid code tells assistive technology and names its error, so the state never relies on color alone. */
export const InputOTPInvalid = clientEntry(import.meta.url, function InputOTPInvalid() {
  return () => (
    <div mix={field({ invalid: true })}>
      <inputOTP.Context maxLength={6} defaultValue="000000">
        <div mix={inputOTP.root()}>
          <input
            id="input-otp-demo-invalid"
            aria-label="Verification code"
            aria-invalid={true}
            aria-describedby="input-otp-demo-invalid-error"
            mix={inputOTP.input()}
          />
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
      <FieldError id="input-otp-demo-invalid-error" errors={[{ message: 'That code is not valid. Try again.' }]} />
    </div>
  )
})

/** A four-digit PIN. */
export const InputOTPFourDigits = clientEntry(import.meta.url, function InputOTPFourDigits() {
  return () => (
    <inputOTP.Context maxLength={4}>
      <div mix={inputOTP.root()}>
        <input id="input-otp-demo-pin" pattern={REGEXP_ONLY_DIGITS} aria-label="PIN" mix={inputOTP.input()} />
        <div mix={inputOTP.group()}>
          {[0, 1, 2, 3].map((index) => (
            <div mix={inputOTP.slot(index)} />
          ))}
        </div>
      </div>
    </inputOTP.Context>
  )
})

/** Letters and digits, with a keyboard for text. */
export const InputOTPAlphanumeric = clientEntry(import.meta.url, function InputOTPAlphanumeric() {
  return () => (
    <inputOTP.Context maxLength={6}>
      <div mix={inputOTP.root()}>
        <input
          id="input-otp-demo-alphanumeric"
          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
          autocapitalize="characters"
          aria-label="Recovery key"
          mix={inputOTP.input()}
        />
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
  )
})

export interface InputOTPFormProps {
  /** Where the form sends the code. */
  action: string
}

/**
 * Verifies a sign-in. Verify sends the code, and the browser checks that all six digits are there.
 */
export const InputOTPForm = clientEntry(import.meta.url, function InputOTPForm(handle: Handle<InputOTPFormProps>) {
  let resent = 0

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Verify your login</h3>
        <div mix={card.description()}>
          Enter the verification code we sent to your email address: <span mix={mediumStyles}>m@example.com</span>.
        </div>
      </div>
      <div mix={card.content()}>
        <form id="input-otp-demo-form" action={handle.props.action} method="post" mix={formStyles}>
          <div mix={field()}>
            <div mix={labelRowStyles}>
              <label for="input-otp-demo-form-code" mix={field.label()}>
                Verification code
              </label>
              <button
                mix={[
                  button({ variant: 'outline', size: 'xs' }),
                  on('click', () => {
                    resent++
                    void handle.update()
                  }),
                ]}
              >
                <RefreshIcon data-icon="inline-start" />
                Resend Code
              </button>
            </div>
            <inputOTP.Context maxLength={6}>
              <div mix={inputOTP.root()}>
                <input
                  id="input-otp-demo-form-code"
                  name="code"
                  minLength={6}
                  pattern={REGEXP_ONLY_DIGITS}
                  required
                  aria-describedby="input-otp-demo-form-hint"
                  mix={inputOTP.input()}
                />
                <div mix={inputOTP.group()}>
                  <div mix={[inputOTP.slot(0), largeSlotStyles]} />
                  <div mix={[inputOTP.slot(1), largeSlotStyles]} />
                  <div mix={[inputOTP.slot(2), largeSlotStyles]} />
                </div>
                <div mix={[inputOTP.separator(), largeSeparatorStyles]} />
                <div mix={inputOTP.group()}>
                  <div mix={[inputOTP.slot(3), largeSlotStyles]} />
                  <div mix={[inputOTP.slot(4), largeSlotStyles]} />
                  <div mix={[inputOTP.slot(5), largeSlotStyles]} />
                </div>
              </div>
            </inputOTP.Context>
            <p id="input-otp-demo-form-hint" mix={field.description()}>
              {resent === 0 ? '' : 'We sent a new code. '}
              <a href="#input-otp-demo-form">I no longer have access to this email address.</a>
            </p>
          </div>
        </form>
      </div>
      <div mix={card.footer()}>
        <div mix={footerStyles}>
          <button type="submit" form="input-otp-demo-form" mix={[button(), fullStyles]}>
            Verify
          </button>
          <p mix={mutedStyles}>
            Having trouble signing in? <a href="#input-otp-demo-form">Contact support</a>
          </p>
        </div>
      </div>
    </div>
  )
})

/** A code in Arabic, right to left: the first slot sits on the right. */
export const InputOTPRtl = clientEntry(
  import.meta.url,
  function InputOTPRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        verificationCode: 'رمز التحقق',
      },
      he: {
        verificationCode: 'קוד אימות',
      },
      en: {
        verificationCode: 'Verification code',
      },
    }

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={field()}>
          <label for="input-otp-rtl" mix={field.label()}>
            {text.verificationCode}
          </label>
          <inputOTP.Context maxLength={6} defaultValue="123456">
            <div mix={inputOTP.root()}>
              <input id="input-otp-rtl" name="code" mix={inputOTP.input()} />
              <div mix={inputOTP.group()}>
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <div mix={inputOTP.slot(index)} />
                ))}
              </div>
            </div>
          </inputOTP.Context>
        </div>
      )
    }
  },
)

/** Six slots with a separator between the halves. */
export const InputOTPSimple = clientEntry(import.meta.url, function InputOTPSimple() {
  return () => (
    <div mix={field()}>
      <label for="input-otp-demo-simple" mix={field.label()}>
        Verification code
      </label>
      <inputOTP.Context maxLength={6}>
        <div mix={inputOTP.root()}>
          <input id="input-otp-demo-simple" name="code" mix={inputOTP.input()} />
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
    </div>
  )
})

/** A masked PIN shows dots and keeps the digits in a password input. */
export const InputOTPMasked = clientEntry(import.meta.url, function InputOTPMasked() {
  return () => (
    <div mix={field()}>
      <label for="input-otp-demo-masked" mix={field.label()}>
        Approval PIN
      </label>
      <inputOTP.Context maxLength={4} mask>
        <div mix={inputOTP.root()}>
          <input id="input-otp-demo-masked" pattern={REGEXP_ONLY_DIGITS} autocomplete="off" mix={inputOTP.input()} />
          <div mix={inputOTP.group()}>
            {[0, 1, 2, 3].map((index) => (
              <div mix={inputOTP.slot(index)} />
            ))}
          </div>
        </div>
      </inputOTP.Context>
    </div>
  )
})
