// What the page comparison (#1476) runs inside a page: which controls a demo
// has and what they're called, where a press on each of them works, and what
// an action changed. Nothing here depends on a site's markup beyond native
// elements and ARIA, so both sides answer the same questions.

/** A control's effective target: where a press reaches it, in CSS pixels. */
export interface Target {
  /** The run of points through its middle that reach it, sampled each pixel. */
  width: number
  height: number
  /** How far that goes beyond the visible box: top, right, bottom and left. Negative where the box doesn't take a press. */
  reach: [number, number, number, number]
  /** The middle, and a point 2px inside the far edge from the label, where an action is tried too. */
  center: [number, number]
  edge: [number, number]
}

export interface Snapshot {
  state: string
  popups: number
  /** How many came since the page opened. */
  toasts: number
  focus: string
  /** A digest of the text the demo shows. */
  text: string
  /** Where a carousel's first slide is, since moving it changes no text. */
  slide: string
  /** A digest of a button's icons, which a copy button changes without a word. */
  icon: string
  /** The page's text color, which tells its theme. */
  ink: string
  events: string[]
}

interface PageHelpers {
  listControls(root: Element): Element[]
  nameOf(element: Element): string
  /** Names a demo's controls, numbers the ones that share a name, and keeps the names for its outcomes. */
  nameAll(list: Element[]): string[]
  roleOf(element: Element): string
  target(element: Element): Target | null
  /** Brings a control into view and gives the points of its target to press, measured before. */
  points(element: Element): Pick<Target, 'center' | 'edge'> | null
  /** What a control shows and a press takes, which is a slider's thumb. */
  bodyOf(control: Element): Element
  /** The thumbs of native ranges, which only the browser's debugger reaches. */
  thumbs: WeakMap<Element, Element>
  snapshot(control: Element, root: Element): Snapshot
  /** What an element says. For the page, that's what it says around its examples. */
  textOf(root: Element): string
  /** The drawings in a button or link: its SVGs, and the icons its styles draw. */
  iconOf(control: Element): string
  /** How many popups show. */
  popups(): number
}

declare global {
  interface Window {
    __page: PageHelpers
  }
}

