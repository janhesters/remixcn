import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible, onCollapsibleChange } from '../ui/collapsible.tsx'
import { sources } from './sources-mixins.ts'

const tokens = css({
  '--spacing': '0.25rem',
  '--text-sm': '0.875rem',
  '--text-sm--line-height': '1.25rem',
  '--muted-foreground': 'rgb(100, 100, 100)',
  '--foreground': 'rgb(0, 0, 0)',
  '--border': 'rgb(200, 200, 200)',
})

const links = ['Install the starter', 'create-starter']

/** The list after the trigger, in a narrow reply, as a caller writes it. */
function inReply(items: string[] = links, heard?: (open: boolean, cancel: () => void) => void) {
  return (trigger: RemixNode) => (
    <div
      style={{ width: '200px' }}
      mix={[
        tokens,
        onCollapsibleChange((event) => {
          heard?.(event.open, () => event.preventDefault())
        }),
      ]}
    >
      <collapsible.Context id="used">
        {trigger}
        <ul mix={[sources.content(), collapsible.panel()]}>
          {items.map((name) => (
            <li key={name}>
              <a href="#source" mix={sources.source()}>
                {name}
                <svg viewBox="0 0 24 24" />
              </a>
            </li>
          ))}
        </ul>
      </collapsible.Context>
    </div>
  )
}

const trigger = (count: number, text: string) => (
  <button mix={[sources.trigger({ count }), collapsible.trigger()]}>
    <svg viewBox="0 0 24 24" />
    {text}
  </button>
)

function list(container: HTMLElement) {
  return container.querySelector<HTMLElement>('[data-slot="sources-content"]')!
}

describe('sources on plain elements', () => {
  it("hydrates the server's button in place, and opens and closes the list of links", async (t) => {
    let heard: boolean[] = []
    let mount = await mountMixins<HTMLButtonElement>(t, trigger(2, 'Used 2 sources'), {
      within: inReply(links, (open) => heard.push(open)),
      server: true,
    })
    let panel = list(mount.container)
    assert.equal(mount.container.querySelectorAll('button').length, 1)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
    assert.equal(panel.getBoundingClientRect().height, 0)
    assert.equal(panel.querySelectorAll('a').length, 2)

    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
    assert.ok(panel.getBoundingClientRect().height > 0)

    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
    assert.deepEqual(heard, [true, false])
  })

  it('keeps the list closed when a listener cancels the change', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger(2, 'Used 2 sources'), {
      within: inReply(links, (_open, cancel) => cancel()),
    })
    await mount.act(() => mount.element.click())
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
    assert.equal(list(mount.container).hidden, true)
  })

  it('shows nothing at a count of 0, also while open, and keeps the open state for the next source', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, trigger(2, 'Used 2 sources'), { within: inReply() })
    await mount.act(() => mount.element.click())

    await mount.update({ element: trigger(0, 'Used 0 sources'), within: inReply([]) })
    assert.equal(getComputedStyle(mount.element).display, 'none')
    assert.equal(getComputedStyle(list(mount.container)).display, 'none')

    await mount.update({ element: trigger(1, 'Used 1 source'), within: inReply(links.slice(0, 1)) })
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
    assert.ok(mount.element.getBoundingClientRect().height > 0)
    assert.ok(list(mount.container).querySelector('a')!.getBoundingClientRect().height > 0)
  })

  it('wraps a long word in the room there is, with the icon on its first line', async (t) => {
    let word = 'registry.example.org/package/create-starter-with-a-very-long-name'
    let mount = await mountMixins<HTMLButtonElement>(t, trigger(1, word), { within: inReply([word]) })
    await mount.act(() => mount.element.click())

    for (let element of [mount.element, list(mount.container).querySelector('a')!]) {
      let box = element.getBoundingClientRect()
      let edge = mount.container.firstElementChild!.getBoundingClientRect().right
      let icon = element.querySelector('svg')!.getBoundingClientRect()
      assert.ok(box.right <= edge + 0.5, `${element.localName} ends at ${box.right}, the reply at ${edge}`)
      assert.ok(box.height >= 39, `${element.localName} wraps: ${box.height}px`)
      assert.equal(Math.round(icon.width), 16)
      assert.equal(Math.round(icon.top - box.top), 0)
      assert.equal(Math.round(icon.height), 20)
    }
  })
})
