// Never finishes on purpose: test/phases.test.e2e.ts stops it and checks its last record.
import { describe } from 'remix/test'

import { probe, step } from '../../phases.ts'
import { open } from './page.ts'

const it = probe('fixture')

describe('phases fixture', () => {
  it('waits on a step outside its page that never settles', async (t) => {
    await open(t)
    await step(t, 'create a fixture', async () => {})
    await step(t, 'open a CDP session', () => new Promise(() => {}))
  })
})
