import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slotTag, slots, tags } from '../../test/html.ts'
import { button } from '#remixcn/ui/button.tsx'
import { menu } from './dropdown-menu.tsx'

function ThemePicker() {
  return () => (
    <menu.Context>
      <button mix={[button({ variant: 'outline' }), menu.trigger()]}>Theme</button>
      <div mix={menu.content()}>
        <menu.RadioContext defaultValue="dark">
          <div aria-label="Theme" mix={menu.radioGroup()}>
            <button mix={menu.radioItem({ value: 'light' })}>Light</button>
            <button mix={menu.radioItem({ value: 'dark' })}>Dark</button>
            <button mix={menu.radioItem({ value: 'system' })}>System</button>
          </div>
        </menu.RadioContext>
      </div>
    </menu.Context>
  )
}

describe('Dropdown Menu on the server', () => {
  it('lets the trigger open the menu natively until the browser runs it', async () => {
    let html = await renderToString(<ThemePicker />)
    let trigger = attributes(html, 'button')
    let content = attributes(html, 'slot:dropdown-menu-content')

    assert.equal(trigger.get('data-slot'), 'button', 'a styled button keeps its own slot')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-haspopup'), 'menu')
    assert.equal(trigger.get('popovertarget'), content.get('id'))
    assert.equal(trigger.get('aria-controls'), content.get('id'))
    assert.equal(trigger.has('aria-expanded'), false, 'the browser reports a popovertarget button itself')

    assert.equal(content.get('role'), 'menu')
    assert.equal(content.get('popover'), 'auto')
    assert.equal(content.get('aria-labelledby'), trigger.get('id'))
    assert.ok(content.has('data-closed'))
  })

  it('renders the choices as radio buttons that submit no form, with a check on the chosen one', async () => {
    let html = await renderToString(<ThemePicker />)
    let items = tags(html).filter((tag) => tag.attributes.get('role') === 'menuitemradio')
    assert.deepEqual(
      items.map((tag) => [tag.name, tag.attributes.get('type'), tag.attributes.get('aria-checked')]),
      [
        ['button', 'button', 'false'],
        ['button', 'button', 'true'],
        ['button', 'button', 'false'],
      ],
    )
    assert.deepEqual(
      slots(html, 'dropdown-menu-radio-item').map((item) => item.has('data-checked')),
      [false, true, false],
    )
    assert.ok(!html.includes('<svg'), 'the check is drawn by the item itself, without an icon')
    let group = attributes(html, 'slot:dropdown-menu-radio-group')
    assert.equal(group.get('role'), 'group')
    assert.equal(group.get('aria-label'), 'Theme')
  })

  it('renders actions and options as buttons that submit no form, with a check on the options that are on', async () => {
    let html = await renderToString(
      <menu.Context>
        <button mix={menu.trigger()}>Row</button>
        <div mix={menu.content()}>
          <button mix={menu.item()}>Edit</button>
          <button disabled mix={menu.item()}>
            Archive
          </button>
          <button mix={menu.item({ variant: 'destructive', inset: true })}>Delete</button>
          <button mix={menu.checkboxItem({ checked: true })}>Email</button>
          <button mix={menu.checkboxItem({ defaultChecked: false })}>Amount</button>
        </div>
      </menu.Context>,
    )
    let items = tags(html).filter((tag) => tag.attributes.get('role')?.startsWith('menuitem'))
    assert.deepEqual(
      items.map((tag) => [
        tag.name,
        tag.attributes.get('role'),
        tag.attributes.get('type'),
        tag.attributes.get('aria-checked') ?? '',
        tag.attributes.has('disabled'),
      ]),
      [
        ['button', 'menuitem', 'button', '', false],
        ['button', 'menuitem', 'button', '', true],
        ['button', 'menuitem', 'button', '', false],
        ['button', 'menuitemcheckbox', 'button', 'true', false],
        ['button', 'menuitemcheckbox', 'button', 'false', false],
      ],
    )
    assert.deepEqual(
      slots(html, 'dropdown-menu-item').map((item) => [item.get('data-variant'), item.has('data-inset')]),
      [
        ['default', false],
        ['default', false],
        ['destructive', true],
      ],
    )
    assert.deepEqual(
      slots(html, 'dropdown-menu-checkbox-item').map((item) => item.has('data-checked')),
      [true, false],
    )
  })

  it('takes the value of a group you control', async () => {
    let html = await renderToString(
      <menu.Context>
        <button mix={menu.trigger()}>Theme</button>
        <div mix={menu.content()}>
          <menu.RadioContext value="system">
            <div mix={menu.radioGroup()}>
              <button mix={menu.radioItem({ value: 'light' })}>Light</button>
              <button mix={menu.radioItem({ value: 'system' })}>System</button>
            </div>
          </menu.RadioContext>
        </div>
      </menu.Context>,
    )
    assert.deepEqual(
      slots(html, 'dropdown-menu-radio-item').map((item) => item.get('aria-checked')),
      ['false', 'true'],
    )
  })

  it('makes any element a trigger with the mixin, keeping its own id', async () => {
    let html = await renderToString(
      <menu.Context>
        <button type="button" id="theme" mix={menu.trigger()}>
          Theme
        </button>
        <div mix={menu.content()}>
          <menu.RadioContext>
            <div mix={menu.radioGroup()}>
              <button mix={menu.radioItem({ value: 'light' })}>Light</button>
            </div>
          </menu.RadioContext>
        </div>
      </menu.Context>,
    )
    let trigger = attributes(html, 'button')
    assert.equal(trigger.get('id'), 'theme')
    assert.equal(trigger.get('aria-haspopup'), 'menu')
    assert.ok(trigger.get('popovertarget'))
  })

  it('names a menu and a submenu by triggers with ids of their own, which point at their contents', async () => {
    let html = await renderToString(
      <menu.Context>
        <button id="theme" mix={menu.trigger()}>
          Theme
        </button>
        <div mix={menu.content()}>
          <menu.Context>
            <button id="theme-more" mix={menu.subTrigger()}>
              More
            </button>
            <div mix={menu.content()}>
              <button mix={menu.item()}>Contrast</button>
            </div>
          </menu.Context>
        </div>
      </menu.Context>,
    )
    let trigger = attributes(html, 'slot:dropdown-menu-trigger')
    let content = attributes(html, 'slot:dropdown-menu-content')
    let subTrigger = attributes(html, 'slot:dropdown-menu-sub-trigger')
    let subContent = attributes(html, 'slot:dropdown-menu-sub-content')
    assert.equal(content.get('aria-labelledby'), 'theme')
    assert.equal(trigger.get('popovertarget'), content.get('id'))
    assert.equal(subContent.get('aria-labelledby'), 'theme-more')
    assert.equal(subTrigger.get('aria-controls'), subContent.get('id'))
  })

  it('refuses parts outside a menu, and a choice outside a radio group', async () => {
    let errors = await reported(() => renderToString(<button mix={menu.radioItem({ value: 'light' })}>Light</button>))
    assert.match(errors, /menu\.radioItem\(\) must be inside a menu\.Context/)

    errors = await reported(() =>
      renderToString(
        <menu.Context>
          <button mix={menu.trigger()}>Theme</button>
          <div mix={menu.content()}>
            <button mix={menu.radioItem({ value: 'light' })}>Light</button>
          </div>
        </menu.Context>,
      ),
    )
    assert.match(errors, /menu\.radioItem\(\) must be inside a menu\.RadioContext/)
  })
})

