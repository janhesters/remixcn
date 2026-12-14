import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { toggleGroup } from './toggle-group.tsx'
import type { ToggleGroupContextProps } from './toggle-group.tsx'

function buttonTags(html: string) {
  return [...html.matchAll(/<button[^>]*>/g)].map(([tag]) => tag)
}

function rootTag(html: string) {
  return /<div[^>]*data-slot="toggle-group"[^>]*>/.exec(html)?.[0] ?? ''
}

function group(props: Omit<ToggleGroupContextProps, 'children'>, label: string, items: RemixNode) {
  return renderToString(
    <toggleGroup.Context {...props}>
      <div aria-label={label} mix={toggleGroup.root()}>
        {items}
      </div>
    </toggleGroup.Context>,
  )
}

describe('toggleGroup on the server', () => {
  it('renders a group of native buttons with a literal aria-pressed from its default value', async () => {
    let html = await group(
      { defaultValue: ['italic'] },
      'Text formatting',
      <>
        <button aria-label="Bold" mix={toggleGroup.item({ value: 'bold' })} />
        <button aria-label="Italic" mix={toggleGroup.item({ value: 'italic' })} />
      </>,
    )
    let [bold, italic] = buttonTags(html)

    assert.match(rootTag(html), /role="group"/)
    assert.ok(rootTag(html).includes('aria-label="Text formatting"'), html)
    for (let tag of [bold, italic]) {
      assert.ok(tag.includes('type="button"') && tag.includes('data-slot="toggle-group-item"'), tag)
    }
    assert.ok(bold.includes('value="bold"') && bold.includes('aria-pressed="false"'), bold)
    assert.ok(italic.includes('aria-pressed="true"') && italic.includes('data-state="on"'), italic)
  })

  it('leaves every item in the tab order until the browser runs it', async () => {
    let html = await group(
      {},
      'View',
      <>
        <button aria-label="Grid" mix={toggleGroup.item({ value: 'grid' })} />
        <button aria-label="List" mix={toggleGroup.item({ value: 'list' })} />
      </>,
    )

    assert.ok(!html.includes('tabindex'), html)
  })

  it('follows a controlled value over the default', async () => {
    let html = await group(
      { value: ['list'], defaultValue: ['grid'] },
      'View',
      <>
        <button mix={toggleGroup.item({ value: 'grid' })} />
        <button mix={toggleGroup.item({ value: 'list' })} />
      </>,
    )

    assert.deepEqual(
      buttonTags(html).map((tag) => /aria-pressed="(\w+)"/.exec(tag)?.[1]),
      ['false', 'true'],
    )
  })

  it('names its orientation, spacing, variant, size and mode, and gives them to its items', async () => {
    let html = await group(
      { orientation: 'vertical', spacing: 0, variant: 'outline', size: 'sm', type: 'multiple', disabled: true },
      'Align',
      <button mix={toggleGroup.item({ value: 'top', variant: 'default', size: 'lg' })} />,
    )
    let root = rootTag(html)
    let [item] = buttonTags(html)

    for (let attribute of [
      'data-orientation="vertical"',
      'data-spacing="0"',
      'data-variant="outline"',
      'data-size="sm"',
      'data-multiple',
      'data-disabled',
    ]) {
      assert.ok(root.includes(attribute), `${attribute} in ${root}`)
    }
    for (let attribute of [
      'data-orientation="vertical"',
      'data-spacing="0"',
      'data-variant="outline"',
      'data-size="sm"',
    ]) {
      assert.ok(item.includes(attribute), `${attribute} in ${item}`)
    }
    assert.ok(/\sdisabled[\s/>]/.test(item), item)
    assert.ok(html.includes('--gap: 0'), html)
  })

  it("keeps an item's own variant and size when the group sets none, and spaces items 2 steps apart by default", async () => {
    let html = await group(
      {},
      'Rating',
      <button mix={toggleGroup.item({ value: 'star', variant: 'outline', size: 'lg' })} />,
    )
    let [item] = buttonTags(html)

    assert.ok(item.includes('data-variant="outline"') && item.includes('data-size="lg"'), item)
    assert.ok(rootTag(html).includes('data-spacing="2"') && html.includes('--gap: 2'), html)
  })

  it("keeps the caller's style, role and mixins, and the items' type a button", async () => {
    let html = await renderToString(
      <toggleGroup.Context spacing={1}>
        <div
          role="toolbar"
          aria-label="Sort"
          style={{ marginBlock: '1rem' }}
          mix={[toggleGroup.root(), css({ rowGap: '1rem' })]}
        >
          <button type="submit" mix={[toggleGroup.item({ value: 'newest' }), css({ minWidth: '5rem' })]} />
        </div>
      </toggleGroup.Context>,
    )

    assert.ok(rootTag(html).includes('role="toolbar"'), html)
    assert.ok(rootTag(html).includes('margin-block: 1rem'), html)
    assert.ok(buttonTags(html)[0].includes('type="button"'), html)
    assert.ok(html.includes('row-gap: 1rem') && html.includes('min-width: 5rem'), html)
  })
})
