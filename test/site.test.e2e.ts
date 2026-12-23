// The site's chrome, keys, theme, header, sidebar and narrow layout, on the
// static build as GitHub Pages serves it. test/site-pages.test.e2e.ts loads
// and reflows every page, test/site-content.test.e2e.ts drives the examples
// and the component pages, test/site-home.test.e2e.ts the home page, and
// test/site.ts holds what they share.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { snippets as typeset } from '../apps/docs/app/content/typeset.tsx'
import { canonicalUrl, href } from '../apps/docs/app/site.ts'
import { contrastRatio } from '../scripts/color.ts'
import { emulateContrast } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import { toRgba } from './paint.ts'
import {
  button,
  example,
  exampleStatus,
  heading,
  hydrated,
  isFocused,
  open,
  searchReady,
  themeButton,
  useSiteBuild,
  viewCode,
  waitForText,
  codeCopyStatus,
} from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

describe('the static site', () => {
  it('redirects a page without its slash, and shows the not-found page with the chrome for a missing one', async (t) => {
    let { page, problems } = await open(t, '/docs/components/button')
    assert.equal(new URL(page.url()).pathname, button)

    await page.goto('/docs/missing/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.equal(await heading(page).textContent(), 'Page not found')
    await page.getByRole('button', { name: /Search the docs/ }).waitFor()
    assert.deepEqual(problems, [])
  })

  it('opens a page from the navigation, and its examples run there', async (t) => {
    let { page, problems } = await open(t, href('docs/'), { clipboard: 'resolve' })

    await page.locator('#docs-navigation').getByRole('link', { name: 'Button', exact: true }).click()
    await waitForText(heading(page), 'Button')
    assert.equal(new URL(page.url()).pathname, button)
    assert.equal(await page.locator('#docs-navigation [aria-current="page"]').getAttribute('href'), button)

    await viewCode(page, 'ButtonForm')
    let copy = example(page, 'ButtonForm').getByRole('button', { name: 'Copy the ButtonForm source' })
    await copy.click()
    await waitForText(codeCopyStatus(page), 'Copied the ButtonForm source')
    await example(page, 'ButtonForm').getByRole('button', { name: 'Send reminder' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'intent=send')
    assert.equal(new URL(page.url()).pathname, button)
    assert.deepEqual(problems, [])
  })

  it('keeps the examples running when the page opens itself in place again', async (t) => {
    let { page, departures } = await open(t, button)

    await page.locator('#docs-navigation').getByRole('link', { name: 'Button', exact: true }).click()
    await page.waitForURL((url) => url.pathname === button)
    await example(page, 'ButtonForm').getByRole('button', { name: 'Send reminder' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'intent=send')
    await example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }).click()
    await waitForText(exampleStatus(page, 'ButtonAsLink'), 'It goes to #invoices.')
    assert.equal(new URL(page.url()).pathname, button)
    assert.deepEqual(departures, [])
  })
})

describe('keyboard', () => {
  it('starts with skip links to the content and the navigation', async (t) => {
    let { page } = await open(t, button)

    await page.keyboard.press('Tab')
    let skip = page.getByRole('link', { name: 'Skip to content' })
    assert.ok(await skip.evaluate((link) => link === document.activeElement))
    assert.ok(((await skip.boundingBox())?.width ?? 0) > 50, 'the focused skip link shows')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')

    await page.getByRole('link', { name: 'Skip to navigation' }).focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'docs-navigation')
  })

  it('opens the search with Ctrl+K, finds a page as you type, and opens it with Enter', async (t) => {
    let { page } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('butt')
    await waitForText(search.getByRole('option', { selected: true }), 'Button')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Button')
    assert.equal(new URL(page.url()).pathname, button)
    assert.equal(await search.isVisible(), false)
  })

  it('leaves Ctrl+K to an example and a text field, and keeps the sidebar on Ctrl+B', async (t) => {
    let { page } = await open(t, button)
    await page.evaluate(() => {
      let presses: KeyboardEvent[] = []
      Object.assign(window, { shortcutPresses: presses })
      window.addEventListener(
        'keydown',
        (event) => {
          if ((event.ctrlKey || event.metaKey) && !['Control', 'Meta'].includes(event.key)) presses.push(event)
        },
        { capture: true },
      )
    })

    await example(page, 'ButtonForm').getByLabel('Billing email').focus()
    await page.keyboard.press('Control+k')
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)

    await example(page, 'ButtonForm').getByRole('button').first().focus()
    for (let key of ['Control+k', 'Meta+k', 'Control+b', 'Meta+b']) await page.keyboard.press(key)
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)
    assert.ok(await page.locator('#docs-navigation').isVisible())
    assert.deepEqual(
      await page.evaluate(() =>
        (window as unknown as { shortcutPresses: KeyboardEvent[] }).shortcutPresses.map(
          (event) => `${event.metaKey ? 'Meta' : 'Control'}+${event.key}:${event.defaultPrevented}`,
        ),
      ),
      ['Control+k:false', 'Control+k:false', 'Meta+k:false', 'Control+b:false', 'Meta+b:false'],
    )
  })

  it('says when the search finds nothing, and closes with Escape back on its button', async (t) => {
    let { page } = await open(t, button)

    let trigger = page.getByRole('button', { name: /Search the docs/ })
    await trigger.click()
    let search = await searchReady(page)
    await page.keyboard.type('zzzz')
    await waitForText(search.getByRole('status'), 'No results found.')
    await page.keyboard.press('Escape')

    await search.waitFor({ state: 'hidden' })
    assert.ok(await trigger.evaluate((element) => element === document.activeElement))
  })
})

/** The scheme the page renders in: the color light-dark() picks on it. */
function scheme(page: Page) {
  return page.evaluate(() => {
    let probe = document.createElement('span')
    probe.style.color = 'light-dark(rgb(0, 0, 1), rgb(0, 0, 2))'
    document.body.append(probe)
    let color = getComputedStyle(probe).color
    probe.remove()
    return color === 'rgb(0, 0, 1)' ? 'light' : 'dark'
  })
}

describe("the header's mark (#427)", () => {
  /** The mark's fill and the header's text color, as the browser paints them. */
  let colors = (page: Page) =>
    page.evaluate(() => {
      let path = document.querySelector('[data-docs-brand-mark] path[fill]')!
      return { mark: getComputedStyle(path).fill, text: getComputedStyle(document.body).color }
    })

  for (let width of [1280, 390]) {
    it(`links home as RemixCN beside a decorative mark in the text's color in both themes at ${width}px`, async (t) => {
      let { page, problems } = await open(t, button, { width, colorScheme: 'light' })
      let header = page.locator('[data-docs-header]')
      let brand = header.getByRole('link', { name: 'RemixCN', exact: true })
      assert.equal(await brand.getAttribute('href'), href())
      assert.ok(await brand.isVisible())
      let mark = brand.locator('svg')
      assert.equal(await mark.getAttribute('aria-hidden'), 'true')
      // Regression: Firefox measured 19.99999px when the mark sat at a fractional x; https://github.com/janhesters/remixcn/pull/512
      let box = await mark.boundingBox()
      assert.deepEqual(
        [box!.width, box!.height].map((size) => Math.round(size * 10) / 10),
        [20, 20],
      )

      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        let { mark: fill, text } = await colors(page)
        assert.equal(fill, text, `the mark takes the text's color in ${colorScheme}`)
      }

      await brand.focus()
      if (width === 1280) {
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(header.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home' })))
      } else {
        await page.keyboard.press('Shift+Tab')
        assert.ok(await isFocused(header.getByRole('button', { name: 'Menu' })))
        await page.keyboard.press('Tab')
        await page.keyboard.press('Enter')
        await page.waitForURL((url) => url.pathname === href())
      }
      assert.deepEqual(problems, [])
    })
  }

  it('serves the one-colour mark as an image of its own', async (t) => {
    let { page } = await open(t, button)
    let size = await page.evaluate(async (src) => {
      let image = new Image()
      image.src = src
      await image.decode()
      return [image.naturalWidth, image.naturalHeight]
    }, `${href()}remixcn-mark.svg`)
    assert.deepEqual(size, [256, 256])
  })
})

describe('the theme', () => {
  it('follows the device on a first visit, flips with the header button, and keeps the pick across pages and visits', async (t) => {
    let { page } = await open(t, button, { colorScheme: 'dark' })

    assert.equal(await scheme(page), 'dark')
    assert.equal(await page.getAttribute('html', 'data-theme'), null)

    await themeButton(page, 'light').click()
    assert.equal(await scheme(page), 'light')
    await themeButton(page, 'dark').waitFor()

    await page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Sections' })
      .getByRole('link', { name: 'CLI' })
      .click()
    await waitForText(heading(page), 'CLI')
    assert.equal(await page.getAttribute('html', 'data-theme'), 'light')
    await themeButton(page, 'dark').waitFor()

    await page.reload()
    assert.equal(await page.getAttribute('html', 'data-theme'), 'light')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await themeButton(page, 'dark').click()
    assert.equal(await page.getAttribute('html', 'data-theme'), 'dark')
    assert.equal(await scheme(page), 'dark')
  })

  it('keeps a saved System choice on the device, and flips from what the device shows now', async (t) => {
    let { page } = await open(t, button, { colorScheme: 'light' })
    await page.evaluate(() => localStorage.setItem('remixcn-theme', 'system'))
    await page.reload()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    assert.equal(await page.getAttribute('html', 'data-theme'), null)
    await themeButton(page, 'dark').waitFor()
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.equal(await scheme(page), 'dark')
    await themeButton(page, 'light').click()
    assert.equal(await scheme(page), 'light')
    assert.equal(await page.evaluate(() => localStorage.getItem('remixcn-theme')), 'light')
  })
})

