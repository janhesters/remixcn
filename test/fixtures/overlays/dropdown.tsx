// A popover whose form has a native dropdown on the browser's default choice:
// no option carries a selected attribute, so the browser starts on the first
// enabled one, after a disabled prompt and a disabled group. A client entry of
// the fixture, not an example to copy.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { nativeSelect } from '#remixcn/ui/native-select.tsx'
import { popover } from '#remixcn/ui/popover.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const fieldStyles = css({ display: 'grid', gap: space(2) })
const actionsStyles = css({ display: 'flex', justifyContent: 'flex-end' })

export const CurrencyPopover = clientEntry(
  import.meta.url,
  function CurrencyPopover(handle: Handle<{ label: string }>) {
    return () => {
      let currency = `${handle.id}-currency`

      return (
        <popover.Context>
          <button mix={[button({ variant: 'outline' }), popover.trigger()]}>{handle.props.label}</button>
          <popover.Portal>
            <div mix={popover.content({ align: 'start' })}>
              <div mix={popover.header()}>
                <h2 mix={popover.title()}>Invoice currency</h2>
                <p mix={popover.description()}>What Acme Labs pays its next invoice in.</p>
              </div>
              <div mix={fieldStyles}>
                <label for={currency} mix={label()}>
                  Currency
                </label>
                <select id={currency} name="currency" mix={nativeSelect()}>
                  <option value="" disabled>
                    Choose a currency
                  </option>
                  <optgroup label="Retired" disabled>
                    <option value="dem">Deutsche Mark</option>
                  </optgroup>
                  <optgroup label="Current">
                    <option value="eur">Euro</option>
                    <option value="usd">US Dollar</option>
                    <option value="chf">Swiss Franc</option>
                  </optgroup>
                </select>
              </div>
              <div mix={actionsStyles}>
                <button mix={[button({ size: 'sm' }), popover.close()]}>Done</button>
              </div>
            </div>
          </popover.Portal>
        </popover.Context>
      )
    }
  },
)
