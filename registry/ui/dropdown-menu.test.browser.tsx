import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { tooltip } from './tooltip.tsx'

import {
  menu,
  MenuOpenChangeEvent,
  onMenuCheckedChange,
  onMenuOpenChange,
  onMenuSelect,
  onMenuValueChange,
} from './dropdown-menu.tsx'
import type { MenuContextProps, MenuOpenChangeReason } from './dropdown-menu.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Waits for the render, the positioning frame and the focus frame after it. */
async function settle(ms = 20) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

/** Waits a frame at a time until `check` holds, for up to `ms`, as the browser reports a change on a later frame of its own. */
async function frameUntil(check: () => boolean, ms = 2000) {
  let end = performance.now() + ms
  while (!check() && performance.now() < end) {
    await new Promise((resolve) => requestAnimationFrame(resolve))
  }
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

function center(element: Element) {
  let rect = element.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

/** A mouse press on `element`, as the browser sends it. */
function press(element: Element) {
  let at = center(element)
  let init = { bubbles: true, cancelable: true, composed: true, pointerId: 1, isPrimary: true, pointerType: 'mouse' }
  element.dispatchEvent(new PointerEvent('pointerdown', { ...init, ...at }))
  element.dispatchEvent(new PointerEvent('pointerup', { ...init, ...at }))
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...at }))
}

/** The mouse moving onto `element`. */
function hover(element: Element) {
  let init = { bubbles: true, cancelable: true, composed: true, pointerId: 1, pointerType: 'mouse', ...center(element) }
  element.dispatchEvent(new PointerEvent('pointerover', init))
  element.dispatchEvent(new PointerEvent('pointerenter', { ...init, bubbles: false }))
  element.dispatchEvent(new PointerEvent('pointermove', init))
}

