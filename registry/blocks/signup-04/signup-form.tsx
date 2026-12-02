// RemixCN Signup 04: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { Button } from '#remixcn/ui/button.tsx'
import { Card, CardContent } from '#remixcn/ui/card.tsx'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from '#remixcn/ui/field.tsx'
import { Input } from '#remixcn/ui/input.tsx'

import { AppleIcon, GoogleIcon, ImageIcon, MetaIcon } from '#remixcn/components/blocks/signup-04/icons.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const medium = '@media (width >= 48rem)'

const styles = {
  root: css({ display: 'flex', flexDirection: 'column', gap: space(6) }),
  card: css({ '--card-spacing': '0px' }),
  content: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    [medium]: { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  }),
  form: css({ padding: space(6), [medium]: { padding: space(8) } }),
  intro: css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(2), textAlign: 'center' }),
  title: css({
    margin: 0,
    fontSize: 'var(--text-2xl)',
    lineHeight: 'var(--text-2xl--line-height)',
    fontWeight: 700,
    overflowWrap: 'anywhere',
  }),
  lead: css({ margin: 0, color: 'var(--muted-foreground)', textWrap: 'balance' }),
  passwords: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(4) }),
  providers: css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: space(4) }),
  label: css(visuallyHidden),
  // A rule of its own: Field Description's start alignment beats an equal rule that rendered first.
  signIn: css({ textAlign: 'center', textWrap: 'balance' }),
  terms: css({ paddingInline: space(6), textAlign: 'center' }),
  cover: css({
    display: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'var(--muted)',
    color: 'var(--muted-foreground)',
    '& svg': { width: space(16), height: space(16), strokeWidth: 1 },
    [medium]: { display: 'flex' },
  }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    textAlign: 'center',
    overflowWrap: 'anywhere',
    '&:empty': visuallyHidden,
  }),
}

/** What the browser says when the confirmation differs from the password. */
const passwordMismatch = "Passwords don't match."

/** Makes the browser refuse a confirmation that differs from the password. */
function matchPasswords(form: HTMLFormElement | null) {
  let password = form?.elements.namedItem('password')
  let confirm = form?.elements.namedItem('confirm-password')
  if (!(password instanceof HTMLInputElement) || !(confirm instanceof HTMLInputElement)) return
  confirm.setCustomValidity(confirm.value === password.value ? '' : passwordMismatch)
}

export interface SignupFormProps {
  /**
   * Your sign-up route, such as `/signup`. The form posts its `email`,
   * `password` and `confirm-password` there, also before and without the
   * script, so check them on the server too. Without it, the form is a
   * demo: it says what it would send and sends nothing, and its Create
   * Account button waits for the script.
   */
  action?: string
  /** Your sign-in page. */
  signInHref?: string
  /** Your terms of service. */
  termsHref?: string
  /** Your privacy policy. */
  privacyHref?: string
}

/**
 * A card with the signup form beside a cover from 48rem: email, and a
 * password of at least 8 characters beside its confirmation, then Create
 * Account, Apple, Google and Meta as icon buttons, and the terms below it.
 * The provider buttons do nothing here: make each a link to your provider's
 * sign-up route. The cover is a drawn placeholder: put your own image there.
 */
export function SignupForm(handle: Handle<SignupFormProps>) {
  let status = ''
  let listening = false
  let form: HTMLFormElement | null = null
  handle.queueTask(() => {
    listening = true
    matchPasswords(form)
    void handle.update()
  })

  function say(message: string) {
    status = message
    void handle.update()
  }

  let provider = (name: string) =>
    on<HTMLButtonElement>('click', () => say(`Demo: nothing was sent. Your app would continue with ${name} here.`))

  return () => {
    let { action, signInHref = '#', termsHref = '#', privacyHref = '#' } = handle.props

    return (
      <div mix={styles.root}>
        <Card mix={styles.card}>
          <CardContent mix={styles.content}>
            <form
              method="post"
              action={action}
              mix={[
                styles.form,
                ref((node) => (form = node)),
                on('input', (event) => matchPasswords(event.currentTarget)),
                on('submit', (event) => {
                  if (handle.props.action) return
                  event.preventDefault()
                  let email = String(new FormData(event.currentTarget).get('email'))
                  say(`Demo: nothing was sent. Your app would create an account for ${email} here.`)
                }),
              ]}
            >
              <FieldGroup>
                <div mix={styles.intro}>
                  <h1 mix={styles.title}>Create your account</h1>
                  <p mix={styles.lead}>Enter your email below to create your account</p>
                </div>
                <Field>
                  <FieldLabel for="email">Email</FieldLabel>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autocomplete="email"
                    placeholder="m@example.com"
                    aria-describedby="email-description"
                    required
                  />
                  <FieldDescription id="email-description">
                    We'll use this to contact you. We will not share your email with anyone else.
                  </FieldDescription>
                </Field>
                <Field>
                  <Field mix={styles.passwords}>
                    <Field>
                      <FieldLabel for="password">Password</FieldLabel>
                      <Input
                        id="password"
                        name="password"
                        type="password"
                        autocomplete="new-password"
                        minLength={8}
                        aria-describedby="password-description"
                        required
                      />
                    </Field>
                    <Field>
                      <FieldLabel for="confirm-password">Confirm Password</FieldLabel>
                      <Input
                        id="confirm-password"
                        name="confirm-password"
                        type="password"
                        autocomplete="new-password"
                        minLength={8}
                        aria-describedby="password-description"
                        required
                      />
                    </Field>
                  </Field>
                  <FieldDescription id="password-description">Must be at least 8 characters long.</FieldDescription>
                </Field>
                <Field>
                  <Button type="submit" disabled={!action && !listening}>
                    Create Account
                  </Button>
                  <p role="status" mix={styles.status}>
                    {status}
                  </p>
                </Field>
                <FieldSeparator>Or continue with</FieldSeparator>
                <Field mix={styles.providers}>
                  <Button variant="outline" type="button" mix={provider('Apple')}>
                    <AppleIcon />
                    <span mix={styles.label}>Sign up with Apple</span>
                  </Button>
                  <Button variant="outline" type="button" mix={provider('Google')}>
                    <GoogleIcon />
                    <span mix={styles.label}>Sign up with Google</span>
                  </Button>
                  <Button variant="outline" type="button" mix={provider('Meta')}>
                    <MetaIcon />
                    <span mix={styles.label}>Sign up with Meta</span>
                  </Button>
                </Field>
                <FieldDescription mix={styles.signIn}>
                  Already have an account? <a href={signInHref}>Sign in</a>
                </FieldDescription>
              </FieldGroup>
            </form>
            <div aria-hidden="true" mix={styles.cover}>
              <ImageIcon />
            </div>
          </CardContent>
        </Card>
        <FieldDescription mix={styles.terms}>
          By clicking continue, you agree to our <a href={termsHref}>Terms of Service</a> and{' '}
          <a href={privacyHref}>Privacy Policy</a>.
        </FieldDescription>
      </div>
    )
  }
}
