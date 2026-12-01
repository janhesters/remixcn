// Reads a registry module's public API from its source, at build time on the
// server, so each component page lists exactly the parts, props, events and
// values the file exports. Prettier formats the registry: a declaration starts
// at the start of a line, its body is indented, and it closes with a `}`, `]`
// or `)` at the start of a line. The reader relies on that layout, as
// `source.ts` does, and the tests read every documented module with it.
import { readFileSync } from 'node:fs'

const root = new URL('../../../', import.meta.url)

/** A prop or a field: its name, its type as written, and its doc comment. */
export interface MemberDoc {
  name: string
  type: string
  optional: boolean
  description: string
}

/**
 * What a props type builds on: the props of a native element, minus some, or
 * another type, such as the props of another part.
 */
export interface BaseDoc {
  /** The native element whose props it takes, such as `input`. */
  element?: string
  /** Another type it takes the props of, such as `DialogPopupProps`. */
  type?: string
  /** The props it leaves out of that base. */
  omit: string[]
}

export interface PropsDoc {
  bases: BaseDoc[]
  members: MemberDoc[]
}

/** A component the module exports. */
export interface PartDoc {
  name: string
  description: string
  /** Whether the part is a client entry, which hydrates on its own. */
  clientEntry: boolean
  /** Its props: for a union, such as Select's single and multiple props, what every shape takes. */
  props: PropsDoc
  /** What each shape of a union adds to the props every shape takes. */
  oneOf: Array<PropsDoc & { name: string }>
  /** The part it is another name for, such as `DropdownMenuContent` for `DropdownMenuSubContent`. */
  alias?: string
}

/** An event the module dispatches, as an exported `Event` class. */
export interface EventDoc {
  name: string
  /** The event type you listen for, such as `remixcn:toggle-change`. */
  type: string
  /** The exported constant that holds the type. */
  typeConstant: string
  description: string
  fields: MemberDoc[]
}

/** Another export: a function, a class, a value or a type. */
export interface ValueDoc {
  name: string
  kind: 'function' | 'class' | 'value' | 'type'
  description: string
}

/** An export the module passes on from another registry file, such as Menubar's parts from Dropdown Menu. */
export interface ReexportDoc {
  /** Its name in this module, such as `MenubarItem`. */
  name: string
  /** Its name in the module it comes from, such as `DropdownMenuItem`. */
  original: string
  /** The module it comes from, as imported, such as `#remixcn/ui/dropdown-menu.tsx`. */
  from: string
}

export interface ModuleApi {
  parts: PartDoc[]
  events: EventDoc[]
  functions: ValueDoc[]
  values: ValueDoc[]
  types: ValueDoc[]
  reexports: ReexportDoc[]
}

/** The values a module passes on with `export { … } from`, not its `export type { … } from`. */
function readReexports(source: string): ReexportDoc[] {
  return [...source.matchAll(/^export \{([^}]*)\} from '([^']+)'/gm)].flatMap((match) =>
    splitTopLevel(match[1]!.replaceAll('\n', ' '), ',').map((specifier) => {
      let [original, name = original] = specifier.split(/\s+as\s+/).map((part) => part.trim())
      return { name: name!, original: original!, from: match[2]! }
    }),
  )
}

interface Declaration {
  name: string
  exported: boolean
  /** The lines from the declaration's first line to its last. */
  lines: string[]
  description: string
}

/** Joins a doc comment into one line, without its markers. */
function docText(lines: string[]): string {
  return lines
    .map((line) =>
      line
        .trim()
        .replace(/^\/\*\*\s?/, '')
        .replace(/\s?\*\/$/, '')
        .replace(/^\*\s?/, ''),
    )
    .filter((line) => line !== '' && line !== '*')
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** The doc comment that ends right above `index`, at the given indent. */
function docAbove(lines: string[], index: number, indent: string): string {
  let end = index - 1
  if (end < 0 || (lines[end]!.trim() !== '*/' && !lines[end]!.trimEnd().endsWith('*/'))) return ''
  if (!lines[end]!.startsWith(indent)) return ''
  let start = end
  while (start >= 0 && !lines[start]!.trimStart().startsWith('/**')) start--
  if (start < 0) return ''
  return docText(lines.slice(start, end + 1))
}

/** The index of the line that closes the declaration starting at `start`. */
function declarationEnd(lines: string[], start: number): number {
  let end = start
  for (let index = start + 1; index < lines.length; index++) {
    let line = lines[index]!
    if (line === '' || /^\s/.test(line)) continue
    if (/^[}\])>]/.test(line)) end = index
    if (line.startsWith('>')) continue
    break
  }
  return end
}

