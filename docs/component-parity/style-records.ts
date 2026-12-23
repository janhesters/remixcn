// The recorded comparison of every component page (#1476): what shadcn's page
// measured, where RemixCN's differs and why, one file per component in styles/
// and one for the docs pages around them. Everything here is plain data in, plain data out, so
// the live refresh, the local check and the table share one comparison.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const viewportNames = ['desktop', 'mobile'] as const
export const themeNames = ['light', 'dark'] as const
export type ViewportName = (typeof viewportNames)[number]
export type ThemeName = (typeof themeNames)[number]
export type Combo = `${ViewportName}-${ThemeName}`
export const combos = viewportNames.flatMap((viewport) => themeNames.map((theme): Combo => `${viewport}-${theme}`))

/** One part's normalized styles, or null when the page doesn't show the part. */
export type PartStyles = Record<string, string> | null
/** The styles of a demo in one viewport and theme: state, then part. */
export type DemoStyles = Record<string, Record<string, PartStyles>>
/** A side's styles in every combination that was measured. */
export type SideStyles = Partial<Record<Combo, DemoStyles>>

/** The property a part's presence is compared under. */
export const presence = 'presence'

/**
 * A computed height may differ by a fraction of a pixel between two layouts of
 * the same box, such as a line of 19.99px. Below half a pixel it paints alike,
 * so it counts as rounding.
 */
export const heightTolerance = 0.5

/** A value in every combination: one string, or one per theme, viewport or combination. */
type Value = string | Partial<Record<ThemeName | ViewportName | Combo, string>>

/** Why a difference is there, and what to do about it unless its reason says otherwise. */
export const statuses = {
  migration: { title: 'Nova migration', recommendation: 'fix' },
  'input-token': { title: 'Color', recommendation: 'fix' },
  'docs-page': { title: 'Docs page', recommendation: 'fix' },
  interaction: { title: 'Interaction gap', recommendation: 'fix' },
  accepted: { title: 'Accepted choice', recommendation: 'keep' },
  reference: { title: 'Reference page', recommendation: 'keep' },
} as const
export type Status = keyof typeof statuses

export interface Reason {
  status: Status
  /** Overrides what the status recommends. */
  recommendation?: 'fix' | 'keep'
  /** The ticket that has the fix, when it isn't the component's own. */
  ticket?: number
  text: string
  /** For a choice of RemixCN's: whether the owner's approval of it is on record. */
  approval?:
    'recorded' | 'partly recorded' | 'not found, so it still needs review' | 'not needed, since it paints the same'
  /** The rows of prior-decisions.md about it. */
  decisions?: number[]
  /** Where the choice or the cause is recorded: links, or files relative to docs/component-parity/. */
  evidence: string[]
}

export interface Difference {
  property: string
  /**
   * Where it is: "state · part", in the reference's own words. Without its
   * label, a part stands for every such part of that state, and with * as the
   * state, for those of every state. The check spells both out from the
   * reference, so a place the reference doesn't hold is never covered.
   */
  at: string[]
  viewports: ViewportName[]
  themes: ThemeName[]
  shadcn: string
  remixcn: string
  /** A key of the record's own or the shared reasons, or `unreviewed`, which the check refuses. */
  reason: string
}

export interface StyleRecord {
  component: string
  shadcn: { url: string; style: string; build: string; capturedAt: string; note?: string }
  remixcn: { url: string; commit: string; capturedAt: string }
  browser: string
  /** What shadcn's demo measured: state, part, property. A part it doesn't show is null. */
  reference: Record<string, Record<string, Record<string, Value> | null>>
  reasons: Record<string, Reason>
  differences: Difference[]
}

export const unreviewed = 'unreviewed'

/**
 * The reasons several components share, such as the focus outline. Each
 * exception still names its own cell and both values: a shared reason saves
 * repeating the text, and excuses nothing by itself.
 */
export const sharedReasons: Record<string, Reason> = JSON.parse(
  readFileSync(new URL('style-reasons.json', import.meta.url), 'utf8'),
)

export function reasonOf(record: StyleRecord, name: string): Reason | undefined {
  return record.reasons[name] ?? sharedReasons[name]
}

/** What's wrong with a reason: a status the table doesn't know, or no text or evidence. */
export function checkReason(name: string, reason: Reason): string[] {
  let problems: string[] = []
  if (!(reason.status in statuses)) problems.push(`the reason "${name}" has the unknown status ${reason.status}`)
  if (!reason.text.trim() || !reason.evidence.length)
    problems.push(`the reason "${name}" needs a text and its evidence`)
  if (reason.status === 'accepted' && !reason.approval)
    problems.push(`the reason "${name}" keeps a choice of RemixCN's, so it says whether its approval is on record`)
  return problems
}

function splitLayers(value: string) {
  return value.split(/,(?![^(]*\))/).map((layer) => layer.trim())
}

