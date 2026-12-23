// The site search: a command palette in the browser only, after shadcn/ui's
// command menu (MIT, Copyright (c) 2023 shadcn) and Base UI's docs search
// (MIT, Copyright (c) 2019 Material-UI SAS). It finds the pages by the titles
// and keywords the build passes in, and the sections of the article index by
// their headings and text. The index is a static file it loads the first
// time it opens, without the search in its URL, so nothing typed leaves the
// page. Without the index, it still finds the pages. Without scripting, the
// button hides and the navigation lists every page.
import { css, navigate, on, prefetch, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon, Icon, SearchIcon } from '../../../../registry/lib/icons.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { command, onCommandSelect, onCommandValueChange } from '../../../../registry/ui/command.tsx'
import { dialog, onDialogChange, onDialogChangeComplete } from '../../../../registry/ui/dialog.tsx'
import { kbd } from '../../../../registry/ui/kbd.tsx'

import { canonicalDocumentUrl, isEligibleDocsHref } from './docs-nav.ts'
import {
  articleValue,
  closeMatch,
  findArticles,
  findPages,
  installFor,
  pageValue,
  prepareIndex,
} from './search-match.ts'
import { reveal } from './reveal.ts'
import type { Marked, PreparedIndex, SearchEntry, SearchIndex } from './search-match.ts'

export type { SearchEntry }

export interface DocsSearchProps {
  entries: SearchEntry[]
  /** The URL of the article index, which the search loads the first time it opens. */
  index: string
  /**
   * Runs as the search opens, before it takes focus, such as to close a modal
   * Menu that keeps it inert. It may return where focus goes back when the
   * search closes, such as the Menu's button, since the element focused
   * before may be gone by then.
   */
  onOpen?: () => HTMLElement | null | void
}

// The trigger takes the header's free room up to 16rem, and shrinks to 9rem
// before the header wraps. Below 48rem, docs.css hides it, as shadcn/ui's
// site does, and the shortcuts still open the search.
const triggerStyles = css({
  flex: '100 1 0%',
  justifyContent: 'flex-start',
  minWidth: '9rem',
  maxWidth: '16rem',
  '@media (scripting: none)': { display: 'none' },
})
const hiddenStyles = css(visuallyHidden)
const labelStyles = css({ flex: '1 1 auto', minWidth: 0, textAlign: 'start' })
const resultStyles = css({ flex: '1 1 auto', minWidth: 0, display: 'grid', gap: 'calc(var(--spacing) * 0.5)' })
const pathStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  columnGap: 'calc(var(--spacing) * 1)',
  fontWeight: 500,
  '& svg': { width: '0.75rem', height: '0.75rem', color: 'var(--muted-foreground)' },
})
const snippetStyles = css({
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
})
// The match reads in bold and underlined, not by color alone.
const markStyles = css({
  backgroundColor: 'transparent',
  color: 'var(--foreground)',
  fontWeight: 600,
  textDecorationLine: 'underline',
  textUnderlineOffset: '0.2em',
})

/** The groups whose pages document one component or pattern each. */
const componentGroups = new Set(['Components', 'AI Elements'])

/** The icon before a page's title, as in shadcn/ui's command menu: Lucide's dashed circle for a component, its arrow for any other page. */
function ResultIcon(handle: Handle<{ component: boolean }>) {
  return () => (
    <Icon>
      {handle.props.component ? (
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0M13.9 21.818a10 10 0 0 1-3.8 0M17.609 3.721a10 10 0 0 1 2.69 2.7M2.182 13.9a10 10 0 0 1 0-3.8M20.279 17.609a10 10 0 0 1-2.7 2.69M21.818 10.1a10 10 0 0 1 0 3.8M3.721 6.391a10 10 0 0 1 2.7-2.69M6.391 20.279a10 10 0 0 1-2.69-2.7" />
      ) : (
        <path d="M5 12h14m-7-7 7 7-7 7" />
      )}
    </Icon>
  )
}

/**
 * Whether a key press belongs to the page, not to a text field, a dialog
 * other than the docs Menu, or a component example.
 */
function belongsToPage(event: KeyboardEvent) {
  let target = event.target instanceof Element ? event.target : null
  if (target?.closest('[data-docs-preview]')) return false
  if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))) {
    return false
  }
  let dialog = target?.closest('dialog, [role="dialog"], [role="alertdialog"]')
  return !dialog || dialog.matches('[data-docs-menu]')
}

