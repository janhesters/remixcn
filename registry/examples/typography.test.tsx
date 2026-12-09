import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readExample } from '../../apps/docs/app/source.ts'
import { tags } from '../../test/html.ts'
import {
  TypographyBlockquote,
  TypographyDemo,
  TypographyH1,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyInlineCode,
  TypographyLarge,
  TypographyLead,
  TypographyList,
  TypographyMuted,
  TypographyP,
  TypographyRtl,
  TypographySmall,
  TypographyTable,
  typography,
} from './typography.tsx'

describe('Typography', () => {
  it('styles native elements: headings, paragraphs, a quote, a list, a link and a table, in both directions', async () => {
    for (let [name, example] of [
      ['TypographyDemo', <TypographyDemo />],
      ['TypographyRtl', <TypographyRtl />],
    ] as const) {
      let html = await renderToString(example)
      let names = new Set(tags(html).map((tag) => tag.name))

      for (let tag of ['h1', 'h2', 'h3', 'p', 'blockquote', 'ul', 'li', 'a', 'table', 'th', 'td']) {
        assert.ok(names.has(tag), `${name}: no <${tag}>`)
      }
      for (let tag of tags(html).filter((tag) => ['h1', 'h2', 'h3', 'p', 'blockquote', 'ul', 'a'].includes(tag.name))) {
        assert.ok(tag.attributes.get('class'), `${name}: <${tag.name}> has no style`)
      }
    }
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
    let [region] = tags(html, 'div')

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

  it('styles only the elements you give a style to: no rule reaches the rest of the app', async () => {
    let html = await renderToString(
      <div>
        <TypographyH1 />
        <TypographyH2 />
        <TypographyH3 />
        <TypographyH4 />
        <TypographyP />
        <TypographyBlockquote />
        <TypographyList />
        <TypographyInlineCode />
        <TypographyLead />
        <TypographyLarge />
        <TypographySmall />
        <TypographyMuted />
        <TypographyTable />
      </div>,
    )
    let rules = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(([, css]) => css).join('\n')
    let selectors = [...rules.matchAll(/^\s*(?:@layer [^{]+\{\s*)?([^@{}\n][^{}\n]*)\{/gm)].map(([, selector]) =>
      selector.trim(),
    )

    assert.ok(selectors.length > 0)
    for (let selector of selectors) {
      assert.match(selector, /\.rmxc-|^&|^\d+%|^from|^to/, `${selector} styles elements without a class`)
    }
  })

  it('exports a style for every element the recipe covers', () => {
    assert.deepEqual(Object.keys(typography).sort(), [
      'blockquote',
      'h1',
      'h2',
      'h3',
      'h4',
      'inlineCode',
      'large',
      'lead',
      'link',
      'list',
      'muted',
      'p',
      'small',
      'table',
      'tableRegion',
      'td',
      'th',
      'tr',
    ])
  })

  it('shows the styled markup itself in View Code, with no helper component that hides it in another part of the file', () => {
    let article = ['h1', 'h2', 'h3', 'p', 'link', 'blockquote', 'list', 'tableRegion', 'table', 'tr', 'th', 'td']
    for (let [name, styles] of [
      ['TypographyDemo', article],
      ['TypographyRtl', article],
      ['TypographyTable', ['tableRegion', 'table', 'tr', 'th', 'td']],
    ] as const) {
      let source = readExample('registry/examples/typography.tsx', name)
      assert.doesNotMatch(source, /<[A-Z]/, `${name} renders a helper component`)
      for (let style of styles)
        assert.ok(source.includes(`mix={typography.${style}}`), `${name} hides typography.${style}`)
    }
  })
})
