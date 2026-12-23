// RemixCN Alert examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, CircleAlertIcon, CircleCheckIcon, InfoIcon, TriangleAlertIcon } from '#remixcn/lib/icons.tsx'
import { alert } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })

/** Two alerts, each with an icon, a title and a description. */
export function AlertDemo() {
  return () => (
    <div mix={stackStyles}>
      <div mix={alert()}>
        <CircleCheckIcon />
        <div mix={alert.title()}>Payment successful</div>
        <div mix={alert.description()}>
          Your payment of $29.99 has been processed. A receipt has been sent to your email address.
        </div>
      </div>
      <div mix={alert()}>
        <InfoIcon />
        <div mix={alert.title()}>New feature available</div>
        <div mix={alert.description()}>We've added dark mode support. You can enable it in your account settings.</div>
      </div>
    </div>
  )
}

/** An icon, a title and a description. Without a live role, it doesn't interrupt a screen reader. */
export function AlertBasic() {
  return () => (
    <div mix={alert()}>
      <CircleCheckIcon />
      <div mix={alert.title()}>Account updated successfully</div>
      <div mix={alert.description()}>
        Your profile information has been saved. Changes will be reflected immediately.
      </div>
    </div>
  )
}

/** `alert({ variant: 'destructive' })`: red, and announced at once through the role="alert" its host sets. */
export function AlertDestructive() {
  return () => (
    <div role="alert" mix={alert({ variant: 'destructive' })}>
      <CircleAlertIcon />
      <div mix={alert.title()}>Payment failed</div>
      <div mix={alert.description()}>
        Your payment could not be processed. Please check your payment method and try again.
      </div>
    </div>
  )
}

/** `alert.action()` puts a button or another action in the end corner. */
export function AlertWithActions() {
  return () => (
    <div mix={alert()}>
      <div mix={alert.title()}>Dark mode is now available</div>
      <div mix={alert.description()}>Enable it under your profile settings to get started.</div>
      <div mix={alert.action()}>
        <button mix={button({ size: 'xs' })}>Enable</button>
      </div>
    </div>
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
    <div data-override="mix" mix={[alert(), amberStyles]}>
      <TriangleAlertIcon />
      <div mix={alert.title()}>Your subscription will expire in 3 days.</div>
      <div mix={alert.description()}>
        Renew now to avoid service interruption or upgrade to a paid plan to continue using the service.
      </div>
    </div>
  )
}

/** Arabic, right to left: the icon moves to the right edge, and the text starts there. */
export function AlertRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      paymentTitle: 'تم الدفع بنجاح',
      paymentDescription: 'تمت معالجة دفعتك البالغة 29.99 دولارًا. تم إرسال إيصال إلى عنوان بريدك الإلكتروني.',
      featureTitle: 'ميزة جديدة متاحة',
      featureDescription: 'لقد أضفنا دعم الوضع الداكن. يمكنك تفعيله في إعدادات حسابك.',
    },
    he: {
      paymentTitle: 'התשלום בוצע בהצלחה',
      paymentDescription: 'התשלום שלך בסך 29.99 דולר עובד. קבלה נשלחה לכתובת האימייל שלך.',
      featureTitle: 'תכונה חדשה זמינה',
      featureDescription: 'הוספנו תמיכה במצב כהה. אתה יכול להפעיל אותו בהגדרות החשבון שלך.',
    },
    en: {
      paymentTitle: 'Payment successful',
      paymentDescription: 'Your payment of $29.99 has been processed. A receipt has been sent to your email address.',
      featureTitle: 'New feature available',
      featureDescription: "We've added dark mode support. You can enable it in your account settings.",
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={stackStyles}>
        <div mix={alert()}>
          <CircleCheckIcon />
          <div mix={alert.title()}>{text.paymentTitle}</div>
          <div mix={alert.description()}>{text.paymentDescription}</div>
        </div>
        <div mix={alert()}>
          <InfoIcon />
          <div mix={alert.title()}>{text.featureTitle}</div>
          <div mix={alert.description()}>{text.featureDescription}</div>
        </div>
      </div>
    )
  }
}

/** An icon before the text takes a column of its own. Links in the title and description are underlined. */
export function AlertWithIcons() {
  return () => (
    <div mix={stackStyles}>
      <div mix={alert()}>
        <InfoIcon />
        <div mix={alert.title()}>
          Reminders now go out at 9:00 in each customer's time zone. <a href="#reminders">Change it</a>.
        </div>
      </div>
      <div mix={alert()}>
        <CheckIcon />
        <div mix={alert.title()}>Payment received</div>
        <div mix={alert.description()}>
          Globex paid INV-0042 in full. <a href="#receipt">Send a receipt</a> or <a href="#ledger">open the ledger</a>.
        </div>
      </div>
      <div mix={alert()}>
        <InfoIcon />
        <div mix={alert.title()}>
          This title is long on purpose, to show that it wraps onto as many lines as it needs on a narrow screen instead
          of running out of the alert
        </div>
        <div mix={alert.description()}>
          <p>The description wraps too, and keeps its own column next to the icon.</p>
          <p>Paragraphs inside it get space between them.</p>
        </div>
      </div>
    </div>
  )
}

/**
 * A polite status, with role="status" on its host, that stays rendered while
 * its text changes, so screen readers announce each change without
 * interrupting.
 */
export const AlertLiveStatus = clientEntry(import.meta.url, function AlertLiveStatus(handle: Handle) {
  let saves = 0

  return () => (
    <div mix={stackStyles}>
      <div role="status" mix={alert()}>
        <InfoIcon />
        <div mix={alert.title()}>Draft</div>
        <div mix={alert.description()}>
          {saves === 0 ? 'No changes saved yet.' : `Draft saved ${saves === 1 ? 'once' : `${saves} times`}.`}
        </div>
      </div>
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
