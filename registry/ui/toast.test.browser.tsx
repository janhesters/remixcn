import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { CircleCheckIcon, XIcon } from '../lib/icons.tsx'
import { button as buttonMixin } from './button.tsx'
import { createToastManager, toast } from './toast.tsx'
import type {
  ToastCloseEvent,
  ToastManager,
  ToastManagerOptions,
  ToastObject,
  ToastRemoveEvent,
  ToastViewportOptions,
} from './toast.tsx'

/**
 * Fake timers with a clock that moves with them, so paused timers know how
 * much time is left. It also fakes whether the window has focus, which the
 * runner's own frame may not have.
 */
function useClock(t: TestContext, { windowFocused = true } = {}) {
  let timers = t.useFakeTimers()
  let now = 0
  t.mock.method(performance, 'now', () => now)
  t.mock.method(document, 'hasFocus', () => windowFocused)
  return {
    advance(ms: number) {
      now += ms
      timers.advance(ms)
    },
  }
}

/** The toasts of a manager, each in the anatomy a caller writes: an article with its parts. */
function Items(handle: Handle<{ manager: ToastManager<any>; render?: (item: ToastObject<any>) => RemixNode }>) {
  let subscribed: { manager: ToastManager<any>; controller: AbortController } | null = null
  handle.signal.addEventListener('abort', () => subscribed?.controller.abort())

  return () => {
    let { manager, render = defaultItem } = handle.props
    if (subscribed?.manager !== manager) {
      subscribed?.controller.abort()
      subscribed = { manager, controller: new AbortController() }
      manager.addEventListener('change', () => void handle.update(), { signal: subscribed.controller.signal })
    }
    return manager.items.map(render)
  }
}

function defaultItem(item: ToastObject<any>) {
  let { children: actionLabel, mix: actionMix, ...actionProps } = item.actionProps ?? {}
  return (
    <article key={item.id} mix={toast.item(item)}>
      <div mix={toast.content()}>
        {item.type === 'success' ? (
          <span mix={toast.icon({ type: item.type })}>
            <CircleCheckIcon />
          </span>
        ) : null}
        <div>
          {item.title != null ? <h2 mix={toast.title()}>{item.title}</h2> : null}
          {item.description != null ? <p mix={toast.description()}>{item.description}</p> : null}
        </div>
        {actionLabel != null ? (
          <button {...actionProps} type="button" mix={[toast.action(), actionMix]}>
            {actionLabel}
          </button>
        ) : null}
        <button aria-label="Close toast" mix={toast.close()}>
          <XIcon />
        </button>
      </div>
    </article>
  )
}

interface MountOptions extends Partial<ToastViewportOptions>, ToastManagerOptions {
  /** What the page holds before the region, such as the button focus comes from. */
  before?: RemixNode
  render?: (item: ToastObject<any>) => RemixNode
}

/** Mounts your region, a section with toast.viewport(), and the toasts of its manager inside it. */
async function mount(t: TestContext, { before, render, timeout, limit, manager, ...viewport }: MountOptions = {}) {
  let toasts = manager ?? createToastManager({ timeout, limit })
  let mounted = await mountMixins(
    t,
    <section mix={toast.viewport({ manager: toasts, ...viewport })}>
      <Items manager={toasts} render={render} />
    </section>,
    {
      within: (element) => (
        <div>
          {before}
          {element}
        </div>
      ),
    },
  )
  return { ...mounted, manager: toasts }
}

type Mounted = Awaited<ReturnType<typeof mount>>

/** Lets the exit of a closing toast finish: without the theme there's no transition, so it ends after a few turns. */
async function settle({ act }: Pick<Mounted, 'act'>) {
  await act(async () => {
    for (let turn = 0; turn < 5; turn++) await Promise.resolve()
  })
}

const toasts = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('[data-slot="toast"]')]
const titles = (container: HTMLElement) => toasts(container).map((item) => item.querySelector('h2')?.textContent)
const open = (manager: ToastManager<any>) =>
  manager.items.filter((item) => item.transitionStatus !== 'ending').map((item) => item.title)
const status = (container: HTMLElement) => container.querySelector<HTMLElement>('[role="status"]')!
const alert = (container: HTMLElement) => container.querySelector<HTMLElement>('[role="alert"]')!

function button(scope: ParentNode, name: string) {
  let found = [...scope.querySelectorAll('button')].find(
    (element) => (element.getAttribute('aria-label') ?? element.textContent?.trim()) === name,
  )
  assert.ok(found instanceof HTMLButtonElement, `no button named ${name}`)
  return found
}

function pointer(element: Element, type: string, init: PointerEventInit = {}) {
  element.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      pointerId: 1,
      isPrimary: true,
      pointerType: 'mouse',
      ...init,
    }),
  )
}

const keydown = (init: KeyboardEventInit) => new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
const pressF6 = () => {
  let event = keydown({ key: 'F6', code: 'F6' })
  document.dispatchEvent(event)
  return event
}

