// Login 02's parameters and own cases, which test/login-blocks.test.e2e.ts runs.
import type { Page } from 'playwright'
import * as assert from 'remix/assert'

import type { LoginBlockTests } from '../block-tests.ts'

/** The color the browser painted at a point of the window, as sRGB bytes, read from a screenshot in the page itself. */
async function paintedPixel(page: Page, x: number, y: number) {
  let png = await page.screenshot({ clip: { x, y, width: 1, height: 1 }, scale: 'css', animations: 'disabled' })
  return page.evaluate(async (data) => {
    let bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob())
    let canvas = new OffscreenCanvas(1, 1)
    let context = canvas.getContext('2d')!
    context.drawImage(bitmap, 0, 0)
    return Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3)
  }, png.toString('base64'))
}

export default {
  params: { providers: ['Login with GitHub'], password: true },
  cases: [
    {
      title:
        'shows the cover of Login 02 from 64rem, hides it from assistive technology, and dims it in the nearest dark theme',
      async run(t, { open }) {
        let { page } = await open(t, '/login-02')
        let image = page.locator('img')
        assert.equal(await image.getAttribute('alt'), '')
        assert.ok(await image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth === 1200))
        assert.ok(await image.isVisible())
        await page.setViewportSize({ width: 1000, height: 720 })
        await image.waitFor({ state: 'hidden' })

        // Dimmed and gray in the dark theme, as upstream, by the nearest theme: the system's, the app's data-theme, or a
        // section's that differs from its page's. The placeholder's plain area paints 234 undimmed and 47 dimmed.
        await page.setViewportSize({ width: 1280, height: 720 })
        await image.waitFor({ state: 'visible' })
        let box = (await image.boundingBox())!
        let painted = () => paintedPixel(page, box.x + 20, box.y + 20)
        let setThemes = (root: string | null, section: string | null) =>
          page.evaluate(
            ([root, section]) => {
              for (let [element, value] of [
                [document.documentElement, root],
                [document.body, section],
              ] as const) {
                if (value) element.setAttribute('data-theme', value)
                else element.removeAttribute('data-theme')
              }
            },
            [root, section],
          )
        let found: string[] = []
        for (let [scheme, root, section, expected] of [
          ['light', null, null, 234],
          ['light', 'dark', null, 47],
          ['dark', null, null, 47],
          ['dark', 'light', null, 234],
          ['light', 'dark', 'light', 234],
          ['dark', null, 'light', 234],
          ['light', 'light', 'dark', 47],
        ] as const) {
          await page.emulateMedia({ colorScheme: scheme })
          await setThemes(root, section)
          let pixel = await painted()
          if (pixel.some((channel) => Math.abs(channel - expected) > 2)) {
            found.push(`${scheme} system, root ${root}, section ${section}: [${pixel}], expected ${expected}`)
          }
        }
        assert.deepEqual(found, [])
        await setThemes(null, null)
        await page.emulateMedia({ colorScheme: 'light' })
      },
    },
  ],
} satisfies LoginBlockTests
