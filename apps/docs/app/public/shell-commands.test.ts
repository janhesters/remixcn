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

  it('adds a newline only to content that lacks one, keeps every trailing newline, and expands nothing', () => {
    let app = mkdtempSync(join(tmpdir(), 'shell-commands-'))
    try {
      for (let [content, written] of [
        ['$HOME `pwd` \\n "quoted"\n', '$HOME `pwd` \\n "quoted"\n'],
        ['no newline at the end', 'no newline at the end\n'],
        ['two newlines at the end\n\n', 'two newlines at the end\n\n'],
      ]) {
        let ran = spawnSync('sh', ['-c', writeFileCommand('out.txt', content!)], { cwd: app, encoding: 'utf8' })
        assert.equal(ran.status, 0, ran.stderr)
        assert.equal(readFileSync(join(app, 'out.txt'), 'utf8'), written)
      }
      assert.equal(heredoc("cat > a <<'EOF'", 'x'), "cat > a <<'EOF'\nx\nEOF")
    } finally {
      rmSync(app, { recursive: true, force: true })
    }
  })

  it("writes the content after an opener that the rest of its line follows, as Create's existing-app steps place a file", () => {
    let app = mkdtempSync(join(tmpdir(), 'shell-commands-'))
    try {
      let ran = spawnSync('sh', ['-c', heredoc("cat > out.txt <<'EOF' && echo placed", ':root { --x: $y; }\n\n')], {
        cwd: app,
        encoding: 'utf8',
      })
      assert.equal(ran.status, 0, ran.stderr)
      assert.equal(ran.stdout, 'placed\n')
      assert.equal(readFileSync(join(app, 'out.txt'), 'utf8'), ':root { --x: $y; }\n\n')
    } finally {
      rmSync(app, { recursive: true, force: true })
    }
  })
})
