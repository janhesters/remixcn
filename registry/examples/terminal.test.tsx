import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, tags, text } from '../../test/html.ts'
import { trace } from '#remixcn/ui/trace.tsx'

import {
  summarizeTerminal,
  Terminal,
  TerminalDemo,
  TerminalError,
  TerminalOutput,
  TerminalStates,
} from './terminal.tsx'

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

describe('Terminal', () => {
  it('renders a finished command as a closed row: a native button with the title and its output hidden below', async () => {
    let html = await renderToString(
      <div mix={trace()}>
        <Terminal command="pnpm build" exitCode={0} output="Compiled 48 modules" />
      </div>,
    )

    let trigger = attributes(html, 'slot:trace-trigger')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(
      tags(html)
        .find((tag) => tag.attributes.has('data-terminal'))
        ?.attributes.get('data-terminal'),
      'succeeded',
    )
    assert.ok(!attributes(html, 'slot:trace-line').has('data-status'))
    assert.equal(text(shown(html)), 'Ran pnpm build')
    assert.ok(text(html).includes('Compiled 48 modules'), 'the closed output stays in the page for find in page')
  })

  it('opens on the output of a running command, which says it is busy', async () => {
    let html = await renderToString(<Terminal command="pnpm dev" running output={'> dev\n> node server.ts'} />)

    assert.equal(attributes(html, 'slot:trace-trigger').get('aria-expanded'), 'true')
    assert.equal(attributes(html, 'slot:trace-line').get('data-status'), 'running')
    let content = attributes(html, 'slot:code-block-content')
    assert.equal(content.get('aria-busy'), 'true')
    assert.equal(content.get('tabindex'), '0')
    assert.ok(content.has('data-wrap'))
    assert.equal(text(html), 'Running pnpm dev (in progress)> dev\n> node server.ts')
  })

  it('stays closed while a running command has printed nothing', async () => {
    let html = await renderToString(<Terminal command="pnpm dev" running />)

    assert.equal(attributes(html, 'slot:trace-trigger').get('aria-expanded'), 'false')
    assert.equal(slots(html, 'collapsible-content').length, 0)
  })

  it('says in plain text when there is no output', async () => {
    let cases: Array<[node: RemixNode, words: string]> = [
      [<Terminal command="git add ." exitCode={0} defaultOpen />, 'No output'],
      [<Terminal command="pnpm dev" running defaultOpen />, 'Waiting for output'],
      [<Terminal command="pnpm dev" running defaultOpen emptyLabel="Starting the server" />, 'Starting the server'],
    ]
    for (let [node, words] of cases) {
      let html = await renderToString(node)
      assert.equal(tags(html, 'pre').length, 0)
      assert.ok(text(html).endsWith(words), text(html))
    }
  })

  it("shows a failure to run with the tool's error, and says failed only once", async () => {
    let html = await renderToString(<Terminal command="pnpm --version" error="command not found: pnpm" defaultOpen />)

    assert.equal(attributes(html, 'slot:trace-line').get('data-status'), 'error')
    assert.equal(slots(html, 'trace-status').length, 0)
    assert.equal(text(html), 'Failed to run pnpm --versioncommand not found: pnpm')
  })

  it('names the failed state after an exit code that the title gives as a number', async () => {
    let html = await renderToString(<Terminal command="pnpm lint" exitCode={1} />)

    assert.equal(text(shown(html)), 'pnpm lint exited with code 1 (failed)')
  })

  it('renders output as text, never as HTML', async () => {
    let html = await renderToString(
      <TerminalOutput output={'<img src=x onerror="alert(1)">\n<script>alert(2)</script>'} />,
    )

    assert.equal(tags(html, 'img').length, 0)
    assert.equal(tags(html, 'script').length, 0)
    assert.equal(text(html), '<img src=x onerror="alert(1)">\n<script>alert(2)</script>')
  })
})

describe('the Terminal examples', () => {
  it('render readable output on the server: the finished demo opens its last command', async () => {
    let html = await renderToString(<TerminalDemo />)

    let triggers = slots(html, 'trace-trigger').map((trigger) => trigger.get('aria-expanded'))
    assert.deepEqual(triggers, ['false', 'false', 'true'])
    assert.match(text(shown(html)), /Ran pnpm lintRan pnpm testRan pnpm build> acme-invoices@0\.1\.0 build/)
    assert.match(text(shown(html)), /Lint and tests pass, and the build wrote all 12 routes\.Replay/)
  })

  it('show a failed lint open on its output, and each state of a command', async () => {
    let error = text(shown(await renderToString(<TerminalError />)))
    assert.match(error, /^Ran pnpm installpnpm lint exited with code 1 \(failed\)> acme-invoices@0\.1\.0 lint/)
    assert.match(error, /Command failed with exit code 1\.\{/)

    let states = await renderToString(<TerminalStates />)
    assert.deepEqual(
      tags(states).flatMap((tag) => tag.attributes.get('data-terminal') ?? []),
      ['running', 'succeeded', 'failed', 'exited'],
    )
  })
})
