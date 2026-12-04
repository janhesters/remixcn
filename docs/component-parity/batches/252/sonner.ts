// Checks RemixCN's Sonner companion page for batch #252: where shadcn's Base
// UI Sonner URL leads, then on RemixCN's page the lead and each example, that
// every example's buttons show a toast in Sonner's region, the install
// command and files, and the Usage snippet. It reaches external sites, so no
// check lane runs it.
//
// Usage: node docs/component-parity/batches/252/sonner.ts [--remixcn <origin> --ref <build>] [--out <file>]
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

let { values } = parseArgs({
  options: {
    remixcn: { type: 'string', default: 'https://remixcn.com' },
    ref: { type: 'string' },
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    out: { type: 'string' },
  },
})

let browser = await chromium.launch()
try {
  let context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' })
  let page = await context.newPage()

  let reference = new URL('/docs/components/base/sonner', values.shadcn).href
  await page.goto(reference, { waitUntil: 'networkidle' })
  let referenceLeadsTo = page.url()

  let url = new URL('/docs/components/sonner/', values.remixcn).href
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForFunction(() => !document.querySelector('[data-docs-example] [inert], [data-docs-preview][inert]'))
  let examples = await page
    .locator('[data-docs-example]')
    .evaluateAll((items) => items.map((item) => item.getAttribute('data-docs-example')!))
  let region = page.getByRole('region', { name: 'Notifications (Alt+T)' })
  let toasts = region.locator('[data-slot="toast"]')

  let results = []
  for (let name of new Set(examples)) {
    let preview = page.locator(`[data-docs-example="${name}"] [data-docs-preview]`).first()
    let buttons = await preview.getByRole('button').all()
    let pressed = []
    for (let button of buttons) {
      let label = (await button.innerText()).trim()
      let before = await toasts.count()
      await button.dispatchEvent('click')
      let shown = await page
        .waitForFunction(
          ([count]) =>
            document.querySelectorAll('[aria-label="Notifications (Alt+T)"] [data-slot="toast"]').length > count,
          [before] as const,
          { timeout: 3000 },
        )
        .then(() => true)
        .catch(() => false)
      let titles = await toasts.locator('[data-slot="toast-title"], [data-slot="toast-description"]').allInnerTexts()
      pressed.push({ button: label, toastShown: shown, newest: titles[0] ?? null })
      await page.keyboard.press('Escape')
    }
    results.push({ example: name, buttons: pressed })
  }

  let headings = await page.locator('main h2[id]:not([data-slot]), main h3[id]:not([data-slot])').allInnerTexts()
  let command = await page
    .locator('pre, code')
    .filter({ hasText: /remixcn(@\S+)? add sonner/ })
    .first()
    .innerText()
    .catch(() => null)
  let manualFiles = await page
    .locator('[data-docs-install-panel] details > summary')
    .evaluateAll((items) =>
      items.map((item) => item.textContent!.match(/Code for (\S+)$/)?.[1] ?? item.textContent!.trim()),
    )
  let usage = await page
    .locator('pre')
    .filter({ hasText: "import { Toaster, toast } from '#remixcn/ui/sonner.tsx'" })
    .first()
    .innerText()
    .catch(() => null)

  let report = {
    checkedAt: new Date().toISOString(),
    browser: `Chromium ${browser.version()}, headless, 1280×800, light`,
    remixcn: url,
    remixcnBuild: values.ref ?? 'the deployed site',
    reference,
    referenceLeadsTo,
    lead: examples[0] ?? null,
    examples: [...new Set(examples)],
    toasts: results,
    install: { command: command?.trim() ?? null, manualFiles },
    usage: usage ? { found: true, lines: usage.split('\n').length } : { found: false },
    headings,
  }
  let text = `${JSON.stringify(report, null, 1)}\n`
  if (values.out) writeFileSync(resolve(values.out), text)
  else process.stdout.write(text)
} finally {
  await browser.close()
}
