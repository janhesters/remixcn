import { AxeBuilder } from '@axe-core/playwright'
import type { Page } from 'playwright'

const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

/**
 * An element one axe rule misjudges, such as a native input that leaves the
 * pointer to its parent. A test that names one asserts the real behavior
 * itself. Every other element still fails the rule.
 */
export interface AccessibilityException {
  rule: string
  /** A CSS selector for the elements the rule misjudges. */
  selector: string
}

/** Waits until every color transition a media change started has ended, so nothing measures a color on its way. */
async function settle(page: Page) {
  for (let frame of page.frames()) {
    try {
      await frame.evaluate(async () => {
        let transitions = document.getAnimations().filter((animation) => animation instanceof CSSTransition)
        await Promise.allSettled(transitions.map((transition) => transition.finished))
      })
    } catch (error) {
      // A page may remove a frame meanwhile, such as one a form posts into.
      if (!frame.isDetached()) throw error
    }
  }
}

/**
 * Sets whether the page's reader asks for more contrast, with any other media
 * features, and waits until its colors changed. Playwright's Firefox answers
 * matchMedia() at once but restyles only on another change, so forced colors
 * switch there and back.
 */
export async function emulateContrast(
  page: Page,
  contrast: 'more' | 'no-preference' | null,
  media: Omit<NonNullable<Parameters<Page['emulateMedia']>[0]>, 'contrast'> = {},
) {
  await page.emulateMedia({ ...media, contrast })
  if (page.context().browser()?.browserType().name() === 'firefox') {
    let forced = await page.evaluate(() => matchMedia('(forced-colors: active)').matches)
    await page.emulateMedia({ forcedColors: forced ? 'none' : 'active' })
    await page.emulateMedia({ forcedColors: forced ? 'active' : 'none' })
  }
  await settle(page)
}

/**
 * Runs a check while the page's reader asks for more contrast, and gives the
 * page back as it was. The theme's default colors are shadcn's, some of which
 * miss WCAG's ratios, so this is where RemixCN promises them.
 */
export async function withMoreContrast<Result>(page: Page, check: () => Promise<Result>): Promise<Result> {
  if (await page.evaluate(() => matchMedia('(prefers-contrast: more)').matches)) return check()
  await emulateContrast(page, 'more')
  try {
    return await check()
  } finally {
    await emulateContrast(page, null)
  }
}

/**
 * Runs axe-core's WCAG 2.2 A and AA rules on the page, with more contrast. Lists each violation as
 * its rule, what it requires and the elements that break it, leaving out only
 * the elements an exception names for its rule.
 */
export async function findAccessibilityViolations(
  page: Page,
  { except = [] }: { except?: AccessibilityException[] } = {},
): Promise<string[]> {
  // `t.serve` pages can't open the extra page axe uses to merge cross-origin
  // frame results. Fixture pages have no cross-origin frames, so axe runs in
  // the page itself.
  let { violations } = await withMoreContrast(page, () =>
    new AxeBuilder({ page }).withTags(wcagTags).setLegacyMode(true).analyze(),
  )

  let results: string[] = []
  for (let { id, help, nodes } of violations) {
    let selectors = except.filter((exception) => exception.rule === id).map((exception) => exception.selector)
    let kept: typeof nodes = []
    for (let node of nodes) {
      let excepted =
        selectors.length > 0 &&
        (await page
          .locator(String(node.target.at(-1)))
          .first()
          .evaluate((element, list) => list.some((selector) => element.matches(selector)), selectors))
      if (!excepted) kept.push(node)
    }
    if (kept.length > 0) results.push(`${id}: ${help} (${kept.map((node) => node.target.join(' ')).join(', ')})`)
  }
  return results
}
