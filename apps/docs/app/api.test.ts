import * as assert from 'remix/assert'
import { jsx } from 'remix/component/jsx-runtime'
import { renderToString } from 'remix/component/server'
import { describe, it } from 'remix/test'

import { exportedNames, readApi, readModuleApi, splitTopLevel } from './api.ts'
import { ApiReference } from './component-page.tsx'
import { articleMarkdown } from './markdown.ts'

const source = `import { css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

export type MeterSize = 'sm' | 'default'

interface LabelOptions {
  /** Shown before the value. */
  label?: string
}

export interface MeterProps extends Omit<Props<'div'>, 'role' | 'children'>, LabelOptions {
  /** The value, from 0 to max. */
  value: number
  max?: number
  size?: MeterSize
}

interface PickerBaseProps extends Props<'div'> {
  /** Names the value in the form. */
  name?: string
}

export interface PickerSingleProps<Value extends string = string> extends PickerBaseProps {
  multiple?: false
  value?: Value
}
type PickerMultipleProps<Value extends string = string> = PickerBaseProps & { multiple: true; value?: Value[] }
export type PickerProps<Value extends string = string> = PickerSingleProps<Value> | PickerMultipleProps<Value>

export const meterChangeType = 'remixcn:meter-change' as const

/** Dispatched before the value changes. */
export class MeterChangeEvent extends Event {
  readonly value: number

  constructor(value: number) {
    super(meterChangeType, { bubbles: true, cancelable: true })
    this.value = value
  }
}

export class MeterError extends Error {}

/** A bar that shows a value. */
export function Meter(handle: Handle<MeterProps>) {
  return () => <div role="meter" />
}

/** Chooses one value or several. */
export function Picker<Value extends string = string>(handle: Handle<PickerProps<Value>>) {
  return () => <div />
}

/** A button that counts its presses. */
export const Counter = clientEntry(import.meta.url, function Counter(handle: Handle<{ start: number }>) {
  return () => <button type="button" />
})

/** The meter, under the name a gauge goes by. */
export const Gauge = Meter

/** Clamps a value into the meter's range. */
export function clamp(value: number, max: number) {
  return Math.min(Math.max(value, 0), max)
}

export const meterSizes = ['sm', 'default'] as const

export {
  DropdownMenuItem as MeterMenuItem,
  dropdownMenuOpenChangeType,
} from '#remixcn/ui/dropdown-menu.tsx'
export type { DropdownMenuItemProps as MeterMenuItemProps } from '#remixcn/ui/dropdown-menu.tsx'
`

/** Shared helpers a mixin entry takes from `registry/lib`, by the alias it imports them with. */
const libSources: Record<string, string> = {
  '#remixcn/lib/button.ts': `import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

export interface ButtonOptions {
  /** The button's look. */
  variant?: 'default' | 'outline'
  size?: 'sm' | 'default'
}

/** Gives a button its look. */
export const button: MixinFactory<HTMLButtonElement, [options?: ButtonOptions]> = createMixin<
  HTMLButtonElement,
  [options?: ButtonOptions]
>((handle) => (options = {}) => <handle.element data-variant={options.variant} />)

export const buttonPressType = 'remixcn:button-press' as const

/** Dispatched before a press runs. */
export class ButtonPressEvent extends Event {
  constructor() {
    super(buttonPressType, { bubbles: true, cancelable: true })
  }
}
`,
  '#remixcn/lib/sheet-layer.ts': `import { createMixin } from 'remix/component'

interface DismissOptions {
  /** Called on a press outside the sheet. */
  onDismiss: () => void
}

/** Closes a layer on a press outside it. */
export const dismiss = createMixin<HTMLElement, [options: DismissOptions]>((handle) => () => handle.element)
`,
}

const loadLib = (from: string) => {
  let source = libSources[from]
  if (source === undefined) throw new Error(`No fixture for ${from}`)
  return source
}