/** Drops shadow layers that draw nothing, such as Tailwind's transparent placeholders. */
export function normalizeShadow(value: string) {
  let drawn = splitLayers(value).filter(
    (layer) =>
      layer !== 'none' &&
      !/rgba\([^)]*, 0\)|\btransparent\b/.test(layer) &&
      /[1-9]/.test(layer.replace(/\([^)]*\)/, '')),
  )
  return drawn.join(', ') || 'none'
}

/** Any color that draws nothing is transparent, whatever its channels. */
function clear(color: string) {
  return /^rgba\(.*, 0\)$/.test(color) ? 'transparent' : color
}

function rounded(value: string) {
  return value.replace(/-?\d+\.\d+(?=px)/g, (number) => String(Math.round(Number(number) * 100) / 100))
}

/** What the page read from the browser for one element, its colors already as rgb. */
export interface RawStyles {
  computed: Record<string, string>
  /** The box's own size, for corners given in percent. */
  width: number
  height: number
  svg: boolean
  /** A text the docs' font has no letters for, such as Arabic, so the machine's own font decides where it wraps. */
  borrowed?: boolean
}

export const borderSides = ['top', 'right', 'bottom', 'left'] as const

/** Four sides as CSS writes them: one value when all agree, else top, right, bottom and left. */
function sides(values: string[]) {
  return new Set(values).size === 1 ? values[0] : values.join(' | ')
}

/**
 * Writes equivalent CSS alike: a border side without a width or style has no
 * style or color, an outline that draws nothing is none, a missing gap is 0px,
 * and a corner of 9999px, infinity or half a square box is full.
 */
export function normalizeStyles({ computed, width, height, svg, borrowed }: RawStyles): Record<string, string> {
  let border = borderSides.map((side) => {
    let style = computed[`border-${side}-style`]
    let size = style === 'none' || style === 'hidden' ? '0px' : computed[`border-${side}-width`]
    let drawn = size !== '0px'
    return { size, style: drawn ? style : 'none', color: drawn ? clear(computed[`border-${side}-color`]) : 'none' }
  })
  let radius = computed['border-radius']
    .replace(/[\d.e+]+px/g, (length) => (parseFloat(length) >= 9999 ? 'full' : length))
    .replace(/\b50%/g, Math.abs(width - height) < heightTolerance ? 'full' : '50%')
  let spaced = /flex|grid/.test(computed.display) || computed['column-count'] !== 'auto'
  let outlined = computed['outline-style'] !== 'none' && computed['outline-width'] !== '0px'
  let styles: Record<string, string> = {
    height: computed.height,
    padding: computed.padding,
    gap: spaced ? computed.gap.replaceAll('normal', '0px') : '0px',
    'font-size': computed['font-size'],
    'font-family': splitLayers(computed['font-family'])[0].replace(/["']/g, ''),
    'border-radius': radius,
    'border-width': sides(border.map((side) => side.size)),
    'border-style': sides(border.map((side) => side.style)),
    'border-color': sides(border.map((side) => side.color)),
    'background-color': clear(computed['background-color']),
    'background-image': computed['background-image'].replace(/url\([^)]*\)/g, 'url()'),
    'box-shadow': normalizeShadow(computed['box-shadow']),
    outline: outlined
      ? `${computed['outline-width']} ${computed['outline-style']} ${clear(computed['outline-color'])} offset ${computed['outline-offset']}`
      : 'none',
    // Only an SVG paints its fill, so an icon one side draws with CSS has none.
    fill: svg ? clear(computed.fill) : 'none',
  }
  if (borrowed) delete styles.height
  return Object.fromEntries(Object.entries(styles).map(([property, value]) => [property, rounded(value)]))
}

/** The properties a focused part can change, so a focus state doesn't repeat the part's rest measures. */
export const focusProperties = [
  'border-width',
  'border-style',
  'border-color',
  'background-color',
  'box-shadow',
  'outline',
]

/** How far two target widths may be apart, since the two sites' fonts give the same label another width. */
export const targetWidthTolerance = 0.12

/** How far two colors' channels may be apart, since each engine step that mixes them rounds. */
export const channelTolerance = 1

function sameColors(left: string, right: string) {
  let pattern = /rgba?\(([^)]*)\)/g
  if (!left.includes('rgb') || left.replace(pattern, '') !== right.replace(pattern, '')) return false
  let [first, second] = [left, right].map((value) =>
    [...value.matchAll(pattern)].map((match) => match[1].split(', ').map(Number)),
  )
  return first.every(
    (color, index) =>
      // A color without its alpha is opaque, so both have to have one or neither.
      color.length === second[index].length &&
      color.every((channel, at) => Math.abs(channel - second[index][at]) <= (at === 3 ? 0.005 : channelTolerance)),
  )
}

