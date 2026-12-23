// RemixCN Radio Group examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Radio Group examples, after shadcn's Base UI radio group demos: native
// radios with radio() in an element with radioGroup(). They need no
// JavaScript except the controlled group, which shows its owner's value.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { field, FieldError } from '#remixcn/ui/field.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  // The group is as wide as its widest choice, as shadcn's w-fit.
  fit: css({ width: 'fit-content', maxWidth: '100%' }),
  // Widths of shadcn's demos, which shrink with a narrow screen.
  small: css({ width: '20rem', maxWidth: '100%' }),
  wide: css({ width: '24rem', maxWidth: '100%' }),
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
    <div role="radiogroup" aria-label="Density" mix={[radioGroup(), styles.fit]}>
      {densities.map((density, index) => (
        <div key={density.value} mix={styles.row}>
          <input
            type="radio"
            name="density"
            value={density.value}
            id={`r${index + 1}`}
            defaultChecked={density.value === 'comfortable'}
            mix={radio()}
          />
          <label for={`r${index + 1}`} mix={label()}>
            {density.label}
          </label>
        </div>
      ))}
    </div>
  )
}

/** Radios with a description each, which the radio points at. */
export function RadioGroupWithDescriptions() {
  return () => (
    <div role="radiogroup" aria-label="Spacing" mix={[radioGroup(), styles.fit]}>
      {densities.map((density, index) => (
        <div key={density.value} mix={field({ orientation: 'horizontal' })}>
          <input
            type="radio"
            name="density-described"
            value={density.value}
            id={`desc-r${index + 1}`}
            defaultChecked={density.value === 'comfortable'}
            aria-describedby={`desc-r${index + 1}-description`}
            mix={radio()}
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
    </div>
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
    <div role="radiogroup" aria-label="Plan" mix={[radioGroup(), styles.wide]}>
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
            <input
              type="radio"
              name="plan"
              value={plan.value}
              id={`${plan.value}-plan`}
              defaultChecked={plan.value === 'plus'}
              aria-labelledby={`${plan.value}-plan-title`}
              aria-describedby={`${plan.value}-plan-description`}
              mix={radio()}
            />
          </div>
        </label>
      ))}
    </div>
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
      <div
        role="radiogroup"
        aria-labelledby="subscription-plan-legend"
        aria-describedby="subscription-plan-description"
        mix={radioGroup()}
      >
        {billing.map((option) => (
          <div key={option.value} mix={field({ orientation: 'horizontal' })}>
            <input
              type="radio"
              name="subscription"
              value={option.value}
              id={`plan-${option.value}`}
              defaultChecked={option.value === 'monthly'}
              mix={radio()}
            />
            <label for={`plan-${option.value}`} mix={[field.label(), styles.normalWeight]}>
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

/** A group with one disabled radio, which the keyboard and the pointer skip. */
export function RadioGroupDisabled() {
  return () => (
    <div role="radiogroup" aria-label="Options" mix={[radioGroup(), styles.fit]}>
      <div mix={field({ orientation: 'horizontal', disabled: true })}>
        <input type="radio" name="disabled-options" value="option1" id="disabled-1" disabled mix={radio()} />
        <label for="disabled-1" mix={[field.label(), styles.normalWeight]}>
          Disabled
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="radio" name="disabled-options" value="option2" id="disabled-2" defaultChecked mix={radio()} />
        <label for="disabled-2" mix={[field.label(), styles.normalWeight]}>
          Option 2
        </label>
      </div>
      <div mix={field({ orientation: 'horizontal' })}>
        <input type="radio" name="disabled-options" value="option3" id="disabled-3" mix={radio()} />
        <label for="disabled-3" mix={[field.label(), styles.normalWeight]}>
          Option 3
        </label>
      </div>
    </div>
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
      <div
        role="radiogroup"
        aria-required="true"
        aria-labelledby="notify-legend"
        aria-describedby="notify-description notify-error"
        mix={radioGroup()}
      >
        {channels.map((channel) => (
          <div key={channel.value} mix={field({ orientation: 'horizontal', invalid: true })}>
            <input
              type="radio"
              name="notify"
              value={channel.value}
              id={`invalid-${channel.value}`}
              defaultChecked={channel.value === 'email'}
              required
              aria-invalid="true"
              aria-describedby="notify-error"
              mix={radio()}
            />
            <label for={`invalid-${channel.value}`} mix={[field.label(), styles.normalWeight]}>
              {channel.label}
            </label>
          </div>
        ))}
      </div>
      <FieldError id="notify-error">Email can't reach you yet. Confirm your address or choose SMS.</FieldError>
    </fieldset>
  )
}

/** The described radios in right-to-left text, in Arabic. */
export function RadioGroupRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      label: 'الكثافة',
      densities: [
        { value: 'default', label: 'افتراضي', description: 'تباعد قياسي لمعظم حالات الاستخدام.' },
        { value: 'comfortable', label: 'مريح', description: 'مساحة أكبر بين العناصر.' },
        { value: 'compact', label: 'مضغوط', description: 'تباعد أدنى للتخطيطات الكثيفة.' },
      ],
    },
    he: {
      label: 'צפיפות',
      densities: [
        { value: 'default', label: 'ברירת מחדל', description: 'ריווח סטנדרטי לרוב מקרי השימוש.' },
        { value: 'comfortable', label: 'נוח', description: 'יותר מקום בין האלמנטים.' },
        { value: 'compact', label: 'קומפקטי', description: 'ריווח מינימלי לפריסות צפופות.' },
      ],
    },
    en: {
      label: 'Density',
      densities: [
        { value: 'default', label: 'Default', description: 'Standard spacing for most use cases.' },
        { value: 'comfortable', label: 'Comfortable', description: 'More space between elements.' },
        { value: 'compact', label: 'Compact', description: 'Minimal spacing for dense layouts.' },
      ],
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <div
        role="radiogroup"
        dir={language === 'en' ? 'ltr' : 'rtl'}
        lang={language}
        aria-label={text.label}
        mix={[radioGroup(), styles.fit]}
      >
        {text.densities.map((density, index) => (
          <div key={density.value} mix={field({ orientation: 'horizontal' })}>
            <input
              type="radio"
              name="density-rtl"
              value={density.value}
              id={`r${index + 1}-rtl`}
              defaultChecked={density.value === 'comfortable'}
              aria-describedby={`r${index + 1}-rtl-description`}
              mix={radio()}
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
      </div>
    )
  }
}

/** Radios in a grid of choice cards: the whole card is the label. */
export function RadioGroupGrid() {
  return () => (
    <div role="radiogroup" aria-label="Size" mix={[radioGroup(), styles.grid]}>
      {['Small', 'Medium', 'Large', 'X-Large'].map((size) => (
        <label key={size} mix={field.label()}>
          <div mix={field({ orientation: 'horizontal' })}>
            <input
              type="radio"
              name="size"
              value={size.toLowerCase()}
              defaultChecked={size === 'Medium'}
              aria-labelledby={`size-${size.toLowerCase()}-title`}
              mix={radio()}
            />
            <div id={`size-${size.toLowerCase()}-title`} mix={field.title()}>
              {size}
            </div>
          </div>
        </label>
      ))}
    </div>
  )
}

/** A group the island controls: it reads each change and renders the value it keeps. */
export const RadioGroupControlled = clientEntry(
  import.meta.url,
  function RadioGroupControlled(handle: Handle<{ initialValue: string }>) {
    let value = handle.props.initialValue

    return () => (
      <fieldset mix={field.set()}>
        <div
          role="radiogroup"
          aria-label="Billing period"
          mix={[
            radioGroup({ value }),
            on('change', (event) => {
              value = (event.target as HTMLInputElement).value
              void handle.update()
            }),
          ]}
        >
          <div mix={field({ orientation: 'horizontal' })}>
            <input
              type="radio"
              name="billing"
              value="monthly"
              id="billing-monthly"
              checked={value === 'monthly'}
              mix={radio()}
            />
            <label for="billing-monthly" mix={[field.label(), styles.normalWeight]}>
              Monthly
            </label>
          </div>
          <div mix={field({ orientation: 'horizontal' })}>
            <input
              type="radio"
              name="billing"
              value="yearly"
              id="billing-yearly"
              checked={value === 'yearly'}
              mix={radio()}
            />
            <label for="billing-yearly" mix={[field.label(), styles.normalWeight]}>
              Yearly, two months free
            </label>
          </div>
        </div>
        <p role="status" mix={styles.status}>
          Billing: {value}
        </p>
      </fieldset>
    )
  },
)
