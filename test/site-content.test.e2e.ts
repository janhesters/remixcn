// The site's examples, component pages, accessibility and home page, on the
// static build as GitHub Pages serves it. test/site.test.e2e.ts drives the
// pages, keys, theme and navigation; test/site.ts holds what both share.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { pages } from '../apps/docs/app/pages.ts'
import { href, repository } from '../apps/docs/app/site.ts'
import { readExample } from '../apps/docs/app/source.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import {
  assertExamplesStayStill,
  button,
  clickWithMouse,
  example,
  exampleStatus,
  heading,
  home,
  isFocused,
  open,
  searchReady,
  themeButton,
  useSiteBuild,
  viewCode,
  viewCodeToggle,
  waitForText,
} from './site.ts'
import type { Page } from './site.ts'
import { suppressValidationMessages } from './validation.ts'

useSiteBuild()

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

  it('show their source as text, exactly as the copy button copies it', async (t) => {
    let { page } = await open(t, button)
    let code = readExample('registry/examples/button-example.tsx', 'ButtonForm')

    await viewCode(page, 'ButtonForm')
    let source = example(page, 'ButtonForm').locator('[data-docs-source] pre')
    // Each numbered line ends with a line break, the last one too.
    assert.equal(await source.evaluate((pre) => pre.textContent), `${code}\n`)
    assert.equal(await page.locator('form').count(), 1, 'the <form> in the source stays text')

    await example(page, 'ButtonForm').getByRole('button', { name: 'Copy the ButtonForm source' }).click()
    await waitForText(example(page, 'ButtonForm').getByRole('status'), 'Copied the ButtonForm source')
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      code,
    ])
  })

  it('say when the browser refuses a copy', async (t) => {
    let { page } = await open(t, button, { clipboard: 'reject' })

    await page.getByRole('button', { name: 'Copy the install command' }).click()
    await waitForText(page.getByRole('status'), "Couldn't copy the install command")
  })
})

