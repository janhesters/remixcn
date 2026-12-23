import { css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import { CollapsibleChangeEvent, collapsible, onCollapsibleChange } from './collapsible.tsx'
import type { CollapsibleContextProps } from './collapsible.tsx'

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
  // The panel hides after its transition, then renders once more.
  for (let i = 0; i < 3; i++) {
    await act(() => nextFrame())
  }
}

function Filters(handle: Handle<Omit<CollapsibleContextProps, 'children'> & { hiddenUntilFound?: boolean }>) {
  return () => {
    let { hiddenUntilFound, ...props } = handle.props
    return (
      <collapsible.Context id="filters" {...props}>
        <button mix={collapsible.trigger()}>Filters</button>
        <div mix={collapsible.panel({ hiddenUntilFound })}>
          <label>
            Due within <input name="days" defaultValue="14" />
          </label>
        </div>
      </collapsible.Context>
    )
  }
}

function within(props: Omit<CollapsibleContextProps, 'children'> = {}) {
  return (element: RemixNode) => (
    <collapsible.Context id="plain" {...props}>
      {element}
    </collapsible.Context>
  )
}

describe('collapsible.trigger() on a plain button', () => {
  it('links the button to the panel id and proposes the other state on click', async (t) => {
    let seen: boolean[] = []
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[collapsible.trigger(), onCollapsibleChange((event) => void seen.push(event.open))]}>
        Filters
      </button>,
      { within: within() },
    )

    assert.equal(mount.element.type, 'button')
    assert.equal(mount.element.id, 'plain-trigger')
    assert.equal(mount.element.dataset.slot, 'collapsible-trigger')
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    await mount.act(() => mount.element.click())

    assert.deepEqual(seen, [true])
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
    assert.equal(mount.element.getAttribute('aria-controls'), 'plain-panel')
    assert.ok(mount.element.hasAttribute('data-panel-open'))
  })

  it("keeps the caller's slot and follows the Context's disabled and open props", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button data-slot="settings-toggle" mix={collapsible.trigger()}>
        Settings
      </button>,
      { within: within({ disabled: true }) },
    )

    assert.equal(mount.element.dataset.slot, 'settings-toggle')
    assert.equal(mount.element.disabled, true)

    await mount.update({ within: within({ open: true }) })

    assert.equal(mount.element.disabled, false)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
  })

  it("leaves a caller's click handler that runs first to keep the state", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[on('click', (event) => event.preventDefault()), collapsible.trigger()]}>Filters</button>,
      { within: within() },
    )

    await mount.act(() => mount.element.click())

    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
  })

  it("hydrates the server's button in place", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={collapsible.trigger()}>Filters</button>, {
      within: within({ defaultOpen: true }),
      server: true,
    })
    let server = mount.element

    await mount.act(() => mount.element.click())

    assert.equal(mount.element, server)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
  })
})

describe('collapsible.panel() on a plain element', () => {
  it('hides the closed panel, hidden until found when asked, and drops it all on unmount', async (t) => {
    let mount = await mountMixins(t, <section mix={collapsible.panel({ hiddenUntilFound: true })}>Text</section>, {
      within: within(),
    })

    assert.equal(mount.element.id, 'plain-panel')
    assert.equal(mount.element.dataset.slot, 'collapsible-content')
    assert.equal(mount.element.getAttribute('hidden'), 'until-found')

    await mount.update({ within: within({ open: true }) })
    await settle(mount.act)

    assert.equal(mount.element.hasAttribute('hidden'), false)
    assert.ok(mount.element.hasAttribute('data-open'))

    let node = mount.element
    await mount.unmount()

    assert.equal(node.isConnected, false)
    assert.equal(node.style.getPropertyValue('--collapsible-panel-height'), '')
  })

  it('opens to its full height and closes at once, whatever the motion tokens say', async (t) => {
    let timed = (open: boolean) => (element: RemixNode) => (
      <div style={{ '--duration-normal': '5s' }}>{within({ open })(element)}</div>
    )
    let mount = await mountMixins(t, <div mix={collapsible.panel()}>Express delivery takes two days.</div>, {
      within: timed(false),
    })

    await mount.update({ within: timed(true) })
    assert.equal(mount.element.getAnimations().length, 0)
    assert.ok(mount.element.scrollHeight > 0)
    assert.equal(mount.element.offsetHeight, mount.element.scrollHeight)

    await mount.update({ within: timed(false) })
    await settle(mount.act)
    assert.equal(mount.element.hidden, true)
  })

  it("grows through its measured height with a caller's own transition", async (t) => {
    let grow = css({ transition: 'height 5s linear' })
    let mount = await mountMixins(t, <div mix={[collapsible.panel(), grow]}>Express delivery takes two days.</div>, {
      within: within({ open: false }),
    })

    await mount.update({ within: within({ open: true }) })
    let [transition] = mount.element.getAnimations() as CSSTransition[]
    assert.equal(transition?.transitionProperty, 'height')
    assert.ok(mount.element.offsetHeight < mount.element.scrollHeight)

    transition.finish()
    await settle(mount.act)
    assert.equal(mount.element.offsetHeight, mount.element.scrollHeight)
    assert.equal(mount.element.hasAttribute('data-animating'), false)
  })

  it('proposes open from the panel when the browser finds text in it', async (t) => {
    let targets: string[] = []
    let mount = await mountMixins(
      t,
      <div
        mix={[
          collapsible.panel({ hiddenUntilFound: true }),
          onCollapsibleChange((event) => void targets.push((event.target as HTMLElement).id)),
        ]}
      >
        Express delivery takes two days.
      </div>,
      { within: within() },
    )

    // The browser removes hidden itself, then fires beforematch.
    await mount.act(() => {
      mount.element.removeAttribute('hidden')
      mount.element.dispatchEvent(new Event('beforematch', { bubbles: true }))
    })
    await settle(mount.act)

    assert.deepEqual(targets, ['plain-panel'])
    assert.ok(mount.element.hasAttribute('data-open'))
    assert.equal(mount.element.hasAttribute('hidden'), false)
  })
})

