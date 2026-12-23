import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { describeOutcome } from './page-helpers.ts'
import type { Snapshot } from './page-helpers.ts'
import {
  checkCandidate,
  checkReason,
  checkRecord,
  checkReference,
  combos,
  describeFinding,
  docsPages,
  flattenReference,
  normalizeStyles,
  readRecord,
  readRecords,
  refreshRecord,
  sameValue,
  sharedReasons,
  unreviewed,
  writeRecord,
} from './style-records.ts'
import type { DemoStyles, PartStyles, SideStyles, StyleRecord } from './style-records.ts'
import { companions, styleSpecs } from './style-specs.ts'
import { renderTable, rowId } from './style-table.ts'

const folder = new URL('.', import.meta.url)

const box = { height: '36px', 'background-color': 'rgb(255, 255, 255)', 'box-shadow': 'none' }

/** The same demo in every combination, or with an edit for one of them. */
function everywhere(root: PartStyles, edit: (demo: DemoStyles, combo: string) => void = () => {}): SideStyles {
  return Object.fromEntries(
    combos.map((combo) => {
      let demo: DemoStyles = { rest: { root: root && { ...root }, icon: { height: '16px' } } }
      edit(demo, combo)
      return [combo, demo]
    }),
  )
}

const head = {
  component: 'widget',
  shadcn: { url: 'https://example.com/widget', style: 'base-nova', build: 'one', capturedAt: '2026-12-22' },
  remixcn: { url: 'https://example.org/widget', commit: 'abc', capturedAt: '2026-12-22' },
  browser: 'Chromium 1',
}

const shadcn = everywhere(box)
/** RemixCN's widget is 4px taller, which the record excepts. */
const remixcn = everywhere({ ...box, height: '40px' })

function reviewed(): StyleRecord {
  let record = refreshRecord(undefined, head, shadcn, remixcn)
  return {
    ...record,
    reasons: { taller: { status: 'migration', text: 'It keeps an older height.', evidence: ['widget.md'] } },
    differences: record.differences.map((difference) => ({ ...difference, reason: 'taller' })),
  }
}

/** One finding per kind and property, without its viewport and theme. */
function kinds(record: StyleRecord, measured: SideStyles) {
  return [
    ...new Set(
      checkCandidate(record, measured).map(({ kind, cell }) => `${kind} ${cell.split(' · ').slice(1).join(' ')}`),
    ),
  ]
}

