// RemixCN Suggestion: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { onSuggestionSelect, suggestion, suggestions } from '#remixcn/lib/suggestion-mixins.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { message } from '#remixcn/ui/message.tsx'

export {
  onSuggestionSelect,
  scrollableEdges,
  suggestion,
  suggestions,
  SuggestionSelectEvent,
} from '#remixcn/lib/suggestion-mixins.tsx'

// Prompts the person sends in one press. You render the row and its buttons
// and give them suggestions() and suggestion(), as SuggestionDemo does. Each
// press announces a bubbling event with the prompt, so onSuggestionSelect()
// on the row hears every suggestion.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// The example handles events, so it is a client entry with no props.

export function ArrowUpIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
    </Icon>
  )
}

const prompts = [
  'Add a dark mode toggle',
  'Fix the failing build',
  'Write tests for the form',
  'Upgrade to Remix 3.3',
  'Add a loading state',
  'Find unused dependencies',
]

const replies: Record<string, string> = {
  'Add a dark mode toggle':
    'Added a theme switch to the site header. It saves the choice and follows the system until then.',
  'Fix the failing build':
    'The build failed on a missing import in app/routes/home.tsx. I added it and the build passes.',
  'Write tests for the form':
    'Added four tests in signup-form.test.tsx. They cover the empty, invalid and valid states.',
  'Upgrade to Remix 3.3': 'Bumped remix to 3.3.0 and ran the tests. Nothing else needed to change.',
  'Add a loading state': 'Added a skeleton to the dashboard. It shows while the invoices load.',
  'Find unused dependencies':
    'Three packages are not imported anywhere: left-pad, moment and classnames. Should I remove them?',
}

const demoStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(6),
  width: '100%',
  maxWidth: '32rem',
  minWidth: 0,
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const turnStyles = css({ display: 'flex', flexDirection: 'column', gap: space(4) })
const composerStyles = css({ display: 'flex', flexDirection: 'column', gap: space(2), minWidth: 0 })
const formStyles = css({ margin: 0 })
const promptStyles = css({ padding: space(3) })
const sendStyles = css({ marginInlineStart: 'auto', borderRadius: '9999px' })
const hiddenStyles = css(visuallyHidden)

/**
 * Suggestions above a prompt field. Picking one sends it as the message,
 * as typing it would, and the reply comes from a script.
 */
export const SuggestionDemo = clientEntry(import.meta.url, function SuggestionDemo(handle: Handle) {
  let turn: { prompt: string; reply: string } | undefined
  let canSend = false
  let promptId = `${handle.id}-prompt`

  function send(prompt: string) {
    turn = { prompt, reply: replies[prompt] ?? 'This demo only knows the suggestions. Pick one.' }
    void handle.update()
  }

  return () => (
    <div mix={demoStyles}>
      {turn ? (
        <div mix={turnStyles}>
          <div mix={message({ from: 'user' })}>
            <div mix={message.content()}>
              <div mix={bubble({ align: 'end', variant: 'muted' })}>
                <div mix={bubble.content()}>{turn.prompt}</div>
              </div>
            </div>
          </div>
          <div mix={message()}>
            <div mix={message.content()}>
              <p>{turn.reply}</p>
            </div>
          </div>
        </div>
      ) : null}
      <div mix={composerStyles}>
        <div aria-label="Suggestions" mix={[suggestions(), onSuggestionSelect((event) => send(event.suggestion))]}>
          {prompts.map((prompt) => (
            <button key={prompt} mix={[button({ variant: 'outline', size: 'sm' }), suggestion(prompt)]}>
              {prompt}
            </button>
          ))}
        </div>
        <form
          aria-label="Ask the agent"
          mix={[
            formStyles,
            on('submit', (event) => {
              event.preventDefault()
              let field = event.currentTarget.elements.namedItem('prompt')
              if (!(field instanceof HTMLTextAreaElement)) return
              let text = field.value.trim()
              if (text === '') return
              field.value = ''
              canSend = false
              send(text)
            }),
          ]}
        >
          <div mix={inputGroup()}>
            <label for={promptId} mix={hiddenStyles}>
              Message
            </label>
            <textarea
              id={promptId}
              name="prompt"
              rows={2}
              placeholder="Ask the agent to change your code…"
              mix={[
                inputGroup.control(),
                promptStyles,
                on('input', (event) => {
                  let next = event.currentTarget.value.trim() !== ''
                  if (next === canSend) return
                  canSend = next
                  void handle.update()
                }),
                on('keydown', (event) => {
                  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return
                  event.preventDefault()
                  event.currentTarget.form?.requestSubmit()
                }),
              ]}
            />
            <div mix={inputGroup.addon({ align: 'block-end' })}>
              <button
                type="submit"
                aria-label="Send"
                disabled={!canSend}
                mix={[
                  inputGroup.button({ size: 'icon-sm', variant: 'default', focusableWhenDisabled: true }),
                  sendStyles,
                ]}
              >
                <ArrowUpIcon />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
})
