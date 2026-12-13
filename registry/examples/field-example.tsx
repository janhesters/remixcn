// RemixCN Field examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Field examples, after shadcn's Base UI field demos, then RemixCN's own
// forms. They need no JavaScript except the payment forms, whose month and
// year are Selects, the slider, whose text follows its thumbs, and the
// invoice and recipient forms, which check their fields as you type.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { CircleAlertIcon } from '#remixcn/lib/icons.tsx'
import { Alert, AlertDescription, AlertTitle } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Checkbox } from '#remixcn/ui/checkbox.tsx'
import {
  describedBy,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  fieldErrorMessages,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from '#remixcn/ui/field.tsx'
import type { FieldErrorEntry } from '#remixcn/ui/field.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { NativeSelect, NativeSelectOption } from '#remixcn/ui/native-select.tsx'
import { RadioGroup, RadioGroupItem } from '#remixcn/ui/radio-group.tsx'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '#remixcn/ui/select.tsx'
import { onSliderChange, SliderRoot } from '#remixcn/ui/slider.tsx'
import { Switch } from '#remixcn/ui/switch.tsx'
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
  fixedSize: css({ resize: 'none' }),
  sliderSpace: css({ marginTop: space(2), width: '100%' }),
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
// Each FieldContent takes this itself: a rule on the group could lose to FieldContent's own.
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

const arabicDigits = (text: string) => text.replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]!)
// The list shows each month in Arabic digits; the trigger shows the item's label, as upstream's does.
const monthInArabic = (month: Choice) => (month.value === null ? 'ش.ش' : arabicDigits(month.label))