describe('checking RemixCN against a record', () => {
  it('passes the recorded values, and keeps the recorded difference in the table', () => {
    let record = reviewed()

    assert.deepEqual(checkRecord(record), [])
    assert.deepEqual(checkCandidate(record, remixcn), [])
    let { rows, counts, markdown } = renderTable([record])
    assert.equal(rows, 1)
    assert.deepEqual(counts, { migration: { fix: 1, keep: 0 } })
    assert.match(
      markdown,
      /\| widget-[0-9a-f]{5} \| main demo · root \| both \| both \| height \| 36px \| 40px \| \*\*Fix\*\* \| \[1\]/,
    )
  })

  it('fails on a color or shadow that differs without an exception', () => {
    let changed = everywhere({
      height: '40px',
      'background-color': 'rgb(250, 250, 250)',
      'box-shadow': 'rgb(0, 0, 0) 0px 1px 2px 0px',
    })

    assert.deepEqual(kinds(reviewed(), changed), ['new rest root background-color', 'new rest root box-shadow'])
  })

  it('fails on an excepted height that changed again', () => {
    let [finding] = checkCandidate(reviewed(), everywhere({ ...box, height: '44px' }))

    assert.equal(
      describeFinding('widget', finding),
      'widget · desktop light · rest · root · height: changed difference. shadcn 36px, expected 40px, measured 44px',
    )
  })

  it('names only the viewport and theme that changed', () => {
    let changed = everywhere({ ...box, height: '40px' }, (demo, combo) => {
      if (combo === 'mobile-dark') demo.rest.icon = { height: '20px' }
    })

    assert.deepEqual(
      checkCandidate(reviewed(), changed).map(({ cell }) => cell),
      ['mobile dark · rest · icon · height'],
    )
  })

  it('fails once an excepted value matches shadcn, so the exception goes', () => {
    assert.deepEqual(kinds(reviewed(), shadcn), ['converged rest root height'])
  })

  it('fails on a missing part, a missing state and a part the record lacks', () => {
    let hidden = everywhere({ ...box, height: '40px' }, (demo) => void (demo.rest.icon = null))
    let extra = everywhere({ ...box, height: '40px' }, (demo) => void (demo.rest.badge = {}))

    assert.deepEqual(kinds(reviewed(), hidden), ['new rest icon presence'])
    assert.deepEqual(kinds(reviewed(), extra), ['unexpected rest badge presence'])
    assert.ok(kinds(reviewed(), { ...remixcn, 'desktop-light': {} }).includes('unmeasured rest root presence'))
  })

  it('takes a height within half a pixel as rounding, and nothing else', () => {
    assert.deepEqual(kinds(reviewed(), everywhere({ ...box, height: '40.3px' })), [])
    assert.deepEqual(kinds(reviewed(), everywhere({ ...box, height: '40.5px' })), ['changed rest root height'])
  })

  it('expects a state only one viewport has on that viewport alone', () => {
    let sheet = (demo: DemoStyles, combo: string) => {
      if (combo.startsWith('mobile')) demo.sheet = { popup: { height: '844px' } }
    }
    let record = refreshRecord(undefined, head, everywhere(box, sheet), everywhere(box, sheet))

    assert.deepEqual(checkCandidate(record, everywhere(box, sheet)), [])
    assert.deepEqual(kinds(record, everywhere(box)), [
      'unmeasured sheet popup presence',
      'unmeasured sheet popup height',
    ])
  })
})

