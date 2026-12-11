import * as assert from 'remix/assert'
import { createMixin } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { Controllable, Registry } from '#remixcn/lib/state.ts'

const OpenChangeEvent = defineChangeEvent('remixcn-test:open-change', (open: boolean) => ({ open }))

function Disclosure(
  handle: Handle<
    { open?: boolean; defaultOpen?: boolean; children?: RemixNode },
    { state: Controllable<boolean>; registry: Registry<{ role: string }> }
  >,
) {
  let state = controllable({
    value: () => handle.props.open,
    defaultValue: handle.props.defaultOpen ?? false,
    change: (open) => new OpenChangeEvent(open),
    update: () => void handle.update(),
  })
  handle.context.set({ state, registry: createRegistry({ signal: handle.signal }) })
  return () => handle.props.children
}

const trigger = createMixin<HTMLElement>((handle) => () => {
  let { state, registry } = handle.context.get(Disclosure)
  return (
    <handle.element
      aria-expanded={state.value ? 'true' : 'false'}
      mix={[registerPart(registry, { role: 'trigger' }), OpenChangeEvent.on(() => {})]}
    />
  )
})

describe('state on the server', () => {
  it('renders the controlled or default value, and nothing for registration or events', async () => {
    let page = (props: { open?: boolean; defaultOpen?: boolean }) =>
      renderToString(
        <Disclosure {...props}>
          <button type="button" mix={trigger()}>
            Details
          </button>
        </Disclosure>,
      )

    assert.equal(await page({}), '<button type="button" aria-expanded="false">Details</button>')
    assert.equal(await page({ defaultOpen: true }), '<button type="button" aria-expanded="true">Details</button>')
    assert.equal(
      await page({ open: false, defaultOpen: true }),
      '<button type="button" aria-expanded="false">Details</button>',
    )
  })

  it('announces a proposed value on any EventTarget, without a DOM', () => {
    let seen: boolean[] = []
    let target = new EventTarget()
    target.addEventListener(OpenChangeEvent.type, (event) => {
      seen.push((event as InstanceType<typeof OpenChangeEvent>).open)
      event.preventDefault()
    })
    let state = controllable({
      value: () => undefined,
      defaultValue: false,
      change: (open: boolean) => new OpenChangeEvent(open),
      update() {
        throw new Error('A canceled change renders nothing')
      },
    })

    assert.equal(state.set(true, target), false)
    assert.deepEqual(seen, [true])
    assert.equal(state.value, false)
  })
})
