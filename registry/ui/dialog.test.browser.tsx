import { on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { focusScope } from '#remixcn/lib/focus-scope.ts'
import { dismissableLayer, getOpenLayers } from '#remixcn/lib/layer.ts'
import { mountMixins } from '../../test/mixin-mount.tsx'
import { dialog, onDialogChange, onDialogChangeComplete } from './dialog.tsx'
import type { DialogChangeEvent, DialogChangeReason, DialogContextProps } from './dialog.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(() => {
    result.cleanup()
    for (let layer of getOpenLayers(document)) layer.release()
  })
  // A dialog may render through dialog.Portal into the body, so look in the whole document.
  return { ...result, $: (selector: string) => document.querySelector(selector) }
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function button(name: string, root: ParentNode = document) {
  let found = [...root.querySelectorAll('button')].find((element) => element.textContent?.trim() === name)
  assert.ok(found instanceof HTMLButtonElement, `no button named ${name}`)
  return found
}

function focused() {
  return document.activeElement?.textContent?.trim() ?? document.activeElement?.tagName
}

function escape(target: Element = document.activeElement ?? document.body) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
}

/** A press at a point, as a browser sends it: pointerdown, pointerup, then click on the element under the point. */
function pressAt(target: Element, clientX: number, clientY: number) {
  let init = { bubbles: true, cancelable: true, composed: true, clientX, clientY, pointerId: 1, isPrimary: true }
  target.dispatchEvent(new PointerEvent('pointerdown', { ...init, pointerType: 'mouse' }))
  target.dispatchEvent(new PointerEvent('pointerup', { ...init, pointerType: 'mouse' }))
  target.dispatchEvent(new MouseEvent('click', { ...init, detail: 1 }))
}

/** A press on a modal dialog's backdrop: the dialog element is the target, the point lies outside its box. */
function pressBackdrop(native: HTMLDialogElement) {
  let rect = native.getBoundingClientRect()
  pressAt(native, Math.max(1, rect.left / 2), Math.max(1, rect.top / 2))
}

interface InvoiceDialogProps extends DialogContextProps {
  label?: string
  extra?: RemixNode
  /** Renders the dialog through dialog.Portal. */
  portal?: boolean
  /** Hears the dialog's own change proposals, not a nested dialog's. */
  onChange?: (event: DialogChangeEvent) => void
  onComplete?: (open: boolean) => void
}

/** A dialog built from the mixins on authored elements, as a caller writes it, with a named close button in the corner. */
function InvoiceDialog(handle: Handle<InvoiceDialogProps>) {
  return () => {
    let { label = 'Edit invoice', extra, portal, onChange, onComplete, ...props } = handle.props
    let surface = (
      <dialog
        mix={[
          dialog.content(),
          onDialogChange((event) => {
            if (event.target === event.currentTarget) onChange?.(event)
          }),
          onDialogChangeComplete((event) => {
            if (event.target === event.currentTarget) onComplete?.(event.open)
          }),
        ]}
      >
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Edit invoice</h2>
          <p mix={dialog.description()}>Change the due date of INV-0042.</p>
        </div>
        <label>
          Due date <input name="due" defaultValue="2026-11-30" />
        </label>
        {extra}
        <div mix={dialog.footer()}>
          <button mix={dialog.close()}>Cancel</button>
        </div>
        <button mix={dialog.close({ corner: true })}>Close</button>
      </dialog>
    )

    return (
      <dialog.Context {...props}>
        <button mix={dialog.trigger()}>{label}</button>
        {portal ? <dialog.Portal>{surface}</dialog.Portal> : surface}
      </dialog.Context>
    )
  }
}

