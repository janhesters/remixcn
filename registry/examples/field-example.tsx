// RemixCN Field examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Field examples, after shadcn's Base UI field demos, then RemixCN's own
// forms. They need no JavaScript except the payment forms and the department,
// which are Selects, the slider, whose text follows its thumbs, and the
// invoice and recipient forms, which check their fields as you type.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { CircleAlertIcon } from '#remixcn/lib/icons.tsx'
import { alert } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { checkbox } from '#remixcn/ui/checkbox.tsx'
import { describedBy, field, FieldError, fieldErrorMessages } from '#remixcn/ui/field.tsx'
import type { FieldErrorEntry } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'
import { select } from '#remixcn/ui/select.tsx'
import { onSliderChange, slider } from '#remixcn/ui/slider.tsx'
import { switchControl } from '#remixcn/ui/switch.tsx'
import { textarea } from '#remixcn/ui/textarea.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// Widths of shadcn's demos, which shrink with a narrow screen.
const width = (rem: number) => css({ width: `min(100%, ${rem}rem)` })
const styles = {
  xs: width(20),
  sm: width(24),
  md: width(28),
  lg: width(32),
  fit: css({ width: 'fit-content', maxWidth: '100%' }),
  twoColumns: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(4) }),
  threeColumns: css({ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: space(4) }),
  gapSmall: css({ gap: space(3) }),
  normalWeight: css({ fontWeight: 400 }),
  // A legend that sits where shadcn's demo has a label.
  labelSpace: css({ marginBlockEnd: space(3), lineHeight: 1.375 }),
  fixedSize: css({ resize: 'none' }),
  // The slider takes presses 10px above and below its track, so these margins leave shadcn's 8px above the track.
  sliderSpace: css({ marginBlock: `${space(-0.5)} ${space(-2.5)}`, width: '100%' }),
  amount: css({ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }),
  paddedBlock: css({ paddingBlock: space(6) }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    // Empty, it takes no room but stays a live region, so its message is announced.
    '&:empty': { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)' },
  }),
}
const columnsStyles = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 10rem), 1fr))',
  gap: space(4),
})
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: space(2), width: '100%' })
const growStyles = css({ flex: '1 1 12rem' })
const formStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(6), width: '100%' })
// Each field.content() takes this itself: a rule on the group could lose to field.content()'s own.
const contentWidthStyles = css({ minWidth: 'min(100%, 12rem)' })

interface Choice {
  label: string
  value: string | null
}

const months: Choice[] = [
  { label: 'MM', value: null },
  ...Array.from({ length: 12 }, (_, index) => {
    let month = String(index + 1).padStart(2, '0')
    return { label: month, value: month }
  }),
]

const years: Choice[] = [
  { label: 'YYYY', value: null },
  ...['2024', '2025', '2026', '2027', '2028', '2029'].map((year) => ({ label: year, value: year })),
]

interface PaymentText {
  paymentMethod: string
  secureTransactions: string
  nameOnCard: string
  cardNumber: string
  cardNumberDescription: string
  month: string
  year: string
  cvv: string
  billingAddress: string
  billingAddressDescription: string
  sameAsShipping: string
  comments: string
  commentsPlaceholder: string
  submit: string
  cancel: string
  kept: string
}

const english: PaymentText = {
  paymentMethod: 'Payment Method',
  secureTransactions: 'All transactions are secure and encrypted',
  nameOnCard: 'Name on Card',
  cardNumber: 'Card Number',
  cardNumberDescription: 'Enter your 16-digit card number',
  month: 'Month',
  year: 'Year',
  cvv: 'CVV',
  billingAddress: 'Billing Address',
  billingAddressDescription: 'The billing address associated with your payment method',
  sameAsShipping: 'Same as shipping address',
  comments: 'Comments',
  commentsPlaceholder: 'Add any additional comments',
  submit: 'Submit',
  cancel: 'Cancel',
  kept: 'Nothing was sent. This example keeps the payment details on the page.',
}

const arabic: PaymentText = {
  paymentMethod: 'طريقة الدفع',
  secureTransactions: 'جميع المعاملات آمنة ومشفرة',
  nameOnCard: 'الاسم على البطاقة',
  cardNumber: 'رقم البطاقة',
  cardNumberDescription: 'أدخل رقم البطاقة المكون من 16 رقمًا',
  month: 'الشهر',
  year: 'السنة',
  cvv: 'CVV',
  billingAddress: 'عنوان الفوترة',
  billingAddressDescription: 'عنوان الفوترة المرتبط بطريقة الدفع الخاصة بك',
  sameAsShipping: 'نفس عنوان الشحن',
  comments: 'تعليقات',
  commentsPlaceholder: 'أضف أي تعليقات إضافية',
  submit: 'إرسال',
  cancel: 'إلغاء',
  kept: 'لم يُرسل شيء. يحتفظ هذا المثال بتفاصيل الدفع في الصفحة.',
}