function key(key: string, target: Element = document.activeElement ?? document.body, init: KeyboardEventInit = {}) {
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

function isOpen(content: Element) {
  return content.matches(':popover-open')
}

/** Where to find a menu's items: in the menu itself, or for a mounted container in the body, which the content renders into. */
function scope(container: ParentNode): ParentNode {
  return container instanceof Element && container.closest('[role="menu"]') ? container : document
}

function item(container: ParentNode, name: string) {
  let found = [...scope(container).querySelectorAll<HTMLElement>('[role="menuitemradio"]')].find(
    (element) => element.textContent?.trim() === name,
  )
  assert.ok(found, `no item ${name}`)
  return found
}

function parts(container: ParentNode, index = 0) {
  let trigger = container.querySelectorAll<HTMLElement>('[data-slot="dropdown-menu-trigger"]')[index]
  let content = trigger && document.getElementById(trigger.getAttribute('aria-controls') ?? '')
  assert.ok(trigger && content, 'no menu')
  return { trigger, content }
}

function focused() {
  let active = document.activeElement
  return active?.getAttribute('aria-label') ?? active?.textContent?.trim() ?? ''
}

const at = (left: number, top: number) => css({ position: 'fixed', left: `${left}px`, top: `${top}px`, margin: 0 })

interface ThemeProps extends Omit<MenuContextProps, 'children'> {
  /** Every value the group was told about, in order. */
  log?: string[]
  /** Cancels every value change. */
  decline?: boolean
  left?: number
  /** Closes the menu on a choice, as a picker of one setting often does (defaults to `true`). */
  closeOnClick?: boolean
}

// A theme picker as an app writes one: it holds the value and updates it from the change event.
function Theme(handle: Handle<ThemeProps>) {
  let theme = 'system'
  return () => {
    let { log = [], decline = false, left = 100, closeOnClick = true, ...root } = handle.props
    return (
      <menu.Context {...root}>
        <button mix={[at(left, 100), menu.trigger()]}>Theme</button>
        <div mix={menu.content()}>
          <menu.RadioContext value={theme}>
            <div
              aria-label="Theme"
              mix={[
                menu.radioGroup(),
                onMenuValueChange((event) => {
                  log.push(event.value)
                  if (decline) return event.preventDefault()
                  theme = event.value
                  void handle.update()
                }),
              ]}
            >
              <button mix={menu.radioItem({ value: 'light', closeOnClick })}>Light</button>
              <button mix={menu.radioItem({ value: 'dark', closeOnClick })}>Dark</button>
              <button mix={menu.radioItem({ value: 'system', closeOnClick })}>System</button>
            </div>
          </menu.RadioContext>
        </div>
      </menu.Context>
    )
  }
}

function checked(content: Element) {
  return [...content.querySelectorAll('[role="menuitemradio"][aria-checked="true"]')].map((radio) =>
    radio.textContent?.trim(),
  )
}

function menuItem(container: ParentNode, name: string) {
  let found = [
    ...scope(container).querySelectorAll<HTMLElement>(
      '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]',
    ),
  ].find((element) => element.textContent?.trim() === name)
  assert.ok(found, `no item ${name}`)
  return found
}

interface ActionsProps {
  /** Every action that ran, in order. */
  log: string[]
  /** Actions whose listener keeps the menu open. */
  failing?: string[]
}

// Row actions as an app writes them: each action runs from its own click listener.
function Actions(handle: Handle<ActionsProps>) {
  return () => {
    let { log, failing = [] } = handle.props
    let action = (name: string) =>
      on<HTMLButtonElement, 'click'>('click', (event) => {
        log.push(name)
        if (failing.includes(name)) event.preventDefault()
      })
    return (
      <menu.Context>
        <button mix={[at(100, 100), menu.trigger()]}>Actions</button>
        <div mix={menu.content()}>
          <button mix={[menu.item(), action('Edit')]}>Edit</button>
          <button disabled mix={[menu.item(), action('Archive')]}>
            Archive
          </button>
          <hr />
          <button mix={[menu.item({ variant: 'destructive' }), action('Delete')]}>Delete</button>
        </div>
      </menu.Context>
    )
  }
}

interface ColumnsProps {
  /** Every change the items were told about, in order. */
  log?: string[]
  /** Cancels every change. */
  decline?: boolean
}

// A columns picker as an app writes one: it holds which columns show and updates them from the change event.
function Columns(handle: Handle<ColumnsProps>) {
  let shown = new Set(['email', 'amount'])
  return () => {
    let { log = [], decline = false } = handle.props
    return (
      <menu.Context>
        <button mix={[at(100, 100), menu.trigger()]}>Columns</button>
        <div mix={menu.content()}>
          {['status', 'email', 'amount'].map((column) => (
            <button
              key={column}
              mix={[
                menu.checkboxItem({ checked: shown.has(column) }),
                onMenuCheckedChange((event) => {
                  log.push(`${column}:${event.checked}`)
                  if (decline) return event.preventDefault()
                  if (event.checked) shown.add(column)
                  else shown.delete(column)
                  void handle.update()
                }),
              ]}
            >
              {column}
            </button>
          ))}
        </div>
      </menu.Context>
    )
  }
}

/** Whether the item draws its mark, a check or a chevron, in its own `::after`. */
function drawn(element: Element) {
  let mark = getComputedStyle(element, '::after')
  return mark.content !== 'none' && mark.content !== 'normal'
}

function checkedOptions(content: Element) {
  return [...content.querySelectorAll('[role="menuitemcheckbox"][aria-checked="true"]')].map((option) =>
    option.textContent?.trim(),
  )
}

describe('Dropdown Menu in the browser', () => {
  it('opens below its trigger on a click with focus on the menu, and a choice under the mouse takes focus', async (t) => {
    let { container } = mount(t, <Theme />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(trigger.getAttribute('aria-haspopup'), 'menu')
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.ok(!trigger.hasAttribute('popovertarget'), 'the native fallback stops once it runs')
    assert.equal(content.getAttribute('popover'), 'manual')
    assert.equal(content.getAttribute('aria-labelledby'), trigger.id)

    trigger.focus()
    press(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(content.dataset.side, 'bottom')
    assert.equal(
      Math.round(content.getBoundingClientRect().top),
      Math.round(trigger.getBoundingClientRect().bottom) + 4,
    )
    assert.equal(Math.round(content.getBoundingClientRect().left), Math.round(trigger.getBoundingClientRect().left))
    assert.equal(document.activeElement, content)

    hover(item(content, 'Dark'))
    assert.equal(document.activeElement, item(content, 'Dark'))
  })

  it('reports a choice once, moves the check to it, closes and returns focus to the trigger', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Theme log={log} />)
    await settle()
    let { trigger, content } = parts(container)
    assert.deepEqual(checked(content), ['System'])

    trigger.focus()
    press(trigger)
    await settle()
    press(item(content, 'Dark'))
    await settle()
    assert.deepEqual(log, ['dark'])
    assert.deepEqual(checked(content), ['Dark'])
    assert.equal(drawn(item(content, 'Dark')), true, 'a check on the chosen one')
    assert.equal(drawn(item(content, 'System')), false)
    assert.equal(isOpen(content), false)
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.equal(document.activeElement, trigger)

    // The current choice again closes the menu and reports nothing.
    press(trigger)
    await settle()
    press(item(content, 'Dark'))
    await settle()
    assert.deepEqual(log, ['dark'])
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('keeps the menu open and the choice as it was when a listener declines the change', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Theme log={log} decline />)
    await settle()
    let { trigger, content } = parts(container)
    press(trigger)
    await settle()
    press(item(content, 'Light'))
    await settle()
    assert.deepEqual(log, ['light'])
    assert.deepEqual(checked(content), ['System'])
    assert.equal(isOpen(content), true)
  })

  it('keeps an uncontrolled choice and stays open, and closes for a choice that asks it to', async (t) => {
    let { container } = mount(
      t,
      <menu.Context>
        <button mix={menu.trigger()}>Theme</button>
        <div mix={menu.content()}>
          <menu.RadioContext defaultValue="dark">
            <div mix={menu.radioGroup()}>
              <button mix={menu.radioItem({ value: 'light' })}>Light</button>
              <button mix={menu.radioItem({ value: 'dark', closeOnClick: true })}>Dark</button>
            </div>
          </menu.RadioContext>
        </div>
      </menu.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    trigger.click()
    await settle()
    press(item(content, 'Light'))
    await settle()
    assert.deepEqual(checked(content), ['Light'])
    assert.equal(isOpen(content), true)
    press(item(content, 'Dark'))
    await settle()
    assert.deepEqual(checked(content), ['Dark'])
    assert.equal(isOpen(content), false)
  })

  it('moves focus with the arrow keys, Home, End and typed letters, and closes on Escape', async (t) => {
    let { container } = mount(t, <Theme />)
    await settle()
    let { trigger, content } = parts(container)

    // Enter and Space click the trigger without a pointer, so the first choice takes focus.
    trigger.focus()
    trigger.click()
    await settle()
    assert.equal(focused(), 'Light')
    key('ArrowDown')
    assert.equal(focused(), 'Dark')
    key('End')
    assert.equal(focused(), 'System')
    key('ArrowDown')
    assert.equal(focused(), 'Light', 'the arrows wrap')
    key('ArrowUp')
    assert.equal(focused(), 'System')
    key('Home')
    assert.equal(focused(), 'Light')
    key('d')
    assert.equal(focused(), 'Dark')
    // Letters typed together spell one name; a pause starts a new one.
    await wait(600)
    key('s')
    key('y')
    assert.equal(focused(), 'System')
    await wait(600)
    key('l')
    assert.equal(focused(), 'Light')
    assert.equal(isOpen(content), true)

    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    // ArrowUp opens it at the last choice, ArrowDown at the first.
    key('ArrowUp', trigger)
    await settle()
    assert.equal(focused(), 'System')
    key('Escape')
    await settle()
    key('ArrowDown', trigger)
    await settle()
    assert.equal(focused(), 'Light')
  })

  it('moves focus to the first choice once the page scrolls a trigger below the window into view', async (t) => {
    let { container } = mount(
      t,
      <div mix={css({ paddingBlockStart: '150vh', paddingBlockEnd: '150vh' })}>
        <menu.Context>
          <button mix={menu.trigger()}>Theme</button>
          <div mix={menu.content()}>
            <menu.RadioContext defaultValue="system">
              <div aria-label="Theme" mix={menu.radioGroup()}>
                <button mix={menu.radioItem({ value: 'light' })}>Light</button>
                <button mix={menu.radioItem({ value: 'system' })}>System</button>
              </div>
            </menu.RadioContext>
          </div>
        </menu.Context>
      </div>,
    )
    t.after(() => window.scrollTo(0, 0))
    await settle()
    let { trigger, content } = parts(container)

    // A key can reach the trigger before the browser scrolls it into view, as WebKit's
    // focus() does on its next rendering update. The menu opens hidden, next to a trigger out of view.
    window.scrollTo(0, 0)
    trigger.focus({ preventScroll: true })
    key('ArrowDown', trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(content.hasAttribute('data-anchor-hidden'), true)
    assert.equal(document.activeElement, trigger)

    // While it waits, it asks for no frame of its own: the positioner showing it wakes the focus.
    let frames = countFrames(t)
    await wait(100)
    assert.equal(frames(), 0, 'a menu waiting for its trigger to show requests no frames')
    assert.equal(document.activeElement, trigger)

    // The browser reports the trigger in view on a frame of its own choosing, after the scroll.
    trigger.scrollIntoView({ block: 'center' })
    await frameUntil(() => focused() === 'Light')
    assert.equal(content.hasAttribute('data-anchor-hidden'), false)
    assert.equal(focused(), 'Light')

    // A menu that closes while it waits takes no focus once its trigger shows.
    key('Escape')
    await settle()
    window.scrollTo(0, 0)
    await settle()
    key('ArrowDown', trigger)
    await settle()
    key('Escape', trigger)
    await settle()
    assert.equal(isOpen(content), false)
    trigger.scrollIntoView({ block: 'center' })
    await settle()
    assert.equal(document.activeElement, trigger)
  })

  it('moves from the menu itself to a choice with the arrow keys and letters after a click opened it', async (t) => {
    let { container } = mount(t, <Theme />)
    await settle()
    let { trigger, content } = parts(container)

    for (let [keyName, expected] of [
      ['ArrowDown', 'Light'],
      ['ArrowUp', 'System'],
      ['Home', 'Light'],
      ['End', 'System'],
      ['d', 'Dark'],
    ]) {
      press(trigger)
      await settle()
      assert.equal(document.activeElement, content)
      key(keyName)
      assert.equal(focused(), expected, keyName)
      key('Escape')
      await settle()
    }
  })

  it('spells one name from letters typed after a press opened it, as focus moves from the menu to a choice', async (t) => {
    let { container } = mount(
      t,
      <menu.Context>
        <button mix={[at(100, 100), menu.trigger()]}>Theme</button>
        <div mix={menu.content()}>
          <menu.RadioContext defaultValue="system">
            <div aria-label="Theme" mix={menu.radioGroup()}>
              <button mix={menu.radioItem({ value: 'light' })}>Light</button>
              <button mix={menu.radioItem({ value: 'dark' })}>Dark</button>
              <button mix={menu.radioItem({ value: 'dim' })}>Dim</button>
              <button mix={menu.radioItem({ value: 'system' })}>System</button>
            </div>
          </menu.RadioContext>
        </div>
      </menu.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)

    press(trigger)
    await settle()
    assert.equal(document.activeElement, content)
    key('d')
    assert.equal(focused(), 'Dark', 'the first letter moves focus from the menu to a choice')
    key('i')
    assert.equal(focused(), 'Dim', 'the second letter goes on with the same name')
    await wait(600)
    key('d')
    assert.equal(focused(), 'Dark', 'a pause starts a new name, from the focused choice on')
  })

  it('names its menu by a trigger with an id of its own, which then opens it', async (t) => {
    let { container } = mount(
      t,
      <menu.Context>
        <button id="theme" mix={menu.trigger()}>
          Theme
        </button>
        <div mix={menu.content()}>
          <button mix={menu.item()}>Light</button>
        </div>
      </menu.Context>,
    )
    await settle()
    let trigger = document.getElementById('theme')!
    let content = container.querySelector<HTMLElement>('[role="menu"]')!
    assert.equal(content.getAttribute('aria-labelledby'), 'theme')
    assert.equal(trigger.getAttribute('aria-controls'), content.id)
    press(trigger)
    await settle()
    assert.equal(isOpen(content), true)
  })

  it('closes on Tab and moves on from the trigger, or back with Shift', async (t) => {
    let { container } = mount(
      t,
      <div>
        <button type="button">Before</button>
        <Theme />
        <button type="button">After</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    for (let [shiftKey, expected] of [
      [false, 'After'],
      [true, 'Before'],
    ] as const) {
      trigger.focus()
      trigger.click()
      await settle()
      let event = key('Tab', document.activeElement!, { shiftKey })
      assert.equal(event.defaultPrevented, true)
      await settle()
      assert.equal(isOpen(content), false)
      assert.equal(focused(), expected)
    }
  })

  it('closes on a press elsewhere, leaving focus where the press put it', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Theme modal={false} />
        <button type="button" mix={at(500, 500)}>
          Elsewhere
        </button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Elsewhere')!

    trigger.click()
    await settle()
    elsewhere.focus()
    press(elsewhere)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, elsewhere)
  })

  it('keeps the page inert while a modal menu is open, and lets it go when it closes', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Theme />
        <button type="button">Elsewhere</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = [...container.querySelectorAll('button')].find((button) => button.textContent === 'Elsewhere')!

    trigger.click()
    await settle()
    assert.ok(elsewhere.closest('[inert]'), 'the page waits')
    assert.ok(!trigger.closest('[inert]') && !content.closest('[inert]'))
    key('Escape')
    await settle()
    assert.ok(!elsewhere.closest('[inert]'))
  })

  it('sends open changes with their reason, and keeps the state when a listener declines', async (t) => {
    let reasons: Array<[boolean, MenuOpenChangeReason]> = []
    let decline = false
    let { container } = mount(
      t,
      <menu.Context>
        <button mix={menu.trigger()}>Theme</button>
        <div
          mix={[
            menu.content(),
            onMenuOpenChange((event) => {
              reasons.push([event.open, event.reason])
              if (decline) event.preventDefault()
            }),
          ]}
        >
          <menu.RadioContext defaultValue="dark">
            <div mix={menu.radioGroup()}>
              <button mix={menu.radioItem({ value: 'light', closeOnClick: true })}>Light</button>
            </div>
          </menu.RadioContext>
        </div>
      </menu.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    trigger.focus()
    trigger.click()
    await settle()
    key('Escape')
    await settle()
    key('ArrowDown', trigger)
    await settle()
    press(item(content, 'Light'))
    await settle()
    decline = true
    trigger.click()
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, [
      [true, 'trigger-press'],
      [false, 'escape-key'],
      [true, 'list-navigation'],
      [false, 'item-press'],
      [true, 'trigger-press'],
    ])
  })

  it('submits no form from its trigger or choices', async (t) => {
    let submits = 0
    let { container } = mount(
      t,
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          submits++
        })}
      >
        <Theme />
      </form>,
    )
    await settle()
    let { trigger, content } = parts(container)
    for (let button of container.querySelectorAll('button')) assert.equal(button.type, 'button')
    press(trigger)
    await settle()
    press(item(content, 'Light'))
    await settle()
    assert.equal(submits, 0)
  })

  it('keeps two menus apart', async (t) => {
    let first: string[] = []
    let second: string[] = []
    let { container } = mount(
      t,
      <div>
        <Theme modal={false} log={first} />
        <Theme modal={false} log={second} left={300} />
      </div>,
    )
    await settle()
    let one = parts(container, 0)
    let two = parts(container, 1)
    assert.notEqual(one.content.id, two.content.id)
    assert.equal(one.trigger.getAttribute('aria-controls'), one.content.id)
    assert.equal(two.trigger.getAttribute('aria-controls'), two.content.id)

    press(one.trigger)
    await settle()
    assert.equal(isOpen(one.content), true)
    assert.equal(isOpen(two.content), false)
    press(item(one.content, 'Light'))
    await settle()
    assert.deepEqual(first, ['light'])
    assert.deepEqual(second, [])
    assert.deepEqual(checked(one.content), ['Light'])
    assert.deepEqual(checked(two.content), ['System'])
  })

  it('runs an action once, closes and returns focus to the trigger, and stays open when the action keeps it', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Actions log={log} failing={['Delete']} />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(menuItem(content, 'Edit').getAttribute('role'), 'menuitem')
    assert.equal(menuItem(content, 'Edit').getAttribute('type'), 'button')

    trigger.focus()
    press(trigger)
    await settle()
    press(menuItem(content, 'Edit'))
    await settle()
    assert.deepEqual(log, ['Edit'])
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    press(trigger)
    await settle()
    press(menuItem(content, 'Delete'))
    await settle()
    assert.deepEqual(log, ['Edit', 'Delete'])
    assert.equal(isOpen(content), true)
  })

  it('reaches a disabled action with the keys, activates it by none, and opens on one that works', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Actions log={log} />)
    await settle()
    let { trigger, content } = parts(container)
    let archive = menuItem(content, 'Archive')
    assert.equal(archive.getAttribute('aria-disabled'), 'true')
    assert.equal(archive.dataset.disabled, '')

    trigger.focus()
    key('ArrowDown', trigger)
    await settle()
    assert.equal(focused(), 'Edit')
    key('ArrowDown')
    assert.equal(document.activeElement, archive)
    // Enter and Space click a focused button.
    for (let pressed of ['Enter', ' ']) {
      key(pressed)
      archive.click()
      await settle()
      assert.equal(document.activeElement, archive)
    }
    key('ArrowDown')
    assert.equal(focused(), 'Delete')
    key('Home')
    key('a')
    assert.equal(document.activeElement, archive, 'typed letters find it too')
    key('End')
    assert.equal(focused(), 'Delete')

    hover(archive)
    assert.equal(focused(), 'Delete', 'the mouse passes over it')
    press(archive)
    await settle()
    assert.deepEqual(log, [])
    assert.equal(isOpen(content), true)

    // A button turns Enter into a click.
    menuItem(content, 'Delete').click()
    await settle()
    assert.deepEqual(log, ['Delete'])
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('turns options on and off, keeps the menu open, and keeps them as they were when a listener declines', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Columns log={log} />)
    await settle()
    let { trigger, content } = parts(container)
    assert.deepEqual(checkedOptions(content), ['email', 'amount'])
    assert.equal(menuItem(content, 'status').getAttribute('aria-checked'), 'false')

    trigger.focus()
    press(trigger)
    await settle()
    press(menuItem(content, 'status'))
    await settle()
    press(menuItem(content, 'email'))
    await settle()
    assert.deepEqual(log, ['status:true', 'email:false'])
    assert.deepEqual(checkedOptions(content), ['status', 'amount'])
    assert.equal(drawn(menuItem(content, 'status')), true, 'a check on the option that is on')
    assert.equal(drawn(menuItem(content, 'email')), false)
    assert.equal(isOpen(content), true)

    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    let declined: string[] = []
    let other = mount(t, <Columns log={declined} decline />)
    await settle()
    let second = parts(other.container)
    press(second.trigger)
    await settle()
    press(menuItem(second.content, 'amount'))
    await settle()
    assert.deepEqual(declined, ['amount:false'])
    assert.deepEqual(checkedOptions(second.content), ['email', 'amount'])
    assert.equal(isOpen(second.content), true)
  })

  it('keeps an uncontrolled option, and closes for one that asks it to', async (t) => {
    let { container } = mount(
      t,
      <menu.Context>
        <button mix={menu.trigger()}>View</button>
        <div mix={menu.content()}>
          <button mix={menu.checkboxItem({ defaultChecked: true })}>Status bar</button>
          <button mix={menu.checkboxItem({ closeOnClick: true })}>Panel</button>
        </div>
      </menu.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    trigger.click()
    await settle()
    // Space and Enter turn into a click on a button, as the keyboard sends it.
    menuItem(content, 'Status bar').click()
    await settle()
    assert.deepEqual(checkedOptions(content), [])
    assert.equal(isOpen(content), true)
    menuItem(content, 'Panel').click()
    await settle()
    assert.deepEqual(checkedOptions(content), ['Panel'])
    assert.equal(isOpen(content), false)
  })
})

