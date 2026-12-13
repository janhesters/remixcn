// RemixCN Direction examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { badge } from '#remixcn/ui/badge.tsx'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#remixcn/ui/breadcrumb.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { directionOf } from '#remixcn/ui/direction.tsx'
import type { Direction } from '#remixcn/ui/direction.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { Progress, ProgressLabel, ProgressValue } from '#remixcn/ui/progress.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })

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

const loginStatusStyles = css({
  minHeight: 'var(--text-sm--line-height)',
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
export const DirectionDemo = clientEntry(import.meta.url, function DirectionDemo(handle: Handle) {
  let submitted = false

  return () => {
    let form = `${handle.id}-form`
    let email = `${handle.id}-email`
    let password = `${handle.id}-password`

    return (
      <Card dir="rtl" lang="ar" mix={loginCardStyles}>
        <CardHeader>
          <CardTitle level={3}>تسجيل الدخول إلى حسابك</CardTitle>
          <CardDescription>أدخل بريدك الإلكتروني أدناه لتسجيل الدخول إلى حسابك</CardDescription>
          <CardAction>
            <button mix={button({ variant: 'link' })}>إنشاء حساب</button>
          </CardAction>
        </CardHeader>
        <CardContent>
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
                  البريد الإلكتروني
                </label>
                <input id={email} name="email" type="email" placeholder="m@example.com" required mix={input()} />
              </div>
              <div mix={loginFieldStyles}>
                <div mix={passwordRowStyles}>
                  <label for={password} mix={label()}>
                    كلمة المرور
                  </label>
                  <a href="#" mix={forgotStyles}>
                    نسيت كلمة المرور؟
                  </a>
                </div>
                <input id={password} type="password" required mix={input()} />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter mix={loginFooterStyles}>
          <button type="submit" form={form} mix={[button(), fullWidth]}>
            تسجيل الدخول
          </button>
          <button mix={[button({ variant: 'outline' }), fullWidth]}>تسجيل الدخول باستخدام Google</button>
          <p role="status" mix={[loginStatusStyles, fullWidth]}>
            {submitted ? 'هذا مثال، فلم يُرسَل شيء.' : ''}
          </p>
        </CardFooter>
      </Card>
    )
  }
})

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
  return () => {
    let words = copy[handle.props.locale]

    return (
      <Card size="sm">
        <CardHeader>
          <CardTitle level={3}>{words.title}</CardTitle>
          <CardDescription>{words.due}</CardDescription>
        </CardHeader>
        <CardContent mix={stackStyles}>
          <Breadcrumb aria-label={words.path}>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#home">{words.home}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#invoices">{words.invoices}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>INV-0042</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Progress value={60}>
            <ProgressLabel>{words.sent}</ProgressLabel>
            <ProgressValue />
          </Progress>
          <div mix={rowStyles}>
            <span mix={badge({ variant: 'secondary' })}>{words.sent}</span>
          </div>
        </CardContent>
      </Card>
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
