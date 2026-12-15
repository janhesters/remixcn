import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, text } from '../../test/html.ts'
import { serverHtml } from '../../test/mixin-mount.tsx'
import { collapsible } from '../ui/collapsible.tsx'
import {
  isSafeFrameHref,
  parseStack,
  parseStackFrame,
  stackFrameLabel,
  stackTrace,
  stackTraceTitle,
} from './stack-trace-mixins.ts'

const stack = `TypeError: Cannot read properties of undefined (reading 'total')
    at formatInvoice (app/lib/billing.ts:42:31)
    at async loadInvoice (app/lib/billing.ts:12:5)
    at app/routes/invoices.tsx:8:3
    at renderComponent (node_modules/@remix-run/component/dist/runtime.js:812:18)
    at Module._compile (node:internal/modules/cjs/loader:1554:14)`

describe('parseStack', () => {
  it("reads V8's frames, with and without a function, and marks dependencies and the runtime as framework frames", () => {
    let { error, frames } = parseStack(stack)

    assert.equal(error, "TypeError: Cannot read properties of undefined (reading 'total')")
    assert.deepEqual(
      frames.map((frame) => [frame.name, frame.file, frame.line, frame.column, frame.internal]),
      [
        ['formatInvoice', 'app/lib/billing.ts', 42, 31, false],
        ['loadInvoice', 'app/lib/billing.ts', 12, 5, false],
        [undefined, 'app/routes/invoices.tsx', 8, 3, false],
        ['renderComponent', 'node_modules/@remix-run/component/dist/runtime.js', 812, 18, true],
        ['Module._compile', 'node:internal/modules/cjs/loader', 1554, 14, true],
      ],
    )
  })

  it("reads Firefox's and Safari's frames, URLs with ports, and Windows line endings", () => {
    let { error, frames } = parseStack(
      'TypeError: total is undefined\r\nformatInvoice@http://localhost:4440/app/lib/billing.ts:42:31\r\n@http://localhost:4440/app/entry.ts:3:1',
    )

    assert.equal(error, 'TypeError: total is undefined')
    assert.deepEqual(
      frames.map((frame) => [frame.name, frame.file, frame.line]),
      [
        ['formatInvoice', 'http://localhost:4440/app/lib/billing.ts', 42],
        [undefined, 'http://localhost:4440/app/entry.ts', 3],
      ],
    )
  })

  it('keeps a message over several lines as the error, and a line in no known form as a frame of text', () => {
    let { error, frames } = parseStack(
      'Error: Seed failed\n  2 fixtures have no profile\n    at seedUsers (db/seed.ts:27:34)\n    ... 4 more',
    )

    assert.equal(error, 'Error: Seed failed\n2 fixtures have no profile')
    assert.deepEqual(frames.at(-1), { text: '... 4 more', internal: false })
  })

  it("reads a stack that starts with its frames, as Firefox's and Safari's error.stack does, with an empty error", () => {
    let { error, frames } = parseStack(
      'seedUsers@http://localhost:4520/db/seed.ts:27:34\nglobal code@http://localhost:4520/db/seed.ts:51:9\n',
    )

    assert.equal(error, '')
    assert.deepEqual(
      frames.map((frame) => [frame.name, frame.line]),
      [
        ['seedUsers', 27],
        ['global code', 51],
      ],
    )
  })

  it("reads Safari's and Firefox's names with spaces, but keeps a message that ends in a source location as the error", () => {
    let { error, frames } = parseStack(
      [
        'Error: Could not read revision @ https://example.test/source.ts:8:3',
        'TypeError: Load failed: config@https://example.test/config.ts:2:1',
        'module code@https://example.test/entry.ts:4:1',
        'setTimeout handler*retry@https://example.test/source.ts:20:5',
        'global code@https://example.test/entry.ts:9:2',
      ].join('\n'),
    )

    assert.equal(
      error,
      'Error: Could not read revision @ https://example.test/source.ts:8:3\nTypeError: Load failed: config@https://example.test/config.ts:2:1',
    )
    assert.deepEqual(
      frames.map((frame) => [frame.name, frame.file, frame.line]),
      [
        ['module code', 'https://example.test/entry.ts', 4],
        ['setTimeout handler*retry', 'https://example.test/source.ts', 20],
        ['global code', 'https://example.test/entry.ts', 9],
      ],
    )
  })

  it("reads the engine's own frames as framework frames, also when one comes first", () => {
    let v8 = parseStack(
      'SyntaxError: Unexpected end of JSON input\n    at JSON.parse (<anonymous>)\n    at load (a.ts:1:2)',
    )
    let safari = parseStack('parse@[native code]\nload@http://localhost/a.ts:1:2')

    assert.equal(v8.error, 'SyntaxError: Unexpected end of JSON input')
    assert.deepEqual(v8.frames[0], { text: 'at JSON.parse (<anonymous>)', name: 'JSON.parse', internal: true })
    assert.equal(safari.error, '')
    assert.deepEqual(safari.frames[0], { text: 'parse@[native code]', name: 'parse', internal: true })
    assert.equal(safari.frames[1]?.internal, false)
  })

  it('reads a message without frames as the error alone', () => {
    assert.deepEqual(parseStack('command not found: pnpm'), { error: 'command not found: pnpm', frames: [] })
  })

  it('names a frame by its function and place, or by its text when it has none', () => {
    assert.equal(stackFrameLabel(parseStackFrame('at main (db/seed.ts:51:9)')!), 'main in db/seed.ts:51')
    assert.equal(stackFrameLabel(parseStackFrame('at db/seed.ts:51:9')!), 'db/seed.ts:51')
    assert.equal(stackFrameLabel({ text: '... 4 more', internal: false }), '... 4 more')
  })
})