/** A mouse pointer event on `element`, at its center unless `at` says otherwise. */
function pointer(type: string, element: Element, at = center(element)) {
  element.dispatchEvent(
    new PointerEvent(type, {
      bubbles: type !== 'pointerenter' && type !== 'pointerleave',
      cancelable: true,
      composed: true,
      pointerId: 1,
      isPrimary: true,
      pointerType: 'mouse',
      ...at,
    }),
  )
}

/** The click Enter or Space sends to a focused button. */
function keyClick(element: Element = document.activeElement ?? document.body) {
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
}

function subContent(content: Element) {
  let sub = content.querySelector<HTMLElement>('[data-slot="dropdown-menu-sub-content"]')
  assert.ok(sub, 'no submenu')
  return sub
}

// A File menu as shadcn's examples write one: groups with labels, shortcuts, a submenu and a link.
interface FileProps extends Omit<MenuContextProps, 'children'> {
  left?: number
  subDelay?: number
  /** Wraps the submenu inside the menu, such as in a fieldset. */
  wrapSub?: (sub: RemixNode) => RemixNode
}

function File(handle: Handle<FileProps>) {
  return () => {
    let { left = 200, subDelay, wrapSub = (sub) => sub, ...root } = handle.props
    return (
      <menu.Context {...root}>
        <button mix={[at(left, 100), menu.trigger()]}>File</button>
        <div mix={menu.content()}>
          <div mix={menu.group()}>
            <div mix={menu.label()}>Document</div>
            <button mix={menu.item()}>
              New <span mix={menu.shortcut()}>⌘N</span>
            </button>
            {wrapSub(
              <menu.Context>
                <button mix={menu.subTrigger({ delay: subDelay })}>Share</button>
                <div mix={menu.content()}>
                  <button mix={menu.item()}>Email</button>
                  <button mix={menu.item()}>Message</button>
                </div>
              </menu.Context>,
            )}
            <button disabled mix={menu.item()}>
              Print
            </button>
          </div>
          <hr mix={menu.separator()} />
          <a href="#help" mix={menu.item()}>
            Help
          </a>
        </div>
      </menu.Context>
    )
  }
}

