import { renderToString } from 'remix/component/server'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { button } from './button.tsx'
import { collapsible } from './collapsible.tsx'
import { Sidebar, sidebar } from './sidebar.tsx'
import type { SidebarContextProps, SidebarProps } from './sidebar.tsx'
import { tooltip } from './tooltip.tsx'

/** The data-slot of the element that directly holds the first element with this slot. */
function parentSlot(html: string, slot: string) {
  let stack: (string | undefined)[] = []
  let markup = html.replaceAll(/<style[^>]*>[\s\S]*?<\/style>/g, '')
  for (let [tag, closing, name = '', rest = ''] of markup.matchAll(/<(\/?)([a-z][\w-]*)([^>]*)>/g)) {
    if (closing) {
      stack.pop()
      continue
    }
    let own = rest.match(/data-slot="([^"]*)"/)?.[1]
    if (own === slot) return stack.at(-1)
    if (!['input', 'br', 'hr', 'img'].includes(name) && !tag.endsWith('/>')) stack.push(own)
  }
  throw new Error(`No ${slot} in ${html}`)
}

function bySlot(html: string, slot: string) {
  return tags(html).filter((tag) => tag.attributes.get('data-slot') === slot)
}

/** The attributes of the element with this sidebar role, whatever other mixins named its slot. */
function byPart(html: string, name: string) {
  let tag = tags(html).find((candidate) => candidate.attributes.get('data-sidebar') === name)
  assert.ok(tag, `no ${name}`)
  return tag.attributes
}

