// RemixCN Direction examples: https://janhesters.github.io/remixcn/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Badge } from '#remixcn/ui/badge.tsx'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '#remixcn/ui/breadcrumb.tsx'
import { Button } from '#remixcn/ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'
import { DirectionProvider, getDirection } from '#remixcn/ui/direction.tsx'
import type { Direction } from '#remixcn/ui/direction.tsx'
import { Input } from '#remixcn/ui/input.tsx'
import { Label } from '#remixcn/ui/label.tsx'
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

const loginStatusStyles = css({
  minHeight: 'var(--text-sm--line-height)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
})

/**
 * A login card in Arabic. The provider turns the whole card right to left.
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
      <DirectionProvider direction="rtl" lang="ar">
        <Card mix={loginCardStyles}>
          <CardHeader>
            <CardTitle level={3}>تسجيل الدخول إلى حسابك</CardTitle>
            <CardDescription>أدخل بريدك الإلكتروني أدناه لتسجيل الدخول إلى حسابك</CardDescription>
            <CardAction>
              <Button variant="link">إنشاء حساب</Button>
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
                  <Label for={email}>البريد الإلكتروني</Label>
                  <Input id={email} name="email" type="email" placeholder="m@example.com" required />
                </div>
                <div mix={loginFieldStyles}>
                  <div mix={passwordRowStyles}>
                    <Label for={password}>كلمة المرور</Label>
                    <a href="#" mix={forgotStyles}>
                      نسيت كلمة المرور؟
                    </a>
                  </div>
                  <Input id={password} type="password" required />
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter mix={loginFooterStyles}>
            <Button type="submit" form={form} mix={fullWidth}>
              تسجيل الدخول
            </Button>
            <Button variant="outline" mix={fullWidth}>
              تسجيل الدخول باستخدام Google
            </Button>
            <p role="status" mix={[loginStatusStyles, fullWidth]}>
              {submitted ? 'هذا مثال، فلم يُرسَل شيء.' : ''}
            </p>
          </CardFooter>
        </Card>
      </DirectionProvider>
    )
  }
})

const copy = {
  ltr: { title: 'Invoice INV-0042', due: 'Due 4 November', home: 'Home', invoices: 'Invoices', sent: 'Sent' },
  rtl: { title: 'الفاتورة INV-0042', due: 'تستحق في 4 نوفمبر', home: 'الرئيسية', invoices: 'الفواتير', sent: 'مرسلة' },
}

/** Reads the nearest provider's direction while it renders, to pick its words. */
function InvoiceSummary(handle: Handle) {
  return () => {
    let direction = getDirection(handle)
    let words = copy[direction]

    return (
      <Card size="sm">
        <CardHeader>
          <CardTitle level={3}>{words.title}</CardTitle>
          <CardDescription>{words.due}</CardDescription>
        </CardHeader>
        <CardContent mix={stackStyles}>
          <Breadcrumb aria-label={direction === 'rtl' ? 'المسار' : 'Location'}>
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
            <Badge variant="secondary">{words.sent}</Badge>
          </div>
        </CardContent>
      </Card>
    )
  }
}

/** A right-to-left subtree with a left-to-right one inside it. Each keeps its own direction. */
export function DirectionNested() {
  return () => (
    <DirectionProvider direction="rtl" lang="ar">
      <div mix={stackStyles}>
        <InvoiceSummary />
        <DirectionProvider direction="ltr" lang="en">
          <InvoiceSummary />
        </DirectionProvider>
      </div>
    </DirectionProvider>
  )
}

/** Switches the direction of a subtree. Logical properties, :dir() and getDirection() follow. */
export const DirectionSwitch = clientEntry(import.meta.url, function DirectionSwitch(handle: Handle) {
  let direction: Direction = 'ltr'

  return () => (
    <div mix={stackStyles}>
      <div>
        <Button
          variant="outline"
          size="sm"
          aria-pressed={direction === 'rtl' ? 'true' : 'false'}
          mix={on('click', () => {
            direction = direction === 'ltr' ? 'rtl' : 'ltr'
            void handle.update()
          })}
        >
          Right to left
        </Button>
      </div>
      <DirectionProvider direction={direction} lang={direction === 'rtl' ? 'ar' : 'en'}>
        <InvoiceSummary />
      </DirectionProvider>
    </div>
  )
})
