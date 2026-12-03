// Writes the "Scripted steps" section of each batch #247 comparison page from
// the after-fix phase of its interactions.json, which interactions.ts records.
// It replaces the page's section from its heading to the end and leaves the
// rest of the page as it is. An example counts as the same only when every
// group of steps that ran on both sites leaves the same state in all four
// combinations; a group that ran on one site only, or a run that failed,
// counts as a difference or as pending, never as the same.
//
// Usage: node docs/component-parity/batches/247/steps-page.ts [--only field,label]
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

const root = 'docs/component-parity'
const components = ['checkbox', 'radio-group', 'switch', 'label', 'field']
const combos = ['desktop-light', 'desktop-dark', 'mobile-light', 'mobile-dark']
const shotStates = [
  'hover',
  'toggled',
  'focus',
  ...[1, 2, 3, 4].flatMap((n) => [`select-${n}-open`, `select-${n}-chosen`]),
  'slider-focus',
]

type Json = Record<string, any>

const isObject = (value: unknown): value is Json => typeof value === 'object' && value !== null && !Array.isArray(value)
const sub = (value: unknown, key: string): Json => (isObject(value) && isObject(value[key]) ? value[key] : {})

/** What the toggle steps left, in a form both sites share. */
function toggles(steps: Json) {
  let disabledOnly = steps.disabledClick
  if (!isObject(steps.pointer))
    return isObject(disabledOnly) ? { disabled: disabledOnly.before.checked === disabledOnly.after.checked } : null
  let state = (key: string, after: string) => {
    let value = sub(steps[key], after)
    return Object.keys(value).length ? [value.checked, value.focused, value.focusVisible] : null
  }
  let arrow = steps.arrowDown
  let disabled = steps.disabledClick
  return {
    pointer: state('pointer', 'after'),
    label: state('label', 'after'),
    tab: typeof sub(steps, 'tab').reached === 'string' ? 'not a toggle' : state('tab', 'reached'),
    space: state('space', 'after'),
    // The names may differ, as each page explains, so ArrowDown counts by what it does.
    arrowDown: isObject(arrow) ? Boolean(arrow.focused) && (arrow.checked ?? []).includes(arrow.focused) : null,
    disabled: isObject(disabled) ? disabled.before.checked === disabled.after.checked : null,
    moved: ['pointer', 'label', 'space'].map((key) => sub(steps, key).previewShift ?? null),
  }
}

const popupSteps = ['click', 'escape', 'arrowDownOpens', 'arrowDownEnter']
// A shift of a pixel or less is rounding, not movement.
const movedFrom = (state: Json) => Math.abs(state.triggerShift ?? 0) > 1 || Math.abs(state.scrollShift ?? 0) > 1

/** What one select's steps left, without the shown value's language. */
function oneSelect(value: Json) {
  if (value.start.kind === 'native select') return { kind: 'native select' }
  let state = (key: string) => [value[key].open, value[key].triggerFocused]
  return {
    kind: 'popup',
    options: value.click.options,
    click: state('click'),
    escape: state('escape'),
    arrowDownOpens: state('arrowDownOpens'),
    arrowDownEnter: state('arrowDownEnter'),
    chose: value.arrowDownEnter.value !== value.start.value,
    moved: popupSteps.map((key) => movedFrom(value[key])),
  }
}

/** What every select's steps left, in the order the example shows them. */
function select(steps: Json) {
  return Array.isArray(steps.select) ? steps.select.map(oneSelect) : null
}

function slider(steps: Json) {
  let value = steps.slider
  if (!isObject(value)) return null
  return [value.start.value, ...Object.values(value.keys as Json).map((key: Json) => key.value)]
}

function text(steps: Json) {
  let value = steps.text
  return isObject(value) ? [value.value, value.focused] : null
}

const groups: Record<string, (steps: Json) => any> = { toggles, select, slider, text }

/** Whether two popup selects differ only in where focus sits while the list is open. */
function focusWhileOpenOnly(a: Json, b: Json) {
  let open = ['click', 'arrowDownOpens']
  return Object.keys(a).every((key) =>
    open.includes(key)
      ? a[key][0] === b[key][0] && b[key][1] === true
      : JSON.stringify(a[key]) === JSON.stringify(b[key]),
  )
}

/** How the selects of the two sites differ, select by select, in words. */
function selectDifferences(a: Json[], b: Json[]) {
  if (a.length !== b.length) return [`select: ${a.length} against ${b.length} selects`]
  return a.flatMap((left, index) => {
    let right = b[index]
    if (left.kind !== right.kind) return [`select: ${left.kind} against ${right.kind}`]
    if (JSON.stringify(left) === JSON.stringify(right)) return []
    if (focusWhileOpenOnly(left, right)) return ['select: focus stays on the trigger while open']
    return ['select']
  })
}

