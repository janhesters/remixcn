import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { CodeBlockContent } from '../ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { tool, toolStatusWords, toolTitle, toolView } from './tool-mixins.ts'
import type { ToolOptions, ToolPart } from './tool-mixins.ts'

// Browser tests run without theme.css, so the element sets the tokens the
// tests measure. Without --duration-normal, the panels move in 0s.
const tokens =
  '--spacing: 4px; --muted-foreground: rgb(100, 100, 100); --destructive: rgb(200, 0, 0); --foreground: rgb(0, 0, 0)'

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

const context = (defaultOpen: boolean) => (element: RemixNode) => (
  <collapsible.Context id="call" defaultOpen={defaultOpen}>
    {element}
  </collapsible.Context>
)

interface RowOptions extends Omit<ToolOptions, 'state'> {
  /** The trigger's own text, as the brief's `search_web`, in place of a line. */
  label?: string
}

/** A call that gave its input, from running while the chat streams to done or failed. */
function row(part: Pick<ToolPart, 'state' | 'output' | 'errorText'>, { label, ...options }: RowOptions = {}) {
  let view = toolView(part, options)
  let result = view.result === 'output' ? part.output : view.result === 'error' ? part.errorText : undefined
  let state = { ...options, state: part.state }
  return (
    <div style={tokens} mix={trace()}>
      <button mix={[tool.trigger(state), collapsible.trigger()]}>
        {label ?? (
          <span mix={tool.line(state)}>
            <span mix={trace.title()}>{toolTitle({ action: 'node --version' }, view)}</span>
            <span mix={trace.status()}>{toolStatusWords(view)}</span>
          </span>
        )}
      </button>
      <div mix={[tool.content(), collapsible.panel()]}>
        <div mix={tool.code()}>
          <CodeBlockContent wrap mix={tool.text()}>
            node --version
          </CodeBlockContent>
        </div>
        {result === undefined ? null : (
          <div mix={tool.code({ failed: view.result === 'error' })}>
            <CodeBlockContent wrap mix={tool.text()}>
              {result}
            </CodeBlockContent>
          </div>
        )}
      </div>
    </div>
  )
}

const running = row({ state: 'input-available' }, { streaming: true })
const trigger = '[data-slot="tool-trigger"]'
const content = '[data-slot="tool-content"]'

describe('tool on plain elements', () => {
  it("hydrates the server's row in place, then closes and opens it, keeping its detail in the document", async (t) => {
    let mount = await mountMixins(t, row({ state: 'output-available', output: 'v24.18.0' }), {
      within: context(true),
      server: true,
    })
    let button = find<HTMLButtonElement>(mount.element, trigger)
    let detail = find(mount.element, content)

    assert.equal(button.getAttribute('aria-expanded'), 'true')
    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.ok(detail.hidden)
    assert.ok(detail.isConnected, 'the detail stays in the document')

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.ok(!detail.hidden)
  })

  it('announces each change with an event that bubbles, and keeps the state a listener cancels', async (t) => {
    let cancel = true
    let changes: boolean[] = []
    let mount = await mountMixins(t, running, {
      within: (element) => (
        <div
          mix={onCollapsibleChange((event) => {
            changes.push(event.open)
            if (cancel) event.preventDefault()
          })}
        >
          {context(false)(element)}
        </div>
      ),
    })
    let button = find<HTMLButtonElement>(mount.element, trigger)

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')

    cancel = false
    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(changes, [true, true])
  })

  it('keeps the open row and its button while the call goes from running to done, and reads the change once', async (t) => {
    let mount = await mountMixins(t, running, {
      within: (element) => <div mix={trace({ announce: true })}>{context(true)(element)}</div>,
    })
    let button = find<HTMLButtonElement>(mount.element, trigger)
    let region = find(mount.element.parentElement!, '[role="status"]')
    await spoken(mount.act)
    assert.equal(button.dataset.status, 'running')
    assert.equal(region.textContent, '', 'nothing is read on the first render')

    await mount.update({ element: row({ state: 'output-available', output: 'v24.18.0' }) })
    await spoken(mount.act)

    assert.equal(find(mount.element, trigger), button, 'the same button stays, with its focus and state')
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    assert.ok(!button.hasAttribute('data-status'))
    assert.equal(button.dataset.toolState, 'output-available')
    assert.equal(region.textContent, 'Ran node --version', 'the line reads it, the trigger around it not again')
    assert.match(find(mount.element, content).textContent ?? '', /v24\.18\.0/)
  })

  it("colors the line by the call's status: destructive once it fails, muted once it's done", async (t) => {
    let mount = await mountMixins(t, row({ state: 'output-error', errorText: 'command not found' }), {
      within: context(true),
    })
    let line = find(mount.element, '[data-slot="trace-line"]')

    assert.equal(line.dataset.status, 'error')
    assert.equal(getComputedStyle(line).color, 'rgb(200, 0, 0)')
    assert.equal(
      find(mount.element, '[data-slot="code-block"][data-variant="destructive"]').textContent,
      'command not found',
    )

    await mount.update({ element: row({ state: 'output-available', output: 'v24.18.0' }) })
    assert.equal(getComputedStyle(line).color, 'rgb(100, 100, 100)')
    assert.equal(mount.element.querySelectorAll('[data-variant="destructive"]').length, 0)
  })

  it('scrolls a long result past 16rem, with every line wrapped in the block', async (t) => {
    let long = Array.from({ length: 80 }, (_, index) => `line ${index + 1} ${'x'.repeat(index)}`).join('\n')
    let mount = await mountMixins(t, row({ state: 'output-available', output: long }), { within: context(true) })
    let block = [...mount.element.querySelectorAll<HTMLElement>('[data-slot="code-block-content"]')].at(-1)!
    let rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)

    assert.equal(getComputedStyle(block).maxHeight, `${16 * rem}px`)
    assert.ok(block.scrollHeight > block.clientHeight, 'the rest scrolls')
    assert.ok(block.scrollWidth <= block.clientWidth, 'long lines wrap')
  })

  it('shows the state on a trigger with its own text, as tool.trigger({ state }), and reads each change once', async (t) => {
    let call = (part: Pick<ToolPart, 'state' | 'output' | 'errorText'>, options: RowOptions = {}) =>
      row(part, { ...options, label: 'search_web' })
    let mount = await mountMixins(t, call({ state: 'input-available' }, { streaming: true }), {
      within: (element) => <div mix={trace({ announce: true })}>{context(false)(element)}</div>,
    })
    let button = find<HTMLButtonElement>(mount.element, trigger)
    let region = find(mount.element.parentElement!, '[role="status"]')
    await spoken(mount.act)
    assert.deepEqual([button.dataset.toolState, button.dataset.status], ['input-available', 'running'])
    assert.equal(region.textContent, '', 'nothing is read on the first render')

    await mount.update({ element: call({ state: 'output-error', errorText: 'rate limited' }) })
    await spoken(mount.act)
    assert.equal(find(mount.element, trigger), button)
    assert.deepEqual([button.dataset.toolState, button.dataset.status], ['output-error', 'error'])
    assert.equal(getComputedStyle(button).color, 'rgb(200, 0, 0)')
    assert.equal(region.textContent, 'search_web (failed)')

    await mount.update({ element: call({ state: 'output-available', output: '3 results' }) })
    await spoken(mount.act)
    assert.equal(button.dataset.toolState, 'output-available')
    assert.ok(!button.hasAttribute('data-status'))
    assert.equal(getComputedStyle(button).color, 'rgb(100, 100, 100)')
    assert.equal(region.textContent, 'search_web')
  })
})
