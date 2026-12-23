// Checks the default colors against shadcn's Neutral theme as the browser
// paints them, on the parts that read --input, --muted-foreground,
// --destructive and --ring, and the stronger ones a reader gets who asks for
// more contrast (#1481). Every server's own HTML carries these styles, so the
// pages needn't hydrate.
import * as assert from 'remix/assert'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { defaultPreset } from '../packages/cli/src/preset.ts'
import { presetStyleSheet, resolvePreset } from '../packages/cli/src/preset-theme.ts'
import { emulateContrast } from './accessibility.ts'
import { createButtonExamples } from './fixtures/button/server.tsx'
import { createCodeBlockExamples } from './fixtures/code-block/server.tsx'
import { createComboboxExamples } from './fixtures/combobox/server.tsx'
import { createCommandExamples } from './fixtures/command/server.tsx'
import { createConversationExamples } from './fixtures/conversation/server.tsx'
import { createControls } from './fixtures/controls/server.tsx'
import { createFieldExamples } from './fixtures/field/server.tsx'
import { createInputGroupExamples } from './fixtures/input-group/server.tsx'
import { createLayout } from './fixtures/layout/server.tsx'
import { createSelectExamples } from './fixtures/select/server.tsx'

const schemes = ['light', 'dark'] as const

interface SchemeColors {
  light: string
  dark: string
}

interface ColorCase {
  part: string
  /** The element whose color it is, the first one the page renders. */
  selector: string
  property: string
  /** What shadcn's part paints, from its Neutral theme and Nova classes. */
  standard: SchemeColors
  /** What a reader gets who asks for more contrast. */
  more: SchemeColors
}

const input: Pick<ColorCase, 'standard' | 'more'> = {
  standard: { light: 'oklch(0.922 0 0)', dark: 'oklch(1 0 0 / 15%)' },
  more: { light: 'oklch(0.62 0 0)', dark: 'oklch(0.556 0 0)' },
}
const inputFill: Pick<ColorCase, 'standard' | 'more'> = {
  standard: { light: 'transparent', dark: 'oklch(1 0 0 / 4.5%)' },
  more: { light: 'transparent', dark: 'oklch(0.556 0 0 / 30%)' },
}
const searchBox: Pick<ColorCase, 'standard' | 'more'> = {
  standard: { light: 'oklch(0.922 0 0 / 30%)', dark: 'oklch(1 0 0 / 4.5%)' },
  more: { light: 'oklch(0.97 0 0)', dark: 'oklch(0.556 0 0 / 30%)' },
}
const mutedText: Pick<ColorCase, 'standard' | 'more'> = {
  standard: { light: 'oklch(0.556 0 0)', dark: 'oklch(0.708 0 0)' },
  more: { light: 'oklch(0.54 0 0)', dark: 'oklch(0.708 0 0)' },
}
const separatorLine: Pick<ColorCase, 'standard' | 'more'> = {
  standard: { light: 'oklch(0.922 0 0)', dark: 'oklch(1 0 0 / 10%)' },
  more: input.more,
}
const clear: SchemeColors = { light: 'transparent', dark: 'transparent' }

const border = 'border-top-color'
const fill = 'background-color'

const button = (variant: string) =>
  `[data-slot="button"][data-variant="${variant}"]:not(:disabled):not([aria-disabled]):not([aria-invalid])`