/** Compares the two sites of one example in every combination. */
function compare(combosOfExample: Json) {
  let differences = new Set<string>()
  let pending = false
  let ran = new Set<string>()
  for (let combo of combos) {
    let shadcn = combosOfExample[combo]?.shadcn
    let remixcn = combosOfExample[combo]?.remixcn
    if (!isObject(shadcn) || !isObject(remixcn) || 'error' in shadcn || 'error' in remixcn) {
      pending = true
      continue
    }
    for (let [name, read] of Object.entries(groups)) {
      let a = read(sub(shadcn, 'steps'))
      let b = read(sub(remixcn, 'steps'))
      if (a === null && b === null) continue
      ran.add(name)
      if (a && b && name === 'select') for (let difference of selectDifferences(a, b)) differences.add(difference)
      else if (JSON.stringify(a) !== JSON.stringify(b)) differences.add(name === 'toggles' ? 'toggle' : name)
    }
  }
  if (pending) return 'pending: a run failed or is missing'
  if (differences.size) return `no: ${[...differences].join(', ')}`
  if (!ran.size) return 'nothing to script'
  return 'yes'
}

const quote = (value: string) => `“${value}”`

/** What RemixCN's steps did, in words. */
function outcome(side: unknown) {
  if (!isObject(side)) return String(side)
  if ('error' in side) return `the run failed: ${side.error}`
  let steps = sub(side, 'steps')
  let parts: string[] = []
  let after = (key: string, field: string) => sub(steps[key], field)
  if (after('pointer', 'after').checked) parts.push(`click → ${after('pointer', 'after').checked}`)
  if (after('label', 'after').checked) parts.push(`label → ${after('label', 'after').checked}`)
  if (typeof sub(steps, 'tab').reached === 'string') parts.push('Tab reaches a text field or button first')
  else if (after('tab', 'reached').label !== undefined)
    parts.push(`Tab reaches it${after('tab', 'reached').focusVisible ? ' with a ring' : ''}`)
  if (after('space', 'after').checked) parts.push(`Space → ${after('space', 'after').checked}`)
  let arrow = steps.arrowDown
  if (isObject(arrow) && arrow.focused)
    parts.push(
      `ArrowDown → ${arrow.focused} focused${(arrow.checked ?? []).includes(arrow.focused) ? ' and checked' : ''}`,
    )
  let disabled = steps.disabledClick
  if (isObject(disabled))
    parts.push(
      disabled.before.checked === disabled.after.checked
        ? 'disabled click changes nothing'
        : 'disabled click CHANGED it',
    )
  for (let chosen of Array.isArray(steps.select) ? (steps.select as Json[]) : []) {
    if (chosen.start.kind === 'native select')
      parts.push(`${chosen.name}, a native select: ArrowDown shows ${quote(chosen.arrowDown.value)}`)
    else {
      let still = popupSteps.every((key) => !movedFrom(chosen[key]))
      parts.push(
        `${chosen.name}: a click opens ${chosen.click.options} options, Escape closes it${chosen.escape.triggerFocused ? ' with focus back on the trigger' : ''}, ArrowDown opens it and Enter chooses ${quote(chosen.arrowDownEnter.value)}${chosen.arrowDownEnter.open ? '' : ' and closes it'}${chosen.arrowDownEnter.triggerFocused ? ' with focus back' : ''}${still ? ', and neither the trigger nor the page moves' : ', and the trigger or the page moves'}`,
      )
    }
  }
  let thumb = steps.slider
  if (isObject(thumb))
    parts.push(
      `slider: ${thumb.start.value}, then ${Object.entries(thumb.keys as Json)
        .map(([key, value]: [string, Json]) => `${key} ${value.value}`)
        .join(', ')}`,
    )
  let typed = steps.text
  if (isObject(typed)) parts.push(`typing fills the first text field${typed.focused ? ', which keeps focus' : ''}`)
  return parts.join('; ') || 'nothing to script'
}

function durations(side: unknown) {
  let animations = sub(sub(side, 'steps'), 'pointer').animations as string[] | undefined
  return [...new Set((animations ?? []).map((animation) => animation.split(' ').at(-1)))].sort().join(', ') || 'none'
}

