// RemixCN Pagination examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle, Props } from 'remix/component'

import { EllipsisIcon } from '#remixcn/lib/icons.tsx'

import { button } from '#remixcn/ui/button.tsx'
import { label } from '#remixcn/ui/label.tsx'
import { pagination } from '#remixcn/ui/pagination.tsx'
import { select } from '#remixcn/ui/select.tsx'

// Pagination needs no client entry: its links work as plain HTML. Only the
// Select of With rows is one, RowsSelect. The examples link to ?page=N on the
// current URL. Your app builds its own URLs, and its routes decide what each
// page shows.

export interface PageProps {
  /** The current page, from 1. */
  page?: number
  /** The number of pages. */
  pages?: number
  /** Builds the URL of a page. */
  href?: (page: number) => string
}

const pageHref = (page: number) => `?page=${page}`

/**
 * A link's target, or, where there's no page to go to, such as Previous on
 * the first page, no href, so there's nothing to follow, and role="link" with
 * aria-disabled="true", so assistive technology still finds it.
 */
const target = (url: string, off: boolean): Props<'a'> =>
  off ? { role: 'link', 'aria-disabled': 'true' } : { href: url }

const pageWindow = (page: number, pages: number) => {
  let first = Math.max(1, Math.min(page - 1, pages - 2))
  return [first, first + 1, first + 2].filter((number) => number <= pages)
}

/** Previous, three pages around the current one, an ellipsis and Next. Previous and Next turn off at the ends. */
export function PaginationBasic(handle: Handle<PageProps>) {
  return () => {
    let { page = 2, pages = 10, href = pageHref } = handle.props
    let shown = pageWindow(page, pages)

    return (
      <nav aria-label="Pagination" mix={pagination()}>
        <ul mix={pagination.content()}>
          <li>
            <a aria-label="Go to previous page" {...target(href(page - 1), page <= 1)} mix={pagination.previous()}>
              Previous
            </a>
          </li>
          {shown.map((number) => (
            <li key={number}>
              <a href={href(number)} aria-current={number === page ? 'page' : undefined} mix={pagination.link()}>
                {number}
              </a>
            </li>
          ))}
          {shown.at(-1)! < pages ? (
            <li>
              <span mix={pagination.ellipsis()}>
                <EllipsisIcon />
                More pages
              </span>
            </li>
          ) : null}
          <li>
            <a aria-label="Go to next page" {...target(href(page + 1), page >= pages)} mix={pagination.next()}>
              Next
            </a>
          </li>
        </ul>
      </nav>
    )
  }
}

/** Page numbers only. */
export function PaginationSimple(handle: Handle<PageProps>) {
  return () => {
    let { page = 2, pages = 5, href = pageHref } = handle.props
    let numbers = Array.from({ length: pages }, (_, index) => index + 1)

    return (
      <nav aria-label="Report pages" mix={pagination()}>
        <ul mix={pagination.content()}>
          {numbers.map((number) => (
            <li key={number}>
              <a href={href(number)} aria-current={number === page ? 'page' : undefined} mix={pagination.link()}>
                {number}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    )
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const barStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(4),
})
const formStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })
const rowsWidth = css({ width: '5rem' })
const nativeRowsWidth = css({ flex: '0 0 5rem' })
const fitStyles = css({ width: 'auto', marginInline: 0 })

/** The label and Select of With rows, the only part that needs a script. */
export const RowsSelect = clientEntry(import.meta.url, function RowsSelect(handle: Handle<{ rows: number }>) {
  let rowsId = `${handle.id}-rows`

  return () => (
    <>
      <label for={rowsId} mix={label()}>
        Rows per page
      </label>
      <select.Context key={handle.props.rows} name="rows" defaultValue={String(handle.props.rows)}>
        <button id={rowsId} mix={[select.trigger(), rowsWidth]}>
          <span mix={select.value()} />
        </button>
        <select.Portal>
          <div mix={select.content({ align: 'start' })}>
            <div mix={select.group()}>
              {[10, 25, 50, 100].map((count) => (
                <div key={count} mix={select.item({ value: String(count) })}>
                  {count}
                </div>
              ))}
            </div>
          </div>
        </select.Portal>
        <select mix={[select.hiddenInput(), nativeRowsWidth]}>
          <select.Options />
        </select>
      </select.Context>
    </>
  )
})

/**
 * Rows per page beside Previous and Next. The Select sits in a GET form, so
 * Show sends the choice as ?rows=N. RowsSelect, in the same file, holds the
 * label and Select, so nothing else needs a script. Without JavaScript, the
 * Select's native select is the control.
 */
export function PaginationWithRows(handle: Handle<PageProps & { rows?: number }>) {
  return () => {
    let { page = 1, pages = 4, href = pageHref, rows = 25 } = handle.props

    return (
      <div mix={barStyles}>
        <form method="get" mix={formStyles}>
          <RowsSelect rows={rows} />
          <button type="submit" mix={button({ variant: 'outline' })}>
            Show
          </button>
        </form>
        <nav aria-label="Rows" mix={[pagination(), fitStyles]}>
          <ul mix={pagination.content()}>
            <li>
              <a aria-label="Go to previous page" {...target(href(page - 1), page <= 1)} mix={pagination.previous()}>
                Previous
              </a>
            </li>
            <li>
              <a aria-label="Go to next page" {...target(href(page + 1), page >= pages)} mix={pagination.next()}>
                Next
              </a>
            </li>
          </ul>
        </nav>
      </div>
    )
  }
}

const arabicDigits = (value: number) => String(value).replace(/\d/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]!)

/** Basic in Arabic, right to left: Previous sits on the right, and the arrows point the way the pages go. */
export function PaginationRtl(handle: Handle<PageProps & { language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: { label: 'الصفحات', previous: 'السابق', next: 'التالي', more: 'المزيد من الصفحات' },
    he: { label: 'דפים', previous: 'הקודם', next: 'הבא', more: 'דפים נוספים' },
    en: { label: 'Pages', previous: 'Previous', next: 'Next', more: 'More pages' },
  }

  return () => {
    let { page = 2, pages = 10, href = pageHref, language = 'ar' } = handle.props
    let text = translations[language]
    let shown = pageWindow(page, pages)

    return (
      <nav dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} aria-label={text.label} mix={pagination()}>
        <ul mix={pagination.content()}>
          <li>
            <a {...target(href(page - 1), page <= 1)} mix={pagination.previous()}>
              {text.previous}
            </a>
          </li>
          {shown.map((number) => (
            <li key={number}>
              <a href={href(number)} aria-current={number === page ? 'page' : undefined} mix={pagination.link()}>
                {language === 'ar' ? arabicDigits(number) : number}
              </a>
            </li>
          ))}
          {shown.at(-1)! < pages ? (
            <li>
              <span mix={pagination.ellipsis()}>
                <EllipsisIcon />
                {text.more}
              </span>
            </li>
          ) : null}
          <li>
            <a {...target(href(page + 1), page >= pages)} mix={pagination.next()}>
              {text.next}
            </a>
          </li>
        </ul>
      </nav>
    )
  }
}
