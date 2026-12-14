import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, text } from '../../test/html.ts'
import { Trace } from '#remixcn/ui/trace.tsx'

import { Tool, ToolDemo, toolStates, toolView } from './tool.tsx'
import type { ToolPart } from './tool.tsx'

describe('toolView', () => {
  it('maps every state of a call to the status and verb of its row', () => {
    let views = Object.fromEntries(toolStates.map((state) => [state, toolView({ state }, { streaming: false })]))

    assert.deepEqual(views, {
      'input-streaming': { status: 'error', verb: 'failed' },
      'input-available': { status: 'error', verb: 'failed' },
      'approval-requested': { status: 'pending', verb: 'approval' },
      'approval-responded': { verb: 'denied' },
      'output-available': { verb: 'done', result: 'output' },
      'output-error': { status: 'error', verb: 'failed', result: 'error' },
      'output-denied': { verb: 'denied' },
    })
  })

  it('runs a call while the chat streams, waits for one that runs in the browser, and runs an approved one', () => {
    assert.deepEqual(toolView({ state: 'input-streaming' }, { streaming: true }), {
      status: 'running',
      verb: 'running',
    })
    assert.deepEqual(toolView({ state: 'input-available' }, { waiting: true }), { status: 'pending', verb: 'waiting' })
    assert.deepEqual(toolView({ state: 'approval-responded', approved: true }), { status: 'running', verb: 'running' })
  })
})

describe('Tool', () => {
  it('renders a call with nothing to show as a line of text', async () => {
    let html = await renderToString(<Tool part={{ id: 'a', state: 'output-denied', action: 'rm -rf dist' }} />)

    assert.equal(text(html), 'Denied rm -rf dist')
    assert.equal(slots(html, 'trace-collapsible-trigger').length, 0)
    assert.equal(attributes(html, 'slot:trace-line').get('data-tool-state'), 'output-denied')
    assert.ok(!attributes(html, 'slot:trace-line').has('data-status'))
  })

  it('says a running, failed and waiting state in the title and in hidden status words', async () => {
    let running = await renderToString(
      <Tool part={{ id: 'a', state: 'input-available', action: 'bun run test' }} streaming />,
    )
    let failed = await renderToString(<Tool part={{ id: 'a', state: 'input-available', action: 'bun run test' }} />)
    let approval = await renderToString(
      <Tool part={{ id: 'a', state: 'approval-requested', action: 'bun run deploy:preview' }} />,
    )

    assert.equal(text(running), 'Running bun run test (in progress)')
    assert.equal(attributes(running, 'slot:trace-line').get('data-status'), 'running')
    assert.equal(text(failed), 'Failed to run bun run test (failed)')
    assert.equal(text(approval), 'Waiting for approval to run bun run deploy:preview (not started)')
  })

  it('renders a call with a result as a closed row whose detail holds it in a Code Block', async () => {
    let part: ToolPart = { id: 'a', state: 'output-available', action: 'node --version', output: 'v24.18.0' }
    let closed = await renderToString(<Tool part={part} />)
    let open = await renderToString(<Tool part={part} defaultOpen />)

    assert.equal(attributes(closed, 'slot:trace-collapsible-trigger').get('aria-expanded'), 'false')
    assert.equal(slots(shown(closed), 'code-block').length, 0)
    assert.equal(attributes(open, 'slot:trace-collapsible-trigger').get('aria-expanded'), 'true')
    assert.equal(slots(open, 'code-block').length, 1)
    assert.equal(slots(open, 'code-block-header').length, 0)
    assert.ok(text(open).endsWith('v24.18.0'))
  })

  it('labels the input and the error when a row holds both, and draws the error as destructive', async () => {
    let html = await renderToString(
      <Tool
        defaultOpen
        part={{
          id: 'a',
          state: 'output-error',
          action: 'pnpm --version',
          input: 'pnpm --version',
          errorText: 'command not found: pnpm',
        }}
        labels={{ error: 'stderr' }}
      />,
    )
    let blocks = slots(html, 'code-block')

    assert.deepEqual(
      blocks.map((block) => block.get('data-variant')),
      ['default', 'destructive'],
    )
    assert.ok(text(html).includes('Inputpnpm --version'))
    assert.ok(text(html).includes('stderrcommand not found: pnpm'))
  })

  it("shows the caller's error part in place of the error's Code Block once the call fails, and only then", async () => {
    let part: ToolPart = {
      id: 'a',
      state: 'output-error',
      action: 'bun run db:seed',
      input: 'bun run db:seed',
      errorText: 'x',
    }
    let failed = await renderToString(<Tool part={part} defaultOpen error={<p>Stack of the seed</p>} />)
    let running = await renderToString(
      <Tool part={{ ...part, state: 'input-available' }} streaming defaultOpen error={<p>Stack of the seed</p>} />,
    )

    assert.equal(slots(failed, 'code-block').length, 1)
    assert.ok(text(failed).endsWith('Inputbun run db:seedStack of the seed'))
    assert.ok(!text(running).includes('Stack of the seed'))
  })

  it('renders caller text as text, never as markup', async () => {
    let html = await renderToString(
      <Tool
        defaultOpen
        part={{ id: 'a', state: 'output-available', action: '<b>cat</b>', output: '<img src=x onerror=alert(1)>' }}
      />,
    )

    assert.ok(!html.includes('<img'))
    assert.ok(!html.includes('<b>'))
    assert.ok(text(html).includes('<img src=x onerror=alert(1)>'))
  })

  it('keeps the row of a call that gave its input from running to done, so an announcing Trace reads the change', async () => {
    let running = await renderToString(
      <Trace announce>
        <Tool part={{ id: 'a', state: 'input-available', action: 'ls', input: 'ls' }} streaming />
      </Trace>,
    )

    assert.equal(slots(running, 'trace-collapsible-trigger').length, 1)
    assert.equal(attributes(running, 'slot:trace-line').get('data-status'), 'running')
  })

  it('takes other verbs, such as for a tool that is no command', async () => {
    let html = await renderToString(
      <Tool part={{ id: 'a', state: 'output-available', action: 'lookupInvoice' }} verbs={{ done: 'Called' }} />,
    )

    assert.equal(text(html), 'Called lookupInvoice')
  })

  it('renders the demo with only its button before the browser runs it', async () => {
    let html = await renderToString(<ToolDemo />)

    // The page's hydration data follows in a script.
    assert.equal(text(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'Send message')
  })
})
