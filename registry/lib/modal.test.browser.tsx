import * as assert from 'remix/assert'
import { ref } from 'remix/component'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { inertOthers, lockScroll, modal } from '#remixcn/lib/modal.ts'

import { openFrame } from '../../test/frame.ts'

const root = document.documentElement

function makeScrollable(t: TestContext) {
  let spacer = document.createElement('div')
  spacer.style.height = '3000px'
  document.body.append(spacer)
  t.after(() => {
    spacer.remove()
    scrollTo(0, 0)
  })
}

/** <main> with two sections, a popup inside the second, and an <aside>. */
function page(t: TestContext) {
  let main = document.createElement('main')
  main.innerHTML =
    '<section data-a><button>A</button></section><section data-b><div data-popup></div><p>B</p></section>'
  let aside = document.createElement('aside')
  aside.setAttribute('inert', '')
  document.body.append(main, aside)
  t.after(() => {
    main.remove()
    aside.remove()
  })
  let $ = (selector: string) => document.querySelector(selector)!
  return { main, aside, $, popup: $('[data-popup]') as HTMLElement }
}

function inertNames() {
  return [...document.querySelectorAll('[inert]')].map(
    (element) =>
      element.tagName.toLowerCase() + (element.getAttributeNames().find((name) => name.startsWith('data-')) ?? ''),
  )
}

