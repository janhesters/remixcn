import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { remixcnCommands, shadcnAddCommand, shadcnCommands, shadcnDiscoveryCommands } from '../apps/docs/app/install.ts'
import { installedSources } from '../apps/docs/app/reference.ts'
import { href } from '../apps/docs/app/site.ts'
import { button, open, useSiteBuild, waitForText } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const dialog = href('docs/components/dialog/')
const select = href('docs/components/select/')
const installation = href('docs/installation/')
const cli = href('docs/cli/')
const mcp = href('docs/mcp/')

function panel(page: Page, value: 'command' | 'manual') {
  return page.locator(`[data-docs-install-panel="${value}"]`)
}

function commands(page: Page) {
  return page.locator('[data-docs-commands]')
}

async function clipboardWrites(page: Page) {
  return page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
}

/** Moves focus along a tab list with the arrow keys from its selected tab, and selects the tab it lands on with Enter. */
async function selectByKeyboard(page: Page, list: string, name: string) {
  let tabs = page.getByRole('tablist', { name: list })
  await tabs.getByRole('tab', { selected: true }).focus()
  for (let step = 0; step < 4; step++) {
    let focused = await page.evaluate(() => document.activeElement?.textContent)
    if (focused === name) break
    await page.keyboard.press('ArrowRight')
  }
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), name)
  await page.keyboard.press('Enter')
  await tabs.getByRole('tab', { name, selected: true }).waitFor()
}

