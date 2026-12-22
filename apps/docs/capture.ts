// Captures the static site in headless Chromium for UI reviews: the home page
// whole on a wide and a narrow screen in both themes and with its gallery's
// four columns, the gallery's alert dialog and quick actions open, the cards'
// results after their actions, a card that holds focus above the fade, the home page without JavaScript and at
// 320px with text at 200%, its Copy prompt for your agent after a copy and a refused one, then the Button page on a wide and a narrow screen in both themes,
// the Accordion lead with an item open in both themes and widths, a theme the
// reader picked, the search open, with article results in both
// themes and on a narrow screen through /, an example after a
// form and a copy, the Dialog page without JavaScript, where its lead shows
// its heading, a lead preview with its source open, Typography's lead and table
// with their source open, the Dialog lead open, an
// example with View Code closed and the outline marking it, Typography's long
// outline in a 1280 by 600 window, at its start and with the keyboard on its
// last link, the components
// index on a wide and a narrow screen in both themes and with a name focused
// from the keyboard, the introduction at 320px with text
// at 200%, and the narrow page and an example without JavaScript, then the
// introduction, installation and Dialog pages on a wide and a narrow screen
// in both themes, Dialog scrolled halfway with the header still on top, and
// the narrow Menu open, also without JavaScript, and the wide page the window
// shows once it widens with that Menu open, then the previous and next
// links at the top and the end of a middle, the first and the last page, on a
// wide and a narrow screen in both themes, the pointer at the empty end of a
// sidebar row in both themes, and the installation page at 320px
// with text at 200% and focus in its content in both themes. Then the data and
// widget pages: Data Table, Calendar, Chart and Sidebar in both themes and
// widths, a filtered table, a shown toast and the contained Sidebar examples,
// and the CLI guide, the Typeset and Skills guides in both themes and widths,
// with the Menu open over Skills and its Learn more links, and the MCP and
// registry guides. Then the AI Elements section: its
// index in both themes and widths, the Chat page and its demo after a reply,
// a selected file in the File Tree, Prompt Input without JavaScript, AI
// Message at 320px with text at 200%, and the search finding a pattern. Then
// the Blocks section: its Featured gallery, the Sidebar block on a
// wide and a narrow screen in both themes, the Login collection with its guide
// and two of its blocks in both themes, the Signup collection with its guide
// and two of its blocks in both themes, the Dashboard block on a wide and a
// narrow screen in both themes, a block at the Mobile width and in its Code
// view in both themes, two blocks' preview pages, and the collection without JavaScript. The charts gallery:
// each category in both themes, three on a narrow screen, and three charts' labels at 320px, the radar's with
// text at 200%. Last, Copy Page beside
// the title in both themes, its menu open on a wide screen and its popover on
// a narrow one, a copy that worked and one the browser refused, and a
// Markdown file as the browser shows it. The Create editor on a wide and a
// narrow screen in both themes, its introduction, a picker previewing a
// choice, a picker opened by touch on a phone, the item search, Open Preset
// refusing a code, the reset's confirmation, the menu with single-key
// shortcuts on and off, the style sample's Read the docs link focused from
// the keyboard in both themes, its card footer under light Lime and Yellow, Canvas 02's File Upload card with files within
// and over its 10MB limit, Canvas 01 in the editor on both
// screens in both themes and alone at its grid's width, a component canvas and a block
// canvas, the editor at 320px with text at 200%, Get Code's tabs on both screens
// in both themes, its note on the preset's icons on both screens, and a copy the
// clipboard answers after another package manager shows, and a link that names only the Stone base gray. The installation guide's setup,
// Dialog's Installation and its Manual panel with a file open show on both
// screens in both themes, and Dialog's without JavaScript. It builds the site
// into dist/site first and reads it back as GitHub Pages would serve it. Run
// `bun run capture:site`, or name the shots, such as
// `bun run capture:site dialog-install`, to capture only those. Last, the
// icon set on a light and a dark page, and the share images of home, Button
// and the Sidebar collection, copied from the build as they are.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { chromium } from 'playwright'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'

import { href } from './app/site.ts'
import { buildSite } from './build.ts'
import { createStaticSite } from './preview.ts'

interface Shot {
  name: string
  path: string
  width: number
  height?: number
  colorScheme: 'light' | 'dark'
  // The root font size, such as 32px for text at 200%.
  fontSize?: string
  javaScript?: boolean
  /** The whole page: the window grows to its height, so the sidebar spans it as it does while scrolling. */
  fullPage?: boolean
  /** A clipboard that refuses every copy. */
  refuseCopy?: boolean
  /** A touch screen, so taps are touch input. */
  touch?: boolean
  /** A sheet of the site's own files instead of a page, as HTML that names them under the base URL. */
  sheet?: (base: string) => string
  prepare?: (page: Page) => Promise<void>
}

const button = href('docs/components/button/')
const select = href('docs/components/select/')
const components = href('docs/components/')
const dialog = href('docs/components/dialog/')
const typography = href('docs/components/typography/')
const accordion = href('docs/components/accordion/')
const dataTable = href('docs/components/data-table/')
const calendar = href('docs/components/calendar/')
const aiElements = href('docs/ai-elements/')
const chat = href('docs/ai-elements/chat/')
const desktop = 1280
const narrow = 390

function scrollTo(selector: string) {
  return async (page: Page) => {
    await page.locator(selector).scrollIntoViewIfNeeded()
    await page.evaluate((target) => document.querySelector(target)?.scrollIntoView(), selector)
  }
}

/** Rests the mouse at the empty end of a component's row in the sidebar, 8px from the end of what scrolls there. */
function hoverRowEnd(name: string) {
  return async (page: Page) => {
    let link = page
      .locator('#docs-navigation')
      .getByRole('list', { name: 'Components' })
      .getByRole('link', { name, exact: true })
    let row = (await link.boundingBox())!
    let sidebar = (await page.locator('[data-docs-sidebar-content]').boundingBox())!
    await page.mouse.move(sidebar.x + sidebar.width - 8, row.y + row.height / 2)
  }
}

/** Tabs from the skip links to the header's home link, so its focus ring shows. */
async function focusBrand(page: Page) {
  let brand = page.locator('[data-docs-brand]')
  for (let step = 0; step < 4 && !(await brand.evaluate((link) => link === document.activeElement)); step++) {
    await page.keyboard.press('Tab')
  }
}

/** Picks Manual among the ways to install, and opens dialog.tsx's source. */
async function openManual(page: Page) {
  await page.getByRole('tablist', { name: 'Installation method' }).getByRole('tab', { name: 'Manual' }).click()
  let file = page.locator('[data-docs-file$="/dialog.tsx"]')
  await file.locator('summary').click()
  await file.locator('[data-docs-source]').waitFor()
}

/** Moves focus from the selected installation tab into its panel with Tab, as a keyboard reader would. */
async function focusInstallPanel(page: Page) {
  await page.getByRole('tablist', { name: 'Installation method' }).getByRole('tab', { selected: true }).focus()
  await page.keyboard.press('Tab')
  await page.locator('[data-docs-install-panel="command"]:focus-visible').waitFor()
}

/**
 * The installation guide's setup and its files to copy by hand, Dialog's
 * Installation with its commands, its Command panel focused from the tabs,
 * its Manual panel, and the dialog.tsx it opened there, on a wide and a
 * narrow screen in both themes, and Dialog's Installation without JavaScript.
 */
function installShots(): Shot[] {
  let sizes = [
    ['desktop', desktop],
    ['narrow', narrow],
  ] as const
  let schemes = ['light', 'dark'] as const
  let views = [
    { name: 'installation-setup', path: href('docs/installation/'), prepare: scrollTo('#shadcn') },
    { name: 'installation-manual', path: href('docs/installation/'), prepare: scrollTo('#manual') },
    { name: 'dialog-install-command', path: dialog, prepare: scrollTo('#installation') },
    {
      name: 'dialog-install-focus',
      path: dialog,
      prepare: async (page: Page) => {
        await scrollTo('#installation')(page)
        await focusInstallPanel(page)
      },
    },
    {
      name: 'dialog-install-manual',
      path: dialog,
      prepare: async (page: Page) => {
        await openManual(page)
        await scrollTo('#installation')(page)
      },
    },
    {
      name: 'dialog-install-file',
      path: dialog,
      prepare: async (page: Page) => {
        await openManual(page)
        await scrollTo('[data-docs-file$="/dialog.tsx"]')(page)
      },
    },
  ]
  return [
    ...views.flatMap((view) =>
      sizes.flatMap(([size, width]) =>
        schemes.map((colorScheme) => ({ ...view, name: `${view.name}-${size}-${colorScheme}`, width, colorScheme })),
      ),
    ),
    {
      name: 'dialog-install-without-javascript-narrow-light',
      path: dialog,
      width: narrow,
      colorScheme: 'light',
      javaScript: false,
      prepare: scrollTo('#installation'),
    },
  ]
}

