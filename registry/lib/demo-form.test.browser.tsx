import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { disabledUntilRunning } from './aria.ts'
import { demoForm } from './demo-form.ts'

/** Lets the mount's queued tasks and their updates run. */
const settle = () => new Promise((resolve) => setTimeout(resolve))

/**
 * Records whether each submit reached the window canceled, and cancels it
 * there, so a native submit leaves the test's page in place.
 */
function recordSubmits(t: TestContext) {
  let canceled: boolean[] = []
  let record = (event: Event) => {
    canceled.push(event.defaultPrevented)
    event.preventDefault()
  }
  window.addEventListener('submit', record)
  t.after(() => window.removeEventListener('submit', record))
  return canceled
}

/** What a demo received, one line per field, such as "email: ada@example.com". */
const entries = (data: FormData) => [...data].map(([name, value]) => `${name}: ${String(value)}`)

/**
 * A form as a Login block writes it: a required email, a submit button that
 * waits for the script while the form has no route, and a named one.
 */
function form(onDemo: (data: FormData) => void, { action, mixin = true }: { action?: string; mixin?: boolean } = {}) {
  return (
    <form method="post" action={action} mix={mixin ? demoForm({ action, onDemo }) : undefined}>
      <input aria-label="Email" name="email" type="email" required />
      <button type="submit" mix={!action && disabledUntilRunning()}>
        Login
      </button>
      <button type="submit" name="intent" value="link">
        Email me a link
      </button>
    </form>
  )
}

describe('demoForm() on a plain form', () => {
  it('renders the native form on the server, its submit button disabled until the script runs while it has no route', async (t) => {
    let html = await serverHtml(form(() => {}))
    assert.equal(attributes(html, 'form').get('method'), 'post')
    assert.equal(attributes(html, 'form').has('action'), false)
    assert.ok(attributes(html, 'button').has('disabled'))

    let routed = await serverHtml(form(() => {}, { action: '/login' }))
    assert.equal(attributes(routed, 'form').get('action'), '/login')
    assert.equal(attributes(routed, 'button').has('disabled'), false)

    let mount = await mountMixins<HTMLFormElement>(
      t,
      form(() => {}),
      { server: true },
    )
    await mount.act(settle)
    assert.equal(mount.container.querySelectorAll('form').length, 1)
    assert.equal(mount.element.querySelector('button')!.disabled, false)
  })

  it('hands a validated submit to onDemo with its named submitter and cancels it, and leaves an invalid one to the browser', async (t) => {
    let canceled = recordSubmits(t)
    let sent: string[][] = []
    let mount = await mountMixins<HTMLFormElement>(
      t,
      form((data) => sent.push(entries(data))),
    )
    await mount.act(settle)
    let [login, link] = mount.element.querySelectorAll('button')

    login!.click()
    assert.deepEqual(sent, [], 'the browser refused the empty email before any submit')
    assert.deepEqual(canceled, [])

    mount.element.querySelector('input')!.value = 'ada@example.com'
    login!.click()
    link!.click()
    assert.deepEqual(sent, [['email: ada@example.com'], ['email: ada@example.com', 'intent: link']])
    assert.deepEqual(canceled, [true, true])
  })

  it("leaves every submit to the browser once it has the app's route, and again once it's taken off", async (t) => {
    let canceled = recordSubmits(t)
    let sent: string[][] = []
    let onDemo = (data: FormData) => sent.push(entries(data))
    let mount = await mountMixins<HTMLFormElement>(t, form(onDemo, { action: '/login' }))
    await mount.act(settle)
    mount.element.querySelector('input')!.value = 'ada@example.com'

    mount.element.querySelector('button')!.click()
    assert.deepEqual(canceled, [false])

    await mount.update({ element: form(onDemo) })
    await mount.act(settle)
    mount.element.querySelector('button')!.click()
    assert.deepEqual(canceled, [false, true])

    await mount.update({ element: form(onDemo, { mixin: false }) })
    await mount.act(settle)
    mount.element.querySelector('button')!.click()
    assert.deepEqual(canceled, [false, true, false])
    assert.deepEqual(sent, [['email: ada@example.com']])
  })
})
