import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { shortcutOf } from './public/search.tsx'

function press(key: string, init: Partial<KeyboardEvent> = {}) {
  return {
    key,
    keyCode: 0,
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    isComposing: false,
    defaultPrevented: false,
    ...init,
  } as KeyboardEvent
}

describe('the search shortcuts', () => {
  it('toggles with Ctrl+K and ⌘K, and opens with /, also where a slash takes Shift', () => {
    assert.equal(shortcutOf(press('k', { ctrlKey: true })), 'toggle')
    assert.equal(shortcutOf(press('K', { metaKey: true })), 'toggle')
    assert.equal(shortcutOf(press('/')), 'open')
    assert.equal(shortcutOf(press('/', { shiftKey: true })), 'open')
  })

  it('leaves other keys, Alt and Shift chords, composition and handled presses alone', () => {
    for (let event of [
      press('k'),
      press('K', { ctrlKey: true, shiftKey: true }),
      press('k', { ctrlKey: true, altKey: true }),
      press('/', { ctrlKey: true }),
      press('/', { altKey: true }),
      press('/', { isComposing: true }),
      press('Process', { keyCode: 229 }),
      press('/', { keyCode: 229 }),
      press('/', { defaultPrevented: true }),
    ]) {
      assert.equal(shortcutOf(event), undefined, JSON.stringify(event))
    }
  })
})
