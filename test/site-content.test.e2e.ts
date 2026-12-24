// The site's examples, component pages and their accessibility, on the
// static build as GitHub Pages serves it. test/site.test.e2e.ts drives the
// pages, keys, theme and navigation, test/site-home.test.e2e.ts the home page,
// and test/site.ts holds what they share.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { componentPages } from '../apps/docs/app/content/components.tsx'
import { pages } from '../apps/docs/app/pages.ts'
import { href } from '../apps/docs/app/site.ts'
import { mcpTools } from '../apps/docs/app/tools.ts'
import { readExample } from '../apps/docs/app/source.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import {
  assertExamplesStayStill,
  button,
  clickWithMouse,
  example,
  exampleStatus,
  focusLeftDialogs,
  heading,
  hydrated,
  open,
  searchReady,
  useSiteBuild,
  viewCode,
  viewCodeToggle,
  visit,
  waitForText,
  codeCopyStatus,
} from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

/** Waits until the address names a heading and it rests in view below the sticky header. */
async function assertAtHeading(page: Page, id: string) {
  await page.waitForURL((url) => url.hash === `#${id}`)
  await page.waitForFunction((id) => {
    let { top, bottom } = document.getElementById(id)!.getBoundingClientRect()
    let header = document.querySelector('[data-docs-header]')!.getBoundingClientRect()
    return top >= header.bottom && bottom <= innerHeight
  }, id)
}

describe('the examples', () => {
  it('keep their forms and links on the page and never touch each other', async (t) => {
    let { page } = await open(t, button)
    let path = new URL(page.url()).href

    await example(page, 'ButtonLoading').getByRole('button', { name: 'Save template' }).click()
    await waitForText(example(page, 'ButtonLoading').getByRole('status').first(), 'Template saved.')

    let form = example(page, 'ButtonForm')
    let email = form.getByLabel('Billing email')
    await email.fill('ops@acme.example')
    await form.getByRole('button', { name: 'Send reminder' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'email=ops@acme.example, intent=send')
    assert.equal(page.url(), path)

    await form.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await email.inputValue(), 'billing@acme.example')
    assert.match((await example(page, 'ButtonLoading').textContent()) ?? '', /Template saved\./)

    await example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }).click()
    await waitForText(exampleStatus(page, 'ButtonAsLink'), 'It goes to #invoices.')
    assert.equal(page.url(), path)
  })

  it('follow a link to a heading of their page by pointer and Enter, and keep every other link where it is', async (t) => {
    let { page, departures } = await open(t, href('docs/components/marker/'))
    let status = exampleStatus(page, 'MarkerLinksAndButtons')
    let link = example(page, 'MarkerLinksAndButtons').getByRole('link', { name: 'View the pull request' })

    await clickWithMouse(page, link)
    await assertAtHeading(page, 'example-links-and-buttons')
    assert.equal(await status.textContent(), '')

    // Enter follows it too.
    await visit(page, href('docs/components/marker/'))
    await link.focus()
    await page.keyboard.press('Enter')
    await assertAtHeading(page, 'example-links-and-buttons')

    await visit(page, href('docs/components/trace/'))
    await clickWithMouse(page, example(page, 'TraceLink').locator('a[href="#example-link"]'))
    await assertAtHeading(page, 'example-link')

    await visit(page, button)
    await clickWithMouse(page, example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }))
    await waitForText(exampleStatus(page, 'ButtonAsLink'), 'It goes to #invoices.')
    assert.equal(new URL(page.url()).hash, '')
    assert.deepEqual(departures, [])
  })

  it('follow a link to a heading of their page by touch', async (t) => {
    let { page } = await open(t, href('docs/components/marker/'), { width: 390, height: 844, touch: true })

    await example(page, 'MarkerLinksAndButtons').getByRole('link', { name: 'View the pull request' }).tap()
    await assertAtHeading(page, 'example-links-and-buttons')
  })

  it('show their source as text, exactly as the copy button copies it', async (t) => {
    let { page } = await open(t, button)
    let code = readExample('registry/examples/button-example.tsx', 'ButtonForm')

    await viewCode(page, 'ButtonForm')
    let source = example(page, 'ButtonForm').locator('[data-docs-source] pre')
    // Each numbered line ends with a line break, the last one too.
    assert.equal(await source.evaluate((pre) => pre.textContent), `${code}\n`)
    assert.equal(await page.locator('form').count(), 1, 'the <form> in the source stays text')

    await example(page, 'ButtonForm').getByRole('button', { name: 'Copy the ButtonForm source' }).click()
    await waitForText(codeCopyStatus(page), 'Copied the ButtonForm source')
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      code,
    ])
  })

  it('say when the browser refuses a copy', async (t) => {
    let { page } = await open(t, button, { clipboard: 'reject' })

    await page.getByRole('button', { name: 'Copy the shadcn install command', exact: true }).click()
    await waitForText(page.getByRole('status'), "Couldn't copy the shadcn install command")
  })
})

