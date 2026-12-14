import type { Handle } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags } from '../../test/html.ts'

import { accordion } from './accordion.tsx'
import type { AccordionContextProps } from './accordion.tsx'

const questions = [
  { value: 'billing', question: 'How does billing work?', answer: 'Invoices go out on the first of the month.' },
  { value: 'refunds', question: 'Can I get a refund?', answer: 'Within 30 days.' },
  { value: 'export', question: 'Can I export invoices?', answer: 'As CSV.', disabled: true },
]

function Faq(handle: Handle<Omit<AccordionContextProps, 'children'>>) {
  return () => (
    <accordion.Context id="faq" {...handle.props}>
      <div mix={accordion.root()}>
        {questions.map((item) => [
          <h3 key={`${item.value}-heading`}>
            <button mix={accordion.trigger({ value: item.value, disabled: item.disabled })}>{item.question}</button>
          </h3>,
          <div key={`${item.value}-panel`} mix={accordion.panel({ value: item.value })}>
            {item.answer}
          </div>,
        ])}
      </div>
    </accordion.Context>
  )
}

describe('accordion on the server', () => {
  it("renders the caller's heading around each native button trigger", async () => {
    let html = await renderToString(<Faq />)
    let triggers = slots(html, 'accordion-trigger')
    let names = tags(html)

    assert.equal(attributes(html, 'slot:accordion').get('data-orientation'), 'vertical')
    assert.deepEqual(
      triggers.map((trigger) => [trigger.get('type'), trigger.get('aria-expanded')]),
      [
        ['button', 'false'],
        ['button', 'false'],
        ['button', 'false'],
      ],
    )
    let first = names.findIndex((tag) => tag.attributes.get('data-slot') === 'accordion-trigger')
    assert.equal(names[first - 1].name, 'h3')
  })

  it('renders the open items with their panels, labelled by their triggers, and keeps closed panels hidden', async () => {
    let html = await renderToString(<Faq defaultValue={['refunds']} />)
    let [billing, refunds] = slots(html, 'accordion-trigger')
    let panels = slots(html, 'accordion-content')
    let panel = panels[1]

    assert.deepEqual(
      panels.map((each) => each.has('hidden')),
      [true, false, true],
    )
    assert.ok(panel.has('data-open'))
    assert.ok(panels[0].has('data-closed'))
    assert.equal(billing.get('aria-expanded'), 'false')
    assert.equal(refunds.get('aria-expanded'), 'true')
    assert.ok(refunds.has('data-panel-open'))
    assert.equal(refunds.get('aria-controls'), panel.get('id'))
    assert.equal(panel.get('role'), 'region')
    assert.equal(panel.get('aria-labelledby'), refunds.get('id'))
    assert.ok(html.includes('Within 30 days.') && html.includes('Invoices go out'))
  })

  it('opens one item at a time unless it allows multiple', async () => {
    let single = await renderToString(<Faq value={['billing', 'refunds']} />)
    let multiple = await renderToString(<Faq value={['billing', 'refunds']} multiple />)

    let shown = (html: string) => slots(html, 'accordion-content').filter((panel) => !panel.has('hidden')).length

    assert.equal(shown(single), 1)
    assert.equal(attributes(single, 'slot:accordion-trigger').get('aria-expanded'), 'true')
    assert.equal(shown(multiple), 2)
  })

  it('marks its orientation on the root without changing the open items', async () => {
    let vertical = await renderToString(<Faq defaultValue={['refunds']} />)
    let horizontal = await renderToString(<Faq defaultValue={['refunds']} orientation="horizontal" />)
    let open = (html: string) => slots(html, 'accordion-trigger').map((trigger) => trigger.get('aria-expanded'))

    assert.equal(attributes(horizontal, 'slot:accordion').get('data-orientation'), 'horizontal')
    assert.deepEqual(open(horizontal), open(vertical))
  })

  it('disables an item, or every item, natively', async () => {
    let html = await renderToString(<Faq />)
    let all = await renderToString(<Faq disabled />)

    assert.deepEqual(
      slots(html, 'accordion-trigger').map((trigger) => trigger.has('disabled')),
      [false, false, true],
    )
    assert.ok(attributes(all, 'slot:accordion').has('data-disabled'))
    assert.ok(slots(all, 'accordion-trigger').every((trigger) => trigger.has('disabled')))
  })

  it('derives stable ids from the Context id and item values', async () => {
    let html = await renderToString(
      <accordion.Context id="faq" defaultValue={['late fees']}>
        <h3>
          <button mix={accordion.trigger({ value: 'late fees' })}>Are there late fees?</button>
        </h3>
        <div mix={accordion.panel({ value: 'late fees' })}>No.</div>
      </accordion.Context>,
    )
    let trigger = attributes(html, 'slot:accordion-trigger')
    let panel = attributes(html, 'slot:accordion-content')

    assert.equal(trigger.get('id'), 'faq-late%20fees-trigger')
    assert.equal(trigger.get('aria-controls'), panel.get('id'))
    assert.equal(panel.get('aria-labelledby'), trigger.get('id'))
  })

  it('hides a closed panel until found when the panel asks for it', async () => {
    let html = await renderToString(
      <accordion.Context>
        <div mix={accordion.panel({ value: 'a' })}>Kept</div>
        <div mix={accordion.panel({ value: 'b', hiddenUntilFound: true })}>Found</div>
      </accordion.Context>,
    )

    assert.deepEqual(
      slots(html, 'accordion-content').map((panel) => panel.get('hidden')),
      ['', 'until-found'],
    )
    assert.ok(html.includes('Found'))
  })

  it("keeps the caller's attributes and inert on each element", async () => {
    let html = await renderToString(
      <accordion.Context defaultValue={['a']}>
        <div class="faq" mix={accordion.root()}>
          <h3>
            <button class="trigger" data-test="trigger" mix={accordion.trigger({ value: 'a' })}>
              A
            </button>
          </h3>
          <div class="content" inert mix={accordion.panel({ value: 'a' })}>
            <a href="#plans">Plans</a>
          </div>
        </div>
      </accordion.Context>,
    )

    assert.ok(attributes(html, 'slot:accordion').get('class')?.split(' ').includes('faq'))
    assert.ok(attributes(html, 'slot:accordion-trigger').get('class')?.split(' ').includes('trigger'))
    assert.equal(attributes(html, 'slot:accordion-trigger').get('data-test'), 'trigger')
    assert.ok(attributes(html, 'slot:accordion-content').get('class')?.split(' ').includes('content'))
    assert.ok(attributes(html, 'slot:accordion-content').has('inert'))
  })

  it('gives native details only the look, which the browser opens with one name', async () => {
    let html = await renderToString(
      <div mix={accordion.root()}>
        <details name="faq" open>
          <summary mix={accordion.trigger()}>Billing</summary>
          <div mix={accordion.panel()}>Monthly.</div>
        </details>
        <details name="faq">
          <summary mix={accordion.trigger()}>Refunds</summary>
          <div mix={accordion.panel()}>Within 30 days.</div>
        </details>
      </div>,
    )
    let summaries = slots(html, 'accordion-trigger')
    let panels = slots(html, 'accordion-content')

    assert.equal(summaries.length, 2)
    assert.ok(summaries.every((summary) => !summary.has('aria-expanded') && !summary.has('type')))
    assert.ok(panels.every((panel) => !panel.has('hidden') && !panel.has('role')))
    assert.deepEqual(
      tags(html)
        .filter((tag) => tag.name === 'details')
        .map((tag) => [tag.attributes.get('name'), tag.attributes.has('open')]),
      [
        ['faq', true],
        ['faq', false],
      ],
    )
  })

  it('refuses a trigger or panel that names an item outside its Context', async () => {
    let errors = await reported(() => renderToString(<button mix={accordion.trigger({ value: 'a' })}>A</button>))
    assert.match(errors, /accordion\.trigger\(\{ value \}\) must be inside an accordion\.Context/)

    errors = await reported(() => renderToString(<div mix={accordion.panel({ value: 'a' })}>A</div>))
    assert.match(errors, /accordion\.panel\(\{ value \}\) must be inside an accordion\.Context/)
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
