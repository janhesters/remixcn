import type { Handle } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots } from '../../test/html.ts'

import { tabs } from './tabs-mixins.tsx'
import type { TabsContextProps } from './tabs-mixins.tsx'

function Settings(handle: Handle<Omit<TabsContextProps, 'children'> & { disabledTab?: string }>) {
  return () => {
    let { disabledTab, ...props } = handle.props
    return (
      <tabs.Context {...props}>
        <div mix={tabs.root()}>
          <div aria-label="Settings" mix={tabs.list()}>
            <button disabled={disabledTab === 'account'} mix={tabs.tab({ value: 'account' })}>
              Account
            </button>
            <button disabled={disabledTab === 'password'} mix={tabs.tab({ value: 'password' })}>
              Password
            </button>
            <button mix={tabs.tab({ value: 'alerts' })}>Alerts</button>
          </div>
          <section mix={tabs.panel({ value: 'account' })}>Profile details</section>
          <section mix={tabs.panel({ value: 'password' })}>Change your password</section>
          <section mix={tabs.panel({ value: 'alerts' })}>Choose your alerts</section>
        </div>
      </tabs.Context>
    )
  }
}

function selected(html: string) {
  return slots(html, 'tabs-trigger')
    .filter((tab) => tab.get('aria-selected') === 'true')
    .map((tab) => tab.get('id')?.split('-tab-')[1])
}

function shownPanels(html: string) {
  return slots(html, 'tabs-content')
    .filter((panel) => !panel.has('hidden'))
    .map((panel) => panel.get('id')?.split('-panel-')[1])
}

