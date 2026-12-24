import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'

import { collapsible, onCollapsibleChange } from './collapsible.tsx'
import { announceTrace, trace, traceStatusWords } from './trace.tsx'
import type { TraceStatus } from './trace.tsx'

// Browser tests run without theme.css, so the container sets the tokens the
// tests measure. Without --duration-normal, panels move in 0s, as with
// reduced motion.
const tokens = {
  '--muted-foreground': 'rgb(100, 100, 100)',
  '--foreground': 'rgb(0, 0, 0)',
  '--destructive': 'rgb(200, 0, 0)',
  '--border': 'rgb(220, 220, 220)',
  '--spacing': '0.25rem',
}

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  for (let [name, value] of Object.entries(tokens)) container.style.setProperty(name, value)
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

async function settle(act: (fn: () => unknown) => Promise<void>) {
  // A closing panel leaves after its transition, then renders once more.
  for (let i = 0; i < 3; i++) {
    await act(() => nextFrame())
  }
}

/** Waits for the list's live region: the changes of a render gather in a microtask, then the announcer writes in a task. */
async function spoken(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 2; i++) {
    await act(() => new Promise((resolve) => setTimeout(resolve)))
  }
}

function slot(root: ParentNode, name: string) {
  return root.querySelector(`[data-slot="${name}"]`) as HTMLElement
}

function button(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find((node) => node.textContent?.includes(name))
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

/** The chevron's turn, in whole degrees, from the trigger's ::after. */
function chevronTurn(trigger: Element) {
  let rotate = getComputedStyle(trigger, '::after').rotate
  return rotate === 'none' ? 0 : Math.round(parseFloat(rotate))
}

/** A step whose status its owner changes, the way a streaming tool call does. */
function Step(handle: Handle<{ status?: TraceStatus; title: string; statusLabel?: string }>) {
  return () => {
    let { status, title, statusLabel } = handle.props
    return (
      <span mix={trace.line({ status })}>
        <span mix={trace.icon()}>
          <svg />
        </span>
        <span mix={trace.title()}>{title}</span>
        <span mix={trace.status()}>{traceStatusWords(status, statusLabel)}</span>
      </span>
    )
  }
}

/** A row that expands, as the caller writes it: a Context around its trigger and its detail. */
function Row(
  handle: Handle<{ title: string; children?: RemixNode; defaultOpen?: boolean; open?: boolean; name?: string }>,
) {
  return () => {
    let { title, children, defaultOpen, open, name } = handle.props
    return (
      <collapsible.Context defaultOpen={defaultOpen} open={open}>
        <div data-name={name}>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.title()}>{title}</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>{children}</div>
        </div>
      </collapsible.Context>
    )
  }
}