const hebrew: PaymentText = {
  paymentMethod: 'אמצעי תשלום',
  secureTransactions: 'כל העסקאות מאובטחות ומוצפנות',
  nameOnCard: 'שם על הכרטיס',
  cardNumber: 'מספר כרטיס',
  cardNumberDescription: 'הזן את מספר הכרטיס בן 16 הספרות שלך',
  month: 'חודש',
  year: 'שנה',
  cvv: 'CVV',
  billingAddress: 'כתובת חיוב',
  billingAddressDescription: 'כתובת החיוב המשויכת לאמצעי התשלום שלך',
  sameAsShipping: 'זהה לכתובת המשלוח',
  comments: 'הערות',
  commentsPlaceholder: 'הוסף הערות נוספות',
  submit: 'שלח',
  cancel: 'בטל',
  kept: 'דבר לא נשלח. הדוגמה הזו שומרת את פרטי התשלום בדף.',
}

const arabicDigits = (text: string) => text.replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]!)
// The list shows each month in Arabic digits; the trigger shows the item's label, as upstream's does.
const monthInArabic = (month: Choice) => (month.value === null ? 'ش.ش' : arabicDigits(month.label))

interface ExampleSelectProps {
  id: string
  items: Choice[]
  name?: string
  descriptionId?: string
  optionLabel?: (item: Choice) => string
}

function ExampleSelect(handle: Handle<ExampleSelectProps>) {
  return () => {
    let { id, items, name, descriptionId, optionLabel = (item) => item.label } = handle.props
    return (
      <select.Context items={items} name={name}>
        <button id={id} aria-describedby={descriptionId} mix={select.trigger()}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content()}>
            <div mix={select.scrollButton({ direction: 'up' })} />
            <div mix={select.group()}>
              {items.map((item) => (
                <div key={item.label} mix={select.item({ value: item.value })}>
                  {optionLabel(item)}
                </div>
              ))}
            </div>
            <div mix={select.scrollButton({ direction: 'down' })} />
          </div>
        </select.Portal>
        <select mix={select.hiddenInput()}>
          <select.Options />
        </select>
      </select.Context>
    )
  }
}

// A demo: the form takes its own submit, says that nothing was sent, and never
// repeats a card detail. The card fields have no name, as upstream's, so no
// submission carries them, also when the script never runs. Your app sends
// them to its own payment provider instead.
function PaymentForm(handle: Handle<{ prefix: string; text: PaymentText; monthLabel?: (item: Choice) => string }>) {
  let kept = false

  return () => {
    let { prefix, text, monthLabel } = handle.props
    let id = (name: string) => `${prefix}-${name}`
    return (
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          kept = true
          void handle.update()
        })}
      >
        <div mix={field.group()}>
          <fieldset mix={field.set()}>
            <legend mix={field.legend()}>{text.paymentMethod}</legend>
            <p mix={field.description()}>{text.secureTransactions}</p>
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={id('card-name')} mix={field.label()}>
                  {text.nameOnCard}
                </label>
                <input id={id('card-name')} placeholder="Evil Rabbit" required mix={input()} />
              </div>
              <div mix={field()}>
                <label for={id('card-number')} mix={field.label()}>
                  {text.cardNumber}
                </label>
                <input
                  id={id('card-number')}
                  placeholder="1234 5678 9012 3456"
                  required
                  aria-describedby={id('card-number-description')}
                  mix={input()}
                />
                <p id={id('card-number-description')} mix={field.description()}>
                  {text.cardNumberDescription}
                </p>
              </div>
              <div mix={styles.threeColumns}>
                <div mix={field()}>
                  <label for={id('exp-month')} mix={field.label()}>
                    {text.month}
                  </label>
                  <ExampleSelect id={id('exp-month')} items={months} optionLabel={monthLabel} />
                </div>
                <div mix={field()}>
                  <label for={id('exp-year')} mix={field.label()}>
                    {text.year}
                  </label>
                  <ExampleSelect id={id('exp-year')} items={years} />
                </div>
                <div mix={field()}>
                  <label for={id('cvv')} mix={field.label()}>
                    {text.cvv}
                  </label>
                  <input id={id('cvv')} placeholder="123" required mix={input()} />
                </div>
              </div>
            </div>
          </fieldset>
          <hr mix={field.separator()} />
          <fieldset mix={field.set()}>
            <legend mix={field.legend()}>{text.billingAddress}</legend>
            <p mix={field.description()}>{text.billingAddressDescription}</p>
            <div mix={field.group()}>
              <div mix={field({ orientation: 'horizontal' })}>
                <input
                  type="checkbox"
                  id={id('same-as-shipping')}
                  name="same-as-shipping"
                  defaultChecked
                  mix={checkbox()}
                />
                <label for={id('same-as-shipping')} mix={[field.label(), styles.normalWeight]}>
                  {text.sameAsShipping}
                </label>
              </div>
            </div>
          </fieldset>
          <fieldset mix={field.set()}>
            <div mix={field.group()}>
              <div mix={field()}>
                <label for={id('comments')} mix={field.label()}>
                  {text.comments}
                </label>
                <textarea
                  id={id('comments')}
                  name="comments"
                  placeholder={text.commentsPlaceholder}
                  mix={[textarea(), styles.fixedSize]}
                />
              </div>
            </div>
          </fieldset>
          <div mix={field({ orientation: 'horizontal' })}>
            <button type="submit" mix={button()}>
              {text.submit}
            </button>
            <button type="button" mix={button({ variant: 'outline' })}>
              {text.cancel}
            </button>
          </div>
          <p role="status" mix={styles.status}>
            {kept ? text.kept : ''}
          </p>
        </div>
      </form>
    )
  }
}

