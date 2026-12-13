import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { findElement, parseHtml, textContent } from './html.ts'
import type { ElementNode } from './html.ts'
import { articleMarkdown, fenceInfo, pageMarkdown } from './markdown.ts'
import { articles } from './pages.ts'
import { createDocsSite } from './router.tsx'
import { manualItems } from './reference.ts'
import { canonicalUrl, href, manualHref, markdownAliases, markdownHref, publicUrl, searchIndexUrl } from './site.ts'

const info = {
  title: 'Field',
  description: 'Labels, hints and errors.',
  url: 'https://remixcn.com/docs/components/field/',
}

const page = `<!doctype html><html><head><title>X</title><script>let a = '<h2 id="no">'</script></head><body>
<header data-docs-header=""><a href="/">RemixCN</a></header>
<main id="main-content"><div data-docs-page="">
  <header><nav aria-label="breadcrumb"><a href="/docs/">Docs</a></nav>
    <div data-docs-title-row=""><h1>Field &amp; Form</h1><div data-docs-title-actions=""><button>Copy Page</button><a href="/docs/x/" rel="next">Next</a></div></div>
    <p>Labels, hints &lt;and&gt; errors.</p></header>
  <nav data-docs-toc=""><p>On this page</p><a href="#usage">Usage</a></nav>
  <div data-docs-content="">
    <section aria-labelledby="usage"><h2 id="usage">Usage</h2>
      <p>Wrap a <code>Field</code> around a <strong>control</strong>, as <a href="../installation/#manual">Copy by hand</a> and <a href="#api">the API</a> say. Use *stars* and [brackets].</p>
      <ol><li>One <code>a\`b</code></li><li>Two<ul><li>Nested</li></ul></li></ol>
      <div data-slot="code-block"><div data-slot="code-block-header"><div data-slot="code-block-title">Usage</div><button>Copy</button><span role="status"></span></div><pre><code>import { Field } from './field.tsx'

&lt;Field /&gt; \`\`\`</code></pre></div>
    </section>
    <section aria-labelledby="examples"><h2 id="examples">Examples</h2>
      <section data-docs-example="FieldDemo"><h3 id="example-demo">Demo</h3>
        <p>A field with a hint.</p>
        <div data-docs-preview=""><div data-docs-canvas="" inert><label>Email</label><input></div><p>This example runs with JavaScript.</p></div>
      </section>
    </section>
    <section aria-labelledby="api"><h2 id="api">API reference</h2><h3 id="api-field"><code>Field</code></h3>
      <div data-slot="table-container" role="region"><table><thead><tr><th scope="col">Prop</th><th scope="col">Description</th></tr></thead>
      <tbody><tr><td><code>orientation?</code></td><td>Stacks <code>a | b</code> or<br>lines up.</td></tr></tbody></table></div>
    </section>
    <div role="tabpanel" hidden><p>Hidden panel text</p></div>
    <section aria-labelledby="credits" data-docs-unsearched=""><h2 id="credits">Source and credits</h2><p>Ported from <a href="https://github.com/shadcn-ui/ui">shadcn/ui</a>.</p></section>
  </div>
  <nav aria-label="Previous and next pages" data-docs-pager=""><a href="/docs/x/">Next: X</a></nav>
</div></main>
<footer data-docs-footer=""><p>RemixCN is MIT licensed.</p></footer>
</body></html>`