describe('the installation controls', () => {
  it("switch Button's installation between Command and Manual by keyboard, and copy each package manager's command", async (t) => {
    let { page, problems } = await open(t, button)

    assert.ok(await panel(page, 'command').isVisible())
    assert.ok(await panel(page, 'manual').isHidden())

    await selectByKeyboard(page, 'Installation method', 'Manual')
    await panel(page, 'manual').waitFor()
    assert.ok(await panel(page, 'command').isHidden())
    await selectByKeyboard(page, 'Installation method', 'Command')
    await panel(page, 'command').waitFor()
    assert.ok(await panel(page, 'manual').isHidden())

    // shadcn's command is the first to copy, after the link to the setup it needs and before the release note.
    let command = panel(page, 'command')
    let shadcn = command.locator('[data-docs-source]').first()
    assert.equal(
      await shadcn.locator('[data-slot="code-block-code"]').textContent(),
      'npx shadcn@latest add @remixcn/button',
    )
    assert.equal(
      await command
        .getByRole('button', { name: /^Copy / })
        .first()
        .getAttribute('aria-label'),
      'Copy the shadcn install command',
    )
    await shadcn.getByRole('button', { name: 'Copy the shadcn install command' }).click()
    await waitForText(shadcn.getByRole('status'), 'Copied the shadcn install command')
    let note = command.getByRole('note').filter({ hasText: 'Needs the npm release' })
    assert.ok(await note.isVisible())
    assert.ok(
      await note.evaluate(
        (node, tabs) => (node.compareDocumentPosition(tabs!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
        await commands(page).elementHandle(),
      ),
      "the release note comes before remixcn's commands",
    )
    let mention = command.locator('p').filter({ hasText: 'remixcn init' })
    assert.ok(
      await note.evaluate(
        (node, mention) => (node.compareDocumentPosition(mention!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
        await mention.elementHandle(),
      ),
      'the release note comes before the remixcn init mention',
    )
    assert.equal(
      await mention.getByRole('link', { name: 'set up with remixcn init' }).getAttribute('href'),
      `${installation}#cli`,
    )

    let expected = remixcnCommands(['add button'])
    for (let command of expected) {
      await selectByKeyboard(page, 'Package manager', command.label)
      let shown = commands(page).getByRole('tabpanel', { name: `Install command for ${command.label}` })
      assert.equal(await shown.textContent(), command.code)
      assert.equal(await commands(page).getByRole('tabpanel').count(), 1)
      await commands(page)
        .getByRole('button', { name: `Copy the install command for ${command.label}` })
        .click()
      await waitForText(commands(page).getByRole('status'), `Copied the install command for ${command.label}`)
    }
    assert.deepEqual(await clipboardWrites(page), [
      'npx shadcn@latest add @remixcn/button',
      ...expected.map((command) => command.code),
    ])
    // Each runs the same installer for the same item.
    for (let command of expected) assert.match(command.code, /^(npx|pnpm dlx|yarn dlx|bunx) remixcn add button$/)

    // The setup link opens the shadcn setup the command needs.
    await command.getByRole('link', { name: 'installation guide' }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#shadcn')
    await page.getByRole('heading', { level: 2, name: 'Add components with the shadcn CLI' }).waitFor()
    await page.waitForFunction(() => {
      let top = document.getElementById('shadcn')!.getBoundingClientRect().top
      return top >= 0 && top < window.innerHeight / 2
    })
    assert.deepEqual(problems, [])
  })

  it("copies Select's shadcn command with Field, which its usage imports too, by keyboard", async (t) => {
    let { page, problems } = await open(t, select)

    let shadcn = panel(page, 'command').locator('[data-docs-source]').first()
    let expected = shadcnAddCommand(['select', 'field'])
    assert.equal(expected, 'npx shadcn@latest add @remixcn/select @remixcn/field')
    assert.equal(await shadcn.locator('[data-slot="code-block-code"]').textContent(), expected)
    await shadcn.getByRole('button', { name: 'Copy the shadcn install command' }).focus()
    await page.keyboard.press('Enter')
    await waitForText(shadcn.getByRole('status'), 'Copied the shadcn install command')
    assert.deepEqual(await clipboardWrites(page), [expected])
    assert.deepEqual(problems, [])
  })

  it("leads the Introduction's setup with shadcn's command, which it copies alone, and puts remixcn's behind the release note", async (t) => {
    let { page, problems } = await open(t, href('docs/'))
    let how = page.getByRole('region', { name: 'How it works' })

    assert.deepEqual(
      await how
        .getByRole('button', { name: /^Copy / })
        .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-label'))),
      ['Copy the shadcn add command'],
      'no remixcn command to copy',
    )
    let copy = how.getByRole('button', { name: 'Copy the shadcn add command' })
    await copy.focus()
    await page.keyboard.press('Enter')
    await waitForText(how.getByRole('status'), 'Copied the shadcn add command')
    assert.deepEqual(await clipboardWrites(page), [shadcnCommands.namespaced])

    // remixcn's commands sit inside the release note, which links the setup they need.
    let note = how.getByRole('note').filter({ hasText: 'Needs the npm release' })
    await waitForText(note, 'remixcn init')
    assert.equal(
      await how.getByText('remixcn init', { exact: true }).evaluate((code) => code.closest('[role="note"]') !== null),
      true,
    )
    assert.equal(
      await note.getByRole('link', { name: 'RemixCN CLI setup' }).getAttribute('href'),
      `${installation}#cli`,
    )

    await how.getByRole('link', { name: 'installation guide' }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#shadcn')
    assert.deepEqual(problems, [])
  })

  it("copies each of the CLI guide's shadcn commands on its own, and links the name and URL forms to the setup each needs", async (t) => {
    let { page, problems } = await open(t, cli)
    let section = page.getByRole('region', { name: "Use shadcn's CLI today" })
    let shown = [
      ['the shadcn add command by name', shadcnCommands.namespaced],
      ['the shadcn add command by URL', shadcnCommands.url],
      ['the shadcn search command', shadcnDiscoveryCommands.search],
      ['the shadcn view command', shadcnDiscoveryCommands.view],
    ] as const
    for (let [label] of shown) {
      let copy = section.getByRole('button', { name: `Copy ${label}` })
      await copy.focus()
      await page.keyboard.press('Enter')
      await waitForText(section.getByRole('status'), `Copied ${label}`)
    }
    assert.deepEqual(
      await clipboardWrites(page),
      shown.map(([, code]) => code),
    )

    // The name form points to the registry mapping it needs, and the URL form to what it still shares with it.
    await section.getByRole('link', { name: 'registry mapping' }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#shadcn')
    await page.goBack()
    await section.getByRole('link', { name: 'Add by URL' }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#url')

    // A link to the client configs leads back to the setup above them.
    await page.goto(`${mcp}#with-shadcn`)
    await page.getByRole('link', { name: 'components.json above' }).click()
    await page.waitForURL((url) => url.pathname === mcp && url.hash === '#app-root')
    await page.waitForFunction(() => {
      let top = document.getElementById('app-root')!.getBoundingClientRect().top
      return top >= 0 && top < window.innerHeight / 2
    })
    assert.deepEqual(problems, [])
  })

  it('shows every file Dialog needs to copy by hand, opens each by keyboard, and copies its source as it shows it', async (t) => {
    let { page, problems } = await open(t, dialog)
    let files = installedSources(['dialog'])

    await page.getByRole('tab', { name: 'Manual' }).click()
    let manual = panel(page, 'manual')
    await manual.waitFor()
    assert.deepEqual(
      await manual
        .locator('[data-docs-file]')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-docs-file'))),
      files.map((file) => file.installsTo),
    )

    for (let file of [files[0]!, files.find((candidate) => candidate.path === 'registry/ui/dialog.tsx')!]) {
      let item = manual.locator(`[data-docs-file="${file.installsTo}"]`)
      let toggle = item.locator('summary')
      await toggle.focus()
      await page.keyboard.press('Enter')
      await item.locator('[data-slot="code-block-code"]').waitFor()
      assert.equal(await item.locator('[data-slot="code-block-code"]').textContent(), file.code)
      await item.getByRole('button', { name: `Copy the source of ${file.installsTo}` }).click()
      await waitForText(item.getByRole('status'), `Copied the source of ${file.installsTo}`)
    }
    assert.deepEqual(await clipboardWrites(page), [
      files[0]!.code,
      files.find((file) => file.path === 'registry/ui/dialog.tsx')!.code,
    ])
    assert.deepEqual(problems, [])
  })

  it('opens the installation guide on Manual from a link to it, and copies the setup commands under Command', async (t) => {
    let { page, problems } = await open(t, `${installation}#manual`)

    await page
      .getByRole('tablist', { name: 'Setup method' })
      .getByRole('tab', { name: 'Manual', selected: true })
      .waitFor()
    for (let file of installedSources(['theme']))
      assert.ok(await panel(page, 'manual').getByText(file.installsTo).first().isVisible())

    await page.getByRole('tab', { name: 'Command' }).click()
    await selectByKeyboard(page, 'Package manager', 'bun')
    await commands(page).getByRole('button', { name: 'Copy the setup commands for bun' }).click()
    assert.deepEqual(await clipboardWrites(page), ['bunx remixcn init\nbunx remixcn add button'])

    // shadcn's CLI first, by name and by URL, then the theme and the browser runtime it goes on to, then the other
    // setups, and last what to do when something goes wrong.
    let order = await page.getByRole('heading', { level: 2 }).allTextContents()
    let at = (title: string) => {
      assert.ok(order.includes(title), title)
      return order.indexOf(title)
    }
    assert.ok(at('Add components with the shadcn CLI') < at('Add by URL'))
    assert.ok(at('Add by URL') < at('Link the theme and render Button'))
    assert.ok(at('Link the theme and render Button') < at('Start the browser runtime'))
    assert.ok(at('Start the browser runtime') < at('Set up with the RemixCN CLI or by hand'))
    assert.ok(at('Set up with the RemixCN CLI or by hand') < at('When something goes wrong'))
    // The RemixCN CLI's commands say they need the npm release before the reader reaches them.
    let command = panel(page, 'command')
    assert.ok(await command.getByRole('note').filter({ hasText: 'Needs the npm release' }).isVisible())
    assert.deepEqual(problems, [])
  })

  it("chooses a setup from its card by pointer and keyboard, under the requirements' note, and opens the Introduction's question by keyboard", async (t) => {
    let { page, problems } = await open(t, installation)

    let note = page.getByRole('note').filter({ hasText: 'What you need' })
    await waitForText(note, 'Node 24.3 or later')
    let cards = page.getByRole('list', { name: 'Setups' }).getByRole('link')
    assert.equal(await cards.count(), 3)
    let tabs = page.getByRole('tablist', { name: 'Setup method' })

    await cards.filter({ hasText: /^Manual/ }).click()
    await tabs.getByRole('tab', { name: 'Manual', selected: true }).waitFor()
    assert.equal(new URL(page.url()).hash, '#manual')
    assert.ok(await panel(page, 'manual').isVisible())

    await cards.filter({ hasText: /^RemixCN CLI/ }).focus()
    await page.keyboard.press('Enter')
    await tabs.getByRole('tab', { name: 'Command', selected: true }).waitFor()
    assert.equal(new URL(page.url()).hash, '#cli')
    assert.ok(await panel(page, 'command').isVisible())

    await cards.filter({ hasText: /^shadcn CLI/ }).click()
    await page.waitForURL((url) => url.hash === '#shadcn')
    await page.waitForFunction(() => {
      let top = document.getElementById('shadcn')!.getBoundingClientRect().top
      return top >= 0 && top < window.innerHeight / 2
    })

    await page.goto(href('docs/'))
    let question = page.locator('[data-docs-question]').filter({
      has: page.locator('summary', { hasText: "How do I get upstream changes once I've changed a component?" }),
    })
    assert.equal(await question.getByText('--dry-run').first().isVisible(), false, 'the answer starts closed')
    await question.locator('summary').focus()
    await page.keyboard.press('Enter')
    await question.getByText('--dry-run').first().waitFor()
    assert.deepEqual(problems, [])
  })

  it('read both ways to install without JavaScript, every command and every file', async (t) => {
    for (let [path, names, command, shadcn] of [
      [installation, ['theme'], 'remixcn init', 'npx shadcn@latest add @remixcn/button'],
      [button, ['button'], 'remixcn add button', 'npx shadcn@latest add @remixcn/button'],
      [dialog, ['dialog'], 'remixcn add dialog', 'npx shadcn@latest add @remixcn/dialog'],
    ] as const) {
      let { page } = await open(t, path, { javaScript: false })

      assert.equal(await page.getByRole('tablist').count(), 0, path)
      assert.ok(await panel(page, 'command').getByRole('heading', { name: 'Command' }).isVisible(), path)
      assert.ok(await panel(page, 'manual').getByRole('heading', { name: 'Manual' }).isVisible(), path)
      assert.ok(await page.getByText(shadcn, { exact: true }).first().isVisible(), `${path} shadcn`)
      for (let runner of ['npx', 'pnpm dlx', 'yarn dlx', 'bunx']) {
        assert.ok(await commands(page).getByText(`${runner} ${command}`).first().isVisible(), `${path} ${runner}`)
      }

      let files = installedSources([...names])
      for (let file of files) {
        assert.ok(
          await panel(page, 'manual').locator(`[data-docs-file="${file.installsTo}"]`).isVisible(),
          file.installsTo,
        )
      }
      let last = panel(page, 'manual').locator(`[data-docs-file="${files.at(-1)!.installsTo}"]`)
      await last.locator('summary').click()
      assert.equal(await last.locator('[data-slot="code-block-code"]').textContent(), files.at(-1)!.code)
      assert.ok(await last.locator('[data-slot="code-block-code"]').isVisible())
    }
  })
})
