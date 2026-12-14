import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots } from '../../test/html.ts'

import { collapsible } from './collapsible.tsx'

describe('collapsible', () => {
  it('renders a closed panel hidden in the document, with a native trigger', async () => {
    let html = await renderToString(
      <collapsible.Context id="filters">
        <button mix={collapsible.trigger()}>Filters</button>
        <div mix={collapsible.panel()}>Due this week</div>
      </collapsible.Context>,
    )
    let trigger = attributes(html, 'slot:collapsible-trigger')
    let panel = attributes(html, 'slot:collapsible-content')

    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('id'), 'filters-trigger')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.ok(!trigger.has('aria-controls'))
    assert.ok(!trigger.has('data-panel-open'))
    assert.equal(panel.get('id'), 'filters-panel')
    assert.equal(panel.get('hidden'), '')
    assert.ok(panel.has('data-closed'))
    assert.ok(html.includes('Due this week'))
  })

  it('renders an open panel that its trigger controls', async () => {
    let html = await renderToString(
      <collapsible.Context id="filters" defaultOpen>
        <button mix={collapsible.trigger()}>Filters</button>
        <div mix={collapsible.panel()}>Due this week</div>
      </collapsible.Context>,
    )
    let trigger = attributes(html, 'slot:collapsible-trigger')
    let panel = attributes(html, 'slot:collapsible-content')

    assert.equal(trigger.get('aria-expanded'), 'true')
    assert.equal(trigger.get('aria-controls'), 'filters-panel')
    assert.ok(trigger.has('data-panel-open'))
    assert.ok(panel.has('data-open'))
    assert.ok(!panel.has('hidden'))
  })

  it('lets the open prop win over defaultOpen', async () => {
    let html = await renderToString(
      <collapsible.Context open={false} defaultOpen>
        <button mix={collapsible.trigger()}>Filters</button>
        <div mix={collapsible.panel()}>Due this week</div>
      </collapsible.Context>,
    )

    assert.equal(attributes(html, 'slot:collapsible-trigger').get('aria-expanded'), 'false')
    assert.equal(attributes(html, 'slot:collapsible-content').get('hidden'), '')
  })

  it('hides a closed panel until found with hiddenUntilFound', async () => {
    let html = await renderToString(
      <collapsible.Context id="found">
        <button mix={collapsible.trigger()}>Found</button>
        <div mix={collapsible.panel({ hiddenUntilFound: true })}>Found text</div>
      </collapsible.Context>,
    )

    assert.equal(attributes(html, 'slot:collapsible-content').get('hidden'), 'until-found')
    assert.ok(html.includes('Found text'))
  })

  it('disables the trigger natively', async () => {
    let html = await renderToString(
      <collapsible.Context disabled>
        <button mix={collapsible.trigger()}>Filters</button>
      </collapsible.Context>,
    )

    assert.ok(attributes(html, 'slot:collapsible-trigger').has('disabled'))
  })

  it('gives every Context its own ids when it has none', async () => {
    let html = await renderToString(
      <div>
        <collapsible.Context defaultOpen>
          <button mix={collapsible.trigger()}>One</button>
          <div mix={collapsible.panel()}>First</div>
        </collapsible.Context>
        <collapsible.Context defaultOpen>
          <button mix={collapsible.trigger()}>Two</button>
          <div mix={collapsible.panel()}>Second</div>
        </collapsible.Context>
      </div>,
    )
    let triggers = slots(html, 'collapsible-trigger')
    let panels = slots(html, 'collapsible-content')

    assert.notEqual(panels[0].get('id'), panels[1].get('id'))
    assert.equal(triggers[0].get('aria-controls'), panels[0].get('id'))
    assert.equal(triggers[1].get('aria-controls'), panels[1].get('id'))
  })

  it("keeps the caller's attributes, class, inert and slot on each element", async () => {
    let html = await renderToString(
      <collapsible.Context defaultOpen>
        <button class="toggle" aria-label="More radius fields" form="radius" mix={collapsible.trigger()}>
          +
        </button>
        <section data-slot="radius-fields" class="fields" inert mix={collapsible.panel()}>
          Fields
        </section>
      </collapsible.Context>,
    )
    let trigger = attributes(html, 'slot:collapsible-trigger')
    let panel = attributes(html, 'slot:radius-fields')

    assert.ok(trigger.get('class')?.split(' ').includes('toggle'))
    assert.equal(trigger.get('aria-label'), 'More radius fields')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('form'), 'radius')
    assert.ok(panel.get('class')?.split(' ').includes('fields'))
    assert.ok(panel.has('inert'))
    assert.equal(panel.get('id'), trigger.get('aria-controls'))
  })

  it('refuses a role outside its Context', async () => {
    let errors = await reported(() => renderToString(<button mix={collapsible.trigger()}>Filters</button>))
    assert.match(errors, /collapsible\.trigger\(\) must be inside a collapsible\.Context/)

    errors = await reported(() => renderToString(<div mix={collapsible.panel()}>Due this week</div>))
    assert.match(errors, /collapsible\.panel\(\) must be inside a collapsible\.Context/)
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