describe('lockScroll', () => {
  it('stops page scrolling until the last lock is released, then restores the styles and position', (t) => {
    makeScrollable(t)
    root.style.setProperty('overflow-y', 'scroll', 'important')
    t.after(() => root.style.removeProperty('overflow-y'))
    scrollTo(0, 200)
    let style = root.getAttribute('style')

    let unlockFirst = lockScroll()
    let unlockSecond = lockScroll()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    assert.equal(scrollY, 200)

    unlockFirst()
    unlockFirst()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    unlockSecond()
    assert.equal(root.getAttribute('style'), style)
    assert.equal(scrollY, 200)
  })

  it("holds over the app's important rules and gives them back", (t) => {
    makeScrollable(t)
    let app = new CSSStyleSheet()
    // theme.css declares the layers first, so an app's own rules stay below the lock.
    app.replaceSync(
      '@layer base, rmx, app; @layer app { html { overflow-y: scroll !important } } html { overflow-x: auto !important }',
    )
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, app]
    root.style.setProperty('overflow-y', 'scroll')
    t.after(() => {
      root.style.removeProperty('overflow-y')
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== app)
    })
    scrollTo(0, 200)
    let style = root.getAttribute('style')

    let unlockFirst = lockScroll()
    let unlockSecond = lockScroll()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    assert.equal(scrollY, 200)

    unlockFirst()
    unlockFirst()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    unlockSecond()
    assert.equal(root.getAttribute('style'), style)
    assert.equal(getComputedStyle(root).overflowY, 'scroll')
    assert.ok(document.adoptedStyleSheets.includes(app), "the app's own sheets stay")
    assert.equal(scrollY, 200)
  })

  it("holds while an update replaces <html>'s style attribute, and keeps the new styles once released", (t) => {
    makeScrollable(t)
    let style = root.getAttribute('style')
    t.after(() => (style === null ? root.removeAttribute('style') : root.setAttribute('style', style)))
    scrollTo(0, 150)
    let unlock = lockScroll()

    // A Remix frame reload writes <html>'s attributes as the server rendered them.
    root.setAttribute('style', 'overflow-y: auto; scroll-padding-top: 2rem')
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    assert.equal(getComputedStyle(root).overscrollBehaviorY, 'contain')

    unlock()
    assert.equal(getComputedStyle(root).overflowY, 'auto')
    assert.equal(root.style.scrollPaddingTop, '2rem')
    assert.equal(scrollY, 150)
  })

  it('holds while an update writes an important overflow on <html>, and gives back the latest one', async (t) => {
    makeScrollable(t)
    let style = root.getAttribute('style')
    t.after(() => (style === null ? root.removeAttribute('style') : root.setAttribute('style', style)))
    root.setAttribute('style', 'overflow-y: auto !important')
    let unlock = lockScroll()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')

    root.setAttribute('style', 'overflow-y: scroll !important; scroll-padding-top: 2rem')
    await Promise.resolve()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')

    unlock()
    assert.equal(root.style.getPropertyValue('overflow-y'), 'scroll')
    assert.equal(root.style.getPropertyPriority('overflow-y'), 'important')
    assert.equal(root.style.scrollPaddingTop, '2rem')
    assert.equal(getComputedStyle(root).overflowY, 'scroll')

    root.setAttribute('style', 'overflow-y: scroll !important')
    let again = lockScroll()
    root.setAttribute('style', 'overflow-y: auto')
    await Promise.resolve()
    again()
    assert.equal(root.getAttribute('style'), 'overflow-y: auto', 'a dropped important declaration stays dropped')
  })

  it("gives back an update's own important hidden overflow, and keeps the author's through other style changes", async (t) => {
    makeScrollable(t)
    let style = root.getAttribute('style')
    t.after(() => (style === null ? root.removeAttribute('style') : root.setAttribute('style', style)))
    root.setAttribute('style', 'overflow-y: scroll !important; scroll-padding-top: 1rem')
    let unlock = lockScroll()

    // The update serves the lock's own value: the page means it, so it stays once the lock ends.
    root.setAttribute('style', 'overflow-y: hidden !important; scroll-padding-top: 2rem')
    await Promise.resolve()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    unlock()
    assert.equal(root.style.getPropertyValue('overflow-y'), 'hidden')
    assert.equal(root.style.getPropertyPriority('overflow-y'), 'important')
    assert.equal(root.style.scrollPaddingTop, '2rem')

    // A change of another property keeps the author's declaration under the lock.
    root.setAttribute('style', 'overflow-y: scroll !important')
    let again = lockScroll()
    root.style.setProperty('scroll-padding-top', '3rem')
    await Promise.resolve()
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
    again()
    assert.equal(root.style.getPropertyValue('overflow-y'), 'scroll')
    assert.equal(root.style.getPropertyPriority('overflow-y'), 'important')
    assert.equal(root.style.scrollPaddingTop, '3rem')
    assert.equal(getComputedStyle(root).overflowY, 'scroll')
  })

  it('falls back to inline styles where the browser takes no constructed stylesheet', async (t) => {
    let frame = document.createElement('iframe')
    document.body.append(frame)
    t.after(() => frame.remove())
    let view = frame.contentWindow as Window & typeof globalThis
    let framed = frame.contentDocument!
    framed.documentElement.style.setProperty('overflow-y', 'scroll', 'important')
    Reflect.deleteProperty(view, 'CSSStyleSheet')

    let unlock = lockScroll(framed)
    assert.equal(framed.documentElement.style.overflowY, 'hidden')
    assert.equal(view.getComputedStyle(framed.documentElement).overflowY, 'hidden')
    unlock()
    assert.equal(framed.documentElement.style.getPropertyValue('overflow-y'), 'scroll')
    assert.equal(framed.documentElement.style.getPropertyPriority('overflow-y'), 'important')
  })

  it("keeps a wheel over a modal dialog's backdrop from scrolling the page around a frame, while it holds", (t) => {
    let dialog = document.createElement('dialog')
    dialog.style.cssText = 'margin: 0; inset: 0 auto 0 0; width: 10rem; height: 10rem'
    dialog.innerHTML = '<p>Inside</p>'
    document.body.append(dialog)
    t.after(() => {
      dialog.close()
      dialog.remove()
    })
    dialog.showModal()
    let box = dialog.getBoundingClientRect()
    let wheel = (target: Element, clientX: number, init: WheelEventInit = {}) => {
      let event = new WheelEvent('wheel', {
        deltaY: 100,
        clientX,
        clientY: box.top + 10,
        bubbles: true,
        cancelable: true,
        ...init,
      })
      target.dispatchEvent(event)
      return event.defaultPrevented
    }

    let unlock = lockScroll()
    t.after(unlock)
    assert.equal(getComputedStyle(root).overscrollBehaviorY, 'contain')
    assert.equal(wheel(dialog, box.right + 20), true)
    assert.equal(wheel(dialog, box.right + 20, { ctrlKey: true }), false, 'Ctrl and the wheel zoom')

    unlock()
    assert.equal(getComputedStyle(root).overscrollBehaviorY, 'auto')
    assert.equal(wheel(dialog, box.right + 20), false)
  })

  it('cancels a wheel inside a framed modal dialog only when no part of it can scroll that way', async (t) => {
    // The page in a frame of its own, such as a gallery's preview, with its own copy of the module.
    let frame = await openFrame<typeof import('#remixcn/lib/modal.ts')>(t, new URL('./modal.ts', import.meta.url), {
      width: 400,
      height: 300,
    })
    let { lockScroll } = frame.module
    let document = frame.document
    let dialog = document.createElement('dialog')
    dialog.innerHTML =
      '<p data-still>Still</p>' +
      '<div data-list style="height: 4rem; overflow: auto"><p style="height: 12rem">List</p></div>' +
      '<div data-row dir="rtl" style="width: 4rem; overflow-x: auto"><p style="width: 12rem; margin: 0">Row</p></div>'
    document.body.append(dialog)
    t.after(() => {
      dialog.close()
      dialog.remove()
    })
    dialog.showModal()
    let $ = (selector: string) => dialog.querySelector<HTMLElement>(selector)!
    let wheel = (target: Element, init: WheelEventInit) => {
      let event = new frame.view.WheelEvent('wheel', { bubbles: true, cancelable: true, composed: true, ...init })
      target.dispatchEvent(event)
      return event.defaultPrevented
    }
    let list = $('[data-list]')
    let row = $('[data-row]')

    let unlock = lockScroll()
    t.after(unlock)
    assert.equal(wheel($('[data-still]'), { deltaY: 100 }), true, 'nothing scrolls down')
    assert.equal(wheel($('[data-still]'), { deltaY: -100 }), true, 'nothing scrolls up')
    let box = dialog.getBoundingClientRect()
    let padding = { clientX: box.left + 4, clientY: box.top + 4 }
    assert.equal(wheel(dialog, { deltaY: 100, ...padding }), true, "the dialog's own padding scrolls nothing")
    assert.equal(wheel($('[data-still]'), { deltaY: 100, ctrlKey: true }), false, 'Ctrl and the wheel zoom')

    let at = (element: HTMLElement, position: { top?: number; left?: number }) => {
      if (position.top !== undefined) element.scrollTop = position.top
      if (position.left !== undefined) element.scrollLeft = position.left
      return element.firstElementChild!
    }
    let end = list.scrollHeight
    assert.equal(wheel(at(list, { top: 0 }), { deltaY: 100 }), false, 'the list scrolls down')
    assert.equal(wheel(at(list, { top: 0 }), { deltaY: -100 }), true, 'at its top, the list takes no wheel up')
    assert.equal(wheel(at(list, { top: end }), { deltaY: -100 }), false, 'the list scrolls up')
    assert.equal(wheel(at(list, { top: end }), { deltaY: 100 }), true, 'at its end, the list takes no wheel down')
    assert.equal(wheel(at(list, { top: 0 }), { deltaX: 100 }), true, 'the list scrolls no wheel sideways')
    assert.equal(
      wheel(at(list, { top: 0 }), { deltaX: 100, deltaY: 80 }),
      false,
      'a diagonal wheel scrolls the list down, though it moves more sideways',
    )
    let last = list.scrollHeight - list.clientHeight - 1
    assert.equal(wheel(at(list, { top: last }), { deltaY: 100 }), false, 'one pixel of room still takes a wheel down')

    let left = -row.scrollWidth
    assert.equal(wheel(at(row, { left: 0 }), { deltaX: 100 }), true, 'right to left, the row starts at its right end')
    assert.equal(wheel(at(row, { left: 0 }), { deltaX: -100 }), false, 'and scrolls on to the left')
    assert.equal(wheel(at(row, { left }), { deltaX: -100 }), true, 'at its left end it takes no wheel left')
    assert.equal(wheel(at(row, { left }), { deltaX: 100 }), false, 'and scrolls back right')

    unlock()
    assert.equal(wheel($('[data-still]'), { deltaY: 100 }), false, 'once released, the browser has every wheel')
  })

  it('keeps the layout from shifting when it hides a scrollbar', (t) => {
    makeScrollable(t)
    let width = root.clientWidth
    let unlock = lockScroll()
    t.after(unlock)

    assert.equal(root.clientWidth, width)
  })
})

