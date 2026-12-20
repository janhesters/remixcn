import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { CodeBlockContent } from '../ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { subagent, subagentStatusWords } from './subagent-mixins.tsx'
import type { SubagentStatus } from './subagent-mixins.tsx'

// Browser tests run without theme.css, so the element sets the tokens the
// tests measure. Without --duration-normal, the panels move in 0s.
const tokens = '--spacing: 4px; --muted-foreground: rgb(100, 100, 100); --destructive: rgb(200, 0, 0)'

type Act = (fn: () => unknown) => Promise<void>

async function settle(act: Act) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

/** Waits for the live region: a list batches its lines in a microtask, and the announcer writes in a task. */
async function spoken(act: Act) {
  for (let i = 0; i < 2; i++) await act(() => new Promise((resolve) => setTimeout(resolve)))
}

function find<Node extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) {
  let found = root.querySelector<Node>(selector)
  if (!found) throw new Error(`No ${selector}`)
  return found
}

/** Counts each change of the region's text, so words read twice show. */
function record(region: HTMLElement) {
  let seen: string[] = []
  new MutationObserver(() => seen.push(region.textContent?.trim() ?? '')).observe(region, { childList: true })
  return seen
}

const context = (element: RemixNode) => (
  <collapsible.Context id="run" defaultOpen>
    {element}
  </collapsible.Context>
)
const announcing = (element: RemixNode) => <div mix={trace({ announce: true })}>{context(element)}</div>

/** A run: its line alone until it has a result, then a row that opens to it. */
function row(title: string, status: SubagentStatus, result?: string) {
  let line = (
    <span mix={trace.line()}>
      <span mix={trace.title()}>{title}</span>
      <span mix={trace.status()}>{subagentStatusWords(status)}</span>
    </span>
  )
  return (
    <div style={tokens} mix={subagent({ status })}>
      {result ? <button mix={[subagent.trigger(), collapsible.trigger()]}>{line}</button> : line}
      {result ? (
        <div mix={[subagent.content(), collapsible.panel()]}>
          <p>{result}</p>
        </div>
      ) : null}
    </div>
  )
}

/** A trigger that holds only its text, in no row of its own. */
function plainTrigger(title: string, status: SubagentStatus) {
  return (
    <button style={tokens} mix={[subagent.trigger({ status }), collapsible.trigger()]}>
      {title}
    </button>
  )
}

const button = '[data-slot="subagent-trigger"]'
const content = '[data-slot="subagent-content"]'

