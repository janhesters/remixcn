import { css, on } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { navMenu, NavigationMenuValueChangeEvent, onNavigationMenuValueChange } from './navigation-menu.tsx'
import type { NavigationMenuContextProps, NavigationMenuValueChangeReason } from './navigation-menu.tsx'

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

interface SiteProps extends Omit<NavigationMenuContextProps, 'children'> {
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Whether it renders the shared viewport (defaults to `true`). */
  viewport?: boolean
  mix?: MixInput<HTMLElement>
}

function Site(handle: Handle<SiteProps>) {
  return () => {
    let { 'aria-label': label = 'Main', 'aria-labelledby': labelledBy, viewport = true, mix, ...context } = handle.props
    return (
      <div>
        <navMenu.Context {...context}>
          <nav
            aria-label={'aria-label' in handle.props ? handle.props['aria-label'] : label}
            aria-labelledby={labelledBy}
            mix={[navMenu.root(), at, mix]}
          >
            <ul mix={navMenu.list()}>
              <li>
                <button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'invoices' })}>
                    <a href="#all" mix={navMenu.link({ active: true })}>
                      All invoices
                    </a>
                    <a href="#drafts" mix={navMenu.link()}>
                      Drafts
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'customers' })}>Customers</button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'customers' })}>
                    <a href="#customers" mix={navMenu.link()}>
                      All customers
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <a href="#reports" mix={navMenu.link()}>
                  Reports
                </a>
              </li>
            </ul>
            <div mix={navMenu.indicator()} />
            {viewport ? <div mix={navMenu.viewport()} /> : null}
          </nav>
        </navMenu.Context>
        <button type="button">After</button>
      </div>
    )
  }
}