const mixinSource = `import { createMixin } from 'remix/component'
import type { Handle, MixinFactory, RemixNode } from 'remix/component'

import { dismiss as dismissLayer } from '#remixcn/lib/sheet-layer.ts'

export { button, ButtonPressEvent, buttonPressType } from '#remixcn/lib/button.ts'

interface SheetSurfaceOptions {
  /** The edge the sheet slides in from. */
  side?: 'top' | 'right' | 'bottom' | 'left'
}

interface SheetContextProps {
  /** Whether the sheet starts open. */
  defaultOpen?: boolean
  children?: RemixNode
}

/** Holds the open state its trigger, surface and close share. */
function SheetContext(handle: Handle<SheetContextProps>) {
  return () => handle.props.children
}

/** Opens the sheet. */
const sheetTrigger = createMixin<HTMLButtonElement>((handle) => () => handle.element)

const sheetClose: MixinFactory<HTMLButtonElement, [value?: string]> = createMixin<HTMLButtonElement, [value?: string]>(
  (handle) => () => handle.element,
)

/** The sheet's roles, and the Context they share. */
export const sheet = {
  Context: SheetContext,
  trigger: sheetTrigger,
  /** The sheet itself, on a native dialog. */
  surface: createMixin<HTMLDialogElement, [options?: SheetSurfaceOptions]>(
    (handle) => () => handle.element,
  ),
  /** Closes the sheet, sending its value. */
  close: sheetClose,
  dismiss: dismissLayer,
  /** The edges a sheet slides in from. */
  sides: ['top', 'right', 'bottom', 'left'],
}

/** Marks a field's control. */
export const field = createMixin<HTMLElement, [options: { invalid?: boolean }]>((handle) => () => handle.element)

/** Labels that aren't roles. */
export const sheetLabels = {
  close: 'Close',
}
`

describe('readApi', () => {
  let api = readApi(source)

  it('reads components and client entries as parts, with their descriptions', () => {
    assert.deepEqual(
      api.parts.map((part) => [part.name, part.clientEntry, part.description]),
      [
        ['Meter', false, 'A bar that shows a value.'],
        ['Picker', false, 'Chooses one value or several.'],
        ['Counter', true, 'A button that counts its presses.'],
        ['Gauge', false, 'The meter, under the name a gauge goes by.'],
      ],
    )
  })

  it("reads a part's element, the props it keeps, and its own props, local bases inlined", () => {
    let meter = api.parts.find((part) => part.name === 'Meter')!
    assert.deepEqual(meter.props.bases, [{ element: 'div', omit: ['role', 'children'] }])
    assert.deepEqual(
      meter.props.members.map((member) => [member.name, member.type, member.optional, member.description]),
      [
        ['label', 'string', true, 'Shown before the value.'],
        ['value', 'number', false, 'The value, from 0 to max.'],
        ['max', 'number', true, ''],
        ['size', 'MeterSize', true, ''],
      ],
    )
  })

  it('reads the props every shape of a union shares, from private bases too, then what each shape adds', () => {
    let picker = api.parts.find((part) => part.name === 'Picker')!
    assert.deepEqual(picker.props.bases, [{ element: 'div', omit: [] }])
    assert.deepEqual(
      picker.props.members.map((member) => [member.name, member.description]),
      [['name', 'Names the value in the form.']],
    )
    assert.deepEqual(
      picker.oneOf.map((shape) => [shape.name, shape.bases]),
      [
        ['PickerSingleProps', []],
        ['PickerMultipleProps', []],
      ],
    )
    assert.deepEqual(
      picker.oneOf.map((shape) => shape.members.map((member) => `${member.name}: ${member.type}`)),
      [
        ['multiple: false', 'value: Value'],
        ['multiple: true', 'value: Value[]'],
      ],
    )
  })

  it('reads a constant that names another part as that part, under its own name', () => {
    let meter = api.parts.find((part) => part.name === 'Meter')!
    let gauge = api.parts.find((part) => part.name === 'Gauge')!
    assert.equal(gauge.alias, 'Meter')
    assert.deepEqual(gauge.props, meter.props)
    assert.ok(!api.values.some((value) => value.name === 'Gauge'))
  })

  it('reads inline props', () => {
    let counter = api.parts.find((part) => part.name === 'Counter')!
    assert.deepEqual(
      counter.props.members.map((member) => member.name),
      ['start'],
    )
  })

  it('reads an event class with the type it dispatches, its constant and its fields', () => {
    assert.deepEqual(api.events, [
      {
        name: 'MeterChangeEvent',
        type: 'remixcn:meter-change',
        typeConstant: 'meterChangeType',
        description: 'Dispatched before the value changes.',
        fields: [{ name: 'value', type: 'number', optional: false, description: '' }],
      },
    ])
  })

  it('reads functions, other classes, values and types apart', () => {
    assert.deepEqual(
      api.functions.map((entry) => [entry.name, entry.kind]),
      [
        ['MeterError', 'class'],
        ['clamp', 'function'],
      ],
    )
    assert.deepEqual(
      api.values.map((entry) => entry.name),
      ['meterChangeType', 'meterSizes'],
    )
    assert.deepEqual(
      api.types.map((entry) => entry.name),
      ['MeterSize', 'MeterProps', 'PickerSingleProps', 'PickerProps'],
    )
  })

  it('reads the values a module passes on from another, but not its types', () => {
    assert.deepEqual(api.reexports, [
      { name: 'MeterMenuItem', original: 'DropdownMenuItem', from: '#remixcn/ui/dropdown-menu.tsx' },
      {
        name: 'dropdownMenuOpenChangeType',
        original: 'dropdownMenuOpenChangeType',
        from: '#remixcn/ui/dropdown-menu.tsx',
      },
    ])
  })

  it('reads a module without mixins as before, with no mixins or namespaces', () => {
    assert.deepEqual(api.mixins, [])
    assert.deepEqual(api.namespaces, [])
  })
})

