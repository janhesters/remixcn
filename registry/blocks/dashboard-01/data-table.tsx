// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { mirrorInRtl, transition, visuallyHidden } from '#remixcn/lib/styles.ts'
import { watchMobile } from '#remixcn/lib/use-mobile.ts'
import { badge } from '#remixcn/ui/badge.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuCheckedChange } from '#remixcn/ui/dropdown-menu.tsx'
import { input } from '#remixcn/ui/input.tsx'
import { checkbox } from '#remixcn/ui/checkbox.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'
import { toast } from '#remixcn/ui/sonner.tsx'
import { table } from '#remixcn/ui/table.tsx'
import { onTabsChange, tabs } from '#remixcn/ui/tabs.tsx'

import { Area, AreaChart, CartesianGrid, chart, ChartTooltipContent, XAxis } from '#remixcn/ui/chart.tsx'
import type { ChartConfig } from '#remixcn/ui/chart.tsx'
import { dialog, onDialogChange, onDialogChangeComplete } from '#remixcn/ui/dialog.tsx'
import { drawer } from '#remixcn/ui/drawer.tsx'
import { separator } from '#remixcn/ui/separator.tsx'

import {
  dataTableModel,
  defaultDataTableState,
  withDataTableColumnVisible,
  withDataTablePageSelected,
  withDataTablePageSize,
  withDataTableRowSelected,
} from '#remixcn/components/data-table.tsx'
import type { DataTableColumn, DataTableState } from '#remixcn/components/data-table.tsx'

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
  CircleCheckFilledIcon,
  DotsVerticalIcon,
  GripVerticalIcon,
  LayoutColumnsIcon,
  LoaderIcon,
  PlusIcon,
  TrendingUpIcon,
} from '#remixcn/components/blocks/dashboard-01/icons.tsx'
import type { Section } from '#remixcn/components/blocks/dashboard-01/data.tsx'

// shadcn's dashboard table runs on TanStack Table and dnd-kit. Here the Data
// Table recipe's model selects and pages the rows and hides the columns the
// Columns menu turns off, and the block renders shadcn's table around it: the
// handle before the checkbox, and its own footer with the rows per page and
// four page buttons. The rows' order is the block's own, so a row's handle
// moves it with the pointer, or with the keyboard: Space picks it up, the
// arrow keys move it, Space drops it and Escape puts it back.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const large = '@media (width >= 64rem)'
const belowLarge = '@media (width < 64rem)'
const wideMain = '@container dashboard-main (width >= 56rem)'

const views = [
  { value: 'outline', label: 'Outline' },
  { value: 'past-performance', label: 'Past Performance', count: 3 },
  { value: 'key-personnel', label: 'Key Personnel', count: 2 },
  { value: 'focus-documents', label: 'Focus Documents' },
]

const viewLabels = Object.fromEntries(views.map((view) => [view.value, view.label]))

const reviewers = ['Eddie Lake', 'Jamik Tashpulatov', 'Emily Whalen']
const pageSizes = [10, 20, 30, 40, 50]

/** The Columns menu names each column by its id, as shadcn's does. */
const menuLabel = (id: string) => id.charAt(0).toUpperCase() + id.slice(1)
const unassigned = 'Assign reviewer'

/** Moves the row with `id` to the place of the row with `to`, before it when it moves up and after it when it moves down. */
/** The rows with one row's fields changed, as a form saved them. */
export function updateRow(rows: readonly Section[], id: number, changes: Partial<Omit<Section, 'id'>>): Section[] {
  return rows.map((row) => (row.id === id ? { ...row, ...changes } : row))
}

/** The fields a form sent, trimmed, without the empty ones, so a blank field keeps its value. */
export function readChanges(form: FormData, fields: ReadonlyArray<keyof Omit<Section, 'id'>>): Partial<Section> {
  let changes: Partial<Section> = {}
  for (let field of fields) {
    let value = form.get(field)
    if (typeof value === 'string' && value.trim()) changes[field] = value.trim()
  }
  return changes
}

/** The changes whose value differs from the row's, so a save leaves the fields it didn't change alone. */
function changedFields(row: Section, changes: Partial<Omit<Section, 'id'>>): Partial<Omit<Section, 'id'>> {
  return Object.fromEntries(
    Object.entries(changes).filter(([field, value]) => row[field as keyof Omit<Section, 'id'>] !== value),
  )
}

function draftKey(id: number, field: 'target' | 'limit') {
  return `${id}:${field}`
}

export function moveRow(rows: readonly Section[], id: number, to: number): Section[] {
  let from = rows.findIndex((row) => row.id === id)
  let target = rows.findIndex((row) => row.id === to)
  if (from < 0 || target < 0 || from === target) return [...rows]
  let next = rows.filter((row) => row.id !== id)
  next.splice(target, 0, rows[from]!)
  return next
}

