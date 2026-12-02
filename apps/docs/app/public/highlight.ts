// Colors TypeScript and JSX source for the example panes. It reads the
// registry's Prettier-formatted examples well enough to color them: comments,
// strings, keywords, numbers, function names, JSX tags and their attributes,
// and JSX text, which it leaves plain. The tokens' text is the code, exactly,
// so the pane shows and copies what the file holds. It runs on the server and
// in the browser alike, so both render the same lines.
import type { CodeBlockToken } from '../../../../registry/ui/code-block.tsx'

/**
 * GitHub's light and dark colors, as Code Block's examples use them: each
 * keeps 4.5:1 on the pane in its scheme, and light-dark() picks one, so
 * data-theme reaches them too.
 */
export const highlightColors = {
  keyword: 'light-dark(#a40e26, #ff7b72)',
  name: 'light-dark(#8250df, #d2a8ff)',
  string: 'light-dark(#0a3069, #a5d6ff)',
  number: 'light-dark(#0550ae, #79c0ff)',
  comment: 'light-dark(#57606a, #8b949e)',
  tag: 'light-dark(#116329, #7ee787)',
  attribute: 'light-dark(#0550ae, #79c0ff)',
}

export type Tone = keyof typeof highlightColors

/** A piece of the code, and what it is, if it's colored. */
export interface ToneToken {
  text: string
  tone?: Tone
}

const keywords = new Set([
  'as',
  'async',
  'await',
  'break',
  'case',
  'catch',
  'class',
  'const',
  'continue',
  'default',
  'do',
  'else',
  'export',
  'extends',
  'false',
  'finally',
  'for',
  'from',
  'function',
  'if',
  'import',
  'in',
  'instanceof',
  'interface',
  'let',
  'new',
  'null',
  'of',
  'return',
  'satisfies',
  'switch',
  'this',
  'throw',
  'true',
  'try',
  'type',
  'typeof',
  'undefined',
  'var',
  'void',
  'while',
  'yield',
])

const identifierStart = /[A-Za-z_$]/
const identifierPart = /[\w$]/

/** Where a JSX tag starts: `<` right before a name or `>`, after a space, an operator or a bracket, never right after a name, as a type argument is. */
function startsTag(code: string, index: number): boolean {
  let next = code[index + 1] ?? ''
  if (!(identifierStart.test(next) || next === '>' || next === '/')) return false
  let before = code.slice(0, index).trimEnd()
  let previous = before.at(-1) ?? ''
  if (identifierPart.test(previous)) return /\breturn$/.test(before)
  return previous !== ')' && previous !== ']'
}

/** Splits code into colored tokens whose texts, joined, are the code. */
export function highlight(code: string): CodeBlockToken[] {
  return tokenize(code).map(({ text, tone }) => (tone ? { text, color: highlightColors[tone] } : { text }))
}

/** Splits code into pieces whose texts, joined, are the code, each with what it is. */
export function tokenize(code: string): ToneToken[] {
  let tokens: ToneToken[] = []
  let push = (text: string, tone?: Tone) => {
    if (text === '') return
    let last = tokens.at(-1)
    if (last && last.tone === tone) last.text += text
    else tokens.push(tone ? { text, tone } : { text })
  }

  // JSX nesting: inside a tag's attributes, inside an element's children, or
  // inside a `{…}` expression with its brace depth.
  type Mode = { kind: 'code'; depth: number } | { kind: 'tag'; closing: boolean } | { kind: 'children' }
  let modes: Mode[] = [{ kind: 'code', depth: 0 }]
  let mode = () => modes.at(-1)!

  let index = 0
  while (index < code.length) {
    let current = mode()
    let char = code[index]!
    let rest = code.slice(index)

    if (current.kind === 'children') {
      if (char === '{') {
        push(char)
        modes.push({ kind: 'code', depth: 0 })
        index++
        continue
      }
      if (char === '<') {
        let closing = code[index + 1] === '/'
        push(closing ? '</' : '<')
        index += closing ? 2 : 1
        if (closing) modes.pop()
        modes.push({ kind: 'tag', closing })
        let name = /^[\w$.:-]*/.exec(code.slice(index))![0]
        push(name, 'tag')
        index += name.length
        continue
      }
      let text = /^[^{<]+/.exec(rest)![0]
      push(text)
      index += text.length
      continue
    }

    if (current.kind === 'tag') {
      if (rest.startsWith('/>')) {
        push('/>')
        modes.pop()
        index += 2
        continue
      }
      if (char === '>') {
        push('>')
        modes.pop()
        if (!current.closing) modes.push({ kind: 'children' })
        index++
        continue
      }
      if (char === '{') {
        push(char)
        modes.push({ kind: 'code', depth: 0 })
        index++
        continue
      }
      if (char === '"' || char === "'") {
        let end = code.indexOf(char, index + 1)
        let text = code.slice(index, end === -1 ? code.length : end + 1)
        push(text, 'string')
        index += text.length
        continue
      }
      let name = /^[A-Za-z_$][\w$:-]*/.exec(rest)?.[0]
      if (name) {
        push(name, 'attribute')
        index += name.length
        continue
      }
      push(char)
      index++
      continue
    }

    // Code, at the top or inside a JSX expression.
    if (rest.startsWith('//')) {
      let end = code.indexOf('\n', index)
      let text = code.slice(index, end === -1 ? code.length : end)
      push(text, 'comment')
      index += text.length
      continue
    }
    if (rest.startsWith('/*')) {
      let end = code.indexOf('*/', index + 2)
      let text = code.slice(index, end === -1 ? code.length : end + 2)
      push(text, 'comment')
      index += text.length
      continue
    }
    if (char === '"' || char === "'" || char === '`') {
      let end = index + 1
      while (end < code.length && code[end] !== char) {
        if (code[end] === '\\') end++
        else if (char !== '`' && code[end] === '\n') break
        end++
      }
      let text = code.slice(index, Math.min(end + 1, code.length))
      push(text, 'string')
      index += text.length
      continue
    }
    if (/[0-9]/.test(char) && !identifierPart.test(code[index - 1] ?? '')) {
      let text = /^(?:0[xob][\da-f_]+|[\d_]*\.?[\d_]+(?:e[+-]?\d+)?)n?/i.exec(rest)![0]
      push(text, 'number')
      index += text.length
      continue
    }
    if (identifierStart.test(char)) {
      let word = /^[\w$]+/.exec(rest)![0]
      let after = code.slice(index + word.length)
      let tone: Tone | undefined = keywords.has(word)
        ? 'keyword'
        : /^(?:<[^<>()]*>)?\(/.test(after)
          ? 'name'
          : undefined
      push(word, tone)
      index += word.length
      continue
    }
    if (char === '<' && startsTag(code, index)) {
      if (code[index + 1] === '>') {
        push('<>')
        modes.push({ kind: 'children' })
        index += 2
        continue
      }
      push('<')
      index++
      modes.push({ kind: 'tag', closing: false })
      let name = /^[\w$.:-]*/.exec(code.slice(index))![0]
      push(name, 'tag')
      index += name.length
      continue
    }
    if (current.kind === 'code' && modes.length > 1) {
      if (char === '{') current.depth++
      if (char === '}') {
        if (current.depth === 0) {
          push(char)
          modes.pop()
          index++
          continue
        }
        current.depth--
      }
    }
    push(char)
    index++
  }

  return tokens
}
