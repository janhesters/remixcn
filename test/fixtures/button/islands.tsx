// A client entry of the Button fixture page: a focusable disabled submit
// button whose caller mixins log every press, beside a button that unlocks it,
// so the browser tests press both with a real pointer and keyboard (#1055).
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Button } from '#remixcn/ui/button.tsx'
import { Input } from '#remixcn/ui/input.tsx'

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
      <Input name="reference" aria-label="Reference" defaultValue="INV-1024" />
      <div mix={rowStyles}>
        <Button
          type="submit"
          name="intent"
          value="send"
          disabled={locked}
          focusableWhenDisabled
          mix={logPresses('Send')}
        >
          Send
        </Button>
        <Button
          variant="outline"
          mix={[
            logPresses(locked ? 'Unlock' : 'Lock'),
            on<HTMLButtonElement, 'click'>('click', () => {
              locked = !locked
              void handle.update()
            }),
          ]}
        >
          {locked ? 'Unlock' : 'Lock'}
        </Button>
      </div>
      <p data-presses mix={logStyles}>
        {presses.join(', ')}
      </p>
    </form>
  )
})