/** Runs before the page's own scripts, so its listeners come first and no trial leaves the page. */
export function installPageHelpers() {
  let events: string[] = []
  // A demo's link or form stays on the page. What it would have done counts as the outcome.
  addEventListener(
    'click',
    (event) => {
      let link = (event.composedPath()[0] as Element).closest?.('a[href]')
      if (!link) return
      event.preventDefault()
      events.push('follows its link')
      // A router would still go to another page from its own handler. A demo's "#" links keep theirs.
      if (!link.getAttribute('href')!.startsWith('#')) event.stopImmediatePropagation()
    },
    { capture: true },
  )
  addEventListener(
    'submit',
    (event) => {
      event.preventDefault()
      events.push('submits its form')
    },
    { capture: true },
  )

  let clean = (text: string | null | undefined) => (text ?? '').replace(/\s+/g, ' ').trim()
  let shows = (element: Element) => element.checkVisibility({ visibilityProperty: true })

  let controls =
    'a[href], button, input:not([type="hidden"]), select, textarea, summary, [contenteditable="true"], ' +
    ['button', 'link', 'checkbox', 'radio', 'switch', 'tab', 'slider', 'combobox', 'option', 'spinbutton']
      .concat(['menuitem', 'menuitemcheckbox', 'menuitemradio', 'separator'])
      .map((role) => `[role="${role}"]`)
      .join(', ')

  // A framework may keep a native input for the form behind the control it draws. Nobody reaches it.
  let backstage = (element: Element) => {
    if (element.closest('[aria-hidden="true"], [inert]')) return true
    let box = element.getBoundingClientRect()
    return (
      box.width <= 1 ||
      box.height <= 1 ||
      // A range hands the pointer to its thumb, and a disabled field to what's behind it.
      (getComputedStyle(element).pointerEvents === 'none' && element.matches('input:not(:disabled, [type="range"])'))
    )
  }

  let roleOf = (element: Element) => {
    let role = element.getAttribute('role')
    if (role) return role
    let tag = element.tagName.toLowerCase()
    if (tag === 'a') return 'link'
    if (tag === 'summary') return 'button'
    if (tag === 'select') return 'combobox'
    if (tag !== 'input') return tag === 'button' ? 'button' : 'textbox'
    let type = (element as HTMLInputElement).type
    if (['checkbox', 'radio', 'button'].includes(type)) return type
    if (type === 'submit' || type === 'reset') return 'button'
    return type === 'range' ? 'slider' : type === 'number' ? 'spinbutton' : 'textbox'
  }

  let nameOf = (element: Element): string => {
    let named = element.getAttribute('aria-labelledby')?.split(/\s+/) ?? []
    let texts = named.map((id) => clean(document.getElementById(id)?.textContent)).filter(Boolean)
    if (texts.length) return texts.join(' ')
    let own = clean(element.getAttribute('aria-label'))
    if (own) return own
    let labels = (element as HTMLInputElement).labels
    if (labels?.length) return clean(labels[0].textContent)
    if (!element.matches('input, select, textarea')) {
      let text = clean((element as HTMLElement).innerText)
      if (text) return text
      let image = element.querySelector('[aria-label], img[alt], svg title')
      if (image) return clean(image.getAttribute('aria-label') ?? image.getAttribute('alt') ?? image.textContent)
    }
    return clean(element.getAttribute('placeholder') ?? element.getAttribute('title'))
  }

  let listControls = (root: Element) =>
    [...root.querySelectorAll(controls)].filter(
      (element) =>
        shows(element) &&
        !backstage(element) &&
        // A separator without a tab stop is only a line.
        (roleOf(element) !== 'separator' || (element as HTMLElement).tabIndex >= 0) &&
        // The outermost control stands for one it wraps, such as an option's checkbox.
        !element.parentElement?.closest('button, a[href], [role="option"], [role^="menuitem"]'),
    )

  let thumbs = new WeakMap<Element, Element>()
  /** What a control shows and a press takes: for a slider its thumb, around the input or the native range's own. */
  let bodyOf = (control: Element) =>
    thumbs.get(control) ??
    (control.matches('input[type="range"]') ? control.parentElement?.closest('[data-slot="slider-thumb"]') : null) ??
    control

  /** Whether a press at a point reaches the control: on it, inside it, or on the label that hands it over. */
  let reaches = (control: Element, x: number, y: number) => {
    let hit = document.elementFromPoint(x, y)
    if (!hit) return false
    if (control.contains(hit) || bodyOf(control).contains(hit)) return true
    let label = hit.closest('label') as HTMLLabelElement | null
    if (
      label?.control &&
      (label.control === control ||
        control.contains(label.control) ||
        (control.parentElement?.contains(label.control) && control.parentElement.children.length <= 2))
    ) {
      return !hit.closest('a[href], button') || control.contains(hit.closest('a[href], button'))
    }
    return false
  }

  // A row that snaps would snap back from the nearest place, but not from the middle.
  let show = (control: Element) => control.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' })

  /** A link that wraps has a box on each line, and the space around them isn't its own, so its widest line stands for it. */
  let boxOf = (control: Element) => {
    let body = bodyOf(control)
    let lines = [...body.getClientRects()]
    if (lines.length < 2) return body.getBoundingClientRect()
    return lines.reduce((widest, line) => (line.width > widest.width ? line : widest))
  }

  let target = (control: Element): Target | null => {
    show(control)
    let box = boxOf(control)
    let middle: [number, number] = [box.x + box.width / 2, box.y + box.height / 2]
    if (!reaches(control, ...middle)) {
      // Something else sits on the middle, such as an input's own button, so a point of the box that reaches it stands in.
      let points = [0.25, 0.75, 0.1, 0.9].map((part): [number, number] => [box.x + box.width * part, middle[1]])
      let other = points.find((point) => reaches(control, ...point))
      if (!other) return null
      middle = other
    }
    let run = (dx: number, dy: number) => {
      let steps = 0
      while (steps < 1300 && reaches(control, middle[0] + dx * (steps + 1), middle[1] + dy * (steps + 1))) steps++
      return steps
    }
    let [up, right, down, left] = [run(0, -1), run(1, 0), run(0, 1), run(-1, 0)]
    // From the box's middle to its edge is half its size, and what goes on beyond is reach.
    let beyond = (steps: number, half: number) => Math.round(steps + 0.5 - half)
    let half = [middle[1] - box.y, box.right - middle[0], box.bottom - middle[1], middle[0] - box.x]
    let far = right - half[1] >= left - half[3] ? middle[0] + right - 2 : middle[0] - left + 2
    // A box ends between two pixels, so an edge within one of it is the box's own.
    let reach = [beyond(up, half[0]), beyond(right, half[1]), beyond(down, half[2]), beyond(left, half[3])].map(
      (edge) => (Math.abs(edge) <= 1 ? 0 : edge),
    ) as Target['reach']
    let size = (length: number) => Math.round(length * 100) / 100
    return {
      width: size(box.width + reach[1] + reach[3]),
      height: size(box.height + reach[0] + reach[2]),
      reach,
      center: middle,
      edge: [far, middle[1]],
    }
  }

  let measured = new WeakMap<
    Element,
    { width: number; height: number; center: [number, number]; edge: [number, number] }
  >()
  /** Measuring a target asks for hundreds of points, so a control that kept its size keeps the two its trials use. */
  let points = (control: Element): Pick<Target, 'center' | 'edge'> | null => {
    show(control)
    let box = boxOf(control)
    let known = measured.get(control)
    if (known && known.width === box.width && known.height === box.height) {
      let [center, edge] = [known.center, known.edge].map(([x, y]): [number, number] => [box.x + x, box.y + y])
      if (reaches(control, ...center) && reaches(control, ...edge)) return { center, edge }
    }
    let found = target(control)
    if (!found) return null
    let from = ([x, y]: [number, number]): [number, number] => [x - box.x, y - box.y]
    measured.set(control, { width: box.width, height: box.height, center: from(found.center), edge: from(found.edge) })
    return found
  }

  let popups =
    '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tooltip"], dialog[open], [data-slot$="-content"]:popover-open, [data-slot="navigation-menu-content"][data-open], [data-docs-menu]:popover-open'
  let toasts = '[data-slot="toast"], [data-sonner-toast]'
  let showsPopup = (popup: Element) => shows(popup) && !popup.closest(toasts) && !popup.querySelector(toasts)
  // Older toasts make room for new ones, so what counts is how many came.
  let toasted = 0
  new MutationObserver((changes) => {
    for (let { addedNodes } of changes)
      for (let node of addedNodes)
        if (node instanceof Element) toasted += (node.matches(toasts) ? 1 : 0) + node.querySelectorAll(toasts).length
  }).observe(document, { childList: true, subtree: true })

  let stateOf = (control: Element) => {
    let aria = (name: string) => control.getAttribute(`aria-${name}`)
    let words: string[] = []
    let input = control as HTMLInputElement
    let role = roleOf(control)
    if (['checkbox', 'radio', 'switch', 'menuitemcheckbox', 'menuitemradio'].includes(role)) {
      let mixed = aria('checked') === 'mixed' || input.indeterminate
      let checked = control.matches('input') ? input.checked : aria('checked') === 'true'
      words.push(mixed ? 'mixed' : checked ? 'checked' : 'unchecked')
    }
    if (aria('pressed') !== null) words.push(aria('pressed') === 'true' ? 'pressed' : 'not pressed')
    if (role === 'tab') words.push(aria('selected') === 'true' ? 'selected' : 'not selected')
    // A calendar marks the day's cell, not the button in it.
    let day = role === 'button' ? control.closest('[role="gridcell"]') : null
    if (day) words.push(day.getAttribute('aria-selected') === 'true' ? 'selected' : 'not selected')
    let details = control.matches('summary') ? (control.parentElement as HTMLDetailsElement) : null
    let expanded = details ? String(details.open) : aria('expanded')
    if (expanded !== null) words.push(expanded === 'true' ? 'expanded' : 'collapsed')
    if (['slider', 'spinbutton', 'textbox', 'combobox', 'separator'].includes(role)) {
      let value = control.matches('input, select, textarea') ? input.value : aria('valuenow')
      if (control.matches('select')) words.push(control.matches(':open') ? 'expanded' : 'collapsed')
      if (value !== null) words.push(`value ${clean(value) || 'empty'}`)
    }
    return words.join(', ')
  }

  let digest = (text: string) => {
    let hash = 0
    for (let index = 0; index < text.length; index++) hash = (hash * 31 + text.charCodeAt(index)) | 0
    return `${text.length} ${hash}`
  }

  // The name a control has in the record, which tells apart two of one name.
  let names = new Map<Element, string>()
  let listedName = (element: Element) => {
    for (let [control, name] of names) if (control.contains(element)) return name
    return nameOf(element).replaceAll(' · ', ' - ').slice(0, 32).trim() || roleOf(element)
  }
  let nameAll = (list: Element[]) => {
    let used = new Map<string, number>()
    names = new Map(
      list.map((control) => {
        // A place is "state · part", so a name keeps no such dot of its own.
        let name = nameOf(control).replaceAll(' · ', ' - ').slice(0, 32).trim() || 'unnamed'
        let count = (used.get(name) ?? 0) + 1
        used.set(name, count)
        return [control, count > 1 ? `${name} (${count})` : name]
      }),
    )
    return [...names.values()]
  }

  /** What's open over the page or in the demo. A native select's list shows outside the page. */
  let openPopups = () => [...document.querySelectorAll(popups)].filter(showsPopup)
  let openLists = () => document.querySelectorAll('select:open').length

  /** What a demo shows. For the page around the demos, that's without them and without toasts and what announces them, which come and go on their own. */
  let textOf = (root: Element) => {
    let own = `[data-docs-preview], [data-slot="component-preview"] [data-slot="preview"], [data-slot="toast-announcer"], ${toasts}`
    let parts = root === document.body ? [...document.querySelectorAll(own)] : []
    let read = (element: Element): string => {
      if (parts.includes(element)) return ''
      if (parts.some((part) => element.contains(part))) return [...element.children].map(read).filter(Boolean).join(' ')
      return shows(element) ? clean((element as HTMLElement).innerText) : ''
    }
    return read(root)
  }

  let iconOf = (control: Element) => {
    if (!control.matches('button, a, [role="button"]')) return ''
    let drawings = [...control.querySelectorAll('svg')].filter((svg) => shows(svg)).map((svg) => svg.innerHTML)
    for (let pseudo of [null, '::before', '::after']) {
      let { content, maskImage, backgroundImage } = getComputedStyle(control, pseudo)
      if (!pseudo || content !== 'none') drawings.push(maskImage, backgroundImage)
    }
    return drawings.join('\n')
  }

  let snapshot = (control: Element, root: Element): Snapshot => {
    let open = openPopups()
    let active = document.activeElement
    let focus = 'nothing'
    if (active === control || (active && control.contains(active))) focus = 'itself'
    // A box around the control, such as the page's main region, isn't a place the keyboard goes on from.
    else if (active?.contains(control)) focus = 'nothing'
    else if (active) {
      let popup = open.some((candidate) => candidate.contains(active))
      focus = popup ? 'the popup' : root.contains(active) ? listedName(active) : 'elsewhere'
    }
    // A demo that renders its controls anew shows this one in the same place, unless the action took it away.
    let there: Element | undefined = control
    if (!control.isConnected) {
      let now = root === document.body ? [] : listControls(root)
      there = now.length < names.size ? undefined : now[[...names.keys()].indexOf(control)]
      // A calendar adds "selected" to its day's name. An icon button without one is told by what it opens.
      let [was, is] = [control, there].map((one) => (one ? nameOf(one) : ''))
      let opens = (one: Element | undefined) => one?.getAttribute('aria-haspopup')
      let same = was && is ? is.startsWith(was) || was.startsWith(is) : was === is && opens(there) === opens(control)
      if (!same) there = undefined
    }
    let slide = root.querySelector('[aria-roledescription="slide"]')?.getBoundingClientRect()
    let frame = root.querySelector('[aria-roledescription="carousel"]')?.getBoundingClientRect()
    return {
      state: stateOf(there ?? control),
      popups: open.length + openLists(),
      toasts: toasted,
      focus,
      text: digest(textOf(root)),
      slide: slide && frame ? `${Math.round(slide.x - frame.x)}, ${Math.round(slide.y - frame.y)}` : '',
      icon: digest(there ? iconOf(there) : 'gone'),
      ink: getComputedStyle(document.body).color,
      events: events.splice(0),
    }
  }

  window.__page = {
    listControls,
    nameAll,
    nameOf,
    roleOf,
    target,
    points,
    bodyOf,
    thumbs,
    snapshot,
    textOf,
    iconOf,
    popups: () => openPopups().length + openLists(),
  }
}

/** What an action did, in words both sites share. */
export function describeOutcome(before: Snapshot, after: Snapshot) {
  let words = [...new Set(after.events)]
  if (after.popups > before.popups) words.push('opens')
  if (after.popups < before.popups) words.push('closes')
  if (after.toasts > before.toasts) words.push('shows a toast')
  if (after.ink !== before.ink) words.push('switches the theme')
  if (after.state !== before.state) words.push(`now ${after.state || 'without a state'}`)
  let moved = after.text !== before.text || after.slide !== before.slide || after.icon !== before.icon
  if (!words.length && moved) words.push('changes what shows')
  if (!words.length) words.push('nothing')
  return `${words.join(', ')}; focus on ${after.focus}`
}
