import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readModuleApi } from '../../api.ts'
import { usage } from './reasoning.tsx'

describe("Reasoning's page", () => {
  it('shows the usage that test/fixtures/thinking/usage.tsx runs in the browser, after its install note', () => {
    let fixture = readFileSync(new URL('../../../../../test/fixtures/thinking/usage.tsx', import.meta.url), 'utf8')
    assert.equal(usage.replace(/^\/\/ npx .*\n/, ''), fixture.replace(/\n$/, ''))
  })

  it('documents reasoning() with its options and both roles, with their hosts and options', () => {
    let reasoning = readModuleApi('registry/examples/reasoning.tsx').namespaces.find(
      (entry) => entry.name === 'reasoning',
    )
    assert.equal(reasoning?.call?.host, 'HTMLElement')
    assert.deepEqual(
      reasoning?.call?.options?.members.map((member) => member.name),
      ['streaming', 'announce'],
    )
    assert.deepEqual(
      reasoning?.roles.map((role) => [role.name, role.mixin?.host, role.mixin?.args.map((arg) => arg.name)]),
      [
        ['trigger', 'HTMLButtonElement', ['options']],
        ['content', 'HTMLElement', []],
      ],
    )
  })
})
