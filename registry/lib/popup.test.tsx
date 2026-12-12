import * as assert from 'remix/assert'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { createPopup, definePopupOpenChange, popupClose, popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup } from '#remixcn/lib/popup.tsx'

const TestOpenChange = definePopupOpenChange('remixcn-test:popup-open-change')

function Pop(handle: Handle<{ id?: string; defaultOpen?: boolean; render(popup: Popup): RemixNode }>) {
  let popup = createPopup(handle, {
    open: () => undefined,
    defaultOpen: handle.props.defaultOpen,
    event: TestOpenChange,
    id: () => handle.props.id,
  })
  return () => handle.props.render(popup)
}

describe('popup on the server', () => {
  it('wires a button trigger, its surface and a close button natively, before any script runs', async () => {
    let html = await renderToString(
      <Pop
        id="filters"
        defaultOpen
        render={(popup) => (
          <div>
            <button type="button" mix={popupTrigger(popup)}>
              Filters
            </button>
            <div role="dialog" aria-label="Filters" mix={popupSurface(popup)}>
              <button type="button" mix={popupClose(popup)}>
                Close
              </button>
            </div>
          </div>
        )}
      />,
    )

    // A popup that starts open still renders closed, so the browser's own state stays true until the script runs.
    assert.equal(
      html,
      '<div>' +
        '<button type="button" aria-haspopup="dialog" aria-controls="filters" popovertarget="filters">Filters</button>' +
        '<div role="dialog" aria-label="Filters" id="filters" popover="auto" data-closed="">' +
        '<button type="button" popovertarget="filters" popovertargetaction="hide">Close</button>' +
        '</div>' +
        '</div>',
    )
  })

  it('gives a trigger that only hovers, or isn’t a button, no native invoker', async () => {
    let html = await renderToString(
      <Pop
        id="terms"
        render={(popup) => (
          <p>
            <a href="#terms" mix={popupTrigger(popup, { haspopup: false, hover: { delay: 600 } })}>
              Terms
            </a>
            <button type="button" mix={popupTrigger(popup, { press: false, relation: 'describedby', haspopup: false })}>
              Archive
            </button>
            <span role="tooltip" mix={popupSurface(popup, { native: 'manual' })}>
              Net 30
            </span>
          </p>
        )}
      />,
    )

    assert.equal(
      html,
      '<p>' +
        '<a href="#terms" aria-controls="terms">Terms</a>' +
        '<button type="button" aria-describedby="terms">Archive</button>' +
        '<span role="tooltip" id="terms" popover="manual" data-closed="">Net 30</span>' +
        '</p>',
    )
  })

  it('names the surface by the Context’s own id when it gets none', async () => {
    let html = await renderToString(
      <Pop
        render={(popup) => (
          <div>
            <button type="button" mix={popupTrigger(popup)}>
              Filters
            </button>
            <div role="dialog" aria-label="Filters" mix={popupSurface(popup)} />
          </div>
        )}
      />,
    )
    let target = /popovertarget="([^"]+)"/.exec(html)?.[1]
    assert.ok(target)
    assert.match(html, new RegExp(`aria-controls="${target}"`))
    assert.match(html, new RegExp(`id="${target}" popover="auto"`))
  })
})