function moved(combosOfExample: Json) {
  let shifts: number[] = []
  for (let combo of combos)
    for (let side of ['shadcn', 'remixcn']) {
      let steps = sub(combosOfExample[combo]?.[side], 'steps')
      for (let key of ['pointer', 'label', 'space']) {
        let shift = sub(steps, key).previewShift
        if (typeof shift === 'number') shifts.push(Math.abs(shift))
      }
      for (let chosen of Array.isArray(steps.select) ? (steps.select as Json[]) : [])
        for (let key of [...popupSteps, 'arrowDown'])
          for (let shift of [sub(chosen, key).triggerShift, sub(chosen, key).scrollShift])
            if (typeof shift === 'number') shifts.push(Math.abs(shift))
    }
  return shifts.length ? `${Math.max(...shifts)}px` : 'n/a'
}

function section(name: string) {
  let evidence = `evidence/${name}`
  let capture = JSON.parse(readFileSync(join(root, evidence, 'capture.json'), 'utf8'))
  let fix = JSON.parse(readFileSync(join(root, evidence, 'interactions.json'), 'utf8')).fix
  let lines = [
    '## Scripted steps',
    '',
    "`interactions.ts` loads each page fresh in each theme and window and runs each group of steps on the example's first enabled control of its kind, on both sites:",
    '',
    '- **Toggles:** it hovers the checkbox, radio or switch, clicks it, clicks its own label when it has one outside it, reaches it with Tab from just before the example and presses Space, presses ArrowDown in a radio group, and force-clicks the first disabled one.',
    "- **Selects:** for every select of the example in turn, such as a form's Month and Year, it opens it with a click, closes it with Escape, then opens it with ArrowDown and chooses the next option with ArrowDown and Enter, reading after each step how far the trigger and the page moved. A native select takes ArrowDown alone.",
    '- **Sliders:** it focuses the first thumb and presses ArrowRight, ArrowLeft, PageUp, Home and End.',
    '- **Text fields:** it clicks the first one and types.',
    '',
    `It records the state after each step, the transitions that ran, how far the example and the page moved, and the focus ring. [\`interactions.json\`](${evidence}/interactions.json) holds both phases, \`baseline\` and \`fix\`. The fix phase ran on ${fix.inputs.capturedAt.slice(0, 10)} against ${fix.inputs.remixcnBuild === 'the deployed site' ? 'the deployed site' : `the Pages build of commit \`${fix.inputs.remixcnBuild}\``}.`,
    '',
    '"Same steps" compares every group that ran on either site, in all four combinations. A group that ran on one site only counts as a difference, and a failed run as pending. ArrowDown in a radio group counts the same when it focuses and checks the next radio on both sites, since the names may differ, as the findings above explain for choice cards named by their title. Each select counts the same when it opens, closes, chooses, gives focus back and moves or stays still the same way as the reference\'s select in the same place.',
    '',
    'RemixCN at 1280 in light:',
    '',
    '| Example | RemixCN, after each step | Same steps as the reference | Moved | Transitions: reference, RemixCN | Pairs |',
    '| --- | --- | --- | --- | --- | --- |',
  ]
  for (let example of capture.examples) {
    let combosOfExample = fix.examples[example.id] ?? {}
    let light = combosOfExample['desktop-light'] ?? {}
    let same = example.shadcn ? compare(combosOfExample) : 'RemixCN only'
    let links = shotStates
      .map((state) => `${example.id}-desktop-light-${state}.webp`)
      .filter((file) => existsSync(join(root, evidence, 'interaction-pairs', file)))
      .map(
        (file) =>
          `[${file.replace(/^.*-desktop-light-/, '').replace('.webp', '')}](${evidence}/interaction-pairs/${file})`,
      )
      .join(', ')
    lines.push(
      `| ${example.title} | ${outcome(light.remixcn)} | ${same} | ${moved(combosOfExample)} | ${example.shadcn ? durations(light.shadcn) : 'n/a'}; ${durations(light.remixcn)} | ${links} |`,
    )
  }
  lines.push(
    '',
    '"Moved" is the largest shift on either site: of the example after any toggle step, and of a select\'s trigger or the page after any select step. The baseline run, against the public sites, missed the reference\'s separate labels, which name a hidden input beside the control, and ran no select, slider or text steps; the after-fix run does both.',
  )
  return `${lines.join('\n')}\n`
}

let { values } = parseArgs({ options: { only: { type: 'string' } } })
for (let name of values.only?.split(',') ?? components) {
  let file = join(root, `${name}.md`)
  let page = readFileSync(file, 'utf8')
  let at = page.indexOf('\n## Scripted steps\n')
  if (at < 0) throw new Error(`${file} has no Scripted steps section`)
  writeFileSync(file, `${page.slice(0, at + 1)}${section(name)}`)
  process.stdout.write(`Wrote ${file}\n`)
}
