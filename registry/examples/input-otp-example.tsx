// RemixCN Input OTP examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { field, FieldError } from '#remixcn/ui/field.tsx'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  onInputOTPChange,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from '#remixcn/ui/input-otp.tsx'

// InputOTP runs in the browser inside a client entry, so every example is one.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formStyles = css({ width: '100%', margin: 0 })
const labelRowStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(2),
})
const largeSlotStyles = css({ width: space(11), height: space(12), fontSize: 'var(--text-xl)' })
const wideSeparatorStyles = css({ marginInline: space(2) })
const footerStyles = css({ display: 'grid', gap: space(2), width: '100%' })
const fullStyles = css({ width: '100%' })
const mediumStyles = css({ fontWeight: 500, color: 'var(--foreground)' })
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
      <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4" />
    </Icon>
  )
}

/** Six slots in one group, starting with a code. Without a visible label, aria-label names it. */
export const InputOTPDemo = clientEntry(import.meta.url, function InputOTPDemo() {
  return () => (
    <InputOTP name="code" maxLength={6} defaultValue="123456" aria-label="One-time password">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
})

/** Digits only: typed and pasted letters and dashes, such as the dash of 123-456, are dropped. */
export const InputOTPDigitsOnly = clientEntry(import.meta.url, function InputOTPDigitsOnly() {
  return () => (
    <div mix={field()}>
      <label for="input-otp-demo-digits" mix={field.label()}>
        Digits Only
      </label>
      <InputOTP id="input-otp-demo-digits" maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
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
  )
})

/** Three pairs with separators between them. Without a visible label, aria-label names it. */
export const InputOTPWithSeparator = clientEntry(import.meta.url, function InputOTPWithSeparator() {
  return () => (
    <InputOTP id="input-otp-demo-pairs" maxLength={6} aria-label="Backup code">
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

/** A disabled code dims, is skipped by the keyboard and sends nothing. */
export const InputOTPDisabled = clientEntry(import.meta.url, function InputOTPDisabled() {
  return () => (
    <InputOTP
      id="input-otp-demo-disabled"
      name="expired"
      maxLength={6}
      defaultValue="123456"
      disabled
      aria-label="Expired code"
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
})

/** The owner keeps the code and shows it below. */
export const InputOTPControlled = clientEntry(import.meta.url, function InputOTPControlled(handle: Handle) {
  let value = ''

  return () => (
    <div mix={stackStyles}>
      <InputOTP
        id="input-otp-demo-controlled"
        maxLength={6}
        value={value}
        aria-label="One-time password"
        aria-describedby="input-otp-demo-controlled-status"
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
      <InputOTP
        id="input-otp-demo-invalid"
        maxLength={6}
        defaultValue="000000"
        aria-label="Verification code"
        aria-invalid={true}
        aria-describedby="input-otp-demo-invalid-error"
      >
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
      <FieldError id="input-otp-demo-invalid-error" errors={[{ message: 'That code is not valid. Try again.' }]} />
    </div>
  )
})

/** A four-digit PIN. */
export const InputOTPFourDigits = clientEntry(import.meta.url, function InputOTPFourDigits() {
  return () => (
    <InputOTP id="input-otp-demo-pin" maxLength={4} pattern={REGEXP_ONLY_DIGITS} aria-label="PIN">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  )
})

/** Letters and digits, with a keyboard for text. */
export const InputOTPAlphanumeric = clientEntry(import.meta.url, function InputOTPAlphanumeric() {
  return () => (
    <InputOTP
      id="input-otp-demo-alphanumeric"
      maxLength={6}
      pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
      autocapitalize="characters"
      aria-label="Recovery key"
    >
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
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
    <Card>
      <CardHeader>
        <CardTitle level={3}>Verify your login</CardTitle>
        <CardDescription>
          Enter the verification code we sent to your email address: <span mix={mediumStyles}>m@example.com</span>.
        </CardDescription>
      </CardHeader>
      <CardContent>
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
            <InputOTP
              id="input-otp-demo-form-code"
              name="code"
              maxLength={6}
              minLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              required
              aria-describedby="input-otp-demo-form-hint"
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} mix={largeSlotStyles} />
                <InputOTPSlot index={1} mix={largeSlotStyles} />
                <InputOTPSlot index={2} mix={largeSlotStyles} />
              </InputOTPGroup>
              <InputOTPSeparator mix={wideSeparatorStyles} />
              <InputOTPGroup>
                <InputOTPSlot index={3} mix={largeSlotStyles} />
                <InputOTPSlot index={4} mix={largeSlotStyles} />
                <InputOTPSlot index={5} mix={largeSlotStyles} />
              </InputOTPGroup>
            </InputOTP>
            <p id="input-otp-demo-form-hint" mix={field.description()}>
              {resent === 0 ? '' : 'We sent a new code. '}
              <a href="#input-otp-demo-form">I no longer have access to this email address.</a>
            </p>
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <div mix={footerStyles}>
          <button type="submit" form="input-otp-demo-form" mix={[button(), fullStyles]}>
            Verify
          </button>
          <p mix={mutedStyles}>
            Having trouble signing in? <a href="#input-otp-demo-form">Contact support</a>.
          </p>
        </div>
      </CardFooter>
    </Card>
  )
})

/** A code in Arabic, right to left: the first slot sits on the right. */
export const InputOTPRtl = clientEntry(import.meta.url, function InputOTPRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={field()}>
      <label for="input-otp-rtl" mix={field.label()}>
        رمز التحقق
      </label>
      <InputOTP id="input-otp-rtl" name="code" maxLength={6} defaultValue="123456">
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
  )
})

/** Six slots with a separator between the halves. */
export const InputOTPSimple = clientEntry(import.meta.url, function InputOTPSimple() {
  return () => (
    <div mix={field()}>
      <label for="input-otp-demo-simple" mix={field.label()}>
        Verification code
      </label>
      <InputOTP id="input-otp-demo-simple" name="code" maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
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
      <InputOTP id="input-otp-demo-masked" maxLength={4} pattern={REGEXP_ONLY_DIGITS} mask autocomplete="off">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    </div>
  )
})
