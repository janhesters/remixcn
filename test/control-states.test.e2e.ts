// Checks the shared states of the controls as the browser paints them, against
// shadcn's Nova style: the invalid border and ring, the fill, dimming and
// cursor of disabled controls, and the length of each transition (#1487). The
// states are set on the examples' own controls, so every part is checked the
// same way.
import * as assert from 'remix/assert'
import type { Page } from 'playwright'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { emulateContrast } from './accessibility.ts'
import { createButtonExamples } from './fixtures/button/server.tsx'
import { createComboboxExamples } from './fixtures/combobox/server.tsx'
import { createControls } from './fixtures/controls/server.tsx'
import { createDropdownMenuExamples } from './fixtures/dropdown-menu/server.tsx'
import { createFieldExamples } from './fixtures/field/server.tsx'
import { createInputGroupExamples } from './fixtures/input-group/server.tsx'
import { createSelectExamples } from './fixtures/select/server.tsx'
import { assertColor } from './paint.ts'

type Create = () => Promise<{ fetch: (request: Request) => Promise<Response>; close: () => unknown }>

interface Part {
  name: string
  create: Create
  /** The part that draws the state. */
  selector: string
  /** The control inside it that has the state, when the part wraps one. */
  control?: string
}

const free = ':not(:disabled):not([aria-disabled="true"]):not([aria-invalid="true"])'
const input: Part = { name: 'input', create: createFieldExamples, selector: `input[data-slot="input"]${free}` }
const textarea: Part = { name: 'textarea', create: createFieldExamples, selector: `[data-slot="textarea"]${free}` }
const nativeSelect: Part = {
  name: 'native select',
  create: createFieldExamples,
  selector: `[data-slot="native-select"]${free}`,
}
const button: Part = {
  name: 'button',
  create: createButtonExamples,
  selector: `[data-slot="button"][data-variant="outline"]${free}`,
}
const checkbox: Part = { name: 'checkbox', create: createControls, selector: `[data-slot="checkbox"]${free}` }
const radio: Part = { name: 'radio', create: createControls, selector: `[data-slot="radio-group-item"]${free}` }
const switchPart: Part = { name: 'switch', create: createControls, selector: `[data-slot="switch"]${free}` }
const toggle: Part = { name: 'toggle', create: createControls, selector: `[data-slot="toggle"]${free}` }
const selectTrigger: Part = {
  name: 'select trigger',
  create: createSelectExamples,
  selector: `[data-slot="select-trigger"]${free}`,
}
const inputGroup: Part = {
  name: 'input group',
  create: createInputGroupExamples,
  selector:
    '[data-slot="input-group"]:has(input[data-slot="input-group-control"]):not(:has(:disabled, [aria-invalid]))',
  control: 'input',
}
const chips: Part = {
  name: 'combobox chips',
  create: createComboboxExamples,
  selector: '[data-slot="combobox-chips"]:not(:has(:disabled, [aria-invalid]))',
  control: 'input',
}
const menuItem: Part = {
  name: 'menu item',
  create: createDropdownMenuExamples,
  selector: `[data-slot="dropdown-menu-content"][data-open] [role^="menuitem"]${free}`,
}

const red = { light: 'oklch(0.577 0.245 27.325)', dark: 'oklch(0.704 0.191 22.216)' }
const moreRed = { light: 'oklch(0.56 0.245 27.325)', dark: red.dark }
const half = (color: string) => `color-mix(in oklab, ${color} 50%, transparent)`
const schemes = ['light', 'dark'] as const

/** Opens a part's examples and marks its first one, and the control in it, to find them again in any state. */
async function open(t: TestContext, part: Part, reducedMotion: 'reduce' | 'no-preference' = 'reduce') {
  let examples = await part.create()
  t.after(() => examples.close())
  let page = await t.serve(await createTestServer(examples.fetch))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion })
  // The states are set by hand, so the page's own scripts finish first.
  await page.goto('/', { waitUntil: 'networkidle' })
  await page
    .locator(part.selector)
    .first()
    .evaluate((element, inner) => {
      element.setAttribute('data-part', '')
      ;(inner ? element.querySelector(inner)! : element).setAttribute('data-control', '')
    }, part.control)
  return page
}

const setOn = (page: Page, attribute: 'aria-invalid' | 'disabled' | 'aria-disabled') =>
  page
    .locator('[data-control]')
    .evaluate((element, name) => element.setAttribute(name, name === 'disabled' ? '' : 'true'), attribute)

const computed = (page: Page, property: string, selector = '[data-part]') =>
  page.locator(selector).evaluate((element, name) => getComputedStyle(element).getPropertyValue(name), property)

/** What the browser writes for a shadow of the given color, to compare with a part's own. */
const ringOf = (page: Page, color: string) =>
  page.evaluate((value) => {
    let probe = document.createElement('span')
    probe.style.boxShadow = `0 0 0 3px ${value}`
    document.body.append(probe)
    let shadow = getComputedStyle(probe).boxShadow
    probe.remove()
    return shadow
  }, color)