export function sameValue(property: string, left: string, right: string) {
  if (left === right || sameColors(left, right)) return true
  let numbers = [left, right].map((value) => value.split(' ').map(parseFloat))
  let within = (limit: (first: number, second: number) => number) =>
    numbers[0].length === numbers[1].length &&
    numbers[0].every((first, index) => Math.abs(first - numbers[1][index]) <= limit(first, numbers[1][index]))
  // A target is sampled each pixel, so its edges may fall one apart.
  if (property === 'target height' || property === 'target beyond box' || property === 'target gap')
    return within(() => 1)
  if (property === 'target width')
    return within((first, second) => Math.max(4, targetWidthTolerance * Math.max(first, second)))
  if (property !== 'height') return false
  return Math.abs(numbers[0][0] - numbers[1][0]) < heightTolerance
}

function parseCombo(combo: Combo) {
  let [viewport, theme] = combo.split('-') as [ViewportName, ThemeName]
  return { viewport, theme }
}

/** Folds a value per combination into the shortest form that says the same. */
export function foldValue(values: Partial<Record<Combo, string>>): Value {
  let measured = combos.filter((combo) => values[combo] !== undefined)
  let complete = measured.length === combos.length
  if (complete && new Set(Object.values(values)).size === 1) return values[combos[0]]!
  for (let axis of [themeNames, viewportNames] as const) {
    let key = axis === themeNames ? ('theme' as const) : ('viewport' as const)
    let groups = axis.map((name) => measured.filter((combo) => parseCombo(combo)[key] === name))
    if (complete && groups.every((group) => new Set(group.map((combo) => values[combo])).size === 1))
      return Object.fromEntries(axis.map((name, index) => [name, values[groups[index][0]]!]))
  }
  return Object.fromEntries(measured.map((combo) => [combo, values[combo]!]))
}

export function unfoldValue(value: Value, combo: Combo): string | undefined {
  if (typeof value === 'string') return value
  let { viewport, theme } = parseCombo(combo)
  return value[combo] ?? value[theme] ?? value[viewport]
}

/** A cell of the comparison: one property of one part, in one state, viewport and theme. */
interface Cell {
  combo: Combo
  state: string
  part: string
  property: string
}

const separator = ' · '

function placeName({ state, part }: Pick<Cell, 'state' | 'part'>) {
  return `${state}${separator}${part}`
}

function cellName(cell: Cell) {
  return `${cell.combo.replace('-', ' ')}${separator}${placeName(cell)}${separator}${cell.property}`
}

/** A part's name without the label that tells it from its likes, such as "button" for "button: Save". */
function kindOf(part: string) {
  return part.split(': ')[0]
}

/** A control's name, which people hear. What the other parts say is an example's own content. */
function nameOf(part: string) {
  return part.startsWith('control: ') ? part.slice('control: '.length) : ''
}

function unnumbered(part: string) {
  return part.replace(/ \(\d+\)$/, '')
}

/**
 * Gives the parts of both sides the same names, so each one meets its
 * counterpart. A part keeps its label where both have it. The others of its
 * kind pair up in the page's order when both sides have as many, and a control
 * then differs in its label. What's left is missing on the other side.
 */
export function alignSides(reference: SideStyles, candidate: SideStyles): [SideStyles, SideStyles] {
  let aligned: [SideStyles, SideStyles] = [{}, {}]
  for (let combo of combos) {
    let sides = [reference[combo] ?? {}, candidate[combo] ?? {}]
    let demos: DemoStyles[] = [{}, {}]
    for (let state of new Set(sides.flatMap(Object.keys))) {
      let [left, right] = sides.map((side) => side[state])
      // A state one side never measured is a failure of its own, not a list of missing parts.
      if (!left || !right) {
        if (left) demos[0][state] = left
        if (right) demos[1][state] = right
        continue
      }
      // Four buttons called More on one side and one on the other: the same name isn't the same button then.
      let counts = [left, right].map((parts) => {
        let named = new Map<string, number>()
        for (let [part, styles] of Object.entries(parts))
          if (styles) named.set(unnumbered(part), (named.get(unnumbered(part)) ?? 0) + 1)
        return named
      })
      let leftovers = (own: DemoStyles[string], other: DemoStyles[string]) =>
        Object.keys(own).filter(
          (part) =>
            own[part] &&
            part.includes(': ') &&
            (!(part in other) || counts[0].get(unnumbered(part)) !== counts[1].get(unnumbered(part))),
        )
      let [first, second] = [leftovers(left, right), leftovers(right, left)]
      let renamed = new Map<string, string>()
      for (let kind of new Set(first.map(kindOf))) {
        let [mine, theirs] = [first, second].map((parts) => parts.filter((part) => kindOf(part) === kind))
        if (mine.length === theirs.length)
          theirs.forEach((part, index) => part !== mine[index] && renamed.set(part, mine[index]))
      }
      let own = Object.fromEntries(
        Object.entries(right).map(([part, styles]): [string, PartStyles] => {
          let name = renamed.get(part)
          if (!styles) return [name ?? part, styles]
          // An action may leave the focus on a control the other site calls something else.
          let named = Object.fromEntries(
            Object.entries(styles).map(([property, value]) => [
              property,
              value.replace(/(?<=; focus on ).*$/, (focused) => {
                let paired = renamed.get(`control: ${focused}`)
                return paired ? nameOf(paired) : focused
              }),
            ]),
          )
          if (!name) return [part, named]
          return [name, nameOf(name) ? { ...named, label: nameOf(part) } : named]
        }),
      )
      demos[0][state] = { ...left }
      demos[1][state] = own
      for (let part of Object.keys(own)) if (!(part in left)) demos[0][state][part] = null
      for (let part of Object.keys(left)) if (!(part in own)) own[part] = null
    }
    aligned[0][combo] = demos[0]
    aligned[1][combo] = demos[1]
  }
  return aligned
}