describe('without JavaScript', () => {
  for (let width of [1280, 390]) {
    it(`shows the navigation at ${width}px and opens pages through it`, async (t) => {
      let { page } = await open(t, button, { width, javaScript: false })

      assert.equal(await page.getByRole('button', { name: /Search the docs/ }).isVisible(), false)
      assert.equal(await page.locator('[data-docs-theme-toggle]').isVisible(), false)
      assert.equal(await page.getByText('npx shadcn@latest add @remixcn/button').first().isVisible(), true)

      if (width === 390) {
        await page.getByRole('button', { name: 'Menu' }).click()
        await page
          .locator('#docs-menu')
          .getByRole('region', { name: 'Sections' })
          .getByRole('link', { name: 'CLI' })
          .click()
      } else {
        await page
          .locator('#docs-navigation')
          .getByRole('list', { name: 'Sections' })
          .getByRole('link', { name: 'CLI' })
          .click()
      }
      await waitForText(heading(page), 'CLI')
      assert.equal(new URL(page.url()).pathname, href('docs/cli/'))
    })
  }

  it('keeps the examples still and says they run with JavaScript, while their source shows', async (t) => {
    let { page, departures } = await open(t, button, { javaScript: false })

    let form = example(page, 'ButtonForm')
    assert.ok(await form.getByText('This example runs with JavaScript.').isVisible())
    assert.equal(await form.locator('[data-docs-source] pre').isVisible(), false)
    await viewCodeToggle(page, 'ButtonForm').click()
    assert.ok(await form.locator('[data-docs-source] pre').isVisible())
    await assertExamplesStayStill(page, departures)
  })

  it('opens the right-to-left guide from the navigation, and its links to the Direction reference and example', async (t) => {
    let { page } = await open(t, button, { javaScript: false })
    let rtl = href('docs/rtl/')

    await page.locator('#docs-navigation').getByRole('link', { name: 'RTL', exact: true }).click()
    await waitForText(heading(page), 'Right to left')
    assert.equal(new URL(page.url()).pathname, rtl)
    assert.ok(await page.getByText('npx shadcn@latest add @remixcn/direction').first().isVisible())

    await page.getByRole('main').getByRole('link', { name: 'Direction', exact: true }).click()
    await waitForText(heading(page), 'Direction')
    assert.equal(new URL(page.url()).pathname, href('docs/components/direction/'))

    await page.goto(rtl)
    await page.getByRole('main').getByRole('link', { name: 'Switch example' }).first().click()
    await waitForText(heading(page), 'Direction')
    assert.equal(new URL(page.url()).hash, '#example-switch')
    let switchExample = page.locator('#example-switch').locator('..')
    assert.ok(await switchExample.getByText('This example runs with JavaScript.').isVisible())
    assert.equal(await switchExample.locator('[data-docs-source] pre').isVisible(), false)
    await viewCodeToggle(page, 'DirectionSwitch').click()
    assert.ok(await switchExample.locator('[data-docs-source] pre').isVisible())
  })
})

