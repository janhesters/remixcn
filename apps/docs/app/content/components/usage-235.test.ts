import * as assert from 'remix/assert'
import * as component from 'remix/component'
import { describe, it } from 'remix/test'

import { componentPages } from '../components.tsx'

const batch = ['accordion', 'alert', 'alert-dialog', 'aspect-ratio']

function importedNames(usage: string): Set<string> {
  let names = [...usage.matchAll(/import\s*\{([^}]*)\}\s*from/g)].flatMap((match) =>
    match[1]!
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean),
  )
  return new Set(names)
}

function usageOf(name: string) {
  let page = componentPages.find((candidate) => candidate.reference?.name === name)
  assert.ok(page, `No component page for ${name}`)
  return page.reference!
}

describe("#235's usage snippets", () => {
  it('import every component and remix/component function they use', () => {
    let runtime = new Set(Object.keys(component))
    for (let name of batch) {
      let { usage } = usageOf(name)
      let imported = importedNames(usage)
      let tags = [...usage.matchAll(/<([A-Z]\w*)/g)].map((match) => match[1]!)
      let calls = [...usage.matchAll(/\b([a-z]\w*)\(/g)].map((match) => match[1]!).filter((call) => runtime.has(call))
      for (let used of new Set([...tags, ...calls])) {
        assert.ok(imported.has(used), `${name}'s usage uses ${used} without importing it`)
      }
    }
  })

  it("name the Button that Alert's usage imports in its install command", () => {
    assert.deepEqual(usageOf('alert').installs, ['alert', 'button'])
  })
})
