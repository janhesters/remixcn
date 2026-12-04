import { readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

const root = fileURLToPath(new URL('..', import.meta.url))

interface PlaywrightConfig {
  retries?: number
  projects?: Array<{ name: string; use?: Record<string, unknown> }>
  use?: { viewport?: { width: number; height: number }; [option: string]: unknown }
}

function readJson(file: string) {
  return JSON.parse(readFileSync(`${root}/${file}`, 'utf8'))
}

async function importConfig(file: string): Promise<PlaywrightConfig> {
  let module = (await import(pathToFileURL(`${root}/${file}`).href)) as { default: PlaywrightConfig }
  return module.default
}

// Since @remix-run/test 1.1.0, the browser runner puts the frame of the file
// that runs next first in its page, so it stays in the window (#116), and both
// lanes share one config in Playwright's default 1280 by 720 window.
describe('browser lanes', () => {
  it('runs the browser and end-to-end tests through the shared config', () => {
    let scripts = readJson('package.json').scripts as Record<string, string>
    assert.equal(scripts['test:browser'], 'remix test --type browser')
    assert.equal(scripts['test:e2e'], 'remix test --type e2e')
    assert.equal(readJson('remix.json').test.playwright.configFile, './playwright.config.ts')
  })

  it('runs in Chromium, Firefox and WebKit', async () => {
    let config = await importConfig('playwright.config.ts')

    assert.deepEqual(
      config.projects?.map((project) => [project.name, project.use?.browserName]),
      [
        ['chromium', 'chromium'],
        ['firefox', 'firefox'],
        ['webkit', 'webkit'],
      ],
    )
  })

  it('runs in the default window', async () => {
    let config = await importConfig('playwright.config.ts')

    assert.equal(config.use?.viewport, undefined)
    for (let project of config.projects ?? []) {
      assert.equal(project.use?.viewport, undefined, `${project.name} viewport`)
    }
  })

  it('retries a failed test once in CI and never locally, as check reads it', async () => {
    let config = await importConfig('playwright.config.ts')

    assert.equal(config.retries, process.env.CI ? 1 : 0)
  })
})