/** Opens the first item of Accordion's lead example, which stays where it was while its panel opens (#231). */
async function openAccordionItem(page: Page) {
  await page.locator('[data-docs-lead] [data-slot="accordion-trigger"]').first().click()
  await page.locator('[data-docs-lead] [data-slot="accordion-content"]').first().waitFor()
}

/** Opens an example's source with its View Code toggle. */
async function viewCode(page: Page, name: string) {
  let example = page.locator(`[data-docs-example="${name}"]`)
  await example.locator('summary[data-docs-code-toggle]').click()
  await example.locator('[data-docs-source]').waitFor()
}

const blocks = href('blocks/sidebar/')
const loginBlocks = href('blocks/login/')
const signupBlocks = href('blocks/signup/')
const dashboardBlocks = href('blocks/dashboard/')

/** Scrolls to a block and waits until the page in its frame hydrated. */
function showBlock(name: string) {
  return async (page: Page) => {
    let block = page.locator(`[data-docs-block="${name}"]`)
    await block.scrollIntoViewIfNeeded()
    await page.evaluate((target) => document.getElementById(target)?.scrollIntoView(), name)
    await block.locator('iframe').contentFrame().locator('html[data-ready]').waitFor({ state: 'attached' })
  }
}

async function openMenu(page: Page) {
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.getByRole('dialog', { name: 'Menu' }).waitFor()
}

/** Opens the Menu with its button, with or without scripting, then widens the window to a desktop's. */
async function widenWithMenuOpen(page: Page) {
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.locator('#docs-menu').waitFor()
  await page.setViewportSize({ width: desktop, height: 844 })
  await page.locator('#docs-menu').waitFor({ state: 'hidden' })
}

/** Opens Copy Page's menu from the keyboard, or its popover on a narrow screen, where it lists the same links. */
async function openPageOptions(page: Page) {
  let menu = page.locator('[data-docs-copy-page-trigger="menu"]')
  if (await menu.isVisible()) {
    await menu.focus()
    await page.keyboard.press('Enter')
    await page.getByRole('menuitem', { name: 'View as Markdown' }).waitFor()
  } else {
    await page.locator('[data-docs-copy-page-trigger="popover"]').click()
    await page.getByRole('dialog', { name: 'Page options' }).waitFor()
  }
}

/** Presses Copy Page and waits for its status. */
function copyPage(status: string) {
  return async (page: Page) => {
    await page.getByRole('button', { name: 'Copy Page' }).click()
    await page.locator('[data-docs-copy-page-status]').filter({ hasText: status }).waitFor()
  }
}

/** Focuses the home page's Copy prompt for your agent, presses it from the keyboard and waits for its status. */
function copyPrompt(status: string) {
  return async (page: Page) => {
    await page.getByRole('button', { name: 'Copy prompt for your agent' }).focus()
    await page.keyboard.press('Enter')
    await page.locator('[data-docs-copy-prompt-status]').filter({ hasText: status }).waitFor()
  }
}

/** Scrolls halfway down, where the header and the sidebar still show. */
async function scrollHalfway(page: Page) {
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight / 2))
}

/** Scrolls to the end of the page, where the article's named links to the previous and next pages sit. */
async function scrollToEnd(page: Page) {
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
}

/**
 * Moves keyboard focus to the first control in the page's content, past the title's links, as Tab after the skip
 * link does, and fails when ten presses never reach one, so the shot never shows another control's ring.
 */
async function focusContent(page: Page) {
  let focused = page.locator('[data-docs-content] :focus')
  await page.locator('#main-content').focus()
  for (let press = 0; press < 10 && (await focused.count()) === 0; press++) await page.keyboard.press('Tab')
  if ((await focused.count()) === 0) {
    let current = await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 120) ?? 'nothing')
    throw new Error(`Tab never reached a control in the article on ${page.url()}; focus is on ${current}`)
  }
  await focused.scrollIntoViewIfNeeded()
}

/** Opens the search with its button, or with Ctrl+K on a narrow screen, which hides the button, and types into it. */
function searchFor(text: string) {
  return async (page: Page) => {
    let trigger = page.getByRole('button', { name: /Search the docs/ })
    if (await trigger.isVisible()) await trigger.click()
    else await page.keyboard.press('Control+k')
    let dialog = page.getByRole('dialog', { name: 'Search the docs' })
    await dialog.waitFor()
    await page.keyboard.type(text)
    // The article index loads as the search opens; a search for text waits for its results.
    if (text.length > 3) await dialog.locator('[data-docs-search-result]').first().waitFor()
  }
}

const search = searchFor('but')

/**
 * Opens the search as `searchFor` does, but types right away, while the
 * page's animation frames are held, as on a busy page: the dialog moves focus
 * into its field only on its first frame, so the keys come before it.
 */
function searchBeforeFocus(text: string) {
  return async (page: Page) => {
    await page.evaluate(() => {
      let request = window.requestAnimationFrame.bind(window)
      let held: FrameRequestCallback[] = []
      window.requestAnimationFrame = (callback) => (held.push(callback), 0)
      Object.assign(window, {
        releaseFrames() {
          window.requestAnimationFrame = request
          for (let callback of held) request(callback)
        },
      })
    })
    let trigger = page.getByRole('button', { name: /Search the docs/ })
    if (await trigger.isVisible()) await trigger.click()
    else await page.keyboard.press('Control+k')
    await page.keyboard.type(text)
    await page.evaluate(() => (window as unknown as { releaseFrames(): void }).releaseFrames())
    let dialog = page.getByRole('dialog', { name: 'Search the docs' })
    await dialog.getByRole('combobox').and(page.locator(':focus')).waitFor()
    await dialog.getByRole('option', { name: 'Select', exact: true }).waitFor()
  }
}

/** Opens the gallery's alert dialog. */
async function openAlertDialog(page: Page) {
  await page.locator('[data-docs-showcase]').getByRole('button', { name: 'Alert Dialog' }).click()
  await page.getByRole('alertdialog').waitFor()
}

