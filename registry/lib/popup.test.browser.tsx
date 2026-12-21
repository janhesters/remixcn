import * as assert from 'remix/assert'
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { getOpenLayers, openLayer } from '#remixcn/lib/layer.ts'
import { createPopup, definePopupOpenChange, popupClose, popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup, PopupOpenChangeReason, PopupOptions } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'

const TestOpenChange = definePopupOpenChange('remixcn-test:popup-open-change')
type TestOpenChange = ChangeEventOf<typeof TestOpenChange>
const onTestOpenChange = TestOpenChange.on

interface PopProps {
  open?: boolean
  defaultOpen?: boolean
  id?: string
  accepted?: PopupOptions['accepted']
  render(popup: Popup): RemixNode
}

/** A family's Context, as a popover's would be: it holds the popup its parts share. */
function Pop(handle: Handle<PopProps>) {
  let popup = createPopup(handle, {
    open: () => handle.props.open,
    defaultOpen: handle.props.defaultOpen,
    event: TestOpenChange,
    id: () => handle.props.id,
    accepted: (...change) => handle.props.accepted?.(...change),
  })
  return () => handle.props.render(popup)
}

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function wait(ms = 0) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function frames() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

/** Waits until `check` holds, or fails after a second. */
async function until(check: () => boolean, message: string) {
  for (let tries = 0; tries < 100; tries++) {
    if (check()) return
    await wait(10)
  }
  assert.fail(message)
}

const isShown = (element: Element | null) => element?.matches(':popover-open') ?? false

function center(element: Element) {
  let box = element.getBoundingClientRect()
  return { clientX: box.left + box.width / 2, clientY: box.top + box.height / 2 }
}

function pointer(type: string, target: Element, at = center(target), pointerType = 'mouse') {
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: type !== 'pointerenter' && type !== 'pointerleave',
      cancelable: true,
      composed: true,
      pointerId: 1,
      isPrimary: true,
      pointerType,
      ...at,
    }),
  )
}

/** A press elsewhere, as the browser sends it. */
function pressOutside(target: Element) {
  pointer('pointerdown', target)
  pointer('pointerup', target)
  target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...center(target) }))
}

function escape(target: Element) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
}

/** Records each open-change event that reaches the listener, and cancels those `veto` picks. */
function changes(veto: (event: TestOpenChange) => boolean = () => false) {
  let seen: Array<[boolean, PopupOpenChangeReason]> = []
  let mixin = onTestOpenChange((event) => {
    seen.push([event.open, event.reason])
    if (veto(event)) event.preventDefault()
  })
  return { seen, mixin }
}

const placed = css({ position: 'fixed', left: '100px', top: '100px', width: '120px', height: '32px', margin: 0 })

/** Dispatches Tab or Shift+Tab on the focused element, and says whether the popup took it over. */
function tab(shiftKey = false) {
  let event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })
  document.activeElement!.dispatchEvent(event)
  return event.defaultPrevented
}

function basic(popup: Popup, surface?: Parameters<typeof popupSurface>[1]) {
  return (
    <div>
      <button type="button" id="trigger" mix={[placed, popupTrigger(popup)]}>
        Filters
      </button>
      <div role="dialog" aria-label="Filters" id="ignored" mix={popupSurface(popup, surface)}>
        <input aria-label="Amount" id="field" />
        <button type="button" id="close" mix={popupClose(popup)}>
          Close
        </button>
      </div>
      <button type="button" id="outside">
        Outside
      </button>
    </div>
  )
}

