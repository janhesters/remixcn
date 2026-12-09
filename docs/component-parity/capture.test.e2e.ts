import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { Browser, Page } from 'playwright'

import { capture, writePair } from './capture.ts'
import type { ComponentSpec } from './specs.ts'

type Side = 'shadcn' | 'remixcn'

// A widget with two items whose triggers open their panels, as an accordion's do.
function widget(prefix: string) {
  return `<div data-slot="widget">${['One', 'Two']
    .map(
      (label, index) => `<div data-slot="widget-item">
        <h3><button type="button" id="${prefix}-trigger-${index}" data-slot="widget-trigger" aria-expanded="false" aria-controls="${prefix}-panel-${index}">${label}</button></h3>
        <div id="${prefix}-panel-${index}" data-slot="widget-panel" role="region" aria-labelledby="${prefix}-trigger-${index}" hidden>Panel ${label}</div>
      </div>`,
    )
    .join('')}</div>`
}

// As shadcn's chart tooltip demo, a preview that shows the component's parts without its root.
const tooltips = `<div role="tooltip" class="tip">Visitors 186</div><div role="tooltip" class="tip">Visitors 305</div>`

// Each preview but Basic's is followed by its View Code control, as on both sites, so a focus walk ends there.
// Basic's walk goes on into Stacked's preview, so Stacked's rest screenshot would show that focus.
// Gone's heading has no preview, and Basic's comes after the next heading, so it isn't Gone's.
// Chart's preview shows the parts without the root on both sites.
function fixturePage(side: Side) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Widget</title>
    <style>
      :root { color-scheme: light dark; }
      body { margin: 2rem; padding-block-end: 100vh; font: 16px sans-serif; background: Canvas; color: CanvasText; }
      .preview { padding: 2rem; border: 1px solid GrayText; }
      .tip { display: inline-block; margin: 0.5rem; padding: 0.5rem; border: 1px solid GrayText; }
      [data-slot="widget-panel"][hidden] { display: none; }
      [data-slot="widget-trigger"]:focus-visible { outline: 4px solid rgb(255, 0, 0); }
    </style>
  </head>
  <body>
    <h2 id="tooltip">Tooltip</h2>
    <div class="preview">${side === 'shadcn' ? tooltips : widget('tooltip')}</div>
    <details><summary>View Code</summary><pre>Tooltip</pre></details>
    <h2 id="gone">Gone</h2>
    <p>The example has text but no preview.</p>
    <h2 id="basic">Basic</h2>
    <div class="preview">${widget('basic')}</div>
    <h2 id="stacked">Stacked</h2>
    <div class="preview">${widget('stacked')}</div>
    <details><summary>View Code</summary><pre>Stacked</pre></details>
    <h2 id="chart">Chart</h2>
    <div class="preview">${tooltips}</div>
    <details><summary>View Code</summary><pre>Chart</pre></details>
    <script>
      document.addEventListener('click', (event) => {
        let trigger = event.target.closest('[data-slot="widget-trigger"]')
        if (!trigger) return
        let open = trigger.getAttribute('aria-expanded') !== 'true'
        trigger.setAttribute('aria-expanded', String(open))
        document.getElementById(trigger.getAttribute('aria-controls')).hidden = !open
      })
    </script>
  </body>
