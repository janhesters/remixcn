import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuValueChangeEvent,
  navigationMenuValueChangeType,
} from './navigation-menu.tsx'
import type { NavigationMenuProps, NavigationMenuValueChangeReason } from './navigation-menu.tsx'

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

function Site(handle: Handle<Partial<NavigationMenuProps>>) {
  return () => (
    <div>
      <NavigationMenu aria-label="Main" {...handle.props} mix={[at, handle.props.mix]}>
        <NavigationMenuList>
          <NavigationMenuItem value="invoices">
            <NavigationMenuTrigger>Invoices</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#all" active>
                All invoices
              </NavigationMenuLink>
              <NavigationMenuLink href="#drafts">Drafts</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="customers">
            <NavigationMenuTrigger>Customers</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#customers">All customers</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#reports">Reports</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <NavigationMenuIndicator />
      </NavigationMenu>
      <button type="button">After</button>
    </div>
  )
}

function parts(container: ParentNode) {
  let trigger = (name: string) =>
    [...container.querySelectorAll<HTMLElement>('[data-slot="navigation-menu-trigger"]')].find(
      (element) => element.textContent === name,
    )!
  let content = (name: string) => document.getElementById(trigger(name).getAttribute('aria-controls')!)!
  return { trigger, content }
}

function openPanels(container: ParentNode) {
  let triggers = [...container.querySelectorAll('[data-slot="navigation-menu-trigger"]')]
  // The panels render through a portal, into the body.
  return [...document.querySelectorAll('[data-slot="navigation-menu-content"]:popover-open')]
    .filter((content) => triggers.some((trigger) => trigger.getAttribute('aria-controls') === content.id))
    .map((content) => content.querySelector('a')?.textContent)
}