/** The value of what only the other side's part has, such as a popup's outside click where nothing opens. */
export const absent = 'not there'

/** What the trials of a control give: a click or tap, tried on several of its kind, and what only the first of a kind gets. */
const firstTrials = /^(outside )?click$|^tap$/
const furtherTrials = /^edge (click|tap)$|^(keys|Space|Enter|Arrow\w+|Escape after .*|Ctrl\+K|\/)$/

/**
 * Whether a part's measurement holds a trial's property to account. Only some
 * of many like controls are tried, and not always the same ones on both sites.
 */
function wasTried(property: string, has: (property: string) => boolean) {
  if (firstTrials.test(property)) return has('click') || has('tap')
  if (furtherTrials.test(property)) return has('Space') || has('keys') || has('edge tap')
  return true
}

function fillProperties(sides: [SideStyles, SideStyles]) {
  let filled: SideStyles[] = [{}, {}]
  for (let [own, other] of [
    [0, 1],
    [1, 0],
  ]) {
    for (let combo of combos) {
      let demo = sides[own][combo]
      if (!demo) continue
      filled[own][combo] = Object.fromEntries(
        Object.entries(demo).map(([state, parts]) => [
          state,
          Object.fromEntries(
            Object.entries(parts).map(([part, styles]) => {
              let there = sides[other][combo]?.[state]?.[part]
              if (!styles || !there) return [part, styles]
              let own = Object.entries(styles).filter(([property]) => wasTried(property, (name) => name in there))
              let missing = Object.keys(there).filter(
                (property) =>
                  property !== 'label' && !(property in styles) && wasTried(property, (name) => name in styles),
              )
              return [part, Object.fromEntries([...own, ...missing.map((property) => [property, absent])])]
            }),
          ),
        ]),
      )
    }
  }
  return filled as [SideStyles, SideStyles]
}

/** Every measured cell and its value. A part the page doesn't show has only its presence. */
export function flatten(styles: SideStyles) {
  let cells = new Map<string, Cell & { value: string }>()
  for (let combo of combos) {
    for (let [state, parts] of Object.entries(styles[combo] ?? {})) {
      for (let [part, measured] of Object.entries(parts)) {
        let add = (property: string, value: string) => {
          let cell = { combo, state, part, property }
          cells.set(cellName(cell), { ...cell, value })
        }
        add(presence, measured ? 'shown' : 'missing')
        if (measured && !measured.label && nameOf(part)) add('label', nameOf(part))
        for (let [property, value] of Object.entries(measured ?? {})) add(property, value)
      }
    }
  }
  return cells
}

/** The reference a record keeps, from shadcn's measured styles. */
export function foldReference(styles: SideStyles): StyleRecord['reference'] {
  let reference: StyleRecord['reference'] = {}
  let values = new Map<string, Partial<Record<Combo, string>>>()
  for (let { combo, state, part, property, value } of flatten(styles).values()) {
    reference[state] ??= {}
    reference[state][part] ??= null
    let key = JSON.stringify([state, part, property])
    values.set(key, { ...values.get(key), [combo]: value })
  }
  for (let [key, byCombo] of values) {
    let [state, part, property] = JSON.parse(key) as string[]
    // A part every combination lacks stays null; one some combinations lack says where it shows.
    let everywhere = Object.keys(byCombo).length === combos.length || Object.values(byCombo)[0] === 'shown'
    // A combination that shows the part and measures nothing else on it has to say so.
    let bare = Object.entries(byCombo).some(
      ([combo, value]) => value === 'shown' && !Object.keys(styles[combo as Combo]![state][part]!).length,
    )
    if (property === presence && bare) everywhere = false
    if (property === presence && everywhere && new Set(Object.values(byCombo)).size === 1) continue
    if (property === 'label' && Object.values(byCombo).every((value) => value === nameOf(part))) continue
    reference[state][part] = { ...reference[state][part], [property]: foldValue(byCombo) }
  }
  return reference
}

