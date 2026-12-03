import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { Browser } from 'playwright'

import { capture } from './capture.ts'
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

// Each preview is followed by its View Code control, as on both sites, so a focus walk ends there.
// Gone's heading has no preview, and Basic's comes after the next heading, so it isn't Gone's.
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
    <details><summary>View Code</summary><pre>Basic</pre></details>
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
    { id: 'gone', title: 'Gone', shadcn: { selector: '.preview', heading: 'gone' } },
  ],
}

const combos = ['desktop-light', 'desktop-dark', 'mobile-light', 'mobile-dark']

describe('the component parity capture', () => {
  it(
    'keeps a rootless preview’s screenshot, labels it, and measures the example after it',
    { timeout: 120_000 },
    async (t) => {
      let server = await createTestServer((request) => {
        let { pathname } = new URL(request.url)
        let side: Side | null = pathname.startsWith('/shadcn/')
          ? 'shadcn'
          : pathname.startsWith('/remixcn/')
            ? 'remixcn'
            : null
        if (!side) return new Response('Not found', { status: 404 })
        return new Response(fixturePage(side), { headers: { 'content-type': 'text/html; charset=utf-8' } })
      })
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
        ['tooltip', 'basic', 'gone'],
      )
      let [tooltip, basic, gone] = result.examples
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
        assert.deepEqual(gone.combos[combo].pairs, {})
        assert.deepEqual(gone.combos[combo].theme, {})
        assert.ok(!existsSync(join(out, 'raw', `gone-${combo}-rest-shadcn.png`)))
      }
      for (let file of Object.values(tooltip.combos['desktop-light'].pairs)) assert.ok(existsSync(join(out, file)))

      let summary = readFileSync(join(out, 'summary.md'), 'utf8')
      let structure = summary.split('\n').filter((line) => /^\| (Tooltip|Basic|Gone) \| (desktop|mobile) \|/.test(line))
      assert.deepEqual(structure, [
        '| Tooltip | desktop | no root on shadcn | no root on shadcn | no root on shadcn | no root on shadcn |',
        '| Tooltip | mobile | no root on shadcn | no root on shadcn | no root on shadcn | no root on shadcn |',
        '| Basic | desktop | yes | yes | yes | yes |',
        '| Basic | mobile | yes | yes | yes | yes |',
        '| Gone | desktop | n/a | n/a | n/a | n/a |',
        '| Gone | mobile | n/a | n/a | n/a | n/a |',
      ])
      assert.ok(summary.includes("## Previews without the component's root"))
      assert.ok(
        summary.includes('| Tooltip | desktop-light | shadcn | [rest](pairs/tooltip-desktop-light-rest.webp) |'),
      )
      assert.ok(!summary.includes('| Basic | desktop-light | shadcn | [rest]'))
    },
  )
})