describe('trace() on plain elements', () => {
  it('hydrates the server HTML of a list and a line as it is, and adds a live region only to a list that announces', async (t) => {
    let element = (
      <div mix={trace({ announce: true })}>
        <span mix={trace.line({ status: 'running' })}>
          <span mix={trace.title()}>Running pnpm build</span>
          <span mix={trace.status()}>{traceStatusWords('running')}</span>
        </span>
      </div>
    )
    let html = await serverHtml(element)
    let mount = await mountMixins(t, element, { server: true })
    let region = slot(mount.element, 'trace-announcer')

    assert.ok(!html.includes('trace-announcer'), 'the server writes no region')
    assert.equal(mount.element.dataset.slot, 'trace')
    assert.equal(slot(mount.element, 'trace-line').dataset.status, 'running')
    assert.equal(region.getAttribute('role'), 'status')
    assert.equal(region.getAttribute('aria-live'), 'polite')
    assert.equal(region.getAttribute('aria-atomic'), 'true')
    assert.equal(region.textContent, '', 'nothing is read when the page loads')
    assert.equal(getComputedStyle(region).position, 'absolute')
    assert.ok(region.getBoundingClientRect().width <= 1)
  })

  it('takes its region away when announce turns off or the list goes, and adds it back when it turns on', async (t) => {
    let line = (
      <span mix={trace.line()}>
        <span mix={trace.title()}>Ran pnpm install</span>
      </span>
    )
    let mount = await mountMixins(t, <div mix={trace({ announce: true })}>{line}</div>)
    let list = mount.element

    await mount.update({ element: <div mix={trace({ announce: false })}>{line}</div> })
    assert.equal(slot(list, 'trace-announcer'), null)

    await mount.update({ element: <div mix={trace({ announce: true })}>{line}</div> })
    let region = slot(list, 'trace-announcer')
    assert.ok(region)

    await mount.unmount()
    assert.equal(region.isConnected, false)
  })

  it('reads a line that changes its status once it renders, and never its first status', async (t) => {
    let heard: string[] = []
    let list = (status?: TraceStatus) => (
      <div mix={trace({ announce: true })}>
        <span mix={trace.line({ status })}>
          <span mix={trace.title()}>pnpm lint</span>
          <span mix={trace.status()}>{traceStatusWords(status)}</span>
        </span>
      </div>
    )
    let hear = (event: Event) => heard.push(event.type)
    document.addEventListener('remixcn:trace-status', hear)
    t.after(() => document.removeEventListener('remixcn:trace-status', hear))
    let mount = await mountMixins(t, list('running'))
    let region = slot(mount.element, 'trace-announcer')

    await spoken(mount.act)
    assert.equal(region.textContent, '')

    await mount.update({ element: list('error') })
    await spoken(mount.act)
    assert.equal(region.textContent, 'pnpm lint (failed)')
    assert.deepEqual(heard, [], 'the list that announces keeps the change to itself')

    region.textContent = ''
    await mount.update({ element: list('error') })
    await spoken(mount.act)
    assert.equal(region.textContent, '', 'the same status renders again without a change')
  })

  it('gives a row its status with trace({ status }), for its lines that set none, and reads its changes', async (t) => {
    let row = (status?: TraceStatus) => (
      <div mix={trace({ status })}>
        <collapsible.Context id="search" defaultOpen>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <svg />
              </span>
              <span mix={trace.title()}>Searching the web</span>
              <span mix={trace.status()}>{traceStatusWords(status)}</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <div mix={trace()}>
              <span mix={trace.line()}>
                <span mix={trace.title()}>Read example.com</span>
              </span>
            </div>
          </div>
        </collapsible.Context>
      </div>
    )
    let mount = await mountMixins(t, row('running'), {
      within: (element) => (
        <div style={tokens}>
          <div mix={trace({ announce: true })}>{element}</div>
        </div>
      ),
      server: true,
    })
    let element = mount.element
    let [own, nested] = [...element.querySelectorAll('[data-slot="trace-line"]')] as HTMLElement[]
    let trigger = slot(element, 'trace-trigger')
    let panel = slot(element, 'trace-content')
    let region = slot(element.parentElement!, 'trace-announcer')
    let shimmering = (line: HTMLElement) => getComputedStyle(slot(line, 'trace-title')).animationName !== 'none'

    assert.equal(element.dataset.slot, 'trace')
    assert.equal(element.dataset.status, 'running')
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      assert.ok(shimmering(own), "the row's line runs")
    }
    assert.ok(!shimmering(nested), 'a line of the list in its detail keeps its own state')
    assert.equal(getComputedStyle(panel).marginTop, '0px')
    assert.equal(
      Math.round(panel.getBoundingClientRect().top - trigger.getBoundingClientRect().bottom),
      8,
      "the row's gap stands in for the detail's top margin",
    )
    await spoken(mount.act)
    assert.equal(region.textContent, '', 'its first status is never read')

    await mount.update({ element: row('error') })
    await spoken(mount.act)
    assert.equal(region.textContent, 'Searching the web (failed)')
    assert.notEqual(getComputedStyle(own).color, 'rgb(100, 100, 100)')
    assert.notEqual(getComputedStyle(trigger).color, 'rgb(100, 100, 100)')
    assert.equal(getComputedStyle(nested).color, 'rgb(100, 100, 100)')

    await mount.update({ element: row('pending') })
    assert.equal(getComputedStyle(slot(own, 'trace-icon')).opacity, '0.6')

    await mount.update({ element: row() })
    await spoken(mount.act)
    assert.equal(region.textContent, 'Searching the web')
    assert.ok(!('status' in element.dataset))
  })

  it("reads a row's status change from a trigger that holds only its text, as the ticket's markup writes it", async (t) => {
    let row = (status: TraceStatus) => (
      <div mix={trace({ status })}>
        <collapsible.Context>
          <button mix={[trace.trigger(), collapsible.trigger()]}>Searching the web</button>
          <div mix={[trace.content(), collapsible.panel()]}>Read example.com</div>
        </collapsible.Context>
      </div>
    )
    let mount = await mountMixins(t, row('running'), {
      within: (element) => (
        <div style={tokens}>
          <div mix={trace({ announce: true })}>{element}</div>
        </div>
      ),
      server: true,
    })
    let region = slot(mount.element.parentElement!, 'trace-announcer')

    await spoken(mount.act)
    assert.equal(region.textContent, '')

    await mount.update({ element: row('error') })
    await spoken(mount.act)
    assert.equal(region.textContent, 'Searching the web (failed)')
    assert.notEqual(getComputedStyle(slot(mount.element, 'trace-trigger')).color, 'rgb(100, 100, 100)')
  })

  it("gives a trigger that holds a line's parts its own status: color, shimmer, dim icon, and one reading per change", async (t) => {
    let trigger = (status?: TraceStatus, words = true) => (
      <button mix={[trace.trigger({ status }), collapsible.trigger()]}>
        <span mix={trace.icon()}>
          <svg />
        </span>
        <span mix={trace.title()}>pnpm lint</span>
        {words ? <span mix={trace.status()}>{traceStatusWords(status)}</span> : null}
      </button>
    )
    let mount = await mountMixins<HTMLButtonElement>(t, trigger('running'), {
      within: (element) => (
        <div style={tokens}>
          <div mix={trace({ announce: true })}>
            <collapsible.Context>{element}</collapsible.Context>
          </div>
        </div>
      ),
      server: true,
    })
    let region = slot(mount.element.parentElement!, 'trace-announcer')
    let title = slot(mount.element, 'trace-title')

    assert.equal(mount.element.dataset.status, 'running')
    assert.equal(getComputedStyle(mount.element).columnGap, '8px', "the icon sits a line's gap from the title")
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      assert.notEqual(getComputedStyle(title).animationName, 'none')
    }
    await spoken(mount.act)
    assert.equal(region.textContent, '', 'the first status is never read')

    await mount.update({ element: trigger('error') })
    await spoken(mount.act)
    assert.equal(region.textContent, 'pnpm lint (failed)')
    assert.equal(getComputedStyle(title).animationName, 'none')
    assert.equal(getComputedStyle(mount.element).color, 'rgb(200, 0, 0)')

    await mount.update({ element: trigger('pending', false) })
    await spoken(mount.act)
    assert.equal(region.textContent, 'pnpm lint', 'it reads its own text, as a line does')
    assert.equal(getComputedStyle(slot(mount.element, 'trace-icon')).opacity, '0.6')

    await mount.update({ element: trigger(undefined) })
    assert.equal(mount.element.hasAttribute('data-status'), false)
    assert.equal(getComputedStyle(mount.element).color, 'rgb(100, 100, 100)')
  })

  it('lets a line announce through the list around it with announceTrace, and says nothing without one', async (t) => {
    let mount = await mountMixins(
      t,
      <div mix={trace({ announce: true })}>
        <span mix={trace.line()}>
          <span mix={trace.title()}>Ran the tests</span>
        </span>
      </div>,
    )
    let lone = document.createElement('span')
    document.body.append(lone)
    t.after(() => lone.remove())

    announceTrace(slot(mount.element, 'trace-line'), 'Ran the tests (passed)')
    announceTrace(lone, 'Nobody hears this')
    await spoken(mount.act)

    assert.equal(slot(mount.element, 'trace-announcer').textContent, 'Ran the tests (passed)')
  })

  it('makes a plain button a row trigger beside collapsible.trigger(), and turns its chevron down while open', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[trace.trigger(), collapsible.trigger()]}>
        <span mix={trace.line()}>
          <span mix={trace.title()}>Ran node --version</span>
        </span>
      </button>,
      { within: (element) => <collapsible.Context id="node">{element}</collapsible.Context>, server: true },
    )
    let trigger = mount.element

    assert.equal(trigger.dataset.slot, 'trace-trigger')
    assert.equal(trigger.type, 'button')
    assert.equal(getComputedStyle(trigger, '::after').width, '16px')
    assert.equal(chevronTurn(trigger), -90)

    await mount.act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(chevronTurn(trigger), 0)
  })

  it('keeps a row closed when a click handler of the caller before collapsible.trigger() cancels it', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[trace.trigger(), on('click', (event) => event.preventDefault()), collapsible.trigger()]}>
        Ran node --version
      </button>,
      { within: (element) => <collapsible.Context>{element}</collapsible.Context> },
    )

    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
  })

  it('makes a plain element the detail beside collapsible.panel(), whose margins close with it', async (t) => {
    let spaced = (open: boolean) => (element: RemixNode) => (
      <div style={{ '--spacing': '0.25rem', '--border': 'rgb(200, 200, 200)' }}>
        <collapsible.Context open={open}>{element}</collapsible.Context>
      </div>
    )
    let mount = await mountMixins(t, <div mix={[trace.content(), collapsible.panel()]}>v24.18.0</div>, {
      within: spaced(true),
      server: true,
    })
    let panel = mount.element
    let style = getComputedStyle(panel)

    assert.equal(panel.dataset.slot, 'trace-content')
    assert.equal(style.marginTop, '8px')
    assert.equal(style.borderInlineStartWidth, '1px')
    assert.match(style.transitionProperty, /height.*margin/)

    await mount.update({ within: spaced(false) })
    await settle(mount.act)
    assert.equal(panel.hidden, true)
    assert.equal(getComputedStyle(panel).marginTop, '0px')
  })
})

