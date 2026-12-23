import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { menu, menubar, MenuOpenChangeEvent, onMenuOpenChange } from './menubar.tsx'
import type { MenubarContextProps } from './menubar.tsx'
import type { MenuContextProps } from './dropdown-menu.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function settle(ms = 20) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function center(element: Element) {
  let rect = element.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

function pointer(type: string, element: Element) {
  element.dispatchEvent(
    new PointerEvent(type, {
      bubbles: type !== 'pointerenter' && type !== 'pointerleave',
      cancelable: true,
      composed: true,
      pointerId: 1,
      isPrimary: true,
      pointerType: 'mouse',
      ...center(element),
    }),
  )
}

function press(element: Element) {
  pointer('pointerdown', element)
  pointer('pointerup', element)
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...center(element) }))
}

function key(name: string, target: Element = document.activeElement ?? document.body) {
  let event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })
  target.dispatchEvent(event)
  return event
}

function focused() {
  return document.activeElement?.textContent?.trim() ?? ''
}

const at = css({ position: 'fixed', left: '100px', top: '100px', margin: 0 })

/** A menu of the test's menubar: its Context's props, and a listener for its open-change event. */
interface MenuProps extends MenuContextProps {
  onChange?: (event: MenuOpenChangeEvent) => void
}

interface AppProps extends MenubarContextProps {
  file?: MenuProps
  edit?: MenuProps
}

function App(handle: Handle<AppProps>) {
  return () => {
    let { file = {}, edit = {}, ...bar } = handle.props
    let { onChange: onFile, ...fileProps } = file
    let { onChange: onEdit, ...editProps } = edit
    return (
      <div>
        <menubar.Context {...bar}>
          <div mix={[menubar.root(), at]}>
            <menu.Context {...fileProps}>
              <button mix={menubar.trigger()}>File</button>
              <div mix={[menu.content(), onMenuOpenChange((event) => onFile?.(event))]}>
                <button mix={menu.item()}>New invoice</button>
                <menu.Context>
                  <button mix={menu.subTrigger()}>Export</button>
                  <div mix={menu.content()}>
                    <button mix={menu.item()}>PDF</button>
                    <button mix={menu.item()}>CSV</button>
                  </div>
                </menu.Context>
              </div>
            </menu.Context>
            <menu.Context {...editProps}>
              <button mix={menubar.trigger()}>Edit</button>
              <div mix={[menu.content(), onMenuOpenChange((event) => onEdit?.(event))]}>
                <button mix={menu.item()}>Undo</button>
              </div>
            </menu.Context>
            <menu.Context disabled>
              <button mix={menubar.trigger()}>Share</button>
              <div mix={menu.content()}>
                <button mix={menu.item()}>Email</button>
              </div>
            </menu.Context>
            <menu.Context>
              <button mix={menubar.trigger()}>View</button>
              <div mix={menu.content()}>
                <button mix={menu.checkboxItem()}>Status bar</button>
              </div>
            </menu.Context>
          </div>
        </menubar.Context>
        <button type="button">After</button>
      </div>
    )
  }
}

function parts(container: ParentNode) {
  let menubar = container.querySelector<HTMLElement>('[role="menubar"]')!
  let triggers = [...container.querySelectorAll<HTMLElement>('[data-slot="menubar-trigger"]')]
  let trigger = (name: string) => triggers.find((element) => element.textContent === name)!
  // Each menu stays where it's written, inside the bar, and shows in the top layer.
  let content = (name: string) => document.getElementById(trigger(name).getAttribute('aria-controls')!)!
  return { menubar, triggers, trigger, content }
}

function openMenus(container: ParentNode) {
  let triggers = [...container.querySelectorAll('[data-slot="menubar-trigger"]')]
  return [...document.querySelectorAll('[data-slot="menubar-content"]:popover-open')]
    .filter((content) => triggers.some((trigger) => trigger.getAttribute('aria-controls') === content.id))
    .map((content) => document.getElementById(content.getAttribute('aria-labelledby')!)?.textContent)
}