describe('DropdownMenu submenus, groups and links', () => {
  it('opens a submenu with the arrow toward it, closes it with the other or Escape, and an item in it closes every menu', async (t) => {
    let { container } = mount(t, <File />)
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    trigger.focus()
    trigger.click()
    await settle()
    assert.equal(focused(), 'New ⌘N', 'the label and the shortcut are no items of their own')
    key('ArrowDown')
    assert.equal(document.activeElement, share)
    assert.equal(isOpen(sub), false, 'focus alone opens nothing')

    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), true)
    assert.equal(share.getAttribute('aria-expanded'), 'true')
    assert.equal(sub.getAttribute('aria-labelledby'), share.id)
    assert.equal(focused(), 'Email')
    assert.ok(sub.getBoundingClientRect().left >= content.getBoundingClientRect().right - 1, 'beside the menu')
    key('ArrowDown')
    assert.equal(focused(), 'Message', 'the submenu has its own items')
    key('ArrowDown')
    assert.equal(focused(), 'Email')

    key('ArrowLeft')
    await settle()
    assert.equal(isOpen(sub), false)
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, share)

    keyClick(share)
    await settle()
    assert.equal(focused(), 'Email', 'Enter opens it too')
    key('Escape')
    await settle()
    assert.equal(isOpen(sub), false, 'Escape closes only the submenu')
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, share)

    key('ArrowRight')
    await settle()
    keyClick()
    await settle()
    assert.equal(isOpen(content), false, 'an item of the submenu closes every menu')
    assert.equal(isOpen(sub), false)
    assert.equal(document.activeElement, trigger)
  })

  it('tells a submenu that its menu closed it, and Escape in the submenu still says Escape', async (t) => {
    let { container } = mount(
      t,
      <div>
        <File />
        <button type="button" mix={at(500, 100)}>
          After
        </button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let sub = subContent(content)
    let reasons: Array<[string, boolean, MenuOpenChangeReason]> = []
    let listen = (name: string, menu: Element) =>
      menu.addEventListener(MenuOpenChangeEvent.type, (event) => {
        let change = event as MenuOpenChangeEvent
        // A submenu's change bubbles through its menu.
        if (change.target === menu) reasons.push([name, change.open, change.reason])
      })
    listen('menu', content)
    listen('submenu', sub)

    press(trigger)
    await settle()
    key('ArrowDown')
    key('ArrowDown')
    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), true)
    key('Escape')
    await settle()
    assert.equal(isOpen(sub), false)
    assert.equal(isOpen(content), true, 'Escape closes only the submenu')

    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), true)
    key('Tab')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(isOpen(sub), false)
    assert.deepEqual(reasons, [
      ['menu', true, 'trigger-press'],
      ['submenu', true, 'list-navigation'],
      ['submenu', false, 'escape-key'],
      ['submenu', true, 'list-navigation'],
      ['menu', false, 'focus-out'],
      ['submenu', false, 'parent-dismissed'],
    ])
  })

  it('swaps the arrows that open and close a submenu in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div dir="rtl">
        <File left={400} />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let sub = subContent(content)
    trigger.focus()
    trigger.click()
    await settle()
    key('ArrowDown')

    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), false)
    key('ArrowLeft')
    await settle()
    assert.equal(isOpen(sub), true)
    assert.equal(sub.dataset.side, 'left')
    assert.ok(sub.getBoundingClientRect().right <= content.getBoundingClientRect().left + 1)
    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), false)
  })

  it('opens a submenu after the pointer rests on its trigger, and closes it when the pointer moves to another item', async (t) => {
    let { container } = mount(t, <File subDelay={40} />)
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    press(trigger)
    await settle()

    hover(share)
    assert.equal(document.activeElement, share, 'the pointer highlights it')
    await wait(10)
    assert.equal(isOpen(sub), false)
    await settle(50)
    assert.equal(isOpen(sub), true)
    assert.equal(document.activeElement, share, 'focus stays on the trigger')

    // Onto the submenu: it stays, and its item lights up.
    let email = menuItem(sub, 'Email')
    pointer('pointerout', share, center(email))
    pointer('pointerleave', share, center(email))
    hover(email)
    await settle()
    assert.equal(isOpen(sub), true)
    assert.equal(focused(), 'Email')
    assert.ok(share.hasAttribute('data-popup-open'), 'its trigger stays highlighted')

    // Onto another item of the outer menu: it closes.
    let neu = menuItem(content, 'New ⌘N')
    pointer('pointerleave', sub, center(neu))
    hover(neu)
    await settle()
    assert.equal(isOpen(sub), false)
    assert.equal(focused(), 'New ⌘N')
  })

  it('opens no submenu whose trigger a fieldset disabled while the pointer rested on it', async (t) => {
    let { container } = mount(
      t,
      // The fieldset is in the menu, which renders through a portal, away from a fieldset around its trigger.
      <File subDelay={60} modal={false} wrapSub={(sub) => <fieldset>{sub}</fieldset>} />,
    )
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    press(trigger)
    await settle()

    hover(share)
    await wait(10)
    content.querySelector('fieldset')!.disabled = true
    await settle(100)
    assert.equal(isOpen(sub), false, 'the delay finds it disabled')
  })

  it('opens no submenu whose trigger a fieldset disabled when the pointer arrived, though the delay finds it enabled', async (t) => {
    let { container } = mount(t, <File subDelay={60} modal={false} wrapSub={(sub) => <fieldset>{sub}</fieldset>} />)
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    let fieldset = content.querySelector('fieldset')!
    press(trigger)
    await settle()

    fieldset.disabled = true
    hover(share)
    await wait(10)
    fieldset.disabled = false
    await settle(100)
    assert.equal(isOpen(sub), false, 'the pointer arrived on a disabled trigger')

    // The next arrival finds it enabled.
    pointer('pointerleave', share)
    await settle()
    hover(share)
    await settle(100)
    assert.equal(isOpen(sub), true)
  })

  it('opens a submenu on hover in the first legend of a disabled fieldset, which stays enabled', async (t) => {
    let { container } = mount(
      t,
      <File
        subDelay={20}
        modal={false}
        wrapSub={(sub) => (
          <fieldset disabled>
            <legend>{sub}</legend>
          </fieldset>
        )}
      />,
    )
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    assert.equal(share.matches(':disabled'), false)
    press(trigger)
    await settle()

    hover(share)
    await settle(80)
    assert.equal(isOpen(sub), true)
  })

  // Regression: the submenu opened again under a resting pointer; https://github.com/janhesters/remixcn/issues/1488
  it('keeps a submenu closed after Arrow Left or Escape while the pointer rests on its trigger', async (t) => {
    let { container } = mount(t, <File />)
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    trigger.click()
    await settle()

    for (let closing of ['ArrowLeft', 'Escape']) {
      hover(share)
      await settle(200)
      assert.equal(isOpen(sub), true)
      key('ArrowDown', sub)
      key(closing)
      await settle()
      assert.equal(isOpen(sub), false)
      hover(share)
      await settle(300)
      assert.equal(isOpen(sub), false, `${closing} holds while the pointer stays`)

      key('ArrowRight', share)
      await settle()
      assert.equal(isOpen(sub), true, 'the keys open it again')
      key('ArrowLeft')
      await settle()
      let leave = { pointerId: 1, pointerType: 'mouse', bubbles: false }
      share.dispatchEvent(new PointerEvent('pointerleave', leave))
      await settle()
    }

    hover(share)
    await settle(200)
    assert.equal(isOpen(sub), true, 'coming back opens it')
  })

  it('names a group by its label, separates groups, and runs a link item from the keys', async (t) => {
    let { container } = mount(t, <File />)
    await settle()
    let { trigger, content } = parts(container)
    let group = content.querySelector('[role="group"]')!
    assert.equal(document.getElementById(group.getAttribute('aria-labelledby')!)?.textContent, 'Document')
    assert.equal(content.querySelector('[data-slot="dropdown-menu-separator"]')?.tagName, 'HR')

    let followed = 0
    let help = menuItem(content, 'Help')
    help.addEventListener('click', (event) => {
      event.preventDefault()
      followed += 1
    })
    trigger.focus()
    trigger.click()
    await settle()
    key('End')
    assert.equal(document.activeElement, help, 'the keys reach the link, past the disabled item')
    assert.equal(help.getAttribute('role'), 'menuitem')
    key(' ')
    await settle()
    assert.equal(followed, 1, 'Space follows it, as Enter does natively')
  })

  it('closes every menu on Tab from a submenu and moves on from the trigger', async (t) => {
    let { container } = mount(
      t,
      <div>
        <File />
        <button type="button" mix={at(500, 100)}>
          After
        </button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let sub = subContent(content)
    trigger.focus()
    trigger.click()
    await settle()
    key('ArrowDown')
    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), true)

    key('Tab')
    await settle()
    assert.equal(isOpen(sub), false)
    assert.equal(isOpen(content), false)
    assert.equal(focused(), 'After')
  })

  it('keeps focus on an item the keys reached before the frame in which a click moves focus to the menu', async (t) => {
    let { container } = mount(t, <File />)
    await settle()
    let { trigger, content } = parts(container)

    trigger.focus()
    press(trigger)
    // The menu shows once the update commits, and takes focus only on the next frame.
    await Promise.resolve()
    await Promise.resolve()
    assert.equal(isOpen(content), true)
    key('ArrowDown', trigger)
    assert.equal(focused(), 'New ⌘N')
    await settle()
    assert.equal(focused(), 'New ⌘N', 'the frame leaves focus where the keys put it')
  })

  it('closes when it becomes disabled, and stays closed when it starts open and disabled', async (t) => {
    let setDisabled: (disabled: boolean) => void = () => {}
    function Switchable(handle: Handle) {
      let disabled = false
      setDisabled = (next) => {
        disabled = next
        void handle.update()
      }
      return () => <File defaultOpen modal={false} disabled={disabled} />
    }
    let { container } = mount(
      t,
      <div>
        <Switchable />
        <File defaultOpen disabled left={400} />
      </div>,
    )
    await settle()
    let switchable = parts(container, 0)
    let disabledFromTheStart = parts(container, 1)
    assert.equal(isOpen(switchable.content), true)
    assert.equal(isOpen(disabledFromTheStart.content), false)
    assert.ok((disabledFromTheStart.trigger as HTMLButtonElement).disabled)
    assert.ok(!disabledFromTheStart.trigger.hasAttribute('popovertarget'))

    setDisabled(true)
    await settle()
    assert.equal(isOpen(switchable.content), false)
    assert.equal(switchable.trigger.getAttribute('aria-expanded'), 'false')
    assert.ok((switchable.trigger as HTMLButtonElement).disabled)

    setDisabled(false)
    await settle()
    assert.equal(isOpen(switchable.content), false, 'enabling it again leaves it closed')
  })

  it('takes focus only for the request that opens it, not for a keyboard opening its owner declined', async (t) => {
    let setOpen: (open: boolean) => void = () => {}
    function Owned(handle: Handle) {
      let open = false
      setOpen = (next) => {
        open = next
        void handle.update()
      }
      return () => (
        <div>
          <button type="button">Show actions</button>
          <menu.Context open={open} modal={false}>
            <button mix={menu.trigger()}>Actions</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Duplicate</button>
              <button mix={menu.item()}>Archive</button>
            </div>
          </menu.Context>
        </div>
      )
    }
    let { container } = mount(t, <Owned />)
    await settle()
    let { trigger, content } = parts(container)
    let show = container.querySelector('button')!

    show.focus()
    setOpen(true)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, show, 'the app opened it, so focus stays on its button')
    setOpen(false)
    await settle()

    trigger.focus()
    key('ArrowDown')
    await settle()
    assert.equal(isOpen(content), false, 'the owner kept it closed')

    show.focus()
    setOpen(true)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, show, 'the declined Arrow Down left no focus behind')
  })

  it('keeps focus in the menu when the focused item leaves', async (t) => {
    function Removable(handle: Handle) {
      let items = ['Invoice 1', 'Invoice 2', 'Invoice 3']
      return () => (
        <menu.Context>
          <button mix={[at(100, 100), menu.trigger()]}>Invoices</button>
          <div mix={menu.content()}>
            {items.map((name) => (
              <button
                key={name}
                mix={[
                  menu.item({ closeOnClick: false }),
                  on('click', () => {
                    items = items.filter((other) => other !== name)
                    void handle.update()
                  }),
                ]}
              >
                {name}
              </button>
            ))}
          </div>
        </menu.Context>
      )
    }
    let { container } = mount(t, <Removable />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.focus()
    trigger.click()
    await settle()
    key('ArrowDown')
    assert.equal(focused(), 'Invoice 2')

    keyClick()
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(focused(), 'Invoice 1', 'the first item takes focus, not the page')
    key('ArrowDown')
    assert.equal(focused(), 'Invoice 3', 'the keys still work')
  })
})

