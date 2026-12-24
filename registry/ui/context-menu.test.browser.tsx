import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { menu, onMenuOpenChange } from './context-menu.tsx'
import type { MenuContextProps, MenuOpenChangeReason } from './context-menu.tsx'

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

/** A right click at (x, y), as the browser sends its contextmenu event. Returns whether the native menu would show. */
function rightClick(
  x: number,
  y: number,
  target: Element = document.elementFromPoint(x, y) ?? document.body,
  init: PointerEventInit = {},
) {
  return target.dispatchEvent(
    new PointerEvent('contextmenu', {
      bubbles: true,
      cancelable: true,
      composed: true,
      button: 2,
      pointerType: 'mouse',
      clientX: x,
      clientY: y,
      ...init,
    }),
  )
}

function touch(type: string, target: Element, x: number, y: number) {
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      cancelable: true,
      composed: true,
      pointerId: 7,
      isPrimary: true,
      pointerType: 'touch',
      clientX: x,
      clientY: y,
    }),
  )
}

function key(name: string, init: KeyboardEventInit = {}, target: Element = document.activeElement ?? document.body) {
  let event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init })
  target.dispatchEvent(event)
  return event
}

function isOpen(content: Element) {
  return content.matches(':popover-open')
}

function focused() {
  return document.activeElement?.textContent?.trim() ?? ''
}

const areaStyles = css({ position: 'fixed', left: '100px', top: '100px', width: '400px', height: '200px', margin: 0 })

const edgeStyles = css({ position: 'fixed', inset: 0, margin: 0 })

function Invoice(handle: Handle<MenuContextProps & { onClickLink?: () => void }>) {
  return () => {
    let { onClickLink, ...props } = handle.props
    return (
      <menu.Context {...props}>
        <div mix={[menu.contextTrigger(), areaStyles]}>
          <button type="button">INV-2041</button>
          <a href="#invoice" mix={on('click', (event) => (event.preventDefault(), onClickLink?.()))}>
            Open invoice
          </a>
        </div>
        <div mix={menu.content()}>
          <button mix={menu.item()}>Open</button>
          <button mix={menu.item()}>Duplicate</button>
          <menu.Context>
            <button mix={menu.subTrigger()}>Move to</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Archive</button>
            </div>
          </menu.Context>
        </div>
      </menu.Context>
    )
  }
}

function parts(container: ParentNode) {
  let trigger = container.querySelector<HTMLElement>('[data-slot="context-menu-trigger"]')
  // The content stays where it's written and shows in the top layer.
  let content = container.querySelector<HTMLElement>('[data-slot="context-menu-content"]')
  assert.ok(trigger && content, 'no context menu')
  return { trigger, content }
}