describe('Trace rows in the browser', () => {
  it('opens and closes a row from its trigger', async (t) => {
    let { container, act } = mount(
      t,
      <div mix={trace()}>
        <Row title="Ran node --version">v24.18.0</Row>
      </div>,
    )
    let trigger = slot(container, 'trace-trigger') as HTMLButtonElement

    await act(() => trigger.click())
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(slot(container, 'trace-content').textContent, 'v24.18.0')
    assert.equal(slot(container, 'trace-content').hidden, false)

    await act(() => trigger.click())
    await settle(act)
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.equal(slot(container, 'trace-content').hidden, true)
  })

  it('lets its owner control a row through the change event, and nested rows report only their own', async (t) => {
    let seen: string[] = []

    function Controlled(handle: Handle) {
      let open = false

      return () => (
        <collapsible.Context open={open}>
          <div
            data-name="outer"
            mix={onCollapsibleChange((event) => {
              let row = (event.target as HTMLElement).parentElement!
              seen.push(`${row.dataset.name}:${event.open}`)
              // Nested rows' events bubble here too. Only this row's own trigger or panel speaks for it.
              if (row !== event.currentTarget) return
              open = event.open
              void handle.update()
            })}
          >
            <button mix={[trace.trigger(), collapsible.trigger()]}>
              <span mix={trace.line()}>
                <span mix={trace.title()}>Looking into the slow deploy</span>
              </span>
            </button>
            <div mix={[trace.content(), collapsible.panel()]}>
              <div mix={trace()}>
                <Row name="inner" title="Read the build log">
                  Image optimization takes four minutes.
                </Row>
              </div>
            </div>
          </div>
        </collapsible.Context>
      )
    }
    let { container, act } = mount(t, <Controlled />)

    await act(() => button(container, 'Looking into').click())
    await act(() => button(container, 'Read the build log').click())

    assert.deepEqual(seen, ['outer:true', 'inner:true'])
    assert.equal(button(container, 'Looking into').getAttribute('aria-expanded'), 'true')
    assert.equal(button(container, 'Read the build log').getAttribute('aria-expanded'), 'true')
    assert.ok(container.textContent?.includes('Image optimization takes four minutes.'))
  })

  it('moves focus out of a row that closes, also from a nested row, and leaves nothing hidden to focus', async (t) => {
    let { container, act } = mount(
      t,
      <Row title="Worked for 2m 4s" defaultOpen>
        <div mix={trace()}>
          <Row title="Ran 2 commands" defaultOpen>
            <a href="#log">Open the log</a>
          </Row>
        </div>
      </Row>,
    )
    let outer = button(container, 'Worked for')

    ;(container.querySelector('a') as HTMLAnchorElement).focus()
    await act(() => outer.click())
    await settle(act)

    assert.equal(document.activeElement, outer)
    assert.equal(slot(container, 'trace-content').hidden, true)
    assert.ok(container.querySelector('a'), 'the kept panel keeps the nested row and its link')

    // Opening it again shows the nested row as it was.
    await act(() => outer.click())
    assert.equal(button(container, 'Ran 2 commands').getAttribute('aria-expanded'), 'true')
  })

  it('keeps separate state in separate rows', async (t) => {
    let { container, act } = mount(
      t,
      <div mix={trace()}>
        {['node', 'npm'].map((name) => (
          <Row key={name} title={`Ran ${name} --version`}>
            {name} output
          </Row>
        ))}
      </div>,
    )

    await act(() => button(container, 'Ran npm').click())

    assert.equal(button(container, 'Ran node').getAttribute('aria-expanded'), 'false')
    assert.equal(button(container, 'Ran npm').getAttribute('aria-expanded'), 'true')
    assert.notEqual(button(container, 'Ran node').id, button(container, 'Ran npm').id)
    let [node, npm] = container.querySelectorAll<HTMLElement>('[data-slot="trace-content"]')
    assert.equal(node.hidden, true)
    assert.equal(npm.hidden, false)
  })
})