/** shadcn's measured styles again, from a record's reference. */
export function unfoldReference(record: StyleRecord): SideStyles {
  let styles: SideStyles = {}
  for (let combo of combos) {
    let demo: DemoStyles = {}
    for (let [state, parts] of Object.entries(record.reference)) {
      demo[state] = {}
      for (let [part, properties] of Object.entries(parts)) {
        let measured = Object.entries(properties ?? {}).flatMap(([property, value]) => {
          let own = unfoldValue(value, combo)
          return own === undefined ? [] : [[property, own] as const]
        })
        // A state only one viewport has, such as a phone's sheet, records nothing for the other.
        if (properties && !measured.length) continue
        let missing = !properties || measured.some(([property, value]) => property === presence && value === 'missing')
        demo[state][part] = missing ? null : Object.fromEntries(measured.filter(([property]) => property !== presence))
      }
    }
    styles[combo] = demo
  }
  return styles
}

/** The cells a record's reference holds, as flatten() gives them. */
export function flattenReference(record: StyleRecord) {
  return flatten(unfoldReference(record))
}

/**
 * Splits combinations into the fewest blocks of viewports and themes, so an
 * exception names exactly the ones it covers.
 */
function blocks(covered: Combo[]): { viewports: ViewportName[]; themes: ThemeName[] }[] {
  let themesOf = (viewport: ViewportName) => themeNames.filter((theme) => covered.includes(`${viewport}-${theme}`))
  let [desktop, mobile] = viewportNames.map(themesOf)
  if (desktop.join() === mobile.join()) return [{ viewports: [...viewportNames], themes: desktop }]
  return viewportNames
    .map((viewport) => ({ viewports: [viewport], themes: themesOf(viewport) }))
    .filter(({ themes }) => themes.length > 0)
}

type Cells = ReturnType<typeof flatten>

/** The cells of a part's kind, by property: what a place without a label stands for. */
function indexCells(cells: Cells) {
  let index = new Map<string, (Cell & { value: string })[]>()
  for (let cell of cells.values()) {
    let key = `${cell.property}${separator}${kindOf(cell.part)}`
    let kin = index.get(key)
    if (kin) kin.push(cell)
    else index.set(key, [cell])
  }
  return index
}

const everyState = '*'
const except = `${everyState} except `

/** Whether a place's state stands for one of the reference's. */
function coversState(place: string, state: string) {
  if (place.startsWith(except)) return !place.slice(except.length).split(', ').includes(state)
  return place === everyState || place === state
}

/** The cells an exception covers, spelled out from the reference, and the places it names that the reference lacks. */
function coveredCells(difference: Omit<Difference, 'reason'>, reference: Cells, index: ReturnType<typeof indexCells>) {
  let names: string[] = []
  let unknown: string[] = []
  let covered = combosOf(difference)
  for (let place of difference.at) {
    let [state, part = ''] = place.split(separator)
    let exact = covered.map((combo) => cellName({ combo, state, part, property: difference.property }))
    if (exact.every((name) => reference.has(name))) {
      names.push(...exact)
      continue
    }
    let kin = (index.get(`${difference.property}${separator}${part}`) ?? []).filter(
      (cell) => coversState(state, cell.state) && covered.includes(cell.combo),
    )
    if (kin.length) names.push(...kin.map(cellName))
    else unknown.push(place)
  }
  return { names, unknown }
}

function combosOf({ viewports, themes }: Pick<Difference, 'viewports' | 'themes'>) {
  return viewports.flatMap((viewport) => themes.map((theme): Combo => `${viewport}-${theme}`))
}

/** Names places in the shortest way that says exactly them, given every place of the reference. */
function foldPlaces(places: Cell[], covered: Combo[], index: ReturnType<typeof indexCells>) {
  let folded: string[] = []
  for (let kind of new Set(places.map((place) => kindOf(place.part)))) {
    let byState = new Map<string, { named: Set<string>; all: Set<string> }>()
    let entry = (state: string) => {
      let own = byState.get(state) ?? { named: new Set(), all: new Set() }
      byState.set(state, own)
      return own
    }
    for (let cell of index.get(`${places[0].property}${separator}${kind}`) ?? [])
      if (covered.includes(cell.combo)) entry(cell.state).all.add(cell.part)
    for (let place of places) if (kindOf(place.part) === kind) entry(place.state).named.add(place.part)
    let whole = [...byState].filter(([, { named, all }]) => named.size === all.size).map(([state]) => state)
    let others = [...byState.keys()].filter((state) => !whole.includes(state))
    if (whole.length > 1 && others.length < whole.length) {
      folded.push(`${others.length ? `${except}${others.join(', ')}` : everyState}${separator}${kind}`)
      whole = []
    }
    for (let [state, { named, all }] of byState) {
      if (whole.includes(state) && all.size > 1) folded.push(`${state}${separator}${kind}`)
      else if (whole.includes(state) || others.includes(state))
        folded.push(...[...named].map((part) => `${state}${separator}${part}`))
    }
  }
  return folded
}

