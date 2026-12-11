import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { focusAlignment, headerSizeRule } from './header-offset.ts'

// The room below a 208px header in a 640px window, as at 320px with text at 200% (#1121).
const room = { top: 208, bottom: 640 }

describe('focus kept clear of the docs header (#1121)', () => {
  it('leaves a focus ring alone that shows whole below the header', () => {
    assert.equal(focusAlignment({ top: 208, bottom: 640 }, room), null)
    assert.equal(focusAlignment({ top: 300, bottom: 400 }, room), null)
  })

  it('centers a ring that fits the room when the header covers it or the window cuts it off', () => {
    assert.equal(focusAlignment({ top: 155, bottom: 397 }, room), 'center')
    assert.equal(focusAlignment({ top: 600, bottom: 700 }, room), 'center')
    assert.equal(focusAlignment({ top: -400, bottom: -300 }, room), 'center')
  })

  it('shows a ring taller than the room from its start', () => {
    assert.equal(focusAlignment({ top: 131, bottom: 800 }, room), 'start')
  })

  it("gives the root the header's height in whole pixels, and nothing without a header", () => {
    assert.equal(headerSizeRule(207.2), ':root { --docs-header-block-size: 208px; }')
    assert.equal(headerSizeRule(null), '')
  })
})
