// Fails on purpose in a page test/serve-examples.ts opened beside the runner's: test/phases.test.e2e.ts
// checks that its trace is kept before its context closes, and the order of the closes.
import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { probe } from '../../phases.ts'
import { serveExamples } from '../../serve-examples.ts'

const it = probe('fixture')

const html = `<!doctype html><html lang="en"><head><title>Phases</title></head>
<body><label>Code <input id="code"></label></body></html>`

const examples = async () => ({
  fetch: () => new Response(html, { headers: { 'Content-Type': 'text/html' } }),
  close() {},
})

describe('phases fixture', () => {
  it('fails an assertion in a page without JavaScript beside the runner', async (t) => {
    let { page, newPage } = await serveExamples(t, 'phases', examples)
    await page.goto('/')
    let beside = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await beside.goto('/')
    // A recorded locator combines with another recorded one: and() compares their frames.
    await beside.locator('#code').and(beside.locator('input')).fill('12')
    assert.deepEqual({ code: await beside.locator('#code').inputValue() }, { code: '123' })
  })
})
