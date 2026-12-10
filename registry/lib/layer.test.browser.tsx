import * as assert from 'remix/assert'
import { on, ref } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { anchorPosition } from '#remixcn/lib/anchor-position.ts'
import { focusScope } from '#remixcn/lib/focus-scope.ts'
import { containsComposed, dismissableLayer, getLayerBranch, getOpenLayers, openLayer } from '#remixcn/lib/layer.ts'
import { modal } from '#remixcn/lib/modal.ts'
import type { DismissReason, Layer, LayerOptions } from '#remixcn/lib/layer.ts'

/** Adds a fixed box at the given position, so presses can land on it by coordinates. */
function box(t: TestContext, name: string, left: number, top: number, parent: Element = document.body) {
  let element = document.createElement('div')
  element.dataset.name = name
  element.tabIndex = -1
  element.style.cssText = `position: fixed; left: ${left}px; top: ${top}px; width: 60px; height: 40px`
  parent.append(element)
  t.after(() => element.remove())
  return element
}

function track(t: TestContext, element: HTMLElement, options: Partial<LayerOptions> = {}) {
  let dismissed: DismissReason[] = []
  let layer = openLayer(element, { ...options, onDismiss: (request) => dismissed.push(request.reason) })
  t.after(() => layer.release())
  return { layer, dismissed }
}

function center(element: Element) {
  let rect = element.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

function pointer(type: string, target: Element, at: { clientX: number; clientY: number }, pointerType = 'mouse') {
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      composed: true,
      pointerId: 1,
      isPrimary: true,
      pointerType,
      ...at,
    }),
  )
}

/** A press that starts on `down` and ends on `up`, with the click on their common ancestor, as browsers do. */
function press(down: Element, up: Element = down, pointerType = 'mouse') {
  pointer('pointerdown', down, center(down), pointerType)
  // Touch pointers stay captured to the element they started on.
  pointer('pointerup', pointerType === 'touch' ? down : up, center(up), pointerType)
  let common: Element | null = down
  while (common && !common.contains(up)) common = common.parentElement
  common!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...center(up) }))
}

