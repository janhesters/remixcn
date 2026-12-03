// Opens the Button and Button Group examples for test/button.test.e2e.ts and for the
// cleanup fixture in test/fixtures/button-cleanup/, which runs this same setup.
import type { BrowserContext, BrowserContextOptions } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import type { TestContext } from 'remix/test'

import { createButtonExamples } from './fixtures/button/server.tsx'

export interface OpenOptions {
  reducedMotion?: 'reduce' | 'no-preference'
  clock?: boolean
  hydrate?: boolean
}

// Pages open with reduced motion, so transitions take 0s and every read sees
// the final style. The motion test opts back in.
export async function open(
  t: TestContext,
  { reducedMotion = 'reduce', clock = false, hydrate = true }: OpenOptions = {},
) {
  let examples = await createButtonExamples()
  t.after(() => examples.close())

  let server = await createTestServer(examples.fetch)
  // The runner runs cleanups in the order they were added, and t.serve() adds the close of its page
  // and server. So a context a test opens beside that page closes first: on Node 24.3.0 a connection
  // it keeps open, even one that never sent a request, holds the server's close, and this file never
  // reported in CI (#259), as Combobox's didn't (#219).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  let browser = page.context().browser()!
  /** Opens a context of its own on the same server, which closes before the server does. */
  let newContext = async (options: BrowserContextOptions = {}) => {
    let context = await browser.newContext({ baseURL: server.baseUrl, ...options })
    contexts.push(context)
    return context
  }

  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  if (clock) await page.clock.install()
  await page.goto('/')
  if (hydrate) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server, newContext }
}
