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
  /** The part it is another name for, such as `CardContent` for `CardBody`. */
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
  /** The `on…()` mixin that listens for it, for an event `defineChangeEvent()` defines. */
  listener?: { name: string; description: string }
}

/** Another export: a function, a class, a value or a type. */
export interface ValueDoc {
  name: string
  kind: 'function' | 'class' | 'value' | 'type'
  description: string
}

/** An export the module passes on from another registry file, such as Menubar's parts from Dropdown Menu. */
export interface ReexportDoc {
  /** Its name in this module, such as Menubar's `menu`. */
  name: string
  /** Its name in the module it comes from, such as Dropdown Menu's `menu`. */
  original: string
  /** The module it comes from, as imported, such as `#remixcn/ui/dropdown-menu.tsx`. */
  from: string
}

/**
 * A mixin factory, which the caller passes to the `mix` prop of an element it
 * renders, such as `button({ variant: 'outline' })`.
 */
export interface MixinDoc {
  name: string
  description: string
  /** The element type it attaches to, such as `HTMLButtonElement`, or `Element` for any element. */
  host: string
  /** The factory's arguments, in order, such as `options`. */
  args: MemberDoc[]
  /** Its one object argument, such as its options, with the members the source declares for it. */
  options?: PropsDoc & { argument: string; type: string }
  /** The registry module it comes from, as imported, when the entry passes on a shared one, such as `#remixcn/lib/button.ts`. */
  from?: string
}

/** A member of a namespace: a role's mixin, a part such as its Context, or another value. */
export interface RoleDoc {
  name: string
  description: string
  mixin?: MixinDoc
  part?: PartDoc
}

/** An object of roles the module exports under one name, such as `dialog`, whose `dialog.trigger()` is a mixin and `dialog.Context` a part. */
export interface NamespaceDoc {
  name: string
  description: string
  /** The mixin the namespace itself is, when it's called too, such as `codeBlock(options?)` beside `codeBlock.header()`. */
  call?: MixinDoc
  roles: RoleDoc[]
}

export interface ModuleApi {
  parts: PartDoc[]
  events: EventDoc[]
  functions: ValueDoc[]
  values: ValueDoc[]
  types: ValueDoc[]
  reexports: ReexportDoc[]
  mixins: MixinDoc[]
  namespaces: NamespaceDoc[]
}

/** Reads the source of a registry module by the alias it's imported with, such as `#remixcn/lib/button.ts`. */
export type ModuleLoader = (from: string) => string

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
function readMembers(
  body: string[],
  indent = /^(\s*)/.exec(body.find((line) => line.trim() !== '') ?? '')?.[1] ?? '  ',
): MemberDoc[] {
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
  let fields = readMembers(
    body.filter((line) => !/^ {2}constructor\(/.test(line)),
    '  ',
  ).filter((field) => field.name !== 'constructor')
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

/**
 * The fields of the interface a change event's detail is declared to return,
 * as `defineChangeEvent(type, (open: boolean): OpenChange => …)` names it, or
 * the parameters the detail is made from.
 */
function detailFields(text: string, types: ModuleContext['types']): MemberDoc[] | undefined {
  let call = text.indexOf('defineChangeEvent(')
  if (call === -1) return undefined
  let make = splitTopLevel(bracketed(text, call + 'defineChangeEvent'.length), ',')[1]
  if (!make?.startsWith('(')) return undefined
  let returned = /^\): ([\w$]+) =>/.exec(make.slice(1 + bracketed(make, 0).length))?.[1]
  let detail = returned ? types.get(returned) : undefined
  if (detail && /^(?:export )?interface /.test(detail.lines[0]!)) return readMembers(detail.lines.slice(1, -1))
  return splitTopLevel(bracketed(make, 0), ',').flatMap((param) => {
    let match = /^([\w$]+)(\?)?: ([\s\S]+)$/.exec(param)
    return match
      ? [{ name: match[1]!, type: match[3]!.replace(/\s+/g, ' '), optional: match[2] === '?', description: '' }]
      : []
  })
}

/**
 * The fields of the events a function such as `definePopupOpenChange()`
 * defines: the interface its returned class names as its detail, with each
 * field's doc, or the parameters its detail is made from.
 */
function definedFields(name: string, context: ModuleContext): MemberDoc[] | undefined {
  let declaration = context.declarations.get(name)
  let types = context.types
  let imported = context.imports.get(name)
  if (!declaration && imported) {
    let all = readDeclarations(context.load(imported.from))
    declaration = all.find(
      (entry) => entry.name === imported.original && entry.lines[0]!.startsWith('export function '),
    )
    types = new Map(
      all
        .filter((entry) => /^(?:export )?(?:interface|type) /.test(entry.lines[0]!))
        .map((entry) => [entry.name, entry]),
    )
  }
  if (!declaration) return undefined
  let text = declaration.lines.join('\n')
  let returned = /\):\s*([\w$]+)/.exec(text)?.[1]
  let alias = returned ? types.get(returned)?.lines.join('\n') : undefined
  let at = alias ? /(?<![\w$])ChangeEventClass</.exec(alias) : null
  if (alias && at) {
    let detail = splitTopLevel(bracketed(alias, at.index + 'ChangeEventClass'.length), ',')[2]
    let body = detail ? types.get(detail.trim()) : undefined
    if (body && /^(?:export )?interface /.test(body.lines[0]!)) return readMembers(body.lines.slice(1, -1))
  }
  return detailFields(text, types)
}

