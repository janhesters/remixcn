import * as assert from 'remix/assert'
import type { Handle } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  createFocusScope,
  focusScope,
  getDeepActiveElement,
  getTabbableElements,
  revealFocusRing,
} from '#remixcn/lib/focus-scope.ts'
import { openLayer } from '#remixcn/lib/layer.ts'

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

/** Counts the animation frames the page requests from now on. */
function countFrames(t: TestContext) {
  let count = 0
  let request = window.requestAnimationFrame
  window.requestAnimationFrame = (callback) => {
    count++
    return request.call(window, callback)
  }
  t.after(() => (window.requestAnimationFrame = request))
  return () => count
}

/** The Navigation API, where the browser has it, whose navigatesuccess follows its focus reset. */
const navigation = (window as Window & { navigation?: EventTarget }).navigation

function settle() {
  return new Promise((resolve) => setTimeout(resolve))
}

/** A toolbar with a trigger in the middle, and a popup container after it. */
function setup(t: TestContext, popupHtml = '<button>First</button><button>Second</button>') {
  let toolbar = document.createElement('div')
  toolbar.innerHTML = '<button>Before</button><button data-trigger>Trigger</button><button>After</button>'
  let popup = document.createElement('div')
  popup.innerHTML = popupHtml
  document.body.append(toolbar, popup)
  t.after(() => {
    toolbar.remove()
    popup.remove()
  })
  let trigger = toolbar.querySelector<HTMLButtonElement>('[data-trigger]')!
  trigger.focus()
  return { toolbar, popup, trigger }
}

function focused() {
  let active = document.activeElement
  return active instanceof HTMLInputElement ? active.value : (active?.textContent ?? null)
}

/** Dispatches Tab or Shift+Tab on the focused element, and says whether the scope took it over. */
function tab(shiftKey = false) {
  let event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })
  document.activeElement!.dispatchEvent(event)
  return event.defaultPrevented
}

describe('getTabbableElements', () => {
  it('lists the elements Tab reaches, in document order', (t) => {
    let { popup } = setup(
      t,
      `<a href="#">Link</a><a>No href</a><button disabled>Disabled</button><input type="hidden">
       <span tabindex="0">Span</span><span tabindex="-1">Minus</span><div hidden><button>Hidden</button></div>
       <div inert><button>Inert</button></div><input value="Input"><button style="visibility: hidden">Invisible</button>`,
    )

    assert.deepEqual(
      getTabbableElements(popup).map((element) => element.textContent || (element as HTMLInputElement).value),
      ['Link', 'Span', 'Input'],
    )
  })
})

describe('getTabbableElements with radio groups', () => {
  it('keeps only the checked radio of a named group, and every radio of a group without one', (t) => {
    let { popup } = setup(
      t,
      `<input type="radio" name="plan" value="Monthly"><input type="radio" name="plan" value="Yearly" checked>
       <input type="radio" name="tone" value="Formal"><input type="radio" name="tone" value="Friendly">
       <input type="radio" value="Unnamed">`,
    )

    assert.deepEqual(
      getTabbableElements(popup).map((element) => (element as HTMLInputElement).value),
      ['Yearly', 'Formal', 'Friendly', 'Unnamed'],
    )
  })
})

