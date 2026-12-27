// Reads a native dialog while it closes. Its exit is held still, so a test
// sees the same moments on every machine instead of racing a 100ms fade.
import * as assert from 'remix/assert'
import type { Page } from 'playwright'

/** The panel's inner size, then each part that shows: its place in the panel and its size, without the panel's own slide and scale. */
const readLayout = (dialog: Element) => [
  [dialog.clientWidth, dialog.clientHeight],
  ...[...dialog.children]
    .filter((part): part is HTMLElement => part instanceof HTMLElement && part.offsetHeight > 0)
    .map((part) => [part.offsetLeft, part.offsetTop, part.offsetWidth, part.offsetHeight]),
]

/**
 * Closes the open dialog with `close` and checks that its parts stay in place
 * until it's gone, that presses pass through it on its way out, and that it
 * then takes no space and has given focus back to `trigger`. Open it with
 * reduced motion: the exit alone gets a length here. Firefox plays no exit on
 * a closing `<dialog>`, so there only the end counts.
 */
export async function checkClosing(page: Page, name: string, trigger: string, close: () => Promise<unknown>) {
  let dialog = (await page.locator('dialog[open]').last().elementHandle())!
  let layout = await dialog.evaluate(readLayout)
  assert.ok(layout.length > 1, `${name} shows its parts while open`)
  let setLength = (length: string) =>
    page.evaluate((length) => {
      for (let token of ['--duration-fast', '--duration-normal'])
        document.documentElement.style.setProperty(token, length)
    }, length)

  await setLength('600s')
  await close()
  await page.waitForFunction((dialog) => !(dialog as HTMLDialogElement).open, dialog)
  let engine = page.context().browser()?.browserType().name()
  let exits = await dialog.evaluate((dialog) => dialog.checkVisibility())
  if (engine === 'chromium') assert.equal(exits, true, `${name} plays its exit`)

  if (exits) {
    for (let progress of [0, 0.5, 0.99]) {
      await dialog.evaluate((dialog, progress) => {
        for (let motion of dialog.getAnimations()) {
          motion.pause()
          motion.currentTime = Number(motion.effect!.getComputedTiming().duration) * progress
        }
      }, progress)
      assert.deepEqual(await dialog.evaluate(readLayout), layout, `${name} keeps its layout ${progress * 100}% out`)
    }
    assert.equal(await dialog.evaluate(takesPresses), false, `presses pass through ${name} on its way out`)
    await dialog.evaluate((dialog) => {
      for (let motion of dialog.getAnimations({ subtree: true })) motion.finish()
    })
  }

  await page.waitForFunction((dialog) => !dialog.checkVisibility(), dialog)
  let hidden = await dialog.evaluate((dialog) => [getComputedStyle(dialog).display, dialog.getClientRects().length])
  assert.deepEqual(hidden, ['none', 0], `${name} takes no space once closed`)
  await page.waitForFunction((name) => document.activeElement?.textContent?.trim() === name, trigger)
  await setLength('')
}

/** Whether a press in the middle of the panel would land in it. */
function takesPresses(dialog: Element) {
  let { left, top, width, height } = dialog.getBoundingClientRect()
  return dialog.contains(document.elementFromPoint(left + width / 2, top + height / 2))
}
