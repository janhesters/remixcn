import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, tags, text } from '../../test/html.ts'

import {
  isSafeFrameHref,
  parseStack,
  parseStackFrame,
  StackTrace,
  StackTraceDemo,
  stackFrameLabel,
} from './stack-trace.tsx'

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

describe('StackTrace', () => {
  it('renders a failed row that says the error once, with your frames first and the framework frames folded', async () => {
    let html = await renderToString(<StackTrace stack={stack} defaultOpen />)
    let line = attributes(html, 'slot:trace-line')

    assert.equal(line.get('data-status'), 'error')
    assert.ok(text(html).startsWith("Failed: TypeError: Cannot read properties of undefined (reading 'total')"))
    assert.equal(slots(html, 'trace-status').length, 0, 'the title says it failed, so no status words follow')
    assert.ok(text(html).includes('formatInvoice in app/lib/billing.ts:42'))
    assert.ok(text(html).includes('app/routes/invoices.tsx:8'))
    assert.ok(text(html).includes('2 framework frames'))
    assert.ok(!text(shown(html)).includes('renderComponent'), 'the framework frames stay closed')
    assert.equal(tags(html, 'a').length, 0)
  })

  it('links the frames its owner gives a link, and leaves a script link as text', async () => {
    let html = await renderToString(
      <StackTrace
        stack={stack}
        defaultOpen
        frameHref={(frame) =>
          frame.name === 'formatInvoice'
            ? `#${frame.file}:${frame.line}`
            : frame.name === 'loadInvoice'
              ? '\u0001javascript:alert(1)'
              : 'javascript:alert(1)'
        }
      />,
    )

    assert.deepEqual(
      tags(html, 'a').map((tag) => tag.attributes.get('href')),
      ['#app/lib/billing.ts:42'],
    )
  })

  it('renders stack text as text, never as markup', async () => {
    let html = await renderToString(
      <StackTrace stack={'Error: <img src=x onerror=alert(1)>\n    at <b>x</b> (a.ts:1:2)'} defaultOpen />,
    )

    assert.ok(!html.includes('<img'))
    assert.ok(!html.includes('<b>'))
  })

  it('says only "Failed" for a stack without its error, and leaves the empty error out', async () => {
    let html = await renderToString(
      <StackTrace stack={'seedUsers@http://localhost:4520/db/seed.ts:27:34\n'} defaultOpen />,
    )

    assert.ok(text(html).startsWith('FailedseedUsers in'))
    assert.equal(tags(html, 'p').length, 0)
  })

  it('takes the error apart from the stack, in place of the lines before its frames', async () => {
    let firefox = await renderToString(
      <StackTrace
        stack={'seedUsers@http://localhost:4520/db/seed.ts:27:34\n'}
        error="TypeError: profile is undefined"
        defaultOpen
      />,
    )
    let v8 = await renderToString(<StackTrace stack={stack} error="TypeError: total is undefined" defaultOpen />)

    assert.ok(
      text(firefox).startsWith('Failed: TypeError: profile is undefinedTypeError: profile is undefinedseedUsers'),
    )
    assert.ok(text(v8).startsWith('Failed: TypeError: total is undefinedTypeError: total is undefinedformatInvoice'))
    assert.ok(!text(v8).includes('reading'), 'the given error replaces the one in the stack')
  })

  it('takes translated labels', async () => {
    let html = await renderToString(
      <StackTrace
        stack={stack}
        defaultOpen
        labels={{ failed: 'Fehlgeschlagen', frameworkFrames: (count) => `${count} Framework-Frames` }}
      />,
    )

    assert.ok(text(html).startsWith('Fehlgeschlagen: TypeError'))
    assert.ok(text(html).includes('2 Framework-Frames'))
  })

  it('renders the demo with only its button before the browser runs it', async () => {
    let html = await renderToString(<StackTraceDemo />)

    // The page's hydration data follows in a script.
    assert.equal(text(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'Send message')
  })
})