/** A mouse pointer event of the press `pointerdown` began, at the center of `element` unless `at` says otherwise. */
function mouse(type: string, element: Element, init: PointerEventInit = {}) {
  let event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    composed: true,
    pointerId: 1,
    isPrimary: true,
    pointerType: 'mouse',
    buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1,
    ...center(element),
    ...init,
  })
  element.dispatchEvent(event)
  return event
}

/** Every open change the menu's content is told about from now on, as `open:reason`. */
function recordChanges(content: HTMLElement) {
  let changes: string[] = []
  content.addEventListener(MenuOpenChangeEvent.type, (event) => {
    let change = event as MenuOpenChangeEvent
    // A submenu's change bubbles through its menu.
    if (change.target === content) changes.push(`${change.open}:${change.reason}`)
  })
  return changes
}

const pressTypes = new Set(['pointerup', 'pointercancel', 'pointermove', 'selectstart', 'dragstart'])

/**
 * Records the listeners for a press's end that the page's document gets from now on, and returns which of them
 * still listen: added, and neither removed nor aborted by their signal.
 */
function trackPressListeners(t: TestContext) {
  type Entry = { type: string; listener: EventListenerOrEventListenerObject; capture: boolean }
  let live = new Set<Entry>()
  let add = document.addEventListener
  let remove = document.removeEventListener
  let captures = (options?: boolean | EventListenerOptions) =>
    typeof options === 'boolean' ? options : Boolean(options?.capture)
  document.addEventListener = function (
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions,
  ) {
    add.call(this, type, listener, options)
    let signal = typeof options === 'object' ? options.signal : undefined
    if (!pressTypes.has(type) || signal?.aborted) return
    let entry = { type, listener, capture: captures(options) }
    live.add(entry)
    signal?.addEventListener('abort', () => live.delete(entry))
  }
  document.removeEventListener = function (
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | EventListenerOptions,
  ) {
    remove.call(this, type, listener, options)
    for (let entry of live) {
      if (entry.type === type && entry.listener === listener && entry.capture === captures(options)) live.delete(entry)
    }
  }
  t.after(() => {
    Reflect.deleteProperty(document, 'addEventListener')
    Reflect.deleteProperty(document, 'removeEventListener')
  })
  return () => [...live].map((entry) => entry.type).sort()
}