/** Splits `text` at `separator` where no bracket or string is open. */
export function splitTopLevel(text: string, separator: string): string[] {
  let parts: string[] = []
  let depth = 0
  let quote = ''
  let current = ''
  for (let index = 0; index < text.length; index++) {
    let char = text[index]!
    if (quote) {
      if (char === quote && text[index - 1] !== '\\') quote = ''
    } else if (char === "'" || char === '"' || char === '`') {
      quote = char
    } else if ('<({['.includes(char)) {
      depth++
    } else if ('>)}]'.includes(char) && !(char === '>' && text[index - 1] === '=')) {
      depth--
    } else if (depth === 0 && text.startsWith(separator, index)) {
      parts.push(current)
      current = ''
      index += separator.length - 1
      continue
    }
    current += char
  }
  parts.push(current)
  return parts.map((part) => part.trim()).filter((part) => part !== '')
}

/** The text inside the brackets that open at `open`, which holds `<`, `(` or `{`. */
function bracketed(text: string, open: number): string {
  let pairs: Record<string, string> = { '<': '>', '(': ')', '{': '}' }
  let opener = text[open]!
  let closer = pairs[opener]!
  let depth = 0
  for (let index = open; index < text.length; index++) {
    let char = text[index]!
    if (char === opener) depth++
    else if (char === closer && !(char === '>' && text[index - 1] === '=')) {
      depth--
      if (depth === 0) return text.slice(open + 1, index)
    }
  }
  throw new Error(`No closing ${closer} in ${text.slice(open, open + 80)}`)
}

function readDeclarations(source: string): Declaration[] {
  let lines = source.split('\n')
  let declarations: Declaration[] = []
  let pattern = /^(export )?(?:declare )?(?:async )?(?:function|const|let|interface|type|class) ([A-Za-z_$][\w$]*)/
  for (let index = 0; index < lines.length; index++) {
    let match = pattern.exec(lines[index]!)
    if (!match) continue
    let end = declarationEnd(lines, index)
    declarations.push({
      name: match[2]!,
      exported: match[1] !== undefined,
      lines: lines.slice(index, end + 1),
      description: docAbove(lines, index, ''),
    })
  }
  return declarations
}

