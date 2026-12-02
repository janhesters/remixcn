// The site search: a command palette in the browser only, after shadcn/ui's
// command menu (MIT, Copyright (c) 2023 shadcn) and Base UI's docs search
// (MIT, Copyright (c) 2019 Material-UI SAS). It finds the pages by the titles
// and keywords the build passes in, and the sections of the article index by
// their headings and text. The index is a static file it loads the first
// time it opens, without the search in its URL, so nothing typed leaves the
// page. Without the index, it still finds the pages. Without scripting, the
// button hides and the navigation lists every page.
import { css, navigate, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { ChevronRightIcon, SearchIcon } from '../../../../registry/lib/icons.tsx'
import { Button } from '../../../../registry/ui/button.tsx'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '../../../../registry/ui/command.tsx'
import { Kbd, KbdGroup } from '../../../../registry/ui/kbd.tsx'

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
  color: 'var(--muted-foreground)',
  fontWeight: 400,
  '@media (scripting: none)': { display: 'none' },
})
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
const footerStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 'calc(var(--spacing) * 2) calc(var(--spacing) * 4)',
  paddingInline: 'calc(var(--spacing) * 4)',
  paddingBlock: 'calc(var(--spacing) * 2)',
  borderBlockStart: '1px solid var(--border)',
  backgroundColor: 'var(--muted)',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  '& > span': { display: 'inline-flex', alignItems: 'center', gap: 'calc(var(--spacing) * 1.5)', minWidth: 0 },
  '& code': { fontFamily: 'var(--font-mono)', color: 'var(--foreground)', overflowWrap: 'anywhere' },
})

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

/** Ctrl+K or ⌘K, which opens and closes the search, or `/`, which opens it. */
export function shortcutOf(event: KeyboardEvent) {
  // keyCode 229 marks a key an input method composes, where Safari leaves isComposing false.
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || event.altKey) return undefined
  if (event.metaKey || event.ctrlKey) {
    return !event.shiftKey && event.key.toLowerCase() === 'k' ? 'toggle' : undefined
  }
  // Some keyboards type a slash with Shift.
  return event.key === '/' ? 'open' : undefined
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

type IndexState = 'idle' | 'loading' | 'ready' | 'failed'

/**
 * A button that opens the search, and Ctrl+K, ⌘K or `/` anywhere but in a
 * text field, a dialog or an example. It lists the pages whose title matches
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

  // Loads the index once. A failed load leaves the titles to search, and the next opening tries again.
  let loadIndex = () => {
    if (indexState === 'loading' || indexState === 'ready') return
    indexState = 'loading'
    fetch(handle.props.index, { signal: handle.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`The search index answered ${response.status}`)
        index = prepareIndex((await response.json()) as SearchIndex)
        indexState = 'ready'
      })
      .catch(() => {
        indexState = 'failed'
      })
      .finally(() => {
        if (!handle.signal.aborted) void handle.update()
      })
  }

  let setOpen = (next: boolean) => {
    if (next && !open) {
      destination = undefined
      returnTo = handle.props.onOpen?.() ?? null
      search = ''
      loadIndex()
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
  }

  if (typeof document !== 'undefined') {
    document.addEventListener(
      'keydown',
      (event) => {
        let shortcut = shortcutOf(event)
        if (!shortcut || !belongsToPage(event) || (shortcut === 'open' && open)) return
        event.preventDefault()
        setOpen(shortcut === 'open' || !open)
      },
      { signal: handle.signal },
    )
  }

  return () => {
    if (!running) {
      handle.queueTask(() => {
        running = true
        apple = isApple()
        void handle.update()
      })
    }

    let articles = index ? findArticles(index, search) : []
    // A title that only holds the search's letters in order shows while no section matches, such as for a typo.
    let pages = findPages(handle.props.entries, search, articles.length > 0 ? closeMatch : 0)
    let install = installFor(highlighted, handle.props.entries, pages, articles)
    let waiting = indexState === 'loading' && search.trim().length > 1

    return (
      <>
        <Button
          variant="outline"
          disabled={!running}
          aria-haspopup="dialog"
          aria-keyshortcuts="Control+K Meta+K /"
          data-docs-search-trigger=""
          mix={[triggerStyles, on('click', () => setOpen(true))]}
        >
          <SearchIcon data-icon="inline-start" />
          <span mix={labelStyles}>Search the docs…</span>
          <KbdGroup aria-hidden="true">
            <Kbd>{apple ? '⌘' : 'Ctrl'}</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <CommandDialog
          open={open}
          onOpenChange={setOpen}
          onOpenChangeComplete={(isOpen) => void settled(isOpen)}
          finalFocus={returnTo ?? undefined}
          title="Search the docs"
          description="Find a page by its title, or a section by its heading or text."
        >
          <Command
            loop
            shouldFilter={false}
            onValueChange={(value) => {
              highlighted = value
              void handle.update()
            }}
          >
            <CommandInput
              placeholder="Search the docs…"
              value={search}
              onValueChange={(value) => {
                search = value
                void handle.update()
              }}
            />
            <CommandList label="Results">
              <CommandEmpty>{waiting ? 'Searching the articles…' : 'No results found.'}</CommandEmpty>
              {pages.map(({ group, entries }) => (
                <CommandGroup key={group} heading={group}>
                  {entries.map((entry) => (
                    <CommandItem key={entry.href} value={pageValue(entry.href)} onSelect={() => go(entry.href)}>
                      {entry.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
              {articles.length > 0 ? (
                <CommandGroup key="articles" heading="In the articles">
                  {articles.map((result) => (
                    <CommandItem
                      key={result.href}
                      value={articleValue(result.href)}
                      data-docs-search-result=""
                      onSelect={() => go(result.href)}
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
                    </CommandItem>
                  ))}
                </CommandGroup>
              ) : null}
            </CommandList>
          </Command>
          <div data-docs-search-footer="" mix={footerStyles}>
            <span>
              <Kbd aria-hidden="true">↵</Kbd> Go to page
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
        </CommandDialog>
      </>
    )
  }
}
