// RemixCN Card examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { ToggleGroup, ToggleGroupItem, toggleGroupChangeType } from '#remixcn/ui/toggle-group.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const fieldStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: space(1.5),
  '& label': { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)', fontWeight: 500 },
})
const inputStyles = css({
  minHeight: space(9),
  paddingInline: space(2.5),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
})
const fullWidth = css({ width: '100%' })
const totalStyles = css({
  margin: 0,
  fontSize: 'var(--text-2xl)',
  lineHeight: 'var(--text-2xl--line-height)',
  fontWeight: 600,
  overflowWrap: 'anywhere',
})
const linesStyles = css({ display: 'grid', gap: space(2), margin: 0, padding: 0, listStyle: 'none' })
const lineStyles = css({ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', columnGap: space(4) })

const loginCardStyles = css({ width: 'min(100%, 24rem)', marginInline: 'auto' })
const loginFieldsStyles = css({ display: 'flex', flexDirection: 'column', gap: space(6) })
const loginFieldStyles = css({ display: 'grid', gap: space(2) })
const loginLabelRowStyles = css({ display: 'flex', alignItems: 'center' })
const forgotStyles = css({
  display: 'inline-block',
  marginInlineStart: 'auto',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'inherit',
  textDecoration: 'none',
  textUnderlineOffset: '4px',
  '&:hover': { textDecoration: 'underline' },
})
const stackedFooterStyles = css({ flexDirection: 'column' })

interface LoginText {
  title: string
  description: string
  signUp: string
  email: string
  password: string
  forgotPassword: string
  login: string
  loginWithGoogle: string
}

const loginText: LoginText = {
  title: 'Login to your account',
  description: 'Enter your email below to login to your account',
  signUp: 'Sign Up',
  email: 'Email',
  password: 'Password',
  forgotPassword: 'Forgot your password?',
  login: 'Login',
  loginWithGoogle: 'Login with Google',
}

/** The login card the demos share: a header with an action, a native form, and stacked buttons in the footer. */
function LoginCard(
  handle: Handle<{ action: string; text: LoginText; dir?: 'ltr' | 'rtl'; lang?: string; spacing?: string }>,
) {
  return () => {
    let { action, text, dir, lang, spacing } = handle.props
    let form = `${handle.id}-form`
    let email = `${handle.id}-email`
    let password = `${handle.id}-password`

    return (
      <Card dir={dir} lang={lang} style={spacing ? { '--card-spacing': spacing } : undefined} mix={loginCardStyles}>
        <CardHeader>
          <CardTitle>{text.title}</CardTitle>
          <CardDescription>{text.description}</CardDescription>
          <CardAction>
            <button mix={button({ variant: 'link' })}>{text.signUp}</button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form id={form} action={action} method="post">
            <div mix={loginFieldsStyles}>
              <div mix={loginFieldStyles}>
                <label for={email} mix={label()}>
                  {text.email}
                </label>
                <input id={email} name="email" type="email" placeholder="m@example.com" required mix={input()} />
              </div>
              <div mix={loginFieldStyles}>
                <div mix={loginLabelRowStyles}>
                  <label for={password} mix={label()}>
                    {text.password}
                  </label>
                  <a href="#" mix={forgotStyles}>
                    {text.forgotPassword}
                  </a>
                </div>
                <input id={password} name="password" type="password" required mix={input()} />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter mix={stackedFooterStyles}>
          <button type="submit" form={form} mix={[button(), fullWidth]}>
            {text.login}
          </button>
          <button mix={[button({ variant: 'outline' }), fullWidth]}>{text.loginWithGoogle}</button>
        </CardFooter>
      </Card>
    )
  }
}

/**
 * A login form in a card, with Sign Up as the header's action. The native
 * form submits to the action you pass.
 */
export function CardDemo(handle: Handle<{ action: string }>) {
  return () => <LoginCard action={handle.props.action} text={loginText} />
}

function ChevronIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m9 18 6-6-6-6" />
    </Icon>
  )
}

const smallCardStyles = css({ width: 'min(100%, 20rem)', marginInline: 'auto' })
const featureListStyles = css({
  display: 'grid',
  gap: space(2),
  margin: 0,
  paddingBlock: space(2),
  paddingInline: 0,
  listStyle: 'none',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& li': { display: 'flex', gap: space(2) },
  '& svg': {
    flexShrink: 0,
    width: space(4),
    height: space(4),
    marginBlockStart: space(0.5),
    color: 'var(--muted-foreground)',
  },
})