describe('ContextMenu in the browser', () => {
  it('opens at the pointer on a right click, instead of the browser menu', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(trigger.nextElementSibling, content, 'the menu stays where it is written')

    let native = rightClick(250, 180)
    await settle()
    assert.equal(native, false, 'the browser menu stays away')
    assert.equal(isOpen(content), true)
    assert.ok(trigger.hasAttribute('data-popup-open'))
    let rect = content.getBoundingClientRect()
    assert.equal(Math.round(rect.left), 250)
    assert.equal(Math.round(rect.top), 184, 'four pixels below the pointer')
    assert.equal(document.activeElement, content)

    key('ArrowDown')
    assert.equal(focused(), 'Open')
    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('stays on screen at the edges of the window', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.style.cssText = 'inset: 0; width: auto; height: auto'

    // Without the scrollbar.
    let { width, height } = visualViewport!
    let x = width - 10
    let y = height - 10
    rightClick(x, y)
    await settle()
    assert.equal(isOpen(content), true)
    let rect = content.getBoundingClientRect()
    assert.equal(Math.round(rect.right), Math.round(width - 5), 'moves just far enough left')
    assert.ok(rect.left < x && x < rect.right, 'and stays under the pointer')
    assert.equal(Math.round(rect.bottom), Math.round(y - 4), 'opens above the pointer')
    assert.equal(content.dataset.side, 'right')
  })

  it('shifts under the point on every side, unless asked to flip or not to shift', async (t) => {
    let { container } = mount(
      t,
      <>
        {[{}, { side: 'flip' as const }, { align: 'none' as const }].map((collisionAvoidance, index) => (
          <menu.Context key={index}>
            <div mix={[menu.contextTrigger(), edgeStyles]}>Area</div>
            <div mix={menu.content({ side: 'bottom', collisionAvoidance })}>
              <button mix={menu.item()}>Open</button>
              <button mix={menu.item()}>Duplicate</button>
            </div>
          </menu.Context>
        ))}
      </>,
    )
    await settle()
    let areas = [...container.querySelectorAll<HTMLElement>('[data-slot="context-menu-trigger"]')]
    let y = innerHeight - 20
    let sides: string[] = []
    for (let area of areas) {
      rightClick(60, y, area)
      await settle()
      let content = area.nextElementSibling as HTMLElement
      let rect = content.getBoundingClientRect()
      sides.push(`${content.dataset.side} ${rect.top < y && y < rect.bottom ? 'over' : 'beside'} the point`)
      key('Escape')
      await settle()
    }
    assert.deepEqual(sides, ['bottom over the point', 'top beside the point', 'top beside the point'])
  })

  it('opens to the left of the pointer in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div dir="rtl">
        <Invoice />
      </div>,
    )
    await settle()
    let { content } = parts(container)

    rightClick(400, 150)
    await settle()
    assert.equal(Math.round(content.getBoundingClientRect().right), 400)
    assert.equal(content.dataset.side, 'left')
  })

  it('opens at the focused element with Shift+F10 and the Context Menu key, and returns focus there', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { content } = parts(container)
    let invoice = container.querySelector('button')!

    for (let init of [{ key: 'F10', shiftKey: true }, { key: 'ContextMenu' }]) {
      invoice.focus()
      let event = key(init.key, init)
      assert.equal(event.defaultPrevented, true)
      await settle()
      assert.equal(isOpen(content), true)
      assert.equal(focused(), 'Open', 'the keys start at the first item')
      let rect = content.getBoundingClientRect()
      let anchor = invoice.getBoundingClientRect()
      let middle = { x: anchor.left + anchor.width / 2, y: anchor.top + anchor.height / 2 }
      assert.ok(Math.abs(rect.left - middle.x) < 1)
      assert.ok(Math.abs(rect.top - (middle.y + 4)) < 1)

      // The contextmenu event the key sends after its keydown changes nothing.
      let follow = new PointerEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        button: 0,
        clientX: 0,
        clientY: 0,
      })
      document.body.dispatchEvent(follow)
      assert.equal(follow.defaultPrevented, true)
      await settle()
      assert.ok(Math.abs(content.getBoundingClientRect().left - middle.x) < 1)

      key('Escape')
      await settle()
      assert.equal(isOpen(content), false)
      assert.equal(document.activeElement, invoice)
    }
  })

  it('moves to a right click elsewhere in its area, and closes on one outside it', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { content } = parts(container)

    rightClick(150, 150)
    await settle()
    // The area waits behind the menu, so the click reaches the page.
    assert.equal(rightClick(400, 250, document.body), false)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), 400)

    assert.equal(rightClick(700, 500, document.body), true, 'outside, the browser shows its menu')
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('opens on a long touch at the finger, and swallows the tap that ends it', async (t) => {
    let followed = 0
    let { container } = mount(t, <Invoice onClickLink={() => followed++} />)
    await settle()
    let { content } = parts(container)
    let link = container.querySelector('a')!
    let rect = link.getBoundingClientRect()
    let x = rect.left + 5
    let y = rect.top + 5

    touch('pointerdown', link, x, y)
    await wait(300)
    assert.equal(isOpen(content), false)
    await settle(300)
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), Math.round(x + 10), 'beside the finger')
    touch('pointerup', link, x, y)
    link.click()
    assert.equal(followed, 0)

    key('Escape')
    await settle()
    // A short tap still follows the link.
    touch('pointerdown', link, x, y)
    touch('pointerup', link, x, y)
    link.click()
    await settle(550)
    assert.equal(followed, 1)
    assert.equal(isOpen(content), false)
  })

  it('runs no item when a held touch lets go over the menu that shifted under it, until the next tap', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.style.cssText = 'inset: 0; width: auto; height: auto'
    let runs = 0
    let item = content.querySelector<HTMLElement>('[role="menuitem"]')!
    item.addEventListener('click', () => runs++)
    let x = visualViewport!.width - 20
    let y = 100

    touch('pointerdown', trigger, x, y)
    await settle(550)
    let rect = content.getBoundingClientRect()
    assert.equal(isOpen(content), true)
    assert.ok(rect.left < x && x < rect.right, 'the menu shifted under the finger')
    touch('pointerup', trigger, x, y)
    // Some browsers send the click to what lies under the finger by now.
    item.click()
    await settle()
    assert.equal(runs, 0)
    assert.equal(isOpen(content), true)

    touch('pointerdown', item, x, y)
    touch('pointerup', item, x, y)
    item.click()
    await settle()
    assert.equal(runs, 1)
    assert.equal(isOpen(content), false)
  })

  it('lets a click without a press of its own choose, once the held touch is over', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)

    touch('pointerdown', trigger, 200, 150)
    await settle(550)
    touch('pointerup', trigger, 200, 150)
    await settle(400)
    assert.equal(isOpen(content), true)
    // As a screen reader sends one.
    content.querySelector<HTMLElement>('[role="menuitem"]')!.click()
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('cancels a long touch that moves or that the browser takes over to scroll', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)

    touch('pointerdown', trigger, 200, 150)
    touch('pointermove', trigger, 200, 170)
    await settle(550)
    assert.equal(isOpen(content), false)

    touch('pointerdown', trigger, 200, 150)
    touch('pointercancel', trigger, 200, 150)
    await settle(550)
    assert.equal(isOpen(content), false)

    touch('pointerdown', trigger, 200, 150)
    window.dispatchEvent(new Event('scroll'))
    document.dispatchEvent(new Event('scroll'))
    await settle(550)
    assert.equal(isOpen(content), false)
  })

  it('opens nothing when a listener before it cancels the right click', async (t) => {
    let { container } = mount(
      t,
      <div mix={on('contextmenu', (event) => event.preventDefault(), true)}>
        <Invoice />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    rightClick(250, 180)
    await settle()
    assert.equal(isOpen(content), false)
    assert.ok(!trigger.hasAttribute('data-popup-open'))
    assert.equal(document.querySelector('[inert]'), null, 'and leaves no modal layer')
  })

  it('leaves the browser menu alone when disabled', async (t) => {
    let { container } = mount(t, <Invoice disabled />)
    await settle()
    let { content } = parts(container)

    assert.equal(rightClick(250, 180), true)
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('reports the reasons, and opens submenus beside itself', async (t) => {
    let changes: Array<[boolean, MenuOpenChangeReason]> = []
    let { container } = mount(
      t,
      <menu.Context>
        <div mix={[menu.contextTrigger(), areaStyles]}>Area</div>
        <div mix={[menu.content(), onMenuOpenChange((event) => void changes.push([event.open, event.reason]))]}>
          <menu.Context>
            <button mix={menu.subTrigger()}>Move to</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Archive</button>
            </div>
          </menu.Context>
        </div>
      </menu.Context>,
    )
    await settle()
    let { content } = parts(container)
    let sub = content.querySelector<HTMLElement>('[data-slot="context-menu-sub-content"]')!

    rightClick(200, 150)
    await settle()
    key('ArrowDown')
    key('ArrowRight')
    await settle()
    assert.equal(isOpen(sub), true)
    assert.ok(sub.getBoundingClientRect().left >= content.getBoundingClientRect().right - 1)
    // A button turns Enter into a click.
    ;(document.activeElement as HTMLElement).click()
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(changes, [
      [true, 'trigger-press'],
      [false, 'item-press'],
    ])
  })
})

/** A pointer event of a right mouse press at (x, y). Returns the event. */
function right(type: string, target: Element, x: number, y: number, init: PointerEventInit = {}) {
  let event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    composed: true,
    pointerId: 1,
    isPrimary: true,
    pointerType: 'mouse',
    button: 2,
    buttons: type === 'pointerdown' || type === 'pointermove' ? 2 : 0,
    clientX: x,
    clientY: y,
    ...init,
  })
  target.dispatchEvent(event)
  return event
}