describe('createToastManager with a viewport', () => {
  it('shows the newest toast first, each with its own stable id', async (t) => {
    let { manager } = await mount(t)
    let first = manager.add({ title: 'Invoice sent' })
    let second = manager.add({ title: 'Reminder scheduled' })
    let third = manager.add({ id: 'export', title: 'Export ready' })

    assert.deepEqual(open(manager), ['Export ready', 'Reminder scheduled', 'Invoice sent'])
    assert.notEqual(first, second)
    assert.equal(third, 'export')
    assert.deepEqual(
      manager.items.map((item) => item.id),
      [third, second, first],
    )
  })

  it('updates a toast in place when it is added again with its id, and restarts its timer', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    manager.add({ id: 'copy', title: 'Copied' })
    manager.add({ title: 'Invoice sent' })
    let before = manager.items.find((item) => item.id === 'copy')!

    clock.advance(800)
    manager.add({ id: 'copy', title: 'Copied again' })
    let after = manager.items.find((item) => item.id === 'copy')!

    assert.deepEqual(open(manager), ['Invoice sent', 'Copied again'])
    assert.equal(after.updateKey, before.updateKey + 1)
    assert.notEqual(after.announcement, before.announcement)

    clock.advance(800)
    assert.deepEqual(open(manager), ['Copied again'])
    clock.advance(200)
    assert.deepEqual(open(manager), [])
  })

  it('closes each toast after its timeout, the manager default otherwise', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t)
    manager.add({ title: 'Default' })
    manager.add({ title: 'Short', timeout: 1000 })

    clock.advance(999)
    assert.deepEqual(open(manager), ['Short', 'Default'])
    clock.advance(1)
    assert.deepEqual(open(manager), ['Default'])
    clock.advance(4000)
    assert.deepEqual(open(manager), [])
  })

  it('keeps persistent and loading toasts until they are closed or updated', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    manager.add({ title: 'No timeout', timeout: 0 })
    manager.add({ title: 'Forever', timeout: Infinity })
    let loading = manager.add({ title: 'Uploading', type: 'loading' })

    clock.advance(60_000)
    assert.deepEqual(open(manager), ['Uploading', 'Forever', 'No timeout'])

    manager.update(loading, { title: 'Uploaded', type: 'success' })
    clock.advance(1000)
    assert.deepEqual(open(manager), ['Forever', 'No timeout'])
  })

  it('pauses the timers for every reason at once, and resumes with the time that was left', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    manager.add({ title: 'Invoice sent' })

    clock.advance(600)
    manager.pause('hover')
    manager.pause('hidden')
    clock.advance(5000)
    manager.resume('hover')
    clock.advance(5000)
    assert.deepEqual(open(manager), ['Invoice sent'], 'the hidden page still holds it')

    manager.resume('hidden')
    clock.advance(399)
    assert.deepEqual(open(manager), ['Invoice sent'])
    clock.advance(1)
    assert.deepEqual(open(manager), [])
  })

  it('starts the timer of a toast added while paused only when the pause ends', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    manager.pause('focus')
    manager.add({ title: 'Invoice sent' })

    clock.advance(10_000)
    manager.resume('focus')
    clock.advance(999)
    assert.deepEqual(open(manager), ['Invoice sent'])
    clock.advance(1)
    assert.deepEqual(open(manager), [])
  })

  it('limits the visible toasts to the newest ones, and shows older ones again when newer ones close', async (t) => {
    let { manager } = await mount(t, { limit: 2 })
    let oldest = manager.add({ title: 'One' })
    manager.add({ title: 'Two' })
    let newest = manager.add({ title: 'Three' })

    let limited = () => manager.items.filter((item) => item.limited).map((item) => item.title)
    assert.deepEqual(limited(), ['One'])

    manager.close(newest)
    manager.remove(newest)
    assert.deepEqual(limited(), [])

    manager.configure({ limit: 1 })
    assert.deepEqual(limited(), ['One'])
    assert.equal(manager.items.find((item) => item.id === oldest)?.limited, true)
  })

  it('applies an update to an open toast, and passes an updater the current toast', async (t) => {
    let { manager } = await mount(t)
    let id = manager.add({ title: 'Uploading', description: '1 of 3', data: { done: 1 } })

    manager.update(id, (item: ToastObject<any>) => ({ description: `${item.data.done + 1} of 3`, data: { done: 2 } }))

    let [item] = manager.items
    assert.equal(item.title, 'Uploading')
    assert.equal(item.description, '2 of 3')
    assert.deepEqual(item.data, { done: 2 })
    assert.equal(item.updateKey, 1)
  })

  it('announces a toast again only when its text or priority changes', async (t) => {
    let { manager } = await mount(t)
    let id = manager.add({ title: 'Uploading', description: '1 of 3' })
    let announcement = () => manager.items[0].announcement
    let first = announcement()

    manager.update(id, { data: { progress: 0.5 }, timeout: 8000 })
    manager.update(id, { description: '1 of 3' })
    assert.equal(announcement(), first)

    manager.update(id, { description: '2 of 3' })
    assert.notEqual(announcement(), first)
    let second = announcement()

    manager.update(id, { priority: 'high' })
    assert.notEqual(announcement(), second)
  })

  it('restarts the timer when an update changes the timeout', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    let id = manager.add({ title: 'Invoice sent' })

    clock.advance(900)
    manager.update(id, { timeout: 2000 })
    clock.advance(1999)
    assert.deepEqual(open(manager), ['Invoice sent'])
    clock.advance(1)
    assert.deepEqual(open(manager), [])

    let pinned = manager.add({ title: 'Pinned' })
    manager.update(pinned, { timeout: 0 })
    clock.advance(60_000)
    assert.deepEqual(open(manager), ['Pinned'])
  })

  it('dispatches close once with the reason, and remove once the toast left', async (t) => {
    let clock = useClock(t)
    let { manager, act } = await mount(t, { timeout: 1000 })
    let calls: string[] = []
    manager.addEventListener('close', (event: ToastCloseEvent) =>
      calls.push(`${event.toast.title} closed: ${event.reason}`),
    )
    manager.addEventListener('remove', (event: ToastRemoveEvent) => calls.push(`${event.toast.title} removed`))
    let invoice = ''
    await act(() => {
      invoice = manager.add({ title: 'Invoice' })
      manager.add({ title: 'Reminder', timeout: 0 })
      manager.add({ title: 'Export', timeout: 0 })
    })

    await act(() => manager.close(invoice))
    await act(() => manager.close(invoice))
    await settle({ act })
    await act(() => clock.advance(2000))
    await act(() => manager.close())
    await act(() => manager.close())
    await settle({ act })

    assert.deepEqual(calls, [
      'Invoice closed: dismiss',
      'Invoice removed',
      'Export closed: dismiss',
      'Reminder closed: dismiss',
      'Export removed',
      'Reminder removed',
    ])
    assert.deepEqual(manager.items, [])
  })

  it('reports timeout as the reason when the timer closes it', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    let reasons: string[] = []
    manager.addEventListener('close', (event) => reasons.push(event.reason))
    manager.add({ title: 'Saved' })

    clock.advance(1000)

    assert.deepEqual(reasons, ['timeout'])
  })

  it('keeps a closing toast on the page until its exit ends, and ignores updates to it', async (t) => {
    let { manager, act, container } = await mount(t, {
      before: <style>{'[data-slot="toast"] { --duration-normal: 1s }'}</style>,
    })
    let removed = 0
    manager.addEventListener('remove', () => removed++)
    let id = ''
    await act(() => void (id = manager.add({ title: 'Invoice sent' })))

    await act(() => manager.close(id))
    let updater = 0
    manager.update(id, () => {
      updater++
      return { title: 'Changed' }
    })
    manager.update(id, { title: 'Changed' })
    await settle({ act })

    assert.equal(manager.items[0].transitionStatus, 'ending')
    assert.equal(manager.items[0].title, 'Invoice sent')
    assert.ok(toasts(container)[0].hasAttribute('data-ending-style'))
    assert.equal(updater, 0)
    assert.equal(removed, 0)
  })

  it('keeps a toast that a close listener shows again with the same id', async (t) => {
    let { manager } = await mount(t)
    manager.addEventListener('close', () => void manager.add({ id: 'retry', title: 'Retrying' }), { once: true })
    manager.add({ id: 'retry', title: 'Failed' })

    manager.close('retry')

    assert.deepEqual(open(manager), ['Retrying'])
  })

  it('reports an error in a listener and keeps working', async (t) => {
    // The browser reports an error thrown in an event listener on the window.
    let reported: unknown[] = []
    let report = (event: ErrorEvent) => {
      event.preventDefault()
      reported.push(event.error)
    }
    window.addEventListener('error', report)
    t.after(() => window.removeEventListener('error', report))
    let { manager } = await mount(t)
    manager.addEventListener('close', () => {
      throw new Error('close listener failed')
    })
    let failing = manager.add({ title: 'Failing' })
    manager.add({ title: 'Other' })

    manager.close(failing)

    assert.equal((reported[0] as Error).message, 'close listener failed')
    assert.deepEqual(open(manager), ['Other'])
  })

  it('shows a loading toast for a promise, then its success with a timer', async (t) => {
    let clock = useClock(t)
    let { manager } = await mount(t, { timeout: 1000 })
    let resolve!: (value: { name: string }) => void
    let result = manager.promise(new Promise<{ name: string }>((done) => (resolve = done)), {
      loading: 'Sending invoice…',
      success: (value) => ({ title: `${value.name} sent` }),
      error: 'Could not send the invoice.',
    })

    assert.deepEqual(
      manager.items.map((item) => [item.type, item.description]),
      [['loading', 'Sending invoice…']],
    )
    clock.advance(10_000)
    assert.equal(open(manager).length, 1)

    resolve({ name: 'INV-0042' })
    assert.deepEqual(await result, { name: 'INV-0042' })
    assert.deepEqual(
      manager.items.map((item) => [item.type, item.title]),
      [['success', 'INV-0042 sent']],
    )
    clock.advance(1000)
    assert.deepEqual(open(manager), [])
  })

  it('shows the error of a rejected promise and rejects the same way', async (t) => {
    let { manager } = await mount(t)
    let failure = new Error('Network down')

    let result = manager.promise(Promise.reject(failure), {
      loading: { title: 'Sending…' },
      success: 'Sent.',
      error: (error) => ({ title: 'Not sent', description: (error as Error).message, priority: 'high' }),
    })

    await assert.rejects(result, (error: unknown) => error === failure)
    assert.deepEqual(
      manager.items.map((item) => [item.type, item.title, item.description, item.priority]),
      [['error', 'Not sent', 'Network down', 'high']],
    )
  })

  it('leaves a toast closed when its promise settles after it closed', async (t) => {
    let { manager } = await mount(t)
    let resolve!: (value: string) => void
    let result = manager.promise(new Promise<string>((done) => (resolve = done)), {
      loading: 'Exporting…',
      success: 'Exported.',
      error: 'Export failed.',
    })

    manager.close()
    resolve('done')

    assert.equal(await result, 'done')
    assert.deepEqual(open(manager), [])
  })

  it('tells each toast it left once its last viewport goes away, without closing it, and refuses new ones', async (t) => {
    let clock = useClock(t, { windowFocused: false })
    let { manager, act, unmount } = await mount(t, { timeout: 1000 })
    let calls: string[] = []
    manager.addEventListener('close', (event) => calls.push(`${event.toast.title} closed`))
    manager.addEventListener('remove', (event) => calls.push(`${event.toast.title} removed`))
    await act(() => {
      manager.add({ title: 'Older' })
      manager.add({ title: 'Newer' })
    })
    assert.equal(manager.paused, true, 'the window in the background holds the timers')

    await unmount()
    await act(() => clock.advance(5000))

    // Newest first, as in the list.
    assert.deepEqual(calls, ['Newer removed', 'Older removed'])
    assert.deepEqual(manager.items, [])
    assert.equal(manager.paused, false)
    assert.throws(() => manager.add({ title: 'Late' }), /No toast viewport/)
    assert.equal(pressF6().defaultPrevented, false)
  })
})

