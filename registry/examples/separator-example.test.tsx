import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { RemixNode } from 'remix/component'

import catalog from '../catalog.json' with { type: 'json' }
import * as examples from './separator-example.tsx'

/** Each Separator's role, aria-orientation and data-orientation, in the order they render. */
async function separators(node: RemixNode) {
  let html = await renderToString(node)
  return [...html.matchAll(/<div\s[^>]*data-slot="separator"[^>]*>/g)].map(([tag]) => {
    let read = (name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]
    return { role: read('role'), aria: read('aria-orientation'), data: read('data-orientation') }
  })
}

function assertBaseUiRoles(found: Awaited<ReturnType<typeof separators>>, where: string) {
  assert.ok(found.length > 0, `${where} renders a separator`)
  for (let separator of found) {
    assert.deepEqual(separator, { role: 'separator', aria: separator.data, data: separator.data }, where)
  }
}

describe("Separator's callers", () => {
  it("render every example's line as Base UI does: a separator with its orientation", async () => {
    for (let [name, Example] of Object.entries(examples)) {
      assertBaseUiRoles(await separators(<Example />), name)
    }
  })

  it('render the lines of every block that uses Separator as Base UI does, as upstream blocks do', async () => {
    let blocks = catalog.blocks.items.filter((block) => block.dependsOn.includes('separator'))
    assert.ok(blocks.length > 0)
    for (let block of blocks) {
      let { Page } = await import(`../blocks/${block.name}/page.tsx`)
      assertBaseUiRoles(await separators(<Page />), block.name)
    }
  })
})
