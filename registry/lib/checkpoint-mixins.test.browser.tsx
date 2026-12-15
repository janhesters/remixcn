import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { marker } from '../ui/marker.tsx'
import { checkpoint, onCheckpointRestore } from './checkpoint-mixins.tsx'
import type { CheckpointRestoreEvent } from './checkpoint-mixins.tsx'

type Listener = (event: CheckpointRestoreEvent) => void

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

const restoreButton = (id: string, disabled = false) => (
  <button key="restore" disabled={disabled} mix={[button({ variant: 'outline', size: 'xs' }), checkpoint.restore(id)]}>
    Restore
  </button>
)

/** A checkpoint's element, with Restore while something follows its turn. */
const point = (followed: boolean) => (
  <div mix={checkpoint.root()}>
    <span mix={checkpoint.content()}>
      Button renamed
      {followed ? restoreButton('m2') : null}
      <span mix={checkpoint.status('Restored to Button renamed')} />
    </span>
  </div>
)

const inContext = (element: RemixNode) => <checkpoint.Context>{element}</checkpoint.Context>

/** Mounts a checkpoint in a thread whose owner drops the later messages at once, or does as `listener` says. */
async function mountPoint(t: TestContext, listener?: Listener) {
  let hear: Listener = listener ?? (() => void mount.update({ element: point(false) }))
  let mount = await mountMixins(t, point(true), {
    server: true,
    within: (element) => <div mix={onCheckpointRestore((event) => hear(event))}>{inContext(element)}</div>,
  })
  await mount.act(settle)
  return {
    mount,
    restore: () => mount.element.querySelector('button'),
    status: () => mount.element.querySelector('[role="status"]')!.textContent,
    press: async () => {
      await mount.act(() => mount.element.querySelector('button')!.click())
      await mount.act(settle)
    },
  }
}

describe('checkpoint.restore() on a plain button', () => {
  it("hydrates the server's disabled button in place and announces each press with its message's id", async (t) => {
    let heard: string[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, restoreButton('m2'), {
      server: true,
      within: (element) => (
        <div mix={[marker(), onCheckpointRestore((event) => void heard.push(event.messageId))]}>{element}</div>
      ),
    })
    await mount.act(settle)

    assert.equal(mount.container.querySelectorAll('button').length, 1)
    assert.equal(mount.element.disabled, false)
    await mount.act(() => mount.element.click())
    await mount.update({ element: restoreButton('m4') })
    await mount.act(() => mount.element.click())
    assert.deepEqual(heard, ['m2', 'm4'])
  })

  it('follows your own disabled, and announces nothing for a click you canceled', async (t) => {
    let heard = 0
    let within = (element: RemixNode) => <div mix={onCheckpointRestore(() => void heard++)}>{element}</div>
    let mount = await mountMixins<HTMLButtonElement>(t, restoreButton('m2', true), { within })
    await mount.act(settle)
    assert.equal(mount.element.disabled, true)
    await mount.update({ element: restoreButton('m2') })
    assert.equal(mount.element.disabled, false)

    let canceled = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[on('click', (event) => event.preventDefault()), checkpoint.restore('m2')]} />,
      { within },
    )
    await canceled.act(settle)
    await canceled.act(() => canceled.element.click())
    assert.equal(heard, 0)
  })
})

describe('checkpoint.root() and checkpoint.status() on plain elements', () => {
  it('take the focus Restore had when it leaves, say it restored, and clear once something follows', async (t) => {
    let { mount, restore, status, press } = await mountPoint(t)
    assert.equal(status(), '')

    restore()!.focus()
    await press()
    assert.equal(restore(), null)
    assert.equal(document.activeElement, mount.element)
    assert.equal(status(), 'Restored to Button renamed')

    await mount.update({ element: point(true) })
    await mount.act(settle)
    assert.equal(restore()!.disabled, false)
    assert.equal(status(), '')
  })

  it('take the focus also when the messages go later, such as after a server answered', async (t) => {
    let { mount, restore, status, press } = await mountPoint(t, () => {})

    restore()!.focus()
    await press()
    assert.equal(status(), '')
    await mount.update({ element: point(false) })
    await mount.act(settle)
    assert.equal(document.activeElement, mount.element)
    assert.equal(status(), 'Restored to Button renamed')
  })

  it('leave focus that is somewhere else alone', async (t) => {
    let { mount, status, press } = await mountPoint(t)
    let outside = document.createElement('button')
    mount.container.append(outside)
    t.after(() => outside.remove())
    outside.focus()

    await press()
    assert.equal(document.activeElement, outside)
    assert.equal(status(), 'Restored to Button renamed')
  })

  it('stay silent after a canceled restore, also when Restore leaves later', async (t) => {
    let { mount, restore, status, press } = await mountPoint(t, (event) => event.preventDefault())

    restore()!.focus()
    await press()
    assert.equal(document.activeElement, restore())
    await mount.update({ element: point(false) })
    await mount.act(settle)
    assert.equal(status(), '')
    assert.notEqual(document.activeElement, mount.element)
  })

  it('leave with the whole checkpoint without an error', async (t) => {
    let { mount, press } = await mountPoint(t, () => {})

    await press()
    await mount.unmount()
    await mount.act(settle)
    assert.equal(mount.container.querySelector('[data-slot="checkpoint"]'), null)
  })
})
