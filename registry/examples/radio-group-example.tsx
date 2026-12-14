// RemixCN Radio Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Radio Group examples, after shadcn's Base UI radio group demos. They need
// no JavaScript except the controlled group, which shows its owner's value.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { field, FieldError } from '#remixcn/ui/field.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { RadioGroup, RadioGroupItem } from '#remixcn/ui/radio-group.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  // The group is as wide as its widest choice, as shadcn's w-fit.
  fit: css({ width: 'fit-content', maxWidth: '100%' }),
  // Widths of shadcn's demos, which shrink with a narrow screen.
  small: css({ width: 'min(100%, 20rem)' }),
  wide: css({ width: 'min(100%, 24rem)' }),
  row: css({ display: 'flex', alignItems: 'center', gap: space(3), minWidth: 0 }),
  normalWeight: css({ fontWeight: 400 }),
  status: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
  }),
  grid: css({
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 7rem), 1fr))',
    gap: space(2),
  }),
}

const densities = [
  { value: 'default', label: 'Default', description: 'Standard spacing for most use cases.' },
  { value: 'comfortable', label: 'Comfortable', description: 'More space between elements.' },
  { value: 'compact', label: 'Compact', description: 'Minimal spacing for dense layouts.' },
]

/** Three radios with their labels, one selected from the start. */
export function RadioGroupBasic() {
  return () => (
    <RadioGroup name="density" defaultValue="comfortable" aria-label="Density" mix={styles.fit}>
      {densities.map((density, index) => (
        <div key={density.value} mix={styles.row}>
          <RadioGroupItem value={density.value} id={`r${index + 1}`} />
          <label for={`r${index + 1}`} mix={label()}>
            {density.label}
          </label>
        </div>
      ))}
    </RadioGroup>
  )
}

/** Radios with a description each, which the radio points at. */
export function RadioGroupWithDescriptions() {
  return () => (
    <RadioGroup name="density-described" defaultValue="comfortable" aria-label="Spacing" mix={styles.fit}>
      {densities.map((density, index) => (
        <div key={density.value} mix={field({ orientation: 'horizontal' })}>
          <RadioGroupItem
            value={density.value}
            id={`desc-r${index + 1}`}
            aria-describedby={`desc-r${index + 1}-description`}
          />
          <div mix={field.content()}>
            <label for={`desc-r${index + 1}`} mix={field.label()}>
              {density.label}
            </label>
            <p id={`desc-r${index + 1}-description`} mix={field.description()}>
              {density.description}
            </p>
          </div>
        </div>
      ))}
    </RadioGroup>
  )
}

const plans = [
  { value: 'plus', title: 'Plus', description: 'For individuals and small teams.' },
  { value: 'pro', title: 'Pro', description: 'For growing businesses.' },
  { value: 'enterprise', title: 'Enterprise', description: 'For large teams and enterprises.' },
]

