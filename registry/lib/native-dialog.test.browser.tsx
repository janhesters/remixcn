import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { isSwitchingModality, nativeDialog } from './native-dialog.ts'
import type { NativeDialogOptions } from './native-dialog.ts'

function outsideButton(t: TestContext) {
  let outside = document.createElement('button')
  outside.textContent = 'Outside'
  document.body.append(outside)
  t.after(() => outside.remove())
  return outside
}

function recorder() {
  let closes: string[] = []
  let settled: boolean[] = []
  let options = (open: boolean | null, modal = true): NativeDialogOptions => ({
    open,
    modal,
    onNativeClose: (event) => void closes.push(event.type),
    onSettled: (open) => void settled.push(open),
  })
  return { closes, settled, options }
}

const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

describe('nativeDialog on a plain dialog', () => {
  it("adds nothing to the server's HTML", async () => {
    let { options } = recorder()
    assert.equal(
      await serverHtml(
        <dialog id="invoice" mix={nativeDialog(options(true))}>
          Invoice
        </dialog>,
      ),
      await serverHtml(<dialog id="invoice">Invoice</dialog>),
    )
  })

  it('opens it modal or not as asked, closes it, and settles each change once', async (t) => {
    let { settled, closes, options } = recorder()
    let dialog = (open: boolean, modal = true) => (
      <dialog mix={nativeDialog(options(open, modal))}>
        <button>Inside</button>
      </dialog>
    )
    let mounted = await mountMixins<HTMLDialogElement>(t, dialog(true))
    await frames()
    assert.ok(mounted.element.matches(':modal'))

    await mounted.update({ element: dialog(true, false) })
    assert.ok(mounted.element.open)
    assert.equal(mounted.element.matches(':modal'), false)

    await mounted.update({ element: dialog(false, false) })
    await frames()
    assert.equal(mounted.element.open, false)
    assert.deepEqual(settled, [true, false])
    assert.deepEqual(closes, [], 'its own close is no native close')
  })

  it('keeps focus on the same element while it switches between modal and not', async (t) => {
    let { options } = recorder()
    let switches: boolean[] = []
    let dialog = (modal: boolean) => (
      <dialog mix={nativeDialog(options(true, modal))}>
        <input aria-label="Amount" />
      </dialog>
    )
    let mounted = await mountMixins<HTMLDialogElement>(t, dialog(true))
    let field = mounted.element.querySelector('input')!
    field.focus()
    mounted.element.addEventListener('focusout', () => switches.push(isSwitchingModality(mounted.element)))

    await mounted.update({ element: dialog(false) })
    assert.equal(document.activeElement, field)
    assert.equal(mounted.element.matches(':modal'), false)
    assert.ok(switches.every(Boolean), 'focus left only while it switched')
    assert.equal(isSwitchingModality(mounted.element), false)
  })

  it('leaves a dialog the browser opened as it is until its owner decides', async (t) => {
    let { options } = recorder()
    let mounted = await mountMixins<HTMLDialogElement>(t, <dialog open mix={nativeDialog(options(null))} />)
    assert.ok(mounted.element.open)
    assert.equal(mounted.element.matches(':modal'), false)

    await mounted.update({ element: <dialog open mix={nativeDialog(options(true))} /> })
    assert.ok(mounted.element.matches(':modal'), 'the owner made it modal')
  })

  it('reports a close the browser made on its own, such as a form with method="dialog"', async (t) => {
    let { closes, options } = recorder()
    let mounted = await mountMixins<HTMLDialogElement>(
      t,
      <dialog mix={nativeDialog(options(true))}>
        <form method="dialog">
          <button>Done</button>
        </form>
      </dialog>,
    )
    mounted.element.querySelector('button')!.click()
    await new Promise((resolve) => mounted.element.addEventListener('close', resolve, { once: true }))
    assert.deepEqual(closes, ['close'])
  })

  it('settles a close the browser made once its owner accepts it, and settles the next opening', async (t) => {
    let { settled, options } = recorder()
    let dialog = (open: boolean) => (
      <dialog mix={nativeDialog(options(open))}>
        <form method="dialog">
          <button>Done</button>
        </form>
      </dialog>
    )
    let mounted = await mountMixins<HTMLDialogElement>(t, dialog(true))
    await frames()
    assert.deepEqual(settled, [true])

    mounted.element.querySelector('button')!.click()
    await new Promise((resolve) => mounted.element.addEventListener('close', resolve, { once: true }))
    await mounted.update({ element: dialog(false) })
    await frames()
    assert.equal(mounted.element.open, false)
    assert.deepEqual(settled, [true, false])

    await mounted.update({ element: dialog(false) })
    await frames()
    assert.deepEqual(settled, [true, false], 'a render that keeps it closed settles nothing more')

    await mounted.update({ element: dialog(true) })
    await frames()
    assert.ok(mounted.element.matches(':modal'))
    assert.deepEqual(settled, [true, false, true])
  })

  it('opens it again when its owner declines a close the browser made, and settles nothing', async (t) => {
    let { settled, closes, options } = recorder()
    let dialog = () => (
      <dialog mix={nativeDialog(options(true))}>
        <form method="dialog">
          <button>Done</button>
        </form>
      </dialog>
    )
    let mounted = await mountMixins<HTMLDialogElement>(t, dialog())
    await frames()

    mounted.element.querySelector('button')!.click()
    await new Promise((resolve) => mounted.element.addEventListener('close', resolve, { once: true }))
    await mounted.update({ element: dialog() })
    await frames()
    assert.ok(mounted.element.matches(':modal'), 'the owner kept it open')
    assert.deepEqual(closes, ['close'])
    assert.deepEqual(settled, [true])
  })

  it('lets go of the page when it is removed from a modal dialog that stays mounted', async (t) => {
    let { options } = recorder()
    let outside = outsideButton(t)
    let mounted = await mountMixins<HTMLDialogElement>(
      t,
      <dialog mix={nativeDialog(options(true))}>
        <button>Inside</button>
      </dialog>,
    )
    let host = mounted.element
    assert.ok(host.matches(':modal'))
    outside.focus()
    assert.notEqual(document.activeElement, outside, 'the modal dialog keeps the page inert')

    await mounted.update({
      element: (
        <dialog>
          <button>Inside</button>
        </dialog>
      ),
    })
    assert.equal(mounted.element, host, 'the same dialog stays mounted')
    assert.ok(host.isConnected)
    assert.equal(host.open, false)
    outside.focus()
    assert.equal(document.activeElement, outside)
  })
})
