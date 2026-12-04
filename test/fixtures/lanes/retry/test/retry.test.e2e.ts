import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

// scripts/check.test.ts names a scratch folder for each run, which keeps what an earlier attempt left.
const state = process.env.RETRY_STATE!

describe('retry fixture', () => {
  it('passes', () => {})

  it('fails once, then passes', () => {
    let marker = join(state, 'failed-once')
    if (existsSync(marker)) return
    writeFileSync(marker, '')
    assert.fail('the first attempt fails')
  })

  it('fails every time when told to', () => {
    if (process.env.RETRY_PERSISTENT === '1') assert.fail('it fails on every attempt')
  })
})