describe('without JavaScript', () => {
  for (let width of [1280, 390]) {
    it(`shows the navigation at ${width}px and opens pages through it`, async (t) => {
      let { page } = await open(t, button, { width, javaScript: false })

      assert.equal(await page.getByRole('button', { name: /Search the docs/ }).isVisible(), false)
      assert.equal(await page.locator('[data-docs-theme-toggle]').isVisible(), false)
      assert.equal(await page.getByText('npx remixcn add button').first().isVisible(), true)

      if (width === 390) {
        await page.getByRole('button', { name: 'Menu' }).click()
        await page.locator('#docs-menu').getByRole('link', { name: 'CLI' }).click()
      } else {
        await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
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
    assert.ok(await page.getByText('npx remixcn add direction').first().isVisible())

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
    await example(page, 'ToastBasic').getByRole('button', { name: 'Show toast' }).click()
    await waitForText(page.locator('[data-slot="toast"]'), 'Invoice sent')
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

  it('find a recipe by one of its helpers, and an MCP tool by its name', async (t) => {
    let { page } = await open(t, href('docs/'))

    for (let [query, title, path] of [
      ['sortDataTableRows', 'Data Table', 'docs/components/data-table/'],
      ['get_add_command_for_items', 'MCP server', 'docs/mcp/'],
    ] as const) {
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type(query)
      await waitForText(search.getByRole('option', { selected: true }), title)
      await page.keyboard.press('Enter')
      await waitForText(heading(page), title)
      assert.equal(new URL(page.url()).pathname, href(path))
    }
  })

  it('read the tool guides without JavaScript: every command, exit code and MCP tool', async (t) => {
    let { page } = await open(t, href('docs/cli/'), { javaScript: false })
    for (let name of ['init', 'add', 'list', 'search', 'view', 'build', 'mcp'])
      assert.ok(await page.getByRole('heading', { level: 3, name, exact: true }).isVisible(), name)
    let codes = page.getByRole('region', { name: 'Exit codes' })
    assert.equal(await codes.getByRole('row').count(), 11)

    await page.goto(href('docs/mcp/'))
    for (let name of [
      'get_project_registries',
      'list_items_in_registries',
      'search_items_in_registries',
      'view_items_in_registries',
      'get_item_examples_from_registries',
      'get_add_command_for_items',
      'get_audit_checklist',
    ])
      assert.ok(await page.getByRole('heading', { level: 3, name }).isVisible(), name)
  })

  it('find a component by the name of one of its parts', async (t) => {
    let { page } = await open(t, href('docs/'))

    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('MenubarSubTrigger')
    await waitForText(search.getByRole('option', { selected: true }), 'Menubar')
    await page.keyboard.press('Enter')

    await waitForText(heading(page), 'Menubar')
    assert.equal(new URL(page.url()).pathname, href('docs/components/menubar/'))
  })

  it('link a part another component passes on to the page that documents it', async (t) => {
    let { page } = await open(t, href('docs/components/menubar/'))

    await page
      .getByRole('region', { name: 'Menubar parts from Dropdown Menu' })
      .getByRole('link', { name: 'DropdownMenuSubTrigger' })
      .click()
    await waitForText(heading(page), 'Dropdown Menu')
    assert.equal(new URL(page.url()).hash, '#api-dropdownmenusubtrigger')
    assert.ok(await page.locator('#api-dropdownmenusubtrigger').isVisible())
  })

  it('link the manual installation, which shows the configuration the CLI writes', async (t) => {
    let { page } = await open(t, href('docs/components/select/'))

    await page.getByRole('link', { name: 'manual installation' }).click()
    await waitForText(heading(page), 'Installation')
    assert.equal(new URL(page.url()).hash, '#manual')
    await page
      .getByRole('tablist', { name: 'Setup method' })
      .getByRole('tab', { name: 'Manual', selected: true })
      .waitFor()
    assert.ok(await page.locator('[data-docs-install-panel="manual"]').isVisible())
    let configuration = page.locator('#components-json').locator('..')
    await waitForText(configuration, 'https://remixcn.com/r/{name}.json')
    await waitForText(configuration, '"#remixcn/ui/*": "./app/ui/public/components/ui/*"')
  })

  it('read without JavaScript: install, usage, API, keys and credits show, and the examples stay still', async (t) => {
    let { page, departures } = await open(t, href('docs/components/select/'), { javaScript: false })

    for (let name of ['Installation', 'Usage', 'API reference', 'Keyboard and focus', 'Forms', 'Source and credits'])
      assert.ok(await page.getByRole('heading', { level: 2, name }).isVisible(), name)
    assert.ok(await page.getByRole('heading', { level: 3, name: 'SelectTrigger' }).isVisible())
    assert.ok(await page.getByText('npx remixcn add select field').first().isVisible())

    let examples = pages.find((candidate) => candidate.reference?.name === 'select')!.reference!.examples
    assert.equal(await page.getByText('This example runs with JavaScript.').count(), examples.length)
    let form = example(page, 'SelectForm')
    await clickWithMouse(page, form.getByRole('button', { name: 'Save', exact: true }))
    assert.deepEqual(departures, [])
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
    ['docs/components/', { width: 1280, colorScheme: 'dark' }],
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

function region(page: Page, name: string) {
  return page.getByRole('region', { name, exact: true })
}

/** Sends the invite form with made-up details, and waits for what it says it would send. */
async function sendInvite(page: Page) {
  let invite = region(page, 'Invite a teammate')
  await invite.getByLabel('Name', { exact: true }).fill('Ada Lovelace')
  await invite.getByLabel('Email', { exact: true }).fill('ada@northwind.example')
  await invite.getByRole('button', { name: 'Send invite' }).click()
  await waitForText(invite.getByRole('status'), 'Ada Lovelace would get an invite at ada@northwind.example.')
}

/** The transition durations, in seconds, of every element in the showcase. */
function showcaseTransitions(page: Page) {
  return page.locator('[data-docs-showcase]').evaluate((root) =>
    [root, ...root.querySelectorAll('*')].flatMap((element) =>
      getComputedStyle(element)
        .transitionDuration.split(',')
        .map((duration) => Number.parseFloat(duration)),
    ),
  )
}

/**
 * Types into the invite form, sends it and presses a toggle, all with the
 * real mouse and keyboard, as a reader would. A showcase that took any of it
 * would hold the text, press the toggle, or send the form to the page's URL.
 */
async function assertShowcaseStill(page: Page) {
  let invite = region(page, 'Invite a teammate')
  let italic = region(page, 'Format a note').getByRole('button', { name: 'Italic' })
  let before = page.url()

  for (let [label, value] of [
    ['Name', 'Ada Lovelace'],
    ['Email', 'ada@northwind.example'],
  ]) {
    await clickWithMouse(page, invite.getByLabel(label!, { exact: true }))
    await page.keyboard.type(value!)
    assert.equal(await invite.getByLabel(label!, { exact: true }).inputValue(), '')
  }
  await clickWithMouse(page, invite.getByRole('button', { name: 'Send invite' }))
  await clickWithMouse(page, italic)
  assert.equal(await italic.getAttribute('aria-pressed'), 'false')
  assert.equal(page.url(), before)
}

describe('the home page', () => {
  it('leads with the phrase and opens the components, the docs and GitHub from its links', async (t) => {
    let { page, problems } = await open(t, home)

    assert.equal(await heading(page).textContent(), 'shadcn components for Remix V3')
    let nav = page.getByRole('navigation', { name: 'Main' })
    assert.equal(
      await page.locator('[data-docs-header]').getByRole('link', { name: 'GitHub' }).getAttribute('href'),
      repository,
    )

    await page.locator('main').getByRole('link', { name: 'Browse components' }).click()
    await waitForText(heading(page), 'Components')
    assert.equal(new URL(page.url()).pathname, href('docs/components/'))

    await nav.getByRole('link', { name: 'Docs', exact: true }).click()
    await waitForText(heading(page), 'Introduction')
    await nav.getByRole('link', { name: 'Components', exact: true }).click()
    await waitForText(heading(page), 'Components')
    assert.equal(new URL(page.url()).pathname, href('docs/components/'))

    await page.locator('#docs-navigation').getByRole('link', { name: 'Introduction' }).click()
    await waitForText(heading(page), 'Introduction')
    await nav.getByRole('link', { name: 'Home' }).click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await page.locator('main').getByRole('link', { name: 'Read the docs' }).click()
    await waitForText(heading(page), 'Introduction')
    assert.equal(new URL(page.url()).pathname, href('docs/'))
    assert.deepEqual(problems, [])
  })

  it('starts the content with its links and the copy button, each with a visible focus ring', async (t) => {
    let { page } = await open(t, home)

    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    assert.equal(await page.evaluate(() => document.activeElement?.id), 'main-content')
    for (let name of ['Browse components', 'Read the docs', 'Copy the setup commands']) {
      await page.keyboard.press('Tab')
      let focused = page.locator(':focus')
      assert.equal((await focused.getAttribute('aria-label')) ?? (await focused.textContent())?.trim(), name)
      assert.ok(
        await focused.evaluate((element) => {
          let style = getComputedStyle(element)
          return element.matches(':focus-visible') && style.outlineStyle !== 'none' && style.outlineWidth === '2px'
        }),
        `${name} shows its focus ring`,
      )
    }
  })

  it('copies the setup commands', async (t) => {
    let { page } = await open(t, home)

    await page.getByRole('button', { name: 'Copy the setup commands' }).click()
    await waitForText(page.getByRole('status'), 'Copied the setup commands')
    assert.deepEqual(await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites), [
      'npx remixcn init\nnpx remixcn add button',
    ])
  })

  it('says when the browser refuses to copy the setup commands', async (t) => {
    let { page } = await open(t, home, { clipboard: 'reject' })

    await page.getByRole('button', { name: 'Copy the setup commands' }).click()
    await waitForText(page.getByRole('status'), "Couldn't copy the setup commands")
  })

  it('checks the invite form natively, says what it would send, and stays on the page', async (t) => {
    let { page, departures } = await open(t, home)
    let failed = await suppressValidationMessages(page)
    let invite = region(page, 'Invite a teammate')
    let status = invite.getByRole('status')
    let name = invite.getByLabel('Name', { exact: true })
    let email = invite.getByLabel('Email', { exact: true })

    await invite.getByRole('button', { name: 'Send invite' }).click()
    assert.deepEqual(await failed(), ['name', 'email'])
    await name.fill('Ada Lovelace')
    await email.fill('not an email')
    await invite.getByRole('button', { name: 'Send invite' }).click()
    assert.deepEqual(await failed(), ['name', 'email', 'email'])
    assert.equal(await status.textContent(), '')

    await email.fill('ada@northwind.example')
    await invite.getByLabel('Make them an admin').check()
    await email.press('Enter')
    await waitForText(
      status,
      'Ada Lovelace would get an invite at ada@northwind.example, as an admin. Nothing was sent.',
    )
    assert.equal(page.url(), new URL(home, page.url()).href)

    await invite.getByRole('button', { name: 'Clear' }).click()
    assert.equal(await name.inputValue(), '')
    assert.equal(await invite.getByLabel('Make them an admin').isChecked(), false)
    await waitForText(invite.locator('[data-docs-showcase-status]:empty'), '')
    assert.deepEqual(departures, [])
  })

  it('switches the notification tabs with the keyboard, and each tab keeps its own choices', async (t) => {
    let { page } = await open(t, home)
    let card = region(page, 'Notifications')
    let summary = card.locator('[data-docs-showcase-summary]')
    let email = card.getByRole('tab', { name: 'Email' })
    let mobile = card.getByRole('tab', { name: 'Mobile' })

    await email.scrollIntoViewIfNeeded()
    await email.focus()
    await page.keyboard.press('ArrowRight')
    assert.ok(await isFocused(mobile))
    assert.equal(await mobile.getAttribute('aria-selected'), 'false')
    await page.keyboard.press('Enter')
    let panel = card.getByRole('tabpanel', { name: 'Mobile' })
    await panel.waitFor()
    assert.equal(await mobile.getAttribute('aria-selected'), 'true')

    await page.keyboard.press('Tab')
    assert.ok(await isFocused(panel.getByLabel('Someone mentions me')))
    await page.keyboard.press('Tab')
    await page.keyboard.press('Space')
    assert.ok(await panel.getByLabel('A teammate joins').isChecked())
    await waitForText(summary, 'On: 2 by email, 2 on mobile.')

    await email.click()
    let emailPanel = card.getByRole('tabpanel', { name: 'Email' })
    await emailPanel.waitFor()
    assert.deepEqual(
      await Promise.all(
        ['Someone mentions me', 'A teammate joins', 'The weekly summary is ready'].map((label) =>
          emailPanel.getByLabel(label).isChecked(),
        ),
      ),
      [true, false, true],
    )
  })

  it('formats the note with toggles from the mouse and the keyboard, and leaves browser shortcuts alone', async (t) => {
    let { page } = await open(t, home)
    let card = region(page, 'Format a note')
    let note = card.locator('[data-docs-showcase-note]')
    let bold = card.getByRole('button', { name: 'Bold' })
    let italic = card.getByRole('button', { name: 'Italic' })

    assert.equal(await bold.getAttribute('aria-pressed'), 'true')
    assert.equal(await note.evaluate((element) => getComputedStyle(element).fontWeight), '700')
    await bold.click()
    assert.equal(await bold.getAttribute('aria-pressed'), 'false')
    assert.equal(await note.evaluate((element) => getComputedStyle(element).fontWeight), '400')

    await italic.focus()
    await page.keyboard.press('Space')
    assert.equal(await italic.getAttribute('aria-pressed'), 'true')
    assert.equal(await note.evaluate((element) => getComputedStyle(element).fontStyle), 'italic')

    let sidebar = page.locator('#docs-navigation')
    assert.ok(await sidebar.isVisible())
    // Read after each press has gone everywhere, so a handler that stops it still shows a prevented default.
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
    await bold.focus()
    for (let key of ['Control+b', 'Control+k', 'Control+i', 'Control+u', 'Meta+b', 'Meta+k']) {
      await page.keyboard.press(key)
    }
    assert.deepEqual(
      await page.evaluate(() =>
        (window as unknown as { shortcutPresses: KeyboardEvent[] }).shortcutPresses.map(
          (event) => `${event.metaKey ? 'Meta' : 'Control'}+${event.key}:${event.defaultPrevented}`,
        ),
      ),
      ['Control+b:false', 'Control+k:false', 'Control+i:false', 'Control+u:false', 'Meta+b:false', 'Meta+k:false'],
    )
    assert.ok(await sidebar.isVisible())
    assert.equal(await page.getByRole('dialog', { name: 'Search the docs' }).isVisible(), false)
    assert.equal(await bold.getAttribute('aria-pressed'), 'false')
    assert.equal(await italic.getAttribute('aria-pressed'), 'true')
  })

  it('keeps the showcase running when a page opens in place, the home page itself too', async (t) => {
    let { page, departures } = await open(t, home)
    let brand = page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Home' })

    await brand.click()
    await page.waitForURL((url) => url.pathname === home)
    await sendInvite(page)
    assert.equal(await page.locator('[data-docs-showcase-canvas]').getAttribute('inert'), null)

    await page.locator('#docs-navigation').getByRole('link', { name: 'CLI' }).click()
    await waitForText(heading(page), 'CLI')
    await brand.click()
    await waitForText(heading(page), 'shadcn components for Remix V3')
    await sendInvite(page)
    assert.deepEqual(departures, [])
  })

  for (let reducedMotion of ['reduce', 'no-preference'] as const) {
    it(`animates the showcase only without a request for less motion (${reducedMotion})`, async (t) => {
      let { page } = await open(t, home, { reducedMotion })

      await region(page, 'Notifications').getByRole('tab', { name: 'Mobile' }).click()
      await region(page, 'Format a note').getByRole('button', { name: 'Italic' }).click()
      let longest = Math.max(...(await showcaseTransitions(page)))
      if (reducedMotion === 'reduce') assert.equal(longest, 0)
      else assert.ok(longest > 0, 'the controls animate when motion is welcome')
    })
  }

  it('follows the device, then the theme the reader switches to', async (t) => {
    let { page } = await open(t, home, { colorScheme: 'dark' })
    let card = region(page, 'Invite a teammate')
    let colors = () =>
      card.evaluate((element) => {
        let style = getComputedStyle(element)
        return `${style.backgroundColor} ${style.color}`
      })

    let dark = await colors()
    await themeButton(page, 'light').click()
    let light = await colors()
    assert.notEqual(light, dark)
    await themeButton(page, 'dark').click()
    assert.equal(await colors(), dark)
  })

  it('keeps the Menu, GitHub and the theme in the narrow header, home, the docs and the components in the Menu', async (t) => {
    let { page } = await open(t, home, { width: 390 })
    let header = page.locator('[data-docs-header]')

    assert.ok(await header.getByRole('link', { name: 'GitHub' }).isVisible())
    assert.ok(await themeButton(page, 'dark').isVisible())
    assert.equal(await page.getByRole('navigation', { name: 'Main' }).isVisible(), false)
    assert.ok(await page.locator('main').getByRole('link', { name: 'Browse components' }).isVisible())
    assert.ok(await page.locator('main').getByRole('link', { name: 'Read the docs' }).isVisible())

    await header.getByRole('button', { name: 'Menu' }).click()
    let menu = page.getByRole('dialog', { name: 'Menu' })
    let first = await menu.getByRole('link').evaluateAll((links) => links.slice(0, 3).map((link) => link.textContent))
    assert.deepEqual(first, ['Home', 'Docs', 'Components'])
    await menu.getByRole('link', { name: 'Components' }).first().click()
    await waitForText(heading(page), 'Components')
  })

  for (let width of [1280, 390]) {
    it(`reads and links without JavaScript at ${width}px, and keeps the showcase still with a note`, async (t) => {
      let { page, departures } = await open(t, home, { width, javaScript: false })

      assert.equal(await heading(page).textContent(), 'shadcn components for Remix V3')
      assert.ok(await page.getByText('npx remixcn add button').first().isVisible())
      assert.ok(await page.getByText('The showcase runs with JavaScript.').isVisible())

      await assertShowcaseStill(page)

      await page.locator('main').getByRole('link', { name: 'Browse components' }).click()
      await waitForText(heading(page), 'Components')
      assert.equal(new URL(page.url()).pathname, href('docs/components/'))
      assert.equal(new URL(page.url()).search, '')
      assert.deepEqual(departures, [])
    })
  }

  it('keeps the showcase still and says so once its script is late', async (t) => {
    let { page, departures } = await open(t, home, { block: '**/showcase.tsx.js' })

    await page.getByText('The showcase runs with JavaScript.').waitFor({ timeout: 10_000 })
    await assertShowcaseStill(page)
    assert.deepEqual(departures, [])
  })

  for (let [label, options] of [
    ['wide and light', { width: 1280, colorScheme: 'light' }],
    ['wide and dark', { width: 1280, colorScheme: 'dark' }],
    ['narrow and dark', { width: 390, colorScheme: 'dark' }],
  ] as const) {
    it(`finds no WCAG 2.2 A or AA violations, ${label}`, async (t) => {
      let { page } = await open(t, home, options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }

  it('finds none after the showcase was used', async (t) => {
    let { page } = await open(t, home, { colorScheme: 'dark' })

    await sendInvite(page)
    await region(page, 'Notifications').getByRole('tab', { name: 'Mobile' }).click()
    await region(page, 'Format a note').getByRole('button', { name: 'Italic' }).click()
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })
})
