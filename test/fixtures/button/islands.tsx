// A client entry of the Button fixture page: a focusable disabled submit
// button whose caller mixins log every press, beside a button that unlocks it,
// so the browser tests press both with a real pointer and keyboard (#1055).
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { input } from '#remixcn/ui/input.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const formStyles = css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'start', gap: space(3) })
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const logStyles = css({
  margin: 0,
  minHeight: 'var(--text-sm--line-height)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  overflowWrap: 'anywhere',
})

export const PressGuard = clientEntry(import.meta.url, function PressGuard(handle: Handle<{ action: string }>) {
  let locked = true
  let presses: string[] = []
  let log = (entry: string) => {
    presses.push(entry)
    void handle.update()
  }
  let logPresses = (name: string) => [
    on<HTMLButtonElement, 'pointerdown'>('pointerdown', () => log(`${name} pointerdown`)),
    on<HTMLButtonElement, 'mousedown'>('mousedown', () => log(`${name} mousedown`)),
    on<HTMLButtonElement, 'click'>('click', () => log(`${name} click`)),
    on<HTMLButtonElement, 'keydown'>('keydown', (event) => log(`${name} ${event.key}`)),
  ]

  return () => (
    <form action={handle.props.action} method="post" mix={formStyles}>
      <input name="reference" aria-label="Reference" defaultValue="INV-1024" mix={input()} />
      <div mix={rowStyles}>
        <button
          type="submit"
          name="intent"
          value="send"
          disabled={locked}
          mix={[button({ focusableWhenDisabled: true }), logPresses('Send')]}
        >
          Send
        </button>
        <button
          mix={[
            button({ variant: 'outline' }),
            logPresses(locked ? 'Unlock' : 'Lock'),
            on<HTMLButtonElement, 'click'>('click', () => {
              locked = !locked
              void handle.update()
            }),
          ]}
        >
          {locked ? 'Unlock' : 'Lock'}
        </button>
      </div>
      <p data-presses mix={logStyles}>
        {presses.join(', ')}
      </p>
    </form>
  )
})
