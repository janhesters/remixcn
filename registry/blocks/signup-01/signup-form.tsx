// RemixCN Signup 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  // A rule of its own: Field Description's start alignment beats an equal rule that rendered first.
  signIn: css({ paddingInline: space(6), textAlign: 'center', textWrap: 'balance' }),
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
   * Your sign-up route, such as `/signup`. The form posts its `name`,
   * `email`, `password` and `confirm-password` there, also before and
   * without the script, so check them on the server too. Without it, the
   * form is a demo: it says what it would send and sends nothing, and its
   * Create Account button waits for the script.
   */
  action?: string
  /** Your sign-in page. */
  signInHref?: string
}

/**
 * A signup card: full name, email, a password of at least 8 characters and
 * its confirmation, each with its help text, then Create Account, Sign up
 * with Google and a link to sign in. Sign up with Google does nothing here:
 * make it a link to your provider's sign-up route.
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

  return () => {
    let { action, signInHref = '#' } = handle.props

    return (
      <Card>
        <CardHeader>
          <CardTitle level={1}>Create an account</CardTitle>
          <CardDescription>Enter your information below to create your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            method="post"
            action={action}
            mix={[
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
            <div mix={field.group()}>
              <div mix={field()}>
                <label for="name" mix={field.label()}>
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autocomplete="name"
                  placeholder="John Doe"
                  required
                  mix={input()}
                />
              </div>
              <div mix={field()}>
                <label for="email" mix={field.label()}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autocomplete="email"
                  placeholder="m@example.com"
                  aria-describedby="email-description"
                  required
                  mix={input()}
                />
                <p id="email-description" mix={field.description()}>
                  We'll use this to contact you. We will not share your email with anyone else.
                </p>
              </div>
              <div mix={field()}>
                <label for="password" mix={field.label()}>
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autocomplete="new-password"
                  minLength={8}
                  aria-describedby="password-description"
                  required
                  mix={input()}
                />
                <p id="password-description" mix={field.description()}>
                  Must be at least 8 characters long.
                </p>
              </div>
              <div mix={field()}>
                <label for="confirm-password" mix={field.label()}>
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type="password"
                  autocomplete="new-password"
                  minLength={8}
                  aria-describedby="confirm-password-description"
                  required
                  mix={input()}
                />
                <p id="confirm-password-description" mix={field.description()}>
                  Please confirm your password.
                </p>
              </div>
              <div mix={field.group()}>
                <div mix={field()}>
                  <button type="submit" disabled={!action && !listening} mix={button()}>
                    Create Account
                  </button>
                  <button
                    type="button"
                    mix={[
                      button({ variant: 'outline' }),
                      on('click', () => say('Demo: nothing was sent. Your app would continue with Google here.')),
                    ]}
                  >
                    Sign up with Google
                  </button>
                  <p role="status" mix={styles.status}>
                    {status}
                  </p>
                  <p mix={[field.description(), styles.signIn]}>
                    Already have an account? <a href={signInHref}>Sign in</a>
                  </p>
                </div>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    )
  }
}
