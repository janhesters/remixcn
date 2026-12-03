// Usage: node docs-version.mjs <baseUrl> <browser> <theme> <width> <outPrefix>
import { chromium, firefox, webkit } from 'playwright'
let [base, engine = 'chromium', theme = 'light', width = '390', out = ''] = process.argv.slice(2)
let types = { chromium, firefox, webkit }
let browser = await types[engine].launch()
let w = Number(width)
let context = await browser.newContext({ viewport: { width: w, height: 844 }, colorScheme: theme })
let page = await context.newPage()
let result = { engine, theme, width: w }
try {
  await page.goto(new URL('docs/components/sidebar/', base).href, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  let preview = page.locator('[data-docs-example], .docs-example, [data-slot="example"]').first()
  let frameScope = page
  // The lead example: SidebarDocs. Find its trigger and version button.
  let trigger = page.getByRole('button', { name: /toggle sidebar/i }).first()
  let version = page.getByRole('button', { name: /documentation|version/i }).first()
  result.narrow = !(await version.isVisible().catch(() => false))
  if (result.narrow) {
    await trigger.scrollIntoViewIfNeeded()
    await trigger.focus()
    await page.keyboard.press('Enter')
    await page.locator('dialog[open]').first().waitFor()
    await page.waitForTimeout(400)
    version = page.locator('dialog[open]').getByRole('button', { name: /documentation|version/i }).first()
  }
  await version.scrollIntoViewIfNeeded()
  await version.focus()
  result.versionLabel = (await version.textContent())?.trim()
  await page.keyboard.press('Enter')
  await page.waitForTimeout(500)
  let popup = page.locator('[aria-label="Versions"]').first()
  result.popupOpen = await popup.evaluate((el) => el.matches(':popover-open'))
  result.anchorHidden = await popup.evaluate((el) => el.hasAttribute('data-anchor-hidden'))
  result.visibility = await popup.evaluate((el) => getComputedStyle(el).visibility)
  result.visible = await popup.isVisible()
  let links = popup.getByRole('link')
  result.options = await links.count()
  if (out) await page.screenshot({ path: `${out}-open.png` })
  if (result.visible && result.options) {
    await page.keyboard.press('Tab')
    result.focusInPopup = await page.evaluate(() => !!document.activeElement?.closest('[aria-label="Versions"]'))
    result.focused = await page.evaluate(() => document.activeElement?.textContent?.trim())
  }
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  result.closed = !(await popup.evaluate((el) => el.matches(':popover-open')))
  result.focusReturned = await version.evaluate((el) => el === document.activeElement)
  result.sheetStillOpen = await page.locator('dialog[open]').count()
} catch (error) {
  result.error = String(error).split('\n')[0]
}
console.log(JSON.stringify(result))
await browser.close()