describe('NavigationMenu in the browser', () => {
  it('opens a panel below its button on a click, and a second click closes it', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(trigger('Invoices').getAttribute('aria-expanded'), 'false')
    assert.ok(!trigger('Invoices').hasAttribute('popovertarget'))

    press(trigger('Invoices'))
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.equal(trigger('Invoices').getAttribute('aria-expanded'), 'true')
    let panel = content('Invoices').getBoundingClientRect()
    let button = trigger('Invoices').getBoundingClientRect()
    assert.equal(Math.round(panel.top), Math.round(button.bottom) + 8)
    assert.equal(Math.round(panel.left), Math.round(button.left))

    press(trigger('Invoices'))
    await settle()
    assert.deepEqual(openPanels(container), [])
  })

  it('opens on hover after a delay, switches at once to the next button, and closes once the pointer leaves', async (t) => {
    let { container } = mount(t, <Site delay={40} closeDelay={40} />)
    await settle()
    let { trigger } = parts(container)

    pointer('pointerenter', trigger('Invoices'))
    await wait(10)
    assert.deepEqual(openPanels(container), [])
    await settle(50)
    assert.deepEqual(openPanels(container), ['All invoices'])

    pointer('pointerleave', trigger('Invoices'), center(trigger('Customers')))
    pointer('pointerenter', trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), ['All customers'])
    assert.equal(
      document
        .querySelector('[data-slot="navigation-menu-content"][data-open]')
        ?.getAttribute('data-activation-direction'),
      'right',
    )

    // A click on a panel the pointer opened keeps it.
    press(trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), ['All customers'])

    pointer('pointerleave', trigger('Customers'), { clientX: 700, clientY: 600 })
    await settle(80)
    assert.deepEqual(openPanels(container), ['All customers'], 'a panel opened by press stays')
    press(trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), [])
  })

  it('never opens on focus, opens on Enter, moves into the panel with Arrow Down and back out with Escape', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger } = parts(container)

    trigger('Invoices').focus()
    await settle()
    assert.deepEqual(openPanels(container), [])

    trigger('Invoices').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.equal(document.activeElement, trigger('Invoices'), 'focus stays on the button')

    key('ArrowDown')
    await settle()
    assert.equal(focused(), 'All invoices')
    key('ArrowDown')
    assert.equal(focused(), 'Drafts')
    key('ArrowDown')
    assert.equal(focused(), 'Drafts', 'stops at the last link')

    key('Escape')
    await settle()
    assert.deepEqual(openPanels(container), [])
    assert.equal(document.activeElement, trigger('Invoices'))

    // Arrow Down on a closed panel opens it and moves in.
    key('ArrowDown')
    await settle()
    assert.equal(focused(), 'All invoices')
  })

  it('moves between the buttons and links of the list with the arrows, Home and End', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger } = parts(container)

    trigger('Invoices').focus()
    key('ArrowRight')
    assert.equal(focused(), 'Customers')
    key('ArrowRight')
    assert.equal(focused(), 'Reports')
    key('Home')
    assert.equal(focused(), 'Invoices')
    key('End')
    assert.equal(focused(), 'Reports')
    key('ArrowLeft')
    assert.equal(focused(), 'Customers')
  })

  it('swaps the arrows in right-to-left text', async (t) => {
    let { container } = mount(
      t,
      <div dir="rtl">
        <Site />
      </div>,
    )
    await settle()
    let { trigger } = parts(container)

    trigger('Invoices').focus()
    key('ArrowLeft')
    assert.equal(focused(), 'Customers')
    key('ArrowRight')
    assert.equal(focused(), 'Invoices')
  })

  it('closes when focus leaves the button and its panel, or on a press elsewhere', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger } = parts(container)
    let after = [...container.querySelectorAll('button')].find((button) => button.textContent === 'After')!

    trigger('Invoices').focus()
    press(trigger('Invoices'))
    await settle()
    after.focus()
    await settle()
    assert.deepEqual(openPanels(container), [])

    press(trigger('Invoices'))
    await settle()
    press(after)
    await settle()
    assert.deepEqual(openPanels(container), [])
  })

  it('renders its panels into the body, and Tab moves from a button through its open panel to the next button', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let shiftTab = (target: Element) =>
      target.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }),
      )
    assert.equal(content('Invoices').parentElement, document.body)
    assert.equal(container.contains(content('Invoices')), false)

    trigger('Invoices').focus()
    press(trigger('Invoices'))
    await settle()
    assert.equal(key('Tab').defaultPrevented, true)
    assert.equal(focused(), 'All invoices', 'the panel comes right after its button')
    shiftTab(document.activeElement!)
    assert.equal(focused(), 'Invoices')
    assert.deepEqual(openPanels(container), ['All invoices'])

    key('Tab')
    content('Invoices').querySelectorAll('a')[1]!.focus()
    key('Tab')
    await settle()
    assert.equal(focused(), 'Customers', 'the panel’s last link leads on to the next button')
    assert.deepEqual(openPanels(container), [])
  })

  it('names a panel in the body after its button and the menu, and keeps a name the app gives it', async (t) => {
    // The ids a panel's name points at, each with its text or label.
    let names = (panel: Element) =>
      panel
        .getAttribute('aria-labelledby')!
        .split(' ')
        .map((id) => {
          let element = document.getElementById(id)
          return element?.getAttribute('aria-label') ?? element?.textContent ?? `missing ${id}`
        })

    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let panel = content('Invoices')
    assert.equal(panel.parentElement, document.body)
    assert.equal(panel.getAttribute('role'), 'navigation')
    assert.equal(panel.hasAttribute('aria-label'), false)
    assert.equal(panel.getAttribute('aria-labelledby')!.split(' ')[0], trigger('Invoices').id)
    assert.deepEqual(names(panel), ['Invoices', 'in Main'])
    assert.equal(panel.querySelector('[hidden]')?.textContent, 'in Main', 'the words between them stay hidden')
    assert.deepEqual(names(content('Customers')), ['Customers', 'in Main'])
    assert.equal(container.querySelector('nav')!.getAttribute('aria-label'), 'Main', 'the menu keeps its own name')

    let labelled = mount(
      t,
      <div>
        <h2 id="billing-heading">Billing</h2>
        <Site aria-label={undefined} aria-labelledby="billing-heading" />
      </div>,
    )
    await settle()
    let named = parts(labelled.container).content('Invoices')
    assert.deepEqual(named.getAttribute('aria-labelledby')!.split(' ').slice(-1), ['billing-heading'])
    assert.deepEqual(names(named), ['Invoices', 'in', 'Billing'])

    let unnamed = mount(t, <Site aria-label={undefined} />)
    await settle()
    let alone = parts(unnamed.container)
    assert.equal(alone.content('Invoices').getAttribute('aria-labelledby'), alone.trigger('Invoices').id)
    assert.equal(alone.content('Invoices').querySelector('[hidden]'), null)

    let own = mount(
      t,
      <div>
        <span id="drafts-label">Draft invoices</span>
        <NavigationMenu aria-label="Ledger">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-label="Help">?</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-labelledby="drafts-label">Drafts</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#drafts">All drafts</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Archive</NavigationMenuTrigger>
              <NavigationMenuContent aria-label="Archived invoices">
                <NavigationMenuLink href="#archived">Archived</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Export</NavigationMenuTrigger>
              <NavigationMenuContent aria-labelledby="drafts-label">
                <NavigationMenuLink href="#csv">CSV</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>,
    )
    await settle()
    let panels = (name: string) =>
      document.getElementById(
        [...own.container.querySelectorAll('[data-slot="navigation-menu-trigger"]')]
          .find((element) => element.textContent === name)!
          .getAttribute('aria-controls')!,
      )!
    assert.deepEqual(names(panels('?')), ['Help', 'in Ledger'], 'a button’s own label')
    assert.equal(
      panels('Drafts').getAttribute('aria-labelledby')!.split(' ')[0],
      'drafts-label',
      'the element that names the button, since a name never follows a second reference',
    )
    assert.deepEqual(names(panels('Drafts')), ['Draft invoices', 'in Ledger'])
    assert.equal(panels('Archive').getAttribute('aria-label'), 'Archived invoices')
    assert.equal(panels('Archive').hasAttribute('aria-labelledby'), false)
    assert.equal(panels('Archive').querySelector('[hidden]'), null)
    assert.equal(panels('Export').getAttribute('aria-labelledby'), 'drafts-label')
    assert.equal(panels('Export').hasAttribute('aria-label'), false)
  })

  it('keeps the name it makes with a button id of its own, missing button labels and blank panel names', async (t) => {
    let { container } = mount(
      t,
      <div>
        <span id="month-word">Monthly</span>
        <span id="totals-word">totals</span>
        <NavigationMenu aria-label="Ledger">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger id="reports-button">Reports</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#revenue">Revenue</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger id="  ">Spaced</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#spaced">Spaced</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-labelledby="gone-one gone-two">Drafts</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#drafts">All drafts</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-label="Search" aria-labelledby="gone-one">
                ⌕
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#find">Find</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-labelledby="gone-one month-word gone-two totals-word">
                Summary
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#summary">By month</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Customers</NavigationMenuTrigger>
              <NavigationMenuContent aria-label={undefined} aria-labelledby={undefined}>
                <NavigationMenuLink href="#customers">Customer list</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Vendors</NavigationMenuTrigger>
              <NavigationMenuContent aria-label="" aria-labelledby="">
                <NavigationMenuLink href="#vendors">Vendor list</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Taxes</NavigationMenuTrigger>
              <NavigationMenuContent aria-label="  " aria-labelledby={' \t'}>
                <NavigationMenuLink href="#taxes">Tax rates</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Refunds</NavigationMenuTrigger>
              <NavigationMenuContent aria-label="Refund history" aria-labelledby=" ">
                <NavigationMenuLink href="#refunds">Past refunds</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Payouts</NavigationMenuTrigger>
              <NavigationMenuContent aria-label="" aria-labelledby="month-word">
                <NavigationMenuLink href="#payouts">Payout dates</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>,
    )
    await settle()
    let button = (text: string) =>
      [...container.querySelectorAll<HTMLElement>('[data-slot="navigation-menu-trigger"]')].find(
        (element) => element.textContent!.trim() === text,
      )!
    let panel = (text: string) => document.getElementById(button(text).getAttribute('aria-controls')!)!
    let refs = (text: string) => panel(text).getAttribute('aria-labelledby')?.split(' ')
    let connector = (text: string) => `${panel(text).id}-name`
    assert.equal(panel('Reports').parentElement, document.body)

    assert.equal(button('Reports').id, 'reports-button')
    assert.deepEqual(refs('Reports'), ['reports-button', connector('Reports')], 'the id the button renders')
    assert.notEqual(button('Spaced').id.trim(), '', 'a blank id gives way to the one made for it')
    assert.deepEqual(refs('Spaced'), [button('Spaced').id, connector('Spaced')])

    // With every reference missing, the panel points at the button, whose label or text names it.
    assert.deepEqual(refs('Drafts'), [button('Drafts').id, connector('Drafts')])
    assert.deepEqual(refs('⌕'), [button('⌕').id, connector('⌕')])
    assert.deepEqual(
      refs('Summary'),
      ['month-word', 'totals-word', connector('Summary')],
      'the ones that exist, in order',
    )

    for (let text of ['Customers', 'Vendors', 'Taxes']) {
      assert.deepEqual(refs(text), [button(text).id, connector(text)], text)
      assert.equal(panel(text).hasAttribute('aria-label'), false, text)
      assert.equal(panel(text).querySelector('[hidden]')?.textContent, 'in Ledger', text)
    }
    assert.equal(panel('Refunds').getAttribute('aria-label'), 'Refund history')
    assert.equal(panel('Refunds').hasAttribute('aria-labelledby'), false)
    assert.equal(panel('Payouts').getAttribute('aria-labelledby'), 'month-word')
    assert.equal(panel('Payouts').hasAttribute('aria-label'), false)
    assert.equal(panel('Payouts').querySelector('[hidden]'), null)
  })

  it('follows its button’s label references in the name it makes while its panel is open', async (t) => {
    let { container } = mount(
      t,
      <div>
        <NavigationMenu aria-label="Ledger">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger aria-labelledby="unsent-word drafts-word">Drafts</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#drafts">All drafts</NavigationMenuLink>
                <NavigationMenuLink href="#sent">Sent</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Archive</NavigationMenuTrigger>
              <NavigationMenuContent aria-labelledby="unsent-word">
                <NavigationMenuLink href="#archived">Archived</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let refs = (name: string) => content(name).getAttribute('aria-labelledby')!.split(' ')
    let connector = `${content('Drafts').id}-name`
    let word = (id: string, text: string) => {
      let span = document.createElement('span')
      span.id = id
      span.textContent = text
      container.append(span)
      return span
    }

    press(trigger('Drafts'))
    await settle()
    assert.deepEqual(refs('Drafts'), [trigger('Drafts').id, connector])
    content('Drafts').querySelector('a')!.focus()

    let unsent = word('unsent-word', 'Unsent')
    await settle()
    assert.deepEqual(refs('Drafts'), ['unsent-word', connector], 'a label that appears')
    let drafts = word('drafts-word', 'drafts')
    await settle()
    assert.deepEqual(refs('Drafts'), ['unsent-word', 'drafts-word', connector], 'in the button’s order')
    unsent.remove()
    await settle()
    assert.deepEqual(refs('Drafts'), ['drafts-word', connector], 'a label that goes')
    drafts.id = 'renamed'
    await settle()
    assert.deepEqual(refs('Drafts'), [trigger('Drafts').id, connector], 'back to the button once none is left')
    assert.equal(content('Drafts').matches(':popover-open'), true, 'the panel stays open')
    assert.equal(focused(), 'All drafts', 'and keeps its focus')
    assert.equal(content('Archive').getAttribute('aria-labelledby'), 'unsent-word', 'a name the app gives stays')

    // Closed, it takes the labels it finds when it opens again.
    press(trigger('Drafts'))
    await settle()
    drafts.id = 'drafts-word'
    press(trigger('Drafts'))
    await settle()
    assert.deepEqual(refs('Drafts'), ['drafts-word', connector])
  })

  it('reports each change with a reason, follows a value the app controls, and keeps it when canceled', async (t) => {
    let changes: Array<[string | null, NavigationMenuValueChangeReason]> = []
    function Controlled(handle: Handle) {
      let value: string | null = 'customers'
      return () => (
        <Site
          value={value}
          mix={on(navigationMenuValueChangeType, (event) => {
            assert.ok(event instanceof NavigationMenuValueChangeEvent)
            changes.push([event.value, event.reason])
            if (event.value === 'customers') return
            value = event.value
            void handle.update()
          })}
        />
      )
    }
    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger } = parts(container)
    assert.deepEqual(openPanels(container), ['All customers'])

    press(trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), [])
    press(trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), [], 'the app declines it')
    press(trigger('Invoices'))
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.deepEqual(changes, [
      [null, 'trigger-press'],
      ['customers', 'trigger-press'],
      ['invoices', 'trigger-press'],
    ])
  })

  it('never opens a panel on hover from a button a disabled fieldset disables, also while the delay runs', async (t) => {
    let { container } = mount(
      t,
      <div>
        <fieldset disabled>
          <Site />
        </fieldset>
        <fieldset>
          <NavigationMenu aria-label="Later" delay={60}>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Billing</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuLink href="#billing">Billing</NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </fieldset>
      </div>,
    )
    await settle()
    let { trigger } = parts(container)

    pointer('pointerenter', trigger('Invoices'))
    await settle(80)
    assert.deepEqual(openPanels(container), [])

    let billing = trigger('Billing')
    pointer('pointerenter', billing)
    await wait(10)
    billing.closest('fieldset')!.disabled = true
    await settle(100)
    assert.deepEqual(openPanels(container), [], 'the delay finds it disabled')

    // Enabled again, the next arrival opens it.
    billing.closest('fieldset')!.disabled = false
    pointer('pointerleave', billing)
    await settle()
    pointer('pointerenter', billing)
    await settle(100)
    assert.deepEqual(openPanels(container), ['Billing'])
  })

  it('closes on a link only when asked, and shows the indicator under the open button', async (t) => {
    // The page keeps the links from navigating, after the links ran.
    let { container } = mount(
      t,
      <div mix={on('click', (event) => event.preventDefault())}>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Invoices</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink href="#all">All invoices</NavigationMenuLink>
                <NavigationMenuLink href="#drafts" closeOnClick>
                  Drafts
                </NavigationMenuLink>
              </NavigationMenuContent>
              <NavigationMenuIndicator />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let indicator = container.querySelector<HTMLElement>('[data-slot="navigation-menu-indicator"]')!
    assert.equal(getComputedStyle(indicator).visibility, 'hidden')

    press(trigger('Invoices'))
    await settle()
    assert.equal(getComputedStyle(indicator).visibility, 'visible')
    content('Invoices').querySelector<HTMLElement>('a[href="#all"]')!.click()
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    content('Invoices').querySelector<HTMLElement>('a[href="#drafts"]')!.click()
    await settle()
    assert.deepEqual(openPanels(container), [])
  })

  it('shows every panel on one shared surface, which moves to the next panel and takes its size on a switch', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let positioners = container.querySelectorAll<HTMLElement>('[data-slot="navigation-menu-positioner"]')
    assert.equal(positioners.length, 1)
    let positioner = positioners[0]!
    assert.equal(positioner.getAttribute('aria-hidden'), 'true')
    assert.equal(positioner.matches(':popover-open'), false)

    press(trigger('Invoices'))
    await settle()
    let invoices = content('Invoices')
    assert.ok(positioner.matches(':popover-open'))
    assert.ok(invoices.hasAttribute('data-viewport'), 'the panel draws no surface of its own')
    sameBox(positioner, invoices)
    assert.ok(invoices.contains(document.elementFromPoint(...middle(invoices))), 'the panel lies above the surface')
    let first = positioner.getBoundingClientRect()

    press(trigger('Customers'))
    await settle()
    let customers = content('Customers')
    assert.deepEqual(openPanels(container), ['All customers'])
    assert.ok(positioner.matches(':popover-open'), 'the same surface stays')
    sameBox(positioner, customers)
    let second = positioner.getBoundingClientRect()
    assert.ok(second.left > first.left && second.height < first.height, 'it moved and shrank')
    assert.ok(customers.contains(document.elementFromPoint(...middle(customers))))

    key('Escape', customers)
    press(trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), [])
    assert.equal(positioner.matches(':popover-open'), false, 'and hides once every panel closes')
  })

  it('gives each panel its own surface without the shared one', async (t) => {
    let { container } = mount(t, <Site viewport={false} />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(container.querySelector('[data-slot="navigation-menu-positioner"]'), null)

    press(trigger('Invoices'))
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.equal(content('Invoices').hasAttribute('data-viewport'), false)
  })

  it('shows the shared surface under a panel that is open when the menu turns it on, and its own when it turns it off', async (t) => {
    let set: (viewport: boolean) => void = () => {}
    function Switchable(handle: Handle) {
      let viewport = false
      set = (next) => {
        viewport = next
        void handle.update()
      }
      return () => <Site viewport={viewport} />
    }
    let { container } = mount(t, <Switchable />)
    await settle()
    let { trigger, content } = parts(container)
    let invoices = content('Invoices')

    trigger('Invoices').focus()
    key('ArrowDown')
    await settle()
    assert.equal(focused(), 'All invoices')

    set(true)
    await settle()
    let positioner = container.querySelector<HTMLElement>('[data-slot="navigation-menu-positioner"]')!
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.ok(invoices.hasAttribute('data-viewport'))
    assert.ok(positioner.matches(':popover-open'), 'the shared surface shows')
    sameBox(positioner, invoices)
    assert.ok(invoices.contains(document.elementFromPoint(...middle(invoices))), 'the panel lies above it')
    assert.equal(focused(), 'All invoices', 'focus stays in the panel')

    set(false)
    await settle()
    assert.equal(container.querySelector('[data-slot="navigation-menu-positioner"]'), null)
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.equal(invoices.hasAttribute('data-viewport'), false, 'the panel draws its own surface again')
    assert.equal(focused(), 'All invoices')
  })

  it('keeps the indicator under the open button when the list wraps', async (t) => {
    let root = document.documentElement
    let fontSize = root.style.fontSize
    t.after(() => {
      root.style.fontSize = fontSize
    })
    let { container } = mount(t, <Site mix={css({ width: '260px' })} />)
    await settle()
    let { trigger } = parts(container)
    let indicator = container.querySelector<HTMLElement>('[data-slot="navigation-menu-indicator"]')!

    press(trigger('Customers'))
    await settle()
    underButton(indicator, trigger('Customers'))
    let before = trigger('Customers').getBoundingClientRect()

    root.style.fontSize = '32px'
    await settle(50)
    let after = trigger('Customers').getBoundingClientRect()
    assert.ok(
      after.top > before.bottom,
      `the button wrapped onto the next row: ${JSON.stringify([before, after, getComputedStyle(trigger('Customers')).fontSize, container.querySelector('nav')!.getBoundingClientRect().width])}`,
    )
    assert.deepEqual(openPanels(container), ['All customers'])
    underButton(indicator, trigger('Customers'))
  })
})

