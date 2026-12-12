import * as assert from 'remix/assert'
import type { BrowserContext, BrowserContextOptions, Locator, Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createScrollFollowPage } from './fixtures/scroll-follow/server.tsx'

// Drives scroll-follow.ts and announce.tsx on plain elements, a build log
// and a live region, with real wheel, keyboard and touch input, and reads
// the server's HTML without JavaScript.
async function open(t: TestContext, path = '/') {
  let fixture = await createScrollFollowPage()
  t.after(() => fixture.close())

  let server = await createTestServer(fixture.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context
  // still holds, so a context the test opens closes first.
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
  await page.goto(path, { waitUntil: 'domcontentloaded' })
  await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })

  async function newContext(options: BrowserContextOptions) {
    let context = await page
      .context()
      .browser()!
      .newContext({ baseURL: server.baseUrl, ...options })
    contexts.push(context)
    return context
  }

  return { page, newContext }
}

function distanceFromEnd(log: Locator) {
  return log.evaluate((element) => element.scrollHeight - element.scrollTop - element.clientHeight)
}

async function waitAtEnd(page: Page) {
  await page.waitForFunction(
    () => {
      let log = document.getElementById('log')!
      return log.scrollHeight - log.scrollTop - log.clientHeight <= 1
    },
    undefined,
    { timeout: 5_000 },
  )
}

// A wheel scroll may still animate after its event, so the test reads a place only once it rests.
async function rest(page: Page) {
  await page.waitForFunction(
    () => {
      let log = document.getElementById('log')! as HTMLElement & { lastTops?: number[] }
      let tops = [...(log.lastTops ?? []), log.scrollTop].slice(-10)
      log.lastTops = tops
      return tops.length === 10 && tops.every((top) => top === tops[0])
    },
    undefined,
    { timeout: 5_000 },
  )
}

async function changes(page: Page) {
  return page.locator('#changes li').allTextContents()
}

// Two animation frames, so resize observers and scroll events have reported.
async function frames(page: Page) {
  await page.evaluate(
    () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve(undefined)))),
  )
}

