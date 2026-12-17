import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags } from '../../test/html.ts'

import { menu } from './context-menu.tsx'
import { menu as dropdownMenu } from './dropdown-menu.tsx'

function Invoice() {
  return () => (
    <menu.Context>
      <div tabIndex={0} mix={menu.contextTrigger()}>
        Invoice INV-2041
      </div>
      <div mix={menu.content()}>
        <button mix={menu.item()}>Open</button>
        <button mix={menu.checkboxItem({ defaultChecked: true })}>Pinned</button>
        <hr mix={menu.separator()} />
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

/** A table row as the area, with a visible menu button for the same menu in its last cell. */
function Row() {
  return () => (
    <table>
      <tbody>
        <menu.Context>
          <tr tabIndex={0} mix={menu.contextTrigger()}>
            <td>INV-2041</td>
            <td>
              <button aria-label="Actions for INV-2041" mix={menu.trigger()}>
                …
              </button>
              <div mix={menu.content()}>
                <button mix={menu.item()}>Open</button>
              </div>
            </td>
          </tr>
        </menu.Context>
      </tbody>
    </table>
  )
}

describe('Context Menu on the server', () => {
  it('extends Dropdown Menu’s roles with the area’s', () => {
    for (let [name, role] of Object.entries(dropdownMenu)) {
      assert.equal(menu[name as keyof typeof dropdownMenu], role, name)
    }
    assert.equal(typeof menu.contextTrigger, 'function')
  })

  it('renders the area on the caller’s element and a closed menu that only the script opens', async () => {
    let html = await renderToString(<Invoice />)
    let trigger = attributes(html, 'slot:context-menu-trigger')
    let content = attributes(html, 'slot:context-menu-content')

    assert.equal(tags(html).find((tag) => tag.attributes.get('data-slot') === 'context-menu-trigger')?.name, 'div')
    assert.equal(trigger.get('tabindex'), '0')
    assert.ok(!trigger.has('aria-haspopup'), 'the area is no button')
    assert.ok(!trigger.has('popovertarget'), 'without JavaScript, a right click shows the browser’s own menu')
    assert.ok(!trigger.has('data-popup-open'))
    assert.equal(content.get('role'), 'menu')
    assert.ok(content.has('data-closed'))
    assert.ok(!content.has('aria-labelledby'), 'no button names it')
  })

  it('names every part after the context menu family', async () => {
    let html = await renderToString(<Invoice />)
    let slots = tags(html).map((tag) => tag.attributes.get('data-slot'))

    for (let slot of [
      'context-menu-item',
      'context-menu-checkbox-item',
      'context-menu-separator',
      'context-menu-sub-trigger',
      'context-menu-sub-content',
    ]) {
      assert.ok(slots.includes(slot), `no ${slot}`)
    }
    assert.ok(!slots.some((slot) => slot?.startsWith('dropdown-menu')))
  })

  it('lets a visible menu button in the area open the same menu natively, and name it', async () => {
    let html = await renderToString(<Row />)
    let row = tags(html).find((tag) => tag.name === 'tr')!
    let button = tags(html).find((tag) => tag.attributes.get('aria-label') === 'Actions for INV-2041')!
    let content = attributes(html, 'slot:context-menu-content')

    assert.equal(row.attributes.get('data-slot'), 'context-menu-trigger')
    assert.equal(button.attributes.get('type'), 'button')
    assert.equal(button.attributes.get('aria-haspopup'), 'menu')
    assert.equal(button.attributes.get('popovertarget'), content.get('id'))
    assert.equal(content.get('popover'), 'auto')
    assert.equal(content.get('aria-labelledby'), button.attributes.get('id'), 'the button names the menu')
  })
})
