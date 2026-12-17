import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { basePath, href, markdownHref } from '../apps/docs/app/site.ts'
import { localOrigin, loopbackHost } from '../apps/docs/local-address.ts'
import { describeError, freePort, spawnGroup } from './docs-dev.ts'

const repoRoot = fileURLToPath(new URL('../', import.meta.url))

/**
 * Copies the minimal workspace files needed by `bun run docs:dev` into an
 * isolated temp directory (with node_modules and static fixtures symlinked) so
 * live file edits never touch tracked repo files or race parallel test workers.
 */
function createIsolatedDocsWorkspace(): string {
  let dir = mkdtempSync(join(tmpdir(), 'remixcn-docs-hmr-'))
  for (let file of ['package.json', 'tsconfig.json', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'SOURCES.md']) {
    cpSync(join(repoRoot, file), join(dir, file))
  }
  symlinkSync(join(repoRoot, 'node_modules'), join(dir, 'node_modules'), 'dir')
  symlinkSync(join(repoRoot, 'scripts'), join(dir, 'scripts'), 'dir')
  cpSync(join(repoRoot, 'apps/docs'), join(dir, 'apps/docs'), { recursive: true })
  cpSync(join(repoRoot, 'registry'), join(dir, 'registry'), { recursive: true })
  cpSync(join(repoRoot, 'packages/cli'), join(dir, 'packages/cli'), {
    recursive: true,
    filter: (source) => !source.endsWith(`${join('packages/cli', 'dist')}`),
  })
  cpSync(join(repoRoot, 'skills'), join(dir, 'skills'), { recursive: true })
  mkdirSync(join(dir, 'test/fixtures/registries'), { recursive: true })
  symlinkSync(
    join(repoRoot, 'test/fixtures/registries/installable'),
    join(dir, 'test/fixtures/registries/installable'),
    'dir',
  )
  return dir
}

