// The home page's Copy prompt for your agent button (#433): a quiet button
// below the hero's two links, where the community shadcn-remix home page
// places its copy action, that copies a plain-text prompt for a coding
// assistant. It copies only when pressed, keeps focus where it is,
// and says in a status whether the copy worked, as Copy Page does. Without
// scripting it hides, and the hero's links lead to the same guides.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, CircleAlertIcon, CopyIcon } from '../../../../registry/lib/icons.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { Button } from '../../../../registry/ui/button.tsx'

export interface CopyPromptProps {
  /** The prompt the button copies, as plain text. */
  prompt: string
}

/** How long the button shows that it copied, in milliseconds, as Copy Page's does. */
export const copyPromptCopiedDuration = 2000

type CopyState = 'idle' | 'copied' | 'failed'

const hidden = css(visuallyHidden)

const styles = css({
  color: 'var(--muted-foreground)',
  '&:hover': { color: 'var(--foreground)' },
})

/** Writes the prompt. A browser without the clipboard API, or one that refuses the write, fails it. */
async function writePrompt(text: string) {
  await navigator.clipboard.writeText(text)
}

export const CopyPrompt = clientEntry(import.meta.url, function CopyPrompt(handle: Handle<CopyPromptProps>) {
  // Tasks run only in the browser, after the first commit.
  let running = false
  let state: CopyState = 'idle'
  // Each copy gets a number, so a late answer for an earlier one changes nothing.
  let attempt = 0
  let timer: ReturnType<typeof setTimeout> | undefined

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

    let settle = async (next: CopyState) => {
      await cleared
      if (current !== attempt || handle.signal.aborted) return
      state = next
      if (next === 'copied') {
        timer = setTimeout(() => {
          state = 'idle'
          timer = undefined
          void handle.update()
        }, copyPromptCopiedDuration)
      }
      void handle.update()
    }

    writePrompt(handle.props.prompt).then(
      () => settle('copied'),
      () => settle('failed'),
    )
  })

  return () => {
    if (!running) {
      handle.queueTask(() => {
        running = true
        void handle.update()
      })
    }

    let status =
      state === 'copied'
        ? 'Copied the prompt for your agent'
        : state === 'failed'
          ? "Couldn't copy the prompt. Get Started and the MCP guide have the same steps."
          : ''

    return (
      <div data-docs-copy-prompt="">
        <Button
          variant="ghost"
          size="xs"
          data-docs-copy-prompt-button=""
          data-copied={state === 'copied' ? '' : undefined}
          data-copy-failed={state === 'failed' ? '' : undefined}
          disabled={!running}
          mix={[styles, copy]}
        >
          {state === 'copied' ? (
            <CheckIcon data-icon="inline-start" />
          ) : state === 'failed' ? (
            <CircleAlertIcon data-icon="inline-start" />
          ) : (
            <CopyIcon data-icon="inline-start" />
          )}
          Copy prompt for your agent
        </Button>
        <span role="status" data-docs-copy-prompt-status="" mix={hidden}>
          {status}
        </span>
      </div>
    )
  }
})