describe('readApi on a mixin entry', () => {
  let api = readApi(mixinSource, loadLib)

  it('takes in a mixin and an event passed on from registry/lib as its own, with where they come from', () => {
    let button = api.mixins.find((mixin) => mixin.name === 'button')!
    assert.deepEqual(button, {
      name: 'button',
      description: 'Gives a button its look.',
      host: 'HTMLButtonElement',
      args: [{ name: 'options', type: 'ButtonOptions', optional: true, description: '' }],
      options: {
        argument: 'options',
        type: 'ButtonOptions',
        bases: [],
        members: [
          { name: 'variant', type: "'default' | 'outline'", optional: true, description: "The button's look." },
          { name: 'size', type: "'sm' | 'default'", optional: true, description: '' },
        ],
      },
      from: '#remixcn/lib/button.ts',
    })
    assert.deepEqual(
      api.events.map((event) => [event.name, event.type, event.typeConstant, event.fields]),
      [['ButtonPressEvent', 'remixcn:button-press', 'buttonPressType', []]],
    )
    assert.deepEqual(
      api.values.map((value) => value.name),
      ['sheetLabels', 'buttonPressType'],
    )
    assert.deepEqual(api.reexports, [])
  })

  it('reads a mixin with typed options written in place', () => {
    let field = api.mixins.find((mixin) => mixin.name === 'field')!
    assert.equal(field.host, 'HTMLElement')
    assert.equal(field.description, "Marks a field's control.")
    assert.deepEqual(
      field.options?.members.map((member) => [member.name, member.type, member.optional]),
      [['invalid', 'boolean', true]],
    )
  })

  it("reads a namespace's roles: its Context's props, mixins without options or with typed options, a shared mixin and a value", () => {
    assert.deepEqual(
      api.namespaces.map((namespace) => [namespace.name, namespace.description]),
      [['sheet', "The sheet's roles, and the Context they share."]],
    )
    let roles = api.namespaces[0]!.roles
    assert.deepEqual(
      roles.map((role) => [role.name, role.description, role.mixin ? 'mixin' : role.part ? 'part' : 'value']),
      [
        ['Context', 'Holds the open state its trigger, surface and close share.', 'part'],
        ['trigger', 'Opens the sheet.', 'mixin'],
        ['surface', 'The sheet itself, on a native dialog.', 'mixin'],
        ['close', 'Closes the sheet, sending its value.', 'mixin'],
        ['dismiss', 'Closes a layer on a press outside it.', 'mixin'],
        ['sides', 'The edges a sheet slides in from.', 'value'],
      ],
    )
    let role = (name: string) => roles.find((entry) => entry.name === name)!
    assert.deepEqual(
      role('Context').part!.props.members.map((member) => [member.name, member.description]),
      [
        ['defaultOpen', 'Whether the sheet starts open.'],
        ['children', ''],
      ],
    )
    assert.deepEqual(
      [role('trigger').mixin!.host, role('trigger').mixin!.args, role('trigger').mixin!.options],
      ['HTMLButtonElement', [], undefined],
    )
    assert.equal(role('surface').mixin!.host, 'HTMLDialogElement')
    assert.deepEqual(
      role('surface').mixin!.options?.members.map((member) => [member.name, member.description]),
      [['side', 'The edge the sheet slides in from.']],
    )
    assert.deepEqual(role('close').mixin!.args, [{ name: 'value', type: 'string', optional: true, description: '' }])
    assert.equal(role('close').mixin!.options, undefined)
    assert.equal(role('dismiss').mixin!.from, '#remixcn/lib/sheet-layer.ts')
    assert.deepEqual(
      role('dismiss').mixin!.options?.members.map((member) => [member.name, member.optional]),
      [['onDismiss', false]],
    )
  })

  it('lists every export once, mixins and namespaces after the values, for the page and the conformance report', () => {
    assert.deepEqual(exportedNames(api), [
      'ButtonPressEvent',
      'sheetLabels',
      'buttonPressType',
      'field',
      'button',
      'sheet',
    ])
  })

  it('reads an object without a mixin as a value, and fails on a name registry/lib lacks', () => {
    assert.ok(!api.namespaces.some((namespace) => namespace.name === 'sheetLabels'))
    assert.throws(
      () => readApi(`export { missing } from '#remixcn/lib/button.ts'\n`, loadLib),
      /#remixcn\/lib\/button\.ts exports no missing/,
    )
  })
})