describe('comparing the examples of a page', () => {
  /** Two examples with the same buttons, whose measures an edit may change. */
  let page = (labels: string[], button: Record<string, string>, edit: (demo: DemoStyles) => void = () => {}) =>
    Object.fromEntries(
      combos.map((combo) => {
        let parts = () => Object.fromEntries(labels.map((label) => [`control: ${label}`, { ...button }]))
        let demo: DemoStyles = { Basic: parts(), Sizes: parts() }
        edit(demo)
        return [combo, demo]
      }),
    ) as SideStyles
  let own = { role: 'button', 'target width': '80px', 'target height': '32px', click: 'opens; focus on the popup' }
  let compared = (left: SideStyles, right: SideStyles) => refreshRecord(undefined, head, left, right)
  let rows = (record: StyleRecord) =>
    record.differences.map(({ property, at, shadcn, remixcn }) => [property, at.join(', '), shadcn, remixcn])

  it('names one difference of every example once, and checks each of its places', () => {
    let smaller = { ...own, 'target height': '16px' }
    let record = compared(page(['Save', 'Cancel'], own), page(['Save', 'Cancel'], smaller))

    assert.deepEqual(rows(record), [['target height', '* · control', '32px', '16px']])
    let grown = page(['Save', 'Cancel'], smaller, (demo) => {
      demo.Sizes['control: Save'] = { ...own, 'target height': '20px' }
    })
    assert.deepEqual(kinds(record, grown), ['changed Sizes control: Save target height'])
  })

  it('pairs controls with other names by their order, and keeps the names as a difference', () => {
    let record = compared(page(['More', 'More (2)', 'Search...'], own), page(['More for Ada', 'More', 'Search'], own))

    assert.deepEqual(rows(record), [
      ['label', 'Basic · control: More, Sizes · control: More', 'More', 'More for Ada'],
      ['label', 'Basic · control: More (2), Sizes · control: More (2)', 'More (2)', 'More'],
      ['label', 'Basic · control: Search..., Sizes · control: Search...', 'Search...', 'Search'],
    ])
    assert.deepEqual(kinds(record, page(['More for Ada', 'More', 'Search'], own)), [])
  })

  it('fails when a target shrinks, a key or an outside click stops working, or a control goes missing', () => {
    let trials = { ...own, Space: 'opens; focus on the popup', 'outside click': 'closes; focus on itself' }
    let measured = page(['Open', 'Help'], trials)
    let record = compared(measured, measured)
    let broken = page(['Open', 'Help'], trials, (demo) => {
      Object.assign(demo.Basic['control: Open']!, {
        'target width': '40px',
        Space: 'nothing; focus on itself',
        'outside click': 'nothing; focus on the popup',
      })
      delete demo.Sizes['control: Help']
    })

    assert.deepEqual(kinds(record, broken), [
      'new Basic control: Open target width',
      'new Basic control: Open Space',
      'new Basic control: Open outside click',
      'new Sizes control: Help presence',
    ])
  })

  it('takes other text widths, a rounded target edge and a rounded color as the same', () => {
    let record = compared(page(['Save'], own), page(['Save'], own))
    let close = page(['Save'], { ...own, 'target width': '76px', 'target height': '32.5px' })

    assert.deepEqual(kinds(record, close), [])
    assert.deepEqual(kinds(record, page(['Save'], { ...own, 'target width': '60px' })), [
      'new Basic control: Save target width',
      'new Sizes control: Save target width',
    ])
    assert.ok(sameValue('hover', 'background-color rgb(231, 230, 230)', 'background-color rgb(231, 231, 231)'))
    assert.ok(!sameValue('hover', 'background-color rgb(231, 230, 230)', 'background-color rgb(231, 233, 230)'))
  })

  it("checks one page of the docs pages' record alone", () => {
    let record = compared(page(['Save'], own), page(['Save'], own))
    let one = Object.fromEntries(combos.map((combo) => [combo, { Basic: { 'control: Save': own } }]))

    assert.deepEqual(checkCandidate(record, one, { states: ['Basic'] }), [])
    assert.deepEqual(
      checkCandidate(record, { ...one, 'desktop-dark': {} }, { states: ['Basic'] }).map(({ kind }) => kind)[0],
      'unmeasured',
    )
  })

  it('reads the focus on a paired control as the same place, whatever each site calls it', () => {
    let named = (name: string) => page([name, 'Open'], { ...own, click: `opens; focus on ${name}` })
    let record = compared(named('Select a framework'), named('Framework'))

    assert.deepEqual(
      record.differences.map(({ property }) => property),
      ['label'],
    )
  })

  it('gives the file back as it was', () => {
    let record = compared(page(['Save', 'Cancel'], own), page(['Save', 'Cancel'], { ...own, click: 'nothing' }))
    let folder = mkdtempSync(join(tmpdir(), 'styles-'))
    try {
      writeRecord(record, folder)
      assert.deepEqual(readRecord('widget', folder), record)
    } finally {
      rmSync(folder, { recursive: true })
    }
  })
})

