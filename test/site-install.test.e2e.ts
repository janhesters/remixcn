import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { guideCommands } from '../apps/docs/app/content/cli.tsx'
import {
  json,
  registriesEntry,
  registryMappingLine,
  shadcnAddCommand,
  shadcnCommands,
  shadcnSetupComponentsJson,
  shadcnUrlCommand,
} from '../apps/docs/app/install.ts'
import { installedSources } from '../apps/docs/app/reference.ts'
import { href } from '../apps/docs/app/site.ts'
import { button, codeCopyStatus, open, useSiteBuild, waitForText } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const dialog = href('docs/components/dialog/')
// Dialog's usage imports XIcon and button(), so its page installs Icons and Button with it.
const dialogItems = ['dialog', 'icons', 'button']
const select = href('docs/components/select/')
const installation = href('docs/installation/')
const cli = href('docs/cli/')

function panel(page: Page, value: 'command' | 'manual') {
  return page.locator(`[data-docs-install-panel="${value}"]`)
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

/**
 * Follows the Command tab's hand-mapping link and waits for the browser, not the test, to bring
 * the guide's heading into the upper half of the window, below the sticky header.
 */
async function followHandMapping(page: Page) {
  await panel(page, 'command').getByRole('link', { name: 'map it by hand', exact: true }).click()
  await page.waitForURL((url) => url.pathname === installation && url.hash === '#map-registry')
  await page.getByRole('heading', { level: 3, name: 'Map @remixcn by hand' }).waitFor()
  await page.waitForFunction(() => {
    let header = document.querySelector('[data-docs-header]')!.getBoundingClientRect().bottom
    let top = document.getElementById('map-registry')!.getBoundingClientRect().top
    return top >= header && top < window.innerHeight / 2
  })
}

describe('the installation controls', () => {
  it("switch Button's installation between Command and Manual by keyboard, and copy shadcn's commands by name and by URL", async (t) => {
    let { page, problems } = await open(t, button)

    assert.ok(await panel(page, 'command').isVisible())
    assert.ok(await panel(page, 'manual').isHidden())

    await selectByKeyboard(page, 'Installation method', 'Manual')
    await panel(page, 'manual').waitFor()
    assert.ok(await panel(page, 'command').isHidden())
    await selectByKeyboard(page, 'Installation method', 'Command')
    await panel(page, 'command').waitFor()
    assert.ok(await panel(page, 'manual').isHidden())

    // The name first, then the mapping shadcn saves and the hand mapping, then the URL form, which needs no mapping.
    let command = panel(page, 'command')
    let shown = command.locator('[data-docs-source]')
    assert.deepEqual(await shown.locator('[data-slot="code-block-code"]').allTextContents(), [
      'npx shadcn@latest add @remixcn/button',
      'npx shadcn@latest add https://remixcn.com/r/button.json',
    ])
    let saved = command.getByText(registryMappingLine, { exact: true })
    assert.ok(await saved.isVisible())
    assert.equal(await command.getByText(registriesEntry, { exact: true }).count(), 0, 'no mapping to write by hand')
    let explanation = command.locator('p').filter({ hasText: registryMappingLine })
    assert.match(
      (await explanation.textContent())!,
      /registry directory\. Once the install succeeds, it saves the mapping in components\.json/,
    )
    let ordered = await command.evaluate((element) =>
      [...element.querySelectorAll('[data-docs-source], p:not([hidden]) a[href$="#map-registry"]')].map((node) =>
        node.matches('a') ? 'map' : node.textContent!.includes('https://') ? 'url' : 'name',
      ),
    )
    assert.deepEqual(ordered, ['name', 'map', 'url'])
    for (let label of ['the shadcn install command', 'the shadcn install command with URLs']) {
      await command.getByRole('button', { name: `Copy ${label}`, exact: true }).click()
      await waitForText(codeCopyStatus(page), `Copied ${label}`)
    }
    assert.deepEqual(await clipboardWrites(page), [shadcnCommands.namespaced, shadcnCommands.url])
    assert.equal(await command.getByText(/remixcn (init|add)/).count(), 0, 'no remixcn command')

    // The setup link opens the shadcn setup the command needs.
    await command.getByRole('link', { name: 'installation guide' }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#shadcn')
    await page.getByRole('heading', { level: 2, name: 'Add components with the shadcn CLI' }).waitFor()
    await page.waitForFunction(() => {
      let top = document.getElementById('shadcn')!.getBoundingClientRect().top
      return top >= 0 && top < window.innerHeight / 2
    })

    // The hand mapping link opens the troubleshooting entry that maps @remixcn beside existing entries.
    await page.goBack()
    await page.waitForURL((url) => url.pathname === button)
    await followHandMapping(page)
    assert.deepEqual(problems, [])
  })

  it('names each installation tab its own panel, and Tab enters the shown panel before its first link', async (t) => {
    let { page, problems } = await open(t, button)
    let tabs = page.getByRole('tablist', { name: 'Installation method' }).getByRole('tab')

    let links = await tabs.evaluateAll((nodes) =>
      nodes.map((tab) => {
        let controls = tab.getAttribute('aria-controls') ?? ''
        let matches = document.querySelectorAll(`[id="${CSS.escape(controls)}"]`)
        let panel = matches[0]
        return {
          tab: tab.textContent,
          controls,
          matches: matches.length,
          role: panel?.getAttribute('role'),
          labelledBy: panel?.getAttribute('aria-labelledby') === tab.id,
          value: panel?.getAttribute('data-docs-install-panel'),
        }
      }),
    )
    assert.deepEqual(
      links.map(({ controls: _controls, ...link }) => link),
      [
        { tab: 'Command', matches: 1, role: 'tabpanel', labelledBy: true, value: 'command' },
        { tab: 'Manual', matches: 1, role: 'tabpanel', labelledBy: true, value: 'manual' },
      ],
    )
    assert.equal(new Set(links.map((link) => link.controls)).size, 2, 'each panel has an id of its own')

    // Each panel opens with text, so Tab stops on the panel, where a screen reader reads it, before its first link.
    for (let [name, value, link] of [
      ['Command', 'command', 'installation guide'],
      ['Manual', 'manual', 'View Code'],
    ] as const) {
      await selectByKeyboard(page, 'Installation method', name)
      await page.keyboard.press('Tab')
      assert.equal(
        await page.evaluate(() => document.activeElement?.getAttribute('data-docs-install-panel')),
        value,
        `Tab from ${name} enters its panel`,
      )
      assert.ok(
        await panel(page, value).evaluate((node) => node.matches(':focus-visible')),
        `${name}'s panel shows focus`,
      )
      await page.keyboard.press('Tab')
      assert.match(
        (await page.evaluate(
          () => document.activeElement?.textContent || document.activeElement?.getAttribute('aria-label'),
        )) ?? '',
        new RegExp(link),
        `then ${name}'s first control`,
      )
    }
    assert.deepEqual(problems, [])
  })

  it("marks the files Dialog's Manual shares with other components, and the guide's Manual says where they go", async (t) => {
    let { page, problems } = await open(t, dialog)
    let files = installedSources(['dialog'])

    await page.getByRole('tab', { name: 'Manual' }).click()
    let manual = panel(page, 'manual')
    await manual.waitFor()
    for (let file of files) {
      let note = manual.locator(`[data-docs-file="${file.installsTo}"] [data-docs-file-shared]`)
      if (file.item === 'dialog') assert.equal(await note.count(), 0, file.installsTo)
      else {
        assert.ok(await note.isVisible(), file.installsTo)
        assert.match((await note.textContent())!, new RegExp(`@remixcn/${file.item}\\b.*same path`), file.installsTo)
      }
    }

    await page.goto(`${installation}#manual`)
    let guide = page.getByRole('region', { name: 'Copy the files by hand' })
    await guide.getByText(/marked Shared/).waitFor()
    assert.deepEqual(problems, [])
  })

  it("opens the installation guide's hand mapping from Button's Command tab on a fresh visit", async (t) => {
    let { page, problems } = await open(t, button)

    await followHandMapping(page)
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
    await waitForText(codeCopyStatus(page), 'Copied the shadcn install command')
    assert.deepEqual(await clipboardWrites(page), [expected])
    assert.deepEqual(problems, [])
  })

  it("copies the Introduction's shadcn command, its only command, and links the setup it needs", async (t) => {
    let { page, problems } = await open(t, href('docs/'))
    let how = page.getByRole('region', { name: 'How it works' })

    assert.deepEqual(
      await how
        .getByRole('button', { name: /^Copy / })
        .evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-label'))),
      ['Copy the shadcn add command'],
    )
    let copy = how.getByRole('button', { name: 'Copy the shadcn add command' })
    await copy.focus()
    await page.keyboard.press('Enter')
    await waitForText(codeCopyStatus(page), 'Copied the shadcn add command')
    assert.deepEqual(await clipboardWrites(page), [shadcnCommands.namespaced])
    assert.equal(await page.getByRole('note').filter({ hasText: 'npm release' }).count(), 0)

    await how.getByRole('link', { name: 'installation guide' }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#shadcn')
    assert.deepEqual(problems, [])
  })

  it("copies each of the CLI guide's shadcn commands on its own, and links the name form, the URL form and the hand mapping to the setup each needs", async (t) => {
    let { page, problems } = await open(t, cli)
    let start = page.getByRole('region', { name: 'Get started' })
    assert.equal(await start.getByText('"registries"').count(), 0, 'the setup maps no registry by hand')
    let add = start.getByRole('button', { name: 'Copy the add command', exact: true })
    await add.focus()
    await page.keyboard.press('Enter')
    await waitForText(codeCopyStatus(page), 'Copied the add command')
    let commands = page.getByRole('region', { name: 'Commands' })
    for (let label of ['the add command with URLs', 'the search command', 'the view command']) {
      await commands.getByRole('button', { name: `Copy ${label}`, exact: true }).click()
    }
    let troubleshooting = page.getByRole('region', { name: 'Troubleshooting' })
    await troubleshooting.getByRole('button', { name: 'Copy the registries entry', exact: true }).click()
    assert.deepEqual(await clipboardWrites(page), [
      guideCommands.add,
      guideCommands.addUrls,
      guideCommands.search,
      guideCommands.view,
      registriesEntry,
    ])
    assert.equal(guideCommands.addUrls, shadcnUrlCommand(['card', 'dialog']))

    // The name form points to the setup it needs and to the hand mapping, and the URL form to what it still shares with it.
    for (let [region, name, hash] of [
      [start, 'Installation', '#shadcn'],
      [start, 'map it by hand', '#map-registry'],
      [troubleshooting, 'Installation', '#map-registry'],
      [commands, 'Add by URL', '#url'],
    ] as const) {
      await region.getByRole('link', { name, exact: true }).click()
      await page.waitForURL((url) => url.pathname === installation && url.hash === hash)
      await page.locator(hash).waitFor()
      await page.goBack()
      await page.waitForURL((url) => url.pathname === cli)
    }
    assert.deepEqual(problems, [])
  })

  it("sets up the installation guide's components.json without registries, and maps @remixcn by hand only in its troubleshooting", async (t) => {
    let { page, problems } = await open(t, installation)
    let shadcn = page.getByRole('region', { name: 'Add components with the shadcn CLI' })
    let file = shadcn
      .locator('[data-docs-source]')
      .filter({ has: page.getByRole('button', { name: 'Copy components.json for shadcn', exact: true }) })
    let shown = await file.locator('[data-slot="code-block-code"]').textContent()
    assert.equal(
      Object.hasOwn(JSON.parse(shown ?? ''), 'registries'),
      false,
      'the setup readers copy has no registries',
    )
    assert.equal(shown, json(shadcnSetupComponentsJson))
    assert.equal(await shadcn.getByText(registriesEntry, { exact: true }).count(), 0)

    await shadcn.getByRole('link', { name: 'map it by hand', exact: true }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#map-registry')
    await page.waitForFunction(() => {
      let top = document.getElementById('map-registry')!.getBoundingClientRect().top
      return top >= 0 && top < window.innerHeight / 2
    })
    let trouble = page.getByRole('region', { name: 'When something goes wrong' })
    await trouble.getByRole('button', { name: 'Copy the registries entry', exact: true }).click()
    await waitForText(codeCopyStatus(page), 'Copied the registries entry')
    assert.deepEqual(await clipboardWrites(page), [registriesEntry])
    await trouble.getByRole('link', { name: 'add the item by its URL', exact: true }).click()
    await page.waitForURL((url) => url.pathname === installation && url.hash === '#url')
    assert.deepEqual(problems, [])
  })

  it('shows every file Dialog needs to copy by hand, opens each by keyboard, and copies its source as it shows it', async (t) => {
    let { page, problems } = await open(t, dialog)
    let files = installedSources(dialogItems)
    assert.equal(shadcnAddCommand(dialogItems), 'npx shadcn@latest add @remixcn/dialog @remixcn/icons @remixcn/button')
    assert.equal(await panel(page, 'command').getByText(shadcnAddCommand(dialogItems), { exact: true }).count(), 1)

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
      await waitForText(codeCopyStatus(page), `Copied the source of ${file.installsTo}`)
    }
    assert.deepEqual(await clipboardWrites(page), [
      files[0]!.code,
      files.find((file) => file.path === 'registry/ui/dialog.tsx')!.code,
    ])
    assert.deepEqual(problems, [])
  })

  it('opens the installation guide at Manual from a link to it, after the shadcn setup and the theme', async (t) => {
    let { page, problems } = await open(t, `${installation}#manual`)

    await page.waitForFunction(() => {
      let top = document.getElementById('manual')!.getBoundingClientRect().top
      return top >= 0 && top < window.innerHeight / 2
    })
    let manual = page.getByRole('region', { name: 'Copy the files by hand' })
    for (let file of installedSources(['theme'])) assert.ok(await manual.getByText(file.installsTo).first().isVisible())
    assert.equal(await page.getByRole('tablist').count(), 0, 'the guide has one way per section, without tabs')

    // shadcn's CLI first, by name and by URL, then the theme and the browser runtime it goes on to, then the
    // files by hand, and last what to do when something goes wrong.
    let order = await page.getByRole('heading', { level: 2 }).allTextContents()
    let at = (title: string) => {
      assert.ok(order.includes(title), title)
      return order.indexOf(title)
    }
    assert.ok(at('Add components with the shadcn CLI') < at('Add by URL'))
    assert.ok(at('Add by URL') < at('Link the theme and render Button'))
    assert.ok(at('Link the theme and render Button') < at('Start the browser runtime'))
    assert.ok(at('Start the browser runtime') < at('Copy the files by hand'))
    assert.ok(at('Copy the files by hand') < at('When something goes wrong'))
    assert.deepEqual(problems, [])
  })

  it("chooses a setup from its card by pointer and keyboard, under the requirements' note, and opens the Introduction's question by keyboard", async (t) => {
    let { page, problems } = await open(t, installation)

    let note = page.getByRole('note').filter({ hasText: 'What you need' })
    await waitForText(note, 'Node 24.3 or later')
    let cards = page.getByRole('list', { name: 'Setups' }).getByRole('link')
    assert.equal(await cards.count(), 2)

    for (let [name, id] of [
      ['Manual', 'manual'],
      ['shadcn CLI', 'shadcn'],
    ] as const) {
      let card = cards.filter({ hasText: new RegExp(`^${name}`) })
      if (id === 'manual') await card.click()
      else {
        await card.focus()
        await page.keyboard.press('Enter')
      }
      await page.waitForURL((url) => url.hash === `#${id}`)
      await page.waitForFunction((id) => {
        let top = document.getElementById(id)!.getBoundingClientRect().top
        return top >= 0 && top < window.innerHeight / 2
      }, id)
    }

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
    for (let [path, names] of [
      [button, ['button']],
      [dialog, dialogItems],
    ] as const) {
      let { page } = await open(t, path, { javaScript: false })

      assert.equal(await page.getByRole('tablist').count(), 0, path)
      assert.ok(await panel(page, 'command').getByRole('heading', { name: 'Command' }).isVisible(), path)
      assert.ok(await panel(page, 'manual').getByRole('heading', { name: 'Manual' }).isVisible(), path)
      for (let shadcn of [shadcnAddCommand([...names]), shadcnUrlCommand([...names])]) {
        assert.ok(await page.getByText(shadcn, { exact: true }).first().isVisible(), `${path} ${shadcn}`)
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

    let { page } = await open(t, installation, { javaScript: false })
    assert.ok(await page.getByText(shadcnCommands.namespaced, { exact: true }).first().isVisible())
    for (let file of installedSources(['theme'])) {
      assert.ok(await page.locator(`[data-docs-file="${file.installsTo}"]`).first().isVisible(), file.installsTo)
    }
  })
})