function page(
  state: Omit<SidebarContextProps, 'children'> = {},
  layout: Omit<SidebarProps, 'children'> = {},
  menu?: RemixNode,
) {
  return renderToString(
    <sidebar.Context {...state}>
      <div mix={sidebar.wrapper()}>
        <Sidebar {...layout}>
          <div mix={sidebar.header()}>Acme</div>
          <div mix={sidebar.content()}>
            <div mix={sidebar.group()}>
              <div mix={sidebar.groupLabel()}>Billing</div>
              <div mix={sidebar.groupContent()}>
                <ul mix={sidebar.menu()}>
                  {menu ?? (
                    <li mix={sidebar.menuItem()}>
                      <a href="/invoices" mix={sidebar.menuButton()}>
                        Invoices
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
          <div mix={sidebar.footer()}>Signed in</div>
          <button mix={sidebar.rail()} />
        </Sidebar>
        <main mix={sidebar.inset()}>
          <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
          <h1>Invoices</h1>
        </main>
      </div>
    </sidebar.Context>,
  )
}

describe('Sidebar on the server', () => {
  it('renders an expanded sidebar beside a <main>, waiting for the browser', async () => {
    let html = await page()
    let wrapper = attributes(html, 'slot:sidebar-wrapper')
    let root = attributes(html, 'slot:sidebar')
    let container = attributes(html, 'slot:sidebar-container')
    let inner = attributes(html, 'slot:sidebar-inner')

    assert.ok(wrapper)
    assert.equal(root.get('data-state'), 'expanded')
    assert.equal(root.get('data-collapsible'), '')
    assert.equal(root.get('data-variant'), 'sidebar')
    assert.equal(root.get('data-side'), 'left')
    assert.ok(root.has('data-pending'))
    assert.ok(attributes(html, 'slot:sidebar-gap'))
    assert.equal(container.get('data-side'), 'left')
    assert.ok(container.get('id'))
    assert.equal(inner.get('data-sidebar'), 'sidebar')
    assert.ok(!inner.has('inert'))
    assert.equal(attributes(html, 'main').get('data-slot'), 'sidebar-inset')
    assert.match(text(html), /AcmeBillingInvoicesSigned in/)
  })

  it('renders the state, side and variant it is given, with the collapsible kind only while collapsed', async () => {
    let collapsed = attributes(await page({ defaultOpen: false }, { collapsible: 'icon' }), 'slot:sidebar')
    let controlled = attributes(
      await page({ open: true, defaultOpen: false }, { side: 'right', variant: 'floating' }),
      'slot:sidebar',
    )
    let offcanvas = attributes(await page({ open: false }), 'slot:sidebar')

    assert.equal(collapsed.get('data-state'), 'collapsed')
    assert.equal(collapsed.get('data-collapsible'), 'icon')
    assert.equal(controlled.get('data-state'), 'expanded')
    assert.equal(controlled.get('data-side'), 'right')
    assert.equal(controlled.get('data-variant'), 'floating')
    assert.equal(offcanvas.get('data-collapsible'), 'offcanvas')
  })

  it("keeps a collapsed sidebar's links in the server HTML, never inert, so they work before any script", async () => {
    let html = await page({ defaultOpen: false })

    assert.ok(!attributes(html, 'slot:sidebar-inner').has('inert'))
    assert.equal(attributes(html, 'a').get('href'), '/invoices')
  })

  it("puts the rail on the sidebar's edge outside the parts, out of the tab order", async () => {
    let html = await page()
    let slots = tags(html)
      .map((tag) => tag.attributes.get('data-slot'))
      .filter(Boolean)
    let rail = attributes(html, 'slot:sidebar-rail')

    assert.ok(slots.indexOf('sidebar-rail') > slots.indexOf('sidebar-footer'))
    assert.equal(rail.get('type'), 'button')
    assert.equal(rail.get('tabindex'), '-1')
    assert.equal(rail.get('aria-label'), 'Toggle Sidebar')
    assert.equal(rail.get('title'), 'Toggle Sidebar')
    assert.equal(parentSlot(html, 'sidebar-rail'), 'sidebar-container')
    assert.equal(parentSlot(html, 'sidebar-footer'), 'sidebar-inner')
  })

  it('renders a ghost icon trigger named Toggle Sidebar, without a state before it runs', async () => {
    let html = await page()
    let trigger = byPart(html, 'trigger')

    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('data-variant'), 'ghost')
    assert.equal(trigger.get('data-size'), 'icon-sm')
    assert.equal(trigger.get('data-sidebar'), 'trigger')
    assert.ok(!trigger.has('aria-expanded'))
    assert.ok(!trigger.has('aria-controls'))
    assert.equal(trigger.get('aria-label'), 'Toggle Sidebar')
  })

  it("keeps the caller's name for a trigger, from an aria-label or an element", async () => {
    let html = await renderToString(
      <sidebar.Context>
        <div mix={sidebar.wrapper()}>
          <button aria-label="Menu" mix={sidebar.trigger()} />
          <h2 id="nav">Navigation</h2>
          <button aria-labelledby="nav" mix={sidebar.trigger()} />
        </div>
      </sidebar.Context>,
    )

    let [named, labelled] = tags(html, 'button')
    assert.equal(named?.attributes.get('aria-label'), 'Menu')
    assert.ok(!labelled?.attributes.has('aria-label'))
  })

  it('marks the current page on links and the active state on buttons', async () => {
    let html = await page(
      {},
      {},
      <>
        <li mix={sidebar.menuItem()}>
          <a href="/invoices" mix={sidebar.menuButton({ isActive: true })}>
            Invoices
          </a>
          <ul mix={sidebar.menuSub()}>
            <li mix={sidebar.menuSubItem()}>
              <a href="/invoices/open" mix={sidebar.menuSubButton({ isActive: true, size: 'sm' })}>
                Open
              </a>
            </li>
          </ul>
        </li>
        <li mix={sidebar.menuItem()}>
          <button mix={sidebar.menuButton({ isActive: true, variant: 'outline', size: 'lg' })}>Reports</button>
        </li>
      </>,
    )
    let [link, button] = bySlot(html, 'sidebar-menu-button').map((tag) => tag)
    let sub = attributes(html, 'slot:sidebar-menu-sub-button')

    assert.equal(link?.name, 'a')
    assert.equal(link?.attributes.get('aria-current'), 'page')
    assert.ok(link?.attributes.has('data-active'))
    assert.equal(link?.attributes.get('data-sidebar'), 'menu-button')
    assert.equal(button?.name, 'button')
    assert.equal(button?.attributes.get('type'), 'button')
    assert.ok(button?.attributes.has('data-active'))
    assert.ok(!button?.attributes.has('aria-current'))
    assert.equal(button?.attributes.get('data-variant'), 'outline')
    assert.equal(button?.attributes.get('data-size'), 'lg')
    assert.equal(sub.get('aria-current'), 'page')
    assert.equal(sub.get('data-size'), 'sm')
    assert.ok(sub.has('data-active'))
  })

  it("keeps the caller's aria-current and leaves inactive rows unmarked", async () => {
    let html = await page(
      {},
      {},
      <>
        <li mix={sidebar.menuItem()}>
          <a href="/2026" aria-current="date" mix={sidebar.menuButton({ isActive: true })}>
            2026
          </a>
        </li>
        <li mix={sidebar.menuItem()}>
          <a href="/2025" mix={sidebar.menuButton()}>
            2025
          </a>
        </li>
      </>,
    )
    let [current, other] = bySlot(html, 'sidebar-menu-button')

    assert.equal(current?.attributes.get('aria-current'), 'date')
    assert.ok(!other?.attributes.has('aria-current'))
    assert.ok(!other?.attributes.has('data-active'))
  })

  it('shows a tooltip for collapsed labels that repeats the name without describing the row twice', async () => {
    let html = await page(
      { defaultOpen: false },
      { collapsible: 'icon' },
      <li mix={sidebar.menuItem()}>
        <sidebar.TooltipContext>
          <a href="/invoices" mix={[sidebar.menuButton(), tooltip.trigger({ describe: false })]}>
            <span>Invoices</span>
          </a>
          <tooltip.Portal>
            <div mix={sidebar.tooltip()}>Invoices</div>
          </tooltip.Portal>
        </sidebar.TooltipContext>
      </li>,
    )
    let row = attributes(html, 'slot:sidebar-menu-button')
    let tip = attributes(html, 'slot:tooltip-content')

    assert.equal(row.get('data-slot'), 'sidebar-menu-button')
    assert.ok(!row.has('aria-describedby'))
    assert.equal(tip.get('role'), 'tooltip')
    assert.equal(tip.get('aria-hidden'), 'true')
    assert.equal(tip.get('popover'), 'manual')
  })

  it('renders actions as buttons beside the row, never inside it', async () => {
    let html = await page(
      {},
      {},
      <li mix={sidebar.menuItem()}>
        <a href="/projects/atlas" mix={sidebar.menuButton()}>
          Atlas
        </a>
        <button mix={sidebar.menuAction({ showOnHover: true })}>
          <span>More for Atlas</span>
        </button>
        <div mix={sidebar.menuBadge()}>12</div>
      </li>,
    )
    let action = attributes(html, 'slot:sidebar-menu-action')

    assert.equal(action.get('type'), 'button')
    assert.ok(action.has('data-show-on-hover'))
    assert.equal(attributes(html, 'slot:sidebar-menu-badge').get('data-sidebar'), 'menu-badge')
    assert.doesNotMatch(html, /<a[^>]*>(?:(?!<\/a>).)*<button/s)
    assert.equal(
      tags(html, 'button').filter((tag) => tag.attributes.get('data-slot') === 'sidebar-menu-action').length,
      1,
    )
  })

  it('renders every part with its slot and native element', async () => {
    let html = await renderToString(
      <sidebar.Context>
        <div mix={sidebar.wrapper()}>
          <Sidebar>
            <div mix={sidebar.header()}>
              <input aria-label="Search" mix={sidebar.input()} />
            </div>
            <hr mix={sidebar.separator()} />
            <div mix={sidebar.content()}>
              <div mix={sidebar.group()}>
                <div mix={sidebar.groupLabel()}>Projects</div>
                <button mix={sidebar.groupAction()}>
                  <span>Add project</span>
                </button>
                <div mix={sidebar.groupContent()}>
                  <ul aria-busy="true" mix={sidebar.menu()}>
                    <li mix={sidebar.menuItem()}>
                      <div mix={sidebar.menuSkeleton()}>
                        <div mix={sidebar.menuSkeletonIcon()} />
                        <div mix={sidebar.menuSkeletonText()} />
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Sidebar>
        </div>
      </sidebar.Context>,
    )

    assert.equal(attributes(html, 'slot:sidebar-input').get('data-sidebar'), 'input')
    assert.equal(attributes(html, 'input').get('aria-label'), 'Search')
    assert.equal(tags(html, 'hr')[0]?.attributes.get('data-slot'), 'sidebar-separator')
    assert.equal(attributes(html, 'slot:sidebar-group-action').get('type'), 'button')
    assert.equal(tags(html, 'ul')[0]?.attributes.get('data-slot'), 'sidebar-menu')
    assert.equal(tags(html, 'li')[0]?.attributes.get('data-slot'), 'sidebar-menu-item')
    let skeleton = attributes(html, 'slot:sidebar-menu-skeleton')
    assert.equal(skeleton.get('aria-hidden'), 'true')
    assert.equal(bySlot(html, 'sidebar-menu-skeleton-icon').length, 1)
    assert.equal(bySlot(html, 'sidebar-menu-skeleton-text').length, 1)
    for (let slot of [
      'sidebar-header',
      'sidebar-content',
      'sidebar-group',
      'sidebar-group-label',
      'sidebar-group-content',
    ]) {
      assert.ok(bySlot(html, slot).length === 1, `no ${slot}`)
    }
  })

  it('renders a sidebar that never collapses as a plain column', async () => {
    let html = await renderToString(
      <sidebar.Context>
        <div mix={sidebar.wrapper()}>
          <Sidebar collapsible="none" aria-label="Settings">
            <div mix={sidebar.content()}>Profile</div>
          </Sidebar>
        </div>
      </sidebar.Context>,
    )
    let root = attributes(html, 'slot:sidebar')

    assert.equal(root.get('aria-label'), 'Settings')
    assert.ok(!root.has('data-state'))
    assert.equal(bySlot(html, 'sidebar-container').length, 0)
  })

  it("lets other elements take the parts' looks, such as a summary that opens a group", async () => {
    let html = await renderToString(
      <details>
        <summary mix={sidebar.groupLabel()}>Help</summary>
        <summary mix={sidebar.menuButton({ size: 'sm', isActive: true })}>Projects</summary>
      </details>,
    )
    let [label, button] = tags(html, 'summary')

    assert.equal(label?.attributes.get('data-slot'), 'sidebar-group-label')
    assert.equal(button?.attributes.get('data-slot'), 'sidebar-menu-button')
    assert.equal(button?.attributes.get('data-size'), 'sm')
    assert.ok(button?.attributes.has('data-active'))

    let toggle = await renderToString(
      <collapsible.Context>
        <button mix={[sidebar.menuButton(), collapsible.trigger()]}>Settings</button>
      </collapsible.Context>,
    )
    let trigger = attributes(toggle, 'button')
    assert.equal(trigger.get('data-sidebar'), 'menu-button')
    assert.equal(trigger.get('aria-expanded'), 'false')
  })

  it('gives every Context its own sidebar id', async () => {
    let html = await renderToString(
      <>
        <sidebar.Context>
          <div mix={sidebar.wrapper()}>
            <Sidebar>Mail</Sidebar>
          </div>
        </sidebar.Context>
        <sidebar.Context>
          <div mix={sidebar.wrapper()}>
            <Sidebar>Calendar</Sidebar>
          </div>
        </sidebar.Context>
      </>,
    )
    let ids = bySlot(html, 'sidebar-container').map((tag) => tag.attributes.get('id'))

    assert.equal(ids.length, 2)
    assert.notEqual(ids[0], ids[1])
  })

  it('says where a part belongs when it sits outside a Context', async (t) => {
    // The server logs a mixin's error and renders the element without it.
    let log = t.mock.method(console, 'error', () => {})
    await renderToString(<button mix={sidebar.trigger()} />)
    assert.match(String(log.mock.calls[0]?.arguments[0]), /sidebar\.trigger\(\) must sit inside sidebar\.Context/)
    await assert.rejects(() => renderToString(<Sidebar>Mail</Sidebar>), /Sidebar must sit inside sidebar\.Context/)
  })
})
