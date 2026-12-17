import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'

import { docsHtmlCacheControl } from '../apps/docs/app/public/docs-nav.ts'
import { href } from '../apps/docs/app/site.ts'
import { heading, home, open, searchReady, useSiteBuild, waitForText } from './site.ts'

useSiteBuild()

interface RecordedRequest {
  method: string
  pathname: string
  prefetch: string | null
  frame: string | null
  target: string | null
  status: number
  cacheControl: string | null
  vary: string | null
}

function deferred() {
  let resolve!: () => void
  let promise = new Promise<void>((res) => {
    resolve = res
  })
  return { promise, resolve }
}

describe('docs runtime prefetching, caching, request sharing, and Back/Forward', () => {
  it(
    'prefetches viewport and intent links, hits HTTP cache on click, joins held in-flight prefetches, and skips excluded routes',
    { timeout: 120_000 },
    async (t) => {
      let requests: RecordedRequest[] = []
      let holdPath: string | undefined
      let heldGate: ReturnType<typeof deferred> | undefined
      let heldStarted: ReturnType<typeof deferred> | undefined

      let { page, problems } = await open(t, home, {
        httpCache: true,
        async intercept(request, next) {
          let url = new URL(request.url)
          if (holdPath && url.pathname === holdPath && heldGate) {
            heldStarted?.resolve()
            await heldGate.promise
          }
          let response = await next(request)
          requests.push({
            method: request.method,
            pathname: url.pathname,
            prefetch: request.headers.get('X-Remix-Prefetch'),
            frame: request.headers.get('X-Remix-Frame'),
            target: request.headers.get('X-Remix-Target'),
            status: response.status,
            cacheControl: response.headers.get('Cache-Control'),
            vary: response.headers.get('Vary'),
          })
          return response
        },
      })

      // 1. Homepage primary/secondary hero actions declare viewport prefetch and no Create link prefetches.
      let getStarted = page.getByRole('link', { name: 'Get Started' })
      let viewComponents = page.getByRole('link', { name: 'View Components' })
      assert.equal(await getStarted.getAttribute('data-rmx-prefetch'), 'viewport')
      assert.equal(await viewComponents.getAttribute('data-rmx-prefetch'), 'viewport')
      let createLink = page.locator(`[data-docs-header] a[href="${href('create/')}"]`).first()
      assert.equal(await createLink.getAttribute('data-rmx-prefetch'), null, '/create/ is never prefetched')

      // Wait for viewport prefetch of /docs/installation/ to complete.
      let installPath = href('docs/installation/')
      await page.waitForFunction(() => true, null, { timeout: 5_000 })
      let deadline = Date.now() + 10_000
      while (
        Date.now() < deadline &&
        !requests.some((req) => req.pathname === installPath && req.prefetch === 'true')
      ) {
        await new Promise((resolve) => setTimeout(resolve, 50))
      }
      let installPrefetches = requests.filter((req) => req.pathname === installPath)
      assert.ok(installPrefetches.length >= 1, 'viewport link prefetched /docs/installation/')
      assert.equal(installPrefetches[0]!.cacheControl, docsHtmlCacheControl)
      assert.equal(installPrefetches[0]!.vary, null)

      // 2. Clicking the completed prefetched link navigates in-place without an additional HTML server request.
      await page.evaluate(() => Object.assign(window, { sameDocument: true }))
      let installCountBeforeClick = requests.filter((req) => req.pathname === installPath).length
      await getStarted.click()
      await waitForText(heading(page), 'Installation')
      assert.equal(await page.evaluate(() => 'sameDocument' in window), true, 'navigated in-place')
      assert.equal(
        requests.filter((req) => req.pathname === installPath).length,
        installCountBeforeClick,
        'completed prefetch answered click from HTTP cache without a second HTML transfer',
      )

      // Adjacent-page pager links declare viewport prefetch.
      let pagerLinks = page.locator(
        '[data-docs-pager] a, nav[aria-label="Pagination"] a, a[data-rmx-prefetch="viewport"]',
      )
      assert.ok((await pagerLinks.count()) >= 1, 'pager links opt into viewport prefetch')

      // 3. Intent prefetch held in flight: clicking joins the single in-flight request (1 HTML transfer on wire).
      let cliPath = href('docs/cli/')
      holdPath = cliPath
      heldGate = deferred()
      heldStarted = deferred()
      let cliCountBefore = requests.filter((req) => req.pathname === cliPath).length

      let cliLink = page
        .locator('#docs-navigation')
        .getByRole('list', { name: 'Sections' })
        .getByRole('link', { name: 'CLI', exact: true })
      assert.equal(await cliLink.getAttribute('data-rmx-prefetch'), 'intent')
      await cliLink.hover()
      await heldStarted.promise

      // Click while the prefetch is still held in flight.
      let clickPromise = cliLink.click()
      await new Promise((resolve) => setTimeout(resolve, 80))
      heldGate.resolve()
      holdPath = undefined
      await clickPromise
      await waitForText(heading(page), 'CLI')

      let cliRequests = requests.filter((req) => req.pathname === cliPath).slice(cliCountBefore)
      assert.equal(
        cliRequests.length,
        1,
        `click joined the in-flight prefetch with 1 server request, got ${JSON.stringify(cliRequests)}`,
      )
      assert.equal(cliRequests[0]!.prefetch, 'true')
      assert.equal(await page.evaluate(() => 'sameDocument' in window), true, 'still same document')
      assert.deepEqual(problems, [])
    },
  )

  it(
    'prefetches highlighted search results imperatively, cancels on highlight change and close, and recovers from changed destination or unusable prefetch',
    { timeout: 120_000 },
    async (t) => {
      let requests: Array<{ pathname: string; prefetch: string | null; aborted: boolean }> = []
      let fail500Path = href('docs/components/accordion/')
      let failed500Once = false
      let nonHtmlPath = href('docs/components/alert/')
      let sentNonHtmlOnce = false
      let holdPath1 = href('docs/components/dialog/')
      let holdGate1 = deferred()
      let holdStarted1 = deferred()
      let holdPath2 = href('docs/components/alert-dialog/')
      let holdGate2 = deferred()
      let holdStarted2 = deferred()

      let { page, problems } = await open(t, href('docs/installation/'), {
        async intercept(request, next) {
          let url = new URL(request.url)
          let entry = { pathname: url.pathname, prefetch: request.headers.get('X-Remix-Prefetch'), aborted: false }
          request.signal.addEventListener('abort', () => {
            entry.aborted = true
          })
          requests.push(entry)
          if (url.pathname === fail500Path && entry.prefetch === 'true' && !failed500Once) {
            failed500Once = true
            return new Response('Temporary failure', { status: 500, headers: { 'Content-Type': 'text/plain' } })
          }
          if (url.pathname === nonHtmlPath && entry.prefetch === 'true' && !sentNonHtmlOnce) {
            sentNonHtmlOnce = true
            return new Response('not html payload', { status: 200, headers: { 'Content-Type': 'text/plain' } })
          }
          if (url.pathname === holdPath1 && entry.prefetch === 'true') {
            holdStarted1.resolve()
            await holdGate1.promise
          }
          if (url.pathname === holdPath2 && entry.prefetch === 'true') {
            holdStarted2.resolve()
            await holdGate2.promise
          }
          return next(request)
        },
      })

      let waitForAbort = async (pathname: string) => {
        let deadline = Date.now() + 5_000
        while (Date.now() < deadline) {
          if (requests.some((r) => r.pathname === pathname && r.prefetch === 'true' && r.aborted)) return
          await new Promise((resolve) => setTimeout(resolve, 30))
        }
        assert.ok(false, `Expected held prefetch for ${pathname} to abort`)
      }

      // 1. Open search, type "Dialog", hover "Dialog" to start held imperative prefetch, then change highlight to "Alert Dialog":
      //    the first held prefetch must abort and the new highlight must start prefetching.
      await page.getByRole('button', { name: /Search the docs/ }).click()
      let dialog = await searchReady(page)
      await page.keyboard.type('Dialog')
      let dialogOption = dialog.getByRole('option', { name: /^Dialog$/ })
      let alertDialogOption = dialog.getByRole('option', { name: /^Alert Dialog$/ })
      await dialogOption.waitFor()
      await alertDialogOption.waitFor()
      // The first move over the results may only report where the pointer already was, so move again inside the option.
      let { x, y } = (await dialogOption.boundingBox())!
      await page.mouse.move(x + 4, y + 4)
      await dialogOption.hover()
      await holdStarted1.promise

      await alertDialogOption.hover()
      await waitForAbort(holdPath1)
      await holdStarted2.promise
      holdGate1.resolve()

      // 2. Dismiss search while the second prefetch is held: it must abort too.
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      await waitForAbort(holdPath2)
      holdGate2.resolve()

      // 3. Failed 500 prefetch on Accordion must not poison a subsequent real click navigation.
      let accordionLink = page.locator('#docs-navigation').getByRole('link', { name: 'Accordion', exact: true }).first()
      await accordionLink.hover()
      let deadline = Date.now() + 5_000
      while (Date.now() < deadline && !failed500Once) {
        await new Promise((resolve) => setTimeout(resolve, 40))
      }
      assert.equal(failed500Once, true, 'prefetch failed once with 500')

      await accordionLink.click()
      await waitForText(heading(page), 'Accordion')
      assert.equal(new URL(page.url()).pathname, fail500Path)

      // 4. Unusable non-HTML (200 text/plain) prefetch on Alert must not poison a subsequent real click navigation.
      let alertLink = page.locator('#docs-navigation').getByRole('link', { name: 'Alert', exact: true }).first()
      await alertLink.hover()
      deadline = Date.now() + 5_000
      while (Date.now() < deadline && !sentNonHtmlOnce) {
        await new Promise((resolve) => setTimeout(resolve, 40))
      }
      assert.equal(sentNonHtmlOnce, true, 'prefetch returned unusable non-HTML once')

      await alertLink.click()
      await waitForText(heading(page), 'Alert')
      assert.equal(new URL(page.url()).pathname, nonHtmlPath)

      // 5. Changed destination: hover Badge to prefetch it, then click Card instead -> navigates cleanly to Card.
      let badgeLink = page.locator('#docs-navigation').getByRole('link', { name: 'Badge', exact: true }).first()
      let cardLink = page.locator('#docs-navigation').getByRole('link', { name: 'Card', exact: true }).first()
      await badgeLink.hover()
      await cardLink.click()
      await waitForText(heading(page), 'Card')
      assert.equal(new URL(page.url()).pathname, href('docs/components/card/'))

      // Filter out the intentional 500 from our simulated prefetch failure.
      let realProblems = problems.filter((p) => !p.includes('500') || !p.includes('accordion'))
      assert.deepEqual(realProblems, [])
    },
  )

  it('reuses cached visited pages on Back/Forward without re-fetching, restores scroll and resets focus, falls back on cache miss, and keeps clicks and reloads on their ordinary policy', async (t) => {
    let htmlRequests: Array<{ pathname: string; frame: string | null }> = []
    let installPath = href('docs/installation/')
    let cliPath = href('docs/cli/')
    let themingPath = href('docs/theming/')

    let { page, problems } = await open(t, installPath, {
      httpCache: true,
      async intercept(request, next) {
        let url = new URL(request.url)
        let response = await next(request)
        if (response.headers.get('Content-Type')?.includes('text/html')) {
          htmlRequests.push({ pathname: url.pathname, frame: request.headers.get('X-Remix-Frame') })
          let policy = { [themingPath]: 'no-store', [cliPath]: 'public, max-age=1' }[url.pathname]
          if (policy) {
            let headers = new Headers(response.headers)
            headers.set('Cache-Control', policy)
            return new Response(response.body, { status: response.status, headers })
          }
        }
        return response
      },
    })

    await page.evaluate(() => Object.assign(window, { sameDocument: true }))

    // Visit CLI, whose cached copy goes stale after a second.
    let cliLink = page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Sections' })
      .getByRole('link', { name: 'CLI', exact: true })
    await cliLink.click()
    await waitForText(heading(page), 'CLI')

    // Scroll down on CLI then leave through a focused sidebar link.
    await page.evaluate(() => window.scrollTo(0, 320))
    let scrolledBeforeForward = await page.evaluate(() => window.scrollY)
    assert.ok(scrolledBeforeForward > 100, `Expected scrolled CLI page, got scrollY=${scrolledBeforeForward}`)
    let themingLink = page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Sections' })
      .getByRole('link', { name: 'Theming', exact: true })
    await themingLink.focus()
    await themingLink.click()
    await waitForText(heading(page), 'Theming')
    await themingLink.focus()
    // Past its max-age, CLI's cached copy is stale.
    await page.waitForTimeout(1_500)

    let cliCountBeforeBack = htmlRequests.filter((r) => r.pathname === cliPath).length
    let installCountBeforeBack = htmlRequests.filter((r) => r.pathname === installPath).length

    // Back to CLI -> the stale copy still answers without a request, the scroll comes back, and focus starts from the document again.
    await page.goBack()
    await waitForText(heading(page), 'CLI')
    assert.equal(await page.evaluate(() => 'sameDocument' in window), true, 'Back stayed in place')
    assert.equal(
      htmlRequests.filter((r) => r.pathname === cliPath).length,
      cliCountBeforeBack,
      'Back to visited CLI reused browser cache with 0 server transfers',
    )
    let scrollAfterBack = await page.evaluate(
      () =>
        new Promise<number>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve(window.scrollY))),
        ),
    )
    assert.equal(scrollAfterBack, scrolledBeforeForward, 'Back restored the scroll position')
    assert.equal(
      await page.evaluate(() => document.activeElement === document.body),
      true,
      'Back resets focus to the document, as an in-place navigation does',
    )

    // Back to Installation -> force-cache hit (0 new server HTML requests).
    await page.goBack()
    await waitForText(heading(page), 'Installation')
    assert.equal(
      htmlRequests.filter((r) => r.pathname === installPath).length,
      installCountBeforeBack,
      'Back to visited Installation reused browser cache with 0 server transfers',
    )

    // Forward to CLI (cached) then Forward to Theming (no-store -> cache miss falls back cleanly to network).
    await page.goForward()
    await waitForText(heading(page), 'CLI')
    let themingCountBeforeForward = htmlRequests.filter((r) => r.pathname === themingPath).length
    await page.goForward()
    await waitForText(heading(page), 'Theming')
    assert.ok(
      htmlRequests.filter((r) => r.pathname === themingPath).length > themingCountBeforeForward,
      'cache-miss Forward fell back cleanly to the network',
    )

    // Only Back and Forward reuse a stale copy: a click on its link asks the server.
    let cliCountBeforeClick = htmlRequests.filter((r) => r.pathname === cliPath).length
    await cliLink.click()
    await waitForText(heading(page), 'CLI')
    assert.ok(
      htmlRequests.filter((r) => r.pathname === cliPath).length > cliCountBeforeClick,
      'a click on a link to a stale page fetched it again',
    )

    // So does a reload, once the copy that click brought is stale too.
    await page.waitForTimeout(1_500)
    let cliCountBeforeReload = htmlRequests.filter((r) => r.pathname === cliPath).length
    await page.reload()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.ok(
      htmlRequests.filter((r) => r.pathname === cliPath).length > cliCountBeforeReload,
      'an ordinary reload of a stale page fetched it again',
    )
    assert.deepEqual(problems, [], problems.join('; '))
  })

  it('serves expected cache headers on preview routes and keeps native navigation working without JavaScript', async (t) => {
    let { page } = await open(t, href('docs/installation/'), { javaScript: false })
    let origin = new URL(page.url()).origin

    let eligible = await page.request.get(`${origin}${href('docs/components/button/')}`)
    assert.equal(eligible.status(), 200)
    assert.equal(eligible.headers()['cache-control'], docsHtmlCacheControl)
    assert.equal(eligible.headers()['vary'], undefined)

    for (let excluded of [href('create/'), href('blocks/view/login-01/'), `${href()}llms.txt`]) {
      let response = await page.request.get(`${origin}${excluded}`)
      assert.equal(response.status(), 200, excluded)
      assert.equal(response.headers()['cache-control'], undefined, excluded)
    }

    // Native anchor click works without JS.
    await page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Sections' })
      .getByRole('link', { name: 'CLI', exact: true })
      .click()
    await waitForText(heading(page), 'CLI')
    assert.equal(new URL(page.url()).pathname, href('docs/cli/'))
  })
})

