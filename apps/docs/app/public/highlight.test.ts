import { readdirSync, readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { highlight, tokenize } from './highlight.ts'

const examples = new URL('../../../../registry/examples/', import.meta.url)

/** The code with each colored piece marked, such as `[keyword:let] x`. */
function marked(code: string) {
  return tokenize(code)
    .map((token) => (token.tone ? `[${token.tone}:${token.text}]` : token.text))
    .join('')
}

describe('highlight', () => {
  it('keeps the code exactly, for every example file the docs show', () => {
    for (let file of readdirSync(examples).filter((name) => name.endsWith('.tsx') && !name.includes('.test.'))) {
      let code = readFileSync(new URL(file, examples), 'utf8')
      assert.equal(
        highlight(code)
          .map((token) => token.text)
          .join(''),
        code,
        file,
      )
    }
  })

  it('colors comments, strings, keywords, numbers and called names', () => {
    assert.equal(
      marked("// Totals\nlet total = sum([1, 2.5], 'EUR')"),
      "[comment:// Totals]\n[keyword:let] total = [name:sum]([[number:1], [number:2.5]], [string:'EUR'])",
    )
  })

  it('colors JSX tags and attributes, and leaves the words of JSX text plain', () => {
    assert.equal(
      marked('return <Button type="submit" mix={outline}>Send for review</Button>'),
      '[keyword:return] <[tag:Button] [attribute:type]=[string:"submit"] [attribute:mix]={outline}>Send for review</[tag:Button]>',
    )
  })

  it('reads a type argument as code, not as a tag', () => {
    assert.equal(
      marked('function Row(handle: Handle<RowProps>) {\n  return () => <tr />\n}'),
      '[keyword:function] [name:Row](handle: Handle<RowProps>) {\n  [keyword:return] () => <[tag:tr] />\n}',
    )
  })

  it('reads code inside a JSX expression, and the JSX nested in it', () => {
    assert.equal(
      marked('<ul>{items.map((item) => <li key={item.id}>{item.name} in stock</li>)}</ul>'),
      '<[tag:ul]>{items.[name:map]((item) => <[tag:li] [attribute:key]={item.id}>{item.name} in stock</[tag:li]>)}</[tag:ul]>',
    )
  })
})