</html>`
}

const spec: ComponentSpec = {
  name: 'widget',
  shadcnPath: '/shadcn/widget',
  remixcnPath: '/remixcn/widget/',
  root: '[data-slot="widget"]',
  parts: {
    root: ':scope',
    item: '[data-slot="widget-item"]',
    trigger: '[data-slot="widget-trigger"]',
    panel: '[data-slot="widget-panel"]',
  },
  trigger: '[data-slot="widget-trigger"]',
  panel: '[data-slot="widget-panel"]',
  examples: [
    {
      id: 'tooltip',
      title: 'Tooltip',
      shadcn: { selector: '.preview', heading: 'tooltip' },
      remixcn: { selector: '.preview', heading: 'tooltip' },
    },
    {
      id: 'basic',
      title: 'Basic',
      shadcn: { selector: '.preview', heading: 'basic' },
      remixcn: { selector: '.preview', heading: 'basic' },
    },
    {
      id: 'stacked',
      title: 'Stacked',
      shadcn: { selector: '.preview', heading: 'stacked' },
      remixcn: { selector: '.preview', heading: 'stacked' },
    },
    { id: 'gone', title: 'Gone', shadcn: { selector: '.preview', heading: 'gone' } },
    {
      id: 'chart',
      title: 'Chart',
      shadcn: { selector: '.preview', heading: 'chart' },
      remixcn: { selector: '.preview', heading: 'chart' },
    },
  ],
}

const combos = ['desktop-light', 'desktop-dark', 'mobile-light', 'mobile-dark']

function serveFixture() {
  return createTestServer((request) => {
    let { pathname } = new URL(request.url)
    let side: Side | null = pathname.startsWith('/shadcn/')
      ? 'shadcn'
      : pathname.startsWith('/remixcn/')
        ? 'remixcn'
        : null
    if (!side) return new Response('Not found', { status: 404 })
    return new Response(fixturePage(side), { headers: { 'content-type': 'text/html; charset=utf-8' } })
  })
}

// How many pixels of a PNG are the fixture's focus ring red.
async function redPixels(page: Page, png: Buffer) {
  return page.evaluate(
    async (source) => {
      let image = new Image()
      image.src = source
      await image.decode()
      let canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      let { data } = context.getImageData(0, 0, canvas.width, canvas.height)
      let count = 0
      for (let index = 0; index < data.length; index += 4) {
        if (data[index] > 200 && data[index + 1] < 60 && data[index + 2] < 60) count++
      }
      return count
    },
    `data:image/png;base64,${png.toString('base64')}`,
  )
}

describe('the component parity capture', () => {
  it(
    'keeps a rootless preview’s screenshot, labels it, measures the example after it, and takes each rest screenshot unfocused',
    { timeout: 120_000 },
    async (t) => {
      let server = await serveFixture()
      let page = await t.serve(server)
      let browser = page.context().browser() as Browser
      // The capture compares pages in Chromium alone, as `bun run parity:capture` runs it.
      if (browser.browserType().name() !== 'chromium') return

      let out = mkdtempSync(join(tmpdir(), 'parity-capture-'))
      t.after(() => rmSync(out, { recursive: true, force: true }))
      let result = await capture({
        spec,
        browser,
        out,
        origins: { shadcn: server.baseUrl, remixcn: server.baseUrl },
        log: () => {},
      })

      assert.deepEqual(
        result.examples.map((example) => example.id),
        ['tooltip', 'basic', 'stacked', 'gone', 'chart'],
      )
      let [tooltip, basic, stacked, gone, chart] = result.examples
      let rootReason = `the preview has no ${spec.root}, so its styles, structure, accessibility tree, focus order and interactions aren't measured`

      for (let viewport of ['desktop', 'mobile']) {
        assert.deepEqual(tooltip.viewports[viewport].shadcn, {
          found: true,
          root: false,
          reason: rootReason,
          darkMatches: true,
        })
        assert.deepEqual(gone.viewports[viewport], {
          shadcn: { found: false, reason: 'its preview is missing on the page' },
          remixcn: { found: false, reason: 'no counterpart' },
        })
        for (let side of ['shadcn', 'remixcn'] as const) {
          let viewed = basic.viewports[viewport][side]
          if ('found' in viewed) throw new Error(`${side} didn't measure Basic at ${viewport}: ${viewed.reason}`)
          assert.deepEqual(viewed.focusOrder, ['button[widget-trigger] "One"', 'button[widget-trigger] "Two"'])
          assert.ok(viewed.structure[0].startsWith('div data-slot=widget'))
          assert.equal(viewed.darkMatches, true)
        }
      }

      for (let combo of combos) {
        let theme = combo.endsWith('dark') ? 'dark' : 'light'
        let rootless = tooltip.combos[combo]
        assert.deepEqual(rootless.behavior.shadcn, { found: true, root: false, reason: rootReason })
        assert.equal(rootless.theme.shadcn, theme)
        assert.equal(rootless.styles.shadcn, undefined)
        assert.equal(rootless.styleDifferences, null)
        assert.ok(existsSync(join(out, 'raw', `tooltip-${combo}-rest-shadcn.png`)))
        assert.deepEqual(Object.keys(rootless.pairs), ['rest', 'closed', 'open', 'focus'])
        assert.ok('steps' in rootless.behavior.remixcn, 'RemixCN’s Tooltip, which has the root, still runs its steps')

        let measured = basic.combos[combo]
        assert.deepEqual(Object.keys(measured.pairs), ['rest', 'closed', 'open', 'focus'])
        assert.deepEqual(measured.styleDifferences, [], JSON.stringify(measured.styleDifferences))
        assert.deepEqual(measured.openStyleDifferences, [], JSON.stringify(measured.openStyleDifferences))
        assert.deepEqual(measured.matched, {
          index: 0,
          labels: { shadcn: 'button[widget-trigger] "One"', remixcn: 'button[widget-trigger] "One"' },
        })
        for (let side of ['shadcn', 'remixcn'] as const) {
          assert.equal(measured.theme[side], theme)
          let behavior = measured.behavior[side]
          if (!('steps' in behavior) || behavior.steps === undefined)
            throw new Error(`${side} didn't interact with Basic in ${combo}`)
          assert.deepEqual(
            behavior.steps.map((step) => [step.step, step.expandedBefore, step.expandedAfter, step.panelShown]),
            [
              ['pointer open', 'false', 'true', true],
              ['pointer close', 'true', 'false', false],
              ['Enter', 'false', 'true', true],
              ['Space', 'true', 'false', false],
            ],
          )
          assert.equal(behavior.focus.isTrigger, true)
          assert.equal(behavior.open.relationships.triggerControlsPanel, true)
          for (let state of ['rest', 'closed', 'open', 'focus'])
            assert.ok(existsSync(join(out, 'raw', `basic-${combo}-${state}-${side}.png`)))
        }

        assert.deepEqual(stacked.combos[combo].matched, measured.matched)
        for (let side of ['shadcn', 'remixcn'] as const) {
          let rest = readFileSync(join(out, 'raw', `stacked-${combo}-rest-${side}.png`))
          let focused = readFileSync(join(out, 'raw', `stacked-${combo}-focus-${side}.png`))
          assert.equal(await redPixels(page, rest), 0, `${side}'s Stacked rest image in ${combo} shows Basic's focus`)
          assert.ok((await redPixels(page, focused)) > 0, `${side}'s Stacked focus image in ${combo} lost its ring`)
          let behavior = stacked.combos[combo].behavior[side]
          if (!('focus' in behavior) || behavior.focus === undefined)
            throw new Error(`${side} didn't focus Stacked in ${combo}`)
          assert.equal(behavior.focus.label, 'button[widget-trigger] "One"')
          assert.equal(behavior.focus.isTrigger, true)
        }

        assert.deepEqual(chart.combos[combo].matched, { none: 'no root on shadcn and RemixCN' })
        assert.deepEqual(Object.keys(chart.combos[combo].pairs), ['rest'])
        assert.deepEqual(gone.combos[combo].matched, { none: 'no counterpart on either site' })
        assert.deepEqual(gone.combos[combo].pairs, {})
        assert.deepEqual(gone.combos[combo].theme, {})
        assert.ok(!existsSync(join(out, 'raw', `gone-${combo}-rest-shadcn.png`)))
      }
      for (let file of Object.values(tooltip.combos['desktop-light'].pairs)) assert.ok(existsSync(join(out, file)))

      let summary = readFileSync(join(out, 'summary.md'), 'utf8')
      let structure = summary
        .split('\n')
        .filter((line) => /^\| (Tooltip|Basic|Stacked|Gone|Chart) \| (desktop|mobile) \|/.test(line))
      assert.deepEqual(structure, [
        '| Tooltip | desktop | no root on shadcn | no root on shadcn | no root on shadcn | no root on shadcn |',
        '| Tooltip | mobile | no root on shadcn | no root on shadcn | no root on shadcn | no root on shadcn |',
        '| Basic | desktop | yes | yes | yes | yes |',
        '| Basic | mobile | yes | yes | yes | yes |',
        '| Stacked | desktop | yes | yes | yes | yes |',
        '| Stacked | mobile | yes | yes | yes | yes |',
        '| Gone | desktop | n/a | n/a | n/a | n/a |',
        '| Gone | mobile | n/a | n/a | n/a | n/a |',
        '| Chart | desktop | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN |',
        '| Chart | mobile | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN | no root on shadcn and RemixCN |',
      ])
      let itemOpened = summary
        .split('\n')
        .filter((line) => /^\| (Basic|Gone|Chart) \| desktop-light \| (#|none)/.test(line))
        .map((line) => line.split(' | ').slice(0, 4).join(' | '))
      assert.deepEqual(itemOpened, [
        '| Basic | desktop-light | #1: button[widget-trigger] "One" / button[widget-trigger] "One" | 0 / 0',
        '| Gone | desktop-light | none: no counterpart on either site | - / -',
        '| Chart | desktop-light | none: no root on shadcn and RemixCN | no root / no root',
      ])
      assert.ok(summary.includes("## Previews without the component's root"))
      assert.ok(
        summary.includes('| Tooltip | desktop-light | shadcn | [rest](pairs/tooltip-desktop-light-rest.webp) |'),
      )
      assert.ok(!summary.includes('| Basic | desktop-light | shadcn | [rest]'))
    },
  )

  it(
    'closes the contexts it opened when setup or capture fails, and leaves the caller’s browser usable',
    { timeout: 60_000 },
    async (t) => {
      let server = await serveFixture()
      let page = await t.serve(server)
      let browser = page.context().browser() as Browser
      if (browser.browserType().name() !== 'chromium') return
      let before = browser.contexts().length

      let fresh = () => {
        let out = mkdtempSync(join(tmpdir(), 'parity-capture-'))
        t.after(() => rmSync(out, { recursive: true, force: true }))
        return out
      }
      let run = (out: string, shadcn = server.baseUrl) =>
        capture({ spec, browser, out, origins: { shadcn, remixcn: server.baseUrl }, only: ['basic'], log: () => {} })

      // Chromium refuses port 1 before it sends anything, so the first navigation throws inside the new context.
      await assert.rejects(() => run(fresh(), 'http://127.0.0.1:1'), { message: /ERR_UNSAFE_PORT/ })
      assert.equal(browser.contexts().length, before, 'a failed setup left its context open')

      // A folder where a screenshot goes makes its write throw, in the first pass and in the second.
      for (let file of ['basic-desktop-light-rest-shadcn.png', 'basic-desktop-light-closed-remixcn.png']) {
        let out = fresh()
        let blocked = join(out, 'raw', file)
        mkdirSync(blocked, { recursive: true })
        await assert.rejects(() => run(out), { code: 'EISDIR', path: blocked })
        assert.equal(browser.contexts().length, before, `a failed write of ${file} left a context open`)
      }

      await page.goto(new URL('/shadcn/widget', server.baseUrl).href)
      assert.equal(await page.title(), 'Widget')
    },
  )

  it(
    'rejects a pair whose screenshot Chromium can’t read, names it and its side, and closes its context',
    { timeout: 60_000 },
    async (t) => {
      let server = await serveFixture()
      let page = await t.serve(server)
      let browser = page.context().browser() as Browser
      if (browser.browserType().name() !== 'chromium') return
      await page.goto(new URL('/shadcn/widget', server.baseUrl).href)
      let before = browser.contexts().length

      let png = await page.locator('.preview').nth(1).screenshot()
      // The second preview's PNG screenshot, cut to its first 20 bytes: the signature, the header chunk's length and type,
      // and the width, without the height. Chromium 156 (Playwright 1.64.1) can't decode it, though it draws a PNG cut
      // after its whole header as far as the data goes.
      let truncated = png.subarray(0, 20)
      let blanks = { shadcn: ['no preview'], remixcn: ['no preview'] }
      let fresh = () => {
        let out = mkdtempSync(join(tmpdir(), 'parity-pair-'))
        t.after(() => rmSync(out, { recursive: true, force: true }))
        mkdirSync(join(out, 'pairs'))
        return out
      }
      // Bounds each call, so a pair that never settles fails here instead of holding the lane.
      let settled = <T>(promise: Promise<T>) =>
        Promise.race([
          promise,
          new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error('the pair didn’t settle within 10 seconds')), 10_000).unref(),
          ),
        ])

      for (let [side, name, shots] of [
        ['shadcn', 'shadcn', { shadcn: truncated, remixcn: png }],
        ['remixcn', 'RemixCN', { shadcn: png, remixcn: truncated }],
      ] as const) {
        let out = fresh()
        let file = `pairs/basic-desktop-light-rest-${side}.webp`
        await assert.rejects(() => settled(writePair(browser, out, file, 'Widget · Basic', shots, blanks)), {
          message: `Chromium can't read the ${name} screenshot for ${file}, so the pair wasn't written`,
        })
        assert.ok(!existsSync(join(out, file)), `a failed ${side} pair left ${file}`)
        assert.equal(browser.contexts().length, before, `a failed ${side} pair left its context open`)
        assert.equal(await page.title(), 'Widget')
        assert.equal(await page.locator('h2').first().textContent(), 'Tooltip')
      }

      // A WebP Chromium decodes: its size and the color along the placeholder's top border, or null when it can't.
      let read = (webp: Buffer, border: number) =>
        page.evaluate(
          async ({ source, border }) => {
            let image = new Image()
            image.src = source
            try {
              await image.decode()
            } catch {
              return null
            }
            let canvas = document.createElement('canvas')
            canvas.width = image.width
            canvas.height = image.height
            let context = canvas.getContext('2d')!
            context.drawImage(image, 0, 0)
            let [red, green, blue] = context.getImageData(border + 160, 52, 1, 1).data
            return { width: image.width, height: image.height, border: [red, green, blue] }
          },
          { source: `data:image/webp;base64,${webp.toString('base64')}`, border },
        )
      // Chromium also decodes a PNG labeled image/webp, so only the file's RIFF header shows it's a whole WebP.
      let header = (file: Buffer) => [
        file.toString('latin1', 0, 4),
        file.readUInt32LE(4) + 8,
        file.toString('latin1', 8, 12),
      ]
      let width = png.readUInt32BE(16)
      let height = png.readUInt32BE(20)

      let out = fresh()
      await settled(writePair(browser, out, 'pairs/both.webp', 'Widget · Basic', { shadcn: png, remixcn: png }, blanks))
      let bothFile = readFileSync(join(out, 'pairs/both.webp'))
      assert.deepEqual(header(bothFile), ['RIFF', bothFile.length, 'WEBP'])
      let both = await read(bothFile, width + 16)
      assert.deepEqual(both && [both.width, both.height], [width * 2 + 16, height + 52])
      assert.equal(browser.contexts().length, before, 'a written pair left its context open')

      await settled(writePair(browser, out, 'pairs/one.webp', 'Widget · Gone', { shadcn: png }, blanks))
      let oneFile = readFileSync(join(out, 'pairs/one.webp'))
      assert.deepEqual(header(oneFile), ['RIFF', oneFile.length, 'WEBP'])
      let one = await read(oneFile, width + 16)
      assert.deepEqual(one && [one.width, one.height], [width + 16 + 320, Math.max(height, 120) + 52])
      assert.ok(
        one!.border.every((channel) => channel > 110 && channel < 200),
        `the placeholder's gray border is missing: ${one!.border}`,
      )
      assert.equal(browser.contexts().length, before, 'a pair with a placeholder left its context open')
    },
  )
})
