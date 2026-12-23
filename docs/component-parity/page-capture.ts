// Measures everything a component's page shows for the comparison (#1476),
// beyond the main demo's parts that style-capture.ts opens and reads: every
// example shadcn's page has with all its parts, so each variant and size; each
// control's effective target, cursor, focus ring, hover and press; what a
// click, a key or a tap on it does; and the docs page around the examples.
import type { Browser, BrowserContext, Page, Route } from 'playwright'

import { locatePreview } from './capture.ts'
import { describeOutcome, installPageHelpers } from './page-helpers.ts'
import type { Snapshot, Target } from './page-helpers.ts'
import { pageStates, visitsOf } from './page-specs.ts'
import type { PagePart, PageVisit } from './page-specs.ts'
import {
  checkIdentity,
  computedProperties,
  createLimit,
  openDemo,
  readIdentity,
  showTheme,
  viewportSizes,
  withThumb,
} from './style-capture.ts'
import type { Identity } from './style-capture.ts'
import { normalizeShadow, normalizeStyles, themeNames, viewportNames } from './style-records.ts'
import type { DemoStyles, PartStyles, RawStyles, SideStyles, ThemeName, ViewportName } from './style-records.ts'
import type { Part, Side, StyleSpec } from './style-specs.ts'

/**
 * How many like controls of one example are clicked or tapped, such as a
 * calendar's days: the first with every action, the others with one click.
 * Every control has its target, cursor, ring, hover and press measured.
 */
export const triesPerKind = 4
/** How many stops of Tab an example's focus order holds at most. */
const longestOrder = 14

const pageProperties = [...computedProperties, 'color', 'font-weight', 'line-height']
/** What hovering or pressing may change on a control. */
const feedback = [
  'background-color',
  'color',
  'border-top-color',
  'box-shadow',
  'opacity',
  'text-decoration-line',
  'transform',
  'translate',
  'scale',
]
const ringProperties = [
  'outline-style',
  'outline-width',
  'outline-color',
  'outline-offset',
  'box-shadow',
  'border-top-color',
]

type Read = Record<string, string>

/** Lets an action take effect: a few frames, and every transition at its end. The pages run with reduced motion. */
async function settle(page: Page) {
  await page.evaluate(async () => {
    let frame = () => new Promise((done) => requestAnimationFrame(done))
    await frame()
    for (let animation of document.getAnimations()) {
      if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish()
    }
    await frame()
  })
}

function exampleScope(index: number) {
  return `[data-parity-example-${index}]`
}

function on(side: Side, part: Part) {
  return typeof part === 'string' ? part : part[side]
}

interface Instance {
  part: string
  label: string
  raw: RawStyles
  text: Read | null
}

/** Every shown match of each part in an example, in the page's order. Runs in the page. */
function readInstances([scope, parts, properties]: [string, [string, string][], string[]]): Instance[] {
  let root = document.querySelector(scope)!
  return parts.flatMap(([part, selector]) => {
    let [, base, pseudo] = /^(.*?)(::(?:before|after))?$/s.exec(selector)!
    let unnamed = 0
    let used = new Map<string, number>()
    return [...root.querySelectorAll(base)]
      .filter((element) => element.checkVisibility({ visibilityProperty: true }))
      .flatMap((element) => {
        let computed = getComputedStyle(element, pseudo ?? null)
        if (pseudo && (computed.content === 'none' || computed.display === 'none')) return []
        let text = ((element as HTMLElement).innerText ?? '').replace(/\s+/g, ' ').trim()
        let label = text && text.length <= 24 ? text : `#${++unnamed}`
        let count = (used.get(label) ?? 0) + 1
        used.set(label, count)
        let box = element.getBoundingClientRect()
        let size = (name: 'width' | 'height') => (pseudo ? parseFloat(computed[name]) : box[name])
        let readAll = (from: CSSStyleDeclaration) =>
          Object.fromEntries(
            properties.map((property) => [property, window.__parity.normalize(from.getPropertyValue(property))]),
          )
        // The words' own styles, whichever element inside the part holds them. One without words has none.
        let field = 'input:not([type="checkbox"], [type="radio"], [type="range"]), textarea, select'
        let writer: Element | null = element.matches(field) ? element : null
        let words = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
        while (!writer && words.nextNode()) {
          let holder = words.currentNode.parentElement!
          let box = holder.getBoundingClientRect()
          if (words.currentNode.textContent!.trim() && box.width > 1 && holder.checkVisibility()) writer = holder
        }
        if (pseudo && !/^(none|normal|"")$/.test(computed.content)) writer = element
        return [
          {
            part,
            // A place is "state · part", so a name keeps no such dot of its own.
            label: `${label.replaceAll(' · ', ' - ')}${count > 1 ? ` (${count})` : ''}`,
            raw: {
              computed: readAll(computed),
              width: size('width'),
              height: size('height'),
              svg: element instanceof SVGElement,
              borrowed: window.__parityBorrows(element),
            },
            text: writer && readAll(pseudo ? computed : getComputedStyle(writer)),
          },
        ]
      })
  })
}

const textProperties = ['font-size', 'font-family', 'font-weight', 'line-height', 'color']