/** Radios in choice cards: the whole card is the label. */
export function RadioGroupChoiceCard() {
  return () => (
    <RadioGroup name="plan" defaultValue="plus" aria-label="Plan" mix={styles.wide}>
      {plans.map((plan) => (
        <label key={plan.value} for={`${plan.value}-plan`} mix={field.label()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <div mix={field.content()}>
              <div id={`${plan.value}-plan-title`} mix={field.title()}>
                {plan.title}
              </div>
              <p id={`${plan.value}-plan-description`} mix={field.description()}>
                {plan.description}
              </p>
            </div>
            <RadioGroupItem
              value={plan.value}
              id={`${plan.value}-plan`}
              aria-labelledby={`${plan.value}-plan-title`}
              aria-describedby={`${plan.value}-plan-description`}
            />
          </div>
        </label>
      ))}
    </RadioGroup>
  )
}

const billing = [
  { value: 'monthly', label: 'Monthly ($9.99/month)' },
  { value: 'yearly', label: 'Yearly ($99.99/year)' },
  { value: 'lifetime', label: 'Lifetime ($299.99)' },
]

/** A group in a fieldset, whose legend names it and whose description it points at. */
export function RadioGroupWithFieldset() {
  return () => (
    <fieldset mix={[field.set(), styles.small]}>
      <legend id="subscription-plan-legend" mix={field.legend({ variant: 'label' })}>
        Subscription Plan
      </legend>
      <p id="subscription-plan-description" mix={field.description()}>
        Yearly and lifetime plans offer significant savings.
      </p>
      <RadioGroup
        name="subscription"
        defaultValue="monthly"
        aria-labelledby="subscription-plan-legend"
        aria-describedby="subscription-plan-description"
      >
        {billing.map((option) => (
          <div key={option.value} mix={field({ orientation: 'horizontal' })}>
            <RadioGroupItem value={option.value} id={`plan-${option.value}`} />
            <label for={`plan-${option.value}`} mix={[field.label(), styles.normalWeight]}>
              {option.label}
            </label>
          </div>
        ))}
      </RadioGroup>
    </fieldset>
  )
}

/** A group with one disabled radio, which the keyboard and the pointer skip. */
export function RadioGroupDisabled() {
  return () => (
    <RadioGroup name="disabled-options" defaultValue="option2" aria-label="Options" mix={styles.fit}>
      <div mix={field({ orientation: 'horizontal', disabled: true })}>
        <RadioGroupItem value="option1" id="disabled-1" disabled />
        <label for="disabled-1" mix={[field.label(), styles.normalWeight]}>
          Disabled
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <RadioGroupItem value="option2" id="disabled-2" />
        <label for="disabled-2" mix={[field.label(), styles.normalWeight]}>
          Option 2
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <RadioGroupItem value="option3" id="disabled-3" />
        <label for="disabled-3" mix={[field.label(), styles.normalWeight]}>
          Option 3
        </label>
      </div>
    </RadioGroup>
  )
}

const channels = [
  { value: 'email', label: 'Email only' },
  { value: 'sms', label: 'SMS only' },
  { value: 'both', label: 'Both Email & SMS' },
]

/** An invalid group in invalid fields, with its error message, so color isn't the only sign. */
export function RadioGroupInvalid() {
  return () => (
    <fieldset mix={[field.set(), styles.small]}>
      <legend id="notify-legend" mix={field.legend({ variant: 'label' })}>
        Notification Preferences
      </legend>
      <p id="notify-description" mix={field.description()}>
        Choose how you want to receive notifications.
      </p>
      <RadioGroup
        name="notify"
        defaultValue="email"
        required
        aria-labelledby="notify-legend"
        aria-describedby="notify-description notify-error"
      >
        {channels.map((channel) => (
          <div key={channel.value} mix={field({ orientation: 'horizontal', invalid: true })}>
            <RadioGroupItem
              value={channel.value}
              id={`invalid-${channel.value}`}
              aria-invalid="true"
              aria-describedby="notify-error"
            />
            <label for={`invalid-${channel.value}`} mix={[field.label(), styles.normalWeight]}>
              {channel.label}
            </label>
          </div>
        ))}
      </RadioGroup>
      <FieldError id="notify-error">Email can't reach you yet. Confirm your address or choose SMS.</FieldError>
    </fieldset>
  )
}

const densitiesInArabic = [
  { value: 'default', label: 'افتراضي', description: 'تباعد قياسي لمعظم حالات الاستخدام.' },
  { value: 'comfortable', label: 'مريح', description: 'مساحة أكبر بين العناصر.' },
  { value: 'compact', label: 'مضغوط', description: 'تباعد أدنى للتخطيطات الكثيفة.' },
]

/** The described radios in right-to-left text, in Arabic. */
export function RadioGroupRtl() {
  return () => (
    <RadioGroup name="density-rtl" defaultValue="comfortable" dir="rtl" lang="ar" aria-label="الكثافة" mix={styles.fit}>
      {densitiesInArabic.map((density, index) => (
        <div key={density.value} mix={field({ orientation: 'horizontal' })}>
          <RadioGroupItem
            value={density.value}
            id={`r${index + 1}-rtl`}
            aria-describedby={`r${index + 1}-rtl-description`}
          />
          <div mix={field.content()}>
            <label for={`r${index + 1}-rtl`} mix={field.label()}>
              {density.label}
            </label>
            <p id={`r${index + 1}-rtl-description`} mix={field.description()}>
              {density.description}
            </p>
          </div>
        </div>
      ))}
    </RadioGroup>
  )
}

/** Radios in a grid of choice cards: the whole card is the label. */
export function RadioGroupGrid() {
  return () => (
    <RadioGroup name="size" defaultValue="medium" aria-label="Size" mix={styles.grid}>
      {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
        <label key={size} mix={field.label()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <RadioGroupItem value={size.toLowerCase()} aria-labelledby={`size-${size.toLowerCase()}-title`} />
            <div id={`size-${size.toLowerCase()}-title`} mix={field.title()}>
              {size}
            </div>
          </div>
        </label>
      ))}
    </RadioGroup>
  )
}

/** A group the island controls: it reads each change and renders the value it keeps. */
export const RadioGroupControlled = clientEntry(
  import.meta.url,
  function RadioGroupControlled(handle: Handle<{ initialValue: string }>) {
    let value = handle.props.initialValue

    return () => (
      <fieldset mix={field.set()}>
        <RadioGroup
          name="billing"
          value={value}
          aria-label="Billing period"
          mix={on('change', (event) => {
            value = (event.target as HTMLInputElement).value
            void handle.update()
          })}
        >
          <div mix={field({ orientation: 'horizontal' })}>
            <RadioGroupItem value="monthly" id="billing-monthly" />
            <label for="billing-monthly" mix={[field.label(), styles.normalWeight]}>
              Monthly
            </label>
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <RadioGroupItem value="yearly" id="billing-yearly" />
            <label for="billing-yearly" mix={[field.label(), styles.normalWeight]}>
              Yearly, two months free
            </label>
          </div>
        </RadioGroup>
        <p role="status" mix={styles.status}>
          Billing: {value}
        </p>
      </fieldset>
    )
  },
)
