import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { defaultPreset, encodePreset, updatePreset } from '../../../../packages/cli/src/preset.ts'
import { resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'
import { presetStyleSheet } from './create-state.ts'
import { applyModes, getCodeOutput, packageManagers } from './create-get-code.ts'

const setup = { remixVersion: '3.3.0', cli: 'git clone https://example.com/remixcn.git', run: 'node "$REMIXCN"' }

function violet() {
  let applied = updatePreset(defaultPreset, { theme: 'violet', font: 'figtree' })
  assert.ok(applied.ok)
  return applied.config
}

describe('Get Code’s output', () => {
  it('sets up a new Remix app with the preset in every package manager, with its own runner and install', () => {
    let config = violet()
    let code = encodePreset(config)
    let { newProject } = getCodeOutput(setup, config)

    assert.deepEqual(
      newProject.map((command) => command.code),
      [
        `npx remix@3.3.0 new my-app && cd my-app && npm install && node "$REMIXCN" init --preset ${code}`,
        `pnpm dlx remix@3.3.0 new my-app && cd my-app && pnpm install && node "$REMIXCN" init --preset ${code}`,
        `yarn dlx remix@3.3.0 new my-app && cd my-app && yarn install && node "$REMIXCN" init --preset ${code}`,
        `bunx remix@3.3.0 new my-app && cd my-app && bun install && node "$REMIXCN" init --preset ${code}`,
      ],
    )
    assert.deepEqual(
      newProject.map((command) => command.id),
      packageManagers.map((manager) => manager.id),
    )
  })

  it('applies the full preset, its theme or its fonts to an existing app', () => {
    let config = violet()
    let code = encodePreset(config)
    assert.deepEqual(getCodeOutput(setup, config).apply, {
      full: `node "$REMIXCN" apply --preset ${code}`,
      theme: `node "$REMIXCN" apply --preset ${code} --only theme`,
      font: `node "$REMIXCN" apply --preset ${code} --only font`,
    })
    assert.deepEqual(
      applyModes.map((mode) => mode.title),
      ['Full preset', 'Theme only', 'Fonts only'],
    )
  })

  it('gives the theme CSS the preview frame applies for the same preset', () => {
    let config = violet()
    let { theme } = getCodeOutput(setup, config)
    assert.equal(theme, presetStyleSheet(resolvePreset(config)))
    assert.notEqual(theme, getCodeOutput(setup, defaultPreset).theme)
  })
})