interface ChangingState {
  shown: boolean
  disabled: boolean
  barDisabled: boolean
  update: () => void
}

/** A menubar whose Reports menu the test removes, restores, disables and enables, as an app would. */
function changing() {
  let state: ChangingState = { shown: true, disabled: false, barDisabled: false, update: () => {} }
  function Changing(handle: Handle) {
    state.update = () => void handle.update()
    return () => (
      <div>
        <menubar.Context disabled={state.barDisabled}>
          <div mix={[menubar.root(), at]}>
            <menu.Context>
              <button mix={menubar.trigger()}>File</button>
              <div mix={menu.content()}>
                <button mix={menu.item()}>New invoice</button>
              </div>
            </menu.Context>
            {state.shown ? (
              <menu.Context disabled={state.disabled}>
                <button mix={menubar.trigger()}>Reports</button>
                <div mix={menu.content()}>
                  <button mix={menu.item()}>Revenue</button>
                </div>
              </menu.Context>
            ) : null}
          </div>
        </menubar.Context>
        <button type="button">After</button>
      </div>
    )
  }
  return { state, node: <Changing /> }
}

describe('Menubar in the browser', () => {
  it('keeps one tab stop and moves between its buttons with the arrows, past a disabled one', async (t) => {
    let { container } = mount(t, <App />)
    await settle()
    let { triggers, trigger } = parts(container)
    assert.deepEqual(
      triggers.map((element) => element.tabIndex),
      [0, -1, -1, -1],
    )

    trigger('File').focus()
    key('ArrowRight')
    assert.equal(focused(), 'Edit')
    key('ArrowRight')
    assert.equal(focused(), 'View', 'skips the disabled menu')
    key('ArrowRight')
    assert.equal(focused(), 'File', 'wraps around')
    key('End')
    assert.equal(focused(), 'View')
    assert.equal(trigger('View').tabIndex, 0)
  })

  it('opens a menu at its first item with Arrow Down, and Escape returns to its button', async (t) => {
    let { container } = mount(t, <App />)
    await settle()
    let { trigger, content, menubar } = parts(container)
    assert.ok(menubar.contains(content('Edit')), 'each menu stays where it is written')

    trigger('Edit').focus()
    key('ArrowDown')
    await settle()
    assert.deepEqual(openMenus(container), ['Edit'])
    assert.equal(focused(), 'Undo')
    assert.ok(menubar.hasAttribute('data-has-submenu-open'))
    assert.ok(content('Edit').getBoundingClientRect().top >= trigger('Edit').getBoundingClientRect().bottom + 7)

    key('Escape')
    await settle()
    assert.deepEqual(openMenus(container), [])
    assert.equal(document.activeElement, trigger('Edit'))
    assert.ok(!menubar.hasAttribute('data-has-submenu-open'))
  })

  it('moves to the menu beside it with Arrow Left and Right, unless they open or close a submenu', async (t) => {
    let { container } = mount(t, <App />)
    await settle()
    let { trigger, content } = parts(container)

    trigger('File').focus()
    key('ArrowDown')
    await settle()
    key('ArrowRight')
    await settle()
    assert.deepEqual(openMenus(container), ['Edit'])
    assert.equal(document.activeElement, content('Edit'), 'the menu itself takes focus')
    key('ArrowDown')
    assert.equal(focused(), 'Undo', 'so Arrow Down reaches its first item')

    key('ArrowLeft')
    await settle()
    assert.deepEqual(openMenus(container), ['File'])
    key('ArrowDown')
    key('ArrowDown')
    assert.equal(focused(), 'Export')
    key('ArrowRight')
    await settle()
    assert.equal(focused(), 'PDF', 'the submenu opens instead')
    key('ArrowLeft')
    await settle()
    assert.equal(focused(), 'Export', 'and closes first')

    key('ArrowLeft')
    await settle()
    assert.deepEqual(openMenus(container), ['View'], 'wraps around, past the disabled menu')
    assert.equal(document.activeElement, content('View'))
  })

  it('opens the menu under the pointer once one is open, and a click there keeps it', async (t) => {
    let { container } = mount(t, <App />)
    await settle()
    let { trigger } = parts(container)

    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(openMenus(container), [], 'hover alone opens nothing')

    press(trigger('File'))
    await settle()
    assert.deepEqual(openMenus(container), ['File'])
    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(openMenus(container), ['Edit'])
    press(trigger('Edit'))
    await settle()
    assert.deepEqual(openMenus(container), ['Edit'], 'the click keeps the menu the pointer opened')
    press(trigger('Edit'))
    await settle()
    assert.deepEqual(openMenus(container), [])
  })

  it('asks the next menu to open, then the open one to close, and keeps File alone open with focus on its button when it refuses', async (t) => {
    let calls: string[] = []
    let refuse = false
    let { container } = mount(
      t,
      <App
        file={{
          onChange: (event) => {
            calls.push(`file ${event.open} ${event.reason}`)
            if (refuse && event.reason === 'sibling-open') event.preventDefault()
          },
        }}
        edit={{ onChange: (event) => calls.push(`edit ${event.open} ${event.reason}`) }}
      />,
    )
    await settle()
    let { trigger } = parts(container)

    trigger('File').focus()
    key('ArrowDown')
    await settle()
    assert.deepEqual(calls.splice(0), ['file true list-navigation'])

    refuse = true
    for (let [move, reason] of [
      [() => key('ArrowRight'), 'list-navigation'],
      [() => pointer('pointerenter', trigger('Edit')), 'trigger-hover'],
    ] as const) {
      // The keys ask from inside File's menu, the pointer from anywhere.
      if (reason === 'list-navigation')
        parts(container).content('File').querySelector<HTMLElement>('[role="menuitem"]')!.focus()
      move()
      await settle()
      assert.deepEqual(
        calls.splice(0),
        [`edit true ${reason}`, `file false sibling-open`, `edit false sibling-close-refused`],
        reason,
      )
      assert.deepEqual(openMenus(container), ['File'], reason)
      assert.equal(trigger('File').getAttribute('aria-expanded'), 'true', reason)
      assert.equal(trigger('Edit').getAttribute('aria-expanded'), 'false', reason)
      assert.equal(document.activeElement, trigger('File'), `${reason}: focus is on File's button`)
      assert.ok(document.querySelector('[inert]'), `${reason}: the page still waits behind File`)
    }

    refuse = false
    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true trigger-hover', 'file false sibling-open'])
    assert.deepEqual(openMenus(container), ['Edit'], 'the retry opens only Edit')
    assert.equal(trigger('File').getAttribute('aria-expanded'), 'false')

    key('Escape', parts(container).content('Edit'))
    await settle()
    assert.deepEqual(openMenus(container), [])
    assert.equal(document.querySelector('[inert]'), null, 'and no layer stays behind')
  })

  it('retries a refused switch by the keys once File lets go', async (t) => {
    let refuse = true
    let { container } = mount(
      t,
      <App
        file={{
          onChange: (event) => {
            if (refuse && event.reason === 'sibling-open') event.preventDefault()
          },
        }}
      />,
    )
    await settle()
    let { trigger } = parts(container)

    trigger('File').focus()
    key('ArrowDown')
    await settle()
    key('ArrowRight')
    await settle()
    assert.deepEqual(openMenus(container), ['File'])
    assert.equal(document.activeElement, trigger('File'))

    refuse = false
    key('ArrowDown')
    await settle()
    assert.equal(focused(), 'New invoice')
    key('ArrowRight')
    await settle()
    assert.deepEqual(openMenus(container), ['Edit'])
    assert.equal(focused(), 'Undo')
  })

  it('keeps Edit closed when File refuses, also when its owner already took the opening, and opens it on a retry', async (t) => {
    let calls: string[] = []
    let refuse = true
    let reset = true
    let editOpen = false
    function Owner(handle: Handle) {
      return () => (
        <App
          file={{
            onChange: (event) => {
              if (refuse && event.reason === 'sibling-open') event.preventDefault()
            },
          }}
          edit={{
            open: editOpen,
            onChange: (event) => {
              calls.push(`edit ${event.open} ${event.reason}`)
              if (!event.open && event.reason === 'sibling-close-refused' && !reset) return
              editOpen = event.open
              void handle.update()
            },
          }}
        />
      )
    }
    let { container } = mount(t, <Owner />)
    await settle()
    let { trigger } = parts(container)

    press(trigger('File'))
    await settle()
    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true trigger-hover', 'edit false sibling-close-refused'])
    assert.equal(editOpen, false, 'the owner reset its state')
    assert.deepEqual(openMenus(container), ['File'])
    assert.equal(document.activeElement, trigger('File'))

    reset = false
    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true trigger-hover', 'edit false sibling-close-refused'])
    assert.equal(editOpen, true, 'the owner kept its state')
    assert.deepEqual(openMenus(container), ['File'], 'Edit stays closed all the same')
    assert.equal(trigger('Edit').getAttribute('aria-expanded'), 'false')
    assert.equal(document.querySelectorAll('[data-slot="menubar-content"]:popover-open').length, 1)

    refuse = false
    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true trigger-hover'])
    assert.deepEqual(openMenus(container), ['Edit'], 'the retry opens only Edit')
  })

  it('keeps File open when its owner holds it open, and tells Edit once', async (t) => {
    let calls: string[] = []
    let hold = true
    let fileOpen = false
    function Owner(handle: Handle) {
      return () => (
        <App
          file={{
            open: fileOpen,
            onChange: (event) => {
              if (!event.open && hold) return
              fileOpen = event.open
              void handle.update()
            },
          }}
          edit={{ onChange: (event) => calls.push(`edit ${event.open} ${event.reason}`) }}
        />
      )
    }
    let { container } = mount(t, <Owner />)
    await settle()
    let { trigger } = parts(container)

    trigger('File').focus()
    key('ArrowDown')
    await settle()
    assert.equal(focused(), 'New invoice')
    key('ArrowRight')
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true list-navigation', 'edit false sibling-close-refused'])
    assert.deepEqual(openMenus(container), ['File'])
    assert.equal(trigger('Edit').getAttribute('aria-expanded'), 'false')
    assert.equal(document.activeElement, trigger('File'))

    hold = false
    key('ArrowDown')
    await settle()
    key('ArrowRight')
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true list-navigation'])
    assert.deepEqual(openMenus(container), ['Edit'])
    assert.equal(fileOpen, false)
    assert.equal(focused(), 'Undo')
  })

  it("leaves File open, with its item and layer, when Edit's owner keeps Edit closed or its event is canceled", async (t) => {
    let calls: string[] = []
    let mirror = false
    let editOpen = false
    function Owner(handle: Handle) {
      return () => (
        <App
          file={{ onChange: (event) => calls.push(`file ${event.open} ${event.reason}`) }}
          edit={{
            open: editOpen,
            onChange: (event) => {
              // An owner follows only the requests no other listener canceled.
              if (event.defaultPrevented) return
              calls.push(`edit ${event.open} ${event.reason}`)
              if (!mirror) return
              editOpen = event.open
              void handle.update()
            },
          }}
        />
      )
    }
    let { container } = mount(t, <Owner />)
    await settle()
    let { trigger, content } = parts(container)
    let newInvoice = content('File').querySelector<HTMLElement>('[role="menuitem"]')!

    trigger('File').focus()
    key('ArrowDown')
    await settle()
    assert.equal(focused(), 'New invoice')
    calls.length = 0

    let stays = async (label: string) => {
      assert.deepEqual(openMenus(container), ['File'], label)
      assert.equal(trigger('File').getAttribute('aria-expanded'), 'true', label)
      assert.equal(trigger('Edit').getAttribute('aria-expanded'), 'false', label)
      assert.equal(document.querySelectorAll('[data-slot="menubar-content"]:popover-open').length, 1, label)
      assert.ok(document.querySelector('[inert]'), `${label}: File's layer stays`)
    }

    // The owner hears the request but keeps `open={false}`.
    key('ArrowRight')
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true list-navigation'], 'File is never asked to close')
    await stays('owner keeps it closed, by the keys')
    assert.equal(document.activeElement, newInvoice, 'focus stays on the item')
    pointer('pointerenter', trigger('Edit'))
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true trigger-hover'])
    await stays('owner keeps it closed, by the pointer')

    // A listener ahead of the owner's cancels Edit's event, and the owner would open it: the request ends.
    mirror = true
    let veto = (event: Event) => event.preventDefault()
    document.addEventListener(MenuOpenChangeEvent.type, veto, true)
    newInvoice.focus()
    key('ArrowRight')
    await settle()
    assert.deepEqual(calls.splice(0), [], 'the canceled event ends the request')
    assert.equal(editOpen, false)
    await stays('event canceled')
    assert.equal(document.activeElement, newInvoice)

    // Without the veto, the owner opens Edit, and only then is File asked to close.
    document.removeEventListener(MenuOpenChangeEvent.type, veto, true)
    key('ArrowRight')
    await settle()
    assert.deepEqual(calls.splice(0), ['edit true list-navigation', 'file false sibling-open'])
    assert.deepEqual(openMenus(container), ['Edit'])
    assert.equal(focused(), 'Undo')
  })

  it('keeps File open and Edit closed when Edit declines to open', async (t) => {
    let calls: string[] = []
    let { container } = mount(
      t,
      <App
        file={{ onChange: (event) => calls.push(`file ${event.open} ${event.reason}`) }}
        edit={{ onChange: (event) => event.preventDefault() }}
      />,
    )
    await settle()
    let { trigger } = parts(container)
    trigger('File').focus()
    key('ArrowDown')
    await settle()
    key('ArrowRight')
    await settle()
    assert.deepEqual(calls, ['file true list-navigation'], 'File is never asked to close')
    assert.deepEqual(openMenus(container), ['File'])
    assert.equal(focused(), 'New invoice')
  })

  it('opens a menu with defaultOpen without taking focus', async (t) => {
    let { container } = mount(t, <App modal={false} edit={{ defaultOpen: true }} />)
    await settle()
    assert.deepEqual(openMenus(container), ['Edit'])
    assert.equal(container.contains(document.activeElement), false)
  })

  it('keeps the menubar usable while the rest of the page waits', async (t) => {
    let { container } = mount(t, <App />)
    await settle()
    let { trigger, menubar } = parts(container)
    let after = [...container.querySelectorAll('button')].find((button) => button.textContent === 'After')!

    press(trigger('File'))
    await settle()
    assert.ok(after.closest('[inert]'))
    assert.equal(menubar.closest('[inert]'), null)
    press(trigger('View'))
    await settle()
    assert.deepEqual(openMenus(container), ['View'])
  })

  it('leaves a menu closed and the page usable when the open menu is removed and comes back', async (t) => {
    let { state, node } = changing()
    let { container } = mount(t, node)
    await settle()
    parts(container).trigger('Reports').focus()
    key('ArrowDown')
    await settle()
    assert.deepEqual(openMenus(container), ['Reports'])
    assert.equal(focused(), 'Revenue')

    state.shown = false
    state.update()
    await settle()
    state.shown = true
    state.update()
    await settle()
    assert.deepEqual(openMenus(container), [])
    assert.equal(parts(container).trigger('Reports').getAttribute('aria-expanded'), 'false')
    assert.equal(document.querySelector('[inert]'), null)
  })

  it('leaves a menu closed and the page usable when the open menu or the menubar is disabled and enabled again', async (t) => {
    let { state, node } = changing()
    let { container } = mount(t, node)
    await settle()

    for (let flag of ['disabled', 'barDisabled'] as const) {
      parts(container).trigger('Reports').focus()
      key('ArrowDown')
      await settle()
      assert.deepEqual(openMenus(container), ['Reports'], flag)

      state[flag] = true
      state.update()
      await settle()
      assert.deepEqual(openMenus(container), [], flag)
      state[flag] = false
      state.update()
      await settle()
      assert.deepEqual(openMenus(container), [], flag)
      assert.equal(parts(container).trigger('Reports').getAttribute('aria-expanded'), 'false', flag)
      assert.equal(document.querySelector('[inert]'), null, flag)
    }
  })

  it('closes every menu when the whole menubar is disabled', async (t) => {
    let { container } = mount(t, <App disabled />)
    await settle()
    let { trigger } = parts(container)

    press(trigger('File'))
    trigger('Edit').focus()
    key('ArrowDown')
    await settle()
    assert.deepEqual(openMenus(container), [])
  })
})

