// RemixCN Direction examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { badge } from '#remixcn/ui/badge.tsx'
import { breadcrumb } from '#remixcn/ui/breadcrumb.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { directionOf } from '#remixcn/ui/direction.tsx'
import type { Direction } from '#remixcn/ui/direction.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { progress } from '#remixcn/ui/progress.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
// The progress bar's label at the start, its value at the end, and the bar on its own line below them.
const labeledStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(3), minWidth: 0 })
const labelStyles = css({ fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)', fontWeight: 500 })
const valueStyles = css({
  marginInlineStart: 'auto',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  fontVariantNumeric: 'tabular-nums',
})

const loginCardStyles = css({ width: '24rem', maxWidth: '100%' })
const loginFieldsStyles = css({ display: 'flex', flexDirection: 'column', gap: space(6) })
const loginFieldStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(2) })
const passwordRowStyles = css({ display: 'flex', alignItems: 'center' })
const forgotStyles = css({
  marginInlineStart: 'auto',
  display: 'inline-block',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'inherit',
  textDecoration: 'none',
  textUnderlineOffset: '4px',
  '&:hover': { textDecoration: 'underline' },
})
const loginFooterStyles = css({ flexDirection: 'column', gap: space(2) })
const fullWidth = css({ width: '100%' })

// Shares the button's row without margins, so the row keeps its height once the reading shows.
const readingStyles = css({
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
})

// While empty, the status stays on the page, out of the footer's flow, so its first message is announced.
const emptyStatusStyles = css(visuallyHidden)
const loginStatusStyles = css({
  margin: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
})

/**
 * A login card in Arabic. Its dir and lang turn the whole card right to left.
 * The form keeps its fields on the page: a submit only says so. The password
 * field has no name, so its value never joins the form's data, also before
 * the script runs or without it. Give it a name in your own form.
 */
export const DirectionDemo = clientEntry(
  import.meta.url,
  function DirectionDemo(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let translations = {
      ar: {
        kept: 'هذا مثال، فلم يُرسَل شيء.',
        title: 'تسجيل الدخول إلى حسابك',
        description: 'أدخل بريدك الإلكتروني أدناه لتسجيل الدخول إلى حسابك',
        signUp: 'إنشاء حساب',
        email: 'البريد الإلكتروني',
        password: 'كلمة المرور',
        forgotPassword: 'نسيت كلمة المرور؟',
        login: 'تسجيل الدخول',
        loginWithGoogle: 'تسجيل الدخول باستخدام Google',
      },
      he: {
        kept: 'זו דוגמה, ולכן דבר לא נשלח.',
        title: 'התחבר לחשבון שלך',
        description: 'הזן את האימייל שלך למטה כדי להתחבר לחשבון שלך',
        signUp: 'הירשם',
        email: 'אימייל',
        password: 'סיסמה',
        forgotPassword: 'שכחת את הסיסמה?',
        login: 'התחבר',
        loginWithGoogle: 'התחבר עם Google',
      },
      en: {
        kept: 'This is an example, so nothing was sent.',
        title: 'Login to your account',
        description: 'Enter your email below to login to your account',
        signUp: 'Sign Up',
        email: 'Email',
        password: 'Password',
        forgotPassword: 'Forgot your password?',
        login: 'Login',
        loginWithGoogle: 'Login with Google',
      },
    }
    let submitted = false

    return () => {
      let { language = 'ar' } = handle.props
      let text = translations[language]
      let form = `${handle.id}-form`
      let email = `${handle.id}-email`
      let password = `${handle.id}-password`

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={[card(), loginCardStyles]}>
          <div mix={card.header()}>
            <h3 mix={card.title()}>{text.title}</h3>
            <div mix={card.description()}>{text.description}</div>
            <div mix={card.action()}>
              <button mix={button({ variant: 'link' })}>{text.signUp}</button>
            </div>
          </div>
          <div mix={card.content()}>
            <form
              id={form}
              method="post"
              mix={on('submit', (event) => {
                event.preventDefault()
                submitted = true
                void handle.update()
              })}
            >
              <div mix={loginFieldsStyles}>
                <div mix={loginFieldStyles}>
                  <label for={email} mix={label()}>
                    {text.email}
                  </label>
                  <input id={email} name="email" type="email" placeholder="m@example.com" required mix={input()} />
                </div>
                <div mix={loginFieldStyles}>
                  <div mix={passwordRowStyles}>
                    <label for={password} mix={label()}>
                      {text.password}
                    </label>
                    <a href="#" mix={forgotStyles}>
                      {text.forgotPassword}
                    </a>
                  </div>
                  <input id={password} type="password" required mix={input()} />
                </div>
              </div>
            </form>
          </div>
          <div mix={[card.footer(), loginFooterStyles]}>
            <button type="submit" form={form} mix={[button(), fullWidth]}>
              {text.login}
            </button>
            <button mix={[button({ variant: 'outline' }), fullWidth]}>{text.loginWithGoogle}</button>
            <p role="status" mix={submitted ? [loginStatusStyles, fullWidth] : emptyStatusStyles}>
              {submitted ? text.kept : ''}
            </p>
          </div>
        </div>
      )
    }
  },
)