/** The members of an interface body or a type literal: the lines between its braces. */
function readMembers(body: string[]): MemberDoc[] {
  let indent = /^(\s*)/.exec(body.find((line) => line.trim() !== '') ?? '')?.[1] ?? '  '
  let members: MemberDoc[] = []
  let member = new RegExp(`^${indent}(readonly )?(['"]?[\\w$-]+['"]?)(\\?)?(\\(|: )(.*)$`)
  for (let index = 0; index < body.length; index++) {
    let match = member.exec(body[index]!)
    if (!match) continue
    let [, , rawName, question, opener, rest] = match
    let type = opener === '(' ? `(${rest}` : rest!
    for (let next = index + 1; next < body.length; next++) {
      let line = body[next]!
      if (!line.startsWith(`${indent} `) || line.trim() === '') break
      type += ` ${line.trim()}`
    }
    if (opener === '(') {
      let params = bracketed(type, 0)
      let returns = type.slice(params.length + 2).replace(/^:\s*/, '')
      type = `(${params}) => ${returns}`
    }
    members.push({
      name: rawName!.replace(/^['"]|['"]$/g, ''),
      type: type.replace(/[;,]$/, '').replace(/\s+/g, ' ').trim(),
      optional: question === '?',
      description: docAbove(body, index, indent),
    })
  }
  return members
}

/** Reads `{ a?: string; b: number }` written on one line. */
function readInlineMembers(literal: string): MemberDoc[] {
  return splitTopLevel(literal, ';')
    .flatMap((part) => splitTopLevel(part, ','))
    .flatMap((part) => {
      let match = /^(readonly )?([\w$-]+)(\?)?: (.*)$/.exec(part.trim())
      return match ? [{ name: match[2]!, type: match[4]!.trim(), optional: match[3] === '?', description: '' }] : []
    })
}

function readBase(text: string): BaseDoc {
  let omitted = (list: string) => splitTopLevel(list, '|').map((name) => name.trim().replace(/^['"]|['"]$/g, ''))
  let omit = /^Omit<(.*)>$/s.exec(text)
  if (omit) {
    let [inner = '', list = ''] = splitTopLevel(omit[1]!, ',')
    let base = readBase(inner)
    return { ...base, omit: [...base.omit, ...omitted(list)] }
  }
  let element = /^Props<'([\w-]+)'>$/.exec(text)
  if (element) return { element: element[1]!, omit: [] }
  return { type: text, omit: [] }
}

/**
 * Whether a base's members belong in the part's own table: a local type no
 * other module can name, such as Select's shared props, or one that isn't
 * another part's props, such as variant options. An exported `…Props` base
 * stays a link to the part it belongs to.
 */
function inlines(base: string, declarations: Map<string, Declaration>): boolean {
  let name = base.replace(/<.*$/s, '')
  let declaration = declarations.get(name)
  return declaration !== undefined && (!declaration.exported || !name.endsWith('Props'))
}

const sameBase = (a: BaseDoc, b: BaseDoc) =>
  a.element === b.element && a.type === b.type && a.omit.join('|') === b.omit.join('|')

/**
 * Splits the shapes of a union into what every shape takes, such as the
 * props Select's single and multiple shapes share, and what each adds.
 */
function sharedProps(shapes: PartDoc['oneOf']): { props: PropsDoc; oneOf: PartDoc['oneOf'] } {
  let [first, ...rest] = shapes
  let sharedMember = (member: MemberDoc) =>
    rest.every((shape) =>
      shape.members.some(
        (other) => other.name === member.name && other.type === member.type && other.optional === member.optional,
      ),
    )
  let members = first!.members.filter(sharedMember)
  let bases = first!.bases.filter((base) => rest.every((shape) => shape.bases.some((other) => sameBase(base, other))))
  let oneOf = shapes.map((shape) => ({
    ...shape,
    bases: shape.bases.filter((base) => !bases.some((other) => sameBase(base, other))),
    members: shape.members.filter((member) => !members.some((other) => other.name === member.name)),
  }))
  return { props: { bases, members }, oneOf }
}

function readPropsType(
  text: string,
  declarations: Map<string, Declaration>,
): { props: PropsDoc; oneOf: PartDoc['oneOf'] } {
  let type = text.trim()
  let local = declarations.get(type.replace(/<.*$/s, ''))
  if (local) {
    let first = local.lines.join('\n')
    let iface = /^(?:export )?interface [\w$]+(?:<[^{]*?>)?(?:\s+extends\s+([\s\S]*?))?\s*\{/.exec(first)
    if (iface) {
      let opening = local.lines.findIndex((line) => /\{\}?$/.test(line.trimEnd()))
      let oneLine = local.lines[opening]!.trimEnd().endsWith('{}')
      let own = { bases: [] as BaseDoc[], members: oneLine ? [] : readMembers(local.lines.slice(opening + 1, -1)) }
      for (let base of iface[1] ? splitTopLevel(iface[1], ',') : []) {
        if (inlines(base, declarations)) {
          let inlined = readPropsType(base, declarations).props
          own.bases.push(...inlined.bases)
          own.members.unshift(...inlined.members)
        } else {
          own.bases.push(readBase(base))
        }
      }
      return { props: own, oneOf: [] }
    }
    let alias = /^(?:export )?type ([\w$]+)/.exec(first)
    if (alias) {
      let rest = first.slice(alias[0].length)
      if (rest.startsWith('<')) rest = rest.slice(bracketed(rest, 0).length + 2)
      let body = rest.replace(/^\s*=/, '').trim()
      let union = splitTopLevel(body.replace(/^\|/, ''), '|')
      if (union.length > 1 && union.every((part) => /^[\w$]+(<.*>)?$/s.test(part))) {
        return sharedProps(
          union.map((part) => ({ name: part.replace(/<.*$/s, ''), ...readPropsType(part, declarations).props })),
        )
      }
      return { props: readIntersection(body, declarations), oneOf: [] }
    }
    throw new Error(`Can't read the props type ${local.name}: ${local.lines[0]}`)
  }
  return { props: readIntersection(type, declarations), oneOf: [] }
}

function readIntersection(text: string, declarations: Map<string, Declaration>): PropsDoc {
  let bases: BaseDoc[] = []
  let members: MemberDoc[] = []
  for (let part of splitTopLevel(text, '&')) {
    if (part.startsWith('{')) {
      let inner = bracketed(part, 0)
      members.push(...(inner.includes('\n') ? readMembers(inner.split('\n')) : readInlineMembers(inner)))
    } else if (declarations.has(part.replace(/<.*$/s, ''))) {
      let { props } = readPropsType(part, declarations)
      bases.push(...props.bases)
      members.push(...props.members)
    } else {
      bases.push(readBase(part))
    }
  }
  return { bases, members }
}

/** The first type argument of `Handle<…>` in a component's signature, or undefined without props. */
function handleProps(signature: string): string | undefined {
  let start = signature.indexOf('Handle<')
  if (start === -1) return undefined
  let args = bracketed(signature, start + 'Handle'.length)
  return splitTopLevel(args, ',')[0]
}

function readEvent(declaration: Declaration, declarations: Map<string, Declaration>): EventDoc | undefined {
  if (!/^export class [\w$]+ extends (?:Custom)?Event\b/.test(declaration.lines[0]!)) return undefined
  let body = declaration.lines.slice(1, -1)
  let fields = readMembers(body.filter((line) => !/^ {2}constructor\(/.test(line))).filter(
    (field) => field.name !== 'constructor',
  )
  let constructorStart = body.findIndex((line) => /^ {2}constructor\(/.test(line))
  if (constructorStart !== -1) {
    let params = bracketed(body.slice(constructorStart).join('\n'), body[constructorStart]!.indexOf('('))
    for (let param of splitTopLevel(params, ',')) {
      let match = /^(?:public |readonly |public readonly )([\w$]+)(\?)?: (.*)$/.exec(param)
      if (match) fields.push({ name: match[1]!, type: match[3]!, optional: match[2] === '?', description: '' })
    }
  }
  let typeConstant = /super\(([\w$]+)/.exec(declaration.lines.join('\n'))?.[1] ?? ''
  let constant = declarations.get(typeConstant)
  let type = constant ? (/=\s*'([^']+)'/.exec(constant.lines.join('\n'))?.[1] ?? '') : ''
  return { name: declaration.name, type, typeConstant, description: declaration.description, fields }
}

/** The part an exported constant names, such as `DropdownMenuContent` for `export const DropdownMenuSubContent = DropdownMenuContent`. */
function aliasOf(head: string, parts: PartDoc[]): PartDoc | undefined {
  let match = /^export const [\w$]+ = ([A-Z][\w$]*)\s*$/m.exec(head.split('\n')[0]!)
  return match ? parts.find((part) => part.name === match[1]) : undefined
}

/** Reads the public API of a module's source. */
export function readApi(source: string): ModuleApi {
  let all = readDeclarations(source)
  let declarations = new Map(all.map((declaration) => [declaration.name, declaration]))
  let typeDeclarations = new Map(
    all.filter((entry) => /^(?:export )?(?:interface|type) /.test(entry.lines[0]!)).map((entry) => [entry.name, entry]),
  )
  let api: ModuleApi = { parts: [], events: [], functions: [], values: [], types: [], reexports: readReexports(source) }

  for (let declaration of all.filter((entry) => entry.exported)) {
    let text = declaration.lines.join('\n')
    let head = declaration.lines.slice(0, 4).join('\n')
    let entry = /^export const [\w$]+ = clientEntry\(\s*import\.meta\.url,\s*function [\w$]+\(([^)]*\))?/.exec(head)
    let component = /^export function ([A-Z][\w$]*)(?:<[^(]*>)?\(([^)]*\))?/.exec(head)
    let event = readEvent(declaration, declarations)
    let { name, description } = declaration

    if (event) {
      api.events.push(event)
    } else if (entry || component) {
      let opening = text.indexOf('(', text.indexOf('function') + 'function'.length)
      let propsText = handleProps(bracketed(text, opening))
      let props =
        propsText === undefined
          ? { props: { bases: [], members: [] }, oneOf: [] }
          : readPropsType(propsText, typeDeclarations)
      api.parts.push({ name, description, clientEntry: entry !== null, ...props })
    } else if (/^export (?:async )?function /.test(head)) {
      api.functions.push({ name, kind: 'function', description })
    } else if (head.startsWith('export class ')) {
      api.functions.push({ name, kind: 'class', description })
    } else if (aliasOf(head, api.parts)) {
      let original = aliasOf(head, api.parts)!
      api.parts.push({ ...original, name, description: description || original.description, alias: original.name })
    } else if (/^export (?:const|let) /.test(head)) {
      api.values.push({ name, kind: 'value', description })
    } else if (/^export (?:interface|type) /.test(head)) {
      api.types.push({ name, kind: 'type', description })
    }
  }

  return api
}

/** Reads the public API of a registry file, such as `registry/ui/checkbox.tsx`. */
export function readModuleApi(file: string): ModuleApi {
  if (!/^registry\/(ui|lib|examples)\/[a-z0-9-]+\.tsx?$/.test(file)) {
    throw new Error(`${file}: the docs read the API of registry source only`)
  }
  return readApi(readFileSync(new URL(file, root), 'utf8'))
}

/** The doc comment of one export of a registry file, such as an example's description. */
export function readExportDescription(file: string, name: string): string {
  let source = readFileSync(new URL(file, root), 'utf8')
  return (
    readDeclarations(source).find((declaration) => declaration.exported && declaration.name === name)?.description ?? ''
  )
}
