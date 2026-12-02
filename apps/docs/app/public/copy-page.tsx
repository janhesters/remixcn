// The title's Copy Page control, after shadcn/ui's docs (MIT, Copyright (c)
// 2023 shadcn; SOURCES.md names the file): a split button that copies the
// article's Markdown file, with a menu that opens the file or hands the
// article's public URL to an AI tool. From 40rem the menu is a dropdown
// menu, and below it a popover of larger links, as there. Copying fetches the
// same file View as Markdown opens, so both give the same bytes, and a status
// says whether the copy worked. The links work without scripting too: the
// browser opens either menu natively, and nothing reaches an AI tool until
// the reader follows its link.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, ChevronDownIcon, CircleAlertIcon, CopyIcon, Icon } from '../../../../registry/lib/icons.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { Button, buttonVariants } from '../../../../registry/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from '../../../../registry/ui/dropdown-menu.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '../../../../registry/ui/popover.tsx'

import { pageActions } from './page-actions.ts'
import type { PageAction } from './page-actions.ts'

export interface CopyPageProps {
  /** The URL of the article's Markdown file, which Copy Page copies and View as Markdown opens. */
  markdown: string
  /** The article's public HTML URL, which the AI tools' prompts name. */
  url: string
}

/** How long the button shows that it copied, in milliseconds, as a code block's copy button does. */
export const copyPageCopiedDuration = 2000

type CopyState = 'idle' | 'copied' | 'failed'

const hidden = css(visuallyHidden)

/** A page of text, for the Markdown file. */
function FileTextIcon() {
  return () => (
    <Icon>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h6" />
    </Icon>
  )
}

/** Points up and out, for a link that opens another site. */
function ArrowUpRightIcon() {
  return () => (
    <Icon>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Icon>
  )
}

function ActionIcon(handle: Handle<{ action: PageAction }>) {
  return () => (handle.props.action.id === 'markdown' ? <FileTextIcon /> : <ArrowUpRightIcon />)
}

/** Reads the Markdown file. A file the site doesn't serve fails the copy. */
async function readMarkdown(url: string) {
  let response = await fetch(url, { headers: { Accept: 'text/markdown, text/plain' } })
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response.text()
}

/**
 * Writes the Markdown file to the clipboard. Where the browser takes a
 * clipboard item whose text is still loading, the write starts during the
 * reader's press, which Safari requires; elsewhere the text is written once
 * it loaded.
 */
function copyMarkdown(url: string): Promise<void> {
  let text = readMarkdown(url)
  try {
    if (typeof ClipboardItem === 'function' && typeof navigator.clipboard.write === 'function') {
      let blob = text.then((markdown) => new Blob([markdown], { type: 'text/plain' }))
      // The write's own promise reports a failed read; this keeps it from counting as unhandled too.
      blob.catch(() => {})
      return navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })])
    }
    return text.then((markdown) => navigator.clipboard.writeText(markdown))
  } catch (error) {
    text.catch(() => {})
    return Promise.reject(error)
  }
}

export const CopyPage = clientEntry(import.meta.url, function CopyPage(handle: Handle<CopyPageProps>) {
  // Tasks run only in the browser, after the first commit.
  let running = false
  let state: CopyState = 'idle'
  // Each copy and each new page gets a number, so a late answer for an earlier one changes nothing.
  let attempt = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let shownMarkdown: string | undefined

  function reset() {
    attempt++
    clearTimeout(timer)
    timer = undefined
    state = 'idle'
  }

  handle.signal.addEventListener('abort', reset)

  let copy = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return

    reset()
    let current = attempt
    // Clears the last status first, so the next one is announced again.
    let cleared = handle.update()
    let write = copyMarkdown(handle.props.markdown)

    let settle = async (next: CopyState) => {
      await cleared
      if (current !== attempt || handle.signal.aborted) return
      state = next
      if (next === 'copied') {
        timer = setTimeout(() => {
          state = 'idle'
          timer = undefined
          void handle.update()
        }, copyPageCopiedDuration)
      }
      void handle.update()
    }

    write.then(
      () => settle('copied'),
      () => settle('failed'),
    )
  })

  return () => {
    let { markdown, url } = handle.props

    // A copied or failed state belongs to the page it copied, also after the runtime opens another in place.
    if (markdown !== shownMarkdown) {
      if (shownMarkdown !== undefined) reset()
      shownMarkdown = markdown
    }

    if (!running) {
      handle.queueTask(() => {
        running = true
        void handle.update()
      })
    }

    let actions = pageActions(markdown, url)
    let status =
      state === 'copied'
        ? 'Copied the page as Markdown'
        : state === 'failed'
          ? "Couldn't copy the page. View as Markdown opens it instead."
          : ''

    return (
      <div data-docs-copy-page="">
        <Button
          variant="secondary"
          size="sm"
          data-docs-copy-page-button=""
          data-copied={state === 'copied' ? '' : undefined}
          data-copy-failed={state === 'failed' ? '' : undefined}
          disabled={!running}
          mix={copy}
        >
          {state === 'copied' ? (
            <CheckIcon data-icon="inline-start" />
          ) : state === 'failed' ? (
            <CircleAlertIcon data-icon="inline-start" />
          ) : (
            <CopyIcon data-icon="inline-start" />
          )}
          Copy Page
        </Button>
        <span role="status" data-docs-copy-page-status="" mix={hidden}>
          {status}
        </span>
        <span data-docs-copy-page-separator="" aria-hidden="true"></span>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label="More page options"
            data-docs-copy-page-trigger="menu"
            mix={buttonVariants({ variant: 'secondary', size: 'icon-sm' })}
          >
            <ChevronDownIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" data-docs-copy-page-menu="">
            {actions.map((action) => (
              <DropdownMenuLinkItem
                key={action.id}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                data-docs-page-action={action.id}
              >
                <ActionIcon action={action} />
                {action.label}
              </DropdownMenuLinkItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Popover>
          <PopoverTrigger
            aria-label="More page options"
            data-docs-copy-page-trigger="popover"
            mix={buttonVariants({ variant: 'secondary', size: 'icon-sm' })}
          >
            <ChevronDownIcon />
          </PopoverTrigger>
          <PopoverContent align="end" aria-label="Page options" data-docs-copy-page-popover="">
            {actions.map((action) => (
              <a
                key={action.id}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                data-docs-page-action={action.id}
                mix={buttonVariants({ variant: 'ghost', size: 'lg' })}
              >
                <ActionIcon action={action} />
                {action.label}
              </a>
            ))}
          </PopoverContent>
        </Popover>
      </div>
    )
  }
})
