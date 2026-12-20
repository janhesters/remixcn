import { on } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { GuardedPreview } from './example-guard.tsx'

async function until<T>(read: () => T, done: (value: T) => boolean): Promise<T> {
  let value = read()
  for (let attempt = 0; attempt < 50 && !done(value); attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 20))
    value = read()
  }
  return value
}

const statusText = (status: Element, includes: string) =>
  until(
    () => status.textContent ?? '',
    (text) => text.includes(includes),
  )

describe('GuardedPreview in the browser', () => {
  it('lets go of its inert example only once it has rendered with its listeners', async (t) => {
    let { $, cleanup } = render(
      <GuardedPreview>
        <a href="/invoices">Invoices</a>
      </GuardedPreview>,
    )
    t.after(cleanup)

    let preview = $('[data-docs-preview]')!
    let canvas = $('[data-docs-canvas]')!
    let released = await until(
      () => !preview.hasAttribute('data-pending') && !canvas.hasAttribute('inert'),
      (done) => done,
    )
    assert.ok(released, preview.outerHTML)

    let followed: boolean[] = []
    let record = (event: Event) => followed.push(!event.defaultPrevented)
    document.addEventListener('click', record)
    t.after(() => document.removeEventListener('click', record))
    $('a')!.click()

    assert.deepEqual(followed, [false], 'the link click reaches the page canceled')
    let text = await statusText($('[data-docs-example-status]')!, 'goes to')
    assert.equal(text, "The example's link stayed on this page. It goes to /invoices.")
  })

  it('says what a form would send, with its submitter, without showing a password', async (t) => {
    let { $, cleanup } = render(
      <GuardedPreview>
        <form action="/login">
          <input name="email" defaultValue="m@example.com" />
          <input name="password" type="password" defaultValue="correct horse battery" />
          <button type="submit" name="intent" value="login">
            Login
          </button>
        </form>
      </GuardedPreview>,
    )
    t.after(cleanup)

    let form = $('form') as HTMLFormElement
    form.requestSubmit($('button'))
    let text = await statusText($('[data-docs-example-status]')!, 'would send')

    assert.ok(text.includes('email=m@example.com'), text)
    assert.ok(text.includes('intent=login'), text)
    assert.ok(text.includes('password=(hidden)'), text)
    assert.ok(!text.includes('correct horse battery'), text)
  })

  it('leaves a submit the example took to the example', async (t) => {
    let taken = 0
    let { $, cleanup } = render(
      <GuardedPreview>
        <form
          action="/messages"
          mix={on<HTMLFormElement, 'submit'>('submit', (event) => {
            event.preventDefault()
            taken++
          })}
        >
          <button type="submit">Send</button>
        </form>
      </GuardedPreview>,
    )
    t.after(cleanup)

    let form = $('form') as HTMLFormElement
    form.requestSubmit()
    await new Promise((resolve) => setTimeout(resolve, 100))

    assert.equal(taken, 1)
    assert.equal($('[data-docs-example-status]')!.textContent, '')
  })

  it('keeps a Ctrl or ⌘ press from the page, and lets other keys bubble on', async (t) => {
    let { $, cleanup } = render(
      <GuardedPreview>
        <input aria-label="Name" />
      </GuardedPreview>,
    )
    t.after(cleanup)

    let reached: string[] = []
    let record = (event: KeyboardEvent) => reached.push(event.key)
    document.addEventListener('keydown', record)
    t.after(() => document.removeEventListener('keydown', record))

    let input = $('input')!
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }))
    input.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true }))

    assert.deepEqual(reached, ['/'])
  })
})