/** An event class that `defineChangeEvent()`, or a function that calls it, defines: `export const TabsChangeEvent = defineChangeEvent('remixcn:tabs-change', …)`. */
function readChangeEvent(declaration: Declaration, context: ModuleContext): EventDoc | undefined {
  let text = declaration.lines.join('\n')
  let match = /^export const ([\w$]+) = ([\w$]+)\(\s*'([^']+)'/.exec(text)
  if (!match) return undefined
  let [, name, define, type] = match
  let fields = define === 'defineChangeEvent' ? detailFields(text, context.types) : definedFields(define!, context)
  if (!fields) return undefined
  let found = [...context.declarations.values()].find(
    (entry) => entry.exported && new RegExp(`^export const ([\\w$]+) = ${name}\\.on\\s*$`).test(entry.lines.join('\n')),
  )
  let listener = found ? { name: found.name, description: found.description } : undefined
  return {
    name: name!,
    type: type!,
    typeConstant: `${name}.type`,
    description: declaration.description,
    fields,
    listener,
  }
}

/** The part an exported constant names, such as `CardContent` for `export const CardBody = CardContent`. */
function aliasOf(head: string, parts: PartDoc[]): PartDoc | undefined {
  let match = /^export const [\w$]+ = ([A-Z][\w$]*)\s*$/m.exec(head.split('\n')[0]!)
  return match ? parts.find((part) => part.name === match[1]) : undefined
}

/** The names a module imports from the shared helpers in `registry/lib`, by their local names, such as `dismiss` from `#remixcn/lib/layer.ts`. */
function readImports(source: string): Map<string, { original: string; from: string }> {
  let imports = new Map<string, { original: string; from: string }>()
  for (let match of source.matchAll(/^import \{([^}]*)\} from '(#remixcn\/lib\/[^']+)'/gm)) {
    for (let specifier of splitTopLevel(match[1]!.replaceAll('\n', ' '), ',')) {
      if (specifier.startsWith('type ')) continue
      let [original, name = original] = specifier.split(/\s+as\s+/).map((part) => part.trim())
      imports.set(name!, { original: original!, from: match[2]! })
    }
  }
  return imports
}

/** The arguments of a tuple type, such as `[options?: ButtonOptions]`. */
function readTuple(text: string): MemberDoc[] {
  let inner = text.trim().replace(/^\[/, '').replace(/\]$/, '')
  return splitTopLevel(inner, ',').map((element, index) => {
    let labeled = /^(\.\.\.)?([\w$]+)(\?)?: (.*)$/s.exec(element)
    if (labeled) {
      return {
        name: `${labeled[1] ?? ''}${labeled[2]!}`,
        type: labeled[4]!.replace(/\s+/g, ' ').trim(),
        optional: labeled[3] === '?',
        description: '',
      }
    }
    let optional = element.endsWith('?')
    return { name: `arg${index + 1}`, type: element.replace(/\?$/, ''), optional, description: '' }
  })
}