describe('inertOthers', () => {
  it('makes everything outside the kept elements inert and restores what was inert before', (t) => {
    let { $, popup } = page(t)
    let release = inertOthers([popup])

    assert.deepEqual(inertNames(), ['sectiondata-a', 'p', 'aside'])
    assert.ok(!popup.closest('[inert]'))
    release()
    assert.deepEqual(inertNames(), ['aside'])
    assert.equal($('[data-a]').hasAttribute('inert'), false)
  })

  it('counts nested modals, so the outer one stays modal when the inner one closes', (t) => {
    let { $, popup } = page(t)
    let releaseOuter = inertOthers([$('[data-b]')])
    let releaseInner = inertOthers([popup])

    assert.deepEqual(inertNames(), ['sectiondata-a', 'p', 'aside'])
    releaseInner()
    assert.deepEqual(inertNames(), ['sectiondata-a', 'aside'])
    releaseOuter()
    releaseOuter()
    assert.deepEqual(inertNames(), ['aside'])
  })
})

describe('inertOthers with sibling modals and changing content', () => {
  function settle() {
    return new Promise((resolve) => setTimeout(resolve))
  }

  /** An outer modal in <main> and an inner one in a sibling portal, as separate body children. */
  function portals(t: TestContext) {
    let main = document.createElement('main')
    main.innerHTML = '<div data-outer><button>Outer</button></div><p>Page</p>'
    let portal = document.createElement('div')
    portal.innerHTML = '<div data-inner><button>Inner</button></div>'
    document.body.append(main, portal)
    t.after(() => {
      main.remove()
      portal.remove()
    })
    return {
      outer: main.querySelector('[data-outer]')!,
      inner: portal.querySelector('[data-inner]')!,
      outerButton: main.querySelector('button')!,
      innerButton: portal.querySelector('button')!,
    }
  }

  it('keeps the newest modal interactive when it sits in a sibling portal, and restores the outer one after', (t) => {
    let { outer, inner, outerButton, innerButton } = portals(t)
    let releaseOuter = inertOthers([outer])
    assert.ok(innerButton.closest('[inert]'))

    let releaseInner = inertOthers([inner])
    assert.equal(innerButton.closest('[inert]'), null)
    innerButton.focus()
    assert.equal(document.activeElement, innerButton)
    assert.ok(outerButton.closest('[inert]'))

    releaseInner()
    assert.equal(outerButton.closest('[inert]'), null)
    assert.ok(innerButton.closest('[inert]'))

    releaseOuter()
    assert.deepEqual(inertNames(), [])
  })

  it('keeps all of a kept element when another kept element sits inside it', (t) => {
    let popup = document.createElement('section')
    popup.innerHTML = '<button>One</button><button>Two</button>'
    document.body.append(popup)
    t.after(() => popup.remove())
    let [one, two] = popup.querySelectorAll('button')

    let release = inertOthers([popup, one])
    assert.equal(two.closest('[inert]'), null)
    two.focus()
    assert.equal(document.activeElement, two)
    release()
  })

  it('applies the newest modal again when an older one closes first', (t) => {
    let { outer, inner, innerButton } = portals(t)
    let releaseOuter = inertOthers([outer])
    let releaseInner = inertOthers([inner])

    releaseOuter()
    assert.equal(innerButton.closest('[inert]'), null)
    assert.ok(outer.closest('[inert]'))
    releaseInner()
    assert.deepEqual(inertNames(), [])
  })

  it('shields an element again when an update renders it without inert, and leaves it interactive once closed', async (t) => {
    let { $, popup } = page(t)
    let release = inertOthers([popup])

    // A Remix frame reload renders the server's attributes again, without inert, on the elements it keeps.
    $('[data-a]').removeAttribute('inert')
    $('aside').removeAttribute('inert')
    await Promise.resolve()
    assert.deepEqual(inertNames(), ['sectiondata-a', 'p', 'aside'])

    release()
    assert.deepEqual(inertNames(), [], 'the aside the update rendered without inert stays interactive')
  })

  it('makes content added while open inert, and forgets content removed while open', async (t) => {
    let { $, popup } = page(t)
    let release = inertOthers([popup])

    let late = document.createElement('button')
    document.body.append(late)
    let beside = document.createElement('button')
    popup.after(beside)
    let removed = $('[data-a]')
    removed.remove()
    t.after(() => late.remove())
    await settle()

    assert.ok(late.inert && beside.inert)
    late.focus()
    assert.notEqual(document.activeElement, late)
    assert.equal(removed.hasAttribute('inert'), false)

    release()
    assert.equal(late.inert || beside.inert, false)
    let afterwards = document.createElement('button')
    document.body.append(afterwards)
    t.after(() => afterwards.remove())
    await settle()
    assert.equal(afterwards.inert, false)
  })
})