describe("the browser's theme color", () => {
  it('follows the device on System, and a saved Light or Dark pick across in-place pages and reloads', async (t) => {
    let { page } = await open(t, button, { colorScheme: 'dark' })
    assert.equal(await themeColor(page), '#0a0a0a')
    await page.emulateMedia({ colorScheme: 'light' })
    assert.equal(await themeColor(page), '#ffffff')
    await page.emulateMedia({ colorScheme: 'dark' })

    await themeButton(page, 'light').click()
    assert.equal(await themeColor(page), '#ffffff')

    await page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Sections' })
      .getByRole('link', { name: 'CLI' })
      .click()
    await waitForText(heading(page), 'CLI')
    assert.equal(await themeColor(page), '#ffffff')

    // The head script tints the browser before the page's own script runs.
    await page.route('**/entry.ts*', (route) => route.abort())
    await page.reload()
    assert.equal(await themeColor(page), '#ffffff')
    await page.unroute('**/entry.ts*')
    await page.reload()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    await themeButton(page, 'dark').click()
    assert.equal(await themeColor(page), '#0a0a0a')
    await page.emulateMedia({ colorScheme: 'light' })
    assert.equal(await themeColor(page), '#0a0a0a', 'a saved pick beats the device')

    await page.evaluate(() => localStorage.setItem('remixcn-theme', 'system'))
    await page.reload()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    assert.equal(await themeColor(page), '#ffffff')
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.equal(await themeColor(page), '#0a0a0a')
  })
})

/** The theme color the browser takes: the first theme-color meta whose media matches. */
function themeColor(page: Page) {
  return page.evaluate(
    () =>
      [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')].find(
        (meta) => !meta.media || matchMedia(meta.media).matches,
      )?.content,
  )
}

/** Whether the element's box lies inside the window and inside the box of `within`, if given. */
function inView(locator: ReturnType<Page['locator']>, within?: string) {
  return locator.evaluate((element, container) => {
    let box = element.getBoundingClientRect()
    let bounds = container
      ? document.querySelector(container)!.getBoundingClientRect()
      : { top: 0, bottom: window.innerHeight }
    return (
      box.height > 0 && box.top >= Math.max(bounds.top, 0) && box.bottom <= Math.min(bounds.bottom, window.innerHeight)
    )
  }, within)
}

async function headerBottom(page: Page) {
  let box = await page.locator('[data-docs-header]').boundingBox()
  return box!.y + box!.height
}

describe('the header and the sidebar', () => {
  for (let path of ['docs/', 'docs/installation/', 'docs/components/dialog/']) {
    for (let width of [1280, 390]) {
      it(`keep ${href(path)} navigable at ${width}px while it scrolls`, async (t) => {
        let { page } = await open(t, href(path), { width })
        // Installation is in Sections and Get Started (#237); the sidebar opens at the first.
        let current = page.locator('#docs-navigation [aria-current="page"]').first()
        if (width === 1280) {
          await page.waitForFunction(
            () => {
              let link = document.querySelector('#docs-navigation [aria-current="page"]')
              let box = link?.getBoundingClientRect()
              let sidebar = document.querySelector('[data-docs-sidebar-content]')!.getBoundingClientRect()
              return box && box.top >= sidebar.top && box.bottom <= sidebar.bottom && box.bottom <= window.innerHeight
            },
            undefined,
            { timeout: 5_000 },
          )
        }
        assert.equal(await page.evaluate(() => window.scrollY), 0, 'the sidebar scrolls, not the page')

        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2))
        assert.ok((await page.evaluate(() => window.scrollY)) > 500)
        let header = await page.locator('[data-docs-header]').boundingBox()
        assert.equal(header!.y, 0)
        if (width === 1280) {
          assert.ok(await inView(current, '[data-docs-sidebar-content]'), 'the current page stays in view')
          assert.ok(await page.getByRole('navigation', { name: 'Main' }).isVisible())
        } else {
          assert.ok(await page.getByRole('button', { name: 'Menu' }).isVisible())
        }
      })
    }
  }

  it('land anchor links and skip links below the header', async (t) => {
    let { page } = await open(t, href('docs/components/dialog/'))

    await page.locator('[data-docs-toc]').getByRole('link', { name: 'API reference' }).click()
    await page.waitForURL((url) => url.hash === '#api-reference')
    let target = await page.locator('#api-reference').boundingBox()
    assert.ok(target!.y >= (await headerBottom(page)), `the heading starts at ${target!.y}px, below the header`)
    assert.ok(target!.y < 200)

    await page.getByRole('link', { name: 'Skip to content' }).focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')
    assert.ok((await page.locator('#main-content').boundingBox())!.y >= (await headerBottom(page)))

    await page.getByRole('link', { name: 'Skip to navigation' }).focus()
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'docs-navigation')
    assert.ok((await page.locator('[data-docs-sidebar]').boundingBox())!.y >= (await headerBottom(page)))
  })
})

/** An element's painted box, rounded to a tenth of a pixel, and the look the reference comparison measures. */
const partLook = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((node) => {
      let style = getComputedStyle(node)
      let { width, height } = node.getBoundingClientRect()
      return {
        width: Math.round(width * 10) / 10,
        height: Math.round(height * 10) / 10,
        font: `${style.fontSize}/${style.lineHeight} ${style.fontWeight}`,
        text: [parseFloat(style.fontSize), parseFloat(style.lineHeight), Number(style.fontWeight)],
        radius: style.borderStartStartRadius,
      }
    })

/** How far a control takes the pointer or a tap up, down, left and right of its middle, by the browser's own hit test. */
const hitSize = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((node) => {
      let box = node.getBoundingClientRect()
      let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
      let reach = (dx: number, dy: number) => {
        let far = 0
        while (far < 600 && node.contains(document.elementFromPoint(x + dx * (far + 0.5), y + dy * (far + 0.5)))) {
          far += 0.5
        }
        return far
      }
      return { width: reach(-1, 0) + reach(1, 0), height: reach(0, -1) + reach(0, 1) }
    })

/** The text of the elements whose bottom border shows against the page. */
const underlined = (parts: ReturnType<Page['locator']>) =>
  parts.evaluateAll((nodes) => {
    let probe = document.body.appendChild(document.createElement('i'))
    probe.style.color = 'Canvas'
    let page = getComputedStyle(probe).color
    probe.remove()
    return nodes
      .filter((node) => {
        let { borderBlockEndWidth: width, borderBlockEndColor: color } = getComputedStyle(node)
        return parseFloat(width) > 0 && color !== page && color !== 'rgba(0, 0, 0, 0)'
      })
      .map((node) => node.textContent)
  })

const within = (actual: number, wanted: number, what: string, room = 1) =>
  assert.ok(Math.abs(actual - wanted) <= room, `${what}: ${actual} instead of ${wanted}`)