describe('with the example guard blocked', () => {
  it('keeps the examples still and says so once the guard is late', async (t) => {
    let { page, departures } = await open(t, button, { block: '**/example-guard.tsx.js' })

    await example(page, 'ButtonForm').getByText('This example runs with JavaScript.').waitFor({ timeout: 10_000 })
    await assertExamplesStayStill(page, departures)
  })
})

describe('the preview entries', () => {
  it('keep a plain example and one that hydrates on its own inert until their preview listens, then run them', async (t) => {
    let hold = createHold(t)
    let { page, problems, departures } = await open(t, button, { hold, holdPattern: '**/example-guard.tsx*' })
    let componentErrors: string[] = []
    page.on('console', (message) => {
      if (message.type() === 'error') componentErrors.push(message.text())
    })
    await page.waitForLoadState('domcontentloaded')

    // ButtonForm is a client entry of its own, ButtonAsLink a plain component with registry mixins.
    for (let name of ['ButtonForm', 'ButtonAsLink']) {
      assert.equal(await example(page, name).locator('[data-docs-preview]').getAttribute('data-pending'), '', name)
      assert.notEqual(await example(page, name).locator('[data-docs-canvas]').getAttribute('inert'), null, name)
    }

    hold.release()
    await hydrated(page)
    for (let name of ['ButtonForm', 'ButtonAsLink']) {
      await example(page, name).locator('[data-docs-preview]:not([data-pending])').waitFor()
      assert.equal(await example(page, name).locator('[data-docs-canvas]').getAttribute('inert'), null, name)
    }
    await example(page, 'ButtonForm').getByRole('button', { name: 'Schedule' }).click()
    await waitForText(exampleStatus(page, 'ButtonForm'), 'intent=schedule')
    await example(page, 'ButtonAsLink').getByRole('link', { name: 'View invoices' }).click()
    await waitForText(exampleStatus(page, 'ButtonAsLink'), 'It goes to #invoices.')
    assert.deepEqual(departures, [])
    assert.deepEqual(problems, [])
    assert.deepEqual(componentErrors, [])
  })
})

