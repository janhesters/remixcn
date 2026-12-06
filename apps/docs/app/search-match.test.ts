import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  articleValue,
  closeMatch,
  findArticles,
  findPages,
  installFor,
  normalizeSearch,
  pageValue,
  prepareIndex,
} from './public/search-match.ts'
import type { SearchEntry, SearchIndex } from './public/search-match.ts'

const entries: SearchEntry[] = [
  { title: 'Introduction', href: '/docs/', group: 'Sections', keywords: [] },
  { title: 'Installation', href: '/docs/installation/', group: 'Sections', keywords: ['setup'] },
  { title: 'Badge', href: '/docs/components/badge/', group: 'Components', keywords: ['button-like label'] },
  { title: 'Button Group', href: '/docs/components/button-group/', group: 'Components', keywords: [] },
  { title: 'Button', href: '/docs/components/button/', group: 'Components', keywords: ['submit'] },
  { title: 'Contributing', href: '/docs/contributing/', group: 'Project', keywords: ['button tests'] },
]

const index: SearchIndex = {
  pages: [
    {
      title: 'Installation',
      href: '/docs/installation/',
      group: 'Sections',
      sections: [
        { id: '', heading: 'Installation', text: 'Set up a Remix 3 app for RemixCN.' },
        {
          id: 'manual',
          heading: 'Copy by hand',
          text: 'Copy each file where the shadcn CLI puts it, then map the aliases in your package.json imports, so the browser can reach every copied file. The asset server then serves them, and its import map names each module the page may load.',
        },
        { id: 'registry', heading: 'The registry', text: 'Point shadcn at the registry URL.' },
      ],
    },
    {
      title: 'Registry',
      href: '/docs/registry/',
      group: 'Sections',
      sections: [
        { id: '', heading: 'Registry', text: 'Every item that ships, in shadcn’s format.' },
        { id: 'registry', heading: 'Registry', text: 'The index lists the items.' },
        { id: 'résumé', heading: 'Résumé', text: 'A Café serves the registry offline.' },
      ],
    },
  ],
}

const prepared = prepareIndex(index)

describe('findPages', () => {
  it('ranks an exact title first, its group first, and keeps ties in the navigation order', () => {
    let groups = findPages(entries, 'button')
    assert.deepEqual(
      groups.map((group) => [group.group, group.entries.map((entry) => entry.title)]),
      [
        ['Components', ['Button', 'Button Group', 'Badge']],
        ['Project', ['Contributing']],
      ],
    )
  })

  it('lists every page in its group for an empty search, and nothing for one no page matches', () => {
    assert.deepEqual(
      findPages(entries, ' ').map((group) => group.entries.length),
      [2, 3, 1],
    )
    assert.deepEqual(findPages(entries, 'zzzz'), [])
  })

  it('finds a title by its letters in order, unless a close match is asked for', () => {
    let titles = findPages(entries, 'buton').flatMap((group) => group.entries.map((entry) => entry.title))
    assert.ok(titles.includes('Button'), titles.join())
    assert.deepEqual(findPages(entries, 'buton', closeMatch), [])
    assert.equal(findPages(entries, 'button', closeMatch)[0]?.entries[0]?.title, 'Button')
  })
})

