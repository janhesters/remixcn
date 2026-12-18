import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { subagentId, SubagentItems } from './subagent.tsx'
import type { SubagentRun } from './subagent.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  document.body.append(container)
  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

/** Lets a closing panel finish and render once more. Without theme.css, panels move in 0s. */
async function settle(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 3; i++) await act(() => nextFrame())
}

function trigger(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find((node) => node.textContent?.startsWith(name))
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

function expanded(root: ParentNode, name: string) {
  return trigger(root, name).getAttribute('aria-expanded')
}

function research(steps: SubagentRun['steps'], status: SubagentRun['status'] = 'running'): SubagentRun {
  return {
    type: 'subagent',
    id: 'research',
    title: status === 'running' ? 'Running the research agent' : 'Ran the research agent',
    status,
    task: 'Find the cache key.',
    steps,
  }
}

const history: SubagentRun = {
  type: 'subagent',
  id: 'history',
  title: 'Running the history agent',
  status: 'running',
  steps: [{ type: 'tool', id: 'log', title: 'Running git log', status: 'running' }],
}
const review: SubagentRun = {
  type: 'subagent',
  id: 'review',
  title: 'Ran the review agent',
  status: 'done',
  result: 'Looks good.',
}

function setup(t: TestContext, first: SubagentRun[], { announce = false, veto = '' } = {}) {
  let show: (runs: SubagentRun[]) => void = () => {}
  let changes: string[] = []
  let listen = onCollapsibleChange((event) => {
    let id = subagentId(event)
    changes.push(`${id}:${event.open}`)
    if (id === veto) event.preventDefault()
  })

  function Owner(handle: Handle) {
    let runs = first
    show = (next) => {
      runs = next
      void handle.update()
    }
    return () => (
      <div mix={[trace({ announce }), listen]}>
        <SubagentItems steps={runs} />
      </div>
    )
  }

  let result = mount(t, <Owner />)
  return { ...result, show: (runs: SubagentRun[]) => result.act(() => show(runs)), changes }
}

/** Waits for a list's announcement: its lines batch in a microtask, and the live region writes in a task. */
function spoken() {
  return new Promise((resolve) => setTimeout(() => setTimeout(resolve)))
}

describe('Subagent in the browser', () => {
  it('keeps the open state of runs and nested runs, by ID, while calls arrive and runs reorder', async (t) => {
    let { container, act, show, changes } = setup(t, [
      research([{ type: 'tool', id: 'grep', title: 'Running grep', status: 'running' }, history]),
      review,
    ])
    assert.equal(expanded(container, 'Running the research agent'), 'true')
    assert.equal(expanded(container, 'Running the history agent'), 'true')

    await act(() => trigger(container, 'Running the history agent').click())
    await act(() => trigger(container, 'Ran the review agent').click())
    await settle(act)
    let historyRow = trigger(container, 'Running the history agent')

    await show([
      review,
      research(
        [
          { type: 'tool', id: 'grep', title: 'Ran grep', status: 'done', output: 'cacheKey = COMMIT_SHA' },
          { ...history, title: 'Ran the history agent', status: 'done' },
          { type: 'tool', id: 'sed', title: 'Running sed', status: 'running' },
        ],
        'running',
      ),
    ])
    await settle(act)

    assert.equal(trigger(container, 'Ran the history agent'), historyRow)
    assert.equal(expanded(container, 'Ran the history agent'), 'false')
    assert.equal(expanded(container, 'Ran the review agent'), 'false')
    assert.equal(expanded(container, 'Running the research agent'), 'true')
    assert.equal(expanded(container, 'Ran grep'), 'false')
    assert.deepEqual(changes, ['history:false', 'review:false'])
  })

  it('opens a call with output, and shows a failed call in a destructive code block', async (t) => {
    let { container, act } = setup(t, [
      research(
        [{ type: 'tool', id: 'bench', title: 'Failed to run pnpm bench', status: 'error', output: 'Missing script' }],
        'error',
      ),
    ])

    await act(() => trigger(container, 'Failed to run pnpm bench').click())

    let block = container.querySelector('[data-slot="code-block"]')
    assert.equal(block?.getAttribute('data-variant'), 'destructive')
    assert.equal(block?.textContent, 'Missing script')
  })

  it('names the run an event that bubbles is about, not a call, and keeps a run open when the event is canceled', async (t) => {
    let { container, act, changes } = setup(
      t,
      [research([{ type: 'tool', id: 'grep', title: 'Ran grep', status: 'done', output: 'cacheKey' }, history])],
      { veto: 'history' },
    )

    await act(() => trigger(container, 'Running the history agent').click())
    await act(() => trigger(container, 'Ran grep').click())
    await settle(act)

    assert.equal(expanded(container, 'Running the history agent'), 'true')
    assert.equal(expanded(container, 'Ran grep'), 'true')
    assert.deepEqual(changes, ['history:false', 'undefined:true'])
  })

  it("keeps the reader's choice while a run has nothing to open for a moment", async (t) => {
    let { container, act, show } = setup(t, [review])
    await act(() => trigger(container, 'Ran the review agent').click())
    await settle(act)

    await show([{ ...review, title: 'Running the review agent', status: 'running', result: undefined }])
    assert.equal(container.querySelectorAll('button').length, 0)

    await show([review])
    assert.equal(expanded(container, 'Ran the review agent'), 'false')
  })

  it('announces a call or a run that becomes a row as its status changes, once, and keeps quiet when only its output arrives', async (t) => {
    let lint: SubagentRun = { type: 'subagent', id: 'lint', title: 'Running the lint agent', status: 'running' }
    let { container, act, show } = setup(
      t,
      [
        research([
          { type: 'tool', id: 'grep', title: 'Running grep', status: 'running' },
          { type: 'tool', id: 'sed', title: 'Running sed', status: 'running' },
          { type: 'tool', id: 'ls', title: 'Running ls', status: 'running' },
          lint,
        ]),
      ],
      { announce: true },
    )
    let region = container.querySelector('[data-slot="trace-announcer"]')

    await show([
      research([
        { type: 'tool', id: 'grep', title: 'Ran grep', status: 'done', output: 'cacheKey = COMMIT_SHA' },
        { type: 'tool', id: 'sed', title: 'Failed to run sed', status: 'error' },
        { type: 'tool', id: 'ls', title: 'Running ls', status: 'running', output: 'public' },
        { ...lint, title: 'Ran the lint agent', status: 'done', result: 'No problems.' },
      ]),
    ])
    await act(() => spoken())

    assert.ok(trigger(container, 'Ran grep'))
    assert.ok(trigger(container, 'Ran the lint agent'))
    assert.equal(region?.textContent, 'Ran grep. Failed to run sed (failed). Ran the lint agent')
  })
})