describe('articleMarkdown', () => {
  it("writes an article's title, summary, headings, text, lists, tables and code, without the chrome, live examples or hidden text", () => {
    assert.equal(
      articleMarkdown(page, info),
      `---
title: "Field"
description: "Labels, hints and errors."
url: "https://remixcn.com/docs/components/field/"
---

# Field & Form

Labels, hints \\<and> errors.

## Usage

Wrap a \`Field\` around a **control**, as [Copy by hand](https://remixcn.com/docs/components/installation/#manual) and [the API](https://remixcn.com/docs/components/field/#api) say. Use \\*stars\\* and \\[brackets\\].

1. One \`\`a\`b\`\`
2. Two
   - Nested

\`\`\`\`tsx title="Usage"
import { Field } from './field.tsx'

<Field /> \`\`\`
\`\`\`\`

## Examples

### Demo

A field with a hint.

## API reference

### \`Field\`

| Prop | Description |
| --- | --- |
| \`orientation?\` | Stacks \`a \\| b\` or lines up. |

## Source and credits

Ported from [shadcn/ui](https://github.com/shadcn-ui/ui).
`,
    )
  })

  it("keeps an example's source and drops the View Code toggle that shows it", () => {
    let markdown = articleMarkdown(
      `<div data-docs-page=""><section data-docs-example="FieldDemo"><h3 id="example-demo">Demo</h3>
        <details data-docs-code=""><summary data-docs-code-toggle=""><pre aria-hidden="true">export function</pre><span><span>View Code</span><span>Hide Code</span><span> for FieldDemo</span></span></summary>
        <div data-slot="code-block"><div data-slot="code-block-header"><div data-slot="code-block-title">FieldDemo</div></div><pre><code>export function FieldDemo() {}</code></pre></div></details>
      </section></div>`,
      info,
    )
    assert.ok(
      markdown.endsWith('### Demo\n\n```tsx title="FieldDemo"\nexport function FieldDemo() {}\n```\n'),
      markdown,
    )
  })

  it("quotes a guide's callout, lists its task cards as links with their descriptions, and keeps a question with its answer", () => {
    let markdown = articleMarkdown(
      `<div data-docs-page=""><h2 id="setup">Setup</h2>
        <div data-slot="alert" role="note" data-docs-callout=""><div><p><strong>Note: </strong>Use <code>remix@3</code>.</p></div></div>
        <ul role="list" aria-label="Setups" data-docs-cards="">
          <li><a href="/docs/installation/#manual"><span data-docs-card-title="">Manual</span> <span data-docs-card-text="">Copy each file by hand.</span></a></li>
          <li><a href="../registry/faq/"><span data-docs-card-title="">FAQ</span><span data-docs-card-text="">Errors, *answered*.</span></a></li>
        </ul>
        <details data-docs-question=""><summary><span>How do I update?</span><svg aria-hidden="true"></svg></summary>
          <div><p>Run <code>add --dry-run</code>.</p><p>Then decide.</p></div></details>
      </div>`,
      info,
    )
    assert.ok(
      markdown.endsWith(
        `## Setup

> **Note:** Use \`remix@3\`.

- [Manual](https://remixcn.com/docs/installation/#manual): Copy each file by hand.
- [FAQ](https://remixcn.com/docs/components/registry/faq/): Errors, \\*answered\\*.

**How do I update?**

Run \`add --dry-run\`.

Then decide.
`,
      ),
      markdown,
    )
  })

  it("keeps a preview's examples, their navigation and their controls' labels, which an article leaves out, without the note for a page without scripting", () => {
    let html = `<body><main><h1>Button</h1><h2>Variants</h2><div data-docs-preview=""><div data-docs-canvas="" inert=""><div><button type="button">Send</button><button type="button">Outline</button></div><details><summary>More</summary><p>Hidden help</p></details><nav aria-label="breadcrumb"><ol><li><a href="#home">Home</a></li><li aria-hidden="true">/</li><li><span aria-current="page">Breadcrumb</span></li></ol></nav><nav hidden=""><a href="#gone">Gone</a></nav><ul><li><a href="#first-invoice"><div><strong>Your first invoice</strong><span>Write it in a minute.</span></div></a></li></ul><p><label>Name</label><label>Billing email</label></p></div><p data-docs-pending-note="">This example runs with JavaScript.</p></div></main></body>`
    let info = { title: 'Button', description: 'A preview.', url: 'https://remixcn.com/create/preview/button/' }
    let preview = pageMarkdown(html, info, 'body', { demos: true })
    assert.ok(preview.includes('\n## Variants\n\nSend Outline\n\nMore\n\nHidden help\n'), preview)
    assert.ok(
      preview.includes('\n1. [Home](https://remixcn.com/create/preview/button/#home)\n2. Breadcrumb\n'),
      preview,
    )
    assert.ok(
      preview.includes(
        '\n- [**Your first invoice** Write it in a minute.](https://remixcn.com/create/preview/button/#first-invoice)\n\nName Billing email\n',
      ),
      preview,
    )
    assert.ok(!preview.includes('runs with JavaScript') && !preview.includes('Gone'), preview)
    let article = pageMarkdown(html, info, 'body')
    assert.ok(!article.includes('Send') && !article.includes('More') && !article.includes('Home'), article)
  })

  it("reads a paragraph's shorter twin text instead of the text the page shows, and still skips other hidden text", () => {
    let markdown = articleMarkdown(
      `<div data-docs-page=""><p data-docs-page-only="">Copy each file, and skip a shared one you have.</p><p hidden="" data-docs-twin-only="">Copy each file, as <a href="/docs/installation/#manual">Manual</a> explains.</p><p hidden="">Gone</p></div>`,
      info,
    )
    assert.ok(
      markdown.endsWith('\n\nCopy each file, as [Manual](https://remixcn.com/docs/installation/#manual) explains.\n'),
      markdown,
    )
    assert.ok(!markdown.includes('skip a shared one') && !markdown.includes('Gone'), markdown)
  })

  it('writes only the front matter for a page without an article, such as the home page', () => {
    assert.equal(
      articleMarkdown('<main><div data-docs-landing=""><h1>RemixCN</h1></div></main>', info),
      `---
title: "Field"
description: "Labels, hints and errors."
url: "https://remixcn.com/docs/components/field/"
---
`,
    )
  })

  it('keeps a line break inside a paragraph as a hard break, and drops one that ends it', () => {
    let markdown = articleMarkdown('<div data-docs-page=""><p>Last<br>line<br></p><p>Ends in \\</p></div>', info)
    assert.ok(markdown.endsWith('\n\nLast\\\nline\n\nEnds in \\\\\n'), markdown)
  })

  it('escapes text that would start a heading, a list or a quote', () => {
    let markdown = articleMarkdown('<div data-docs-page=""><p># 1</p><p>- no</p><p>2. no</p><p>&gt; no</p></div>', info)
    assert.ok(markdown.endsWith('\\# 1\n\n\\- no\n\n2\\. no\n\n\\> no\n'), markdown)
  })
})