/** Opens the gallery's quick actions with the keyboard. */
async function openQuickActions(page: Page) {
  await page.locator('[data-docs-showcase]').getByRole('button', { name: 'Open quick actions' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('menu').waitFor()
}

/** Tabs to the last payments row, which sits under the fade until it holds focus. */
async function focusUnderFade(page: Page) {
  let payments = page.locator('[data-docs-showcase-cell="payments"]')
  await payments.getByRole('button', { name: /Scheduled transfers/ }).focus()
  await page.keyboard.press('Tab')
  await payments.evaluate((element) => element.scrollIntoView({ block: 'end' }))
}

/** Uses the cards' actions at 1440px: the report open, a goal created, a threshold saved and the account's fields asked for. */
async function useCards(page: Page) {
  let cell = (name: string) => page.locator(`[data-docs-showcase-cell="${name}"]`)
  await cell('contribution-history').getByRole('button', { name: 'View Full Report' }).click()
  await cell('new-milestone').getByLabel('Goal Name').fill('New Car')
  await cell('new-milestone').getByRole('button', { name: 'Create Goal' }).click()
  await cell('payout-threshold').getByRole('button', { name: 'Save Threshold' }).click()
  await cell('account-access').getByRole('button', { name: 'Update Security' }).click()
  await cell('account-access').getByRole('alert').nth(1).waitFor()
  await page.evaluate(() => document.querySelector('[data-docs-showcase]')?.scrollIntoView())
}

async function showShowcase(page: Page) {
  await page.evaluate(() => document.querySelector('[data-docs-showcase]')?.scrollIntoView())
}

const create = href('create/')
const createShared = `${create}?preset=b1PzeM`

/** Closes the editor's introduction, and waits until its frame shows the preset. */
async function startEditor(page: Page) {
  let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
  await welcome.waitFor()
  await welcome.getByRole('button', { name: 'Get Started' }).click()
  await welcome.waitFor({ state: 'hidden' })
  await editorFrameReady(page)
}

async function editorFrameReady(page: Page) {
  let frame = page.locator('iframe[data-create-frame]').contentFrame()
  await frame.locator('html[data-ready]').waitFor({ state: 'attached' })
  await frame.locator('html[data-preset]').waitFor({ state: 'attached' })
  await page.waitForTimeout(300)
}

/** Closes the introduction, and waits until the frame's preset fonts loaded. */
async function startEditorWithFonts(page: Page) {
  await startEditor(page)
  await page
    .locator('iframe[data-create-frame]')
    .contentFrame()
    .locator('html')
    .evaluate(() => document.fonts.ready.then(() => undefined))
}

/** Opens a picker and rests the pointer on a choice, which the preview shows. */
function previewChoice(label: string, choice: string) {
  return async (page: Page) => {
    await startEditor(page)
    await page.getByRole('button', { name: new RegExp(`^${label} (?!Accent)`) }).click()
    await page.getByRole('menu', { name: label }).getByRole('menuitemradio', { name: choice }).hover()
    await page.waitForTimeout(400)
  }
}

const createShots: Shot[] = [
  ...(['light', 'dark'] as const).flatMap((colorScheme): Shot[] => [
    {
      name: `create-desktop-${colorScheme}`,
      path: createShared,
      width: desktop,
      height: 800,
      colorScheme,
      prepare: startEditor,
    },
    {
      name: `create-narrow-${colorScheme}`,
      path: createShared,
      width: narrow,
      colorScheme,
      fullPage: true,
      prepare: startEditor,
    },
  ]),
  { name: 'create-welcome-desktop-light', path: create, width: desktop, height: 800, colorScheme: 'light' },
  { name: 'create-welcome-narrow-dark', path: create, width: narrow, colorScheme: 'dark' },
  {
    name: 'create-picker-preview-desktop-dark',
    path: create,
    width: desktop,
    height: 800,
    colorScheme: 'dark',
    prepare: previewChoice('Theme', 'Violet'),
  },
  {
    name: 'create-picker-preview-desktop-light',
    path: create,
    width: desktop,
    height: 800,
    colorScheme: 'light',
    prepare: previewChoice('Font', 'JetBrains Mono'),
  },
  {
    name: 'create-picker-touch-narrow-light',
    path: createShared,
    width: narrow,
    colorScheme: 'light',
    touch: true,
    async prepare(page) {
      await startEditor(page)
      await page.getByRole('button', { name: /^Theme / }).tap()
      await page.getByRole('menu', { name: 'Theme' }).waitFor()
    },
  },
  {
    name: 'create-item-search-desktop-light',
    path: createShared,
    width: desktop,
    height: 800,
    colorScheme: 'light',
    async prepare(page) {
      await startEditor(page)
      await page.keyboard.press('Control+p')
      await page.getByRole('dialog', { name: 'Open a canvas' }).waitFor()
      await page.keyboard.type('side')
    },
  },
  {
    name: 'create-open-preset-refused-desktop-dark',
    path: createShared,
    width: desktop,
    height: 800,
    colorScheme: 'dark',
    async prepare(page) {
      await startEditor(page)
      await page.keyboard.press('o')
      let dialog = page.getByRole('dialog', { name: 'Open Preset' })
      await dialog.getByLabel('Preset code').fill('b!!')
      await dialog.getByRole('button', { name: 'Open', exact: true }).click()
      await dialog.getByRole('alert').waitFor()
    },
  },
  {
    name: 'create-reset-narrow-dark',
    path: createShared,
    width: narrow,
    colorScheme: 'dark',
    async prepare(page) {
      await startEditor(page)
      await page.locator('body').press('Shift+R')
      await page.getByRole('alertdialog', { name: 'Reset to defaults?' }).waitFor()
    },
  },
  ...(
    [
      ['on', 'light'],
      ['off', 'dark'],
    ] as const
  ).map(([setting, colorScheme]): Shot => ({
    name: `create-menu-shortcuts-${setting}-desktop-${colorScheme}`,
    path: createShared,
    width: desktop,
    height: 800,
    colorScheme,
    async prepare(page) {
      await startEditor(page)
      await page.getByRole('button', { name: 'Editor menu' }).click()
      let item = page.getByRole('menuitemcheckbox', { name: 'Single-key shortcuts' })
      if (setting === 'off') await item.click()
      await page.locator(`[role="menuitemcheckbox"][aria-checked="${setting === 'on'}"]`).waitFor()
      await item.hover()
    },
  })),
  ...(['light', 'dark'] as const).map((colorScheme): Shot => ({
    name: `create-sample-docs-link-desktop-${colorScheme}`,
    path: createShared,
    width: desktop,
    height: 800,
    colorScheme,
    async prepare(page) {
      await startEditorWithFonts(page)
      let frame = page.locator('iframe[data-create-frame]').contentFrame()
      await frame.getByRole('button', { name: 'Cancel' }).focus()
      await page.keyboard.press('Tab')
      await frame.getByRole('link', { name: 'Read the docs' }).evaluate((link) => {
        if (link !== document.activeElement) throw new Error('Tab left Read the docs unfocused')
      })
    },
  })),
  // The card footer's link under Taupe with Lime and with Yellow, the palettes nearest the contrast limit (#1421).
  ...(
    [
      ['lime', 'b3Qxvc0fI'],
      ['yellow', 'b6FBSt3AW'],
    ] as const
  ).map(([theme, preset]): Shot => ({
    name: `create-sample-footer-${theme}-desktop-light`,
    path: `${create}?preset=${preset}`,
    width: desktop,
    height: 800,
    colorScheme: 'light',
    prepare: startEditorWithFonts,
  })),
  {
    name: 'create-canvas-button-desktop-light',
    path: `${createShared}&item=button`,
    width: desktop,
    height: 800,
    colorScheme: 'light',
    prepare: startEditor,
  },
  ...(['light', 'dark'] as const).flatMap((colorScheme): Shot[] => [
    {
      name: `create-canvas-01-desktop-${colorScheme}`,
      path: `${create}?item=preview-02`,
      width: desktop,
      height: 800,
      colorScheme,
      prepare: startEditor,
    },
    {
      name: `create-canvas-01-narrow-${colorScheme}`,
      path: `${create}?item=preview-02`,
      width: narrow,
      height: 800,
      colorScheme,
      prepare: startEditor,
    },
  ]),
  // Preset fonts and icons (#381): each icon library but Lucide, a separate heading face and an inherited one.
  ...(
    [
      // Figtree, Playfair Display headings, Phosphor and Blue; Outfit, Lora headings and Remix Icon;
      // DM Sans, Instrument Serif headings and Tabler Icons; JetBrains Mono with an inherited heading and HugeIcons.
      ['desktop-light', 'preview-02', 'b4rI0N5ur2'],
      ['desktop-dark', 'sample', 'b4BlSFTwDg'],
      ['narrow-light', 'sample', 'b8NWuUwBU0'],
      ['narrow-dark', 'preview-02', 'bJRg'],
    ] as const
  ).map(([screen, item, preset]): Shot => ({
    name: `create-presets-${screen}`,
    path: `${create}?preset=${preset}&item=${item}`,
    width: screen.startsWith('desktop') ? desktop : narrow,
    height: 800,
    colorScheme: screen.endsWith('dark') ? 'dark' : 'light',
    prepare: startEditorWithFonts,
  })),
  // The whole canvas alone, as wide as its grid: the default style in light, Lyra's square bars and narrower grid in dark.
  {
    name: 'create-canvas-01-wide-light',
    path: href('create/preview/preview-02/'),
    width: 3100,
    colorScheme: 'light',
    fullPage: true,
  },
  {
    name: 'create-canvas-01-wide-lyra-dark',
    path: `${href('create/preview/preview-02/')}?preset=buFywLo`,
    width: 3100,
    colorScheme: 'dark',
    fullPage: true,
  },
  {
    name: 'create-canvas-block-desktop-dark',
    path: `${createShared}&item=sidebar-07`,
    width: desktop,
    height: 800,
    colorScheme: 'dark',
    prepare: startEditor,
  },
  ...(['light', 'dark'] as const).flatMap((colorScheme): Shot[] => [
    {
      name: `create-canvas-02-desktop-${colorScheme}`,
      path: `${createShared}&item=preview`,
      width: desktop,
      height: 800,
      colorScheme,
      prepare: startEditorWithFonts,
    },
    {
      name: `create-canvas-02-narrow-${colorScheme}`,
      path: `${createShared}&item=preview`,
      width: narrow,
      height: 844,
      colorScheme,
      prepare: startEditorWithFonts,
    },
    {
      name: `create-canvas-02-cards-${colorScheme}`,
      path: `${href('create/preview/preview/')}?preset=b1PzeM`,
      width: 3000,
      colorScheme,
      fullPage: true,
      async prepare(page) {
        await page.locator('html[data-preset]').waitFor({ state: 'attached' })
        await page.evaluate(() => document.fonts.ready.then(() => undefined))
        await page.waitForTimeout(500)
      },
    },
  ]),
  {
    name: 'create-canvas-02-dialog-desktop-dark',
    path: `${createShared}&item=preview`,
    width: desktop,
    height: 800,
    colorScheme: 'dark',
    async prepare(page) {
      await startEditorWithFonts(page)
      let frame = page.locator('iframe[data-create-frame]').contentFrame()
      await frame.getByRole('button', { name: 'Share Feedback' }).click()
      await frame.getByRole('dialog', { name: 'Share Feedback' }).waitFor()
      await page.waitForTimeout(300)
    },
  },
  ...(['light', 'dark'] as const).map((colorScheme): Shot => ({
    name: `create-canvas-02-file-upload-desktop-${colorScheme}`,
    path: `${href('create/preview/preview/')}?preset=b1PzeM`,
    width: desktop,
    height: 800,
    colorScheme,
    async prepare(page) {
      await page.locator('html[data-preset]').waitFor({ state: 'attached' })
      let upload = page.locator('[data-create-card="file-upload"]')
      await upload.scrollIntoViewIfNeeded()
      let picker = page.waitForEvent('filechooser')
      await upload.getByRole('button', { name: 'Browse Files' }).click()
      // Invented files: one well within 10MB, one at exactly 10,000,000 bytes and one a byte over.
      let file = (name: string, size: number) => ({ name, mimeType: 'image/png', buffer: Buffer.alloc(size) })
      let chooser = await picker
      await chooser.setFiles([
        file('sketch.png', 2_048),
        file('at-limit.png', 10_000_000),
        file('one-over.png', 10_000_001),
      ])
      await upload.getByRole('status').filter({ hasText: 'Skipped' }).waitFor()
      await page.mouse.move(0, 0)
      await page.evaluate(() => document.fonts.ready.then(() => undefined))
      await page.waitForTimeout(300)
    },
  })),
  ...(
    [
      ['desktop', 'light', 'New Project'],
      ['desktop', 'dark', 'Existing Project', 'Theme only'],
      ['desktop', 'light', 'Existing Project', 'Fonts only'],
      ['narrow', 'dark', 'New Project'],
      ['narrow', 'light', 'Theme Tokens'],
    ] as const
  ).map(([screen, colorScheme, tab, mode]): Shot => ({
    name: `create-get-code-${tab.toLowerCase().replace(' ', '-')}${mode === 'Fonts only' ? '-fonts' : ''}-${screen}-${colorScheme}`,
    path: createShared,
    width: screen === 'desktop' ? desktop : narrow,
    height: 800,
    colorScheme,
    async prepare(page) {
      await startEditor(page)
      await page.locator('[data-docs-header]').getByRole('button', { name: 'Get Code' }).click()
      let dialog = page.getByRole('dialog', { name: 'Get Code' })
      await dialog.getByRole('tab', { name: tab }).click()
      if (mode) await dialog.getByRole('radio', { name: new RegExp(`^${mode}`) }).check()
      // Fonts only shows its command, with the steps that download the font files.
      if (mode === 'Fonts only') {
        let command = dialog.locator('[data-get-code-command="existing-project"]')
        await command.scrollIntoViewIfNeeded()
        await command.evaluate((pane) => {
          let walker = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT)
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            let offset = node.textContent!.indexOf('remixcn_tmp')
            if (offset === -1) continue
            let range = document.createRange()
            range.setStart(node, offset)
            pane.scrollTop += range.getBoundingClientRect().top - pane.getBoundingClientRect().top - 12
            return
          }
        })
      }
      if (tab === 'New Project') await dialog.getByRole('button', { name: 'Copy Commands', exact: true }).click()
      await page.waitForTimeout(400)
    },
  })),
  // The note below New Project's commands, which says what a later add does to the preset's icons.
  ...(
    [
      ['desktop', 'light'],
      ['narrow', 'dark'],
    ] as const
  ).map(([screen, colorScheme]): Shot => ({
    name: `create-get-code-icons-note-${screen}-${colorScheme}`,
    path: createShared,
    width: screen === 'desktop' ? desktop : narrow,
    height: 800,
    colorScheme,
    async prepare(page) {
      await startEditor(page)
      await page.locator('[data-docs-header]').getByRole('button', { name: 'Get Code' }).click()
      let panel = page.getByRole('dialog', { name: 'Get Code' }).getByRole('tabpanel', { name: 'New Project' })
      let note = panel.locator('[data-get-code-icons]')
      await note.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      await page.waitForTimeout(400)
    },
  })),
  {
    name: 'create-get-code-late-copy-desktop-light',
    path: createShared,
    width: desktop,
    height: 800,
    colorScheme: 'light',
    async prepare(page) {
      await startEditor(page)
      // The clipboard answers the npm copy only after bun shows, so its result belongs to no command on screen.
      await page.evaluate(() => {
        let answers: (() => void)[] = []
        Object.assign(window, { answerClipboard: () => answers.shift()?.(), pendingWrites: () => answers.length })
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: () => new Promise<void>((resolve) => answers.push(resolve)) },
        })
      })
      await page.locator('[data-docs-header]').getByRole('button', { name: 'Get Code' }).click()
      let dialog = page.getByRole('dialog', { name: 'Get Code' })
      await dialog.getByRole('button', { name: 'Copy Commands', exact: true }).click()
      await page.waitForFunction(() => (window as unknown as { pendingWrites: () => number }).pendingWrites() === 1)
      await dialog.getByRole('tab', { name: 'bun' }).click()
      await dialog.locator('[data-get-code-command="new-project"]', { hasText: 'bunx' }).waitFor()
      await page.evaluate(() => (window as unknown as { answerClipboard: () => void }).answerClipboard())
      await page.waitForTimeout(400)
    },
  },
  {
    name: 'create-stone-link-desktop-light',
    path: `${create}?baseColor=stone`,
    width: desktop,
    height: 800,
    colorScheme: 'light',
    prepare: startEditor,
  },
  {
    name: 'create-320-text-200-light',
    path: createShared,
    width: 320,
    height: 640,
    colorScheme: 'light',
    fontSize: '32px',
    async prepare(page) {
      await startEditor(page)
      await page.locator('[data-create-customizer]').scrollIntoViewIfNeeded()
    },
  },
]