const styles = {
  tabs: css({ gap: space(6), width: '100%' }),
  // It wraps when larger text leaves no room, so the page never scrolls sideways.
  bar: css({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space(2),
    paddingInline: space(4),
    [large]: { paddingInline: space(6) },
  }),
  hidden: css(visuallyHidden),
  viewSelect: css({ width: 'fit-content', [wideMain]: { display: 'none' } }),
  viewTabs: css({
    display: 'none',
    [wideMain]: { display: 'inline-flex' },
  }),
  count: css({
    minWidth: space(5),
    height: space(5),
    paddingInline: space(1),
    borderRadius: '9999px',
    backgroundColor: 'color-mix(in oklab, var(--muted-foreground) 30%, transparent)',
  }),
  actions: css({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: space(2),
    marginInlineStart: 'auto',
  }),
  // The button keeps its name below 64rem, where only its icon shows.
  addText: css({ [belowLarge]: visuallyHidden }),
  largeOnly: css({ [belowLarge]: { display: 'none' } }),
  smallOnly: css({ [large]: { display: 'none' } }),
  panel: css({
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: space(4),
    paddingInline: space(4),
    [large]: { paddingInline: space(6) },
  }),
  // The table's frame, as shadcn's: rounded, with a border, and clipping its rows.
  frame: css({
    overflow: 'hidden',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    '@media (forced-colors: active)': { borderColor: 'CanvasText' },
  }),
  caption: css(visuallyHidden),
  // The header row stays on top in the muted color, and the handle column is as narrow as its handle.
  head: css({ position: 'sticky', top: 0, zIndex: 10, backgroundColor: 'var(--muted)' }),
  body: css({
    '& > tr > :first-child': { width: space(8) },
    // A row the pointer drags, and the rows that make room for it.
    '& > tr': { position: 'relative', zIndex: 0 },
    '& > tr[data-dragging]': { zIndex: 10, opacity: 0.8 },
    '& > tr[data-shifting]:not([data-dragging])': transition('translate'),
  }),
  center: css({ display: 'flex', alignItems: 'center', justifyContent: 'center' }),
  end: css({ textAlign: 'end' }),
  empty: css({ height: space(24), textAlign: 'center' }),
  footer: css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInline: space(4) }),
  summary: css({
    display: 'none',
    flex: '1 1 auto',
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    [large]: { display: 'flex' },
  }),
  // The page buttons wrap below the page's number when large text leaves them no room.
  pager: css({
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: space(8),
    rowGap: space(2),
    width: '100%',
    [large]: { width: 'fit-content' },
  }),
  pageSize: css({ display: 'none', alignItems: 'center', gap: space(2), [large]: { display: 'flex' } }),
  pageSizeLabel: css({ fontSize: 'var(--text-sm)', fontWeight: 500 }),
  pageSizeSelect: css({ width: space(20) }),
  pageText: css({
    display: 'flex',
    width: 'fit-content',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    fontWeight: 500,
    whiteSpace: 'nowrap',
  }),
  pageButtons: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    marginInlineStart: 'auto',
    [large]: { marginInlineStart: 0 },
  }),
  pageButton: css({ width: space(8), height: space(8), '& > svg': mirrorInRtl }),
  edgeButton: css({ display: 'none', [large]: { display: 'flex' } }),
  placeholder: css({
    flex: '1 1 auto',
    aspectRatio: '16 / 9',
    width: '100%',
    border: '1px dashed var(--border)',
    borderRadius: 'var(--radius-lg)',
    '@media (forced-colors: active)': { borderColor: 'CanvasText' },
  }),
  handle: css({
    width: space(7),
    height: space(7),
    color: 'var(--muted-foreground)',
    touchAction: 'none',
    cursor: 'grab',
    '&:hover': { backgroundColor: 'transparent' },
    '&[aria-pressed="true"]': { color: 'var(--foreground)', backgroundColor: 'var(--muted)' },
    '& svg': { width: '0.75rem', height: '0.75rem' },
  }),
  badge: css({ paddingInline: space(1.5), color: 'var(--muted-foreground)' }),
  type: css({ width: space(32) }),
  done: css({ '& svg': { color: 'light-dark(oklch(0.723 0.219 149.579), oklch(0.792 0.209 151.711))' } }),
  number: css({
    width: space(16),
    height: space(8),
    minHeight: space(8),
    marginInlineStart: 'auto',
    textAlign: 'end',
    borderColor: 'transparent',
    backgroundColor: 'transparent',
    boxShadow: 'none',
    '&:hover': { backgroundColor: 'color-mix(in oklab, var(--input) 30%, transparent)' },
    '&:focus-visible': { borderColor: 'var(--ring)', backgroundColor: 'var(--background)' },
  }),
  reviewer: css({ width: space(38) }),
  menuButton: css({ display: 'flex', width: space(8), height: space(8), color: 'var(--muted-foreground)' }),
  menu: css({ width: '8rem' }),
  columnsMenu: css({ width: '14rem' }),
}

/** Says what an app would save: the block keeps its edits on the page and sends nothing. */
function announceSave(header: string) {
  toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
    loading: `Saving ${header}`,
    success: 'Done',
    error: 'Error',
  })
}

type PagerButton = 'first' | 'previous' | 'next' | 'last'

interface Drag {
  id: number
  row: HTMLTableRowElement
  pointer: number
  startY: number
  /** The rows' middles when the drag started, the dragged one's included, in the page's order. */
  middles: number[]
  height: number
  from: number
  to: number
  moved: boolean
}