const pages: Array<{
  name: string
  create: () => Promise<{ fetch: (request: Request) => Promise<Response>; close: () => unknown }>
  cases: ColorCase[]
}> = [
  {
    name: 'Button',
    create: createButtonExamples,
    cases: [
      {
        part: 'the outline border',
        selector: button('outline'),
        property: border,
        standard: input.standard,
        more: { light: 'oklch(0.922 0 0)', dark: 'oklch(0.556 0 0)' },
      },
      {
        part: 'the outline fill',
        selector: button('outline'),
        property: fill,
        standard: { light: 'oklch(1 0 0)', dark: 'oklch(1 0 0 / 4.5%)' },
        more: { light: 'oklch(1 0 0)', dark: 'oklch(0.556 0 0 / 30%)' },
      },
      {
        part: 'the destructive text',
        selector: button('destructive'),
        property: 'color',
        standard: { light: 'oklch(0.577 0.245 27.325)', dark: 'oklch(0.704 0.191 22.216)' },
        more: {
          light: 'color-mix(in oklab, oklch(0.56 0.245 27.325) 75%, oklch(0.145 0 0))',
          dark: 'color-mix(in oklab, oklch(0.704 0.191 22.216) 75%, oklch(0.985 0 0))',
        },
      },
    ],
  },
  {
    name: 'Field',
    create: createFieldExamples,
    cases: [
      { part: 'the input border', selector: 'input[data-slot="input"]', property: border, ...input },
      { part: 'the input fill', selector: 'input[data-slot="input"]', property: fill, ...inputFill },
      { part: 'the textarea border', selector: '[data-slot="textarea"]', property: border, ...input },
      { part: 'the native select border', selector: '[data-slot="native-select"]', property: border, ...input },
      { part: 'the description', selector: '[data-slot="field-description"]', property: 'color', ...mutedText },
    ],
  },
  {
    name: 'Input Group',
    create: createInputGroupExamples,
    cases: [
      {
        part: "the outline button's text",
        selector: '[data-slot="input-group-addon"] > button[data-variant="outline"]',
        property: 'color',
        standard: mutedText.standard,
        more: { light: 'oklch(0.145 0 0)', dark: 'oklch(0.985 0 0)' },
      },
    ],
  },
  {
    name: 'Select',
    create: createSelectExamples,
    cases: [
      { part: 'the trigger border', selector: '[data-slot="select-trigger"]', property: border, ...input },
      { part: 'the trigger fill', selector: '[data-slot="select-trigger"]', property: fill, ...inputFill },
    ],
  },
  {
    name: 'Checkbox, Radio Group and Switch',
    create: createControls,
    cases: [
      {
        part: 'the checkbox border',
        selector: '[data-slot="checkbox"]:not(:checked):not(:indeterminate):not([aria-invalid])',
        property: border,
        ...input,
      },
      {
        part: 'the radio border',
        selector: '[data-slot="radio-group-item"]:not(:checked):not([aria-invalid])',
        property: border,
        ...input,
      },
      {
        part: 'the switch track',
        selector: '[data-slot="switch"]:not(:checked)',
        property: fill,
        standard: { light: 'oklch(0.922 0 0)', dark: 'oklch(1 0 0 / 12%)' },
        more: { light: 'oklch(0.62 0 0)', dark: 'oklch(0.556 0 0 / 80%)' },
      },
    ],
  },
  {
    name: 'Resizable and Scroll Area',
    create: createLayout,
    cases: [
      {
        part: 'the resize handle',
        selector: '[data-slot="resizable-handle"]',
        property: 'border-left-color',
        ...separatorLine,
      },
    ],
  },
  {
    name: 'Command',
    create: createCommandExamples,
    cases: [
      { part: 'the search box fill', selector: '[data-slot="command-input-group"]', property: fill, ...searchBox },
      { part: 'the search box border', selector: '[data-slot="command-input-group"]', property: border, ...searchBox },
      {
        part: 'the input in the search box',
        selector: '[data-slot="command-input-group"] [data-slot="command-input"]',
        property: fill,
        standard: clear,
        more: clear,
      },
    ],
  },
  {
    name: 'Combobox',
    create: createComboboxExamples,
    cases: [
      {
        part: 'the popup search fill',
        selector: '[data-slot="combobox-content"] > [data-slot="input-group"]',
        property: fill,
        ...searchBox,
      },
      { part: 'the chips border', selector: '[data-slot="combobox-chips"]', property: border, ...input },
      {
        part: 'the chips fill',
        selector: '[data-slot="combobox-chips"]',
        property: fill,
        standard: inputFill.standard,
        more: { light: 'transparent', dark: 'oklch(0.556 0 0 / 15%)' },
      },
    ],
  },
  {
    name: 'Code Block',
    create: createCodeBlockExamples,
    cases: [
      {
        part: 'the fill',
        selector: '[data-slot="code-block"]',
        property: fill,
        standard: inputFill.standard,
        more: { light: 'transparent', dark: 'oklch(0.556 0 0 / 15%)' },
      },
    ],
  },
]

async function open(t: TestContext, { create }: Pick<(typeof pages)[number], 'create'>) {
  let examples = await create()
  t.after(() => examples.close())
  let page = await t.serve(await createTestServer(examples.fetch))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  return page
}

/**
 * How far an element's painted color is from an expected one, in sRGB bytes.
 * Both paint over black and over white, so a translucent color counts by its
 * color and its alpha.
 */
function colorDistance(page: Page, { selector, property }: Pick<ColorCase, 'selector' | 'property'>, expected: string) {
  return page
    .locator(selector)
    .first()
    .evaluate(
      (element, { property, expected }) => {
        let canvas = document.createElement('canvas')
        canvas.width = canvas.height = 1
        let context = canvas.getContext('2d', { willReadFrequently: true })!
        // An element resolves what a canvas may not parse, such as color-mix().
        let probe = document.createElement('span')
        probe.style.color = expected
        document.body.append(probe)
        let reference = getComputedStyle(probe).color
        probe.remove()
        let paint = (color: string) =>
          ['#000000', '#ffffff'].flatMap((surface) => {
            context.fillStyle = surface
            context.fillRect(0, 0, 1, 1)
            context.fillStyle = '#010203'
            context.fillStyle = color
            if (context.fillStyle === '#010203') throw new Error(`The canvas can't paint ${color}`)
            context.fillRect(0, 0, 1, 1)
            let [r, g, b] = context.getImageData(0, 0, 1, 1).data
            return [r, g, b]
          })
        let actual = getComputedStyle(element).getPropertyValue(property)
        let wanted = paint(reference)
        return { actual, distance: Math.max(...paint(actual).map((byte, index) => Math.abs(byte - wanted[index]))) }
      },
      { property, expected },
    )
}