describe('collapsible in the browser', () => {
  it('opens and closes its panel from the trigger, keeping what was typed', async (t) => {
    let { $, act } = mount(t, <Filters />)
    let trigger = $('button') as HTMLButtonElement
    let panel = $('[data-slot="collapsible-content"]') as HTMLElement

    assert.equal(panel.hidden, true)
    await act(() => trigger.click())

    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(trigger.getAttribute('aria-controls'), panel.id)
    assert.equal(panel.hidden, false)
    ;($('input') as HTMLInputElement).value = '30'

    await act(() => trigger.click())
    await settle(act)

    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.equal(panel.hidden, true)

    await act(() => trigger.click())
    assert.equal(($('input') as HTMLInputElement).value, '30')
  })

  it('announces a change before it happens, and keeps its state when the change is cancelled', async (t) => {
    let seen: boolean[] = []
    let cancel = true
    let { $, act } = mount(
      t,
      <div
        mix={onCollapsibleChange((event) => {
          seen.push(event.open)
          assert.ok(event instanceof CollapsibleChangeEvent)
          if (cancel) event.preventDefault()
        })}
      >
        <Filters />
      </div>,
    )
    let trigger = $('button') as HTMLButtonElement

    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')

    cancel = false
    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(seen, [true, true])
  })

  it('changes a controlled collapsible only when its owner renders the new state', async (t) => {
    function Controlled(handle: Handle) {
      let open = false
      let accept = false

      return () => (
        <div
          mix={onCollapsibleChange((event) => {
            if (!accept) return
            open = event.open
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
          <Filters open={open} />
        </div>
      )
    }
    let { $, act } = mount(t, <Controlled />)
    let trigger = $('#filters-trigger') as HTMLButtonElement

    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')

    await act(() => ($('[data-action="accept"]') as HTMLButtonElement).click())
    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  })

  it('hides a found panel again when a listener cancels the change, or its owner keeps it closed', async (t) => {
    let { $$, act } = mount(
      t,
      <div>
        <div mix={onCollapsibleChange((event) => event.preventDefault())}>
          <collapsible.Context>
            <button mix={collapsible.trigger()}>Shipping</button>
            <div mix={collapsible.panel({ hiddenUntilFound: true })}>Express delivery takes two days.</div>
          </collapsible.Context>
        </div>
        <collapsible.Context open={false}>
          <button mix={collapsible.trigger()}>Returns</button>
          <div mix={collapsible.panel({ hiddenUntilFound: true })}>Returns are free for 30 days.</div>
        </collapsible.Context>
      </div>,
    )
    let panels = [...$$('[data-slot="collapsible-content"]')] as HTMLElement[]

    for (let panel of panels) {
      await act(() => {
        panel.removeAttribute('hidden')
        panel.dispatchEvent(new Event('beforematch', { bubbles: true }))
      })
    }
    await settle(act)

    assert.deepEqual(
      panels.map((panel) => panel.getAttribute('hidden')),
      ['until-found', 'until-found'],
    )
  })

  it('moves focus from a closing panel to its trigger', async (t) => {
    let { $, act } = mount(t, <Filters defaultOpen />)
    let input = $('input') as HTMLInputElement
    input.focus()

    await act(() => ($('button') as HTMLButtonElement).click())
    await settle(act)

    assert.equal(document.activeElement, $('#filters-trigger'))
  })

  it('keeps separate state per Context', async (t) => {
    let { $$, act } = mount(
      t,
      <div>
        <Filters id="first" />
        <Filters id="second" defaultOpen />
      </div>,
    )
    let [first, second] = $$('[data-slot="collapsible-trigger"]') as NodeListOf<HTMLButtonElement>

    await act(() => second.click())
    await settle(act)

    assert.equal(first.getAttribute('aria-expanded'), 'false')
    assert.equal(second.getAttribute('aria-expanded'), 'false')
    assert.notEqual(first.id, second.id)
  })

  it("runs the caller's refs, events and styles on each element", async (t) => {
    let nodes: string[] = []
    let clicks = 0
    let { $, act } = mount(
      t,
      <collapsible.Context defaultOpen>
        <button
          mix={[
            collapsible.trigger(),
            ref((node) => nodes.push(node.dataset.slot ?? '')),
            on('click', () => void clicks++),
          ]}
        >
          Filters
        </button>
        <div mix={[collapsible.panel(), ref((node) => nodes.push(node.dataset.slot ?? '')), css({ columnGap: '3px' })]}>
          Due this week
        </div>
      </collapsible.Context>,
    )

    await act(() => ($('button') as HTMLButtonElement).click())

    assert.deepEqual(nodes.sort(), ['collapsible-content', 'collapsible-trigger'])
    assert.equal(clicks, 1)
    assert.equal(getComputedStyle($('[data-slot="collapsible-content"]') as Element).columnGap, '3px')
  })
})
