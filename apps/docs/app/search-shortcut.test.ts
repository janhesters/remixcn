import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { isSearchShortcut, typedInto } from './public/search.tsx'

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
  it('toggles with Ctrl+K and ⌘K', () => {
    assert.equal(isSearchShortcut(press('k', { ctrlKey: true })), true)
    assert.equal(isSearchShortcut(press('K', { metaKey: true })), true)
  })

  it('leaves /, also where a slash takes Shift, to the browser', () => {
    assert.equal(isSearchShortcut(press('/')), false)
    assert.equal(isSearchShortcut(press('/', { shiftKey: true })), false)
  })

  it('leaves other keys, Alt and Shift chords, composition and handled presses alone', () => {
    for (let event of [
      press('k'),
      press('K', { ctrlKey: true, shiftKey: true }),
      press('k', { ctrlKey: true, altKey: true }),
      press('/', { ctrlKey: true }),
      press('/', { altKey: true }),
      press('k', { ctrlKey: true, isComposing: true }),
      press('Process', { keyCode: 229 }),
      press('k', { ctrlKey: true, keyCode: 229 }),
      press('k', { ctrlKey: true, defaultPrevented: true }),
    ]) {
      assert.equal(isSearchShortcut(event), false, JSON.stringify(event))
    }
  })
})

describe('keys typed before the search field takes focus', () => {
  it('add their character to the query, a space and an emoji too', () => {
    assert.equal(typedInto('', press('s')), 's')
    assert.equal(typedInto('date', press(' ')), 'date ')
    assert.equal(typedInto('ok', press('👍')), 'ok👍')
  })

  it('take the character AltGr types, which reads as Ctrl+Alt', () => {
    assert.equal(typedInto('a', press('@', { ctrlKey: true, altKey: true })), 'a@')
  })

  it('remove the last character with Backspace, a whole emoji too', () => {
    assert.equal(typedInto('ab', press('Backspace')), 'a')
    assert.equal(typedInto('a👍', press('Backspace')), 'a')
    assert.equal(typedInto('', press('Backspace')), '')
  })

  it('leave shortcuts, named keys, composition and handled presses alone', () => {
    for (let event of [
      press('k', { ctrlKey: true }),
      press('k', { metaKey: true }),
      press('Enter'),
      press('ArrowDown'),
      press('Escape'),
      press('Tab'),
      press('Process', { keyCode: 229 }),
      press('a', { isComposing: true }),
      press('a', { defaultPrevented: true }),
    ]) {
      assert.equal(typedInto('q', event), undefined, JSON.stringify(event))
    }
  })
})