describe('Dialog in the browser', () => {
  it('opens as a modal dialog, focuses the first field, and closes on Escape with focus back on the trigger', async (t) => {
    let changes: Array<[boolean, DialogChangeReason]> = []
    let { $, act } = mount(
      t,
      <main>
        <button type="button">Before</button>
        <InvoiceDialog onChange={(event) => changes.push([event.open, event.reason])} />
      </main>,
    )
    let trigger = button('Edit invoice')
    let native = $('dialog') as HTMLDialogElement
    trigger.focus()

    await act(() => trigger.click())
    await nextFrame()
    assert.ok(native.matches(':modal'))
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.ok(native.hasAttribute('data-open'))
    assert.equal((document.activeElement as HTMLInputElement).name, 'due')
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden', 'the page stops scrolling')
    button('Before').focus()
    assert.equal((document.activeElement as HTMLInputElement).name, 'due', 'the page behind is inert')

    await act(() => escape())
    await nextFrame()
    assert.equal(native.open, false)
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.equal(document.activeElement, trigger)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
    assert.deepEqual(changes, [
      [true, 'trigger-press'],
      [false, 'escape-key'],
    ])
  })

  it('wraps Tab and Shift+Tab inside a modal dialog, and leaves Tab alone in one that is not modal', async (t) => {
    let tab = (shiftKey = false) => {
      let event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })
      document.activeElement!.dispatchEvent(event)
      return event.defaultPrevented
    }
    let { act } = mount(
      t,
      <div>
        <InvoiceDialog />
        <InvoiceDialog modal={false} label="Preview invoice" />
      </div>,
    )
    let [modalDialog, nonModal] = [...document.querySelectorAll('dialog')]

    await act(() => button('Edit invoice').click())
    await nextFrame()
    button('Close', modalDialog).focus()
    assert.equal(tab(), true)
    assert.equal((document.activeElement as HTMLInputElement).name, 'due')
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, button('Close', modalDialog))
    await act(() => escape())

    await act(() => button('Preview invoice').click())
    await nextFrame()
    button('Close', nonModal).focus()
    assert.equal(tab(), false)
  })

  it('follows a change of modal while open, with the trap, focus and scroll lock, and still returns focus', async (t) => {
    let tab = () => {
      let event = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
      document.activeElement!.dispatchEvent(event)
      return event.defaultPrevented
    }
    let reasons: DialogChangeReason[] = []
    let { $, act, root } = mount(t, <InvoiceDialog onChange={(event) => reasons.push(event.reason)} />)
    let native = $('dialog') as HTMLDialogElement
    let trigger = button('Edit invoice')

    await act(() => trigger.click())
    await nextFrame()
    let close = button('Close', native)
    close.focus()
    assert.equal(tab(), true, 'a modal dialog wraps Tab')
    close.focus()

    await act(() => root.render(<InvoiceDialog modal={false} onChange={(event) => reasons.push(event.reason)} />))
    assert.ok(native.open)
    assert.equal(native.matches(':modal'), false)
    assert.equal(document.activeElement, close, 'focus stays where it was')
    assert.equal(tab(), false, 'a dialog that is not modal leaves Tab to the browser')
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')

    await act(() => root.render(<InvoiceDialog modal onChange={(event) => reasons.push(event.reason)} />))
    assert.ok(native.matches(':modal'))
    assert.equal(document.activeElement, close)
    assert.equal(tab(), true, 'the newly modal dialog wraps Tab again')
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')

    await act(() => escape())
    await nextFrame()
    assert.equal(native.open, false)
    assert.equal(document.activeElement, trigger)
    assert.deepEqual(reasons, ['trigger-press', 'escape-key'], 'switching never closed it')
  })

  it('closes from its close buttons and from a press on the backdrop, but not from a press inside', async (t) => {
    let reasons: DialogChangeReason[] = []
    let { $, act } = mount(t, <InvoiceDialog onChange={(event) => reasons.push(event.reason)} />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Edit invoice').click())
    await act(() => pressAt($('input')!, 10, 10))
    assert.ok(native.open, 'a press inside keeps it open')
    await act(() => button('Cancel').click())
    assert.equal(native.open, false)

    await act(() => button('Edit invoice').click())
    await act(() => button('Close', native).click())
    assert.equal(native.open, false)

    await act(() => button('Edit invoice').click())
    await act(() => pressBackdrop(native))
    assert.equal(native.open, false)
    assert.deepEqual(reasons, [
      'trigger-press',
      'close-press',
      'trigger-press',
      'close-press',
      'trigger-press',
      'outside-press',
    ])
  })

  it('keeps open on backdrop presses with disablePointerDismissal, and still closes on Escape', async (t) => {
    let { $, act } = mount(t, <InvoiceDialog disablePointerDismissal />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Edit invoice').click())
    await act(() => pressBackdrop(native))
    assert.ok(native.open)
    await act(() => escape(native))
    assert.equal(native.open, false)
  })

  it('follows a controlled open prop, and opens or closes only when its owner renders the change', async (t) => {
    let requests: Array<[boolean, DialogChangeReason]> = []

    function Owner(handle: Handle<{ accept: boolean }>) {
      let open = false
      return () => (
        <div>
          <button type="button" mix={on('click', () => void ((open = !open), handle.update()))}>
            Toggle from outside
          </button>
          <InvoiceDialog
            open={open}
            onChange={(event) => {
              requests.push([event.open, event.reason])
              if (!handle.props.accept) return
              open = event.open
              void handle.update()
            }}
          />
        </div>
      )
    }

    let { $, act, root } = mount(t, <Owner accept={false} />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Edit invoice').click())
    assert.equal(native.open, false, 'the owner kept it closed')

    await act(() => button('Toggle from outside').click())
    assert.ok(native.matches(':modal'))
    await act(() => escape(native))
    assert.ok(native.open, 'the owner kept it open')

    await act(() => root.render(<Owner accept />))
    await act(() => escape(native))
    assert.equal(native.open, false)
    assert.deepEqual(requests, [
      [true, 'trigger-press'],
      [false, 'escape-key'],
      [false, 'escape-key'],
    ])
  })

  it('keeps its state when a listener cancels the change', async (t) => {
    let { $, act } = mount(t, <InvoiceDialog onChange={(event) => !event.open && event.preventDefault()} />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Edit invoice').click())
    await act(() => escape(native))
    await act(() => button('Cancel').click())
    assert.ok(native.open)
  })

  it('lets the trigger cancel its own opening with preventDefault', async (t) => {
    let { $, act } = mount(
      t,
      <dialog.Context>
        <button mix={[on('click', (event) => event.preventDefault()), dialog.trigger()]}>Locked</button>
        <dialog mix={dialog.content()}>
          <h2 mix={dialog.title()}>Locked</h2>
        </dialog>
      </dialog.Context>,
    )

    await act(() => button('Locked').click())
    assert.equal(($('dialog') as HTMLDialogElement).open, false)
  })

  it('opens from any of its triggers and returns focus to the one that opened it, also where a click leaves focus elsewhere', async (t) => {
    let { $, act } = mount(
      t,
      <dialog.Context>
        <button mix={dialog.trigger()}>From the list</button>
        <button mix={dialog.trigger()}>From the toolbar</button>
        <dialog mix={dialog.content()}>
          <h2 mix={dialog.title()}>Reminder</h2>
          <button mix={dialog.close()}>Done</button>
        </dialog>
      </dialog.Context>,
    )
    let toolbar = button('From the toolbar')

    // WebKit doesn't focus a button on click, so focus stays where it was.
    button('From the list').focus()
    await act(() => toolbar.click())
    await nextFrame()
    assert.equal(focused(), 'Done')
    assert.equal(toolbar.getAttribute('aria-expanded'), 'true')
    await act(() => button('Done').click())
    await nextFrame()
    assert.equal(document.activeElement, toolbar)
    assert.equal(($('dialog') as HTMLDialogElement).open, false)
  })

  for (let change of ['removed', 'disabled'] as const) {
    it(`returns focus to a neighbor when the trigger was ${change} while open`, async (t) => {
      function Page(handle: Handle) {
        let changed = false
        return () => (
          <main>
            <button type="button">Before</button>
            <dialog.Context>
              {changed && change === 'removed' ? null : (
                <button disabled={changed && change === 'disabled'} mix={dialog.trigger()}>
                  Archive
                </button>
              )}
              <dialog mix={dialog.content()}>
                <h2 mix={dialog.title()}>Archive</h2>
                <button type="button" mix={on('click', () => void ((changed = true), handle.update()))}>
                  Change trigger
                </button>
              </dialog>
            </dialog.Context>
          </main>
        )
      }

      let { $, act } = mount(t, <Page />)
      let native = $('dialog') as HTMLDialogElement

      await act(() => button('Archive').click())
      await act(() => button('Change trigger').click())
      await act(() => escape(native))
      await nextFrame()
      assert.equal(native.open, false)
      assert.equal(focused(), 'Before')
    })
  }

  it('focuses the dialog itself when a touch opened it, so no virtual keyboard opens', async (t) => {
    let { $, act } = mount(t, <InvoiceDialog />)
    let trigger = button('Edit invoice')
    let native = $('dialog') as HTMLDialogElement

    await act(() => {
      trigger.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))
      trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }))
    })
    await nextFrame()
    assert.equal(document.activeElement, native)
  })

  it('works beside the page when it is not modal, and closes when focus leaves it', async (t) => {
    let reasons: DialogChangeReason[] = []
    let { $, act } = mount(
      t,
      <main>
        <button type="button">Page action</button>
        <InvoiceDialog modal={false} onChange={(event) => reasons.push(event.reason)} />
      </main>,
    )
    let native = $('dialog') as HTMLDialogElement
    let trigger = button('Edit invoice')

    await act(() => trigger.click())
    await nextFrame()
    assert.ok(native.open)
    assert.equal(native.matches(':modal'), false)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden', 'the page keeps scrolling')
    assert.equal(button('Page action').closest('[inert]'), null)

    await act(() => trigger.click())
    assert.equal(native.open, false, 'its trigger toggles it')

    await act(() => trigger.click())
    await nextFrame()
    await act(() => button('Page action').focus())
    assert.equal(native.open, false)

    await act(() => trigger.click())
    await act(() => pressAt(button('Page action'), 1, 1))
    assert.equal(native.open, false)
    assert.deepEqual(reasons, [
      'trigger-press',
      'trigger-press',
      'trigger-press',
      'focus-out',
      'trigger-press',
      'outside-press',
    ])
  })

  it('closes the inner of two nested dialogs first, and closes the inner one with the outer', async (t) => {
    let inner: Array<[boolean, DialogChangeReason]> = []

    // The owner closes both dialogs from inside the inner one, such as after deleting the invoice.
    function Page(handle: Handle) {
      let open = false
      return () => (
        <dialog.Context open={open}>
          <button mix={dialog.trigger()}>Invoice</button>
          <dialog
            mix={[
              dialog.content(),
              onDialogChange((event) => {
                if (event.target === event.currentTarget) void ((open = event.open), handle.update())
              }),
            ]}
          >
            <h2 mix={dialog.title()}>Invoice</h2>
            <dialog.Context>
              <button mix={dialog.trigger()}>Delete</button>
              <dialog mix={[dialog.content(), onDialogChange((event) => void inner.push([event.open, event.reason]))]}>
                <h2 mix={dialog.title()}>Delete invoice?</h2>
                <button mix={dialog.close()}>Keep</button>
                <button type="button" mix={on('click', () => void ((open = false), handle.update()))}>
                  Delete and close
                </button>
              </dialog>
            </dialog.Context>
          </dialog>
        </dialog.Context>
      )
    }

    let { act } = mount(t, <Page />)
    let [outer, nested] = [...document.querySelectorAll('dialog')]

    await act(() => button('Invoice').click())
    await act(() => button('Delete').click())
    await nextFrame()
    assert.ok(nested.matches(':modal'))
    assert.ok(nested.hasAttribute('data-nested'))
    assert.equal(outer.hasAttribute('data-nested'), false)
    assert.equal(focused(), 'Keep')

    await act(() => escape())
    await nextFrame()
    assert.ok(outer.matches(':modal'))
    assert.equal(nested.open, false)
    assert.equal(focused(), 'Delete')

    await act(() => button('Delete').click())
    await act(() => pressBackdrop(nested))
    assert.equal(nested.open, false, 'a press on the inner backdrop closes only the inner dialog')
    assert.ok(outer.open)

    await act(() => button('Delete').click())
    await act(() => button('Delete and close').click())
    await act(() => {})
    await nextFrame()
    assert.equal(outer.open, false)
    assert.equal(nested.open, false)
    assert.deepEqual(inner.at(-1), [false, 'parent-dismissed'])
    assert.equal(document.activeElement, button('Invoice'))
  })

  it('closes a popover inside it before itself', async (t) => {
    function Menu(handle: Handle) {
      let open = false
      let trigger: HTMLElement | null = null
      return () => (
        <div>
          <button
            type="button"
            mix={[ref((node) => (trigger = node)), on('click', () => void ((open = true), handle.update()))]}
          >
            Options
          </button>
          {open ? (
            <div
              popover="manual"
              mix={[
                ref((node) => node.showPopover()),
                dismissableLayer({ trigger: () => trigger, onDismiss: () => void ((open = false), handle.update()) }),
                focusScope(),
              ]}
            >
              <button type="button">Duplicate</button>
            </div>
          ) : null}
        </div>
      )
    }

    let { $, act } = mount(t, <InvoiceDialog extra={<Menu />} />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Edit invoice').click())
    await nextFrame()
    button('Options').focus()
    await act(() => button('Options').click())
    await nextFrame()
    assert.equal(focused(), 'Duplicate')

    await act(() => escape())
    await nextFrame()
    assert.equal($('[popover]'), null)
    assert.ok(native.open)
    assert.equal(focused(), 'Options')

    await act(() => button('Options').click())
    await nextFrame()
    await act(() => button('Duplicate').focus())
    assert.ok(native.open, 'focus in a popover it owns stays inside')
    await act(() => escape())
    await act(() => escape())
    assert.equal(native.open, false)
  })

  it('ends in the last state after rapid opening and closing', async (t) => {
    let { $, act } = mount(t, <InvoiceDialog />)
    let native = $('dialog') as HTMLDialogElement
    let trigger = button('Edit invoice')

    await act(() => {
      trigger.click()
    })
    for (let round = 0; round < 3; round++) {
      await act(() => button('Cancel').click())
      await act(() => trigger.click())
    }
    // Let the close events of the earlier closings arrive.
    await nextFrame()
    assert.ok(native.matches(':modal'))
    assert.equal(getOpenLayers(document).length, 1)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')

    await act(() => button('Cancel').click())
    await nextFrame()
    assert.equal(native.open, false)
    assert.equal(getOpenLayers(document).length, 0)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
  })

  it('cleans up when it unmounts while open', async (t) => {
    function Page(handle: Handle) {
      let shown = true
      return () => (
        <main>
          <button type="button" mix={on('click', () => void ((shown = false), handle.update()))}>
            Hide
          </button>
          {shown ? <InvoiceDialog defaultOpen /> : null}
        </main>
      )
    }

    let { $, act } = mount(t, <Page />)
    await act(() => {})
    await nextFrame()
    let native = $('dialog') as HTMLDialogElement
    assert.ok(native.matches(':modal'))
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')

    await act(() => {
      native.close()
      // The page itself hides the dialog, from code outside it.
      button('Hide').click()
    })
    await nextFrame()
    assert.equal($('dialog'), null)
    assert.equal(getOpenLayers(document).length, 0)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
  })

  it('follows a native close, such as a form with method="dialog", and lets a controlled owner keep it open', async (t) => {
    let reasons: DialogChangeReason[] = []
    let completed: boolean[] = []
    let { $, act } = mount(
      t,
      <dialog.Context defaultOpen>
        <button mix={dialog.trigger()}>Terms</button>
        <dialog
          mix={[
            dialog.content(),
            onDialogChange((event) => void reasons.push(event.reason)),
            onDialogChangeComplete((event) => void completed.push(event.open)),
          ]}
        >
          <h2 mix={dialog.title()}>Terms</h2>
          <form method="dialog">
            <button type="submit">Accept</button>
          </form>
        </dialog>
      </dialog.Context>,
    )
    await act(() => {})
    await nextFrame()
    let native = $('dialog') as HTMLDialogElement
    assert.ok(native.matches(':modal'))
    assert.deepEqual(completed, [true])

    await act(() => button('Accept').click())
    await new Promise((resolve) => setTimeout(resolve, 20))
    await act(() => {})
    await nextFrame()
    assert.equal(native.open, false)
    assert.deepEqual(reasons, ['none'])
    assert.deepEqual(completed, [true, false], 'the closing completes once')

    await act(() => button('Terms').click())
    await nextFrame()
    assert.ok(native.matches(':modal'))
    assert.deepEqual(completed, [true, false, true], 'the next opening completes')

    let kept: boolean[] = []
    function Owner(handle: Handle<{ accept: boolean }>) {
      let open = true
      return () => (
        <InvoiceDialog
          open={open}
          extra={
            <form method="dialog">
              <button type="submit">Skip</button>
            </form>
          }
          onChange={(event) => {
            if (!handle.props.accept) return
            open = event.open
            void handle.update()
          }}
          onComplete={(open) => void kept.push(open)}
        />
      )
    }

    let owner = mount(t, <Owner accept={false} />)
    await owner.act(() => {})
    await nextFrame()
    let required = [...document.querySelectorAll('dialog')].at(-1)!
    assert.deepEqual(kept, [true])

    await owner.act(() => button('Skip').click())
    await new Promise((resolve) => setTimeout(resolve, 20))
    await owner.act(() => {})
    await nextFrame()
    assert.ok(required.matches(':modal'), 'the owner kept it open, so it opens again')
    assert.deepEqual(kept, [true], 'a declined closing completes nothing, and the reopening nothing new')

    await owner.act(() => owner.root.render(<Owner accept />))
    await owner.act(() => button('Skip').click())
    await new Promise((resolve) => setTimeout(resolve, 20))
    await owner.act(() => {})
    await nextFrame()
    assert.equal(required.open, false)
    assert.deepEqual(kept, [true, false], 'the accepted closing completes once')
  })

  it('keeps its open state while its children change, and reports when an opening or closing finished', async (t) => {
    let completed: boolean[] = []

    function Page(handle: Handle) {
      let step = 1
      return () => (
        <dialog.Context>
          <button mix={dialog.trigger()}>Wizard</button>
          <dialog mix={[dialog.content(), onDialogChangeComplete((event) => void completed.push(event.open))]}>
            <h2 mix={dialog.title()}>Step {step}</h2>
            {step === 1 ? (
              <button type="button" mix={on('click', () => void ((step = 2), handle.update()))}>
                Next
              </button>
            ) : (
              <label>
                Reference <input name="reference" />
              </label>
            )}
          </dialog>
        </dialog.Context>
      )
    }

    let { $, act } = mount(t, <Page />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Wizard').click())
    await act(() => button('Next').click())
    assert.ok(native.matches(':modal'))
    assert.equal($('h2')?.textContent, 'Step 2')
    assert.ok($('input[name="reference"]'))

    await act(() => escape(native))
    await nextFrame()
    assert.deepEqual(completed, [true, false])
  })

  it('reports each opening and closing once, after the finite motion of the dialog and its backdrop alone', async (t) => {
    let sheet = new CSSStyleSheet()
    sheet.replaceSync(`
      @keyframes test-turn { to { rotate: 1turn } }
      dialog[data-motion] { transition: opacity 30s, display 30s allow-discrete, overlay 30s allow-discrete }
      dialog[data-motion]::backdrop { transition: opacity 60s, display 60s allow-discrete, overlay 60s allow-discrete }
      [data-spinner] { display: inline-block; animation: test-turn 1s linear infinite }
      [data-unrelated] { display: inline-block; animation: test-turn 90s linear 1 }
    `)
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
    t.after(() => (document.adoptedStyleSheets = document.adoptedStyleSheets.filter((current) => current !== sheet)))
    let completed: boolean[] = []
    let { $, act } = mount(
      t,
      <dialog.Context>
        <button mix={dialog.trigger()}>Export</button>
        <dialog
          data-motion=""
          mix={[dialog.content(), onDialogChangeComplete((event) => void completed.push(event.open))]}
        >
          <h2 mix={dialog.title()}>Exporting invoices</h2>
          <span data-spinner="">Working</span>
          <span data-unrelated="">Queued</span>
        </dialog>
      </dialog.Context>,
    )
    let native = $('dialog') as HTMLDialogElement
    // WebKit names the pseudo-element of a ::backdrop effect "".
    let motion = (pseudoElement: string | null) =>
      native.getAnimations({ subtree: true }).filter((animation) => {
        let effect = animation.effect as KeyframeEffect
        return (
          effect.target === native &&
          (effect.pseudoElement === '' ? '::backdrop' : effect.pseudoElement) === pseudoElement
        )
      })
    let tick = () => new Promise((resolve) => setTimeout(resolve, 20))

    await act(() => button('Export').click())
    await nextFrame()
    assert.ok(motion('::backdrop').length > 0, 'the backdrop fades in')
    for (let animation of motion(null)) animation.finish()
    await tick()
    assert.deepEqual(completed, [], 'the backdrop still moves')
    for (let animation of motion('::backdrop')) animation.finish()
    await tick()
    assert.deepEqual(completed, [true], 'the spinner and the child animation hold nothing')

    await act(() => escape(native))
    await nextFrame()
    for (let animation of [...motion(null), ...motion('::backdrop')]) animation.cancel()
    await tick()
    assert.deepEqual(completed, [true, false], 'canceled transitions end the closing')

    await act(() => button('Export').click())
    await nextFrame()
    for (let animation of [...motion(null), ...motion('::backdrop')]) animation.finish()
    await tick()
    await act(() => escape(native))
    // Firefox plays no exit on a closing <dialog>, so its closing ends at once and the reopening reports again.
    let exiting = motion(null).length > 0
    await act(() => button('Export').click())
    await nextFrame()
    for (let animation of [...motion(null), ...motion('::backdrop')]) animation.finish()
    await tick()
    let reopened = exiting ? [true, false, true] : [true, false, true, false, true]
    assert.deepEqual(completed, reopened, 'a reopening during the exit reports nothing new')
    await act(() => escape(native))
    await nextFrame()
    for (let animation of [...motion(null), ...motion('::backdrop')]) animation.finish()
    await tick()
    assert.deepEqual(completed, [...reopened, false])
  })

  it("runs the caller's mixins and attributes on the native dialog", async (t) => {
    let node: HTMLDialogElement | undefined
    let { $ } = mount(
      t,
      <dialog.Context>
        <dialog data-test="custom" mix={[ref((element) => (node = element)), dialog.content()]}>
          <h2 mix={dialog.title()}>Custom</h2>
        </dialog>
      </dialog.Context>,
    )

    assert.equal(node, $('dialog'))
    assert.equal(node?.dataset.test, 'custom')
  })
})

