// Installs the workspace registry with the packed remixcn executable into
// clean Remix 3.4.0 apps, each item alone and every item together, then serves
// them: each browser imports every installed module of every app, and renders
// every example of the installed recipes and AI Elements patterns together on
// one page, where no two elements share an ID, each example keeps the styles it
// has alone, and using one example changes no other (#38).
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import type { BrowserContext, BrowserContextOptions } from 'playwright'
import * as assert from 'remix/assert'
import { createAssetServer } from 'remix/assets'
import type { Handle } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import { render } from 'remix/middleware/render'
import { createTestServer } from 'remix/node-fetch-server/test'
import { createRouter } from 'remix/router'
import { afterAll, beforeAll, describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { readModuleApi } from '../apps/docs/app/api.ts'
import { pages } from '../apps/docs/app/pages.ts'
import { isIconVariant } from '../packages/cli/src/registry.ts'
import { inPool, installInto, packCli, runNode } from './packed-cli.ts'
import { probe, probeHook, step, watchPage } from './phases.ts'
import { serveRegistry } from './static-server.ts'

type Page = Awaited<ReturnType<TestContext['serve']>>

const records = 'catalog-install'
const it = probe(records)

const root = fileURLToPath(new URL('..', import.meta.url))
const installed = 'app/ui/public'
const names: string[] = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8')).items.map(
  (item: { name: string }) => item.name,
)
/** Each app's folder in the scratch folder, which also names its path under the asset server. */
const combinedApp = 'combined'
const aloneApps = names.map((name) => `alone-${name}`)

/**
 * The examples of each recipe and pattern that installs its own examples, as
 * its site page shows them, apart from the ones that need props the page gives.
 */
const shownExamples = pages.flatMap((page) => {
  let reference = page.reference
  if (!reference || !reference.exampleFile.startsWith('registry/examples/')) return []
  if (reference.exampleFile.endsWith('-example.tsx')) return []
  let parts = readModuleApi(reference.exampleFile).parts
  return reference.examples
    .filter((name) =>
      parts
        .find((part) => part.name === name)!
        .props.members.every((member) => member.optional || member.name === 'children'),
    )
    .map((name) => ({
      file: `${installed}/components/${reference.exampleFile.slice('registry/examples/'.length)}`,
      name,
      key: `${reference.name}/${name}`,
    }))
})

/** The computed properties each example's elements must keep, whatever renders beside them. */
const styleProperties = [
  'display',
  'position',
  'visibility',
  'opacity',
  'z-index',
  'color',
  'background-color',
  'background-image',
  'font-family',
  'font-size',
  'font-weight',
  'line-height',
  'text-align',
  'text-decoration-line',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'border-top-width',
  'border-right-width',
  'border-bottom-width',
  'border-left-width',
  'border-top-style',
  'border-top-color',
  'border-top-left-radius',
  'box-shadow',
  'outline-style',
  'gap',
  'flex-direction',
  'align-items',
  'justify-content',
  'overflow-x',
  'overflow-y',
  'cursor',
]

/** Each example's elements in document order, each as its tag and its computed `properties`, keyed by its example. */
function examplesStyles(page: Page): Promise<Record<string, string[]>> {
  return page.evaluate((properties) => {
    // A transition still running from the first style, before the theme
    // applied, would read as its start: settle it at its end, the style the
    // element has. Animations stop at their first frame, so both pages match.
    // A scroll-driven animation, such as scrollFade()'s, follows its
    // scroller's position, which both pages share, and takes no time.
    for (let animation of document.getAnimations()) {
      if (animation.timeline !== document.timeline) continue
      if (animation instanceof CSSTransition) {
        animation.finish()
      } else {
        animation.pause()
        animation.currentTime = 0
      }
    }
    let styles: Record<string, string[]> = {}
    for (let section of document.querySelectorAll<HTMLElement>('section[data-example]')) {
      styles[section.dataset.example!] = [...section.querySelectorAll('*')].map((element) => {
        let style = getComputedStyle(element)
        return `${element.tagName.toLowerCase()} ${properties.map((name) => `${name}: ${style.getPropertyValue(name)}`).join('; ')}`
      })
    }
    return styles
  }, styleProperties)
}

