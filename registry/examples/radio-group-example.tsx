// RemixCN Radio Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Radio Group examples, after shadcn's Base UI radio group demos. They need
// no JavaScript except the controlled group, which shows its owner's value.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from '#remixcn/ui/field.tsx'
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
        <Field key={density.value} orientation="horizontal">
          <RadioGroupItem
            value={density.value}
            id={`desc-r${index + 1}`}
            aria-describedby={`desc-r${index + 1}-description`}
          />
          <FieldContent>
            <FieldLabel for={`desc-r${index + 1}`}>{density.label}</FieldLabel>
            <FieldDescription id={`desc-r${index + 1}-description`}>{density.description}</FieldDescription>
          </FieldContent>
        </Field>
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
        <FieldLabel key={plan.value} for={`${plan.value}-plan`}>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle id={`${plan.value}-plan-title`}>{plan.title}</FieldTitle>
              <FieldDescription id={`${plan.value}-plan-description`}>{plan.description}</FieldDescription>
            </FieldContent>
            <RadioGroupItem
              value={plan.value}
              id={`${plan.value}-plan`}
              aria-labelledby={`${plan.value}-plan-title`}
              aria-describedby={`${plan.value}-plan-description`}
            />
          </Field>
        </FieldLabel>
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
    <FieldSet mix={styles.small}>
      <FieldLegend id="subscription-plan-legend" variant="label">
        Subscription Plan
      </FieldLegend>
      <FieldDescription id="subscription-plan-description">
        Yearly and lifetime plans offer significant savings.
      </FieldDescription>
      <RadioGroup
        name="subscription"
        defaultValue="monthly"
        aria-labelledby="subscription-plan-legend"
        aria-describedby="subscription-plan-description"
      >
        {billing.map((option) => (
          <Field key={option.value} orientation="horizontal">
            <RadioGroupItem value={option.value} id={`plan-${option.value}`} />
            <FieldLabel for={`plan-${option.value}`} mix={styles.normalWeight}>
              {option.label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  )
}

/** A group with one disabled radio, which the keyboard and the pointer skip. */
export function RadioGroupDisabled() {
  return () => (
    <RadioGroup name="disabled-options" defaultValue="option2" aria-label="Options" mix={styles.fit}>
      <Field orientation="horizontal" disabled>
        <RadioGroupItem value="option1" id="disabled-1" disabled />
        <FieldLabel for="disabled-1" mix={styles.normalWeight}>
          Disabled
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="option2" id="disabled-2" />
        <FieldLabel for="disabled-2" mix={styles.normalWeight}>
          Option 2
        </FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="option3" id="disabled-3" />
        <FieldLabel for="disabled-3" mix={styles.normalWeight}>
          Option 3
        </FieldLabel>
      </Field>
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
    <FieldSet mix={styles.small}>
      <FieldLegend id="notify-legend" variant="label">
        Notification Preferences
      </FieldLegend>
      <FieldDescription id="notify-description">Choose how you want to receive notifications.</FieldDescription>
      <RadioGroup
        name="notify"
        defaultValue="email"
        required
        aria-labelledby="notify-legend"
        aria-describedby="notify-description notify-error"
      >
        {channels.map((channel) => (
          <Field key={channel.value} orientation="horizontal" invalid>
            <RadioGroupItem
              value={channel.value}
              id={`invalid-${channel.value}`}
              aria-invalid="true"
              aria-describedby="notify-error"
            />
            <FieldLabel for={`invalid-${channel.value}`} mix={styles.normalWeight}>
              {channel.label}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <FieldError id="notify-error">Email can't reach you yet. Confirm your address or choose SMS.</FieldError>
    </FieldSet>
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
        <Field key={density.value} orientation="horizontal">
          <RadioGroupItem
            value={density.value}
            id={`r${index + 1}-rtl`}
            aria-describedby={`r${index + 1}-rtl-description`}
          />
          <FieldContent>
            <FieldLabel for={`r${index + 1}-rtl`}>{density.label}</FieldLabel>
            <FieldDescription id={`r${index + 1}-rtl-description`}>{density.description}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  )
}

/** Radios in a grid of choice cards: the whole card is the label. */
export function RadioGroupGrid() {
  return () => (
    <RadioGroup name="size" defaultValue="medium" aria-label="Size" mix={styles.grid}>
      {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
        <FieldLabel key={size}>
          <Field orientation="horizontal">
            <RadioGroupItem value={size.toLowerCase()} aria-labelledby={`size-${size.toLowerCase()}-title`} />
            <FieldTitle id={`size-${size.toLowerCase()}-title`}>{size}</FieldTitle>
          </Field>
        </FieldLabel>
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
      <FieldSet>
        <RadioGroup
          name="billing"
          value={value}
          aria-label="Billing period"
          mix={on('change', (event) => {
            value = (event.target as HTMLInputElement).value
            void handle.update()
          })}
        >
          <Field orientation="horizontal">
            <RadioGroupItem value="monthly" id="billing-monthly" />
            <FieldLabel for="billing-monthly" mix={styles.normalWeight}>
              Monthly
            </FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="yearly" id="billing-yearly" />
            <FieldLabel for="billing-yearly" mix={styles.normalWeight}>
              Yearly, two months free
            </FieldLabel>
          </Field>
        </RadioGroup>
        <p role="status" mix={styles.status}>
          Billing: {value}
        </p>
      </FieldSet>
    )
  },
)