describe('subagent on plain elements', () => {
  it("hydrates the server's row, then closes and opens it, hiding the closed detail without the theme's reset", async (t) => {
    let mount = await mountMixins(t, row('Ran the review', 'done', 'Looks good.'), { within: context, server: true })
    let trigger = find<HTMLButtonElement>(mount.element, button)
    let detail = find(mount.element, content)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')

    await mount.act(() => trigger.click())
    await settle(mount.act)
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.ok(detail.isConnected)
    assert.equal(getComputedStyle(detail).display, 'none')

    await mount.act(() => trigger.click())
    await settle(mount.act)
    assert.equal(getComputedStyle(detail).display, 'flex')
  })

  it('proposes each change with an event that bubbles, and keeps the state a listener cancels', async (t) => {
    let changes: boolean[] = []
    let mount = await mountMixins(t, row('Ran the review', 'done', 'Looks good.'), {
      within: (element) => (
        <div
          mix={onCollapsibleChange((event) => {
            changes.push(event.open)
            event.preventDefault()
          })}
        >
          {context(element)}
        </div>
      ),
    })
    let trigger = find<HTMLButtonElement>(mount.element, button)

    await mount.act(() => trigger.click())
    await settle(mount.act)
    assert.deepEqual(changes, [false])
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  })

  it('reads the new status of a row once, also when its line becomes a trigger, and colors a failed line', async (t) => {
    let mount = await mountMixins(t, row('Running the review', 'running'), { within: announcing })
    let region = find(mount.element.parentElement!, '[role="status"]')
    let seen = record(region)
    await spoken(mount.act)
    assert.deepEqual(seen, [], 'nothing is read on the first render')

    await mount.update({ element: row('Failed to run the review', 'error', 'No such agent.') })
    await spoken(mount.act)
    assert.deepEqual(seen, ['Failed to run the review (failed)'])
    assert.equal(getComputedStyle(find(mount.element, '[data-slot="trace-line"]')).color, 'rgb(200, 0, 0)')

    await mount.update({ element: row('Ran the review', 'done', 'Looks good.') })
    await spoken(mount.act)
    assert.deepEqual(seen, ['Failed to run the review (failed)', 'Ran the review'])
    assert.equal(getComputedStyle(find(mount.element, '[data-slot="trace-line"]')).color, 'rgb(100, 100, 100)')
  })

  it('colors and reads the status of a trigger that holds only its text, once, also in a row that says it too', async (t) => {
    let mount = await mountMixins(t, plainTrigger('Researcher', 'running'), { within: announcing })
    let region = find(mount.element.parentElement!, '[role="status"]')
    let seen = record(region)

    await mount.update({ element: plainTrigger('Researcher', 'error') })
    await spoken(mount.act)
    assert.deepEqual(seen, ['Researcher (failed)'])
    assert.equal(getComputedStyle(mount.element).color, 'rgb(200, 0, 0)')

    let inRow = (status: SubagentStatus) => <div mix={subagent({ status })}>{plainTrigger('Reviewer', status)}</div>
    let both = await mountMixins(t, inRow('running'), { within: announcing })
    let bothSeen = record(find(both.element.parentElement!, '[role="status"]'))
    await both.update({ element: inRow('error') })
    await spoken(both.act)
    assert.deepEqual(bothSeen, ['Reviewer (failed)'])
  })

  it("names a trigger that holds only its text with its status from the server's HTML on, and a trigger with a line once", async (t) => {
    let mount = await mountMixins(t, plainTrigger('Researcher', 'error'), { within: announcing, server: true })
    let chevron = (node: HTMLElement) => getComputedStyle(node, '::after')
    // The chevron's content is a zero-width space, and its alternative text ends the button's name.
    assert.match(chevron(mount.element).content, /^"(\u200b|\\200b)" \/ " \(failed\)"$/i)
    assert.equal(chevron(mount.element).width, '16px', 'the chevron still draws')

    await mount.update({ element: plainTrigger('Researcher', 'running') })
    assert.match(chevron(mount.element).content, /^"(\u200b|\\200b)" \/ " \(in progress\)"$/i)
    for (let status of ['done', 'cancelled'] as const) {
      await mount.update({ element: plainTrigger('Researcher', status) })
      assert.equal(chevron(mount.element).content, '""', `${status} keeps its title alone`)
    }

    let lined = (status: SubagentStatus) => (
      <button style={tokens} mix={[subagent.trigger({ status }), collapsible.trigger()]}>
        <span mix={trace.line()}>
          <span mix={trace.title()}>Reviewer</span>
          <span mix={trace.status()}>{subagentStatusWords(status)}</span>
        </span>
      </button>
    )
    let withLine = await mountMixins(t, lined('error'), { within: announcing, server: true })
    let seen = record(find(withLine.element.parentElement!, '[role="status"]'))
    assert.equal(chevron(withLine.element).content, '""', 'its line says the words')
    assert.equal(withLine.element.textContent, 'Reviewer (failed)')

    await withLine.update({ element: lined('running') })
    await spoken(withLine.act)
    assert.equal(chevron(withLine.element).content, '""')
    assert.deepEqual(seen, ['Reviewer (in progress)'])
  })

  it('scrolls a long output past 16rem', async (t) => {
    let mount = await mountMixins(
      t,
      <div>
        <CodeBlockContent wrap mix={subagent.output()}>
          {Array.from({ length: 80 }, (_, index) => `line ${index}`).join('\n')}
        </CodeBlockContent>
      </div>,
    )
    let block = find(mount.element, '[data-slot="code-block-content"]')
    let rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)

    assert.equal(getComputedStyle(block).maxHeight, `${16 * rem}px`)
    assert.ok(block.scrollHeight > block.clientHeight)
  })
})
