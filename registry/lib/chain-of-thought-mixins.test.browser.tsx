import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { trace } from '../ui/trace.tsx'
import { chainOfThought, chainOfThoughtStatusWords } from './chain-of-thought-mixins.ts'
import type { ChainOfThoughtStatus } from './chain-of-thought-mixins.ts'

// Browser tests run without theme.css, so the element sets the tokens the
// tests measure. Without --duration-normal, the panels move in 0s.
const tokens =
  '--spacing: 4px; --muted-foreground: rgb(100, 100, 100); --destructive: rgb(200, 0, 0); --secondary: rgb(240, 240, 240); --muted: rgb(230, 230, 230)'

type Act = (fn: () => unknown) => Promise<void>

async function settle(act: Act) {
  for (let i = 0; i < 3; i++) await act(() => new Promise((resolve) => requestAnimationFrame(resolve)))
}

/** Waits for the live region, whose announcer writes in a task. */
async function spoken(act: Act) {
  for (let i = 0; i < 2; i++) await act(() => new Promise((resolve) => setTimeout(resolve)))
}

function find<Node extends HTMLElement = HTMLElement>(root: ParentNode, selector: string) {
  let found = root.querySelector<Node>(selector)
  if (!found) throw new Error(`No ${selector}`)
  return found
}

const context = (defaultOpen: boolean) => (element: RemixNode) => (
  <collapsible.Context id="research" defaultOpen={defaultOpen}>
    {element}
  </collapsible.Context>
)

function line(label: string, status?: ChainOfThoughtStatus) {
  return (
    <span mix={trace.line()}>
      <span mix={trace.title()}>{label}</span>
      <span mix={trace.status()}>{chainOfThoughtStatusWords(status)}</span>
    </span>
  )
}

function summary({
  run,
  step,
  announce,
}: { run?: ChainOfThoughtStatus; step?: ChainOfThoughtStatus; announce?: boolean } = {}) {
  return (
    <div style={tokens} mix={chainOfThought({ status: run, announce })}>
      <button mix={[chainOfThought.header(), collapsible.trigger()]}>{line('Research', run)}</button>
      <ol mix={[chainOfThought.content(), collapsible.panel()]}>
        <li mix={chainOfThought.step({ status: 'done' })}>{line('Read the build log')}</li>
        <li mix={chainOfThought.step({ status: step })}>
          <collapsible.Context>
            <button mix={[trace.trigger(), collapsible.trigger()]}>{line('Search the web', step)}</button>
            <div mix={[trace.content(), collapsible.panel()]}>docs.example.com</div>
          </collapsible.Context>
        </li>
      </ol>
    </div>
  )
}

const header = '[data-slot="chain-of-thought-header"]'

