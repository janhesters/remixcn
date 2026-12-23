import { on } from 'remix/component'
import type { MixInput, RemixNode } from 'remix/component'
import { jsx } from 'remix/component/jsx-runtime'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { button } from '#remixcn/ui/button.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'
import { mountMixins } from '../../test/mixin-mount.tsx'
import { onSidebarChange, sidebar, SidebarChangeEvent, SidebarPlacementContext } from './sidebar-mixins.tsx'
import type { SidebarContextProps } from './sidebar-mixins.tsx'

/** The Context and its wrapper around one element, without a Sidebar or another part. */
const inSidebar =
  (props: SidebarContextProps = {}) =>
  (element: RemixNode) => (
    <sidebar.Context keyboardShortcut={false} {...props}>
      <div mix={sidebar.wrapper()}>{element}</div>
    </sidebar.Context>
  )

// Browser tests run without theme.css, so the tokens a measured role reads are set around it.
const tokens = { '--spacing': '0.25rem', '--text-sm': '0.875rem', '--text-sm--line-height': 'calc(1.25 / 0.875)' }
const themed = (element: RemixNode) => <div style={tokens}>{element}</div>

function forgetCookie() {
  document.cookie = 'sidebar_state=; path=/; max-age=0'
}

/** The attributes an element still carries, apart from the empty class and style a removed mixin may leave. */
function written(element: Element) {
  return element
    .getAttributeNames()
    .filter((name) => !(['class', 'style'].includes(name) && element.getAttribute(name) === ''))
    .sort()
}

describe('sidebar.trigger() on a plain button', () => {
  it("hydrates the server's button, and toggles the Context with a press", async (t) => {
    t.after(forgetCookie)
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={sidebar.trigger()} />, {
      within: inSidebar(),
      server: true,
    })
    let trigger = mounted.element

    assert.equal(mounted.container.querySelectorAll('button').length, 1, 'one button after hydration')
    assert.equal(trigger.type, 'button')
    assert.equal(trigger.getAttribute('aria-label'), 'Toggle Sidebar')
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')

    await mounted.act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    await mounted.act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  })

  it('leaves the sidebar alone when a click listener before it, or a change listener, cancels', async (t) => {
    t.after(forgetCookie)
    let cancelClick = true
    let cancelChange = true
    let reasons: string[] = []
    let mounted = await mountMixins<HTMLButtonElement>(
      t,
      <button
        mix={[
          on('click', (event) => {
            if (cancelClick) event.preventDefault()
          }),
          sidebar.trigger(),
        ]}
      />,
      {
        within: (element) => (
          <div
            mix={onSidebarChange((event) => {
              reasons.push(event.reason)
              if (cancelChange) event.preventDefault()
            })}
          >
            {inSidebar()(element)}
          </div>
        ),
      },
    )
    let trigger = mounted.element

    await mounted.act(() => trigger.click())
    assert.deepEqual(reasons, [])
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')

    cancelClick = false
    await mounted.act(() => trigger.click())
    assert.deepEqual(reasons, ['trigger-press'])
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')

    cancelChange = false
    await mounted.act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
  })

  it('stops toggling, and takes back what it wrote, when the caller keeps the button without it', async (t) => {
    t.after(forgetCookie)
    let changes = 0
    let mounted = await mountMixins<HTMLButtonElement>(t, <button id="menu" mix={sidebar.trigger()} />, {
      within: (element) => <div mix={onSidebarChange(() => void changes++)}>{inSidebar()(element)}</div>,
    })
    let trigger = mounted.element
    await mounted.act(() => trigger.click())
    assert.equal(changes, 1)

    await mounted.update({ element: <button id="menu" /> })
    assert.equal(mounted.element, trigger)
    assert.deepEqual(written(trigger), ['id'])
    await mounted.act(() => trigger.click())
    assert.equal(changes, 1)
  })

  it('stops toggling once it leaves', async (t) => {
    t.after(forgetCookie)
    let changes = 0
    let count = () => changes++
    document.addEventListener(SidebarChangeEvent.type, count)
    t.after(() => document.removeEventListener(SidebarChangeEvent.type, count))
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={sidebar.trigger()} />, { within: inSidebar() })
    let trigger = mounted.element

    await mounted.act(() => trigger.click())
    assert.equal(changes, 1)
    await mounted.unmount()
    await mounted.act(() => trigger.click())
    assert.equal(changes, 1)
  })

  it("draws its panel only while it's empty, beside another mixin's look", async (t) => {
    let mounted = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />,
      { within: inSidebar() },
    )
    let icon = () => getComputedStyle(mounted.element, '::before')

    assert.equal(mounted.element.getAttribute('data-variant'), 'ghost')
    assert.equal(icon().width, '16px')
    assert.match(icon().maskImage, /^url\("data:image\/svg\+xml/)

    await mounted.update({
      element: (
        <button aria-label="Show the menu" mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]}>
          Menu
        </button>
      ),
    })
    assert.equal(icon().content, 'none')
    assert.equal(mounted.element.getAttribute('aria-label'), 'Show the menu')
  })
})

