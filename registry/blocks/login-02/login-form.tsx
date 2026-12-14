// RemixCN Login 02: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

import { GitHubIcon } from '#remixcn/components/blocks/login-02/icons.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  form: css({ display: 'flex', flexDirection: 'column', gap: space(6) }),
  intro: css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(1), textAlign: 'center' }),
  title: css({
    margin: 0,
    fontSize: 'var(--text-2xl)',
    lineHeight: 'var(--text-2xl--line-height)',
    fontWeight: 700,
    overflowWrap: 'anywhere',
  }),
  lead: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    textWrap: 'balance',
  }),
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
}

/**
 * A login form with a heading: email and password, with a link to recover
 * the password, Login, then Login with GitHub below a separator. Login with
 * GitHub does nothing here: make it a link to your provider's sign-in route.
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

  return () => {
    let { action, forgotPasswordHref = '#', signUpHref = '#' } = handle.props

    return (
      <form
        method="post"
        action={action}
        mix={[
          styles.form,
          on('submit', (event) => {
            if (handle.props.action) return
            event.preventDefault()
            let email = String(new FormData(event.currentTarget).get('email'))
            say(`Demo: nothing was sent. Your app would sign in ${email} here.`)
          }),
        ]}
      >
        <div mix={field.group()}>
          <div mix={styles.intro}>
            <h1 mix={styles.title}>Login to your account</h1>
            <p mix={styles.lead}>Enter your email below to login to your account</p>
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
          </div>
          <div mix={field.separator()}>
            <hr />
            Or continue with
          </div>
          <div mix={field()}>
            <button
              type="button"
              mix={[
                button({ variant: 'outline' }),
                on('click', () => say('Demo: nothing was sent. Your app would continue with GitHub here.')),
              ]}
            >
              <GitHubIcon data-icon="inline-start" />
              Login with GitHub
            </button>
            <p mix={[field.description(), styles.signUp]}>
              Don't have an account? <a href={signUpHref}>Sign up</a>
            </p>
          </div>
        </div>
      </form>
    )
  }
}
