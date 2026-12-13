// RemixCN Accordion examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  accordionChangeType,
} from '#remixcn/ui/accordion.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// shadcn's previews hold an accordion at 24rem (max-w-sm), and its RTL one at 28rem (max-w-md).
const narrowStyles = css({ width: '100%', maxWidth: '24rem', marginInline: 'auto' })
const rtlStyles = css({ width: '100%', maxWidth: '28rem', marginInline: 'auto' })
const stackStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) })
const hintStyles = css({
  margin: 0,
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
})

interface Question {
  value: string
  question: string
  answer: string
}

function Questions(handle: Handle<{ items: Question[] }>) {
  return () =>
    handle.props.items.map((item) => (
      <AccordionItem key={item.value} value={item.value}>
        <AccordionTrigger>{item.question}</AccordionTrigger>
        <AccordionContent>{item.answer}</AccordionContent>
      </AccordionItem>
    ))
}

const demo: Question[] = [
  {
    value: 'shipping',
    question: 'What are your shipping options?',
    answer:
      'We offer standard (5-7 days), express (2-3 days), and overnight shipping. Free shipping on international orders.',
  },
  {
    value: 'returns',
    question: 'What is your return policy?',
    answer:
      'Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.',
  },
  {
    value: 'support',
    question: 'How can I contact customer support?',
    answer: 'Reach us via email, live chat, or phone. We respond within 24 hours during business days.',
  },
]

/** Three questions, the first one open. Opening another closes it. */
export const AccordionDemo = clientEntry(import.meta.url, function AccordionDemo() {
  return () => (
    <Accordion defaultValue={['shipping']} mix={narrowStyles}>
      <Questions items={demo} />
    </Accordion>
  )
})

const basics: Question[] = [
  {
    value: 'item-1',
    question: 'How do I reset my password?',
    answer:
      "Click on 'Forgot Password' on the login page, enter your email address, and we'll send you a link to reset your password. The link will expire in 24 hours.",
  },
  {
    value: 'item-2',
    question: 'Can I change my subscription plan?',
    answer:
      'Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.',
  },
  {
    value: 'item-3',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.',
  },
]

/** One item open at a time. Opening another closes it, and its own trigger closes it too. */
export const AccordionBasic = clientEntry(import.meta.url, function AccordionBasic() {
  return () => (
    <Accordion defaultValue={['item-1']} mix={narrowStyles}>
      <Questions items={basics} />
    </Accordion>
  )
})

/** Several items open at once, with `multiple`. */
export const AccordionMultiple = clientEntry(import.meta.url, function AccordionMultiple() {
  let items: Question[] = [
    {
      value: 'notifications',
      question: 'Notification Settings',
      answer:
        'Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.',
    },
    {
      value: 'privacy',
      question: 'Privacy & Security',
      answer:
        'Control your privacy settings and security preferences. Enable two-factor authentication, manage connected devices, review active sessions, and configure data sharing preferences. You can also download your data or delete your account.',
    },
    {
      value: 'billing',
      question: 'Billing & Subscription',
      answer:
        'View your current plan, payment history, and upcoming invoices. Update your payment method, change your subscription tier, or cancel your subscription.',
    },
  ]

  return () => (
    <Accordion multiple defaultValue={['notifications']} mix={narrowStyles}>
      <Questions items={items} />
    </Accordion>
  )
})

/** A disabled item stays closed, and its trigger leaves the tab order. */
export const AccordionWithDisabled = clientEntry(import.meta.url, function AccordionWithDisabled() {
  let items = [
    {
      value: 'item-1',
      question: 'Can I access my account history?',
      answer:
        'Yes, you can view your complete account history including all transactions, plan changes, and support tickets in the Account History section of your dashboard.',
      disabled: false,
    },
    {
      value: 'item-2',
      question: 'Premium feature information',
      answer: 'This section contains information about premium features. Upgrade your plan to access this content.',
      disabled: true,
    },
    {
      value: 'item-3',
      question: 'How do I update my email address?',
      answer:
        "You can update your email address in your account settings. You'll receive a verification email at your new address to confirm the change.",
      disabled: false,
    },
  ]

  return () => (
    <Accordion mix={narrowStyles}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} disabled={item.disabled}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
})