describe('the component pages', () => {
  it('run an example in its non-default state: the controlled switch says when it turns off', async (t) => {
    let { page } = await open(t, href('docs/components/switch/'))
    let controlled = example(page, 'SwitchControlled')

    await waitForText(controlled.getByRole('status'), 'Automatic payment is on.')
    await controlled.getByRole('switch', { name: 'Pay invoices automatically' }).click()
    await waitForText(controlled.getByRole('status'), 'Automatic payment is off.')
  })

  it('run the data and widget examples in their non-default states: a filtered table and a shown toast', async (t) => {
    let { page, departures } = await open(t, href('docs/components/data-table/'))
    let demo = example(page, 'DataTableDemo')
    await demo.locator('tr[data-row-id]').nth(1).waitFor()
    await demo.getByRole('searchbox', { name: 'Filter emails' }).fill('monserrat')
    await page.waitForFunction(
      () => document.querySelectorAll('[data-docs-example="DataTableDemo"] tr[data-row-id]').length === 1,
    )

    await page.goto(href('docs/components/toast/'))
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await example(page, 'ToastBasic').getByRole('button', { name: 'Show Toast' }).click()
    await waitForText(page.locator('[data-slot="toast"]'), 'Event created')
    assert.deepEqual(departures, [])
  })

  it('contain the full-window Sidebar examples in their previews, below the page heading', async (t) => {
    let { page, problems } = await open(t, href('docs/components/sidebar/'))
    let docs = example(page, 'SidebarDocs')
    let canvas = await docs.locator('[data-docs-canvas]').boundingBox()
    let sidebar = await docs.locator('[data-slot="sidebar-container"]').first().boundingBox()
    assert.ok(canvas && sidebar)
    assert.ok(
      sidebar.y >= canvas.y - 1 && sidebar.y + sidebar.height <= canvas.y + canvas.height + 1,
      'it stays inside',
    )
    assert.ok(sidebar.x >= canvas.x - 1 && sidebar.x + sidebar.width <= canvas.x + canvas.width + 1, 'it stays inside')

    let title = await heading(page).boundingBox()
    let onTop = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x!, y!)?.closest('h1')?.textContent,
      [title!.x + 4, title!.y + title!.height / 2],
    )
    assert.equal(onTop, 'Sidebar')
    assert.deepEqual(problems, [])
  })

  it("open a Sidebar example's narrow sheet as a modal across the window, outside its preview", async (t) => {
    let { page, problems } = await open(t, href('docs/components/sidebar/'), { width: 390, height: 700 })
    let docs = example(page, 'SidebarDocs')
    let trigger = docs.locator('[data-sidebar="trigger"]')
    await trigger.click()
    let sheet = docs.locator('[data-slot="sidebar"][data-mobile="true"]')
    await sheet.waitFor()
    assert.equal(await sheet.evaluate((element) => element.matches(':modal')), true, 'the sheet is modal')
    let box = (await sheet.boundingBox())!
    let canvas = (await docs.locator('[data-docs-canvas]').boundingBox())!
    assert.equal(Math.round(box.x), 0, 'it starts at the window’s edge')
    assert.equal(Math.round(box.y), 0, 'it starts at the window’s top')
    assert.equal(Math.round(box.height), 700, 'it spans the window’s height')
    assert.ok(box.height > canvas.height, 'it reaches past the preview')

    await page.keyboard.press('Escape')
    await sheet.waitFor({ state: 'hidden' })
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
    assert.deepEqual(problems, [])
  })

  it('find a recipe by one of its helpers, and an MCP tool by its name', async (t) => {
    let { page } = await open(t, href('docs/'))

    for (let [query, title, path] of [
      ['sortDataTableRows', 'Data Table', 'docs/components/data-table/'],
      ['get_add_command_for_items', 'MCP server', 'docs/mcp/'],
    ] as const) {
      await focusLeftDialogs(page)
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type(query)
      await waitForText(search.getByRole('option', { selected: true }), title)
      await page.keyboard.press('Enter')
      await waitForText(heading(page), title)
      assert.equal(new URL(page.url()).pathname, href(path))
    }
  })

  it("read the tool guides without JavaScript: shadcn's commands, their options and errors, and every MCP tool", async (t) => {
    let { page } = await open(t, href('docs/cli/'), { javaScript: false })
    for (let name of ['add', 'search', 'view'])
      assert.ok(await page.getByRole('heading', { level: 3, name, exact: true }).isVisible(), name)
    for (let table of ['add options', 'search options', 'Common errors'])
      assert.ok((await page.getByRole('region', { name: table }).getByRole('row').count()) > 1, table)
    assert.equal(await page.getByText(/npx remixcn|Needs the npm release/).count(), 0)

    await page.goto(href('docs/mcp/'))
    let tools = page.getByRole('region', { name: 'MCP tools' })
    for (let { name } of mcpTools) assert.ok(await tools.getByRole('cell', { name, exact: true }).isVisible(), name)
  })

  it('find a component by the name of one of its parts', async (t) => {
    let { page } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('onCommandValueChange')
    await waitForText(search.getByRole('option', { selected: true }), 'Command')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Command')
    assert.equal(new URL(page.url()).pathname, href('docs/components/command/'))
  })

  it('link a part another component passes on to the page that documents it', async (t) => {
    let { page } = await open(t, href('docs/components/menubar/'))

    await page
      .getByRole('region', { name: 'Menubar parts from Dropdown Menu' })
      .getByRole('link', { name: 'menu', exact: true })
      .click()
    await waitForText(heading(page), 'Dropdown Menu')
    assert.equal(new URL(page.url()).hash, '#api-menu')
    assert.ok(await page.locator('#api-menu').isVisible())
  })

  it('link the manual installation, which shows the configuration the CLI writes', async (t) => {
    let { page } = await open(t, href('docs/components/select/'))

    await page
      .getByRole('region', { name: 'Usage', exact: true })
      .getByRole('link', { name: 'Manual', exact: true })
      .click()
    await waitForText(heading(page), 'Installation')
    assert.equal(new URL(page.url()).hash, '#manual')
    assert.ok(await page.getByRole('heading', { level: 2, name: 'Copy the files by hand' }).isVisible())
    let configuration = page.locator('#shadcn').locator('..')
    await waitForText(configuration, 'https://remixcn.com/r/{name}.json')
    await waitForText(configuration, '"#remixcn/ui/*": "./app/ui/public/components/ui/*"')
  })

  it('read without JavaScript: install, usage, API, keys and credits show, and the examples stay still', async (t) => {
    let { page, departures } = await open(t, href('docs/components/select/'), { javaScript: false })

    for (let name of ['Installation', 'Usage', 'API reference', 'Keyboard and focus', 'Forms', 'Source and credits'])
      assert.ok(await page.getByRole('heading', { level: 2, name }).isVisible(), name)
    assert.ok(await page.getByRole('heading', { level: 3, name: 'SelectChangeEvent' }).isVisible())
    assert.ok(await page.getByText('npx shadcn@latest add @remixcn/select @remixcn/field').first().isVisible())

    let examples = pages.find((candidate) => candidate.reference?.name === 'select')!.reference!.examples
    assert.equal(await page.getByText('This example runs with JavaScript.').count(), examples.length)
    let form = example(page, 'SelectForm')
    await clickWithMouse(page, form.getByRole('button', { name: 'Save', exact: true }))
    assert.deepEqual(departures, [])
  })
})

