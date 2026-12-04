// Reads scrollFade()'s edges on a real page, where theme.css registers them.
import * as assert from 'remix/assert'
import type { Locator, Page } from 'playwright'

export type Edge = 'top' | 'bottom' | 'start' | 'end'

/**
 * The edges of a scroller that fade now, read from each edge's scroll-driven
 * animation: a start edge fades once its progress leaves 0, an end edge until
 * it reaches 1. The depths themselves stay calc() strings, and WebKit keeps
 * the depth it resolved when the animation started, so they can't say it.
 */
export function fadingEdges(locator: Locator) {
  return locator.evaluate((element) => {
    if (getComputedStyle(element).maskImage === 'none') return []
    let animations = element.getAnimations()
    let edges = ['top', 'bottom', 'start', 'end'] as const
    return edges.filter((edge) => {
      let animation = animations.find(
        (animation) => (animation as CSSAnimation).animationName === `remixcn-scroll-fade-${edge[0]}`,
      )
      let progress = animation?.effect?.getComputedTiming().progress
      if (progress == null) return false
      return edge === 'top' || edge === 'start' ? progress > 0 : progress < 1
    })
  })
}

/**
 * Scrolls to the start, middle or end along the axis, then waits up to five
 * seconds for the scroll's frames to move the fades to the edges expected.
 */
export async function fadesAt(
  page: Page,
  locator: Locator,
  place: 'start' | 'middle' | 'end',
  axis: 'x' | 'y',
  expected: Edge[],
) {
  await locator.evaluate(
    (element, [place, axis]) => {
      let range = axis === 'y' ? element.scrollHeight - element.clientHeight : element.scrollWidth - element.clientWidth
      let along = place === 'start' ? 0 : place === 'middle' ? Math.round(range / 2) : range
      let rtl = getComputedStyle(element).direction === 'rtl'
      element.scrollTo({ [axis === 'y' ? 'top' : 'left']: rtl ? -along : along, behavior: 'instant' })
    },
    [place, axis] as const,
  )
  let fading = await fadingEdges(locator)
  for (let waited = 0; fading.join() !== expected.join() && waited < 5000; waited += 100) {
    await page.waitForTimeout(100)
    fading = await fadingEdges(locator)
  }
  assert.deepEqual(fading, expected, `${place} of ${axis}`)
}

export const scrollTimelines = (page: Page) => page.evaluate(() => CSS.supports('animation-timeline: scroll()'))
