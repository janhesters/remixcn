// RemixCN Login 03: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

import { AppleIcon, GoogleIcon } from '#remixcn/components/blocks/login-03/icons.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  root: css({ display: 'flex', flexDirection: 'column', gap: space(6) }),
  header: css({ textAlign: 'center' }),
  title: css({ fontSize: 'var(--text-xl)', lineHeight: 'var(--text-xl--line-height)' }),
  labelRow: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: space(2) }),
  recover: css({
    marginInlineStart: 'auto',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'inherit',
    textDecoration: 'none',
    textUnderlineOffset: '4px',
    '&:hover': { textDecoration: 'underline' },
  }),
  // A rule of its own: Field Description's start alignment beats an equal rule that rendered first.
  signUp: css({ textAlign: 'center', textWrap: 'balance' }),
  terms: css({ paddingInline: space(6), textAlign: 'center' }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    textAlign: 'center',
    overflowWrap: 'anywhere',
    '&:empty': visuallyHidden,
  }),
}

export interface LoginFormProps {
  /**
   * Your sign-in route, such as `/login`. The form posts its `email` and
   * `password` there, also before and without the script. Without it, the
   * form is a demo: it says what it would send and sends nothing, and its
   * Login button waits for the script.
   */
  action?: string
  /** Your password recovery page. */
  forgotPasswordHref?: string
  /** Your sign-up page. */
  signUpHref?: string
  /** Your terms of service. */
  termsHref?: string
  /** Your privacy policy. */
  privacyHref?: string
}

/**
 * A login card that starts with Apple and Google, then email and password,
 * with a link to recover the password, Login and a link to sign up, and the
 * terms below it. The provider buttons do nothing here: make each a link to
 * your provider's sign-in route.
 */
export function LoginForm(handle: Handle<LoginFormProps>) {
  let status = ''
  let listening = false
  handle.queueTask(() => {
    listening = true
    void handle.update()
  })

  function say(message: string) {
    status = message
    void handle.update()
  }

  let provider = (name: string) =>
    on<HTMLButtonElement>('click', () => say(`Demo: nothing was sent. Your app would continue with ${name} here.`))

  return () => {
    let { action, forgotPasswordHref = '#', signUpHref = '#', termsHref = '#', privacyHref = '#' } = handle.props

    return (
      <div mix={styles.root}>
        <Card>
          <CardHeader mix={styles.header}>
            <CardTitle level={1} mix={styles.title}>
              Welcome back
            </CardTitle>
            <CardDescription>Login with your Apple or Google account</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              method="post"
              action={action}
              mix={on('submit', (event) => {
                if (handle.props.action) return
                event.preventDefault()
                let email = String(new FormData(event.currentTarget).get('email'))
                say(`Demo: nothing was sent. Your app would sign in ${email} here.`)
              })}
            >
              <div mix={field.group()}>
                <div mix={field()}>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Apple')]}>
                    <AppleIcon data-icon="inline-start" />
                    Login with Apple
                  </button>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Google')]}>
                    <GoogleIcon data-icon="inline-start" />
                    Login with Google
                  </button>
                </div>
                <div mix={field.separator()}>
                  <hr />
                  Or continue with
                </div>
                <div mix={field()}>
                  <label for="email" mix={field.label()}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autocomplete="username"
                    placeholder="m@example.com"
                    required
                    mix={input()}
                  />
                </div>
                <div mix={field()}>
                  <div mix={styles.labelRow}>
                    <label for="password" mix={field.label()}>
                      Password
                    </label>
                    <a href={forgotPasswordHref} mix={styles.recover}>
                      Forgot your password?
                    </a>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autocomplete="current-password"
                    required
                    mix={input()}
                  />
                </div>
                <div mix={field()}>
                  <button type="submit" disabled={!action && !listening} mix={button()}>
                    Login
                  </button>
                  <p role="status" mix={styles.status}>
                    {status}
                  </p>
                  <p mix={[field.description(), styles.signUp]}>
                    Don't have an account? <a href={signUpHref}>Sign up</a>
                  </p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
        <p mix={[field.description(), styles.terms]}>
          By clicking continue, you agree to our <a href={termsHref}>Terms of Service</a> and{' '}
          <a href={privacyHref}>Privacy Policy</a>.
        </p>
      </div>
    )
  }
}