function partStyles({ raw, text }: Pick<Instance, 'raw' | 'text'>): Read {
  let styles = normalizeStyles(raw)
  for (let property of textProperties) delete styles[property]
  if (text) {
    let own = normalizeStyles({ ...raw, computed: text })
    for (let property of textProperties) styles[property] = own[property] ?? text[property]
  } else if (raw.svg) styles.color = raw.computed.color
  return styles
}

async function readExample(page: Page, side: Side, spec: StyleSpec, index: number) {
  let parts = Object.entries(spec.parts)
    .map(([name, part]): [string, string] => [name, on(side, part)])
    // The browser hands a native range's thumb over one at a time, which the main demo does.
    .filter(([, selector]) => !selector.includes('::-webkit-'))
  // A press on the example before may have left its focus on this one.
  await page.evaluate(() => {
    ;(document.activeElement as HTMLElement | null)?.blur()
    for (let animation of document.getAnimations()) {
      if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish()
    }
  })
  let instances = await page.evaluate(readInstances, [exampleScope(index), parts, pageProperties] as [
    string,
    [string, string][],
    string[],
  ])
  return Object.fromEntries(
    instances.map((instance): [string, PartStyles] => [`${instance.part}: ${instance.label}`, partStyles(instance)]),
  )
}

interface Control {
  name: string
  /** Alike for controls whose keys do the same, such as a preview's buttons in every size. */
  kind: string
  role: string
  target: Target | null
  cursor: string
}

/** Hands the page the thumb of each native range that has no element of its own for it, as shadcn's do. */
async function keepThumbs(page: Page, scope: string) {
  let ranges = `${scope} input[type="range"]`
  let missing = await page.evaluate(
    (ranges) =>
      [...document.querySelectorAll(ranges)].flatMap((range, index) =>
        window.__page.bodyOf(range) === range ? [index] : [],
      ),
    ranges,
  )
  for (let index of missing) {
    let input = `document.querySelectorAll(${JSON.stringify(ranges)})[${index}]`
    await withThumb(page, input, 'function () { window.__page.thumbs.set(this.getRootNode().host, this) }')
  }
}

/** Lists a scope's controls, keeps them for the steps after, and measures each one's target unless only `listed`. */
async function readControls(page: Page, scope: string, own: boolean, listed = false): Promise<Control[]> {
  await keepThumbs(page, scope)
  return page.evaluate(
    ([scope, own, listed]) => {
      let root = document.querySelector(scope as string)!
      let list = own ? [root] : window.__page.listControls(root)
      ;(window as any).__controls = list
      let whole = own ? document.body : root
      ;(window as any).__listed = {
        on: list.map((control) => !control.matches(':disabled, [aria-disabled="true"]')),
        whole,
        words: window.__page.textOf(whole),
        icons: list.map(window.__page.iconOf),
      }
      let names = window.__page.nameAll(list)
      return list.map((control, index) => {
        let target = listed ? null : window.__page.target(control)
        // Where a disabled control lets the pointer through, it shows the cursor of what's behind.
        let { left, top, width, height } = window.__page.bodyOf(control).getBoundingClientRect()
        let hit = document.elementFromPoint(...(target?.center ?? [left + width / 2, top + height / 2]))
        return {
          name: names[index],
          kind: JSON.stringify([
            window.__page.roleOf(control),
            control.tagName,
            control.matches(':disabled, [aria-disabled="true"]'),
            control.getAttribute('aria-haspopup'),
            window.__page.snapshot(control, root).state.replace(/value .*/, 'value'),
          ]),
          role: window.__page.roleOf(control),
          target,
          // "auto" shows the arrow, or a text field's beam.
          cursor: getComputedStyle(hit ?? control).cursor.replace(
            'auto',
            target && window.__page.roleOf(control) === 'textbox' ? 'text' : 'default',
          ),
        }
      })
    },
    [scope, own, listed] as const,
  )
}

/** Each control's ring once the keyboard focuses it, on itself or on the box around it or the label inside it that draws it. */
async function readRings(page: Page): Promise<string[]> {
  // Tab first, so the browser counts the focus that follows as the keyboard's.
  await page.keyboard.press('Tab')
  let rings = await page.evaluate((properties) => {
    let read = (element: Element) => {
      let computed = getComputedStyle(element)
      return Object.fromEntries(
        properties.map((name) => [name, window.__parity.normalize(computed.getPropertyValue(name))]),
      )
    }
    let finish = () => {
      for (let animation of document.getAnimations()) {
        if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish()
      }
    }
    let list = (window as any).__controls as HTMLElement[]
    ;(document.activeElement as HTMLElement | null)?.blur()
    let result = list.map((control) => {
      let boxes: Element[] = [window.__page.bodyOf(control)]
      while (boxes.length < 4 && boxes.at(-1)!.parentElement) boxes.push(boxes.at(-1)!.parentElement!)
      boxes.push(...control.children)
      // A ring Tab drew just before may still be on its way out.
      finish()
      let before = boxes.map(read)
      control.focus({ preventScroll: true })
      if (document.activeElement !== control) return null
      finish()
      let after = boxes.map(read)
      control.blur()
      return boxes.map((_, index) => ({ before: before[index], after: after[index] }))
    })
    return result
  }, ringProperties)
  return rings.map((boxes) => (boxes ? (boxes.map(describeRing).find(Boolean) ?? 'none') : 'takes no focus'))
}