describe('the components index', () => {
  const index = href('docs/components/')
  const names = componentPages.map((component) => component.title)

  function list(page: Page) {
    return page.getByRole('region', { name: 'Components', exact: true }).getByRole('list')
  }

  /** Each name in the list with its link and its box, in the order the page holds them. */
  function items(page: Page) {
    return list(page).evaluate((ul) =>
      [...ul.children].map((li) => {
        let box = li.getBoundingClientRect()
        let links = [...li.querySelectorAll('a')]
        return {
          text: li.textContent,
          links: links.map((a) => a.getAttribute('href')),
          top: Math.round(box.top),
          left: Math.round(box.left),
        }
      }),
    )
  }

  for (let [width, columns] of [
    [1280, 3],
    [390, 2],
  ] as const) {
    it(`lists every component by its name alone, ${columns} to a row at ${width}px, in reading order`, async (t) => {
      let { page } = await open(t, index, { width })
      let listed = await items(page)

      assert.deepEqual(
        listed.map(({ text, links }) => [text, links]),
        componentPages.map((component) => [component.title, [href(component.path)]]),
      )
      assert.equal(new Set(listed.slice(0, columns + 1).map(({ left }) => left)).size, columns)
      assert.equal(listed[columns]!.left, listed[0]!.left, 'the next row starts in the first column')
      let byPosition = listed.toSorted((a, b) => a.top - b.top || a.left - b.left).map(({ text }) => text)
      assert.deepEqual(byPosition, names, 'the rows read left to right, top to bottom, in the page order')
    })
  }

  it('says it is a list, as WebKit needs to expose a list without markers, and draws no markers', async (t) => {
    let { page } = await open(t, index, { width: 1280 })

    assert.deepEqual(await list(page).evaluate((ul) => [ul.getAttribute('role'), getComputedStyle(ul).listStyleType]), [
      'list',
      'none',
    ])
  })

  it(`moves the keyboard through the names in reading order, to a visible focus ring on the last, ${names.at(-1)}`, async (t) => {
    let { page } = await open(t, index, { width: 390, colorScheme: 'dark' })
    let links = list(page).getByRole('link')

    await links.first().focus()
    await page.keyboard.press('Shift+Tab')
    let focused: string[] = []
    for (let step = 0; step < names.length; step++) {
      await page.keyboard.press('Tab')
      focused.push(await page.evaluate(() => document.activeElement?.textContent ?? ''))
    }
    assert.deepEqual(focused, names)
    assert.deepEqual(
      await links.last().evaluate((link) => {
        let style = getComputedStyle(link)
        return [link.matches(':focus-visible'), style.outlineStyle, style.outlineWidth]
      }),
      [true, 'solid', '2px'],
    )
  })

  it('opens a component from the list without JavaScript, under the base path', async (t) => {
    let { page } = await open(t, index, { width: 390, javaScript: false })

    assert.equal((await items(page)).length, componentPages.length)
    await list(page).getByRole('link', { name: 'Navigation Menu', exact: true }).click()
    await waitForText(heading(page), 'Navigation Menu')
    assert.equal(new URL(page.url()).pathname, href('docs/components/navigation-menu/'))
  })
})