describe('Trace announcements in the browser', () => {
  it('follows a changing status, and announces it only when the list asks to', async (t) => {
    function Run(handle: Handle<{ announce?: boolean }>) {
      let status: TraceStatus | undefined = 'running'

      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              status = status === 'running' ? 'error' : 'running'
              void handle.update()
            })}
          >
            Advance
          </button>
          <div mix={trace({ announce: handle.props.announce })}>
            <Step status={status} title={status === 'error' ? 'Failed to run pnpm lint' : 'Running pnpm lint'} />
          </div>
        </div>
      )
    }

    let quiet = mount(t, <Run />)
    await quiet.act(() => button(quiet.container, 'Advance').click())
    assert.equal(slot(quiet.container, 'trace-line').dataset.status, 'error')
    assert.equal(slot(quiet.container, 'trace-status').textContent, ' (failed)')
    assert.equal(slot(quiet.container, 'trace-announcer'), null)

    let loud = mount(t, <Run announce />)
    let region = slot(loud.container, 'trace-announcer')
    assert.equal(region.getAttribute('role'), 'status')
    assert.equal(region.textContent, '', 'nothing is announced on the first render')

    await loud.act(() => button(loud.container, 'Advance').click())
    await spoken(loud.act)
    assert.equal(region.textContent, 'Failed to run pnpm lint (failed)')

    await loud.act(() => button(loud.container, 'Advance').click())
    await spoken(loud.act)
    assert.equal(region.textContent, 'Running pnpm lint (in progress)')
  })

  it('announces lines that change together in one message, and leaves out a list that opts out', async (t) => {
    function Run(handle: Handle) {
      let done = false

      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              done = true
              void handle.update()
            })}
          >
            Finish
          </button>
          <div mix={trace({ announce: true })}>
            <Step status={done ? undefined : 'running'} title={done ? 'Ran pnpm install' : 'Running pnpm install'} />
            <div mix={trace()}>
              <Step status={done ? 'pending' : undefined} title="Run pnpm test" />
            </div>
            <div mix={trace({ announce: false })}>
              <Step status={done ? 'error' : undefined} title="Failed to deploy" />
            </div>
          </div>
        </div>
      )
    }
    let { container, act } = mount(t, <Run />)
    let region = slot(container, 'trace-announcer')

    await act(() => button(container, 'Finish').click())
    await spoken(act)

    assert.equal(region.textContent, 'Ran pnpm install. Run pnpm test (not started)')
    assert.equal(container.querySelectorAll('[data-slot="trace-announcer"]').length, 1)
  })

  it('keeps its region while lines come, go and move, and still announces', async (t) => {
    function Run(handle: Handle) {
      let steps = ['a', 'b']
      let status: TraceStatus = 'running'

      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              steps = ['c', 'b', 'd']
              status = 'error'
              void handle.update()
            })}
          >
            Shuffle
          </button>
          <div mix={trace({ announce: true })}>
            {steps.map((step) => (
              <Step key={step} status={step === 'b' ? status : undefined} title={`Step ${step}`} />
            ))}
          </div>
        </div>
      )
    }
    let { container, act } = mount(t, <Run />)
    let region = slot(container, 'trace-announcer')

    await act(() => button(container, 'Shuffle').click())
    await spoken(act)

    let list = slot(container, 'trace')
    assert.ok(region.isConnected && list.contains(region))
    assert.deepEqual(
      [...list.querySelectorAll('[data-slot="trace-title"]')].map((title) => title.textContent),
      ['Step c', 'Step b', 'Step d'],
    )
    assert.equal(region.textContent, 'Step b (failed)')
  })

  it('changes the region when the same words come again, so they are read again', async (t) => {
    function Retry(handle: Handle) {
      let status: TraceStatus = 'running'

      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              status = status === 'running' ? 'error' : 'running'
              void handle.update()
            })}
          >
            Retry
          </button>
          <div mix={trace({ announce: true })}>
            <Step status={status} statusLabel="" title="pnpm build" />
          </div>
        </div>
      )
    }
    let { container, act } = mount(t, <Retry />)
    let region = slot(container, 'trace-announcer')

    await act(() => button(container, 'Retry').click())
    await spoken(act)
    let first = region.textContent
    await act(() => button(container, 'Retry').click())
    await spoken(act)

    assert.equal(first, 'pnpm build')
    assert.equal(region.textContent?.trim(), 'pnpm build')
    assert.notEqual(region.textContent, first)
  })
})