describe('sidebar.rail() on a plain button', () => {
  it('toggles with a press, out of the tab order, until it leaves', async (t) => {
    t.after(forgetCookie)
    let reasons: string[] = []
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={sidebar.rail()} />, {
      within: (element) => (
        <div mix={onSidebarChange((event) => void reasons.push(`${event.reason}:${event.open}`))}>
          {inSidebar()(element)}
        </div>
      ),
    })
    let rail = mounted.element

    assert.equal(rail.tabIndex, -1)
    assert.equal(rail.getAttribute('aria-label'), 'Toggle Sidebar')
    await mounted.act(() => rail.click())
    assert.deepEqual(reasons, ['rail-press:false'])

    await mounted.unmount()
    await mounted.act(() => rail.click())
    assert.deepEqual(reasons, ['rail-press:false'])
  })

  it('stops toggling, and returns to the tab order, when the caller keeps the button without it', async (t) => {
    t.after(forgetCookie)
    let changes = 0
    let mounted = await mountMixins<HTMLButtonElement>(t, <button id="edge" mix={sidebar.rail()} />, {
      within: (element) => <div mix={onSidebarChange(() => void changes++)}>{inSidebar()(element)}</div>,
    })
    let rail = mounted.element
    await mounted.act(() => rail.click())
    assert.equal(changes, 1)

    await mounted.update({ element: <button id="edge" /> })
    assert.equal(mounted.element, rail)
    assert.deepEqual(written(rail), ['id'])
    assert.equal(rail.tabIndex, 0)
    await mounted.act(() => rail.click())
    assert.equal(changes, 1)
  })
})

describe('sidebar.menuButton() on plain elements', () => {
  it("follows its options on a link, and keeps the browser's navigation and the caller's attributes", async (t) => {
    let mounted = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#invoices" data-team="billing" mix={sidebar.menuButton()}>
        Invoices
      </a>,
      { within: themed, server: true },
    )
    let link = mounted.element

    assert.equal(link.hasAttribute('aria-current'), false)
    assert.equal(link.hasAttribute('type'), false)
    assert.equal(link.getBoundingClientRect().height, 32)
    let prevented: boolean | undefined
    let stop = (event: Event) => {
      prevented = event.defaultPrevented
      event.preventDefault()
    }
    document.addEventListener('click', stop)
    t.after(() => document.removeEventListener('click', stop))
    link.click()
    assert.equal(prevented, false)

    await mounted.update({
      element: (
        <a href="#invoices" data-team="billing" mix={sidebar.menuButton({ isActive: true, size: 'lg' })}>
          Invoices
        </a>
      ),
    })
    assert.equal(mounted.element, link)
    assert.equal(link.getAttribute('aria-current'), 'page')
    assert.equal(link.getAttribute('data-active'), '')
    assert.equal(link.getAttribute('data-team'), 'billing')
    assert.equal(link.getBoundingClientRect().height, 48)

    await mounted.update({
      element: (
        <a href="#invoices" mix={sidebar.menuButton()}>
          Invoices
        </a>
      ),
    })
    assert.equal(link.hasAttribute('aria-current'), false)
    assert.equal(link.hasAttribute('data-active'), false)
  })

  it('sends no form from a button, and marks an active button without aria-current', async (t) => {
    let sent = 0
    let mounted = await mountMixins(
      t,
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          sent++
        })}
      >
        <button mix={sidebar.menuButton({ isActive: true })}>Teams</button>
        <button mix={sidebar.menuAction()}>More</button>
      </form>,
    )
    let [row, action] = mounted.container.querySelectorAll('button')

    row!.click()
    action!.click()
    assert.equal(sent, 0)
    assert.equal(row!.getAttribute('data-active'), '')
    assert.equal(row!.hasAttribute('aria-current'), false)
  })
})

