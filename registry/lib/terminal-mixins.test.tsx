import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'
import { CodeBlockContent } from '../ui/code-block.tsx'
import { collapsible } from '../ui/collapsible.tsx'
import { summarizeTerminal, terminal } from './terminal-mixins.tsx'
import type { TerminalRunState } from './terminal-mixins.tsx'

describe('summarizeTerminal', () => {
  it("maps a command's states to the titles and statuses of shadcn's Terminal page", () => {
    assert.deepEqual(summarizeTerminal({ command: 'pnpm build', running: true, exitCode: 0 }), {
      state: 'running',
      status: 'running',
      title: 'Running pnpm build',
    })
    assert.deepEqual(summarizeTerminal({ command: 'pnpm build', exitCode: 0 }), {
      state: 'succeeded',
      title: 'Ran pnpm build',
    })
    assert.deepEqual(summarizeTerminal({ command: 'pnpm lint', exitCode: 1 }), {
      state: 'exited',
      status: 'error',
      title: 'pnpm lint exited with code 1',
    })
  })

  it('reads a tool error, or a command that ended without an exit code, as a failure to run', () => {
    for (let run of [{ command: 'pnpm', error: 'command not found: pnpm', exitCode: 0 }, { command: 'pnpm' }]) {
      assert.deepEqual(summarizeTerminal(run), { state: 'failed', status: 'error', title: 'Failed to run pnpm' })
    }
  })
})

describe('terminal on the server', () => {
  it("renders a trigger's state and status on the caller's button, beside collapsible.trigger()", async () => {
    let runs: Array<[run: TerminalRunState, state: string, status: string | undefined]> = [
      [{ running: true }, 'running', 'running'],
      [{ exitCode: 0 }, 'succeeded', undefined],
      [{ exitCode: 2 }, 'exited', 'error'],
      [{ error: 'command not found: pnpm' }, 'failed', 'error'],
    ]
    for (let [run, state, status] of runs) {
      let html = await renderToString(
        <collapsible.Context>
          <button mix={[terminal.trigger(run), collapsible.trigger()]}>pnpm build</button>
        </collapsible.Context>,
      )
      let trigger = attributes(html, 'button')

      assert.equal(trigger.get('data-slot'), 'trace-trigger')
      assert.equal(trigger.get('data-terminal'), state)
      assert.equal(trigger.get('data-status'), status)
      assert.equal(trigger.get('type'), 'button')
      assert.equal(trigger.get('aria-expanded'), 'false')
      assert.equal(text(html), 'pnpm build')
    }
  })

  it("marks the output busy only while the command runs, and keeps Code Block's tab stop and wrap", async () => {
    let busy = await renderToString(
      <CodeBlockContent wrap mix={terminal.output({ running: true })}>
        {'> dev\n> node server.ts'}
      </CodeBlockContent>,
    )
    let content = attributes(busy, 'slot:code-block-content')
    assert.equal(content.get('aria-busy'), 'true')
    assert.ok(content.has('data-terminal-output'))
    assert.equal(content.get('tabindex'), '0')
    assert.equal(content.get('dir'), 'ltr')
    assert.ok(content.has('data-wrap'))
    assert.equal(text(busy), '> dev\n> node server.ts')

    let done = await renderToString(<pre mix={terminal.output()}>done</pre>)
    assert.equal(attributes(done, 'pre').has('aria-busy'), false)
  })

  it('renders output as text, never as HTML', async () => {
    let output = '<img src=x onerror="alert(1)">\n<script>alert(2)</script>'
    let html = await renderToString(<pre mix={terminal.output()}>{output}</pre>)

    assert.equal(tags(html, 'img').length, 0)
    assert.equal(tags(html, 'script').length, 0)
    assert.equal(text(html), output)
  })

  it('marks the muted note for a command without output', async () => {
    let html = await renderToString(<p mix={terminal.empty()}>No output</p>)

    assert.equal(slots(html, 'terminal-empty').length, 1)
    assert.equal(text(html), 'No output')
  })
})