// The server renders the element without a mixin that throws, and reports the error.
async function reported(render: () => Promise<string>) {
  let original = console.error
  let errors: string[] = []
  console.error = (error: unknown) => errors.push(String(error))
  try {
    await render()
  } finally {
    console.error = original
  }
  return errors.join('\n')
}

function Account() {
  return () => (
    <menu.Context>
      <button mix={menu.trigger()}>Account</button>
      <div mix={menu.content()}>
        <div aria-labelledby="account-label" mix={menu.group()}>
          <div id="account-label" mix={menu.label()}>
            My account
          </div>
          <button mix={menu.item()}>
            Profile
            <span mix={menu.shortcut()}>⇧⌘P</span>
          </button>
          <a href="/settings" mix={menu.item()}>
            Settings
          </a>
        </div>
        <hr mix={menu.separator()} />
        <menu.RadioContext defaultValue="bottom">
          <div mix={menu.radioGroup()}>
            <div mix={menu.label()}>Panel position</div>
            <button mix={menu.radioItem({ value: 'top' })}>Top</button>
            <button mix={menu.radioItem({ value: 'bottom' })}>Bottom</button>
          </div>
        </menu.RadioContext>
        <menu.Context>
          <button mix={menu.subTrigger()}>Invite</button>

          <div mix={menu.content()}>
            <button mix={menu.item()}>Email</button>
          </div>
        </menu.Context>
      </div>
    </menu.Context>
  )
}