describe('checking a record', () => {
  let edited = (edit: (record: StyleRecord) => void) => {
    let record = structuredClone(reviewed())
    edit(record)
    return checkRecord(record).join('\n')
  }

  it('refuses an exception without a review, a reason, a place or evidence', () => {
    assert.match(
      edited((record) => void (record.differences[0].reason = unreviewed)),
      /this difference is unreviewed/,
    )
    assert.match(
      edited((record) => void (record.differences[0].reason = 'gone')),
      /there's no reason "gone"/,
    )
    assert.match(
      edited((record) => void (record.differences[0].themes = [])),
      /names its viewports and themes/,
    )
    assert.match(
      edited((record) => void (record.reasons.taller.evidence = [])),
      /needs a text and its evidence/,
    )
  })

  it('refuses an exception that no longer fits the reference', () => {
    assert.match(
      edited((record) => void (record.differences[0].shadcn = '32px')),
      /says shadcn has 32px, the reference says 36px/,
    )
    assert.match(
      edited((record) => void (record.differences[0].at = ['rest · footer'])),
      /the reference doesn't hold "rest · footer"/,
    )
    assert.match(
      edited((record) => void record.differences.push(record.differences[0])),
      /two exceptions cover it/,
    )
    assert.match(
      edited((record) => {
        let presence = { ...record.differences[0], property: 'presence', shadcn: 'shown', remixcn: 'missing' }
        record.differences.push(presence)
      }),
      /doesn't show this part, so nothing can check the exception/,
    )
    assert.match(
      edited((record) => void (record.reasons.unused = record.reasons.taller)),
      /"unused" explains no difference/,
    )
  })
})

describe("refreshing a component's record", () => {
  it("reports where shadcn's page moved, apart from RemixCN's own findings", () => {
    let moved = everywhere({ ...box, height: '32px' })

    assert.deepEqual(checkReference(reviewed(), shadcn), [])
    assert.equal(checkReference(reviewed(), moved)[0], 'widget · desktop light · rest · root · height: 36px → 32px')
    assert.deepEqual(checkCandidate(reviewed(), remixcn), [])
  })

  it('keeps the reason of an unchanged difference and accepts no changed one', () => {
    let again = refreshRecord(reviewed(), head, shadcn, remixcn)
    let changed = refreshRecord(reviewed(), head, shadcn, everywhere({ ...box, height: '44px' }))
    let upstream = refreshRecord(reviewed(), head, everywhere({ ...box, height: '32px' }), remixcn)

    assert.deepEqual(again, reviewed())
    assert.deepEqual(
      [...changed.differences, ...upstream.differences].map(({ reason }) => reason),
      [unreviewed, unreviewed],
    )
  })
})

describe('normalizing styles', () => {
  let computed = {
    height: '36px',
    padding: '0px',
    gap: 'normal',
    display: 'flex',
    'column-count': 'auto',
    'font-size': '14px',
    'font-family': '"Inter", sans-serif',
    'border-radius': '9999px',
    ...Object.fromEntries(
      ['top', 'right', 'bottom', 'left'].flatMap((side) => [
        [`border-${side}-width`, '0px'],
        [`border-${side}-style`, 'solid'],
        [`border-${side}-color`, 'rgb(1, 2, 3)'],
      ]),
    ),
    'background-color': 'rgba(4, 5, 6, 0)',
    'background-image': 'none',
    'box-shadow': 'rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px 0px',
    'outline-style': 'solid',
    'outline-width': '0px',
    'outline-color': 'rgb(0, 0, 0)',
    'outline-offset': '2px',
    fill: 'rgb(0, 0, 0)',
  }

  it('writes what draws nothing alike, and keeps what draws', () => {
    let styles = normalizeStyles({ computed, width: 80, height: 36, svg: false })

    assert.equal(styles.gap, '0px')
    assert.equal(styles['border-radius'], 'full')
    assert.equal(styles['border-color'], 'none')
    assert.equal(styles['background-color'], 'transparent')
    assert.equal(styles['box-shadow'], 'rgba(0, 0, 0, 0.1) 0px 1px 2px 0px')
    assert.equal(styles.outline, 'none')
    assert.equal(styles.fill, 'none')
    assert.equal(
      normalizeStyles({
        computed: { ...computed, 'background-color': 'rgb(0, 0, 0)' },
        width: 80,
        height: 36,
        svg: true,
      })['background-color'],
      'rgb(0, 0, 0)',
    )
  })
})