/** What focus drew on one box, or nothing. */
function describeRing({ before, after }: Record<'before' | 'after', Read>) {
  let words: string[] = []
  let outline = (styles: Read) =>
    styles['outline-style'] !== 'none' && styles['outline-width'] !== '0px'
      ? `outline ${styles['outline-width']} ${styles['outline-style']} ${styles['outline-color']} offset ${styles['outline-offset']}`
      : ''
  if (outline(after) && outline(after) !== outline(before)) words.push(outline(after))
  let shadow = normalizeShadow(after['box-shadow'])
  if (shadow !== normalizeShadow(before['box-shadow'])) words.push(`shadow ${shadow}`)
  if (after['border-top-color'] !== before['border-top-color']) words.push(`border ${after['border-top-color']}`)
  return words.join('; ')
}

/** What a pointer can change, on the control itself and on each element right inside it. */
async function readFeedback(page: Page, index: number): Promise<Read[]> {
  return page.evaluate(
    ([index, properties]) => {
      let control = (window as any).__controls[index as number] as Element
      for (let animation of document.getAnimations()) {
        if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish()
      }
      return [window.__page.bodyOf(control), ...control.children].map((element) => {
        let computed = getComputedStyle(element)
        return Object.fromEntries(
          (properties as string[]).map((name) => [name, window.__parity.normalize(computed.getPropertyValue(name))]),
        )
      })
    },
    [index, feedback] as const,
  )
}

/** What changed on the control, or on the first element inside it that did. */
function changes(boxesBefore: Read[], boxesAfter: Read[]) {
  let shown = (name: string, value: string) => {
    if (name === 'box-shadow') return normalizeShadow(value)
    // The translate property and a transform that only moves are two ways to say the same.
    let moved = /^matrix\(1, 0, 0, 1, ([-\d.]+), ([-\d.]+)\)$/.exec(value)
    return moved ? `${moved[1]}px ${moved[2]}px` : value
  }
  let name = (property: string) =>
    property.replace('border-top-color', 'border-color').replace('-line', '').replace('transform', 'translate')
  for (let [index, before] of boxesBefore.entries()) {
    let after = boxesAfter[index]
    // A press that renders the control anew leaves fewer elements in it.
    if (!after) break
    // A border that takes the text's color follows it.
    let follows = before['border-top-color'] === before.color && after['border-top-color'] === after.color
    let changed = feedback.filter(
      (property) =>
        shown(property, before[property]) !== shown(property, after[property]) &&
        !(property === 'border-top-color' && follows),
    )
    if (changed.length)
      return changed.map((property) => `${name(property)} ${shown(property, after[property])}`).join('; ')
  }
  return 'no change'
}

/** Brings a control into the middle of the window and gives its target's points there. */
async function place(page: Page, index: number) {
  await waitUntilFree(page, index)
  return page.evaluate(async (index) => {
    let control = (window as any).__controls[index] as Element
    // What had focus before would otherwise count as where an action left it.
    if (document.activeElement !== document.body) (document.activeElement as HTMLElement | null)?.blur()
    // What covers it may still be on its way out.
    for (let start = performance.now(); control?.isConnected;) {
      let target = window.__page.points(control)
      if (target || performance.now() - start > 400) return target
      await new Promise((done) => requestAnimationFrame(done))
    }
    return null
  }, index)
}

/**
 * Waits while an action before this one keeps a control busy: a button that's off until its demo has played, or one
 * that still says it copied. Its next action would otherwise do another thing, or nothing, by how fast it comes.
 */
async function waitUntilFree(page: Page, index: number) {
  await page.evaluate(async (index) => {
    let { on, whole, words, icons } = (window as any).__listed as {
      on: boolean[]
      whole: Element
      words: string
      icons: string[]
    }
    let control = (window as any).__controls[index] as Element | undefined
    let copies = control && /cop(y|ied)|نسخ/i.test(window.__page.nameOf(control))
    for (let start = performance.now(); control?.isConnected;) {
      let off = on[index] && control.matches(':disabled, [aria-disabled="true"]')
      let says = copies && (window.__page.textOf(whole) !== words || window.__page.iconOf(control) !== icons[index])
      let waited = performance.now() - start
      if (!off && (!says || waited > 3_000)) return
      // One that stays off, such as Next on the last page, isn't waited for again.
      if (waited > 6_000) on[index] = false
      await new Promise((done) => setTimeout(done, 50))
    }
  }, index)
}

/** Closes whatever is open, so nothing covers the next control. Gives up after three. */
async function closePopups(page: Page) {
  for (let round = 0; round < 3; round++) {
    let open = await page.evaluate(() => window.__page.popups())
    if (!open) return
    await page.keyboard.press('Escape')
    await settle(page)
  }
}