describe('Dropdown Menu groups, links and submenus on the server', () => {
  it('names each group by the label it starts with, also with the ids its caller gives', async () => {
    let html = await renderToString(<Account />)
    let [group] = slots(html, 'dropdown-menu-group')
    let [radioGroup] = slots(html, 'dropdown-menu-radio-group')
    let labels = slots(html, 'dropdown-menu-label')

    assert.equal(group?.get('role'), 'group')
    assert.equal(group?.get('aria-labelledby'), 'account-label')
    assert.equal(labels[0]?.get('id'), 'account-label')
    assert.equal(radioGroup?.get('role'), 'group')
    assert.ok(labels[1]?.get('id'))
    assert.equal(radioGroup?.get('aria-labelledby'), labels[1]?.get('id'))
    assert.equal(slotTag(html, 'dropdown-menu-separator'), 'hr', 'an <hr> is a separator already')
    assert.equal(slotTag(html, 'dropdown-menu-shortcut'), 'span')
  })

  it('gives the labels of two menus on one page ids of their own', async () => {
    let html = await renderToString(
      <>
        <Account />
        <Account />
      </>,
    )
    let ids = slots(html, 'dropdown-menu-radio-group').map((group) => group.get('aria-labelledby'))
    let labels = slots(html, 'dropdown-menu-label').map((label) => label.get('id'))

    assert.equal(new Set(ids).size, 2)
    assert.deepEqual(
      ids.map((id) => labels.includes(id)),
      [true, true],
    )
  })

  it('renders a link item as a link that works without JavaScript', async () => {
    let html = await renderToString(<Account />)
    let link = tags(html).find((tag) => tag.name === 'a')?.attributes

    assert.equal(link?.get('data-slot'), 'dropdown-menu-item')
    assert.equal(link?.get('role'), 'menuitem')
    assert.ok(!link?.has('type'))
    assert.equal(link?.get('href'), '/settings')
  })

  it('renders a submenu whose trigger is an item of the outer menu', async () => {
    let html = await renderToString(<Account />)
    let trigger = attributes(html, 'slot:dropdown-menu-sub-trigger')
    let content = attributes(html, 'slot:dropdown-menu-sub-content')

    assert.equal(slotTag(html, 'dropdown-menu-sub-trigger'), 'button')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('role'), 'menuitem')
    assert.equal(trigger.get('aria-haspopup'), 'menu')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(trigger.get('aria-controls'), content.get('id'))
    assert.equal(content.get('role'), 'menu')
    assert.equal(content.get('aria-labelledby'), trigger.get('id'))
    assert.notEqual(content.get('id'), attributes(html, 'slot:dropdown-menu-content').get('id'))
  })

  it('disables the trigger of a disabled menu, which then opens nothing natively', async () => {
    let html = await renderToString(
      <menu.Context disabled>
        <button mix={menu.trigger()}>More</button>
        <div mix={menu.content()}>
          <button mix={menu.item()}>Archive</button>
        </div>
      </menu.Context>,
    )
    let trigger = attributes(html, 'slot:dropdown-menu-trigger')

    assert.ok(trigger.has('disabled'))
    assert.ok(!trigger.has('popovertarget'))
  })
})
