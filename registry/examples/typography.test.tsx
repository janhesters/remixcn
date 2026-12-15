import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readExample } from '../../apps/docs/app/source.ts'
import { tags } from '../../test/html.ts'
import * as recipe from './typography.tsx'
import {
  TypographyDemo,
  TypographyHeadings,
  TypographyRtl,
  TypographyTable,
  TypographyText,
  typography,
} from './typography.tsx'

describe('Typography', () => {
  it('writes native elements inside one typography() scope, with no style of their own, in both directions', async () => {
    for (let [name, example] of [
      ['TypographyDemo', <TypographyDemo />],
      ['TypographyRtl', <TypographyRtl />],
    ] as const) {
      let [article, ...inside] = tags(await renderToString(example))
      let names = new Set(inside.map((tag) => tag.name))

      assert.equal(article.name, 'article')
      assert.equal(article.attributes.get('data-slot'), 'typography', `${name}: the article isn't the scope`)
      for (let tag of ['h1', 'h2', 'h3', 'p', 'blockquote', 'ul', 'li', 'a', 'table', 'th', 'td']) {
        assert.ok(names.has(tag), `${name}: no <${tag}>`)
      }
      for (let tag of inside) assert.equal(tag.attributes.get('class'), undefined, `${name}: <${tag.name}> has a style`)
      assert.equal(inside.filter((tag) => tag.attributes.get('data-variant') === 'lead').length, 1, name)
    }
  })

  it('shows the four heading levels in order in one scope', async () => {
    let [scope, ...inside] = tags(await renderToString(<TypographyHeadings />))

    assert.equal(scope.attributes.get('data-slot'), 'typography')
    assert.deepEqual(
      inside.map((tag) => tag.name),
      ['h1', 'h2', 'h3', 'h4'],
    )
  })

  it('gathers the text styles no element has in one scope, with data-variant', async () => {
    let [scope, ...inside] = tags(await renderToString(<TypographyText />))

    assert.equal(scope.attributes.get('data-slot'), 'typography')
    assert.deepEqual(
      inside.map((tag) => tag.attributes.get('data-variant') ?? tag.name),
      ['lead', 'large', 'p', 'small', 'muted', 'p', 'code'],
    )
  })

  it('sets the RTL example in Arabic, right to left', async () => {
    let [article] = tags(await renderToString(<TypographyRtl />), 'article')

    assert.equal(article.attributes.get('dir'), 'rtl')
    assert.equal(article.attributes.get('lang'), 'ar')
  })

  it('keeps headings in order, so the outline has no gaps', async () => {
    let html = await renderToString(<TypographyDemo />)
    let levels = tags(html)
      .filter((tag) => /^h[1-6]$/.test(tag.name))
      .map((tag) => Number(tag.name[1]))

    assert.equal(levels[0], 1)
    for (let [index, level] of levels.entries()) {
      if (index > 0) assert.ok(level <= levels[index - 1] + 1, `h${levels[index - 1]} is followed by h${level}`)
    }
  })

  it('heads the table columns with th scope="col"', async () => {
    let html = await renderToString(<TypographyTable />)

    assert.equal(tags(html, 'th').length, 2)
    assert.ok(tags(html, 'th').every((th) => th.attributes.get('scope') === 'col'))
  })

  it('lets a wide table scroll inside a region that keyboard users can reach and screen readers name', async () => {
    let html = await renderToString(<TypographyTable />)
    let region = tags(html, 'div').find((tag) => tag.attributes.has('role'))!

    assert.equal(region.attributes.get('role'), 'region')
    assert.equal(region.attributes.get('tabindex'), '0')
    assert.ok(region.attributes.get('aria-label'))
  })

  it('names the table itself as well as its region, in the article’s language, since it has no caption', async () => {
    for (let [Example, name] of [
      [TypographyTable, "The king's treasury and his people's happiness"],
      [TypographyRtl, 'خزينة الملك وسعادة شعبه'],
    ] as const) {
      let html = await renderToString(<Example />)
      let region = tags(html, 'div').find((tag) => tag.attributes.get('role') === 'region')
      let [table] = tags(html, 'table')

      // The server escapes the apostrophe in an attribute.
      let named = name.replaceAll("'", '&#39;')
      assert.equal(region?.attributes.get('aria-label'), named)
      assert.equal(table.attributes.get('aria-label'), named)
    }
  })

  it('exports typography() and its examples, and no style for a single element', () => {
    assert.deepEqual(Object.keys(recipe).sort(), [
      'TypographyDemo',
      'TypographyHeadings',
      'TypographyRtl',
      'TypographyTable',
      'TypographyText',
      'typography',
    ])
    assert.equal(typeof typography, 'function')
  })

  it('shows the scope and its markup itself in View Code, with no helper component that hides it in another part of the file', () => {
    for (let name of ['TypographyDemo', 'TypographyHeadings', 'TypographyRtl', 'TypographyTable', 'TypographyText']) {
      let source = readExample('registry/examples/typography.tsx', name)
      assert.doesNotMatch(source, /<[A-Z]/, `${name} renders a helper component`)
      assert.equal(source.match(/mix=\{typography\(\)\}/g)?.length, 1, `${name} hides its scope`)
      assert.doesNotMatch(source, /mix=\{(?!typography\(\))/, `${name} styles an element of its own`)
    }
  })
})