/**
 * Whether a key press is Ctrl+K or ⌘K, which opens and closes the search. A
 * character key alone, such as `/`, opens nothing, since speech input can
 * type it while someone reads (WCAG 2.1.4).
 */
export function isSearchShortcut(event: KeyboardEvent) {
  // keyCode 229 marks a key an input method composes, where Safari leaves isComposing false.
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey || event.shiftKey) {
    return false
  }
  return (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
}

/**
 * What a key typed outside the search field makes of the query: the query
 * with its character added, or its last character removed for Backspace.
 * Nothing for any other key, a shortcut or a key an input method composes.
 */
export function typedInto(search: string, event: KeyboardEvent): string | undefined {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return undefined
  // AltGr reads as Ctrl+Alt on Windows, and types characters.
  if (event.metaKey || (event.ctrlKey && !event.altKey)) return undefined
  if (event.key === 'Backspace') return [...search].slice(0, -1).join('')
  return [...event.key].length === 1 ? search + event.key : undefined
}

function isApple() {
  return /Mac|iPhone|iPad/.test(navigator.platform)
}

/** Text with its matched part marked. */
function MarkedText(handle: Handle<Marked>) {
  return () => {
    let { before, match, after } = handle.props
    return (
      <>
        {before}
        {match ? <mark mix={markStyles}>{match}</mark> : null}
        {after}
      </>
    )
  }
}

function highlightedHref(value: string): string | undefined {
  if (value.startsWith('page ')) return value.slice(5)
  if (value.startsWith('text ')) return value.slice(5)
  return undefined
}

type IndexState = 'idle' | 'loading' | 'ready' | 'failed'

/**
 * A button that opens the search, and Ctrl+K or ⌘K anywhere but in a text
 * field, a dialog or an example. It lists the pages whose title matches
 * by group, the best match first, then the sections whose heading or text
 * matches, each with its match marked. Choosing one closes the search and
 * opens it.
 */
