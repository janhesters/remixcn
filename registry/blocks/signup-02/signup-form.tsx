// RemixCN Signup 02: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

import { GitHubIcon } from '#remixcn/components/blocks/signup-02/icons.tsx'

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
 * A signup form with a heading: full name, email, a password of at least 8
 * characters and its confirmation, each with its help text, then Create
 * Account, and Sign up with GitHub below a separator. Sign up with GitHub
 * does nothing here: make it a link to your provider's sign-up route.
 */
export function SignupForm(handle: Handle<SignupFormProps>) {
  // Ids from the form's own handle, so each of two forms on a page keeps its labels and help text.
  let id = (name: string) => `signup-02-${handle.id}-${name}`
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
        <div mix={field.group()}>
          <div mix={styles.intro}>
            <h1 mix={styles.title}>Create your account</h1>
            <p mix={styles.lead}>Fill in the form below to create your account</p>
          </div>
          <div mix={field()}>
            <label for={id('name')} mix={field.label()}>
              Full Name
            </label>
            <input
              id={id('name')}
              name="name"
              type="text"
              autocomplete="name"
              placeholder="John Doe"
              required
              mix={input()}
            />
          </div>
          <div mix={field()}>
            <label for={id('email')} mix={field.label()}>
              Email
            </label>
            <input
              id={id('email')}
              name="email"
              type="email"
              autocomplete="email"
              placeholder="m@example.com"
              aria-describedby={id('email-description')}
              required
              mix={input()}
            />
            <p id={id('email-description')} mix={field.description()}>
              We'll use this to contact you. We will not share your email with anyone else.
            </p>
          </div>
          <div mix={field()}>
            <label for={id('password')} mix={field.label()}>
              Password
            </label>
            <input
              id={id('password')}
              name="password"
              type="password"
              autocomplete="new-password"
              minLength={8}
              aria-describedby={id('password-description')}
              required
              mix={input()}
            />
            <p id={id('password-description')} mix={field.description()}>
              Must be at least 8 characters long.
            </p>
          </div>
          <div mix={field()}>
            <label for={id('confirm-password')} mix={field.label()}>
              Confirm Password
            </label>
            <input
              id={id('confirm-password')}
              name="confirm-password"
              type="password"
              autocomplete="new-password"
              minLength={8}
              aria-describedby={id('confirm-password-description')}
              required
              mix={input()}
            />
            <p id={id('confirm-password-description')} mix={field.description()}>
              Please confirm your password.
            </p>
          </div>
          <div mix={field()}>
            <button type="submit" disabled={!action && !listening} mix={button()}>
              Create Account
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
              Sign up with GitHub
            </button>
            <p mix={[field.description(), styles.signIn]}>
              Already have an account? <a href={signInHref}>Sign in</a>
            </p>
          </div>
        </div>
      </form>
    )
  }
}
