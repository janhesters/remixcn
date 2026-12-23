import { Fragment, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { AccordionChangeEvent, accordion, onAccordionChange } from './accordion.tsx'
import type { AccordionContextProps } from './accordion.tsx'
import { collapsible } from './collapsible.tsx'

// Without theme.css the panels move in 0s, as with reduced motion.
function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  document.body.append(container)
  t.after(() => container.remove())
  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => nextFrame())
}

const questions = [
  { value: 'billing', question: 'How does billing work?', answer: 'Invoices go out on the first.' },
  { value: 'refunds', question: 'Can I get a refund?', answer: 'Within 30 days.' },
  { value: 'export', question: 'Can I export invoices?', answer: 'As CSV.' },
]

interface FaqProps extends Omit<AccordionContextProps, 'children'> {
  items?: typeof questions
  disabledItem?: string
  hiddenUntilFound?: boolean
}

function Faq(handle: Handle<FaqProps>) {
  return () => {
    let { items = questions, disabledItem, hiddenUntilFound, ...props } = handle.props
    return (
      <accordion.Context {...props}>
        <div mix={accordion.root()}>
          {items.map((item) => (
            <Fragment key={item.value}>
              <h3>
                <button mix={accordion.trigger({ value: item.value, disabled: item.value === disabledItem })}>
                  {item.question}
                </button>
              </h3>
              <div mix={accordion.panel({ value: item.value, hiddenUntilFound })}>{item.answer}</div>
            </Fragment>
          ))}
        </div>
      </accordion.Context>
    )
  }
}

function within(props: Omit<AccordionContextProps, 'children'> = {}) {
  return (element: RemixNode) => (
    <accordion.Context id="plain" {...props}>
      {element}
    </accordion.Context>
  )
}

describe('accordion.trigger() on a plain button', () => {
  it("links the button to its item's panel and proposes opening the item on click", async (t) => {
    let seen: Array<{ value: string[]; item: string; open: boolean }> = []
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button
        mix={[
          accordion.trigger({ value: 'billing' }),
          onAccordionChange(({ value, item, open }) => void seen.push({ value, item, open })),
        ]}
      >
        Billing
      </button>,
      { within: within() },
    )

    assert.equal(mount.element.type, 'button')
    assert.equal(mount.element.id, 'plain-billing-trigger')
    assert.equal(mount.element.dataset.slot, 'accordion-trigger')
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    await mount.act(() => mount.element.click())

    assert.deepEqual(seen, [{ value: ['billing'], item: 'billing', open: true }])
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
    assert.equal(mount.element.getAttribute('aria-controls'), 'plain-billing-panel')
  })

  it("follows its own and the Context's disabled, and a new value", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={accordion.trigger({ value: 'billing', disabled: true })}>Billing</button>,
      { within: within({ defaultValue: ['refunds'] }) },
    )

    await mount.act(() => {})
    assert.equal(mount.element.getAttribute('aria-disabled'), 'true')
    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    await mount.update({ element: <button mix={accordion.trigger({ value: 'refunds' })}>Refunds</button> })
    assert.equal(mount.element.hasAttribute('aria-disabled'), false)
    assert.equal(mount.element.id, 'plain-refunds-trigger')
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')

    await mount.update({ within: within({ defaultValue: ['refunds'], disabled: true }) })
    assert.equal(mount.element.getAttribute('aria-disabled'), 'true')
    assert.equal(mount.element.disabled, false, 'the keyboard still reaches it')
  })

  it("leaves a caller's click handler that runs first to keep the state", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[on('click', (event) => event.preventDefault()), accordion.trigger({ value: 'billing' })]}>
        Billing
      </button>,
      { within: within() },
    )

    await mount.act(() => mount.element.click())

    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
  })

  it("hydrates the server's button in place", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={accordion.trigger({ value: 'billing' })}>Billing</button>,
      { within: within({ defaultValue: ['billing'] }), server: true },
    )
    let server = mount.element
    assert.equal(server.getAttribute('aria-expanded'), 'true')

    await mount.act(() => mount.element.click())

    assert.equal(mount.element, server)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
  })

  it('gives a native summary the look without taking its toggle', async (t) => {
    let mount = await mountMixins(t, <summary mix={accordion.trigger()}>Billing</summary>, {
      within: (element) => (
        <details>
          {element}
          <div mix={accordion.panel()}>Monthly.</div>
        </details>
      ),
    })
    let details = mount.element.parentElement as HTMLDetailsElement

    assert.equal(mount.element.dataset.slot, 'accordion-trigger')
    assert.equal(mount.element.hasAttribute('aria-expanded'), false)
    assert.equal(mount.element.hasAttribute('type'), false)

    await mount.act(() => mount.element.click())
    assert.equal(details.open, true)
  })
})