function PaymentSelect(handle: Handle<{ id: string; items: Choice[]; optionLabel?: (item: Choice) => string }>) {
  return () => {
    let { id, items, optionLabel = (item) => item.label } = handle.props
    return (
      <Select items={items}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.label} value={item.value}>
                {optionLabel(item)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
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
        <FieldGroup>
          <FieldSet>
            <FieldLegend>{text.paymentMethod}</FieldLegend>
            <FieldDescription>{text.secureTransactions}</FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel for={id('card-name')}>{text.nameOnCard}</FieldLabel>
                <input id={id('card-name')} placeholder="Evil Rabbit" required mix={input()} />
              </Field>
              <Field>
                <FieldLabel for={id('card-number')}>{text.cardNumber}</FieldLabel>
                <input
                  id={id('card-number')}
                  placeholder="1234 5678 9012 3456"
                  required
                  aria-describedby={id('card-number-description')}
                  mix={input()}
                />
                <FieldDescription id={id('card-number-description')}>{text.cardNumberDescription}</FieldDescription>
              </Field>
              <div mix={styles.threeColumns}>
                <Field>
                  <FieldLabel for={id('exp-month')}>{text.month}</FieldLabel>
                  <PaymentSelect id={id('exp-month')} items={months} optionLabel={monthLabel} />
                </Field>
                <Field>
                  <FieldLabel for={id('exp-year')}>{text.year}</FieldLabel>
                  <PaymentSelect id={id('exp-year')} items={years} />
                </Field>
                <Field>
                  <FieldLabel for={id('cvv')}>{text.cvv}</FieldLabel>
                  <input id={id('cvv')} placeholder="123" required mix={input()} />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend>{text.billingAddress}</FieldLegend>
            <FieldDescription>{text.billingAddressDescription}</FieldDescription>
            <FieldGroup>
              <Field orientation="horizontal">
                <Checkbox id={id('same-as-shipping')} name="same-as-shipping" defaultChecked />
                <FieldLabel for={id('same-as-shipping')} mix={styles.normalWeight}>
                  {text.sameAsShipping}
                </FieldLabel>
              </Field>
            </FieldGroup>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel for={id('comments')}>{text.comments}</FieldLabel>
                <textarea
                  id={id('comments')}
                  name="comments"
                  placeholder={text.commentsPlaceholder}
                  mix={[textarea(), styles.fixedSize]}
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal">
            <button type="submit" mix={button()}>
              {text.submit}
            </button>
            <button type="button" mix={button({ variant: 'outline' })}>
              {text.cancel}
            </button>
          </Field>
          <p role="status" mix={styles.status}>
            {kept ? text.kept : ''}
          </p>
        </FieldGroup>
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
    <FieldSet mix={styles.xs}>
      <FieldGroup>
        <Field>
          <FieldLabel for="field-username">Username</FieldLabel>
          <input
            id="field-username"
            name="username"
            type="text"
            placeholder="Max Leiter"
            aria-describedby="field-username-description"
            mix={input()}
          />
          <FieldDescription id="field-username-description">
            Choose a unique username for your account.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="field-password">Password</FieldLabel>
          <FieldDescription id="field-password-description">Must be at least 8 characters long.</FieldDescription>
          <input
            id="field-password"
            name="password"
            type="password"
            placeholder="••••••••"
            aria-describedby="field-password-description"
            mix={input()}
          />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

/** A textarea with its label and description. */
export function FieldTextareas() {
  return () => (
    <FieldSet mix={styles.xs}>
      <FieldGroup>
        <Field>
          <FieldLabel for="field-feedback">Feedback</FieldLabel>
          <textarea
            id="field-feedback"
            name="feedback"
            placeholder="Your feedback helps us improve..."
            rows={4}
            aria-describedby="field-feedback-description"
            mix={textarea()}
          />
          <FieldDescription id="field-feedback-description">Share your thoughts about our service.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

const departments = [
  { label: 'Engineering', value: 'engineering' },
  { label: 'Design', value: 'design' },
  { label: 'Marketing', value: 'marketing' },
  { label: 'Sales', value: 'sales' },
  { label: 'Customer Support', value: 'support' },
  { label: 'Human Resources', value: 'hr' },
  { label: 'Finance', value: 'finance' },
  { label: 'Operations', value: 'operations' },
]

/** A native select with its label and description, which works before any script runs. */
export function FieldNativeSelects() {
  return () => (
    <Field mix={styles.xs}>
      <FieldLabel for="field-department">Department</FieldLabel>
      <NativeSelect id="field-department" name="department" aria-describedby="field-department-description">
        <NativeSelectOption value="">Choose department</NativeSelectOption>
        {departments.map((department) => (
          <NativeSelectOption key={department.value} value={department.value}>
            {department.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <FieldDescription id="field-department-description">Select your department or area of work.</FieldDescription>
    </Field>
  )
}

/** A range slider whose description shows the range it selects. */
export const FieldSliders = clientEntry(import.meta.url, function FieldSliders(handle: Handle) {
  let value = [200, 800]

  return () => (
    <Field mix={styles.xs}>
      <FieldTitle id="field-price-title">Price Range</FieldTitle>
      <FieldDescription id="field-price-description">
        Set your budget range ($<span mix={styles.amount}>{value[0]}</span> -{' '}
        <span mix={styles.amount}>{value[1]}</span>).
      </FieldDescription>
      <SliderRoot
        name="price"
        value={value}
        min={0}
        max={1000}
        step={10}
        largeStep={10}
        aria-labelledby="field-price-title"
        aria-describedby="field-price-description"
        thumbLabels={['Minimum price', 'Maximum price']}
        mix={[
          styles.sliderSpace,
          onSliderChange((event) => {
            value = [...event.values]
            void handle.update()
          }),
        ]}
      />
    </Field>
  )
})

/** A field set whose legend and description introduce its fields, two of them side by side. */
export function FieldFieldset() {
  return () => (
    <FieldSet mix={styles.sm}>
      <FieldLegend>Address Information</FieldLegend>
      <FieldDescription>We need your address to deliver your order.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel for="field-street">Street Address</FieldLabel>
          <input id="field-street" name="street" type="text" placeholder="123 Main St" mix={input()} />
        </Field>
        <div mix={styles.twoColumns}>
          <Field>
            <FieldLabel for="field-city">City</FieldLabel>
            <input id="field-city" name="city" type="text" placeholder="New York" mix={input()} />
          </Field>
          <Field>
            <FieldLabel for="field-zip">Postal Code</FieldLabel>
            <input id="field-zip" name="zip" type="text" placeholder="90502" mix={input()} />
          </Field>
        </div>
      </FieldGroup>
    </FieldSet>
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
    <FieldGroup mix={styles.xs}>
      <FieldSet>
        <FieldLegend variant="label">Show these items on the desktop</FieldLegend>
        <FieldDescription>Select the items you want to show on the desktop.</FieldDescription>
        <FieldGroup mix={styles.gapSmall}>
          {desktopItems.map((item) => (
            <Field key={item.id} orientation="horizontal">
              <Checkbox id={`field-finder-${item.id}`} name="desktop" value={item.id} />
              <FieldLabel for={`field-finder-${item.id}`} mix={styles.normalWeight}>
                {item.label}
              </FieldLabel>
            </Field>
          ))}
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <Field orientation="horizontal">
        <Checkbox
          id="field-finder-sync-folders"
          name="sync-folders"
          defaultChecked
          aria-describedby="field-finder-sync-folders-description"
        />
        <FieldContent>
          <FieldLabel for="field-finder-sync-folders">Sync Desktop & Documents folders</FieldLabel>
          <FieldDescription id="field-finder-sync-folders-description">
            Your Desktop & Documents folders are being synced with iCloud Drive. You can access them from other devices.
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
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
    <FieldSet mix={styles.xs}>
      <FieldLegend id="field-plan-legend" variant="label">
        Subscription Plan
      </FieldLegend>
      <FieldDescription id="field-plan-description">
        Yearly and lifetime plans offer significant savings.
      </FieldDescription>
      <RadioGroup
        name="field-plan"
        defaultValue="monthly"
        aria-labelledby="field-plan-legend"
        aria-describedby="field-plan-description"
      >
        {billing.map((option) => (
          <Field key={option.value} orientation="horizontal">
            <RadioGroupItem value={option.value} id={`field-plan-${option.value}`} />
            <FieldLabel for={`field-plan-${option.value}`} mix={styles.normalWeight}>
              {option.label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  )
}

/** A label and a switch in a row. */
export function FieldSwitches() {
  return () => (
    <Field orientation="horizontal" mix={styles.fit}>
      <FieldLabel for="field-2fa">Multi-factor authentication</FieldLabel>
      <Switch id="field-2fa" name="2fa" />
    </Field>
  )
}

const environments = [
  { value: 'kubernetes', title: 'Kubernetes', description: 'Run GPU workloads on a K8s cluster.' },
  { value: 'vm', title: 'Virtual Machine', description: 'Access a cluster to run GPU workloads.' },
]

/** Radios in choice cards: the whole card is the label. */
export function FieldChoiceCard() {
  return () => (
    <FieldGroup mix={styles.xs}>
      <FieldSet>
        <FieldLegend id="field-compute-legend" variant="label">
          Compute Environment
        </FieldLegend>
        <FieldDescription id="field-compute-description">
          Select the compute environment for your cluster.
        </FieldDescription>
        <RadioGroup
          name="compute"
          defaultValue="kubernetes"
          aria-labelledby="field-compute-legend"
          aria-describedby="field-compute-description"
        >
          {environments.map((environment) => (
            <FieldLabel key={environment.value} for={`field-compute-${environment.value}`}>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle id={`field-compute-${environment.value}-title`}>{environment.title}</FieldTitle>
                  <FieldDescription id={`field-compute-${environment.value}-description`}>
                    {environment.description}
                  </FieldDescription>
                </FieldContent>
                <RadioGroupItem
                  value={environment.value}
                  id={`field-compute-${environment.value}`}
                  aria-labelledby={`field-compute-${environment.value}-title`}
                  aria-describedby={`field-compute-${environment.value}-description`}
                />
              </Field>
            </FieldLabel>
          ))}
        </RadioGroup>
      </FieldSet>
    </FieldGroup>
  )
}

/** Two field sets of checkboxes between a separator, each named by its legend. */
export function FieldGroupExample() {
  return () => (
    <FieldGroup mix={styles.xs}>
      <FieldSet>
        <FieldLegend variant="label">Responses</FieldLegend>
        <FieldDescription>
          Get notified when ChatGPT responds to requests that take time, like research or image generation.
        </FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <Field orientation="horizontal" disabled>
            <Checkbox id="field-push" name="push" defaultChecked disabled />
            <FieldLabel for="field-push" mix={styles.normalWeight}>
              Push notifications
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator />
      <FieldSet>
        <FieldLegend variant="label">Tasks</FieldLegend>
        <FieldDescription>
          Get notified when tasks you've created have updates. <a href="#">Manage tasks</a>
        </FieldDescription>
        <FieldGroup data-slot="checkbox-group">
          <Field orientation="horizontal">
            <Checkbox id="field-push-tasks" name="push-tasks" />
            <FieldLabel for="field-push-tasks" mix={styles.normalWeight}>
              Push notifications
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Checkbox id="field-email-tasks" name="email-tasks" />
            <FieldLabel for="field-email-tasks" mix={styles.normalWeight}>
              Email notifications
            </FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </FieldGroup>
  )
}

/** The payment form in right-to-left text, in Arabic. Its submit stays on the page too. */
export const FieldRtl = clientEntry(import.meta.url, function FieldRtl() {
  return () => (
    <div dir="rtl" lang="ar" mix={[styles.md, styles.paddedBlock]}>
      <PaymentForm prefix="field-checkout-rtl" text={arabic} monthLabel={monthInArabic} />
    </div>
  )
})

/** A profile form whose fields stack in a narrow group and put their parts in a row from 28rem. */
export function FieldResponsive() {
  return () => (
    <div mix={styles.lg}>
      <form>
        <FieldSet>
          <FieldLegend>Profile</FieldLegend>
          <FieldDescription>Fill in your profile information.</FieldDescription>
          <FieldGroup>
            <Field orientation="responsive">
              <FieldContent>
                <FieldLabel for="field-profile-name">Name</FieldLabel>
                <FieldDescription id="field-profile-name-description">
                  Provide your full name for identification
                </FieldDescription>
              </FieldContent>
              <input
                id="field-profile-name"
                name="name"
                placeholder="Evil Rabbit"
                required
                aria-describedby="field-profile-name-description"
                mix={input()}
              />
            </Field>
            <Field orientation="responsive">
              <button type="submit" mix={button()}>
                Submit
              </button>
              <button type="button" mix={button({ variant: 'outline' })}>
                Cancel
              </button>
            </Field>
          </FieldGroup>
        </FieldSet>
      </form>
    </div>
  )
}

/** Labels and descriptions beside their controls. */
export function FieldHorizontal() {
  return () => (
    <FieldGroup>
      <Field orientation="horizontal">
        <FieldContent mix={contentWidthStyles}>
          <FieldLabel for="field-demo-h-username">Username</FieldLabel>
          <FieldDescription id="field-demo-h-username-hint">Your name on shared invoices.</FieldDescription>
        </FieldContent>
        <input id="field-demo-h-username" name="username" aria-describedby="field-demo-h-username-hint" mix={input()} />
      </Field>
      <Field orientation="horizontal">
        <FieldContent mix={contentWidthStyles}>
          <FieldLabel for="field-demo-h-bio">Bio</FieldLabel>
          <FieldDescription id="field-demo-h-bio-hint">A short description of yourself.</FieldDescription>
        </FieldContent>
        <textarea id="field-demo-h-bio" name="bio" aria-describedby="field-demo-h-bio-hint" mix={textarea()} />
      </Field>
      <Field orientation="horizontal">
        <FieldContent mix={contentWidthStyles}>
          <FieldLabel for="field-demo-h-notify">Email notifications</FieldLabel>
          <FieldDescription id="field-demo-h-notify-hint">Updates about your account.</FieldDescription>
        </FieldContent>
        <Switch id="field-demo-h-notify" name="notify" aria-describedby="field-demo-h-notify-hint" />
      </Field>
      <Field orientation="horizontal">
        <FieldContent mix={contentWidthStyles}>
          <FieldLabel for="field-demo-h-country">Country</FieldLabel>
          <FieldDescription id="field-demo-h-country-hint">Select your country.</FieldDescription>
        </FieldContent>
        <NativeSelect id="field-demo-h-country" name="country" aria-describedby="field-demo-h-country-hint">
          <NativeSelectOption value="">Select a country</NativeSelectOption>
          <NativeSelectOption value="at">Austria</NativeSelectOption>
          <NativeSelectOption value="ch">Switzerland</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
  )
}

/** A sign-in form whose separator text sits between two lines. */
export function FieldSignIn(handle: Handle<{ action: string }>) {
  return () => (
    <form action={handle.props.action} method="post" mix={formStyles}>
      <FieldGroup>
        <Field>
          <FieldLabel for="field-demo-sign-in-email">Email</FieldLabel>
          <input
            id="field-demo-sign-in-email"
            name="email"
            type="email"
            autocomplete="username"
            required
            mix={input()}
          />
        </Field>
        <Field>
          <FieldLabel for="field-demo-sign-in-password">Password</FieldLabel>
          <input
            id="field-demo-sign-in-password"
            name="password"
            type="password"
            autocomplete="current-password"
            minLength={8}
            required
            mix={input()}
          />
        </Field>
        <button type="submit" mix={button()}>
          Sign in
        </button>
        <FieldSeparator>Or continue with</FieldSeparator>
        <button type="submit" name="provider" value="sso" formNoValidate mix={button({ variant: 'outline' })}>
          Single sign-on
        </button>
      </FieldGroup>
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
              <Alert variant="destructive" id="invoice-form-error">
                <CircleAlertIcon />
                <AlertTitle>The invoice wasn't created</AlertTitle>
                <AlertDescription>{formError}</AlertDescription>
              </Alert>
            ) : null}
            <FieldSet>
              <FieldLegend id="invoice-form-title">New invoice</FieldLegend>
              <FieldDescription>Fields marked required must be filled in.</FieldDescription>
              <FieldGroup>
                <Field invalid={state.customer.invalid}>
                  <FieldLabel for="invoice-customer">Customer (required)</FieldLabel>
                  <input
                    {...control('customer')}
                    defaultValue={values.customer}
                    autocomplete="organization"
                    required
                    mix={input()}
                  />
                  <FieldError id="invoice-customer-error" errors={state.customer.errors} />
                </Field>
                <Field invalid={state.email.invalid}>
                  <FieldLabel for="invoice-email">Billing email (required)</FieldLabel>
                  <input
                    {...control('email', 'hint')}
                    type="email"
                    defaultValue={values.email}
                    autocomplete="email"
                    required
                    mix={input()}
                  />
                  <FieldDescription id="invoice-email-hint">The invoice and its reminders go here.</FieldDescription>
                  <FieldError id="invoice-email-error" errors={state.email.errors} />
                </Field>
                <div mix={columnsStyles}>
                  <Field invalid={state.amount.invalid}>
                    <FieldLabel for="invoice-amount">Amount (required)</FieldLabel>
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
                    <FieldDescription id="invoice-amount-hint">Up to 10,000 without approval.</FieldDescription>
                    <FieldError id="invoice-amount-error" errors={state.amount.errors} />
                  </Field>
                  <Field invalid={state.currency.invalid}>
                    <FieldLabel for="invoice-currency">Currency</FieldLabel>
                    <NativeSelect {...control('currency')} defaultValue={values.currency ?? 'CHF'}>
                      <NativeSelectOption>CHF</NativeSelectOption>
                      <NativeSelectOption>EUR</NativeSelectOption>
                      <NativeSelectOption>USD</NativeSelectOption>
                    </NativeSelect>
                    <FieldError id="invoice-currency-error" errors={state.currency.errors} />
                  </Field>
                </div>
                <div mix={columnsStyles}>
                  <Field invalid={state.due.invalid}>
                    <FieldLabel for="invoice-due">Due date (required)</FieldLabel>
                    <input
                      {...control('due')}
                      type="date"
                      min="2026-01-01"
                      defaultValue={values.due}
                      required
                      mix={input()}
                    />
                    <FieldError id="invoice-due-error" errors={state.due.errors} />
                  </Field>
                  <Field invalid={state.terms.invalid}>
                    <FieldLabel for="invoice-terms">Payment terms</FieldLabel>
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
                  </Field>
                </div>
                <div mix={columnsStyles}>
                  <Field>
                    <FieldLabel for="invoice-number">Invoice number</FieldLabel>
                    <input
                      id="invoice-number"
                      name="number"
                      defaultValue="INV-2026-0042"
                      readOnly
                      aria-describedby="invoice-number-hint"
                      mix={input()}
                    />
                    <FieldDescription id="invoice-number-hint">Numbers are given out in order.</FieldDescription>
                  </Field>
                  <Field disabled>
                    <FieldLabel for="invoice-workspace">Workspace</FieldLabel>
                    <input id="invoice-workspace" name="workspace" defaultValue="Acme Labs" disabled mix={input()} />
                  </Field>
                </div>
                <Field invalid={state.note.invalid}>
                  <FieldLabel for="invoice-note">Note</FieldLabel>
                  <textarea {...control('note', 'hint')} maxLength={500} defaultValue={values.note} mix={textarea()} />
                  <FieldDescription id="invoice-note-hint">
                    Printed under the total. Up to 500 characters.
                  </FieldDescription>
                  <FieldError id="invoice-note-error" errors={state.note.errors} />
                </Field>
              </FieldGroup>
            </FieldSet>
            <div mix={rowStyles}>
              <button type="submit" mix={button()}>
                Create invoice
              </button>
              <button type="reset" mix={button({ variant: 'outline' })}>
                Reset
              </button>
            </div>
          </form>
          <Field>
            <FieldLabel for="invoice-reference">Internal reference</FieldLabel>
            <input
              id="invoice-reference"
              name="reference"
              form="invoice-form"
              defaultValue={values.reference}
              aria-describedby="invoice-reference-hint"
              mix={input()}
            />
            <FieldDescription id="invoice-reference-hint">
              Outside the form, and sent with it through its form attribute.
            </FieldDescription>
          </Field>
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
      <FieldSet>
        <FieldLegend variant="label">Reminder recipients</FieldLegend>
        <FieldDescription id="recipients-hint">Every address gets each payment reminder.</FieldDescription>
        <FieldGroup>
          {rows.map((row, index) => (
            <Field key={row.id} invalid={Boolean(row.error)}>
              <FieldLabel for={row.id}>Recipient {index + 1}</FieldLabel>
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
            </Field>
          ))}
        </FieldGroup>
        <div>
          <button
            mix={[button({ variant: 'secondary' }), add, ref<HTMLButtonElement>((button) => void (addButton = button))]}
          >
            Add recipient
          </button>
        </div>
      </FieldSet>
    )
  },
)