/** The document's sections in tabs: the outline as a table whose rows you select, reorder and edit, and the other views. */
export function DataTable(handle: Handle<{ data: Section[] }>) {
  let rows = [...handle.props.data]
  // The page, the rows per page, the selection and the hidden columns, as the Data Table recipe keeps them.
  let state: DataTableState = { ...defaultDataTableState }
  // The controls start once the script runs, as the recipe's do.
  let running = false
  let view = 'outline'
  let root: HTMLElement | undefined
  let announcement = ''
  // The row the keyboard picked up, and the order to go back to on Escape.
  let lifted: { id: number; order: Section[] } | null = null
  let drag: Drag | null = null
  // While a row moves, its handle loses focus for a moment: that's no drop.
  let moving = false

  // The text typed into a table field and not saved yet, by row and field, apart from the saved rows,
  // so paging recreates a field with its draft and never saves it.
  let drafts = new Map<string, string>()

  // Both editors save here, so an edit stays through paging and shows when its drawer opens again.
  // A saved number shows in its table field at once, also after a user typed there or the drawer saved it,
  // since a re-render changes only an input's default value. A field the save didn't touch keeps what's typed.
  function save(id: number, changes: Partial<Omit<Section, 'id'>>, submitted?: 'target' | 'limit') {
    rows = updateRow(rows, id, changes)
    let row = rows.find((entry) => entry.id === id)
    for (let field of ['target', 'limit'] as const) {
      if (!(field in changes || field === submitted)) continue
      drafts.delete(draftKey(id, field))
      let input = document.getElementById(`${handle.id}-${id}-${field}`)
      if (row && input instanceof HTMLInputElement) input.value = row[field]
    }
    void handle.update()
    announceSave(headerOf(id))
  }

  // The rows that start without a reviewer keep their select once one is picked, so focus stays on it.
  handle.queueTask(() => {
    running = true
    void handle.update()
  })

  function model() {
    return dataTableModel(rows, columns, state, { getRowId: (row) => String(row.id) })
  }

  // Keeps the page inside the pages there are, and every checkbox on what's selected, since the browser flips a box first.
  async function change(next: DataTableState) {
    let current = dataTableModel(rows, columns, next, { getRowId: (row) => String(row.id) })
    state = { ...next, page: current.page, selected: current.selected }
    await handle.update()
    let chosen = new Set(state.selected)
    for (let box of root?.querySelectorAll<HTMLInputElement>('tr[data-row-id] input[data-select-row]') ?? []) {
      box.checked = chosen.has(box.closest('tr')!.getAttribute('data-row-id')!)
    }
    let page = root?.querySelector<HTMLInputElement>('input[data-select-page]')
    if (page) {
      let selection = model().pageSelection
      page.checked = selection === 'all'
      page.indeterminate = selection === 'some'
    }
  }

  let assignable = new Set(handle.props.data.filter((row) => row.reviewer === unassigned).map((row) => row.id))

  function headerOf(id: number) {
    return rows.find((row) => row.id === id)?.header ?? ''
  }

  function pageRows() {
    return [...(root?.querySelectorAll<HTMLTableRowElement>('tbody tr[data-row-id]') ?? [])]
  }

  function placeOf(id: number) {
    let page = pageRows()
    let index = page.findIndex((row) => row.getAttribute('data-row-id') === String(id))
    return { index: index + 1, count: page.length }
  }

  async function say(text: string) {
    // The same text twice in a row is said again.
    announcement = announcement === text ? `${text} ` : text
    await handle.update()
  }

  function handleOf(id: number) {
    return root?.querySelector<HTMLButtonElement>(`tbody tr[data-row-id="${id}"] [data-drag-handle]`)
  }

  async function reorder(next: Section[], id: number) {
    let focused = handleOf(id) === document.activeElement
    rows = next
    moving = true
    try {
      await handle.update()
      // Moving a row moves its element, which drops focus: give it back to the handle.
      if (focused) handleOf(id)?.focus()
    } finally {
      moving = false
    }
  }

  async function pickUp(id: number) {
    lifted = { id, order: rows }
    let { index, count } = placeOf(id)
    await say(
      `Picked up ${headerOf(id)}. It is in row ${index} of ${count}. Move it with the arrow keys, then press Space to drop it, or Escape to cancel.`,
    )
  }

  async function drop(id: number) {
    lifted = null
    let { index, count } = placeOf(id)
    await say(`Dropped ${headerOf(id)} in row ${index} of ${count}.`)
  }

  async function cancel(id: number) {
    let order = lifted?.order ?? rows
    lifted = null
    await reorder(order, id)
    let { index, count } = placeOf(id)
    await say(`Moving ${headerOf(id)} was cancelled. It is back in row ${index} of ${count}.`)
  }

  async function step(id: number, by: -1 | 1) {
    let page = pageRows()
    let index = page.findIndex((row) => row.getAttribute('data-row-id') === String(id))
    let neighbor = page[index + by]?.getAttribute('data-row-id')
    if (!neighbor) {
      await say(`${headerOf(id)} is already in the ${by < 0 ? 'first' : 'last'} row of this page.`)
      return
    }
    await reorder(moveRow(rows, id, Number(neighbor)), id)
    let place = placeOf(id)
    await say(`${headerOf(id)} moved to row ${place.index} of ${place.count}.`)
  }

  function onHandleKey(event: KeyboardEvent, id: number) {
    let picked = lifted?.id === id
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      void (picked ? drop(id) : pickUp(id))
    } else if (picked && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault()
      void step(id, event.key === 'ArrowUp' ? -1 : 1)
    } else if (picked && event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      void cancel(id)
    }
  }

  // Moves the other rows out of the dragged row's way, as they'll sit once it drops.
  function shift(current: Drag) {
    for (let [index, row] of pageRows().entries()) {
      if (row === current.row) continue
      let offset =
        current.to > current.from && index > current.from && index <= current.to
          ? -current.height
          : current.to < current.from && index >= current.to && index < current.from
            ? current.height
            : 0
      row.setAttribute('data-shifting', '')
      row.style.translate = offset ? `0 ${offset}px` : ''
    }
  }

  function clearDrag() {
    for (let row of pageRows()) {
      row.removeAttribute('data-dragging')
      row.removeAttribute('data-shifting')
      row.style.translate = ''
    }
    drag = null
  }

  function onPointerDown(event: PointerEvent, id: number) {
    if (event.button !== 0 || lifted) return
    let button = event.currentTarget as HTMLElement
    let row = button.closest('tr')
    if (!row) return
    let page = pageRows()
    let rects = page.map((element) => element.getBoundingClientRect())
    let from = page.indexOf(row)
    button.setPointerCapture(event.pointerId)
    drag = {
      id,
      row,
      pointer: event.pointerId,
      startY: event.clientY,
      middles: rects.map((rect) => rect.top + rect.height / 2),
      height: rects[from]!.height,
      from,
      to: from,
      moved: false,
    }
  }

  function onPointerMove(event: PointerEvent) {
    let current = drag
    if (!current || event.pointerId !== current.pointer) return
    let first = current.middles[0]! - current.middles[current.from]!
    let last = current.middles[current.middles.length - 1]! - current.middles[current.from]!
    let dy = Math.min(Math.max(event.clientY - current.startY, first), last)
    if (!current.moved && Math.abs(dy) < 4) return
    current.moved = true
    current.row.setAttribute('data-dragging', '')
    current.row.style.translate = `0 ${dy}px`
    let middle = current.middles[current.from]! + dy
    // Dragged down, a row passes another once its middle reaches the other's, so the last slot is reachable too.
    let to = current.middles.filter(
      (value, index) => index !== current.from && (dy > 0 ? value <= middle : value < middle),
    ).length
    if (to !== current.to) {
      current.to = to
      shift(current)
    }
  }

  async function onPointerUp(event: PointerEvent) {
    let current = drag
    if (!current || event.pointerId !== current.pointer) return
    let page = pageRows()
    let target = page[current.to]?.getAttribute('data-row-id')
    clearDrag()
    if (!current.moved || current.to === current.from || !target) return
    await reorder(moveRow(rows, current.id, Number(target)), current.id)
    let place = placeOf(current.id)
    await say(`Dropped ${headerOf(current.id)} in row ${place.index} of ${place.count}.`)
  }

  function numberCell(field: 'target' | 'limit', heading: string): DataTableColumn<Section> {
    return {
      id: field,
      header: heading,
      value: (row) => row[field],
      sortable: false,
      align: 'end',
      cell: (row) => (
        <form
          mix={on('submit', (event) => {
            event.preventDefault()
            save(row.id, readChanges(new FormData(event.currentTarget), [field]), field)
          })}
        >
          <label for={`${handle.id}-${row.id}-${field}`} mix={[label(), styles.hidden]}>
            {heading} of {row.header}
          </label>
          <input
            id={`${handle.id}-${row.id}-${field}`}
            name={field}
            inputMode="numeric"
            defaultValue={drafts.get(draftKey(row.id, field)) ?? row[field]}
            disabled={!running}
            mix={[
              input(),
              styles.number,
              on('input', (event) => {
                drafts.set(draftKey(row.id, field), event.currentTarget.value)
              }),
            ]}
          />
        </form>
      ),
    }
  }

  let columns: Array<DataTableColumn<Section>> = [
    {
      id: 'drag',
      header: 'Reorder',
      headerHidden: true,
      sortable: false,
      hideable: false,
      cell: (row) => (
        <button
          data-drag-handle=""
          aria-label={`Reorder ${row.header}`}
          aria-describedby={`${handle.id}-reorder-help`}
          aria-pressed={lifted?.id === row.id ? 'true' : 'false'}
          disabled={!running}
          mix={[
            button({ variant: 'ghost', size: 'icon' }),
            styles.handle,
            on('keydown', (event) => onHandleKey(event, row.id)),
            on('blur', () => {
              if (lifted?.id === row.id && !moving) void drop(row.id)
            }),
            on('pointerdown', (event) => onPointerDown(event, row.id)),
            on('pointermove', (event) => onPointerMove(event)),
            on('pointerup', (event) => void onPointerUp(event)),
            on('pointercancel', () => clearDrag()),
            on('lostpointercapture', () => clearDrag()),
          ]}
        >
          <GripVerticalIcon />
        </button>
      ),
    },
    {
      id: 'header',
      header: 'Header',
      value: (row) => row.header,
      sortable: false,
      hideable: false,
      rowHeader: true,
      cell: (row) => <TableCellViewer item={row} onSave={save} />,
    },
    {
      id: 'type',
      header: 'Section Type',
      value: (row) => row.type,
      sortable: false,
      cell: (row) => (
        <div mix={styles.type}>
          <span mix={[badge({ variant: 'outline' }), styles.badge]}>{row.type}</span>
        </div>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      value: (row) => row.status,
      sortable: false,
      cell: (row) => (
        <span mix={[badge({ variant: 'outline' }), styles.badge, row.status === 'Done' ? styles.done : undefined]}>
          {row.status === 'Done' ? <CircleCheckFilledIcon /> : <LoaderIcon />}
          {row.status}
        </span>
      ),
    },
    numberCell('target', 'Target'),
    numberCell('limit', 'Limit'),
    {
      id: 'reviewer',
      header: 'Reviewer',
      value: (row) => row.reviewer,
      sortable: false,
      cell: (row) =>
        !assignable.has(row.id) ? (
          row.reviewer
        ) : (
          <>
            <label for={`${handle.id}-${row.id}-reviewer`} mix={[label(), styles.hidden]}>
              Reviewer of {row.header}
            </label>
            <select.Context
              items={reviewers.map((name) => ({ value: name, label: name }))}
              value={row.reviewer === unassigned ? null : row.reviewer}
            >
              <button
                id={`${handle.id}-${row.id}-reviewer`}
                mix={[
                  select.trigger({ size: 'sm' }),
                  styles.reviewer,
                  onSelectChange(({ value }) => {
                    if (value !== null && value !== row.reviewer) save(row.id, { reviewer: value })
                  }),
                ]}
              >
                <span mix={select.value({ placeholder: unassigned })} />
              </button>
              <select.Portal>
                <div mix={select.content({ align: 'end' })}>
                  <div mix={select.scrollButton({ direction: 'up' })} />
                  <div mix={select.group()}>
                    {reviewers.map((name) => (
                      <div key={name} mix={select.item({ value: name })}>
                        {name}
                      </div>
                    ))}
                  </div>
                  <div mix={select.scrollButton({ direction: 'down' })} />
                </div>
              </select.Portal>
              <select mix={select.hiddenInput()}>
                <select.Options />
              </select>
            </select.Context>
          </>
        ),
    },
    {
      id: 'actions',
      header: 'Actions',
      headerHidden: true,
      sortable: false,
      hideable: false,
      cell: (row) => (
        <menu.Context>
          <button
            disabled={!running}
            mix={[button({ variant: 'ghost', size: 'icon' }), styles.menuButton, menu.trigger()]}
          >
            <DotsVerticalIcon />
            <span mix={styles.hidden}>Open menu for {row.header}</span>
          </button>
          <div aria-label={row.header} mix={[menu.content({ align: 'end' }), styles.menu]}>
            <button mix={menu.item()}>Edit</button>
            <button mix={menu.item()}>Make a copy</button>
            <button mix={menu.item()}>Favorite</button>
            <hr mix={menu.separator()} />
            <button mix={menu.item({ variant: 'destructive' })}>Delete</button>
          </div>
        </menu.Context>
      ),
    },
  ]

  return () => {
    let current = model()
    let hidden = new Set(state.hiddenColumns)
    let pageIds = current.rows.map((row) => row.id)
    let captionId = `${handle.id}-caption`
    let pageSizeId = `${handle.id}-page-size`
    let canPrevious = current.page > 0
    let canNext = current.page < current.pageCount - 1
    // A pager button turned off at the first or last page drops focus, so it moves to the one that leads back.
    let goTo = async (page: number, pressed: PagerButton) => {
      await change({ ...state, page })
      let button = root?.querySelector<HTMLButtonElement>(`[data-page-button="${pressed}"]`)
      if (!button?.disabled || (document.activeElement !== button && document.activeElement !== document.body)) return
      let back = pressed === 'first' || pressed === 'previous' ? 'next' : 'previous'
      root?.querySelector<HTMLButtonElement>(`[data-page-button="${back}"]:not(:disabled)`)?.focus()
    }

    return (
      <tabs.Context value={view}>
        <div
          mix={[
            tabs.root(),
            styles.tabs,
            ref((element) => (root = element as HTMLElement)),
            onTabsChange((event) => {
              if (event.value === null) return
              view = event.value
              void handle.update()
            }),
          ]}
        >
          <div mix={styles.bar}>
            <label for={`${handle.id}-view`} mix={[label(), styles.hidden]}>
              View
            </label>
            <select.Context value={view} items={viewLabels}>
              <button
                id={`${handle.id}-view`}
                mix={[
                  select.trigger({ size: 'sm' }),
                  styles.viewSelect,
                  onSelectChange(({ value }) => {
                    if (value === null) return
                    view = value
                    void handle.update()
                  }),
                ]}
              >
                <span mix={select.value()} />
              </button>
              <select.Portal>
                <div mix={select.content()}>
                  <div mix={select.scrollButton({ direction: 'up' })} />
                  <div mix={select.group()}>
                    {views.map((entry) => (
                      <div key={entry.value} mix={select.item({ value: entry.value })}>
                        {entry.label}
                      </div>
                    ))}
                  </div>
                  <div mix={select.scrollButton({ direction: 'down' })} />
                </div>
              </select.Portal>
              <select mix={select.hiddenInput()}>
                <select.Options />
              </select>
            </select.Context>
            <div mix={[tabs.list(), styles.viewTabs]}>
              {views.map((entry) => (
                <button key={entry.value} mix={tabs.tab({ value: entry.value })}>
                  {entry.label}
                  {entry.count ? (
                    <span mix={[badge({ variant: 'secondary' }), styles.count]}>{entry.count}</span>
                  ) : null}
                </button>
              ))}
            </div>
            <div mix={styles.actions}>
              <menu.Context>
                <button disabled={!running} mix={[button({ variant: 'outline', size: 'sm' }), menu.trigger()]}>
                  <LayoutColumnsIcon data-icon="inline-start" />
                  <span mix={styles.largeOnly}>Customize Columns</span>
                  <span mix={styles.smallOnly}>Columns</span>
                  <ChevronDownIcon data-icon="inline-end" />
                </button>
                <div aria-label="Columns" mix={[menu.content({ align: 'end' }), styles.columnsMenu]}>
                  {columns
                    .filter((column) => column.hideable !== false)
                    .map((column) => (
                      <button
                        key={column.id}
                        data-column={column.id}
                        mix={[
                          menu.checkboxItem({ checked: !hidden.has(column.id) }),
                          onMenuCheckedChange((event) => {
                            void change(withDataTableColumnVisible(state, column.id, event.checked))
                          }),
                        ]}
                      >
                        {menuLabel(column.id)}
                      </button>
                    ))}
                </div>
              </menu.Context>
              <button mix={button({ variant: 'outline', size: 'sm' })}>
                <PlusIcon data-icon="inline-start" />
                <span mix={styles.addText}>Add Section</span>
              </button>
            </div>
          </div>
          <div mix={[tabs.panel({ value: 'outline' }), styles.panel]}>
            <p id={`${handle.id}-reorder-help`} mix={styles.hidden}>
              Press Space to pick the row up, the arrow keys to move it, Space to drop it, or Escape to put it back.
            </p>
            <p role="status" mix={styles.hidden}>
              {announcement}
            </p>
            <div data-slot="data-table" data-running={running ? '' : undefined} mix={styles.frame}>
              <div role="region" aria-labelledby={captionId} tabIndex={0} mix={table.container()}>
                <table mix={table()}>
                  <caption id={captionId} mix={[table.caption(), styles.caption]}>
                    Document sections
                  </caption>
                  <thead mix={[table.header(), styles.head]}>
                    <tr mix={table.row()}>
                      {current.columns.flatMap((column) => [
                        <th
                          key={column.id}
                          scope="col"
                          data-column={column.id}
                          mix={[table.head(), column.align === 'end' ? styles.end : undefined]}
                        >
                          {column.headerHidden ? <span mix={styles.hidden}>{column.header}</span> : column.header}
                        </th>,
                        ...(column.id === 'drag'
                          ? [
                              <th key="select" scope="col" mix={table.head()}>
                                <div mix={styles.center}>
                                  <input
                                    type="checkbox"
                                    data-select-page=""
                                    aria-label="Select all rows on this page"
                                    checked={current.pageSelection === 'all'}
                                    disabled={!running || pageIds.length === 0}
                                    mix={[
                                      checkbox({ indeterminate: current.pageSelection === 'some' }),
                                      on('change', (event) => {
                                        let ids = model().rows.map((row) => row.id)
                                        void change(withDataTablePageSelected(state, ids, event.currentTarget.checked))
                                      }),
                                    ]}
                                  />
                                </div>
                              </th>,
                            ]
                          : []),
                      ])}
                    </tr>
                  </thead>
                  <tbody mix={[table.body(), styles.body]}>
                    {current.rows.length === 0 ? (
                      <tr mix={table.row()}>
                        <td colSpan={current.columns.length + 1} mix={[table.cell(), styles.empty]}>
                          No results.
                        </td>
                      </tr>
                    ) : (
                      current.rows.map(({ id, row, selected }) => (
                        <tr key={id} data-row-id={id} data-state={selected ? 'selected' : undefined} mix={table.row()}>
                          {current.columns.flatMap((column) => {
                            let content = column.cell
                              ? column.cell(row, { id, selected, ready: running })
                              : String(column.value?.(row) ?? '')
                            let align = column.align === 'end' ? styles.end : undefined
                            let cell = column.rowHeader ? (
                              <th key={column.id} scope="row" mix={[table.head(), align]}>
                                {content}
                              </th>
                            ) : (
                              <td key={column.id} mix={[table.cell(), align]}>
                                {content}
                              </td>
                            )
                            if (column.id !== 'drag') return [cell]
                            return [
                              cell,
                              <td key="select" mix={table.cell()}>
                                <div mix={styles.center}>
                                  <input
                                    type="checkbox"
                                    data-select-row=""
                                    aria-label={`Select ${row.header}`}
                                    checked={selected}
                                    disabled={!running}
                                    mix={[
                                      checkbox(),
                                      on('change', (event) => {
                                        void change(withDataTableRowSelected(state, id, event.currentTarget.checked))
                                      }),
                                    ]}
                                  />
                                </div>
                              </td>,
                            ]
                          })}
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div data-slot="data-table-footer" mix={styles.footer}>
              <p data-slot="data-table-selection" role="status" mix={styles.summary}>
                {current.selectedMatching ?? current.selected.length} of {current.total} row(s) selected.
              </p>
              <div mix={styles.pager}>
                <div mix={styles.pageSize}>
                  <label for={pageSizeId} mix={[label(), styles.pageSizeLabel]}>
                    Rows per page
                  </label>
                  <select.Context
                    value={String(state.pageSize)}
                    items={Object.fromEntries(pageSizes.map((size) => [String(size), String(size)]))}
                  >
                    <button
                      id={pageSizeId}
                      disabled={!running}
                      mix={[
                        select.trigger({ size: 'sm' }),
                        styles.pageSizeSelect,
                        onSelectChange(({ value }) => {
                          if (value !== null) void change(withDataTablePageSize(state, Number(value)))
                        }),
                      ]}
                    >
                      <span mix={select.value()} />
                    </button>
                    <select.Portal>
                      <div mix={select.content({ side: 'top' })}>
                        <div mix={select.scrollButton({ direction: 'up' })} />
                        <div mix={select.group()}>
                          {pageSizes.map((size) => (
                            <div key={size} mix={select.item({ value: String(size) })}>
                              {size}
                            </div>
                          ))}
                        </div>
                        <div mix={select.scrollButton({ direction: 'down' })} />
                      </div>
                    </select.Portal>
                    <select mix={select.hiddenInput()}>
                      <select.Options />
                    </select>
                  </select.Context>
                </div>
                <p data-slot="data-table-page" role="status" mix={styles.pageText}>
                  Page {current.page + 1} of {current.pageCount}
                </p>
                <div mix={styles.pageButtons}>
                  <button
                    data-page-button="first"
                    disabled={!running || !canPrevious}
                    mix={[
                      button({ variant: 'outline', size: 'icon' }),
                      styles.pageButton,
                      styles.edgeButton,
                      on('click', () => void goTo(0, 'first')),
                    ]}
                  >
                    <span mix={styles.hidden}>Go to first page</span>
                    <ChevronsLeftIcon />
                  </button>
                  <button
                    data-page-button="previous"
                    disabled={!running || !canPrevious}
                    mix={[
                      button({ variant: 'outline', size: 'icon' }),
                      styles.pageButton,
                      on('click', () => void goTo(current.page - 1, 'previous')),
                    ]}
                  >
                    <span mix={styles.hidden}>Go to previous page</span>
                    <ChevronLeftIcon />
                  </button>
                  <button
                    data-page-button="next"
                    disabled={!running || !canNext}
                    mix={[
                      button({ variant: 'outline', size: 'icon' }),
                      styles.pageButton,
                      on('click', () => void goTo(current.page + 1, 'next')),
                    ]}
                  >
                    <span mix={styles.hidden}>Go to next page</span>
                    <ChevronRightIcon />
                  </button>
                  <button
                    data-page-button="last"
                    disabled={!running || !canNext}
                    mix={[
                      button({ variant: 'outline', size: 'icon' }),
                      styles.pageButton,
                      styles.edgeButton,
                      on('click', () => void goTo(current.pageCount - 1, 'last')),
                    ]}
                  >
                    <span mix={styles.hidden}>Go to last page</span>
                    <ChevronsRightIcon />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {views.slice(1).map((entry) => (
            <div key={entry.value} mix={[tabs.panel({ value: entry.value }), styles.panel]}>
              <div mix={styles.placeholder} />
            </div>
          ))}
        </div>
      </tabs.Context>
    )
  }
}

// Sample data: the section's visitors in each month.
const months = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
]

const monthsConfig = {
  month: { label: 'Month' },
  desktop: { label: 'Desktop', color: 'var(--primary)' },
  mobile: { label: 'Mobile', color: 'var(--primary)' },
} satisfies ChartConfig

const statuses = ['Done', 'In Process', 'Not Started']

const viewerStyles = {
  trigger: css({
    width: 'fit-content',
    paddingInline: 0,
    color: 'var(--foreground)',
    textAlign: 'start',
  }),
  // The drawer sits in its row header's cell, so it sets the text the cell would pass on.
  popup: css({ whiteSpace: 'normal', textAlign: 'start', fontWeight: 'normal' }),
  header: css({ gap: space(1) }),
  // The body scrolls, so the footer's buttons stay in view, and keeps a gap above them.
  body: css({
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 auto',
    minHeight: 0,
    overflowY: 'auto',
    gap: space(4),
    paddingInline: space(4),
    paddingBlockEnd: space(4),
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
  }),
  chart: css({ aspectRatio: '16 / 9', width: '100%' }),
  trend: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    margin: 0,
    fontWeight: 500,
    lineHeight: 1,
    '& svg': { flexShrink: 0, width: '1rem', height: '1rem' },
  }),
  note: css({ margin: 0, color: 'var(--muted-foreground)' }),
  summary: css({ display: 'grid', gap: space(2) }),
  form: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  field: css({ display: 'flex', flexDirection: 'column', gap: space(3), minWidth: 0 }),
  pair: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(4) }),
  full: css({ width: '100%' }),
}

