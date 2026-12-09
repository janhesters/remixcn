// Checks a radio group that a fieldset's legend names, for the Field and
// controls end-to-end suites.
//
// A `<legend>` names its `<fieldset>`, not the `radiogroup` inside it. The
// examples give the legend an id and point the group's `aria-labelledby` at
// it, so the group takes the same visible name (#700, #708).
import * as assert from 'remix/assert'
import type { Locator } from 'playwright'
import { expect } from 'playwright/test'

/**
 * Asserts that the group's `aria-labelledby` names the visible legend of its
 * own fieldset, and that the description the group exposes, computed by the
 * accessible name rules from its `aria-describedby`, is `description`. Find
 * the group by its role and name first, so the name itself is checked too.
 */
export async function assertNamedByLegend(group: Locator, description: string): Promise<void> {
  assert.deepEqual(
    await group.evaluate((element) => {
      let source = document.getElementById(element.getAttribute('aria-labelledby') ?? '')
      return {
        tag: source?.tagName,
        inSameFieldset: source?.parentElement === element.closest('fieldset'),
        visible: source?.checkVisibility() ?? false,
      }
    }),
    { tag: 'LEGEND', inSameFieldset: true, visible: true },
  )
  await expect(group).toHaveAccessibleDescription(description)
}