type Locale = 'en' | 'ar'

const copy = {
  en: {
    title: 'Invoice INV-0042',
    due: 'Due 4 November',
    home: 'Home',
    invoices: 'Invoices',
    sent: 'Sent',
    path: 'Location',
  },
  ar: {
    title: 'الفاتورة INV-0042',
    due: 'تستحق في 4 نوفمبر',
    home: 'الرئيسية',
    invoices: 'الفواتير',
    sent: 'مرسلة',
    path: 'المسار',
  },
}

const directions: Record<Locale, Direction> = { en: 'ltr', ar: 'rtl' }

/**
 * Picks its words from the locale its caller passes. Its layout, the
 * breadcrumb's chevrons and the progress bar follow the dir around it.
 */
function InvoiceSummary(handle: Handle<{ locale: Locale }>) {
  let labelId = `${handle.id}-sent`

  return () => {
    let words = copy[handle.props.locale]

    return (
      <div mix={card({ size: 'sm' })}>
        <div mix={card.header()}>
          <h3 mix={card.title()}>{words.title}</h3>
          <div mix={card.description()}>{words.due}</div>
        </div>
        <div mix={[card.content(), stackStyles]}>
          <nav aria-label={words.path}>
            <ol mix={breadcrumb()}>
              <li>
                <a href="#home" mix={breadcrumb.link()}>
                  {words.home}
                </a>
              </li>
              <li mix={breadcrumb.separator()} />
              <li>
                <a href="#invoices" mix={breadcrumb.link()}>
                  {words.invoices}
                </a>
              </li>
              <li mix={breadcrumb.separator()} />
              <li>
                <span aria-current="page" mix={breadcrumb.page()}>
                  INV-0042
                </span>
              </li>
            </ol>
          </nav>
          <div mix={labeledStyles}>
            <span id={labelId} mix={labelStyles}>
              {words.sent}
            </span>
            <span aria-hidden="true" mix={valueStyles}>
              60%
            </span>
            <div aria-labelledby={labelId} mix={progress({ value: 60 })}>
              <div mix={progress.indicator()} />
            </div>
          </div>
          <div mix={rowStyles}>
            <span mix={badge({ variant: 'secondary' })}>{words.sent}</span>
          </div>
        </div>
      </div>
    )
  }
}

/** A right-to-left subtree with a left-to-right one inside it. Each keeps its own direction. */
export function DirectionNested() {
  return () => (
    <div dir="rtl" lang="ar" mix={stackStyles}>
      <InvoiceSummary locale="ar" />
      <div dir="ltr" lang="en">
        <InvoiceSummary locale="en" />
      </div>
    </div>
  )
}

/**
 * Switches the locale of a subtree, and with it the words, dir and lang.
 * Logical properties and :dir() follow the dir, and directionOf() reads it
 * in the browser once the subtree renders.
 */
export const DirectionSwitch = clientEntry(import.meta.url, function DirectionSwitch(handle: Handle) {
  let locale: Locale = 'en'
  let subtree: HTMLElement | undefined
  let read: Direction | undefined

  return () => (
    <div mix={stackStyles}>
      <div mix={rowStyles}>
        <button
          aria-pressed={locale === 'ar' ? 'true' : 'false'}
          mix={[
            button({ variant: 'outline', size: 'sm' }),
            on('click', async () => {
              locale = locale === 'en' ? 'ar' : 'en'
              await handle.update()
              read = subtree && directionOf(subtree)
              void handle.update()
            }),
          ]}
        >
          Right to left
        </button>
        <p role="status" mix={readingStyles}>
          {read ? `directionOf() reads ${read}` : ''}
        </p>
      </div>
      <div dir={directions[locale]} lang={locale} mix={ref((node) => (subtree = node))}>
        <InvoiceSummary locale={locale} />
      </div>
    </div>
  )
})
