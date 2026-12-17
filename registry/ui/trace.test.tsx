import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, slots, tags, text } from '../../test/html.ts'

import { collapsible } from './collapsible.tsx'
import { trace, traceStatusLabels, traceStatusWords, traceStatuses } from './trace.tsx'

/** The tags that carry a data-slot, as name:slot, in document order. */
function slotTags(html: string) {
  return tags(html)
    .filter((tag) => tag.attributes.has('data-slot'))
    .map((tag) => `${tag.name}:${tag.attributes.get('data-slot')}`)
}

describe('trace()', () => {
  it('renders a list of lines on the elements the caller writes, without roles, and hides the icons', async () => {
    let html = await renderToString(
      <div mix={trace()}>
        <span mix={trace.line()}>
          <span mix={trace.icon()}>
            <svg />
          </span>
          <span mix={trace.title()}>Ran pnpm test</span>
          <span mix={trace.description()}>14s</span>
        </span>
      </div>,
    )

    assert.deepEqual(slotTags(html), [
      'div:trace',
      'span:trace-line',
      'span:trace-icon',
      'span:trace-title',
      'span:trace-description',
    ])
    assert.ok(!html.includes('role='))
    assert.equal(attributes(html, 'slot:trace-icon').get('aria-hidden'), 'true')
    assert.ok(!attributes(html, 'slot:trace-line').has('data-status'))
    assert.equal(text(html), 'Ran pnpm test14s')
  })

  it("renders a row's status on the element with trace({ status }), around a collapsible row whose detail is in the HTML", async () => {
    let html = await renderToString(
      <div mix={trace({ status: 'running' })}>
        <collapsible.Context>
          <button mix={[trace.trigger(), collapsible.trigger()]}>Searching the web</button>
          <div mix={[trace.content(), collapsible.panel()]}>Read example.com</div>
        </collapsible.Context>
      </div>,
    )

    assert.equal(attributes(html, 'slot:trace').get('data-status'), 'running')
    assert.deepEqual(slotTags(html), ['div:trace', 'button:trace-trigger', 'div:trace-content'])
    assert.equal(text(html), 'Searching the webRead example.com')
  })

  it('renders a status on a trigger that holds the parts of a line, and none when it sets none', async () => {
    let html = await renderToString(
      <collapsible.Context>
        <button mix={[trace.trigger({ status: 'error' }), collapsible.trigger()]}>
          <span mix={trace.title()}>pnpm lint exited with code 1</span>
        </button>
        <button mix={[trace.trigger(), collapsible.trigger()]}>
          <span mix={trace.title()}>Ran pnpm install</span>
        </button>
      </collapsible.Context>,
    )

    let [failed, done] = slots(html, 'trace-trigger')
    assert.equal(failed.get('data-status'), 'error')
    assert.equal(done.has('data-status'), false)
  })

  it('marks a status on the line, and says it in the hidden words after the title', async () => {
    for (let status of traceStatuses) {
      let html = await renderToString(
        <span mix={trace.line({ status })}>
          <span mix={trace.title()}>Build</span>
          <span mix={trace.status()}>{traceStatusWords(status)}</span>
        </span>,
      )

      assert.equal(attributes(html, 'slot:trace-line').get('data-status'), status)
      assert.deepEqual(slotTags(html), ['span:trace-line', 'span:trace-title', 'span:trace-status'])
      assert.equal(text(html), `Build (${traceStatusLabels[status]})`)
    }
    assert.deepEqual(traceStatusLabels, { running: 'in progress', error: 'failed', pending: 'not started' })
  })

  it('takes its own status words, or none when the title already says it or nothing runs', () => {
    assert.equal(traceStatusWords('error', 'needs a retry'), ' (needs a retry)')
    assert.equal(traceStatusWords('running', ''), '')
    assert.equal(traceStatusWords(undefined, 'done'), '')
    assert.equal(traceStatusWords(undefined), '')
  })

  it('renders a closed row as a native button with a chevron, and its detail in the HTML, hidden', async () => {
    let html = await renderToString(
      <collapsible.Context id="node">
        <div>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line()}>
              <span mix={trace.title()}>Ran node --version</span>
            </span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>v24.18.0</div>
        </div>
      </collapsible.Context>,
    )
    let trigger = attributes(html, 'slot:trace-trigger')
    let panel = attributes(html, 'slot:trace-content')

    assert.deepEqual(slotTags(html), [
      'button:trace-trigger',
      'span:trace-line',
      'span:trace-title',
      'div:trace-content',
    ])
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('id'), 'node-trigger')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(panel.get('id'), 'node-panel')
    assert.equal(panel.get('hidden'), '')
    assert.ok(html.includes('v24.18.0'))
    assert.ok(!shown(html).includes('v24.18.0'))
  })

  it('renders an open row with its detail shown, and lets open win over defaultOpen', async () => {
    let html = await renderToString(
      <div>
        <collapsible.Context id="open" defaultOpen>
          <div>
            <button mix={[trace.trigger(), collapsible.trigger()]}>
              <span mix={trace.line()}>
                <span mix={trace.title()}>Ran node --version</span>
              </span>
            </button>
            <div mix={[trace.content(), collapsible.panel()]}>v24.18.0</div>
          </div>
        </collapsible.Context>
        <collapsible.Context open={false} defaultOpen>
          <div>
            <button mix={[trace.trigger(), collapsible.trigger()]}>
              <span mix={trace.line()}>
                <span mix={trace.title()}>Ran pnpm --version</span>
              </span>
            </button>
            <div mix={[trace.content(), collapsible.panel()]}>10.33.4</div>
          </div>
        </collapsible.Context>
      </div>,
    )
    let [first, second] = slots(html, 'trace-trigger')

    assert.equal(first.get('aria-expanded'), 'true')
    assert.equal(first.get('aria-controls'), 'open-panel')
    assert.ok(shown(html).includes('v24.18.0'))
    assert.equal(second.get('aria-expanded'), 'false')
    assert.ok(!shown(html).includes('10.33.4'))
  })

  it("keeps the caller's own attributes and slot names, and disables a row natively", async () => {
    let html = await renderToString(
      <div id="steps" aria-label="Steps" data-slot="steps" mix={trace()}>
        <collapsible.Context disabled>
          <div data-test="row">
            <button aria-describedby="why" mix={[trace.trigger(), collapsible.trigger()]}>
              <span data-test="line" mix={trace.line()}>
                <span mix={trace.title()}>Ran pnpm test</span>
              </span>
            </button>
            <div class="detail" mix={[trace.content(), collapsible.panel()]} />
          </div>
        </collapsible.Context>
      </div>,
    )

    assert.equal(attributes(html, 'slot:steps').get('id'), 'steps')
    assert.equal(attributes(html, 'slot:steps').get('aria-label'), 'Steps')
    assert.ok(attributes(html, 'slot:trace-trigger').has('disabled'))
    assert.equal(attributes(html, 'slot:trace-trigger').get('aria-describedby'), 'why')
    assert.equal(attributes(html, 'slot:trace-line').get('data-test'), 'line')
    assert.ok(attributes(html, 'slot:trace-content').get('class')?.split(' ').includes('detail'))
  })

  it('keeps a native link or button that wraps a line as it is', async () => {
    let html = await renderToString(
      <div mix={trace()}>
        <a href="https://example.com/docs" target="_blank" rel="noreferrer">
          <span mix={trace.line()}>
            <span mix={trace.title()}>Read the docs</span>
          </span>
        </a>
        <button type="button" aria-haspopup="dialog">
          <span mix={trace.line()}>
            <span mix={trace.title()}>Searched the web</span>
          </span>
        </button>
      </div>,
    )

    assert.equal(attributes(html, 'a').get('href'), 'https://example.com/docs')
    assert.equal(attributes(html, 'a').get('target'), '_blank')
    assert.equal(attributes(html, 'button').get('type'), 'button')
    assert.equal(attributes(html, 'button').get('aria-haspopup'), 'dialog')
  })

  it('renders no live region on the server, where no status changes, so nothing is read on load', async () => {
    let html = await renderToString(
      <div mix={trace({ announce: true })}>
        <span mix={trace.line({ status: 'running' })}>
          <span mix={trace.title()}>Running pnpm build</span>
          <span mix={trace.status()}>{traceStatusWords('running')}</span>
        </span>
      </div>,
    )

    assert.deepEqual(slots(html, 'trace-announcer'), [])
    assert.ok(!html.includes('aria-live'))
    assert.ok(!attributes(html, 'slot:trace').has('announce'))
    assert.equal(text(html), 'Running pnpm build (in progress)')
  })
})
