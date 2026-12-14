import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { serverHtml } from '../../test/mixin-mount.tsx'
import { InputGroupButtons, InputGroupDropdown, InputGroupTextAddons } from './input-group-example.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return container
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

/** The popups the example's triggers open: once it runs, they render in the body (#824, #826), where each trigger names its own. */
function popups(container: HTMLElement) {
  return [...container.querySelectorAll('[aria-controls]')]
    .map((trigger) => document.getElementById(trigger.getAttribute('aria-controls') ?? ''))
    .filter((popup): popup is HTMLElement => popup instanceof HTMLElement && popup.matches('[popover]'))
}

function shownPopups(container: HTMLElement) {
  return popups(container).filter((popup) => popup.checkVisibility())
}

describe('Input Group examples', () => {
  it("hide the Text example's currency, which the amount's name already says, from screen readers in the server's HTML", async (t) => {
    let container = document.createElement('div')
    container.innerHTML = await serverHtml(<InputGroupTextAddons />)
    document.body.append(container)
    t.after(() => container.remove())
    let amount = container.querySelector<HTMLInputElement>('input[name="amount"]')!
    let addons = [...amount.closest('[data-slot="input-group"]')!.querySelectorAll('[data-slot="input-group-addon"]')]

    assert.equal(amount.getAttribute('aria-label'), 'Amount in USD')
    assert.deepEqual(
      addons.map((addon) => [addon.textContent, addon.getAttribute('aria-hidden')]),
      [
        ['$', 'true'],
        ['USD', 'true'],
      ],
    )
  })

  // Regression: the Button example's notice showed over the page before its trigger opened it; https://github.com/janhesters/remixcn/issues/253
  it('keep the Button example notice closed until its trigger opens it', async (t) => {
    let container = mount(t, <InputGroupButtons />)
    await nextFrame()
    let trigger = container.querySelector<HTMLButtonElement>('button[aria-label="Connection"]')!
    // The notice renders in the body once the example runs (#824), where its trigger names it.
    let notice = document.getElementById(trigger.getAttribute('aria-controls') ?? '')

    assert.ok(notice instanceof HTMLElement && notice.matches('[popover]'), 'no notice')
    assert.equal(notice.checkVisibility(), false)

    trigger.click()
    await nextFrame()

    assert.equal(notice.checkVisibility(), true, 'the notice opens')
    assert.match(notice.textContent ?? '', /Your connection is not secure\./)
  })

  it('keep the Dropdown example menus closed until a trigger opens one', async (t) => {
    let container = mount(t, <InputGroupDropdown />)
    await nextFrame()

    assert.equal(popups(container).length, 2)
    assert.deepEqual(shownPopups(container), [])

    container.querySelector<HTMLButtonElement>('button[aria-label="More"]')!.click()
    await nextFrame()

    let shown = shownPopups(container)
    assert.equal(shown.length, 1)
    assert.match(shown[0].textContent ?? '', /Copy path/)
  })
})