// The sizes of shadcn/ui's Base UI docs, measured on its Button and Dialog pages (#1518).
describe("the page's controls at the reference's sizes (#1518)", () => {
  let path = href('docs/components/button/')

  for (let [width, height] of [
    [1280, 64],
    [390, 56],
  ] as const) {
    it(`give the header, its controls and the title's buttons their height at ${width}px`, async (t) => {
      let { page } = await open(t, path, { width })
      assert.equal((await page.locator('[data-docs-header]').boundingBox())!.height, height)

      let link = await partLook(page, '[data-docs-header-end] > a')
      assert.deepEqual([link.height, link.font, link.radius], [32, '14px/20px 500', '8px'])
      let theme = await partLook(page, '[data-docs-theme-toggle]')
      assert.deepEqual([theme.width, theme.height], [32, 32])

      let side = width === 1280 ? 28 : 32
      let next = await partLook(page, '[data-docs-title-actions] > a')
      assert.deepEqual([next.width, next.height], [side, side])
      assert.equal((await partLook(page, '[data-docs-copy-page-button]')).height, side)
      // The named links below the article show from 40rem.
      if (width === 390) return
      let pager = await partLook(page, '[data-docs-pager] a')
      assert.deepEqual([pager.height, pager.font], [32, '14px/20px 500'])
    })
  }

  it('open an installation tab from anywhere in its 35px row, and mark it with a 2px line', async (t) => {
    let { page } = await open(t, path)
    let tab = page.locator('[data-docs-install-tabs]').getByRole('tab', { name: 'Manual' })
    await tab.evaluate((node) => node.scrollIntoView({ block: 'center' }))
    let look = await partLook(page, '[data-docs-install-tabs] [role="tab"]')
    assert.deepEqual([look.height, look.font], [29, '16px/24px 500'])

    let box = (await tab.boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y + box.height + 1)
    await page.locator('[data-docs-install-tabs]').getByRole('tab', { name: 'Manual', selected: true }).waitFor()
    assert.equal(await tab.evaluate((node) => getComputedStyle(node).borderBlockEndWidth), '2px')
  })

  // Regression: forced colors drew the selected tab's line under every tab; https://github.com/janhesters/remixcn/pull/1578
  it('mark only the selected installation tab in forced colors, as the reader changes tabs', async (t) => {
    let { page } = await open(t, path)
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
    let list = page.locator('[data-docs-install-tabs]')
    assert.deepEqual(await underlined(list.getByRole('tab')), ['Command'])

    for (let name of ['Manual', 'Command']) {
      await list.getByRole('tab', { name }).click()
      let selected = list.getByRole('tab', { name, selected: true })
      await selected.waitFor()
      await selected.blur()
      assert.deepEqual(await underlined(list.getByRole('tab')), [name])
    }
  })

  // Regression: forced colors drew a box around every result; https://github.com/janhesters/remixcn/pull/1578
  it('mark only the highlighted search result in forced colors, as the arrow keys move', async (t) => {
    let { page } = await open(t, path)
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
    await page.locator('[data-docs-search-trigger]').click()
    await searchReady(page)
    let results = page.locator('[data-docs-search]').getByRole('option')
    let [first, second] = await results.allTextContents()
    assert.deepEqual(await underlined(results), [first])

    await page.keyboard.press('ArrowDown')
    await results.nth(1).and(page.locator('[aria-selected="true"]')).waitFor()
    assert.deepEqual(await underlined(results), [second])
    assert.notEqual(await results.nth(1).evaluate((node) => getComputedStyle(node).outlineStyle), 'none')
  })

  it("let the outline's links take the pointer across the column and meet without a gap", async (t) => {
    let { page } = await open(t, path)
    let links = page.locator('[data-docs-toc] a')
    let [first, second] = [(await links.nth(0).boundingBox())!, (await links.nth(1).boundingBox())!]
    assert.ok(second.y > first.y + first.height, 'the rows leave a gap')
    let x = first.x + first.width - 2
    let names = await page.evaluate(
      ({ x, from, to }) => {
        let names: string[] = []
        for (let y = from; y < to; y += 0.25) {
          let name = document.elementFromPoint(x, y)?.closest('[data-docs-toc] a')?.textContent ?? 'nothing'
          if (names.at(-1) !== name) names.push(name)
        }
        return names
      },
      { x, from: first.y + 1, to: second.y + second.height - 1 },
    )
    assert.deepEqual(names, await links.evaluateAll((nodes) => nodes.slice(0, 2).map((node) => node.textContent)))
  })

  it('read an example like the page around it, at both widths', async (t) => {
    for (let [width, title, text] of [
      [1280, [18.75, 26.25, 600], [15, 26.25, 400]],
      [390, [23.625, 33.075, 600], [18.9, 33.075, 400]],
    ] as const) {
      let { page } = await open(t, path, { width })
      let example = '[data-docs-content] > section [data-docs-example]:not([data-docs-lead])'
      for (let [part, wanted] of [
        ['h3', title],
        ['h3 + p', text],
      ] as const) {
        let look = await partLook(page, `${example} ${part}`)
        // Engines round the computed lengths differently past the second decimal.
        wanted.forEach((value, index) => within(look.text[index]!, value, `${part} at ${width}px`, 0.05))
      }
    }
  })

  it("fill the Menu's rows with their links, which a tap at the end of a row follows", async (t) => {
    let { page } = await open(t, path, { width: 390 })
    await page.getByRole('button', { name: 'Menu' }).click()
    let menu = page.locator('#docs-menu')
    await menu.waitFor()
    await menuTookFocus(page)
    let link = menu.getByRole('link', { name: 'Installation', exact: true }).first()
    let box = (await link.boundingBox())!
    assert.deepEqual([Math.round(box.width), Math.round(box.height)], [342, 32])
    await page.mouse.click(box.x + box.width - 4, box.y + box.height / 2)
    await waitForText(heading(page), 'Installation')
  })

  it('open the search in a 512px dialog, 15% down, and say so on its button', async (t) => {
    let { page } = await open(t, path)
    let trigger = page.locator('[data-docs-search-trigger]')
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    let { width, height, font } = await partLook(page, '[data-docs-search-trigger]')
    assert.deepEqual([width, height, font], [256, 32, '14px/20px 500'])

    await trigger.click()
    await searchReady(page)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    let dialog = page.locator('dialog[data-docs-search]')
    await dialog.evaluate((node) => Promise.all(node.getAnimations().map((animation) => animation.finished)))
    let box = (await dialog.boundingBox())!
    assert.equal(box.width, 512)
    within(box.y, 120, 'the top of the dialog')
    within(box.height, 408, 'its height')
    assert.equal((await partLook(page, '[data-docs-search] [role="option"]')).height, 36)

    await page.setViewportSize({ width: 1280, height: 300 })
    let short = (await dialog.boundingBox())!
    assert.ok(short.y >= 0 && short.y + short.height <= 300, 'it fits a short window')
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  })

  it('take a tap on 8px around the small buttons of a touch screen', async (t) => {
    let { page } = await open(t, path, { width: 390, touch: true })
    // Each engine decides what a touch context emulates; the rule holds wherever the media query matches.
    if (!(await page.evaluate(() => matchMedia('(pointer: coarse)').matches))) return
    for (let selector of ['[data-docs-theme-toggle]', '[data-docs-title-actions] > a:last-of-type']) {
      let { width, height } = await hitSize(page, selector)
      // Half a pixel may go to rounding at each edge of the 48px.
      assert.ok(height >= 47, `${selector} takes ${height}px down`)
      assert.ok(width >= 40, `${selector} takes ${width}px across`)
    }
  })
})

// Regression (#1483): each link took the pointer only over its name, so the end of its row and the gap below it did nothing.
describe("the sidebar's rows (#1483)", () => {
  let names = ['Input OTP', 'Item', 'Kbd', 'Label', 'Marker']
  let link = (page: Page, name: string) =>
    page.locator('#docs-navigation').getByRole('list', { name: 'Components' }).getByRole('link', { name, exact: true })

  /** Opens Kbd's page, whose row the sidebar scrolls into view, and reads where its neighbors' names show. */
  async function openKbd(t: Parameters<typeof open>[0], colorScheme: 'light' | 'dark' = 'light') {
    let opened = await open(t, href('docs/components/kbd/'), { colorScheme })
    let { page } = opened
    let boxes = []
    for (let name of names) {
      assert.ok(await inView(link(page, name), '[data-docs-sidebar-content]'), `${name} shows in the sidebar`)
      boxes.push((await link(page, name).boundingBox())!)
    }
    let sidebar = (await page.locator('[data-docs-sidebar-content]').boundingBox())!
    let end = sidebar.x + sidebar.width - 4
    for (let box of boxes) assert.ok(end > box.x + box.width + 40, 'the row leaves room after its name')
    return { ...opened, boxes, end }
  }

  let look = (page: Page, name: string) =>
    link(page, name).evaluate((node) => {
      let { backgroundColor, color } = getComputedStyle(node)
      let { x, y, width, height } = node.getBoundingClientRect()
      return { backgroundColor, color, x, y, width, height }
    })

  it('each take the pointer from their start to the end of the sidebar, and meet without a gap', async (t) => {
    let { page, boxes, end } = await openKbd(t)
    let first = boxes[0]!
    let last = boxes.at(-1)!

    for (let x of [first.x + 4, first.x + 120, end]) {
      let hits = await page.evaluate(
        ({ x, from, to }) => {
          let hits: string[] = []
          for (let y = from; y < to; y += 0.25) {
            let name = document.elementFromPoint(x, y)?.closest('#docs-navigation a')?.textContent ?? 'nothing'
            if (hits.at(-1) !== name) hits.push(name)
          }
          return hits
        },
        { x, from: first.y + 1, to: last.y + last.height - 1 },
      )
      assert.deepEqual(hits, names, `down the rows at ${x}px`)
    }
  })

  for (let colorScheme of ['light', 'dark'] as const) {
    it(`show the same highlight, as wide as the name, from the row's empty end in ${colorScheme} mode`, async (t) => {
      let { page, boxes, end } = await openKbd(t, colorScheme)
      let label = boxes[3]!
      let middle = label.y + label.height / 2
      let resting = await look(page, 'Label')

      await page.mouse.move(label.x + label.width / 2, middle)
      let overName = await look(page, 'Label')
      assert.notEqual(overName.backgroundColor, resting.backgroundColor)

      await page.mouse.move(640, middle)
      assert.deepEqual(await look(page, 'Label'), resting)

      await page.mouse.move(end, middle)
      assert.deepEqual(await look(page, 'Label'), overName)
      assert.equal(overName.width, resting.width)
    })
  }

  it('open their page from the empty end and from the gap below, and from the keyboard', async (t) => {
    let { page, boxes, end, problems } = await openKbd(t)
    let label = boxes[3]!
    await page.mouse.click(end, label.y + label.height / 2)
    await waitForText(heading(page), 'Label')
    assert.equal(new URL(page.url()).pathname, href('docs/components/label/'))

    let item = (await link(page, 'Item').boundingBox())!
    let kbd = (await link(page, 'Kbd').boundingBox())!
    assert.ok(kbd.y > item.y + item.height, 'the rows leave a gap')
    await page.mouse.click(end, (item.y + item.height + kbd.y) / 2)
    await waitForText(heading(page), 'Item')
    assert.equal(new URL(page.url()).pathname, href('docs/components/item/'))

    // The browser resets focus as the navigation ends, which may be after its heading shows.
    await page.waitForFunction(() => !window.navigation?.transition)
    await link(page, 'Item').focus()
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(link(page, 'Kbd')))
    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Kbd')
    assert.deepEqual(problems, [])
  })
})