/** Hovers and presses a control with the real pointer, lets go beside it so nothing is clicked. */
async function hoverAndPress(page: Page, index: number, role: string) {
  await page.mouse.move(1, 1)
  let target = await place(page, index)
  if (!target) return { hover: 'out of reach', pressed: 'out of reach' }
  let rest = await readFeedback(page, index)
  await page.mouse.move(...target.center)
  let hovered = await readFeedback(page, index)
  let hover = changes(rest, hovered)
  // A press on a slider or a handle already moves it.
  if (['slider', 'separator'].includes(role)) return { hover, pressed: 'moves' }
  await page.mouse.down()
  // A list that opens as its control is pressed takes the pointer from it a moment later.
  if (role === 'combobox') await page.waitForTimeout(150)
  let pressed = changes(hovered, await readFeedback(page, index))
  await page.mouse.move(1, 1)
  await page.mouse.up()
  // A select may open as it's pressed, before the click.
  await closePopups(page)
  return { hover, pressed }
}

async function snapshot(page: Page, index: number, scope: string): Promise<Snapshot> {
  return page.evaluate(
    ([index, scope]) =>
      window.__page.snapshot((window as any).__controls[index as number], document.querySelector(scope as string)!),
    [index, scope] as const,
  )
}

/**
 * How long an action without any effect is watched, since a popup may open a
 * moment after its click and later after a tap, and a copy button may load its
 * text first, and how long one that had an effect must then stay the same.
 */
const watch = { effect: 250, tap: 700, copy: 3_000, still: 60 }

/** Runs one action on a control and says what it did, once that stands still, and whether something is open after it. */
async function trial(page: Page, index: number, scope: string, act: () => Promise<unknown>, by = 'press') {
  let before = await snapshot(page, index, scope)
  await act()
  let after = await page.evaluate(
    async ([index, scope, before, watch]) => {
      let control = (window as any).__controls[index as number] as Element
      let read = () => window.__page.snapshot(control, document.querySelector(scope as string)!)
      let { effect, copy, still } = watch as { effect: number; copy: number; still: number }
      if (/cop(y|ied)|نسخ/i.test(window.__page.nameOf(control))) effect = copy
      let start = performance.now()
      let first = JSON.parse(before as string) as Snapshot
      let events: string[] = []
      let moved = ''
      let last = ''
      let since = start
      let frames = 0
      for (;;) {
        // Reading a whole page in every frame would keep the processor busy for nothing.
        await new Promise((done) => setTimeout(done, 25))
        await new Promise((done) => requestAnimationFrame(done))
        for (let animation of document.getAnimations()) {
          if (animation.effect?.getComputedTiming().endTime !== Infinity) animation.finish()
        }
        let now = read()
        events.push(...now.events)
        let seen = JSON.stringify({ ...now, events: [] })
        // Focus moves as the press starts, before what the press then does.
        let acted = events.length > 0 || moved !== '' || JSON.stringify({ ...now, events: [], focus: '' }) !== before
        frames = seen === last ? frames + 1 : 0
        // A control that says it's closed, with its popup or the focus still there, is on its way.
        let leaving =
          now.state.includes('collapsed') &&
          (now.focus === 'the popup' || (first.popups > 0 && first.state.includes('expanded') && now.popups > 0))
        // A reply that streams anew ends as it began.
        if (now.text !== first.text) moved = now.text
        let quiet = performance.now() - since >= still && frames > 1 && !leaving
        if (seen !== last) [last, since] = [seen, performance.now()]
        if ((quiet && acted) || performance.now() - start > (acted ? 3000 : effect)) {
          return { ...now, text: moved || now.text, events }
        }
      }
    },
    [
      index,
      scope,
      JSON.stringify({ ...before, events: [], focus: '' }),
      {
        effect: by === 'tap' ? watch.tap : watch.effect,
        copy: by === 'arrow' ? watch.effect : watch.copy,
        still: watch.still,
      },
    ] as const,
  )
  return { outcome: describeOutcome(before, after), open: after.popups > before.popups }
}

/** A click where the page has nothing, and outside what's open. */
async function clickOutside(page: Page) {
  let spot = await page.evaluate(() => {
    let popups = [
      ...document.querySelectorAll(
        '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tooltip"], dialog[open]',
      ),
    ]
      .filter((popup) => popup.checkVisibility())
      .map((popup) => popup.getBoundingClientRect())
    let [width, height] = [innerWidth, innerHeight]
    let spots: [number, number][] = [
      [6, height - 6],
      [width - 6, height - 6],
      [6, height / 2],
      [width - 6, height / 2],
      [width / 2, height - 6],
      [width / 2, 70],
    ]
    let free = spots.find(
      ([x, y]) => !popups.some((box) => x > box.x - 2 && x < box.right + 2 && y > box.y - 2 && y < box.bottom + 2),
    )
    return free ?? null
  })
  if (spot) await page.mouse.click(...spot)
  return spot !== null
}

async function focusControl(page: Page, index: number) {
  await waitUntilFree(page, index)
  return page.evaluate((index) => {
    let control = (window as any).__controls[index] as HTMLElement
    control.focus({ preventScroll: true })
    return document.activeElement === control
  }, index)
}

/**
 * How much of a control the trials cover: every action, for the first of its
 * kind in an example, in light. In dark, where the same script runs, a click,
 * Space and what follows. A click alone for the others of its kind.
 */
type Depth = 'all' | 'keys' | 'click'