function escape(target: Element = document.body, init: KeyboardEventInit = {}) {
  let event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

describe('openLayer', () => {
  it('dismisses only the topmost layer on Escape and prevents the native close', (t) => {
    let parent = box(t, 'parent', 0, 0)
    let child = box(t, 'child', 100, 0, parent)
    let a = track(t, parent)
    let b = track(t, child)

    assert.equal(b.layer.parent, a.layer)
    assert.ok(b.layer.isTopmost())
    assert.ok(escape(child).defaultPrevented)
    assert.deepEqual([a.dismissed, b.dismissed], [[], ['escape-key']])

    b.layer.release()
    assert.ok(a.layer.isTopmost())
    escape()
    assert.deepEqual(a.dismissed, ['escape-key'])
  })

  it('treats a later sibling layer as topmost', (t) => {
    let a = track(t, box(t, 'a', 0, 0))
    let b = track(t, box(t, 'b', 100, 0))

    assert.equal(b.layer.parent, null)
    escape()
    assert.deepEqual([a.dismissed, b.dismissed], [[], ['escape-key']])
  })

  it('leaves an Escape the content handled, and stops at a topmost layer that ignores Escape', (t) => {
    let parent = box(t, 'parent', 0, 0)
    let a = track(t, parent)
    let b = track(t, box(t, 'child', 100, 0, parent), { dismissOnEscape: false })
    let input = document.createElement('input')
    parent.append(input)
    input.addEventListener('keydown', (event) => event.preventDefault())

    escape(input)
    escape()
    assert.deepEqual([a.dismissed, b.dismissed], [[], []])
  })

  it('leaves an input method its Escape, also when Safari ends the composition first and sends key code 229', (t) => {
    let element = box(t, 'popup', 0, 0)
    let { dismissed } = track(t, element)
    let input = document.createElement('input')
    element.append(input)

    let composing = escape(input, { isComposing: true })
    let safari = escape(input, { keyCode: 229 })
    assert.deepEqual(dismissed, [], 'the candidates close, not the layer')
    assert.equal(composing.defaultPrevented, false)
    assert.equal(safari.defaultPrevented, false)

    assert.ok(escape(input).defaultPrevented)
    assert.deepEqual(dismissed, ['escape-key'])
  })

  it('dismisses every layer a press lands outside of, topmost first', (t) => {
    let outside = box(t, 'outside', 300, 300)
    let parent = box(t, 'parent', 0, 0)
    let child = box(t, 'child', 100, 0, parent)
    let order: string[] = []
    openLayer(parent, { onDismiss: () => order.push('parent') })
    openLayer(child, { onDismiss: () => order.push('child') })
    t.after(() => getOpenLayers(document).forEach((layer) => layer.release()))

    press(child)
    assert.deepEqual(order, [])
    press(parent)
    assert.deepEqual(order, ['child'])
    press(outside)
    assert.deepEqual(order, ['child', 'child', 'parent'])
  })

  it('dismisses a parallel layer when the press lands in another layer', (t) => {
    let a = track(t, box(t, 'a', 0, 0))
    let b = track(t, box(t, 'b', 100, 0))

    press(a.layer.element)
    assert.deepEqual([a.dismissed, b.dismissed], [[], ['outside-press']])
  })

  it('ignores presses dragged out of or into a layer', (t) => {
    let outside = box(t, 'outside', 300, 300)
    let a = track(t, box(t, 'a', 0, 0))
    let b = track(t, box(t, 'b', 100, 0))

    press(a.layer.element, outside)
    press(outside, b.layer.element)
    press(b.layer.element, a.layer.element)
    assert.deepEqual([a.dismissed, b.dismissed], [[], []])
  })

  it('ignores a touch that scrolls instead of tapping', (t) => {
    let outside = box(t, 'outside', 300, 300)
    let { dismissed } = track(t, box(t, 'a', 0, 0))

    pointer('pointerdown', outside, center(outside), 'touch')
    pointer('pointercancel', outside, center(outside), 'touch')
    outside.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))
    assert.deepEqual(dismissed, [])

    press(outside, outside, 'touch')
    assert.deepEqual(dismissed, ['outside-press'])
  })

  it("dismisses once on a tap that lifts outside, also without the click WebKit leaves out where the page isn't clickable", (t) => {
    let outside = box(t, 'outside', 300, 300)
    let { dismissed } = track(t, box(t, 'a', 0, 0))

    pointer('pointerdown', outside, center(outside), 'touch')
    pointer('pointerup', outside, center(outside), 'touch')
    assert.deepEqual(dismissed, ['outside-press'])

    // Where the page is clickable, the click follows and changes nothing more.
    outside.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))
    assert.deepEqual(dismissed, ['outside-press'])
  })

  it("keeps a tap that dismisses a modal layer from reaching the control below, but lets a non-modal one's through", (t) => {
    for (let modal of [true, false]) {
      let control = document.createElement('button')
      control.style.cssText = 'position: fixed; left: 300px; top: 300px; width: 60px; height: 40px'
      document.body.append(control)
      let reached: string[] = []
      for (let type of ['mousedown', 'mouseup', 'click']) control.addEventListener(type, () => reached.push(type))
      let layer = openLayer(box(t, 'a', 0, 0), { modal, onDismiss: () => layer.release() })

      pointer('pointerdown', control, center(control), 'touch')
      pointer('pointerup', control, center(control), 'touch')
      assert.deepEqual(getOpenLayers(document), [])
      let compatibility = ['mousedown', 'mouseup', 'click'].map((type) => {
        let event = new MouseEvent(type, { bubbles: true, cancelable: true, detail: 1, ...center(control) })
        control.dispatchEvent(event)
        return event.defaultPrevented
      })
      assert.deepEqual(reached, modal ? [] : ['mousedown', 'mouseup', 'click'], `modal: ${modal}`)
      assert.deepEqual(compatibility, [modal, modal, modal], `modal: ${modal}`)

      // The next tap is the user's own again.
      reached = []
      press(control, control, 'touch')
      assert.deepEqual(reached, ['click'], `modal: ${modal}`)
      control.remove()
    }
  })

  it('lets a tap on an element a modal layer keeps usable reach it, as a menubar beside its menu', (t) => {
    let bar = box(t, 'bar', 300, 300)
    bar.style.width = '160px'
    let control = document.createElement('button')
    control.style.cssText = 'width: 60px; height: 40px'
    bar.append(control)
    let reached: string[] = []
    for (let type of ['mousedown', 'mouseup', 'click']) control.addEventListener(type, () => reached.push(type))
    // The layer decides presses on the control itself, here keeping the layer open.
    let { dismissed } = track(t, box(t, 'a', 0, 0), {
      modal: true,
      keep: () => [bar],
      dismissOnOutsidePress: (target) => !control.contains(target),
    })

    pointer('pointerdown', control, center(control), 'touch')
    pointer('pointerup', control, center(control), 'touch')
    for (let type of ['mousedown', 'mouseup', 'click']) {
      control.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, detail: 1, ...center(control) }))
    }
    assert.deepEqual(dismissed, [])
    assert.deepEqual(reached, ['mousedown', 'mouseup', 'click'])

    // A tap elsewhere in what it keeps still dismisses it as a press outside, and reaches the page.
    reached = []
    pointer('pointerdown', bar, { clientX: 430, clientY: 320 }, 'touch')
    pointer('pointerup', bar, { clientX: 430, clientY: 320 }, 'touch')
    let click = new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, clientX: 430, clientY: 320 })
    bar.dispatchEvent(click)
    assert.deepEqual(dismissed, ['outside-press'])
    assert.equal(click.defaultPrevented, false)
  })

  it('lets a key press through after a tap that dismissed a modal layer without a click, as in WebKit', (t) => {
    let control = document.createElement('button')
    control.style.cssText = 'position: fixed; left: 300px; top: 300px; width: 60px; height: 40px'
    document.body.append(control)
    t.after(() => control.remove())
    let clicks = 0
    control.addEventListener('click', () => clicks++)
    let layer = openLayer(box(t, 'a', 0, 0), { modal: true, onDismiss: () => layer.release() })

    pointer('pointerdown', document.body, { clientX: 5, clientY: 300 }, 'touch')
    pointer('pointerup', document.body, { clientX: 5, clientY: 300 }, 'touch')
    assert.deepEqual(getOpenLayers(document), [])

    // Enter on a focused button clicks it without a pointer.
    control.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
    assert.equal(clicks, 1)
  })

  it('ignores the click of a press that began before the layer opened', (t) => {
    let outside = box(t, 'outside', 300, 300)
    pointer('pointerdown', outside, center(outside))
    let { dismissed } = track(t, box(t, 'a', 0, 0))
    pointer('pointerup', outside, center(outside))
    outside.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))

    assert.deepEqual(dismissed, [])
  })

  it('applies a press only to the layers open when it began, also when another layer was open', (t) => {
    let outside = box(t, 'outside', 300, 300)
    let first = track(t, box(t, 'a', 0, 0))
    pointer('pointerdown', outside, center(outside))
    let second = track(t, box(t, 'b', 100, 0))
    pointer('pointerup', outside, center(outside))
    outside.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1, ...center(outside) }))

    assert.deepEqual([first.dismissed, second.dismissed], [['outside-press'], []])
  })

  it('counts the trigger as inside and accepts keyboard clicks outside', (t) => {
    let trigger = box(t, 'trigger', 300, 0)
    let button = document.createElement('button')
    document.body.append(button)
    t.after(() => button.remove())
    let { dismissed } = track(t, box(t, 'a', 0, 0), { trigger: () => trigger })

    press(trigger)
    assert.deepEqual(dismissed, [])
    button.click()
    assert.deepEqual(dismissed, ['outside-press'])
  })

  it('lets a predicate keep presses on chosen outside elements', (t) => {
    let toast = box(t, 'toast', 300, 0)
    let outside = box(t, 'outside', 300, 300)
    let { dismissed } = track(t, box(t, 'a', 0, 0), {
      dismissOnOutsidePress: (target) => !target.closest('[data-name=toast]'),
    })

    press(toast)
    assert.deepEqual(dismissed, [])
    press(outside)
    assert.deepEqual(dismissed, ['outside-press'])
  })

  it('shields layers below a modal layer from outside presses', (t) => {
    let outside = box(t, 'outside', 300, 300)
    let below = track(t, box(t, 'below', 0, 0))
    let modal = track(t, box(t, 'modal', 100, 0), { modal: true })

    press(outside)
    assert.deepEqual([below.dismissed, modal.dismissed], [[], ['outside-press']])
  })

  it('dismisses a modal dialog on a backdrop press, but not on presses inside its box', (t) => {
    let dialog = document.createElement('dialog')
    dialog.style.cssText = 'width: 100px; height: 60px; padding: 0'
    let button = document.createElement('button')
    dialog.append(button)
    document.body.append(dialog)
    t.after(() => dialog.remove())
    dialog.showModal()
    let { dismissed } = track(t, dialog, { modal: true })

    let rect = dialog.getBoundingClientRect()
    let inside = { clientX: rect.left + 5, clientY: rect.top + 5 }
    let backdrop = { clientX: 5, clientY: 5 }
    for (let at of [inside, backdrop]) {
      pointer('pointerdown', dialog, at)
      pointer('pointerup', dialog, at)
      dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1, ...at }))
    }
    assert.deepEqual(dismissed, ['outside-press'])

    let cancel = new Event('cancel', { cancelable: true })
    dialog.dispatchEvent(cancel)
    assert.ok(cancel.defaultPrevented)
    assert.deepEqual(dismissed, ['outside-press', 'close-request'])
    assert.ok(dialog.open)
  })

  it('dismisses child layers when their parent goes away', (t) => {
    let parent = box(t, 'parent', 0, 0)
    let trigger = document.createElement('button')
    parent.append(trigger)
    let a = track(t, parent)
    let b = track(t, box(t, 'submenu', 100, 0), { trigger })

    assert.equal(b.layer.parent, a.layer)
    a.layer.release()
    assert.deepEqual(b.dismissed, ['parent-dismissed'])
    assert.equal(b.layer.parent, null)
  })

  it('stops listening once the last layer is released', (t) => {
    let outside = box(t, 'outside', 300, 300)
    let { layer, dismissed } = track(t, box(t, 'a', 0, 0))
    layer.release()

    assert.deepEqual(getOpenLayers(document), [])
    assert.equal(escape().defaultPrevented, false)
    press(outside)
    assert.deepEqual(dismissed, [])
  })
})