/** The cursor a pointer gets at the middle of the part, from the element that takes the press there. */
async function cursorAt(page: Page) {
  let part = page.locator('[data-part]')
  await part.scrollIntoViewIfNeeded()
  return part.evaluate((element) => {
    let { x, y, width, height } = element.getBoundingClientRect()
    let hit = document.elementFromPoint(x + width / 2, y + height / 2)!
    return getComputedStyle(hit).cursor.replace('auto', 'default')
  })
}

describe('invalid controls', () => {
  for (let part of [
    input,
    textarea,
    nativeSelect,
    button,
    checkbox,
    radio,
    switchPart,
    selectTrigger,
    inputGroup,
    chips,
  ]) {
    it(`draw shadcn's border and ring on the ${part.name}, and the whole border with more contrast`, async (t) => {
      let page = await open(t, part)
      await setOn(page, 'aria-invalid')

      for (let contrast of ['no-preference', 'more'] as const) {
        for (let scheme of schemes) {
          await emulateContrast(page, contrast, { colorScheme: scheme })
          let color = (contrast === 'more' ? moreRed : red)[scheme]
          // shadcn halves the dark border of every control but the group's.
          let whole = contrast === 'more' || scheme === 'light' || part === inputGroup
          let where = `${scheme}, ${contrast}`
          let border = { selector: '[data-part]', property: 'border-top-color' }
          await assertColor(page, border, whole ? color : half(color), where)
          let ring = await ringOf(
            page,
            `color-mix(in oklab, ${color} ${scheme === 'light' ? '20%' : '40%'}, transparent)`,
          )
          assert.equal(await computed(page, 'box-shadow'), ring, where)
          // The wrapper draws the ring for its control, which draws none of its own.
          if (part.control) assert.equal(await computed(page, 'box-shadow', '[data-control]'), 'none', where)
        }
      }
    })
  }

  it('draw the border alone on a toggle, which shadcn gives no ring', async (t) => {
    let page = await open(t, toggle)
    // Neither theme gives a toggle a shadow at rest, and an invalid one adds none.
    let shadows = async () => {
      let read: string[] = []
      for (let scheme of schemes) {
        await page.emulateMedia({ colorScheme: scheme })
        read.push(await computed(page, 'box-shadow'))
      }
      return read
    }
    let before = await shadows()
    await setOn(page, 'aria-invalid')

    assert.deepEqual(await shadows(), before)
    for (let scheme of schemes) {
      await page.emulateMedia({ colorScheme: scheme })
      await assertColor(page, { selector: '[data-part]', property: 'border-top-color' }, red[scheme], scheme)
    }
  })

  it('show keyboard focus with an outline beside the ring, and keep border and outline in forced colors', async (t) => {
    let page = await open(t, input)
    await setOn(page, 'aria-invalid')
    await page.keyboard.press('Shift')
    await page.locator('[data-control]').focus()
    assert.equal(await computed(page, 'outline-style'), 'solid')
    await assertColor(page, { selector: '[data-part]', property: 'outline-color' }, red.light, 'focused')

    await page.emulateMedia({ forcedColors: 'active' })
    for (let property of ['border-top-style', 'outline-style'])
      assert.equal(await computed(page, property), 'solid', property)
    // Only where the engine forces colors; Playwright's WebKit answers the query alone.
    if (await page.evaluate(() => CSS.supports('forced-color-adjust', 'auto')))
      assert.equal(await computed(page, 'box-shadow'), 'none')
  })
})

