import * as assert from 'remix/assert'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { serverHtml } from '../../test/mixin-mount.tsx'
import { button } from './button.tsx'
import {
  Toaster,
  applyLimit,
  createToastManager,
  describeHotkey,
  layoutToasts,
  matchesHotkey,
  resolvePromiseOption,
  toast,
  toastManager,
} from './toast.tsx'
import type { ToastObject } from './toast.tsx'

/** Reads the attributes of the first tag with this name. */
function attributes(html: string, tag: string) {
  let source = new RegExp(`<${tag}(\\s[^>]*)?>`).exec(html)?.[1] ?? ''
  return new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? '']))
}

describe('applyLimit and layoutToasts', () => {
  let item = (id: string, extra: Partial<ToastObject> = {}): ToastObject => ({
    id,
    updateKey: 0,
    announcement: 0,
    limited: false,
    ...extra,
  })

  it('limits only open toasts, and keeps unchanged toasts as they were', () => {
    let toasts = [item('a'), item('b', { transitionStatus: 'ending' }), item('c'), item('d')]
    let limited = applyLimit(toasts, 2)

    assert.deepEqual(
      limited.map((entry) => entry.limited),
      [false, false, false, true],
    )
    assert.equal(limited[0], toasts[0])
  })

  it('stacks open toasts by their heights, and keeps a closing toast at its place in the list', () => {
    let layout = layoutToasts(
      [item('a'), item('b', { transitionStatus: 'ending' }), item('c')],
      new Map([
        ['a', 50],
        ['b', 70],
        ['c', 60],
      ]),
    )

    assert.deepEqual(Object.fromEntries(layout), {
      a: { index: 0, offsetY: 0 },
      b: { index: 1, offsetY: 50 },
      c: { index: 1, offsetY: 50 },
    })
  })
})

describe('createToastManager without a viewport', () => {
  it('refuses to add a toast while no viewport shows it, so the call fails visibly', () => {
    let manager = createToastManager()

    assert.throws(() => manager.add({ title: 'Invoice sent' }), /No toast viewport shows this toast manager/)
    assert.throws(
      () => manager.promise(Promise.resolve(1), { loading: 'Saving…', success: 'Saved.', error: 'Failed.' }),
      /No toast viewport/,
    )
    // Changes to toasts that don't exist are harmless.
    manager.update('missing', { title: 'Changed' })
    manager.close('missing')
    manager.close()
    manager.remove('missing')
    assert.deepEqual(manager.items, [])
  })

  it('takes its timeout and limit, and changes them with configure()', () => {
    let manager = createToastManager({ timeout: 2000, limit: 1 })
    let changes = 0
    manager.addEventListener('change', () => changes++)

    assert.equal(manager.timeout, 2000)
    assert.equal(manager.limit, 1)
    manager.configure({ timeout: 2000, limit: 1 })
    assert.equal(changes, 0)
    manager.configure({ limit: 4 })
    assert.equal(manager.limit, 4)
    assert.equal(manager.timeout, 2000)
    assert.equal(changes, 1)
  })

  it('expands only for hover and keyboard focus, and tells its listeners', () => {
    let manager = createToastManager()
    let changes = 0
    manager.addEventListener('change', () => changes++)

    manager.pause('hidden')
    manager.pause('interaction')
    assert.equal(manager.expanded, false)
    assert.equal(manager.paused, true)

    manager.pause('hover')
    assert.equal(manager.expanded, true)
    assert.equal(changes, 1)
    manager.resume('hover')
    assert.equal(manager.expanded, false)
    assert.equal(changes, 2)
    manager.resume('hidden')
    manager.resume('interaction')
    assert.equal(manager.paused, false)
  })
})

describe('promise options, hotkeys', () => {
  it('turns a string into a description and calls a function with the value', () => {
    assert.deepEqual(resolvePromiseOption('Saved.', undefined), { description: 'Saved.' })
    assert.deepEqual(
      resolvePromiseOption((n: number) => ({ title: `${n} saved` }), 2),
      { title: '2 saved' },
    )
  })

  it('names and matches hotkeys', () => {
    // The server has no KeyboardEvent; the check reads only these fields.
    let press = (init: Partial<KeyboardEvent>) => ({ altKey: false, ...init }) as KeyboardEvent

    assert.equal(describeHotkey(['F6']), 'F6')
    assert.equal(describeHotkey(['altKey', 'KeyT']), 'Alt+T')
    assert.ok(matchesHotkey(press({ key: 'F6', code: 'F6' }), ['F6']))
    assert.ok(matchesHotkey(press({ key: 't', code: 'KeyT', altKey: true }), ['altKey', 'KeyT']))
    assert.ok(!matchesHotkey(press({ key: 't', code: 'KeyT' }), ['altKey', 'KeyT']))
    assert.ok(!matchesHotkey(press({ key: 'F6', code: 'F6' }), []))
  })
})

