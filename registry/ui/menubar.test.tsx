import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags } from '../../test/html.ts'

import { menu, menubar } from './menubar.tsx'

function App() {
  return () => (
    <menubar.Context>
      <div aria-label="Invoices" mix={menubar.root()}>
        <menu.Context>
          <button mix={menubar.trigger()}>File</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>
              New invoice <span mix={menu.shortcut()}>⌘N</span>
            </button>
          </div>
        </menu.Context>
        <menu.Context>
          <button mix={menubar.trigger()}>View</button>
          <div mix={menu.content()}>
            <menu.RadioContext defaultValue="month">
              <div mix={menu.radioGroup()}>
                <button mix={menu.radioItem({ value: 'month' })}>By month</button>
              </div>
            </menu.RadioContext>
          </div>
        </menu.Context>
        <menu.Context disabled>
          <button mix={menubar.trigger()}>Share</button>
          <div mix={menu.content()}>
            <button mix={menu.item()}>Email</button>
          </div>
        </menu.Context>
      </div>
    </menubar.Context>
  )
}

describe('Menubar on the server', () => {
  it('renders the caller’s bar and menu buttons with the menubar and menuitem roles', async () => {
    let html = await renderToString(<App />)
    let bar = attributes(html, 'slot:menubar')
    let triggers = tags(html).filter((tag) => tag.attributes.get('data-slot') === 'menubar-trigger')
    let contents = tags(html).filter((tag) => tag.attributes.get('data-slot') === 'menubar-content')

    assert.equal(bar.get('role'), 'menubar')
    assert.equal(bar.get('aria-label'), 'Invoices')
    assert.equal(bar.get('aria-orientation'), 'horizontal')
    assert.ok(bar.has('data-modal'))
    assert.equal(triggers.length, 3)
    for (let [index, trigger] of triggers.entries()) {
      assert.equal(trigger.name, 'button')
      assert.equal(trigger.attributes.get('role'), 'menuitem')
      assert.equal(trigger.attributes.get('type'), 'button')
      assert.equal(trigger.attributes.get('aria-haspopup'), 'menu')
      assert.equal(contents[index].attributes.get('aria-labelledby'), trigger.attributes.get('id'))
    }
    // Without JavaScript, each enabled button opens its menu natively.
    assert.equal(triggers[0].attributes.get('popovertarget'), contents[0].attributes.get('id'))
    assert.equal(triggers[1].attributes.get('popovertarget'), contents[1].attributes.get('id'))
    assert.ok(triggers[2].attributes.has('disabled'), 'a disabled menu’s button is disabled')
  })

  it('names the parts inside its menus after the menubar family', async () => {
    let html = await renderToString(<App />)
    let slots = tags(html).map((tag) => tag.attributes.get('data-slot'))

    for (let slot of ['menubar-item', 'menubar-shortcut', 'menubar-radio-group', 'menubar-radio-item']) {
      assert.ok(slots.includes(slot), `no ${slot}`)
    }
    assert.ok(!slots.some((slot) => slot?.startsWith('dropdown-menu')))
  })

  it('runs vertically and leaves the page usable when the Context says so', async () => {
    let html = await renderToString(
      <menubar.Context orientation="vertical" modal={false}>
        <div mix={menubar.root()}>
          <menu.Context>
            <button mix={menubar.trigger()}>Invoices</button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Drafts</button>
            </div>
          </menu.Context>
        </div>
      </menubar.Context>,
    )
    let bar = attributes(html, 'slot:menubar')
    assert.equal(bar.get('aria-orientation'), 'vertical')
    assert.ok(!bar.has('data-modal'))
  })
})