describe('fenceInfo', () => {
  it("names a code block's language from its title, and keeps the title", () => {
    assert.equal(fenceInfo('Terminal'), 'bash')
    assert.equal(fenceInfo('components.json'), 'json title="components.json"')
    assert.equal(fenceInfo('Claude Code: .mcp.json'), 'json title="Claude Code: .mcp.json"')
    assert.equal(fenceInfo('app/assets.ts'), 'ts title="app/assets.ts"')
    assert.equal(fenceInfo('ButtonWithIcons'), 'tsx title="ButtonWithIcons"')
    assert.equal(fenceInfo('shadcn --help'), 'text title="shadcn --help"')
    assert.equal(fenceInfo('LICENSE'), 'text title="LICENSE"')
  })

  it('takes the language the page colors the block in over its title', () => {
    assert.equal(fenceInfo('shadcn search --json', 'json'), 'json title="shadcn search --json"')
    assert.equal(fenceInfo('Install', 'bash'), 'bash title="Install"')
    assert.equal(fenceInfo('Terminal', 'bash'), 'bash')
  })
})

describe('the Markdown files', () => {
  it("serves a Markdown twin beside every page, preview and the not-found page, the docs alias, each item's files to copy, and no file for an unknown path", async () => {
    let site = await createDocsSite()
    let get = (url: string) => site.fetch(new Request(new URL(url, 'http://localhost')))
    try {
      assert.ok(site.files.includes(markdownHref('docs/components/button/')))
      assert.deepEqual(
        site.files.filter((url) => url.endsWith('.md')),
        [
          ...site.routes.map((route) => route.metadata.markdown),
          ...markdownAliases.map((alias) => alias.url),
          ...manualItems.map((item) => manualHref(item.name)),
        ],
      )
      assert.equal(new Set(site.routes.map((route) => route.metadata.markdown)).size, site.routes.length)
      assert.ok(articles.every((page) => site.files.includes(markdownHref(page.path))))

      let response = await get('/docs/components/button.md')
      assert.equal(response.status, 200)
      assert.equal(response.headers.get('content-type'), 'text/markdown; charset=utf-8')
      let button = await response.text()
      assert.ok(button.startsWith('---\ntitle: "Button"\n'))
      assert.ok(button.includes(`url: "${canonicalUrl('docs/components/button/')}"`))
      assert.ok(button.includes('\n# Button\n'))
      // The setup it needs comes first, then shadcn's command by name, the hand mapping, and the URL form.
      let order = [
        `(${canonicalUrl('docs/installation/#shadcn')})`,
        '\n```bash\nnpx shadcn@latest add @remixcn/button\n```\n',
        `If shadcn's CLI doesn't know \`@remixcn\`, [map it by hand](${canonicalUrl('docs/installation/#map-registry')}), or add the items by URL:`,
        '\n```bash\nnpx shadcn@latest add https://remixcn.com/r/button.json\n```\n',
      ].map((text) => button.indexOf(text))
      assert.ok(
        order.every((at) => at > -1),
        `${order}`,
      )
      assert.deepEqual(
        order,
        [...order].sort((a, b) => a - b),
      )
      // The mapping shadcn saves stays on the page, which the installation guide explains in full.
      assert.ok(!button.includes('registry directory'))
      let select = await (await get(markdownHref('docs/components/select/'))).text()
      assert.ok(select.includes('\n```bash\nnpx shadcn@latest add @remixcn/select @remixcn/field\n```\n'))
      assert.ok(button.includes('\n| Export | Description |\n| --- | --- |\n'))
      assert.ok(button.includes(`(${canonicalUrl('docs/installation/#manual')})`))
      assert.ok(!button.includes('Copy Page') && !button.includes('Next:') && !button.includes('On this page'))

      let installation = await (await get(markdownHref('docs/installation/'))).text()
      // A heading of a file the page shows, such as THIRD_PARTY_NOTICES.md under Manual, sits in its fence.
      let fence = ''
      let headings = installation.split('\n').filter((line) => {
        let marker = /^`{3,}/.exec(line)?.[0]
        if (marker && fence === '') fence = marker
        else if (marker && marker.length >= fence.length && line.trim() === marker) fence = ''
        else return fence === '' && /^#{1,6} /.test(line)
        return false
      })
      let article = findElement(parseHtml(await (await get(href('docs/installation/'))).text()), (element) =>
        element.attributes.has('data-docs-page'),
      )!
      let htmlHeadings: string[] = []
      let collect = (element: ElementNode) => {
        for (let child of element.children) {
          if (child.type !== 'element') continue
          let level = /^h([1-6])$/.exec(child.name)?.[1]
          if (level) htmlHeadings.push(`${'#'.repeat(Number(level))} ${textContent(child).trim()}`)
          else collect(child)
        }
      }
      collect(article)
      assert.ok(htmlHeadings.length > 5)
      assert.deepEqual(
        headings.map((heading) => heading.replace(/`/g, '')),
        htmlHeadings,
      )

      // Each block's fence names the language its page colors it in, and holds the code it shows.
      let fences = async (path: string) => {
        let markdown = await (await get(markdownHref(path))).text()
        return [...markdown.matchAll(/^(`{3,})(.*)\n([\s\S]*?)\n\1$/gm)].map((match) => `${match[2]}\n${match[3]}`)
      }
      let usage = (await fences('docs/components/button/')).find((fence) => fence.startsWith('tsx title="Usage"\n'))
      assert.ok(
        usage?.includes("from '../ui/button.tsx'") || usage?.includes('mix={button('),
        'the usage is a tsx fence',
      )
      assert.ok(
        (await fences('docs/cli/')).some((fence) => fence.startsWith('json title="components.json"\n"registries": {')),
      )
      assert.ok(!button.includes('remixcn add') && !button.includes('Needs the npm release'))
      assert.ok(
        (await fences('docs/mcp/')).some((fence) => fence.startsWith('toml title="Codex: ~/.codex/config.toml"\n')),
      )
      assert.ok(
        (await fences('docs/mcp/')).some((fence) => fence.startsWith('json title="tools/call: find Dialog"\n{')),
      )
      assert.ok(
        (await fences('blocks/sidebar/')).some((fence) =>
          fence.startsWith('bash\nnpx shadcn@latest add @remixcn/sidebar-'),
        ),
      )
      assert.ok((await fences('docs/registry/examples/')).some((fence) => fence.startsWith('js title="serve.mjs"\n')))
      assert.ok((await fences('docs/registry/examples/')).some((fence) => fence.startsWith('text title="LICENSE"\n')))

      assert.equal((await get('/docs/components/not-a-component.md')).status, 404)
      assert.equal((await get('/docs/components/button/index.md')).status, 404)
      assert.equal((await get('/docs/components/index.md')).status, 404)

      // Home's and the docs landing's twins are their folders' index.md, and the docs' earlier URL serves the same bytes.
      let home = await get('/index.md')
      assert.equal(home.headers.get('content-type'), 'text/markdown; charset=utf-8')
      assert.match(
        await home.text(),
        /^---\ntitle: "shadcn components for Remix V3"\n[\s\S]*\n# shadcn components for Remix V3\n/,
      )
      let docs = await (await get('/docs/index.md')).text()
      assert.equal(await (await get('/docs.md')).text(), docs)
      assert.ok(docs.includes('\n# Introduction\n'))

      // A preview twin reads the block it shows and says where it's documented.
      let preview = await (await get(markdownHref('blocks/view/login-01/'))).text()
      assert.ok(preview.startsWith('---\ntitle: "Login 01 block preview - RemixCN"\n'), preview)
      assert.ok(preview.includes('\n# Login to your account\n'), preview)
      let sidebar = await (await get(markdownHref('blocks/view/sidebar-07/'))).text()
      assert.ok(
        sidebar.includes('\n# Sidebar 07 block preview - RemixCN\n'),
        'a block without a heading of its own takes its title',
      )
      assert.ok(preview.includes(`(${publicUrl(markdownHref('blocks/login/'))})`), preview)
      assert.ok(preview.includes('npx shadcn@latest add @remixcn/login-01'), preview)
      assert.match(preview, /Password/)

      let gallery = await (await get(markdownHref('blocks/'))).text()
      assert.ok(
        gallery.includes(
          `[Browse Blocks](${canonicalUrl('blocks/')}#blocks) [View Components](${canonicalUrl('docs/components/')})`,
        ),
        "the hero's two links stay apart",
      )

      let notFound = await (await get('/404.md')).text()
      assert.ok(notFound.includes('\n# Page not found\n'))
      assert.ok(notFound.includes(`[Browse the components](${canonicalUrl('docs/components/')})`))
    } finally {
      await site.close()
    }
  })

  it('reads each twin from the page the site serves, rendering each page once for its twin, the search index and its readers', async () => {
    let site = await createDocsSite()
    let get = async (url: string, status = 200) => {
      let response = await site.fetch(new Request(new URL(url, 'http://localhost')))
      assert.equal(response.status, status, url)
      return response.text()
    }
    try {
      // Each render names its client entries and their parts anew, so a page rendered twice differs.
      let button = href('docs/components/button/')
      let preview = href('blocks/view/sidebar-07/')
      let twin = await get(markdownHref('docs/components/button/'))
      await get(searchIndexUrl)
      await get(markdownHref('blocks/view/sidebar-07/'))
      await get('/404.md')
      let page = await get(button)
      assert.equal(await get(button), page)
      let route = site.routes.find((candidate) => candidate.url === button)!
      assert.equal(
        twin,
        pageMarkdown(
          page,
          { title: route.page!.title, description: route.page!.summary, url: route.metadata.url },
          'article',
        ),
      )
      let block = await get(preview)
      assert.match(block, /data-slot="sidebar-container"[^>]* id="/, 'the preview names its parts')
      assert.equal(await get(preview), block)
      assert.equal(await get('/404.html', 404), await get('/not-a-page/', 404))
    } finally {
      await site.close()
    }
  })

  it('gives later readers the whole page and its twin when a reader cancels while the page renders', async () => {
    let site = await createDocsSite()
    let url = new URL(href('docs/components/card/'), 'http://localhost')
    try {
      let reader = new AbortController()
      let canceled = site.fetch(new Request(url, { signal: reader.signal }))
      reader.abort()
      await canceled.then(
        (response) => response.text(),
        () => undefined,
      )

      let response = await site.fetch(new Request(url))
      assert.equal(response.status, 200)
      let page = await response.text()
      assert.match(page, /data-docs-page[\s\S]*<\/html>\s*(<!--[^>]*-->)?$/)
      let twin = await (await site.fetch(new Request(new URL(markdownHref('docs/components/card/'), url)))).text()
      assert.ok(twin.includes('\n# Card\n'), twin.slice(0, 300))
    } finally {
      await site.close()
    }
  })
})