/** A mixin from the type arguments of its factory, such as `HTMLButtonElement, [options?: ButtonOptions]`. */
function mixinOf(
  name: string,
  description: string,
  typeArguments: string | undefined,
  types: Map<string, Declaration>,
): MixinDoc {
  let [host = 'Element', tuple] = typeArguments === undefined ? [] : splitTopLevel(typeArguments, ',')
  let args = tuple === undefined ? [] : readTuple(tuple)
  let mixin: MixinDoc = { name, description, host: host.replace(/\s+/g, ' '), args }
  let only = args.length === 1 ? args[0]! : undefined
  let type = only?.type.replace(/\s*\|\s*undefined$/, '')
  if (only && type && (type.startsWith('{') || types.has(type.replace(/<.*$/s, '')))) {
    mixin.options = { argument: only.name, type, ...readPropsType(type, types).props }
  }
  return mixin
}

/** The type arguments of the factory a mixin's text starts, such as `createMixin<HTMLElement>(…)`, or of its `MixinFactory` annotation. */
function factoryArguments(text: string): string | undefined | null {
  let annotated = /^:\s*MixinFactory(<)?/.exec(text)
  if (annotated) return annotated[1] ? bracketed(text, annotated[0].length - 1) : undefined
  let created = /^=\s*createMixin(<)?\(?/.exec(text)
  if (created) return created[1] ? bracketed(text, created[0].length - 1) : undefined
  return null
}

/** A constant that holds a mixin factory, such as `export const button = createMixin<HTMLButtonElement>(…)`. */
function readMixin(declaration: Declaration, types: Map<string, Declaration>): MixinDoc | undefined {
  let text = declaration.lines.join('\n')
  let head = /^(?:export )?const [\w$]+\s*/.exec(text)
  if (!head) return undefined
  let typeArguments = factoryArguments(text.slice(head[0].length))
  if (typeArguments === null) return undefined
  return mixinOf(declaration.name, declaration.description, typeArguments, types)
}

/** One parameter of a function, such as `options?: Options`, `size = 'sm'` or `{ variant }: ButtonOptions = {}`, as a tuple element. */
function parameterElement(parameter: string): string {
  let arrow = '\u0000'
  let [binding = '', initializer] = splitTopLevel(parameter.replaceAll('=>', arrow), '=').map((part) =>
    part.replaceAll(arrow, '=>'),
  )
  let defaulted = initializer !== undefined
  let typed = splitTopLevel(binding, ':')
  let name = typed[0]!.trim()
  let type = typed.slice(1).join(':').trim() || 'unknown'
  let optional = defaulted || name.endsWith('?')
  let plain = /^[\w$]+\??$/.test(name) ? name.replace(/\?$/, '') : 'options'
  return `${plain}${optional ? '?' : ''}: ${type}`
}

/**
 * A function that returns mixins, such as `export function skeleton(): MixInput<HTMLElement>`, a namespace's
 * `function header(): MixInput<HTMLElement>`, or a role that returns the descriptor of a shared mixin:
 * `function trigger(options: TriggerOptions = {}): MixinDescriptor<HTMLElement, [...]>`. Its parameters are the
 * mixin's arguments.
 */
function readFunctionMixin(declaration: Declaration, types: Map<string, Declaration>): MixinDoc | undefined {
  let text = declaration.lines.join('\n')
  let head = /^(?:export )?function [\w$]+(?:<[^(]*>)?\(/.exec(text)
  if (!head || !/\)\s*:\s*(?:MixinDescriptor|MixInput)\b/.test(text)) return undefined
  let parameters = bracketed(text, head[0].length - 1)
  let after = text.slice(head[0].length + parameters.length + 1)
  let returned = /^\s*:\s*(?:MixinDescriptor|MixInput)\b(<)?/.exec(after)
  if (!returned) return undefined
  let host = returned[1] ? splitTopLevel(bracketed(after, returned[0].length - 1), ',')[0]!.trim() : 'Element'
  let elements = splitTopLevel(parameters.replace(/\s+/g, ' '), ',')
    .map((parameter) => parameter.trim())
    .filter(Boolean)
    .map(parameterElement)
  return mixinOf(declaration.name, declaration.description, `${host}, [${elements.join(', ')}]`, types)
}

/** A component, such as `function DialogContext(handle: Handle<DialogContextProps>)`, exported or not. */
function readPart(declaration: Declaration, types: Map<string, Declaration>): PartDoc | undefined {
  let text = declaration.lines.join('\n')
  let head = declaration.lines.slice(0, 4).join('\n')
  let entry = /^(?:export )?const [\w$]+ = clientEntry\(\s*import\.meta\.url,\s*function [\w$]+\(([^)]*\))?/.exec(head)
  let component = /^(?:export )?function ([A-Z][\w$]*)(?:<[^(]*>)?\(([^)]*\))?/.exec(head)
  if (!entry && !component) return undefined
  let opening = text.indexOf('(', text.indexOf('function') + 'function'.length)
  let propsText = handleProps(bracketed(text, opening))
  let props =
    propsText === undefined ? { props: { bases: [], members: [] }, oneOf: [] } : readPropsType(propsText, types)
  return { name: declaration.name, description: declaration.description, clientEntry: entry !== null, ...props }
}

interface ModuleContext {
  declarations: Map<string, Declaration>
  types: Map<string, Declaration>
  imports: Map<string, { original: string; from: string }>
  load: ModuleLoader
}

/** What a namespace's member holds: a mixin or a part declared here, imported from another registry module, or written in place. */
function readRole(name: string, description: string, value: string, context: ModuleContext): RoleDoc {
  let role: RoleDoc = { name, description }
  let inline = factoryArguments(`= ${value}`)
  if (inline !== null && value.startsWith('createMixin')) {
    return { ...role, mixin: mixinOf(name, description, inline, context.types) }
  }
  if (!/^[\w$]+$/.test(value)) return role
  let local = context.declarations.get(value)
  if (local) {
    let mixin = readMixin(local, context.types) ?? readFunctionMixin(local, context.types)
    if (mixin) return { ...role, description: description || mixin.description, mixin: { ...mixin, name } }
    let part = readPart(local, context.types)
    if (part) return { ...role, description: description || part.description, part }
    return role
  }
  let imported = context.imports.get(value)
  if (!imported) return role
  let api = readApi(context.load(imported.from), context.load)
  let mixin = api.mixins.find((entry) => entry.name === imported.original)
  if (mixin) {
    return {
      ...role,
      description: description || mixin.description,
      mixin: { ...mixin, name, from: mixin.from ?? imported.from },
    }
  }
  let part = api.parts.find((entry) => entry.name === imported.original)
  if (part) return { ...role, description: description || part.description, part }
  return role
}

/**
 * An exported object whose members include a mixin, such as
 * `export const dialog = { Context, trigger, … }`, or a mixin function with
 * its roles, such as `export const codeBlock = Object.assign(root, { header, … })`, on one line
 * or several.
 */
function readNamespace(declaration: Declaration, context: ModuleContext): NamespaceDoc | undefined {
  let first = declaration.lines[0]!
  let oneLine = /^export const [\w$]+(?:: [^=]+)? = \{ (.+) \}$/.exec(first)
  let assigned =
    /^export const [\w$]+ = Object\.assign\(([\w$]+), \{$/.exec(first) ??
    /^export const [\w$]+ = Object\.assign\(([\w$]+), \{ (.+) \}\)$/.exec(first)
  let members = oneLine?.[1] ?? assigned?.[2]
  if (!oneLine && !assigned && !/^export const [\w$]+(?:: [^=]+)? = \{$/.test(first)) return undefined
  let root = assigned ? context.declarations.get(assigned[1]!) : undefined
  let call = root ? readFunctionMixin(root, context.types) : undefined
  if (assigned && !call) return undefined
  let body = members
    ? splitTopLevel(members, ',').map((member) => `  ${member.trim()},`)
    : declaration.lines.slice(1, -1)
  let roles: RoleDoc[] = []
  for (let index = 0; index < body.length; index++) {
    let match = /^ {2}([A-Za-z_$][\w$]*)(?:: (.*?))?,?$/.exec(body[index]!)
    if (!match) continue
    let value = match[2] ?? match[1]!
    for (let next = index + 1; next < body.length && /^ {3}/.test(body[next]!); next++) {
      value += `\n${body[next]!}`
    }
    roles.push(readRole(match[1]!, docAbove(body, index, '  '), value.replace(/,$/, '').trim(), context))
  }
  if (!call && !roles.some((role) => role.mixin)) return undefined
  let namespace: NamespaceDoc = { name: declaration.name, description: declaration.description, roles }
  return call ? { ...namespace, call: { ...call, name: declaration.name } } : namespace
}

/** Reads the source of a registry module from the workspace, such as `registry/lib/button.ts` for `#remixcn/lib/button.ts`. */
export const loadRegistryModule: ModuleLoader = (from) => {
  let match = /^#remixcn\/(ui|lib)\/([a-z0-9-]+\.tsx?)$/.exec(from)
  if (!match) throw new Error(`The docs read registry modules only, not ${from}`)
  return readFileSync(new URL(`registry/${match[1]}/${match[2]}`, root), 'utf8')
}

/**
 * Takes in what a module passes on from a shared helper in `registry/lib`,
 * such as a mixin, as its own: a helper has no page of its own to link.
 */
function takeFromLib(api: ModuleApi, load: ModuleLoader): ModuleApi {
  let reexports: ReexportDoc[] = []
  for (let reexport of api.reexports) {
    if (!reexport.from.startsWith('#remixcn/lib/')) {
      reexports.push(reexport)
      continue
    }
    let lib = readApi(load(reexport.from), load)
    let { name, original, from } = reexport
    let rename = <T extends { name: string }>(entries: T[]) =>
      entries.filter((entry) => entry.name === original).map((entry) => ({ ...entry, name }))
    let mixins = rename(lib.mixins).map((mixin) => ({ ...mixin, from: mixin.from ?? from }))
    // An event comes with its on…() listener, whichever of the two the module passes on first.
    let matched = [
      ...rename(lib.events),
      ...lib.events.filter((event) => event.listener?.name === original && original === name),
    ]
    let events = matched.filter((event) => !api.events.some((known) => known.name === event.name))
    let taken = [
      ...mixins,
      ...rename(lib.namespaces),
      ...rename(lib.parts),
      ...events,
      ...rename(lib.functions),
      ...rename(lib.values),
    ]
    if (taken.length === 0 && matched.length === 0) throw new Error(`${from} exports no ${original}`)
    api.mixins.push(...mixins)
    api.namespaces.push(...rename(lib.namespaces))
    api.parts.push(...rename(lib.parts))
    api.events.push(...events)
    api.functions.push(...rename(lib.functions))
    api.values.push(...rename(lib.values))
  }
  return { ...api, reexports }
}

/**
 * The types a module passes on from a shared helper with
 * `export type { … } from '#remixcn/lib/…'`, such as a role's options, as
 * its own declarations under the names it gives them.
 */
function readLibTypes(source: string, load: ModuleLoader): Declaration[] {
  return [...source.matchAll(/^export type \{([^}]*)\} from '(#remixcn\/lib\/[^']+)'/gm)].flatMap((match) => {
    let from = match[2]!
    let lib = new Map(readDeclarations(load(from)).map((declaration) => [declaration.name, declaration]))
    return splitTopLevel(match[1]!.replace(/\s+/g, ' '), ',')
      .map((specifier) => specifier.trim())
      .filter(Boolean)
      .map((specifier) => {
        let [original, name = original] = specifier.split(/\s+as\s+/).map((part) => part.trim())
        let declaration = lib.get(original!)
        if (!declaration?.exported || !/^export (?:interface|type) /.test(declaration.lines[0]!)) {
          throw new Error(`${from} exports no type ${original!}`)
        }
        return { ...declaration, name: name! }
      })
  })
}

/**
 * Reads the public API of a module's source. `load` reads the registry
 * modules it passes on from `registry/lib` or takes its roles from.
 */
export function readApi(source: string, load: ModuleLoader = loadRegistryModule): ModuleApi {
  let own = readDeclarations(source)
  let all = [...own, ...readLibTypes(source, load).filter((entry) => !own.some((local) => local.name === entry.name))]
  let declarations = new Map(all.map((declaration) => [declaration.name, declaration]))
  let typeDeclarations = new Map(
    all.filter((entry) => /^(?:export )?(?:interface|type) /.test(entry.lines[0]!)).map((entry) => [entry.name, entry]),
  )
  let context: ModuleContext = { declarations, types: typeDeclarations, imports: readImports(source), load }
  let listeners = new Set(
    all
      .flatMap((entry) => (entry.exported ? [readChangeEvent(entry, context)?.listener?.name ?? ''] : []))
      .filter(Boolean),
  )
  let api: ModuleApi = {
    parts: [],
    events: [],
    functions: [],
    values: [],
    types: [],
    reexports: readReexports(source),
    mixins: [],
    namespaces: [],
  }

  for (let declaration of all.filter((entry) => entry.exported && !listeners.has(entry.name))) {
    let head = declaration.lines.slice(0, 4).join('\n')
    let event = readEvent(declaration, declarations) ?? readChangeEvent(declaration, context)
    let part = event ? undefined : readPart(declaration, typeDeclarations)
    let mixin =
      event || part
        ? undefined
        : (readMixin(declaration, typeDeclarations) ?? readFunctionMixin(declaration, typeDeclarations))
    let namespace = event || part || mixin ? undefined : readNamespace(declaration, context)
    let { name, description } = declaration

    if (event) {
      api.events.push(event)
    } else if (part) {
      api.parts.push(part)
    } else if (mixin && head.startsWith('export function ')) {
      api.mixins.push(mixin)
    } else if (/^export (?:async )?function /.test(head)) {
      api.functions.push({ name, kind: 'function', description })
    } else if (head.startsWith('export class ')) {
      api.functions.push({ name, kind: 'class', description })
    } else if (aliasOf(head, api.parts)) {
      let original = aliasOf(head, api.parts)!
      api.parts.push({ ...original, name, description: description || original.description, alias: original.name })
    } else if (mixin) {
      api.mixins.push(mixin)
    } else if (namespace) {
      api.namespaces.push(namespace)
    } else if (/^export (?:const|let) /.test(head)) {
      api.values.push({ name, kind: 'value', description })
    } else if (/^export (?:interface|type) /.test(head)) {
      api.types.push({ name, kind: 'type', description })
    }
  }

  return takeFromLib(api, load)
}

/**
 * Every name a module exports at runtime, each once, in the order its page and
 * the conformance report list them: parts, events, functions, values, mixins,
 * namespaces, then what it passes on from another entry.
 */
export function exportedNames(api: ModuleApi): string[] {
  return [
    ...api.parts,
    ...api.events.flatMap((event) => [event, ...(event.listener ? [event.listener] : [])]),
    ...api.functions,
    ...api.values,
    ...api.mixins,
    ...api.namespaces,
    ...api.reexports,
  ].map((entry) => entry.name)
}

/** Reads the public API of a registry file, such as `registry/ui/checkbox.tsx`. */
export function readModuleApi(file: string): ModuleApi {
  if (!/^registry\/(ui|lib|examples)\/[a-z0-9-]+\.tsx?$/.test(file)) {
    throw new Error(`${file}: the docs read the API of registry source only`)
  }
  return readApi(readFileSync(new URL(file, root), 'utf8'))
}