/** Gives every menu a fade, as the theme's motion token does: browser tests run without the theme. */
// Long enough that a busy machine still checks a fading menu before its fade ends.
const fadeMs = 600

function slowExits(t: TestContext) {
  document.documentElement.style.setProperty('--duration-fast', `${fadeMs}ms`)
  t.after(() => document.documentElement.style.removeProperty('--duration-fast'))
}

describe('Menubar menus closing', () => {
  it('fades the menu and submenu it leaves out of reach, so the next menu takes every key and press', async (t) => {
    slowExits(t)
    let { container } = mount(t, <App />)
    await settle()
    let { trigger, content } = parts(container)

    trigger('File').focus()
    key('ArrowDown')
    await settle(fadeMs + 50)
    key('ArrowDown')
    assert.equal(focused(), 'Export')
    key('ArrowRight')
    await settle(fadeMs + 50)
    assert.equal(focused(), 'PDF')
    let file = content('File')
    let exportMenu = document.getElementById(document.activeElement!.closest('[role="menu"]')!.id)!
    let fileLeft = file.offsetLeft

    // From the submenu, the arrow moves on to the next menu of the bar.
    key('ArrowRight')
    await settle()
    let edit = content('Edit')
    assert.ok(edit.matches(':popover-open'))
    assert.equal(focused(), 'Undo')
    for (let menu of [file, exportMenu]) {
      assert.ok(menu.matches(':popover-open'), `${menu.dataset.slot} still fades`)
      assert.ok(menu.hasAttribute('inert'), `${menu.dataset.slot} is out of reach`)
    }
    assert.equal(file.offsetLeft, fileLeft, 'it fades where it was')
    // Where the fading menus still show, presses land on what lies under them.
    let { clientX, clientY } = center(file)
    let hit = document.elementFromPoint(clientX, clientY)
    assert.ok(hit && !file.contains(hit) && !exportMenu.contains(hit), `hit ${hit?.outerHTML.slice(0, 60)}`)

    key('ArrowDown')
    assert.equal(focused(), 'Undo', 'the open menu keeps its keys')
    await wait(fadeMs + 50)
    assert.ok(!file.matches(':popover-open') && !exportMenu.matches(':popover-open'))
    // It stays in the bar, which Edit keeps usable, so it's the closed popover that keeps it out of reach.
    assert.ok(!file.checkVisibility(), 'the faded menu shows nothing to press')
    file.querySelector<HTMLElement>('[role="menuitem"]')!.focus()
    assert.equal(focused(), 'Undo', 'and its items take no focus')
    assert.deepEqual(openMenus(container), ['Edit'])

    // Escape closes the open menu, as before, with focus back on its button.
    key('Escape')
    await settle()
    assert.equal(focused(), 'Edit')
    await wait(fadeMs + 50)
    assert.deepEqual(openMenus(container), [])
    for (let menu of [file, exportMenu, edit]) {
      assert.ok(!menu.hasAttribute('inert'), `${menu.dataset.slot} is no longer inert`)
    }
  })

  it('keeps a menu opened again during its fade, with its keys', async (t) => {
    slowExits(t)
    let { container } = mount(t, <App />)
    await settle()
    let { trigger, content } = parts(container)

    press(trigger('File'))
    await settle(fadeMs + 50)
    press(trigger('File'))
    await settle()
    let file = content('File')
    assert.ok(file.hasAttribute('inert'), 'fading')
    press(trigger('File'))
    await settle()
    assert.ok(!file.hasAttribute('inert'))
    await wait(fadeMs + 50)
    assert.deepEqual(openMenus(container), ['File'])
    key('ArrowDown', file)
    assert.equal(focused(), 'New invoice')
  })
})

