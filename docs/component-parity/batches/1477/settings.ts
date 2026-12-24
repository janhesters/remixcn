// Reads the family's main demos (#1477) on shadcn's page and on a local build
// with more contrast and in forced colors, at rest, focused and open, and
// writes what differs in each setting. It uses the recorded comparison's own
// capture, so the parts and states are the same. It reaches ui.shadcn.com, so
// no check lane runs it.
//
// Usage: node docs/component-parity/batches/1477/settings.ts [<component> …] --out <dir> [--jobs 4]
// dist/site is the build. tables.ts makes the tables.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser } from 'playwright'

import { createFileCache, createLimit, measureDemo } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Side } from '../../style-specs.ts'
import { serveLocal } from '../../styles.ts'
import { pairs } from './pairs.ts'
import { family } from './reasons.ts'

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, jobs: { type: 'string', default: '4' } },
})
if (!values.out) throw new Error('Name --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const settings = {
  'more contrast': { contrast: 'more' },
  'forced colors': { forcedColors: 'active' },
} as const
type Setting = keyof typeof settings

const browser = await chromium.launch()
const local = await serveLocal()
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', remixcn: local.origin }
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const failures: string[] = []

/** The browser, with a reader's setting on every context the capture opens. */
const set = (setting: Setting) =>
  ({
    newContext: (options: Parameters<Browser['newContext']>[0]) =>
      browser.newContext({ ...options, ...settings[setting] }),
  }) as Browser

const chosen = family.filter((name) => !positionals.length || positionals.includes(name))
try {
  await Promise.all(
    chosen.map(async (name) => {
      let spec = styleSpecs.find((candidate) => candidate.name === name)!
      let read = await Promise.all(
        (Object.keys(settings) as Setting[]).map(async (setting) => {
          let measure = (side: Side) =>
            measureDemo({
              browser: set(setting),
              spec,
              side,
              origin: origins[side],
              limit,
              cache: side === 'shadcn' ? cache : undefined,
            })
          let [shadcn, remixcn] = await Promise.all([measure('shadcn'), measure('remixcn')])
          failures.push(...[...shadcn.failures, ...remixcn.failures].map((failure) => `${setting}: ${failure}`))
          let compared = pairs(shadcn.styles, remixcn.styles)
          let differs = compared.flatMap(({ same, ...pair }) => (same ? [] : [pair]))
          return [setting, { compared: compared.length, differs }]
        }),
      )
      writeFileSync(join(out, `${name}.json`), `${JSON.stringify(Object.fromEntries(read))}\n`)
      console.log(name)
    }),
  )
} finally {
  await browser.close()
  local.close()
}
console.log(`Couldn't be measured: ${failures.length}`)
for (let failure of failures) console.log(`  ${failure}`)
process.exitCode = failures.length ? 1 : 0