describe('findArticles', () => {
  it('finds a phrase from an article in its text, with the match marked in a short line', () => {
    let [result, ...rest] = findArticles(prepared, 'map the aliases')
    assert.equal(rest.length, 0)
    assert.equal(result?.href, '/docs/installation/#manual')
    assert.equal(result?.page, 'Installation')
    assert.deepEqual(result?.heading, { before: '', match: '', after: 'Copy by hand' })
    assert.equal(result?.snippet.match, 'map the aliases')
    assert.ok(result!.snippet.before.startsWith('…'), result!.snippet.before)
    assert.ok(result!.snippet.before.length <= 41)
    assert.ok(result!.snippet.after.endsWith('…'))
  })

  it('ranks a heading that is the search, then headings that hold it, then text, in page order', () => {
    assert.deepEqual(
      findArticles(prepared, 'Registry').map((result) => result.href),
      ['/docs/registry/#registry', '/docs/installation/#registry', '/docs/registry/#résumé'],
    )
    let [first] = findArticles(prepared, 'registry')
    assert.deepEqual(first?.heading, { before: '', match: 'Registry', after: '' })
  })

  it('starts the line of a heading match at its text, when the text lacks the search', () => {
    let [result] = findArticles(prepared, 'copy by hand')
    assert.deepEqual(result?.heading, { before: '', match: 'Copy by hand', after: '' })
    assert.equal(result?.snippet.before, '')
    assert.equal(result?.snippet.match, '')
    assert.ok(result!.snippet.after.startsWith('Copy each file where the shadcn CLI puts it'), result!.snippet.after)
    assert.ok(result!.snippet.after.endsWith('…'))
  })

  it("leaves a page's own heading to findPages, and finds its text", () => {
    let results = findArticles(prepared, 'shadcn’s format')
    assert.deepEqual(
      results.map((result) => [result.href, result.heading]),
      [['/docs/registry/', undefined]],
    )
  })

  it('ignores case and accents, and marks the original text', () => {
    let [result] = findArticles(prepared, 'cafe SERVES')
    assert.equal(result?.snippet.match, 'Café serves')
    let [heading] = findArticles(prepared, 'resume')
    assert.deepEqual(heading?.heading, { before: '', match: 'Résumé', after: '' })
  })

  it('finds text that holds every word apart, after text that holds the phrase', () => {
    let results = findArticles(prepared, 'copied browser')
    assert.equal(results[0]?.href, '/docs/installation/#manual')
    assert.equal(results[0]?.snippet.match, 'copied')
  })

  it('finds nothing for a search under two characters, or one nothing holds', () => {
    assert.deepEqual(findArticles(prepared, 'r'), [])
    assert.deepEqual(findArticles(prepared, 'zzzz'), [])
  })

  it('stops at the limit', () => {
    assert.equal(findArticles(prepared, 'the', 2).length, 2)
  })
})

describe('installFor', () => {
  let withInstalls = entries.map((entry) =>
    entry.href.includes('/components/')
      ? { ...entry, install: `npx shadcn@latest add @remixcn/${entry.title.toLowerCase()}` }
      : entry,
  )
  let pages = findPages(withInstalls, 'button')
  let sectionIndex = prepareIndex({
    pages: [
      {
        title: 'Button Group',
        href: '/docs/components/button-group/',
        group: 'Components',
        sections: [{ id: 'api-buttongroup', heading: 'ButtonGroup', text: 'Groups buttons.' }],
      },
    ],
  })
  let articles = findArticles(sectionIndex, 'buttongroup')

  it("gives a highlighted component page's install command, and a highlighted section's from its page", () => {
    assert.equal(
      installFor(pageValue('/docs/components/button/'), withInstalls, pages, []),
      'npx shadcn@latest add @remixcn/button',
    )
    assert.equal(articles[0]?.pageHref, '/docs/components/button-group/')
    assert.equal(
      installFor(articleValue('/docs/components/button-group/#api-buttongroup'), withInstalls, [], articles),
      'npx shadcn@latest add @remixcn/button group',
    )
  })

  it('gives none for a highlight the results no longer show, or a page that installs nothing', () => {
    assert.equal(installFor(pageValue('/docs/components/button/'), withInstalls, [], []), undefined)
    assert.equal(installFor('', withInstalls, pages, articles), undefined)
    let guides = findPages(withInstalls, 'installation')
    assert.equal(installFor(pageValue('/docs/installation/'), withInstalls, guides, []), undefined)
  })
})

describe('normalizeSearch', () => {
  it('folds case, accents and runs of spaces', () => {
    assert.equal(normalizeSearch('  Ünïcode\n  Café  '), 'unicode cafe')
  })
})