describe('menubar mixins on the caller’s elements', () => {
  let bar = (mix: boolean) => (
    <div aria-label="Workspace" mix={mix ? [menubar.root(), at] : at}>
      <menu.Context>
        <button mix={menubar.trigger()}>File</button>
        <div mix={menu.content()}>
          <button mix={menu.item()}>New invoice</button>
        </div>
      </menu.Context>
      <menu.Context>
        <button mix={menubar.trigger()}>Edit</button>
        <div mix={menu.content()}>
          <button mix={menu.item()}>Undo</button>
        </div>
      </menu.Context>
    </div>
  )
  let within = (element: RemixNode) => <menubar.Context>{element}</menubar.Context>

  it('renders the bar and its buttons on the server, and opens with the browser before the script', async (t) => {
    let html = await serverHtml(bar(true), within)
    assert.match(html, /<div[^>]*role="menubar"/)
    assert.match(html, /<button[^>]*role="menuitem"[^>]*popovertarget="[^"]+"/)

    let mounted = await mountMixins<HTMLDivElement>(t, bar(true), { within, server: true })
    await settle()
    let { trigger, content } = parts(mounted.element.parentElement!)
    trigger('File').focus()
    key('ArrowRight')
    assert.equal(focused(), 'Edit')
    key('ArrowDown')
    await settle()
    assert.equal(content('Edit').matches(':popover-open'), true)
    assert.equal(focused(), 'Undo')
    key('ArrowLeft')
    await settle()
    assert.equal(content('File').matches(':popover-open'), true, 'the arrows cross to the next menu')
    key('Escape')
    await settle()
  })

  it('stops moving between the buttons once the root mixin leaves', async (t) => {
    let mounted = await mountMixins<HTMLDivElement>(t, bar(true), { within })
    await settle()
    await mounted.update({ element: bar(false) })
    await settle()
    assert.equal(mounted.element.hasAttribute('role'), false)
    let file = [...mounted.element.querySelectorAll('button')].find((element) => element.textContent === 'File')!
    file.focus()
    key('ArrowRight')
    assert.equal(focused(), 'File', 'no roving focus without the bar')
  })

  // Regression: Remix 3.5 puts every css() rule in one layer, where a state selector of the menubar's own look beat a
  // caller's css() on a vertical bar and a disabled button; https://github.com/janhesters/remixcn/pull/1383
  it("lets a caller's css() set a vertical bar's direction and a disabled button's opacity", async (t) => {
    let mounted = await mountMixins<HTMLDivElement>(
      t,
      <div aria-label="Workspace" mix={[menubar.root(), css({ flexDirection: 'row', alignItems: 'center' })]}>
        <menu.Context>
          <button disabled mix={[menubar.trigger(), css({ opacity: 1 })]}>
            Share
          </button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>Copy link</button>
          </div>
        </menu.Context>
      </div>,
      { within: (element) => <menubar.Context orientation="vertical">{element}</menubar.Context> },
    )
    await settle()
    let styles = getComputedStyle(mounted.element)
    assert.equal(mounted.element.getAttribute('aria-orientation'), 'vertical')
    assert.deepEqual([styles.flexDirection, styles.alignItems], ['row', 'center'])
    assert.equal(getComputedStyle(mounted.element.querySelector('button')!).opacity, '1')
  })
})