interface TrialOptions {
  page: Page
  index: number
  scope: string
  depth: Depth
  /** Opens the page anew and lists the same controls again. */
  renew: () => Promise<Page>
}

/** Whether an action took the control away, out of the page or out of sight. */
async function isGone(page: Page, index: number) {
  return page.evaluate((index) => {
    let control = (window as any).__controls?.[index] as Element | undefined
    return !control?.isConnected || !control.checkVisibility({ visibilityProperty: true })
  }, index)
}

/** What a pointer and each key do to a control, one action after another, closing what one opened before the next. */
async function pointerTrials({ page, index, scope, depth, renew }: TrialOptions) {
  let outcomes: Read = {}
  /** Where the control is now, on a new page if the last action took it away. */
  let find = async () => {
    if (await isGone(page, index)) page = await renew()
    return place(page, index)
  }
  let target = await place(page, index)
  if (!target) return { click: 'out of reach' }
  let click = await trial(page, index, scope, () => page.mouse.click(...target!.center))
  outcomes.click = click.outcome
  if (click.open) {
    let clicked = false
    let outside = await trial(page, index, scope, async () => void (clicked = await clickOutside(page)))
    outcomes['outside click'] = clicked ? outside.outcome : 'covered by the popup'
    await closePopups(page)
  }
  if (depth === 'click') return outcomes
  target = await find()
  if (target && depth === 'all') {
    let edge = await trial(page, index, scope, () => page.mouse.click(...target!.edge))
    outcomes['edge click'] = edge.outcome
    if (edge.open) await closePopups(page)
  }
  await page.mouse.move(1, 1)
  for (let key of depth === 'all' ? ['Space', 'Enter', 'ArrowDown', 'ArrowRight'] : ['Space']) {
    await find()
    if (!(await focusControl(page, index))) {
      outcomes.keys = 'takes no focus'
      break
    }
    let by = key.startsWith('Arrow') ? 'arrow' : 'press'
    let pressed = await trial(page, index, scope, () => page.keyboard.press(key), by)
    outcomes[key] = pressed.outcome
    if (!pressed.open) continue
    let closed = await trial(page, index, scope, () => page.keyboard.press('Escape'))
    outcomes[`Escape after ${key}`] = closed.outcome
    await closePopups(page)
  }
  return outcomes
}

async function touchTrials({ page, index, scope, depth, renew }: TrialOptions) {
  let outcomes: Read = {}
  for (let [name, point] of [
    ['tap', 'center'],
    ['edge tap', 'edge'],
  ] as const) {
    if (name === 'edge tap' && depth !== 'all') break
    if (await isGone(page, index)) page = await renew()
    let target = await place(page, index)
    if (!target) return { ...outcomes, [name]: 'out of reach' }
    let tapped = await trial(page, index, scope, () => page.touchscreen.tap(...target![point]), 'tap')
    outcomes[name] = tapped.outcome
    if (tapped.open) await closePopups(page)
  }
  return outcomes
}

function targetStyles({ target, role, cursor }: Control): Read {
  if (!target) return { role, target: 'out of reach', cursor }
  return {
    role,
    'target width': `${target.width}px`,
    'target height': `${target.height}px`,
    'target beyond box': target.reach.map((side) => `${side}px`).join(' '),
    cursor,
  }
}

