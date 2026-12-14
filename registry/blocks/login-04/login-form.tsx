// RemixCN Login 04: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardContent } from '#remixcn/ui/card.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

import { AppleIcon, CoverImage, GoogleIcon, MetaIcon } from '#remixcn/components/blocks/login-04/icons.tsx'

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
  labelRow: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: space(2) }),
  recover: css({
    marginInlineStart: 'auto',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'inherit',
    textDecoration: 'none',
    textUnderlineOffset: '2px',
    '&:hover': { textDecoration: 'underline' },
  }),
  providers: css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: space(4) }),
  label: css(visuallyHidden),
  // A rule of its own: Field Description's start alignment beats an equal rule that rendered first.
  signUp: css({ textAlign: 'center', textWrap: 'balance' }),
  terms: css({ paddingInline: space(6), textAlign: 'center' }),
  cover: css({
    display: 'none',
    position: 'relative',
    backgroundColor: 'var(--muted)',
    [medium]: { display: 'block' },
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
 * A card with the login form beside a cover from 48rem: email and password,
 * with a link to recover the password, Login, then Apple, Google and Meta as
 * icon buttons, and the terms below it. The provider buttons do nothing
 * here: make each a link to your provider's sign-in route. The cover is
 * shadcn's placeholder: put your own image there.
 */
export function LoginForm(handle: Handle<LoginFormProps>) {
  // Ids from the form's own handle, so each of two forms on a page keeps its labels.
  let id = (name: string) => `login-04-${handle.id}-${name}`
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
        <Card mix={styles.card}>
          <CardContent mix={styles.content}>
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
                  <h1 mix={styles.title}>Welcome back</h1>
                  <p mix={styles.lead}>Login to your Acme Inc account</p>
                </div>
                <div mix={field()}>
                  <label for={id('email')} mix={field.label()}>
                    Email
                  </label>
                  <input
                    id={id('email')}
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
                    <label for={id('password')} mix={field.label()}>
                      Password
                    </label>
                    <a href={forgotPasswordHref} mix={styles.recover}>
                      Forgot your password?
                    </a>
                  </div>
                  <input
                    id={id('password')}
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
                <div mix={[field(), styles.providers]}>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Apple')]}>
                    <AppleIcon />
                    <span mix={styles.label}>Login with Apple</span>
                  </button>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Google')]}>
                    <GoogleIcon />
                    <span mix={styles.label}>Login with Google</span>
                  </button>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Meta')]}>
                    <MetaIcon />
                    <span mix={styles.label}>Login with Meta</span>
                  </button>
                </div>
                <p mix={[field.description(), styles.signUp]}>
                  Don't have an account? <a href={signUpHref}>Sign up</a>
                </p>
              </div>
            </form>
            <div aria-hidden="true" mix={styles.cover}>
              <CoverImage />
            </div>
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