describe('accordion.panel() on a plain element', () => {
  it('is a region named by its trigger, hidden while closed, and drops its motion on unmount', async (t) => {
    let mount = await mountMixins(
      t,
      <section mix={accordion.panel({ value: 'billing', hiddenUntilFound: true })}>Text</section>,
      {
        within: within(),
      },
    )

    assert.equal(mount.element.id, 'plain-billing-panel')
    assert.equal(mount.element.dataset.slot, 'accordion-content')
    assert.equal(mount.element.getAttribute('role'), 'region')
    assert.equal(mount.element.getAttribute('aria-labelledby'), 'plain-billing-trigger')
    assert.equal(mount.element.getAttribute('hidden'), 'until-found')

    await mount.update({ within: within({ value: ['billing'] }) })
    await settle(mount.act)

    assert.equal(mount.element.hasAttribute('hidden'), false)
    assert.ok(mount.element.hasAttribute('data-open'))

    let node = mount.element
    await mount.unmount()

    assert.equal(node.isConnected, false)
    assert.equal(node.style.getPropertyValue('--collapsible-panel-height'), '')
  })

  it('proposes opening its item from the panel when the browser finds text in it', async (t) => {
    let seen: Array<{ item: string; target: string }> = []
    let mount = await mountMixins(
      t,
      <div
        mix={[
          accordion.panel({ value: 'shipping', hiddenUntilFound: true }),
          onAccordionChange((event) => void seen.push({ item: event.item, target: (event.target as HTMLElement).id })),
        ]}
      >
        Express delivery takes two days.
      </div>,
      { within: within() },
    )

    await mount.act(() => {
      mount.element.removeAttribute('hidden')
      mount.element.dispatchEvent(new Event('beforematch', { bubbles: true }))
    })
    await settle(mount.act)

    assert.deepEqual(seen, [{ item: 'shipping', target: 'plain-shipping-panel' }])
    assert.ok(mount.element.hasAttribute('data-open'))
  })
})

describe('accordion.root() on a plain element', () => {
  it("marks the Context's orientation and disabled state, and works outside a Context", async (t) => {
    let mount = await mountMixins(t, <div mix={accordion.root()} />, { within: within() })

    assert.equal(mount.element.dataset.slot, 'accordion')
    assert.equal(mount.element.dataset.orientation, 'vertical')
    assert.equal(mount.element.hasAttribute('data-disabled'), false)

    await mount.update({ within: within({ orientation: 'horizontal', disabled: true }) })

    assert.equal(mount.element.dataset.orientation, 'horizontal')
    assert.equal(mount.element.hasAttribute('data-disabled'), true)

    let plain = await mountMixins(t, <div mix={accordion.root()} />)
    assert.equal(plain.element.dataset.orientation, 'vertical')
  })
})

function trigger(container: HTMLElement, name: string) {
  let button = [...container.querySelectorAll<HTMLButtonElement>('[data-slot="accordion-trigger"]')].find((node) =>
    node.textContent?.includes(name),
  )
  if (!button) throw new Error(`No trigger named ${name}`)
  return button
}

function expanded(container: HTMLElement) {
  return [...container.querySelectorAll('[data-slot="accordion-trigger"]')]
    .filter((node) => node.getAttribute('aria-expanded') === 'true')
    .map((node) => node.textContent)
}

/** The text of the panels that show. Closed ones stay in the document, hidden. */
function panels(container: HTMLElement) {
  return [...container.querySelectorAll<HTMLElement>('[data-slot="accordion-content"]')]
    .filter((node) => !node.hidden)
    .map((node) => node.textContent)
}

