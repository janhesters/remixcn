import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { trace } from '#remixcn/ui/trace.tsx'

import { parseStack, StackTrace, StackTraceDetail } from './stack-trace.tsx'
import { Tool } from './tool.tsx'
import type { ToolPart } from './tool.tsx'

function mount(t: TestContext, node: RemixNode) {
  let container = document.createElement('div')
  container.style.setProperty('--spacing', '0.25rem')
  document.body.append(container)

  let result = render(node, { container })
  t.after(result.cleanup)
  return result
}

function trigger(root: ParentNode, name: string) {
  let found = [...root.querySelectorAll('button')].find((node) => node.textContent?.startsWith(name))
  if (!found) throw new Error(`No button "${name}"`)
  return found
}

/** Waits for a list's announcement: its lines batch in a microtask, and the live region writes in a task. */
function spoken() {
  return new Promise((resolve) => setTimeout(() => setTimeout(resolve)))
}

describe('Tool in the browser', () => {
  it('opens a row to its input and result, and keeps it in place while the call goes from running to done', async (t) => {
    let set: (part: ToolPart) => void = () => {}
    let added: string[] = []

    function Call(handle: Handle) {
      let part: ToolPart = { id: 'a', state: 'input-available', action: 'node --version', input: 'node --version' }
      set = (next) => {
        part = next
        void handle.update()
      }
      return () => (
        <div mix={trace({ announce: true })}>
          <Tool part={part} streaming={part.state === 'input-available'} />
        </div>
      )
    }
    let { container, act } = mount(t, <Call />)
    let status = container.querySelector('[role="status"]') as HTMLElement
    new MutationObserver(() => {
      if (status.textContent) added.push(status.textContent)
    }).observe(status, { childList: true, characterData: true, subtree: true })

    let row = trigger(container, 'Running node --version')
    await act(() => row.click())
    assert.equal(row.getAttribute('aria-expanded'), 'true')
    assert.ok(container.textContent?.includes('node --version'))

    await act(() =>
      set({
        id: 'a',
        state: 'output-available',
        action: 'node --version',
        input: 'node --version',
        output: 'v24.18.0',
      }),
    )
    await act(() => spoken())

    assert.equal(trigger(container, 'Ran node --version'), row, 'the same button stays, with its focus and state')
    assert.equal(row.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(
      [...container.querySelectorAll('[data-slot="code-block-title"]')].map((node) => node.textContent),
      ['Input', 'Output'],
    )
    assert.deepEqual(added, ['Ran node --version'])
  })

  it('keeps the focused, open row when the call fails and its stack takes the place of the error', async (t) => {
    let set: (part: ToolPart) => void = () => {}
    let stack = 'TypeError: x is undefined\n    at seedUsers (db/seed.ts:27:34)'

    function Call(handle: Handle) {
      let part: ToolPart = { id: 'a', state: 'input-available', action: 'bun run db:seed', input: 'bun run db:seed' }
      set = (next) => {
        part = next
        void handle.update()
      }
      return () => (
        <div mix={trace()}>
          <Tool
            part={part}
            streaming={part.state === 'input-available'}
            error={<StackTraceDetail stack={part.errorText ?? ''} />}
          />
        </div>
      )
    }
    let { container, act } = mount(t, <Call />)

    let row = trigger(container, 'Running bun run db:seed')
    row.focus()
    await act(() => row.click())
    await act(() =>
      set({ id: 'a', state: 'output-error', action: 'bun run db:seed', input: 'bun run db:seed', errorText: stack }),
    )

    assert.equal(trigger(container, 'Failed to run bun run db:seed'), row)
    assert.equal(document.activeElement, row)
    assert.equal(row.getAttribute('aria-expanded'), 'true')
    assert.ok(container.textContent?.includes('seedUsers in db/seed.ts:27'))
  })
})

describe('StackTrace in the browser', () => {
  it('opens the frames, then the framework frames in their own row', async (t) => {
    let { container, act } = mount(
      t,
      <div mix={trace()}>
        <StackTrace
          stack={
            'TypeError: x is undefined\n    at seedUsers (db/seed.ts:27:34)\n    at Module.load (node:internal/modules/cjs/loader:1289:32)'
          }
        />
      </div>,
    )

    let row = trigger(container, 'Failed: TypeError: x is undefined')
    await act(() => row.click())
    assert.ok(container.textContent?.includes('seedUsers in db/seed.ts:27'))
    let shown = [...container.querySelectorAll('[data-slot="code-block-content"]')].filter(
      (node) => !node.closest('[hidden]'),
    )
    assert.ok(!shown.some((node) => node.textContent?.includes('Module.load')))

    await act(() => trigger(container, '1 framework frame').click())
    assert.ok(container.querySelector('[data-slot="code-block-content"]')?.textContent?.includes('at Module.load'))
  })

  it("titles a stack this engine throws by the error it's given, and lists its frames", async (t) => {
    let error: unknown
    try {
      JSON.parse('{')
    } catch (caught) {
      error = caught
    }
    assert.ok(error instanceof SyntaxError)
    let stack = error.stack ?? ''
    let { container } = mount(
      t,
      <div mix={trace()}>
        <StackTrace stack={stack} error={String(error)} defaultOpen />
      </div>,
    )

    let title = container.querySelector('[data-slot="trace-title"]')?.textContent
    assert.equal(title, `Failed: ${String(error)}`)
    assert.equal(container.querySelector('p')?.textContent, String(error))
    let parsed = parseStack(stack)
    assert.ok(parsed.error === '' || parsed.error.startsWith('SyntaxError'), 'no frame is read as the error')
    assert.ok(
      parsed.frames.some((frame) => !frame.internal),
      'a frame of this test file',
    )
    assert.ok(container.textContent?.includes('tool.test.browser'))
  })
})