describe("the header and Sections in shadcn/ui's order (#229)", () => {
  let header = ['Home', 'Docs', 'Components', 'Blocks', 'Charts', 'Create']
  let sections = [
    'Introduction',
    'Components',
    'AI Elements',
    'Installation',
    'Theming',
    'CLI',
    'Typeset',
    'Skills',
    'Registry',
    'Changelog',
  ]
  let groups = [
    'Sections',
    'Components',
    'AI Elements',
    'Blocks',
    'Charts',
    'Get Started',
    'Utilities',
    'Registry',
    'Project',
  ]
  let texts = (locator: ReturnType<Page['locator']>) =>
    locator.evaluateAll((nodes) => nodes.map((node) => node.textContent?.trim() ?? ''))

  // One visit per width checks the lists and follows the links, since each page
  // load is most of a test's time and required CI must stay under 10 minutes (#229).
  it('lists them at 1280px, with Blocks only in the header and the registry examples and FAQ in the Registry group, and reaches the unlisted MCP guide from Skills and the search', async (t) => {
    let { page, problems } = await open(t, href('docs/'))

    assert.deepEqual(await texts(page.getByRole('navigation', { name: 'Main' }).getByRole('link')), header)
    let sidebar = page.locator('#docs-navigation')
    assert.deepEqual(await texts(sidebar.locator('[data-sidebar="group-label"]')), groups)
    assert.deepEqual(await texts(sidebar.getByRole('list', { name: 'Sections' }).getByRole('link')), sections)
    assert.deepEqual(await texts(sidebar.getByRole('list', { name: 'Registry' }).getByRole('link')), [
      'Examples',
      'FAQ',
    ])
    assert.equal(await sidebar.locator(`a[href="${href('blocks/')}"], a[href="${href('docs/mcp/')}"]`).count(), 0)

    await sidebar.getByRole('list', { name: 'Sections' }).getByRole('link', { name: 'Skills', exact: true }).click()
    await waitForText(heading(page), 'Skills')
    await page.getByRole('region', { name: 'Learn more' }).getByRole('link', { name: 'MCP Server' }).click()
    await waitForText(heading(page), 'MCP server')
    assert.equal(new URL(page.url()).pathname, href('docs/mcp/'))
    assert.equal(await sidebar.locator('[aria-current="page"]').count(), 0)

    await sidebar.getByRole('link', { name: 'FAQ', exact: true }).click()
    await waitForText(heading(page), 'Registry FAQ')
    assert.equal(await sidebar.locator('[aria-current="page"]').textContent(), 'FAQ')

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('mcp server')
    await waitForText(search.getByRole('option', { selected: true }), 'MCP server')
    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'MCP server')
    assert.deepEqual(problems, [])
  })

  it('lists them in the Menu at 390px, opens Typeset from it, and gives focus back to the Menu button', async (t) => {
    let { page, problems } = await open(t, href('docs/'), { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    await trigger.click()
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()
    await menuTookFocus(page)
    assert.deepEqual(await texts(menu.locator('[data-docs-menu-label]')), ['Menu', ...groups])
    assert.deepEqual(await texts(menu.getByRole('region', { name: 'Menu' }).getByRole('link')), header)
    assert.deepEqual(await texts(menu.getByRole('region', { name: 'Sections' }).getByRole('link')), sections)
    assert.equal(await menu.locator(`a[href="${href('docs/mcp/')}"]`).count(), 0)
    assert.equal(await menu.locator(`a[href="${href('blocks/')}"]`).count(), 1, 'Blocks once, among the header links')

    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))

    await trigger.click()
    await menu.getByRole('region', { name: 'Sections' }).getByRole('link', { name: 'Typeset' }).click()
    await waitForText(heading(page), 'Typeset')
    await menu.waitFor({ state: 'hidden' })
    assert.equal(new URL(page.url()).pathname, href('docs/typeset/'))
    assert.deepEqual(problems, [])
  })

  it("opens Typeset, Skills and the MCP guide without JavaScript at 1280px and 390px under the site's base path", async (t) => {
    let { page } = await open(t, href('docs/mcp/'), { javaScript: false })
    assert.equal(await heading(page).textContent(), 'MCP server')

    for (let width of [1280, 390]) {
      await page.setViewportSize({ width, height: 800 })
      for (let [path, title] of [
        ['docs/typeset/', 'Typeset'],
        ['docs/skills/', 'Skills'],
      ] as const) {
        // Get Started links Typeset and Skills again (#237), so follow the Sections entries.
        let links =
          width === 1280
            ? page.locator('#docs-navigation').getByRole('list', { name: 'Sections' })
            : page.locator('#docs-menu').getByRole('region', { name: 'Sections' })
        if (width === 390) await page.getByRole('button', { name: 'Menu' }).click()
        await links.getByRole('link', { name: title, exact: true }).click()
        await page.waitForURL(`**${href(path)}`, { timeout: 5_000 })
        assert.equal(await heading(page).textContent(), title, `${title} at ${width}px`)
      }

      await page.getByRole('region', { name: 'Learn more' }).getByRole('link', { name: 'MCP Server' }).click()
      await page.waitForURL(`**${href('docs/mcp/')}`, { timeout: 5_000 })
      assert.equal(await heading(page).textContent(), 'MCP server', `the MCP guide at ${width}px`)
    }
  })
})

