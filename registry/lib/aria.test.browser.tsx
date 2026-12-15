import * as assert from 'remix/assert'
import { on } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { disabledControl, disabledUntilRunning } from './aria.ts'

/** Records each submission of the form, with its submitter's value, and keeps the page in place. */
function recordSubmissions(form: HTMLFormElement) {
  let submissions: string[] = []
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    submissions.push((event.submitter as HTMLButtonElement | null)?.value ?? '')
  })
  return submissions
}

/** Whether each click that reached the document was canceled on the way. Stops the navigation itself. */
function watchClicks(t: { after(callback: () => void): void }) {
  let seen: boolean[] = []
  let record = (event: Event) => {
    seen.push(event.defaultPrevented)
    event.preventDefault()
  }
  document.addEventListener('click', record)
  t.after(() => document.removeEventListener('click', record))
  return seen
}

describe('disabledControl() on a plain element', () => {
  it('writes native disabled on the server, also for a control that keeps focus once it runs', async () => {
    let plain = await serverHtml(
      <button disabled mix={disabledControl()}>
        Archive
      </button>,
    )
    let focusable = await serverHtml(
      <button type="submit" disabled mix={disabledControl({ focusableWhenDisabled: true })}>
        Saving
      </button>,
    )
    let marked = await serverHtml(
      <button type="submit" aria-disabled="true" mix={disabledControl()}>
        Pay
      </button>,
    )

    for (let html of [plain, focusable]) {
      assert.ok(attributes(html, 'button').has('disabled'), html)
      assert.equal(attributes(html, 'button').has('aria-disabled'), false, html)
    }
    assert.ok(attributes(marked, 'button').has('disabled'), marked)
    assert.equal(attributes(marked, 'button').get('aria-disabled'), 'true')
  })

  it('swaps disabled for aria-disabled once a server-rendered control hydrates', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="submit" disabled mix={disabledControl({ focusableWhenDisabled: true })}>
        Saving
      </button>,
      { server: true },
    )
    await mount.act(() => {})

    assert.equal(mount.element.disabled, false)
    assert.equal(mount.element.getAttribute('aria-disabled'), 'true')
    mount.element.focus()
    assert.equal(document.activeElement, mount.element)
  })

  it('ends enabled when its owner enables it on the same first task that lets it keep focus', async (t) => {
    // An owner that waits for the browser before it enables its control, as a message's actions do.
    function Owner(handle: Handle) {
      let ready = false
      handle.queueTask(() => {
        ready = true
        void handle.update()
      })
      return () => (
        <button disabled={!ready} mix={disabledControl({ focusableWhenDisabled: true })}>
          Rate
        </button>
      )
    }
    let result = render(<Owner />)
    t.after(result.cleanup)
    await result.act(() => new Promise((done) => requestAnimationFrame(() => done(undefined))))

    let rate = result.container.querySelector('button')!
    assert.equal(rate.disabled, false)
    assert.equal(rate.getAttribute('aria-disabled'), null)
    let clicks = 0
    rate.addEventListener('click', () => clicks++)
    rate.click()
    assert.equal(clicks, 1)
  })

  it("cancels presses and clicks before the caller's handlers, capturing ones too, so it never submits while aria-disabled", async (t) => {
    let events: string[] = []
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button
        type="submit"
        value="save"
        disabled
        mix={[
          disabledControl({ focusableWhenDisabled: true }),
          on('pointerdown', () => void events.push('pointerdown')),
          on('mousedown', () => void events.push('mousedown')),
          on('click', () => void events.push('click')),
          on('pointerdown', () => void events.push('capture pointerdown'), true),
          on('mousedown', () => void events.push('capture mousedown'), true),
          on('click', () => void events.push('capture click'), true),
        ]}
      >
        Save
      </button>,
      { within: (element) => <form>{element}</form> },
    )
    let submissions = recordSubmissions(mount.element.form!)
    await mount.act(() => {})

    let target = mount.element
    let pointer = new PointerEvent('pointerdown', { bubbles: true, cancelable: true })
    let mouse = new MouseEvent('mousedown', { bubbles: true, cancelable: true })
    target.dispatchEvent(pointer)
    target.dispatchEvent(mouse)
    await mount.act(() => target.click())

    assert.equal(target.getAttribute('aria-disabled'), 'true')
    assert.ok(pointer.defaultPrevented && mouse.defaultPrevented, 'the press keeps focus where it is')
    assert.deepEqual(events, [])
    assert.deepEqual(submissions, [])
  })

  it('lets clicks through again once the caller enables it, and keeps a hover or key listener working while disabled', async (t) => {
    let events: string[] = []
    let save = (disabled: boolean) => (
      <button
        disabled={disabled}
        mix={[
          disabledControl({ focusableWhenDisabled: true }),
          on('click', () => void events.push('click')),
          on('keydown', (event) => void events.push(event.key)),
        ]}
      >
        Save
      </button>
    )
    let mount = await mountMixins<HTMLButtonElement>(t, save(true))
    await mount.act(() => {})

    mount.element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    await mount.act(() => mount.element.click())
    await mount.update({ element: save(false) })
    await mount.act(() => mount.element.click())

    assert.equal(mount.element.hasAttribute('aria-disabled'), false)
    assert.deepEqual(events, ['ArrowDown', 'click'])
  })

  it('goes back to native disabled when the caller drops focusableWhenDisabled', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button disabled mix={disabledControl({ focusableWhenDisabled: true })}>
        Save
      </button>,
    )
    await mount.act(() => {})
    assert.equal(mount.element.disabled, false)

    await mount.update({
      element: (
        <button disabled mix={disabledControl()}>
          Save
        </button>
      ),
    })

    assert.equal(mount.element.disabled, true)
    assert.equal(mount.element.hasAttribute('aria-disabled'), false)
  })

  it('stops guarding once the mixin is removed from the element', async (t) => {
    let clicks = 0
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button aria-disabled="true" mix={[disabledControl(), on('click', () => void clicks++)]}>
        Pay
      </button>,
    )
    await mount.act(() => {})
    await mount.act(() => mount.element.click())
    assert.equal(clicks, 0)

    await mount.update({
      element: (
        <button aria-disabled="true" mix={on('click', () => void clicks++)}>
          Pay
        </button>
      ),
    })
    await mount.act(() => mount.element.click())

    assert.equal(clicks, 1)
  })

  it('leaves an ordinary link to the browser, and cancels a link you mark aria-disabled', async (t) => {
    let seen = watchClicks(t)
    let link = (disabled: boolean) => (
      <a href="#invoices" aria-disabled={disabled ? 'true' : undefined} mix={disabledControl()}>
        Invoices
      </a>
    )
    let mount = await mountMixins<HTMLAnchorElement>(t, link(false))

    mount.element.click()
    await mount.update({ element: link(true) })
    // dispatchEvent() returns false once a listener canceled the click, which then never navigates.
    let followed = mount.element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))

    assert.deepEqual(seen, [false], 'the ordinary link kept its click')
    assert.equal(followed, false, 'the aria-disabled link canceled its click')
    assert.equal(mount.element.hasAttribute('disabled'), false)
    assert.equal(mount.element.getAttribute('href'), '#invoices')
  })
})

