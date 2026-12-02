// The site search: a command palette over the pages, in the browser only. It
// searches the titles and keywords the build passes in, so nothing leaves the
// page. Without scripting, the button hides and the navigation lists every page.
import { css, navigate, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { SearchIcon } from '../../../../registry/lib/icons.tsx'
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

export interface SearchEntry {
  title: string
  href: string
  group: string
  keywords: string[]
}

export interface DocsSearchProps {
  entries: SearchEntry[]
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
// site does, and Ctrl+K or ⌘K still opens the search.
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
/** Whether a key press belongs to the page, not to a text field or a component example. */
function belongsToPage(event: KeyboardEvent) {
  let target = event.target instanceof Element ? event.target : null
  if (target?.closest('[data-docs-preview]')) return false
  if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))) {
    return false
  }
  return true
}

function isApple() {
  return /Mac|iPhone|iPad/.test(navigator.platform)
}

/**
 * A button that opens the search, and Ctrl+K or ⌘K anywhere but in a text
 * field or an example. Choosing a page closes the palette and opens the page.
 */
export function DocsSearch(handle: Handle<DocsSearchProps>) {
  let open = false
  let returnTo: HTMLElement | null = null
  let running = false
  let apple = false

  let setOpen = (next: boolean) => {
    if (next && !open) returnTo = handle.props.onOpen?.() ?? null
    open = next
    void handle.update()
  }

  if (typeof document !== 'undefined') {
    document.addEventListener(
      'keydown',
      (event) => {
        if (event.defaultPrevented || event.altKey || event.shiftKey || !(event.metaKey || event.ctrlKey)) return
        if (event.key.toLowerCase() !== 'k' || !belongsToPage(event)) return
        event.preventDefault()
        setOpen(!open)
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

    let groups = Map.groupBy(handle.props.entries, (entry) => entry.group)

    return (
      <>
        <Button
          variant="outline"
          disabled={!running}
          aria-haspopup="dialog"
          aria-keyshortcuts="Control+K Meta+K"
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
          finalFocus={returnTo ?? undefined}
          title="Search the docs"
          description="Find a component or a guide by its name."
        >
          <Command loop>
            <CommandInput placeholder="Search components and guides…" />
            <CommandList label="Pages">
              <CommandEmpty>No page matches.</CommandEmpty>
              {[...groups].map(([group, entries]) => (
                <CommandGroup key={group} heading={group}>
                  {entries.map((entry) => (
                    <CommandItem
                      key={entry.href}
                      value={entry.title}
                      keywords={[group, ...entry.keywords]}
                      onSelect={() => {
                        setOpen(false)
                        void navigate(entry.href)
                      }}
                    >
                      {entry.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </CommandDialog>
      </>
    )
  }
}