describe('Trace look in the browser', () => {
  it('colors lines by status with text that keeps its color on hover, and dims the parts of a pending one', async (t) => {
    let { container } = mount(
      t,
      <div mix={trace()}>
        <Step title="Ran pnpm install" />
        <Step status="error" title="Failed to run pnpm lint" />
        <Step status="pending" title="Run pnpm test" />
        <span mix={trace.line()}>
          <span mix={trace.title()}>Ran pnpm test</span>
          <span mix={trace.description()}>14s</span>
        </span>
      </div>,
    )
    let [done, failed, pending, timed] = [...container.querySelectorAll('[data-slot="trace-line"]')] as HTMLElement[]
    let icon = (line: HTMLElement) => getComputedStyle(slot(line, 'trace-icon'))
    let title = (line: HTMLElement) => getComputedStyle(slot(line, 'trace-title'))

    assert.equal(getComputedStyle(done).color, 'rgb(100, 100, 100)')
    // The end-to-end tests measure the painted contrast of the mixed color.
    assert.notEqual(getComputedStyle(failed).color, 'rgb(100, 100, 100)')
    assert.equal(getComputedStyle(pending).color, 'rgb(100, 100, 100)')
    assert.equal(getComputedStyle(pending).opacity, '1')
    assert.equal(icon(pending).opacity, '0.6')
    assert.equal(title(pending).opacity, '0.6')
    assert.equal(icon(done).opacity, '1')
    assert.equal(title(done).opacity, '1')
    let mix = document.createElement('span')
    mix.style.color = 'color-mix(in oklab, rgb(100, 100, 100) 70%, transparent)'
    container.append(mix)
    assert.equal(getComputedStyle(slot(timed, 'trace-description')).color, getComputedStyle(mix).color)
    assert.equal(getComputedStyle(slot(timed, 'trace-description')).fontVariantNumeric, 'tabular-nums')
    assert.equal(getComputedStyle(slot(failed, 'trace-status')).position, 'absolute', 'the status words are hidden')
  })

  it('shimmers the title of a running line, and stops once it is done', async (t) => {
    function Run(handle: Handle) {
      let running = true
      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              running = false
              void handle.update()
            })}
          >
            Finish
          </button>
          <Step status={running ? 'running' : undefined} title="Running pnpm build" />
        </div>
      )
    }
    let { container, act } = mount(t, <Run />)
    let title = slot(container, 'trace-title')

    // Browser tests can't emulate reduced motion; the end-to-end tests check it.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      assert.notEqual(getComputedStyle(title).animationName, 'none')
    }

    await act(() => button(container, 'Finish').click())
    assert.equal(getComputedStyle(title).animationName, 'none')
  })

  it('drops the native look of a button or link that wraps a line in a list', async (t) => {
    let { container } = mount(
      t,
      <div mix={trace()}>
        <a href="#docs">
          <span mix={trace.line()}>
            <span mix={trace.title()}>Read apps/v4/lib/docs.ts</span>
          </span>
        </a>
        <button type="button">
          <span mix={trace.line()}>
            <span mix={trace.title()}>Explored 4 files</span>
          </span>
        </button>
      </div>,
    )
    let link = getComputedStyle(container.querySelector('a')!)
    let trigger = getComputedStyle(container.querySelector('button')!)

    assert.equal(link.display, 'flex')
    assert.match(link.textDecorationLine, /none/)
    assert.equal(trigger.borderTopWidth, '0px')
    assert.equal(trigger.backgroundColor, 'rgba(0, 0, 0, 0)')
    assert.equal(trigger.paddingInlineStart, '0px')
    assert.equal(trigger.cursor, 'pointer')
    assert.equal(trigger.textAlign, 'start')
  })

  it('moves a description and a trailing icon under a long title instead of squeezing it', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '12rem' }}>
        <div mix={trace()}>
          <a href="#diff">
            <span mix={trace.line()}>
              <span mix={trace.icon()}>
                <svg />
              </span>
              <span mix={trace.title()}>Edited app/login/page.tsx</span>
              <span mix={trace.description()}>+2 −2 lines</span>
              <span mix={trace.icon()}>
                <svg />
              </span>
            </span>
          </a>
          <span mix={trace.line()}>
            <span mix={trace.title()}>Ran pnpm test</span>
            <span mix={trace.description()}>14s</span>
          </span>
        </div>
      </div>,
    )
    let [long, short] = [...container.querySelectorAll('[data-slot="trace-line"]')] as HTMLElement[]
    let box = (line: HTMLElement, name: string) => slot(line, name).getBoundingClientRect()
    let lineBox = long.getBoundingClientRect()

    // The title keeps the line, less its leading icon and the trailing one.
    assert.ok(box(long, 'trace-title').width > lineBox.width * 0.6, `title ${box(long, 'trace-title').width}px`)
    assert.ok(
      box(long, 'trace-description').top >= box(long, 'trace-title').bottom - 1,
      'the description wraps under it',
    )
    assert.ok(box(long, 'trace-description').right <= lineBox.right + 0.5)
    // A short title keeps its description beside it.
    assert.equal(Math.round(box(short, 'trace-description').top), Math.round(box(short, 'trace-title').top))
    assert.ok(box(short, 'trace-description').left - box(short, 'trace-title').right < 12)
  })

  it('keeps the leading icon and the chevron on the first line of a long title at any text size and width', async (t) => {
    let root = document.documentElement
    let fontSize = root.style.fontSize
    t.after(() => void (root.style.fontSize = fontSize))
    let { container, act } = mount(
      t,
      <div>
        {['9.3rem', '9.7rem', '10.1rem', '11.45rem', '12rem'].map((width) => (
          <div key={width} style={{ width, '--spacing': '0.25rem' }}>
            <div mix={trace()}>
              <collapsible.Context>
                <div>
                  <button mix={[trace.trigger(), collapsible.trigger()]}>
                    <span mix={trace.line()}>
                      <span mix={trace.icon()}>
                        <svg />
                      </span>
                      <span mix={trace.title()}>Searched for the checkout build log</span>
                    </span>
                  </button>
                </div>
              </collapsible.Context>
              <a href="#deploys">
                <span mix={trace.line()}>
                  <span mix={trace.icon()}>
                    <svg />
                  </span>
                  <span mix={trace.title()}>Read the last twelve deploys</span>
                  <span mix={trace.icon()}>
                    <svg />
                  </span>
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>,
    )

    for (let size of ['16px', '32px', '21px']) {
      root.style.fontSize = size
      await act(() => nextFrame())
      for (let line of container.querySelectorAll<HTMLElement>('[data-slot="trace-line"]')) {
        let [icon, title] = [slot(line, 'trace-icon'), slot(line, 'trace-title')].map((n) => n.getBoundingClientRect())
        let label = `${size}, ${line.closest<HTMLElement>('[style]')?.style.width}: ${slot(line, 'trace-title').textContent}`
        assert.ok(Math.abs(icon.top - title.top) < 1, `${label}: the icon sits on the title's first line`)
      }
      for (let trigger of container.querySelectorAll<HTMLElement>('[data-slot="trace-trigger"]')) {
        let icon = slot(trigger, 'trace-icon').getBoundingClientRect()
        let chevron = getComputedStyle(trigger, '::after')
        let middle = trigger.getBoundingClientRect().top + parseFloat(chevron.top) + parseFloat(chevron.height) / 2
        assert.ok(
          Math.abs(middle - (icon.top + icon.height / 2)) < 1,
          `${size}: the chevron sits on the title's first line`,
        )
      }
    }
  })

  it('wraps a long title and long detail inside a narrow list instead of overflowing it', async (t) => {
    let path = 'components/settings/notification-preferences-form-with-a-very-long-name.tsx'
    let { container } = mount(
      t,
      <div style={{ width: '12rem' }}>
        <div mix={trace()}>
          <collapsible.Context defaultOpen>
            <div>
              <button mix={[trace.trigger(), collapsible.trigger()]}>
                <span mix={trace.line()}>
                  <span mix={trace.icon()}>
                    <svg />
                  </span>
                  <span mix={trace.title()}>Edited {path}</span>
                  <span mix={trace.description()}>+48 −12</span>
                </span>
              </button>
              <div mix={[trace.content(), collapsible.panel()]}>{path.repeat(3)}</div>
            </div>
          </collapsible.Context>
        </div>
      </div>,
    )
    let list = slot(container, 'trace')
    let wide = [...list.querySelectorAll('*')]
      .filter((node) => node.getBoundingClientRect().right > list.getBoundingClientRect().right + 0.5)
      .map((node) => node.getAttribute('data-slot') ?? node.localName)

    assert.deepEqual(wide, [], wide.join(', '))
    assert.ok(
      slot(container, 'trace-trigger').getBoundingClientRect().right <= list.getBoundingClientRect().right + 0.5,
      'the chevron stays inside',
    )
    assert.ok(slot(container, 'trace-title').getBoundingClientRect().height > 30, 'the title wraps')
  })

  it('keeps its live region connected and announces after the list empties and refills', async (t) => {
    let setItems!: (items: Array<{ id: string; title: string; status: TraceStatus }>) => Promise<void>

    function DynamicList(handle: Handle) {
      let items: Array<{ id: string; title: string; status: TraceStatus }> = [
        { id: '1', title: 'Checking schema', status: 'running' },
      ]
      setItems = async (next) => {
        items = next
        await handle.update()
      }
      return () => (
        <div mix={trace({ announce: true })}>
          {items.map((item) => (
            <Step key={item.id} title={item.title} status={item.status} />
          ))}
        </div>
      )
    }

    let { container, act } = mount(t, <DynamicList />)
    let list = slot(container, 'trace')
    assert.ok(slot(list, 'trace-announcer'), 'live region is attached on initial mount')

    // Clearing all JSX children triggers bulk clear; the announcer must stay attached.
    await act(() => setItems([]))
    assert.ok(slot(list, 'trace-announcer')?.isConnected, 'live region stays attached when the list empties')

    await act(() => setItems([{ id: '2', title: 'Running build', status: 'running' }]))
    await act(() => setItems([{ id: '2', title: 'Running build', status: 'error' }]))
    await spoken(act)
    assert.equal(slot(list, 'trace-announcer').textContent, 'Running build (failed)')
  })
})
