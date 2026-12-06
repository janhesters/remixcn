// Runs the Button examples' setup with a request held open from a context of its own, as a
// browser's connection can be, and finishes. test/button.test.e2e.ts runs it through remix test
// and checks that every cleanup ends, so the file reports (#259).
import { describe } from 'remix/test'

import { open } from '../../button.ts'
import { holdRequest } from '../../held-request.ts'
import { probe } from '../../phases.ts'

const it = probe('fixture')

describe('Button cleanup fixture', () => {
  it('holds a request open from a context of its own', async (t) => {
    let { server, newContext } = await open(t, { hydrate: false })
    let context = await newContext({ javaScriptEnabled: false })

    await holdRequest(server.baseUrl, context)
  })
})
