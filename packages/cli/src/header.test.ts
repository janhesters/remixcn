import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { checkSourceHeader, onlyHeaderMoved } from './header.ts'
import { homepage, previousHomepages } from './homepage.ts'

const [earlier] = previousHomepages
const license = 'License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md'
const copyright = 'Copyright (c) 2026 Jan Hesters. MIT License.'
const body = "export function cx(...names: string[]) {\n  return names.join(' ')\n}\n"
const lineHeader = (site: string, lines = [copyright, 'Adapted from shadcn/ui.', license]) =>
  [`RemixCN Class names: ${site}`, ...lines].map((line) => `// ${line}\n`).join('')
const blockHeader = (site: string, lines = [copyright, license]) =>
  `/*\n${[`RemixCN Theme: ${site}`, ...lines].map((line) => ` * ${line}\n`).join('')} */\n`

describe('onlyHeaderMoved', () => {
  it('refreshes a complete line or block header that names the earlier site', () => {
    assert.equal(onlyHeaderMoved(lineHeader(earlier) + body, lineHeader(homepage) + body), true)
    assert.equal(onlyHeaderMoved(blockHeader(earlier) + ':root {}\n', blockHeader(homepage) + ':root {}\n'), true)
  })

  it('keeps an edit to the body of a file whose header names the earlier site', () => {
    assert.equal(onlyHeaderMoved(lineHeader(earlier) + body + '// mine\n', lineHeader(homepage) + body), false)
    assert.equal(
      onlyHeaderMoved(blockHeader(earlier) + ':root { --radius: 0 }\n', blockHeader(homepage) + ':root {}\n'),
      false,
    )
  })

  it('keeps a changed URL in the body of a file without the header', () => {
    let next = `export const docs = '${homepage}'\n`
    assert.equal(onlyHeaderMoved(`export const docs = '${earlier}'\n`, next), false)
    assert.equal(
      onlyHeaderMoved(`// Docs: ${earlier}\nexport const docs = 1\n`, `// Docs: ${homepage}\nexport const docs = 1\n`),
      false,
    )
  })

  it('keeps a changed URL in the body below the header', () => {
    let next = `${lineHeader(homepage)}export const docs = '${homepage}'\n`
    assert.equal(onlyHeaderMoved(`${lineHeader(homepage)}export const docs = '${earlier}'\n`, next), false)
    assert.equal(onlyHeaderMoved(`${lineHeader(earlier)}export const docs = '${earlier}'\n`, next), false)
    assert.equal(onlyHeaderMoved(`${lineHeader(earlier)}export const docs = '${homepage}'\n`, next), true)
  })

  it('keeps a changed URL in a leading comment the header contract rejects', () => {
    for (let lines of [[copyright], [license], ['Copyright (c) 2025 Someone.', license], [copyright, 'License: MIT']]) {
      assert.equal(onlyHeaderMoved(lineHeader(earlier, lines) + body, lineHeader(homepage, lines) + body), false)
      assert.equal(onlyHeaderMoved(blockHeader(earlier, lines) + body, blockHeader(homepage, lines) + body), false)
    }
    assert.equal(onlyHeaderMoved(lineHeader(earlier, []) + body, lineHeader(homepage, []) + body), false)
  })
})

describe('checkSourceHeader', () => {
  it('accepts a complete line or block header', () => {
    assert.deepEqual(checkSourceHeader(lineHeader(homepage) + body, 'Class names'), [])
    assert.deepEqual(checkSourceHeader(blockHeader(homepage) + ':root {}\n', 'Theme'), [])
  })

  it('refuses a block header without its closing delimiter', () => {
    let unclosed = blockHeader(homepage).replace(/ \*\/\n$/, '')
    assert.deepEqual(checkSourceHeader(unclosed, 'Theme'), [
      'must start with the installed-source header from SOURCES.md',
    ])
    assert.equal(onlyHeaderMoved(blockHeader(earlier).replace(/ \*\/\n$/, ''), unclosed), false)
  })
})
