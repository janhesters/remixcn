// A controlled Native Select whose EUR option carries its own selected prop,
// which disagrees with the owner's value, CHF. The option's own selected wins
// in the server HTML, once the page hydrates and after the owner changes its
// value. A client entry of the fixture, not an example to copy.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { Field, FieldDescription, FieldLabel } from '#remixcn/ui/field.tsx'
import { NativeSelect, NativeSelectOption } from '#remixcn/ui/native-select.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const panelStyles = css({ display: 'grid', gap: space(4), justifyItems: 'start', maxWidth: '20rem' })

export const PinnedCurrency = clientEntry(import.meta.url, function PinnedCurrency(handle: Handle) {
  let currency = 'CHF'

  return () => (
    <div data-pinned="currency" mix={panelStyles}>
      <Field>
        <FieldLabel for="pinned-currency">Currency</FieldLabel>
        <NativeSelect
          id="pinned-currency"
          name="currency"
          value={currency}
          aria-describedby="pinned-currency-hint"
          mix={on('change', (event) => {
            currency = (event.target as HTMLSelectElement).value
            void handle.update()
          })}
        >
          <NativeSelectOption value="CHF">CHF</NativeSelectOption>
          <NativeSelectOption value="EUR" selected>
            EUR
          </NativeSelectOption>
          <NativeSelectOption value="USD">USD</NativeSelectOption>
        </NativeSelect>
        <FieldDescription id="pinned-currency-hint" data-value="currency">
          The owner's value is {currency}.
        </FieldDescription>
      </Field>
      <button
        type="button"
        mix={[
          button({ variant: 'outline' }),
          on('click', () => {
            currency = 'USD'
            void handle.update()
          }),
        ]}
      >
        Set the owner's value to USD
      </button>
    </div>
  )
})
