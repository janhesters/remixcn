import { on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { aiMessage, onAiMessageEdit, onAiMessageRate, onAiMessageRetry } from './ai-message-mixins.tsx'
import type {
  AiMessageContextProps,
  AiMessageEditEvent,
  AiMessageRateEvent,
  AiMessageRetryEvent,
} from './ai-message-mixins.tsx'

interface Listeners {
  rate?: (event: AiMessageRateEvent) => void
  retry?: (event: AiMessageRetryEvent) => void
  edit?: (event: AiMessageEditEvent) => void
}

/** A thread that hears one message's events, with more buttons of the message beside the mounted one. */
function inThread(props: Partial<AiMessageContextProps> = {}, listeners: Listeners = {}, beside?: RemixNode) {
  return (element: RemixNode) => (
    <div
      mix={[
        onAiMessageRate((event) => listeners.rate?.(event)),
        onAiMessageRetry((event) => listeners.retry?.(event)),
        onAiMessageEdit((event) => listeners.edit?.(event)),
      ]}
    >
      <aiMessage.Context messageId="r1" text="Done." {...props}>
        {element}
        {beside}
      </aiMessage.Context>
    </div>
  )
}

function stubClipboard(t: TestContext, writeText: (text: string) => Promise<void>) {
  let original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } })
  t.after(() => {
    if (original) Object.defineProperty(navigator, 'clipboard', original)
    else delete (navigator as { clipboard?: unknown }).clipboard
  })
}

const settle = () => new Promise((resolve) => setTimeout(resolve, 0))
const copyStatus = () => document.querySelector('[role="status"][data-slot="copy-status"]')?.textContent
const pressed = (node: Element) => node.getAttribute('aria-pressed')

const good = <button aria-label="Good response" mix={[button({ size: 'icon-sm' }), aiMessage.rate('up')]} />
const retry = <button aria-label="Retry" mix={[button({ size: 'icon-sm' }), aiMessage.retry()]} />

describe('aiMessage.rate() on a plain button', () => {
  it("hydrates the server's disabled button in place, then announces and keeps each rating", async (t) => {
    let heard: Array<[string | null, string]> = []
    let mount = await mountMixins<HTMLButtonElement>(t, good, {
      within: inThread({}, { rate: (event) => void heard.push([event.rating, event.messageId]) }),
      server: true,
    })
    await mount.act(settle)

    assert.equal(mount.container.querySelectorAll('button').length, 1)
    assert.equal(mount.element.disabled, false)
    await mount.act(() => mount.element.click())
    assert.equal(pressed(mount.element), 'true')
    await mount.act(() => mount.element.click())
    assert.equal(pressed(mount.element), 'false')
    assert.deepEqual(heard, [
      ['up', 'r1'],
      [null, 'r1'],
    ])
  })

  it('keeps the rating when a listener cancels the event', async (t) => {
    let heard = 0
    let mount = await mountMixins<HTMLButtonElement>(t, good, {
      within: inThread(
        {},
        {
          rate: (event) => {
            heard++
            event.preventDefault()
          },
        },
      ),
    })
    await mount.act(settle)

    await mount.act(() => mount.element.click())
    assert.equal(heard, 1)
    assert.equal(pressed(mount.element), 'false')
  })

  it('announces nothing for a click the caller canceled', async (t) => {
    let heard = 0
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[on('click', (event) => event.preventDefault()), aiMessage.rate('up')]} />,
      { within: inThread({}, { rate: () => void heard++ }) },
    )
    await mount.act(settle)

    await mount.act(() => mount.element.click())
    assert.equal(heard, 0)
    assert.equal(pressed(mount.element), 'false')
  })

  it('follows a rating its owner holds, and reads a changed rating on the next render', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, good, { within: inThread({ rating: 'down' }) })
    await mount.act(settle)

    // The owner decides: a press it ignores changes nothing.
    await mount.act(() => mount.element.click())
    assert.equal(pressed(mount.element), 'false')
    await mount.update({ within: inThread({ rating: 'up' }) })
    assert.equal(pressed(mount.element), 'true')

    let node = mount.element
    await mount.update({ element: <button mix={[button({ size: 'icon-sm' }), aiMessage.rate('down')]} /> })
    assert.equal(mount.element, node)
    assert.equal(pressed(mount.element), 'false')
  })

  it('drops its own rating for another message', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, good, { within: inThread() })
    await mount.act(settle)
    await mount.act(() => mount.element.click())
    assert.equal(pressed(mount.element), 'true')

    await mount.update({ within: inThread({ messageId: 'r2' }) })
    assert.equal(pressed(mount.element), 'false')
  })

  it('waits while the reply streams, focusable, with and without button()', async (t) => {
    let heard = 0
    let rate = () => void heard++
    for (let element of [good, <button aria-label="Good response" mix={aiMessage.rate('up')} />]) {
      let mount = await mountMixins<HTMLButtonElement>(t, element, { within: inThread({ streaming: true }, { rate }) })
      await mount.act(settle)

      mount.element.focus()
      await mount.act(() => mount.element.click())
      assert.equal(mount.element.getAttribute('aria-disabled'), 'true')
      assert.equal(heard, 0)

      await mount.update({ within: inThread({ streaming: false }, { rate }) })
      assert.equal(document.activeElement, mount.element)
      assert.equal(mount.element.hasAttribute('aria-disabled'), false)
      await mount.act(() => mount.element.click())
      assert.equal(heard, 1)
      heard = 0
    }
  })
})