/**
 * Every cell where the two sides differ, those with the same two values
 * together. `reasonFor` keeps apart the ones that have another reason.
 */
export function compare(
  shadcn: Cells,
  remixcn: Cells,
  reasonFor: (name: string, shadcn: string, remixcn: string) => string,
) {
  let byPlace = new Map<string, { cell: Cell; shadcn: string; remixcn: string; reason: string; covered: Combo[] }>()
  for (let [name, cell] of new Map([...shadcn, ...remixcn])) {
    let left = shadcn.get(name)?.value
    let right = remixcn.get(name)?.value
    // A part one side lacks differs in its presence alone, not again in each property.
    if (left === undefined || right === undefined) continue
    if (sameValue(cell.property, left, right)) continue
    let reason = reasonFor(name, left, right)
    let key = JSON.stringify([placeName(cell), cell.property, left, right, reason])
    let group = byPlace.get(key) ?? { cell, shadcn: left, remixcn: right, reason, covered: [] }
    group.covered.push(cell.combo)
    byPlace.set(key, group)
  }
  let index = indexCells(shadcn)
  let rows = new Map<string, { row: Omit<Difference, 'at'>; covered: Combo[]; places: Cell[] }>()
  for (let { cell, covered, ...values } of byPlace.values()) {
    for (let block of blocks(covered)) {
      let row = { property: cell.property, ...block, ...values }
      let key = JSON.stringify(row)
      let own = rows.get(key) ?? { row, covered: combosOf(block), places: [] }
      own.places.push(cell)
      rows.set(key, own)
    }
  }
  return [...rows.values()].map(({ row, covered, places }): Difference => {
    let { property, ...rest } = row
    return { property, at: foldPlaces(places, covered, index), ...rest }
  })
}

function describe(difference: Difference) {
  let places =
    difference.at.length > 2
      ? `${difference.at.slice(0, 2).join(', ')} and ${difference.at.length - 2} more`
      : difference.at.join(', ')
  return `${difference.viewports.join('+')} ${difference.themes.join('+')}${separator}${places}${separator}${difference.property}`
}

/** What's wrong with a record itself, before anything is measured. */
export function checkRecord(record: StyleRecord): string[] {
  let problems: string[] = []
  let reference = flattenReference(record)
  let seen = new Set<string>()
  let used = new Set<string>()
  let index = indexCells(reference)
  let unshown = new Set(
    record.differences
      .filter(({ property, remixcn }) => property === presence && remixcn === 'missing')
      .flatMap((difference) => coveredCells(difference, reference, index).names),
  )
  for (let difference of record.differences) {
    let where = describe(difference)
    let reason = reasonOf(record, difference.reason)
    used.add(difference.reason)
    if (difference.reason === unreviewed)
      problems.push(`${where}: this difference is unreviewed. Give it a reason in the record.`)
    else if (!reason) problems.push(`${where}: there's no reason "${difference.reason}"`)
    if (!difference.viewports.length || !difference.themes.length)
      problems.push(`${where}: an exception names its viewports and themes`)
    if (sameValue(difference.property, difference.shadcn, difference.remixcn))
      problems.push(`${where}: both values are ${difference.shadcn}, so this isn't a difference`)
    let { names, unknown } = coveredCells(difference, reference, index)
    for (let place of unknown) problems.push(`${where}: the reference doesn't hold "${place}" there`)
    for (let name of names) {
      if (seen.has(name)) problems.push(`${name}: two exceptions cover it`)
      seen.add(name)
      if (difference.property !== presence && unshown.has(name.replace(/[^·]*$/, ` ${presence}`)))
        problems.push(`${name}: RemixCN doesn't show this part, so nothing can check the exception`)
      let recorded = reference.get(name)?.value
      if (recorded !== difference.shadcn)
        problems.push(`${name}: the exception says shadcn has ${difference.shadcn}, the reference says ${recorded}`)
    }
  }
  for (let [name, reason] of Object.entries(record.reasons)) {
    if (!used.has(name)) problems.push(`the reason "${name}" explains no difference`)
    if (name in sharedReasons) problems.push(`the reason "${name}" repeats a shared one: rename it`)
    problems.push(...checkReason(name, reason))
  }
  return problems
}

export type Finding =
  | { kind: 'new' | 'changed' | 'converged'; cell: string; shadcn: string; expected: string; measured: string }
  | { kind: 'unmeasured' | 'unexpected'; cell: string }

