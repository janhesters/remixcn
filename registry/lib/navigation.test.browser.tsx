import * as assert from 'remix/assert'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { pending } from '#remixcn/lib/navigation.ts'

/**
 * Starts a navigation on a link, a submit button or a form, as Remix dispatches
 * it: its `element` is the link or the submission's form, and a submit button
 * is its `submitter`. The test decides how its `finished` promise ends.
 */
function startNavigation(target: Element) {
  let resolve!: (signal: AbortSignal) => void
  let reject!: (error: unknown) => void
  let finished = new Promise<AbortSignal>((done, fail) => {
    resolve = done
    reject = fail
  })
  let submitter = target instanceof HTMLButtonElement || target instanceof HTMLInputElement ? target : undefined
  let element = submitter ? submitter.form : target
  target.dispatchEvent(
    Object.assign(new Event('rmx:navigation', { bubbles: true, composed: true }), { finished, element, submitter }),
  )

  return {
    succeed: () => settle(() => resolve(new AbortController().signal)),
    cancel: () => {
      let replaced = new AbortController()
      replaced.abort()
      return settle(() => resolve(replaced.signal))
    },
    fail: () => settle(() => reject(new TypeError('Failed to fetch'))),
  }
}

/** Ends the navigation, then lets the mixin's handler and render run. */
async function settle(end: () => void) {
  end()
  await new Promise((done) => setTimeout(done, 0))
}

/** Lets a dispatched navigation's render reach the DOM. */
function rendered() {
  return new Promise((done) => setTimeout(done, 0))
}

function marks(element: Element) {
  return { pending: element.getAttribute('data-pending'), busy: element.getAttribute('aria-busy') }
}

function expectMarks(element: Element, expected: ReturnType<typeof marks>, message = 'marks') {
  let actual = marks(element)
  assert.deepEqual(actual, expected, `${message}: ${JSON.stringify(actual)} on ${element.outerHTML}`)
}

const idle = { pending: null, busy: null }
const running = { pending: '', busy: 'true' }

function mount(t: TestContext, node: Parameters<typeof render>[0]) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function Invoice() {
  return () => (
    <form action="/invoices" method="post" data-testid="form">
      <input name="customer" defaultValue="Globex AG" />
      <button type="submit" name="intent" value="save" data-testid="save" mix={pending()}>
        Save
      </button>
      <button type="submit" name="intent" value="send" data-testid="send" mix={pending()}>
        Send
      </button>
    </form>
  )
}