/** The hidden words a panel's made name points at between its button and the menu, such as `in Main`, if it points at any. */
function spoken(panel: HTMLElement) {
  let connector = document.getElementById(`${panel.id}-name`)
  let named = (panel.getAttribute('aria-labelledby') ?? '').split(' ').includes(`${panel.id}-name`)
  if (!connector || !named) return undefined
  assert.equal(connector.hidden, true, 'the words stay hidden')
  return connector.textContent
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

  it('never opens on focus, moves into the panel with Enter and Arrow Down, and back out with Escape', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger } = parts(container)

    trigger('Invoices').focus()
    await settle()
    assert.deepEqual(openPanels(container), [])

    trigger('Invoices').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.equal(focused(), 'All invoices', 'Enter opens it and moves to its first link')
    key('ArrowDown')
    assert.equal(focused(), 'Drafts')
    key('ArrowDown')
    assert.equal(focused(), 'All invoices', 'a panel’s arrows go around')
    key('ArrowUp')
    assert.equal(focused(), 'Drafts')

    key('Escape')
    await settle()
    assert.deepEqual(openPanels(container), [])
    assert.equal(document.activeElement, trigger('Invoices'))

    // A press with the pointer leaves focus on the button, and Enter there closes the panel.
    press(trigger('Invoices'))
    await settle()
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.equal(document.activeElement, trigger('Invoices'))
    trigger('Invoices').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 0 }))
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
    key('ArrowLeft')
    assert.equal(focused(), 'Invoices', 'stops at the first')
    key('ArrowRight')
    assert.equal(focused(), 'Customers')
    key('ArrowRight')
    assert.equal(focused(), 'Reports')
    key('ArrowRight')
    assert.equal(focused(), 'Reports', 'stops at the last')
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
    key('ArrowRight')
    assert.equal(focused(), 'Invoices', 'stops at the first')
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
    assert.deepEqual(openPanels(container), ['All invoices'], 'the panel stays while focus is in the menu')
  })

  it('keeps a panel open while focus moves along the list, until it leaves the menu', async (t) => {
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger } = parts(container)
    let after = [...container.querySelectorAll('button')].find((button) => button.textContent === 'After')!

    trigger('Invoices').focus()
    press(trigger('Invoices'))
    await settle()
    key('ArrowRight')
    await settle()
    assert.equal(focused(), 'Customers')
    assert.deepEqual(openPanels(container), ['All invoices'])
    key('ArrowRight')
    await settle()
    assert.equal(focused(), 'Reports')
    assert.deepEqual(openPanels(container), ['All invoices'])

    after.focus()
    await settle()
    assert.deepEqual(openPanels(container), [], 'leaving from another item closes it too')
  })

  it('closes a panel that would cover the button focus moves to, in a list that wrapped', async (t) => {
    let { container } = mount(t, <Site mix={css({ width: '120px' })} />)
    await settle()
    let { trigger, content } = parts(container)

    trigger('Invoices').focus()
    press(trigger('Invoices'))
    await settle()
    let [panel, next] = [content('Invoices').getBoundingClientRect(), trigger('Customers').getBoundingClientRect()]
    assert.ok(next.top < panel.bottom && next.bottom > panel.top, 'the next row lies under the panel')
    key('ArrowRight')
    await settle()
    assert.equal(focused(), 'Customers')
    assert.deepEqual(openPanels(container), [])
  })

  it('switches to the panel of the button a press lands on, without closing the menu between', async (t) => {
    let changes: string[] = []
    let { container } = mount(
      t,
      <Site
        mix={onNavigationMenuValueChange((event) => {
          changes.push(`${event.value} ${event.reason}`)
        })}
      />,
    )
    await settle()
    let { trigger } = parts(container)
    press(trigger('Invoices'))
    await settle()
    press(trigger('Customers'))
    await settle()
    assert.deepEqual(openPanels(container), ['All customers'])
    assert.deepEqual(changes, ['invoices trigger-press', 'customers trigger-press'])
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
    assert.equal(spoken(panel), 'in Main', 'the words between them stay hidden')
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
    assert.equal(spoken(alone.content('Invoices')), undefined)

    let own = mount(
      t,
      <div>
        <span id="drafts-label">Draft invoices</span>
        <navMenu.Context>
          <nav aria-label="Ledger" mix={navMenu.root()}>
            <ul mix={navMenu.list()}>
              <li>
                <button aria-label="Help" mix={navMenu.trigger({ value: 'item-2' })}>
                  ?
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-2' })}>
                    <a href="#guides" mix={navMenu.link()}>
                      Guides
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button aria-labelledby="drafts-label" mix={navMenu.trigger({ value: 'item-3' })}>
                  Drafts
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-3' })}>
                    <a href="#drafts" mix={navMenu.link()}>
                      All drafts
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-4' })}>Archive</button>
                <navMenu.Portal>
                  <div aria-label="Archived invoices" mix={navMenu.content({ value: 'item-4' })}>
                    <a href="#archived" mix={navMenu.link()}>
                      Archived
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-5' })}>Export</button>
                <navMenu.Portal>
                  <div aria-labelledby="drafts-label" mix={navMenu.content({ value: 'item-5' })}>
                    <a href="#csv" mix={navMenu.link()}>
                      CSV
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
            </ul>
            <div mix={navMenu.viewport()} />
          </nav>
        </navMenu.Context>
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
    assert.equal(spoken(panels('Archive')), undefined)
    assert.equal(panels('Export').getAttribute('aria-labelledby'), 'drafts-label')
    assert.equal(panels('Export').hasAttribute('aria-label'), false)
  })

  it('keeps the name it makes with a button id of its own, missing button labels and blank panel names', async (t) => {
    let { container } = mount(
      t,
      <div>
        <span id="month-word">Monthly</span>
        <span id="totals-word">totals</span>
        <navMenu.Context>
          <nav aria-label="Ledger" mix={navMenu.root()}>
            <ul mix={navMenu.list()}>
              <li>
                <button id="reports-button" mix={navMenu.trigger({ value: 'item-6' })}>
                  Reports
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-6' })}>
                    <a href="#revenue" mix={navMenu.link()}>
                      Revenue
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button id="  " mix={navMenu.trigger({ value: 'item-7' })}>
                  Spaced
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-7' })}>
                    <a href="#spaced" mix={navMenu.link()}>
                      Spaced
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button aria-labelledby="gone-one gone-two" mix={navMenu.trigger({ value: 'item-8' })}>
                  Drafts
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-8' })}>
                    <a href="#drafts" mix={navMenu.link()}>
                      All drafts
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button aria-label="Search" aria-labelledby="gone-one" mix={navMenu.trigger({ value: 'item-9' })}>
                  ⌕
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-9' })}>
                    <a href="#find" mix={navMenu.link()}>
                      Find
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button
                  aria-labelledby="gone-one month-word gone-two totals-word"
                  mix={navMenu.trigger({ value: 'item-10' })}
                >
                  Summary
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-10' })}>
                    <a href="#summary" mix={navMenu.link()}>
                      By month
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-11' })}>Customers</button>
                <navMenu.Portal>
                  <div aria-label={undefined} aria-labelledby={undefined} mix={navMenu.content({ value: 'item-11' })}>
                    <a href="#customers" mix={navMenu.link()}>
                      Customer list
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-12' })}>Vendors</button>
                <navMenu.Portal>
                  <div aria-label="" aria-labelledby="" mix={navMenu.content({ value: 'item-12' })}>
                    <a href="#vendors" mix={navMenu.link()}>
                      Vendor list
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-13' })}>Taxes</button>
                <navMenu.Portal>
                  <div aria-label="  " aria-labelledby={' \t'} mix={navMenu.content({ value: 'item-13' })}>
                    <a href="#taxes" mix={navMenu.link()}>
                      Tax rates
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-14' })}>Refunds</button>
                <navMenu.Portal>
                  <div aria-label="Refund history" aria-labelledby=" " mix={navMenu.content({ value: 'item-14' })}>
                    <a href="#refunds" mix={navMenu.link()}>
                      Past refunds
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-15' })}>Payouts</button>
                <navMenu.Portal>
                  <div aria-label="" aria-labelledby="month-word" mix={navMenu.content({ value: 'item-15' })}>
                    <a href="#payouts" mix={navMenu.link()}>
                      Payout dates
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
            </ul>
            <div mix={navMenu.viewport()} />
          </nav>
        </navMenu.Context>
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
      assert.equal(spoken(panel(text)), 'in Ledger', text)
    }
    assert.equal(panel('Refunds').getAttribute('aria-label'), 'Refund history')
    assert.equal(panel('Refunds').hasAttribute('aria-labelledby'), false)
    assert.equal(panel('Payouts').getAttribute('aria-labelledby'), 'month-word')
    assert.equal(panel('Payouts').hasAttribute('aria-label'), false)
    assert.equal(spoken(panel('Payouts')), undefined)
  })

  it('follows its button’s label references in the name it makes while its panel is open', async (t) => {
    let { container } = mount(
      t,
      <div>
        <navMenu.Context>
          <nav aria-label="Ledger" mix={navMenu.root()}>
            <ul mix={navMenu.list()}>
              <li>
                <button aria-labelledby="unsent-word drafts-word" mix={navMenu.trigger({ value: 'item-16' })}>
                  Drafts
                </button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-16' })}>
                    <a href="#drafts" mix={navMenu.link()}>
                      All drafts
                    </a>
                    <a href="#sent" mix={navMenu.link()}>
                      Sent
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
              <li>
                <button mix={navMenu.trigger({ value: 'item-17' })}>Archive</button>
                <navMenu.Portal>
                  <div aria-labelledby="unsent-word" mix={navMenu.content({ value: 'item-17' })}>
                    <a href="#archived" mix={navMenu.link()}>
                      Archived
                    </a>
                  </div>
                </navMenu.Portal>
              </li>
            </ul>
            <div mix={navMenu.viewport()} />
          </nav>
        </navMenu.Context>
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
          mix={onNavigationMenuValueChange((event) => {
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
          <navMenu.Context delay={60}>
            <nav aria-label="Later" mix={navMenu.root()}>
              <ul mix={navMenu.list()}>
                <li>
                  <button mix={navMenu.trigger({ value: 'item-18' })}>Billing</button>
                  <navMenu.Portal>
                    <div mix={navMenu.content({ value: 'item-18' })}>
                      <a href="#billing" mix={navMenu.link()}>
                        Billing
                      </a>
                    </div>
                  </navMenu.Portal>
                </li>
              </ul>
              <div mix={navMenu.viewport()} />
            </nav>
          </navMenu.Context>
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
        <navMenu.Context>
          <nav mix={navMenu.root()}>
            <ul mix={navMenu.list()}>
              <li>
                <button mix={navMenu.trigger({ value: 'item-19' })}>Invoices</button>
                <navMenu.Portal>
                  <div mix={navMenu.content({ value: 'item-19' })}>
                    <a href="#all" mix={navMenu.link()}>
                      All invoices
                    </a>
                    <a href="#drafts" mix={navMenu.link({ closeOnClick: true })}>
                      Drafts
                    </a>
                  </div>
                </navMenu.Portal>
                <div mix={navMenu.indicator({ value: 'item-19' })} />
              </li>
            </ul>
            <div mix={navMenu.viewport()} />
          </nav>
        </navMenu.Context>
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
    let positioners = container.querySelectorAll<HTMLElement>('[data-slot="navigation-menu-viewport"]')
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
    assert.equal(container.querySelector('[data-slot="navigation-menu-viewport"]'), null)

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
    let positioner = container.querySelector<HTMLElement>('[data-slot="navigation-menu-viewport"]')!
    assert.deepEqual(openPanels(container), ['All invoices'])
    assert.ok(invoices.hasAttribute('data-viewport'))
    assert.ok(positioner.matches(':popover-open'), 'the shared surface shows')
    sameBox(positioner, invoices)
    assert.ok(invoices.contains(document.elementFromPoint(...middle(invoices))), 'the panel lies above it')
    assert.equal(focused(), 'All invoices', 'focus stays in the panel')

    set(false)
    await settle()
    assert.equal(container.querySelector('[data-slot="navigation-menu-viewport"]'), null)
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
    let { container } = mount(t, <Site mix={css({ width: '200px' })} />)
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
  it('fades one panel into the next on a surface that glides, and shrinks the open panel away as the menu closes', async (t) => {
    slowExits(t)
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let surface = container.querySelector<HTMLElement>('[data-slot="navigation-menu-viewport"]')!
    let left = () => surface.getBoundingClientRect().left
    let opacity = (name: string) => Number(getComputedStyle(content(name)).opacity)

    press(trigger('Invoices'))
    await settle(550)
    assert.ok(surface.matches(':popover-open'))
    let first = left()
    press(trigger('Customers'))
    await settle(60)
    let [from, to] = [content('Invoices'), content('Customers')]
    assert.deepEqual(openPanels(container), ['All invoices', 'All customers'], 'both show during the switch')
    assert.ok(from.hasAttribute('inert') && !to.hasAttribute('inert'), 'only the next one takes presses and focus')
    assert.ok(opacity('Invoices') < 1 && opacity('Customers') > 0, 'one fades into the other')
    assert.ok(left() > first && left() < to.offsetLeft, 'the surface is on its way')
    for (let panel of [from, to]) {
      assert.ok(Math.abs(panel.getBoundingClientRect().left - left()) < 1, 'and its panels move with it')
    }
    await settle(500)
    assert.deepEqual(openPanels(container), ['All customers'])
    assert.ok(!from.hasAttribute('inert'))
    sameBox(surface, to)

    let customers = content('Customers')
    let before = customers.offsetLeft
    customers.querySelector<HTMLElement>('a')!.focus()
    key('Escape')
    await settle()
    assert.equal(focused(), 'Customers', 'focus is back on its button at once')
    assert.equal(trigger('Customers').getAttribute('aria-expanded'), 'false')
    for (let element of [customers, surface]) {
      assert.ok(element.matches(':popover-open'), `${element.dataset.slot} still fades`)
      assert.ok(element.hasAttribute('inert'), `${element.dataset.slot} is out of reach`)
    }
    assert.equal(customers.offsetLeft, before, 'it fades where it was')
    let [panelBox, surfaceBox] = [customers.getBoundingClientRect(), surface.getBoundingClientRect()]
    assert.ok(panelBox.width < customers.offsetWidth, 'it shrinks as it goes')
    assert.ok(Math.abs(panelBox.left - surfaceBox.left) < 1 && Math.abs(panelBox.right - surfaceBox.right) < 1)

    await wait(250)
    assert.ok(!customers.matches(':popover-open') && !surface.matches(':popover-open'))
    assert.ok(!customers.hasAttribute('inert') && !surface.hasAttribute('inert'))
  })

  it('opens a panel again during the fade on its surface, at the size of the next panel', async (t) => {
    slowExits(t)
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let surface = container.querySelector<HTMLElement>('[data-slot="navigation-menu-viewport"]')!

    press(trigger('Invoices'))
    await settle(550)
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

  it('glides to the next panel after the menu closed and opened the same panel again', async (t) => {
    slowExits(t)
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let surface = container.querySelector<HTMLElement>('[data-slot="navigation-menu-viewport"]')!

    press(trigger('Invoices'))
    await settle(550)
    press(trigger('Invoices'))
    await wait(300)
    assert.equal(surface.matches(':popover-open'), false, 'closed')
    press(trigger('Invoices'))
    await settle(550)
    assert.equal(surface.hasAttribute('data-instant'), false, 'it took its first size')

    let first = surface.getBoundingClientRect()
    press(trigger('Customers'))
    await settle(60)
    let now = surface.getBoundingClientRect()
    let next = content('Customers')
    assert.ok(now.left > first.left && now.left < next.offsetLeft, 'the surface is on its way')
    assert.ok(now.height < first.height && now.height > next.offsetHeight, 'and between both sizes')
  })

  it('gives a panel opened after a switch was cut short its own surface at once', async (t) => {
    slowExits(t)
    let { container } = mount(t, <Site />)
    await settle()
    let { trigger, content } = parts(container)
    let surface = container.querySelector<HTMLElement>('[data-slot="navigation-menu-viewport"]')!

    press(trigger('Invoices'))
    await settle(550)
    press(trigger('Customers'))
    await settle(60)
    assert.ok(surface.offsetHeight > content('Customers').offsetHeight, 'the switch still runs')
    press(trigger('Customers'))
    await settle()
    assert.ok(surface.matches(':popover-open'), 'the menu still fades')

    press(trigger('Invoices'))
    await settle()
    let panel = content('Invoices')
    assert.deepEqual(openPanels(container), ['All invoices'])
    for (let side of ['offsetLeft', 'offsetTop', 'offsetWidth', 'offsetHeight'] as const) {
      assert.ok(Math.abs(surface[side] - panel[side]) <= 1, `${side}: ${surface[side]} and ${panel[side]}`)
    }
    for (let element of [surface, panel]) {
      assert.equal(getComputedStyle(element).translate, 'none', `${element.dataset.slot} is in its place`)
      assert.equal(getComputedStyle(element).clipPath, 'none', `${element.dataset.slot} shows whole`)
    }
  })
})

describe('navMenu.trigger(), navMenu.content() and navMenu.link() on plain elements', () => {
  let reasons: NavigationMenuValueChangeReason[] = []
  let menu = (element: RemixNode, { value = 'invoices', panel = true } = {}) => (
    <navMenu.Context>
      <nav
        aria-label="Billing"
        mix={[navMenu.root(), onNavigationMenuValueChange((event) => void reasons.push(event.reason))]}
      >
        <ul mix={navMenu.list()}>
          <li>
            {element}
            {panel ? (
              <div mix={navMenu.content({ value })}>
                <a href="#all-invoices" mix={navMenu.link()}>
                  All invoices
                </a>
              </div>
            ) : null}
          </li>
        </ul>
      </nav>
    </navMenu.Context>
  )

  it("hydrates the server's section link as one link, which shows its panel once the script runs", async (t) => {
    let link = (
      <a href="#invoices" mix={navMenu.trigger({ value: 'invoices' })}>
        Invoices
      </a>
    )
    let html = await serverHtml(link, menu)
    let tag = /<a[^>]*data-slot="navigation-menu-trigger"[^>]*>/.exec(html)?.[0] ?? ''
    assert.match(tag, /href="#invoices"/)
    assert.doesNotMatch(tag, /popovertarget|role=|type=|aria-expanded/)

    let mount = await mountMixins<HTMLAnchorElement>(t, link, { within: menu, server: true })
    await settle()
    assert.equal(mount.container.querySelectorAll('a[href="#invoices"]').length, 1, 'one link after hydration')
    assert.equal(mount.element.getAttribute('href'), '#invoices')
    assert.equal(mount.element.getAttribute('role'), 'button')
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    let followed: boolean[] = []
    let watch = (event: Event) => void followed.push(!event.defaultPrevented)
    document.addEventListener('click', watch)
    t.after(() => document.removeEventListener('click', watch))
    press(mount.element)
    await settle()
    assert.deepEqual(followed, [false], 'the press stays on the page')
    assert.deepEqual(openPanels(mount.container), ['All invoices'])
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
  })

  it('presses a link trigger once, as Space comes up, however long the key is held', async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#invoices" mix={navMenu.trigger({ value: 'invoices' })}>
        Invoices
      </a>,
      { within: menu },
    )
    await settle()
    mount.element.focus()
    let space = (type: string, repeat = false) =>
      mount.element.dispatchEvent(new KeyboardEvent(type, { key: ' ', bubbles: true, cancelable: true, repeat }))

    space('keydown')
    space('keydown', true)
    space('keydown', true)
    await settle()
    assert.deepEqual(openPanels(mount.container), [], 'nothing opens while the key is held')
    space('keyup')
    await settle()
    assert.deepEqual(openPanels(mount.container), ['All invoices'])

    space('keydown')
    space('keydown', true)
    space('keyup')
    await settle()
    assert.deepEqual(openPanels(mount.container), [], 'the next press closes it')
    space('keyup')
    await settle()
    assert.deepEqual(openPanels(mount.container), [], 'a release without its press does nothing')
  })

  it('gives a plain button the native popover target until it runs, follows a changed value, and closes once it goes', async (t) => {
    reasons = []
    let html = await serverHtml(<button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>, menu)
    let tag = /<button[^>]*data-slot="navigation-menu-trigger"[^>]*>/.exec(html)?.[0] ?? ''
    assert.match(tag, /type="button"/)
    assert.match(tag, /popovertarget="[^"]+"/)

    let within = (element: RemixNode) => (
      <navMenu.Context>
        <nav
          aria-label="Billing"
          mix={[navMenu.root(), onNavigationMenuValueChange((event) => void reasons.push(event.reason))]}
        >
          <ul mix={navMenu.list()}>
            <li>
              {element}
              <div mix={navMenu.content({ value: 'invoices' })}>
                <a href="#all-invoices">All invoices</a>
              </div>
              <div mix={navMenu.content({ value: 'customers' })}>
                <a href="#all-customers">All customers</a>
              </div>
            </li>
          </ul>
        </nav>
      </navMenu.Context>
    )
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>,
      { within, server: true },
    )
    await settle()
    assert.equal(mount.element.hasAttribute('popovertarget'), false, 'the script opens it once it runs')
    let invoices = mount.element.getAttribute('aria-controls')!

    await mount.update({ element: <button mix={navMenu.trigger({ value: 'customers' })}>Invoices</button> })
    await settle()
    assert.notEqual(mount.element.getAttribute('aria-controls'), invoices)
    press(mount.element)
    await settle()
    assert.deepEqual(openPanels(mount.container), ['All customers'])

    await mount.unmount()
    await settle()
    assert.deepEqual(reasons, ['trigger-press', 'trigger-removed'], JSON.stringify(reasons))
    assert.deepEqual(
      [...document.querySelectorAll('[data-slot="navigation-menu-content"]:popover-open')].map(
        (panel) => panel.textContent,
      ),
      [],
    )
  })

  it('marks a plain link current as its option changes, and closes the menu on a click only when asked', async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#drafts" mix={navMenu.link()}>
        Drafts
      </a>,
      {
        within: (element) => (
          <navMenu.Context>
            <nav aria-label="Billing" mix={navMenu.root()}>
              <ul mix={navMenu.list()}>
                <li>
                  <button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>
                  <div mix={navMenu.content({ value: 'invoices' })}>{element}</div>
                </li>
              </ul>
            </nav>
          </navMenu.Context>
        ),
      },
    )
    await settle()
    assert.equal(mount.element.hasAttribute('aria-current'), false)
    await mount.update({
      element: (
        <a href="#drafts" mix={navMenu.link({ active: true })}>
          Drafts
        </a>
      ),
    })
    assert.equal(mount.element.getAttribute('aria-current'), 'page')

    let button = mount.container.querySelector('button')!
    press(button)
    await settle()
    mount.element.addEventListener('click', (event) => event.preventDefault(), { once: true })
    mount.element.click()
    await settle()
    assert.deepEqual(openPanels(mount.container), ['Drafts'], 'a link stays in its open panel by default')

    await mount.update({
      element: (
        <a href="#drafts" mix={navMenu.link({ active: true, closeOnClick: true })}>
          Drafts
        </a>
      ),
    })
    mount.element.addEventListener('click', (event) => event.preventDefault(), { once: true })
    mount.element.click()
    await settle()
    assert.deepEqual(openPanels(mount.container), [])
  })

  it('lets a css() mixed in after a panel win over its look', async (t) => {
    let mount = await mountMixins(
      t,
      <div mix={[navMenu.content({ value: 'invoices' }), css({ backgroundColor: 'rgb(0, 120, 0)' })]}>
        <a href="#all-invoices">All invoices</a>
      </div>,
      {
        within: (element) =>
          menu(
            <>
              <button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>
              {element}
            </>,
            { panel: false },
          ),
      },
    )
    await settle()
    press(mount.container.querySelector('button')!)
    await settle()
    assert.ok(mount.element.matches(':popover-open'))
    assert.equal(getComputedStyle(mount.element).backgroundColor, 'rgb(0, 120, 0)')
  })
})
