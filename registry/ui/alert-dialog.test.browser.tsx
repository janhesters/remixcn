import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { getOpenLayers } from '#remixcn/lib/layer.ts'
import { mountMixins } from '../../test/mixin-mount.tsx'
import { alertDialog } from './alert-dialog.tsx'
import { button as look } from './button.tsx'
import { dialog, onDialogChange } from './dialog.tsx'
import type { DialogChangeReason, DialogContextProps } from './dialog.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(() => {
    result.cleanup()
    for (let layer of getOpenLayers(document)) layer.release()
  })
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

function key(target: Element, init: KeyboardEventInit) {
  let event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

function pressBackdrop(dialog: HTMLDialogElement) {
  let rect = dialog.getBoundingClientRect()
  let init = { bubbles: true, cancelable: true, composed: true, clientX: 2, clientY: Math.max(2, rect.top / 2) }
  dialog.dispatchEvent(new PointerEvent('pointerdown', { ...init, pointerId: 1, pointerType: 'mouse' }))
  dialog.dispatchEvent(new PointerEvent('pointerup', { ...init, pointerId: 1, pointerType: 'mouse' }))
  dialog.dispatchEvent(new MouseEvent('click', { ...init, detail: 1 }))
}

interface DeleteInvoiceProps extends Omit<DialogContextProps, 'role'> {
  onConfirm?: (event: Event) => void
  onOpenChange?: (open: boolean, reason: DialogChangeReason) => void
}

/** An alert dialog built from the mixins on authored elements, as a caller writes it. */
function DeleteInvoice(handle: Handle<DeleteInvoiceProps>) {
  return () => {
    let { onConfirm, onOpenChange, ...props } = handle.props

    return (
      <dialog.Context role="alertdialog" {...props}>
        <button mix={dialog.trigger()}>Delete invoice</button>
        <dialog
          mix={[
            alertDialog.content(),
            onDialogChange((event) => {
              if (event.target === event.currentTarget) onOpenChange?.(event.open, event.reason)
            }),
          ]}
        >
          <div mix={alertDialog.header()}>
            <h2 mix={dialog.title()}>Delete INV-0042?</h2>
            <p mix={dialog.description()}>
              Its reminders stop too. <a href="#reminders">See reminders</a>
            </p>
          </div>
          <div mix={alertDialog.footer()}>
            <button mix={[look({ variant: 'outline' }), dialog.close()]}>Keep invoice</button>
            <button
              mix={[look({ variant: 'destructive' }), alertDialog.action(), on('click', (event) => onConfirm?.(event))]}
            >
              Delete
            </button>
          </div>
        </dialog>
      </dialog.Context>
    )
  }
}

describe('Alert Dialog in the browser', () => {
  it('opens as a modal alertdialog with focus on the cancel button, before a link in its text', async (t) => {
    let { $, act } = mount(t, <DeleteInvoice />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Delete invoice').click())
    await nextFrame()
    assert.ok(native.matches(':modal'))
    assert.equal(native.getAttribute('role'), 'alertdialog')
    assert.equal(document.activeElement, button('Keep invoice'))
  })

  it('stays modal even when its Context asks for a dialog that is not', async (t) => {
    let { $, act } = mount(t, <DeleteInvoice modal={false} />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Delete invoice').click())
    await nextFrame()
    assert.ok(native.matches(':modal'))
  })

  it('starts on the focus you name instead of the cancel button', async (t) => {
    let { act } = mount(
      t,
      <dialog.Context role="alertdialog">
        <button mix={dialog.trigger()}>Rename</button>
        <dialog mix={alertDialog.content({ initialFocus: () => document.getElementById('name') })}>
          <h2 mix={dialog.title()}>Rename the reminder?</h2>
          <input id="name" aria-label="Name" />
          <button mix={dialog.close()}>Cancel</button>
        </dialog>
      </dialog.Context>,
    )

    await act(() => button('Rename').click())
    await nextFrame()
    assert.equal(document.activeElement?.id, 'name')
  })

  it("skips a disabled cancel button and a nested dialog's close button for the first focus", async (t) => {
    let { act } = mount(
      t,
      <dialog.Context role="alertdialog">
        <button mix={dialog.trigger()}>Archive invoice</button>
        <dialog mix={alertDialog.content()}>
          <h2 mix={dialog.title()}>Archive INV-0042?</h2>
          <button disabled mix={dialog.close()}>
            Not now
          </button>
          <button type="button">Archive</button>
          <dialog.Context>
            <dialog mix={dialog.surface()}>
              <button mix={dialog.close()}>Close details</button>
            </dialog>
          </dialog.Context>
        </dialog>
      </dialog.Context>,
    )

    await act(() => button('Archive invoice').click())
    await nextFrame()
    assert.equal(document.activeElement, button('Archive'))
  })

  it('separates confirm and cancel: only the action confirms, and only cancel closes the dialog by itself', async (t) => {
    let confirmed = 0
    let reasons: DialogChangeReason[] = []
    let { $, act } = mount(
      t,
      <DeleteInvoice onConfirm={() => confirmed++} onOpenChange={(_open, reason) => reasons.push(reason)} />,
    )
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Delete invoice').click())
    await act(() => button('Keep invoice').click())
    assert.equal(native.open, false)
    assert.equal(confirmed, 0)

    // As in Base UI, the action is a plain Button: the app decides when the dialog closes.
    await act(() => button('Delete invoice').click())
    await act(() => button('Delete').click())
    await nextFrame()
    assert.equal(native.open, true)
    assert.equal(confirmed, 1)
    assert.deepEqual(reasons, ['trigger-press', 'close-press', 'trigger-press'])
  })

  it('cancels on Escape and never confirms by closing', async (t) => {
    let confirmed = 0
    let reasons: DialogChangeReason[] = []
    let { $, act } = mount(
      t,
      <DeleteInvoice onConfirm={() => confirmed++} onOpenChange={(_open, reason) => reasons.push(reason)} />,
    )
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Delete invoice').click())
    await act(() => key(native, { key: 'Escape' }))
    assert.equal(native.open, false)
    assert.equal(confirmed, 0)
    assert.deepEqual(reasons, ['trigger-press', 'escape-key'])
  })

  it('ignores presses outside by default, and closes on them when you allow it', async (t) => {
    let { $, act } = mount(
      t,
      <div>
        <DeleteInvoice />
        <DeleteInvoice disablePointerDismissal={false} />
      </div>,
    )
    let [strict, lenient] = [...document.querySelectorAll('dialog')]
    let [first, second] = [...document.querySelectorAll('button')].filter(
      (element) => element.textContent === 'Delete invoice',
    )

    await act(() => first.click())
    await act(() => pressBackdrop(strict))
    assert.ok(strict.open)
    await act(() => button('Keep invoice', strict).click())

    await act(() => second.click())
    await act(() => pressBackdrop(lenient))
    assert.equal(lenient.open, false)
    assert.ok($('dialog'))
  })

  it('stays open while the confirmation runs, until its owner closes it', async (t) => {
    function Page(handle: Handle) {
      let open = false
      let status = ''
      return () => (
        <div>
          <DeleteInvoice
            open={open}
            onOpenChange={(next) => void ((open = next), handle.update())}
            onConfirm={() => {
              status = 'Deleting…'
              void handle.update()
            }}
          />
          <p role="status">{status}</p>
          <button type="button" mix={on('click', () => void ((open = false), (status = 'Deleted'), handle.update()))}>
            Finish
          </button>
        </div>
      )
    }

    let { $, act } = mount(t, <Page />)
    let native = $('dialog') as HTMLDialogElement

    await act(() => button('Delete invoice').click())
    await act(() => button('Delete').click())
    assert.ok(native.open)
    assert.equal($('[role="status"]')?.textContent, 'Deleting…')

    // The page finishes the work, as a response handler would.
    await act(() => {
      button('Finish').dispatchEvent(new MouseEvent('click', { bubbles: true }))
    })
    assert.equal(native.open, false)
  })

  it('ignores a held Enter or Space that began before the action had focus', async (t) => {
    let confirmed = 0
    let { act } = mount(t, <DeleteInvoice onConfirm={() => confirmed++} />)

    await act(() => button('Delete invoice').click())
    await nextFrame()
    let action = button('Delete')
    action.focus()

    assert.ok(key(action, { key: 'Enter', repeat: true }).defaultPrevented, 'a repeat from a key held elsewhere')
    assert.ok(key(action, { key: ' ', repeat: true }).defaultPrevented)
    assert.equal(key(action, { key: 'Enter' }).defaultPrevented, false, 'a fresh press on the action')
    assert.equal(key(action, { key: 'Enter', repeat: true }).defaultPrevented, false, 'held after a press on it')
    assert.equal(confirmed, 0)
  })

  /** The button Enter in a field of `form` presses, by the HTML standard: its first submit button. */
  function defaultButton(form: HTMLFormElement) {
    return [...form.elements].find(
      (element): element is HTMLButtonElement => element instanceof HTMLButtonElement && element.type === 'submit',
    )
  }

  it('lets a disabled submit button before a submit action keep Enter in a field from confirming', async (t) => {
    let submitters: string[] = []
    let { act } = mount(
      t,
      <form
        mix={on(
          'submit',
          (event) => void (event.preventDefault(), submitters.push(event.submitter?.textContent ?? '')),
        )}
      >
        <dialog.Context role="alertdialog" defaultOpen>
          <dialog mix={alertDialog.content()}>
            <h2 mix={dialog.title()}>Write off INV-0042?</h2>
            <input name="reason" aria-label="Reason" />
            <div mix={alertDialog.footer()}>
              <button mix={dialog.close()}>Cancel</button>
              <button type="submit" disabled hidden />
              <button type="submit" mix={alertDialog.action()}>
                Write off
              </button>
            </div>
          </dialog>
        </dialog.Context>
      </form>,
    )
    await act(() => {})
    let guard = defaultButton(document.querySelector('form')!)!

    // By the HTML standard, Enter in a field presses the default button, and a disabled one submits nothing.
    assert.equal(guard.textContent, '', 'the guard, not the action, is the default button')
    assert.equal(guard.disabled, true)
    assert.equal(getComputedStyle(guard).display, 'none')

    // Pressing the action itself confirms and submits through it, and leaves closing to the app.
    await act(() => button('Write off').click())
    assert.deepEqual(submitters, ['Write off'])
    assert.equal(document.querySelector('dialog')!.open, true)
  })

  it('closes only itself on Escape when it opened from a dialog', async (t) => {
    let { act } = mount(
      t,
      <dialog.Context>
        <button mix={dialog.trigger()}>Invoice</button>
        <dialog mix={dialog.content()}>
          <h2 mix={dialog.title()}>Invoice</h2>
          <DeleteInvoice />
        </dialog>
      </dialog.Context>,
    )
    let [outer, alert] = [...document.querySelectorAll('dialog')]

    await act(() => button('Invoice').click())
    await act(() => button('Delete invoice').click())
    await nextFrame()
    assert.ok(alert.matches(':modal'))
    assert.ok(alert.hasAttribute('data-nested'))

    await act(() => key(document.activeElement!, { key: 'Escape' }))
    await nextFrame()
    assert.equal(alert.open, false)
    assert.ok(outer.matches(':modal'))
    assert.equal(document.activeElement, button('Delete invoice'))
  })
})

// Browser tests run without theme.css, so the tokens the layout reads are set here.
const tokens = css({ '--spacing': '0.25rem', '--radius-md': '0.25rem' })

describe('Alert Dialog mixins on plain elements', () => {
  let within = (element: RemixNode) => <dialog.Context role="alertdialog">{element}</dialog.Context>

  it('makes a plain button the action: its slot on the server, its key guard in the browser, gone when removed', async (t) => {
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={alertDialog.action()}>Delete</button>, {
      server: true,
    })
    let { element } = mounted

    assert.equal(element.dataset.slot, 'alert-dialog-action')
    assert.equal(element.hasAttribute('command'), false)
    element.focus()
    assert.ok(key(element, { key: 'Enter', repeat: true }).defaultPrevented)

    await mounted.update({ element: <button>Delete</button> })
    assert.equal(mounted.element.hasAttribute('data-slot'), false)
    assert.equal(key(mounted.element, { key: 'Enter', repeat: true }).defaultPrevented, false)
  })

  it('makes a plain dialog the alert dialog with its look, size and role from the Context', async (t) => {
    let mounted = await mountMixins<HTMLDialogElement>(
      t,
      <dialog mix={alertDialog.content({ size: 'sm' })}>
        <button mix={dialog.close()}>Cancel</button>
      </dialog>,
      { within, server: true },
    )
    let { element } = mounted

    assert.equal(element.dataset.slot, 'alert-dialog-content')
    assert.equal(element.dataset.size, 'sm')
    assert.equal(element.getAttribute('role'), 'alertdialog')
    assert.equal(element.hasAttribute('data-server-rendered'), false, 'the browser took it over')

    await mounted.update({
      element: (
        <dialog mix={alertDialog.content()}>
          <button mix={dialog.close()}>Cancel</button>
        </dialog>
      ),
    })
    assert.equal(mounted.element.dataset.size, 'default')
  })

  it('gives plain elements the header, media and footer looks, with the title beside the media in a wide dialog', async (t) => {
    let mounted = await mountMixins<HTMLDivElement>(
      t,
      <div mix={alertDialog.header()}>
        <div mix={alertDialog.media()}>!</div>
        <h2 mix={dialog.title()}>Delete INV-0042?</h2>
        <p mix={dialog.description()}>Its reminders stop too.</p>
      </div>,
      {
        within: (element) => (
          <dialog.Context role="alertdialog" defaultOpen>
            <dialog mix={[alertDialog.content(), tokens]}>
              {element}
              <div mix={alertDialog.footer()}>
                <button mix={dialog.close()}>Cancel</button>
              </div>
            </dialog>
          </dialog.Context>
        ),
      },
    )
    await mounted.act(() => {})
    let { element } = mounted
    let title = element.querySelector('h2')!

    assert.equal(element.dataset.slot, 'alert-dialog-header')
    assert.equal(getComputedStyle(element).display, 'grid')
    assert.equal(document.querySelector('[data-slot="alert-dialog-media"]')?.textContent, '!')
    assert.equal(getComputedStyle(document.querySelector('[data-slot="alert-dialog-footer"]')!).display, 'flex')
    if (matchMedia('(min-width: 40rem)').matches) assert.equal(getComputedStyle(title).gridColumnStart, '2')
  })
})
