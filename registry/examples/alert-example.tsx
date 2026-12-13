// RemixCN Alert examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon } from '#remixcn/lib/icons.tsx'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })

/** Two alerts, each with an icon, a title and a description. */
export function AlertDemo() {
  return () => (
    <div mix={stackStyles}>
      <Alert>
        <CircleCheckIcon />
        <AlertTitle>Payment successful</AlertTitle>
        <AlertDescription>
          Your payment of $29.99 has been processed. A receipt has been sent to your email address.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>New feature available</AlertTitle>
        <AlertDescription>We've added dark mode support. You can enable it in your account settings.</AlertDescription>
      </Alert>
    </div>
  )
}

/** An icon, a title and a description. A default alert doesn't interrupt a screen reader. */
export function AlertBasic() {
  return () => (
    <Alert>
      <CircleCheckIcon />
      <AlertTitle>Account updated successfully</AlertTitle>
      <AlertDescription>
        Your profile information has been saved. Changes will be reflected immediately.
      </AlertDescription>
    </Alert>
  )
}

/** `variant="destructive"`: red, and announced at once, with role="alert". */
export function AlertDestructive() {
  return () => (
    <Alert variant="destructive">
      <CircleAlertIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        Your payment could not be processed. Please check your payment method and try again.
      </AlertDescription>
    </Alert>
  )
}

/** AlertAction puts a button or another action in the end corner. */
export function AlertWithActions() {
  return () => (
    <Alert>
      <AlertTitle>Dark mode is now available</AlertTitle>
      <AlertDescription>Enable it under your profile settings to get started.</AlertDescription>
      <AlertAction>
        <button mix={button({ size: 'xs' })}>Enable</button>
      </AlertAction>
    </Alert>
  )
}

const amberStyles = css({
  borderColor: 'light-dark(oklch(0.924 0.12 95.746), oklch(0.414 0.112 45.904))',
  backgroundColor: 'light-dark(oklch(0.987 0.022 95.277), oklch(0.279 0.077 45.635))',
  color: 'light-dark(oklch(0.414 0.112 45.904), oklch(0.987 0.022 95.277))',
})

/** Your own colors, here amber, with a css() you pass with mix. */
export function AlertCustomColors() {
  return () => (
    <Alert mix={amberStyles} data-override="mix">
      <TriangleAlertIcon />
      <AlertTitle>Your subscription will expire in 3 days.</AlertTitle>
      <AlertDescription>
        Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.
      </AlertDescription>
    </Alert>
  )
}

/** Arabic, right to left: the icon moves to the right edge, and the text starts there. */
export function AlertRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={stackStyles}>
      <Alert>
        <CircleCheckIcon />
        <AlertTitle>تم الدفع بنجاح</AlertTitle>
        <AlertDescription>
          تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان بريدك الإلكتروني.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>ميزة جديدة متاحة</AlertTitle>
        <AlertDescription>لقد أضفنا دعم الوضع الداكن. يمكنك تفعيله في إعدادات حسابك.</AlertDescription>
      </Alert>
    </div>
  )
}

/** An icon before the text takes a column of its own. Links in the title and description are underlined. */
export function AlertWithIcons() {
  return () => (
    <div mix={stackStyles}>
      <Alert>
        <InfoIcon />
        <AlertTitle>
          Reminders now go out at 9:00 in each customer's time zone. <a href="#reminders">Change it</a>.
        </AlertTitle>
      </Alert>
      <Alert>
        <CheckIcon />
        <AlertTitle>Payment received</AlertTitle>
        <AlertDescription>
          Globex paid INV-0042 in full. <a href="#receipt">Send a receipt</a> or <a href="#ledger">open the ledger</a>.
        </AlertDescription>
      </Alert>
      <Alert>
        <InfoIcon />
        <AlertTitle>
          This title is long on purpose, to show that it wraps onto as many lines as it needs on a narrow screen instead
          of running out of the alert
        </AlertTitle>
        <AlertDescription>
          <p>The description wraps too, and keeps its own column next to the icon.</p>
          <p>Paragraphs inside it get space between them.</p>
        </AlertDescription>
      </Alert>
    </div>
  )
}

/**
 * A polite status that stays rendered while its text changes, so screen
 * readers announce each change without interrupting.
 */
export const AlertLiveStatus = clientEntry(import.meta.url, function AlertLiveStatus(handle: Handle) {
  let saves = 0

  return () => (
    <div mix={stackStyles}>
      <Alert live="polite">
        <InfoIcon />
        <AlertTitle>Draft</AlertTitle>
        <AlertDescription>
          {saves === 0 ? 'No changes saved yet.' : `Draft saved ${saves === 1 ? 'once' : `${saves} times`}.`}
        </AlertDescription>
      </Alert>
      <div>
        <button
          mix={[
            button({ variant: 'outline' }),
            on('click', () => {
              saves++
              void handle.update()
            }),
          ]}
        >
          Save draft
        </button>
      </div>
    </div>
  )
})
