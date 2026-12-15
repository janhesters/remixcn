// Client entries of the tool fixture page only: a Confirmation that lists
// every decision it sends, so the tests can count them, and a Stack Trace
// with a long message and long paths, so they can check that it wraps.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { item } from '#remixcn/ui/item.tsx'
import { trace } from '#remixcn/ui/trace.tsx'
import { confirmation, onConfirmationDecision } from '#remixcn/components/confirmation.tsx'
import { stackTrace, StackTraceDetail, StackTraceIcon, stackTraceTitle } from '#remixcn/components/stack-trace.tsx'
import { ToolIcon } from '#remixcn/components/tool.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const logStyles = css({
  display: 'grid',
  gap: space(3),
  width: '100%',
  maxWidth: '28rem',
  fontSize: 'var(--text-sm)',
  '& ol': { margin: 0, paddingInlineStart: space(5) },
  '& > button': { justifySelf: 'start' },
})
const widthStyles = css({ width: '100%', maxWidth: '24rem' })

/** A Confirmation whose owner writes down each decision, and can ask about a new approval. */
export const DecisionLog = clientEntry(import.meta.url, function DecisionLog(handle: Handle) {
  let round = 1
  let decisions: string[] = []

  return () => (
    <div
      mix={[
        logStyles,
        onConfirmationDecision((event) => {
          decisions = [...decisions, `${event.approvalId}: ${event.approved ? 'approved' : 'denied'}`]
          void handle.update()
        }),
      ]}
    >
      <confirmation.Context approvalId={`approval-${round}`}>
        <div mix={[item({ variant: 'outline', size: 'sm' }), confirmation()]}>
          <div mix={item.media({ variant: 'icon' })}>
            <ToolIcon />
          </div>
          <div mix={item.content()}>
            <div mix={[item.title(), confirmation.title()]}>Run bun run deploy:preview (round {round})?</div>
            <p mix={[item.description(), confirmation.description()]}>It uploads this branch to a preview server.</p>
          </div>
          <div mix={item.actions()}>
            <button mix={[button({ variant: 'outline', size: 'sm' }), confirmation.deny()]}>Deny</button>
            <button mix={[button({ size: 'sm' }), confirmation.approve()]}>Approve</button>
            <span mix={confirmation.status()}>
              <span mix={confirmation.answer('approved')}>
                <CheckIcon />
                Approved
              </span>
              <span mix={confirmation.answer('denied')}>
                <XIcon />
                Denied
              </span>
            </span>
          </div>
        </div>
      </confirmation.Context>
      <ol aria-label="Decisions">
        {decisions.map((decision, index) => (
          <li key={index}>{decision}</li>
        ))}
      </ol>
      <button
        mix={[
          button({ variant: 'outline', size: 'sm' }),
          on('click', () => {
            round++
            void handle.update()
          }),
        ]}
      >
        Ask again
      </button>
    </div>
  )
})

const longStack = `RangeError: The invoice export for customer-account-with-an-exceptionally-long-identifier-2026 exceeded the page limit of the generated document
    at paginateInvoiceExportForCustomerAccount (app/lib/billing/exports/invoice-export-pagination-with-a-long-name.ts:142:31)
    at exportInvoices (app/routes/settings/billing/exports/invoices.tsx:18:12)
    at renderComponent (node_modules/@remix-run/component/dist/runtime.js:812:18)`

/** A stack whose message, function names and paths are all long. */
export const StackTraceLong = clientEntry(import.meta.url, function StackTraceLong() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[stackTrace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status: 'error' })}>
              <span mix={trace.icon()}>
                <StackTraceIcon />
              </span>
              <span mix={trace.title()}>{stackTraceTitle(longStack)}</span>
            </span>
          </button>
          <div mix={[stackTrace.content(), collapsible.panel()]}>
            <StackTraceDetail stack={longStack} frameHref={(frame) => (frame.file ? `#${frame.file}` : undefined)} />
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})
