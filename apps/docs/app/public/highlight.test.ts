import { readdirSync, readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { languageOf, tokenize } from './highlight.ts'
import type { Language } from './highlight.ts'

const examples = new URL('../../../../registry/examples/', import.meta.url)
const registry = new URL('../../../../registry/', import.meta.url)

/** The code with each colored piece marked, such as `[keyword:let] x`. */
function marked(code: string, language: Language = 'tsx') {
  return tokenize(code, language)
    .map((token) => (token.tone ? `[${token.tone}:${token.text}]` : token.text))
    .join('')
}

describe('highlight', () => {
  it('keeps the code exactly, for every example file the docs show', () => {
    for (let file of readdirSync(examples).filter((name) => name.endsWith('.tsx') && !name.includes('.test.'))) {
      let code = readFileSync(new URL(file, examples), 'utf8')
      assert.equal(
        tokenize(code)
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

  it('keeps every registry file exactly, in the language of its name, as Manual and the blocks show them', () => {
    let files = readdirSync(registry, { recursive: true, encoding: 'utf8' }).filter((name) =>
      /\.(?:tsx?|css|json)$/.test(name),
    )
    assert.ok(files.length > 100)
    for (let file of files) {
      let code = readFileSync(new URL(file, registry), 'utf8')
      let tokens = tokenize(code, languageOf(file))
      assert.equal(tokens.map((token) => token.text).join(''), code, file)
      assert.ok(
        tokens.some((token) => token.tone),
        `${file} has colors`,
      )
    }
  })

  it('reads a less-than sign in TypeScript as an operator, since a .ts file has no JSX', () => {
    assert.equal(
      marked('let small = count <Limit && size < max', 'ts'),
      '[keyword:let] small = count <Limit && size < max',
    )
  })

  it('colors JSON keys apart from string values, and its numbers and literals', () => {
    assert.equal(
      marked('{\n  "name": "button",\n  "files": [1, -2.5e3],\n  "private": true,\n  "meta": null\n}', 'json'),
      '{\n  [attribute:"name"]: [string:"button"],\n  [attribute:"files"]: [[number:1], [number:-2.5e3]],\n  [attribute:"private"]: [keyword:true],\n  [attribute:"meta"]: [keyword:null]\n}',
    )
  })

  it('reads each line of a JSON-RPC session, and a quote escaped inside a string', () => {
    assert.equal(
      marked('{"id":1,"q":"say \\"hi\\""}\n{"id":2}', 'json'),
      '{[attribute:"id"]:[number:1],[attribute:"q"]:[string:"say \\"hi\\""]}\n{[attribute:"id"]:[number:2]}',
    )
  })

  it('colors CSS at-rules, selectors, properties and values, hex colors too, also in nested rules', () => {
    assert.equal(
      marked(
        '/* Tokens */\n@layer base {\n  :root {\n    --radius: 0.625rem;\n    color: light-dark(#111, #eee) !important;\n  }\n}',
        'css',
      ),
      '[comment:/* Tokens */]\n[keyword:@layer] base {\n  [tag::root] {\n    [attribute:--radius]: [number:0.625rem];\n    [attribute:color]: [name:light-dark]([number:#111], [number:#eee]) [keyword:!important];\n  }\n}',
    )
  })

  it('colors shell commands, their flags, strings, variables and comments', () => {
    assert.equal(
      marked(
        '# Set up\nnpx shadcn@latest add @remixcn/button --yes\nPORT=4440 bun run docs && echo "ready" | tee log.txt',
        'bash',
      ),
      '[comment:# Set up]\n[name:npx] shadcn@latest add @remixcn/button [attribute:--yes]\n[attribute:PORT]=4440 [name:bun] run docs && [name:echo] [string:"ready"] | [name:tee] log.txt',
    )
  })

  it('reads a flag joined to its value, and a command that goes on after a backslash', () => {
    assert.equal(
      marked('pnpm --package=./remixcn.tgz dlx remixcn \\\n  init', 'bash'),
      '[name:pnpm] [attribute:--package]=./remixcn.tgz dlx remixcn \\\n  init',
    )
  })

  it('colors TOML tables, keys, strings, literals and comments', () => {
    assert.equal(
      marked('# Codex\n[mcp_servers.remixcn]\ncommand = "npx"\nargs = ["-y", "remixcn"]\nenabled = true', 'toml'),
      '[comment:# Codex]\n[tag:[mcp_servers.remixcn]]\n[attribute:command] = [string:"npx"]\n[attribute:args] = [[string:"-y"], [string:"remixcn"]]\n[attribute:enabled] = [keyword:true]',
    )
  })

  it("leaves text plain, such as a license or a command's help", () => {
    assert.deepEqual(tokenize('MIT License\n\nCopyright (c) 2026', 'text'), [
      { text: 'MIT License\n\nCopyright (c) 2026' },
    ])
    assert.deepEqual(tokenize('# Notices', 'md'), [{ text: '# Notices' }])
    assert.deepEqual(tokenize('', 'text'), [])
  })
})

describe('languageOf', () => {
  it("names a pane's language from its title", () => {
    assert.equal(languageOf('Terminal'), 'bash')
    assert.equal(languageOf('components.json'), 'json')
    assert.equal(languageOf('registry.json, one item'), 'json')
    assert.equal(languageOf('app/ui/public/app.css'), 'css')
    assert.equal(languageOf('app/ui/button.tsx'), 'tsx')
    assert.equal(languageOf('app/assets.ts'), 'ts')
    assert.equal(languageOf('serve.mjs'), 'js')
    assert.equal(languageOf('~/.codex/config.toml'), 'toml')
    assert.equal(languageOf('THIRD_PARTY_NOTICES.md'), 'md')
    assert.equal(languageOf('.github/workflows/pages.yml'), 'yaml')
    assert.equal(languageOf('Usage'), 'tsx')
    assert.equal(languageOf('TSX'), 'tsx')
    assert.equal(languageOf('ButtonWithIcons'), 'tsx')
    assert.equal(languageOf('LICENSE'), 'text')
    assert.equal(languageOf('remixcn --help'), 'text')
    assert.equal(languageOf('my-registry/'), 'text')
  })
})
