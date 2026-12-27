// Reads where the parts of a modal panel are while it's open and in the frames
// of its closing, on shadcn's Nova pages and on a RemixCN build, at 1280×800
// and 390×844. A panel that keeps its layout moves none of them inside it.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1653/panels.ts --remixcn <origin> --out <file>
import { writeFileSync } from 'node:fs'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, openDemo } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values } = parseArgs({ options: { remixcn: { type: 'string' }, out: { type: 'string' } } })
if (!values.remixcn || !values.out) throw new Error('Name --remixcn and --out')

/** Each panel's component, the example that opens it, by its ID in specs.ts, and the window that shows it. */
const panels = [
  ['sheet', 'lead', 1280],
  ['sheet', 'lead', 390],
  ['trace', 'sheet', 1280],
  ['trace', 'sheet', 390],
  ['dialog', 'lead', 1280],
  ['alert-dialog', 'lead', 1280],
  ['drawer', 'lead', 390],
] as const
const origins = { shadcn: 'https://ui.shadcn.com', remixcn: values.remixcn }
const cache = createFileCache()
const browser = await chromium.launch()
const readings = await Promise.all(
  panels.flatMap(([name, id, width]) =>
    (['shadcn', 'remixcn'] as const).map(async (side) => {
      let spec = specs.find((one) => one.name === name)!
      let context = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 800 },
        locale: 'en-US',
      })
      context.setDefaultTimeout(12_000)
      try {
        if (side === 'shadcn') await context.route('**/*', cache)
        let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
        let { page } = await openDemo(
          context,
          side,
          new URL(path, origins[side]).href,
          styleSpecs.find((one) => one.name === name)!,
        )
        let example = spec.examples.find((one) => one.id === id)!
        if ((await locatePreview(page, example[side]!, 'data-panel-demo', spec.root)) === 'missing')
          throw new Error('no example')
        let trigger = page.locator('[data-panel-demo] button').first()
        await trigger.focus()
        await trigger.press('Enter')
        let panel = page.locator('dialog[open], [role="dialog"], [role="alertdialog"]').filter({ visible: true }).last()
        await panel.waitFor()
        await page.waitForTimeout(900)
        // It resolves once the open places are read, before the key closes the panel.
        await panel.evaluate((element) => {
          // Against the panel's own corner and without its scale, so its slide and its zoom don't count.
          let places = () =>
            [...element.children]
              .filter((child) => (child as HTMLElement).offsetHeight > 0)
              .map((child) => [(child as HTMLElement).offsetLeft, (child as HTMLElement).offsetTop])
          let open = places()
          let moved = 0
          let seen = 0
          let read = async () => {
            for (let start = performance.now(); performance.now() - start < 1500 && element.isConnected;) {
              await new Promise(requestAnimationFrame)
              if (!element.checkVisibility()) break
              let now = places()
              let closing =
                element.hasAttribute('data-closed') || (element instanceof HTMLDialogElement && !element.open)
              if (closing) seen++
              if (closing)
                for (let [index, [x, y]] of now.entries())
                  moved = Math.max(
                    moved,
                    Math.abs(x! - (open[index]?.[0] ?? x!)),
                    Math.abs(y! - (open[index]?.[1] ?? y!)),
                  )
            }
            return { framesClosing: seen, movedPx: moved }
          }
          ;(window as unknown as { __closing: ReturnType<typeof read> }).__closing = read()
        })
        await page.keyboard.press('Escape')
        return {
          name,
          width,
          side,
          ...(await page.evaluate(
            () => (window as unknown as { __closing: Promise<{ framesClosing: number; movedPx: number }> }).__closing,
          )),
        }
      } catch (error) {
        return { name, width, side, failed: String(error).split('\n')[0] }
      } finally {
        await context.close()
      }
    }),
  ),
)
await browser.close()
writeFileSync(values.out, `[\n${readings.map((one) => `  ${JSON.stringify(one)}`).join(',\n')}\n]\n`)
for (let one of readings) console.log(JSON.stringify(one))
