// RemixCN Card examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { onToggleGroupChange, toggleGroup } from '#remixcn/ui/toggle-group.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const fieldStyles = css({ display: 'grid', gap: space(2) })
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
      <div
        dir={dir}
        lang={lang}
        style={spacing ? { '--card-spacing': spacing } : undefined}
        mix={[card(), loginCardStyles]}
      >
        <div mix={card.header()}>
          <div mix={card.title()}>{text.title}</div>
          <div mix={card.description()}>{text.description}</div>
          <div mix={card.action()}>
            <button mix={button({ variant: 'link' })}>{text.signUp}</button>
          </div>
        </div>
        <div mix={card.content()}>
          <form id={form} action={action} method="post">
            <div mix={loginFieldsStyles}>
              <div mix={fieldStyles}>
                <label for={email} mix={label()}>
                  {text.email}
                </label>
                <input id={email} name="email" type="email" placeholder="m@example.com" required mix={input()} />
              </div>
              <div mix={fieldStyles}>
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
        </div>
        <div mix={[card.footer(), stackedFooterStyles]}>
          <button type="submit" form={form} mix={[button(), fullWidth]}>
            {text.login}
          </button>
          <button mix={[button({ variant: 'outline' }), fullWidth]}>{text.loginWithGoogle}</button>
        </div>
      </div>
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
    <div mix={[card({ size: 'sm' }), smallCardStyles]}>
      <div mix={card.header()}>
        <div mix={card.title()}>Scheduled reports</div>
        <div mix={card.description()}>Weekly snapshots. No more manual exports.</div>
      </div>
      <div mix={card.content()}>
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
      </div>
      <div mix={[card.footer(), stackedFooterStyles]}>
        <button mix={[button({ size: 'sm' }), fullWidth]}>Set up scheduled reports</button>
        <button mix={[button({ variant: 'outline', size: 'sm' }), fullWidth]}>See what's new</button>
      </div>
    </div>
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
      <toggleGroup.Context variant="outline" size="sm" value={[spacing]}>
        <div
          aria-label="Card spacing"
          mix={[
            toggleGroup.root(),
            centeredStyles,
            onToggleGroupChange((event) => {
              if (!event.value[0]) return
              spacing = event.value[0]
              void handle.update()
            }),
          ]}
        >
          {spacingOptions.map((option) => (
            <button key={option.value} mix={toggleGroup.item({ value: option.value })}>
              {option.label}
            </button>
          ))}
        </div>
      </toggleGroup.Context>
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
    <div mix={[card(), termsCardStyles]}>
      <div mix={card.header()}>
        <div id={`${handle.id}-title`} mix={card.title()}>
          Terms of Service
        </div>
        <div mix={card.description()}>Review the terms before accepting the agreement.</div>
      </div>
      <div mix={[card.content(), termsContentStyles]}>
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
      </div>
      <div mix={[card.footer(), endFooterStyles]}>
        <button mix={button({ variant: 'outline' })}>Decline</button>
        <button mix={button()}>Accept</button>
      </div>
    </div>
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

const singleFooterStyles = css({ gap: 0 })

/** An image above the header, with a badge as the header's action. */
export function CardImage() {
  return () => (
    <div mix={[card(), imageCardStyles]}>
      <div mix={coverShadeStyles} />
      <img src={cover} alt="Event cover" width="160" height="90" mix={coverStyles} />
      <div mix={card.header()}>
        <div mix={card.action()}>
          <span mix={badge({ variant: 'secondary' })}>Featured</span>
        </div>
        <div mix={card.title()}>Design systems meetup</div>
        <div mix={card.description()}>A practical talk on component APIs, accessibility, and shipping faster.</div>
      </div>
      <div mix={[card.footer(), singleFooterStyles]}>
        <button mix={[button(), fullWidth]}>View Event</button>
      </div>
    </div>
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

const hebrewLoginText: LoginText = {
  title: 'התחבר לחשבון שלך',
  description: 'הזן את האימייל שלך למטה כדי להתחבר לחשבון שלך',
  signUp: 'הירשם',
  email: 'אימייל',
  password: 'סיסמה',
  forgotPassword: 'שכחת את הסיסמה?',
  login: 'התחבר',
  loginWithGoogle: 'התחבר עם Google',
}

/** The login card in Arabic, right to left: dir="rtl" on the card mirrors its header, fields and link, and lang="ar" lets a screen reader read it in Arabic. */
export function CardRtl(handle: Handle<{ action: string; language?: 'ar' | 'he' | 'en' }>) {
  let texts = { ar: arabicLoginText, he: hebrewLoginText, en: loginText }

  return () => {
    let { action, language = 'ar' } = handle.props
    return <LoginCard action={action} text={texts[language]} dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} />
  }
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
      <div role="region" aria-labelledby={title} mix={card()}>
        <div mix={card.header()}>
          <h3 id={title} mix={card.title()}>
            Send a reminder
          </h3>
          <div mix={card.description()}>Acme Labs gets an email with a link to pay INV-0042.</div>
          <div mix={card.action()}>
            <button mix={button({ variant: 'link', size: 'sm' })}>Preview</button>
          </div>
        </div>
        <div mix={card.content()}>
          <form id={`${handle.id}-form`} action={handle.props.action} method="post" mix={stackStyles}>
            <div mix={fieldStyles}>
              <label for={email} mix={label()}>
                Billing email
              </label>
              <input id={email} name="email" type="email" required defaultValue="billing@acme.example" mix={input()} />
            </div>
          </form>
        </div>
        <div mix={card.footer()}>
          <button type="submit" form={`${handle.id}-form`} name="intent" value="remind" mix={[button(), fullWidth]}>
            Send reminder
          </button>
        </div>
      </div>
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
        <div key={size} mix={card({ size: size })}>
          <div mix={card.header({ border: true })}>
            <h3 mix={card.title()}>INV-0042</h3>
            <div mix={card.description()}>{size === 'sm' ? 'Small size' : 'Default size'}, due 4 November</div>
          </div>
          <div mix={card.content()}>
            <ul mix={linesStyles}>
              {lines.map((line) => (
                <li key={line.label} mix={lineStyles}>
                  <span>{line.label}</span>
                  <span>{line.amount}</span>
                </li>
              ))}
            </ul>
          </div>
          <div mix={card.footer()}>
            <p mix={totalStyles}>€1,200.00</p>
          </div>
        </div>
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
    <div mix={card()}>
      <img src={chart} alt="Revenue rising from January to June" width="320" height="160" />
      <div mix={card.header()}>
        <h3 mix={card.title()}>Revenue report</h3>
        <div mix={card.description()}>January to June</div>
      </div>
      <div mix={card.footer()}>
        <button mix={button({ variant: 'outline', size: 'sm' })}>Download</button>
      </div>
    </div>
  )
}

const roomyStyles = css({ '--card-spacing': space(10) })

/** --card-spacing sets the padding and gaps of every part. */
export function CardCustomSpacing() {
  return () => (
    <div mix={[card(), roomyStyles]}>
      <div mix={card.header()}>
        <h3 mix={card.title()}>Annual plan</h3>
        <div mix={card.description()}>2.5rem around and between the parts.</div>
      </div>
      <div mix={card.content()}>Billed once a year, with two months free.</div>
    </div>
  )
}