function centerOf(element: Element) {
  let rect = element.getBoundingClientRect()
  return [rect.left + rect.width / 2, rect.top + rect.height / 2] as const
}

describe('ContextMenu on a right press', () => {
  it('opens before the press ends, runs the item it ends on once, and keeps the browser menu away', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)
    let clicks: string[] = []
    content.addEventListener('click', (event) => {
      let item = (event.target as Element).closest('[role="menuitem"]')
      if (item) clicks.push(item.textContent?.trim() ?? '')
    })

    right('pointerdown', trigger, 250, 180)
    await settle()
    assert.equal(isOpen(content), true, 'open while the button is still down')
    assert.equal(Math.round(content.getBoundingClientRect().left), 250)
    // macOS and Linux send the context-menu event after the press: it neither shows the browser menu nor moves this one.
    assert.equal(rightClick(250, 180, document.body), false)
    await settle()
    assert.equal(Math.round(content.getBoundingClientRect().left), 250)

    let duplicate = [...content.querySelectorAll('[role="menuitem"]')].find(
      (item) => item.textContent?.trim() === 'Duplicate',
    )!
    right('pointermove', duplicate, ...centerOf(duplicate))
    right('pointerup', duplicate, ...centerOf(duplicate))
    await settle()
    assert.deepEqual(clicks, ['Duplicate'])
    assert.equal(isOpen(content), false)
  })

  it('runs no item under the resting pointer of a slow right click, and runs it on a click of its own', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)
    let item = content.querySelector<HTMLElement>('[role="menuitem"]')!
    let runs = 0
    item.addEventListener('click', () => runs++)

    let down = right('pointerdown', trigger, 200, 150)
    await settle(350)
    let up = right('pointerup', item, 201, 150)
    assert.ok(up.timeStamp - down.timeStamp > 300)
    await settle()
    assert.equal(runs, 0)
    assert.equal(isOpen(content), true)
    item.click()
    await settle()
    assert.equal(runs, 1)
  })

  it('stays open after an ordinary right click, in either order of its events, and closes when the press ends outside', async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)

    // Windows sends the context-menu event after the release.
    right('pointerdown', trigger, 200, 150)
    right('pointerup', trigger, 200, 150)
    assert.equal(rightClick(200, 150, document.body), false)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), 200)
    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)

    right('pointerdown', trigger, 200, 150)
    await settle()
    right('pointermove', document.body, 700, 500)
    right('pointerup', document.body, 700, 500)
    await settle()
    assert.equal(isOpen(content), false, 'a press ended away from the menu and its area closes it')

    // A quick, short press that slips off the area's edge still ends outside.
    right('pointerdown', trigger, 200, 101)
    await settle()
    assert.equal(isOpen(content), true)
    right('pointerup', document.body, 200, 98)
    await settle()
    assert.equal(isOpen(content), false, 'a release 3 pixels outside within 300 ms closes it')

    // Once that press is over, a right click outside belongs to the browser again.
    assert.equal(right('pointerdown', document.body, 700, 500).defaultPrevented, false)
    assert.equal(rightClick(700, 500, document.body), true)
  })

  it('moves an open menu to a right press elsewhere in its area, and opens nothing for a press a listener canceled', async (t) => {
    let { container } = mount(
      t,
      <div mix={on('pointerdown', (event) => event.preventDefault(), true)}>
        <Invoice />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    right('pointerdown', trigger, 200, 150)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(rightClick(200, 150), false, 'the contextmenu event still opens it, as before')
    await settle()
    assert.equal(isOpen(content), true)

    // The area waits behind the menu, so its presses reach the page.
    right('pointerdown', document.body, 400, 250)
    right('pointerup', document.body, 400, 250)
    assert.equal(rightClick(400, 250, document.body), false)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), 400)
  })

  it("leaves Shift+right-click to the browser's context-menu event, which Firefox keeps for its own menu", async (t) => {
    let { container } = mount(t, <Invoice />)
    await settle()
    let { trigger, content } = parts(container)
    let shift = { shiftKey: true }

    // Firefox shows its own menu and sends the page no context-menu event.
    assert.equal(right('pointerdown', trigger, 200, 150, shift).defaultPrevented, false)
    await settle()
    right('pointerup', trigger, 200, 150, shift)
    await settle()
    assert.equal(isOpen(content), false, 'the press alone opens nothing')

    // Every other browser sends the event, which opens it at the pointer.
    right('pointerdown', trigger, 200, 150, shift)
    assert.equal(rightClick(200, 150, undefined, shift), false)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), 200)

    // While it's open, a Shift press elsewhere in the area moves it only with the event.
    right('pointerup', trigger, 200, 150, shift)
    right('pointerdown', document.body, 400, 250, shift)
    right('pointerup', document.body, 400, 250, shift)
    await settle()
    assert.equal(Math.round(content.getBoundingClientRect().left), 200, 'the press alone moves nothing')
    assert.equal(rightClick(400, 250, document.body, shift), false)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), 400)
    key('Escape')
    await settle()

    // An ordinary right press still opens it as it starts.
    right('pointerdown', trigger, 250, 180)
    await settle()
    assert.equal(isOpen(content), true)
    right('pointerup', trigger, 250, 180)
    assert.equal(rightClick(250, 180, document.body), false)
  })
})