describe('Tabs on the server', () => {
  it('renders a tablist of native buttons, and every panel with the unselected ones hidden', async () => {
    let html = await renderToString(<Settings id="settings" defaultValue="password" />)
    let list = attributes(html, 'slot:tabs-list')
    let tabList = slots(html, 'tabs-trigger')
    let panels = slots(html, 'tabs-content')

    assert.equal(attributes(html, 'slot:tabs').get('data-orientation'), 'horizontal')
    assert.equal(list.get('role'), 'tablist')
    assert.equal(list.get('aria-orientation'), 'horizontal')
    assert.equal(list.get('aria-label'), 'Settings')
    assert.deepEqual(
      tabList.map((tab) => [tab.get('role'), tab.get('type'), tab.get('aria-selected')]),
      [
        ['tab', 'button', 'false'],
        ['tab', 'button', 'true'],
        ['tab', 'button', 'false'],
      ],
    )
    assert.ok(tabList[1].has('data-active'))
    assert.deepEqual(
      panels.map((panel) => [panel.get('role'), panel.has('hidden'), panel.get('tabindex')]),
      [
        ['tabpanel', true, undefined],
        ['tabpanel', false, '0'],
        ['tabpanel', true, undefined],
      ],
    )
    assert.ok(panels[0].has('data-hidden'))
    assert.ok(html.includes('Profile details'), 'a hidden panel is in the HTML too')
  })

  it('labels each panel by its tab, with ids from the Context id', async () => {
    let html = await renderToString(<Settings id="settings" defaultValue="password" />)
    let tabList = slots(html, 'tabs-trigger')
    let panels = slots(html, 'tabs-content')

    assert.deepEqual(
      tabList.map((tab) => tab.get('id')),
      ['settings-tab-account', 'settings-tab-password', 'settings-tab-alerts'],
    )
    assert.deepEqual(
      panels.map((panel) => panel.get('aria-labelledby')),
      tabList.map((tab) => tab.get('id')),
    )
    // A tab names its panel once the browser knows the panel is there.
    assert.ok(tabList.every((tab) => !tab.has('aria-controls')))
  })

  it('selects the first enabled tab without a value', async () => {
    assert.deepEqual(selected(await renderToString(<Settings />)), ['account'])
    let html = await renderToString(<Settings disabledTab="account" />)
    assert.deepEqual(selected(html), ['password'])
    assert.deepEqual(shownPanels(html), ['password'])
  })

  it('lets the value prop win over defaultValue, and shows no panel for null', async () => {
    assert.deepEqual(selected(await renderToString(<Settings value="alerts" defaultValue="account" />)), ['alerts'])
    let none = await renderToString(<Settings value={null} />)
    assert.deepEqual(selected(none), [])
    assert.deepEqual(shownPanels(none), [])
  })

  it('renders a vertical tab list with its orientation', async () => {
    let html = await renderToString(<Settings orientation="vertical" />)

    assert.equal(attributes(html, 'slot:tabs').get('data-orientation'), 'vertical')
    assert.equal(attributes(html, 'slot:tabs-list').get('aria-orientation'), 'vertical')
    assert.ok(slots(html, 'tabs-trigger').every((tab) => tab.get('data-orientation') === 'vertical'))
    assert.ok(slots(html, 'tabs-content').every((panel) => panel.get('data-orientation') === 'vertical'))
  })

  it('disables a button tab natively, and marks the list with its variant', async () => {
    let html = await renderToString(
      <tabs.Context defaultValue="a">
        <div mix={tabs.list({ variant: 'line' })}>
          <button mix={tabs.tab({ value: 'a' })}>A</button>
          <button disabled mix={tabs.tab({ value: 'b' })}>
            B
          </button>
        </div>
      </tabs.Context>,
    )
    let [, b] = slots(html, 'tabs-trigger')

    assert.equal(attributes(html, 'slot:tabs-list').get('data-variant'), 'line')
    assert.ok(b.has('disabled'))
    assert.ok(b.has('data-disabled'))
  })

  it('makes any element a tab, in the tab order before the script runs', async () => {
    let html = await renderToString(
      <tabs.Context defaultValue="b">
        <ul mix={tabs.list()}>
          <li mix={tabs.tab({ value: 'a' })}>A</li>
          <li aria-disabled="true" mix={tabs.tab({ value: 'b' })}>
            B
          </li>
          <a href="?tab=c" mix={tabs.tab({ value: 'c' })}>
            C
          </a>
        </ul>
      </tabs.Context>,
    )
    let [a, b, c] = slots(html, 'tabs-trigger')

    assert.deepEqual(
      [a, b, c].map((tab) => [tab.get('role'), tab.get('tabindex'), tab.has('type')]),
      [
        ['tab', '0', false],
        ['tab', '0', false],
        ['tab', '0', false],
      ],
    )
    assert.ok(b.has('data-disabled'))
    assert.equal(c.get('href'), '?tab=c')
  })

  it('gives every Context its own ids', async () => {
    let html = await renderToString(
      <div>
        <Settings />
        <Settings />
      </div>,
    )
    let ids = [...slots(html, 'tabs-trigger'), ...slots(html, 'tabs-content')].map((part) => part.get('id'))

    assert.equal(new Set(ids).size, ids.length)
  })

  it("keeps the caller's attributes, slot names and a panel's own tabindex", async () => {
    let html = await renderToString(
      <tabs.Context defaultValue="a">
        <div class="tabs" data-slot="settings" mix={tabs.root()}>
          <div class="list" mix={tabs.list()}>
            <button class="tab" data-test="tab" aria-controls="elsewhere" mix={tabs.tab({ value: 'a' })}>
              A
            </button>
          </div>
          <div class="panel" tabindex={-1} mix={tabs.panel({ value: 'a' })}>
            Text
          </div>
        </div>
      </tabs.Context>,
    )
    let tab = attributes(html, 'slot:tabs-trigger')
    let panel = attributes(html, 'slot:tabs-content')

    assert.equal(attributes(html, 'slot:settings').get('class')?.split(' ').includes('tabs'), true)
    assert.ok(attributes(html, 'slot:tabs-list').get('class')?.split(' ').includes('list'))
    assert.ok(tab.get('class')?.split(' ').includes('tab'))
    assert.equal(tab.get('data-test'), 'tab')
    assert.equal(tab.get('aria-controls'), 'elsewhere')
    assert.ok(panel.get('class')?.split(' ').includes('panel'))
    assert.equal(panel.get('tabindex'), '-1')
  })
})
