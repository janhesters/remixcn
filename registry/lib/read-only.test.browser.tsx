import * as assert from 'remix/assert'
import { on } from 'remix/component'
import { describe, it } from 'remix/test'

import { readOnlyCheck } from '#remixcn/lib/read-only.tsx'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'

function parse(html: string) {
  return new DOMParser().parseFromString(html, 'text/html').querySelector('input')!
}

describe('readOnlyCheck() on a plain checkbox', () => {
  it('renders a read-only box disabled on the server, and leaves the others as they are', async () => {
    let locked = parse(await serverHtml(<input type="checkbox" checked mix={readOnlyCheck(true)} />))
    assert.equal(locked.disabled, true)
    assert.equal(locked.getAttribute('aria-readonly'), 'true')
    assert.equal(locked.hasAttribute('data-readonly'), true)

    let open = parse(await serverHtml(<input type="checkbox" mix={readOnlyCheck(false)} />))
    assert.deepEqual(
      [open.disabled, open.hasAttribute('aria-readonly'), open.hasAttribute('data-readonly')],
      [false, false, false],
    )

    let disabled = parse(await serverHtml(<input type="checkbox" disabled mix={readOnlyCheck(true)} />))
    assert.deepEqual([disabled.disabled, disabled.hasAttribute('aria-readonly')], [true, false], 'disabled wins')
  })

  it("enables the server's box once it runs, and keeps its state against a press and its label", async (t) => {
    let changes = 0
    let mount = await mountMixins<HTMLInputElement>(
      t,
      <input type="checkbox" id="paid" checked mix={[readOnlyCheck(true), on('change', () => void changes++)]} />,
      { server: true },
    )
    let label = document.createElement('label')
    label.htmlFor = 'paid'
    label.textContent = 'Paid'
    mount.container.append(label)

    assert.equal(mount.element.disabled, false)
    assert.equal(mount.element.getAttribute('aria-readonly'), 'true')

    await mount.act(() => mount.element.click())
    await mount.act(() => label.click())
    mount.element.focus()
    assert.equal(document.activeElement, mount.element, 'it takes focus')

    assert.equal(mount.element.checked, true)
    assert.equal(changes, 0)
  })

  it('lets the box change once readOnly turns off, and holds it again once it turns back on', async (t) => {
    let mount = await mountMixins<HTMLInputElement>(t, <input type="checkbox" mix={readOnlyCheck(true)} />)
    let element = mount.element

    await mount.update({ element: <input type="checkbox" mix={readOnlyCheck(false)} /> })
    assert.equal(mount.element, element)
    assert.deepEqual([element.hasAttribute('aria-readonly'), element.hasAttribute('data-readonly')], [false, false])
    await mount.act(() => element.click())
    assert.equal(element.checked, true)

    await mount.update({ element: <input type="checkbox" mix={readOnlyCheck(true)} /> })
    await mount.act(() => element.click())
    assert.equal(element.checked, true)
    assert.equal(element.disabled, false)
  })

  it("lets a disabled box stay the browser's own disabled box", async (t) => {
    let mount = await mountMixins<HTMLInputElement>(t, <input type="checkbox" disabled mix={readOnlyCheck(true)} />)
    assert.equal(mount.element.disabled, true)
    assert.equal(mount.element.hasAttribute('aria-readonly'), false)
  })
})
