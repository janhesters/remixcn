import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { snippets } from './rtl.tsx'

const fixture = readFileSync(new URL('../../../../test/fixtures/rtl/page.tsx', import.meta.url), 'utf8')
  .split('\n')
  .map((line) => line.trim())

/** The snippet's code lines, without imports, which the fixture combines, and the parts it leaves to the reader. */
function codeLines(snippet: string) {
  return snippet
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && !line.startsWith('import ') && !line.includes('…'))
}

/** Whether the lines appear in the fixture in the same order, one right after the other or with other lines between. */
function followsInOrder(lines: string[]) {
  let at = 0
  for (let line of lines) {
    at = fixture.indexOf(line, at)
    if (at === -1) return false
    at += 1
  }
  return true
}

describe('the right-to-left guide', () => {
  for (let [name, snippet] of Object.entries(snippets)) {
    if (snippet.file === 'Terminal') continue
    it(`shows the ${name} code the right-to-left pages run`, () => {
      assert.ok(followsInOrder(codeLines(snippet.code)), `test/fixtures/rtl/page.tsx doesn't follow:\n${snippet.code}`)
    })
  }
})
