import * as assert from 'remix/assert'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { disclosurePanel, disclosureTrigger } from '#remixcn/lib/disclosure.ts'
import type { Disclosure, DisclosurePanelOptions } from '#remixcn/lib/disclosure.ts'
import { tags } from '../../test/html.ts'

function disclosure(open: boolean, disabled = false): Disclosure {
  return {
    open,
    disabled,
    triggerId: 'shipping-trigger',
    panelId: 'shipping-panel',
    setOpen() {
      throw new Error('Nothing proposes a change on the server')
    },
  }
}

function page(state: Disclosure, options?: DisclosurePanelOptions) {
  return renderToString(
    <section>
      <button mix={disclosureTrigger(state)}>Shipping</button>
      <div class="details" mix={disclosurePanel(state, options)}>
        Express delivery takes two days.
      </div>
    </section>,
  )
}

describe('disclosure mixins on the server', () => {
  it('renders a closed panel hidden, and a trigger that controls nothing yet', async () => {
    let html = await page(disclosure(false))
    let { trigger, panel } = parts(html)

    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('id'), 'shipping-trigger')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(trigger.has('aria-controls'), false)
    assert.equal(trigger.has('data-panel-open'), false)
    assert.equal(panel.get('id'), 'shipping-panel')
    assert.equal(panel.get('hidden'), '')
    assert.equal(panel.has('data-closed'), true)
    assert.equal(panel.has('data-open'), false)
    assert.match(html, />Shipping<\/button>/)
  })

  it('renders an open panel that its trigger controls', async () => {
    let { trigger, panel } = parts(await page(disclosure(true)))

    assert.equal(trigger.get('aria-expanded'), 'true')
    assert.equal(trigger.get('aria-controls'), 'shipping-panel')
    assert.equal(trigger.get('data-panel-open'), '')
    assert.equal(panel.has('hidden'), false)
    assert.equal(panel.has('data-open'), true)
    assert.equal(panel.has('data-closed'), false)
    assert.equal(panel.has('inert'), false)
  })

  it('hides a closed panel until found, so find in page can open it', async () => {
    assert.equal(parts(await page(disclosure(false), { hiddenUntilFound: true })).panel.get('hidden'), 'until-found')
    assert.equal(parts(await page(disclosure(true), { hiddenUntilFound: true })).panel.has('hidden'), false)
  })

  it('disables the trigger natively', async () => {
    assert.equal(parts(await page(disclosure(false, true))).trigger.has('disabled'), true)
    assert.equal(parts(await page(disclosure(false))).trigger.has('disabled'), false)
  })

  it("keeps the caller's own attributes, and the caller's disabled and inert", async () => {
    let html = await renderToString(
      <div>
        <button class="toggle" disabled data-kind="filters" mix={disclosureTrigger(disclosure(true))}>
          Filters
        </button>
        <div class="fields" inert mix={disclosurePanel(disclosure(true))}>
          Due this week
        </div>
      </div>,
    )
    let { trigger, panel } = parts(html)

    assert.ok(trigger.get('class')?.split(' ').includes('toggle'))
    assert.equal(trigger.get('data-kind'), 'filters')
    assert.equal(trigger.has('disabled'), true)
    assert.ok(panel.get('class')?.split(' ').includes('fields'))
    assert.equal(panel.has('inert'), true)
  })
})

function parts(html: string) {
  let elements = tags(html)
  let trigger = elements.find((element) => element.name === 'button')
  let panel = elements.find((element) => element.attributes.get('id') === 'shipping-panel')
  assert.ok(trigger, 'the trigger renders')
  assert.ok(panel, 'the panel renders')
  return { trigger: trigger.attributes, panel: panel.attributes }
}