describe('the current page and its section (#230)', () => {
  /** Each marked link of a navigation, with its state, such as `Components: true`. */
  let marked = (locator: ReturnType<Page['locator']>) =>
    locator
      .locator('a[aria-current]')
      .evaluateAll((links) => links.map((link) => `${link.textContent?.trim()}: ${link.getAttribute('aria-current')}`))

  let highlight = (link: ReturnType<Page['locator']>) =>
    link.evaluate((node) => {
      let style = getComputedStyle(node)
      return `${style.backgroundColor} ${style.textDecorationLine}`
    })

  // One visit per width, since required CI must stay under 10 minutes (#229).
  it('marks Components with the component at 1280px, through fragments, the keyboard, another article and back', async (t) => {
    let { page, problems } = await open(t, href('docs/components/accordion/'))
    let sidebar = page.locator('#docs-navigation')
    let components = sidebar.getByRole('list', { name: 'Sections' }).getByRole('link', { name: 'Components' })
    let theming = sidebar.getByRole('list', { name: 'Sections' }).getByRole('link', { name: 'Theming', exact: true })

    assert.deepEqual(await marked(sidebar), ['Components: true', 'Accordion: page'])
    let accordion = sidebar.getByRole('link', { name: 'Accordion', exact: true })
    assert.equal(await highlight(components), await highlight(accordion), 'the section shows as the page does')
    assert.notEqual(await highlight(components), await highlight(theming))
    assert.equal(await page.getByRole('navigation', { name: 'Main' }).locator('a[aria-current]').count(), 0)

    await page.locator('[data-docs-toc]').getByRole('link', { name: 'API reference' }).click()
    await page.waitForURL((url) => url.hash === '#api-reference')
    assert.deepEqual(await marked(sidebar), ['Components: true', 'Accordion: page'])

    await components.focus()
    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Components')
    assert.deepEqual(await marked(sidebar), ['Components: page'])

    await theming.click()
    await waitForText(heading(page), 'Theming')
    // Get Started links Theming again (#237), so that link is current in its list.
    assert.deepEqual(await marked(sidebar), ['Theming: page', 'Theming: true'])
    assert.notEqual(await highlight(components), await highlight(theming))

    await page.goBack()
    await waitForText(heading(page), 'Components')
    await page.goBack()
    await waitForText(heading(page), 'Accordion')
    assert.deepEqual(await marked(sidebar), ['Components: true', 'Accordion: page'])
    assert.deepEqual(problems, [])
  })

  it('marks Components with the component in the Menu at 390px, on another article and back, and one current page on the index and Introduction', async (t) => {
    let { page, problems } = await open(t, href('docs/components/alert/'), { width: 390 })
    let trigger = page.getByRole('button', { name: 'Menu' })
    let menu = page.getByRole('dialog', { name: 'Menu' })
    let openMenu = async () => {
      await trigger.click()
      await menu.waitFor()
      await menuTookFocus(page)
    }

    await openMenu()
    assert.deepEqual(await marked(menu), ['Components: true', 'Alert: page'])
    let headerLinks = menu.getByRole('region', { name: 'Menu' })
    let sections = menu.getByRole('region', { name: 'Sections' })
    assert.match(await highlight(sections.getByRole('link', { name: 'Components' })), /underline/)
    assert.doesNotMatch(await highlight(sections.getByRole('link', { name: 'Theming' })), /underline/)
    await sections.getByRole('link', { name: 'Theming' }).click()
    await waitForText(heading(page), 'Theming')
    await menu.waitFor({ state: 'hidden' })

    await openMenu()
    assert.deepEqual(await marked(menu), ['Theming: page', 'Theming: true'])
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))

    await page.goBack()
    await waitForText(heading(page), 'Alert')
    await openMenu()
    assert.deepEqual(await marked(menu), ['Components: true', 'Alert: page'])

    await sections.getByRole('link', { name: 'Components' }).click()
    await waitForText(heading(page), 'Components')
    await openMenu()
    assert.deepEqual(
      await marked(menu),
      ['Components: true', 'Components: page'],
      'the header link comes first and repeats it',
    )
    // Both groups keep their link to the page, and only Sections' is the current page (#192).
    let states = (header: string, section: string) =>
      Promise.all([
        headerLinks.getByRole('link', { name: header, exact: true }).getAttribute('aria-current'),
        sections.getByRole('link', { name: section, exact: true }).getAttribute('aria-current'),
      ])
    assert.deepEqual(await states('Components', 'Components'), ['true', 'page'])
    assert.equal(await menu.locator('[aria-current="page"]').count(), 1)

    await sections.getByRole('link', { name: 'Introduction', exact: true }).click()
    await waitForText(heading(page), 'Introduction')
    await menu.waitFor({ state: 'hidden' })
    await openMenu()
    assert.deepEqual(await marked(menu), ['Docs: true', 'Introduction: page'])
    assert.deepEqual(await states('Docs', 'Introduction'), ['true', 'page'])
    assert.equal(await menu.locator('[aria-current="page"]').count(), 1)
    assert.deepEqual(problems, [])
  })

  it('marks them without JavaScript on a direct load', async (t) => {
    let { page } = await open(t, href('docs/components/accordion/'), { javaScript: false })
    assert.deepEqual(await marked(page.locator('#docs-navigation')), ['Components: true', 'Accordion: page'])
    assert.deepEqual(await marked(page.locator('#docs-menu')), ['Components: true', 'Accordion: page'])
  })
})

describe("the Typeset guide's rules for rendered HTML (#229)", () => {
  it('style the text around a Code Block and leave the Code Block as it was', async (t) => {
    let { page, problems } = await open(t, href('docs/components/code-block/'), { javaScript: false })

    let result = await page.evaluate((rules) => {
      let main = document.querySelector('main')!
      let text = document.createElement('div')
      text.innerHTML = '<h2>Due dates</h2><p>Invoices follow <code>INV-YYYY-0001</code>.</p>'
      main.append(text)
      let blocks = () =>
        [...main.querySelectorAll('[data-slot="code-block-code"]')].map((code) => {
          let { fontSize, fontFamily, lineHeight } = getComputedStyle(code)
          return `${fontSize} ${lineHeight} ${fontFamily}`
        })
      let own = () => {
        let size = (selector: string) => getComputedStyle(text.querySelector(selector)!).fontSize
        return { heading: size('h2'), code: size('code') }
      }
      let before = { blocks: blocks(), text: own() }

      main.classList.add('prose')
      let style = document.createElement('style')
      style.textContent = rules
      document.head.append(style)

      let probe = document.createElement('span')
      probe.style.fontSize = 'var(--text-3xl)'
      main.append(probe)
      let textSm = document.createElement('span')
      textSm.style.fontSize = 'var(--text-sm)'
      main.append(textSm)
      let expected = { heading: getComputedStyle(probe).fontSize, code: getComputedStyle(textSm).fontSize }
      return { before, after: { blocks: blocks(), text: own() }, expected }
    }, typeset.prose.code)

    assert.ok(result.before.blocks.length > 0, 'the page shows Code Blocks')
    assert.ok(
      result.before.blocks.some((block) => !block.startsWith(`${result.expected.code} `)),
      "a Code Block's code starts at a size the rule for code would change",
    )
    assert.notDeepEqual(result.before.text, result.expected, 'the rules have something to change')
    assert.deepEqual(result.after.text, result.expected)
    assert.deepEqual(result.after.blocks, result.before.blocks)
    assert.deepEqual(problems, [])
  })
})

/**
 * Waits until focus moved into the open Menu. Its focus scope moves it on the
 * first frame the Menu shows, which comes late on a busy machine, so a key
 * pressed before then would act on the page behind it.
 */
function menuTookFocus(page: Page) {
  return page.waitForFunction(() => document.querySelector('#docs-menu')?.contains(document.activeElement), null, {
    timeout: 5_000,
  })
}

const dialogPage = href('docs/components/dialog/')

/** What the Menu holds of the page: its panel, the article's inertness, the root's scroll lock and focus. */
function menuHold(page: Page) {
  return page.evaluate(() => {
    let menu = document.querySelector('#docs-menu')!
    return {
      open: menu.matches(':popover-open'),
      inert: Boolean(document.querySelector('#main-content')?.closest('[inert]')),
      locked: getComputedStyle(document.documentElement).overflowY === 'hidden',
      focused: menu.contains(document.activeElement),
    }
  })
}

/** Waits until the closed Menu holds nothing of the page, then says what still holds it if anything does. */
async function menuLetGo(page: Page) {
  let free = { open: false, inert: false, locked: false, focused: false }
  await page
    .waitForFunction(
      () => {
        let menu = document.querySelector('#docs-menu')!
        return (
          !menu.matches(':popover-open') &&
          !document.querySelector('#main-content')?.closest('[inert]') &&
          getComputedStyle(document.documentElement).overflowY !== 'hidden' &&
          !menu.contains(document.activeElement)
        )
      },
      null,
      { timeout: 5_000 },
    )
    .catch(() => {})
  assert.deepEqual(await menuHold(page), free)
}

describe('the previous and next links', () => {
  let lastSection = href('docs/changelog/')
  let accordion = href('docs/components/accordion/')
  // The title's links to other pages, without Copy Page's menu links.
  let titleLinks = (page: Page) => page.locator('[data-docs-title-actions] > a')
  let footer = (page: Page) => page.getByRole('navigation', { name: 'Previous and next pages' })

  async function names(links: ReturnType<Page['locator']>) {
    return Promise.all(
      (await links.all()).map((link) => link.getAttribute('href').then(async (url) => [await link.textContent(), url])),
    )
  }

  it("cross from the last section to the first component at 390px with the arrows in the title's actions, and leave the named links to wider screens", async (t) => {
    let { page, problems } = await open(t, lastSection, { width: 390 })

    assert.equal(await footer(page).isVisible(), false)
    let next = page.getByRole('link', { name: 'Next: Accordion', exact: true })
    assert.deepEqual(await names(titleLinks(page)), [
      ['Previous: Registry', href('docs/registry/')],
      ['Next: Accordion', accordion],
    ])
    // Beside Copy Page, below the title where the row has no room for them, and above the summary.
    let title = (await heading(page).boundingBox())!
    let summary = (await page.locator('[data-docs-page] > header > p').boundingBox())!
    for (let link of await titleLinks(page).all()) {
      let box = (await link.boundingBox())!
      assert.ok(box.width >= 24 && box.height >= 24, `a ${box.width} by ${box.height} target`)
      assert.ok(box.y >= title.y && box.y + box.height <= summary.y, `in the title's actions at ${box.y}`)
      assert.ok(box.x + box.width <= 390, `inside the window at ${box.x}`)
    }

    await next.click()
    await waitForText(heading(page), 'Accordion')
    assert.equal(new URL(page.url()).pathname, accordion)
    assert.deepEqual(problems, [])
  })

  it('show only the way on at the first page and only the way back at the last, beside the title and below the article', async (t) => {
    let first = await open(t, href('docs/'))
    assert.deepEqual(await names(titleLinks(first.page)), [['Next: Components', href('docs/components/')]])
    assert.deepEqual(await names(footer(first.page).getByRole('link')), [
      ['Next: Components', href('docs/components/')],
    ])
    let row = (await footer(first.page).boundingBox())!
    let onward = (await footer(first.page).getByRole('link').boundingBox())!
    assert.equal(Math.round(onward.x + onward.width), Math.round(row.x + row.width), 'the way on ends the row')

    let last = await open(t, href('docs/licenses/'))
    assert.deepEqual(await names(titleLinks(last.page)), [['Previous: Contributing', href('docs/contributing/')]])
    assert.deepEqual(await names(footer(last.page).getByRole('link')), [
      ['Previous: Contributing', href('docs/contributing/')],
    ])
  })

  // shadcn/ui's article shows the named links from its `sm` breakpoint, 40rem.
  for (let [width, named] of [
    [639, false],
    [640, true],
  ] as const) {
    it(`${named ? 'add' : 'leave out'} the named links below the article at ${width}px, beside the title's arrows`, async (t) => {
      let { page } = await open(t, lastSection, { width })

      let arrows = titleLinks(page)
      assert.equal(await arrows.count(), 2)
      for (let arrow of await arrows.all()) assert.ok(await arrow.isVisible(), 'the title keeps its arrows')
      assert.equal(await footer(page).isVisible(), named)
      if (named) {
        assert.deepEqual(await names(footer(page).getByRole('link')), [
          ['Previous: Registry', href('docs/registry/')],
          ['Next: Accordion', accordion],
        ])
        let row = (await footer(page).boundingBox())!
        let content = (await page.locator('[data-docs-content]').boundingBox())!
        assert.ok(row.y >= content.y + content.height, 'the named links follow the article')
        assert.ok(row.x + row.width <= width, `the row fits the window at ${row.x + row.width}`)
      }
    })
  }

  for (let width of [390, 1280]) {
    it(`work without JavaScript at ${width}px under the site's base path`, async (t) => {
      let { page } = await open(t, lastSection, { width, javaScript: false })

      await page.getByRole('link', { name: 'Next: Accordion', exact: true }).first().click()
      await page.waitForURL(`**${accordion}`, { timeout: 5_000 })
      assert.equal(await heading(page).textContent(), 'Accordion')

      let back =
        width === 390 ? titleLinks(page).first() : footer(page).getByRole('link', { name: 'Previous: Changelog' })
      await back.click()
      await page.waitForURL(`**${lastSection}`, { timeout: 5_000 })
      assert.equal(await heading(page).textContent(), 'Changelog')
    })
  }
})

