// RemixCN Signup 04: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardContent } from '#remixcn/ui/card.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'

import { AppleIcon, GoogleIcon, MetaIcon } from '#remixcn/components/blocks/signup-04/icons.tsx'

/** shadcn's `/placeholder.svg`, byte for byte, so the block ships no file of its own. */
const placeholder = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" fill="none"><rect width="1200" height="1200" fill="#EAEAEA" rx="3"/><g opacity=".5"><g opacity=".5"><path fill="#FAFAFA" d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"/><path stroke="#C9C9C9" stroke-width="2.418" d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"/></g><path stroke="url(#a)" stroke-width="2.418" d="M0-1.209h553.581" transform="scale(1 -1) rotate(45 1163.11 91.165)"/><path stroke="url(#b)" stroke-width="2.418" d="M404.846 598.671h391.726"/><path stroke="url(#c)" stroke-width="2.418" d="M599.5 795.742V404.017"/><path stroke="url(#d)" stroke-width="2.418" d="m795.717 796.597-391.441-391.44"/><path fill="#fff" d="M600.709 656.704c-31.384 0-56.825-25.441-56.825-56.824 0-31.384 25.441-56.825 56.825-56.825 31.383 0 56.824 25.441 56.824 56.825 0 31.383-25.441 56.824-56.824 56.824Z"/><g clip-path="url(#e)"><path fill="#666" fill-rule="evenodd" d="M616.426 586.58h-31.434v16.176l3.553-3.554.531-.531h9.068l.074-.074 8.463-8.463h2.565l7.18 7.181V586.58Zm-15.715 14.654 3.698 3.699 1.283 1.282-2.565 2.565-1.282-1.283-5.2-5.199h-6.066l-5.514 5.514-.073.073v2.876a2.418 2.418 0 0 0 2.418 2.418h26.598a2.418 2.418 0 0 0 2.418-2.418v-8.317l-8.463-8.463-7.181 7.181-.071.072Zm-19.347 5.442v4.085a6.045 6.045 0 0 0 6.046 6.045h26.598a6.044 6.044 0 0 0 6.045-6.045v-7.108l1.356-1.355-1.282-1.283-.074-.073v-17.989h-38.689v23.43l-.146.146.146.147Z" clip-rule="evenodd"/></g><path stroke="#C9C9C9" stroke-width="2.418" d="M600.709 656.704c-31.384 0-56.825-25.441-56.825-56.824 0-31.384 25.441-56.825 56.825-56.825 31.383 0 56.824 25.441 56.824 56.825 0 31.383-25.441 56.824-56.824 56.824Z"/></g><defs><linearGradient id="a" x1="554.061" x2="-.48" y1=".083" y2=".087" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><linearGradient id="b" x1="796.912" x2="404.507" y1="599.963" y2="599.965" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><linearGradient id="c" x1="600.792" x2="600.794" y1="403.677" y2="796.082" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><linearGradient id="d" x1="404.85" x2="796.972" y1="403.903" y2="796.02" gradientUnits="userSpaceOnUse"><stop stop-color="#C9C9C9" stop-opacity="0"/><stop offset=".208" stop-color="#C9C9C9"/><stop offset=".792" stop-color="#C9C9C9"/><stop offset="1" stop-color="#C9C9C9" stop-opacity="0"/></linearGradient><clipPath id="e"><path fill="#fff" d="M581.364 580.535h38.689v38.689h-38.689z"/></clipPath></defs></svg>',
)}`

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
  // In the dark theme, two layers over the picture gray it and dim it to a fifth, as upstream's
  // brightness(0.2) grayscale(1). Their light-dark() colors follow the nearest theme, as the card's do.
  cover: css({
    position: 'relative',
    display: 'none',
    isolation: 'isolate',
    backgroundColor: 'var(--muted)',
    [medium]: { display: 'block' },
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      backgroundColor: 'light-dark(transparent, black)',
      mixBlendMode: 'saturation',
    },
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      backgroundColor: 'light-dark(transparent, rgb(51 51 51))',
      mixBlendMode: 'multiply',
    },
    '@media (forced-colors: active)': { '&::before': { display: 'none' }, '&::after': { display: 'none' } },
  }),
  coverImage: css({
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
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
 * sign-up route. The cover is shadcn's placeholder image, dimmed and gray in
 * the dark theme: put your own image there.
 */
export function SignupForm(handle: Handle<SignupFormProps>) {
  // Ids from the form's own handle, so each of two forms on a page keeps its labels and help text.
  let id = (name: string) => `signup-04-${handle.id}-${name}`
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
              <div mix={field.group()}>
                <div mix={styles.intro}>
                  <h1 mix={styles.title}>Create your account</h1>
                  <p mix={styles.lead}>Enter your email below to create your account</p>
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
                  <div mix={[field(), styles.passwords]}>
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
                        aria-describedby={id('password-description')}
                        required
                        mix={input()}
                      />
                    </div>
                  </div>
                  <p id={id('password-description')} mix={field.description()}>
                    Must be at least 8 characters long.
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
                <div mix={[field(), styles.providers]}>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Apple')]}>
                    <AppleIcon />
                    <span mix={styles.label}>Sign up with Apple</span>
                  </button>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Google')]}>
                    <GoogleIcon />
                    <span mix={styles.label}>Sign up with Google</span>
                  </button>
                  <button type="button" mix={[button({ variant: 'outline' }), provider('Meta')]}>
                    <MetaIcon />
                    <span mix={styles.label}>Sign up with Meta</span>
                  </button>
                </div>
                <p mix={[field.description(), styles.signIn]}>
                  Already have an account? <a href={signInHref}>Sign in</a>
                </p>
              </div>
            </form>
            <div mix={styles.cover}>
              <img src={placeholder} alt="" mix={styles.coverImage} />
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
