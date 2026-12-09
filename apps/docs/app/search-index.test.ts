import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { createDocsSite } from './router.tsx'
import { readArticle } from './search-index.ts'
import type { SearchIndex } from './public/search-match.ts'
import { searchEntries } from './pages.ts'
import { href, searchIndexUrl } from './site.ts'

const page = `<!doctype html><html><head><title>X</title><script>let a = '<h2 id="no">'</script></head><body>
<header data-docs-header=""><button>Search the docs…</button></header>
<nav id="docs-navigation"><a href="/x/">Button</a></nav>
<main id="main-content"><div data-docs-page="">
  <header><nav aria-label="breadcrumb"><a>Docs</a></nav><h1>Field &amp; Form</h1><p>Labels, hints &lt;and&gt; errors.</p></header>
  <nav data-docs-toc=""><p>On this page</p><a href="#usage">Usage</a></nav>
  <div data-docs-content="">
    <section aria-labelledby="usage"><h2 id="usage">Usage</h2>
      <p>Wrap a <code>Field</code> around a control.</p><ul><li>One</li><li>Two</li></ul>
      <div data-slot="code-block"><pre><code>import { Field } from './field.tsx'</code></pre></div>
    </section>
    <section aria-labelledby="examples"><h2 id="examples">Examples</h2>
      <section data-docs-example="FieldDemo"><h3 id="example-demo">Demo <span aria-hidden="true">#</span></h3>
        <p>A field with a hint.</p>
        <div data-docs-preview=""><div data-docs-canvas="" inert><label>Email</label><input></div><p>This example runs with JavaScript.</p></div>
      </section>
    </section>
    <div role="tabpanel" hidden><p>Hidden panel text</p></div>
    <section aria-labelledby="credits" data-docs-unsearched=""><h2 id="credits">Source and credits</h2><p>Ported from shadcn/ui.</p></section>
    <svg><title>icon</title><path d="M0"></path></svg><p>Last<br>line&#39;s &#x2014; end</p>
  </div>
</div></main>
<footer data-docs-footer=""><p>RemixCN is MIT licensed.</p></footer>
</body></html>`

describe('readArticle', () => {
  it("groups a page's readable text under its headings, without the chrome, code, examples, hidden text or credits", () => {
    assert.deepEqual(readArticle(page), [
      { id: '', heading: 'Field & Form', text: 'Labels, hints <and> errors.' },
      { id: 'usage', heading: 'Usage', text: 'Wrap a Field around a control. One Two' },
      { id: 'examples', heading: 'Examples', text: '' },
      { id: 'example-demo', heading: 'Demo', text: "A field with a hint. Last line's — end" },
    ])
  })

  it("leaves a View Code toggle's labels out and keeps the text around it", () => {
    let html = `<div data-docs-page=""><h1>Button</h1>
      <section data-docs-example="ButtonDemo"><h3 id="example-demo">Demo</h3>
        <p>An outline button beside an icon button.</p>
        <details data-docs-code=""><summary data-docs-code-toggle=""><pre aria-hidden="true">export function</pre><span data-docs-code-label=""><span>View Code</span><span>Hide Code</span><span> for ButtonDemo</span></span></summary>
        <div data-slot="code-block"><pre><code>export function ButtonDemo() {}</code></pre></div></details>
        <p>Its icon button names its action.</p>
      </section></div>`
    assert.deepEqual(readArticle(html), [
      { id: '', heading: 'Button', text: '' },
      {
        id: 'example-demo',
        heading: 'Demo',
        text: 'An outline button beside an icon button. Its icon button names its action.',
      },
    ])
  })

  it('reads nothing from a page without an article, such as the home page', () => {
    assert.deepEqual(readArticle('<main><div data-docs-landing=""><h1>RemixCN</h1><p>Hi</p></div></main>'), [])
  })
})

describe('the search index', () => {
  it('lists every page the search lists, in order, with the text the site renders under its headings', async () => {
    let site = await createDocsSite()
    try {
      let response = await site.fetch(new Request(new URL(searchIndexUrl, 'http://localhost')))
      assert.equal(response.status, 200)
      assert.match(response.headers.get('content-type') ?? '', /^application\/json/)
      let index = (await response.json()) as SearchIndex

      assert.deepEqual(
        index.pages.map((page) => [page.title, page.href, page.group]),
        searchEntries.map((entry) => [entry.title, entry.href, entry.group]),
      )
      let installation = index.pages.find((page) => page.href === href('docs/installation/'))!
      assert.equal(installation.sections[0]?.heading, 'Installation')
      assert.doesNotMatch(installation.sections[0]?.text ?? '', /Previous|Next/, "the title's page links stay out")
      assert.ok(installation.sections.some((section) => section.id === 'manual' && section.text.length > 100))
      let button = index.pages.find((page) => page.href === href('docs/components/button/'))!
      let install = button.sections.find((section) => section.id === 'installation-command')
      assert.ok(install?.text.includes('components.json'), 'inline code stays in')
      assert.ok(!install?.text.includes('add @remixcn/button'), 'code blocks stay out')
      let manual = button.sections.find((section) => section.id === 'installation-manual')
      assert.ok(manual?.text.includes('remix/component'), "the Manual panel's text is its own section")
      assert.ok(!manual?.text.includes('export function Button'), 'the files it shows stay out')
      assert.ok(!button.sections.some((section) => section.id === 'credits'))
      // Regression: the View Code toggle's labels were indexed in 89 articles; https://github.com/janhesters/remixcn/pull/210#pullrequestreview-6148123354
      let labeled = index.pages.flatMap((page) =>
        page.sections
          .filter((section) => /View Code ?Hide Code|Hide Code for /.test(section.text))
          .map((section) => `${page.href}#${section.id}`),
      )
      assert.deepEqual(labeled, [], "a source disclosure's toggle stays out")
      assert.equal(
        button.sections.find((section) => section.id === 'example-demo')?.text,
        'An outline button beside an icon button.',
        "an example's description stays in",
      )
      assert.ok(
        button.sections
          .find((section) => section.id === 'examples')
          ?.text.includes("View Code shows an example's source."),
        'text that names the toggle stays in',
      )
    } finally {
      await site.close()
    }
  })
})