async function waitFor<T>(
  predicate: () => T | Promise<T>,
  label: string | (() => string),
  timeoutMs = 60_000,
): Promise<T> {
  let deadline = Date.now() + timeoutMs
  let lastError: unknown
  while (Date.now() < deadline) {
    try {
      let value = await predicate()
      if (value) return value
    } catch (error) {
      lastError = error
    }
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
  let name = typeof label === 'function' ? label() : label
  throw new Error(`Timed out waiting for ${name}${lastError ? `: ${describeError(lastError)}` : ''}`)
}

describe('docs:dev Bun HMR end-to-end across browsers', () => {
  it(
    'preserves live browser component state, loads changed imports, refreshes server content/Markdown/search, and restarts on unaccepted server edits',
    { timeout: 300_000 },
    async (t) => {
      let workspace = createIsolatedDocsWorkspace()
      t.after(() => rmSync(workspace, { recursive: true, force: true }))

      let port = await freePort(loopbackHost)
      let hmrPort = await freePort(loopbackHost)
      let supervisor = spawnGroup('bun', ['apps/docs/hmr.ts'], {
        cwd: workspace,
        env: { ...process.env, NODE_ENV: 'development', PORT: String(port), HMR_PORT: String(hmrPort) },
      })
      let { stdout } = supervisor
      t.after(() => supervisor.stop())

      let closed = false
      let stopSupervisor = async () => {
        if (closed) return
        closed = true
        if (supervisor.child.exitCode === null) {
          supervisor.child.kill('SIGTERM')
          let timer: ReturnType<typeof setTimeout> | undefined
          await Promise.race([supervisor.exited, new Promise((resolve) => (timer = setTimeout(resolve, 10_000)))])
          clearTimeout(timer)
        }
        await supervisor.stop()
      }

      let origin = localOrigin(port)
      let expectedAddress = `${origin}${basePath}`
      await waitFor(
        () => stdout.join('').includes(`RemixCN docs: ${expectedAddress}`),
        () => `docs:dev startup line (${supervisor.output()})`,
      )
      await waitFor(
        async () => {
          let res = await fetch(expectedAddress)
          await res.body?.cancel()
          return res.status === 200
        },
        () => `HTTP 200 on docs:dev root (${supervisor.output()})`,
      )

      let page = await t.serve({ baseUrl: origin, close: stopSupervisor })
      let errors: string[] = []
      page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

      let hmrStreamConnected = false
      page.on('request', (request) => {
        if (request.url() === `http://${loopbackHost}:${hmrPort}/hmr`) hmrStreamConnected = true
      })

      // 1. Open interactive Accordion component docs page and verify browser HMR stream connects.
      await page.goto(href('docs/components/accordion/'))
      await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
      await waitFor(() => hmrStreamConnected, 'browser EventSource connection to loopback /hmr')

      // Each Bun child prints the address once it listens, so the lines count the children.
      let childStarts = () => stdout.join('').split('RemixCN docs: ').length - 1
      assert.equal(childStarts(), 1)
      await page.evaluate(() => {
        ;(window as unknown as Record<string, string>).__hmrDocumentToken = 'same-document-1'
      })

      // Expand the second accordion item ("What is your return policy?") to establish live component state.
      let returnsTrigger = page.getByRole('button', { name: 'What is your return policy?' })
      await returnsTrigger.click()
      await waitFor(
        async () => (await returnsTrigger.getAttribute('aria-expanded')) === 'true',
        'accordion item expanded',
      )

      // 2. Edit the browser example component and verify state-preserving HMR without document reload or child restart.
      let accordionExamplePath = join(workspace, 'registry/examples/accordion-example.tsx')
      let originalAccordionSource = readFileSync(accordionExamplePath, 'utf8')
      let editedAccordionSource = originalAccordionSource
        .replace('What is your return policy?', 'What is your HMR return policy?')
        .replace(
          'Returns accepted within 30 days. Items must be unused and in original packaging. Refunds processed within 5-7 business days.',
          'HMR live update preserved open accordion state!',
        )
      assert.notEqual(editedAccordionSource, originalAccordionSource)
      writeFileSync(accordionExamplePath, editedAccordionSource)

      let updatedTrigger = page.getByRole('button', { name: 'What is your HMR return policy?' })
      await updatedTrigger.waitFor({ state: 'visible', timeout: 60_000 })
      await page
        .getByText('HMR live update preserved open accordion state!')
        .waitFor({ state: 'visible', timeout: 60_000 })
      assert.equal(await updatedTrigger.getAttribute('aria-expanded'), 'true', 'live expanded state must be preserved')
      assert.equal(
        await page.evaluate(() => (window as unknown as Record<string, string>).__hmrDocumentToken),
        'same-document-1',
        'browser component HMR must not trigger a full document reload',
      )
      assert.equal(childStarts(), 1, 'browser component HMR must not restart the Bun server child')

      // 3. Add a new helper module and import it from the browser component to verify changed asset imports load cleanly.
      let helperPath = join(workspace, 'registry/examples/hmr-import-note.ts')
      writeFileSync(helperPath, "export const hmrImportNote = 'Loaded from new HMR asset import!'\n")
      let withNewImport = editedAccordionSource
        .replace(
          "import { card } from '#remixcn/ui/card.tsx'",
          "import { card } from '#remixcn/ui/card.tsx'\nimport { hmrImportNote } from './hmr-import-note.ts'",
        )
        .replace(
          "'HMR live update preserved open accordion state!'",
          '`HMR live update preserved open accordion state! ${hmrImportNote}`',
        )
      writeFileSync(accordionExamplePath, withNewImport)

      await page.getByText('Loaded from new HMR asset import!').waitFor({ state: 'visible', timeout: 60_000 })
      assert.equal(await updatedTrigger.getAttribute('aria-expanded'), 'true')
      assert.equal(
        await page.evaluate(() => (window as unknown as Record<string, string>).__hmrDocumentToken),
        'same-document-1',
      )

      // Reloading the page also loads the updated import map and newly imported asset cleanly.
      await page.reload()
      await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
      let reloadedTrigger = page.getByRole('button', { name: 'What is your HMR return policy?' })
      await reloadedTrigger.click()
      await page.getByText('Loaded from new HMR asset import!').waitFor({ state: 'visible', timeout: 60_000 })

      // 4. An accepted edit of a component's own file reaches the source its page shows, without a restart.
      let spinnerPath = join(workspace, 'registry/ui/spinner.tsx')
      let spinnerSource = readFileSync(spinnerPath, 'utf8')
      let editedSpinner = spinnerSource.replace(/^export function/m, '// HMR_MANUAL_SOURCE_MARKER\n$&')
      assert.notEqual(editedSpinner, spinnerSource)
      writeFileSync(spinnerPath, editedSpinner)
      let spinnerPage = 'docs/components/spinner/'
      for (let url of [href(spinnerPage), markdownHref(spinnerPage)]) {
        await waitFor(async () => {
          let response = await fetch(new URL(url, origin))
          return (await response.text()).includes('HMR_MANUAL_SOURCE_MARKER')
        }, `${url} with the edited source`)
      }
      assert.equal(childStarts(), 1)

      // 5. A server component updates in place: the open home page shows it without a reload or a restart.
      await page.goto(href(''))
      await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
      await page.evaluate(() => {
        ;(window as unknown as Record<string, string>).__hmrHomeToken = 'same-home'
      })
      let heroPath = join(workspace, 'apps/docs/app/hero.tsx')
      let heroSource = readFileSync(heroPath, 'utf8')
      let editedHero = heroSource.replace('{summary}</p>', '{summary} HMR_HERO_MARKER</p>')
      assert.notEqual(editedHero, heroSource)
      writeFileSync(heroPath, editedHero)
      await page.getByText('HMR_HERO_MARKER').waitFor({ state: 'visible', timeout: 60_000 })
      assert.equal(await page.evaluate(() => (window as unknown as Record<string, string>).__hmrHomeToken), 'same-home')
      assert.equal(childStarts(), 1, 'an accepted server component must not restart the Bun server child')

      // 6. Navigate to server-rendered docs Introduction page and verify unaccepted server edit triggers child restart,
      //    refreshes open page via server:update without full document reload, and updates navigation, Markdown, and search.
      await page.goto(href('docs/'))
      await page.waitForFunction(() => document.documentElement.dataset.ready === 'true')
      await page.evaluate(() => {
        ;(window as unknown as Record<string, string>).__hmrServerToken = 'same-server-doc-1'
      })

      let introPath = join(workspace, 'apps/docs/app/content/introduction.tsx')
      let originalIntroSource = readFileSync(introPath, 'utf8')
      let editMarker = 'HMR_SERVER_CONTENT_MARKER_350'
      let editedIntroSource = originalIntroSource.replace(
        'This is not a component package. It is the source of your Remix 3 components.',
        `This is not a component package. ${editMarker}.`,
      )
      assert.notEqual(editedIntroSource, originalIntroSource)
      writeFileSync(introPath, editedIntroSource)

      // Unaccepted server export (`export const page`) triggers child restart and resumes rendering.
      await waitFor(() => childStarts() === 2, 'supervised Bun child restart after unaccepted server edit')

      // Open page refreshes via server:update -> app.frames.top.reload() without full browser document reload.
      await page.getByText(editMarker).waitFor({ state: 'visible', timeout: 60_000 })
      assert.equal(
        await page.evaluate(() => (window as unknown as Record<string, string>).__hmrServerToken),
        'same-server-doc-1',
        'server:update should reload the top frame without a hard browser document reload',
      )

      // Subsequent client navigation reflects the server edit.
      await page.getByRole('link', { name: 'Installation' }).first().click()
      await page.getByRole('heading', { level: 1, name: 'Installation' }).waitFor({ state: 'visible', timeout: 60_000 })
      await page.getByRole('link', { name: 'Introduction' }).first().click()
      await page.getByText(editMarker).waitFor({ state: 'visible', timeout: 60_000 })

      // Rendered Markdown twin reflects the edit with no-store.
      let mdResponse = await fetch(new URL(markdownHref('docs/'), origin))
      assert.equal(mdResponse.status, 200)
      assert.equal(mdResponse.headers.get('cache-control'), 'no-store')
      assert.ok((await mdResponse.text()).includes(editMarker), 'Markdown twin must include server edit')

      // Search index endpoint and live Search UI both reflect the server edit.
      let searchResponse = await fetch(`${origin}${basePath}search-index.json`)
      assert.equal(searchResponse.status, 200)
      assert.equal(searchResponse.headers.get('cache-control'), 'no-store')
      assert.ok((await searchResponse.text()).includes(editMarker), 'search-index.json must include server edit')

      await page.locator('[data-docs-search-trigger]').click()
      let searchInput = page.locator('dialog input[type="search"], dialog input[role="combobox"]').first()
      await searchInput.waitFor({ state: 'visible', timeout: 10_000 })
      await searchInput.fill(editMarker)
      await page.locator('dialog').getByText(editMarker).first().waitFor({ state: 'visible', timeout: 60_000 })

      assert.deepEqual(errors, [], `Unexpected page errors:\n${errors.join('\n')}`)
    },
  )
})