describe('disabledUntilRunning() on a plain element', () => {
  it("hydrates the server's disabled control in place, turns it on, and then follows its own disabled", async (t) => {
    let control = (disabled?: boolean) => (
      <button disabled={disabled} mix={disabledUntilRunning()}>
        Restore
      </button>
    )
    let mount = await mountMixins<HTMLButtonElement>(t, control(), { server: true })
    assert.ok(attributes(await serverHtml(control()), 'button').has('disabled'))
    await mount.act(() => new Promise((resolve) => setTimeout(resolve)))

    assert.equal(mount.container.querySelectorAll('button').length, 1)
    assert.equal(mount.element.disabled, false)
    await mount.update({ element: control(true) })
    assert.equal(mount.element.disabled, true)
    await mount.update({ element: control() })
    assert.equal(mount.element.disabled, false)
  })

  it('stays disabled when its owner disables it in the same moment it starts to run', async (t) => {
    let { container, act } = render(<Waiting />)
    t.after(() => container.remove())
    await act(() => new Promise((resolve) => setTimeout(resolve)))

    assert.equal(container.querySelector('button')!.disabled, true)
  })
})

/** Disables its button in its own first task. */
function Waiting(handle: Handle) {
  let waiting = false
  handle.queueTask(() => {
    waiting = true
    void handle.update()
  })

  return () => (
    <button disabled={waiting} mix={disabledUntilRunning()}>
      Restore
    </button>
  )
}