const shots: Shot[] = [
  { name: 'home-desktop-light', path: href(), width: desktop, colorScheme: 'light', fullPage: true },
  { name: 'home-desktop-dark', path: href(), width: desktop, colorScheme: 'dark', fullPage: true },
  { name: 'home-narrow-light', path: href(), width: narrow, colorScheme: 'light', fullPage: true },
  { name: 'home-narrow-dark', path: href(), width: narrow, colorScheme: 'dark', fullPage: true },
  { name: 'home-wider-light', path: href(), width: 1440, colorScheme: 'light', fullPage: true },
  { name: 'home-alert-dialog-light', path: href(), width: desktop, colorScheme: 'light', prepare: openAlertDialog },
  { name: 'home-quick-actions-dark', path: href(), width: desktop, colorScheme: 'dark', prepare: openQuickActions },
  {
    name: 'home-card-results-light',
    path: href(),
    width: 1440,
    colorScheme: 'light',
    fullPage: true,
    prepare: useCards,
  },
  { name: 'home-focus-under-fade-light', path: href(), width: desktop, colorScheme: 'light', prepare: focusUnderFade },
  { name: 'home-gallery-narrow-dark', path: href(), width: narrow, colorScheme: 'dark', prepare: showShowcase },
  {
    name: 'home-without-javascript-narrow-light',
    path: href(),
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
    prepare: showShowcase,
  },
  { name: 'home-320-text-200-light', path: href(), width: 320, height: 640, colorScheme: 'light', fontSize: '32px' },
  {
    name: 'home-copy-prompt-copied-desktop-light',
    path: href(),
    width: desktop,
    colorScheme: 'light',
    prepare: copyPrompt('Copied the prompt for your agent'),
  },
  {
    name: 'home-copy-prompt-copied-narrow-dark',
    path: href(),
    width: narrow,
    colorScheme: 'dark',
    prepare: copyPrompt('Copied the prompt for your agent'),
  },
  {
    name: 'home-copy-prompt-refused-desktop-dark',
    path: href(),
    width: desktop,
    colorScheme: 'dark',
    refuseCopy: true,
    prepare: copyPrompt("Couldn't copy the prompt"),
  },
  { name: 'button-desktop-light', path: button, width: desktop, colorScheme: 'light' },
  { name: 'button-desktop-dark', path: button, width: desktop, colorScheme: 'dark' },
  { name: 'button-narrow-light', path: button, width: narrow, colorScheme: 'light' },
  { name: 'button-narrow-dark', path: button, width: narrow, colorScheme: 'dark' },
  ...(['light', 'dark'] as const).flatMap((colorScheme) =>
    [desktop, narrow].map((width) => ({
      name: `accordion-open-${width === desktop ? 'desktop' : 'narrow'}-${colorScheme}`,
      path: accordion,
      width,
      colorScheme,
      prepare: openAccordionItem,
    })),
  ),
  {
    name: 'theme-dark-picked-on-light-system',
    path: button,
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      await page.getByRole('button', { name: 'Switch to dark theme' }).click()
    },
  },
  ...[
    ['introduction', href('docs/')],
    ['installation', href('docs/installation/')],
    ['dialog', href('docs/components/dialog/')],
  ].flatMap(([name, path]) =>
    (['light', 'dark'] as const).flatMap((colorScheme) => [
      { name: `${name}-desktop-${colorScheme}`, path: path!, width: desktop, colorScheme },
      { name: `${name}-narrow-${colorScheme}`, path: path!, width: narrow, colorScheme },
    ]),
  ),
  // The previous and next links in both themes: the top of a page in the
  // middle of the sequence, where it crosses from the sections to the
  // components, and of the last page, which shows only the way back, on a
  // wide and a narrow screen, and the article's end with its named links on a
  // wide screen, also of the first page, which shows only the way on. The
  // first page's top is the introduction's shots above, at the same widths
  // and themes. A narrow screen shows the named links only from 40rem, so
  // only the middle page's end is captured there, without them.
  ...(['light', 'dark'] as const).flatMap((colorScheme) =>
    (
      [
        ['pager-middle', href('docs/registry/'), true],
        ['pager-first', href('docs/'), false],
        ['pager-last', href('docs/licenses/'), true],
      ] as const
    ).flatMap(([name, path, top]): Shot[] => [
      ...(top
        ? [
            { name: `${name}-title-desktop-${colorScheme}`, path, width: desktop, colorScheme },
            { name: `${name}-title-narrow-${colorScheme}`, path, width: narrow, colorScheme },
          ]
        : []),
      { name: `${name}-end-desktop-${colorScheme}`, path, width: desktop, colorScheme, prepare: scrollToEnd },
    ]),
  ),
  {
    name: 'pager-middle-end-narrow-light',
    path: href('docs/registry/'),
    width: narrow,
    colorScheme: 'light',
    prepare: scrollToEnd,
  },
  { name: 'dialog-scrolled-desktop-light', path: dialog, width: desktop, colorScheme: 'light', prepare: scrollHalfway },
  { name: 'dialog-scrolled-narrow-dark', path: dialog, width: narrow, colorScheme: 'dark', prepare: scrollHalfway },
  { name: 'menu-narrow-light', path: dialog, width: narrow, colorScheme: 'light', prepare: openMenu },
  { name: 'menu-narrow-dark', path: dialog, width: narrow, colorScheme: 'dark', prepare: openMenu },
  // One current page in the Menu where the header's link repeats a Sections link (#192).
  {
    name: 'menu-introduction-narrow-light',
    path: href('docs/'),
    width: narrow,
    colorScheme: 'light',
    prepare: openMenu,
  },
  { name: 'menu-components-narrow-dark', path: components, width: narrow, colorScheme: 'dark', prepare: openMenu },
  {
    name: 'menu-without-javascript-narrow-light',
    path: dialog,
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
    async prepare(page) {
      await page.getByRole('button', { name: 'Menu' }).click()
    },
  },
  { name: 'menu-widened-desktop-light', path: dialog, width: narrow, colorScheme: 'light', prepare: widenWithMenuOpen },
  {
    name: 'menu-widened-without-javascript-desktop-light',
    path: dialog,
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
    prepare: widenWithMenuOpen,
  },
  { name: 'search-desktop-light', path: button, width: desktop, colorScheme: 'light', prepare: search },
  { name: 'search-narrow-dark', path: button, width: narrow, colorScheme: 'dark', prepare: search },
  {
    name: 'search-select-desktop-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    prepare: searchFor('select'),
  },
  { name: 'search-select-narrow-dark', path: button, width: narrow, colorScheme: 'dark', prepare: searchFor('select') },
  {
    name: 'search-before-focus-desktop-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    prepare: searchBeforeFocus('select'),
  },
  {
    name: 'search-before-focus-narrow-dark',
    path: button,
    width: narrow,
    colorScheme: 'dark',
    prepare: searchBeforeFocus('select'),
  },
  {
    name: 'search-article-desktop-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    prepare: searchFor('cascade layers'),
  },
  {
    name: 'search-article-desktop-dark',
    path: button,
    width: desktop,
    colorScheme: 'dark',
    prepare: searchFor('cascade layers'),
  },
  {
    name: 'search-heading-narrow-light',
    path: button,
    width: narrow,
    colorScheme: 'light',
    prepare: searchFor('registry'),
  },
  {
    name: 'search-heading-narrow-dark',
    path: button,
    width: narrow,
    colorScheme: 'dark',
    prepare: searchFor('registry'),
  },
  {
    name: 'example-after-submit-and-copy-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      let form = page.locator('[data-docs-example="ButtonForm"]')
      await form.getByLabel('Billing email').fill('ops@acme.example')
      await form.getByRole('button', { name: 'Send reminder' }).click()
      await form.locator('[data-docs-example-status]').filter({ hasText: 'intent=send' }).waitFor()
      await viewCode(page, 'ButtonForm')
      await form.getByRole('button', { name: 'Copy the ButtonForm source' }).click()
      await form.getByRole('status').filter({ hasText: 'Copied' }).waitFor()
      await page.evaluate(() => document.querySelector('#example-form')?.scrollIntoView())
    },
  },
  {
    name: 'dialog-without-javascript-desktop-light',
    path: dialog,
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
  },
  {
    name: 'button-code-open-desktop-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      await viewCode(page, 'ButtonVariantsAndSizes')
      await page.evaluate(() => document.querySelector('[data-docs-lead] [data-docs-code]')?.scrollIntoView())
    },
  },
  {
    name: 'button-code-open-narrow-dark',
    path: button,
    width: narrow,
    colorScheme: 'dark',
    async prepare(page) {
      await viewCode(page, 'ButtonForm')
      await page.evaluate(() =>
        document.querySelector('[data-docs-example="ButtonForm"] [data-docs-code]')?.scrollIntoView(),
      )
    },
  },
  {
    name: 'typography-code-open-desktop-light',
    path: typography,
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      await viewCode(page, 'TypographyDemo')
      await page.evaluate(() => document.querySelector('[data-docs-lead] [data-docs-code]')?.scrollIntoView())
    },
  },
  {
    name: 'typography-code-open-narrow-dark',
    path: typography,
    width: narrow,
    colorScheme: 'dark',
    async prepare(page) {
      await viewCode(page, 'TypographyTable')
      await page.evaluate(() =>
        document.querySelector('[data-docs-example="TypographyTable"] [data-docs-code]')?.scrollIntoView(),
      )
    },
  },
  {
    name: 'dialog-code-open-desktop-dark',
    path: dialog,
    width: desktop,
    colorScheme: 'dark',
    async prepare(page) {
      await viewCode(page, 'DialogWithForm')
      await page.evaluate(() => document.querySelector('[data-docs-lead] [data-docs-code]')?.scrollIntoView())
    },
  },
  {
    name: 'dialog-code-open-narrow-light',
    path: dialog,
    width: narrow,
    colorScheme: 'light',
    async prepare(page) {
      await viewCode(page, 'DialogWithForm')
      await page.evaluate(() => document.querySelector('[data-docs-lead] [data-docs-code]')?.scrollIntoView())
    },
  },
  {
    name: 'dialog-lead-open-desktop-light',
    path: dialog,
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      await page.locator('[data-docs-lead]').getByRole('button', { name: 'Open Dialog' }).click()
      await page.locator('[data-docs-lead]').getByRole('dialog').waitFor()
    },
  },
  {
    name: 'dialog-examples-outline-desktop-light',
    path: dialog,
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      await page
        .getByRole('navigation', { name: 'On this page' })
        .getByRole('link', { name: 'Controlled', exact: true })
        .click()
      await page.locator('[data-docs-toc] a[aria-current="location"][href="#example-controlled"]').waitFor()
      await page.mouse.move(0, 0)
    },
  },
  {
    name: 'button-outline-short-window-light',
    path: href('docs/components/button/'),
    width: desktop,
    height: 600,
    colorScheme: 'light',
  },
  {
    name: 'button-outline-short-window-end-dark',
    path: href('docs/components/button/'),
    width: desktop,
    height: 600,
    colorScheme: 'dark',
    async prepare(page) {
      let links = page.getByRole('navigation', { name: 'On this page' }).getByRole('link')
      await links.first().focus()
      for (let step = 1; step < (await links.count()); step++) await page.keyboard.press('Tab')
    },
  },
  ...(['light', 'dark'] as const).map((colorScheme): Shot => ({
    name: `sidebar-row-end-hover-${colorScheme}`,
    path: href('docs/components/kbd/'),
    width: desktop,
    height: 720,
    colorScheme,
    prepare: hoverRowEnd('Label'),
  })),
  { name: 'components-desktop-light', path: components, width: desktop, colorScheme: 'light', fullPage: true },
  { name: 'components-desktop-dark', path: components, width: desktop, colorScheme: 'dark' },
  { name: 'components-narrow-light', path: components, width: narrow, colorScheme: 'light', fullPage: true },
  { name: 'components-narrow-dark', path: components, width: narrow, colorScheme: 'dark' },
  {
    name: 'components-focus-narrow-dark',
    path: components,
    width: narrow,
    colorScheme: 'dark',
    async prepare(page) {
      let names = page.getByRole('region', { name: 'Components', exact: true }).getByRole('link')
      await names.first().focus()
      for (let step = 0; step < 4; step++) await page.keyboard.press('Tab')
    },
  },
  ...(
    [
      ['desktop', 'light'],
      ['narrow', 'dark'],
    ] as const
  ).map(([size, colorScheme]) => ({
    name: `introduction-how-it-works-${size}-${colorScheme}`,
    path: href('docs/'),
    width: size === 'desktop' ? desktop : narrow,
    colorScheme,
    prepare: scrollTo('#how-it-works'),
  })),
  {
    name: 'introduction-320-text-200-light',
    path: href('docs/'),
    width: 320,
    height: 640,
    colorScheme: 'light',
    fontSize: '32px',
  },
  { name: 'without-javascript-narrow-light', path: button, width: narrow, colorScheme: 'light', javaScript: false },
  { name: 'select-desktop-light', path: select, width: desktop, colorScheme: 'light' },
  { name: 'select-desktop-dark', path: select, width: desktop, colorScheme: 'dark' },
  { name: 'select-narrow-light', path: select, width: narrow, colorScheme: 'light' },
  { name: 'select-narrow-dark', path: select, width: narrow, colorScheme: 'dark' },
  {
    name: 'select-api-desktop-light',
    path: select,
    width: desktop,
    colorScheme: 'light',
    prepare: scrollTo('#api-reference'),
  },
  {
    name: 'select-api-narrow-dark',
    path: select,
    width: narrow,
    colorScheme: 'dark',
    prepare: scrollTo('#api-reference'),
  },
  {
    name: 'select-keys-desktop-dark',
    path: select,
    width: desktop,
    colorScheme: 'dark',
    prepare: scrollTo('#keyboard-and-focus'),
  },
  {
    name: 'select-install-desktop-light',
    path: select,
    width: desktop,
    colorScheme: 'light',
    prepare: scrollTo('#installation'),
  },
  {
    name: 'combobox-filtered-desktop-dark',
    path: href('docs/components/combobox/'),
    width: desktop,
    colorScheme: 'dark',
    async prepare(page) {
      let basic = page.locator('[data-docs-example="ComboboxBasic"]')
      await basic.scrollIntoViewIfNeeded()
      await basic.getByRole('combobox', { name: 'Framework' }).click()
      await page.keyboard.type('re')
      await page.getByRole('option', { name: 'Remix' }).waitFor()
    },
  },
  {
    name: 'menubar-parts-from-dropdown-menu-light',
    path: href('docs/components/menubar/'),
    width: desktop,
    colorScheme: 'light',
    prepare: scrollTo('#api-from-dropdown-menu'),
  },
  {
    name: 'select-without-javascript-narrow-light',
    path: select,
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
  },
  { name: 'select-320-text-200-light', path: select, width: 320, height: 640, colorScheme: 'light', fontSize: '32px' },
  ...installShots(),
  {
    name: 'installation-configuration-desktop-dark',
    path: href('docs/installation/'),
    width: desktop,
    colorScheme: 'dark',
    prepare: scrollTo('#components-json'),
  },
  {
    name: 'installation-configuration-narrow-light',
    path: href('docs/installation/'),
    width: narrow,
    colorScheme: 'light',
    prepare: scrollTo('#components-json'),
  },
  ...(['light', 'dark'] as const).map((colorScheme) => ({
    name: `installation-320-text-200-focus-${colorScheme}`,
    path: href('docs/installation/'),
    width: 320,
    height: 640,
    colorScheme,
    fontSize: '32px',
    prepare: focusContent,
  })),
  { name: 'theming-desktop-light', path: href('docs/theming/'), width: desktop, colorScheme: 'light' },
  { name: 'remix-components-narrow-light', path: href('docs/remix-components/'), width: narrow, colorScheme: 'light' },
  { name: 'browser-support-desktop-dark', path: href('docs/browser-support/'), width: desktop, colorScheme: 'dark' },
  ...(['light', 'dark'] as const).flatMap((colorScheme) => [
    { name: `blocks-desktop-${colorScheme}`, path: href('blocks/'), width: desktop, colorScheme },
    {
      name: `blocks-sidebar-07-desktop-${colorScheme}`,
      path: blocks,
      width: desktop,
      colorScheme,
      prepare: showBlock('sidebar-07'),
    },
    {
      name: `blocks-sidebar-07-narrow-${colorScheme}`,
      path: blocks,
      width: narrow,
      colorScheme,
      prepare: showBlock('sidebar-07'),
    },
  ]),
  ...(['light', 'dark'] as const).flatMap((colorScheme): Shot[] => [
    {
      name: `blocks-mobile-width-${colorScheme}`,
      path: blocks,
      width: desktop,
      colorScheme,
      async prepare(page) {
        await showBlock('sidebar-03')(page)
        let block = page.locator('[data-docs-block="sidebar-03"]')
        await block.getByRole('button', { name: 'Mobile' }).click()
        await page.evaluate(() => document.getElementById('sidebar-03')?.scrollIntoView())
        await page.mouse.wheel(0, -24)
      },
    },
    {
      name: `blocks-code-view-${colorScheme}`,
      path: blocks,
      width: desktop,
      colorScheme,
      async prepare(page) {
        await showBlock('sidebar-03')(page)
        let block = page.locator('[data-docs-block="sidebar-03"]')
        await block.getByRole('tab', { name: 'Code' }).click()
        await block.locator('[data-docs-block-file="0"] [data-slot="code-block-code"] [data-tone]').first().waitFor()
        await page.evaluate(() => document.getElementById('sidebar-03')?.scrollIntoView())
        await page.mouse.wheel(0, -24)
      },
    },
  ]),
  ...(['light', 'dark'] as const).flatMap((colorScheme) => [
    { name: `blocks-login-desktop-${colorScheme}`, path: loginBlocks, width: desktop, colorScheme },
    {
      name: `blocks-login-04-desktop-${colorScheme}`,
      path: loginBlocks,
      width: desktop,
      colorScheme,
      prepare: showBlock('login-04'),
    },
    {
      name: `blocks-login-01-narrow-${colorScheme}`,
      path: loginBlocks,
      width: narrow,
      colorScheme,
      prepare: showBlock('login-01'),
    },
  ]),
  ...(['light', 'dark'] as const).flatMap((colorScheme) => [
    { name: `blocks-signup-desktop-${colorScheme}`, path: signupBlocks, width: desktop, colorScheme },
    {
      name: `blocks-signup-04-desktop-${colorScheme}`,
      path: signupBlocks,
      width: desktop,
      colorScheme,
      prepare: showBlock('signup-04'),
    },
    {
      name: `blocks-signup-01-narrow-${colorScheme}`,
      path: signupBlocks,
      width: narrow,
      colorScheme,
      prepare: showBlock('signup-01'),
    },
  ]),
  ...(['light', 'dark'] as const).flatMap((colorScheme) => [
    {
      name: `blocks-dashboard-01-desktop-${colorScheme}`,
      path: dashboardBlocks,
      width: desktop,
      colorScheme,
      prepare: showBlock('dashboard-01'),
    },
    {
      name: `blocks-dashboard-01-narrow-${colorScheme}`,
      path: dashboardBlocks,
      width: narrow,
      colorScheme,
      prepare: showBlock('dashboard-01'),
    },
  ]),
  ...['area', 'bar', 'line', 'pie', 'radar', 'radial', 'tooltip'].flatMap((category) =>
    (['light', 'dark'] as const).map((colorScheme) => ({
      name: `charts-${category}-desktop-${colorScheme}`,
      path: href(`charts/${category}/`),
      width: desktop,
      colorScheme,
      fullPage: true,
    })),
  ),
  ...['bar', 'pie', 'radial'].map((category) => ({
    name: `charts-${category}-narrow-light`,
    path: href(`charts/${category}/`),
    width: narrow,
    colorScheme: 'light' as const,
    fullPage: true,
  })),
  // The charts whose labels need room on a phone: the interactive area chart's last day, the negative bars'
  // months, the custom radar's two-line labels and, with text at 200%, the radar's months.
  ...(
    [
      ['area', 'chart-area-interactive', ''],
      ['bar', 'chart-bar-negative', ''],
      ['radar', 'chart-radar-label-custom', ''],
      ['radar', 'chart-radar-default', '32px'],
    ] as const
  ).map(([category, chart, fontSize]) => ({
    name: `${chart.replace('chart-', 'charts-')}-320${fontSize ? '-text-200' : ''}-light`,
    path: href(`charts/${category}/`),
    width: 320,
    height: fontSize ? 1200 : 640,
    colorScheme: 'light' as const,
    ...(fontSize ? { fontSize } : {}),
    prepare: scrollTo(`[data-docs-chart="${chart}"]`),
  })),
  {
    name: 'blocks-preview-page-dashboard-01-light',
    path: href('blocks/view/dashboard-01/'),
    width: desktop,
    colorScheme: 'light',
  },
  {
    name: 'blocks-preview-page-sidebar-15-dark',
    path: href('blocks/view/sidebar-15/'),
    width: desktop,
    colorScheme: 'dark',
  },
  {
    name: 'blocks-without-javascript-narrow-light',
    path: blocks,
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
    prepare: scrollTo('#sidebar-01'),
  },
  {
    name: 'example-without-javascript-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
    async prepare(page) {
      await page.locator('[data-docs-example="ButtonForm"] summary[data-docs-code-toggle]').click()
      await page.locator('[data-docs-example="ButtonForm"] [data-docs-source]').scrollIntoViewIfNeeded()
    },
  },
  { name: 'data-table-desktop-light', path: dataTable, width: desktop, colorScheme: 'light' },
  { name: 'data-table-narrow-dark', path: dataTable, width: narrow, colorScheme: 'dark' },
  {
    name: 'data-table-filtered-desktop-dark',
    path: dataTable,
    width: desktop,
    colorScheme: 'dark',
    async prepare(page) {
      let demo = page.locator('[data-docs-example="DataTableDemo"]')
      await demo.scrollIntoViewIfNeeded()
      await demo.getByRole('searchbox', { name: 'Filter emails' }).fill('monserrat')
      await page.waitForFunction(
        () => document.querySelectorAll('[data-docs-example="DataTableDemo"] tr[data-row-id]').length === 1,
      )
      await page.evaluate(() => document.querySelector('[data-docs-example="DataTableDemo"]')?.scrollIntoView())
    },
  },
  {
    name: 'data-table-without-javascript-narrow-light',
    path: dataTable,
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
    prepare: scrollTo('#examples'),
  },
  { name: 'calendar-desktop-dark', path: calendar, width: desktop, colorScheme: 'dark' },
  { name: 'calendar-narrow-light', path: calendar, width: narrow, colorScheme: 'light' },
  { name: 'chart-narrow-dark', path: href('docs/components/chart/'), width: narrow, colorScheme: 'dark' },
  {
    name: 'sidebar-contained-desktop-light',
    path: href('docs/components/sidebar/'),
    width: desktop,
    colorScheme: 'light',
    prepare: scrollTo('#examples'),
  },
  {
    name: 'sidebar-contained-narrow-dark',
    path: href('docs/components/sidebar/'),
    width: narrow,
    colorScheme: 'dark',
    prepare: scrollTo('#examples'),
  },
  {
    name: 'toast-shown-desktop-light',
    path: href('docs/components/toast/'),
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      let basic = page.locator('[data-docs-example="ToastBasic"]')
      await basic.scrollIntoViewIfNeeded()
      await basic.getByRole('button', { name: 'Show Toast' }).click()
      await page.locator('[data-slot="toast"]').filter({ hasText: 'Event created' }).waitFor()
    },
  },
  {
    name: 'toast-upstream-narrow-dark',
    path: href('docs/components/toast/'),
    width: narrow,
    colorScheme: 'dark',
    prepare: scrollTo('#in-place-of-upstream-packages'),
  },
  { name: 'cli-desktop-light', path: href('docs/cli/'), width: desktop, colorScheme: 'light' },
  {
    name: 'cli-shadcn-narrow-dark',
    path: href('docs/cli/'),
    width: narrow,
    colorScheme: 'dark',
    prepare: scrollTo('#get-started'),
  },
  {
    name: 'cli-troubleshooting-narrow-dark',
    path: href('docs/cli/'),
    width: narrow,
    colorScheme: 'dark',
    prepare: scrollTo('#troubleshooting'),
  },
  { name: 'typeset-desktop-light', path: href('docs/typeset/'), width: desktop, colorScheme: 'light' },
  { name: 'typeset-desktop-dark', path: href('docs/typeset/'), width: desktop, colorScheme: 'dark' },
  {
    name: 'typeset-scale-narrow-dark',
    path: href('docs/typeset/'),
    width: narrow,
    colorScheme: 'dark',
    prepare: scrollTo('#type-scale'),
  },
  { name: 'skills-desktop-light', path: href('docs/skills/'), width: desktop, colorScheme: 'light' },
  { name: 'skills-desktop-dark', path: href('docs/skills/'), width: desktop, colorScheme: 'dark' },
  {
    name: 'skills-learn-more-narrow-light',
    path: href('docs/skills/'),
    width: narrow,
    colorScheme: 'light',
    prepare: scrollTo('#learn-more'),
  },
  {
    name: 'skills-menu-narrow-dark',
    path: href('docs/skills/'),
    width: narrow,
    colorScheme: 'dark',
    prepare: openMenu,
  },
  { name: 'mcp-desktop-dark', path: href('docs/mcp/'), width: desktop, colorScheme: 'dark' },
  {
    name: 'mcp-client-configs-desktop-light',
    path: href('docs/mcp/'),
    width: desktop,
    colorScheme: 'light',
    prepare: scrollTo('#with-shadcn'),
  },
  {
    name: 'mcp-tools-narrow-light',
    path: href('docs/mcp/'),
    width: narrow,
    colorScheme: 'light',
    prepare: scrollTo('#tools'),
  },
  { name: 'registry-desktop-light', path: href('docs/registry/'), width: desktop, colorScheme: 'light' },
  {
    name: 'registry-with-shadcn-desktop-dark',
    path: href('docs/registry/'),
    width: desktop,
    colorScheme: 'dark',
    prepare: scrollTo('#with-shadcn'),
  },
  {
    name: 'components-for-tools-narrow-light',
    path: href('docs/components/'),
    width: narrow,
    colorScheme: 'light',
    prepare: scrollTo('#for-tools'),
  },
  { name: 'ai-elements-desktop-light', path: aiElements, width: desktop, colorScheme: 'light', fullPage: true },
  { name: 'ai-elements-desktop-dark', path: aiElements, width: desktop, colorScheme: 'dark' },
  { name: 'ai-elements-narrow-dark', path: aiElements, width: narrow, colorScheme: 'dark' },
  { name: 'chat-desktop-light', path: chat, width: desktop, colorScheme: 'light' },
  { name: 'chat-narrow-dark', path: chat, width: narrow, colorScheme: 'dark' },
  {
    name: 'chat-demo-after-reply-desktop-dark',
    path: chat,
    width: desktop,
    colorScheme: 'dark',
    async prepare(page) {
      let demo = page.locator('[data-docs-example="ChatDemo"]')
      await demo.scrollIntoViewIfNeeded()
      await demo.getByRole('button', { name: 'Add a dark mode toggle to the settings page.' }).click()
      await demo
        .locator(
          '[data-slot="chat"][data-status="ready"] [data-slot="message-scroller-item"][data-message-id="turn-1-reply"]',
        )
        .waitFor()
      await page.evaluate(() => document.querySelector('#example-demo')?.scrollIntoView())
    },
  },
  {
    name: 'chat-demo-after-reply-narrow-light',
    path: chat,
    width: narrow,
    colorScheme: 'light',
    async prepare(page) {
      let demo = page.locator('[data-docs-example="ChatDemo"]')
      await demo.scrollIntoViewIfNeeded()
      await demo.getByRole('button', { name: 'Add a dark mode toggle to the settings page.' }).click()
      await demo
        .locator(
          '[data-slot="chat"][data-status="ready"] [data-slot="message-scroller-item"][data-message-id="turn-1-reply"]',
        )
        .waitFor()
      await page.evaluate(() =>
        document.querySelector('[data-docs-example="ChatDemo"] [data-docs-canvas]')?.scrollIntoView(),
      )
    },
  },
  {
    name: 'file-tree-selected-with-keys-desktop-light',
    path: href('docs/ai-elements/file-tree/'),
    width: desktop,
    colorScheme: 'light',
    async prepare(page) {
      let tree = page.locator('[data-docs-example="FileTreeExample"]')
      await tree.locator('[aria-selected="true"]').focus()
      await page.keyboard.press('End')
      await page.keyboard.press('Enter')
      await tree.locator('p').filter({ hasText: 'Selected: components/login-form.tsx' }).waitFor()
      await page.evaluate(() => document.querySelector('#examples')?.scrollIntoView())
    },
  },
  {
    name: 'tool-api-desktop-dark',
    path: href('docs/ai-elements/tool/'),
    width: desktop,
    colorScheme: 'dark',
    prepare: scrollTo('#api-reference'),
  },
  {
    name: 'prompt-input-without-javascript-narrow-light',
    path: href('docs/ai-elements/prompt-input/'),
    width: narrow,
    colorScheme: 'light',
    javaScript: false,
    prepare: scrollTo('#examples'),
  },
  {
    name: 'ai-message-320-text-200-light',
    path: href('docs/ai-elements/ai-message/'),
    width: 320,
    height: 640,
    colorScheme: 'light',
    fontSize: '32px',
  },
  {
    name: 'search-ai-elements-desktop-dark',
    path: aiElements,
    width: desktop,
    colorScheme: 'dark',
    prepare: searchFor('chain'),
  },
  {
    name: 'menu-ai-elements-narrow-light',
    path: chat,
    width: narrow,
    colorScheme: 'light',
    async prepare(page) {
      await openMenu(page)
      await page
        .getByRole('dialog', { name: 'Menu' })
        .locator('[aria-current="page"]')
        .evaluate((link) => link.scrollIntoView({ block: 'center' }))
    },
  },
  ...(['light', 'dark'] as const).flatMap((colorScheme): Shot[] => [
    {
      name: `copy-page-menu-desktop-${colorScheme}`,
      path: href('docs/installation/'),
      width: desktop,
      colorScheme,
      prepare: openPageOptions,
    },
    {
      name: `copy-page-popover-narrow-${colorScheme}`,
      path: button,
      width: narrow,
      colorScheme,
      prepare: openPageOptions,
    },
  ]),
  {
    name: 'copy-page-copied-desktop-light',
    path: button,
    width: desktop,
    colorScheme: 'light',
    prepare: copyPage('Copied the page as Markdown'),
  },
  {
    name: 'copy-page-refused-desktop-dark',
    path: button,
    width: desktop,
    colorScheme: 'dark',
    refuseCopy: true,
    prepare: copyPage("Couldn't copy the page"),
  },
  {
    name: 'copy-page-320-text-200-light',
    path: button,
    width: 320,
    height: 640,
    colorScheme: 'light',
    fontSize: '32px',
  },
  {
    name: 'copy-page-markdown-file-light',
    path: href('docs/components/button/').replace(/\/$/, '.md'),
    width: desktop,
    colorScheme: 'light',
    javaScript: false,
  },
  ...createShots,
  ...(['light', 'dark'] as const).flatMap((colorScheme): Shot[] => [
    { name: `header-desktop-${colorScheme}`, path: button, width: desktop, height: 160, colorScheme },
    { name: `header-narrow-${colorScheme}`, path: button, width: narrow, height: 160, colorScheme },
    {
      name: `header-brand-focus-${colorScheme}`,
      path: button,
      width: desktop,
      height: 160,
      colorScheme,
      prepare: focusBrand,
    },
  ]),
  ...(['light', 'dark'] as const).map((colorScheme): Shot => ({
    name: `icons-${colorScheme}`,
    path: href(),
    width: 1100,
    height: 500,
    colorScheme,
    sheet: iconSheet,
    fullPage: true,
  })),
]