describe('Toast mixins on the server', () => {
  it('names your region with its hotkey, and places it, on the element you render', async () => {
    let manager = createToastManager()
    let html = await serverHtml(
      <section
        id="billing-updates"
        mix={toast.viewport({ manager, position: 'top-center', label: 'Billing updates', hotkey: ['altKey', 'KeyN'] })}
      />,
    )
    let region = attributes(html, 'section')

    assert.equal(region.get('id'), 'billing-updates')
    assert.equal(region.get('data-slot'), 'toast-viewport')
    assert.equal(region.get('data-position'), 'top-center')
    assert.equal(region.get('aria-label'), 'Billing updates (Alt+N)')
    assert.equal(region.has('data-expanded'), false)
  })

  it('keeps a name you write on the region', async () => {
    let html = await serverHtml(
      <section aria-label="Updates" mix={toast.viewport({ manager: createToastManager(), expanded: true })} />,
    )
    let region = attributes(html, 'section')

    assert.equal(region.get('aria-label'), 'Updates')
    assert.equal(region.get('data-position'), 'bottom-end')
    assert.equal(region.has('data-expanded'), true)
  })

  it("marks the parts you render with their slots and their toast's type, and makes the close button a plain button and the icon hidden", async () => {
    let html = await serverHtml(
      <div mix={toast.content()}>
        <span mix={toast.icon({ type: 'error' })}>!</span>
        <h2 mix={toast.title({ type: 'error' })}>Payment failed</h2>
        <p mix={toast.description({ type: 'error' })}>The card was declined.</p>
        <button mix={[button({ variant: 'outline', size: 'sm' }), toast.action({ type: 'error' })]}>Retry</button>
        <button
          aria-label="Close toast"
          mix={[button({ variant: 'ghost', size: 'icon-sm' }), toast.close({ type: 'error' })]}
        >
          ×
        </button>
      </div>,
    )

    assert.equal(attributes(html, 'div').get('data-slot'), 'toast-content')
    assert.equal(attributes(html, 'span').get('data-slot'), 'toast-icon')
    assert.equal(attributes(html, 'span').get('aria-hidden'), 'true')
    assert.equal(attributes(html, 'span').get('data-type'), 'error')
    assert.equal(attributes(html, 'h2').get('data-slot'), 'toast-title')
    assert.equal(attributes(html, 'h2').get('data-type'), 'error')
    assert.ok(attributes(html, 'h2').get('id'))
    assert.equal(attributes(html, 'p').get('data-slot'), 'toast-description')
    assert.equal(attributes(html, 'p').get('data-type'), 'error')
    let [action, close] = [...html.matchAll(/<button(\s[^>]*)?>/g)].map((match) => match[1])
    assert.match(action, /data-slot="toast-action"/)
    assert.match(action, /data-type="error"/)
    assert.match(close, /data-slot="toast-close"/)
    assert.match(close, /data-type="error"/)
    assert.match(close, /type="button"/)
  })
})

describe('Toaster on the server', () => {
  it('renders the named region without any toast or live region, which the browser adds once it runs', async () => {
    let html = await renderToString(<Toaster />)
    let region = attributes(html, 'section')

    assert.equal(region.get('data-slot'), 'toast-viewport')
    assert.equal(region.get('aria-label'), 'Notifications (F6)')
    assert.equal(region.get('data-position'), 'bottom-end')
    assert.doesNotMatch(html, /aria-live/)
    assert.doesNotMatch(html, /data-slot="toast"/)
  })

  it('reads its position, label and hotkey', async () => {
    let html = await renderToString(
      <Toaster position="top-center" label="Billing updates" hotkey={['altKey', 'KeyN']} />,
    )
    let region = attributes(html, 'section')

    assert.equal(region.get('data-position'), 'top-center')
    assert.equal(region.get('aria-label'), 'Billing updates (Alt+N)')
  })

  it('holds no toast or listener between requests: the shared manager refuses toasts on the server', async (t) => {
    let listen = t.mock.method(toastManager, 'addEventListener')
    await renderToString(<Toaster timeout={1000} limit={1} />)
    await renderToString(<Toaster />)

    assert.equal(listen.mock.callCount(), 0)

    assert.throws(() => toastManager.add({ title: 'Leaked' }), /No toast viewport shows this toast manager/)
    assert.equal(toastManager.timeout, 5000)
    assert.equal(toastManager.limit, 3)
  })
})