const borderedAccordion = css({ border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' })
const borderedItem = css({ paddingInline: space(4) })

/** One rounded box around every item, with a line between them. */
export const AccordionWithBorders = clientEntry(import.meta.url, function AccordionWithBorders() {
  let items: Question[] = [
    {
      value: 'billing',
      question: 'How does billing work?',
      answer:
        'We offer monthly and annual subscription plans. Billing is charged at the beginning of each cycle, and you can cancel anytime. All plans include automatic backups, 24/7 support, and unlimited team members.',
    },
    {
      value: 'security',
      question: 'Is my data secure?',
      answer:
        'Yes. We use end-to-end encryption, SOC 2 Type II compliance, and regular third-party security audits. All data is encrypted at rest and in transit using industry-standard protocols.',
    },
    {
      value: 'integration',
      question: 'What integrations do you support?',
      answer:
        'We integrate with 500+ popular tools including Slack, Zapier, Salesforce, HubSpot, and more. You can also build custom integrations using our REST API and webhooks.',
    },
  ]

  return () => (
    <Accordion defaultValue={['billing']} mix={[narrowStyles, borderedAccordion]}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value} mix={borderedItem}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
})

/** An accordion in a Card, under the card's title and description. */
export const AccordionCard = clientEntry(import.meta.url, function AccordionCard() {
  let items: Question[] = [
    {
      value: 'plans',
      question: 'What subscription plans do you offer?',
      answer:
        'We offer three subscription tiers: Starter ($9/month), Professional ($29/month), and Enterprise ($99/month). Each plan includes increasing storage limits, API access, priority support, and team collaboration features.',
    },
    {
      value: 'billing',
      question: 'How does billing work?',
      answer:
        "Billing occurs automatically at the start of each billing cycle. We accept all major credit cards, PayPal, and ACH transfers for enterprise customers. You'll receive an invoice via email after each payment.",
    },
    {
      value: 'cancel',
      question: 'How do I cancel my subscription?',
      answer:
        'You can cancel your subscription anytime from your account settings. There are no cancellation fees or penalties. Your access will continue until the end of your current billing period.',
    },
  ]

  return () => (
    <Card mix={narrowStyles}>
      <CardHeader>
        <CardTitle>Subscription & Billing</CardTitle>
        <CardDescription>Common questions about your account, plans, payments and cancellations.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion defaultValue={['plans']}>
          <Questions items={items} />
        </Accordion>
      </CardContent>
    </Card>
  )
})

/** Arabic, right to left: the chevrons move to the left edge, and the text starts on the right. */
export const AccordionRtl = clientEntry(import.meta.url, function AccordionRtl() {
  let items: Question[] = [
    {
      value: 'item-1',
      question: 'كيف يمكنني إعادة تعيين كلمة المرور؟',
      answer:
        "انقر على 'نسيت كلمة المرور' في صفحة تسجيل الدخول، أدخل عنوان بريدك الإلكتروني، وسنرسل لك رابطًا لإعادة تعيين كلمة المرور. سينتهي صلاحية الرابط خلال 24 ساعة.",
    },
    {
      value: 'item-2',
      question: 'هل يمكنني تغيير خطة الاشتراك الخاصة بي؟',
      answer: 'نعم، يمكنك ترقية أو تخفيض خطتك في أي وقت من إعدادات حسابك. ستظهر التغييرات في دورة الفوترة التالية.',
    },
    {
      value: 'item-3',
      question: 'ما هي طرق الدفع التي تقبلونها؟',
      answer:
        'نقبل جميع بطاقات الائتمان الرئيسية و PayPal والتحويلات المصرفية. تتم معالجة جميع المدفوعات بأمان من خلال شركاء الدفع لدينا.',
    },
  ]

  return () => (
    <Accordion dir="rtl" lang="ar" defaultValue={['item-1']} mix={rtlStyles}>
      <Questions items={items} />
    </Accordion>
  )
})

/**
 * Rich panels with paragraphs, a link and a button, in a Card, in multiple
 * mode with one item open at first.
 */
export const AccordionRichContent = clientEntry(import.meta.url, function AccordionRichContent() {
  let items = [
    {
      value: 'plans',
      question: 'Which plans are there?',
      answer: (
        <>
          <p>Starter, Team and Business. Each adds invoices per month, users and payment methods.</p>
          <p>
            <a href="#plans">Yearly billing</a> saves two months. Every plan starts with a 14-day trial.
          </p>
          <button mix={button({ size: 'sm' })}>Compare plans</button>
        </>
      ),
    },
    {
      value: 'change',
      question: 'Can I change my plan?',
      answer: (
        <>
          <p>Yes. An upgrade starts at once, and you pay the difference for the rest of the cycle.</p>
          <p>A downgrade starts with the next cycle.</p>
        </>
      ),
    },
    {
      value: 'cancel',
      question: 'How do I cancel?',
      answer: <p>From the billing settings. Your invoices stay available for export for 90 days.</p>,
    },
  ]

  return () => (
    <Card mix={narrowStyles}>
      <CardHeader>
        <CardTitle level={4}>Plans and billing</CardTitle>
        <CardDescription>Questions about your plan and payments.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion multiple defaultValue={['plans']} headingLevel={5}>
          {items.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
})

/**
 * A controlled accordion: the owner keeps the open items and renders them.
 * It also keeps the last item open, by cancelling the change that closes it.
 */
export const AccordionControlled = clientEntry(import.meta.url, function AccordionControlled(handle: Handle) {
  let items: Question[] = [
    {
      value: 'due',
      question: 'When is an invoice due?',
      answer: 'Thirty days after it goes out, unless you set other terms on the customer.',
    },
    {
      value: 'reminders',
      question: 'Do customers get reminders?',
      answer: 'Yes. A reminder goes out three days before the due date and again on the day.',
    },
    {
      value: 'currency',
      question: 'Can I bill in another currency?',
      answer: 'Yes. Pick the currency on the customer, and every invoice to them uses it.',
    },
  ]
  let value = ['due']
  let message = 'Open: due.'

  return () => (
    <div mix={[narrowStyles, stackStyles]}>
      <Accordion
        multiple
        value={value}
        mix={on(accordionChangeType, (event) => {
          if (event.value.length === 0) {
            event.preventDefault()
            message = 'One answer stays open.'
          } else {
            value = event.value
            message = `Open: ${value.join(', ')}.`
          }
          void handle.update()
        })}
      >
        <Questions items={items} />
      </Accordion>
      <p role="status" mix={hintStyles}>
        {message}
      </p>
    </div>
  )
})

/** Closed panels stay in the page, hidden until find in page matches their text. */
export const AccordionHiddenUntilFound = clientEntry(import.meta.url, function AccordionHiddenUntilFound() {
  let items: Question[] = [
    { value: 'shipping', question: 'How long does delivery take?', answer: 'Three to five working days.' },
    {
      value: 'returns',
      question: 'What is the return policy?',
      answer: 'Return anything within 30 days. Opened items may carry a restocking fee.',
    },
  ]

  return () => (
    <div mix={[narrowStyles, stackStyles]}>
      <p mix={hintStyles}>Search the page for "restocking" to open the second answer.</p>
      <Accordion hiddenUntilFound>
        {items.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
})
