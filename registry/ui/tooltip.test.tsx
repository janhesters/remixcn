import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { button } from '#remixcn/ui/button.tsx'

import { tooltip } from './tooltip.tsx'

/** Reads the attributes of every tag that has `marker` among its attributes. */
function tags(html: string, marker: string) {
  return [...html.matchAll(/<[\w-]+(\s[^>]*)?>/g)]
    .map((match) => match[1] ?? '')
    .filter((tag) => tag.includes(marker))
    .map((tag) => new Map([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])))
}

function attributes(html: string, marker: string) {
  let [first] = tags(html, marker)
  assert.ok(first, `no tag with ${marker}`)
  return first
}

describe('Tooltip on the server', () => {
  it('describes your trigger with the hidden content, so the description works before any script', async () => {
    let html = await renderToString(
      <tooltip.Context>
        <button aria-label="Archive" mix={[button({ variant: 'ghost', size: 'icon' }), tooltip.trigger()]}>
          A
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content({ side: 'top' })}>Archive invoice</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    let trigger = attributes(html, 'aria-label="Archive"')
    let content = attributes(html, 'data-slot="tooltip-content"')

    assert.equal(trigger.get('data-slot'), 'button', "the button's own slot stays")
    assert.ok(content.get('id'))
    assert.equal(trigger.get('aria-describedby'), content.get('id'))
    for (let name of ['aria-haspopup', 'aria-controls', 'aria-expanded', 'popovertarget']) {
      assert.ok(!trigger.has(name), `the trigger carries no ${name}: a press never opens a tooltip`)
    }
    assert.equal(content.get('role'), 'tooltip')
    assert.equal(content.get('popover'), 'manual')
    assert.ok(content.has('data-closed'))
    assert.ok(!content.has('data-open'))
    assert.match(html, /<div [^>]*>Archive invoice<\/div>/, 'the content holds only your text')
  })

  it('renders closed until the browser shows it, also when open or open by default', async () => {
    for (let node of [
      <tooltip.Context open>
        <button mix={tooltip.trigger()}>Archive</button>
        <div mix={tooltip.content()}>Archive</div>
      </tooltip.Context>,
      <tooltip.Context defaultOpen>
        <button mix={tooltip.trigger()}>Archive</button>
        <div mix={tooltip.content()}>Archive</div>
      </tooltip.Context>,
    ]) {
      let html = await renderToString(node)
      assert.ok(!attributes(html, 'tooltip-trigger').has('data-popup-open'))
      assert.ok(attributes(html, 'tooltip-content').has('data-closed'))
    }
  })

  it("keeps the caller's descriptions, and gives every instance its own", async () => {
    let html = await renderToString(
      <tooltip.GroupContext delay={200}>
        <p id="shortcut">Shortcut: A</p>
        {['Archive', 'Delete', 'Send'].map((label) => (
          <tooltip.Context key={label}>
            <button aria-describedby={label === 'Archive' ? 'shortcut' : undefined} mix={tooltip.trigger()}>
              {label}
            </button>
            <div mix={tooltip.content()}>{label} the invoice</div>
          </tooltip.Context>
        ))}
      </tooltip.GroupContext>,
    )
    let ids = tags(html, 'data-slot="tooltip-trigger"').map((trigger) => trigger.get('aria-describedby'))
    let contents = tags(html, 'data-slot="tooltip-content"').map((content) => content.get('id'))

    assert.equal(ids[0], `shortcut ${contents[0]}`)
    assert.deepEqual(ids.slice(1), contents.slice(1))
    assert.equal(new Set(contents).size, 3)
  })

  it("keeps the content's own id, inside the Portal too, and the trigger names it", async () => {
    let html = await renderToString(
      <tooltip.Context>
        <button aria-describedby="shortcut" mix={tooltip.trigger()}>
          Archive
        </button>
        <tooltip.Portal>
          <div id="archive-tip" mix={tooltip.content()}>
            Moves the invoice to the archive
          </div>
        </tooltip.Portal>
      </tooltip.Context>,
    )

    assert.equal(attributes(html, 'data-slot="tooltip-content"').get('id'), 'archive-tip')
    assert.equal(attributes(html, 'data-slot="tooltip-trigger"').get('aria-describedby'), 'shortcut archive-tip')
  })

  it('describes a link or any other trigger', async () => {
    let html = await renderToString(
      <tooltip.Context>
        <a href="/terms" mix={tooltip.trigger()}>
          Payment terms
        </a>
        <div mix={tooltip.content()}>Net 30 for every customer</div>
      </tooltip.Context>,
    )
    let link = attributes(html, 'href="/terms"')

    assert.equal(link.get('data-slot'), 'tooltip-trigger')
    assert.equal(link.get('aria-describedby'), attributes(html, 'tooltip-content').get('id'))
  })

  it("leaves the trigger's descriptions alone when the tooltip only repeats its name", async () => {
    let html = await renderToString(
      <div>
        <p id="unread">3 unread</p>
        <tooltip.Context>
          <a href="/inbox" aria-describedby="unread" mix={tooltip.trigger({ describe: false })}>
            Inbox
          </a>
          <div aria-hidden="true" mix={tooltip.content()}>
            Inbox
          </div>
        </tooltip.Context>
        <tooltip.Context>
          <button mix={tooltip.trigger({ describe: false })}>Archive</button>
          <div mix={tooltip.content()}>Archive</div>
        </tooltip.Context>
      </div>,
    )
    let [link, archive] = tags(html, 'data-slot="tooltip-trigger"')

    assert.equal(link?.get('aria-describedby'), 'unread')
    assert.ok(!archive?.has('aria-describedby'))
  })

  it('marks the trigger of a disabled tooltip', async () => {
    let html = await renderToString(
      <tooltip.Context disabled>
        <button mix={tooltip.trigger()}>Archive</button>
        <div mix={tooltip.content()}>Archive</div>
      </tooltip.Context>,
    )

    assert.ok(attributes(html, 'tooltip-trigger').has('data-trigger-disabled'))
  })
})