describe('toast mixins in the browser', () => {
  it('makes your article a dialog named by its title and described by its text, with a named close button', async (t) => {
    let { container, act, manager } = await mount(t)

    await act(() => manager.add({ title: 'Invoice sent', description: 'INV-0042 to Acme Labs', type: 'success' }))

    let [item] = toasts(container)
    let title = item.querySelector('[data-slot="toast-title"]')!
    let description = item.querySelector('[data-slot="toast-description"]')!
    assert.equal(item.tagName, 'ARTICLE')
    assert.equal(item.getAttribute('role'), 'dialog')
    assert.equal(item.getAttribute('aria-modal'), 'false')
    assert.equal(item.getAttribute('aria-labelledby'), title.id)
    assert.equal(item.getAttribute('aria-describedby'), description.id)
    assert.equal(item.dataset.type, 'success')
    assert.equal(item.tabIndex, 0)
    assert.equal(description.textContent, 'INV-0042 to Acme Labs')
    assert.equal(item.querySelector('[data-slot="toast-icon"]')?.getAttribute('aria-hidden'), 'true')
    assert.equal(button(item, 'Close toast').type, 'button')
  })

  it('names a toast without a title by its description, and makes a high priority toast an alertdialog', async (t) => {
    let { container, act, manager } = await mount(t)

    await act(() => manager.add({ description: 'Copied to the clipboard' }))
    await act(() => manager.add({ title: 'Payment failed', priority: 'high' }))

    let [high, low] = toasts(container)
    assert.equal(high.getAttribute('role'), 'alertdialog')
    assert.equal(low.getAttribute('aria-labelledby'), low.querySelector('p')?.id)
    assert.equal(low.hasAttribute('aria-describedby'), false)
  })

  it('keeps ids you write on the title and description', async (t) => {
    let { container, act, manager } = await mount(t, {
      render: (item) => (
        <article key={item.id} mix={toast.item(item)}>
          <h2 id="sent-title" mix={toast.title()}>
            {item.title}
          </h2>
          <p id="sent-text" mix={toast.description()}>
            {item.description}
          </p>
        </article>
      ),
    })

    await act(() => manager.add({ title: 'Invoice sent', description: 'To Acme Labs' }))

    let [item] = toasts(container)
    assert.equal(item.getAttribute('aria-labelledby'), 'sent-title')
    assert.equal(item.getAttribute('aria-describedby'), 'sent-text')
  })

  it("gives each part its toast's type and its own slot, also beside button() in either order", async (t) => {
    let { container, act, manager } = await mount(t, {
      render: (item) => (
        <article key={item.id} mix={toast.item(item)}>
          <h2 mix={toast.title({ type: item.type })}>{item.title}</h2>
          <p mix={toast.description({ type: item.type })}>{item.description}</p>
          <button mix={[buttonMixin({ variant: 'outline', size: 'sm' }), toast.action({ type: item.type })]}>
            Retry
          </button>
          <button
            aria-label="Close toast"
            mix={[toast.close({ type: item.type }), buttonMixin({ variant: 'ghost', size: 'icon-sm' })]}
          >
            <XIcon />
          </button>
        </article>
      ),
    })
    let parts = () => {
      let [item] = toasts(container)
      return [item.querySelector('h2')!, item.querySelector('p')!, button(item, 'Retry'), button(item, 'Close toast')]
    }

    let id = ''
    await act(() => {
      id = manager.add({ title: 'Card declined', description: 'Try another card.', type: 'error', timeout: 0 })
    })
    assert.deepEqual(
      parts().map((part) => [part.dataset.slot, part.dataset.type]),
      [
        ['toast-title', 'error'],
        ['toast-description', 'error'],
        ['toast-action', 'error'],
        ['toast-close', 'error'],
      ],
    )
    // button() still gives its look.
    assert.equal(parts()[2].dataset.variant, 'outline')
    assert.equal(parts()[3].dataset.variant, 'ghost')

    await act(() => manager.update(id, { type: 'success' }))
    assert.deepEqual(
      parts().map((part) => part.dataset.type),
      ['success', 'success', 'success', 'success'],
    )

    await act(() => parts()[3].click())
    await settle({ act })
    assert.equal(toasts(container).length, 0)
  })

  it('stacks the newest toast in front, and passes each toast its place and the stack state', async (t) => {
    let { container, act, manager } = await mount(t)

    await act(() => {
      manager.add({ title: 'One' })
      manager.add({ title: 'Two' })
      manager.add({ title: 'Three' })
    })

    let [front, middle, back] = toasts(container)
    assert.deepEqual(titles(container), ['Three', 'Two', 'One'])
    assert.ok(front.hasAttribute('data-front'))
    assert.equal(middle.style.getPropertyValue('--toast-index'), '1')
    assert.equal(back.style.getPropertyValue('--toast-index'), '2')
    assert.ok(Number.parseFloat(middle.style.getPropertyValue('--toast-offset-y')) > 0)
    assert.ok(Number.parseFloat(front.style.getPropertyValue('--toast-height')) > 0)
    let viewport = container.querySelector<HTMLElement>('[data-slot="toast-viewport"]')!
    assert.ok(Number.parseFloat(viewport.style.getPropertyValue('--toast-frontmost-height')) > 0)
  })

  it('announces each toast once in the live region for its priority, and again only when its text changes', async (t) => {
    let { container, act, manager } = await mount(t)
    let added: Node[] = []
    let removed: Node[] = []
    let read = (records: MutationRecord[]) => {
      for (let record of records) {
        added.push(...record.addedNodes)
        removed.push(...record.removedNodes)
      }
    }
    let observer = new MutationObserver(read)
    observer.observe(status(container), { childList: true, subtree: true, characterData: true })
    observer.observe(alert(container), { childList: true, subtree: true, characterData: true })
    t.after(() => observer.disconnect())
    let changes = () => {
      read(observer.takeRecords())
      return { added: added.length, removed: removed.length }
    }

    let id = ''
    await act(() => void (id = manager.add({ title: 'Uploading', description: '1 of 3' })))
    await act(() => manager.add({ title: 'Payment failed', priority: 'high' }))
    assert.deepEqual(changes(), { added: 2, removed: 0 })
    assert.equal(status(container).textContent, 'Uploading1 of 3')
    assert.equal(alert(container).textContent, 'Payment failed')

    // Hovering, new data and another render never announce it again.
    await act(() => pointer(toasts(container)[0], 'pointerenter'))
    await act(() => manager.update(id, { data: { progress: 0.5 } }))
    await act(() => manager.update(id, { description: '1 of 3' }))
    assert.deepEqual(changes(), { added: 2, removed: 0 })

    await act(() => manager.update(id, { description: '2 of 3' }))
    assert.equal(changes().added, 3)
    assert.equal(status(container).textContent, 'Uploading2 of 3')

    await act(() => manager.close(id))
    assert.equal(status(container).textContent, '')
  })

  it('adds its live regions beside your region once it runs, and takes them away with it', async (t) => {
    let { container, unmount } = await mount(t)
    let viewport = container.querySelector('[data-slot="toast-viewport"]')!
    let announcer = viewport.nextElementSibling as HTMLElement

    assert.equal(announcer.dataset.slot, 'toast-announcer')
    assert.equal(status(container).getAttribute('aria-live'), 'polite')
    assert.equal(alert(container).getAttribute('aria-live'), 'assertive')

    await unmount()
    assert.equal(announcer.isConnected, false)
  })

  it('closes with its close button and leaves the page once its exit ends', async (t) => {
    let { container, act, manager } = await mount(t)
    let removed: string[] = []
    manager.addEventListener('remove', (event) => removed.push(event.toast.title as string))
    await act(() => manager.add({ title: 'Invoice sent' }))

    await act(() => button(toasts(container)[0], 'Close toast').click())
    await settle({ act })

    assert.deepEqual(toasts(container), [])
    assert.deepEqual(removed, ['Invoice sent'])
  })

  it('stays open when your click handler cancels the close button', async (t) => {
    let { container, act, manager } = await mount(t, {
      render: (item) => (
        <article key={item.id} mix={toast.item(item)}>
          <h2 mix={toast.title()}>{item.title}</h2>
          <button aria-label="Keep" mix={[toast.close(), on('click', (event) => event.preventDefault())]}>
            ×
          </button>
        </article>
      ),
    })
    await act(() => manager.add({ title: 'Kept' }))

    await act(() => button(container, 'Keep').click())
    await settle({ act })

    assert.deepEqual(titles(container), ['Kept'])
  })

  it('takes a closing toast out of keyboard reach once focus left it, while its exit still runs', async (t) => {
    let undone = 0
    // The motion token gives the toasts their exit transition, as the theme does.
    let { container, act, manager } = await mount(t, {
      before: <style>{'[data-slot="toast"] { --duration-normal: 1s }'}</style>,
    })
    await act(() => {
      manager.add({ title: 'Older' })
      manager.add({ title: 'Newer', actionProps: { children: 'Undo', mix: [on('click', () => void undone++)] } })
    })
    let [newer, older] = toasts(container)
    let undo = button(newer, 'Undo')

    await act(() => undo.focus())
    await act(() => undo.dispatchEvent(keydown({ key: 'Escape' })))
    await settle({ act })

    assert.ok(newer.isConnected, 'the exit is still running')
    assert.ok(newer.hasAttribute('data-ending-style'))
    assert.equal(document.activeElement, older)
    assert.equal(newer.inert, true)
    undo.focus()
    assert.notEqual(document.activeElement, undo)
    assert.equal(undone, 0)
  })

  it('closes a focused toast with Escape and moves focus to the next toast, then back to where it was', async (t) => {
    let { container, act, manager } = await mount(t, { before: <button type="button">Send reminder</button> })
    await act(() => {
      manager.add({ title: 'Older' })
      manager.add({ title: 'Newer' })
    })
    let origin = button(container, 'Send reminder')
    origin.focus()
    let [newer] = toasts(container)

    await act(() => newer.querySelector('button')!.focus())
    await act(() => newer.dispatchEvent(keydown({ key: 'Escape' })))
    await settle({ act })
    assert.deepEqual(titles(container), ['Older'])
    assert.equal(document.activeElement, toasts(container)[0])

    await act(() => button(toasts(container)[0], 'Close toast').click())
    await settle({ act })
    assert.deepEqual(toasts(container), [])
    assert.equal(document.activeElement, origin)
  })

  it('keeps a toast that may not be dismissed open on Escape and swipes', async (t) => {
    let { container, act, manager } = await mount(t, {
      render: (item) => (
        <article key={item.id} mix={toast.item(item, { dismissible: false })}>
          <h2 mix={toast.title()}>{item.title}</h2>
        </article>
      ),
    })
    await act(() => manager.add({ title: 'Uploading' }))
    let [item] = toasts(container)

    await act(() => item.dispatchEvent(keydown({ key: 'Escape' })))
    await act(() => {
      pointer(item, 'pointerdown', { clientX: 100, clientY: 100, buttons: 1 })
      pointer(item, 'pointermove', { clientX: 100, clientY: 200, buttons: 1 })
      pointer(item, 'pointerup', { clientX: 100, clientY: 200 })
    })
    await settle({ act })

    assert.deepEqual(titles(container), ['Uploading'])
  })

  it('runs only the handler you give your action button, when it is activated', async (t) => {
    let clock = useClock(t)
    let undone: string[] = []
    let { container, act, manager } = await mount(t, { timeout: 1000 })
    let id = ''
    await act(() => {
      id = manager.add({
        title: 'Invoice archived',
        actionProps: { children: 'Undo', mix: [on('click', () => void undone.push(id))] },
      })
    })
    let undo = button(toasts(container)[0], 'Undo')
    assert.equal(undo.dataset.slot, 'toast-action')

    // Hovering, focusing and expiring never run it.
    await act(() => pointer(toasts(container)[0], 'pointerenter'))
    await act(() => pointer(toasts(container)[0], 'pointerleave'))
    await act(() => undo.focus())
    await act(() => clock.advance(1000))
    assert.equal(undone.length, 0)

    await act(() =>
      manager.add({
        id: 'second',
        title: 'Reminder sent',
        actionProps: { children: 'Undo', mix: [on('click', () => void undone.push('second'))] },
      }),
    )
    await act(() => button(toasts(container)[0], 'Undo').click())
    assert.deepEqual(undone, ['second'])
  })

  it('pauses expiry while a pointer is over the stack, and expands it', async (t) => {
    let clock = useClock(t)
    let { container, act, manager } = await mount(t, { timeout: 1000 })
    await act(() => manager.add({ title: 'Invoice sent' }))
    let viewport = container.querySelector<HTMLElement>('[data-slot="toast-viewport"]')!

    await act(() => clock.advance(500))
    await act(() => pointer(toasts(container)[0], 'pointerenter'))
    assert.ok(viewport.hasAttribute('data-expanded'))
    assert.ok(toasts(container)[0].hasAttribute('data-expanded'))
    await act(() => clock.advance(5000))
    assert.deepEqual(titles(container), ['Invoice sent'])

    await act(() => pointer(toasts(container)[0], 'pointerleave'))
    assert.equal(viewport.hasAttribute('data-expanded'), false)
    await act(() => clock.advance(499))
    assert.deepEqual(titles(container), ['Invoice sent'])
    await act(() => clock.advance(1))
    await settle({ act })
    assert.deepEqual(toasts(container), [])
  })

  it('pauses while a pointer presses a toast, and while the page is hidden or the window is in the background', async (t) => {
    let clock = useClock(t)
    let hidden = false
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => hidden })
    t.after(() => delete (document as { hidden?: boolean }).hidden)
    let { container, act, manager } = await mount(t, { timeout: 1000 })
    await act(() => manager.add({ title: 'Invoice sent' }))

    await act(() => pointer(toasts(container)[0], 'pointerdown', { pointerType: 'pen' }))
    await act(() => clock.advance(5000))
    await act(() => pointer(document.body, 'pointerup', { pointerType: 'pen' }))
    hidden = true
    await act(() => document.dispatchEvent(new Event('visibilitychange')))
    await act(() => clock.advance(5000))
    hidden = false
    await act(() => document.dispatchEvent(new Event('visibilitychange')))
    await act(() => window.dispatchEvent(new FocusEvent('blur')))
    await act(() => clock.advance(5000))
    assert.deepEqual(titles(container), ['Invoice sent'])

    await act(() => window.dispatchEvent(new FocusEvent('focus')))
    await act(() => clock.advance(1000))
    await settle({ act })
    assert.deepEqual(toasts(container), [])
  })

  it('keeps a persistent toast until it is closed', async (t) => {
    let clock = useClock(t)
    let { container, act, manager } = await mount(t, { timeout: 1000 })
    let id = ''
    await act(() => void (id = manager.add({ title: 'Payment failed', timeout: 0, priority: 'high' })))

    await act(() => clock.advance(60_000))
    assert.deepEqual(titles(container), ['Payment failed'])

    await act(() => manager.close(id))
    await settle({ act })
    assert.deepEqual(toasts(container), [])
  })

  it('hides and disables toasts past the limit until newer ones close', async (t) => {
    let { container, act, manager } = await mount(t, { limit: 2 })
    let newest = ''
    await act(() => {
      manager.add({ title: 'One' })
      manager.add({ title: 'Two' })
      newest = manager.add({ title: 'Three' })
    })

    let oldest = toasts(container)[2]
    assert.ok(oldest.hasAttribute('data-limited'))
    assert.equal(oldest.inert, true)

    await act(() => manager.close(newest))
    await settle({ act })
    assert.equal(oldest.hasAttribute('data-limited'), false)
    assert.equal(oldest.inert, false)
  })

  it('reads changed viewport options, also another manager', async (t) => {
    let first = createToastManager()
    let second = createToastManager({ limit: 1 })
    let region = (manager: ToastManager, position: 'bottom-end' | 'top-start') => (
      <section mix={toast.viewport({ manager, position, label: 'Updates' })}>
        <Items manager={manager} />
      </section>
    )
    let { container, act, update } = await mountMixins(t, region(first, 'bottom-end'))
    await act(() => {
      first.add({ title: 'One' })
      first.add({ title: 'Two' })
    })

    await update({ element: region(second, 'top-start') })

    let viewport = container.querySelector<HTMLElement>('[data-slot="toast-viewport"]')!
    assert.equal(viewport.dataset.position, 'top-start')
    assert.equal(viewport.getAttribute('aria-label'), 'Updates (F6)')
    assert.throws(() => first.add({ title: 'Gone' }), /No toast viewport/)
    await act(() => {
      second.add({ title: 'Three' })
      second.add({ title: 'Four' })
    })
    assert.deepEqual(titles(container), ['Four', 'Three'])
    assert.ok(toasts(container)[1].hasAttribute('data-limited'))
  })

  it('keeps managers apart: each region shows only its own toasts, and a removed one stops its timers', async (t) => {
    let clock = useClock(t)
    let billing = await mount(t, { timeout: 1000 })
    let support = await mount(t, { timeout: 1000 })
    let closed: string[] = []
    billing.manager.addEventListener('close', () => void closed.push('invoice'))
    support.manager.addEventListener('close', () => void closed.push('ticket'))

    await billing.act(() => billing.manager.add({ id: 'shared', title: 'Invoice sent' }))
    await support.act(() => support.manager.add({ id: 'shared', title: 'Ticket opened' }))
    assert.deepEqual(titles(billing.container), ['Invoice sent'])
    assert.deepEqual(titles(support.container), ['Ticket opened'])

    await billing.unmount()
    await support.act(() => clock.advance(1000))
    assert.deepEqual(closed, ['ticket'])
  })

  it('dismisses a toast that is swiped far enough in an allowed direction', async (t) => {
    let { container, act, manager } = await mount(t)
    await act(() => void manager.add({ title: 'Swipe me' }))
    let item = toasts(container)[0]

    await act(() => {
      pointer(item, 'pointerdown', { clientX: 100, clientY: 100, buttons: 1 })
      pointer(item, 'pointermove', { clientX: 120, clientY: 100, buttons: 1 })
    })
    assert.ok(item.hasAttribute('data-swiping'))
    assert.equal(item.style.getPropertyValue('--toast-swipe-movement-x'), '20px')
    await act(() => pointer(item, 'pointerup', { clientX: 120, clientY: 100 }))
    assert.equal(item.style.getPropertyValue('--toast-swipe-movement-x'), '0px')
    assert.deepEqual(titles(container), ['Swipe me'])

    // Up is not allowed at the bottom, so the movement is damped and nothing closes.
    await act(() => {
      pointer(item, 'pointerdown', { clientX: 100, clientY: 100, buttons: 1 })
      pointer(item, 'pointermove', { clientX: 100, clientY: 0, buttons: 1 })
      pointer(item, 'pointerup', { clientX: 100, clientY: 0 })
    })
    assert.deepEqual(titles(container), ['Swipe me'])

    // A press on the close button never starts a swipe.
    await act(() => {
      pointer(button(item, 'Close toast'), 'pointerdown', { clientX: 100, clientY: 100, buttons: 1 })
      pointer(item, 'pointermove', { clientX: 100, clientY: 200, buttons: 1 })
      pointer(item, 'pointerup', { clientX: 100, clientY: 200 })
    })
    assert.deepEqual(titles(container), ['Swipe me'])

    await act(() => {
      pointer(item, 'pointerdown', { clientX: 100, clientY: 100, buttons: 1 })
      pointer(item, 'pointermove', { clientX: 100, clientY: 160, buttons: 1 })
      pointer(item, 'pointerup', { clientX: 100, clientY: 160 })
    })
    assert.equal(item.dataset.swipeDirection, 'down')
    await settle({ act })
    assert.deepEqual(toasts(container), [])
  })

  it('moves focus to the newest toast with the hotkey, and back with it again', async (t) => {
    let { container, act, manager } = await mount(t, { before: <button type="button">Send reminder</button> })
    await act(() => {
      manager.add({ title: 'Older' })
      manager.add({ title: 'Newer' })
    })
    let origin = button(container, 'Send reminder')
    origin.focus()

    await act(pressF6)
    assert.equal(document.activeElement, toasts(container)[0])
    await act(pressF6)
    assert.equal(document.activeElement, origin)
  })

  it('takes its own hotkey', async (t) => {
    let { container, act, manager } = await mount(t, { hotkey: ['altKey', 'KeyE'] })
    await act(() => manager.add({ title: 'Draft saved' }))

    assert.equal(pressF6().defaultPrevented, false)
    let press = keydown({ key: 'e', code: 'KeyE', altKey: true })
    await act(() => document.dispatchEvent(press))
    assert.equal(press.defaultPrevented, true)
    assert.equal(document.activeElement, toasts(container)[0])
  })

  it('leaves the hotkey to the page and keeps focus on the toast while the place it came from cannot take focus', async (t) => {
    let { container, act, manager } = await mount(t, { before: <button type="button">Send reminder</button> })
    await act(() => manager.add({ title: 'Invoice sent' }))
    let origin = button(container, 'Send reminder')
    origin.focus()
    await act(pressF6)
    let [item] = toasts(container)
    assert.equal(document.activeElement, item)

    origin.disabled = true
    assert.equal(pressF6().defaultPrevented, false)
    assert.equal(document.activeElement, item)

    origin.disabled = false
    assert.equal(pressF6().defaultPrevented, true)
    assert.equal(document.activeElement, origin)
  })

  it('leaves the hotkey alone when there is no toast to focus, and stops listening once removed', async (t) => {
    let { act, unmount } = await mount(t)

    let event = keydown({ key: 'F6', code: 'F6' })
    await act(() => document.dispatchEvent(event))
    assert.equal(event.defaultPrevented, false)

    await unmount()
    assert.equal(pressF6().defaultPrevented, false)
  })

  it('hands focus past a toast that cannot take it, and to the page when the place it came from cannot take it', async (t) => {
    let { container, act, manager } = await mount(t, { before: <button type="button">Send reminder</button> })
    await act(() => {
      manager.add({ title: 'Oldest' })
      manager.add({ title: 'Middle' })
      manager.add({ title: 'Newest' })
    })
    let origin = button(container, 'Send reminder')
    origin.focus()
    let [newest, middle, oldest] = toasts(container)
    await act(pressF6)
    assert.equal(document.activeElement, newest)

    middle.hidden = true
    await act(() => newest.dispatchEvent(keydown({ key: 'Escape' })))
    await settle({ act })
    assert.equal(document.activeElement, oldest)

    origin.disabled = true
    await act(() => oldest.dispatchEvent(keydown({ key: 'Escape' })))
    await settle({ act })
    assert.equal(document.activeElement, document.body)
    assert.deepEqual(titles(container), ['Middle'])
  })

  it('leaves the hotkey to the page while a modal dialog keeps the toasts out of reach, as the platform does', async (t) => {
    let { container, act, manager } = await mount(t, {
      before: (
        <dialog>
          <button type="button">Confirm payment</button>
        </dialog>
      ),
    })
    await act(() => manager.add({ title: 'Invoice sent' }))
    let dialog = container.querySelector('dialog')!
    dialog.showModal()
    t.after(() => dialog.close())
    let confirm = button(dialog, 'Confirm payment')
    confirm.focus()

    assert.equal(pressF6().defaultPrevented, false)
    assert.equal(document.activeElement, confirm)

    dialog.close()
    assert.equal(pressF6().defaultPrevented, true)
    assert.equal(document.activeElement, toasts(container)[0])
  })

  it('starts from the server HTML of your region and connects once it hydrates', async (t) => {
    let manager = createToastManager()
    let { container, act } = await mountMixins(
      t,
      <section mix={toast.viewport({ manager, label: 'Billing updates' })}>
        <Items manager={manager} />
      </section>,
      { server: true },
    )

    await act(() => manager.add({ title: 'Invoice sent' }))

    assert.equal(container.querySelectorAll('[data-slot="toast-viewport"]').length, 1)
    assert.deepEqual(titles(container), ['Invoice sent'])
    assert.equal(status(container).textContent, 'Invoice sent')
  })
})
