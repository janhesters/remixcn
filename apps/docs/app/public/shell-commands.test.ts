import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { shadcnAddCommand, shadcnPackage, shadcnRun, shadcnRunner } from '../install.ts'
import { addItems, heredoc, runPackage, writeFileCommand } from './shell-commands.ts'

describe('shell commands', () => {
  it('starts a package with any runner, so the guide and each package manager in Create share one format', () => {
    assert.equal(runPackage('pnpm dlx', 'shadcn@latest', 'list', '@remixcn'), 'pnpm dlx shadcn@latest list @remixcn')
    assert.equal(
      addItems('bunx', 'shadcn@latest', ['@remixcn/icons-lucide']),
      'bunx shadcn@latest add @remixcn/icons-lucide',
    )
    assert.equal(shadcnRun, runPackage(shadcnRunner, shadcnPackage))
    assert.equal(
      shadcnAddCommand(['select', 'field']),
      addItems(shadcnRunner, shadcnPackage, ['@remixcn/select', '@remixcn/field']),
    )
  })

  it('writes a file byte for byte, ending in one newline, without the shell expanding its content', () => {
    let app = mkdtempSync(join(tmpdir(), 'shell-commands-'))
    try {
      for (let content of ['$HOME `pwd` \\n "quoted"\n', 'no newline at the end', 'two lines\n\n']) {
        let ran = spawnSync('sh', ['-c', writeFileCommand('out.txt', content)], {
          cwd: app,
          encoding: 'utf8',
        })
        assert.equal(ran.status, 0, ran.stderr)
        assert.equal(readFileSync(join(app, 'out.txt'), 'utf8'), content.endsWith('\n') ? content : `${content}\n`)
      }
      assert.equal(heredoc("cat > a <<'EOF'", 'x'), "cat > a <<'EOF'\nx\nEOF")
    } finally {
      rmSync(app, { recursive: true, force: true })
    }
  })
})