/**
 * A payment form: field sets with legends, fields with labels and descriptions, a separator and a choice.
 * It takes its own submit and says that nothing was sent, without repeating a card detail.
 */
export const FieldDemo = clientEntry(import.meta.url, function FieldDemo() {
  return () => (
    <div mix={styles.md}>
      <PaymentForm prefix="field-checkout" text={english} />
    </div>
  )
})

/** Inputs with their labels, one description after the input and one before it. */
export function FieldInputs() {
  return () => (
    <fieldset mix={[field.set(), styles.xs]}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="field-username" mix={field.label()}>
            Username
          </label>
          <input
            id="field-username"
            name="username"
            type="text"
            placeholder="Max Leiter"
            aria-describedby="field-username-description"
            mix={input()}
          />
          <p id="field-username-description" mix={field.description()}>
            Choose a unique username for your account.
          </p>
        </div>
        <div mix={field()}>
          <label for="field-password" mix={field.label()}>
            Password
          </label>
          <p id="field-password-description" mix={field.description()}>
            Must be at least 8 characters long.
          </p>
          <input
            id="field-password"
            name="password"
            type="password"
            placeholder="••••••••"
            aria-describedby="field-password-description"
            mix={input()}
          />
        </div>
      </div>
    </fieldset>
  )
}

/** A textarea with its label and description. */
export function FieldTextareas() {
  return () => (
    <fieldset mix={[field.set(), styles.xs]}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="field-feedback" mix={field.label()}>
            Feedback
          </label>
          <textarea
            id="field-feedback"
            name="feedback"
            placeholder="Your feedback helps us improve..."
            rows={4}
            aria-describedby="field-feedback-description"
            mix={textarea()}
          />
          <p id="field-feedback-description" mix={field.description()}>
            Share your thoughts about our service.
          </p>
        </div>
      </div>
    </fieldset>
  )
}

