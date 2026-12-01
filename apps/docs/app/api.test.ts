import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readApi, readModuleApi, splitTopLevel } from './api.ts'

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
})

describe('readModuleApi', () => {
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
