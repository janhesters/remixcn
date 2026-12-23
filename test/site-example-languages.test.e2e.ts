// The language picker and the translation note above the right-to-left examples (#1517), on the static build, as
// GitHub Pages serves it.
import * as assert from 'remix/assert'
import { describe } from 'remix/test'

import { translatedExamples } from '../apps/docs/app/example-languages.ts'
import { href } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { probe } from './phases.ts'
import { example, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

const it = probe('site-example-languages')

useSiteBuild()

const component = (name: string) => href(`docs/components/${name}/`)

/** A page's right-to-left example, with its picker and its note's button. */
function translated(page: Page, name: string) {
  let frame = example(page, translatedExamples[name]!)
  return {
    frame,
    picker: frame.getByRole('combobox', { name: 'Example language' }),
    note: frame.getByRole('button', { name: 'About the translations' }),
    canvas: frame.locator('[data-docs-canvas]'),
  }
}

type Translated = ReturnType<typeof translated>

/** Waits until the example reads in a language: its text, `lang` and direction. */
async function waitForLanguage(page: Page, { canvas }: Translated, language: string, text: string) {
  await canvas.getByText(text, { exact: true }).first().waitFor()
  let shown = await canvas
    .locator('[dir]')
    .first()
    .evaluate((element) => ({
      language: element.closest('[lang]')!.getAttribute('lang'),
      direction: getComputedStyle(element).direction,
    }))
  assert.deepEqual(shown, { language, direction: language === 'en' ? 'ltr' : 'rtl' })
}

const focused = (page: Page) =>
  page.evaluate(() => document.activeElement?.getAttribute('aria-label') ?? document.activeElement?.textContent?.trim())

describe('Example languages', () => {
  it('switches a plain example with the pointer, starting in Arabic', async (t) => {
    let { page, problems } = await open(t, component('button'))
    let shown = translated(page, 'button')
    await waitForLanguage(page, shown, 'ar', 'حذف')
    let height = (await shown.picker.boundingBox())!.height

    await shown.picker.click()
    assert.deepEqual(await page.getByRole('option').allTextContents(), [
      'English',
      'Arabic (العربية)',
      'Hebrew (עברית)',
    ])
    await page.getByRole('option', { name: 'Hebrew' }).click()
    await waitForLanguage(page, shown, 'he', 'מחק')
    assert.equal((await shown.picker.boundingBox())!.height, height, 'the longest name stays on one line')
    await shown.picker.click()
    await page.getByRole('option', { name: 'English' }).click()
    await waitForLanguage(page, shown, 'en', 'Delete')
    assert.equal(await shown.picker.textContent(), 'English')
    assert.deepEqual(problems, [])
  })

  it('takes the picker and the note before the example, by keyboard, and gives focus back', async (t) => {
    let { page, problems } = await open(t, component('hover-card'))
    let shown = translated(page, 'hover-card')
    await shown.picker.focus()

    await page.keyboard.press('Enter')
    await page.getByRole('listbox').waitFor()
    await page.keyboard.press('Home')
    await page.keyboard.press('Enter')
    await waitForLanguage(page, shown, 'en', 'Inline Start')
    await page.getByRole('listbox').waitFor({ state: 'hidden' })
    assert.equal(await focused(page), 'Example language')

    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'About the translations')
    await page.keyboard.press('Enter')
    let note = page.getByRole('dialog', { name: 'About the translations' })
    await note.waitFor()
    assert.deepEqual(
      await note
        .locator('p')
        .evaluateAll((lines) => lines.map((line) => [line.getAttribute('lang'), line.getAttribute('dir')])),
      [
        ['en', 'ltr'],
        ['ar', 'rtl'],
        ['he', 'rtl'],
      ],
    )
    await page.keyboard.press('Escape')
    await note.waitFor({ state: 'hidden' })
    assert.equal(await focused(page), 'About the translations')

    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'Left', "the example's own controls come next")
    assert.deepEqual(problems, [])
  })

  it('takes taps on a phone, where the note and the list stay in the window', async (t) => {
    let { page, problems } = await open(t, component('switch'), { width: 390, height: 844, touch: true })
    let shown = translated(page, 'switch')
    await shown.picker.tap()
    let list = page.getByRole('listbox')
    await list.waitFor()
    let inWindow = (box: { x: number; width: number } | null) => box!.x >= 0 && box!.x + box!.width <= 390
    assert.ok(inWindow(await list.boundingBox()))
    await page.getByRole('option', { name: 'Hebrew' }).tap()
    await waitForLanguage(page, shown, 'he', 'שיתוף בין מכשירים')

    await shown.note.tap()
    let note = page.getByRole('dialog', { name: 'About the translations' })
    await note.waitFor()
    assert.ok(inWindow(await note.boundingBox()))
    await shown.note.tap()
    await note.waitFor({ state: 'hidden' })
    assert.deepEqual(problems, [])
  })

  it('keeps what the reader changed, and turns popups the example renders in the body', async (t) => {
    let { page, problems } = await open(t, component('select'))
    let shown = translated(page, 'select')
    let fruit = shown.canvas.getByRole('combobox')
    await fruit.click()
    await page.getByRole('option', { name: 'موز' }).click()
    assert.equal(await fruit.textContent(), 'موز')

    await shown.picker.click()
    await page.getByRole('option', { name: 'English' }).click()
    await waitForLanguage(page, shown, 'en', 'Banana')
    assert.equal(await fruit.textContent(), 'Banana', 'the choice stays, in the new language')
    await fruit.click()
    let list = page.getByRole('listbox')
    await list.waitFor()
    assert.deepEqual(
      await list.evaluate((element) => [
        element.closest('[lang]')!.getAttribute('lang'),
        getComputedStyle(element).direction,
      ]),
      ['en', 'ltr'],
    )
    assert.deepEqual(problems, [])
  })

  it('keeps which chips the reader removed and added, named in the language shown', async (t) => {
    let { page, problems } = await open(t, component('combobox'))
    let shown = translated(page, 'combobox')
    let chips = shown.canvas.locator('[data-slot="combobox-chip"]')
    let submitted = () =>
      shown.canvas
        .locator('select[name="categories"]')
        .evaluate((select) => [...(select as HTMLSelectElement).selectedOptions].map((option) => option.value))
    await shown.canvas.getByRole('button', { name: 'إزالة التكنولوجيا' }).click()
    await chips.waitFor({ state: 'detached' })

    await shown.picker.click()
    await page.getByRole('option', { name: 'English' }).click()
    await waitForLanguage(page, shown, 'en', 'Categories')
    assert.equal(await chips.count(), 0, 'the removed chip stays away')

    await shown.canvas.getByRole('combobox', { name: 'Categories' }).click()
    await page.getByRole('option', { name: 'Design', exact: true }).click()
    await page.keyboard.press('Escape')
    assert.deepEqual(await chips.allTextContents(), ['Design'])
    for (let [language, label, chip, remove] of [
      ['Hebrew', 'קטגוריות', 'עיצוב', 'הסר עיצוב'],
      ['Arabic', 'الفئات', 'التصميم', 'إزالة التصميم'],
    ] as const) {
      await shown.picker.click()
      await page.getByRole('option', { name: language }).click()
      await waitForLanguage(page, shown, language === 'Hebrew' ? 'he' : 'ar', label)
      assert.deepEqual(await chips.allTextContents(), [chip])
      assert.equal(await shown.canvas.getByRole('button', { name: remove }).count(), 1)
      assert.deepEqual(await submitted(), ['design'])
    }
    assert.deepEqual(problems, [])
  })

  it('says which command ran in the language shown, also after a switch', async (t) => {
    let { page, problems } = await open(t, component('command'))
    let shown = translated(page, 'command')
    let status = shown.canvas.locator('[data-selected-command]')
    assert.equal(await status.textContent(), '')
    await shown.canvas.getByRole('option', { name: 'التقويم' }).click()
    assert.equal(await status.textContent(), 'الأمر المختار: التقويم')

    for (let [language, code, label, text] of [
      ['English', 'en', 'Calendar', 'Selected: Calendar'],
      ['Hebrew', 'he', 'לוח שנה', 'הפקודה שנבחרה: לוח שנה'],
    ] as const) {
      await shown.picker.click()
      await page.getByRole('option', { name: language }).click()
      await waitForLanguage(page, shown, code, label)
      assert.equal(await status.textContent(), text)
    }
    await shown.canvas.getByRole('option', { name: 'חיוב' }).click()
    assert.equal(await status.textContent(), 'הפקודה שנבחרה: חיוב')
    assert.deepEqual(problems, [])
  })

  it("keeps the carousel's slide, and says it in the language shown", async (t) => {
    let { page, problems } = await open(t, component('carousel'))
    let shown = translated(page, 'carousel')
    let status = shown.canvas.locator('[data-slot="carousel-status"]')
    let says = (text: string) => status.getByText(text, { exact: true }).waitFor()
    let slide = () => shown.canvas.locator('[data-slot="carousel-item"][data-selected]').getAttribute('aria-label')
    await shown.canvas.getByRole('button', { name: 'الشريحة التالية' }).click()
    await says('الشريحة ٢ من ٥')
    for (let [language, text, name] of [
      ['English', 'Slide 2 of 5', '2 of 5'],
      ['Hebrew', 'שקופית 2 מתוך 5', '2 מתוך 5'],
    ] as const) {
      await shown.picker.click()
      await page.getByRole('option', { name: language }).click()
      await says(text)
      assert.equal(await slide(), name)
      assert.ok(
        await shown.canvas.evaluate((canvas) => {
          let middle = (element: Element) => {
            let box = element.getBoundingClientRect()
            return box.x + box.width / 2
          }
          let slides = canvas.querySelector('[data-slot="carousel-content"]')!
          return Math.abs(middle(slides) - middle(canvas.querySelector('[data-selected]')!)) < 20
        }),
        `${language}: the second slide stays in view`,
      )
    }
    assert.deepEqual(problems, [])
  })

  it('turns the menus and moves the sheet and the sidebar to the side text starts or ends on', async (t) => {
    let { page, problems } = await open(t, component('sidebar'))
    let shown = translated(page, 'sidebar')
    let side = () => shown.canvas.locator('[data-slot="sidebar-container"]').boundingBox()
    let middle = async () => {
      let box = (await shown.canvas.boundingBox())!
      return box.x + box.width / 2
    }
    assert.ok((await side())!.x > (await middle()) - 60, 'in Arabic it sits on the right')
    await shown.picker.click()
    await page.getByRole('option', { name: 'English' }).click()
    await waitForLanguage(page, shown, 'en', 'Playground')
    assert.ok((await side())!.x < (await middle()) - 200, 'in English it sits on the left')

    await page.goto(component('sheet'))
    let sheet = translated(page, 'sheet')
    for (let [language, trigger, left] of [
      ['Arabic', 'فتح', true],
      ['English', 'Open', false],
    ] as const) {
      await sheet.picker.click()
      await page.getByRole('option', { name: language }).click()
      await sheet.canvas.getByRole('button', { name: trigger, exact: true }).click()
      let dialog = page.locator('dialog[open]')
      await dialog.waitFor()
      assert.equal((await dialog.boundingBox())!.x < 10, left, `${language}: its edge`)
      await page.keyboard.press('Escape')
      await dialog.waitFor({ state: 'hidden' })
    }
    assert.deepEqual(problems, [])
  })

  it('reads in Arabic without JavaScript, where only the note works', async (t) => {
    let { page } = await open(t, component('button'), { javaScript: false })
    let shown = translated(page, 'button')
    await waitForLanguage(page, shown, 'ar', 'حذف')
    assert.equal(await shown.picker.count(), 0, 'the picker is out of reach')
    await shown.note.click()
    assert.ok(await page.getByText('I used AI to translate the text').isVisible())
  })

  it('passes axe-core with the list and the note open, in both themes', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await open(t, component('alert'), { colorScheme })
      let shown = translated(page, 'alert')
      await shown.note.click()
      await page.getByRole('dialog', { name: 'About the translations' }).waitFor()
      assert.deepEqual(await findAccessibilityViolations(page), [])
      await page.keyboard.press('Escape')
      await shown.picker.click()
      await page.getByRole('listbox').waitFor()
      assert.deepEqual(await findAccessibilityViolations(page), [])
    }
  })
})