/**
 * The icon set as the build serves it, on the scheme's background: the SVG
 * favicon, which switches with the scheme, at four sizes, then each raster
 * icon at its own size, labeled.
 */
function iconSheet(base: string) {
  let figure = (file: string, size: number, label: string, shown = size) =>
    `<figure><img src="${base}${file}" width="${shown}" height="${shown}" alt=""><figcaption>${label}</figcaption></figure>`
  return `<!doctype html><html><head><meta name="color-scheme" content="light dark"><style>
    .enlarged img { image-rendering: pixelated; }
    body { margin: 0; padding: 24px; font: 13px/1.4 system-ui, sans-serif; background: Canvas; color: CanvasText; }
    h1 { font-size: 15px; margin: 0 0 12px; }
    section { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 24px; margin-block-end: 24px; }
    figure { margin: 0; display: grid; justify-items: center; gap: 6px; }
  </style></head><body>
    <h1>favicon.svg, the dark tile in both schemes</h1>
    <section>${[16, 32, 64, 128].map((size) => figure('favicon.svg', size, `${size} px`)).join('')}</section>
    <h1>Raster icons at their own sizes (512 shown at 128)</h1>
    <section>
      ${figure('favicon-16x16.png', 16, 'favicon-16x16.png')}
      ${figure('favicon-32x32.png', 32, 'favicon-32x32.png')}
      ${figure('favicon.ico', 32, 'favicon.ico, 32 px')}
      ${figure('apple-touch-icon.png', 180, 'apple-touch-icon.png, 180 px')}
      ${figure('android-chrome-192x192.png', 192, 'android-chrome 192 px')}
      ${figure('android-chrome-512x512.png', 512, 'android-chrome 512 px', 128)}
    </section>
    <h1>Favicon PNGs enlarged eight times, pixel for pixel</h1>
    <section class="enlarged">
      ${figure('favicon-16x16.png', 16, 'favicon-16x16.png at 8×', 128)}
      ${figure('favicon-32x32.png', 32, 'favicon-32x32.png at 8×', 256)}
    </section>
    <h1>remixcn-mark.svg, the one-colour mark for listings</h1>
    <section>${figure('remixcn-mark.svg', 64, '64 px')}</section>
  </body></html>`
}