describe('sidebar.wrapper() on a plain element', () => {
  it('takes the shortcut and the change events, and lets go of both when the caller keeps the element without it', async (t) => {
    t.after(forgetCookie)
    let heard: string[] = []
    let listen = onSidebarChange((event) => void heard.push(`${event.reason}:${event.open}`))
    let mounted = await mountMixins(t, <div id="app" mix={[sidebar.wrapper(), listen]} />, {
      within: (element) => <sidebar.Context>{element}</sidebar.Context>,
      server: true,
    })
    let host = mounted.element
    let press = () => {
      let event = new KeyboardEvent('keydown', { key: 'b', ctrlKey: true, bubbles: true, cancelable: true })
      return mounted.act(() => void host.dispatchEvent(event)).then(() => event.defaultPrevented)
    }

    assert.equal(host.getAttribute('data-slot'), 'sidebar-wrapper')
    assert.equal(host.hasAttribute('data-portal-container'), true)
    assert.equal(getComputedStyle(host).display, 'flex')
    assert.equal(getComputedStyle(host).getPropertyValue('--sidebar-width'), '16rem')
    assert.equal(await press(), true, "the browser's own Ctrl+B doesn't run")
    assert.deepEqual(heard, ['keyboard-shortcut:false'])

    await mounted.update({ element: <div id="app" mix={listen} /> })
    assert.equal(mounted.element, host)
    assert.deepEqual(written(host), ['id'])
    assert.equal(getComputedStyle(host).display, 'block')
    await press()
    assert.deepEqual(heard, ['keyboard-shortcut:false'])
  })
})

describe('sidebar.content() on a plain scroll container', () => {
  it('scrolls for the focus ring of a control in it, until the caller keeps the container without it', async (t) => {
    let list = (mix?: MixInput<HTMLElement>) => (
      <div style={{ height: '100px', overflow: 'auto', paddingBottom: '8px' }} mix={mix}>
        <button style={{ display: 'block', height: '28px' }}>First</button>
        <div style={{ flexShrink: 0, height: '150px' }} />
        <button style={{ display: 'block', height: '28px', flexShrink: 0, outline: '2px solid', outlineOffset: '2px' }}>
          Last
        </button>
      </div>
    )
    let mounted = await mountMixins(t, list(sidebar.content()), { server: true })
    let container = mounted.element
    let last = container.querySelectorAll('button')[1]!
    let focusLast = () => {
      last.blur()
      container.scrollTop = 0
      last.focus({ preventScroll: true, focusVisible: true } as FocusOptions)
    }

    focusLast()
    let below = container.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom
    assert.equal(Math.round(below), 4, 'the whole 4px ring shows')

    await mounted.update({ element: list() })
    assert.equal(mounted.element, container)
    assert.deepEqual(written(container), ['style'])
    focusLast()
    assert.equal(container.scrollTop, 0)
  })
})

