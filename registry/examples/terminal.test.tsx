import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { shown, slots, tags, text } from '../../test/html.ts'

import { TerminalDemo, TerminalError, TerminalStates } from './terminal.tsx'

describe('the Terminal examples', () => {
  it('render readable output on the server: the finished demo opens its last command', async () => {
    let html = await renderToString(<TerminalDemo />)

    let triggers = slots(html, 'trace-trigger').map((trigger) => trigger.get('aria-expanded'))
    assert.deepEqual(triggers, ['false', 'false', 'true'])
    assert.match(text(shown(html)), /Ran pnpm lintRan pnpm testRan pnpm build> acme-invoices@0\.1\.0 build/)
    assert.match(text(shown(html)), /Lint and tests pass, and the build wrote all 12 routes\.Replay/)
    assert.ok(text(html).includes('> acme-invoices@0.1.0 lint'), 'closed output stays in the page for find in page')
  })

  it('show a failed lint open on its output, and each state of a command', async () => {
    let error = text(shown(await renderToString(<TerminalError />)))
    assert.match(error, /^Ran pnpm installpnpm lint exited with code 1 \(failed\)> acme-invoices@0\.1\.0 lint/)
    assert.match(error, /Command failed with exit code 1\./)

    let states = await renderToString(<TerminalStates />)
    assert.deepEqual(
      tags(states).flatMap((tag) => tag.attributes.get('data-terminal') ?? []),
      ['running', 'succeeded', 'failed', 'exited'],
    )
    assert.deepEqual(
      slots(states, 'trace-trigger').map((trigger) => trigger.get('aria-expanded')),
      ['true', 'true', 'true', 'false'],
    )
    assert.match(
      text(shown(states)),
      /^Running pnpm dev \(in progress\)> acme-invoices@0\.1\.0 dev\n> node --watch server\.tsRan git add app\/invoicesNo outputFailed to run pnpm --versioncommand not found: pnpmpnpm typecheck exited with code 2 \(failed\)/,
    )
    assert.equal(
      tags(states).filter((tag) => tag.attributes.get('aria-busy') === 'true').length,
      1,
      'only the running output is busy',
    )
  })
})
