import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slotTag, slots, tags } from '../../test/html.ts'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuLinkItem,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  dropdownMenuTrigger,
} from './dropdown-menu.tsx'

function ThemePicker() {
  return () => (
    <DropdownMenu>
      <DropdownMenuTrigger mix={buttonVariants({ variant: 'outline' })}>Theme</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuRadioGroup aria-label="Theme" defaultValue="dark">
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

describe('Dropdown Menu on the server', () => {
  it('lets the trigger open the menu natively until the browser runs it', async () => {
    let html = await renderToString(<ThemePicker />)
    let trigger = attributes(html, 'slot:dropdown-menu-trigger')
    let content = attributes(html, 'slot:dropdown-menu-content')

    assert.equal(slotTag(html, 'dropdown-menu-trigger'), 'button')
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
    let indicators = html.split('data-slot="dropdown-menu-radio-item-indicator"').slice(1)
    assert.deepEqual(
      indicators.map((rest) => rest.slice(0, rest.indexOf('</span>')).includes('<svg')),
      [false, true, false],
    )
    let group = attributes(html, 'slot:dropdown-menu-radio-group')
    assert.equal(group.get('role'), 'group')
    assert.equal(group.get('aria-label'), 'Theme')
  })

  it('renders actions and options as buttons that submit no form, with a check on the options that are on', async () => {
    let html = await renderToString(
      <DropdownMenu>
        <DropdownMenuTrigger>Row</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
          <DropdownMenuItem variant="destructive" inset>
            Delete
          </DropdownMenuItem>
          <DropdownMenuCheckboxItem checked>Email</DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem defaultChecked={false}>Amount</DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>,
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
    let indicators = html.split('data-slot="dropdown-menu-checkbox-item-indicator"').slice(1)
    assert.deepEqual(
      indicators.map((rest) => rest.slice(0, rest.indexOf('</span>')).includes('<svg')),
      [true, false],
    )
  })

  it('takes the value of a group you control', async () => {
    let html = await renderToString(
      <DropdownMenu>
        <DropdownMenuTrigger>Theme</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup value="system">
            <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    assert.deepEqual(
      slots(html, 'dropdown-menu-radio-item').map((item) => item.get('aria-checked')),
      ['false', 'true'],
    )
  })

  it('makes any element a trigger with the mixin, keeping its own id', async () => {
    let html = await renderToString(
      <DropdownMenu>
        <button type="button" id="theme" mix={dropdownMenuTrigger()}>
          Theme
        </button>
        <DropdownMenuContent>
          <DropdownMenuRadioGroup>
            <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    let trigger = attributes(html, 'button')
    assert.equal(trigger.get('id'), 'theme')
    assert.equal(trigger.get('aria-haspopup'), 'menu')
    assert.ok(trigger.get('popovertarget'))
  })

  it('points the trigger at a menu and a submenu with ids of their own, also through a portal', async () => {
    let html = await renderToString(
      <DropdownMenu>
        <DropdownMenuTrigger>Theme</DropdownMenuTrigger>
        <DropdownMenuPortal>
          <DropdownMenuContent id="theme-menu">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
              <DropdownMenuSubContent id="theme-more">
                <DropdownMenuItem>Contrast</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          </DropdownMenuContent>
        </DropdownMenuPortal>
      </DropdownMenu>,
    )
    let trigger = attributes(html, 'slot:dropdown-menu-trigger')
    let subTrigger = attributes(html, 'slot:dropdown-menu-sub-trigger')
    assert.equal(attributes(html, 'slot:dropdown-menu-content').get('id'), 'theme-menu')
    assert.equal(trigger.get('popovertarget'), 'theme-menu')
    assert.equal(trigger.get('aria-controls'), 'theme-menu')
    assert.equal(attributes(html, 'slot:dropdown-menu-sub-content').get('id'), 'theme-more')
    assert.equal(subTrigger.get('aria-controls'), 'theme-more')
  })

  it('refuses parts outside a menu, and a choice outside a radio group', async () => {
    await assert.rejects(
      () => renderToString(<DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>),
      /inside a DropdownMenu/,
    )
    await assert.rejects(
      () =>
        renderToString(
          <DropdownMenu>
            <DropdownMenuTrigger>Theme</DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
            </DropdownMenuContent>
          </DropdownMenu>,
        ),
      /inside a DropdownMenuRadioGroup/,
    )
  })
})

function Account() {
  return () => (
    <DropdownMenu>
      <DropdownMenuTrigger>Account</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuItem>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuLinkItem href="/settings">Settings</DropdownMenuLinkItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="bottom">
          <DropdownMenuLabel>Panel position</DropdownMenuLabel>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Invite</DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              <DropdownMenuItem>Email</DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

describe('Dropdown Menu groups, links and submenus on the server', () => {
  it('names each group by its label and separates groups with a separator', async () => {
    let html = await renderToString(<Account />)
    let [group] = slots(html, 'dropdown-menu-group')
    let [radioGroup] = slots(html, 'dropdown-menu-radio-group')
    let labels = slots(html, 'dropdown-menu-label')

    assert.equal(group?.get('role'), 'group')
    assert.equal(group?.get('aria-labelledby'), labels[0]?.get('id'))
    assert.equal(radioGroup?.get('aria-labelledby'), labels[1]?.get('id'))
    assert.notEqual(labels[0]?.get('id'), labels[1]?.get('id'))
    assert.equal(slots(html, 'dropdown-menu-separator')[0]?.get('role'), 'separator')
    assert.equal(slotTag(html, 'dropdown-menu-shortcut'), 'span')
  })

  it('renders a link item as a link that works without JavaScript', async () => {
    let html = await renderToString(<Account />)
    let [link] = slots(html, 'dropdown-menu-link-item')

    assert.equal(slotTag(html, 'dropdown-menu-link-item'), 'a')
    assert.equal(link?.get('role'), 'menuitem')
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
      <DropdownMenu disabled>
        <DropdownMenuTrigger>More</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Archive</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    )
    let trigger = attributes(html, 'slot:dropdown-menu-trigger')

    assert.ok(trigger.has('disabled'))
    assert.ok(!trigger.has('popovertarget'))
  })
})
