import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { nextScheme, resolveScheme } from './public/theme-toggle.ts'

describe('the theme button', () => {
  it('flips from the scheme the device shows when the reader never picked one', () => {
    assert.equal(resolveScheme('system', true), 'dark')
    assert.equal(nextScheme('system', true), 'light')
    assert.equal(resolveScheme('system', false), 'light')
    assert.equal(nextScheme('system', false), 'dark')
  })

  it("flips from the reader's saved pick, whatever the device shows", () => {
    assert.equal(nextScheme('light', true), 'dark')
    assert.equal(nextScheme('dark', false), 'light')
    assert.equal(resolveScheme('dark', false), 'dark')
  })
})