async function assertColor(
  page: Page,
  target: Pick<ColorCase, 'selector' | 'property'>,
  expected: string,
  message: string,
) {
  let { actual, distance } = await colorDistance(page, target, expected)
  assert.ok(distance <= 1, `${message}: ${actual}, not ${expected}`)
}

describe('default colors', () => {
  for (let { name, create, cases } of pages) {
    it(`paint ${name} in shadcn's colors, and in the stronger ones with more contrast, in both themes`, async (t) => {
      let page = await open(t, { create })

      for (let contrast of ['no-preference', 'more'] as const) {
        for (let scheme of schemes) {
          // The system's scheme decides, unless data-theme overrides it.
          for (let theme of [undefined, scheme]) {
            let system = theme === undefined ? scheme : scheme === 'light' ? 'dark' : 'light'
            await emulateContrast(page, contrast, { colorScheme: system })
            await page.evaluate((value) => {
              for (let element of document.querySelectorAll('[data-theme]')) element.removeAttribute('data-theme')
              if (value) document.documentElement.dataset.theme = value
            }, theme)
            for (let { part, standard, more, ...target } of cases) {
              let expected = (contrast === 'more' ? more : standard)[scheme]
              await assertColor(page, target, expected, `${part}, ${scheme}, ${contrast}, data-theme ${theme}`)
            }
          }
        }
      }
    })
  }

  it("paint a scroll area's thumb as shadcn's border color, and in the stronger one with more contrast", async (t) => {
    let page = await open(t, { create: createLayout })
    await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
    let thumb = { selector: '[data-slot="scroll-area-thumb"]', property: fill }

    for (let scheme of schemes) {
      await emulateContrast(page, 'no-preference', { colorScheme: scheme })
      await assertColor(page, thumb, separatorLine.standard[scheme], scheme)
      await emulateContrast(page, 'more')
      await assertColor(page, thumb, separatorLine.more[scheme], `${scheme} with more contrast`)
    }
  })

  it("draw the keyboard focus outline and the control's border in the ring color", async (t) => {
    let page = await open(t, { create: createFieldExamples })
    let field = page.locator('input[data-slot="input"]').first()
    let ring = {
      'no-preference': { light: 'oklch(0.708 0 0)', dark: 'oklch(0.556 0 0)' },
      more: { light: 'oklch(0.556 0 0)', dark: 'oklch(0.556 0 0)' },
    }
    await field.focus()

    for (let contrast of ['no-preference', 'more'] as const) {
      for (let scheme of schemes) {
        await emulateContrast(page, contrast, { colorScheme: scheme })
        assert.deepEqual(
          await field.evaluate((element) => [
            getComputedStyle(element).outlineStyle,
            getComputedStyle(element).outlineWidth,
          ]),
          ['solid', '2px'],
        )
        for (let property of ['outline-color', border]) {
          let target = { selector: 'input[data-slot="input"]', property }
          await assertColor(page, target, ring[contrast][scheme], `${property}, ${scheme}, ${contrast}`)
        }
      }
    }
  })

  it("draw a focused outline button's border and a focused checked box's as shadcn does", async (t) => {
    let ring: SchemeColors = { light: 'oklch(0.708 0 0)', dark: 'oklch(0.556 0 0)' }
    let parts = [
      {
        create: createButtonExamples,
        selector: button('outline'),
        // shadcn's dark:border-input beats its focus border.
        expected: { light: ring.light, dark: input.standard.dark },
      },
      { create: createControls, selector: '[data-slot="checkbox"]:checked:not(:disabled)', expected: ring },
    ]

    for (let { create, selector, expected } of parts) {
      let page = await open(t, { create })
      for (let scheme of schemes) {
        await page.emulateMedia({ colorScheme: scheme })
        await page.keyboard.press('Shift')
        await page.locator(selector).first().focus()
        await assertColor(page, { selector, property: border }, expected[scheme], `${selector}, ${scheme}`)
      }
    }
  })

  it("keep an app's own token over the default and over the stronger one", async (t) => {
    let page = await open(t, { create: createFieldExamples })
    await page.addStyleTag({ content: '@layer app { :root { --input: rgb(10 120 60); } }' })
    let target = { selector: 'input[data-slot="input"]', property: border }

    for (let contrast of ['no-preference', 'more'] as const) {
      await emulateContrast(page, contrast)
      await assertColor(page, target, 'rgb(10 120 60)', contrast)
    }
  })

  it("take a preset's own colors, and its stronger ones with more contrast", async (t) => {
    let page = await open(t, { create: createButtonExamples })
    let resolved = resolvePreset({ ...defaultPreset, baseColor: 'taupe', theme: 'yellow', chartColor: 'yellow' })
    await page.addStyleTag({ content: presetStyleSheet(resolved) })
    let filled = { selector: button('default'), property: fill }
    assert.notEqual(resolved.contrast.light.primary, resolved.tokens.light.primary)

    for (let scheme of schemes) {
      await emulateContrast(page, 'no-preference', { colorScheme: scheme })
      await assertColor(page, filled, resolved.tokens[scheme].primary, scheme)
      await emulateContrast(page, 'more')
      await assertColor(page, filled, resolved.contrast[scheme].primary, `${scheme} with more contrast`)
    }
  })

  it("sweep shadcn's highlight across shimmering text, the stronger one with more contrast, and an app's own", async (t) => {
    let page = await open(t, { create: createConversationExamples })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    let highlight = { selector: '[data-highlight-probe]', property: 'color' }
    await page
      .locator('[data-example="marker-shimmer"] [data-slot="marker-content"]')
      .first()
      .evaluate((element) => {
        // The highlight mixes in the text's color, so a child that inherits it resolves the same one.
        let probe = document.createElement('span')
        probe.dataset.highlightProbe = ''
        probe.style.color = 'var(--remixcn-shimmer-highlight)'
        element.append(probe)
      })
    let expected = {
      'no-preference': { light: 'oklch(0.556 0 0 / 20%)', dark: 'oklch(1 0 0)' },
      more: {
        light: 'color-mix(in oklab, oklch(0.145 0 0), oklch(0.54 0 0))',
        dark: 'color-mix(in oklab, oklch(0.985 0 0), oklch(0.708 0 0))',
      },
    }

    for (let contrast of ['no-preference', 'more'] as const) {
      for (let scheme of schemes) {
        await emulateContrast(page, contrast, { colorScheme: scheme })
        await assertColor(page, highlight, expected[contrast][scheme], `${scheme}, ${contrast}`)
      }
    }
    await page.addStyleTag({ content: '@layer app { :root { --shimmer-color: rgb(10 120 60); } }' })
    for (let contrast of ['more', 'no-preference'] as const) {
      await emulateContrast(page, contrast)
      await assertColor(page, highlight, 'rgb(10 120 60)', `an app's color, ${contrast}`)
    }
  })

  // Regression: Playwright's WebKit answers the forced-colors query without forcing a color, so its ring followed the contrast setting; https://github.com/janhesters/remixcn/actions/runs/51236759700/job/158263463783
  it('leave forced colors to the system, with or without more contrast', async (t) => {
    let page = await open(t, { create: createFieldExamples })
    let field = page.locator('input[data-slot="input"]').first()
    let edges = (author = '') =>
      field.evaluate((element: HTMLElement, author) => {
        let own = element.getAttribute('style')
        if (author) element.style.cssText += `; transition: none; border-color: ${author}; outline-color: ${author}`
        let { borderTopColor, borderTopStyle, borderTopWidth, outlineColor, outlineStyle, outlineWidth } =
          getComputedStyle(element)
        if (own === null) element.removeAttribute('style')
        else element.setAttribute('style', own)
        return { borderTopColor, borderTopStyle, borderTopWidth, outlineColor, outlineStyle, outlineWidth }
      }, author)
    let ring = { 'no-preference': 'oklch(0.708 0 0)', more: 'oklch(0.556 0 0)' }
    await field.focus()
    await page.emulateMedia({ forcedColors: 'active' })
    let forces = await page.evaluate(() => CSS.supports('forced-color-adjust', 'auto'))
    let engine = page.context().browser()!.browserType().name()
    assert.equal(forces, engine !== 'webkit', `${engine} forces colors`)

    for (let contrast of ['no-preference', 'more'] as const) {
      await emulateContrast(page, contrast, { forcedColors: 'active' })
      let drawn = await edges()
      assert.deepEqual(
        [drawn.borderTopStyle, drawn.borderTopWidth, drawn.outlineStyle, drawn.outlineWidth],
        ['solid', '1px', 'solid', '2px'],
      )
      if (forces) {
        // The system's color takes the place of any the page sets, so the theme's and another one read the same.
        assert.deepEqual(drawn, await edges('rgb(255, 0, 0)'), contrast)
        assert.notEqual(drawn.outlineColor, 'rgb(255, 0, 0)')
      } else {
        for (let property of [border, 'outline-color'])
          await assertColor(page, { selector: 'input[data-slot="input"]', property }, ring[contrast], contrast)
      }
    }
  })
})