/** Where two lists of element styles first differ, or nothing when they're equal. */
function firstDifference(first: string[], second: string[]): string | undefined {
  if (first.length !== second.length) return `${first.length} and ${second.length} elements`
  let index = first.findIndex((style, element) => style !== second[element])
  if (index === -1) return undefined
  let properties = (style: string) => style.split('; ')
  let changed = properties(first[index]!).filter((property) => !properties(second[index]!).includes(property))
  let into = properties(second[index]!).filter((property) => !properties(first[index]!).includes(property))
  return `element ${index}, ${first[index]!.split(' ')[0]}: ${changed.join('; ')} became ${into.join('; ')}`
}

/** Each example's markup, with the state of its form controls, which the markup doesn't show, keyed by its example. */
function examplesState(page: Page): Promise<Record<string, string>> {
  return page.evaluate(() => {
    let state: Record<string, string> = {}
    for (let section of document.querySelectorAll<HTMLElement>('section[data-example]')) {
      let controls = [...section.querySelectorAll<HTMLInputElement>('input, textarea, select')].map(
        (control) => `${control.value} ${control.checked}`,
      )
      state[section.dataset.example!] = `${section.innerHTML}\n${controls.join('\n')}`
    }
    return state
  })
}

describe('the catalog installed in clean apps', () => {
  let scratch = ''
  let registry: Awaited<ReturnType<typeof serveRegistry>> | undefined

  beforeAll(
    probeHook(records, 'beforeAll (suite setup)', async (hook) => {
      scratch = mkdtempSync(join(tmpdir(), 'remixcn-catalog-e2e-'))
      let { bin } = await hook.step('pack the CLI', () => packCli(scratch))
      let out = join(scratch, 'site/r')
      let build = await hook.step('build the temporary registry', () =>
        runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch),
      )
      assert.equal(build.status, 0, build.stdout + build.stderr)
      registry = await hook.step('serve the temporary registry', () => serveRegistry(out, '/remixcn/r/'))

      // Each icon library's item replaces icons.tsx, so it installs only alone.
      await hook.step('install every item but the icon libraries together', () =>
        installInto(
          bin,
          join(scratch, combinedApp),
          registry!.url,
          names.filter((name) => !isIconVariant(name)),
        ),
      )
      await inPool(names, 8, (name) =>
        hook.step(`install ${name} alone`, () =>
          installInto(bin, join(scratch, `alone-${name}`), registry!.url, [name]),
        ),
      )
    }),
    { timeout: 240_000 },
  )

  afterAll(
    probeHook(records, 'afterAll (suite cleanup)', async (hook) => {
      await hook.step('close the temporary registry', async () => registry?.close())
      await hook.step('remove the scratch folder', async () => {
        if (scratch) rmSync(scratch, { recursive: true, force: true })
      })
    }),
  )

  /** The installed TypeScript modules of `app`, as paths from the scratch folder. */
  function modulesOf(app: string): string[] {
    return readdirSync(join(scratch, app, installed), { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => `${app}/${installed}/${file.replaceAll('\\', '/')}`)
      .sort()
  }

  /**
   * Serves every installed app from one asset server, each under its folder's
   * name: `/imports/<app>` imports each of its modules, and `/examples` renders
   * every example of the combined app, or with `?only=<key>` that one alone.
   */
  async function serveApps(t: TestContext) {
    let apps = [combinedApp, ...aloneApps]
    let assets = createAssetServer({
      basePath: '/assets',
      rootDir: scratch,
      mounts: {
        ...Object.fromEntries(apps.map((app) => [app, app])),
        npm: relative(scratch, join(root, 'node_modules')),
      },
      allowFiles: ['*/app/**/public/**'],
      allowPackages: ['remix'],
      watch: false,
    })
    t.after(function closeAssets() {
      return assets.close()
    })

    let theme = await step(t, 'resolve the theme', () => assets.getHref(`${combinedApp}/${installed}/lib/theme.css`))
    let entry = await step(t, 'resolve the script entry', () =>
      assets.getScriptEntry(`${combinedApp}/app/public/entry.ts`),
    )
    let examples = await step(t, 'import the examples on the server', () =>
      Promise.all(
        shownExamples.map(async ({ file, name, key }) => ({
          key,
          Component: (await import(pathToFileURL(join(scratch, combinedApp, file)).href))[name],
        })),
      ),
    )

    function ExamplesPage(handle: Handle<{ only: string | null }>) {
      return () => (
        <html lang="en">
          <head>
            <meta charSet="utf-8" />
            <title>Every recipe and pattern example</title>
            <link rel="stylesheet" href={theme} />
            <style>{'html { overflow-y: scroll }'}</style>
            <ImportMap value={entry.importMap} />
            <script type="module" src={entry.href}></script>
          </head>
          <body>
            <main>
              <h1>Every recipe and pattern example</h1>
              {examples
                .filter(({ key }) => handle.props.only === null || key === handle.props.only)
                .map(({ key, Component }) => (
                  <section key={key} data-example={key}>
                    <Component />
                  </section>
                ))}
            </main>
          </body>
        </html>
      )
    }

    let router = createRouter({ middleware: [render({ assets })] })
    router.get(
      '/assets/*path',
      async ({ request }) => (await assets.fetch(request)) ?? new Response('Not Found', { status: 404 }),
    )
    router.get('/imports/:app', async ({ params }) => {
      if (!apps.includes(params.app)) return new Response('Not Found', { status: 404 })
      let modules = modulesOf(params.app)
      let importMap = await assets.getImportMap(modules)
      let hrefs = await Promise.all(modules.map((file) => assets.getHref(file)))
      return new Response(
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Every installed module</title><script type="importmap">${JSON.stringify(importMap)}</script></head><body><script type="module">
let failed = []
for (let href of ${JSON.stringify(hrefs)}) {
  try { await import(href) } catch (error) { failed.push(href + ': ' + error) }
}
document.documentElement.dataset.imported = String(${hrefs.length} - failed.length)
document.documentElement.dataset.failed = JSON.stringify(failed)
</script></body></html>`,
        { headers: { 'content-type': 'text/html; charset=utf-8' } },
      )
    })
    router.get('/examples', (context) => context.render(<ExamplesPage only={context.url.searchParams.get('only')} />))

    let server = await step(t, 'start the server', () => createTestServer(router.fetch))
    // The runner runs cleanups in the order they were added, and t.serve() adds the close of its page
    // and server. So a context a test opens beside that page closes first: on Node 24.3.0 a connection
    // it keeps open, even one that never sent a request, holds the server's close (#620). A test that
    // ends before it opens a context has nothing to close.
    let contexts: BrowserContext[] = []
    t.after(function closeContexts() {
      return Promise.all(contexts.map((context) => context.close()))
    })
    // t.serve() adds its cleanup only once it opened its page, so a server it never took closes here.
    let served = await step(t, "open t.serve's page", () => t.serve(server)).catch(async (error: unknown) => {
      await step(t, 'close the server t.serve() never took', () => server.close())
      throw error
    })
    let page = watchPage(t, served)
    let browser = page.context().browser()!
    /** Opens a context of its own on the same server, which closes before the server does. */
    let newContext = async (options: BrowserContextOptions = {}) => {
      let context = await browser.newContext({ baseURL: server.baseUrl, ...options })
      contexts.push(context)
      return context
    }
    let errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    return { page, errors, newContext }
  }

  /** Opens `/imports/<app>` and returns the modules it imported and the imports that failed. */
  async function importAll(page: Page, app: string) {
    await page.goto(`/imports/${app}`)
    let html = page.locator('html[data-failed]')
    let failed: string[] = JSON.parse((await html.getAttribute('data-failed', { timeout: 60_000 })) ?? '[]')
    return { imported: Number(await html.getAttribute('data-imported')), failed }
  }

  it('imports every installed module of the whole catalog in the browser', { timeout: 120_000 }, async (t) => {
    let { page, errors } = await serveApps(t)

    let { imported, failed } = await importAll(page, combinedApp)

    assert.deepEqual(failed, [])
    assert.ok(imported > 100, `${imported} modules`)
    assert.deepEqual(errors, [])
  })

  it('imports every installed module of each item installed alone in the browser', { timeout: 300_000 }, async (t) => {
    let { page, errors } = await serveApps(t)

    let failures: string[] = []
    for (let app of aloneApps) {
      let { imported, failed } = await importAll(page, app)
      if (imported !== modulesOf(app).length || failed.length > 0) {
        failures.push(`${app}: imported ${imported} of ${modulesOf(app).length}\n${failed.join('\n')}`)
      }
      failures.push(...errors.splice(0).map((error) => `${app}: ${error}`))
    }

    assert.deepEqual(failures, [], failures.join('\n'))
  })

  it(
    'renders and hydrates every recipe and pattern example on one page, with no ID used twice',
    { timeout: 120_000 },
    async (t) => {
      let { page, errors } = await serveApps(t)

      await page.goto('/examples')
      await page.locator('html[data-hydrated]').waitFor({ state: 'attached', timeout: 60_000 })

      let sections = page.locator('section[data-example]')
      assert.equal(await sections.count(), shownExamples.length)
      for (let index = 0; index < shownExamples.length; index++) {
        let section = sections.nth(index)
        assert.ok(
          (await section.innerHTML()).length > 0,
          `${await section.getAttribute('data-example')} rendered nothing`,
        )
      }
      assert.ok(shownExamples.length >= 40, `${shownExamples.length} examples`)

      let ids = await page.evaluate(() => [...document.querySelectorAll('[id]')].map((element) => element.id))
      assert.ok(ids.length > 100, `${ids.length} IDs`)
      assert.deepEqual(
        ids.filter((id, index) => ids.indexOf(id) !== index),
        [],
      )
      assert.deepEqual(errors, [])
    },
  )

  it(
    'gives each example the same computed styles beside every other example as alone',
    { timeout: 240_000 },
    async (t) => {
      let { newContext } = await serveApps(t)
      let context = await step(t, 'open the context without JavaScript', () => newContext({ javaScriptEnabled: false }))
      let server = watchPage(t, await step(t, 'open the page without JavaScript', () => context.newPage()), {
        label: 'no-JavaScript page',
        watchdog: false,
      })

      await server.goto('/examples')
      let together = await examplesStyles(server)
      assert.deepEqual(
        Object.keys(together),
        shownExamples.map(({ key }) => key),
      )

      let differences: string[] = []
      for (let { key } of shownExamples) {
        await server.goto(`/examples?only=${encodeURIComponent(key)}`)
        let alone = (await examplesStyles(server))[key]!
        assert.ok(alone.length > 0, `${key} rendered no element alone`)
        let difference = firstDifference(alone, together[key]!)
        if (difference) differences.push(`${key} alone and together: ${difference}`)
      }

      assert.deepEqual(differences, [], differences.join('\n'))
    },
  )

  it('keeps every other example as it was while one example is used', { timeout: 120_000 }, async (t) => {
    let { page, errors } = await serveApps(t)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/examples')
    await page.locator('html[data-hydrated]').waitFor({ state: 'attached', timeout: 60_000 })

    // Demos that stream or tick change on their own, so only examples that
    // hold still for a second count.
    let first = await examplesState(page)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    let second = await examplesState(page)
    let still = Object.keys(first).filter((key) => first[key] === second[key])
    assert.ok(
      still.length >= shownExamples.length / 2,
      `${still.length} of ${shownExamples.length} examples hold still`,
    )

    let uses: Array<{ key: string; use: (section: ReturnType<Page['locator']>) => Promise<void> }> = [
      {
        key: 'reasoning/ReasoningCollapsed',
        async use(section) {
          let trigger = section.locator('button[aria-expanded]').first()
          await trigger.click()
          assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
        },
      },
      {
        key: 'data-table/DataTableDemo',
        async use(section) {
          let checkbox = section.getByRole('checkbox', { name: 'Select ken99@example.com' })
          await checkbox.check()
          assert.ok(await checkbox.isChecked())
        },
      },
    ]

    for (let { key, use } of uses) {
      assert.ok(still.includes(key), `${key} must hold still before it's used`)
      let others = still.filter((other) => other !== key)
      // Hover styles follow the pointer, so it rests on the heading for each snapshot.
      await page.mouse.move(0, 0)
      let stateBefore = await examplesState(page)
      let stylesBefore = await examplesStyles(page)

      await use(page.locator(`section[data-example="${key}"]`))

      await page.mouse.move(0, 0)
      let stateAfter = await examplesState(page)
      let stylesAfter = await examplesStyles(page)
      assert.notEqual(stateAfter[key], stateBefore[key], `using ${key} changed nothing`)
      assert.deepEqual(
        others.filter((other) => stateAfter[other] !== stateBefore[other]),
        [],
        `using ${key} changed other examples`,
      )
      let restyled = others.flatMap((other) => {
        let difference = firstDifference(stylesBefore[other]!, stylesAfter[other]!)
        return difference ? [`${other} before and after: ${difference}`] : []
      })
      assert.deepEqual(restyled, [], `using ${key} restyled other examples:\n${restyled.join('\n')}`)
    }
    assert.deepEqual(errors, [])
  })
})
