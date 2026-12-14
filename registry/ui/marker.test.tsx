import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, tags, text } from '../../test/html.ts'
import { marker, markerVariantNames } from './marker.tsx'

describe('marker()', () => {
  it('gives the row, icon and content you render their data-slot, and hides the icon from assistive technology', async () => {
    let html = await renderToString(
      <div mix={marker()}>
        <span mix={marker.icon()}>
          <svg />
        </span>
        <span mix={marker.content()}>Explored 4 files</span>
      </div>,
    )

    assert.deepEqual(
      tags(html)
        .map((tag) => `${tag.name}:${tag.attributes.get('data-slot') ?? ''}`)
        .filter((tag) => !tag.endsWith(':')),
      ['div:marker', 'span:marker-icon', 'span:marker-content'],
    )
    assert.equal(attributes(html, 'slot:marker').get('data-variant'), 'default')
    assert.equal(attributes(html, 'slot:marker').has('role'), false)
    assert.equal(attributes(html, 'slot:marker-icon').get('aria-hidden'), 'true')
    assert.equal(text(html), 'Explored 4 files')
  })

  it('renders each variant, and keeps a role such as status that the caller sets', async () => {
    for (let variant of markerVariantNames) {
      let row = attributes(await renderToString(<div role="status" mix={marker({ variant })} />), 'div')

      assert.equal(row.get('data-variant'), variant)
      assert.equal(row.get('role'), 'status')
    }
  })

  it('gives a native link or button the marker look and attributes, keeping its href and type', async () => {
    let html = await renderToString(
      <>
        <a href="/files" mix={marker()}>
          <span mix={marker.content()}>View the files</span>
        </a>
        <button type="button" mix={marker({ variant: 'border' })}>
          <span mix={marker.content()}>Show the steps</span>
        </button>
      </>,
    )

    let link = attributes(html, 'a')
    let button = attributes(html, 'button')
    assert.equal(link.get('data-slot'), 'marker')
    assert.equal(link.get('data-variant'), 'default')
    assert.equal(link.get('href'), '/files')
    assert.equal(button.get('data-variant'), 'border')
    assert.equal(button.get('type'), 'button')
  })

  it('escapes text, so untrusted content never becomes markup', async () => {
    let html = await renderToString(
      <div mix={marker()}>
        <span mix={marker.content()}>{'<img src=x onerror="alert(1)">'}</span>
      </div>,
    )

    assert.equal(tags(html, 'img').length, 0)
    assert.equal(text(html), '<img src=x onerror="alert(1)">')
  })

  it("keeps a caller's data-slot, attributes and an icon the caller exposes", async () => {
    let html = await renderToString(
      <div data-slot="checkpoint" id="restore" aria-label="Synced" mix={marker({ variant: 'separator' })}>
        <span id="icon" aria-hidden="false" mix={marker.icon()} />
      </div>,
    )

    let row = attributes(html, 'div')
    assert.equal(row.get('data-slot'), 'checkpoint')
    assert.equal(row.get('data-variant'), 'separator')
    assert.equal(row.get('id'), 'restore')
    assert.equal(row.get('aria-label'), 'Synced')
    assert.equal(attributes(html, 'span').get('id'), 'icon')
    assert.equal(attributes(html, 'span').get('aria-hidden'), 'false')
  })
})