describe('isSafeFrameHref', () => {
  it('lets pages, fragments and editor links through, and stops script URLs, also with case and whitespace tricks', () => {
    for (let href of [
      '#app/lib/billing.ts:42',
      '/files/billing.ts',
      'files/billing.ts',
      'https://example.com/x',
      'vscode://file/x.ts:4',
      'file:///home/ada/app/x.ts',
      'javascript-notes.md',
    ]) {
      assert.ok(isSafeFrameHref(href), href)
    }
    for (let href of [
      'javascript:alert(1)',
      ' JavaScript:alert(1)',
      'java\tscript:alert(1)',
      'data:text/html,x',
      'vbscript:x',
    ]) {
      assert.ok(!isSafeFrameHref(href), href)
    }
  })

  it('stops a script URL behind the control characters a browser trims from a URL', () => {
    for (let href of [
      '\u0000javascript:alert(1)',
      '\u0001javascript:alert(1)',
      '\u001fdata:text/html,x',
      '\u000bvbscript:x',
      '\u0008java\u000ascript:alert(1)',
    ]) {
      assert.ok(!isSafeFrameHref(href), JSON.stringify(href))
    }
  })
})

describe('stackTraceTitle', () => {
  it("says the error's first line, the given error in place of the stack's, or only that it failed", () => {
    assert.equal(stackTraceTitle(stack), "Failed: TypeError: Cannot read properties of undefined (reading 'total')")
    assert.equal(stackTraceTitle('Error: Seed failed\n  2 fixtures\n    at a (b.ts:1:2)'), 'Failed: Error: Seed failed')
    let safari = 'seedUsers@http://localhost:4520/db/seed.ts:27:34\n'
    assert.equal(stackTraceTitle(safari), 'Failed')
    assert.equal(stackTraceTitle(safari, { error: ' TypeError: x ' }), 'Failed: TypeError: x')
    assert.equal(stackTraceTitle(safari, { labels: { failed: 'Fehlgeschlagen' } }), 'Fehlgeschlagen')
  })
})

describe('stackTrace mixins on the server', () => {
  it("render the brief's closed row, whose frames stay in the HTML, hidden", async () => {
    let html = await serverHtml(
      <div>
        <collapsible.Context>
          <button mix={[stackTrace.trigger(), collapsible.trigger()]}>TypeError</button>
          <ol mix={collapsible.panel()}>
            <li>formatInvoice in app/lib/billing.ts:42</li>
          </ol>
        </collapsible.Context>
      </div>,
    )
    let trigger = attributes(html, 'button')

    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(trigger.get('data-slot'), 'stack-trace-trigger')
    assert.ok(attributes(html, 'ol').has('hidden'))
    assert.ok(text(html).includes('formatInvoice in app/lib/billing.ts:42'))
    assert.equal(text(shown(html)), 'TypeError')
  })
})