describe('naming what an action did', () => {
  let before = {
    state: '',
    popups: 0,
    toasts: 0,
    focus: 'nothing',
    text: 'a',
    slide: '',
    icon: '',
    ink: 'black',
    events: [],
  }

  it('says what opened, changed or happened, and where the focus is', () => {
    let after = (change: Partial<Snapshot>) => describeOutcome(before, { ...before, focus: 'itself', ...change })

    assert.equal(after({}), 'nothing; focus on itself')
    assert.equal(after({ popups: 1, state: 'expanded', text: 'b' }), 'opens, now expanded; focus on itself')
    assert.equal(after({ text: 'b' }), 'changes what shows; focus on itself')
    assert.equal(after({ slide: '-320, 0' }), 'changes what shows; focus on itself')
    assert.equal(after({ toasts: 1, text: 'b' }), 'shows a toast; focus on itself')
    assert.equal(
      after({ events: ['submits its form', 'submits its form'], focus: 'Email' }),
      'submits its form; focus on Email',
    )
    assert.equal(describeOutcome({ ...before, popups: 1 }, { ...before, focus: 'nothing' }), 'closes; focus on nothing')
  })
})

describe('the table', () => {
  it('names a row by its place, so it keeps its ID while its values move', () => {
    let [difference] = reviewed().differences

    assert.equal(rowId('widget', { ...difference, remixcn: '44px' }), rowId('widget', difference))
    assert.notEqual(rowId('widget', { ...difference, property: 'width' }), rowId('widget', difference))
    assert.notEqual(rowId('gadget', difference), rowId('widget', difference))
  })

  it('splits into the rows to fix and the rows to keep', () => {
    let record = reviewed()
    let all = renderTable([record])

    assert.equal(renderTable([record], undefined, 'fix').rows, all.rows)
    assert.equal(renderTable([record], undefined, 'keep').rows, 0)
    assert.match(all.markdown, /\*\*Fix\*\*/)
  })
})

describe('the checked-in records', () => {
  let records = readRecords()

  it('cover every component of the inventory once, and name the companions apart', () => {
    let inventory = JSON.parse(readFileSync(new URL('inventory.json', folder), 'utf8'))
    let names = inventory.components.map(({ name }: { name: string }) => name).sort()

    assert.deepEqual(styleSpecs.map(({ name }) => name).sort(), names)
    assert.deepEqual(records.map(({ component }) => component).sort(), [...names, docsPages].sort())
    assert.deepEqual(
      Object.keys(companions).sort(),
      inventory.companions.map(({ name }: { name: string }) => name).sort(),
    )
  })

  it('hold a reviewed, valid exception for every difference', () => {
    let problems = records.flatMap((record) => checkRecord(record).map((problem) => `${record.component}: ${problem}`))
    assert.deepEqual(problems, [])
  })

  it('measure at least one shown part of every component in every viewport and theme', () => {
    let empty = records.flatMap((record) => {
      let shown = [...flattenReference(record).values()].filter(({ value }) => value === 'shown')
      return combos
        .filter((combo) => !shown.some((cell) => cell.combo === combo))
        .map((combo) => [record.component, combo])
    })
    assert.deepEqual(empty, [])
  })

  it('use every shared reason, and link evidence that exists', () => {
    let used = new Set(records.flatMap(({ differences }) => differences.map(({ reason }) => reason)))
    let unused = Object.keys(sharedReasons).filter((name) => !used.has(name))
    let reasons = [...Object.entries(sharedReasons), ...records.flatMap((record) => Object.entries(record.reasons))]
    let links = new Set(reasons.flatMap(([, { evidence }]) => evidence).filter((link) => !link.startsWith('https://')))
    let missing = [...links].filter((link) => !existsSync(fileURLToPath(new URL(link.split('#')[0], folder))))

    assert.deepEqual(unused, [])
    assert.deepEqual(
      reasons.flatMap(([name, reason]) => checkReason(name, reason)),
      [],
    )
    assert.deepEqual(missing, [])
  })
})