/** The small size: 0.75rem around and between the parts, and a smaller title. */
export function CardSmall() {
  return () => (
    <Card size="sm" mix={smallCardStyles}>
      <CardHeader>
        <CardTitle>Scheduled reports</CardTitle>
        <CardDescription>Weekly snapshots. No more manual exports.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul mix={featureListStyles}>
          <li>
            <ChevronIcon />
            <span>Choose a schedule (daily, or weekly).</span>
          </li>
          <li>
            <ChevronIcon />
            <span>Send to channels or specific teammates.</span>
          </li>
          <li>
            <ChevronIcon />
            <span>Include charts, tables, and key metrics.</span>
          </li>
        </ul>
      </CardContent>
      <CardFooter mix={stackedFooterStyles}>
        <button mix={[button({ size: 'sm' }), fullWidth]}>Set up scheduled reports</button>
        <button mix={[button({ variant: 'outline', size: 'sm' }), fullWidth]}>See what's new</button>
      </CardFooter>
    </Card>
  )
}

const spacingOptions = [
  { label: '16px', value: '4' },
  { label: '20px', value: '5' },
  { label: '24px', value: '6' },
  { label: '32px', value: '8' },
]
const spacingStyles = css({ display: 'grid', gap: space(4), width: 'min(100%, 24rem)', marginInline: 'auto' })
const centeredStyles = css({ justifySelf: 'center' })

/**
 * --card-spacing sets the padding and gaps of every part. Pick a spacing to
 * set it on the card, which keeps its own size's spacing until then.
 */