describe('disabled controls', () => {
  // shadcn's text fields take a fill, and the cursor each part gets on its live page.
  for (let [part, cursor] of [
    [input, 'default'],
    [textarea, 'not-allowed'],
    [inputGroup, 'default'],
  ] as const) {
    it(`dim and fill the ${part.name}, in both themes`, async (t) => {
      let page = await open(t, part)
      await setOn(page, 'disabled')

      for (let [scheme, fill] of [
        ['light', 'oklch(0.922 0 0 / 50%)'],
        ['dark', 'oklch(1 0 0 / 12%)'],
      ] as const) {
        await emulateContrast(page, 'no-preference', { colorScheme: scheme })
        await assertColor(page, { selector: '[data-part]', property: 'background-color' }, fill, scheme)
        assert.equal(await computed(page, 'opacity'), '0.5')
      }
      if (part.control)
        await assertColor(page, { selector: '[data-control]', property: 'background-color' }, 'transparent', 'control')
      assert.equal(await cursorAt(page), cursor)
    })
  }

  it("dim an input group's addons once and its control twice, as shadcn's does", async (t) => {
    let page = await open(t, inputGroup)
    let groups = await page
      .locator('[data-slot="input-group"]:has([data-slot="input-group-control"]:disabled)')
      .evaluateAll((elements) => {
        let painted = (element: Element) => {
          let opacity = 1
          for (let node: Element | null = element; node; node = node.parentElement)
            opacity *= Number(getComputedStyle(node).opacity)
          return opacity
        }
        return elements.map((element) => {
          let control = element.querySelector('[data-slot="input-group-control"]')!
          return {
            marked: element.hasAttribute('data-disabled'),
            tag: control.localName,
            cursor: getComputedStyle(control).cursor,
            group: painted(element),
            control: painted(control),
            addons: [...element.querySelectorAll('[data-slot="input-group-addon"]')].map(painted),
          }
        })
      })

    assert.ok(groups.some(({ marked, addons }) => marked && addons.length))
    assert.ok(groups.some(({ tag }) => tag === 'textarea'))
    for (let { tag, cursor, group, control, addons } of groups) {
      assert.equal(group, 0.5)
      assert.equal(control, 0.25)
      for (let addon of addons) assert.equal(addon, 0.5)
      assert.equal(cursor, tag === 'textarea' ? 'not-allowed' : 'default')
    }
  })

  for (let [part, attribute, cursor] of [
    [button, 'disabled', 'default'],
    [button, 'aria-disabled', 'default'],
    [nativeSelect, 'disabled', 'default'],
    [radio, 'disabled', 'default'],
    [toggle, 'disabled', 'default'],
    [selectTrigger, 'disabled', 'not-allowed'],
    [switchPart, 'disabled', 'not-allowed'],
    [menuItem, 'aria-disabled', 'default'],
  ] as const) {
    it(`dim the ${part.name} with ${attribute}, without a field's fill`, async (t) => {
      let page = await open(t, part)
      let fill = await computed(page, 'background-color')
      await setOn(page, attribute)

      assert.equal(await computed(page, 'opacity'), '0.5')
      assert.equal(await computed(page, 'background-color'), fill)
      assert.equal(await cursorAt(page), cursor)
    })
  }

  it('stay out of reach of the pointer, the keyboard and the form', async (t) => {
    let page = await open(t, input)
    let field = page.locator('[data-control]')
    await field.evaluate((element: HTMLInputElement) => {
      let form = document.createElement('form')
      let before = document.createElement('button')
      let after = document.createElement('button')
      before.id = 'before'
      after.id = 'after'
      element.name = 'probe'
      element.before(form)
      form.append(before, element, after)
    })
    let sent = () =>
      field.evaluate((element: HTMLInputElement) => [...new FormData(element.form!).keys()].includes('probe'))
    let focused = () => page.evaluate(() => document.activeElement?.hasAttribute('data-control'))
    assert.equal(await sent(), true)
    await setOn(page, 'disabled')

    let box = (await field.boundingBox())!
    // Also at the edge of the box, over the fill and under the border's corner.
    for (let [x, y] of [
      [box.width / 2, box.height / 2],
      [4, box.height / 2],
    ] as const) {
      await page.mouse.click(box.x + x, box.y + y)
      assert.equal(await focused(), false)
    }
    assert.equal(await sent(), false)
    await page.locator('#before').focus()
    // WebKit's Tab skips buttons, as Safari's does, but never lands on a disabled field.
    await page.keyboard.press('Tab')
    assert.equal(await focused(), false)
  })
})

describe('controls under a thumb', () => {
  it('check an invalid box and leave a disabled one, on a phone', async (t) => {
    let examples = await createControls()
    t.after(() => examples.close())
    let server = await createTestServer(examples.fetch)
    let desktop = await t.serve(server)
    let context = await desktop
      .context()
      .browser()!
      .newContext({ baseURL: server.baseUrl, hasTouch: true, viewport: { width: 390, height: 844 } })
    try {
      let page = await context.newPage()
      await page.goto('/', { waitUntil: 'networkidle' })
      let box = page.locator(checkbox.selector).and(page.locator(':not(:checked)')).first()
      await box.evaluate((element) => element.setAttribute('data-control', ''))
      let target = page.locator('[data-control]')
      let tap = async () => {
        await target.scrollIntoViewIfNeeded()
        let { x, y, width, height } = (await target.boundingBox())!
        await page.touchscreen.tap(x + width / 2, y + height / 2)
      }

      await setOn(page, 'aria-invalid')
      await tap()
      assert.equal(await target.isChecked(), true)
      await setOn(page, 'disabled')
      await tap()
      assert.equal(await target.isChecked(), true)
    } finally {
      await context.close()
    }
  })
})

describe('control transitions', () => {
  for (let part of [input, button, checkbox, selectTrigger]) {
    it(`take 150ms on the ${part.name}, and no time with reduced motion`, async (t) => {
      let page = await open(t, part, 'no-preference')
      let read = async () => new Set((await computed(page, 'transition-duration')).split(', '))
      assert.deepEqual([...(await read())], ['0.15s'])
      assert.match(await computed(page, 'transition-timing-function'), /^cubic-bezier\(0\.4, 0, 0\.2, 1\)/)

      await page.emulateMedia({ reducedMotion: 'reduce' })
      assert.deepEqual([...(await read())], ['0s'])
    })
  }

  it("follow an app's --duration-fast, popups at two thirds of it", async (t) => {
    let page = await open(t, menuItem, 'no-preference')
    let popup = '[data-slot="dropdown-menu-content"]:has([data-part])'
    assert.equal(await computed(page, 'transition-duration', popup), '0.1s')

    await page.addStyleTag({ content: '@layer app { :root { --duration-fast: 300ms; } }' })
    assert.equal(await computed(page, 'transition-duration', popup), '0.2s')
  })
})