describe('chainOfThought on plain elements', () => {
  it("hydrates the server's button and list in place, then opens and closes them, keeping a step's own state", async (t) => {
    let mount = await mountMixins(t, summary(), { within: context(true), server: true })
    let button = find<HTMLButtonElement>(mount.element, header)
    let steps = find(mount.element, 'ol')
    let search = find<HTMLButtonElement>(steps, 'button')

    assert.equal(button.getAttribute('aria-expanded'), 'true')
    await mount.act(() => search.click())
    assert.equal(search.getAttribute('aria-expanded'), 'true')
    assert.equal(button.getAttribute('aria-expanded'), 'true', "a step's change leaves the summary open")

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.ok(steps.hidden)
    assert.ok(steps.isConnected, 'the steps stay in the document')
    assert.equal(search.getAttribute('aria-expanded'), 'true')

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.ok(!steps.hidden)
  })

  it('announces each change with an event that bubbles, and keeps the state a listener cancels', async (t) => {
    let cancel = true
    let changes: boolean[] = []
    let mount = await mountMixins(t, summary(), {
      within: (element) => (
        <div
          mix={onCollapsibleChange((event) => {
            changes.push(event.open)
            if (cancel) event.preventDefault()
          })}
        >
          {context(true)(element)}
        </div>
      ),
    })
    let button = find<HTMLButtonElement>(mount.element, header)

    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'true')

    cancel = false
    await mount.act(() => button.click())
    await settle(mount.act)
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.deepEqual(changes, [false, false])
  })

  it("colors a failed run's and step's lines, and leaves the other steps alone", async (t) => {
    let mount = await mountMixins(t, summary({ run: 'error', step: 'error' }), { within: context(true) })
    let colors = [...mount.element.querySelectorAll('[data-slot="trace-line"]')].map(
      (node) => getComputedStyle(node).color,
    )

    assert.deepEqual(colors, ['rgb(200, 0, 0)', 'rgb(100, 100, 100)', 'rgb(200, 0, 0)'])
    assert.equal(mount.element.dataset.status, 'error')

    await mount.update({ element: summary({ run: 'done', step: 'done' }) })
    assert.ok(!mount.element.hasAttribute('data-status'))
    assert.equal(mount.element.querySelectorAll('[data-status]').length, 0)
  })

  it('reads a change of status of the summary and of a step through one polite region with announce', async (t) => {
    let mount = await mountMixins(t, summary({ run: 'running', step: 'running', announce: true }), {
      within: context(true),
    })
    let region = find(mount.element, '[role="status"]')
    await spoken(mount.act)
    assert.equal(region.textContent, '', 'nothing is read on the first render')

    await mount.update({ element: summary({ run: 'running', step: 'error', announce: true }) })
    await spoken(mount.act)
    assert.match(region.textContent ?? '', /Search the web \(failed\)/)

    await mount.update({ element: summary({ run: 'error', step: 'error', announce: true }) })
    await spoken(mount.act)
    assert.match(region.textContent ?? '', /Research \(failed\)/)
    assert.equal(mount.element.querySelectorAll('[role="status"]').length, 1)
  })

  it('lays the steps out evenly without markers, and wraps results that are wider than the row', async (t) => {
    let mount = await mountMixins(t, summary(), { within: context(true) })
    let steps = find(mount.element, 'ol')
    let [first, second] = [...steps.children].map((node) => node.getBoundingClientRect())

    assert.equal(getComputedStyle(steps).listStyleType, 'none')
    assert.equal(Math.round(second.top - first.bottom), 8)
    assert.equal(Math.round(first.top - steps.getBoundingClientRect().top), 0)

    let results = await mountMixins(
      t,
      <div style={`${tokens}; width: 120px`} mix={chainOfThought.searchResults()}>
        <span mix={chainOfThought.searchResult()}>docs.example.com</span>
        <span mix={chainOfThought.searchResult()}>scripts/optimize-the-images-of-every-page.ts</span>
      </div>,
    )
    let [docs, file] = [...results.element.children]
    assert.ok(file.getBoundingClientRect().top >= docs.getBoundingClientRect().bottom)
    assert.ok(results.element.scrollWidth <= 120)
    assert.equal(getComputedStyle(docs).backgroundColor, 'rgb(240, 240, 240)', 'a secondary badge')
  })

  it('keeps an image inside its frame, with its caption under it', async (t) => {
    let mount = await mountMixins(
      t,
      <figure style={`${tokens}; width: 200px`} mix={chainOfThought.image()}>
        <div mix={chainOfThought.imageFrame()}>
          <svg width="600" height="30" viewBox="0 0 600 30" role="img" aria-label="Deploy time" />
        </div>
        <figcaption mix={chainOfThought.imageCaption()}>Each deploy</figcaption>
      </figure>,
    )
    let frame = find(mount.element, 'div').getBoundingClientRect()

    assert.ok(find(mount.element, 'svg').getBoundingClientRect().right <= frame.right)
    assert.ok(find(mount.element, 'figcaption').getBoundingClientRect().top >= frame.bottom)
    assert.equal(getComputedStyle(mount.element).marginInlineStart, '0px')
  })
})
