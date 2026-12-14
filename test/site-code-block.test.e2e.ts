import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { href } from '../apps/docs/app/site.ts'
import { codeCopyStatus, example, open, useSiteBuild, viewCode } from './site.ts'
import type { Page } from './site.ts'
import { probe } from './phases.ts'
import { paintColors, toRgba } from './paint.ts'
import { contrastRatio } from '../scripts/color.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('site-code-block')

useSiteBuild()

const codeBlock = href('docs/components/code-block/')

/** An example's preview, apart from its source pane, which is a code block too. */
function preview(page: Page, name: string) {
  return example(page, name).locator('[data-docs-preview]')
}

// The examples #255's brief names, by export and the fragment their heading
// links, with what their View Code must show for a reader to copy them whole.
const named = [
  ['CodeBlockTabs', 'example-tabs', ['TabsTrigger', 'codeBlock.copy(']],
  ['CodeBlockLanguages', 'example-languages', ["text: '@import '", "title: 'scripts/greet.py'", 'splitTokenLines(']],
  [
    'CodeBlockTerminalOutput',
    'example-terminal-output',
    ["let escape = '\\u001b['", 'function ansiTokens(', 'splitCodeLines(output).map(ansiTokens)'],
  ],
  [
    'CodeBlockMarkdown',
    'example-markdown',
    ["let fence = '```'", 'function markdownParts(', 'complete: index < pieces.length - 1', 'function tokensUpTo('],
  ],
  ['CodeBlockMaxHeight', 'example-max-height', ["maxHeight: '16rem'", "maxHeight: '24rem'", 'aria-controls']],
] as const

/** The text of each line of a block, as a reader sees it. */
function lineTexts(block: ReturnType<Page['locator']>) {
  return block
    .locator('[data-slot="code-block-line"]')
    .evaluateAll((lines) => lines.map((line) => line.textContent!.replace(/\n$/, '')))
}

/** A CSS selector for the code blocks in an example's preview, or its nth one. */
function blocksIn(name: string, nth?: number) {
  let blocks = `[data-docs-example="${name}"] [data-docs-preview] [data-slot="code-block"]`
  return nth === undefined ? blocks : `${blocks}:nth-child(${nth})`
}

/** Each colored token's text, and its contrast with what's painted behind it. */
async function tokenContrasts(page: Page, blocks: string) {
  let selector = `${blocks} [data-slot="code-block-token"][style]`
  let texts = await page.locator(selector).allTextContents()
  let painted = await paintColors(page, selector)
  return painted.map(({ text, background }, index) => ({
    text: texts[index]!,
    contrast: contrastRatio(toRgba(text), toRgba(background)),
  }))
}

