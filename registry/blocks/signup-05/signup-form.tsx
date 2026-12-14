// RemixCN Signup 05: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

import { AppleIcon, GalleryIcon, GoogleIcon } from '#remixcn/components/blocks/signup-05/icons.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  root: css({ display: 'flex', flexDirection: 'column', gap: space(6) }),
  intro: css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(2), textAlign: 'center' }),
  brand: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: space(2),
    fontWeight: 500,
    color: 'inherit',
    textDecoration: 'none',
  }),
  logo: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: space(8),
    height: space(8),
    borderRadius: 'var(--radius-md)',
    '& svg': { width: space(6), height: space(6) },
  }),
  hidden: css(visuallyHidden),
  title: css({
    margin: 0,
    fontSize: 'var(--text-xl)',
    lineHeight: 'var(--text-xl--line-height)',
    fontWeight: 700,
    overflowWrap: 'anywhere',
  }),
  // A rule of its own: Field Description's start alignment beats an equal rule that rendered first.
  signIn: css({ textAlign: 'center', textWrap: 'balance' }),
  providers: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    '@media (width >= 40rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
  }),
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

export interface SignupFormProps {
  /**
   * Your sign-up route, such as `/signup`. The form posts its `email` there,
   * also before and without the script. Without it, the form is a demo: it
   * says what it would send and sends nothing, and its Create Account button
   * waits for the script.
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
 * An email-only signup under the logo: email and Create Account, then Apple
 * and Google, and the terms below it. The provider buttons do nothing here:
 * make each a link to your provider's sign-up route.
 */
export function SignupForm(handle: Handle<SignupFormProps>) {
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
    let { action, signInHref = '#', termsHref = '#', privacyHref = '#' } = handle.props

    return (
      <div mix={styles.root}>
        <form
          method="post"
          action={action}
          mix={on('submit', (event) => {
            if (handle.props.action) return
            event.preventDefault()
            let email = String(new FormData(event.currentTarget).get('email'))
            say(`Demo: nothing was sent. Your app would create an account for ${email} here.`)
          })}
        >
          <div mix={field.group()}>
            <div mix={styles.intro}>
              <a href="#" mix={styles.brand}>
                <span mix={styles.logo}>
                  <GalleryIcon />
                </span>
                <span mix={styles.hidden}>Acme Inc.</span>
              </a>
              <h1 mix={styles.title}>Welcome to Acme Inc.</h1>
              <p mix={[field.description(), styles.signIn]}>
                Already have an account? <a href={signInHref}>Sign in</a>
              </p>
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
                required
                mix={input()}
              />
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
              Or
            </div>
            <div mix={[field(), styles.providers]}>
              <button type="button" mix={[button({ variant: 'outline' }), provider('Apple')]}>
                <AppleIcon data-icon="inline-start" />
                Continue with Apple
              </button>
              <button type="button" mix={[button({ variant: 'outline' }), provider('Google')]}>
                <GoogleIcon data-icon="inline-start" />
                Continue with Google
              </button>
            </div>
          </div>
        </form>
        <p mix={[field.description(), styles.terms]}>
          By clicking continue, you agree to our <a href={termsHref}>Terms of Service</a> and{' '}
          <a href={privacyHref}>Privacy Policy</a>.
        </p>
      </div>
    )
  }
}
