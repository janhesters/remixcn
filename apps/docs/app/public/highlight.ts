// Colors the docs' code by its language: TypeScript and JSX, JSON, CSS,
// shell commands and TOML, each well enough to read: comments, strings,
// keywords, numbers, names, tags and attributes. Text, such as a license or a
// command's help, stays plain, since colors would mean nothing there. The
// tokens' text is the code, exactly, so a pane shows and copies what the file
// holds. It runs on the server and in the browser alike, so both render the
// same lines.

/**
 * GitHub's light and dark colors, as Code Block's examples use them: each
 * keeps 4.5:1 on the pane in its scheme, and light-dark() picks one, so
 * data-theme reaches them too. Forced colors replace them with the text color.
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

/** The languages the docs know. Text, such as a license or a command's output, stays plain, as `isPlain` says. */
export const languages = ['tsx', 'ts', 'js', 'json', 'css', 'bash', 'toml', 'html', 'yaml', 'md', 'text'] as const

export type Language = (typeof languages)[number]

const fileLanguages: Array<[RegExp, Language]> = [
  [/\.json\b/i, 'json'],
  [/\.tsx$/i, 'tsx'],
  [/\.[cm]?ts$/i, 'ts'],
  [/\.[cm]?jsx?$/i, 'js'],
  [/\.css$/i, 'css'],
  [/\.html?$/i, 'html'],
  [/\.toml$/i, 'toml'],
  [/\.ya?ml$/i, 'yaml'],
  [/\.md$/i, 'md'],
  // An example's export, such as ButtonWithIcons, a usage snippet, and TSX,
  // but not a capitalized file such as LICENSE.
  [/^(?:TSX|[A-Z][a-z][A-Za-z0-9]*)$/, 'tsx'],
]

/**
 * The language of a pane, from its title: a terminal runs shell commands, a
 * file has its extension's language, an example's export or a usage snippet
 * is TSX, and anything else, such as a command's output, is text.
 */
export function languageOf(title: string): Language {
  if (/^terminal$/i.test(title.trim())) return 'bash'
  return fileLanguages.find(([pattern]) => pattern.test(title.trim()))?.[1] ?? 'text'
}

/** Whether the docs leave a language plain: text, Markdown and YAML have no colors here. */
export function isPlain(language: Language): boolean {
  return language === 'text' || language === 'md' || language === 'yaml'
}

/** Whether a string names a language the docs color. */
export function isLanguage(value: string | undefined): value is Language {
  return (languages as readonly string[]).includes(value ?? '')
}

/** Splits code into pieces whose texts, joined, are the code, each with what it is. */
export function tokenize(code: string, language: Language = 'tsx'): ToneToken[] {
  switch (language) {
    case 'tsx':
    case 'js':
    case 'html':
      return tokenizeScript(code, true)
    case 'ts':
      return tokenizeScript(code, false)
    case 'json':
      return tokenizeJson(code)
    case 'css':
      return tokenizeCss(code)
    case 'bash':
      return tokenizeShell(code)
    case 'toml':
      return tokenizeToml(code)
    default:
      return code === '' ? [] : [{ text: code }]
  }
}

/** A token list that merges neighbors of the same tone, so the page carries fewer pieces. */
function tokenList() {
  let tokens: ToneToken[] = []
  let push = (text: string, tone?: Tone) => {
    if (text === '') return
    let last = tokens.at(-1)
    if (last && last.tone === tone) last.text += text
    else tokens.push(tone ? { text, tone } : { text })
  }
  return { tokens, push }
}

/** A quoted string from index, up to its closing quote or the end of the line, with its escapes. */
function quoted(code: string, index: number, multiline = false): string {
  let quote = code[index]!
  let end = index + 1
  while (end < code.length && code[end] !== quote) {
    if (code[end] === '\\') end++
    else if (!multiline && code[end] === '\n') break
    end++
  }
  return code.slice(index, Math.min(end + 1, code.length))
}

const jsonNumber = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/

/** JSON, and JSON lines: keys as attributes, values as strings, numbers and literals. */
function tokenizeJson(code: string): ToneToken[] {
  let { tokens, push } = tokenList()
  let index = 0
  while (index < code.length) {
    let char = code[index]!
    let rest = code.slice(index)
    if (char === '"') {
      let text = quoted(code, index)
      let key = /^\s*:/.test(code.slice(index + text.length))
      push(text, key ? 'attribute' : 'string')
      index += text.length
      continue
    }
    let literal = /^(?:true|false|null)\b/.exec(rest)?.[0]
    if (literal) {
      push(literal, 'keyword')
      index += literal.length
      continue
    }
    let number = /[-\d]/.test(char) ? jsonNumber.exec(rest)?.[0] : undefined
    if (number) {
      push(number, 'number')
      index += number.length
      continue
    }
    push(char)
    index++
  }
  return tokens
}

/**
 * CSS: comments, at-rules, selectors as tags, property names as attributes,
 * and in values, numbers, functions and strings. Whether a statement is a
 * selector or a declaration is read ahead, from whether a `{` or a `;` ends
 * it, so nested rules read too.
 */