describe('Code Block page', () => {
  it('shows the five named examples, each with a link that lands on it and its source', async (t) => {
    let { page, problems } = await open(t, codeBlock)

    for (let [name, id, shows] of named) {
      let section = example(page, name)
      assert.equal(await section.getAttribute('aria-labelledby'), id, `${name} is under #${id}`)
      assert.ok(await section.locator('[data-slot="code-block"]').first().isVisible(), `${name} shows a block`)
      assert.equal((await page.locator(`a[href="#${id}"]`).count()) > 0, true, `the page links #${id}`)

      await viewCode(page, name)
      let source = await section.locator('[data-docs-source]').innerText()
      assert.match(source, new RegExp(`export (const|function) ${name}\\b`), `${name}'s source shows`)
      for (let definition of shows) assert.ok(source.includes(definition), `${name}'s source shows ${definition}`)
    }

    for (let [name, id] of named) {
      await page.goto(`${codeBlock}#${id}`)
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      let box = (await page.locator(`[id="${id}"]`).boundingBox())!
      assert.ok(box.y >= 0 && box.y < 800, `#${id} lands ${name}'s heading in the window, at ${box.y}`)
    }
    assert.deepEqual(problems, [])
  })

  it('switches the Tabs example to another file', async (t) => {
    let { page } = await open(t, codeBlock)
    let tabs = preview(page, 'CodeBlockTabs')

    await tabs.getByRole('tab', { name: 'page.tsx' }).click()
    assert.equal(await tabs.getByRole('tab', { name: 'page.tsx' }).getAttribute('aria-selected'), 'true')
    let panel = tabs.getByRole('tabpanel')
    assert.equal(await panel.count(), 1)
    assert.match(await panel.innerText(), /app\/invoices\/page\.tsx[\s\S]*export function InvoicesPage/)
  })

  for (let colorScheme of ['light', 'dark'] as const) {
    it(`colors each language's tokens readably, in ${colorScheme}`, async (t) => {
      let { page } = await open(t, codeBlock, { colorScheme })
      let blocks = preview(page, 'CodeBlockLanguages').locator('[data-slot="code-block"]')

      assert.deepEqual(await blocks.locator('[data-slot="code-block-title"]').allInnerTexts(), [
        'app/styles.css',
        'scripts/greet.py',
        'notes.txt',
      ])
      assert.deepEqual(await lineTexts(blocks.nth(1)), ['def greet(name: str) -> str:', '    return f"Hello, {name}!"'])

      let css = await tokenContrasts(page, blocksIn('CodeBlockLanguages', 1))
      let python = await tokenContrasts(page, blocksIn('CodeBlockLanguages', 2))
      assert.deepEqual(
        css.map((token) => token.text),
        ['@import ', '"./theme.css"', ':root', '--radius', '0.625rem'],
      )
      assert.ok(python.some((token) => token.text === 'def '))
      for (let token of [...css, ...python]) {
        assert.ok(token.contrast >= 4.5, `${token.text} has ${token.contrast.toFixed(2)}:1`)
      }
      assert.deepEqual(
        await tokenContrasts(page, blocksIn('CodeBlockLanguages', 3)),
        [],
        'plain text keeps the block’s own color',
      )
    })

    it(`shows terminal output in its colors, without escape codes, in ${colorScheme}`, async (t) => {
      let { page } = await open(t, codeBlock, { colorScheme })
      let block = preview(page, 'CodeBlockTerminalOutput').locator('[data-slot="code-block"]')
      let expected = [
        '$ bun test',
        '✓ app/invoices/format.test.ts (4 tests)',
        '✓ app/invoices/parse.test.ts (7 tests)',
        '✗ app/invoices/total.test.ts (3 tests | 1 failed)',
        '',
        'AssertionError: expected 1200 to be 1250',
        '',
        'Tests  1 failed | 13 passed (14)',
      ]

      assert.deepEqual(await lineTexts(block), expected)
      let colored = await tokenContrasts(page, blocksIn('CodeBlockTerminalOutput'))
      assert.deepEqual(
        colored.map((token) => token.text),
        [
          '✓',
          '(4 tests)',
          '✓',
          '(7 tests)',
          '✗',
          '(3 tests | 1 failed)',
          'AssertionError: expected 1200 to be 1250',
        ].concat(['1 failed', '13 passed']),
      )
      for (let token of colored) {
        assert.ok(token.contrast >= 4.5, `${token.text} has ${token.contrast.toFixed(2)}:1`)
      }

      await block.getByRole('button', { name: 'Copy' }).click()
      await codeCopyStatus(page).filter({ hasText: 'Copied' }).waitFor()
      let writes = await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
      assert.deepEqual(writes, [expected.join('\n')])
    })
  }

  it('renders the reply’s fenced code as a block, and holds its copy while the fence streams', async (t) => {
    let { page } = await open(t, codeBlock)
    let reply = preview(page, 'CodeBlockMarkdown')
    let block = reply.locator('[data-slot="code-block"]')
    let code = [
      'export function debounce(run: () => void, delay = 300) {',
      '  let timeout: ReturnType<typeof setTimeout> | undefined',
      '',
      '  return () => {',
      '    clearTimeout(timeout)',
      '    timeout = setTimeout(run, delay)',
      '  }',
      '}',
    ]

    assert.equal(await block.count(), 1)
    assert.equal(await block.locator('[data-slot="code-block-title"]').innerText(), 'ts')
    assert.deepEqual(await lineTexts(block), code)
    assert.ok(
      (await tokenContrasts(page, blocksIn('CodeBlockMarkdown'))).some((token) => token.text === 'export function '),
    )
    assert.deepEqual(await reply.locator('p code').allInnerTexts(), ['debounce', 'delay', 'input'])
    assert.equal(await reply.getByText('```').count(), 0, 'no fence marker shows')
    let copy = block.getByRole('button', { name: 'Copy' })
    assert.equal(await copy.isEnabled(), true)

    await reply.getByRole('button', { name: 'Replay' }).click()
    await reply.locator('[data-slot="code-block-content"][aria-busy="true"]').waitFor({ timeout: 10_000 })
    assert.equal(await copy.isDisabled(), true, 'copy waits for the closing fence')
    assert.equal(await reply.getByRole('button', { name: 'Replay' }).isDisabled(), true)

    await reply.getByRole('button', { name: 'Replay' }).and(page.locator(':enabled')).waitFor({ timeout: 15_000 })
    assert.equal(await reply.locator('[aria-busy]').count(), 0)
    assert.deepEqual(await lineTexts(block), code)
    await copy.click()
    await codeCopyStatus(page).filter({ hasText: 'Copied' }).waitFor()
    let writes = await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
    assert.deepEqual(writes, [code.join('\n')])
  })

  it('caps the Max Height example, which scrolls inside its cap once expanded', async (t) => {
    let { page } = await open(t, codeBlock)
    let section = preview(page, 'CodeBlockMaxHeight')
    let content = section.locator('[data-slot="code-block-content"]')
    let rem = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))
    let size = () => content.evaluate((element) => ({ height: element.clientHeight, full: element.scrollHeight }))

    let collapsed = await size()
    assert.ok(collapsed.height <= 16 * rem + 1 && collapsed.full > collapsed.height, JSON.stringify(collapsed))

    await section.getByRole('button', { name: 'Show more' }).click()
    let expanded = await size()
    assert.ok(expanded.height > collapsed.height && expanded.height <= 24 * rem + 1, JSON.stringify(expanded))
    assert.ok(expanded.full > expanded.height, 'the expanded code is longer than its cap')

    await content.hover()
    await page.mouse.wheel(0, 200)
    await page.waitForFunction((element) => element.scrollTop > 0, await content.elementHandle(), { timeout: 5_000 })
  })
})
