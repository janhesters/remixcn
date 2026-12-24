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

  it('lets a link to a heading of the page through, and stops every other link', async (t) => {
    let { $, cleanup } = render(
      <div>
        <h3 id="example-link">Link</h3>
        <p id="steps">Steps</p>
        <GuardedPreview>
          <a href="#example-link">
            <span>View the steps</span>
          </a>
          <a href="#">Placeholder</a>
          <a href="#nowhere">Missing</a>
          <a href="#steps">Not a heading</a>
          <a href="#%E0%A4%A">Broken</a>
          <a href="/invoices#example-link">Another page</a>
          <a href="https://example.com/#example-link">Another site</a>
        </GuardedPreview>
      </div>,
    )
    t.after(cleanup)
    await until(
      () => $('[data-docs-preview]')!.hasAttribute('data-pending'),
      (pending) => !pending,
    )

    // Notes what the guard left to the browser, then keeps the test's own page in place.
    let left: string[] = []
    let record = (event: Event) => {
      let link = (event.target as Element).closest('a')
      if (!link) return
      if (!event.defaultPrevented) left.push(link.getAttribute('href')!)
      event.preventDefault()
    }
    document.addEventListener('click', record)
    t.after(() => document.removeEventListener('click', record))

    let status = $('[data-docs-example-status]')!
    for (let href of [
      '#',
      '#nowhere',
      '#steps',
      '#%E0%A4%A',
      '/invoices#example-link',
      'https://example.com/#example-link',
    ]) {
      $(`a[href="${href}"]`)!.click()
      await statusText(status, `It goes to ${href}.`)
      assert.equal(status.textContent, `The example's link stayed on this page. It goes to ${href}.`)
    }
    assert.deepEqual(left, [])

    $('a[href="#example-link"] span')!.click()
    assert.deepEqual(left, ['#example-link'])
    let text = await until(
      () => status.textContent,
      (value) => value === '',
    )
    assert.equal(text, '', 'the note about the last stopped link goes')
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
