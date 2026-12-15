// The client entry of the controls showcase's read-only section: a locked
// invoice whose checkbox, switches and radio group are read-only until
// "Allow changes" is pressed. One box sits outside the form and joins it with
// `form`, a switch outside it follows the page's own state, and a count shows
// every change event the controls fire.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Checkbox } from '#remixcn/ui/checkbox.tsx'
import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'
import { Switch } from '#remixcn/ui/switch.tsx'

import * as styles from './styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4) })
const buttonStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: space(9),
  paddingInline: space(4),
  border: '1px solid var(--input)',
  borderRadius: 'var(--radius-md)',
  background: 'transparent',
  fontSize: 'var(--text-sm)',
  fontWeight: 500,
  '&[type="submit"]': {
    background: 'var(--primary)',
    borderColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
  },
})

export const ReadOnlyInvoice = clientEntry(import.meta.url, function ReadOnlyInvoice(handle: Handle) {
  let locked = true
  let autopay = true
  let changes = 0

  return () => (
    <div
      mix={[
        styles.stack,
        on('change', () => {
          changes += 1
          handle.update()
        }),
      ]}
    >
      <form id="locked-invoice" method="get" action="/submitted" aria-label="Locked invoice" mix={formStyles}>
        <div mix={styles.row}>
          <Checkbox id="locked-paid" name="paid" value="yes" defaultChecked readOnly={locked} />
          <label for="locked-paid" mix={styles.label}>
            Paid
          </label>
        </div>
        <div mix={styles.row}>
          <Switch id="locked-reminders" name="reminders" value="yes" readOnly={locked} />
          <label for="locked-reminders" mix={styles.label}>
            Send reminders
          </label>
        </div>
        <fieldset mix={styles.fieldset}>
          <legend id="locked-period">Billing period</legend>
          <div role="radiogroup" aria-labelledby="locked-period" mix={radioGroup({ readOnly: locked })}>
            {['monthly', 'quarterly', 'yearly'].map((period) => (
              <div key={period} mix={styles.row}>
                <input
                  type="radio"
                  name="period"
                  id={`locked-${period}`}
                  value={period}
                  defaultChecked={period === 'quarterly'}
                  mix={radio({ readOnly: locked })}
                />
                <label for={`locked-${period}`} mix={styles.plainLabel}>
                  {period[0].toUpperCase() + period.slice(1)}
                </label>
              </div>
            ))}
          </div>
        </fieldset>
      </form>
      <div mix={styles.row}>
        <Checkbox
          id="locked-archived"
          name="archived"
          value="yes"
          form="locked-invoice"
          defaultChecked
          readOnly={locked}
        />
        <label for="locked-archived" mix={styles.label}>
          Archived, outside the form
        </label>
      </div>
      <div mix={styles.row}>
        <Switch
          id="locked-autopay"
          checked={autopay}
          readOnly={locked}
          mix={on('change', (event) => {
            autopay = event.currentTarget.checked
            handle.update()
          })}
        />
        <label for="locked-autopay" mix={styles.label}>
          Pay automatically
        </label>
      </div>
      <p mix={styles.description} data-changes>
        Change events: {changes}
      </p>
      <div mix={styles.wrap}>
        <button type="submit" form="locked-invoice" mix={buttonStyles}>
          Send
        </button>
        <button type="reset" form="locked-invoice" mix={buttonStyles}>
          Reset
        </button>
        <button
          type="button"
          aria-pressed={locked ? 'false' : 'true'}
          mix={[
            buttonStyles,
            on('click', () => {
              locked = !locked
              handle.update()
            }),
          ]}
        >
          Allow changes
        </button>
        <button
          type="button"
          mix={[
            buttonStyles,
            on('click', () => {
              autopay = !autopay
              handle.update()
            }),
          ]}
        >
          Switch autopay from the app
        </button>
      </div>
    </div>
  )
})