// Remix reports an error in a mixin's task with console.error, and goes on.
function recordErrors(t: TestContext) {
  let errors: string[] = []
  let report = console.error
  console.error = (...args) => void errors.push(args.join(' '))
  t.after(() => void (console.error = report))
  return errors
}

describe('Dialog removed as it changes in the browser', () => {
  it('leaves without an error when its owner swaps it out in the render that mounted it', async (t) => {
    let errors = recordErrors(t)
    function Responsive(handle: Handle) {
      let wide = false
      handle.queueTask(() => {
        wide = true
        void handle.update()
      })
      return () =>
        wide ? (
          <p>Wide</p>
        ) : (
          <dialog.Context>
            <dialog mix={dialog.surface()}>Narrow</dialog>
          </dialog.Context>
        )
    }
    let { act, $ } = mount(t, <Responsive />)
    await act(() => {})
    await nextFrame()
    assert.equal($('dialog'), null)
    assert.deepEqual(errors, [], errors.join('\n'))
  })

  it('leaves without an error when its owner removes it as the browser closes it', async (t) => {
    let errors = recordErrors(t)
    function Owner(handle: Handle) {
      let open = true
      return () =>
        open ? (
          <dialog.Context open>
            <dialog
              mix={[
                dialog.surface(),
                onDialogChange((event) => {
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              <button type="button">Inside</button>
            </dialog>
          </dialog.Context>
        ) : null
    }
    let { act, $ } = mount(t, <Owner />)
    await act(() => {})
    await nextFrame()
    let element = $('dialog') as HTMLDialogElement
    assert.ok(element.open)
    await act(() => element.close())
    await nextFrame()
    assert.equal($('dialog'), null)
    assert.deepEqual(errors, [], errors.join('\n'))
  })
})

describe('Dialog through the portal in the browser', () => {
  it('renders at the end of the body with its context, and keeps the direction, language and theme around it', async (t) => {
    let { act } = mount(
      t,
      <main data-theme="dark" dir="rtl" lang="ar">
        <InvoiceDialog portal />
        <button type="button">After</button>
      </main>,
    )
    let native = document.querySelector('dialog') as HTMLDialogElement
    let main = document.querySelector('main') as HTMLElement

    assert.equal(native.parentElement, document.body, 'it renders in the body')
    assert.equal(main.contains(native), false)
    assert.equal(main.querySelector('[data-slot="portal-anchor"]')?.hasAttribute('hidden'), true)
    assert.deepEqual([native.dir, native.lang, native.dataset.theme], ['rtl', 'ar', 'dark'])
    // The title and description read the root's ids through the portal.
    let title = native.querySelector('h2') as HTMLElement
    assert.equal(native.getAttribute('aria-labelledby'), title.id)
    assert.equal(button('Edit invoice').getAttribute('aria-controls'), native.id)

    await act(() => button('Edit invoice').click())
    await nextFrame()
    assert.ok(native.matches(':modal'))
    assert.equal((document.activeElement as HTMLInputElement).name, 'due')
    await act(() => escape())
    await nextFrame()
    assert.equal(native.open, false)
    assert.equal(document.activeElement, button('Edit invoice'))
  })

  it('stays inside the form around it, whose submit and reset still reach its field', async (t) => {
    let { act } = mount(
      t,
      <form>
        <input name="client" defaultValue="Acme Labs" />
        <InvoiceDialog portal />
      </form>,
    )
    let form = document.querySelector('form') as HTMLFormElement
    let native = document.querySelector('dialog') as HTMLDialogElement
    assert.equal(native.parentElement, form)

    await act(() => button('Edit invoice').click())
    let due = native.querySelector('input') as HTMLInputElement
    due.value = '2026-12-31'
    assert.deepEqual(
      [...new FormData(form)],
      [
        ['client', 'Acme Labs'],
        ['due', '2026-12-31'],
      ],
    )
    form.reset()
    assert.equal(due.value, '2026-11-30')
  })

  it('renders a nested dialog inside the dialog around it', async (t) => {
    let { act } = mount(
      t,
      <dialog.Context>
        <button mix={dialog.trigger()}>Invoice</button>
        <dialog.Portal>
          <dialog mix={dialog.content()}>
            <h2 mix={dialog.title()}>Invoice</h2>
            <dialog.Context>
              <button mix={dialog.trigger()}>Delete</button>
              <dialog.Portal>
                <dialog mix={dialog.content()}>
                  <h2 mix={dialog.title()}>Delete invoice?</h2>
                  <button mix={dialog.close()}>Keep</button>
                </dialog>
              </dialog.Portal>
            </dialog.Context>
          </dialog>
        </dialog.Portal>
      </dialog.Context>,
    )
    let [outer, nested] = [...document.querySelectorAll('dialog')]
    assert.equal(outer.parentElement, document.body)
    assert.equal(nested.parentElement, outer)

    await act(() => button('Invoice').click())
    await act(() => button('Delete').click())
    await nextFrame()
    assert.ok(nested.matches(':modal'))
    assert.equal(focused(), 'Keep')
    await act(() => escape())
    await nextFrame()
    assert.equal(nested.open, false)
    assert.ok(outer.matches(':modal'))
    assert.equal(focused(), 'Delete')
  })

  it('moves Tab from a dialog that is not modal to the page after where it is declared', async (t) => {
    let reasons: DialogChangeReason[] = []
    let { act } = mount(
      t,
      <main>
        <InvoiceDialog portal modal={false} onChange={(event) => reasons.push(event.reason)} />
        <button type="button">After</button>
      </main>,
    )
    let native = document.querySelector('dialog') as HTMLDialogElement
    assert.equal(native.parentElement, document.body)

    await act(() => button('Edit invoice').click())
    await nextFrame()
    // The corner Close button is its last stop.
    button('Close', native).focus()
    let tab = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true })
    await act(() => document.activeElement!.dispatchEvent(tab))
    assert.ok(tab.defaultPrevented)
    assert.equal(focused(), 'After')
    assert.equal(native.open, false)
    assert.deepEqual(reasons, ['trigger-press', 'focus-out'])
  })

  it('opens one that starts open only once it renders in the portal', async (t) => {
    let completed: boolean[] = []
    mount(
      t,
      <main>
        <InvoiceDialog portal defaultOpen onComplete={(open) => completed.push(open)} />
      </main>,
    )
    let native = document.querySelector('dialog') as HTMLDialogElement
    assert.equal(native.parentElement, document.body)
    assert.equal(document.querySelectorAll('dialog').length, 1)
    assert.ok(native.matches(':modal'))
    await nextFrame()
    assert.equal((document.activeElement as HTMLInputElement).name, 'due')
    assert.deepEqual(completed, [true])
  })

  it('mounts the contents of a dialog the browser renders first only once, in its destination', async (t) => {
    let mounts: Array<Element | null> = []
    let removed = 0
    let probe = (
      <span
        mix={ref((node, signal) => {
          mounts.push(node.closest('dialog')?.parentElement ?? null)
          signal.addEventListener('abort', () => removed++)
        })}
      />
    )
    let { act } = mount(
      t,
      <form>
        <InvoiceDialog portal extra={probe} />
      </form>,
    )
    let form = document.querySelector('form') as HTMLFormElement

    assert.deepEqual(mounts, [form], 'it mounts once, at the end of the form around it')
    assert.equal(removed, 0)
    await act(() => button('Edit invoice').click())
    await nextFrame()
    assert.ok((document.querySelector('dialog') as HTMLDialogElement).matches(':modal'))
    assert.deepEqual([mounts.length, removed], [1, 0])
  })

  it('removes the dialog and its anchor when it unmounts', async (t) => {
    let { root } = mount(t, <InvoiceDialog portal />)
    assert.ok(document.querySelector('dialog'))
    root.render(null)
    root.flush()
    assert.equal(document.querySelector('dialog'), null)
    assert.equal(document.querySelector('[data-slot="portal-anchor"]'), null)
  })
})

describe('Dialog mixins on plain elements', () => {
  let within = (element: RemixNode) => <dialog.Context>{element}</dialog.Context>

  it('makes a plain button a trigger that the server wires natively and the browser takes over', async (t) => {
    let proposals: Array<[boolean, DialogChangeReason, EventTarget | undefined]> = []
    let cancel = true
    let { element, act } = await mountMixins<HTMLButtonElement>(
      t,
      <button
        mix={[
          dialog.trigger(),
          onDialogChange((event) => {
            proposals.push([event.open, event.reason, event.trigger])
            if (cancel) event.preventDefault()
          }),
        ]}
      >
        Open
      </button>,
      { within, server: true },
    )

    assert.equal(element.type, 'button')
    assert.equal(element.dataset.slot, 'dialog-trigger')
    assert.equal(element.getAttribute('aria-haspopup'), 'dialog')
    assert.equal(element.getAttribute('command'), 'show-modal')
    assert.equal(element.getAttribute('commandfor'), element.getAttribute('aria-controls'))

    // Without a dialog in the document, the proposal starts at the trigger, and a listener may cancel it.
    await act(() => element.click())
    assert.equal(element.getAttribute('aria-expanded'), 'false')
    cancel = false
    await act(() => element.click())
    assert.equal(element.getAttribute('aria-expanded'), 'true')
    assert.ok(element.hasAttribute('data-popup-open'))
    assert.deepEqual(proposals, [
      [true, 'trigger-press', element],
      [true, 'trigger-press', element],
    ])
  })

  it('makes a plain button a close button, and moves it to the corner only on request', async (t) => {
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={dialog.close()}>Close</button>, {
      within,
      server: true,
    })
    let { element } = mounted

    assert.equal(element.type, 'button')
    assert.equal(element.getAttribute('command'), 'close')
    assert.equal(element.hasAttribute('data-corner'), false)
    assert.equal(getComputedStyle(element).position, 'static')

    await mounted.update({ element: <button mix={dialog.close({ corner: true })}>Close</button> })
    assert.ok(mounted.element.hasAttribute('data-corner'))
    assert.equal(getComputedStyle(mounted.element).position, 'absolute')

    await mounted.update({ element: <button mix={dialog.close()}>Close</button> })
    assert.equal(mounted.element.hasAttribute('data-corner'), false)
    assert.equal(getComputedStyle(mounted.element).position, 'static')
  })

  it('makes a plain dialog the surface without a look, and lets go of the page when it is removed while open', async (t) => {
    let completed: boolean[] = []
    let mounted = await mountMixins<HTMLDialogElement>(
      t,
      <dialog mix={[dialog.surface(), onDialogChangeComplete((event) => void completed.push(event.open))]}>
        <button type="button">Inside</button>
      </dialog>,
      { within: (element) => <dialog.Context defaultOpen>{element}</dialog.Context>, server: true },
    )
    await mounted.act(() => {})
    await nextFrame()
    let { element } = mounted

    assert.equal(element.dataset.slot, 'dialog-surface')
    assert.equal(element.getAttribute('class'), null, 'dialog.surface() brings no look')
    assert.equal(element.hasAttribute('data-server-rendered'), false, 'the browser took it over')
    assert.ok(element.matches(':modal'))
    assert.equal(focused(), 'Inside')
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')
    assert.equal(getOpenLayers(document).length, 1)
    assert.deepEqual(completed, [true])

    await mounted.unmount()
    await nextFrame()
    assert.equal(getOpenLayers(document).length, 0)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
  })

  it('lets go of the page when dialog.surface() is removed from an open modal dialog that stays mounted', async (t) => {
    let outside = document.createElement('button')
    outside.textContent = 'Outside'
    document.body.append(outside)
    t.after(() => outside.remove())
    let within = (element: RemixNode) => <dialog.Context defaultOpen>{element}</dialog.Context>
    let mounted = await mountMixins<HTMLDialogElement>(
      t,
      <dialog mix={dialog.surface()}>
        <button type="button">Inside</button>
      </dialog>,
      { within },
    )
    await mounted.act(() => {})
    await nextFrame()
    let host = mounted.element
    assert.ok(host.matches(':modal'))

    await mounted.update({
      element: (
        <dialog>
          <button type="button">Inside</button>
        </dialog>
      ),
    })
    await nextFrame()
    assert.equal(mounted.element, host, 'the same dialog stays mounted')
    assert.equal(host.hasAttribute('data-slot'), false)
    assert.equal(host.matches(':modal'), false)
    outside.focus()
    assert.equal(document.activeElement, outside, 'focus moves back to the page')
    assert.equal(getOpenLayers(document).length, 0)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
  })
})