describe('Dropdown Menu on a mouse press', () => {
  it('opens before the press ends, and runs the item the press ends on once', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Actions log={log} />)
    await settle()
    let { trigger, content } = parts(container)

    mouse('pointerdown', trigger)
    let select = new Event('selectstart', { bubbles: true, cancelable: true })
    document.body.dispatchEvent(select)
    assert.equal(select.defaultPrevented, true, 'the press selects no text on its way')
    await settle()
    assert.equal(isOpen(content), true, 'open while the button is still down')
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(document.activeElement, content)

    let edit = menuItem(content, 'Edit')
    mouse('pointermove', edit)
    assert.equal(focused(), 'Edit', 'the item under the held pointer takes focus')
    mouse('pointerup', edit)
    await settle()
    assert.deepEqual(log, ['Edit'])
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('stays open after a quick click, and closes without a choice when the press ends outside', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Actions log={log} />)
    await settle()
    let { trigger, content } = parts(container)

    press(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'the click that ends a quick press keeps it open')
    press(trigger)
    await settle()
    assert.equal(isOpen(content), false, 'a press on the trigger of an open menu closes it')

    mouse('pointerdown', trigger)
    await settle()
    mouse('pointerup', document.body, { clientX: 700, clientY: 500 })
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(log, [])

    // A quick, short press that slips off the trigger's edge still ends outside.
    let top = trigger.getBoundingClientRect().top
    mouse('pointerdown', trigger, { clientY: top + 1 })
    await settle()
    assert.equal(isOpen(content), true)
    mouse('pointerup', document.body, { clientY: top - 2 })
    await settle()
    assert.equal(isOpen(content), false, 'a release 3 pixels outside within 300 ms closes it')
    assert.deepEqual(log, [])

    mouse('pointerdown', trigger)
    await settle()
    mouse('pointerup', menuItem(content, 'Delete'))
    await settle()
    assert.deepEqual(log, ['Delete'], 'a later press chooses as the first did')
  })

  it('runs nothing for a canceled press or one the menu closed under, and chooses again afterwards', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Actions log={log} />)
    await settle()
    let { trigger, content } = parts(container)
    let edit = () => menuItem(content, 'Edit')

    mouse('pointerdown', trigger)
    await settle()
    mouse('pointercancel', trigger)
    mouse('pointerup', edit())
    await settle()
    assert.deepEqual(log, [])
    assert.equal(isOpen(content), true, 'a canceled press leaves the menu as it was')
    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)

    mouse('pointerdown', trigger)
    await settle()
    key('Escape')
    await settle()
    key('ArrowDown', trigger)
    await settle()
    assert.equal(isOpen(content), true)
    mouse('pointerup', edit())
    await settle()
    assert.deepEqual(log, [], 'the press ended when Escape closed its menu')
    key('Escape')
    await settle()

    // A press released outside the window never sends its release; a move without the button ends it.
    mouse('pointerdown', trigger)
    await settle()
    mouse('pointermove', document.body, { clientX: 700, clientY: 500, buttons: 0 })
    mouse('pointerup', edit())
    await settle()
    assert.deepEqual(log, [])
    assert.equal(isOpen(content), true)
    key('Escape')
    await settle()

    mouse('pointerdown', trigger)
    await settle()
    mouse('pointerup', edit())
    await settle()
    assert.deepEqual(log, ['Edit'])
    assert.equal(isOpen(content), false)
  })

  it('lets only its own press keep the click that ends it from toggling the menu again', async (t) => {
    let { container } = mount(t, <Actions log={[]} />)
    await settle()
    let { trigger, content } = parts(container)
    let changes = recordChanges(content)
    let click = () =>
      trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...center(trigger) }))

    // A pen opens the menu while the mouse lets go elsewhere; the pen's own quick click keeps it open.
    mouse('pointerdown', trigger, { pointerId: 2, pointerType: 'pen' })
    mouse('pointerup', document.body, { pointerId: 1, clientX: 700, clientY: 500 })
    await settle()
    mouse('pointerup', trigger, { pointerId: 2, pointerType: 'pen' })
    click()
    await settle()
    assert.equal(isOpen(content), true, "another pointer's release ends no press of the trigger")
    assert.deepEqual(changes, ['true:trigger-press'])
    key('Escape')
    await settle()

    // A touch that starts and cancels on the trigger while the mouse is held ends nothing either.
    changes.length = 0
    mouse('pointerdown', trigger)
    await settle()
    mouse('pointerdown', trigger, { pointerId: 7, pointerType: 'touch', isPrimary: true })
    mouse('pointercancel', trigger, { pointerId: 7, pointerType: 'touch', isPrimary: true })
    await settle()
    mouse('pointerup', trigger)
    click()
    await settle()
    assert.equal(isOpen(content), true, "the mouse's own click keeps the menu its press opened")
    assert.deepEqual(changes, ['true:trigger-press'])
    key('Escape')
    await settle()

    // Taps that end with their clicks while the mouse is held change nothing either, also with the mouse's ID, as
    // Firefox numbers them.
    changes.length = 0
    mouse('pointerdown', trigger, { pointerId: 0 })
    await settle()
    for (let tap of [1, 2]) {
      mouse('pointerdown', trigger, { pointerId: 0, pointerType: 'touch' })
      mouse('pointerup', trigger, { pointerId: 0, pointerType: 'touch' })
      click()
      await settle()
      assert.equal(isOpen(content), true, `tap ${tap} leaves the menu to the held mouse`)
    }
    mouse('pointerup', trigger, { pointerId: 0 })
    click()
    await settle()
    assert.equal(isOpen(content), true, "the mouse's own click keeps it open")
    assert.deepEqual(changes, ['true:trigger-press'])
    click()
    await settle()
    assert.equal(isOpen(content), false, 'and the next click closes it once')
    assert.deepEqual(changes, ['true:trigger-press', 'false:trigger-press'])

    // A canceled press sends no click, so the next click is a press of its own.
    changes.length = 0
    mouse('pointerdown', trigger)
    await settle()
    mouse('pointercancel', trigger)
    click()
    await settle()
    assert.equal(isOpen(content), false, 'the click after a canceled press closes the menu')
    assert.deepEqual(changes, ['true:trigger-press', 'false:trigger-press'])
    click()
    await settle()
    assert.equal(isOpen(content), true, 'and the next opens it once')

    trigger.focus()
    key('Escape')
    await settle()
    changes.length = 0
    mouse('pointerdown', trigger)
    await settle()
    mouse('pointercancel', trigger)
    key('Escape')
    await settle()
    trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
    await settle()
    assert.equal(isOpen(content), true, 'Enter or Space opens it after a canceled press')
    assert.deepEqual(changes, ['true:trigger-press', 'false:escape-key', 'true:trigger-press'])
  })

  it('lets a later press and the keys open and close a menu once after a pressed trigger left', async (t) => {
    let controls = { show: (_shown: boolean) => {} }
    function Removable(handle: Handle) {
      let shown = true
      controls.show = (next) => {
        shown = next
        void handle.update()
      }
      return () => (shown ? <Actions log={[]} /> : null)
    }
    let { container } = mount(t, <Removable />)
    await settle()

    mouse('pointerdown', parts(container).trigger)
    await settle()
    controls.show(false)
    await settle()
    assert.equal(container.querySelector('[data-slot="dropdown-menu-trigger"]'), null)
    mouse('pointerup', document.body)
    controls.show(true)
    await settle()

    let { trigger, content } = parts(container)
    let changes = recordChanges(content)
    press(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'a press on the new trigger opens its menu')
    press(trigger)
    await settle()
    assert.equal(isOpen(content), false, 'and the next closes it')
    trigger.focus()
    key('ArrowDown', trigger)
    await settle()
    assert.equal(isOpen(content), true, 'the keys open it')
    key('Escape')
    await settle()
    assert.deepEqual(changes, ['true:trigger-press', 'false:trigger-press', 'true:list-navigation', 'false:escape-key'])
  })

  it('stops listening for a pressed trigger’s release once it leaves, while the press is still held', async (t) => {
    let log: string[] = []
    let changes: string[] = []
    let controls = { set: (_parts: { trigger: boolean; menu: boolean }) => {} }
    function Removable(handle: Handle) {
      let shown = { trigger: true, menu: true }
      controls.set = (next) => {
        shown = next
        void handle.update()
      }
      return () =>
        shown.menu ? (
          <menu.Context>
            {shown.trigger ? <button mix={[at(100, 100), menu.trigger()]}>Actions</button> : null}
            <div
              mix={[menu.content(), onMenuOpenChange((event) => void changes.push(`${event.open}:${event.reason}`))]}
            >
              <button mix={[menu.item(), on('click', () => void log.push('Edit'))]}>Edit</button>
            </div>
          </menu.Context>
        ) : null
    }
    let { container } = mount(t, <Removable />)
    await settle()
    let listening = trackPressListeners(t)

    for (let leaving of ['trigger', 'menu'] as const) {
      mouse('pointerdown', parts(container).trigger)
      await settle()
      assert.ok(listening().length > 0, 'the held press listens on the page')
      controls.set({ trigger: false, menu: leaving === 'trigger' })
      await settle()
      assert.equal(container.querySelector('[data-slot="dropdown-menu-trigger"]'), null)
      assert.deepEqual(listening(), [], `once the ${leaving} leaves, nothing waits for the held press to end`)

      // With the mouse still held, a pen presses the trigger that comes back, and its quick click keeps the menu open.
      controls.set({ trigger: true, menu: true })
      await settle()
      changes.length = 0
      let { trigger } = parts(container)
      mouse('pointerdown', trigger, { pointerId: 2, pointerType: 'pen' })
      await settle()
      mouse('pointerup', trigger, { pointerId: 2, pointerType: 'pen' })
      trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...center(trigger) }))
      await settle()
      assert.equal(isOpen(parts(container).content), true, `after the ${leaving} left, a pen press opens the menu`)

      // The first press's release, on an item, belongs to no trigger or menu any more.
      mouse('pointerup', menuItem(parts(container).content, 'Edit'))
      await settle()
      assert.equal(isOpen(parts(container).content), true, 'the held press’s release leaves the menu open')
      assert.deepEqual(log, [], 'and runs no item')
      press(trigger)
      await settle()
      assert.equal(isOpen(parts(container).content), false, 'the next press closes it once')
      assert.deepEqual(changes, ['true:trigger-press', 'false:trigger-press'])
    }
  })

  it('leaves a touch to the tap, which opens the menu on its click', async (t) => {
    let log: string[] = []
    let { container } = mount(t, <Actions log={log} />)
    await settle()
    let { trigger, content } = parts(container)

    let down = mouse('pointerdown', trigger, { pointerType: 'touch' })
    assert.equal(down.defaultPrevented, false)
    await settle()
    assert.equal(isOpen(content), false)
    mouse('pointerup', trigger, { pointerType: 'touch' })
    trigger.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...center(trigger) }))
    await settle()
    assert.equal(isOpen(content), true)
  })
})

