import * as assert from 'remix/assert'
import { createMixin, css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { disclosurePanel, disclosurePanelHeight, disclosureTrigger } from '#remixcn/lib/disclosure.ts'
import type { Disclosure, DisclosurePanelOptions } from '#remixcn/lib/disclosure.ts'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'

// The panels here have an owner's transition, as Accordion's do. Browser tests
// run without theme.css, so without --duration-normal they move in 0s, as with
// reduced motion. Pass a duration to watch them move.
function mount(t: TestContext, node: RemixNode, { duration }: { duration?: string } = {}) {
  let container = document.createElement('div')
  if (duration) container.style.setProperty('--duration-normal', duration)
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

const OpenChangeEvent = defineChangeEvent('remixcn-test:open-change', (open: boolean) => ({ open }))
type OpenChangeEvent = ChangeEventOf<typeof OpenChangeEvent>
const onOpenChange = OpenChangeEvent.on

interface DiscloseProps {
  id: string
  open?: boolean
  defaultOpen?: boolean
  disabled?: boolean
  children?: RemixNode
}

/** A Context that shares one disclosure with its parts, as an entry built on disclosure.ts would. */
function Disclose(handle: Handle<DiscloseProps, { disclosure: Disclosure }>) {
  let state = controllable({
    value: () => handle.props.open,
    defaultValue: handle.props.defaultOpen ?? false,
    change: (open) => new OpenChangeEvent(open),
    update: () => void handle.update(),
  })

  return () => {
    let { id, disabled } = handle.props
    handle.context.set({
      disclosure: {
        open: state.value,
        disabled,
        triggerId: `${id}-trigger`,
        panelId: `${id}-panel`,
        setOpen: state.set,
      },
    })
    return handle.props.children
  }
}

// The entry's role mixins read the Context and pass it to the shared ones.
const trigger = createMixin<HTMLButtonElement>((handle) => () => (
  <handle.element mix={disclosureTrigger(handle.context.get(Disclose).disclosure)} />
))

const motion = css({ transition: 'height var(--duration-normal)' })

const panel = createMixin<HTMLElement, [options?: DisclosurePanelOptions]>((handle) => (options) => (
  <handle.element mix={[motion, disclosurePanel(handle.context.get(Disclose).disclosure, options)]} />
))

function Filters(handle: Handle<{ defaultOpen?: boolean; open?: boolean; hiddenUntilFound?: boolean }>) {
  return () => (
    <Disclose id="filters" defaultOpen={handle.props.defaultOpen} open={handle.props.open}>
      <button mix={trigger()}>Filters</button>
      <div mix={panel({ hiddenUntilFound: handle.props.hiddenUntilFound })}>
        <label>
          Due within <input name="days" defaultValue="14" />
        </label>
      </div>
    </Disclose>
  )
}

/** What find in page does to a hidden-until-found panel it matches, in the order the browser does it. */
function find(region: HTMLElement) {
  region.dispatchEvent(new Event('beforematch', { bubbles: true }))
  region.removeAttribute('hidden')
}

function parts($: (selector: string) => Element | null) {
  return {
    button: $('#filters-trigger') as HTMLButtonElement,
    region: $('#filters-panel') as HTMLElement,
  }
}

describe('disclosureTrigger and disclosurePanel on plain elements', () => {
  it('links a native button to its panel by id, and opens and closes it', async (t) => {
    let { $, act } = mount(t, <Filters />)
    let { button, region } = parts($)

    assert.equal(button.type, 'button')
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.equal(button.hasAttribute('aria-controls'), false)
    assert.equal(region.hidden, true)
    assert.ok(region.hasAttribute('data-closed'))

    await act(() => button.click())
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.equal(document.getElementById(button.getAttribute('aria-controls')!), region)
    assert.ok(button.hasAttribute('data-panel-open'))
    assert.equal(region.hidden, false)
    assert.ok(region.hasAttribute('data-open'))

    await act(() => button.click())
    await settle(act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.equal(button.hasAttribute('aria-controls'), false)
    assert.equal(region.hidden, true)
  })

  it('keeps a closed panel in the document, so what was typed stays', async (t) => {
    let { $, act } = mount(t, <Filters defaultOpen />)
    let { button, region } = parts($)
    let input = $('input') as HTMLInputElement
    input.value = '30'

    await act(() => button.click())
    await settle(act)
    assert.equal(region.isConnected, true)
    assert.equal(region.hidden, true)

    await act(() => button.click())
    assert.equal($('input'), input)
    assert.equal(input.value, '30')
  })

  it('never submits the form the trigger sits in', async (t) => {
    let submits = 0
    let { $, act } = mount(
      t,
      <form
        mix={on('submit', (event) => {
          event.preventDefault()
          submits++
        })}
      >
        <Filters />
      </form>,
    )

    await act(() => parts($).button.click())
    assert.equal(submits, 0)
  })

  it('announces a change from the trigger, and keeps the state when a listener cancels it', async (t) => {
    let seen: Array<{ open: boolean; target: string }> = []
    let veto = false
    let { $, act } = mount(
      t,
      <div
        mix={onOpenChange((event) => {
          seen.push({ open: event.open, target: (event.target as Element).id })
          if (veto) event.preventDefault()
        })}
      >
        <Filters />
      </div>,
    )
    let { button, region } = parts($)

    await act(() => button.click())
    assert.deepEqual(seen, [{ open: true, target: 'filters-trigger' }])

    veto = true
    await act(() => button.click())
    await settle(act)
    assert.deepEqual(seen.at(-1), { open: false, target: 'filters-trigger' })
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.equal(region.hidden, false)
  })

  it('lets a click handler of the caller that runs first keep the state', async (t) => {
    let { $, act } = mount(
      t,
      <Disclose id="filters">
        <button mix={[on('click', (event) => event.preventDefault()), trigger()]}>Filters</button>
        <div mix={panel()}>Due this week</div>
      </Disclose>,
    )

    await act(() => parts($).button.click())
    assert.equal(parts($).button.getAttribute('aria-expanded'), 'false')
  })

  it('changes a controlled disclosure only when its owner renders the new state', async (t) => {
    function Owner(handle: Handle<{ follow: boolean }>) {
      let open = false
      return () => (
        <div
          mix={onOpenChange((event) => {
            if (!handle.props.follow) return
            open = event.open
            void handle.update()
          })}
        >
          <Filters open={open} />
        </div>
      )
    }

    let ignoring = mount(t, <Owner follow={false} />)
    await ignoring.act(() => parts(ignoring.$).button.click())
    assert.equal(parts(ignoring.$).button.getAttribute('aria-expanded'), 'false')
    assert.equal(parts(ignoring.$).region.hidden, true)
    ignoring.cleanup()

    let following = mount(t, <Owner follow />)
    await following.act(() => parts(following.$).button.click())
    assert.equal(parts(following.$).button.getAttribute('aria-expanded'), 'true')
    assert.equal(parts(following.$).region.hidden, false)
  })

  it('disables the trigger while the disclosure is disabled, and enables it again', async (t) => {
    function Toggle(handle: Handle) {
      let disabled = true
      return () => (
        <div>
          <button
            type="button"
            data-action="enable"
            mix={on('click', () => {
              disabled = false
              void handle.update()
            })}
          >
            Enable
          </button>
          <Disclose id="filters" disabled={disabled}>
            <button mix={trigger()}>Filters</button>
            <div mix={panel()}>Due this week</div>
          </Disclose>
        </div>
      )
    }
    let { $, act } = mount(t, <Toggle />)
    let { button } = parts($)

    assert.equal(button.disabled, true, 'natively, until it runs')
    await act(() => {})
    assert.equal(button.disabled, false)
    assert.equal(button.getAttribute('aria-disabled'), 'true')
    button.focus()
    assert.equal(document.activeElement, button, 'the keyboard reaches it')
    await act(() => button.click())
    assert.equal(button.getAttribute('aria-expanded'), 'false')

    await act(() => ($('[data-action="enable"]') as HTMLButtonElement).click())
    assert.equal(button.hasAttribute('aria-disabled'), false)
    await act(() => button.click())
    assert.equal(button.getAttribute('aria-expanded'), 'true')
  })

  it('grows an opening panel from 0 to its measured content height', async (t) => {
    let { $, act } = mount(t, <Filters />, { duration: '150ms' })
    let { button, region } = parts($)

    await act(() => button.click())
    let [transition] = region.getAnimations() as CSSTransition[]

    assert.equal(transition?.transitionProperty, 'height')
    assert.ok(region.hasAttribute('data-animating'))
    assert.equal(region.style.getPropertyValue(disclosurePanelHeight), `${region.scrollHeight}px`)
    assert.ok(region.getBoundingClientRect().height < region.scrollHeight)

    await transition.finished
    await settle(act)

    assert.ok(!region.hasAttribute('data-animating'))
    assert.equal(region.style.getPropertyValue(disclosurePanelHeight), '')
    assert.equal(region.getBoundingClientRect().height, region.scrollHeight)
  })

  it('keeps a closing panel shown and inert until its transition ends', async (t) => {
    let { $, act } = mount(t, <Filters defaultOpen />, { duration: '150ms' })
    let { button, region } = parts($)
    let input = $('input') as HTMLInputElement

    await act(() => button.click())
    // No frame has run since the click, so the transition can't have ended.
    // Holding it keeps the closing state in place however busy the worker is.
    let [transition] = region.getAnimations() as CSSTransition[]
    assert.equal(transition?.transitionProperty, 'height')
    transition.pause()
    await settle(act)

    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.equal(region.hidden, false)
    assert.ok(region.hasAttribute('data-ending-style'), 'closing')
    assert.ok(region.inert, 'inert while closing')
    input.focus()
    assert.notEqual(document.activeElement, input)

    transition.play()
    await transition.finished
    await settle(act)

    assert.equal(region.hidden, true)
    assert.equal(region.inert, false)
    assert.ok(!region.hasAttribute('data-ending-style'), 'closed')
    assert.equal(region.style.getPropertyValue(disclosurePanelHeight), '')

    // Opened again, it grows from 0 as a panel that was never open does.
    await act(() => button.click())
    let [opening] = region.getAnimations() as CSSTransition[]
    assert.equal(opening?.transitionProperty, 'height')
    assert.ok(region.getBoundingClientRect().height < region.scrollHeight, 'it starts short of its content')
    await opening.finished
    await settle(act)
    assert.equal(region.getBoundingClientRect().height, region.scrollHeight)
  })

  it('opens a closing panel again from where it is, without its closing state', async (t) => {
    let { $, act } = mount(t, <Filters defaultOpen />, { duration: '150ms' })
    let { button, region } = parts($)

    await act(() => button.click())
    let [closing] = region.getAnimations() as CSSTransition[]
    closing.pause()
    await settle(act)
    assert.ok(region.hasAttribute('data-ending-style'), 'still closing at the second click')

    await act(() => button.click())
    assert.ok(!region.getAnimations().includes(closing), 'opening replaces the closing transition')
    await Promise.allSettled(region.getAnimations().map((animation) => animation.finished))
    await settle(act)

    assert.equal(region.hidden, false)
    assert.equal(region.inert, false)
    assert.ok(!region.hasAttribute('data-ending-style'))
    assert.ok(!region.hasAttribute('data-animating'))
    assert.equal(region.getBoundingClientRect().height, region.scrollHeight)
  })

  it("keeps the caller's inert while the panel is open, closes and opens again", async (t) => {
    let { $, act } = mount(
      t,
      <Disclose id="filters" defaultOpen>
        <button mix={trigger()}>Filters</button>
        <div inert mix={panel()}>
          <input aria-label="Due within" />
        </div>
      </Disclose>,
      { duration: '400ms' },
    )
    let { button, region } = parts($)

    assert.equal(region.inert, true)
    await act(() => button.click())
    await settle(act)
    assert.equal(region.inert, true, 'while it closes')
    await act(() => button.click())
    await settle(act)
    assert.equal(region.inert, true, 'once it opens again')
  })

  it('moves focus from a closing panel to its trigger', async (t) => {
    function Owner(handle: Handle) {
      let open = true
      return () => (
        <Disclose id="filters" open={open}>
          <button mix={trigger()}>Filters</button>
          <div mix={panel()}>
            <button
              type="button"
              data-action="apply"
              mix={on('click', () => {
                open = false
                void handle.update()
              })}
            >
              Apply
            </button>
          </div>
        </Disclose>
      )
    }
    let { $, act } = mount(t, <Owner />)
    let apply = $('[data-action="apply"]') as HTMLButtonElement
    apply.focus()

    await act(() => apply.click())
    await settle(act)

    assert.equal(document.activeElement, parts($).button)
    assert.equal(parts($).region.hidden, true)
  })

  it('opens a hidden-until-found panel the browser finds, without animating it', async (t) => {
    let { $, act } = mount(t, <Filters hiddenUntilFound />, { duration: '150ms' })
    let { button, region } = parts($)
    assert.equal(region.getAttribute('hidden'), 'until-found')

    // The browser fires beforematch, then removes hidden itself.
    await act(() => find(region))
    assert.equal(region.getAnimations().length, 0)
    await settle(act)

    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.equal(region.hasAttribute('hidden'), false)
    assert.ok(!region.hasAttribute('data-animating'))
  })

  it('hides a found panel again when a listener cancels, its owner keeps it closed, or it is disabled', async (t) => {
    let { $$, act } = mount(
      t,
      <div>
        <div mix={onOpenChange((event) => event.preventDefault())}>
          <Disclose id="shipping">
            <button mix={trigger()}>Shipping</button>
            <div data-panel mix={panel({ hiddenUntilFound: true })}>
              Express delivery takes two days.
            </div>
          </Disclose>
        </div>
        <Disclose id="returns" open={false}>
          <button mix={trigger()}>Returns</button>
          <div data-panel mix={panel({ hiddenUntilFound: true })}>
            Returns are free for 30 days.
          </div>
        </Disclose>
        <Disclose id="customs" disabled>
          <button mix={trigger()}>Customs</button>
          <div data-panel mix={panel({ hiddenUntilFound: true })}>
            Customs fees are included.
          </div>
        </Disclose>
      </div>,
    )
    let panels = [...$$('[data-panel]')] as HTMLElement[]

    for (let region of panels) {
      await act(() => find(region))
    }
    await settle(act)

    assert.deepEqual(
      panels.map((region) => region.getAttribute('hidden')),
      ['until-found', 'until-found', 'until-found'],
    )
    assert.deepEqual(
      [...$$('button')].map((button) => button.getAttribute('aria-expanded')),
      ['false', 'false', 'false'],
    )
  })

  it('keeps a hidden-until-found panel out of layout, where the browser supports it', async (t) => {
    if (!('onbeforematch' in HTMLElement.prototype)) return
    let { $ } = mount(t, <Filters hiddenUntilFound />)
    let { region } = parts($)

    // A panel hidden until found keeps its box out of layout, as hidden does,
    // while the browser can still search its text.
    assert.equal(region.getBoundingClientRect().height, 0)
    assert.equal(getComputedStyle(region).contentVisibility, 'hidden')
  })

  it('animates an open panel that holds a found panel, since the match reveals only the inner one', async (t) => {
    let { $, act } = mount(
      t,
      <Disclose id="returns" defaultOpen>
        <button mix={trigger()}>Returns</button>
        <div mix={panel()}>
          <Disclose id="customs">
            <button mix={trigger()}>Customs</button>
            <div mix={panel({ hiddenUntilFound: true })}>Customs fees are included.</div>
          </Disclose>
        </div>
      </Disclose>,
      { duration: '400ms' },
    )
    let returns = $('#returns-trigger') as HTMLButtonElement
    let outer = $('#returns-panel') as HTMLElement

    await act(() => find($('#customs-panel') as HTMLElement))
    await settle(act)
    assert.equal($('#customs-trigger')?.getAttribute('aria-expanded'), 'true')

    await act(() => returns.click())
    for (let animation of outer.getAnimations()) animation.finish()
    await settle(act)
    assert.equal(outer.hidden, true)

    await act(() => returns.click())
    assert.ok(outer.hasAttribute('data-animating'), 'it grows again')
    assert.ok(outer.getAnimations().length > 0)
  })

  it('hides a closed panel even while an infinite animation of its own runs', async (t) => {
    let { $, act } = mount(t, <Filters defaultOpen />, { duration: '20ms' })
    let { button, region } = parts($)
    let pulse = region.animate([{ opacity: 1 }, { opacity: 0.5 }], { duration: 400, iterations: Infinity })
    t.after(() => pulse.cancel())

    await act(() => button.click())
    for (let i = 0; i < 20 && !region.hidden; i++) await settle(act)

    assert.equal(region.hidden, true)
    assert.equal(region.inert, false)
    assert.ok(!region.hasAttribute('data-animating'))
  })

  it('keeps separate state per disclosure', async (t) => {
    let { $, act } = mount(
      t,
      <div>
        <Disclose id="first">
          <button mix={trigger()}>First</button>
          <div mix={panel()}>One</div>
        </Disclose>
        <Disclose id="second" defaultOpen>
          <button mix={trigger()}>Second</button>
          <div mix={panel()}>Two</div>
        </Disclose>
      </div>,
    )

    await act(() => ($('#second-trigger') as HTMLButtonElement).click())
    await settle(act)

    assert.equal($('#first-trigger')?.getAttribute('aria-expanded'), 'false')
    assert.equal(($('#first-panel') as HTMLElement).hidden, true)
    assert.equal($('#second-trigger')?.getAttribute('aria-expanded'), 'false')
    assert.equal(($('#second-panel') as HTMLElement).hidden, true)
  })

  it("runs the caller's refs, events and styles beside the mixins, on any panel element", async (t) => {
    let nodes: string[] = []
    let clicks = 0
    let { $, act } = mount(
      t,
      <Disclose id="filters">
        <button mix={[ref((node) => nodes.push(node.id)), on('click', () => void clicks++), trigger()]}>Filters</button>
        <section mix={[ref((node) => nodes.push(node.id)), css({ columnGap: '3px' }), panel()]}>Due this week</section>
      </Disclose>,
    )

    await act(() => parts($).button.click())

    assert.deepEqual(nodes.sort(), ['filters-panel', 'filters-trigger'])
    assert.equal(clicks, 1)
    assert.equal(parts($).region.tagName, 'SECTION')
    assert.equal(parts($).region.hidden, false)
    assert.equal(getComputedStyle(parts($).region).columnGap, '3px')
  })
})

describe('disclosure mixins cleanup', () => {
  it('stops its motion and listens no more once the mixins leave hosts that stay', async (t) => {
    let opened: boolean[] = []
    function Host(handle: Handle) {
      let mixed = true
      return () => (
        <div mix={onOpenChange((event) => void opened.push(event.open))}>
          <button
            type="button"
            data-action="unmix"
            mix={on('click', () => {
              mixed = false
              void handle.update()
            })}
          >
            Remove the mixins
          </button>
          <Disclose id="filters" defaultOpen>
            <button id="toggle" type="button" mix={mixed ? trigger() : undefined}>
              Filters
            </button>
            <div id="details" mix={mixed ? panel({ hiddenUntilFound: true }) : undefined}>
              Due this week
            </div>
          </Disclose>
        </div>
      )
    }
    let { $, act } = mount(t, <Host />, { duration: '400ms' })
    let button = $('#filters-trigger') as HTMLButtonElement
    let region = $('#filters-panel') as HTMLElement

    await act(() => button.click())
    assert.ok(region.hasAttribute('data-animating'), 'closing when the mixins leave')

    await act(() => ($('[data-action="unmix"]') as HTMLButtonElement).click())
    await settle(act)

    assert.equal(button.id, 'toggle')
    assert.equal(button.hasAttribute('aria-expanded'), false)
    assert.equal(region.id, 'details')
    for (let attribute of ['hidden', 'inert', 'data-open', 'data-closed', 'data-animating', 'data-ending-style']) {
      assert.equal(region.hasAttribute(attribute), false, attribute)
    }
    assert.equal(region.style.getPropertyValue(disclosurePanelHeight), '')

    let before = opened.length
    await act(() => {
      button.click()
      region.dispatchEvent(new Event('beforematch', { bubbles: true }))
    })
    assert.equal(opened.length, before, 'neither part proposes a change any more')
  })

  it('stops its transition when the panel leaves the document', async (t) => {
    function Host(handle: Handle) {
      let shown = true
      return () => (
        <div>
          <button
            type="button"
            data-action="remove"
            mix={on('click', () => {
              shown = false
              void handle.update()
            })}
          >
            Remove
          </button>
          {shown ? <Filters defaultOpen /> : null}
        </div>
      )
    }
    let errors: unknown[] = []
    let onError = (event: ErrorEvent) => errors.push(event.error)
    window.addEventListener('error', onError)
    t.after(() => window.removeEventListener('error', onError))

    let { $, act } = mount(t, <Host />, { duration: '400ms' })
    await act(() => parts($).button.click())
    let region = parts($).region
    let [transition] = region.getAnimations()
    assert.ok(transition, 'the panel closes when it leaves')

    await act(() => ($('[data-action="remove"]') as HTMLButtonElement).click())
    await settle(act)

    assert.equal($('#filters-panel'), null)
    assert.equal(region.hasAttribute('data-animating'), false)
    assert.deepEqual(errors, [])
  })
})