describe('createPopup', () => {
  it('runs plain trigger and surface hosts: a press opens with focus inside, and closes', async (t) => {
    let events = changes()
    let { $, act } = mount(
      t,
      <div mix={events.mixin}>
        <Pop render={(popup) => basic(popup)} />
      </div>,
    )
    let trigger = $('#trigger')!
    let surface = $('[role="dialog"]')!
    await until(() => trigger.getAttribute('aria-expanded') === 'false', 'the popup never ran')

    // Once it runs, the surface is a manual popover the popup shows, and the button loses its native wiring.
    assert.equal(surface.id, trigger.getAttribute('aria-controls'))
    assert.equal(surface.getAttribute('popover'), 'manual')
    assert.equal(trigger.hasAttribute('popovertarget'), false)
    assert.equal(trigger.getAttribute('aria-haspopup'), 'dialog')

    await act(() => trigger.click())
    await frames()
    assert.equal(isShown(surface), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(surface.hasAttribute('data-open'), true)
    assert.equal(document.activeElement, $('#field'))

    await act(() => trigger.click())
    await frames()
    assert.equal(isShown(surface), false)
    assert.equal(surface.hasAttribute('data-closed'), true)
    assert.deepEqual(events.seen, [
      [true, 'trigger-press'],
      [false, 'trigger-press'],
    ])
  })

  it('closes on Escape, a press elsewhere, focus that leaves and its close part, and gives focus back', async (t) => {
    let events = changes()
    let { $, act } = mount(
      t,
      <div mix={events.mixin}>
        <Pop render={(popup) => basic(popup)} />
      </div>,
    )
    let trigger = $('#trigger')!
    let surface = $('[role="dialog"]')!
    await until(() => trigger.hasAttribute('aria-expanded'), 'the popup never ran')

    async function openIt() {
      await act(() => trigger.click())
      await frames()
      assert.equal(isShown(surface), true)
    }

    await openIt()
    await act(() => escape($('#field')!))
    await frames()
    assert.equal(isShown(surface), false)
    assert.equal(document.activeElement, trigger)

    await openIt()
    await act(() => $('#close')!.click())
    await frames()
    assert.equal(isShown(surface), false)
    assert.equal(document.activeElement, trigger)

    await openIt()
    await act(() => pressOutside($('#outside')!))
    await frames()
    assert.equal(isShown(surface), false)

    await openIt()
    await act(() => $('#outside')!.focus())
    await until(() => !isShown(surface), 'focus that left kept it open')

    assert.deepEqual(
      events.seen.filter(([open]) => !open).map(([, reason]) => reason),
      ['escape-key', 'close-press', 'outside-press', 'focus-out'],
    )
    assert.equal(getOpenLayers(document).length, 0)
  })

  it('keeps its state when a listener cancels the change, and leaves a controlled state to its caller', async (t) => {
    let veto = true
    let events = changes(() => veto)
    let { $, act } = mount(
      t,
      <div mix={events.mixin}>
        <Pop render={(popup) => basic(popup)} />
      </div>,
    )
    let trigger = $('#trigger')!
    await until(() => trigger.hasAttribute('aria-expanded'), 'the popup never ran')
    await act(() => trigger.click())
    await frames()
    assert.equal(isShown($('[role="dialog"]')), false)
    assert.deepEqual(events.seen, [[true, 'trigger-press']])

    veto = false
    function Controlled(handle: Handle) {
      let open = false
      return () => (
        <div
          mix={onTestOpenChange((event) => {
            // The caller follows opens only.
            if (event.open) {
              open = true
              void handle.update()
            }
          })}
        >
          <Pop open={open} render={(popup) => basic(popup)} />
        </div>
      )
    }
    let controlled = mount(t, <Controlled />)
    let button = controlled.$('#trigger')!
    let surface = controlled.$('[role="dialog"]')!
    await until(() => button.hasAttribute('aria-expanded'), 'the controlled popup never ran')
    await controlled.act(() => button.click())
    await frames()
    assert.equal(isShown(surface), true)
    await controlled.act(() => escape(surface))
    await frames()
    assert.equal(isShown(surface), true, 'the caller kept it open')
  })

  it('tells its family each change no listener canceled, also one a controlled caller keeps', async (t) => {
    let veto = true
    let accepted: Array<[boolean, PopupOpenChangeReason, string | undefined]> = []
    let events = changes(() => veto)
    let { $, act } = mount(
      t,
      <div mix={events.mixin}>
        <Pop
          open={false}
          accepted={(open, reason, cause) => accepted.push([open, reason, cause?.type])}
          render={(popup) => basic(popup)}
        />
      </div>,
    )
    let trigger = $('#trigger')!
    await until(() => trigger.hasAttribute('aria-expanded'), 'the popup never ran')
    await act(() => trigger.click())
    assert.deepEqual(events.seen, [[true, 'trigger-press']])
    assert.deepEqual(accepted, [], 'a canceled change')

    veto = false
    await act(() => trigger.click())
    await frames()
    assert.deepEqual(accepted, [[true, 'trigger-press', 'click']])
    assert.equal(isShown($('[role="dialog"]')), false, 'the caller kept it closed')
  })

  it('takes its id from the Context, so the server and the browser agree', async (t) => {
    let { $ } = mount(t, <Pop id="filters-popup" render={(popup) => basic(popup)} />)
    assert.equal($('[role="dialog"]')!.id, 'filters-popup')
    assert.equal($('#trigger')!.getAttribute('aria-controls'), 'filters-popup')
  })

  it('keeps the surface present while its exit plays, then renders it gone', async (t) => {
    let fade = css({ transition: 'opacity 80ms linear', '&[data-closed]': { opacity: 0 } })
    let { $, act } = mount(
      t,
      <Pop
        defaultOpen
        render={(popup) => (
          <div data-present={String(popup.present)} id="frame">
            <button type="button" id="trigger" mix={popupTrigger(popup)}>
              Filters
            </button>
            <div role="dialog" aria-label="Filters" mix={[fade, popupSurface(popup)]}>
              Content
            </div>
          </div>
        )}
      />,
    )
    let surface = $('[role="dialog"]')!
    await until(() => isShown(surface), 'defaultOpen never opened it')
    assert.equal($('#frame')!.dataset.present, 'true')

    await act(() => $('#trigger')!.click())
    // Closed, but still shown, out of reach, while it fades.
    assert.equal(surface.hasAttribute('data-closed'), true)
    assert.equal(isShown(surface), true)
    assert.equal(surface.inert, true)
    assert.equal($('#frame')!.dataset.present, 'true')

    await until(() => !isShown(surface), 'the exit never ended')
    await until(() => $('#frame')!.dataset.present === 'false', 'the Context never learned the exit ended')
  })

  it('opens on hover after its delay, drops a hover that leaves first, and keeps one a press made its own', async (t) => {
    let events = changes()
    let { $, act } = mount(
      t,
      <div mix={events.mixin}>
        <Pop
          render={(popup) => (
            <div>
              <button type="button" id="trigger" mix={[placed, popupTrigger(popup, { hover: { delay: 60 } })]}>
                Filters
              </button>
              <div role="dialog" aria-label="Filters" mix={popupSurface(popup)}>
                <input aria-label="Amount" id="field" />
              </div>
            </div>
          )}
        />
      </div>,
    )
    let trigger = $('#trigger')!
    let surface = $('[role="dialog"]')!
    await until(() => trigger.hasAttribute('aria-expanded'), 'the popup never ran')

    // A pointer that leaves before the delay opens nothing.
    pointer('pointerenter', trigger)
    pointer('pointermove', trigger)
    await wait(20)
    pointer('pointerleave', trigger, { clientX: 400, clientY: 400 })
    await wait(100)
    assert.equal(isShown(surface), false)
    assert.deepEqual(events.seen, [])

    // One that rests opens it without moving focus.
    trigger.focus()
    pointer('pointerenter', trigger)
    pointer('pointermove', trigger)
    await until(() => isShown(surface), 'hover never opened it')
    await frames()
    assert.equal(document.activeElement, trigger)

    // A press keeps it open as a pressed popup: leaving no longer closes it.
    await act(() => trigger.click())
    pointer('pointerleave', trigger, { clientX: 400, clientY: 400 })
    await wait(60)
    assert.equal(isShown(surface), true)
    assert.deepEqual(events.seen, [[true, 'trigger-hover']])
  })

  it('stacks two popups on one button: a pressed menu and a tooltip that describes it', async (t) => {
    let { $, act } = mount(
      t,
      <Pop
        render={(menu) => (
          <Pop
            render={(tip) => (
              <div>
                <button
                  type="button"
                  id="trigger"
                  mix={[
                    placed,
                    popupTrigger(menu, { haspopup: 'menu' }),
                    popupTrigger(tip, {
                      haspopup: false,
                      press: false,
                      relation: 'describedby',
                      hover: { openOnFocus: true },
                    }),
                  ]}
                >
                  Actions
                </button>
                <div role="menu" aria-label="Actions" id="menu" mix={popupSurface(menu)}>
                  <button type="button" role="menuitem">
                    Archive
                  </button>
                </div>
                <div role="tooltip" id="tip" mix={popupSurface(tip, { native: 'manual', focus: false })}>
                  Invoice actions
                </div>
              </div>
            )}
          />
        )}
      />,
    )
    let trigger = $('#trigger')!
    let menu = $('[role="menu"]')!
    let tip = $('[role="tooltip"]')!
    await until(() => trigger.hasAttribute('aria-expanded'), 'the popups never ran')

    assert.equal(trigger.getAttribute('aria-haspopup'), 'menu')
    assert.equal(trigger.getAttribute('aria-controls'), menu.id)
    assert.equal(trigger.getAttribute('aria-describedby'), tip.id)

    pointer('pointerenter', trigger)
    pointer('pointermove', trigger)
    await until(() => isShown(tip), 'hover never opened the tooltip')
    assert.equal(isShown(menu), false)

    await act(() => trigger.click())
    await frames()
    assert.equal(isShown(menu), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  })

  it('makes the page wait while modal, and leaves it as it was once closed', async (t) => {
    let { $, act } = mount(t, <Pop render={(popup) => basic(popup, { modal: true })} />)
    let trigger = $('#trigger')!
    await until(() => trigger.hasAttribute('aria-expanded'), 'the popup never ran')
    await act(() => trigger.click())
    await frames()

    assert.equal($('#outside')!.closest('[inert]') !== null, true)
    assert.equal(trigger.closest('[inert]'), null)
    // Tab and Shift+Tab wrap inside it, so focus never reaches the trigger beside it.
    assert.equal(document.activeElement, $('#field'))
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, $('#close'))
    assert.equal(tab(), true)
    assert.equal(document.activeElement, $('#field'))
    // Focus that leaves a modal popup doesn't close it.
    $('#outside')!.focus()
    await wait(20)
    assert.equal(isShown($('[role="dialog"]')), true)

    await act(() => escape($('[role="dialog"]')!))
    await frames()
    assert.equal($('#outside')!.closest('[inert]'), null)
  })

  it('renders its surface through PopupPortal into the body once it runs', async (t) => {
    let { $, act } = mount(
      t,
      <Pop
        render={(popup) => (
          <section id="owner">
            <button type="button" id="trigger" mix={popupTrigger(popup)}>
              Filters
            </button>
            <PopupPortal target={popup.portal} surface={() => popup.surface} tabOrder={popup.open}>
              <div role="dialog" aria-label="Filters" mix={popupSurface(popup)}>
                Content
              </div>
            </PopupPortal>
          </section>
        )}
      />,
    )
    let dialog = () => document.querySelector<HTMLElement>('[role="dialog"][aria-label="Filters"]')
    await until(() => dialog()?.parentElement === document.body, 'the surface stayed in place')
    let surface = dialog()!
    await act(() => $('#trigger')!.click())
    await frames()
    assert.equal(isShown(surface), true)
    assert.equal($('#trigger')!.getAttribute('aria-controls'), surface.id)
  })

  it('stays open while focus is in a popup it owns that a separate body portal renders, and closes once it leaves', async (t) => {
    let events = changes()
    let body = { container: document.body, inherited: {} }
    let { $, act } = mount(
      t,
      <div mix={events.mixin}>
        <Pop
          render={(parent) => (
            <div>
              <button type="button" id="trigger" mix={[placed, popupTrigger(parent)]}>
                Filters
              </button>
              <div role="dialog" aria-label="Filters" id="parent" mix={popupSurface(parent)}>
                <input aria-label="Amount" id="field" />
                <Pop
                  render={(child) => (
                    <div>
                      <button type="button" id="child-trigger" mix={popupTrigger(child)}>
                        Currency
                      </button>
                      <PopupPortal target={body} surface={() => child.surface}>
                        <div role="dialog" aria-label="Currency" id="child" mix={popupSurface(child)}>
                          <input aria-label="Code" id="child-field" />
                          <Pop
                            render={(grandchild) => (
                              <div>
                                <button type="button" id="grandchild-trigger" mix={popupTrigger(grandchild)}>
                                  Rate
                                </button>
                                <PopupPortal target={body} surface={() => grandchild.surface}>
                                  <div role="dialog" aria-label="Rate" id="grandchild" mix={popupSurface(grandchild)}>
                                    <input aria-label="Rate" id="grandchild-field" />
                                  </div>
                                </PopupPortal>
                              </div>
                            )}
                          />
                        </div>
                      </PopupPortal>
                    </div>
                  )}
                />
              </div>
              <button type="button" id="outside">
                Outside
              </button>
            </div>
          )}
        />
      </div>,
    )
    let surface = (id: string) => document.getElementById(id)!
    let parent = surface('parent')
    let child = () => surface('child')
    let grandchild = () => surface('grandchild')
    await until(() => child()?.parentElement === document.body, 'the child stayed in its parent')
    await until(() => grandchild()?.parentElement === document.body, 'the grandchild stayed in the child')
    assert.equal(parent.contains(child()), false)

    async function openAll() {
      await act(() => $('#trigger')!.click())
      await frames()
      await act(() => surface('child-trigger').click())
      await frames()
      await until(() => child().contains(document.activeElement), 'the child never took focus')
      await act(() => surface('grandchild-trigger').click())
      await frames()
      await until(() => grandchild().contains(document.activeElement), 'the grandchild never took focus')
    }

    await openAll()
    await act(() => surface('grandchild-field').focus())
    await wait(20)
    assert.equal(isShown(parent), true)
    assert.equal(isShown(child()), true)
    assert.equal(isShown(grandchild()), true)
    assert.equal(getOpenLayers(document).length, 3)

    await act(() => escape(surface('grandchild-field')))
    await frames()
    assert.equal(isShown(grandchild()), false)
    assert.equal(isShown(child()), true)
    assert.equal(isShown(parent), true)
    assert.equal(document.activeElement, surface('grandchild-trigger'))

    await act(() => surface('field').focus())
    await until(() => !isShown(child()), 'focus back in the parent kept the child open')
    assert.equal(isShown(parent), true)

    await act(() => surface('outside').focus())
    await until(() => !isShown(parent), 'focus that left the branch kept it open')

    await openAll()
    await act(() => surface('outside').focus())
    await until(
      () => !isShown(parent) && !isShown(child()) && !isShown(grandchild()),
      'focus that left the branch from its deepest popup kept it open',
    )
    assert.equal(getOpenLayers(document).length, 0)

    await openAll()
    await act(() => pressOutside(surface('outside')))
    await frames()
    assert.equal(isShown(parent), false)
    assert.equal(isShown(child()), false)
    assert.equal(isShown(grandchild()), false)
    assert.equal(getOpenLayers(document).length, 0)

    let unrelated = document.createElement('div')
    unrelated.innerHTML = '<input aria-label="Elsewhere">'
    document.body.append(unrelated)
    t.after(() => unrelated.remove())
    await act(() => $('#trigger')!.click())
    await frames()
    let layer = openLayer(unrelated, { onDismiss: () => {} })
    t.after(() => layer.release())
    await act(() => unrelated.querySelector('input')!.focus())
    await until(() => !isShown(parent), "focus in a layer it doesn't own kept it open")

    assert.deepEqual(
      events.seen.filter(([open]) => !open).map(([, reason]) => reason),
      ['focus-out', 'focus-out', 'outside-press', 'focus-out'],
    )
  })

  it('closes once its last trigger is gone, and tears everything down with its Context', async (t) => {
    let events = changes()
    let show = { trigger: true, popup: true }
    let rerender = () => {}
    function App(handle: Handle) {
      rerender = () => void handle.update()
      return () => (
        <div mix={events.mixin}>
          {show.popup ? (
            <Pop
              render={(popup) => (
                <div>
                  {show.trigger ? (
                    <button type="button" id="trigger" mix={popupTrigger(popup)}>
                      Filters
                    </button>
                  ) : null}
                  <div role="dialog" aria-label="Filters" mix={popupSurface(popup)}>
                    <input aria-label="Amount" />
                  </div>
                </div>
              )}
            />
          ) : null}
        </div>
      )
    }
    let { $, act } = mount(t, <App />)
    await until(() => $('#trigger')?.hasAttribute('aria-expanded') === true, 'the popup never ran')
    await act(() => $('#trigger')!.click())
    await frames()
    let surface = $('[role="dialog"]')!
    assert.equal(isShown(surface), true)

    show.trigger = false
    await act(rerender)
    await until(() => !isShown(surface), 'it stayed open without a trigger')
    assert.deepEqual(events.seen.at(-1), [false, 'trigger-removed'])

    show.trigger = true
    await act(rerender)
    await act(() => $('#trigger')!.click())
    await frames()
    assert.equal(isShown($('[role="dialog"]')), true)
    assert.equal(getOpenLayers(document).length, 1)

    show.popup = false
    await act(rerender)
    await frames()
    assert.equal($('[role="dialog"]'), null)
    assert.equal(getOpenLayers(document).length, 0)
    assert.equal(document.querySelector('[inert]'), null)
  })
})