/** A section's title, which opens a drawer with its visitors and a form to edit it. */
function TableCellViewer(
  handle: Handle<{ item: Section; onSave: (id: number, changes: Partial<Omit<Section, 'id'>>) => void }>,
) {
  let mobile = false
  // The drawer's body renders while it's open, so ten closed drawers draw no charts.
  let shown = false

  handle.queueTask(() => {
    mobile = watchMobile((next) => {
      mobile = next
      void handle.update()
    }, handle.signal)
    if (mobile) void handle.update()
  })

  return () => {
    let { item, onSave } = handle.props
    let id = (name: string) => `${handle.id}-${name}`
    let types = [...new Set([item.type, 'Narrative', 'Technical content', 'Planning', 'Research', 'Legal'])]
    let people = item.reviewer === unassigned ? reviewers : [...new Set([item.reviewer, ...reviewers])]

    return (
      <drawer.Context>
        <button mix={[button({ variant: 'link' }), viewerStyles.trigger, drawer.trigger()]}>{item.header}</button>
        <dialog.Portal>
          <dialog
            mix={[
              drawer.content({ side: mobile ? 'bottom' : 'right' }),
              viewerStyles.popup,
              onDialogChange((event) => {
                if (event.target === event.currentTarget && event.open && !shown) {
                  shown = true
                  void handle.update()
                }
              }),
              onDialogChangeComplete((event) => {
                if (event.target === event.currentTarget && !event.open) {
                  shown = false
                  void handle.update()
                }
              }),
            ]}
          >
            <div mix={drawer.body()}>
              <div mix={[drawer.header(), viewerStyles.header]}>
                <h2 mix={drawer.title()}>{item.header}</h2>
                <p mix={drawer.description()}>Showing total visitors for the last 6 months</p>
              </div>
              {shown ? (
                <div mix={viewerStyles.body}>
                  {mobile ? null : (
                    <>
                      <chart.Context config={monthsConfig}>
                        <div mix={[chart.container(), viewerStyles.chart]}>
                          <AreaChart
                            data={months}
                            margin={{ left: 0, right: 10 }}
                            aria-label={`Visitors of ${item.header}`}
                          >
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} hide />
                            <div mix={chart.tooltip({ cursor: false })}>
                              <ChartTooltipContent indicator="dot" />
                            </div>
                            <Area dataKey="mobile" type="natural" fillOpacity={0.6} stackId="a" />
                            <Area dataKey="desktop" type="natural" fillOpacity={0.4} stackId="a" />
                          </AreaChart>
                        </div>
                      </chart.Context>
                      <div mix={separator()} />
                      <div mix={viewerStyles.summary}>
                        <p mix={viewerStyles.trend}>
                          Trending up by 5.2% this month <TrendingUpIcon />
                        </p>
                        <p mix={viewerStyles.note}>
                          Showing total visitors for the last 6 months. This is just some random text to test the
                          layout. It spans multiple lines and should wrap around.
                        </p>
                      </div>
                      <div mix={separator()} />
                    </>
                  )}
                  <form
                    id={id('form')}
                    mix={[
                      viewerStyles.form,
                      on('submit', (event) => {
                        event.preventDefault()
                        let fields = ['header', 'type', 'status', 'target', 'limit', 'reviewer'] as const
                        // Only what changed is saved, so a field's unsaved edit in the table stays as typed.
                        onSave(item.id, changedFields(item, readChanges(new FormData(event.currentTarget), fields)))
                      }),
                    ]}
                  >
                    <div mix={viewerStyles.field}>
                      <label for={id('header')} mix={label()}>
                        Header
                      </label>
                      <input id={id('header')} name="header" defaultValue={item.header} mix={input()} />
                    </div>
                    <div mix={viewerStyles.pair}>
                      <div mix={viewerStyles.field}>
                        <label for={id('type')} mix={label()}>
                          Type
                        </label>
                        <select.Context name="type" defaultValue={item.type}>
                          <button id={id('type')} mix={[select.trigger(), viewerStyles.full]}>
                            <span mix={select.value({ placeholder: 'Select a type' })} />
                          </button>
                          <select.Portal>
                            <div mix={select.content()}>
                              <div mix={select.scrollButton({ direction: 'up' })} />
                              <div mix={select.group()}>
                                {types.map((type) => (
                                  <div key={type} mix={select.item({ value: type })}>
                                    {type}
                                  </div>
                                ))}
                              </div>
                              <div mix={select.scrollButton({ direction: 'down' })} />
                            </div>
                          </select.Portal>
                          <select mix={select.hiddenInput()}>
                            <select.Options />
                          </select>
                        </select.Context>
                      </div>
                      <div mix={viewerStyles.field}>
                        <label for={id('status')} mix={label()}>
                          Status
                        </label>
                        <select.Context name="status" defaultValue={item.status}>
                          <button id={id('status')} mix={[select.trigger(), viewerStyles.full]}>
                            <span mix={select.value({ placeholder: 'Select a status' })} />
                          </button>
                          <select.Portal>
                            <div mix={select.content()}>
                              <div mix={select.scrollButton({ direction: 'up' })} />
                              <div mix={select.group()}>
                                {statuses.map((status) => (
                                  <div key={status} mix={select.item({ value: status })}>
                                    {status}
                                  </div>
                                ))}
                              </div>
                              <div mix={select.scrollButton({ direction: 'down' })} />
                            </div>
                          </select.Portal>
                          <select mix={select.hiddenInput()}>
                            <select.Options />
                          </select>
                        </select.Context>
                      </div>
                    </div>
                    <div mix={viewerStyles.pair}>
                      <div mix={viewerStyles.field}>
                        <label for={id('target')} mix={label()}>
                          Target
                        </label>
                        <input
                          id={id('target')}
                          name="target"
                          inputMode="numeric"
                          defaultValue={item.target}
                          mix={input()}
                        />
                      </div>
                      <div mix={viewerStyles.field}>
                        <label for={id('limit')} mix={label()}>
                          Limit
                        </label>
                        <input
                          id={id('limit')}
                          name="limit"
                          inputMode="numeric"
                          defaultValue={item.limit}
                          mix={input()}
                        />
                      </div>
                    </div>
                    <div mix={viewerStyles.field}>
                      <label for={id('reviewer')} mix={label()}>
                        Reviewer
                      </label>
                      <select.Context
                        name="reviewer"
                        defaultValue={item.reviewer === unassigned ? null : item.reviewer}
                      >
                        <button id={id('reviewer')} mix={[select.trigger(), viewerStyles.full]}>
                          <span mix={select.value({ placeholder: 'Select a reviewer' })} />
                        </button>
                        <select.Portal>
                          <div mix={select.content()}>
                            <div mix={select.scrollButton({ direction: 'up' })} />
                            <div mix={select.group()}>
                              {people.map((name) => (
                                <div key={name} mix={select.item({ value: name })}>
                                  {name}
                                </div>
                              ))}
                            </div>
                            <div mix={select.scrollButton({ direction: 'down' })} />
                          </div>
                        </select.Portal>
                        <select mix={select.hiddenInput()}>
                          <select.Options />
                        </select>
                      </select.Context>
                    </div>
                  </form>
                </div>
              ) : null}
              <div mix={drawer.footer()}>
                <button type="submit" form={id('form')} mix={button()}>
                  Submit
                </button>
                <button mix={[button({ variant: 'outline' }), drawer.close()]}>Done</button>
              </div>
            </div>
          </dialog>
        </dialog.Portal>
      </drawer.Context>
    )
  }
}
