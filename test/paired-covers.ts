// Checks a block whose cover is an inline SVG, shown twice in one document at
// `/<block>/pair`: each cover's gradient and clip references resolve once,
// inside that cover, and each cover paints in its own section's theme, as the
// block alone does.
import type { Page } from 'playwright'
import * as assert from 'remix/assert'

/** What one cover's references resolve to and what its parts paint, read from the DOM. */
export interface CoverReport {
  theme: string | null
  references: Array<{ id: string; copies: number; inside: boolean; stops: string[] }>
  paint: string[]
}

function report(roots: Element[]): CoverReport[] {
  return roots.map((root) => {
    let svg = root.querySelector('[aria-hidden="true"] > svg')!
    let references = [...svg.querySelectorAll('[stroke^="url(#"], [fill^="url(#"], [clip-path^="url(#"]')].map(
      (node) => {
        let id = /url\(#(.+)\)/.exec(
          node.getAttribute('stroke') ?? node.getAttribute('fill') ?? node.getAttribute('clip-path')!,
        )![1]!
        let target = document.getElementById(id)
        return {
          id,
          copies: document.querySelectorAll(`[id="${CSS.escape(id)}"]`).length,
          inside: target !== null && svg.contains(target),
          stops: [...(target?.querySelectorAll('stop') ?? [])].map((stop) => getComputedStyle(stop).stopColor),
        }
      },
    )
    let paint = [...svg.querySelectorAll('[data-tone], stop')].map((node) => {
      let style = getComputedStyle(node)
      return `${node.getAttribute('data-tone') ?? 'stop'} ${style.fill} ${style.stroke} ${style.stopColor}`
    })
    return { theme: root.getAttribute('data-pair'), references, paint }
  })
}

/** Reads the one cover of the page as it is now, such as the block rendered alone. */
export async function readCover(page: Page): Promise<CoverReport> {
  let [cover] = await page.locator('body').evaluateAll(report)
  return cover!
}

/**
 * Asserts that the two covers at `/<block>/pair`, light then dark, each have
 * the given number of references and gradient stops, that each reference
 * resolves once, inside its own cover, that every stop paints that theme's
 * gray, and that the covers share no id. Returns both reports.
 */
export async function assertPairedCovers(
  page: Page,
  { references, stops, gray }: { references: number; stops: number; gray: { light: string; dark: string } },
): Promise<CoverReport[]> {
  let covers = await page.locator('[data-pair]').evaluateAll(report)
  assert.deepEqual(
    covers.map(({ theme }) => theme),
    ['light', 'dark'],
  )
  for (let { theme, references: found } of covers) {
    assert.equal(found.length, references, `the ${theme} cover's fades and clip`)
    assert.equal(found.flatMap(({ stops }) => stops).length, stops, `the ${theme} cover's fades have their stops`)
    for (let { id, copies, inside, stops } of found) {
      assert.ok(inside && copies === 1, `#${id} of the ${theme} cover resolves once, inside that cover`)
      for (let stop of stops) assert.equal(stop, gray[theme as 'light' | 'dark'], `#${id}'s stops in ${theme}`)
    }
  }
  let [light, dark] = covers.map(({ references }) => references.map(({ id }) => id))
  assert.ok(
    light!.every((id) => !dark!.includes(id)),
    'the two covers share no id',
  )
  return covers
}
