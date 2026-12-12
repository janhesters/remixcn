// The client entry of the scroll-follow page: a plain build log that
// follows its end with scroll-follow.ts, and a plain status line whose
// changes announce.tsx reads through a plain live region. Its buttons add a
// line, stream text into the last line, change the status and jump to the
// end, so the tests drive each case with real input.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { createAnnouncer, liveRegion } from '#remixcn/lib/announce.tsx'
import { createScrollFollow, followScroll, onScrollFollowChange } from '#remixcn/lib/scroll-follow.ts'
import { visuallyHidden } from '#remixcn/lib/styles.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const logStyles = css({
  height: '12rem',
  overflowY: 'auto',
  margin: 0,
  padding: space(3),
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-sm)',
  '& p': { margin: 0, minHeight: '1.5rem', overflowWrap: 'anywhere' },
})
const rowStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(2) })
const hiddenStyles = css(visuallyHidden)

const statuses = ['queued', 'running', 'failed', 'passed']

export const BuildLog = clientEntry(import.meta.url, function BuildLog(handle: Handle<{ lines: number }>) {
  let lines = Array.from({ length: handle.props.lines }, (_, index) => `Step ${index + 1} done`)
  let streamed = ''
  let status = 0
  let changes: string[] = []
  let follower = createScrollFollow({ signal: handle.signal })
  let announcer = createAnnouncer({ signal: handle.signal })

  function set(update: () => void) {
    update()
    void handle.update()
  }

  return () => (
    <section aria-labelledby="build-title">
      <h2 id="build-title">Build</h2>
      <div
        id="log"
        role="region"
        aria-label="Build log"
        tabIndex={0}
        mix={[
          logStyles,
          followScroll(follower),
          onScrollFollowChange((event) => {
            changes = [...changes, `${event.following ? 'follow' : 'stop'} ${event.cause}`]
            void handle.update()
          }),
        ]}
      >
        {lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
        <p id="stream">{streamed}</p>
      </div>
      <div mix={rowStyles}>
        <button
          type="button"
          id="add"
          mix={on('click', () => set(() => (lines = [...lines, `Step ${lines.length + 1} done`])))}
        >
          Add line
        </button>
        <button type="button" id="chunk" mix={on('click', () => set(() => (streamed += 'chunk of streamed output ')))}>
          Stream
        </button>
        <button
          type="button"
          id="status"
          mix={on('click', () => {
            set(() => (status = (status + 1) % statuses.length))
            handle.queueTask(() => announcer.announce([`Build ${statuses[status]}`]))
          })}
        >
          Next status
        </button>
        <button type="button" id="jump" mix={on('click', () => void follower.scrollToEnd({ behavior: 'smooth' }))}>
          Jump to end
        </button>
      </div>
      <p>
        Status: <span id="current">{statuses[status]}</span>
      </p>
      <ol id="changes" aria-label="Follow changes">
        {changes.map((change, index) => (
          <li key={index}>{change}</li>
        ))}
      </ol>
      <span id="announcer" mix={[hiddenStyles, liveRegion(announcer)]} />
    </section>
  )
})