describe('aiMessage.retry() on a plain button', () => {
  it("announces the message's id, then drops the rating and Copy's result for the next reply", async (t) => {
    stubClipboard(t, () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError')))
    let heard: string[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, retry, {
      within: inThread(
        {},
        { retry: (event) => void heard.push(event.messageId) },
        <>
          <button aria-label="Good response" mix={aiMessage.rate('up')} />
          <button aria-label="Copy" mix={aiMessage.copy()} />
        </>,
      ),
    })
    await mount.act(settle)
    let [, rate, copy] = [...mount.container.querySelectorAll('button')] as HTMLButtonElement[]
    await mount.act(() => rate!.click())
    await mount.act(() => copy!.click())
    await mount.act(settle)
    assert.equal(pressed(rate!), 'true')
    assert.equal(copyStatus(), "Couldn't copy")

    await mount.act(() => mount.element.click())

    assert.deepEqual(heard, ['r1'])
    assert.equal(pressed(rate!), 'false')
    assert.equal(copyStatus(), '')
    assert.equal(copy!.getAttribute('aria-label'), 'Copy')
  })

  it('keeps the rating when a listener cancels the event', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, retry, {
      within: inThread(
        {},
        { retry: (event) => event.preventDefault() },
        <button aria-label="Good response" mix={aiMessage.rate('up')} />,
      ),
    })
    await mount.act(settle)
    let rate = mount.container.querySelector<HTMLButtonElement>('[aria-label="Good response"]')!
    await mount.act(() => rate.click())
    await mount.act(() => mount.element.click())

    assert.equal(pressed(rate), 'true')
  })

  it('stays focusable but does nothing while the caller disables it', async (t) => {
    let heard = 0
    let within = inThread({}, { retry: () => void heard++ })
    let held = <button aria-label="Retry" disabled mix={[button({ size: 'icon-sm' }), aiMessage.retry()]} />
    let mount = await mountMixins<HTMLButtonElement>(t, held, { within })
    await mount.act(settle)

    mount.element.focus()
    await mount.act(() => mount.element.click())
    assert.equal(document.activeElement, mount.element)
    assert.equal(mount.element.getAttribute('aria-disabled'), 'true')
    assert.equal(heard, 0)

    await mount.update({ element: retry })
    assert.equal(document.activeElement, mount.element)
    await mount.act(() => mount.element.click())
    assert.equal(heard, 1)
  })
})

describe('aiMessage.edit() and aiMessage.copy() on a plain button', () => {
  it("announce the message's current text, and stop once removed", async (t) => {
    let heard: Array<[string, string]> = []
    let edit = (event: AiMessageEditEvent) => void heard.push([event.messageId, event.text])
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={aiMessage.edit()}>Edit</button>, {
      within: inThread({ messageId: 'q1', text: 'Add a dialog' }, { edit }),
      server: true,
    })
    await mount.act(settle)

    await mount.act(() => mount.element.click())
    await mount.update({ within: inThread({ messageId: 'q1', text: 'Add a sheet' }, { edit }) })
    await mount.act(() => mount.element.click())
    assert.deepEqual(heard, [
      ['q1', 'Add a dialog'],
      ['q1', 'Add a sheet'],
    ])

    let node = mount.element
    await mount.unmount()
    node.click()
    assert.equal(heard.length, 2)
  })

  it("copies the text, keeps its result while the text grows, and takes the result's words", async (t) => {
    let written: string[] = []
    stubClipboard(t, async (text) => void written.push(text))
    let copy = <button aria-label="Kopieren" mix={[button(), aiMessage.copy({ copiedLabel: 'Kopiert' })]} />
    let mount = await mountMixins<HTMLButtonElement>(t, copy, {
      within: inThread({ text: 'Install', streaming: true }),
    })
    await mount.act(settle)
    await mount.act(() => mount.element.click())
    await mount.act(settle)
    assert.equal(copyStatus(), 'Kopiert')

    await mount.update({ within: inThread({ text: 'Install Dialog', streaming: true }) })
    assert.equal(mount.element.getAttribute('aria-label'), 'Kopiert')
    await mount.act(() => mount.element.click())
    await mount.act(settle)
    assert.deepEqual(written, ['Install', 'Install Dialog'])

    await mount.unmount()
    assert.equal(document.querySelector('[data-slot="copy-status"]'), null)
  })
})
