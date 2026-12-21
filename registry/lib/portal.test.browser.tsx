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

/** The time bound and polling pace this file's waits keep with `t.waitFor()`. */
const patience = { timeout: 3000, interval: 10 }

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
  /**
   * Once it settles, the surface moves only if `isUntouched` lets it, as a popup's content the server rendered does.
   * The surface's `data-guard` reads `pending` until then and `settled` once that decision has rendered.
   */
  guard?: Promise<unknown>
  /** The owner's and the following button's names, or `null` for no button after it (default to `Owner` and `After`). */
  names?: [owner: string, after: string | null]
  children?: RemixNode
}

/** An owner button, a surface declared after it that renders through the portal once the owner is in the document, and a button after both. */
function Surface(handle: Handle<SurfaceProps>) {
  let owner: HTMLElement | null = null
  let surface: HTMLElement | null = null
  let guarded = handle.props.guard !== undefined
  let untouched = !guarded
  let settled = false
  if (guarded) {
    void handle.props.guard!.then(() => {
      untouched = isUntouched(surface)
      settled = true
      void handle.update()
    })
  } else handle.queueTask(() => void handle.update())

  return () => {
    let { portaled = true, tabOrder = false, names = ['Owner', 'After'], children } = handle.props
    let target = portaled && untouched ? portalTarget(owner) : null
    return (
      <Fragment>
        <button type="button" mix={ref((node) => (owner = node))}>
          {names[0]}
        </button>
        <PopupPortal target={target} surface={() => surface} tabOrder={tabOrder}>
          <div
            data-surface
            data-guard={guarded ? (settled ? 'settled' : 'pending') : undefined}
            {...target?.inherited}
            mix={ref((node) => (surface = node))}
          >
            {children}
          </div>
        </PopupPortal>
        {names[1] === null ? null : <button type="button">{names[1]}</button>}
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

  it('moves Tab through a surface portaled outside the surface it is declared in, as if each sat where it is declared', async (t) => {
    mount(
      t,
      <Surface tabOrder>
        <button type="button">First</button>
        <Surface tabOrder names={['Inner owner', null]}>
          <button type="button">Inner</button>
        </Surface>
      </Surface>,
    )
    await t.waitFor(() => {
      assert.equal(button('Inner').closest('[data-surface]')?.parentElement, document.body)
      assert.equal(button('First').closest('[data-surface]')!.contains(button('Inner')), false)
    }, patience)

    button('Inner owner').focus()
    assert.equal(tab(), true)
    assert.equal(document.activeElement, button('Inner'))
    // Past the inner surface's last control, which is the outer one's last too, on to the page after the outer anchor.
    assert.equal(tab(), true)
    assert.equal(document.activeElement, button('After'))
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, button('Inner'))
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, button('Inner owner'))
    // Before the outer surface's first control, back to the owner before the outer anchor.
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

  it("counts a dropdown on the browser's default choice, its first enabled option, as untouched", (t) => {
    let fresh = surface(
      '<select>' +
        '<option disabled>Pick one</option>' +
        '<optgroup label="Retired" disabled><option>GBP</option></optgroup>' +
        '<optgroup label="Current"><option>EUR</option><option>USD</option></optgroup>' +
        '</select>',
    )
    t.after(() => fresh.remove())
    let select = fresh.querySelector('select')!
    assert.equal(select.value, 'EUR')
    assert.equal(isUntouched(fresh), true)

    select.value = 'USD'
    assert.equal(isUntouched(fresh), false)
    select.value = 'EUR'
    assert.equal(isUntouched(fresh), true)
    select.selectedIndex = -1
    assert.equal(isUntouched(fresh), false)

    // An option a div wraps inside a disabled group is disabled too.
    let wrapped = surface(
      '<select>' +
        '<optgroup label="Retired" disabled><div><option>GBP</option></div></optgroup>' +
        '<optgroup label="Current"><option>EUR</option><option>USD</option></optgroup>' +
        '</select>',
    )
    t.after(() => wrapped.remove())
    let wrappedSelect = wrapped.querySelector('select')!
    assert.equal(wrappedSelect.value, 'EUR')
    assert.equal(isUntouched(wrapped), true)
    wrappedSelect.value = 'USD'
    assert.equal(isUntouched(wrapped), false)
  })

  it('tells two options with the same value apart', (t) => {
    let fresh = surface(
      '<select><option value="net-30">Net 30</option><option value="net-30">Net 30 days</option></select>' +
        '<select><option value="eur">EUR</option><option value="eur" selected>Euro</option></select>',
    )
    t.after(() => fresh.remove())
    let [implicit, explicit] = fresh.querySelectorAll('select')
    assert.equal(isUntouched(fresh), true)

    implicit!.selectedIndex = 1
    assert.equal(isUntouched(fresh), false)
    implicit!.selectedIndex = 0
    explicit!.selectedIndex = 0
    assert.equal(isUntouched(fresh), false)
  })

  it('reads the last explicit default of a dropdown, also a disabled one, as its default', (t) => {
    let fresh = surface(
      '<select><option selected>EUR</option><option selected>USD</option><option>GBP</option></select>' +
        '<select><option>Pick one</option><option disabled selected>Archived</option></select>',
    )
    t.after(() => fresh.remove())
    let [twice, disabled] = fresh.querySelectorAll('select')
    assert.equal(twice!.value, 'USD')
    assert.equal(disabled!.value, 'Archived')
    assert.equal(isUntouched(fresh), true)

    twice!.selectedIndex = 0
    assert.equal(isUntouched(fresh), false)
    twice!.selectedIndex = 1
    disabled!.selectedIndex = 0
    assert.equal(isUntouched(fresh), false)
  })

  it('gives a multiple select and a list box no implicit choice', (t) => {
    let fresh = surface(
      '<select multiple><option>EUR</option><option>USD</option></select>' +
        '<select size="3"><option>EUR</option><option>USD</option></select>' +
        '<select multiple><option selected>EUR</option><option selected>USD</option></select>',
    )
    t.after(() => fresh.remove())
    let [multiple, listbox, chosen] = fresh.querySelectorAll('select')
    assert.equal(multiple!.selectedIndex, -1)
    assert.equal(listbox!.selectedIndex, -1)
    assert.equal(isUntouched(fresh), true)

    multiple!.options[0]!.selected = true
    assert.equal(isUntouched(fresh), false)
    multiple!.options[0]!.selected = false
    listbox!.selectedIndex = 0
    assert.equal(isUntouched(fresh), false)
    listbox!.selectedIndex = -1
    chosen!.options[1]!.selected = false
    assert.equal(isUntouched(fresh), false)
    chosen!.options[1]!.selected = true
    assert.equal(isUntouched(fresh), true)
  })

  it("moves a surface whose dropdown keeps the browser's default choice, and keeps one changed before the script ran where it is", async (t) => {
    let dropdown = (
      <select name="currency">
        <option disabled>Pick one</option>
        <optgroup label="Retired" disabled>
          <option>GBP</option>
        </optgroup>
        <option>EUR</option>
        <option>USD</option>
      </select>
    )
    let guardState = () => surfaceOf().getAttribute('data-guard')

    let untouchedGuard = Promise.withResolvers<void>()
    let untouched = mount(t, <Surface guard={untouchedGuard.promise}>{dropdown}</Surface>)
    assert.equal(guardState(), 'pending')
    assert.equal(untouched.container.contains(surfaceOf()), true)
    untouchedGuard.resolve()
    await t.waitFor(() => assert.ok(guardState() === 'settled', 'the guard lets the untouched surface move'), patience)
    assert.equal(surfaceOf().parentElement, document.body)
    assert.equal(surfaceOf().querySelector('select')!.value, 'EUR')
    untouched.cleanup()

    let changedGuard = Promise.withResolvers<void>()
    let { container } = mount(t, <Surface guard={changedGuard.promise}>{dropdown}</Surface>)
    let select = surfaceOf().querySelector('select')!
    select.value = 'USD'
    assert.equal(guardState(), 'pending')
    changedGuard.resolve()
    await t.waitFor(
      () => assert.ok(guardState() === 'settled', 'the guard keeps the changed surface in place'),
      patience,
    )
    assert.equal(container.contains(surfaceOf()), true)
    assert.equal(surfaceOf().querySelector('select'), select)
    assert.equal(select.value, 'USD')
  })
})
