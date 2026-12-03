import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { blockCategories } from './blocks.ts'
import { createMetadata } from './create.tsx'
import {
  breadcrumbStructuredData,
  breadcrumbTrail,
  docsPageMetadata,
  licenseUrl,
  shareImageFile,
  structuredDataScript,
} from './metadata.ts'
import { pages } from './pages.ts'
import { canonicalUrl, repository, siteTitle } from './site.ts'

const byPath = (path: string) => docsPageMetadata(pages.find((page) => page.path === path)!)

describe('the metadata of each page', () => {
  it('gives every indexed page its own title and description', () => {
    let all = [...pages.map(docsPageMetadata), createMetadata]
    let titles = all.map((metadata) => metadata.title)
    let descriptions = all.map((metadata) => metadata.description)
    assert.deepEqual(
      titles.filter((title, index) => titles.indexOf(title) !== index),
      [],
    )
    assert.deepEqual(
      descriptions.filter((description, index) => descriptions.indexOf(description) !== index),
      [],
    )
    for (let metadata of all) {
      assert.ok(metadata.description.trim().length > 40, `${metadata.title} has a description`)
      assert.ok(metadata.title.includes('RemixCN'), metadata.title)
    }
  })

  it('keeps the home title, and names the subject of components, patterns, guides and block collections', () => {
    assert.equal(byPath('').title, siteTitle)
    assert.equal(siteTitle, 'RemixCN - shadcn components for Remix V3')
    assert.equal(byPath('docs/components/button/').title, 'Button component for Remix V3 - RemixCN')
    assert.match(byPath('docs/components/button/').description, /variants and eight sizes/)
    assert.equal(byPath('docs/components/dialog/').title, 'Dialog component for Remix V3 - RemixCN')
    assert.match(byPath('docs/components/dialog/').description, /^A native dialog/)
    assert.equal(byPath('docs/components/data-table/').title, 'Data Table recipe for Remix V3 - RemixCN')
    assert.equal(
      byPath('docs/ai-elements/chain-of-thought/').title,
      'Chain of Thought - AI Elements for Remix V3 - RemixCN',
    )
    assert.equal(byPath('docs/installation/').title, 'Install shadcn components in a Remix 3 app - RemixCN')
    assert.equal(byPath('blocks/sidebar/').title, 'Sidebar blocks for Remix V3 - RemixCN')
    assert.match(byPath('blocks/sidebar/').description, /^Layouts built on Sidebar/)
  })

  it('uses the agreed search phrases on the two landing pages', () => {
    let landing = [byPath(''), byPath('docs/')].map((metadata) => `${metadata.title} ${metadata.description}`).join(' ')
    let intro = pages
      .filter((page) => page.path === '' || page.path === 'docs/')
      .map((page) => `${page.title} ${page.summary}`)
      .join(' ')
    for (let phrase of [
      'shadcn components for Remix V3',
      'Remix V3 component library',
      'Remix 3 UI components',
      'shadcn/ui for Remix',
      'Remix 3 shadcn registry',
    ]) {
      assert.ok(`${landing} ${intro}`.includes(phrase), phrase)
    }
  })

  it('titles the Blocks home and each collection, and counts the blocks the catalog ships', () => {
    let blocks = byPath('blocks/')
    assert.equal(blocks.title, 'Blocks for Remix V3: whole layouts to copy - RemixCN')
    let sidebar = blockCategories.find((category) => category.name === 'sidebar')!
    assert.ok(blocks.description.includes(`${sidebar.blocks.length} sidebar blocks`), blocks.description)
    for (let category of blockCategories) {
      assert.equal(byPath(category.path).title, `${category.title} blocks for Remix V3 - RemixCN`)
    }
  })

  it('describes home as the project, and every other page by its trail from home', () => {
    assert.deepEqual(byPath('').structuredData, [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'RemixCN',
        description: byPath('').description,
        url: 'https://remixcn.com/',
        codeRepository: repository,
        license: licenseUrl,
        programmingLanguage: 'TypeScript',
        runtimePlatform: 'Remix 3',
      },
    ])
    let button = pages.find((page) => page.path === 'docs/components/button/')!
    assert.deepEqual(breadcrumbTrail(button), [
      { name: 'Home', path: '' },
      { name: 'Docs', path: 'docs/' },
      { name: 'Components', path: 'docs/components/' },
      { name: 'Button', path: 'docs/components/button/' },
    ])
    assert.deepEqual(byPath('docs/').structuredData, [
      breadcrumbStructuredData([
        { name: 'Home', path: '' },
        { name: 'Docs', path: 'docs/' },
      ]),
    ])
    assert.deepEqual(byPath('docs/').structuredData[0], {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl('') },
        { '@type': 'ListItem', position: 2, name: 'Docs', item: canonicalUrl('docs/') },
      ],
    })
  })

  it('names one share image per page path, and keeps structured data from closing its script', () => {
    assert.equal(shareImageFile(''), 'og/home.png')
    assert.equal(shareImageFile('docs/components/button/'), 'og/docs/components/button.png')
    assert.equal(shareImageFile('blocks/view/sidebar-07/'), 'og/blocks/view/sidebar-07.png')
    assert.throws(() => shareImageFile('docs'), /not a page path/)
    let script = structuredDataScript({ name: '</script><script>alert(1)</script> & more' })
    assert.doesNotMatch(script, /<|>|&/)
    assert.deepEqual(JSON.parse(script), { name: '</script><script>alert(1)</script> & more' })
  })
})
