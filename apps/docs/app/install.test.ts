import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { json, packageImports, rewriteOption, setupCommands, shadcnComponentsJson } from './install.ts'

const consumerApp = fileURLToPath(new URL('../../../test/fixtures/consumer-app/', import.meta.url))

describe('the setup commands', () => {
  it("write components.json, the #remixcn/ imports and tsconfig.json in a remix new app's root, as the guide's steps do by hand", () => {
    let app = mkdtempSync(join(tmpdir(), 'setup-commands-'))
    try {
      for (let file of ['package.json', 'tsconfig.json']) copyFileSync(join(consumerApp, file), join(app, file))
      let pkg = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'))
      assert.equal(JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8')).compilerOptions[rewriteOption], true)

      for (let command of setupCommands) {
        let ran = spawnSync('sh', ['-c', command], { cwd: app, encoding: 'utf8' })
        assert.equal(ran.status, 0, `${command}\n${ran.stdout}${ran.stderr}`)
      }

      let written = readFileSync(join(app, 'components.json'), 'utf8')
      assert.equal(written, `${json(shadcnComponentsJson)}\n`)
      assert.deepEqual(JSON.parse(written), shadcnComponentsJson)
      assert.deepEqual(JSON.parse(readFileSync(join(app, 'package.json'), 'utf8')), {
        ...pkg,
        imports: packageImports,
      })
      let tsconfig = JSON.parse(readFileSync(join(app, 'tsconfig.json'), 'utf8'))
      assert.equal(rewriteOption in tsconfig.compilerOptions, false)
      assert.equal(tsconfig.compilerOptions.jsxImportSource, 'remix/component')
    } finally {
      rmSync(app, { recursive: true, force: true })
    }
  })
})
