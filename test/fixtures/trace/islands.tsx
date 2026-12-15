// A client entry of the Trace fixture page only: a row with long content, so
// the tests can check that long titles, long words and a long detail wrap,
// and that a link at the end of the detail takes focus only while it shows.
import { clientEntry, css } from 'remix/component'

import { CircleAlertIcon } from '#remixcn/lib/icons.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

const widthStyles = css({ width: '100%', maxWidth: '24rem' })
const logStyles = css({ whiteSpace: 'pre-wrap' })

const log = [
  'GET https://status.example.com/api/v2/incidents?component=checkout-deploy&include=updates,affected_components returned 504 after 30 seconds.',
  'The deploy waited for image optimization, which processed 1,284 images because the cache key changed with every commit.',
  'Retrying with the lockfile and the image directory as the cache key skipped 1,270 of them, and the step finished in 41 seconds.',
  'The remaining 14 images were new in this commit, so they had to be processed either way.',
  'Nothing else in the build changed its timing by more than two seconds.',
].join('\n\n')

/** A failed fetch whose title, description and detail are all long. */
export const TraceLongContent = clientEntry(import.meta.url, function TraceLongContent() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[trace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status: 'error' })}>
              <span mix={trace.icon()}>
                <CircleAlertIcon />
              </span>
              <span mix={trace.title()}>
                Failed to fetch status.example.com/incidents/2026/10/30/checkout-deploy-image-optimization-cache-key
              </span>
              <span mix={trace.description()}>HTTP 504 after 30s</span>
              <span mix={trace.status()}>{traceStatusWords('error')}</span>
            </span>
          </button>
          <div mix={[trace.content(), logStyles, collapsible.panel()]}>
            {log}
            {'\n\n'}
            <a href="#full-log">Open the full log</a>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})