/**
 * Compares RemixCN's measured styles with a record. A value may match the
 * reference, or the exact value an exception records. Anything else is a
 * finding: a new or changed difference, one that converged while its exception
 * stayed, a cell the record expects that wasn't measured, or a part the
 * record doesn't know. `states` checks only those, such as one page of the
 * docs pages' record.
 */
export function checkCandidate(
  record: StyleRecord,
  measured: SideStyles,
  { states }: { states?: string[] } = {},
): Finding[] {
  let recorded = flattenReference(record)
  let index = indexCells(recorded)
  let excepted = new Map(
    record.differences.flatMap((difference) =>
      coveredCells(difference, recorded, index).names.map((name) => [name, difference] as const),
    ),
  )
  let reference = states ? new Map([...recorded].filter(([, { state }]) => states.includes(state))) : recorded
  let candidate = flatten(alignSides(unfoldReference(record), measured)[1])
  let findings: Finding[] = []
  for (let [name, { value: shadcn, ...cell }] of reference) {
    let exception = excepted.get(name)
    let own = candidate.get(name)
    if (!own) {
      // Without the part, its presence is the one finding, and each property would repeat it.
      let part = candidate.get(cellName({ ...cell, property: presence }))
      if (part?.value === 'missing') continue
      if (part && exception?.remixcn === absent) continue
      if (part && !exception && shadcn === absent) continue
      findings.push({ kind: 'unmeasured', cell: name })
      continue
    }
    let expected = exception?.remixcn ?? shadcn
    if (sameValue(cell.property, own.value, expected)) continue
    let kind = !exception
      ? ('new' as const)
      : sameValue(cell.property, own.value, shadcn)
        ? ('converged' as const)
        : ('changed' as const)
    findings.push({ kind, cell: name, shadcn, expected, measured: own.value })
  }
  for (let [name, cell] of candidate) {
    if (reference.has(name)) continue
    // shadcn lacks the part, which its presence already says.
    if (reference.get(cellName({ ...cell, property: presence }))?.value === 'missing') continue
    // Neither side shows the part or gives it focus, which a record leaves out.
    if (cell.property === presence && cell.value === 'missing') continue
    // shadcn's counterpart wasn't tried, so there's nothing to hold this one to.
    let { combo, state, part } = cell
    let has = (property: string) => reference.has(cellName({ combo, state, part, property }))
    if (!wasTried(cell.property, has)) continue
    findings.push({ kind: 'unexpected', cell: name })
  }
  return findings
}

const explained = {
  new: 'new difference',
  changed: 'changed difference',
  converged: 'now matches shadcn, but its exception stays: remove it',
  unmeasured: "wasn't measured",
  unexpected: "isn't in the record: refresh the component",
}

export function describeFinding(component: string, finding: Finding) {
  let line = `${component} · ${finding.cell}: ${explained[finding.kind]}`
  if (!('measured' in finding)) return line
  return `${line}. shadcn ${finding.shadcn}, expected ${finding.expected}, measured ${finding.measured}`
}

/** Where shadcn's page moved since its reference was recorded. */
export function checkReference(record: StyleRecord, measured: SideStyles, states?: string[]): string[] {
  let recorded = new Map([...flattenReference(record)].filter(([, { state }]) => !states || states.includes(state)))
  let live = flatten(measured)
  return [...new Set([...recorded.keys(), ...live.keys()])].flatMap((name) => {
    let before = recorded.get(name)
    let after = live.get(name)
    if (before && after && sameValue(before.property, before.value, after.value)) return []
    // A part that takes focus on neither site isn't recorded.
    if (!before && after?.property === presence && after.value === 'missing') return []
    // What the reference says shadcn lacks can't be measured there.
    if (!after && (before?.value === absent || (before?.property === presence && before.value === 'missing'))) return []
    return [`${record.component} · ${name}: ${before?.value ?? 'not recorded'} → ${after?.value ?? 'not measured'}`]
  })
}

/**
 * A component's record from a new measurement. A difference keeps its reason
 * only when its place and both values are the same as before; every other one
 * comes out unreviewed, so a refresh can't accept a change by itself.
 */
