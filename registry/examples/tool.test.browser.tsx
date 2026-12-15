import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

import { parseStack, stackTrace, StackTraceDetail, stackTraceTitle } from './stack-trace.tsx'
import { tool, toolDetail, ToolLine, toolView } from './tool.tsx'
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

describe('Tool rows in the browser', () => {
  it('keeps the focused, open row when the call fails and its stack takes the place of the error', async (t) => {
    let set: (part: ToolPart) => void = () => {}
    let stack = 'TypeError: x is undefined\n    at seedUsers (db/seed.ts:27:34)'

    function Call(handle: Handle) {
      let part: ToolPart = { id: 'a', state: 'input-available', action: 'bun run db:seed', input: 'bun run db:seed' }
      set = (next) => {
        part = next
        void handle.update()
      }
      return () => {
        let streaming = part.state === 'input-available'
        let { input, result, failed } = toolDetail(part, toolView(part, { streaming }))
        return (
          <div mix={trace()}>
            <collapsible.Context>
              <div mix={trace()}>
                <button mix={[tool.trigger({ state: part.state, streaming }), collapsible.trigger()]}>
                  <ToolLine part={part} streaming={streaming} />
                </button>
                <div mix={[tool.content(), collapsible.panel()]}>
                  <div mix={tool.code()}>
                    <CodeBlockContent wrap mix={tool.text()}>
                      {input ?? ''}
                    </CodeBlockContent>
                  </div>
                  {failed && result !== undefined ? <StackTraceDetail stack={result} /> : null}
                </div>
              </div>
            </collapsible.Context>
          </div>
        )
      }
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

/** A failed call's row, from its stack. */
function FailedRow(handle: Handle<{ stack: string; error?: string; defaultOpen?: boolean }>) {
  return () => {
    let { stack, error, defaultOpen } = handle.props
    return (
      <collapsible.Context defaultOpen={defaultOpen}>
        <div>
          <button mix={[stackTrace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status: 'error' })}>
              <span mix={trace.title()}>{stackTraceTitle(stack, { error })}</span>
            </span>
          </button>
          <div mix={[stackTrace.content(), collapsible.panel()]}>
            <StackTraceDetail stack={stack} error={error} />
          </div>
        </div>
      </collapsible.Context>
    )
  }
}

describe('Stack Trace rows in the browser', () => {
  it('opens the frames, then the framework frames in their own row', async (t) => {
    let { container, act } = mount(
      t,
      <div mix={trace()}>
        <FailedRow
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
        <FailedRow stack={stack} error={String(error)} defaultOpen />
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