function middle(element: Element): [number, number] {
  let rect = element.getBoundingClientRect()
  return [rect.left + rect.width / 2, rect.top + rect.height / 2]
}

function sameBox(a: Element, b: Element) {
  let one = a.getBoundingClientRect()
  let two = b.getBoundingClientRect()
  for (let side of ['left', 'top', 'width', 'height'] as const) {
    assert.ok(Math.abs(one[side] - two[side]) < 1, `${side}: ${one[side]} and ${two[side]}`)
  }
}

function underButton(indicator: Element, button: Element) {
  let mark = indicator.getBoundingClientRect()
  let box = button.getBoundingClientRect()
  assert.ok(Math.abs(mark.left - box.left) < 1, `left: ${mark.left} and ${box.left}`)
  assert.ok(Math.abs(mark.width - box.width) < 1, `width: ${mark.width} and ${box.width}`)
  assert.ok(Math.abs(mark.top - box.bottom) < 1, `top: ${mark.top} and ${box.bottom}`)
}

/** Gives the panels and their surface a fade, as the theme's motion token does: browser tests run without the theme. */
function slowExits(t: TestContext) {
  document.documentElement.style.setProperty('--duration-fast', '200ms')
  t.after(() => document.documentElement.style.removeProperty('--duration-fast'))
}