describe('accessibility', () => {
  for (let [label, options] of [
    ['wide and light', { width: 1280, colorScheme: 'light' }],
    ['wide and dark', { width: 1280, colorScheme: 'dark' }],
    ['narrow and dark', { width: 390, colorScheme: 'dark' }],
  ] as const) {
    it(`finds no WCAG 2.2 A or AA violations on the Button page, ${label}`, async (t) => {
      let { page } = await open(t, button, options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }

  for (let [path, options] of [
    ['docs/components/select/', { width: 1280, colorScheme: 'light' }],
    ['docs/components/combobox/', { width: 1280, colorScheme: 'dark' }],
    ['docs/components/menubar/', { width: 1280, colorScheme: 'light' }],
    ['docs/components/input-otp/', { width: 390, colorScheme: 'dark' }],
    ['docs/components/typography/', { width: 390, colorScheme: 'light' }],
    ['docs/installation/', { width: 1280, colorScheme: 'dark' }],
    ['docs/remix-components/', { width: 390, colorScheme: 'light' }],
    ['docs/forms/', { width: 390, colorScheme: 'dark' }],
    ['docs/components/', { width: 1280, colorScheme: 'dark' }],
    ['docs/components/', { width: 390, colorScheme: 'light' }],
    ['docs/components/data-table/', { width: 1280, colorScheme: 'light' }],
    ['docs/components/sidebar/', { width: 1280, colorScheme: 'dark' }],
    ['docs/components/calendar/', { width: 390, colorScheme: 'dark' }],
    ['docs/components/chart/', { width: 390, colorScheme: 'light' }],
    ['docs/components/toast/', { width: 1280, colorScheme: 'light' }],
    ['docs/cli/', { width: 1280, colorScheme: 'light' }],
    ['docs/mcp/', { width: 390, colorScheme: 'dark' }],
    ['docs/registry/', { width: 1280, colorScheme: 'dark' }],
    ['docs/registry/examples/', { width: 390, colorScheme: 'light' }],
    ['docs/registry/faq/', { width: 1280, colorScheme: 'light' }],
  ] as const) {
    it(`finds none on ${path} at ${options.width}px, ${options.colorScheme}`, async (t) => {
      let { page } = await open(t, href(path), options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }

  it('finds none with the narrow menu and the search open', async (t) => {
    let { page } = await open(t, button, { width: 390 })

    await page.getByRole('button', { name: 'Menu' }).click()
    await page.getByRole('dialog', { name: 'Menu' }).waitFor()
    assert.deepEqual(await findAccessibilityViolations(page), [])
    await page.keyboard.press('Escape')
    await page.setViewportSize({ width: 768, height: 800 })

    await page.getByRole('button', { name: /Search the docs/ }).click()
    await page.getByRole('dialog', { name: 'Search the docs' }).waitFor()
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })
})
