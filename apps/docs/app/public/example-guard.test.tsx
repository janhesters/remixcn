import * as assert from 'remix/assert'
import { renderToStream } from 'remix/component/server'
import { describe, it } from 'remix/test'

import * as badgeExamples from '../../../../registry/examples/badge-example.tsx'
import * as buttonExamples from '../../../../registry/examples/button-example.tsx'
import { tags } from '../../../../test/html.ts'
import { ExamplePreview } from '../ui.tsx'
import { examplePreviewEntry } from './example-guard.tsx'
import { previewExport } from './preview-entry.ts'

async function render(node: JSX.Element) {
  let stream = renderToStream(node, {
    resolveClientEntry: (entryId, component) => ({
      href: `/assets/${entryId.split('#')[0]!.split('/').at(-1)}`,
      exportName: entryId.split('#')[1] || component.name,
    }),
  })
  return new Response(stream).text()
}

const badgeUrl = new URL('../../../../registry/examples/badge-example.tsx', import.meta.url).href
const buttonUrl = new URL('../../../../registry/examples/button-example.tsx', import.meta.url).href

describe('examplePreviewEntry', () => {
  it('gives each example module one entry, named by the module and previewExport', () => {
    let Entry = examplePreviewEntry(badgeExamples, badgeUrl)
    assert.equal(examplePreviewEntry(badgeExamples, badgeUrl), Entry)
    assert.notEqual(examplePreviewEntry(buttonExamples, buttonUrl), Entry)
    assert.equal((Entry as unknown as { $entryId: string }).$entryId, `${badgeUrl}#${previewExport}`)
  })

  it("renders a plain example inert in its module's preview entry, with nothing in its props that hydration would refuse", async () => {
    let html = await render(
      <ExamplePreview
        module={badgeExamples}
        file="registry/examples/badge-example.tsx"
        name="BadgeDemo"
        note="This example runs with JavaScript."
      />,
    )

    let preview = tags(html).find((tag) => tag.attributes.has('data-docs-preview'))!
    assert.ok(preview.attributes.has('data-pending'), html)
    assert.ok(preview.attributes.has('data-portal-container'), html)
    let canvas = tags(html).find((tag) => tag.attributes.has('data-docs-canvas'))!
    assert.ok(canvas.attributes.has('inert'), html)
    assert.match(html, /data-slot="badge"/)
    assert.match(html, /This example runs with JavaScript\./)
    assert.ok(tags(html, 'p').some((tag) => tag.attributes.get('role') === 'status'))
    assert.match(
      html,
      /"exportName":"DocsExamplePreview","moduleUrl":"\/assets\/badge-example\.tsx[^"]*","props":\{"example":"BadgeDemo"/,
    )
    // Regression: a plain example passed as an entry's child serialized its mixins as unserializable,
    // which throws once the entry hydrates; https://github.com/janhesters/remixcn/issues/1425#issuecomment-7893155376
    assert.doesNotMatch(html, /"\$rmxMixin":null/)
  })

  it("runs an example that is a client entry inside the guard's own entry, where it still hydrates on its own", async () => {
    let html = await render(
      <ExamplePreview
        module={buttonExamples}
        file="registry/examples/button-example.tsx"
        name="ButtonForm"
        props={{ action: '/invoices/reminders', draftAction: '/invoices/drafts' }}
      />,
    )

    assert.equal(html.match(/<!-- rmx:h:/g)?.length, 2, 'the preview and the example each hydrate')
    assert.match(html, /"exportName":"GuardedExample","moduleUrl":"\/assets\/example-guard\.tsx[^"]*"/)
    assert.match(html, /"exportName":"ButtonForm","moduleUrl":"\/assets\/button-example\.tsx[^"]*"/)
    assert.doesNotMatch(html, /DocsExamplePreview/)
    let canvas = tags(html).find((tag) => tag.attributes.has('data-docs-canvas'))!
    assert.ok(canvas.attributes.has('inert'), html)
    assert.match(html, /action="\/invoices\/reminders"/)
    assert.doesNotMatch(html, /"\$rmxMixin":null/)
  })
})