describe('createFocusScope', () => {
  it('moves focus to the first tabbable element and returns it to the trigger', async (t) => {
    let { popup } = setup(t)
    let release = createFocusScope(popup)
    await nextFrame()
    assert.equal(focused(), 'First')

    release()
    await settle()
    assert.equal(focused(), 'Trigger')
  })

  it("returns focus without scrolling the page, so a tap's click still lands where the finger lifted", async (t) => {
    let { popup } = setup(t)
    let spacer = document.createElement('div')
    spacer.style.height = '300vh'
    popup.after(spacer)
    t.after(() => spacer.remove())
    let release = createFocusScope(popup)
    await nextFrame()
    window.scrollTo(0, document.documentElement.scrollHeight)
    let scrolled = window.scrollY
    assert.ok(scrolled > 0)

    release()
    await settle()
    assert.equal(focused(), 'Trigger')
    assert.equal(window.scrollY, scrolled)
  })

  it('prefers the initialFocus option, then autofocus, then the container itself', async (t) => {
    let { popup } = setup(t, '<button>First</button><button autofocus>Auto</button>')
    let release = createFocusScope(popup)
    await nextFrame()
    assert.equal(focused(), 'Auto')
    release()

    let first = popup.querySelector('button')!
    release = createFocusScope(popup, { initialFocus: () => first })
    await nextFrame()
    assert.equal(focused(), 'First')
    release()

    popup.innerHTML = 'Only text'
    release = createFocusScope(popup)
    await nextFrame()
    assert.equal(document.activeElement, popup)
    assert.equal(popup.getAttribute('tabindex'), '-1')
    release()
    assert.equal(popup.hasAttribute('tabindex'), false)
  })

  it('keeps focus a native dialog placed inside and fills its gap when the trigger is gone', async (t) => {
    let { trigger } = setup(t)
    let dialog = document.createElement('dialog')
    dialog.innerHTML = '<button>One</button><button>Two</button>'
    document.body.append(dialog)
    t.after(() => dialog.remove())

    let release = createFocusScope(dialog)
    dialog.showModal()
    assert.equal(focused(), 'One')
    dialog.querySelectorAll('button')[1].focus()
    await nextFrame()
    assert.equal(focused(), 'Two')

    trigger.remove()
    dialog.close()
    assert.ok(dialog.contains(document.activeElement), 'the native dialog leaves focus in its closed box')
    release()
    await settle()
    assert.equal(focused(), 'Before')
  })

  it('falls back to a tabbable neighbor when the trigger was removed or disabled', async (t) => {
    let { popup, trigger } = setup(t)
    let release = createFocusScope(popup)
    await nextFrame()
    trigger.remove()
    release()
    await settle()
    assert.equal(focused(), 'Before')

    let other = setup(t)
    release = createFocusScope(other.popup)
    await nextFrame()
    other.trigger.disabled = true
    other.toolbar.querySelector('button')!.remove()
    release()
    await settle()
    assert.equal(focused(), 'After')
  })

  it('falls back to a tabbable element in the body when the trigger sat directly in it or its wrappers are gone', async (t) => {
    let other = document.createElement('button')
    other.textContent = 'Other'
    document.body.prepend(other)
    t.after(() => other.remove())

    for (let wrapped of [false, true]) {
      let trigger = document.createElement('button')
      trigger.textContent = 'Trigger'
      let wrapper = document.createElement('div')
      wrapper.append(trigger)
      let popup = document.createElement('div')
      popup.innerHTML = '<button>Inside</button>'
      document.body.append(wrapped ? wrapper : trigger, popup)
      trigger.focus()

      let release = createFocusScope(popup)
      await nextFrame()
      ;(wrapped ? wrapper : trigger).remove()
      popup.remove()
      release()
      await settle()
      assert.equal(document.activeElement, other, wrapped ? 'wrapper removed' : 'trigger in body')
    }
  })

  it('uses fallbackFocus before guessing a neighbor', async (t) => {
    let { popup, trigger } = setup(t)
    let search = document.createElement('input')
    search.value = 'Search'
    document.body.append(search)
    t.after(() => search.remove())
    let release = createFocusScope(popup, { fallbackFocus: () => search })
    await nextFrame()
    trigger.remove()
    release()
    await settle()

    assert.equal(document.activeElement, search)
  })

  it("doesn't take back focus the user moved elsewhere, and honors returnFocus", async (t) => {
    let { popup, toolbar } = setup(t)
    let release = createFocusScope(popup)
    await nextFrame()
    toolbar.querySelector('button')!.focus()
    release()
    await settle()
    assert.equal(focused(), 'Before')

    release = createFocusScope(popup, { returnFocus: () => toolbar.querySelectorAll('button')[2] })
    await nextFrame()
    release()
    await settle()
    assert.equal(focused(), 'After')

    release = createFocusScope(popup, { returnFocus: false })
    await nextFrame()
    assert.equal(focused(), 'First')
    release()
    await settle()
    assert.equal(focused(), 'First')
  })

  it('returns focus from a child popup rendered elsewhere in the page, which its layer owns', async (t) => {
    let { popup, trigger } = setup(t, '<button data-child-trigger>Child trigger</button>')
    let child = document.createElement('div')
    child.innerHTML = '<button>In the child</button>'
    // A portal that renders the child outside the popup, such as into an app's container.
    document.body.append(child)
    t.after(() => child.remove())
    let parentLayer = openLayer(popup, { onDismiss: () => {} })
    let childLayer = openLayer(child, { onDismiss: () => {}, trigger: popup.querySelector('[data-child-trigger]') })
    t.after(() => {
      childLayer.release()
      parentLayer.release()
    })
    let release = createFocusScope(popup)
    await nextFrame()
    child.querySelector('button')!.focus()

    // The parent leaves the stack first, as its popup closes, and its child after it.
    parentLayer.release()
    release()
    childLayer.release()
    await settle()
    assert.equal(document.activeElement, trigger)
  })

  it("returns focus from a child popup rendered elsewhere, whose trigger sits in the popup's shadow tree", async (t) => {
    let { popup, trigger } = setup(t, '<div data-host></div>')
    let shadow = popup.querySelector('[data-host]')!.attachShadow({ mode: 'open' })
    shadow.innerHTML = '<button>Child trigger</button>'
    let child = document.createElement('div')
    child.innerHTML = '<input aria-label="In the child">'
    document.body.append(child)
    t.after(() => child.remove())
    let parentLayer = openLayer(popup, { onDismiss: () => {} })
    let childLayer = openLayer(child, { onDismiss: () => {}, trigger: shadow.querySelector('button') })
    t.after(() => {
      childLayer.release()
      parentLayer.release()
    })
    assert.equal(childLayer.parent, parentLayer)
    let release = createFocusScope(popup)
    await nextFrame()
    child.querySelector('input')!.focus()

    parentLayer.release()
    release()
    childLayer.release()
    await settle()
    assert.equal(document.activeElement, trigger)
  })

  it('returns focus from a control in a shadow tree, also when the popup itself sits in one', async (t) => {
    let { popup, trigger } = setup(t, '<div data-host></div>')
    let inner = popup.querySelector('[data-host]')!.attachShadow({ mode: 'open' })
    inner.innerHTML = '<button>In the shadow</button>'
    let release = createFocusScope(popup)
    await nextFrame()
    inner.querySelector('button')!.focus()
    assert.equal(getDeepActiveElement(document)?.textContent, 'In the shadow')
    release()
    await settle()
    assert.equal(document.activeElement, trigger)

    // A widget whose popup and trigger live in its own shadow root: the page only sees the widget's host.
    let host = document.createElement('div')
    document.body.append(host)
    t.after(() => host.remove())
    let root = host.attachShadow({ mode: 'open' })
    root.innerHTML = '<button>Shadow trigger</button><div><button>Shadow popup</button></div>'
    let [shadowTrigger, shadowControl] = root.querySelectorAll('button')
    shadowTrigger!.focus()
    release = createFocusScope(shadowControl!.parentElement!, { returnFocus: shadowTrigger })
    await nextFrame()
    assert.equal(root.activeElement, shadowControl)
    release()
    await settle()
    assert.equal(root.activeElement, shadowTrigger, 'focus inside the shadow popup counts as inside')
  })

  it('returns focus that fell to the page, as when the focused control went away', async (t) => {
    let { popup, trigger } = setup(t)
    let release = createFocusScope(popup)
    await nextFrame()
    assert.equal(focused(), 'First')
    popup.querySelector('button')!.remove()
    assert.equal(getDeepActiveElement(document), null)
    release()
    await settle()
    assert.equal(document.activeElement, trigger)
  })

  it("leaves focus on a control outside, also in an unrelated popup, and returns it to a disabled target's neighbor", async (t) => {
    let { popup, toolbar, trigger } = setup(t)
    let other = document.createElement('div')
    other.innerHTML = '<button>Other popup</button>'
    document.body.append(other)
    let otherLayer = openLayer(other, { onDismiss: () => {} })
    t.after(() => {
      otherLayer.release()
      other.remove()
    })
    let release = createFocusScope(popup)
    await nextFrame()
    other.querySelector('button')!.focus()
    release()
    await settle()
    assert.equal(focused(), 'Other popup')

    release = createFocusScope(popup, { returnFocus: () => trigger })
    await nextFrame()
    trigger.disabled = true
    release()
    await settle()
    assert.equal(focused(), 'Before', 'a disabled final focus target gives way to its neighbor')
    assert.ok(toolbar.contains(document.activeElement))
  })

  it('wraps Tab and Shift+Tab around inside the container with trapFocus, and stops when released', async (t) => {
    let { popup } = setup(t, '<button>First</button><button disabled>Off</button><button>Last</button>')
    let release = createFocusScope(popup, { trapFocus: true })
    await nextFrame()
    assert.equal(focused(), 'First')

    assert.equal(tab(true), true, 'Shift+Tab on the first element wraps')
    assert.equal(focused(), 'Last')
    assert.equal(tab(), true, 'Tab on the last element wraps')
    assert.equal(focused(), 'First')
    assert.equal(tab(), false, 'Tab between the edges is left to the browser')

    popup.querySelector<HTMLElement>('button:last-child')!.focus()
    release()
    assert.equal(tab(), false)
  })

  it('takes focus back to the last control focused inside when a page update drops it on the body', async (t) => {
    let { popup } = setup(t, '<input value="Name"><input value="Email"><button>Save</button>')
    let release = createFocusScope(popup, { trapFocus: true })
    t.after(release)
    await nextFrame()
    let [name, email] = popup.querySelectorAll('input')
    email.focus()

    // A Remix frame reload that replaces the focused field drops focus on the body.
    let replaced = email.cloneNode() as HTMLInputElement
    email.replaceWith(replaced)
    assert.equal(getDeepActiveElement(document), null)
    await settle()
    assert.equal(document.activeElement, name, 'the last control focused inside that can still take focus')

    // A navigation's focus reset moves focus from a control that is still there.
    replaced.focus()
    replaced.blur()
    navigation?.dispatchEvent(new Event('navigatesuccess'))
    if (navigation) assert.equal(document.activeElement, replaced)

    // A click on text inside also leaves focus on the body, with the control still there: it stays.
    replaced.blur()
    popup.append(document.createElement('p'))
    await settle()
    assert.equal(getDeepActiveElement(document), null)
  })

  it('takes focus back when a render hides the focused field with its inline style or a class', async (t) => {
    let { popup } = setup(
      t,
      '<style>.gone { display: none }</style><input value="Name"><div><input value="Email"></div><button>Save</button>',
    )
    let release = createFocusScope(popup, { trapFocus: true })
    t.after(release)
    await nextFrame()
    let [name, email] = popup.querySelectorAll('input')
    let row = email.parentElement!

    email.focus()
    email.style.display = 'none'
    await nextFrame()
    assert.equal(document.activeElement, name, 'an inline style that hides the field')

    email.style.display = ''
    email.focus()
    email.className = 'gone'
    await nextFrame()
    assert.equal(document.activeElement, name, 'a class that hides the field')

    email.className = ''
    email.focus()
    row.classList.add('gone')
    await nextFrame()
    assert.equal(document.activeElement, name, 'a class that hides a box around the field')
  })

  it('leaves valid focus, focus kept out and a closed scope alone when a render hides a field', async (t) => {
    let { popup } = setup(t, '<input value="Name"><input value="Email"><button>Save</button>')
    let release = createFocusScope(popup, { trapFocus: true })
    t.after(release)
    await nextFrame()
    let [name, email] = popup.querySelectorAll('input')
    email.focus()
    name.style.display = 'none'
    await nextFrame()
    assert.equal(document.activeElement, email, 'focus that is still valid stays')
    name.style.display = ''

    // A closing popup turns inert during its exit, while its scope may still trap for a moment.
    popup.inert = true
    await nextFrame()
    assert.equal(popup.hasAttribute('tabindex'), false, 'a closing popup takes no focus back')
    assert.notEqual(document.activeElement, popup)
    popup.inert = false
    email.focus()

    release.update({ trapFocus: true, returnFocus: false })
    release()
    await settle()
    assert.equal(document.activeElement, email)
    email.style.display = 'none'
    await nextFrame()
    assert.equal(getDeepActiveElement(document), null, 'a closed scope never pulls focus back in')

    let { popup: kept, trigger } = setup(t, '<input value="Kept">')
    let optedOut = createFocusScope(kept, { trapFocus: true, initialFocus: false })
    t.after(optedOut)
    await nextFrame()
    trigger.blur()
    kept.querySelector('input')!.style.display = 'none'
    await nextFrame()
    assert.equal(getDeepActiveElement(document), null, 'nothing was focused inside, so nothing comes back')
  })

  it('leaves focus alone without a trap, after initialFocus false, outside the scope and in a nested trap', async (t) => {
    let { popup, toolbar } = setup(t, '<button>First</button><button>Second</button>')
    let untrapped = createFocusScope(popup)
    await nextFrame()
    popup.querySelector('button')!.replaceWith(document.createElement('button'))
    await settle()
    assert.equal(getDeepActiveElement(document), null, 'a scope without a trap never takes focus back')
    untrapped()

    let { popup: kept } = setup(t, '<button>First</button>')
    let optedOut = createFocusScope(kept, { trapFocus: true, initialFocus: false })
    await nextFrame()
    ;(document.activeElement as HTMLElement | null)?.blur()
    navigation?.dispatchEvent(new Event('navigatesuccess'))
    kept.append(document.createElement('p'))
    await settle()
    assert.equal(getDeepActiveElement(document), null, 'nothing was focused inside, so nothing comes back')

    kept.querySelector('button')!.focus()
    toolbar.querySelector('button')!.focus()
    toolbar.querySelector('button')!.blur()
    navigation?.dispatchEvent(new Event('navigatesuccess'))
    assert.equal(getDeepActiveElement(document), null, 'focus the user moved outside, such as to a toast, stays out')
    optedOut()

    let { popup: outer } = setup(t, '<button>Outer</button>')
    let { popup: inner } = setup(t, '<button>Inner</button><button>Other</button>')
    let releaseOuter = createFocusScope(outer, { trapFocus: true })
    await nextFrame()
    let releaseInner = createFocusScope(inner, { trapFocus: true })
    t.after(() => (releaseInner(), releaseOuter()))
    await nextFrame()
    assert.equal(focused(), 'Inner')
    inner.querySelector('button')!.replaceWith(document.createElement('span'))
    await settle()
    assert.equal(focused(), 'Other', 'the newest trap takes focus back into its own container')
  })

  it('wraps Tab to a control the scrolling container shows, without scrolling the page, also two frames later', async (t) => {
    let fields = Array.from({ length: 12 }, (_, index) => `<input value="Field ${index + 1}">`).join('')
    let { popup } = setup(t, fields)
    popup.style.cssText = 'height: 8rem; overflow-y: auto; display: grid; gap: 1rem'
    let release = createFocusScope(popup, { trapFocus: true })
    t.after(release)
    await nextFrame()
    let inputs = [...popup.querySelectorAll('input')]
    let shown = (input: HTMLInputElement) => {
      let box = input.getBoundingClientRect()
      let frame = popup.getBoundingClientRect()
      return box.top >= frame.top - 0.5 && box.bottom <= frame.bottom + 0.5
    }

    // Firefox scrolls a focused control into view on its next frame, as a user's Tab comes after.
    inputs.at(-1)!.focus()
    await nextFrame()
    let page = [scrollX, scrollY]
    assert.equal(tab(), true)
    await nextFrame()
    assert.equal(document.activeElement, inputs[0])
    assert.ok(shown(inputs[0]), 'Tab wraps to the first field, in view')

    assert.equal(tab(true), true)
    await nextFrame()
    assert.equal(document.activeElement, inputs.at(-1))
    assert.ok(shown(inputs.at(-1)!), 'Shift+Tab wraps to the last field, in view')
    assert.deepEqual([scrollX, scrollY], page)
  })

  it('treats a radio group as one stop at the edges of the trap, as the browser does', async (t) => {
    let { popup } = setup(
      t,
      `<input type="radio" name="plan" value="Monthly"><input type="radio" name="plan" value="Yearly" checked>
       <button>Middle</button>
       <input type="radio" name="tone" value="Formal"><input type="radio" name="tone" value="Friendly">`,
    )
    let release = createFocusScope(popup, { trapFocus: true })
    t.after(release)
    await nextFrame()
    assert.equal(focused(), 'Yearly', 'the checked radio is the first stop')

    assert.equal(tab(true), true, 'Shift+Tab on the checked radio wraps')
    assert.equal(focused(), 'Friendly', 'into the last radio of a group without a checked one')
    popup.querySelector<HTMLInputElement>('[value="Formal"]')!.focus()
    assert.equal(tab(), true, 'Tab anywhere in the last group wraps')
    assert.equal(focused(), 'Yearly')
  })

  it('updates the trap and the return target of a running scope without moving focus', async (t) => {
    let { popup, trigger } = setup(t)
    let scope = createFocusScope(popup)
    await nextFrame()
    popup.querySelector<HTMLElement>('button:last-child')!.focus()
    assert.equal(tab(), false)

    scope.update({ trapFocus: true })
    assert.equal(focused(), 'Second')
    assert.equal(tab(), true)
    assert.equal(focused(), 'First')

    scope.update({ trapFocus: false })
    popup.querySelector<HTMLElement>('button:last-child')!.focus()
    assert.equal(tab(), false)

    scope()
    await settle()
    assert.equal(document.activeElement, trigger)
  })

  it('leaves focus where the user moved it before a late first frame, but still overrides the browser', async (t) => {
    let { popup } = setup(t, '<button>First</button><button>Second</button><button>Third</button>')
    let [first, second, third] = popup.querySelectorAll('button')

    // The browser puts focus inside, as a native dialog does, and the scope's choice wins.
    let release = createFocusScope(popup, { initialFocus: () => second })
    first.focus()
    await nextFrame()
    assert.equal(focused(), 'Second')
    release()
    await settle()

    // A key the user presses inside before the first frame keeps their focus.
    release = createFocusScope(popup, { initialFocus: () => second })
    first.focus()
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }))
    third.focus()
    await nextFrame()
    assert.equal(focused(), 'Third')
    release()
    await settle()

    // So does a press of the pointer, but not a key the user still holds down from opening it.
    release = createFocusScope(popup, { initialFocus: () => second })
    first.focus()
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', repeat: true, bubbles: true, cancelable: true }))
    await nextFrame()
    assert.equal(focused(), 'Second', 'a held key repeats without the user moving focus')
    release()
    await settle()

    release = createFocusScope(popup, { initialFocus: () => second })
    third.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    third.focus()
    await nextFrame()
    assert.equal(focused(), 'Third')
    release()
  })

  it('waits for a popup still hidden on its first frame, and moves focus in once it shows', async (t) => {
    let { popup } = setup(t)
    // As a positioner hides a menu whose trigger the page hasn't scrolled into view yet.
    popup.style.visibility = 'hidden'
    let release = createFocusScope(popup)
    t.after(release)
    await nextFrame()
    await nextFrame()
    assert.equal(focused(), 'Trigger')

    popup.style.visibility = ''
    await nextFrame()
    assert.equal(focused(), 'First')
  })

  it('requests no frames while a popup stays hidden, and wakes when its box or a box around it changes', async (t) => {
    let { popup, trigger } = setup(t)
    let wrapper = document.createElement('div')
    popup.replaceWith(wrapper)
    wrapper.append(popup)
    t.after(() => wrapper.remove())

    // A positioner hides it while its anchor is out of view.
    popup.setAttribute('data-anchor-hidden', '')
    popup.style.visibility = 'hidden'
    let release = createFocusScope(popup)
    await nextFrame()
    let frames = countFrames(t)
    await new Promise((resolve) => setTimeout(resolve, 100))
    assert.equal(frames(), 0, 'nothing checks on each frame')
    assert.equal(focused(), 'Trigger')
    popup.removeAttribute('data-anchor-hidden')
    popup.style.visibility = ''
    await nextFrame()
    assert.equal(focused(), 'First')
    release()
    await settle()

    // A box around it hides it.
    trigger.focus()
    wrapper.hidden = true
    release = createFocusScope(popup)
    t.after(release)
    await nextFrame()
    assert.equal(focused(), 'Trigger')
    wrapper.hidden = false
    await nextFrame()
    assert.equal(focused(), 'First', 'an ancestor that shows it wakes the focus')
    release()
    await settle()

    // A popover shows without an attribute change; its toggle wakes it.
    trigger.focus()
    popup.popover = 'manual'
    release = createFocusScope(popup)
    t.after(release)
    await nextFrame()
    assert.equal(focused(), 'Trigger')
    // The toggle event comes as a task of its own, which WebKit may run after a frame (#1076).
    let toggled = new Promise((resolve) => popup.addEventListener('toggle', resolve, { once: true }))
    popup.showPopover()
    await toggled
    await nextFrame()
    assert.equal(focused(), 'First', 'a popover that opens wakes the focus')
  })

  it('stops waiting for a hidden popup once it closes or the user moves focus', async (t) => {
    let { toolbar, popup } = setup(t)
    popup.style.visibility = 'hidden'
    let release = createFocusScope(popup)
    await nextFrame()
    release()
    await settle()
    popup.style.visibility = ''
    await nextFrame()
    assert.equal(focused(), 'Trigger', 'a closed popup takes no focus')

    popup.style.visibility = 'hidden'
    release = createFocusScope(popup)
    t.after(release)
    await nextFrame()
    toolbar.querySelector<HTMLElement>('button:last-child')!.focus()
    await nextFrame()
    popup.style.visibility = ''
    await nextFrame()
    assert.equal(focused(), 'After', 'focus stays where the user moved it')
    release()
    await settle()

    // Also when the popup shows before the next frame after the move.
    let after = toolbar.querySelector<HTMLElement>('button:last-child')!
    toolbar.querySelector<HTMLElement>('[data-trigger]')!.focus()
    popup.style.visibility = 'hidden'
    release = createFocusScope(popup)
    t.after(release)
    await nextFrame()
    after.focus()
    popup.style.visibility = ''
    await nextFrame()
    assert.equal(focused(), 'After', 'focus stays where the user moved it as the popup shows')
  })

  it('skips initial focus when released before the next frame', async (t) => {
    let { popup } = setup(t)
    let release = createFocusScope(popup)
    release()
    await nextFrame()

    assert.equal(focused(), 'Trigger')
  })
})