describe('sidebar.menuAction(), groupAction() and menuSubButton() on plain elements', () => {
  it('shows a hover action while its row has focus, and always once showOnHover goes', async (t) => {
    let hovers = matchMedia('(width >= 48rem) and (hover: hover)').matches
    let mounted = await mountMixins<HTMLButtonElement>(t, <button mix={sidebar.menuAction({ showOnHover: true })} />, {
      within: (element) => <div mix={sidebar.menuItem()}>{element}</div>,
    })
    let action = mounted.element
    let opacity = () => getComputedStyle(action).opacity

    assert.equal(opacity(), hovers ? '0' : '1')
    action.focus()
    assert.equal(opacity(), '1')
    action.blur()
    assert.equal(opacity(), hovers ? '0' : '1')

    await mounted.update({ element: <button mix={sidebar.menuAction()} /> })
    assert.equal(mounted.element, action)
    assert.equal(action.hasAttribute('data-show-on-hover'), false)
    assert.equal(opacity(), '1')
  })

  it('leaves room for an action in the row, also inside a disclosure around it, but not for one in a submenu', async (t) => {
    let nested = <button mix={sidebar.menuAction()} />
    let { container } = await mountMixins(
      t,
      <ul mix={sidebar.menu()}>
        <li mix={sidebar.menuItem()}>
          <a href="#plain" mix={sidebar.menuButton()} />
          <ul mix={sidebar.menuSub()}>
            <li mix={sidebar.menuSubItem()}>{nested}</li>
          </ul>
        </li>
        <li mix={sidebar.menuItem()}>
          <a href="#direct" mix={sidebar.menuButton()} />
          {nested}
        </li>
        <li mix={sidebar.menuItem()}>
          <div>
            <a href="#wrapped" mix={sidebar.menuButton()} />
            {nested}
          </div>
        </li>
      </ul>,
      { within: themed },
    )
    assert.deepEqual(
      [...container.querySelectorAll('a')].map((link) => getComputedStyle(link).paddingInlineEnd),
      ['8px', '32px', '32px'],
    )
  })

  it("runs the caller's press on a group's action without sending its form, and gives a link no type", async (t) => {
    let sent = 0
    let added = 0
    let mounted = await mountMixins(
      t,
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          sent++
        })}
      >
        <button mix={[sidebar.groupAction(), on('click', () => void added++)]}>Add project</button>
        <a href="#projects" mix={sidebar.groupAction()}>
          All projects
        </a>
      </form>,
    )

    mounted.container.querySelector('button')!.click()
    assert.deepEqual([added, sent], [1, 0])
    assert.equal(mounted.container.querySelector('a')!.hasAttribute('type'), false)
  })

  it("follows a submenu link's options", async (t) => {
    let mounted = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#drafts" mix={sidebar.menuSubButton({ isActive: true })} />,
      { within: themed, server: true },
    )
    let link = mounted.element
    assert.equal(link.getAttribute('aria-current'), 'page')
    assert.equal(link.getAttribute('data-size'), 'md')
    assert.equal(getComputedStyle(link).minHeight, '28px')

    await mounted.update({ element: <a href="#drafts" mix={sidebar.menuSubButton({ size: 'sm' })} /> })
    assert.equal(mounted.element, link)
    assert.equal(link.hasAttribute('aria-current'), false)
    assert.equal(link.hasAttribute('data-active'), false)
    assert.equal(link.getAttribute('data-size'), 'sm')
  })
})

describe('sidebar.groupLabel() on a plain summary', () => {
  it('leaves opening the group to the browser', async (t) => {
    let mounted = await mountMixins<HTMLDetailsElement>(
      t,
      <details>
        <summary mix={sidebar.groupLabel()}>Projects</summary>
        Atlas
      </details>,
      { server: true },
    )
    let label = mounted.element.querySelector('summary')!

    assert.equal(getComputedStyle(label).listStyleType, 'none')
    label.click()
    assert.equal(mounted.element.open, true)
  })
})

describe('sidebar.input() on a plain input', () => {
  it('keeps what the user typed and the label the caller wrote, also without the role', async (t) => {
    let mounted = await mountMixins<HTMLInputElement>(
      t,
      <input type="search" aria-label="Search" mix={sidebar.input()} />,
      { server: true },
    )
    let field = mounted.element
    field.value = 'invoices'

    await mounted.update({ element: <input type="search" aria-label="Search" /> })
    assert.equal(mounted.element, field)
    assert.deepEqual(written(field), ['aria-label', 'type'])
    assert.equal(field.value, 'invoices')
  })
})