export const CardSpacing = clientEntry(import.meta.url, function CardSpacing(handle: Handle<{ action: string }>) {
  let spacing = '4'

  return () => (
    <div mix={spacingStyles}>
      <ToggleGroup
        variant="outline"
        size="sm"
        value={[spacing]}
        aria-label="Card spacing"
        mix={[
          centeredStyles,
          on(toggleGroupChangeType, (event) => {
            if (!event.value[0]) return
            spacing = event.value[0]
            void handle.update()
          }),
        ]}
      >
        {spacingOptions.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <LoginCard action={handle.props.action} text={loginText} spacing={space(Number(spacing))} />
    </div>
  )
})

const termsCardStyles = css({ width: 'min(100%, 24rem)', marginInline: 'auto' })
const termsContentStyles = css({ marginBlockEnd: 'calc(var(--card-spacing) * -1)' })
const termsStyles = css({
  display: 'grid',
  gap: space(4),
  maxHeight: space(48),
  marginInline: 'calc(var(--card-spacing) * -1)',
  paddingInline: 'var(--card-spacing)',
  paddingBlock: space(4),
  overflowY: 'scroll',
  borderBlockStart: '1px solid var(--border)',
  backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
  fontSize: 'var(--text-sm)',
  lineHeight: 1.625,
  '& p': { margin: 0 },
})
const endFooterStyles = css({ justifyContent: 'flex-end' })

/**
 * Content that reaches the card's edges: negative margins of
 * var(--card-spacing) undo the content's padding, and the same spacing pads
 * the text inside. The terms scroll, and a keyboard can reach them.
 */
export function CardEdgeToEdge(handle: Handle) {
  return () => (
    <Card mix={termsCardStyles}>
      <CardHeader>
        <CardTitle id={`${handle.id}-title`}>Terms of Service</CardTitle>
        <CardDescription>Review the terms before accepting the agreement.</CardDescription>
      </CardHeader>
      <CardContent mix={termsContentStyles}>
        <div role="region" aria-labelledby={`${handle.id}-title`} tabIndex={0} mix={termsStyles}>
          <p>
            These terms govern your use of the workspace, including access to shared documents, project files, and
            collaboration tools.
          </p>
          <p>
            You are responsible for the content you upload and for ensuring that your team has the appropriate
            permissions to view or edit it.
          </p>
          <p>
            We may update features or limits as the service evolves. When those changes materially affect your workflow,
            we will notify your workspace administrators.
          </p>
          <p>
            By continuing, you agree to keep your account credentials secure and to follow your organization's
            acceptable use policies.
          </p>
        </div>
      </CardContent>
      <CardFooter mix={endFooterStyles}>
        <button mix={button({ variant: 'outline' })}>Decline</button>
        <button mix={button()}>Accept</button>
      </CardFooter>
    </Card>
  )
}

const cover = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f5f5f5"/><stop offset="1" stop-color="#525252"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/></svg>',
)}`
const imageCardStyles = css({
  position: 'relative',
  width: 'min(100%, 24rem)',
  marginInline: 'auto',
  paddingBlockStart: 0,
})
const coverShadeStyles = css({
  position: 'absolute',
  insetBlockStart: 0,
  insetInline: 0,
  zIndex: 30,
  aspectRatio: '16 / 9',
  backgroundColor: 'rgb(0 0 0 / 0.35)',
})
const coverStyles = css({
  position: 'relative',
  zIndex: 20,
  aspectRatio: '16 / 9',
  width: '100%',
  height: 'auto',
  objectFit: 'cover',
  filter: 'grayscale(1) brightness(0.6)',
  ':where([data-theme="dark"]) &': { filter: 'grayscale(1) brightness(0.4)' },
  '@media (prefers-color-scheme: dark)': {
    ':where(:root:not([data-theme="light"])) &': { filter: 'grayscale(1) brightness(0.4)' },
  },
})

/** An image above the header, with a badge as the header's action. */
export function CardImage() {
  return () => (
    <Card mix={imageCardStyles}>
      <div mix={coverShadeStyles} />
      <img src={cover} alt="Event cover" width="160" height="90" mix={coverStyles} />
      <CardHeader>
        <CardAction>
          <span mix={badge({ variant: 'secondary' })}>Featured</span>
        </CardAction>
        <CardTitle>Design systems meetup</CardTitle>
        <CardDescription>A practical talk on component APIs, accessibility, and shipping faster.</CardDescription>
      </CardHeader>
      <CardFooter>
        <button mix={[button(), fullWidth]}>View Event</button>
      </CardFooter>
    </Card>
  )
}

const arabicLoginText: LoginText = {
  title: 'تسجيل الدخول إلى حسابك',
  description: 'أدخل بريدك الإلكتروني أدناه لتسجيل الدخول إلى حسابك',
  signUp: 'إنشاء حساب',
  email: 'البريد الإلكتروني',
  password: 'كلمة المرور',
  forgotPassword: 'نسيت كلمة المرور؟',
  login: 'تسجيل الدخول',
  loginWithGoogle: 'تسجيل الدخول باستخدام Google',
}

/** The login card in Arabic, right to left: dir="rtl" on the card mirrors its header, fields and link, and lang="ar" lets a screen reader read it in Arabic. */
export function CardRtl(handle: Handle<{ action: string }>) {
  return () => <LoginCard action={handle.props.action} text={arabicLoginText} dir="rtl" lang="ar" />
}

/**
 * A form in a card. The title is a heading and names the card, which is a
 * region, and the native form submits to the action you pass.
 */
export function CardWithForm(handle: Handle<{ action: string }>) {
  return () => {
    let title = `${handle.id}-title`
    let email = `${handle.id}-email`

    return (
      <Card role="region" aria-labelledby={title}>
        <CardHeader>
          <CardTitle level={3} id={title}>
            Send a reminder
          </CardTitle>
          <CardDescription>Acme Labs gets an email with a link to pay INV-0042.</CardDescription>
          <CardAction>
            <button mix={button({ variant: 'link', size: 'sm' })}>Preview</button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form id={`${handle.id}-form`} action={handle.props.action} method="post" mix={stackStyles}>
            <div mix={fieldStyles}>
              <label for={email}>Billing email</label>
              <input
                id={email}
                name="email"
                type="email"
                required
                defaultValue="billing@acme.example"
                mix={inputStyles}
              />
            </div>
          </form>
        </CardContent>
        <CardFooter>
          <button type="submit" form={`${handle.id}-form`} name="intent" value="remind" mix={[button(), fullWidth]}>
            Send reminder
          </button>
        </CardFooter>
      </Card>
    )
  }
}

const lines = [
  { label: 'Design work', amount: '€900.00' },
  { label: 'Hosting', amount: '€300.00' },
]

/** The default and the small size, with a border under the header. */
export function CardSizes() {
  return () => (
    <div mix={stackStyles}>
      {(['default', 'sm'] as const).map((size) => (
        <Card key={size} size={size}>
          <CardHeader border>
            <CardTitle level={3}>INV-0042</CardTitle>
            <CardDescription>{size === 'sm' ? 'Small size' : 'Default size'}, due 4 November</CardDescription>
          </CardHeader>
          <CardContent>
            <ul mix={linesStyles}>
              {lines.map((line) => (
                <li key={line.label} mix={lineStyles}>
                  <span>{line.label}</span>
                  <span>{line.amount}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <p mix={totalStyles}>€1,200.00</p>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

const chart = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160"><rect width="320" height="160" fill="#d4d4d4"/><path d="M0 130 60 105 120 115 180 70 240 82 320 30V160H0Z" fill="#737373"/></svg>',
)}`

/** An image that starts the card reaches its edges. */
export function CardWithImage() {
  return () => (
    <Card>
      <img src={chart} alt="Revenue rising from January to June" width="320" height="160" />
      <CardHeader>
        <CardTitle level={3}>Revenue report</CardTitle>
        <CardDescription>January to June</CardDescription>
      </CardHeader>
      <CardFooter>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Download</button>
      </CardFooter>
    </Card>
  )
}

const roomyStyles = css({ '--card-spacing': space(10) })

/** --card-spacing sets the padding and gaps of every part. */
export function CardCustomSpacing() {
  return () => (
    <Card mix={roomyStyles}>
      <CardHeader>
        <CardTitle level={3}>Annual plan</CardTitle>
        <CardDescription>2.5rem around and between the parts.</CardDescription>
      </CardHeader>
      <CardContent>Billed once a year, with two months free.</CardContent>
    </Card>
  )
}
