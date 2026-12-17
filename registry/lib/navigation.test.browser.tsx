import * as assert from 'remix/assert'
import { createRoot, Frame } from 'remix/component'
import type { FrameHandle, FrameReloadStartEvent, Handle } from 'remix/component'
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

  it('marks an initiating link via event.element, leaves sibling links idle, and clears on settle or removal', async (t) => {
    let setMarked!: (marked: boolean) => Promise<void>
    function Nav(handle: Handle) {
      let marked = true
      setMarked = async (next) => {
        marked = next
        await handle.update()
      }
      return () => (
        <nav>
          <a href="/docs/button/" data-testid="first" mix={marked ? pending() : undefined}>
            Button
          </a>
          <a href="/docs/dialog/" data-testid="second" mix={pending()}>
            Dialog
          </a>
        </nav>
      )
    }

    let { $ } = mount(t, <Nav />)
    let first = $('[data-testid="first"]')!
    let second = $('[data-testid="second"]')!
    expectMarks(first, idle)
    expectMarks(second, idle)

    // Completion clears marks; sibling link stays idle.
    let okNav = startNavigation(first)
    await rendered()
    expectMarks(first, running)
    expectMarks(second, idle, 'sibling link stays idle')
    await okNav.succeed()
    expectMarks(first, idle)

    // Failure clears marks.
    let failNav = startNavigation(first)
    await rendered()
    expectMarks(first, running)
    await failNav.fail()
    expectMarks(first, idle)

    // Cancellation clears marks.
    let cancelNav = startNavigation(first)
    await rendered()
    expectMarks(first, running)
    await cancelNav.cancel()
    expectMarks(first, idle)

    // Superseded event cannot clear a newer navigation on the same link.
    let older = startNavigation(first)
    let newer = startNavigation(first)
    await rendered()
    await older.cancel()
    expectMarks(first, running, 'superseded link navigation leaves newer one pending')
    await newer.succeed()
    expectMarks(first, idle)

    // Removing the mixin clears pending marks and ignores late settlement.
    let removed = startNavigation(first)
    await rendered()
    expectMarks(first, running)
    await setMarked(false)
    expectMarks(first, idle)
    await removed.succeed()
    expectMarks(first, idle)
  })

  it('keeps pending states independent when both a form and a link inside it use pending()', async (t) => {
    let { $ } = mount(
      t,
      <form action="/invoices" method="post" data-testid="form" mix={pending()}>
        <button type="submit" data-testid="save">
          Save
        </button>
        <a href="/invoices/INV-1001" data-testid="link" mix={pending()}>
          View invoice
        </a>
      </form>,
    )
    let form = $('[data-testid="form"]')!
    let save = $('[data-testid="save"]')!
    let link = $('[data-testid="link"]')!

    let linkNav = startNavigation(link)
    await rendered()
    expectMarks(link, running, 'link marks itself')
    expectMarks(form, idle, 'form ignores link navigation')

    let formNav = startNavigation(save)
    await rendered()
    expectMarks(link, running)
    expectMarks(form, running)

    await linkNav.succeed()
    expectMarks(link, idle, 'link clears independently')
    expectMarks(form, running, 'form stays pending while its submission runs')

    await formNav.succeed()
    expectMarks(form, idle)
  })
})

describe('Frame reloadStart lifecycle', () => {
  it('tracks reload completion, superseded cancellation, failure, and disposed frame reload', async (t) => {
    type Deferred = {
      resolve: (html: string) => void
      reject: (error: unknown) => void
      signal?: AbortSignal
    }
    let queue: Deferred[] = []
    let resolveFrame = (_src: string, _target?: string, signal?: AbortSignal) =>
      new Promise<string>((resolve, reject) => {
        let entry: Deferred = { resolve, reject, signal }
        signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')), { once: true })
        queue.push(entry)
      })

    let statusLog: string[] = []
    let capturedFrame: FrameHandle | undefined

    function PanelShell(handle: Handle) {
      let reloading = false
      let current: FrameReloadStartEvent | null = null
      let frame = handle.frames.get('panel')

      handle.queueTask(() => {
        frame = handle.frames.get('panel')
        capturedFrame = frame
        if (!frame) return
        let onReloadStart = (event: FrameReloadStartEvent) => {
          current = event
          reloading = true
          statusLog.push('start')
          void handle.update()
          event.finished.then(
            (signal) => {
              statusLog.push(signal.aborted ? 'aborted' : 'done')
              if (current !== event) return
              reloading = false
              void handle.update()
            },
            () => {
              statusLog.push('failed')
              if (current !== event) return
              reloading = false
              void handle.update()
            },
          )
        }
        frame.addEventListener('reloadStart', onReloadStart)
        handle.signal.addEventListener('abort', () => frame?.removeEventListener('reloadStart', onReloadStart), {
          once: true,
        })
      })

      return () => (
        <section
          data-testid="panel-shell"
          data-reloading={reloading ? '' : undefined}
          aria-busy={reloading || undefined}
        >
          <Frame name="panel" src="/panel" fallback={<p>Loading panel</p>} />
        </section>
      )
    }

    let container = document.createElement('div')
    document.body.append(container)
    let root = createRoot(container, {
      frameInit: {
        resolveFrame: (src, options) => resolveFrame(src, options?.target, options?.signal),
      },
    })
    t.after(() => {
      root.dispose()
      container.remove()
    })

    root.render(<PanelShell />)
    root.flush()
    await rendered()
    // Initial frame load
    assert.equal(queue.length, 1)
    queue.shift()!.resolve('<p data-testid="panel-body">Initial</p>')
    await new Promise((done) => setTimeout(done, 20))

    assert.ok(capturedFrame, 'named frame handle is available')
    let shell = container.querySelector('[data-testid="panel-shell"]')!
    assert.equal(shell.getAttribute('data-reloading'), null)

    // 1. Successful reload
    let reload1 = capturedFrame.reload()
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), '')
    assert.equal(shell.getAttribute('aria-busy'), 'true')
    queue.shift()!.resolve('<p data-testid="panel-body">Updated 1</p>')
    await reload1
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), null)

    // 2. Superseded reload: first aborts while second stays active until it completes.
    let reload2a = capturedFrame.reload()
    await rendered()
    let reload2b = capturedFrame.reload()
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), '')
    let firstPending = queue.shift()!
    let secondPending = queue.shift()!
    assert.equal(firstPending.signal?.aborted, true, 'superseded reload signal is aborted')
    await reload2a.catch(() => {})
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), '', 'newer reload keeps reloading state active')
    secondPending.resolve('<p data-testid="panel-body">Updated 2</p>')
    await reload2b
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), null)

    // 3. Failed reload clears reloading state cleanly.
    let reload3 = capturedFrame.reload()
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), '')
    queue.shift()!.reject(new TypeError('network failure'))
    await assert.rejects(() => reload3)
    await rendered()
    assert.equal(shell.getAttribute('data-reloading'), null)
    assert.ok(statusLog.includes('failed'))

    // 4. Reloading a disposed frame returns an already-aborted AbortSignal instead of throwing.
    root.dispose()
    let disposedSignal = await capturedFrame!.reload()
    assert.equal(disposedSignal.aborted, true, 'disposed frame reload resolves to an aborted signal')
  })
})
