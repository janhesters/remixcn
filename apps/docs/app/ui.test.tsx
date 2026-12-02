import * as assert from 'remix/assert'
import { renderToStream } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { findElement, parseHtml, textContent } from './html.ts'
import { Snippet } from './ui.tsx'

// Resolves client entries as the render middleware does, so the props travel
// to the browser in the page's JSON, as they do on the site.
async function render(node: JSX.Element) {
  let stream = renderToStream(node, {
    resolveClientEntry: (entryId, component) => ({
      href: `/assets/${entryId.split('#')[0]!.split('/').at(-1)}`,
      exportName: entryId.split('#')[1] || component.name,
    }),
  })
  return new Response(stream).text()
}

const hostile = '</script><script>window.pwned = true</script>\n<img src=x onerror="alert(1)">\n<!-- -->&amp;'

describe('Snippet', () => {
  for (let language of ['text', 'tsx', 'bash'] as const) {
    it(`renders hostile code as text, ${language === 'text' ? 'plain' : `colored as ${language}`}, and keeps it exactly`, async () => {
      let html = await render(
        <html>
          <body>
            <Snippet title="Untrusted" code={hostile} label="the untrusted code" language={language} />
          </body>
        </html>,
      )

      assert.doesNotMatch(html, /<script>window\.pwned/)
      assert.doesNotMatch(html, /<img src=x/)
      let code = findElement(parseHtml(html), (element) => element.name === 'code')
      assert.ok(code, 'the pane shows the code')
      assert.equal(textContent(code), hostile)
      assert.equal(
        findElement(code, (element) => element.attributes.has('data-tone')) !== undefined,
        language !== 'text',
      )

      let data = /<script type="application\/json" id="rmx-data">([\s\S]*?)<\/script>/.exec(html)?.[1]
      assert.ok(data, 'the page carries the copy button')
      assert.ok(!data.includes('pwned'), 'the copy button copies the shown text, so its props leave the code out')
    })
  }
})