describe('pending', () => {
  it('marks a submit button from its navigation until the navigation renders', async (t) => {
    let { $ } = mount(t, <Invoice />)
    let save = $('[data-testid="save"]')!
    expectMarks(save, idle)

    let navigation = startNavigation(save)
    await rendered()
    expectMarks(save, running)

    await navigation.succeed()
    expectMarks(save, idle)
  })

  it('ends the marks when the navigation fails or another navigation replaces it', async (t) => {
    let { $ } = mount(t, <Invoice />)
    let save = $('[data-testid="save"]')!

    let failed = startNavigation(save)
    await rendered()
    expectMarks(save, running)
    await failed.fail()
    expectMarks(save, idle)

    let replaced = startNavigation(save)
    await rendered()
    expectMarks(save, running)
    await replaced.cancel()
    expectMarks(save, idle)
  })

  it('keeps the marks for a repeated navigation until the newest one settles', async (t) => {
    let { $ } = mount(t, <Invoice />)
    let save = $('[data-testid="save"]')!

    let first = startNavigation(save)
    let second = startNavigation(save)
    await rendered()
    await first.cancel()
    expectMarks(save, running, 'the replaced navigation leaves the newer one pending')

    await second.succeed()
    expectMarks(save, idle)

    let third = startNavigation(save)
    let fourth = startNavigation(save)
    await rendered()
    await fourth.fail()
    expectMarks(save, idle, 'the newest navigation ends the marks, also when it settles first')
    await third.succeed()
    expectMarks(save, idle, 'an older navigation settling later brings no marks back')
  })

  it('marks only its own element: a button its own submissions, a form every submission of its own', async (t) => {
    function Marked() {
      return () => (
        <form action="/invoices" method="post" data-testid="form" mix={pending()}>
          <button type="submit" data-testid="save">
            Save
          </button>
        </form>
      )
    }
    let { $ } = mount(
      t,
      <div>
        <Invoice />
        <Marked />
      </div>,
    )
    let [plainForm, markedForm] = [...document.querySelectorAll('[data-testid="form"]')]
    let [save, send, markedSave] = [...document.querySelectorAll('[data-testid="save"], [data-testid="send"]')]
    assert.equal($('[data-testid="send"]'), send)

    let saving = startNavigation(save)
    await rendered()
    expectMarks(save, running)
    expectMarks(send, idle, 'another button of the same form stays idle')
    expectMarks(plainForm, idle, 'the form the navigation bubbles through stays idle')
    expectMarks(markedForm, idle, 'another form stays idle')

    let submitting = startNavigation(markedSave)
    await rendered()
    expectMarks(markedForm, running, 'its button’s navigation bubbles to the form')
    expectMarks(markedSave, idle, 'the button without the mixin stays idle')

    let requested = startNavigation(markedForm)
    await submitting.succeed()
    expectMarks(markedForm, running, 'a form’s newer submission without a submitter stays pending')
    await requested.succeed()
    expectMarks(markedForm, idle)
    await saving.succeed()
  })

  it('ignores a link’s navigation inside a marked form, also while a submission of the form is pending', async (t) => {
    let { $ } = mount(
      t,
      <form action="/reminders" method="post" data-testid="form" mix={pending()}>
        <button type="submit" data-testid="send">
          Send reminder
        </button>
        <a href="/invoices/INV-1001" data-testid="link">
          View invoice
        </a>
      </form>,
    )
    let form = $('[data-testid="form"]')!
    let send = $('[data-testid="send"]')!
    let link = $('[data-testid="link"]')!

    let viewing = startNavigation(link)
    await rendered()
    expectMarks(form, idle, 'a link’s navigation marks no idle form')
    await viewing.succeed()
    expectMarks(form, idle)

    let sending = startNavigation(send)
    await rendered()
    expectMarks(form, running)
    let passing = startNavigation(link)
    await rendered()
    expectMarks(form, running, 'a link’s navigation leaves the pending submission marked')
    await sending.succeed()
    expectMarks(form, idle, 'the submission still ends the marks after a link’s navigation reached the form')
    await passing.succeed()

    let replaced = startNavigation(send)
    await rendered()
    let replacing = startNavigation(link)
    await replaced.cancel()
    expectMarks(form, idle, 'a link’s navigation that replaces the submission ends the marks')
    await replacing.succeed()
    expectMarks(form, idle, 'and brings none of its own')
  })

  it('keeps the element’s own aria-busy and data-pending while no navigation runs', async (t) => {
    let { $ } = mount(
      t,
      <button type="submit" aria-busy="false" data-pending="queued" data-testid="save" mix={pending()}>
        Save
      </button>,
    )
    let save = $('[data-testid="save"]')!
    expectMarks(save, { pending: 'queued', busy: 'false' })

    let navigation = startNavigation(save)
    await rendered()
    expectMarks(save, running)
    await navigation.succeed()
    expectMarks(save, { pending: 'queued', busy: 'false' })
  })

  it('drops the marks when the mixin leaves a pending element, and brings none back when it settles', async (t) => {
    let control: { set: (marked: boolean) => Promise<void> } = { set: async () => {} }
    function Toggled(handle: Handle) {
      let marked = true
      control.set = async (next) => {
        marked = next
        await handle.update()
      }
      return () => (
        <button type="submit" data-testid="save" mix={marked ? pending() : undefined}>
          Save
        </button>
      )
    }
    let { $ } = mount(t, <Toggled />)
    let save = $('[data-testid="save"]')!

    let navigation = startNavigation(save)
    await rendered()
    expectMarks(save, running)

    await control.set(false)
    expectMarks(save, idle)
    await navigation.succeed()
    expectMarks(save, idle)

    let unmarked = startNavigation(save)
    await rendered()
    expectMarks(save, idle, 'a navigation after the mixin left marks nothing')
    await unmarked.succeed()
  })

  it('ends quietly when its element leaves the page before the navigation settles', async (t) => {
    let errors: unknown[] = []
    let onError = (event: ErrorEvent) => errors.push(event.error)
    let onRejection = (event: PromiseRejectionEvent) => errors.push(event.reason)
    window.addEventListener('error', onError)
    window.addEventListener('unhandledrejection', onRejection)
    t.after(() => {
      window.removeEventListener('error', onError)
      window.removeEventListener('unhandledrejection', onRejection)
    })

    let { $, cleanup } = render(<Invoice />)
    let save = $('[data-testid="save"]')!
    let send = $('[data-testid="send"]')!
    let saving = startNavigation(save)
    let sending = startNavigation(send)
    await rendered()
    cleanup()

    await saving.succeed()
    await sending.fail()
    assert.deepEqual(errors, [])
  })

  it('leaves the browser’s submission and a disabled button’s native behavior alone', async (t) => {
    let submissions: Array<{ submitter: string; prevented: boolean }> = []
    let { $ } = mount(
      t,
      <form action="/invoices" method="post" data-testid="form" mix={pending()}>
        <button type="submit" data-testid="save" mix={pending()}>
          Save
        </button>
        <button type="submit" disabled data-testid="send" mix={pending()}>
          Send
        </button>
      </form>,
    )
    let form = $('[data-testid="form"]') as HTMLFormElement
    form.addEventListener('submit', (event) => {
      submissions.push({
        submitter: (event.submitter as HTMLElement | null)?.dataset.testid ?? '',
        prevented: event.defaultPrevented,
      })
      event.preventDefault()
    })

    $('[data-testid="send"]')!.click()
    assert.deepEqual(submissions, [], 'a disabled submit button sends nothing')
    assert.equal(($('[data-testid="send"]') as HTMLButtonElement).disabled, true)

    $('[data-testid="save"]')!.click()
    assert.deepEqual(submissions, [{ submitter: 'save', prevented: false }], 'the submission goes ahead')
    await rendered()
    expectMarks(form, idle, 'a submission marks nothing until Remix starts its navigation')
  })
})
