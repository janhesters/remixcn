import * as assert from 'remix/assert'
import { Fragment, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { isUntouched, PopupPortal, portalDestination, portalTarget, RemixPortal } from '#remixcn/lib/portal.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function wait(ms = 20) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function Theme(handle: Handle<{ value: string; children?: RemixNode }, { value: string }>) {
  let context = { value: handle.props.value }
  handle.context.set(context)
  return () => {
    context.value = handle.props.value
    return handle.props.children
  }
}

function ThemeName(handle: Handle) {
  return () => <span data-theme-name>{(handle.context.get(Theme) as { value: string } | undefined)?.value}</span>
}

interface SurfaceProps {
  portaled?: boolean
  tabOrder?: boolean
  children?: RemixNode
}

/** An owner button, a surface declared after it that renders through the portal once the owner is in the document, and a button after both. */
function Surface(handle: Handle<SurfaceProps>) {
  let owner: HTMLElement | null = null
  let surface: HTMLElement | null = null
  handle.queueTask(() => void handle.update())

  return () => {
    let { portaled = true, tabOrder = false, children } = handle.props
    let target = portaled ? portalTarget(owner) : null
    return (
      <Fragment>
        <button type="button" mix={ref((node) => (owner = node))}>
          Owner
        </button>
        <PopupPortal target={target} surface={() => surface} tabOrder={tabOrder}>
          <div data-surface {...target?.inherited} mix={ref((node) => (surface = node))}>
            {children}
          </div>
        </PopupPortal>
        <button type="button">After</button>
      </Fragment>
    )
  }
}

function surfaceOf() {
  let surface = document.querySelector<HTMLElement>('[data-surface]')
  assert.ok(surface, 'no surface')
  return surface
}

function button(name: string) {
  let found = [...document.querySelectorAll<HTMLElement>('button')].find((element) => element.textContent === name)
  assert.ok(found, `no ${name} button`)
  return found
}

/** Presses Tab on the focused element: the portal's listener moves focus, or leaves it to the browser. */
function tab(shift = false) {
  let event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: shift, bubbles: true, cancelable: true })
  ;(document.activeElement ?? document.body).dispatchEvent(event)
  return event.defaultPrevented
}