describe('dismissableLayer', () => {
  function Popover(handle: Handle<{ open: boolean; onDismiss: (reason: DismissReason) => void }>) {
    return () => (
      <div
        data-popover
        mix={dismissableLayer({
          open: handle.props.open,
          onDismiss: (request) => handle.props.onDismiss(request.reason),
        })}
      />
    )
  }

  it('joins the stack while open and leaves it when closed or unmounted while open', async (t) => {
    let reasons: DismissReason[] = []
    let onDismiss = (reason: DismissReason) => reasons.push(reason)
    let { $, act, root, cleanup } = render(<Popover open onDismiss={onDismiss} />)
    t.after(cleanup)
    let layers: readonly Layer[] = getOpenLayers(document)

    assert.equal(layers.length, 1)
    assert.equal(layers[0].element, $('[data-popover]'))
    escape()
    assert.deepEqual(reasons, ['escape-key'])

    await act(() => root.render(<Popover open={false} onDismiss={onDismiss} />))
    assert.equal(getOpenLayers(document).length, 0)

    await act(() => root.render(<Popover open onDismiss={onDismiss} />))
    assert.equal(getOpenLayers(document).length, 1)
    await act(() => root.render(<div />))
    assert.equal(getOpenLayers(document).length, 0)
    assert.equal(escape().defaultPrevented, false)
  })
})