describe('focusScope', () => {
  function Dialog(handle: Handle<{ open: boolean }>) {
    return () => (
      <div mix={focusScope({ open: handle.props.open })}>
        <button type="button">Inside</button>
      </div>
    )
  }

  it('focuses inside while open and returns focus when closed or unmounted while open', async (t) => {
    let trigger = document.createElement('button')
    trigger.textContent = 'Open'
    document.body.append(trigger)
    t.after(() => trigger.remove())
    trigger.focus()

    let { act, root, cleanup } = render(<Dialog open />)
    t.after(cleanup)
    await nextFrame()
    assert.equal(focused(), 'Inside')

    await act(() => root.render(<Dialog open={false} />))
    await settle()
    assert.equal(focused(), 'Open')

    await act(() => root.render(<Dialog open />))
    await nextFrame()
    assert.equal(focused(), 'Inside')
    await act(() => root.render(<span />))
    await settle()
    assert.equal(focused(), 'Open')
  })
})

describe('revealFocusRing', () => {
  const ring = 'outline: 2px solid; outline-offset: 2px'

  /** A 100px scrolling list, padded as a sidebar group is, whose last button sits past its end, with an inner scroller of its own. */
  function List() {
    return () => (
      <div data-list mix={revealFocusRing()} style="height: 100px; overflow: auto; padding-bottom: 8px">
        <button type="button" style={ring}>
          First
        </button>
        <div style="height: 150px" />
        <div data-inner style="height: 40px; overflow: auto">
          <div style="height: 80px" />
          <button type="button" style={ring}>
            Nested
          </button>
        </div>
        <button type="button" style={`${ring}; display: block; height: 28px`}>
          Last
        </button>
      </div>
    )
  }

  function setupList(t: TestContext) {
    let { container, cleanup } = render(<List />)
    t.after(cleanup)
    let list = container.querySelector<HTMLElement>('[data-list]')!
    let button = (name: string) => [...list.querySelectorAll('button')].find((node) => node.textContent === name)!
    return { list, button }
  }

  it('scrolls a control that takes keyboard focus into view with its whole ring, and leaves pointer focus alone', (t) => {
    let { list, button } = setupList(t)
    button('Last').focus({ preventScroll: true, focusVisible: false } as FocusOptions)
    assert.equal(list.scrollTop, 0, 'pointer focus moves nothing')

    button('First').focus({ preventScroll: true })
    button('Last').focus({ preventScroll: true, focusVisible: true } as FocusOptions)
    assert.ok(button('Last').matches(':focus-visible'))
    let box = button('Last').getBoundingClientRect()
    let edge = list.getBoundingClientRect().bottom
    assert.equal(Math.round(edge - box.bottom), 4, 'the 4px ring shows below the button, and no more')

    button('First').focus({ preventScroll: true, focusVisible: true } as FocusOptions)
    assert.equal(list.scrollTop, 0, 'back up to the first button, with its ring above it')
  })

  it('leaves a control in a scrolling part of its own to that part', (t) => {
    let { list, button } = setupList(t)
    button('Nested').focus({ preventScroll: true, focusVisible: true } as FocusOptions)
    assert.equal(list.scrollTop, 0)
  })
})