describe('Portal', () => {
  it("uses Remix 3.4.0's Portal", () => {
    assert.equal(typeof RemixPortal, 'function')
  })

  it('renders the surface into the body, where it still reads the context around its declaration', async (t) => {
    let { container } = mount(
      t,
      <Theme value="ledger">
        <Surface>
          <ThemeName />
        </Surface>
      </Theme>,
    )
    await wait()

    let surface = surfaceOf()
    assert.equal(surface.parentElement, document.body)
    assert.equal(container.contains(surface), false)
    assert.equal(surface.querySelector('[data-theme-name]')?.textContent, 'ledger')
    // A hidden anchor marks where it's declared, between the owner and the next button.
    let anchor = container.querySelector('[data-slot="portal-anchor"]')
    assert.ok(anchor instanceof HTMLElement && anchor.hidden)
    assert.equal(anchor.previousElementSibling?.textContent, 'Owner')
  })

  it('renders the surface in place without a target', async (t) => {
    let { container } = mount(t, <Surface portaled={false} />)
    await wait()

    assert.equal(container.contains(surfaceOf()), true)
    assert.equal(container.querySelector('[data-slot="portal-anchor"]'), null)
  })

  it('removes the surface and its markers when the caller unmounts', async (t) => {
    let { cleanup } = mount(t, <Surface />)
    await wait()
    assert.equal(surfaceOf().isConnected, true)
    let comments = () =>
      [...document.body.childNodes].filter((node) => node instanceof Comment && /rmx:portal/.test(node.data))

    assert.equal(comments().length, 2)
    cleanup()
    assert.equal(document.querySelector('[data-surface]'), null)
    assert.deepEqual(comments(), [])
  })

  it('keeps the surface inside a modal dialog around its owner, where it stays interactive', async (t) => {
    let { container } = mount(
      t,
      <dialog>
        <Surface>
          <button type="button">Inside</button>
        </Surface>
      </dialog>,
    )
    let dialog = container.querySelector('dialog')!
    dialog.showModal()
    t.after(() => dialog.close())
    await wait()

    assert.equal(surfaceOf().parentElement, dialog)
    button('Inside').focus()
    assert.equal(document.activeElement, button('Inside'))
  })

  it('keeps a surface opened from another popup inside it', async (t) => {
    let { container } = mount(
      t,
      <div popover="manual" data-parent>
        <Surface />
      </div>,
    )
    await wait()
    let parent = container.querySelector('[data-parent]')!

    assert.equal(surfaceOf().parentElement, parent)
    assert.equal(portalDestination(button('Owner')), parent)
  })

  it('keeps a surface inside the form around its owner, so its fields submit and reset with the form', async (t) => {
    let { container } = mount(
      t,
      <form>
        <Surface>
          <input name="due" defaultValue="2026-10-12" />
        </Surface>
      </form>,
    )
    await wait()
    let form = container.querySelector('form')!
    let field = surfaceOf().querySelector('input')!

    assert.equal(surfaceOf().parentElement, form)
    assert.equal(field.form, form)
    field.value = '2026-10-31'
    assert.equal(new FormData(form).get('due'), '2026-10-31')
    form.reset()
    assert.equal(field.value, '2026-10-12')
  })

  it('keeps a surface inside the region an app marks as its container', async (t) => {
    let { container } = mount(
      t,
      <section data-portal-container="">
        <div>
          <Surface />
        </div>
      </section>,
    )
    await wait()

    assert.equal(surfaceOf().parentElement, container.querySelector('section'))
  })

  it("takes the owner's text direction, language and theme where the body wouldn't give them", async (t) => {
    mount(
      t,
      <div dir="rtl" lang="ar" data-theme="dark">
        <Surface />
      </div>,
    )
    await wait()
    let surface = surfaceOf()

    assert.equal(surface.parentElement, document.body)
    assert.equal(surface.getAttribute('dir'), 'rtl')
    assert.equal(surface.getAttribute('lang'), 'ar')
    assert.equal(surface.getAttribute('data-theme'), 'dark')
    assert.equal(getComputedStyle(surface).direction, 'rtl')
  })

  it('leaves the theme and direction of the whole page to the page', async (t) => {
    let root = document.documentElement
    let before = root.getAttribute('data-theme')
    root.setAttribute('data-theme', 'dark')
    t.after(() => (before === null ? root.removeAttribute('data-theme') : root.setAttribute('data-theme', before)))
    mount(t, <Surface />)
    await wait()

    assert.equal(surfaceOf().hasAttribute('data-theme'), false)
    assert.equal(surfaceOf().hasAttribute('dir'), false)
  })

  it('moves Tab between the page and the surface as if it sat where it is declared', async (t) => {
    mount(
      t,
      <Surface tabOrder>
        <button type="button">First</button>
        <button type="button">Last</button>
      </Surface>,
    )
    await wait()

    button('Owner').focus()
    assert.equal(tab(), true)
    assert.equal(document.activeElement, button('First'))
    // Inside the surface, the browser moves on by itself.
    assert.equal(tab(), false)
    button('Last').focus()
    assert.equal(tab(), true)
    assert.equal(document.activeElement, button('After'))
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, button('Last'))
    button('First').focus()
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, button('Owner'))
  })

  it('leaves Tab to the browser while the surface is out of the tab order, and once it unmounts', async (t) => {
    let { cleanup } = mount(
      t,
      <Surface>
        <button type="button">First</button>
      </Surface>,
    )
    await wait()
    button('Owner').focus()
    assert.equal(tab(), false)
    cleanup()

    mount(
      t,
      <Surface tabOrder>
        <button type="button">First</button>
      </Surface>,
    )
    await wait()
    button('Owner').focus()
    assert.equal(tab(), true)
  })
})

describe('isUntouched', () => {
  function surface(html: string) {
    let element = document.createElement('div')
    element.innerHTML = html
    document.body.append(element)
    return element
  }

  it('lets a closed surface without focus or changed fields move, and keeps one in use', (t) => {
    let fresh = surface(
      '<input value="3"><textarea>Net 30</textarea><select><option>EUR</option><option selected>USD</option></select>',
    )
    t.after(() => fresh.remove())
    assert.equal(isUntouched(fresh), true)

    fresh.querySelector('input')!.value = '4'
    assert.equal(isUntouched(fresh), false)
    fresh.querySelector('input')!.value = '3'
    fresh.querySelector('select')!.selectedIndex = 0
    assert.equal(isUntouched(fresh), false)
    fresh.querySelector('select')!.selectedIndex = 1

    fresh.querySelector('textarea')!.focus()
    assert.equal(isUntouched(fresh), false)
    fresh.querySelector('textarea')!.blur()

    fresh.setAttribute('popover', 'manual')
    fresh.showPopover()
    assert.equal(isUntouched(fresh), false)
    fresh.hidePopover()
    assert.equal(isUntouched(fresh), true)
    assert.equal(isUntouched(null), true)
  })
})