describe('menu.contextTrigger() on the caller’s element', () => {
  const area = css({ position: 'fixed', left: '40px', top: '40px', width: '300px', height: '120px', margin: 0 })
  const corner = css({ position: 'fixed', left: '360px', top: '40px', margin: 0 })
  let within = (element: RemixNode) => (
    <menu.Context>
      {element}
      <button mix={[menu.trigger(), corner]}>Actions</button>
      <div mix={menu.content()}>
        <button mix={menu.item()}>Rename</button>
      </div>
    </menu.Context>
  )

  it('leaves the browser menu to the server’s HTML, with a menu button that opens natively', async () => {
    let html = await serverHtml(
      <div tabIndex={0} mix={menu.contextTrigger()}>
        Right-click a file
      </div>,
      within,
    )
    assert.match(html, /<div[^>]*data-slot="context-menu-trigger"/)
    assert.doesNotMatch(html, /<div[^>]*(aria-haspopup|popovertarget)=/, 'the area claims no popup before its script')
    assert.match(html, /<button[^>]*aria-haspopup="menu"[^>]*popovertarget="[^"]+"/)
  })

  it('opens at the pointer once it hydrates, and the menu button opens the same menu at itself', async (t) => {
    let mounted = await mountMixins<HTMLDivElement>(
      t,
      <div tabIndex={0} mix={[menu.contextTrigger(), area]}>
        Right-click a file
      </div>,
      { within, server: true },
    )
    await settle()
    let content = document.querySelector<HTMLElement>('[data-slot="context-menu-content"]')!
    assert.equal(rightClick(100, 80, mounted.element), false, 'the browser menu stays away')
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(Math.round(content.getBoundingClientRect().left), 100)
    key('Escape')
    await settle()
    assert.equal(isOpen(content), false)

    let button = [...document.querySelectorAll('button')].find((element) => element.textContent === 'Actions')!
    button.click()
    await settle()
    assert.equal(isOpen(content), true)
    let anchor = button.getBoundingClientRect()
    let rect = content.getBoundingClientRect()
    assert.ok(Math.abs(rect.top - anchor.bottom) < 12, 'it opens below the menu button')
    assert.ok(Math.abs(rect.left - anchor.left) < 2, 'aligned with its start')
    key('Escape')
    await settle()
    assert.equal(document.activeElement, button, 'focus goes back to the button')
  })

  it('gives the browser its menu back once the mixin leaves the element', async (t) => {
    let mounted = await mountMixins<HTMLDivElement>(
      t,
      <div tabIndex={0} mix={[menu.contextTrigger(), area]}>
        Right-click a file
      </div>,
      { within },
    )
    await settle()
    await mounted.update({
      element: (
        <div tabIndex={0} mix={area}>
          Right-click a file
        </div>
      ),
    })
    await settle()
    let content = document.querySelector<HTMLElement>('[data-slot="context-menu-content"]')!
    assert.equal(rightClick(100, 80, mounted.element), true, 'the browser menu shows')
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(mounted.element.hasAttribute('data-slot'), false)
  })
})