/** How a page's code numbers its lines, and what separates a preview from its code. Runs in the page. */
function readStructure([preview, code]: [string, string]): Read {
  let first = (selector: string) =>
    [...document.querySelectorAll(selector)].find((element) => element.checkVisibility())
  let [above, below] = [first(preview), first(code)]
  let numbered = [...(below?.querySelectorAll('*') ?? [])].some((element) => {
    let content = getComputedStyle(element, '::before').content
    return (
      /counter\(|^"\d+"$/.test(content) ||
      (/^\d+$/.test(element.textContent ?? '') && element.hasAttribute('aria-hidden'))
    )
  })
  return {
    'line numbers': below ? (numbered ? 'shown' : 'none') : 'no code',
    'space above':
      above && below
        ? `${Math.round(below.getBoundingClientRect().top - above.getBoundingClientRect().bottom)}px`
        : 'none',
  }
}

/** Pixels between a link's target and the next link's that no link takes. Runs in the page. */
function readGap(selector: string) {
  let link = [...document.querySelectorAll(selector)].find((element) => element.checkVisibility())!
  let links = [...link.closest('ul, nav, div')!.parentElement!.querySelectorAll('a[href]')]
  let next = links[links.indexOf(link) + 1]
  let target = window.__page.target(link)
  if (!next || !target) return 'none measured'
  let bottom = link.getBoundingClientRect().bottom + target.reach[2]
  let gap = 0
  while (gap < 40 && !next.contains(document.elementFromPoint(target.center[0], bottom + gap + 0.5))) gap++
  return gap === 40 ? 'over 40px' : `${gap}px`
}

const partMark = 'data-parity-page-part'

/** Marks the first shown match of a page part. */
async function markPart(page: Page, selector: string) {
  return page.evaluate(
    ([selector, mark]) => {
      document.querySelector(`[${mark}]`)?.removeAttribute(mark)
      let element = [...document.querySelectorAll(selector)].find((element) => element.checkVisibility())
      element?.setAttribute(mark, '')
      return element !== undefined
    },
    [selector, partMark] as const,
  )
}

async function readPagePart(page: Page, side: Side, name: string, part: PagePart): Promise<PartStyles> {
  let scope = partMark
  if (!(await markPart(page, part[side]))) return null
  let [instance] = await page.evaluate(readInstances, [':root', [[name, `[${scope}]`]], pageProperties] as [
    string,
    [string, string][],
    string[],
  ])
  let styles: Read = part.action ? {} : partStyles(instance)
  if (part.text) delete styles.height
  if (part.box) for (let property of textProperties) delete styles[property]
  if (name === 'code box')
    Object.assign(
      styles,
      await page.evaluate(readStructure, [
        side === 'shadcn'
          ? '[data-slot="component-preview"] [data-slot="preview"]'
          : '[data-docs-lead] [data-docs-preview]',
        `[${scope}]`,
      ] as [string, string]),
    )
  if (!part.control) return styles
  let [control] = await readControls(page, `[${scope}]`, true)
  let [ring] = await readRings(page)
  Object.assign(styles, targetStyles(control), { 'focus ring': ring })
  // Beside a short label, that's only how much of the row the label leaves.
  delete styles['target beyond box']
  if (part.list) styles['target gap'] = await page.evaluate(readGap, `[${scope}]`)
  if (!page.viewportSize() || page.viewportSize()!.width > 700)
    Object.assign(styles, await hoverAndPress(page, 0, control.role))
  return styles
}

/** Reads the page around the examples: as it loads, with its code, search or menu open. */
async function readPage(page: Page, side: Side, viewport: ViewportName, note: (failure: string) => void) {
  let styles: Record<string, PartStyles> = { 'page / whole page': { 'region order': await page.evaluate(readRegions) } }
  for (let [stateName, state] of Object.entries(pageStates)) {
    if (state.viewports && !state.viewports.includes(viewport)) continue
    if (state.open) {
      if (!(await page.locator(state.open[side]).filter({ visible: true }).count())) {
        for (let name of Object.keys(state.parts)) styles[`${stateName} / ${name}`] = null
        continue
      }
      try {
        await page.locator(state.open[side]).filter({ visible: true }).first().click()
        let first = Object.values(state.parts)[0][side]
        await page.locator(first).filter({ visible: true }).first().waitFor({ timeout: 8000 })
        await settle(page)
      } catch (error) {
        note(`its ${stateName} couldn't be shown: ${(error as Error).message.split('\n')[0]}`)
        continue
      }
    }
    for (let [name, part] of Object.entries(state.parts)) {
      styles[`${stateName} / ${name}`] = await readPagePart(page, side, name, part)
    }
    if (state.open) {
      await page.keyboard.press('Escape')
      if (stateName === 'code open' && side === 'remixcn') await page.locator(state.open.remixcn).first().click()
      await settle(page)
    }
  }
  return styles
}

/**
 * Tries each of the page's own controls. The theme button comes last, since
 * the site then keeps its choice.
 */
async function tryPage(
  styles: Record<string, PartStyles>,
  {
    page,
    side,
    viewport,
    theme,
    renew,
  }: Pick<TrialOptions, 'page' | 'renew'> & {
    side: Side
    viewport: ViewportName
    theme: ThemeName
  },
) {
  let entries = Object.entries(pageStates).flatMap(([stateName, state]) =>
    Object.entries(state.parts).map(([name, part]) => ({ stateName, state, name, part })),
  )
  entries.sort((left, right) => Number(left.name === 'theme button') - Number(right.name === 'theme button'))
  let depth: Depth = theme === 'light' ? 'all' : 'keys'
  for (let { stateName, state, name, part } of entries) {
    let measured = styles[`${stateName} / ${name}`]
    if (!part.control || !measured) continue
    let show = async () => {
      if (state.open) {
        let opener = page.locator(state.open[side]).filter({ visible: true }).first()
        if (!(await page.locator(part[side]).filter({ visible: true }).count())) await opener.click()
        await page.locator(part[side]).filter({ visible: true }).first().waitFor()
        await settle(page)
      }
      await markPart(page, part[side])
      await readControls(page, `[${partMark}]`, true, true)
      return page
    }
    let again = async () => {
      page = await renew()
      return show()
    }
    if (!state.open) await closePopups(page)
    let there = state.open || (await page.locator(part[side]).filter({ visible: true }).count())
    if (part.fresh || !there) await again()
    else await show()
    let trials = viewport === 'desktop' ? pointerTrials : touchTrials
    Object.assign(measured, await trials({ page, index: 0, scope: 'body', depth, renew: again }))
    // A copy button's message would otherwise go away during the next control's turn.
    await waitUntilFree(page, 0)
    if (viewport === 'mobile') continue
    for (let key of part.shortcuts ?? []) {
      await place(page, 0)
      let pressed = await trial(page, 0, 'body', () => page.keyboard.press(key))
      measured[key.replace('Control', 'Ctrl').replace('+k', '+K')] = pressed.outcome
      if (pressed.open) await closePopups(page)
    }
  }
}

/**
 * The order Tab goes through an example, by each control's place in it. It
 * follows two stops more than the example has controls, and never more than
 * `longestOrder`, so one that got that far says there may be more.
 */
async function readFocusOrder(page: Page, scope: string) {
  let controls = await page.evaluate((scope) => {
    let list = (window as any).__controls as HTMLElement[]
    let root = document.querySelector(scope)!
    // Starts right before the example, wherever the page had focus.
    let start = document.createElement('span')
    start.tabIndex = -1
    root.before(start)
    start.focus({ preventScroll: true })
    ;(window as any).__start = start
    return list.length
  }, scope)
  let order: string[] = []
  let limit = Math.min(controls + 2, longestOrder)
  while (order.length < limit) {
    await page.keyboard.press('Tab')
    let stop = await page.evaluate((scope) => {
      let active = document.activeElement
      if (!active || !document.querySelector(scope)!.contains(active)) return null
      let index = ((window as any).__controls as Element[]).findIndex((control) => control.contains(active))
      return index < 0
        ? window.__page.roleOf(active).replace(/^(textbox|region|presentation)$/, 'a region')
        : String(index + 1)
    }, scope)
    if (!stop) break
    order.push(stop)
  }
  await page.evaluate(() => (window as any).__start.remove())
  if (order.length === limit) order.push('maybe more')
  return order.join(', ') || 'none'
}

/** Which regions hold something Tab can reach, in the markup's order. It presses no key. Runs in the page. */
function readRegions() {
  let regions: string[] = []
  for (let element of document.querySelectorAll<HTMLElement>(
    'a[href], button, input, select, textarea, summary, [tabindex]',
  )) {
    if (element.tabIndex < 0 || !element.checkVisibility({ visibilityProperty: true }) || element.closest('[inert]'))
      continue
    let within = (selector: string) => element.closest(selector) !== null
    let region = 'header'
    if (/^skip to/i.test(element.textContent!.trim())) region = 'skip link'
    else if (within('[data-docs-preview], [data-slot="component-preview"]')) region = 'article'
    else if (within('[data-slot="sidebar"], [data-docs-sidebar]')) region = 'sidebar'
    else if (within('[data-docs-toc]') || element.matches('p ~ a[href^="#"]')) region = 'outline'
    else if (within('main, article')) region = 'article'
    else if (within('footer')) region = 'footer'
    if (regions.at(-1) !== region) regions.push(region)
  }
  return regions.join(', ')
}

export interface PageCapture {
  /** The examples: combination, example, part. */
  examples: SideStyles
  /** The page around them, by part. */
  page: Partial<Record<`${ViewportName}-${ThemeName}`, Record<string, PartStyles>>>
  identity?: Identity
  failures: string[]
}

export interface PageOptions {
  browser: Browser
  spec: StyleSpec
  side: Side
  origin: string
  cache?: (route: Route) => Promise<void>
  limit: ReturnType<typeof createLimit>
}

/** What a demo shows and the state of each control in it, so a trial's changes can be told. */
async function sign(page: Page, scope: string) {
  return page.evaluate((scope) => {
    let root = document.querySelector(scope) as HTMLElement | null
    if (!root) return 'gone'
    let states = window.__page.listControls(root).map((control) => {
      let { state, popups } = window.__page.snapshot(control, root)
      return [state, popups]
    })
    // A typed space, which the record leaves out of a value, still fills a required field.
    let typed = [...root.querySelectorAll<HTMLInputElement>('input, textarea')].map(({ value }) => value)
    return JSON.stringify([states, typed, root.innerText])
  }, scope)
}

async function newContext(browser: Browser, viewport: ViewportName) {
  let phone = viewport === 'mobile'
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    colorScheme: 'light',
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
    hasTouch: phone,
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(8_000)
  // Without it, every copy button fails. A headless Chromium keeps a clipboard of its own.
  await context.grantPermissions(['clipboard-write'])
  await context.addInitScript(installPageHelpers)
  return context
}

async function measureViewport(options: PageOptions, visit: PageVisit, viewport: ViewportName) {
  let { browser, spec, side, origin, cache } = options
  let { examples } = visit
  let opened = { ...spec, preview: visit.preview }
  let failures: string[] = []
  let context: BrowserContext | undefined
  let styles = Object.fromEntries(themeNames.map((theme) => [theme, {} as DemoStyles])) as Record<ThemeName, DemoStyles>
  let around = {} as Record<ThemeName, Record<string, PartStyles>>
  let identity: Identity | undefined
  let stage = 'page'
  let note = (failure: string) => failures.push(`${side} · ${spec.name} · ${viewport}: ${failure}`)
  try {
    context = await newContext(browser, viewport)
    if (cache) await context.route('**/*', cache)
    let page!: Page
    let shown: number[] = []
    /** Opens the page anew, so a demo a trial changed starts over. */
    let prepare = async () => {
      // Each site keeps a tab or a theme its control picked.
      if (page) await page.evaluate(() => localStorage.clear())
      await page?.close()
      let { page: next, html } = await openDemo(context!, side, new URL(visit.paths[side], origin).href, opened)
      page = next
      shown = []
      for (let [index, example] of examples.entries()) {
        let locate = example[side]
        if (locate && (await locatePreview(page, locate, `data-parity-example-${index}`, '*')) !== 'missing')
          shown.push(index)
      }
      return html
    }
    // An example only one site has is a difference by itself, with nothing to compare inside it.
    let measured = (index: number) =>
      shown.includes(index) && examples[index].shadcn !== undefined && examples[index].remixcn !== undefined
    let html = await prepare()
    for (let theme of themeNames) {
      stage = `page in ${theme}`
      await showTheme(page, theme)
      identity = await readIdentity(page, side, html, spec)
      checkIdentity(identity, { name: spec.name, style: visit.style }, side, theme, viewportSizes[viewport].width)
      for (let [index, example] of examples.entries()) {
        styles[theme][example.title] = { example: shown.includes(index) ? {} : null }
        if (!measured(index)) continue
        stage = `${example.title} example in ${theme}`
        let parts = await readExample(page, side, spec, index)
        let controls = await readControls(page, exampleScope(index), false)
        // Before anything focuses a control, since a group's stop follows the focus.
        if (theme === 'light' && viewport === 'desktop')
          styles[theme][example.title].example = { 'focus order': await readFocusOrder(page, exampleScope(index)) }
        let rings = controls.length ? await readRings(page) : []
        for (let [position, control] of controls.entries()) {
          let behavior: Read = { ...targetStyles(control), 'focus ring': rings[position] }
          if (viewport === 'desktop') Object.assign(behavior, await hoverAndPress(page, position, control.role))
          parts[`control: ${control.name}`] = behavior
        }
        await page.keyboard.press('Escape')
        Object.assign(styles[theme][example.title], parts)
      }
      if (!visit.docs) continue
      stage = `docs page in ${theme}`
      // A demo that no longer closes its popup is its own trial's finding, and mustn't cover the page's panels.
      await closePopups(page)
      if (await page.evaluate(() => window.__page.popups())) {
        await prepare()
        await showTheme(page, theme)
      }
      around[theme] = await readPage(page, side, viewport, note)
      // shadcn's page can't close its code again, which dark would then show open.
      if (theme === 'light' && side === 'shadcn') await prepare()
    }
    if (shown.length || visit.docs) await prepare()
    for (let theme of themeNames) {
      await showTheme(page, theme)
      for (let [index, example] of examples.entries()) {
        if (!measured(index)) continue
        stage = `${example.title} example's trials in ${theme}`
        let scope = exampleScope(index)
        let controls = await readControls(page, scope, false, true)
        if (!controls.length) continue
        let initial = await sign(page, scope)
        let kinds = new Map<string, number>()
        for (let [position, { name, kind }] of controls.entries()) {
          let tried = kinds.get(kind) ?? 0
          if (tried === triesPerKind) continue
          kinds.set(kind, tried + 1)
          let depth: Depth = tried ? 'click' : theme === 'light' ? 'all' : 'keys'
          let trials = viewport === 'desktop' ? pointerTrials : touchTrials
          let renew = async () => {
            await prepare()
            await showTheme(page, theme)
            await readControls(page, scope, false, true)
            return page
          }
          let outcomes = await trials({ page, index: position, scope, depth, renew })
          Object.assign(styles[theme][example.title]![`control: ${name}`] ?? {}, outcomes)
          if ((await sign(page, scope)) === initial) continue
          // A second click puts a toggle back. Anything else starts over on a new page.
          let target = await place(page, position)
          if (target) await page.mouse.click(...target.center).then(() => settle(page))
          let gone = await page.evaluate(() =>
            ((window as any).__controls as Element[]).some((one) => !one.isConnected),
          )
          if (!gone && (await sign(page, scope)) === initial) continue
          // A demo that rendered its controls anew has them listed anew.
          if ((await sign(page, scope)) === initial) await readControls(page, scope, false, true)
          else await renew()
        }
      }
      if (!visit.docs) continue
      stage = `docs page's trials in ${theme}`
      let renew = async () => {
        await prepare()
        await showTheme(page, theme)
        return page
      }
      await tryPage(around[theme], { page, side, viewport, theme, renew })
      if (theme !== themeNames.at(-1)) await renew()
    }
  } catch (error) {
    note(`its ${stage} couldn't be measured: ${(error as Error).message.split('\n')[0]}`)
  } finally {
    await context?.close().catch(() => {})
  }
  return { viewport, styles, around, identity, failures }
}

/** Measures a component's pages on one side in every viewport and theme. */
export async function measurePage(options: PageOptions): Promise<PageCapture> {
  let results = await Promise.all(
    visitsOf(options.spec).flatMap((visit) =>
      viewportNames.map((viewport) => options.limit(() => measureViewport(options, visit, viewport))),
    ),
  )
  let capture: PageCapture = { examples: {}, page: {}, failures: results.flatMap(({ failures }) => failures) }
  for (let { viewport, styles, around, identity } of results) {
    capture.identity ??= identity
    for (let theme of themeNames) {
      let combo = `${viewport}-${theme}` as const
      capture.examples[combo] = { ...capture.examples[combo], ...styles[theme] }
      if (around[theme]) capture.page[combo] = around[theme]
    }
  }
  return capture
}
