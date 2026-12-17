import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, text } from '../../test/html.ts'

import { ToolDemo, ToolInputOutput, ToolLine, ToolStates } from './tool.tsx'

describe('ToolLine', () => {
  it('says the verb and the action, and a running, failed or waiting state in hidden status words', async () => {
    let running = await renderToString(
      <ToolLine part={{ state: 'input-available', action: 'bun run test' }} streaming />,
    )
    let failed = await renderToString(<ToolLine part={{ state: 'input-available', action: 'bun run test' }} />)
    let approval = await renderToString(
      <ToolLine part={{ state: 'approval-requested', action: 'bun run deploy:preview' }} />,
    )
    let denied = await renderToString(<ToolLine part={{ state: 'output-denied', action: 'rm -rf dist' }} />)

    assert.equal(text(running), 'Running bun run test (in progress)')
    assert.equal(text(failed), 'Failed to run bun run test (failed)')
    assert.equal(text(approval), 'Waiting for approval to run bun run deploy:preview (not started)')
    assert.equal(text(denied), 'Denied rm -rf dist')
    assert.deepEqual(
      [running, failed, denied].map((html) => attributes(html, 'slot:trace-line').get('data-status')),
      ['running', 'error', undefined],
    )
    assert.equal(attributes(running, 'slot:trace-line').get('data-tool-state'), 'input-available')
  })

  it('takes other verbs, such as for a tool that is no command, and renders caller text as text', async () => {
    let called = await renderToString(
      <ToolLine part={{ state: 'output-available', action: 'lookupInvoice' }} verbs={{ done: 'Called' }} />,
    )
    let markup = await renderToString(<ToolLine part={{ state: 'output-available', action: '<b>cat</b>' }} />)

    assert.equal(text(called), 'Called lookupInvoice')
    assert.ok(!markup.includes('<b>'))
    assert.equal(text(markup), 'Ran <b>cat</b>')
  })
})

describe('the Tool examples on the server', () => {
  it('render each state as a row: a line alone with nothing to show, and a closed trigger with a result', async () => {
    let html = await renderToString(<ToolStates />)
    let lines = slots(html, 'trace-line')

    assert.deepEqual(
      lines.map((line) => [line.get('data-tool-state'), line.get('data-status')]),
      [
        ['output-available', undefined],
        ['output-error', 'error'],
        ['output-denied', undefined],
        ['input-available', 'running'],
        ['approval-requested', 'pending'],
        ['input-available', 'pending'],
      ],
    )
    assert.deepEqual(
      slots(html, 'tool-trigger').map((button) => button.get('aria-expanded')),
      ['false', 'false'],
    )
    assert.match(text(html), /Command timed out after 120 seconds\./)
    assert.doesNotMatch(shown(html), /Command timed out/)
  })

  it('opens the input and output row from the start, each block under its label', async () => {
    let html = await renderToString(<ToolInputOutput />)

    assert.equal(attributes(html, 'slot:tool-trigger').get('aria-expanded'), 'true')
    assert.deepEqual(
      slots(html, 'code-block').map((block) => block.get('data-variant')),
      ['default', 'default'],
    )
    assert.match(text(shown(html)), /Input\{\s+"number": "2026-114"\s+\}Output/)
  })

  it('renders the demo with only its button before the browser runs it', async () => {
    let html = await renderToString(<ToolDemo />)

    // The page's hydration data follows in a script.
    assert.equal(text(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'Send message')
  })
})