describe('root attribute preservation during in-place docs navigation', () => {
  it('preserves data-theme and data-ready on <html> without dropping them while updating server metadata', async (t) => {
    let { page, problems } = await open(t, href('docs/installation/'), {
      colorScheme: 'light',
      async before(p) {
        await p.addInitScript(() => {
          let record = {
            firstTheme: null as string | null,
            drops: [] as Array<{ attr: string; value: string | null }>,
          }
          Object.assign(window, { preserveRecord: record })
          requestAnimationFrame(() => {
            record.firstTheme = document.documentElement.getAttribute('data-theme')
          })
          new MutationObserver((mutations) => {
            for (let m of mutations) {
              if (m.target !== document.documentElement || !m.attributeName) continue
              let val = document.documentElement.getAttribute(m.attributeName)
              if (
                (m.attributeName === 'data-theme' && val !== 'dark') ||
                (m.attributeName === 'data-ready' && val === null)
              ) {
                record.drops.push({ attr: m.attributeName, value: val })
              }
            }
          }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-theme', 'data-ready'] })
        })
      },
    })

    // Save dark theme and reload so first load starts with dark theme on frame 1.
    await page.locator('[data-docs-header]').getByRole('button', { name: 'Switch to dark theme' }).click()
    await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark')
    await page.reload()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    assert.equal(
      await page.evaluate(() => document.documentElement.getAttribute('data-rmx-preserve-attrs')),
      'data-theme data-ready',
    )
    assert.equal(
      await page.evaluate(
        () => (window as unknown as { preserveRecord: { firstTheme: string | null } }).preserveRecord.firstTheme,
      ),
      'dark',
      'first frame painted dark',
    )

    // Clear any initial drops prior to navigation and mark document identity.
    await page.evaluate(() => {
      let record = (window as unknown as { preserveRecord: { drops: unknown[] } }).preserveRecord
      record.drops = []
      Object.assign(window, { sameDocument: true })
    })

    let titleBefore = await page.title()
    let canonicalBefore = await page.locator('link[rel="canonical"]').getAttribute('href')

    await page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Sections' })
      .getByRole('link', { name: 'CLI', exact: true })
      .click()
    await waitForText(heading(page), 'CLI')

    assert.equal(await page.evaluate(() => 'sameDocument' in window), true, 'navigated in-place')
    let drops = await page.evaluate(
      () =>
        (window as unknown as { preserveRecord: { drops: Array<{ attr: string; value: string | null }> } })
          .preserveRecord.drops,
    )
    assert.deepEqual(drops, [], `data-theme and data-ready never dropped during navigation: ${JSON.stringify(drops)}`)
    assert.equal(await page.evaluate(() => document.documentElement.getAttribute('data-theme')), 'dark')
    assert.equal(await page.evaluate(() => document.documentElement.hasAttribute('data-ready')), true)
    assert.notEqual(await page.title(), titleBefore, '<title> updated to destination')
    assert.notEqual(
      await page.locator('link[rel="canonical"]').getAttribute('href'),
      canonicalBefore,
      'canonical updated',
    )
    assert.deepEqual(problems, [], problems.join('; '))
  })
})

describe('sidebar link pending() feedback during slow intercepted navigation', () => {
  it(
    'marks only the initiating sidebar link while slow navigation runs and clears on completion or failure',
    { timeout: 120_000 },
    async (t) => {
      let holdPath = href('docs/cli/')
      let failPath = href('docs/registry/')
      let holdGate: ReturnType<typeof deferred> | undefined
      let holdStarted: ReturnType<typeof deferred> | undefined
      let shouldFail = false
      let failObserved: ReturnType<typeof deferred> | undefined

      let { page, problems } = await open(t, href('docs/installation/'), {
        async intercept(request, next) {
          let url = new URL(request.url)
          if (url.pathname === holdPath && holdGate) {
            holdStarted?.resolve()
            await holdGate.promise
          }
          if (url.pathname === failPath && shouldFail) {
            shouldFail = false
            failObserved?.resolve()
            return new Response('Upstream error', { status: 500, headers: { 'Content-Type': 'text/plain' } })
          }
          return next(request)
        },
      })

      let cliLink = page
        .locator('#docs-navigation')
        .getByRole('list', { name: 'Sections' })
        .getByRole('link', { name: 'CLI', exact: true })
      let otherCliLink = page
        .locator('#docs-navigation')
        .getByRole('list', { name: 'Get Started' })
        .getByRole('link', { name: 'CLI', exact: true })
      let registryLink = page
        .locator('#docs-navigation')
        .getByRole('list', { name: 'Sections' })
        .getByRole('link', { name: 'Registry', exact: true })

      // 1. Slow intercepted click on CLI marks only the initiating CLI anchor, leaving siblings idle.
      holdGate = deferred()
      holdStarted = deferred()
      let clickCli = cliLink.click()
      await holdStarted.promise

      await page.waitForFunction(
        (targetHref) => {
          let el = document.querySelector(`#docs-navigation a[href="${targetHref}"]`)
          return el?.hasAttribute('data-pending') && el.getAttribute('aria-busy') === 'true'
        },
        holdPath,
        { timeout: 5_000 },
      )
      assert.equal(await registryLink.getAttribute('data-pending'), null, 'sibling sidebar link stays idle')
      assert.equal(await registryLink.getAttribute('aria-busy'), null, 'sibling sidebar link stays non-busy')
      assert.equal(
        await otherCliLink.getAttribute('data-pending'),
        null,
        'another anchor with the same href stays idle',
      )

      holdGate.resolve()
      holdGate = undefined
      await clickCli
      await waitForText(heading(page), 'CLI')
      assert.equal(await cliLink.getAttribute('data-pending'), null, 'pending clears after destination renders')
      assert.equal(await cliLink.getAttribute('aria-busy'), null)

      // 2. Failed navigation clears pending state cleanly and leaves next navigation working.
      shouldFail = true
      failObserved = deferred()
      await registryLink.click()
      await failObserved.promise
      await page.waitForFunction(
        (targetHref) => {
          let el = document.querySelector(`#docs-navigation a[href="${targetHref}"]`)
          return el !== null && !el.hasAttribute('data-pending') && !el.hasAttribute('aria-busy')
        },
        failPath,
        { timeout: 5_000 },
      )
      assert.equal(await registryLink.getAttribute('data-pending'), null, 'pending clears after failure')
      assert.equal(await registryLink.getAttribute('aria-busy'), null)

      await registryLink.click()
      await waitForText(heading(page), 'Registry')
      let realProblems = problems.filter((p) => !p.includes('500') || !p.includes('/docs/registry/'))
      assert.deepEqual(realProblems, [], realProblems.join('; '))
    },
  )
})

describe('Remix components docs guide and nested clientEntry hydration on Remix 3.5', () => {
  it('documents nested clientEntry hydration and frame reloadStart in both HTML and Markdown twin', async (t) => {
    let { page, problems } = await open(t, href('docs/remix-components/'))
    let origin = new URL(page.url()).origin
    let articleText = await page.locator('main').innerText()
    assert.ok(articleText.includes('Navigation and frame reloads'))
    assert.ok(articleText.includes('reloadStart'))
    assert.ok(articleText.includes('handle.context.set'))

    let mdResponse = await page.request.get(`${origin}${href()}docs/remix-components.md`)
    assert.equal(mdResponse.status(), 200)
    let md = await mdResponse.text()
    assert.ok(md.includes('Navigation and frame reloads'))
    assert.ok(md.includes('reloadStart'))
    assert.ok(md.includes('Client entries'))
    assert.ok(md.includes('independent'))
    assert.deepEqual(problems, [], problems.join('; '))
  })

  it('hydrates a nested clientEntry independently and delivers server-rendered context in Remix 3.5', async (t) => {
    let { createAssetServer } = await import('remix/assets')
    let { createElement } = await import('remix/component')
    let { render } = await import('remix/middleware/render')
    let { createRouter } = await import('remix/router')
    let { fileURLToPath } = await import('node:url')
    let { NestedEntriesPage } = await import('./fixtures/nested-entries/page.tsx')

    let root = fileURLToPath(new URL('../', import.meta.url))
    let entryFile = 'test/fixtures/nested-entries/entry.ts'
    let entriesFile = 'test/fixtures/nested-entries/entries.tsx'

    let assets = createAssetServer({
      rootDir: root,
      basePath: '/assets',
      mounts: { fixture: 'test/fixtures/nested-entries', npm: 'node_modules' },
      allowFiles: [entryFile, entriesFile],
      allowPackages: ['remix'],
      watch: false,
    })
    t.after(() => void assets.close())

    let script = await assets.getScriptEntry(entryFile)
    let router = createRouter({ middleware: [render({ assets })] })
    router.get('/', (context) => context.render(createElement(NestedEntriesPage, { script })))
    router.get(
      '/assets/*',
      async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
    )

    let ssrHtml = await (await router.fetch(new Request('http://localhost/'))).text()
    assert.ok(ssrHtml.includes('data-theme-ctx="studio"'), 'SSR delivered handle.context.set() to nested clientEntry')

    let server = await createTestServer((request) => router.fetch(request))
    let page = await t.serve(server)
    let errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))

    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 10_000 })

    let outerBtn = page.locator('[data-testid="outer-btn"]')
    let innerBtn = page.locator('[data-testid="inner-btn"]')
    assert.equal(await outerBtn.textContent(), 'Outer: 0')
    assert.equal(await innerBtn.textContent(), 'Clicks: 0')

    await outerBtn.click()
    await page.waitForFunction(() => document.querySelector('[data-testid="outer-btn"]')?.textContent === 'Outer: 1')
    await innerBtn.click()
    await page.waitForFunction(() => document.querySelector('[data-testid="inner-btn"]')?.textContent === 'Clicks: 1')
    assert.deepEqual(errors, [])
  })
})
