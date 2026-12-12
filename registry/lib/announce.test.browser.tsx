import * as assert from 'remix/assert'
import { on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createAnnouncer, liveRegion, spokenText } from '#remixcn/lib/announce.tsx'
import type { Announcer, Politeness } from '#remixcn/lib/announce.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function settle() {
  return new Promise((resolve) => setTimeout(resolve))
}

/** Records every text a region gains, as a screen reader would see each change. */
function record(t: TestContext, region: Element) {
  let added: string[] = []
  let observer = new MutationObserver((records) => {
    for (let change of records) {
      let text = [...change.addedNodes].map((node) => node.textContent ?? '').join('')
      if (text) added.push(text)
    }
  })
  observer.observe(region, { childList: true, characterData: true, subtree: true })
  t.after(() => observer.disconnect())
  return added
}

/** A plain region and a status line whose changes it reads, with buttons that change it, remove the mixin or the region. */
function Status(handle: Handle<{ announcer: Announcer; politeness?: Politeness }>) {
  let status = 'queued'
  let attached = true
  let shown = true
  let line: HTMLElement | undefined

  function set(next: string) {
    status = next
    void handle.update()
    handle.queueTask(() => line && handle.props.announcer.announce([spokenText(line)]))
  }

  return () => (
    <div>
      <p
        id="line"
        mix={ref<HTMLElement>((node) => {
          line = node
        })}
      >
        <span aria-hidden="true">●</span> Build <span>{status}</span>
      </p>
      <button type="button" id="run" mix={on('click', () => set('running'))}>
        Run
      </button>
      <button type="button" id="fail" mix={on('click', () => set('failed'))}>
        Fail
      </button>
      <button
        type="button"
        id="detach"
        mix={on('click', () => {
          attached = false
          void handle.update()
        })}
      >
        Detach
      </button>
      <button
        type="button"
        id="hide"
        mix={on('click', () => {
          shown = false
          void handle.update()
        })}
      >
        Hide
      </button>
      {shown && (
        <span
          id="region"
          mix={attached && liveRegion(handle.props.announcer, { politeness: handle.props.politeness })}
        />
      )}
    </div>
  )
}

describe('liveRegion', () => {
  it('reads each change once, without the parts hidden from assistive technology', async (t) => {
    let announcer = createAnnouncer()
    let { $, act } = mount(t, <Status announcer={announcer} />)
    let region = $('#region')!
    assert.deepEqual(
      ['role', 'aria-live', 'aria-atomic'].map((name) => region.getAttribute(name)),
      ['status', 'polite', 'true'],
    )
    assert.equal(region.textContent, '')
    let added = record(t, region)

    await act(() => $('#run')!.click())
    await settle()
    assert.deepEqual(added, ['Build running'])

    await act(() => $('#fail')!.click())
    await settle()
    assert.deepEqual(added, ['Build running', 'Build failed'])
  })

  it('reads one group as one change, each phrase once, without empty text', async (t) => {
    let announcer = createAnnouncer()
    let { $ } = mount(t, <Status announcer={announcer} />)
    await settle()
    let added = record(t, $('#region')!)

    announcer.announce(['Step 1 done', '  ', 'Step 1   done', 'Step 2 done', 'Step 1 done'])
    announcer.announce([' ', ''])
    await settle()
    await settle()
    assert.deepEqual(added, ['Step 1 done. Step 2 done'])

    let custom = createAnnouncer({ separator: '; ' })
    let other = mount(t, <Status announcer={custom} />)
    await settle()
    let more = record(t, other.$('#region')!)
    custom.announce(['One', 'Two'])
    await settle()
    assert.deepEqual(more, ['One; Two'])
  })

  it('gives each update its own change, also the same words again before the region is written', async (t) => {
    let announcer = createAnnouncer()
    let { $ } = mount(t, <Status announcer={announcer} />)
    await settle()
    let region = $('#region')!
    let added = record(t, region)

    announcer.announce(['Retrying'])
    announcer.announce(['Retrying'])
    await Promise.resolve()
    announcer.announce(['Retrying'])
    for (let index = 0; index < 4; index++) await settle()
    assert.deepEqual(
      added.map((text) => text.trim()),
      ['Retrying', 'Retrying', 'Retrying'],
    )

    announcer.announce(['Retrying'])
    await settle()
    assert.equal(added.length, 4)
    assert.equal(region.textContent?.trim(), 'Retrying')
  })

  it('writes the updates of separate tasks one change each, in order, also a state that comes back', async (t) => {
    let announcer = createAnnouncer()
    let { $ } = mount(t, <Status announcer={announcer} />)
    await settle()
    let added = record(t, $('#region')!)

    let statuses = ['running', 'failed', 'passed', 'queued', 'running']
    await new Promise<void>((resolve) => {
      for (let [index, status] of statuses.entries()) {
        setTimeout(() => {
          announcer.announce([`Build ${status}`])
          if (index === statuses.length - 1) resolve()
        })
      }
    })
    for (let index = 0; index < statuses.length; index++) await settle()
    assert.deepEqual(
      added.map((text) => text.trim()),
      statuses.map((status) => `Build ${status}`),
    )
  })

  it('renders an assertive region as an alert', async (t) => {
    let { $ } = mount(t, <Status announcer={createAnnouncer()} politeness="assertive" />)
    let region = $('#region')!
    assert.deepEqual(
      ['role', 'aria-live'].map((name) => region.getAttribute(name)),
      ['alert', 'assertive'],
    )
  })

  it('drops queued words and stops writing once the mixin or the region leaves', async (t) => {
    let announcer = createAnnouncer()
    let { $, act } = mount(t, <Status announcer={announcer} />)
    await settle()
    let region = $('#region')!
    let added = record(t, region)

    await act(() => $('#detach')!.click())
    await settle()
    announcer.announce(['After removal'])
    await settle()
    assert.deepEqual(added, [])
    assert.equal($('#region'), region)

    let other = createAnnouncer()
    let second = mount(t, <Status announcer={other} />)
    await settle()
    let removed = second.$('#region')!
    let late = record(t, removed)
    other.announce(['Before the region left'])
    await second.act(() => second.$('#hide')!.click())
    other.announce(['After the region left'])
    await settle()
    assert.equal(second.$('#region'), null)
    assert.deepEqual(late, [])
    assert.equal(removed.textContent, '')
  })

  it('drops the words queued before its region detaches', async (t) => {
    let announcer = createAnnouncer()
    let region = document.createElement('span')
    document.body.append(region)
    t.after(() => region.remove())
    let attachment = new AbortController()
    announcer.attach(region, attachment.signal)

    announcer.announce(['Queued'])
    attachment.abort()
    await settle()
    assert.equal(region.textContent, '')
  })

  it('stops for good once its signal ends', async (t) => {
    let controller = new AbortController()
    let announcer = createAnnouncer({ signal: controller.signal })
    let region = document.createElement('span')
    document.body.append(region)
    t.after(() => region.remove())
    announcer.attach(region, new AbortController().signal)

    announcer.announce(['Queued'])
    controller.abort()
    await settle()
    announcer.announce(['Late'])
    announcer.attach(region, new AbortController().signal)
    announcer.announce(['Later'])
    await settle()
    assert.equal(region.textContent, '')
  })
})
