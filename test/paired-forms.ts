// Checks a form block shown twice in one document, at `/<block>/pair`: each
// label, help text and field of a copy belongs to that copy's own form.
import type { Page } from 'playwright'
import * as assert from 'remix/assert'

/** A labeled field of the block, by its label's text and its name in the form. */
export interface PairedField {
  label: string
  name: string
  /** The help text the field reads, in order. */
  help?: string[]
  /** The name of a field whose help elements this field reads too, the same elements of its own form. */
  sharesHelpWith?: string
}

/** What one copy's labels and help text resolve to, read from the DOM. */
interface CopyReport {
  labels: Array<{ text: string; id: string; copies: number; control: string | null; ownForm: boolean }>
  described: Array<{ name: string; references: Array<{ id: string; copies: number; ownForm: boolean; text: string }> }>
}

function report(sections: Element[]): CopyReport[] {
  return sections.map((section) => {
    let form = section.querySelector('form')!
    let copies = (id: string) => document.querySelectorAll(`[id="${CSS.escape(id)}"]`).length
    let labels = [...form.querySelectorAll('label')].map((label) => ({
      text: label.textContent!.trim(),
      id: label.htmlFor,
      copies: copies(label.htmlFor),
      control: label.control?.getAttribute('name') ?? null,
      ownForm: label.control !== null && form.contains(label.control),
    }))
    let described = [...form.querySelectorAll('input[aria-describedby]')].map((input) => ({
      name: input.getAttribute('name')!,
      references: input
        .getAttribute('aria-describedby')!
        .split(/\s+/)
        .map((id) => {
          let target = document.getElementById(id)
          return {
            id,
            copies: copies(id),
            ownForm: target !== null && form.contains(target),
            text: target?.textContent?.trim() ?? `missing #${id}`,
          }
        }),
    }))
    return { labels, described }
  })
}

/**
 * Asserts that each copy's labels name ids no other element has and resolve to
 * that copy's field of the same name, so the copies share no field id, that
 * each field reads only its own copy's help text, and that a field with
 * `sharesHelpWith` reads the same help elements as that field. In Chromium, it also
 * clicks each label of the second copy and expects its own field to take
 * focus.
 */
export async function assertPairedFields(page: Page, fields: PairedField[]) {
  let copies = await page.locator('[data-pair]').evaluateAll(report)
  assert.equal(copies.length, 2, 'the page shows two copies')

  for (let [index, { labels, described }] of copies.entries()) {
    let copy = index === 0 ? 'the first copy' : 'the second copy'
    assert.deepEqual(
      labels.map(({ text, control }) => ({ text, control })),
      fields.map(({ label, name }) => ({ text: label, control: name })),
      `${copy}'s labels name its fields`,
    )
    for (let label of labels) {
      assert.ok(label.copies === 1 && label.ownForm, `${copy}'s ${label.text} label resolves once, in its own form`)
    }
    assert.deepEqual(
      described.map(({ name, references }) => ({ name, help: references.map(({ text }) => text) })),
      fields.filter(({ help }) => help).map(({ name, help }) => ({ name, help })),
      `${copy}'s fields read their help text`,
    )
    for (let { name, references } of described) {
      for (let reference of references) {
        assert.ok(reference.copies === 1 && reference.ownForm, `${copy}'s ${name} reads help text of its own form`)
      }
    }
    let helpIds = (field: string) => described.find(({ name }) => name === field)?.references.map(({ id }) => id) ?? []
    for (let { name, sharesHelpWith } of fields) {
      if (!sharesHelpWith) continue
      assert.deepEqual(
        helpIds(name),
        helpIds(sharesHelpWith),
        `${copy}'s ${name} reads the same help element as its ${sharesHelpWith}`,
      )
    }
  }

  if (page.context().browser()?.browserType().name() !== 'chromium') return
  let form = page.locator('[data-pair]').nth(1).locator('form')
  for (let { label, name } of fields) {
    await form
      .locator('label')
      .filter({ hasText: new RegExp(`^${label}$`) })
      .click()
    let focused = await form.evaluate(
      (node, field) => document.activeElement === (node as HTMLFormElement).elements.namedItem(field),
      name,
    )
    assert.ok(focused, `the second copy's ${label} label focuses its own ${name} field`)
  }
}