export function DocsSearch(handle: Handle<DocsSearchProps>) {
  let open = false
  let returnTo: HTMLElement | null = null
  let running = false
  let apple = false
  let search = ''
  let highlighted = ''
  let indexState: IndexState = 'idle'
  let index: PreparedIndex | undefined
  let loadedIndexUrl: string | undefined
  let field: HTMLInputElement | null = null

  // Loads the index once per URL (stable in production; versioned on reload in dev HMR).
  // A failed load leaves the titles to search, and the next opening tries again.
  let loadIndex = () => {
    let targetIndex = handle.props.index
    if (loadedIndexUrl === targetIndex && (indexState === 'loading' || indexState === 'ready')) return
    loadedIndexUrl = targetIndex
    indexState = 'loading'
    fetch(targetIndex, { signal: handle.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`The search index answered ${response.status}`)
        let prepared = prepareIndex((await response.json()) as SearchIndex)
        if (loadedIndexUrl !== targetIndex) return
        index = prepared
        indexState = 'ready'
      })
      .catch(() => {
        if (loadedIndexUrl === targetIndex) indexState = 'failed'
      })
      .finally(() => {
        if (!handle.signal.aborted) void handle.update()
      })
  }

  let activePrefetch: { url: string; controller: AbortController } | undefined
  // Only trigger imperative prefetch after explicit selection intent (keyboard
  // navigation or real pointer movement in the results list), never while merely typing.
  let explicitIntent = false
  let lastPointer: { x: number; y: number } | undefined

  let cancelPrefetch = () => {
    activePrefetch?.controller.abort()
    activePrefetch = undefined
  }

  let syncPrefetch = (value: string) => {
    if (!open || typeof location === 'undefined') {
      cancelPrefetch()
      return
    }
    let rawHref = highlightedHref(value)
    if (!rawHref || !isEligibleDocsHref(rawHref, location.href)) {
      cancelPrefetch()
      return
    }
    let targetUrl = canonicalDocumentUrl(rawHref, location.href)
    let currentUrl = canonicalDocumentUrl(location.href, location.href)
    if (!targetUrl || targetUrl === currentUrl) {
      cancelPrefetch()
      return
    }
    if (activePrefetch?.url === targetUrl) return
    cancelPrefetch()
    let controller = new AbortController()
    activePrefetch = { url: targetUrl, controller }
    prefetch(targetUrl, { signal: controller.signal })
  }

  handle.signal.addEventListener('abort', cancelPrefetch, { once: true })

  let setOpen = (next: boolean) => {
    if (next && !open) {
      destination = undefined
      returnTo = handle.props.onOpen?.() ?? null
      search = ''
      highlighted = ''
      explicitIntent = false
      lastPointer = undefined
      cancelPrefetch()
      loadIndex()
    } else if (!next && open) {
      explicitIntent = false
      lastPointer = undefined
      let chosenUrl =
        destination && typeof location !== 'undefined' ? canonicalDocumentUrl(destination, location.href) : undefined
      if (!chosenUrl || activePrefetch?.url !== chosenUrl) cancelPrefetch()
    }
    open = next
    void handle.update()
  }

  // The URL a chosen result opens once the dialog has closed. Until then its
  // scroll lock holds the page, and releasing it scrolls back to where the
  // page was, which would undo the scroll to a heading on the same page.
  let destination: string | undefined

  let go = (url: string) => {
    destination = url
    setOpen(false)
  }

  let settled = async (isOpen: boolean) => {
    if (isOpen || destination === undefined) return
    let url = new URL(destination, location.href)
    destination = undefined
    try {
      if (url.pathname !== location.pathname || url.search !== location.search) {
        await navigate(url.href)
        return
      }
      // A section on this page: its fragment may be in the URL already, where
      // following it again scrolls nowhere, so the heading comes into view here.
      if (url.hash !== location.hash) await navigate(url.href)
      let id = decodeURIComponent(url.hash.slice(1))
      let target = id ? document.getElementById(id) : null
      if (target) reveal(target)
      else if (!id) window.scrollTo(0, 0)
    } finally {
      cancelPrefetch()
    }
  }

  // Moves focus into the field once it's on, with the caret after the query.
  let focusField = () => {
    if (!open || !field?.isConnected || field.disabled || field === document.activeElement) return
    field.focus()
    field.setSelectionRange(field.value.length, field.value.length)
  }

  // A reader may type as soon as the search opens, before the dialog moves
  // focus into the field on its first frame, which comes late on a busy
  // page. Those keys reach the button that opened it or the element the
  // browser focused as the dialog opened, such as the results list. They
  // go into the query instead, and the field takes focus once it's on.
  // Stopping them here keeps the dialog from reading them as the reader
  // moving focus, so it still focuses the field on that frame.
  let catchEarlyKey = (event: KeyboardEvent) => {
    if (!open || event.target === field) return
    let next = typedInto(search, event)
    if (next === undefined) return
    event.preventDefault()
    event.stopPropagation()
    search = next
    explicitIntent = false
    cancelPrefetch()
    void handle.update().then(focusField)
  }

  if (typeof document !== 'undefined') {
    document.addEventListener(
      'keydown',
      (event) => {
        if (!isSearchShortcut(event) || !belongsToPage(event)) return
        event.preventDefault()
        setOpen(!open)
      },
      { signal: handle.signal },
    )
    document.addEventListener('keydown', catchEarlyKey, { capture: true, signal: handle.signal })
  }

  return () => {
    if (!running) {
      handle.queueTask(() => {
        running = true
        apple = isApple()
        void handle.update()
      })
    } else if (open && loadedIndexUrl !== handle.props.index) {
      handle.queueTask(loadIndex)
    }

    let articles = index ? findArticles(index, search) : []
    // A title that only holds the search's letters in order shows while no section matches, such as for a typo.
    let pages = findPages(handle.props.entries, search, articles.length > 0 ? closeMatch : 0)
    let install = installFor(highlighted, handle.props.entries, pages, articles)
    let waiting = indexState === 'loading' && search.trim().length > 1

    return (
      <>
        <button
          disabled={!running}
          aria-haspopup="dialog"
          aria-expanded={open ? 'true' : 'false'}
          aria-keyshortcuts="Control+K Meta+K"
          data-docs-search-trigger=""
          mix={[button({ variant: 'outline' }), triggerStyles, on('click', () => setOpen(true))]}
        >
          <span mix={labelStyles}>Search the docs…</span>
          <kbd aria-hidden="true" mix={kbd.group()}>
            <kbd mix={kbd()}>{apple ? '⌘' : 'Ctrl'}</kbd>
            <kbd mix={kbd()}>K</kbd>
          </kbd>
        </button>
        <dialog.Context open={open}>
          <dialog
            data-docs-search=""
            mix={[
              command.dialog({ finalFocus: returnTo ?? undefined }),
              onDialogChange((event) => setOpen(event.open)),
              onDialogChangeComplete((event) => void settled(event.open)),
            ]}
          >
            <h2 mix={[dialog.title(), hiddenStyles]}>Search the docs</h2>
            <p mix={[dialog.description(), hiddenStyles]}>
              Find a page by its title, or a section by its heading or text.
            </p>
            <command.Context loop shouldFilter={false}>
              <div
                mix={[
                  command.root(),
                  on('keydown', (event) => {
                    if (
                      event.key === 'ArrowDown' ||
                      event.key === 'ArrowUp' ||
                      event.key === 'Home' ||
                      event.key === 'End' ||
                      (event.ctrlKey && ['n', 'p', 'j', 'k'].includes(event.key.toLowerCase()))
                    ) {
                      explicitIntent = true
                      if (highlighted) syncPrefetch(highlighted)
                    }
                  }),
                  onCommandValueChange((event) => {
                    highlighted = event.value
                    if (explicitIntent) syncPrefetch(highlighted)
                    else cancelPrefetch()
                    void handle.update()
                  }),
                ]}
              >
                <div mix={command.inputGroup()}>
                  <SearchIcon />
                  <input
                    placeholder="Search the docs…"
                    value={search}
                    mix={[
                      command.input(),
                      ref((node) => (field = node as HTMLInputElement)),
                      on('input', (event) => {
                        search = event.currentTarget.value
                        explicitIntent = false
                        cancelPrefetch()
                        void handle.update()
                      }),
                    ]}
                  />
                </div>
                <div
                  aria-label="Results"
                  mix={[
                    command.list(),
                    on('pointermove', (event) => {
                      let nextPointer = { x: event.clientX, y: event.clientY }
                      if (lastPointer && lastPointer.x === nextPointer.x && lastPointer.y === nextPointer.y) return
                      if (!lastPointer && event.movementX === 0 && event.movementY === 0) {
                        lastPointer = nextPointer
                        return
                      }
                      lastPointer = nextPointer
                      explicitIntent = true
                      if (highlighted) syncPrefetch(highlighted)
                    }),
                  ]}
                >
                  <p mix={command.empty()}>{waiting ? 'Searching the articles…' : 'No results found.'}</p>
                  {pages.map(({ group, entries }) => (
                    <div key={group} mix={command.group({ heading: group })}>
                      {entries.map((entry) => (
                        <div
                          key={entry.href}
                          mix={[command.item({ value: pageValue(entry.href) }), onCommandSelect(() => go(entry.href))]}
                        >
                          <ResultIcon component={componentGroups.has(group)} />
                          <span>{entry.title}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                  {articles.length > 0 ? (
                    <div key="articles" mix={command.group({ heading: 'In the articles' })}>
                      {articles.map((result) => (
                        <div
                          key={result.href}
                          data-docs-search-result=""
                          mix={[
                            command.item({ value: articleValue(result.href) }),
                            onCommandSelect(() => go(result.href)),
                          ]}
                        >
                          <span mix={resultStyles}>
                            <span mix={pathStyles}>
                              {result.page}
                              {result.heading ? (
                                <>
                                  <ChevronRightIcon />
                                  <span>
                                    <MarkedText {...result.heading} />
                                  </span>
                                </>
                              ) : null}
                            </span>
                            {result.snippet.before || result.snippet.match || result.snippet.after ? (
                              <span mix={snippetStyles} data-docs-search-snippet="">
                                <MarkedText {...result.snippet} />
                              </span>
                            ) : null}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </command.Context>
            <div data-docs-search-footer="">
              <span>
                <kbd aria-hidden="true" mix={kbd()}>
                  ↵
                </kbd>{' '}
                Go to page
              </span>
              {install ? (
                <span data-docs-search-install="">
                  Install with <code>{install}</code>
                </span>
              ) : null}
              <span aria-live="polite" data-docs-search-index={indexState}>
                {indexState === 'failed' ? 'Only titles: the article index didn’t load.' : ''}
              </span>
            </div>
          </dialog>
        </dialog.Context>
      </>
    )
  }
}