describe('sidebar.tooltip() on a plain element', () => {
  it('shows only while collapsed to icons, away from the edge, and lets go when the caller keeps the element without it', async (t) => {
    t.after(forgetCookie)
    let around = (open: boolean) => (element: RemixNode) => (
      <sidebar.Context open={open} keyboardShortcut={false}>
        <div mix={sidebar.wrapper()}>
          <SidebarPlacementContext side="right" collapsible="icon">
            <sidebar.TooltipContext>
              <button
                mix={[sidebar.menuButton(), tooltip.trigger({ describe: false })]}
                style={{ position: 'fixed', insetBlockStart: '4rem', insetInlineEnd: '0', width: '2rem' }}
              >
                Invoices
              </button>
              {element}
            </sidebar.TooltipContext>
          </SidebarPlacementContext>
        </div>
      </sidebar.Context>
    )
    let mounted = await mountMixins(
      t,
      <div id="label" mix={sidebar.tooltip()}>
        Invoices
      </div>,
      { within: around(true) },
    )
    let label = mounted.element
    let row = mounted.container.querySelector('button')!
    let shown = () => label.matches(':popover-open')

    assert.equal(label.getAttribute('aria-hidden'), 'true')
    await mounted.act(() => row.focus())
    assert.equal(shown(), false, 'expanded, the row shows its own label')
    await mounted.act(() => row.blur())

    await mounted.update({ within: around(false) })
    await mounted.act(() => row.focus())
    assert.equal(shown(), true)
    assert.equal(label.getAttribute('data-side'), 'left', 'a right sidebar shows it on the left')
    assert.equal(row.hasAttribute('aria-describedby'), false)

    await mounted.update({ element: <div id="label">Invoices</div> })
    assert.equal(mounted.element, label)
    assert.deepEqual(written(label), ['id'])
  })
})

describe('each sidebar role on a plain element', () => {
  let roles: Array<[tag: string, name: string, role: () => MixInput<HTMLElement>]> = [
    ['main', 'inset', sidebar.inset],
    ['div', 'header', sidebar.header],
    ['div', 'footer', sidebar.footer],
    ['div', 'content', sidebar.content],
    ['hr', 'separator', sidebar.separator],
    ['input', 'input', sidebar.input],
    ['div', 'group', sidebar.group],
    ['div', 'group-label', sidebar.groupLabel],
    ['button', 'group-action', sidebar.groupAction],
    ['div', 'group-content', sidebar.groupContent],
    ['ul', 'menu', sidebar.menu],
    ['li', 'menu-item', sidebar.menuItem],
    ['a', 'menu-button', () => sidebar.menuButton({ isActive: true, variant: 'outline' })],
    ['button', 'menu-action', () => sidebar.menuAction({ showOnHover: true })],
    ['div', 'menu-badge', sidebar.menuBadge],
    ['div', 'menu-skeleton', sidebar.menuSkeleton],
    ['div', 'menu-skeleton-icon', sidebar.menuSkeletonIcon],
    ['div', 'menu-skeleton-text', sidebar.menuSkeletonText],
    ['ul', 'menu-sub', sidebar.menuSub],
    ['li', 'menu-sub-item', sidebar.menuSubItem],
    ['a', 'menu-sub-button', () => sidebar.menuSubButton({ isActive: true })],
  ]

  for (let [tag, name, role] of roles) {
    it(`hydrates ${name} on the caller's <${tag}>, and leaves the bare element when only the role goes`, async (t) => {
      let mounted = await mountMixins(t, jsx(tag, { id: 'mine', title: 'Mine', mix: role() }), {
        within: themed,
        server: true,
      })
      let host = mounted.element

      assert.equal(mounted.container.querySelectorAll('#mine').length, 1, 'one element after hydration')
      assert.equal(host.title, 'Mine')
      assert.equal(host.getAttribute('data-slot'), `sidebar-${name}`)
      assert.ok(host.className !== '', 'the role styles its host')

      await mounted.update({ element: jsx(tag, { id: 'mine', title: 'Mine' }) })
      assert.equal(mounted.element, host)
      assert.deepEqual(written(host), ['id', 'title'])
    })
  }
})