/** Share images the build wrote, copied for review as they are: home, Button and the Sidebar collection. */
const shareImages = [
  { name: 'share-image-home', file: 'og/home.png' },
  { name: 'share-image-button', file: 'og/docs/components/button.png' },
  { name: 'share-image-blocks-sidebar', file: 'og/blocks/sidebar.png' },
]

const output = fileURLToPath(new URL('../../docs/images/site/', import.meta.url))
const site = fileURLToPath(new URL('../../dist/site', import.meta.url))
mkdirSync(output, { recursive: true })

await buildSite(site)
for (let image of shareImages) {
  if (process.argv.length > 2 && !process.argv.slice(2).some((word) => image.name.startsWith(word))) continue
  copyFileSync(join(site, image.file), `${output}${image.name}.png`)
  process.stdout.write(`✓ docs/images/site/${image.name}.png\n`)
}
let server = await createTestServer(createStaticSite(site))
let browser = await chromium.launch()

// `bun run capture:site dialog-install` captures only the shots whose names start with one of the words.
let only = process.argv.slice(2)
let chosen = only.length === 0 ? shots : shots.filter((shot) => only.some((word) => shot.name.startsWith(word)))

try {
  for (let shot of chosen) {
    let javaScript = shot.javaScript ?? true
    let context = await browser.newContext({
      viewport: { width: shot.width, height: shot.height ?? 844 },
      javaScriptEnabled: javaScript,
      hasTouch: shot.touch ?? false,
      permissions: ['clipboard-read', 'clipboard-write'],
    })
    let page = await context.newPage()
    if (shot.refuseCopy) {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError')) },
        })
      })
    }
    await page.emulateMedia({ colorScheme: shot.colorScheme, reducedMotion: 'reduce' })
    if (shot.sheet) await page.setContent(shot.sheet(new URL(shot.path, server.baseUrl).href), { waitUntil: 'load' })
    else await page.goto(new URL(shot.path, server.baseUrl).href)
    if (javaScript && !shot.sheet) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    if (shot.fontSize) await page.locator('html').evaluate((html, size) => (html.style.fontSize = size), shot.fontSize)
    await shot.prepare?.(page)
    if (shot.fullPage) {
      let height = await page.evaluate(() => document.documentElement.scrollHeight)
      await page.setViewportSize({ width: shot.width, height })
    }
    if (javaScript) {
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    }

    await page.screenshot({ path: `${output}${shot.name}.png` })
    await context.close()
    process.stdout.write(`✓ docs/images/site/${shot.name}.png\n`)
  }
} finally {
  await browser.close()
  await server.close()
}