describe('accordion in the browser', () => {
  it('opens one item at a time, and closes the open item from its trigger', async (t) => {
    let { container, act } = mount(t, <Faq />)

    await act(() => trigger(container, 'billing').click())
    assert.deepEqual(expanded(container), ['How does billing work?'])

    await act(() => trigger(container, 'refund').click())
    await settle(act)
    assert.deepEqual(expanded(container), ['Can I get a refund?'])
    assert.deepEqual(panels(container), ['Within 30 days.'])

    await act(() => trigger(container, 'refund').click())
    await settle(act)
    assert.deepEqual(expanded(container), [])
    assert.deepEqual(panels(container), [])
  })

  it('opens several items when it allows multiple', async (t) => {
    let { container, act } = mount(t, <Faq multiple defaultValue={['export']} />)

    await act(() => trigger(container, 'billing').click())
    await act(() => trigger(container, 'refund').click())

    assert.deepEqual(expanded(container), ['How does billing work?', 'Can I get a refund?', 'Can I export invoices?'])
  })

  it('announces each change from its trigger, with the next value, and keeps the value when cancelled', async (t) => {
    let seen: Array<{ value: string[]; item: string; open: boolean; on: string | undefined }> = []
    let cancel = false
    let { container, act } = mount(
      t,
      <div
        mix={onAccordionChange((event) => {
          assert.ok(event instanceof AccordionChangeEvent)
          seen.push({
            value: event.value,
            item: event.item,
            open: event.open,
            on: (event.target as HTMLElement).dataset.slot,
          })
          if (cancel) event.preventDefault()
        })}
      >
        <Faq multiple defaultValue={['billing']} />
      </div>,
    )

    await act(() => trigger(container, 'refund').click())
    cancel = true
    await act(() => trigger(container, 'billing').click())

    assert.deepEqual(seen, [
      { value: ['billing', 'refunds'], item: 'refunds', open: true, on: 'accordion-trigger' },
      { value: ['refunds'], item: 'billing', open: false, on: 'accordion-trigger' },
    ])
    assert.deepEqual(expanded(container), ['How does billing work?', 'Can I get a refund?'])
  })

  it('changes a controlled accordion only when its owner renders the new value', async (t) => {
    function Controlled(handle: Handle) {
      let value: string[] = ['billing']
      let accept = false
      return () => (
        <div
          mix={onAccordionChange((event) => {
            if (!accept) return
            value = event.value
            void handle.update()
          })}
        >
          <button
            type="button"
            data-action="accept"
            mix={on('click', () => {
              accept = true
            })}
          >
            Accept
          </button>
          <Faq value={value} />
        </div>
      )
    }
    let { container, $, act } = mount(t, <Controlled />)

    await act(() => trigger(container, 'refund').click())
    assert.deepEqual(expanded(container), ['How does billing work?'])

    await act(() => ($('[data-action="accept"]') as HTMLButtonElement).click())
    await act(() => trigger(container, 'refund').click())
    await settle(act)
    assert.deepEqual(expanded(container), ['Can I get a refund?'])
  })

  it('keeps a disabled item closed, and a disabled accordion as it is', async (t) => {
    let { container, act } = mount(t, <Faq disabledItem="export" />)

    await act(() => {})
    assert.equal(trigger(container, 'export').getAttribute('aria-disabled'), 'true')
    await act(() => trigger(container, 'export').click())
    assert.deepEqual(expanded(container), [])

    let all = mount(t, <Faq disabled defaultValue={['billing']} />)
    await all.act(() => {})
    assert.ok(
      [...all.container.querySelectorAll<HTMLButtonElement>('[data-slot="accordion-trigger"]')].every(
        (button) => button.getAttribute('aria-disabled') === 'true',
      ),
    )
    assert.deepEqual(expanded(all.container), ['How does billing work?'])
  })

  it('keeps open state, ids and focus with each item when items are reordered, removed and added', async (t) => {
    function Changing(handle: Handle) {
      let items = questions
      let change = (next: typeof questions) =>
        on<HTMLButtonElement, 'click'>('click', () => {
          items = next
          void handle.update()
        })
      return () => (
        <div>
          <Faq multiple defaultValue={['refunds']} items={items} />
          <button type="button" data-action="reverse" mix={change([...questions].reverse())}>
            Reverse
          </button>
          <button type="button" data-action="remove" mix={change(questions.filter((item) => item.value !== 'billing'))}>
            Remove
          </button>
          <button
            type="button"
            data-action="add"
            mix={change([...questions, { value: 'tax', question: 'Do you add tax?', answer: 'Where required.' }])}
          >
            Add
          </button>
        </div>
      )
    }
    let { container, $, act } = mount(t, <Changing />)
    let refunds = trigger(container, 'refund')
    let ids = { trigger: refunds.id, panel: refunds.getAttribute('aria-controls') }
    refunds.focus()

    // A script click keeps focus where it is.
    await act(() => ($('[data-action="reverse"]') as HTMLButtonElement).click())
    assert.deepEqual(expanded(container), ['Can I get a refund?'])
    assert.equal(trigger(container, 'refund'), refunds)
    assert.equal(document.activeElement, refunds)
    assert.deepEqual(
      [...container.querySelectorAll('[data-slot="accordion-trigger"]')].map((node) => node.textContent),
      ['Can I export invoices?', 'Can I get a refund?', 'How does billing work?'],
    )

    await act(() => ($('[data-action="remove"]') as HTMLButtonElement).click())
    await act(() => ($('[data-action="add"]') as HTMLButtonElement).click())
    await act(() => trigger(container, 'tax').click())

    assert.deepEqual(expanded(container), ['Can I get a refund?', 'Do you add tax?'])
    assert.deepEqual({ trigger: refunds.id, panel: refunds.getAttribute('aria-controls') }, ids)
    let allIds = [...container.querySelectorAll('[id]')].map((node) => node.id)
    assert.equal(new Set(allIds).size, allIds.length)
    for (let button of container.querySelectorAll('[data-slot="accordion-trigger"][aria-controls]')) {
      let panel = document.getElementById(button.getAttribute('aria-controls') ?? '')
      assert.equal(panel?.getAttribute('aria-labelledby'), button.id)
    }
  })

  it('leaves a collapsible nested in a panel to itself', async (t) => {
    let { container, act } = mount(
      t,
      <accordion.Context defaultValue={['billing']}>
        <h3>
          <button mix={accordion.trigger({ value: 'billing' })}>How does billing work?</button>
        </h3>
        <div mix={accordion.panel({ value: 'billing' })}>
          <collapsible.Context>
            <button mix={collapsible.trigger()}>Show fees</button>
            <div mix={collapsible.panel()}>No fees.</div>
          </collapsible.Context>
        </div>
      </accordion.Context>,
    )
    let inner = container.querySelector('[data-slot="collapsible-trigger"]') as HTMLButtonElement

    await act(() => inner.click())

    assert.equal(inner.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(expanded(container), ['How does billing work?'])
  })

  it('keeps separate state per accordion', async (t) => {
    let { container, act } = mount(
      t,
      <div>
        <div data-instance="one">
          <Faq />
        </div>
        <div data-instance="two">
          <Faq />
        </div>
      </div>,
    )
    let one = container.querySelector('[data-instance="one"]') as HTMLElement
    let two = container.querySelector('[data-instance="two"]') as HTMLElement

    await act(() => trigger(one, 'billing').click())
    await act(() => trigger(two, 'export').click())

    assert.deepEqual(expanded(one), ['How does billing work?'])
    assert.deepEqual(expanded(two), ['Can I export invoices?'])
    assert.notEqual(trigger(one, 'billing').id, trigger(two, 'billing').id)
  })

  it('opens the item whose hidden panel find in page matches, and closes the open one', async (t) => {
    let { container, act } = mount(t, <Faq hiddenUntilFound defaultValue={['billing']} />)
    let panel = [...container.querySelectorAll<HTMLElement>('[data-slot="accordion-content"]')].find((node) =>
      node.textContent?.includes('CSV'),
    ) as HTMLElement

    assert.equal(panel.getAttribute('hidden'), 'until-found')
    await act(() => {
      panel.removeAttribute('hidden')
      panel.dispatchEvent(new Event('beforematch', { bubbles: true }))
    })
    await settle(act)

    assert.deepEqual(expanded(container), ['Can I export invoices?'])
    assert.equal(panel.hasAttribute('hidden'), false)
  })

  it("hides a disabled item's panel again when find in page matches it", async (t) => {
    let seen: string[] = []
    let { container, act } = mount(
      t,
      <div mix={onAccordionChange((event) => void seen.push(event.item))}>
        <Faq hiddenUntilFound disabledItem="export" />
      </div>,
    )
    let panel = [...container.querySelectorAll<HTMLElement>('[data-slot="accordion-content"]')].find((node) =>
      node.textContent?.includes('CSV'),
    ) as HTMLElement

    await act(() => {
      panel.removeAttribute('hidden')
      panel.dispatchEvent(new Event('beforematch', { bubbles: true }))
    })
    await settle(act)

    assert.deepEqual(seen, [])
    assert.deepEqual(expanded(container), [])
    assert.equal(panel.getAttribute('hidden'), 'until-found')
  })

  it("runs the caller's refs and events on the root, trigger and panel", async (t) => {
    let slots: string[] = []
    let clicks = 0
    let record = ref((node: HTMLElement) => void slots.push(node.dataset.slot ?? ''))
    let { container, act } = mount(
      t,
      <accordion.Context>
        <div mix={[accordion.root(), record]}>
          <h3>
            <button mix={[record, on('click', () => void clicks++), accordion.trigger({ value: 'billing' })]}>
              How does billing work?
            </button>
          </h3>
          <div mix={[accordion.panel({ value: 'billing' }), record]}>Monthly.</div>
        </div>
      </accordion.Context>,
    )

    await act(() => trigger(container, 'billing').click())

    assert.equal(clicks, 1)
    assert.deepEqual(slots.sort(), ['accordion', 'accordion-content', 'accordion-trigger'])
  })
})
