import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags } from '../../test/html.ts'

import { navMenu } from './navigation-menu.tsx'

function Site() {
  return () => (
    <navMenu.Context>
      <nav aria-label="Main" mix={navMenu.root()}>
        <ul mix={navMenu.list()}>
          <li>
            <button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>
            <navMenu.Portal>
              <div mix={navMenu.content({ value: 'invoices' })}>
                <a href="/invoices" mix={navMenu.link({ active: true })}>
                  All invoices
                </a>
                <a href="/invoices/drafts" mix={navMenu.link()}>
                  Drafts
                </a>
              </div>
            </navMenu.Portal>
            <div mix={navMenu.indicator({ value: 'invoices' })} />
          </li>
          <li>
            <a href="/reports" mix={[navMenu.link(), navMenu.triggerStyle()]}>
              Reports
            </a>
          </li>
        </ul>
        <div mix={navMenu.viewport()} />
      </nav>
    </navMenu.Context>
  )
}

describe('NavigationMenu on the server', () => {
  it('renders a nav landmark with a list, and links that work without JavaScript', async () => {
    let html = await renderToString(<Site />)
    let root = tags(html).find((tag) => tag.attributes.get('data-slot') === 'navigation-menu')!
    let links = tags(html, 'a')

    assert.equal(root.name, 'nav')
    assert.equal(root.attributes.get('aria-label'), 'Main')
    assert.equal(tags(html).find((tag) => tag.attributes.get('data-slot') === 'navigation-menu-list')?.name, 'ul')
    assert.equal(tags(html, 'li').length, 2)
    assert.deepEqual(
      links.map((link) => link.attributes.get('href')),
      ['/invoices', '/invoices/drafts', '/reports'],
    )
    assert.ok(links.every((link) => !link.attributes.has('role') && !link.attributes.has('tabindex')))
  })

  it('marks the current page, and styles a link like the buttons on request', async () => {
    let html = await renderToString(<Site />)
    let [current, drafts, reports] = tags(html, 'a')

    assert.equal(current.attributes.get('aria-current'), 'page')
    assert.ok(current.attributes.has('data-active'))
    assert.ok(!drafts.attributes.has('aria-current'))
    assert.ok(reports.attributes.has('data-trigger-style'))
  })

  it('renders a button that opens its panel natively until the browser runs it', async () => {
    let html = await renderToString(<Site />)
    let trigger = attributes(html, 'slot:navigation-menu-trigger')
    let content = attributes(html, 'slot:navigation-menu-content')

    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-controls'), content.get('id'))
    assert.equal(trigger.get('popovertarget'), content.get('id'))
    assert.ok(!trigger.has('aria-expanded'))
    assert.ok(!trigger.has('aria-haspopup'), 'a disclosure, not a menu button')
    assert.equal(content.get('popover'), 'auto')
    assert.ok(!content.has('role'))
    assert.ok(content.has('data-closed'))
    assert.equal(attributes(html, 'slot:navigation-menu-indicator').get('aria-hidden'), 'true')
  })

  it('renders every panel closed, also with a default value', async () => {
    let html = await renderToString(
      <navMenu.Context defaultValue="invoices">
        <nav mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <button mix={navMenu.trigger({ value: 'invoices' })}>Invoices</button>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'invoices' })}>
                  <a href="/invoices" mix={navMenu.link()}>
                    All invoices
                  </a>
                </div>
              </navMenu.Portal>
            </li>
          </ul>
          <div mix={navMenu.viewport()} />
        </nav>
      </navMenu.Context>,
    )
    assert.ok(attributes(html, 'slot:navigation-menu-content').has('data-closed'))
    assert.ok(!attributes(html, 'slot:navigation-menu-trigger').has('data-popup-open'))
  })

  it('renders a trigger on a link as a link to its section until the browser runs it', async () => {
    let html = await renderToString(
      <navMenu.Context>
        <nav aria-label="Sections" mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            <li>
              <a href="/invoices" mix={navMenu.trigger({ value: 'invoices' })}>
                Invoices
              </a>
              <navMenu.Portal>
                <div mix={navMenu.content({ value: 'invoices' })}>
                  <a href="/invoices/drafts" mix={navMenu.link()}>
                    Drafts
                  </a>
                </div>
              </navMenu.Portal>
            </li>
          </ul>
        </nav>
      </navMenu.Context>,
    )
    let trigger = attributes(html, 'slot:navigation-menu-trigger')

    assert.equal(tags(html).find((tag) => tag.attributes.get('data-slot') === 'navigation-menu-trigger')?.name, 'a')
    assert.equal(trigger.get('href'), '/invoices')
    assert.ok(!trigger.has('role'), 'still a link')
    assert.ok(!trigger.has('type'))
    assert.ok(!trigger.has('popovertarget'))
    assert.equal(trigger.get('aria-controls'), attributes(html, 'slot:navigation-menu-content').get('id'))
  })

  it('renders the shared viewport hidden from assistive technology, as a closed popover', async () => {
    let html = await renderToString(<Site />)
    let viewport = attributes(html, 'slot:navigation-menu-viewport')

    assert.equal(viewport.get('aria-hidden'), 'true')
    assert.equal(viewport.get('popover'), 'manual')
    assert.ok(!viewport.has('data-open'))
  })

  it('makes valid ids that tell any two values apart, and keeps a button id of its own', async () => {
    let html = await renderToString(
      <navMenu.Context>
        <nav mix={navMenu.root()}>
          <ul mix={navMenu.list()}>
            {['tax year', 'tax_year', 'tax-year'].map((value) => (
              <li key={value}>
                <button id={value === 'tax-year' ? 'own-id' : undefined} mix={navMenu.trigger({ value })}>
                  {value}
                </button>
                <div mix={navMenu.content({ value })} />
              </li>
            ))}
          </ul>
        </nav>
      </navMenu.Context>,
    )
    let triggers = tags(html, 'button')
    let contents = tags(html).filter((tag) => tag.attributes.get('data-slot') === 'navigation-menu-content')
    let ids = contents.map((tag) => tag.attributes.get('id')!)

    assert.equal(new Set(ids).size, 3)
    assert.ok(ids.every((id) => /^[\w-]+$/.test(id)))
    assert.deepEqual(
      triggers.map((tag) => tag.attributes.get('aria-controls')),
      ids,
    )
    assert.equal(triggers[2]!.attributes.get('id'), 'own-id')
  })
})