function tokenizeCss(code: string): ToneToken[] {
  let { tokens, push } = tokenList()
  let index = 0
  let atStatement = true
  let inValue = false
  let inPrelude = false
  while (index < code.length) {
    let char = code[index]!
    let rest = code.slice(index)
    if (rest.startsWith('/*')) {
      let end = code.indexOf('*/', index + 2)
      let text = code.slice(index, end === -1 ? code.length : end + 2)
      push(text, 'comment')
      index += text.length
      continue
    }
    if (/\s/.test(char)) {
      push(char)
      index++
      continue
    }
    if (char === '"' || char === "'") {
      let text = quoted(code, index)
      push(text, 'string')
      index += text.length
      continue
    }
    if (char === '{' || char === '}' || char === ';') {
      push(char)
      atStatement = true
      inValue = false
      inPrelude = false
      index++
      continue
    }
    if (atStatement) {
      atStatement = false
      if (char === '@') {
        let name = /^@[\w-]+/.exec(rest)![0]
        push(name, 'keyword')
        index += name.length
        inPrelude = true
        continue
      }
      let end = rest.search(/[{;}]/)
      if (end !== -1 && rest[end] === '{') {
        let selector = rest.slice(0, end).trimEnd()
        push(selector, 'tag')
        index += selector.length
        continue
      }
      let property = /^-{0,2}[\w-]+(?=\s*:)/.exec(rest)?.[0]
      if (property) {
        push(property, 'attribute')
        index += property.length
        inValue = true
        continue
      }
    }
    if (inValue || inPrelude) {
      let hex = /^#[\da-f]{3,8}\b/i.exec(rest)?.[0]
      if (hex) {
        push(hex, 'number')
        index += hex.length
        continue
      }
      let number = /^-?(?:\d*\.)?\d+(?:[a-z%]+)?/i.exec(rest)?.[0]
      if (number && !/[\w-]/.test(code[index - 1] ?? '')) {
        push(number, 'number')
        index += number.length
        continue
      }
      let call = /^[\w-]+(?=\()/.exec(rest)?.[0]
      if (call) {
        push(call, 'name')
        index += call.length
        continue
      }
      if (rest.startsWith('!important')) {
        push('!important', 'keyword')
        index += '!important'.length
        continue
      }
      let word = /^[\w-]+/.exec(rest)?.[0]
      if (word) {
        push(word)
        index += word.length
        continue
      }
    }
    push(char)
    index++
  }
  return tokens
}

/**
 * Shell commands: the command each line or pipe runs as a name, its flags as
 * attributes, and strings and comments. Variables set before the command are
 * attributes too.
 */
function tokenizeShell(code: string): ToneToken[] {
  let { tokens, push } = tokenList()
  let index = 0
  let atCommand = true
  while (index < code.length) {
    let char = code[index]!
    let rest = code.slice(index)
    let previous = code[index - 1] ?? '\n'
    if (char === '\n') {
      let continued = code[index - 1] === '\\'
      push(char)
      if (!continued) atCommand = true
      index++
      continue
    }
    if (/\s/.test(char)) {
      push(char)
      index++
      continue
    }
    if (char === '#' && /\s/.test(previous)) {
      let end = code.indexOf('\n', index)
      let text = code.slice(index, end === -1 ? code.length : end)
      push(text, 'comment')
      index += text.length
      continue
    }
    if (char === '"' || char === "'") {
      let text = quoted(code, index, true)
      push(text, 'string')
      index += text.length
      atCommand = false
      continue
    }
    let operator = /^(?:&&|\|\||[|;&]|\$\()/.exec(rest)?.[0]
    if (operator) {
      push(operator)
      index += operator.length
      atCommand = true
      continue
    }
    let word = /^[^\s|;&()"']+/.exec(rest)?.[0] ?? char
    if (atCommand && /^[A-Za-z_]\w*=/.test(word)) {
      let name = /^[A-Za-z_]\w*/.exec(word)![0]
      push(name, 'attribute')
      push(word.slice(name.length))
    } else if (atCommand) {
      push(word, 'name')
      atCommand = false
    } else if (/^--?[A-Za-z]/.test(word) && /\s/.test(previous)) {
      let flag = /^--?[\w-]+/.exec(word)![0]
      push(flag, 'attribute')
      push(word.slice(flag.length))
    } else {
      push(word)
    }
    index += word.length
  }
  return tokens
}

/** TOML: tables as tags, keys as attributes, and strings, numbers, literals and comments. */
function tokenizeToml(code: string): ToneToken[] {
  let { tokens, push } = tokenList()
  let index = 0
  let atLine = true
  while (index < code.length) {
    let char = code[index]!
    let rest = code.slice(index)
    if (char === '\n') {
      push(char)
      atLine = true
      index++
      continue
    }
    if (/\s/.test(char)) {
      push(char)
      index++
      continue
    }
    if (char === '#') {
      let end = code.indexOf('\n', index)
      let text = code.slice(index, end === -1 ? code.length : end)
      push(text, 'comment')
      index += text.length
      continue
    }
    if (atLine) {
      atLine = false
      let table = /^\[\[?[^\]\n]*\]\]?/.exec(rest)?.[0]
      if (table) {
        push(table, 'tag')
        index += table.length
        continue
      }
      let key = /^[\w."'-]+(?=\s*=)/.exec(rest)?.[0]
      if (key) {
        push(key, 'attribute')
        index += key.length
        continue
      }
    }
    if (char === '"' || char === "'") {
      let text = quoted(code, index)
      push(text, 'string')
      index += text.length
      continue
    }
    let literal = /^(?:true|false)\b/.exec(rest)?.[0]
    if (literal) {
      push(literal, 'keyword')
      index += literal.length
      continue
    }
    let number = /^[+-]?\d[\d_]*(?:\.\d+)?/.exec(rest)?.[0]
    if (number && !/[\w-]/.test(code[index - 1] ?? '')) {
      push(number, 'number')
      index += number.length
      continue
    }
    push(char)
    index++
  }
  return tokens
}

/** TypeScript, with JSX when `jsx` is set, as in a .tsx file. */
function tokenizeScript(code: string, jsx: boolean): ToneToken[] {
  let { tokens, push } = tokenList()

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
      let text = quoted(code, index, char === '`')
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
    if (jsx && char === '<' && startsTag(code, index)) {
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
