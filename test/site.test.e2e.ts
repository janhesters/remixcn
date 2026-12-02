// The site's pages, keys, theme, header, sidebar and narrow layout, on the
// static build as GitHub Pages serves it. test/site-content.test.e2e.ts drives
// the examples, the component pages and the home page; test/site.ts holds
// what both share.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { pages } from '../apps/docs/app/pages.ts'
import { href } from '../apps/docs/app/site.ts'
import {
  button,
  example,
  exampleStatus,
  heading,
  isFocused,
  open,
  searchReady,
  themeButton,
  useSiteBuild,
  waitForText,
} from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

describe('the static site', () => {
  for (let page of pages) {
    let url = href(page.path)

    it(`loads ${url} directly, with every module it asks for`, async (t) => {
      let opened = await open(t, url)

      assert.equal(await heading(opened.page).textContent(), page.title)
      assert.deepEqual(opened.problems, [])
      if (page.path !== '') {
        let current = opened.page.locator('#docs-navigation [aria-current="page"]')
        assert.equal(await current.getAttribute('href'), url)
      }
    })
  }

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

    let copy = example(page, 'ButtonForm').getByRole('button', { name: 'Copy the ButtonForm source' })
    await copy.click()
    await waitForText(example(page, 'ButtonForm').getByRole('status'), 'Copied the ButtonForm source')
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

    await example(page, 'ButtonForm').getByLabel('Billing email').focus()
    await page.keyboard.press('Control+k')
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)

    await example(page, 'ButtonForm').getByRole('button').first().focus()
    await page.keyboard.press('Control+k')
    await page.keyboard.press('Control+b')
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)
    assert.ok(await page.locator('#docs-navigation').isVisible())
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

describe('the theme', () => {
  it('follows the device on a first visit, flips with the header button, and keeps the pick across pages and visits', async (t) => {
    let { page } = await open(t, button, { colorScheme: 'dark' })

    assert.equal(await scheme(page), 'dark')
    assert.equal(await page.getAttribute('html', 'data-theme'), null)

    await themeButton(page, 'light').click()
    assert.equal(await scheme(page), 'light')
    await themeButton(page, 'dark').waitFor()

    await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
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
        let current = page.locator('#docs-navigation [aria-current="page"]')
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

describe('the previous and next links', () => {
  let registry = href('docs/registry/')
  let accordion = href('docs/components/accordion/')
  let titleLinks = (page: Page) => page.locator('[data-docs-title-actions]').getByRole('link')
  let footer = (page: Page) => page.getByRole('navigation', { name: 'Previous and next pages' })

  async function names(links: ReturnType<Page['locator']>) {
    return Promise.all(
      (await links.all()).map((link) => link.getAttribute('href').then(async (url) => [await link.textContent(), url])),
    )
  }

  it('cross from the last section to the first component at 390px with the arrows beside the title, and leave the named links to wider screens', async (t) => {
    let { page, problems } = await open(t, registry, { width: 390 })

    assert.equal(await footer(page).isVisible(), false)
    let next = page.getByRole('link', { name: 'Next: Accordion', exact: true })
    assert.deepEqual(await names(titleLinks(page)), [
      ['Previous: MCP server', href('docs/mcp/')],
      ['Next: Accordion', accordion],
    ])
    let title = (await heading(page).boundingBox())!
    for (let link of await titleLinks(page).all()) {
      let box = (await link.boundingBox())!
      assert.ok(box.width >= 24 && box.height >= 24, `a ${box.width} by ${box.height} target`)
      assert.ok(box.x >= title.x + title.width && box.x + box.width <= 390, `beside the title at ${box.x}`)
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

  for (let width of [390, 1280]) {
    it(`work without JavaScript at ${width}px under the site's base path`, async (t) => {
      let { page } = await open(t, registry, { width, javaScript: false })

      await page.getByRole('link', { name: 'Next: Accordion', exact: true }).first().click()
      await page.waitForURL(`**${accordion}`, { timeout: 5_000 })
      assert.equal(await heading(page).textContent(), 'Accordion')

      let back =
        width === 390 ? titleLinks(page).first() : footer(page).getByRole('link', { name: 'Previous: Registry' })
      await back.click()
      await page.waitForURL(`**${registry}`, { timeout: 5_000 })
      assert.equal(await heading(page).textContent(), 'Registry')
    })
  }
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
    await menu.getByRole('link', { name: 'Registry' }).click()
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

  for (let path of ['docs/', 'docs/installation/', 'docs/components/dialog/']) {
    it(`starts ${href(path)} with its title and text at 390px, without an outline, breadcrumbs or search above`, async (t) => {
      let { page } = await open(t, href(path), { width: 390 })

      for (let hidden of ['[data-docs-toc]', '[data-slot="breadcrumb"]', '[data-docs-search-trigger]']) {
        assert.equal(await page.locator(hidden).isVisible(), false, `${hidden} hides`)
      }
      let title = await heading(page).boundingBox()
      let firstSection = await page.locator('[data-docs-content] h2').first().boundingBox()
      assert.ok(title!.y < 120, `the title starts at ${title!.y}px`)
      assert.ok(firstSection!.y < 400, `the first section starts at ${firstSection!.y}px`)

      await page.keyboard.press('Control+k')
      await searchReady(page)
    })
  }

  // The reading metrics of shadcn/ui's Base UI docs, measured on its Introduction, Installation and Dialog pages (#184).
  const reading = {
    1280: { column: 640, gutter: undefined, lead: [16, 24], body: [16, 24], h2: [18.75, 26.25] },
    390: { column: 342, gutter: 24, lead: [16.8, 25.2], body: [18.9, 33.075], h2: [23.625, 33.075] },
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
          let content = document.querySelector('[data-docs-content]')!
          let h1 = document.querySelector('main h1')!
          let h2 = content.querySelector(':scope > section > h2')!
          let code = content.querySelector(':scope > section > :is(p, ul, ol) code')
          let link = document.querySelector('[data-docs-toc] a')!
          let box = content.getBoundingClientRect()
          return {
            column: box.width,
            gutter: box.left,
            h1: [...size(h1), getComputedStyle(h1).fontWeight, getComputedStyle(h1).letterSpacing],
            lead: size(document.querySelector('main header > p')),
            body: size(content.querySelector(':scope > section > p')),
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

  it('keeps a long command in its own pane and the focus ring visible in both themes at 320px with text at 200%', async (t) => {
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

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      await page.locator('#main-content').focus()
      for (let press = 0; press < 10; press++) {
        await page.keyboard.press('Tab')
        if (await page.locator('[data-docs-content] :focus').count()) break
      }
      let ring = await page.locator(':focus').evaluate((element) => {
        let style = getComputedStyle(element)
        return {
          inContent: element.closest('[data-docs-content]') !== null,
          visible: element.matches(':focus-visible') && style.outlineStyle !== 'none' && style.outlineWidth === '2px',
          color: style.outlineColor,
          background: getComputedStyle(document.body).backgroundColor,
        }
      })
      assert.ok(
        ring.inContent && ring.visible,
        `the first control in the content shows its focus ring in ${colorScheme}`,
      )
      assert.notEqual(ring.color, ring.background)
    }
  })

  for (let page of pages) {
    let url = href(page.path)

    it(`reflows ${url} to 320px without scrolling sideways, also with text at 200%`, async (t) => {
      let opened = await open(t, url, { width: 320 })

      for (let fontSize of ['', '32px']) {
        await opened.page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let width = await opened.page.evaluate(() => document.documentElement.scrollWidth)
        assert.equal(width, 320, `${url} at ${fontSize || 'the default size'}`)
      }
    })
  }
})