describe('NavigationMenu closing', () => {
  it('switches panels at once, and fades the open panel and its surface out together as the menu closes', async (t) => {
    slowExits(t)
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let surface = container.querySelector<HTMLElement>('[data-slot="navigation-menu-positioner"]')!

    press(trigger('Invoices'))
    await settle(250)
    assert.ok(surface.matches(':popover-open'))
    press(trigger('Customers'))
    await settle()
    assert.equal(content('Invoices').matches(':popover-open'), false, 'the panel it replaces goes at once')
    assert.ok(!content('Invoices').hasAttribute('inert'))
    assert.deepEqual(openPanels(container), ['All customers'])
    await wait(250)

    let customers = content('Customers')
    let before = customers.getBoundingClientRect()
    customers.querySelector<HTMLElement>('a')!.focus()
    key('Escape')
    await settle()
    assert.equal(focused(), 'Customers', 'focus is back on its button at once')
    assert.equal(trigger('Customers').getAttribute('aria-expanded'), 'false')
    for (let element of [customers, surface]) {
      assert.ok(element.matches(':popover-open'), `${element.dataset.slot} still fades`)
      assert.ok(element.hasAttribute('inert'), `${element.dataset.slot} is out of reach`)
    }
    assert.equal(customers.getBoundingClientRect().left, before.left, 'it fades where it was')

    await wait(250)
    assert.ok(!customers.matches(':popover-open') && !surface.matches(':popover-open'))
    assert.ok(!customers.hasAttribute('inert') && !surface.hasAttribute('inert'))
  })

  it('opens a panel again during the fade on its surface, at the size of the next panel', async (t) => {
    slowExits(t)
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let surface = container.querySelector<HTMLElement>('[data-slot="navigation-menu-positioner"]')!

    press(trigger('Invoices'))
    await settle(250)
    press(trigger('Invoices'))
    await settle()
    assert.ok(content('Invoices').hasAttribute('inert'), 'fading')

    press(trigger('Customers'))
    await settle()
    assert.equal(content('Invoices').matches(':popover-open'), false, 'the fading panel goes at once')
    assert.deepEqual(openPanels(container), ['All customers'])
    assert.ok(surface.matches(':popover-open') && !surface.hasAttribute('inert'))
    await wait(250)
    assert.ok(surface.matches(':popover-open'), 'the first fade hid nothing')
    assert.equal(surface.offsetWidth, content('Customers').offsetWidth)
  })
})
