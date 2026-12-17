import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, text } from '../../test/html.ts'
import { CodeBlockContent } from '../ui/code-block.tsx'
import { collapsible } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { tool, toolDetail, toolStates, toolStatusWords, toolTitle, toolView } from './tool-mixins.ts'
import type { ToolOptions } from './tool-mixins.ts'

function row(options: ToolOptions & { defaultOpen?: boolean; failed?: boolean }, detail = 'v24.18.0') {
  let { defaultOpen, failed, ...state } = options
  return renderToString(
    <collapsible.Context id="call" defaultOpen={defaultOpen}>
      <div mix={trace()}>
        <button mix={[tool.trigger(state), collapsible.trigger()]}>search_web</button>
        <div mix={[tool.content(), collapsible.panel()]}>
          <div mix={tool.code({ failed })}>
            <CodeBlockContent wrap mix={tool.text()}>
              {detail}
            </CodeBlockContent>
          </div>
        </div>
      </div>
    </collapsible.Context>,
  )
}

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

describe('toolTitle, toolStatusWords and toolDetail', () => {
  it('puts the verb of the view before the action, in other words too, and says a status in hidden words', () => {
    let failed = toolView({ state: 'input-available' })

    assert.equal(toolTitle({ action: 'bun run test' }, failed), 'Failed to run bun run test')
    assert.equal(
      toolTitle({ action: 'lookupInvoice' }, toolView({ state: 'output-available' }), { done: 'Called' }),
      'Called lookupInvoice',
    )
    assert.equal(toolStatusWords(failed), ' (failed)')
    assert.equal(toolStatusWords(toolView({ state: 'output-denied' })), '')
  })

  it('holds the input, then the output or the error the view shows, and leaves out empty text', () => {
    let part = { id: 'a', action: 'pnpm --version', input: 'pnpm --version', output: 'x', errorText: 'not found' }

    assert.deepEqual(toolDetail({ ...part, state: 'output-available' }, toolView({ state: 'output-available' })), {
      input: 'pnpm --version',
      result: 'x',
      failed: false,
    })
    assert.deepEqual(toolDetail({ ...part, state: 'output-error' }, toolView({ state: 'output-error' })), {
      input: 'pnpm --version',
      result: 'not found',
      failed: true,
    })
    assert.deepEqual(
      toolDetail(
        { ...part, input: '', state: 'input-available' },
        toolView({ state: 'input-available' }, { streaming: true }),
      ),
      { input: undefined, result: undefined, failed: false },
    )
  })
})

describe('tool on the server', () => {
  it("keeps the caller's button and detail, with the call's state and status on the button", async () => {
    let html = await row({ state: 'input-available', streaming: true, defaultOpen: true })
    let button = attributes(html, 'button')

    assert.deepEqual(
      [button.get('data-slot'), button.get('data-tool-state'), button.get('data-status')],
      ['tool-trigger', 'input-available', 'running'],
    )
    assert.equal(button.get('type'), 'button')
    assert.equal(button.get('aria-expanded'), 'true')
    assert.equal(button.get('aria-controls'), attributes(html, 'slot:tool-content').get('id'))
    assert.match(text(html), /search_web/)
  })

  it('writes the detail of a closed call into the HTML, hidden, and marks a finished call with no status', async () => {
    let html = await row({ state: 'output-available' })

    assert.equal(attributes(html, 'button').get('data-status'), undefined)
    assert.equal(attributes(html, 'button').get('data-tool-state'), 'output-available')
    assert.equal(attributes(html, 'button').get('aria-expanded'), 'false')
    assert.ok(attributes(html, 'slot:tool-content').has('hidden'))
    assert.match(text(html), /v24\.18\.0/)
    assert.doesNotMatch(shown(html), /v24\.18\.0/)
  })

  it('draws a small Code Block, destructive for an error, and renders caller text as text', async () => {
    let plain = await row({ state: 'output-available', defaultOpen: true })
    let failed = await row({ state: 'output-error', failed: true, defaultOpen: true }, '<img src=x onerror=alert(1)>')

    assert.deepEqual(
      [...slots(plain, 'code-block'), ...slots(failed, 'code-block')].map((node) => [
        node.get('data-variant'),
        node.get('data-size'),
      ]),
      [
        ['default', 'sm'],
        ['destructive', 'sm'],
      ],
    )
    assert.equal(attributes(failed, 'button').get('data-status'), 'error')
    assert.ok(!failed.includes('<img'))
    assert.match(text(failed), /<img src=x onerror=alert\(1\)>/)
  })

  it('gives a line the trigger’s status and state: a pending approval and an approved call theirs, a denied one none', async () => {
    let line = async (options: ToolOptions) => {
      let html = await renderToString(<span mix={tool.line(options)}>Ran search_web</span>)
      return slots(html, 'trace-line')[0]
    }
    let status = async (options: ToolOptions) => (await line(options))?.get('data-status')

    assert.equal((await line({ state: 'output-denied' }))?.get('data-tool-state'), 'output-denied')
    assert.equal(await status({ state: 'approval-requested' }), 'pending')
    assert.equal(await status({ state: 'approval-responded', approved: true }), 'running')
    assert.equal(await status({ state: 'approval-responded', approved: false }), undefined)
    assert.equal(await status({ state: 'input-available', waiting: true }), 'pending')
  })
})
