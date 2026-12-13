import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readModuleApi } from '../api.ts'
import { mixinRows, snippets } from './mixins.tsx'

interface RegistryItem {
  name: string
  files: Array<{ path: string }>
}

const registry: { items: RegistryItem[] } = JSON.parse(
  readFileSync(new URL('../../../../registry.json', import.meta.url), 'utf8'),
)

/** The option names a documented call passes, such as `open` and `onDismiss` in `dismissableLayer({ open, onDismiss })`. */
function optionNames(call: string): string[] {
  let options = /\(\{(.*)\}\)$/.exec(call)
  return options ? options[1].split(',').map((option) => option.split(':')[0].trim()) : []
}

describe('the mixins reference (#1178)', () => {
  it('names each export as the registry item that ships its file exports it', () => {
    for (let row of mixinRows) {
      let item = registry.items.find((candidate) => candidate.name === row.item)
      assert.ok(item, `registry.json ships no item ${row.item}`)
      assert.deepEqual(
        item.files.map((file) => file.path),
        [row.file],
        `${row.item} ships ${row.file}`,
      )

      let api = readModuleApi(row.file)
      let found =
        row.kind === 'mixin'
          ? api.mixins.find((mixin) => mixin.name === row.name)
          : row.kind === 'function'
            ? api.functions.find((fn) => fn.name === row.name)
            : api.parts.find((part) => part.name === row.name)
      assert.ok(found, `${row.file} exports no ${row.kind} ${row.name}`)
      assert.ok(row.call.includes(row.name), `${row.name}'s call names it`)
    }
  })

  it("shows each mixin's call with options its source takes, every required one included, on the element it declares", () => {
    for (let row of mixinRows.filter((candidate) => candidate.kind === 'mixin')) {
      let mixin = readModuleApi(row.file).mixins.find((candidate) => candidate.name === row.name)!
      assert.equal(mixin.host, row.element, `${row.name} attaches to ${mixin.host}`)

      let passed = optionNames(row.call)
      let members = mixin.options?.members ?? []
      for (let name of passed) {
        assert.ok(
          members.some((member) => member.name === name),
          `${row.name} takes no option ${name}`,
        )
      }
      for (let member of members.filter((candidate) => !candidate.optional)) {
        assert.ok(passed.includes(member.name), `${row.call} leaves out the required ${member.name}`)
      }
    }
  })

  it('passes what each host needs: items as a function for an input, and the popup for the safe path', () => {
    let row = (name: string) => mixinRows.find((candidate) => candidate.name === name)!
    // A selector string finds items only inside the host (composite.ts), and an input holds none.
    assert.match(row('activeDescendant').host, /input/)
    assert.match(row('activeDescendant').call, /items: \(\) =>/)
    // hover-intent.ts bridges the gap only to the element popup returns.
    assert.match(row('hoverIntent').does, /gap/)
    assert.ok(optionNames(row('hoverIntent').call).includes('popup'))
  })

  it('installs items that ship the mixins its usage imports', () => {
    let added = snippets.install.code.match(/@remixcn\/[a-z-]+/g)!.map((address) => address.slice('@remixcn/'.length))
    let imported = [...snippets.usage.code.matchAll(/\.\.\/lib\/([a-z-]+)\.ts/g)].map((match) => match[1])
    assert.deepEqual(added.sort(), imported.sort())
    for (let name of imported) {
      assert.ok(
        mixinRows.some((row) => row.item === name),
        `the reference lists ${name}`,
      )
    }
  })
})
