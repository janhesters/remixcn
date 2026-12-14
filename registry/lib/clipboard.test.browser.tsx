import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'
import { clipboardCopy } from './clipboard.tsx'

interface Write {
  text: string
  resolve: () => void
  reject: (error: unknown) => void
}

function holdClipboard(t: TestContext) {
  let writes: Write[] = []
  t.mock.method(
    navigator.clipboard,
    'writeText',
    (text: string) => new Promise<void>((resolve, reject) => writes.push({ text, resolve, reject })),
  )
  return writes
}

async function settle(act: (fn: () => unknown) => Promise<void>, answer?: () => void) {
  await act(async () => {
    answer?.()
    for (let turn = 0; turn < 10; turn++) await Promise.resolve()
  })
}

function statusRegion() {
  return document.querySelector<HTMLElement>('[role="status"][data-slot="copy-status"]')
}

describe('clipboardCopy on a plain button', () => {
  it("is a disabled type=button in the server's HTML, and copies its text once it runs", async (t) => {
    let writes = holdClipboard(t)
    let element = <button aria-label="Copy" mix={clipboardCopy({ text: 'bun install' })} />
    let parsed = new DOMParser().parseFromString(await serverHtml(element), 'text/html').querySelector('button')!

    assert.ok(parsed.disabled)
    assert.equal(parsed.type, 'button')
    assert.equal(parsed.hasAttribute('data-slot'), false)

    let mount = await mountMixins<HTMLButtonElement>(t, element, { server: true })
    await settle(mount.act)
    assert.equal(mount.element.disabled, false)

    await mount.act(() => mount.element.click())
    await settle(mount.act, () => writes[0].resolve())

    assert.deepEqual(
      writes.map((write) => write.text),
      ['bun install'],
    )
    assert.ok(mount.element.hasAttribute('data-copied'))
    assert.equal(mount.element.getAttribute('aria-label'), 'Copied')
    assert.equal(statusRegion()?.textContent, 'Copied')
  })

  it('reads each result in the language of the button that copied', async (t) => {
    let writes = holdClipboard(t)
    let mount = await mountMixins(
      t,
      <div>
        <div lang="ar">
          <button
            aria-label="نسخ"
            mix={clipboardCopy({ text: 'a', copiedLabel: 'تم النسخ', failedLabel: 'تعذّر النسخ' })}
          />
        </div>
        <div lang="de">
          <button aria-label="Kopieren" mix={clipboardCopy({ text: 'b', failedLabel: 'Nicht kopiert' })} />
        </div>
      </div>,
    )
    await settle(mount.act)
    let [arabic, german] = mount.container.querySelectorAll('button')

    await mount.act(() => arabic.click())
    await settle(mount.act, () => writes[0].resolve())
    assert.deepEqual([statusRegion()?.textContent, statusRegion()?.lang], ['تم النسخ', 'ar'])

    await mount.act(() => german.click())
    await settle(mount.act, () => writes[1].reject(new Error('denied')))
    assert.deepEqual([statusRegion()?.textContent, statusRegion()?.lang], ['Nicht kopiert', 'de'])

    await mount.act(() => arabic.click())
    await settle(mount.act, () => writes[2].reject(new Error('denied')))
    assert.deepEqual([statusRegion()?.textContent, statusRegion()?.lang], ['تعذّر النسخ', 'ar'])
  })

  it('takes away the status region and its timer with the last button', async (t) => {
    let writes = holdClipboard(t)
    let timers = t.useFakeTimers()
    let mount = await mountMixins(t, <button aria-label="Copy" mix={clipboardCopy({ text: 'a' })} />)
    await settle(mount.act)

    await mount.act(() => mount.element.click())
    await settle(mount.act, () => writes[0].resolve())
    let region = statusRegion()!
    await mount.unmount()
    await mount.act(() => timers.advance(2000))

    assert.equal(statusRegion(), null)
    assert.equal(region.isConnected, false)
  })
})