describe('Copy Page', () => {
  let installation = href('docs/installation/')
  let tools = /^https:\/\/(chatgpt\.com|claude\.ai|scira\.ai)\//
  let copyPage = (page: Page) => page.locator('[data-docs-title-actions]').getByRole('button', { name: 'Copy Page' })
  let copyStatus = (page: Page) => page.locator('[data-docs-copy-page-status]')
  let menuTrigger = (page: Page) => page.locator('[data-docs-copy-page-trigger="menu"]')
  let popoverTrigger = (page: Page) => page.locator('[data-docs-copy-page-trigger="popover"]')
  let copied = (page: Page) => page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
  let prompt = (url: string) => `Help me understand how to use the RemixCN documentation at ${url}.`

  /**
   * Answers every request to the AI tools with a stub page, so no prompt
   * reaches a live service, and lists the requests.
   */
  async function stubTools(page: Page) {
    let requests: string[] = []
    await page.context().route(tools, (route) => {
      requests.push(route.request().url())
      return route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>Stub</title>' })
    })
    return requests
  }

  for (let [path, title] of [
    [installation, 'Installation'],
    [button, 'Button'],
  ] as const) {
    it(`copies the Markdown that View as Markdown opens on ${path}, from the keyboard, and says so`, async (t) => {
      let { page, problems } = await open(t, path)
      let markdown = path.replace(/\/$/, '.md')

      await copyPage(page).focus()
      await page.keyboard.press('Enter')
      await waitForText(copyStatus(page), 'Copied the page as Markdown')
      let [text = ''] = await copied(page)
      assert.ok(text.startsWith(`---\ntitle: "${title}"\n`), text.slice(0, 80))
      assert.ok(text.includes(`\n# ${title}\n`))
      if (title === 'Button') {
        assert.ok(text.includes('\n```bash\nnpx shadcn@latest add @remixcn/button\n```\n'), 'a command keeps its fence')
        assert.ok(text.includes('\n| Export | Description |\n| --- | --- |\n'), 'a table keeps its columns')
        assert.ok(text.includes('[Manual](https://remixcn.com/docs/installation/#manual)'))
      } else {
        assert.ok(text.includes('\n```json title="components.json"\n{\n'), 'a file keeps its fence and name')
        assert.ok(text.includes('[CLI page](https://remixcn.com/docs/cli/)'), 'a link resolves on the public site')
        assert.ok(
          /\n## Copy the files by hand\n[\s\S]*\n1\. Open the component's page, choose Manual/.test(text),
          'a heading and its steps',
        )
      }

      // Escape closes the menu back on its button; Enter opens it at its first item.
      await page.keyboard.press('Tab')
      assert.ok(await isFocused(menuTrigger(page)))
      await page.keyboard.press('Enter')
      let view = page.getByRole('menuitem', { name: 'View as Markdown' })
      await view.waitFor()
      await page.waitForFunction(() => document.activeElement?.textContent === 'View as Markdown', null, {
        timeout: 5_000,
      })
      await page.keyboard.press('Escape')
      await view.waitFor({ state: 'hidden' })
      assert.ok(await isFocused(menuTrigger(page)))

      await page.keyboard.press('ArrowDown')
      await page.waitForFunction(() => document.activeElement?.textContent === 'View as Markdown', null, {
        timeout: 5_000,
      })
      let served = page.context().waitForEvent('response', (response) => new URL(response.url()).pathname === markdown)
      let tab = page.context().waitForEvent('page')
      await page.keyboard.press('Enter')
      let response = await served
      assert.equal(response.status(), 200)
      assert.equal(await response.text(), text, 'View and Copy give the same bytes')
      assert.equal(new URL((await tab).url()).pathname, markdown)
      assert.deepEqual(problems, [])
    })
  }

  it('says when the copy fails, and leaves the code blocks their own copy', async (t) => {
    let refused = await open(t, button, { clipboard: 'reject' })
    await copyPage(refused.page).click()
    await waitForText(copyStatus(refused.page), "Couldn't copy the page. View as Markdown opens it instead.")
    assert.equal(await copyPage(refused.page).getAttribute('data-copy-failed'), '')

    let { page } = await open(t, button)
    await page.getByRole('button', { name: 'Copy the shadcn install command', exact: true }).click()
    await waitForText(page.getByRole('status').filter({ hasText: 'Copied the shadcn install command' }), 'Copied')
    await copyPage(page).click()
    await waitForText(copyStatus(page), 'Copied the page as Markdown')
    let [command, markdown = ''] = await copied(page)
    assert.equal(command, 'npx shadcn@latest add @remixcn/button')
    assert.ok(markdown.startsWith('---\ntitle: "Button"\n'))
  })

  for (let [path, fragment] of [
    ['docs/installation/', 'manual'],
    ['docs/components/button/', 'usage'],
  ] as const)
    for (let width of [1280, 390]) {
      it(`lists View as Markdown, ChatGPT, Claude and Scira on ${path} at ${width}px, each opening its HTTPS address with the public article URL in a new tab only once chosen`, async (t) => {
        // A local preview with a query and a fragment still hands over the public URL.
        let { page, problems } = await open(t, `${href(path)}?from=preview#${fragment}`, { width })
        let article = canonicalUrl(path)
        assert.equal(article, `https://remixcn.com/${path}`)
        let requests = await stubTools(page)
        let wide = width >= 640
        let trigger = wide ? menuTrigger(page) : popoverTrigger(page)
        assert.equal(await (wide ? popoverTrigger(page) : menuTrigger(page)).isVisible(), false)

        let links = () =>
          wide
            ? page.getByRole('menu').getByRole('menuitem')
            : page.getByRole('dialog', { name: 'Page options' }).getByRole('link')
        let show = async () => {
          if (!(await links().first().isVisible())) await trigger.click()
          await links().first().waitFor()
        }

        await show()
        let shown = await Promise.all(
          (await links().all()).map(async (link) => ({
            name: (await link.textContent())?.trim(),
            href: await link.getAttribute('href'),
            target: await link.getAttribute('target'),
            rel: await link.getAttribute('rel'),
          })),
        )
        assert.deepEqual(
          shown.map((link) => link.name),
          ['View as Markdown', 'Open in ChatGPT', 'Open in Claude', 'Open in Scira'],
        )
        assert.equal(shown[0]!.href, href(path).replace(/\/$/, '.md'))
        let addresses = ['https://chatgpt.com/', 'https://claude.ai/new', 'https://scira.ai/']
        for (let [index, link] of shown.slice(1).entries()) {
          let url = new URL(link.href!)
          assert.equal(`${url.origin}${url.pathname}`, addresses[index])
          assert.deepEqual([...url.searchParams.keys()], ['q'])
          assert.equal(url.searchParams.get('q'), prompt(article))
          assert.equal(link.target, '_blank')
          assert.equal(link.rel, 'noopener noreferrer')
        }
        assert.deepEqual(requests, [], 'opening the menu asks nothing of the AI tools')

        for (let [index, address] of addresses.entries()) {
          await show()
          let tab = page.context().waitForEvent('page')
          await links()
            .nth(index + 1)
            .click()
          let opened = await tab
          await opened.waitForURL(shown[index + 1]!.href!, { timeout: 5_000 })
          assert.ok(opened.url().startsWith(address))
          await opened.close()
        }
        assert.deepEqual(
          requests.map((url) => new URL(url).searchParams.get('q')),
          Array(3).fill(prompt(article)),
        )
        assert.deepEqual(problems, [])
      })
    }

  it('serves the Markdown file at its own URL without JavaScript, and a missing one as not found', async (t) => {
    let { page } = await open(t, button.replace(/\/$/, '.md'), { javaScript: false })
    let text = (await page.locator('body').textContent()) ?? ''
    assert.ok(text.includes('# Button'), text.slice(0, 80))
    assert.ok(text.includes('## API reference'))

    let missing = await page.goto(href('docs/components/').replace(/\/$/, '/missing.md'))
    assert.equal(missing?.status(), 404)
  })
})