describe('readApi on a function that returns a mixin', () => {
  let api = readApi(
    `import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

const shapeRule = css({ borderRadius: '4px' })

export interface BadgeOptions {
  /** Its look. */
  variant?: 'default' | 'outline'
}

/** Gives the element you render a placeholder look. */
export function shape(): MixInput<HTMLElement> {
  return [shapeRule, attrs({ 'data-slot': 'shape' })]
}

/** Gives a badge its look. */
export function badge({ variant = 'default' }: BadgeOptions = {}): MixInput<HTMLSpanElement> {
  return [shapeRule, attrs({ 'data-variant': variant })]
}

/** Draws a mark for a size and a callback. */
export function mark(size: number, onDone?: (event: Event) => void): MixInput {
  return [shapeRule]
}

/** Formats a count. */
export function formatCount(count: number): string {
  return String(count)
}
`,
    loadLib,
  )

  it('reads it as a mixin with its host and arguments, and other functions as functions', () => {
    assert.deepEqual(
      api.mixins.find((mixin) => mixin.name === 'shape'),
      {
        name: 'shape',
        description: 'Gives the element you render a placeholder look.',
        host: 'HTMLElement',
        args: [],
      },
    )
    let badge = api.mixins.find((mixin) => mixin.name === 'badge')!
    assert.equal(badge.host, 'HTMLSpanElement')
    assert.deepEqual(badge.args, [{ name: 'options', type: 'BadgeOptions', optional: true, description: '' }])
    assert.deepEqual(
      badge.options?.members.map((member) => [member.name, member.type, member.optional]),
      [['variant', "'default' | 'outline'", true]],
    )
    assert.deepEqual(
      api.mixins.find((mixin) => mixin.name === 'mark')?.args.map((arg) => [arg.name, arg.type, arg.optional]),
      [
        ['size', 'number', false],
        ['onDone', '(event: Event) => void', true],
      ],
    )
    assert.equal(api.mixins.find((mixin) => mixin.name === 'mark')?.host, 'Element')
    assert.deepEqual(
      api.functions.map((entry) => entry.name),
      ['formatCount'],
    )
    assert.deepEqual(exportedNames(api), ['formatCount', 'shape', 'badge', 'mark'])
  })
})

