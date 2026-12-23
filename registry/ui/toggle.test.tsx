import { css } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { serverHtml } from '../../test/mixin-mount.tsx'

import { toggle, toggleStyles } from './toggle.tsx'

function buttonTag(html: string) {
  return /<button[^>]*>/.exec(html)?.[0] ?? ''
}

describe('toggle() on the server', () => {
  it('makes the native button a toggle that never submits, with a literal aria-pressed', async () => {
    let off = buttonTag(await serverHtml(<button aria-label="Bold" mix={toggle()} />))
    let on = buttonTag(await serverHtml(<button aria-label="Italic" mix={toggle({ defaultPressed: true })} />))

    for (let attribute of [
      'type="button"',
      'data-slot="toggle"',
      'aria-label="Bold"',
      'aria-pressed="false"',
      'data-state="off"',
    ]) {
      assert.ok(off.includes(attribute), `${attribute} in ${off}`)
    }
    assert.ok(on.includes('aria-pressed="true"') && on.includes('data-state="on"'), on)
  })

  it('keeps the type a button, so a press never submits a form', async () => {
    assert.ok(buttonTag(await serverHtml(<button type="submit" mix={toggle()} />)).includes('type="button"'))
  })

  it('lets a controlled pressed option win over the default', async () => {
    let tag = buttonTag(await serverHtml(<button mix={toggle({ pressed: false, defaultPressed: true })} />))

    assert.ok(tag.includes('aria-pressed="false"'), tag)
  })

  it('names its variant and size, defaulting to the default ones', async () => {
    let plain = buttonTag(await serverHtml(<button mix={toggle()} />))
    let outline = buttonTag(await serverHtml(<button mix={toggle({ variant: 'outline', size: 'lg' })} />))

    assert.ok(plain.includes('data-variant="default"') && plain.includes('data-size="default"'), plain)
    assert.ok(outline.includes('data-variant="outline"') && outline.includes('data-size="lg"'), outline)
  })

  it("keeps the button's own attributes and the caller's mixins beside its look", async () => {
    let tag = buttonTag(await serverHtml(<button disabled id="bold" mix={[toggle(), css({ minWidth: '6rem' })]} />))

    assert.ok(/\sdisabled[\s/>]/.test(tag) && tag.includes('id="bold"'), tag)
    assert.equal(/class="([^"]*)"/.exec(tag)?.[1].split(' ').length, 2, tag)
  })
})

describe('toggleStyles', () => {
  it("gives each size shadcn's height and the outline variant a border", () => {
    let heights = (['sm', 'default', 'lg'] as const).map((size) => toggleStyles({ size }).height)

    assert.deepEqual(
      heights,
      [7, 8, 9].map((steps) => `calc(var(--spacing) * ${steps})`),
    )
    assert.equal(toggleStyles({ variant: 'outline' }).borderColor, 'var(--input)')
    assert.equal(toggleStyles().borderColor, 'transparent')
  })
})
