// Client entries of the tool fixture page only: a Confirmation that lists
// every decision it sends, so the tests can count them, and a Stack Trace
// with a long message and long paths, so they can check that it wraps.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { trace } from '#remixcn/ui/trace.tsx'
import { Confirmation } from '#remixcn/components/confirmation.tsx'
import type { ConfirmationDecision } from '#remixcn/components/confirmation.tsx'
import { StackTrace } from '#remixcn/components/stack-trace.tsx'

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
  let decisions: ConfirmationDecision[] = []

  return () => (
    <div mix={logStyles}>
      <Confirmation
        approvalId={`approval-${round}`}
        title={`Run bun run deploy:preview (round ${round})?`}
        description="It uploads this branch to a preview server."
        onDecision={(decision) => {
          decisions = [...decisions, decision]
          void handle.update()
        }}
      />
      <ol aria-label="Decisions">
        {decisions.map((decision, index) => (
          <li key={index}>
            {decision.approvalId}: {decision.approved ? 'approved' : 'denied'}
          </li>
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
      <StackTrace stack={longStack} defaultOpen frameHref={(frame) => (frame.file ? `#${frame.file}` : undefined)} />
    </div>
  )
})