const departments: Choice[] = [
  { label: 'Choose department', value: null },
  { label: 'Engineering', value: 'engineering' },
  { label: 'Design', value: 'design' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Sales', value: 'sales' },
  { label: 'Customer Support', value: 'support' },
  { label: 'Human Resources', value: 'hr' },
  { label: 'Finance', value: 'finance' },
  { label: 'Operations', value: 'operations' },
]

/** A select with its label and description. Until its script runs, a native select stands in for it. */
export const FieldSelect = clientEntry(import.meta.url, function FieldSelect() {
  return () => (
    <div mix={[field(), styles.xs]}>
      <label for="field-department" mix={field.label()}>
        Department
      </label>
      <ExampleSelect
        id="field-department"
        name="department"
        items={departments}
        descriptionId="field-department-description"
      />
      <p id="field-department-description" mix={field.description()}>
        Select your department or area of work.
      </p>
    </div>
  )
})

/** A range slider whose description shows the range it selects. */
export const FieldSliders = clientEntry(import.meta.url, function FieldSliders(handle: Handle) {
  let value = [200, 800]

  return () => (
    <div mix={[field(), styles.xs]}>
      <div id="field-price-title" mix={field.title()}>
        Price Range
      </div>
      <p id="field-price-description" mix={field.description()}>
        Set your budget range ($<span mix={styles.amount}>{value[0]}</span> -{' '}
        <span mix={styles.amount}>{value[1]}</span>).
      </p>
      <slider.Context value={value} min={0} max={1000} step={10} largeStep={10}>
        <div
          aria-labelledby="field-price-title"
          mix={[
            slider.root(),
            styles.sliderSpace,
            onSliderChange((event) => {
              value = [...event.values]
              void handle.update()
            }),
          ]}
        >
          <div mix={slider.track()}>
            <div mix={slider.range()} />
          </div>
          <input
            type="range"
            name="price"
            aria-label="Minimum price"
            aria-describedby="field-price-description"
            mix={slider.thumb(0)}
          />
          <input
            type="range"
            name="price"
            aria-label="Maximum price"
            aria-describedby="field-price-description"
            mix={slider.thumb(1)}
          />
        </div>
      </slider.Context>
    </div>
  )
})

/** A field set whose legend and description introduce its fields, two of them side by side. */
export function FieldFieldset() {
  return () => (
    <fieldset mix={[field.set(), styles.sm]}>
      <legend mix={field.legend()}>Address Information</legend>
      <p mix={field.description()}>We need your address to deliver your order.</p>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="field-street" mix={field.label()}>
            Street Address
          </label>
          <input id="field-street" name="street" type="text" placeholder="123 Main St" mix={input()} />
        </div>
        <div mix={styles.twoColumns}>
          <div mix={field()}>
            <label for="field-city" mix={field.label()}>
              City
            </label>
            <input id="field-city" name="city" type="text" placeholder="New York" mix={input()} />
          </div>
          <div mix={field()}>
            <label for="field-zip" mix={field.label()}>
              Postal Code
            </label>
            <input id="field-zip" name="zip" type="text" placeholder="90502" mix={input()} />
          </div>
        </div>
      </div>
    </fieldset>
  )
}

const desktopItems = [
  { id: 'hard-disks', label: 'Hard disks' },
  { id: 'external-disks', label: 'External disks' },
  { id: 'cds-dvds', label: 'CDs, DVDs, and iPods' },
  { id: 'connected-servers', label: 'Connected servers' },
]

/** Checkboxes in a field set, a separator, and a checkbox with a description. */
export function FieldCheckboxes() {
  return () => (
    <div mix={[field.group(), styles.xs]}>
      <fieldset mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Show these items on the desktop</legend>
        <p mix={field.description()}>Select the items you want to show on the desktop.</p>
        <div mix={[field.group(), styles.gapSmall]}>
          {desktopItems.map((item) => (
            <div key={item.id} mix={field({ orientation: 'horizontal' })}>
              <input type="checkbox" id={`field-finder-${item.id}`} name="desktop" value={item.id} mix={checkbox()} />
              <label for={`field-finder-${item.id}`} mix={[field.label(), styles.normalWeight]}>
                {item.label}
              </label>
            </div>
          ))}
        </div>
      </fieldset>
      <hr mix={field.separator()} />
      <div mix={field({ orientation: 'horizontal' })}>
        <input
          type="checkbox"
          id="field-finder-sync-folders"
          name="sync-folders"
          defaultChecked
          aria-describedby="field-finder-sync-folders-description"
          mix={checkbox()}
        />
        <div mix={field.content()}>
          <label for="field-finder-sync-folders" mix={field.label()}>
            Sync Desktop & Documents folders
          </label>
          <p id="field-finder-sync-folders-description" mix={field.description()}>
            Your Desktop & Documents folders are being synced with iCloud Drive. You can access them from other devices.
          </p>
        </div>
      </div>
    </div>
  )
}

const billing = [
  { value: 'monthly', label: 'Monthly ($9.99/month)' },
  { value: 'yearly', label: 'Yearly ($99.99/year)' },
  { value: 'lifetime', label: 'Lifetime ($299.99)' },
]

/** Radios in a field set, whose legend names the group. */
export function FieldRadios() {
  return () => (
    <fieldset mix={[field.set(), styles.xs]}>
      <legend id="field-plan-legend" mix={field.legend({ variant: 'label' })}>
        Subscription Plan
      </legend>
      <p id="field-plan-description" mix={field.description()}>
        Yearly and lifetime plans offer significant savings.
      </p>
      <div
        role="radiogroup"
        aria-labelledby="field-plan-legend"
        aria-describedby="field-plan-description"
        mix={radioGroup()}
      >
        {billing.map((option) => (
          <div key={option.value} mix={field({ orientation: 'horizontal' })}>
            <input
              type="radio"
              name="field-plan"
              value={option.value}
              id={`field-plan-${option.value}`}
              defaultChecked={option.value === 'monthly'}
              mix={radio()}
            />
            <label for={`field-plan-${option.value}`} mix={[field.label(), styles.normalWeight]}>
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

/** A label and a switch in a row. */
export function FieldSwitches() {
  return () => (
    <div mix={[field({ orientation: 'horizontal' }), styles.fit]}>
      <label for="field-2fa" mix={field.label()}>
        Multi-factor authentication
      </label>
      <input type="checkbox" role="switch" id="field-2fa" name="2fa" mix={switchControl()} />
    </div>
  )
}

const environments = [
  { value: 'kubernetes', title: 'Kubernetes', description: 'Run GPU workloads on a K8s cluster.' },
  { value: 'vm', title: 'Virtual Machine', description: 'Access a cluster to run GPU workloads.' },
]

/** Radios in choice cards: the whole card is the label. */
export function FieldChoiceCard() {
  return () => (
    <div mix={[field.group(), styles.xs]}>
      <fieldset mix={field.set()}>
        <legend id="field-compute-legend" mix={field.legend({ variant: 'label' })}>
          Compute Environment
        </legend>
        <p id="field-compute-description" mix={field.description()}>
          Select the compute environment for your cluster.
        </p>
        <div
          role="radiogroup"
          aria-labelledby="field-compute-legend"
          aria-describedby="field-compute-description"
          mix={radioGroup()}
        >
          {environments.map((environment) => (
            <label key={environment.value} for={`field-compute-${environment.value}`} mix={field.label()}>
              <div mix={field({ orientation: 'horizontal' })}>
                <div mix={field.content()}>
                  <div id={`field-compute-${environment.value}-title`} mix={field.title()}>
                    {environment.title}
                  </div>
                  <p id={`field-compute-${environment.value}-description`} mix={field.description()}>
                    {environment.description}
                  </p>
                </div>
                <input
                  type="radio"
                  name="compute"
                  value={environment.value}
                  id={`field-compute-${environment.value}`}
                  defaultChecked={environment.value === 'kubernetes'}
                  aria-labelledby={`field-compute-${environment.value}-title`}
                  aria-describedby={`field-compute-${environment.value}-description`}
                  mix={radio()}
                />
              </div>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}

/** Two field sets of checkboxes between a separator, each named by its legend. */
export function FieldGroupExample() {
  return () => (
    <div mix={[field.group(), styles.xs]}>
      <fieldset mix={field.set()}>
        <legend mix={[field.legend({ variant: 'label' }), styles.labelSpace]}>Responses</legend>
        <p mix={field.description()}>
          Get notified when ChatGPT responds to requests that take time, like research or image generation.
        </p>
        <div data-slot="checkbox-group" mix={field.group()}>
          <div mix={field({ orientation: 'horizontal', disabled: true })}>
            <input type="checkbox" id="field-push" name="push" defaultChecked disabled mix={checkbox()} />
            <label for="field-push" mix={[field.label(), styles.normalWeight]}>
              Push notifications
            </label>
          </div>
        </div>
      </fieldset>
      <hr mix={field.separator()} />
      <fieldset mix={field.set()}>
        <legend mix={[field.legend({ variant: 'label' }), styles.labelSpace]}>Tasks</legend>
        <p mix={field.description()}>
          Get notified when tasks you've created have updates. <a href="#">Manage tasks</a>
        </p>
        <div data-slot="checkbox-group" mix={field.group()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" id="field-push-tasks" name="push-tasks" mix={checkbox()} />
            <label for="field-push-tasks" mix={[field.label(), styles.normalWeight]}>
              Push notifications
            </label>
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <input type="checkbox" id="field-email-tasks" name="email-tasks" mix={checkbox()} />
            <label for="field-email-tasks" mix={[field.label(), styles.normalWeight]}>
              Email notifications
            </label>
          </div>
        </div>
      </fieldset>
    </div>
  )
}

/** The payment form in right-to-left text, in Arabic. Its submit stays on the page too. */
export const FieldRtl = clientEntry(
  import.meta.url,
  function FieldRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
    let texts = { ar: arabic, he: hebrew, en: english }

    return () => {
      let { language = 'ar' } = handle.props

      return (
        <div dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={[styles.md, styles.paddedBlock]}>
          <PaymentForm
            prefix="field-checkout-rtl"
            text={texts[language]}
            monthLabel={language === 'ar' ? monthInArabic : undefined}
          />
        </div>
      )
    }
  },
)

/** A profile form whose fields stack in a narrow group and put their parts in a row from 28rem. */
export function FieldResponsive() {
  return () => (
    <div mix={styles.lg}>
      <form>
        <fieldset mix={field.set()}>
          <legend mix={field.legend()}>Profile</legend>
          <p mix={field.description()}>Fill in your profile information.</p>
          <div mix={field.group()}>
            <div mix={field({ orientation: 'responsive' })}>
              <div mix={field.content()}>
                <label for="field-profile-name" mix={field.label()}>
                  Name
                </label>
                <p id="field-profile-name-description" mix={field.description()}>
                  Provide your full name for identification
                </p>
              </div>
              <input
                id="field-profile-name"
                name="name"
                placeholder="Evil Rabbit"
                required
                aria-describedby="field-profile-name-description"
                mix={input()}
              />
            </div>
            <div mix={field({ orientation: 'responsive' })}>
              <button type="submit" mix={button()}>
                Submit
              </button>
              <button type="button" mix={button({ variant: 'outline' })}>
                Cancel
              </button>
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  )
}

/** Labels and descriptions beside their controls. */
export function FieldHorizontal() {
  return () => (
    <div mix={field.group()}>
      <div mix={field({ orientation: 'horizontal' })}>
        <div mix={[field.content(), contentWidthStyles]}>
          <label for="field-demo-h-username" mix={field.label()}>
            Username
          </label>
          <p id="field-demo-h-username-hint" mix={field.description()}>
            Your name on shared invoices.
          </p>
        </div>
        <input id="field-demo-h-username" name="username" aria-describedby="field-demo-h-username-hint" mix={input()} />
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <div mix={[field.content(), contentWidthStyles]}>
          <label for="field-demo-h-bio" mix={field.label()}>
            Bio
          </label>
          <p id="field-demo-h-bio-hint" mix={field.description()}>
            A short description of yourself.
          </p>
        </div>
        <textarea id="field-demo-h-bio" name="bio" aria-describedby="field-demo-h-bio-hint" mix={textarea()} />
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <div mix={[field.content(), contentWidthStyles]}>
          <label for="field-demo-h-notify" mix={field.label()}>
            Email notifications
          </label>
          <p id="field-demo-h-notify-hint" mix={field.description()}>
            Updates about your account.
          </p>
        </div>
        <input
          type="checkbox"
          role="switch"
          id="field-demo-h-notify"
          name="notify"
          aria-describedby="field-demo-h-notify-hint"
          mix={switchControl()}
        />
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <div mix={[field.content(), contentWidthStyles]}>
          <label for="field-demo-h-country" mix={field.label()}>
            Country
          </label>
          <p id="field-demo-h-country-hint" mix={field.description()}>
            Select your country.
          </p>
        </div>
        <select
          id="field-demo-h-country"
          name="country"
          aria-describedby="field-demo-h-country-hint"
          mix={nativeSelect()}
        >
          <option value="">Select a country</option>
          <option value="at">Austria</option>
          <option value="ch">Switzerland</option>
        </select>
      </div>
    </div>
  )
}

/** A sign-in form whose separator text sits between two lines. */
export function FieldSignIn(handle: Handle<{ action: string }>) {
  return () => (
    <form action={handle.props.action} method="post" mix={formStyles}>
      <div mix={field.group()}>
        <div mix={field()}>
          <label for="field-demo-sign-in-email" mix={field.label()}>
            Email
          </label>
          <input
            id="field-demo-sign-in-email"
            name="email"
            type="email"
            autocomplete="username"
            required
            mix={input()}
          />
        </div>
        <div mix={field()}>
          <label for="field-demo-sign-in-password" mix={field.label()}>
            Password
          </label>
          <input
            id="field-demo-sign-in-password"
            name="password"
            type="password"
            autocomplete="current-password"
            minLength={8}
            required
            mix={input()}
          />
        </div>
        <button type="submit" mix={button()}>
          Sign in
        </button>
        <div mix={field.separator()}>
          <hr />
          Or continue with
        </div>
        <button type="submit" name="provider" value="sso" formNoValidate mix={button({ variant: 'outline' })}>
          Single sign-on
        </button>
      </div>
    </form>
  )
}

export interface FieldInvoiceFormProps {
  /** Where the form posts. */
  action: string
  /** The values the server received, so a refused form keeps them. */
  values?: Record<string, string>
  /** The errors the server found, by field name. */
  errors?: Record<string, FieldErrorEntry[]>
  /** An error about the whole operation, such as a refused save. It marks no field invalid. */
  formError?: string
}

const invoiceFields = ['customer', 'email', 'amount', 'currency', 'due', 'terms', 'note'] as const
type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

/**
 * An invoice form that validates on the server and in the browser. Without
 * JavaScript, the browser checks the required fields, types and limits, and
 * the server returns its own errors in the HTML. Once hydrated, the form
 * shows the browser's messages in FieldError instead of the browser's
 * bubbles, focuses the first invalid field, keeps each message on its
 * field's current problem while you type, and clears it as soon as the field
 * is fixed. A refused save shows as an alert for the whole form
 * and marks no field invalid. Internal reference sits outside the form and
 * joins it through its form attribute.
 */
export const FieldInvoiceForm = clientEntry(
  import.meta.url,
  function FieldInvoiceForm(handle: Handle<FieldInvoiceFormProps>) {
    let serverErrors = handle.props.errors
    let browserErrors: Record<string, string> = {}
    let edited = new Set<string>()
    let focusPending = false

    let errorsOf = (name: string): FieldErrorEntry[] => {
      if (browserErrors[name]) return [{ message: browserErrors[name] }]
      if (edited.has(name)) return []
      return handle.props.errors?.[name] ?? []
    }

    let focusFirstInvalid = (form: HTMLFormElement) => {
      let controls = [...form.elements] as FormControl[]
      controls.find((control) => control.willValidate && !control.validity.valid)?.focus()
    }

    let events = [
      on<HTMLFormElement, 'invalid'>(
        'invalid',
        (event) => {
          let control = event.target as FormControl
          // The message shows in the field's FieldError instead of the browser's bubble.
          event.preventDefault()
          browserErrors[control.name] = control.validationMessage
          if (!focusPending) {
            focusPending = true
            let form = event.currentTarget
            handle.queueTask(() => {
              focusPending = false
              focusFirstInvalid(form)
            })
          }
          void handle.update()
        },
        true,
      ),
      on<HTMLFormElement, 'input'>('input', (event) => {
        let control = event.target as FormControl
        if (!control.name) return
        edited.add(control.name)
        // A shown message follows the field's current problem, such as an empty field that now lacks an @ part.
        if (control.validity.valid) delete browserErrors[control.name]
        else if (browserErrors[control.name]) browserErrors[control.name] = control.validationMessage
        void handle.update()
      }),
      on<HTMLFormElement, 'reset'>('reset', () => {
        browserErrors = {}
        edited = new Set()
        void handle.update()
      }),
    ]

    return () => {
      let { action, values = {}, formError } = handle.props
      if (handle.props.errors !== serverErrors) {
        serverErrors = handle.props.errors
        browserErrors = {}
        edited = new Set()
      }

      let state = Object.fromEntries(
        invoiceFields.map((name) => {
          let errors = errorsOf(name)
          return [name, { errors, invalid: fieldErrorMessages(errors).length > 0 }]
        }),
      ) as Record<(typeof invoiceFields)[number], { errors: FieldErrorEntry[]; invalid: boolean }>
      // Without JavaScript, the browser focuses the first field the server rejected.
      let firstInvalid = invoiceFields.find((name) => fieldErrorMessages(handle.props.errors?.[name]).length > 0)
      let control = (name: (typeof invoiceFields)[number], hint?: string) => ({
        id: `invoice-${name}`,
        name,
        autofocus: name === firstInvalid ? true : undefined,
        'aria-invalid': state[name].invalid,
        'aria-describedby': describedBy(hint && `invoice-${name}-hint`, state[name].invalid && `invoice-${name}-error`),
      })

      return (
        <div mix={formStyles}>
          <form
            id="invoice-form"
            action={action}
            method="post"
            aria-labelledby="invoice-form-title"
            aria-describedby={formError ? 'invoice-form-error' : undefined}
            mix={[formStyles, ...events]}
          >
            {formError ? (
              <div role="alert" id="invoice-form-error" mix={alert({ variant: 'destructive' })}>
                <CircleAlertIcon />
                <div mix={alert.title()}>The invoice wasn't created</div>
                <div mix={alert.description()}>{formError}</div>
              </div>
            ) : null}
            <fieldset mix={field.set()}>
              <legend id="invoice-form-title" mix={field.legend()}>
                New invoice
              </legend>
              <p mix={field.description()}>Fields marked required must be filled in.</p>
              <div mix={field.group()}>
                <div mix={field({ invalid: state.customer.invalid })}>
                  <label for="invoice-customer" mix={field.label()}>
                    Customer (required)
                  </label>
                  <input
                    {...control('customer')}
                    defaultValue={values.customer}
                    autocomplete="organization"
                    required
                    mix={input()}
                  />
                  <FieldError id="invoice-customer-error" errors={state.customer.errors} />
                </div>
                <div mix={field({ invalid: state.email.invalid })}>
                  <label for="invoice-email" mix={field.label()}>
                    Billing email (required)
                  </label>
                  <input
                    {...control('email', 'hint')}
                    type="email"
                    defaultValue={values.email}
                    autocomplete="email"
                    required
                    mix={input()}
                  />
                  <p id="invoice-email-hint" mix={field.description()}>
                    The invoice and its reminders go here.
                  </p>
                  <FieldError id="invoice-email-error" errors={state.email.errors} />
                </div>
                <div mix={columnsStyles}>
                  <div mix={field({ invalid: state.amount.invalid })}>
                    <label for="invoice-amount" mix={field.label()}>
                      Amount (required)
                    </label>
                    <input
                      {...control('amount', 'hint')}
                      type="number"
                      inputMode="decimal"
                      min={1}
                      step={0.05}
                      defaultValue={values.amount}
                      required
                      mix={input()}
                    />
                    <p id="invoice-amount-hint" mix={field.description()}>
                      Up to 10,000 without approval.
                    </p>
                    <FieldError id="invoice-amount-error" errors={state.amount.errors} />
                  </div>
                  <div mix={field({ invalid: state.currency.invalid })}>
                    <label for="invoice-currency" mix={field.label()}>
                      Currency
                    </label>
                    <select {...control('currency')} mix={nativeSelect()}>
                      {['CHF', 'EUR', 'USD'].map((currency) => (
                        <option
                          key={currency}
                          mix={nativeSelect.option({ selected: currency === (values.currency ?? 'CHF') })}
                        >
                          {currency}
                        </option>
                      ))}
                    </select>
                    <FieldError id="invoice-currency-error" errors={state.currency.errors} />
                  </div>
                </div>
                <div mix={columnsStyles}>
                  <div mix={field({ invalid: state.due.invalid })}>
                    <label for="invoice-due" mix={field.label()}>
                      Due date (required)
                    </label>
                    <input
                      {...control('due')}
                      type="date"
                      min="2026-01-01"
                      defaultValue={values.due}
                      required
                      mix={input()}
                    />
                    <FieldError id="invoice-due-error" errors={state.due.errors} />
                  </div>
                  <div mix={field({ invalid: state.terms.invalid })}>
                    <label for="invoice-terms" mix={field.label()}>
                      Payment terms
                    </label>
                    <input
                      {...control('terms')}
                      list="invoice-terms-list"
                      defaultValue={values.terms ?? 'Net 30'}
                      mix={input()}
                    />
                    <datalist id="invoice-terms-list">
                      <option value="Due on receipt" />
                      <option value="Net 15" />
                      <option value="Net 30" />
                    </datalist>
                    <FieldError id="invoice-terms-error" errors={state.terms.errors} />
                  </div>
                </div>
                <div mix={columnsStyles}>
                  <div mix={field()}>
                    <label for="invoice-number" mix={field.label()}>
                      Invoice number
                    </label>
                    <input
                      id="invoice-number"
                      name="number"
                      defaultValue="INV-2026-0042"
                      readOnly
                      aria-describedby="invoice-number-hint"
                      mix={input()}
                    />
                    <p id="invoice-number-hint" mix={field.description()}>
                      Numbers are given out in order.
                    </p>
                  </div>
                  <div mix={field({ disabled: true })}>
                    <label for="invoice-workspace" mix={field.label()}>
                      Workspace
                    </label>
                    <input id="invoice-workspace" name="workspace" defaultValue="Acme Labs" disabled mix={input()} />
                  </div>
                </div>
                <div mix={field({ invalid: state.note.invalid })}>
                  <label for="invoice-note" mix={field.label()}>
                    Note
                  </label>
                  <textarea {...control('note', 'hint')} maxLength={500} defaultValue={values.note} mix={textarea()} />
                  <p id="invoice-note-hint" mix={field.description()}>
                    Printed under the total. Up to 500 characters.
                  </p>
                  <FieldError id="invoice-note-error" errors={state.note.errors} />
                </div>
              </div>
            </fieldset>
            <div mix={rowStyles}>
              <button type="submit" mix={button()}>
                Create invoice
              </button>
              <button type="reset" mix={button({ variant: 'outline' })}>
                Reset
              </button>
            </div>
          </form>
          <div mix={field()}>
            <label for="invoice-reference" mix={field.label()}>
              Internal reference
            </label>
            <input
              id="invoice-reference"
              name="reference"
              form="invoice-form"
              defaultValue={values.reference}
              aria-describedby="invoice-reference-hint"
              mix={input()}
            />
            <p id="invoice-reference-hint" mix={field.description()}>
              Outside the form, and sent with it through its form attribute.
            </p>
          </div>
        </div>
      )
    }
  },
)

interface Recipient {
  id: string
  error?: string
}

/**
 * Reminder recipients the user adds and removes. Each row keeps the id it
 * got when it was added, so labels, descriptions and errors never point at
 * another row, and an address the browser rejects shows its message until
 * it is fixed.
 */
export const FieldRecipients = clientEntry(
  import.meta.url,
  function FieldRecipients(handle: Handle<{ defaultEmails?: string[] }>) {
    let next = 0
    let emails = handle.props.defaultEmails ?? ['billing@acme.example']
    let rows: Recipient[] = emails.map(() => ({ id: `recipient-${++next}` }))
    let defaults = new Map(rows.map((row, index) => [row.id, emails[index]]))
    let addButton: HTMLButtonElement | undefined
    let inputs = new Map<string, HTMLInputElement>()

    let add = on<HTMLButtonElement, 'click'>('click', () => {
      let row = { id: `recipient-${++next}` }
      rows = [...rows, row]
      handle.queueTask(() => inputs.get(row.id)?.focus())
      void handle.update()
    })
    let remove = (id: string) =>
      on<HTMLButtonElement, 'click'>('click', () => {
        rows = rows.filter((row) => row.id !== id)
        inputs.delete(id)
        handle.queueTask(() => addButton?.focus())
        void handle.update()
      })
    let check = (id: string) => [
      ref<HTMLInputElement>((input) => void inputs.set(id, input)),
      on<HTMLInputElement, 'input'>('input', (event) => {
        let row = rows.find((candidate) => candidate.id === id)
        if (row?.error && event.currentTarget.validity.valid) {
          row.error = undefined
          void handle.update()
        }
      }),
      on<HTMLInputElement, 'change'>('change', (event) => {
        let row = rows.find((candidate) => candidate.id === id)
        if (!row) return
        row.error = event.currentTarget.validity.valid ? undefined : event.currentTarget.validationMessage
        void handle.update()
      }),
    ]

    return () => (
      <fieldset mix={field.set()}>
        <legend mix={field.legend({ variant: 'label' })}>Reminder recipients</legend>
        <p id="recipients-hint" mix={field.description()}>
          Every address gets each payment reminder.
        </p>
        <div mix={field.group()}>
          {rows.map((row, index) => (
            <div key={row.id} mix={field({ invalid: Boolean(row.error) })}>
              <label for={row.id} mix={field.label()}>
                Recipient {index + 1}
              </label>
              <div mix={rowStyles}>
                <input
                  id={row.id}
                  name="recipients"
                  type="email"
                  defaultValue={defaults.get(row.id)}
                  autocomplete="off"
                  aria-invalid={Boolean(row.error)}
                  aria-describedby={describedBy('recipients-hint', row.error ? `${row.id}-error` : false)}
                  mix={[input(), growStyles, ...check(row.id)]}
                />
                <button
                  aria-label={`Remove recipient ${index + 1}`}
                  mix={[button({ variant: 'outline' }), remove(row.id)]}
                >
                  Remove
                </button>
              </div>
              <FieldError id={`${row.id}-error`} errors={[{ message: row.error }]} />
            </div>
          ))}
        </div>
        <div>
          <button
            mix={[button({ variant: 'secondary' }), add, ref<HTMLButtonElement>((button) => void (addButton = button))]}
          >
            Add recipient
          </button>
        </div>
      </fieldset>
    )
  },
)