describe('scroll following and announcements on plain elements', () => {
  it('follow new lines at the end, leave a reader who wheels back in place, and follow again after a jump', async (t) => {
    let { page } = await open(t)
    let log = page.locator('#log')
    await waitAtEnd(page)

    await page.locator('#add').click()
    await page.locator('#chunk').click()
    await waitAtEnd(page)

    let top = await log.evaluate((element) => element.scrollTop)
    await log.hover()
    await page.mouse.wheel(0, -120)
    await page.waitForFunction(() => document.querySelectorAll('#changes li').length > 0, undefined, {
      timeout: 5_000,
    })
    // The change comes before the scroll it starts, so the test waits for the log to move, then to rest.
    await page.waitForFunction((from) => document.getElementById('log')!.scrollTop < from, top, { timeout: 5_000 })
    await rest(page)
    let place = await log.evaluate((element) => element.scrollTop)
    for (let chunk = 0; chunk < 3; chunk++) await page.locator('#chunk').click()
    await page.locator('#add').click()
    await frames(page)
    assert.equal(await log.evaluate((element) => element.scrollTop), place)
    assert.ok((await distanceFromEnd(log)) > 100)

    await page.locator('#jump').click()
    await waitAtEnd(page)
    await page.locator('#add').click()
    await page.locator('#chunk').click()
    await waitAtEnd(page)
    assert.deepEqual(await changes(page), ['stop reader', 'follow command'])
  })

  it('stop for the scroll keys toward the start, and follow again once the reader is back at the end', async (t) => {
    let { page } = await open(t)
    let log = page.locator('#log')
    await waitAtEnd(page)

    await log.focus()
    await page.keyboard.press('PageUp')
    await page.waitForFunction(() => document.querySelectorAll('#changes li').length === 1, undefined, {
      timeout: 5_000,
    })
    await page.locator('#add').click()
    await frames(page)
    assert.ok((await distanceFromEnd(log)) > 20)

    await log.focus()
    await page.keyboard.press('End')
    await waitAtEnd(page)
    await page.waitForFunction(() => document.querySelectorAll('#changes li').length === 2, undefined, {
      timeout: 5_000,
    })
    await page.locator('#chunk').click()
    await waitAtEnd(page)
    assert.deepEqual(await changes(page), ['stop reader', 'follow reader'])
  })

  it('keep following an empty log through the keys and wheel toward the start, and follow the lines that fill it', async (t) => {
    let { page } = await open(t, '/?lines=0')
    let log = page.locator('#log')
    assert.equal(await distanceFromEnd(log), 0)

    await log.focus()
    for (let key of ['PageUp', 'ArrowUp', 'Home', 'Shift+Space']) await page.keyboard.press(key)
    await log.hover()
    await page.mouse.wheel(0, -120)
    await frames(page)
    assert.deepEqual(await changes(page), [])

    for (let line = 0; line < 12; line++) await page.locator('#add').click()
    await waitAtEnd(page)
    assert.ok((await log.evaluate((element) => element.scrollTop)) > 0)
    assert.deepEqual(await changes(page), [])
  })

  it('stop for a touch that drags toward older lines', async (t) => {
    let { page } = await open(t)
    if (page.context().browser()?.browserType().name() !== 'chromium') return // Touch input runs through Chromium's DevTools protocol only.
    let log = page.locator('#log')
    await waitAtEnd(page)
    let box = (await log.boundingBox())!
    let from = { x: box.x + box.width / 2, y: box.y + box.height / 2 }

    let cdp = await page.context().newCDPSession(page)
    try {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
      for (let step = 1; step <= 8; step++) {
        await cdp.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ ...from, y: from.y + step * 8 }],
        })
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    } finally {
      await cdp.detach()
    }

    await page.locator('#add').click()
    await frames(page)
    assert.ok((await distanceFromEnd(log)) > 20)
    assert.equal((await changes(page))[0], 'stop reader')
  })

  it('announce each status once through the live region, and pass axe-core', async (t) => {
    let { page } = await open(t)
    let region = page.locator('#announcer')
    assert.equal(await region.textContent(), '')
    await region.evaluate((element) => {
      let added: string[] = []
      Object.assign(window, { added })
      new MutationObserver((records) => {
        for (let record of records) {
          let text = [...record.addedNodes].map((node) => node.textContent ?? '').join('')
          if (text) added.push(text)
        }
      }).observe(element, { childList: true, subtree: true, characterData: true })
    })

    await page.locator('#status').click()
    await page.locator('#status').click()
    await page.waitForFunction(() => (window as unknown as { added: string[] }).added.length === 2, undefined, {
      timeout: 5_000,
    })
    assert.deepEqual(await page.evaluate(() => (window as unknown as { added: string[] }).added), [
      'Build running',
      'Build failed',
    ])

    // Five presses already queued before the region is written: each is an update of its own, the last state coming back after others.
    await page.evaluate(() => {
      for (let press = 0; press < 5; press++) setTimeout(() => document.getElementById('status')!.click())
    })
    await page.waitForFunction(() => (window as unknown as { added: string[] }).added.length === 7, undefined, {
      timeout: 5_000,
    })
    await frames(page)
    assert.deepEqual(
      (await page.evaluate(() => (window as unknown as { added: string[] }).added)).map((text) => text.trim()),
      ['running', 'failed', 'passed', 'queued', 'running', 'failed', 'passed'].map((status) => `Build ${status}`),
    )
    assert.equal(await page.locator('#current').textContent(), 'passed')
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })

  it('render a log that scrolls and an empty live region without JavaScript', async (t) => {
    let { newContext } = await open(t)
    let page = await (await newContext({ javaScriptEnabled: false })).newPage()
    await page.goto('/')

    let log = page.locator('#log')
    assert.equal(await log.evaluate((element) => element.scrollTop), 0)
    assert.ok((await distanceFromEnd(log)) > 100)
    await log.focus()
    await page.keyboard.press('End')
    // Without JavaScript the page runs no frames to wait on, so the test polls from Node.
    for (let tries = 0; (await distanceFromEnd(log)) > 1; tries++) {
      assert.ok(tries < 50, 'End scrolls the log to its end')
      await new Promise((resolve) => setTimeout(resolve, 100))
    }

    let region = page.locator('#announcer')
    assert.deepEqual(
      await region.evaluate((element) => [
        element.getAttribute('role'),
        element.getAttribute('aria-live'),
        element.getAttribute('aria-atomic'),
        element.textContent,
      ]),
      ['status', 'polite', 'true', ''],
    )
  })
})