export function refreshRecord(
  previous: StyleRecord | undefined,
  next: Pick<StyleRecord, 'component' | 'shadcn' | 'remixcn' | 'browser'>,
  measuredShadcn: SideStyles,
  measuredRemixcn: SideStyles,
): StyleRecord {
  let [shadcn, remixcn] = fillProperties(alignSides(measuredShadcn, measuredRemixcn))
  let known = new Map<string, string>()
  if (previous) {
    let before = flattenReference(previous)
    let index = indexCells(before)
    for (let difference of previous.differences) {
      for (let name of coveredCells(difference, before, index).names)
        known.set(JSON.stringify([name, difference.shadcn, difference.remixcn]), difference.reason)
    }
  }
  let differences = compare(
    flatten(shadcn),
    flatten(remixcn),
    (name, left, right) => known.get(JSON.stringify([name, left, right])) ?? unreviewed,
  )
  let reference = foldReference(shadcn)
  // A part that takes focus on neither site has no ring to compare.
  let ringed = flatten(remixcn)
  let focusable = new Set(
    [...ringed.values()].filter(({ state, value }) => state === 'focus' && value === 'shown').map(({ part }) => part),
  )
  for (let [part, styles] of Object.entries(reference.focus ?? {}))
    if (!styles && !focusable.has(part)) delete reference.focus[part]
  let used = new Set(differences.map(({ reason }) => reason))
  let reasons = Object.fromEntries(Object.entries(previous?.reasons ?? {}).filter(([name]) => used.has(name)))
  return { ...next, reference, reasons, differences }
}

export const recordsFolder = fileURLToPath(new URL('styles/', import.meta.url))

/** The record of the docs pages around the examples, whose states are the pages. */
export const docsPages = 'docs-pages'

type Properties = Record<string, Value>
const boxProperties = [
  'height',
  'padding',
  'gap',
  'font-size',
  'font-family',
  'font-weight',
  'line-height',
  'border-radius',
]

/** What a file keeps once: a part's box, its paint, and what it does, which most parts of a page share. */
function splitProperties(properties: Properties) {
  let paint = new Set([...focusProperties, 'background-image', 'fill', 'color'])
  let groups: Properties[] = [{}, {}, {}]
  for (let [property, value] of Object.entries(properties))
    groups[boxProperties.includes(property) ? 0 : paint.has(property) ? 1 : 2][property] = value
  return groups.filter((group) => Object.keys(group).length > 0)
}

/** Named by its content, so a change of one value leaves every other line of a file as it was. */
function valueName(group: Properties) {
  return createHash('sha256').update(JSON.stringify(group)).digest('hex').slice(0, 7)
}

type Stored = Omit<StyleRecord, 'reference'> & {
  values: Record<string, Properties>
  reference: Record<string, Record<string, string | null>>
}

function unpack({ values, reference, ...rest }: Stored): StyleRecord {
  let entries = Object.entries(reference).map(([state, parts]) => [
    state,
    Object.fromEntries(
      Object.entries(parts).map(([part, names]) => [
        part,
        names === null
          ? null
          : Object.assign(
              {},
              ...names
                .split(' ')
                .filter(Boolean)
                .map((name) => values[name]),
            ),
      ]),
    ),
  ])
  return { ...rest, reference: Object.fromEntries(entries) }
}

export function readRecord(component: string, folder = recordsFolder): StyleRecord {
  let record = unpack(JSON.parse(readFileSync(join(folder, `${component}.json`), 'utf8')) as Stored)
  if (record.component !== component) throw new Error(`${component}.json holds the record of ${record.component}`)
  return record
}

export function readRecords(folder = recordsFolder): StyleRecord[] {
  return readdirSync(folder)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map((file) => readRecord(file.slice(0, -'.json'.length), folder))
}

/** JSON with one part, value or difference per line, so a review shows each change on a line of its own. */
export function formatRecord(record: StyleRecord) {
  let { reference, reasons, differences, ...head } = record
  let object = (entries: [string, string][], indent: string) =>
    entries.length
      ? `{\n${entries.map(([key, value]) => `${indent}  ${JSON.stringify(key)}: ${value}`).join(',\n')}\n${indent}}`
      : '{}'
  let values = new Map<string, Properties>()
  let states = Object.entries(reference).map(([state, parts]): [string, string] => [
    state,
    object(
      Object.entries(parts).map(([part, properties]) => {
        if (!properties) return [part, 'null']
        let names = splitProperties(properties).map((group) => {
          let name = valueName(group)
          values.set(name, group)
          return name
        })
        return [part, JSON.stringify(names.join(' '))]
      }),
      '    ',
    ),
  ])
  let compact = (entries: [string, unknown][]) =>
    entries.map(([key, value]): [string, string] => [key, JSON.stringify(value)])
  return `${object(
    [
      ...compact(Object.entries(head)),
      ['values', object(compact([...values].sort(([left], [right]) => (left < right ? -1 : 1))), '  ')],
      ['reference', object(states, '  ')],
      ['reasons', object(compact(Object.entries(reasons)), '  ')],
      [
        'differences',
        differences.length
          ? `[\n${differences.map((difference) => `    ${JSON.stringify(difference)}`).join(',\n')}\n  ]`
          : '[]',
      ],
    ],
    '',
  )}\n`
}

export function writeRecord(record: StyleRecord, folder = recordsFolder) {
  writeFileSync(join(folder, `${record.component}.json`), formatRecord(record))
}
