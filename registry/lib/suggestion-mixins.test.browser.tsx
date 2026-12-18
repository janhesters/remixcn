import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { onSuggestionSelect, suggestion, suggestions } from './suggestion-mixins.tsx'
import type { SuggestionSelectEvent } from './suggestion-mixins.tsx'

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(resolve))
}

async function frames(count: number) {
  for (let index = 0; index < count; index++) await nextFrame()
}

const prompts = ['Add a dark mode toggle', 'Fix the failing build', 'Write tests for the form', 'Add a loading state']

const look = button({ variant: 'outline', size: 'sm' })

/** A row, or a form, that hears the suggestions inside it. */
const heardBy = (listener: (event: SuggestionSelectEvent) => void) => (element: RemixNode) => (
  <div mix={onSuggestionSelect(listener)}>{element}</div>
)

describe('suggestion() on a plain button', () => {
  it("hydrates the server's disabled button in place and announces each press with its suggestion", async (t) => {
    let picked: string[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={[look, suggestion('Fix the build')]} />, {
      server: true,
      within: heardBy((event) => void picked.push(event.suggestion)),
    })
    await mount.act(settle)

    assert.equal(mount.container.querySelectorAll('button').length, 1)
    assert.equal(mount.element.disabled, false)
    await mount.act(() => mount.element.click())
    await mount.update({ element: <button mix={[look, suggestion('Ship it')]} /> })
    await mount.act(() => mount.element.click())
    assert.deepEqual(picked, ['Fix the build', 'Ship it'])
    assert.equal(mount.element.value, 'Ship it')
  })

  it('announces nothing for a click you canceled or while it is disabled but focusable', async (t) => {
    let heard = 0
    let within = heardBy(() => void heard++)
    let canceled = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[look, suggestion('Ship it'), on('click', (event) => event.preventDefault())]} />,
      { within },
    )
    let waiting = await mountMixins<HTMLButtonElement>(
      t,
      <button disabled mix={[button({ focusableWhenDisabled: true }), suggestion('Ship it')]} />,
      { within },
    )
    await canceled.act(settle)
    await waiting.act(settle)

    assert.equal(waiting.element.disabled, false)
    assert.equal(waiting.element.getAttribute('aria-disabled'), 'true')
    await canceled.act(() => canceled.element.click())
    await waiting.act(() => waiting.element.click())
    assert.equal(heard, 0)
  })

  it('sends its form as type="submit", unless a listener cancels the event to send it itself', async (t) => {
    let sent: string[] = []
    let cancel = false
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="submit" name="prompt" mix={[look, suggestion('Fix the build')]} />,
      {
        within: (element) => (
          <form
            mix={[
              onSuggestionSelect((event) => {
                if (cancel) event.preventDefault()
              }),
              on('submit', (event) => {
                event.preventDefault()
                sent.push(String(new FormData(event.currentTarget, event.submitter).get('prompt')))
              }),
            ]}
          >
            {element}
          </form>
        ),
      },
    )
    await mount.act(settle)

    await mount.act(() => mount.element.click())
    cancel = true
    await mount.act(() => mount.element.click())
    assert.deepEqual(sent, ['Fix the build'])
  })
})

describe('suggestions() on a plain div', () => {
  it('fades the end with more to show as the row scrolls, in either text direction', async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let mount = await mountMixins(
        t,
        <div mix={suggestions()}>
          {prompts.map((prompt) => (
            <button key={prompt} mix={[look, suggestion(prompt)]}>
              {prompt}
            </button>
          ))}
        </div>,
        {
          within: (element) => (
            <div dir={dir} style={{ width: '12rem', '--spacing': '0.25rem' }}>
              {element}
            </div>
          ),
        },
      )
      await mount.act(() => frames(2))
      let row = mount.element

      assert.ok(row.scrollWidth > row.clientWidth, `${dir}: the row overflows`)
      assert.equal(row.getAttribute('data-scrollable'), 'end', dir)
      row.scrollLeft = (dir === 'rtl' ? -1 : 1) * 40
      await mount.act(() => frames(2))
      assert.equal(row.getAttribute('data-scrollable'), 'start end', dir)
      row.scrollLeft = (dir === 'rtl' ? -1 : 1) * row.scrollWidth
      await mount.act(() => frames(2))
      assert.equal(row.getAttribute('data-scrollable'), 'start', dir)
      assert.notEqual(getComputedStyle(row).maskImage, 'none', dir)
    }
  })

  it('drops the fade once every suggestion fits', async (t) => {
    let row = (shown: string[]) => (
      <div mix={suggestions()}>
        {shown.map((prompt) => (
          <button key={prompt} mix={[look, suggestion(prompt)]}>
            {prompt}
          </button>
        ))}
      </div>
    )
    let mount = await mountMixins(t, row(prompts), {
      within: (element) => <div style={{ width: '20rem', '--spacing': '0.25rem' }}>{element}</div>,
    })
    await mount.act(() => frames(2))
    assert.equal(mount.element.getAttribute('data-scrollable'), 'end')

    await mount.update({ element: row(prompts.slice(0, 1)) })
    await mount.act(() => frames(2))
    assert.equal(mount.element.hasAttribute('data-scrollable'), false)
    assert.equal(getComputedStyle(mount.element).maskImage, 'none')
  })

  it('lets go of the fade when it is removed from a row that stays, and measures it again once it comes back', async (t) => {
    for (let dir of ['ltr', 'rtl'] as const) {
      let row = (mixed: boolean) => (
        <div mix={mixed ? suggestions() : undefined} style={{ display: 'flex', overflowX: 'auto' }}>
          {prompts.map((prompt) => (
            <button key={prompt} mix={[look, suggestion(prompt)]}>
              {prompt}
            </button>
          ))}
        </div>
      )
      let mount = await mountMixins(t, row(true), {
        within: (element) => (
          <div dir={dir} style={{ width: '12rem', '--spacing': '0.25rem' }}>
            {element}
          </div>
        ),
      })
      await mount.act(() => frames(2))
      let host = mount.element
      assert.equal(host.getAttribute('data-scrollable'), 'end', dir)

      await mount.update({ element: row(false) })
      await mount.act(() => frames(2))
      assert.equal(mount.element, host, dir)
      assert.equal(host.hasAttribute('data-scrollable'), false, dir)

      host.scrollLeft = (dir === 'rtl' ? -1 : 1) * 40
      host.style.width = '10rem'
      host.append(document.createElement('span'))
      await mount.act(() => frames(3))
      assert.equal(host.hasAttribute('data-scrollable'), false, `${dir}: after a scroll, a resize and a new child`)
      host.lastElementChild!.remove()
      host.style.width = ''

      await mount.update({ element: row(true) })
      await mount.act(() => frames(2))
      assert.equal(mount.element, host, dir)
      assert.equal(host.getAttribute('data-scrollable'), 'start end', dir)
      host.scrollLeft = (dir === 'rtl' ? -1 : 1) * host.scrollWidth
      await mount.act(() => frames(2))
      assert.equal(host.getAttribute('data-scrollable'), 'start', dir)
    }
  })
})