describe('the narrow layout', () => {
  it('opens the Menu from the keyboard over the page, marks the current page, and closes it back on its button', async (t) => {
    let { page, problems } = await open(t, button, { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    assert.equal(await page.locator('#docs-navigation').isVisible(), false)
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(
      await menu
        .locator('[aria-current="page"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
      [button],
    )
    await menuTookFocus(page)
    let [header, box] = [await page.locator('[data-docs-header]').boundingBox(), await menu.boundingBox()]
    assert.deepEqual(
      [box?.x, box?.y, box?.width, box?.height],
      [0, header!.y + header!.height, 390, 800 - (header!.y + header!.height)],
    )

    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')

    await page.keyboard.press('Space')
    await menu.waitFor()
    await menuTookFocus(page)
    await page.keyboard.press('Shift+Tab')
    // Firefox makes a scrolling box a tab stop of its own, so the Menu, which
    // scrolls at this size, may sit between its first link and its button.
    if (await isFocused(menu)) await page.keyboard.press('Shift+Tab')
    assert.ok(await isFocused(trigger))
    await page.keyboard.press('Enter')
    await menu.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))

    await trigger.click()
    await menu.getByRole('link', { name: 'Registry', exact: true }).click()
    await waitForText(heading(page), 'Registry')
    await menu.waitFor({ state: 'hidden' })
    assert.deepEqual(problems, [])
  })

  it('reaches the same pages from the Menu as from the header and the sidebar of a wide screen', async (t) => {
    let { page } = await open(t, button)
    let visibleLinks = (selector: string) =>
      page
        .locator(selector)
        .evaluateAll((links) =>
          links.filter((link) => link.checkVisibility()).map((link) => link.getAttribute('href')!),
        )
    let wide = new Set([
      ...(await visibleLinks('[data-docs-main-nav] a')),
      ...(await visibleLinks('#docs-navigation a')),
    ])

    await page.setViewportSize({ width: 390, height: 800 })
    assert.deepEqual(await visibleLinks('[data-docs-main-nav] a, #docs-navigation a'), [])
    await page.getByRole('button', { name: 'Menu' }).click()
    let narrow = new Set(await visibleLinks('#docs-menu a'))

    assert.ok(wide.size > 50)
    assert.deepEqual([...narrow].sort(), [...wide].sort())
  })

  it('closes the Menu for the search that Ctrl+K opens over it, so the search takes typing', async (t) => {
    let { page, problems } = await open(t, href('docs/components/dialog/'), { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()
    await menuTookFocus(page)

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await page.keyboard.type('registry')
    await waitForText(search.getByRole('option', { selected: true }), 'Registry')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Registry')
    assert.equal(await search.isVisible(), false)
    assert.equal(await menu.isVisible(), false)
    assert.deepEqual(problems, [])
  })

  it('returns focus to the Menu button when Escape closes the search that Ctrl+K opened over the Menu', async (t) => {
    let { page, problems } = await open(t, href('docs/components/dialog/'), { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    await trigger.focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('dialog', { name: 'Menu' })
    await menu.waitFor()
    await menuTookFocus(page)

    for (let shortcut of ['Control+k', 'Meta+k']) {
      await page.keyboard.press(shortcut)
      let search = await searchReady(page)
      await page.keyboard.press('Escape')
      await search.waitFor({ state: 'hidden' })
      await page.waitForFunction(() => document.activeElement?.matches('[data-docs-menu-trigger]'), null, {
        timeout: 5_000,
      })
      assert.equal(await trigger.getAttribute('aria-expanded'), 'false')

      await page.keyboard.press('Enter')
      await menu.waitFor()
      await menuTookFocus(page)
    }
    assert.deepEqual(problems, [])
  })

  it("hides the Menu opened without JavaScript once the window widens to the header's 1024px, so the header's links take clicks again", async (t) => {
    let { page } = await open(t, dialogPage, { width: 390, javaScript: false })

    let menu = page.locator('#docs-menu')
    await page.getByRole('button', { name: 'Menu' }).click()
    await menu.waitFor()
    await page.setViewportSize({ width: 1024, height: 800 })
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await page.locator('[data-docs-toc]').isVisible(), false, 'the outline shows only from 1280px')

    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Blocks', exact: true }).click()
    await page.waitForURL((url) => url.pathname === href('blocks/'))
  })

  it('closes a Menu opened before the script ran when it runs on a window widened since, and holds nothing of the article', async (t) => {
    // Created before anything awaits, so its teardown settles the held entry even if the test fails first.
    let hold = createHold(t)
    let { page, problems } = await open(t, dialogPage, { hold, width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    let menu = page.locator('#docs-menu')
    await trigger.click()
    await menu.waitFor()
    await page.setViewportSize({ width: 1280, height: 800 })
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the page has not hydrated yet')

    hold.release()
    await hydrated(page)
    await menuLetGo(page)
    await page.locator('[data-docs-toc]').getByRole('link', { name: 'API reference' }).click()
    await page.waitForURL((url) => url.hash === '#api-reference')

    await page.setViewportSize({ width: 390, height: 800 })
    assert.equal(await menu.isVisible(), false)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await trigger.click()
    await menu.waitFor()
    await menuTookFocus(page)
    assert.deepEqual(problems, [])
  })

  it('closes the open Menu when the window widens, frees the article, and opens it again back at 390px', async (t) => {
    let { page, problems } = await open(t, dialogPage, { width: 390 })

    let trigger = page.getByRole('button', { name: 'Menu' })
    let menu = page.locator('#docs-menu')
    await trigger.click()
    await menu.waitFor()
    await menuTookFocus(page)
    assert.deepEqual(await menuHold(page), { open: true, inert: true, locked: true, focused: true })

    await page.setViewportSize({ width: 1280, height: 800 })
    await menu.waitFor({ state: 'hidden' })
    await menuLetGo(page)
    await page.locator('[data-docs-toc]').getByRole('link', { name: 'API reference' }).click()
    await page.waitForURL((url) => url.hash === '#api-reference')

    await page.setViewportSize({ width: 390, height: 800 })
    assert.equal(await menu.isVisible(), false)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await trigger.click()
    await menu.waitFor()
    await menuTookFocus(page)
    assert.deepEqual(problems, [])
  })

  for (let path of ['docs/', 'docs/installation/', 'docs/components/dialog/']) {
    it(`starts ${href(path)} with its title and text at 390px, without an outline, breadcrumbs or search above`, async (t) => {
      let { page } = await open(t, href(path), { width: 390 })

      for (let hidden of ['[data-docs-toc]', '[data-docs-breadcrumb]', '[data-docs-search-trigger]']) {
        assert.equal(await page.locator(hidden).isVisible(), false, `${hidden} hides`)
      }
      let title = await heading(page).boundingBox()
      // A guide may lead with text, a note or cards before its first heading, as shadcn's do (#236).
      let content = await page.locator('[data-docs-content] :is(h2, p, [data-docs-callout])').first().boundingBox()
      assert.ok(title!.y < 120, `the title starts at ${title!.y}px`)
      assert.ok(content!.y < 400, `the content starts at ${content!.y}px`)

      await page.keyboard.press('Control+k')
      await searchReady(page)
    })
  }

  // The reading metrics of shadcn/ui's Base UI docs, measured on its Introduction, Installation and Dialog pages (#184):
  // the outline's 224px track beside the column, 8px from the title's row to the description, 24px from the
  // header to the content, and the gap between sections, 1.75 times a section heading's size.
  const reading = {
    1280: {
      column: 640,
      gutter: undefined,
      outlineTrack: '224px',
      lead: [16, 24],
      body: [15, 26.25],
      h2: [18.75, 26.25],
      gaps: { description: 8, content: 24, sections: 32.8125 },
    },
    390: {
      column: 342,
      gutter: 24,
      outlineTrack: undefined,
      lead: [16.8, 25.2],
      body: [18.9, 33.075],
      h2: [23.625, 33.075],
      gaps: { description: 8, content: 24, sections: 41.34375 },
    },
  } as const

  for (let path of ['docs/', 'docs/installation/', 'docs/components/dialog/']) {
    for (let [width, expected] of Object.entries(reading)) {
      it(`reads ${href(path)} at the reference's sizes and spacing at ${width}px`, async (t) => {
        let { page } = await open(t, href(path), { width: Number(width) })

        let measured = await page.evaluate(() => {
          let size = (element: Element | null) => {
            let style = getComputedStyle(element!)
            return [parseFloat(style.fontSize), parseFloat(style.lineHeight)]
          }
          // The page's own sections, not the lead example before them.
          let content = document.querySelector('[data-docs-content]')!
          let h1 = document.querySelector('main h1')!
          let h2 = content.querySelector(':scope > section:not([data-docs-example]) > h2')!
          let code = content.querySelector(':scope > section:not([data-docs-example]) > :is(p, ul, ol) code')
          let link = document.querySelector('[data-docs-toc] a')!
          let box = content.getBoundingClientRect()
          let header = document.querySelector('[data-docs-page] > header')!.getBoundingClientRect()
          let titleRow = document.querySelector('[data-docs-title-row]')!.getBoundingClientRect()
          let description = document.querySelector('main header > p')!.getBoundingClientRect()
          let sections = [...content.querySelectorAll(':scope > section')].flatMap((section) =>
            section.previousElementSibling?.matches('section')
              ? [section.getBoundingClientRect().top - section.previousElementSibling.getBoundingClientRect().bottom]
              : [],
          )
          let toc = document.querySelector('[data-docs-toc]')!
          return {
            column: box.width,
            gutter: box.left,
            outlineTrack:
              getComputedStyle(toc).display !== 'none'
                ? getComputedStyle(document.querySelector('[data-docs-page]')!).gridTemplateColumns.split(' ').at(-1)
                : undefined,
            gaps: { description: description.top - titleRow.bottom, content: box.top - header.bottom, sections },
            h1: [...size(h1), getComputedStyle(h1).fontWeight, getComputedStyle(h1).letterSpacing],
            lead: size(document.querySelector('main header > p')),
            body: size(content.querySelector(':scope > section:not([data-docs-example]) > p')),
            h2: size(h2),
            h2Rule: getComputedStyle(h2).borderBlockEndStyle,
            codeWeight: code && getComputedStyle(code).fontWeight,
            outline: parseFloat(getComputedStyle(link).fontSize),
          }
        })
        let near = (actual: readonly number[], wanted: readonly number[], what: string) =>
          wanted.forEach((value, index) =>
            assert.ok(Math.abs(actual[index]! - value) < 0.05, `${what}: ${actual} instead of ${wanted}`),
          )

        assert.equal(Math.round(measured.column), expected.column)
        if (expected.gutter !== undefined) assert.equal(Math.round(measured.gutter), expected.gutter)
        assert.equal(measured.outlineTrack, expected.outlineTrack, 'the outline beside the column')
        near([measured.gaps.description], [expected.gaps.description], 'from the title to the description')
        near([measured.gaps.content], [expected.gaps.content], 'from the header to the content')
        assert.ok(measured.gaps.sections.length > 0, 'the page has sections side by side')
        measured.gaps.sections.forEach((gap) => near([gap], [expected.gaps.sections], 'between sections'))
        assert.deepEqual(measured.h1, [30, 36, '600', '-0.75px'])
        near(measured.lead, expected.lead, 'the description')
        near(measured.body, expected.body, 'the body text')
        near(measured.h2, expected.h2, 'a section heading')
        assert.equal(measured.h2Rule, 'none')
        if (measured.codeWeight !== null) assert.equal(measured.codeWeight, '400')
        near([measured.outline], [12.8], 'the outline text')
      })
    }
  }

  it('keeps a long command in its own pane, scrolled by its keys, and the focus ring in view on its surface in both themes at 320px with text at 200%', async (t) => {
    let { page } = await open(t, href('docs/installation/'), { width: 320 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))

    let panes = await page.locator('[data-docs-content] pre').evaluateAll((elements) =>
      elements.map((element) => ({
        scrolls: element.scrollWidth > element.clientWidth,
        right: element.getBoundingClientRect().right,
      })),
    )
    assert.ok(
      panes.some((pane) => pane.scrolls),
      'a long line scrolls inside its pane',
    )
    assert.ok(
      panes.every((pane) => pane.right <= 320),
      'every pane fits the window',
    )
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320)

    // A pane that clipped its line would fit the window too, so the command's end must come into view from the keyboard.
    let command = page
      .locator('[data-docs-content] pre[aria-label="Terminal"]', { hasText: 'npx shadcn@latest add @remixcn/button' })
      .first()
    await command.focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(command), 'Tab reaches the command')
    assert.ok(
      await command.evaluate((element) => element.scrollWidth > element.clientWidth),
      'the command is longer than its pane',
    )
    for (let press = 0; press < 10; press++) await page.keyboard.press('ArrowRight')
    // Firefox scrolls smoothly over the next frames, so wait for the line to move.
    await page.waitForFunction((element) => element!.scrollLeft > 0, await command.elementHandle(), { timeout: 2_000 })
    assert.equal(await page.evaluate(() => window.scrollX), 0, 'the page stays where it is')

    for (let colorScheme of ['light', 'dark'] as const) {
      await emulateContrast(page, 'more', { colorScheme })
      await page.locator('#main-content').focus()
      for (let press = 0; press < 10; press++) {
        await page.keyboard.press('Tab')
        if (await page.locator('[data-docs-content] :focus').count()) break
      }
      let ring = await page.locator(':focus').evaluate((element) => {
        let style = getComputedStyle(element)
        let canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        let context = canvas.getContext('2d', { willReadFrequently: true })!
        let paint = (color: string) => {
          context.fillStyle = '#010203'
          context.fillStyle = color
          if (context.fillStyle === '#010203') throw new Error(`The canvas can't paint ${color}`)
          context.fillRect(0, 0, 1, 1)
        }
        let read = () => [...context.getImageData(0, 0, 1, 1).data]
        // The outline sits outside the control at its offset, so the surface behind it is the backgrounds around
        // the control, composited up to the first opaque one, such as the root's: the body's own is transparent.
        let layers: string[] = []
        let opaque = false
        let start = parseFloat(style.outlineOffset) < 0 ? element : element.parentElement
        for (let node = start; node && !opaque; node = node.parentElement) {
          let background = getComputedStyle(node).backgroundColor
          layers.unshift(background)
          context.clearRect(0, 0, 1, 1)
          paint(background)
          opaque = read()[3] === 255
        }
        if (!opaque) throw new Error('No opaque surface sits behind the focus ring')
        context.clearRect(0, 0, 1, 1)
        for (let layer of layers) paint(layer)
        let surface = read()
        paint(style.outlineColor)
        let box = element.getBoundingClientRect()
        let edge = parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth)
        let probe = document.elementFromPoint(box.left + box.width / 2, Math.max(box.top, 0) + 2)
        let header = document.querySelector('[data-docs-header]')?.getBoundingClientRect()
        // A failure names what it measured, since its retry runs alone and may land elsewhere (#1097).
        let geometry = [
          `ring top ${(box.top - edge).toFixed(2)}`,
          `left ${(box.left - edge).toFixed(2)}`,
          `right ${(box.right + edge).toFixed(2)}`,
          `header bottom ${header ? header.bottom.toFixed(2) : 'none'}`,
          `scroll padding ${getComputedStyle(document.documentElement).scrollPaddingTop}`,
          `scrollY ${window.scrollY}`,
          `window ${window.innerWidth}x${window.innerHeight}`,
          `point under ${probe === null ? 'nothing' : element.contains(probe) ? 'the control' : probe.closest('[data-docs-header]') ? 'the header' : probe.tagName}`,
        ].join(', ')
        return {
          geometry,
          inContent: element.closest('[data-docs-content]') !== null,
          visible: element.matches(':focus-visible') && style.outlineStyle !== 'none' && style.outlineWidth === '2px',
          ring: read(),
          surface,
          inView:
            box.top - edge >= 0 &&
            box.top < window.innerHeight &&
            box.left - edge >= 0 &&
            box.right + edge <= window.innerWidth &&
            probe !== null &&
            element.contains(probe),
        }
      })
      assert.ok(
        ring.inContent && ring.visible,
        `the first control in the content shows its focus ring in ${colorScheme}`,
      )
      assert.ok(
        ring.inView,
        `the focused control and its ring's start edge show, under no header, in ${colorScheme}: ${ring.geometry}`,
      )
      let ratio = contrastRatio(toRgba(ring.ring), toRgba(ring.surface))
      assert.ok(ratio >= 3, `the ring is ${ratio.toFixed(2)}:1 against its surface in ${colorScheme}`)
    }
  })
})
