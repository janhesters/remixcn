import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, tags, text } from '../../test/html.ts'

import { StackTraceDemo, StackTraceDetail, StackTraceFrames } from './stack-trace.tsx'

const stack = `TypeError: Cannot read properties of undefined (reading 'total')
    at formatInvoice (app/lib/billing.ts:42:31)
    at async loadInvoice (app/lib/billing.ts:12:5)
    at app/routes/invoices.tsx:8:3
    at renderComponent (node_modules/@remix-run/component/dist/runtime.js:812:18)
    at Module._compile (node:internal/modules/cjs/loader:1554:14)`

describe('Stack Trace', () => {
  it('renders a failed row that says the error, with your frames first and the framework frames folded', async () => {
    let html = (await renderToString(<StackTraceFrames />)).replace(/<script[\s\S]*?<\/script>/g, '')
    let error = "TypeError: Cannot read properties of undefined (reading 'total')"

    assert.equal(attributes(html, 'slot:trace-line').get('data-status'), 'error')
    assert.equal(slots(html, 'trace-status').length, 0, 'the title says it failed, so no status words follow')
    assert.equal(
      text(shown(html)),
      `Failed: ${error}${error}formatInvoice in app/lib/billing.ts:42InvoiceRow in app/ui/public/invoice-row.tsx:183 framework frames`,
    )
    assert.ok(text(html).includes('at renderComponent'), 'the closed framework frames stay in the HTML')
  })

  it('links the frames its owner gives a link, and leaves a script link as text', async () => {
    let html = await renderToString(
      <StackTraceDetail
        stack={stack}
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
      <StackTraceDetail stack={'Error: <img src=x onerror=alert(1)>\n    at <b>x</b> (a.ts:1:2)'} />,
    )

    assert.ok(!html.includes('<img'))
    assert.ok(!html.includes('<b>'))
  })

  it('leaves an empty error out, and takes the error apart from the stack', async () => {
    let frames = 'seedUsers@http://localhost:4520/db/seed.ts:27:34\n'
    let without = await renderToString(<StackTraceDetail stack={frames} />)
    let firefox = await renderToString(<StackTraceDetail stack={frames} error="TypeError: profile is undefined" />)
    let v8 = await renderToString(<StackTraceDetail stack={stack} error="TypeError: total is undefined" />)

    assert.equal(tags(without, 'p').length, 0)
    assert.ok(text(firefox).startsWith('TypeError: profile is undefinedseedUsers in'))
    assert.ok(text(v8).startsWith('TypeError: total is undefinedformatInvoice in'))
    assert.ok(!text(v8).includes('reading'), 'the given error replaces the one in the stack')
  })

  it('takes translated labels', async () => {
    let html = await renderToString(
      <StackTraceDetail stack={stack} labels={{ frameworkFrames: (count) => `${count} Framework-Frames` }} />,
    )

    assert.ok(text(html).includes('2 Framework-Frames'))
  })

  it('renders the demo with only its button before the browser runs it', async () => {
    let html = await renderToString(<StackTraceDemo />)

    // The page's hydration data follows in a script.
    assert.equal(text(html.replace(/<script[\s\S]*?<\/script>/g, '')), 'Send message')
  })
})