describe('composed overlays', () => {
  function nextFrame() {
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  }

  // A modal dialog with a nested popover, built only from the helpers.
  function Page(handle: Handle) {
    let dialogOpen = false
    let popoverOpen = false
    let dialog: HTMLDialogElement | null = null
    let popoverTrigger: HTMLElement | null = null

    function setDialog(open: boolean) {
      dialogOpen = open
      if (!open) popoverOpen = false
      handle.queueTask(() => (open ? dialog?.showModal() : dialog?.close()))
      void handle.update()
    }

    function setPopover(open: boolean) {
      popoverOpen = open
      void handle.update()
    }

    return () => (
      <main>
        <button type="button" data-open-dialog mix={on('click', () => setDialog(true))}>
          Open dialog
        </button>
        <dialog
          mix={[
            ref((node) => (dialog = node as HTMLDialogElement)),
            dismissableLayer({ open: dialogOpen, modal: true, onDismiss: () => setDialog(false) }),
            focusScope({ open: dialogOpen }),
            modal({ open: dialogOpen }),
          ]}
        >
          <button
            type="button"
            data-open-popover
            mix={[ref((node) => (popoverTrigger = node as HTMLElement)), on('click', () => setPopover(true))]}
          >
            Options
          </button>
          {popoverOpen && (
            <div
              popover="manual"
              mix={[
                ref((node) => (node as HTMLElement).showPopover()),
                dismissableLayer({ trigger: () => popoverTrigger, onDismiss: () => setPopover(false) }),
                focusScope(),
                anchorPosition({ anchor: () => popoverTrigger, align: 'start' }),
              ]}
            >
              <button type="button">Rename</button>
            </div>
          )}
        </dialog>
      </main>
    )
  }

  it('closes the nested popover first, returns focus step by step, and restores the page', async (t) => {
    let { $, act, cleanup } = render(<Page />)
    t.after(cleanup)
    let openDialog = $('[data-open-dialog]') as HTMLButtonElement
    openDialog.focus()

    await act(() => openDialog.click())
    await nextFrame()
    let dialog = $('dialog') as HTMLDialogElement
    assert.ok(dialog.matches(':modal'))
    assert.equal(document.activeElement?.textContent, 'Options')
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')

    await act(() => ($('[data-open-popover]') as HTMLButtonElement).click())
    await nextFrame()
    assert.equal(document.activeElement?.textContent, 'Rename')
    assert.equal(($('[popover]') as HTMLElement).dataset.side, 'bottom')
    assert.equal(getOpenLayers(document).length, 2)

    await act(() => escape(document.activeElement!))
    await nextFrame()
    assert.equal($('[popover]'), null)
    assert.ok(dialog.open)
    assert.equal(document.activeElement?.textContent, 'Options')

    await act(() => escape(document.activeElement!))
    await nextFrame()
    assert.equal(dialog.open, false)
    assert.equal(document.activeElement, openDialog)
    assert.equal(getOpenLayers(document).length, 0)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
  })
})