describe('modal', () => {
  function Popup(handle: Handle<{ open: boolean }>) {
    return () => <div data-popup mix={modal({ open: handle.props.open })} />
  }

  it('locks scrolling and makes the rest inert while open, and cleans up when closed or unmounted while open', async (t) => {
    let { act, root: app, cleanup } = render(<Popup open />)
    t.after(cleanup)
    let others = document.createElement('p')
    document.body.prepend(others)
    t.after(() => others.remove())

    await act(() => app.render(<Popup open={false} />))
    await act(() => app.render(<Popup open />))
    assert.ok(others.inert)
    assert.equal(getComputedStyle(root).overflowY, 'hidden')

    await act(() => app.render(<Popup open={false} />))
    assert.equal(others.inert, false)
    assert.notEqual(getComputedStyle(root).overflowY, 'hidden')

    await act(() => app.render(<Popup open />))
    await act(() => app.render(<span />))
    assert.equal(others.inert, false)
    assert.notEqual(getComputedStyle(root).overflowY, 'hidden')
  })

  it('keeps the rest of the popup interactive when keep names an element inside it', async (t) => {
    let one: Element | null = null
    let { $$, cleanup } = render(
      <div mix={modal({ keep: () => [one] })}>
        <button mix={ref((node) => (one = node))}>One</button>
        <button>Two</button>
      </div>,
    )
    t.after(cleanup)

    assert.equal($$('button')[1].closest('[inert]'), null)
  })

  it('leaves inertness to a native modal dialog and only locks scrolling', async (t) => {
    let others = document.createElement('p')
    document.body.prepend(others)
    t.after(() => others.remove())
    let { cleanup } = render(<dialog mix={modal()} />)
    t.after(cleanup)

    assert.equal(others.inert, false)
    assert.equal(getComputedStyle(root).overflowY, 'hidden')
  })
})
