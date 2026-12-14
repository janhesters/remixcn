// The fixture's own theme pickers: one open from the start for the theme
// panels and screenshots, and others for two instances, a form, the window's
// edges and right-to-left text. Each counts the choices it was told about, so
// the tests can check that a choice is reported once. An account menu adds a
// group its label names, an action and a real link. They are client entries
// of the fixture, not examples to copy.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuSelect, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'

const stack = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: '0.5rem' })
const status = css({ margin: 0, color: 'var(--muted-foreground)', fontSize: 'var(--text-sm)' })

export interface ThemeMenuProps {
  /** The trigger's text. */
  name: string
  /** The three choices' labels, in the order light, dark, system. */
  labels?: [string, string, string]
  defaultValue?: string
  defaultOpen?: boolean
  modal?: boolean
  align?: 'start' | 'center' | 'end'
}

const values = ['light', 'dark', 'system'] as const

export const ThemeMenu = clientEntry(import.meta.url, function ThemeMenu(handle: Handle<ThemeMenuProps>) {
  let value = handle.props.defaultValue ?? 'system'
  let reports = 0

  return () => {
    let { name, labels = ['Light', 'Dark', 'System'], defaultOpen, modal, align } = handle.props

    return (
      <div mix={stack}>
        <menu.Context defaultOpen={defaultOpen} modal={modal}>
          <button mix={[button({ variant: 'outline' }), menu.trigger()]}>{name}</button>
          <div mix={menu.content({ align: align })}>
            <menu.RadioContext value={value}>
              <div
                aria-label={name}
                mix={[
                  menu.radioGroup(),
                  onMenuValueChange((event) => {
                    value = event.value
                    reports += 1
                    void handle.update()
                  }),
                ]}
              >
                {values.map((option, index) => (
                  <button key={option} mix={menu.radioItem({ value: option })}>
                    {labels[index]}
                  </button>
                ))}
              </div>
            </menu.RadioContext>
          </div>
        </menu.Context>
        <p mix={status} data-status={value} data-reports={String(reports)}>
          {name}: {labels[values.indexOf(value as (typeof values)[number])]}
        </p>
      </div>
    )
  }
})

/** An account menu: a group its label names once the menu runs, an action that reports itself, a real link and a separator. */
export const AccountMenu = clientEntry(import.meta.url, function AccountMenu(handle: Handle) {
  let chosen = ''
  let choose = (name: string) =>
    onMenuSelect(() => {
      chosen = name
      void handle.update()
    })
  return () => (
    <div mix={stack}>
      <menu.Context>
        <button mix={[button({ variant: 'outline' }), menu.trigger()]}>Account</button>
        <div mix={menu.content()}>
          <div mix={menu.group()}>
            <div mix={menu.label()}>My account</div>
            <button mix={[menu.item(), choose('Profile')]}>Profile</button>
            <a href="/echo?from=account" mix={menu.item()}>
              Billing
            </a>
          </div>
          <hr mix={menu.separator()} />
          <button mix={[menu.item({ variant: 'destructive' }), choose('Sign out')]}>Sign out</button>
        </div>
      </menu.Context>
      <p mix={status} data-status={chosen}>
        {chosen ? `Last chosen: ${chosen}` : 'Nothing chosen yet'}
      </p>
    </div>
  )
})