describe('getLayerBranch', () => {
  it('lists a layer with the layers it owns, also elsewhere in the page, and keeps that branch once it leaves', (t) => {
    let parent = box(t, 'parent', 0, 0)
    let trigger = box(t, 'trigger', 0, 0, parent)
    let child = box(t, 'child', 100, 0)
    let grandchild = box(t, 'grandchild', 200, 0)
    let other = box(t, 'other', 300, 0)
    let a = track(t, parent)
    let b = track(t, child, { trigger })
    let c = track(t, grandchild, { trigger: child })
    track(t, other)
    assert.deepEqual(getLayerBranch(parent), [parent, child, grandchild])
    assert.deepEqual(getLayerBranch(child), [child, grandchild])
    assert.deepEqual(getLayerBranch(other), [other])

    a.layer.release()
    assert.deepEqual(getLayerBranch(parent), [parent, child, grandchild], 'the branch it had as it left')
    b.layer.release()
    c.layer.release()
    assert.deepEqual(getLayerBranch(document.createElement('div')).length, 1)
  })

  it('reads containment through shadow roots', (t) => {
    let host = box(t, 'host', 0, 0)
    let root = host.attachShadow({ mode: 'open' })
    root.innerHTML = '<button>Inside</button>'
    assert.equal(containsComposed(host, root.querySelector('button')), true)
    assert.equal(containsComposed(root.querySelector('button')!, host), false)
  })
})