describe('the API reference of a mixin entry', () => {
  let render = () =>
    renderToString(
      jsx('div', {
        'data-docs-page': '',
        children: jsx(ApiReference, {
          api: readApi(mixinSource, loadLib),
          reference: { title: 'Sheet', target: 'registry/ui/sheet.tsx' },
        }),
      }),
    )
  let info = { title: 'Sheet', description: 'A panel.', url: 'https://remixcn.com/docs/components/sheet/' }

  it('documents each export once, as a part, mixin, namespace, event or value, never as a re-export', async () => {
    let html = await render()
    let headings = [...html.matchAll(/<h3 [^>]*><code[^>]*>([^<]+)<\/code><\/h3>/g)].map(([, name]) => name!)
    let rows = [...html.matchAll(/aria-label="Sheet functions and values"[\s\S]*?<\/table>/g)].flatMap(([table]) =>
      [...table.matchAll(/<tr[^>]*><td[^>]*><code[^>]*>([^<]+)<\/code><\/td>/g)].map(([, name]) => name!),
    )
    let documented = [...headings, ...rows]
    assert.deepEqual(documented, [...new Set(documented)])
    assert.deepEqual(documented.sort(), [
      'ButtonPressEvent',
      'button',
      'buttonPressType',
      'field',
      'sheet',
      'sheetLabels',
    ])
    assert.ok(!html.includes(' parts from '), html)
  })

  it("links each of a namespace's roles to its own heading, which names it as a caller writes it", async () => {
    let html = await render()
    let links = [...html.matchAll(/<a href="#(api-sheet-[a-z-]+)"[^>]*><code[^>]*>([^<]+)<\/code><\/a>/g)]
    assert.deepEqual(
      links.map(([, , name]) => name),
      [
        'sheet.Context',
        'sheet.trigger()',
        'sheet.surface(options?)',
        'sheet.close(value?)',
        'sheet.dismiss(options)',
        'sheet.sides',
      ],
    )
    for (let [, id, name] of links) {
      let target = [...html.matchAll(new RegExp(`<h4 id="${id}"[^>]*><code[^>]*>([^<]+)</code></h4>`, 'g'))]
      assert.deepEqual(
        target.map(([, heading]) => heading),
        [name],
      )
    }
  })

  it('gives the Markdown twin the same headings in the same order, with its links resolved and its tables', async () => {
    let html = await render()
    let fromHtml = [...html.matchAll(/<h([34])[^>]*>(?:<code[^>]*>([^<]+)<\/code>|([^<]+))<\/h\1>/g)].map(
      ([, level, code, text]) => `${'#'.repeat(Number(level))} ${code ? `\`${code}\`` : text}`,
    )
    let markdown = articleMarkdown(html, info)
    assert.deepEqual(markdown.match(/^#{3,4} .*$/gm), fromHtml)
    for (let excerpt of [
      'Its members: [`sheet.Context`](https://remixcn.com/docs/components/sheet/#api-sheet-context), [`sheet.trigger()`](https://remixcn.com/docs/components/sheet/#api-sheet-trigger),',
      '#### `sheet.Context`\n\nHolds the open state its trigger, surface and close share.\n\n| Prop | Type | Description |',
      '| `defaultOpen?` | `boolean` | Whether the sheet starts open. |',
      '#### `sheet.trigger()`\n\nOpens the sheet.\n\nIt attaches to an `HTMLButtonElement`.\n\nIt takes no options.\n',
      "| `variant?` | `'default' \\| 'outline'` | The button's look. |",
      'Shared from [registry/lib/button.ts](https://github.com/janhesters/remixcn/blob/main/registry/lib/button.ts), which installs with this entry.',
      '| `value?` | `string` | Optional. |',
      'Pass a mixin to the `mix` prop of an element you render, beside your own [mixins](https://remixcn.com/docs/remix-components/#mixins).',
      '#### `sheet.dismiss(options)`\n\nCloses a layer on a press outside it.\n\nShared from',
    ]) {
      assert.ok(markdown.includes(excerpt), `${excerpt}\n\n${markdown}`)
    }
  })

  it('says nothing about mixins on the page of a module without them', async () => {
    let html = await renderToString(
      jsx(ApiReference, { api: readApi(source), reference: { title: 'Meter', target: 'registry/ui/meter.tsx' } }),
    )
    assert.ok(!html.includes('Pass a mixin'), html)
  })
})

const callableSource = `import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

export interface PanelOptions {
  /** How tight the panel's padding is. */
  size?: 'default' | 'sm'
}

function root(options: PanelOptions = {}): MixInput<HTMLElement> {
  return [css({}), attrs({ 'data-size': options.size })]
}

/** A row above the panel's body. */
function header(): MixInput<HTMLElement> {
  return [css({})]
}

function copy(text: string, options: { label?: string } = {}): MixInput<HTMLButtonElement> {
  return [css({})]
}

/** The panel's surface, and the roles of its parts. */
export const panel = Object.assign(root, {
  header,
  /** Copies the text when its button is pressed. */
  copy,
})
`

describe('readApi on a namespace that is a mixin too', () => {
  let api = readApi(callableSource)

  it('reads the call with its options, and its roles from functions that return mixins', () => {
    assert.deepEqual(exportedNames(api), ['panel'])
    let [panel] = api.namespaces
    assert.equal(panel!.description, "The panel's surface, and the roles of its parts.")
    assert.equal(panel!.call?.name, 'panel')
    assert.equal(panel!.call?.host, 'HTMLElement')
    assert.deepEqual(
      panel!.call?.options?.members.map((member) => [member.name, member.description]),
      [['size', "How tight the panel's padding is."]],
    )
    assert.deepEqual(
      panel!.roles.map((role) => [role.name, role.description, role.mixin?.host]),
      [
        ['header', "A row above the panel's body.", 'HTMLElement'],
        ['copy', 'Copies the text when its button is pressed.', 'HTMLButtonElement'],
      ],
    )
    assert.deepEqual(
      panel!.roles[1]!.mixin!.args.map((arg) => [arg.name, arg.optional]),
      [
        ['text', false],
        ['options', true],
      ],
    )
  })

  it('shows how to call it before its members, on the page', async () => {
    let html = await renderToString(
      jsx(ApiReference, { api, reference: { title: 'Panel', target: 'registry/ui/panel.tsx' } }),
    )
    let call = html.indexOf('Call it as <code')
    assert.ok(call !== -1, html)
    assert.ok(html.includes('aria-label="panel(options?) options"'), html)
    assert.ok(call < html.indexOf('Its members'), html)
    for (let name of ['panel.header()', 'panel.copy(text, options?)']) assert.ok(html.includes(name), html)
  })
})

describe('readModuleApi', () => {
  it("reads the shared mixins of registry/lib with their options, such as composite's roving focus", () => {
    let roving = readModuleApi('registry/lib/composite.ts').mixins.find((mixin) => mixin.name === 'rovingFocus')!
    assert.equal(roving.host, 'HTMLElement')
    assert.equal(roving.options?.type, 'RovingFocusOptions')
    assert.ok(roving.options!.members.some((member) => member.name === 'orientation'))
  })

  it('reads registry source only', () => {
    assert.ok(readModuleApi('registry/ui/checkbox.tsx').parts.some((part) => part.name === 'Checkbox'))
    assert.throws(() => readModuleApi('apps/docs/app/site.ts'), /registry source only/)
    assert.throws(() => readModuleApi('registry/ui/../../package.json'), /registry source only/)
  })
})

describe('splitTopLevel', () => {
  it('splits outside brackets and quotes only', () => {
    assert.deepEqual(splitTopLevel("a: Record<string, number>, b: 'x, y', c: () => void", ','), [
      'a: Record<string, number>',
      "b: 'x, y'",
      'c: () => void',
    ])
  })
})