describe('Dropdown Menu where its caller renders it', () => {
  it('stays where its caller put it, in its trigger’s direction and theme, a submenu inside its menu, and Escape closes the submenu first', async (t) => {
    let { container } = mount(
      t,
      <div dir="rtl" data-theme="dark">
        <File />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let share = menuItem(content, 'Share')
    let sub = subContent(content)
    assert.equal(content.parentElement, trigger.parentElement, 'beside its trigger, where the caller wrote it')
    assert.ok(content.contains(sub), 'a submenu stays inside the menu it opens from')
    assert.equal(getComputedStyle(content).direction, 'rtl')
    assert.equal(content.closest('[data-theme]')?.getAttribute('data-theme'), 'dark')

    trigger.focus()
    trigger.click()
    await settle()
    key('ArrowDown')
    assert.equal(document.activeElement, share)
    // In right-to-left text, the arrow that points at the submenu is Arrow Left.
    key('ArrowLeft')
    await settle()
    assert.equal(isOpen(sub), true)
    assert.equal(focused(), 'Email')

    key('Escape')
    await settle()
    assert.equal(isOpen(sub), false)
    assert.equal(isOpen(content), true, 'Escape closes the submenu before its menu')
    assert.equal(document.activeElement, share)

    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('works in a modal dialog, where its items take focus and run', async (t) => {
    let log: string[] = []
    let { container } = mount(
      t,
      <dialog>
        <menu.Context>
          <button mix={menu.trigger()}>Actions</button>
          <div mix={menu.content()}>
            <button mix={[menu.item(), on('click', () => void log.push('Edit'))]}>Edit</button>
            <button mix={menu.item()}>Delete</button>
          </div>
        </menu.Context>
        <button type="button">Close</button>
      </dialog>,
    )
    let dialog = container.querySelector('dialog')!
    dialog.showModal()
    t.after(() => dialog.close())
    await settle()
    let { trigger, content } = parts(container)
    assert.ok(dialog.contains(content), 'inside the dialog')

    trigger.focus()
    trigger.click()
    await settle()
    assert.equal(focused(), 'Edit', 'the page outside the dialog is inert, the menu isn’t')
    key('ArrowDown')
    assert.equal(focused(), 'Delete')
    menuItem(content, 'Edit').click()
    await settle()
    assert.deepEqual(log, ['Edit'])
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    // Tab closes the menu and moves on from its trigger, within the dialog.
    trigger.click()
    await settle()
    key('Tab')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(focused(), 'Close')
  })
})

/** A menu around one caller's element, for the mixins tested on their own. */
const inMenu = (element: RemixNode) => (
  <menu.Context modal={false}>
    <button mix={[at(100, 100), menu.trigger()]}>Open</button>
    <div mix={menu.content()}>{element}</div>
  </menu.Context>
)

/** Clicks `element` and reports whether the menu left the browser's default action, such as following a link, alone. */
function clickKeepsDefault(element: HTMLElement) {
  let kept = false
  let last = (event: Event) => {
    kept = !event.defaultPrevented
    // The test page stays where it is.
    event.preventDefault()
  }
  window.addEventListener('click', last, { once: true })
  element.click()
  window.removeEventListener('click', last)
  return kept
}

describe('menu mixins on the caller’s elements', () => {
  it('makes a plain button the trigger, on the server and once it hydrates', async (t) => {
    let html = await serverHtml(<button mix={menu.trigger()}>Open</button>, (element) => (
      <menu.Context>
        {element}
        <div mix={menu.content()} />
      </menu.Context>
    ))
    assert.match(html, /<button[^>]*aria-haspopup="menu"[^>]*popovertarget="[^"]+"/)

    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={menu.trigger()}>Open</button>, {
      server: true,
      within: (element) => (
        <menu.Context>
          {element}
          <div mix={menu.content()}>
            <button mix={menu.item()}>Edit</button>
          </div>
        </menu.Context>
      ),
    })
    await settle()
    let trigger = mounted.element
    let content = document.getElementById(trigger.getAttribute('aria-controls')!)!
    assert.equal(trigger.type, 'button')
    assert.equal(trigger.hasAttribute('popovertarget'), false, 'the script opens it from now on')
    trigger.click()
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  })

  it('runs a button item’s action and closes, or stays open when a listener cancels its select', async (t) => {
    let selected = 0
    let cancel = true
    let mounted = await mountMixins<HTMLButtonElement>(
      t,
      <button
        mix={[
          menu.item(),
          onMenuSelect((event) => {
            selected += 1
            if (cancel) event.preventDefault()
          }),
        ]}
      >
        Edit
      </button>,
      { within: inMenu },
    )
    await settle()
    let content = mounted.element.closest<HTMLElement>('[role="menu"]')!
    let trigger = document.getElementById(content.getAttribute('aria-labelledby')!)!
    trigger.click()
    await settle()
    mounted.element.click()
    await settle()
    assert.equal(selected, 1)
    assert.equal(isOpen(content), true, 'a canceled select keeps the menu open')

    cancel = false
    mounted.element.click()
    await settle()
    assert.equal(selected, 2)
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('follows a real link item, and keeps the page where it is when its select is canceled', async (t) => {
    let cancel = false
    let mounted = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#billing" mix={[menu.item(), onMenuSelect((event) => void (cancel && event.preventDefault()))]}>
        Billing
      </a>,
      { within: inMenu, server: true },
    )
    await settle()
    let link = mounted.element
    assert.equal(link.getAttribute('role'), 'menuitem')
    assert.equal(link.hasAttribute('type'), false)
    let content = link.closest<HTMLElement>('[role="menu"]')!
    let trigger = document.getElementById(content.getAttribute('aria-labelledby')!)!

    trigger.click()
    await settle()
    cancel = true
    assert.equal(clickKeepsDefault(link), false, 'a canceled select keeps the link from navigating')
    await settle()
    assert.equal(isOpen(content), true)

    cancel = false
    assert.equal(clickKeepsDefault(link), true, 'the browser follows the link')
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('names the group around a label once it runs, and lets go of it when the label leaves', async (t) => {
    let mounted = await mountMixins(t, <div mix={menu.label()}>Account</div>, {
      within: (element) =>
        inMenu(
          <div mix={menu.group()}>
            {element}
            <button mix={menu.item()}>Profile</button>
          </div>,
        ),
    })
    await settle()
    let label = mounted.element
    let group = label.closest('[role="group"]')!
    assert.ok(label.id)
    assert.equal(group.getAttribute('aria-labelledby'), label.id)

    await mounted.unmount()
    await settle()
    assert.equal(group.hasAttribute('aria-labelledby'), false)
  })

  it('leaves a group its caller named alone', async (t) => {
    let mounted = await mountMixins(t, <div mix={menu.label()}>Account</div>, {
      within: (element) =>
        inMenu(
          <div aria-label="Your account" mix={menu.group()}>
            {element}
          </div>,
        ),
    })
    await settle()
    let group = mounted.element.closest('[role="group"]')!
    assert.equal(group.hasAttribute('aria-labelledby'), false)
  })

  it('follows an option’s checked state as its options change', async (t) => {
    let mounted = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={menu.checkboxItem({ checked: true })}>Status</button>,
      { within: inMenu },
    )
    await settle()
    assert.equal(mounted.element.getAttribute('aria-checked'), 'true')
    assert.equal(drawn(mounted.element), true)
    await mounted.update({ element: <button mix={menu.checkboxItem({ checked: false })}>Status</button> })
    assert.equal(mounted.element.getAttribute('aria-checked'), 'false')
    assert.equal(drawn(mounted.element), false)
  })

  it('draws a separator on any element, and leaves an <hr> its own role', async (t) => {
    let line = await mountMixins(t, <div mix={menu.separator()} />, { within: inMenu })
    assert.equal(line.element.getAttribute('role'), 'separator')
    let rule = await mountMixins(t, <hr mix={menu.separator()} />, { within: inMenu })
    assert.equal(rule.element.hasAttribute('role'), false)
  })
})

describe('Dropdown Menu on a trigger with a tooltip', () => {
  it('describes the trigger with the tooltip, which a press closes as the menu opens', async (t) => {
    let { container } = mount(
      t,
      <menu.Context>
        <tooltip.Context>
          <button aria-label="More" mix={[at(100, 100), tooltip.trigger({ delay: 0 }), menu.trigger()]}>
            …
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>More actions</div>
          </tooltip.Portal>
        </tooltip.Context>
        <div mix={menu.content()}>
          <button mix={menu.item()}>Archive</button>
        </div>
      </menu.Context>,
    )
    await settle()
    let trigger = container.querySelector<HTMLButtonElement>('button[aria-label="More"]')!
    let content = document.getElementById(trigger.getAttribute('aria-controls')!)!
    let tip = document.getElementById(trigger.getAttribute('aria-describedby')!)!
    assert.equal(trigger.getAttribute('aria-haspopup'), 'menu')
    assert.equal(tip.textContent, 'More actions')

    hover(trigger)
    await settle(50)
    assert.equal(isOpen(tip), true, 'the pointer resting on it shows the tooltip')
    trigger.focus()
    press(trigger)
    await settle(200)
    assert.equal(isOpen(content), true)
    assert.equal(isOpen(tip), false, 'the press closes the tooltip')
    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })
})
