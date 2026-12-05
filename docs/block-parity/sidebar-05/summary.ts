// Writes the measured differences between shadcn's capture and one RemixCN
// capture of `capture.ts` as Markdown: per view, window and theme, each part
// whose computed styles or box differ, then each behavior record that differs.
// A movement compares the animations that ran and its first and last frame,
// and the open drawer's accessibility trees show side by side.
//
// Usage: node --import remix/node-tsx docs/block-parity/sidebar-05/summary.ts --in <dir>
//   --label after > summary.md
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

type Record_ = Record<string, unknown> & { view: string; window: string; theme: string }
type Part = Record<string, unknown> & { box: Record<string, number> }

let { values } = parseArgs({ options: { in: { type: 'string' }, label: { type: 'string', default: 'after' } } })
let read = (label: string): Record_[] => JSON.parse(readFileSync(join(values.in!, label, 'capture.json'), 'utf8'))
let shadcn = read('shadcn')
let remixcn = read(values.label!)
let key = (record: Record_) => `${record.view}-${record.window}-${record.theme}`
let cell = (value: unknown) =>
  (typeof value === 'string' ? value : JSON.stringify(value)).replaceAll('|', '\\|').replaceAll('\n', ' ')

let behaviors = [
  'frameShown',
  'frameWidth',
  'sections',
  'focusOrder',
  'searchFocus',
  'searchTyped',
  'searchSubmit',
  'pointer',
  'pointerFocus',
  'hover',
  'subHover',
  'triggerFocus',
  'keyboardEnter',
  'keyboardSpace',
  'contentScroll',
  'overflow',
  'collapseMotion',
  'collapsed',
  'collapsedFocus',
  'reopenMotion',
  'reopened',
  'drawerOpenMotion',
  'drawer',
  'drawerSections',
  'drawerFocusOrder',
  'drawerSearch',
  'drawerPointer',
  'drawerTriggerFocus',
  'drawerKeyboardEnter',
  'drawerKeyboardSpace',
  'drawerOverflow',
  'drawerCloseMotion',
  'drawerClosed',
  'drawerClosedFocus',
  'drawerSubmit',
]

interface Movement {
  animations: { target: string; property: string; duration: unknown; delay: number; easing: string }[]
  samples: Record<string, unknown>[]
}

/** A movement reads as the sorted list of animations that ran, and where its parts started and ended. */
let project = (field: string, value: unknown) => {
  if (!field.endsWith('Motion') || !value) return value
  let { animations, samples } = value as Movement
  let frame = (sample: Record<string, unknown> | undefined) => {
    if (!sample) return null
    let { t: _t, ...parts } = sample
    return parts
  }
  return {
    animations: animations
      .map(
        (animation) =>
          `${animation.target} ${animation.property} ${Math.round(Number(animation.duration))}ms ${animation.easing}`,
      )
      .sort(),
    from: frame(samples[0]),
    to: frame(samples.at(-1)),
  }
}

let lines = [
  `# Measured differences: shadcn and RemixCN ${values.label}`,
  '',
  'Each table lists only what differs. Font families are left out: shadcn loads Geist, and RemixCN loads no font.',
  'Boxes differ only when an edge moved by more than half a pixel.',
]
for (let left of shadcn) {
  let right = remixcn.find((record) => key(record) === key(left))
  if (!right) continue
  lines.push('', `## ${key(left)}`, '')
  if (left.frameShown === false) {
    lines.push(`shadcn shows no frame here, only a picture of the block, ${left.entryWidth}px wide: ${left.entryImage}`)
    lines.push(`RemixCN shows the block live in a frame ${right.frameWidth}px wide.`)
    continue
  }
  let rows: string[] = []
  for (let field of ['rest', 'drawerParts']) {
    let a = left[field] as Record<string, Part | null> | undefined
    let b = right[field] as Record<string, Part | null> | undefined
    if (!a || !b) continue
    for (let [part, x] of Object.entries(a)) {
      let y = b[part]
      if (!x || !y) {
        if (x || y)
          rows.push(`| ${field}.${part} | present | ${x ? 'present' : 'missing'} | ${y ? 'present' : 'missing'} |`)
        continue
      }
      for (let [property, value] of Object.entries(x)) {
        if (property === 'font-family') continue
        if (property === 'box') {
          for (let edge of ['x', 'y', 'width', 'height'])
            if (Math.abs(x.box[edge] - y.box[edge]) > 0.5)
              rows.push(`| ${field}.${part} | box ${edge} | ${x.box[edge]} | ${y.box[edge]} |`)
          continue
        }
        if (JSON.stringify(value) !== JSON.stringify(y[property]))
          rows.push(`| ${field}.${part} | ${property} | ${cell(value)} | ${cell(y[property])} |`)
      }
    }
  }
  lines.push(
    rows.length
      ? '| Part | Property | shadcn | RemixCN |\n| --- | --- | --- | --- |\n' + rows.join('\n')
      : 'No style differs.',
  )
  let differing = behaviors.filter(
    (field) => JSON.stringify(project(field, left[field])) !== JSON.stringify(project(field, right[field])),
  )
  if (differing.length) {
    lines.push('', '| Behavior | shadcn | RemixCN |', '| --- | --- | --- |')
    for (let field of differing)
      lines.push(
        `| ${field} | ${cell(project(field, left[field]) ?? '')} | ${cell(project(field, right[field]) ?? '')} |`,
      )
  }
  if (left.drawerAria && right.drawerAria && left.drawerAria !== right.drawerAria)
    lines.push(
      '',
      "The open drawer's accessibility tree, shadcn first:",
      '',
      '```yaml',
      String(left.drawerAria),
      '```',
      '',
      '```yaml',
      String(right.drawerAria),
      '```',
    )
}
console.log(lines.join('\n'))
