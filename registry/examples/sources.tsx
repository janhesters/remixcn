// RemixCN Sources: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { sourceHref, sourceTitle, sources, uniqueSources, usedSourcesTitle } from '#remixcn/lib/sources-mixins.ts'
import type { SourceItem } from '#remixcn/lib/sources-mixins.ts'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'

export {
  sourceHost,
  sourceHref,
  sourceTitle,
  sources,
  uniqueSources,
  usedSourcesTitle,
} from '#remixcn/lib/sources-mixins.ts'
export type { SourceItem, SourcesTriggerOptions } from '#remixcn/lib/sources-mixins.ts'

// The links an agent used for a reply: a row that says how many there are,
// such as "Used 3 sources", and opens into a link for each one. You render
// the button, the list and its links inside a collapsible.Context, and give
// them their sources and collapsible roles. It runs in the browser inside
// your client entry, as SourcesExample does. Before that, it shows the state
// it starts in.

/** A globe, drawn for Sources. */
export function GlobeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z" />
    </Icon>
  )
}

/** An arrow out of the page, drawn for Sources. */
export function ArrowUpRightIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Icon>
  )
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const hiddenStyles = css(visuallyHidden)
const widthStyles = css({ width: '100%', maxWidth: '24rem' })
const replyStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
  minHeight: '14rem',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const questionStyles = css({ alignSelf: 'flex-end', color: 'var(--muted-foreground)' })
const replayStyles = css({ marginBlockStart: 'auto' })

const exampleSources: SourceItem[] = [
  { url: 'https://docs.example.com/install', title: 'Install the starter | docs.example.com' },
  { url: 'https://registry.example.org/package/create-starter', title: 'create-starter | registry.example.org' },
  { url: 'https://docs.example.com/install', title: 'Install the starter | docs.example.com' },
  { url: 'https://www.example.net/cli/create' },
]

/**
 * The sources of one reply, open. The same page cited twice shows once, and
 * a source without a title shows its host name. Pass your own as plain data.
 */
export const SourcesExample = clientEntry(
  import.meta.url,
  function SourcesExample(handle: Handle<{ sources?: SourceItem[]; defaultOpen?: boolean }>) {
    return () => {
      let { sources: used = exampleSources, defaultOpen = true } = handle.props
      let cited = uniqueSources(used)

      return (
        <collapsible.Context defaultOpen={defaultOpen}>
          <div mix={widthStyles}>
            <button mix={[sources.trigger({ count: cited.length }), collapsible.trigger()]}>
              <GlobeIcon />
              {usedSourcesTitle(cited.length)}
            </button>
            <ul mix={[sources.content(), collapsible.panel()]}>
              {cited.map((source) => {
                let href = sourceHref(source.url)

                return (
                  <li key={source.url}>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" mix={sources.source()}>
                        {sourceTitle(source)}
                        <span mix={hiddenStyles}> (opens in a new tab)</span>
                        <ArrowUpRightIcon />
                      </a>
                    ) : (
                      <span mix={sources.source()}>{sourceTitle(source)}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </collapsible.Context>
      )
    }
  },
)

const answer = 'Run pnpm create starter and follow the prompts. It sets up the project and installs what it needs.'

/**
 * A reply that arrives in parts, played from a script: its text first, then
 * one source at a time, with a repeat that shows once. It starts with the
 * finished reply, so the page shows it before the script runs.
 */
export const SourcesDemo = clientEntry(import.meta.url, function SourcesDemo(handle: Handle<{ interval?: number }>) {
  // How many parts of the reply have arrived: the text, then each source.
  let arrived = exampleSources.length + 1
  let timer: ReturnType<typeof setInterval> | undefined
  let stop = () => clearInterval(timer)
  handle.signal.addEventListener('abort', stop)

  function replay() {
    stop()
    arrived = 0
    timer = setInterval(() => {
      arrived++
      if (arrived > exampleSources.length) stop()
      void handle.update()
    }, handle.props.interval ?? 500)
    void handle.update()
  }

  // The button stays while the reply plays, so keyboard focus never falls to the page.
  return () => (
    <div mix={replyStyles}>
      <p mix={questionStyles}>How do I start a project with pnpm?</p>
      {arrived > 0 ? <p>{answer}</p> : null}
      <SourcesExample sources={exampleSources.slice(0, Math.max(0, arrived - 1))} defaultOpen={false} />
      <button mix={[button({ variant: 'outline', size: 'sm' }), replayStyles, on('click', replay)]}>Replay</button>
    </div>
  )
})
