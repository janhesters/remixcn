// RemixCN Context: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import {
  contextMeter,
  contextUsageKinds,
  formatTokens,
  getContextPercent,
  isContextOverLimit,
} from '#remixcn/lib/context-mixins.ts'
import type { ContextUsage } from '#remixcn/lib/context-mixins.ts'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import { progress } from '#remixcn/ui/progress.tsx'

export {
  contextMeter,
  contextUsageKinds,
  formatTokens,
  getContextPercent,
  isContextOverLimit,
} from '#remixcn/lib/context-mixins.ts'
export type { ContextTriggerOptions, ContextUsage, ContextUsageKind } from '#remixcn/lib/context-mixins.ts'

// How much of the model's context window the conversation has used: a
// button with the share used, and a Hover Card with the tokens used of the
// limit, a Progress bar and the tokens of each kind. You render each
// element inside a hoverCard.Context and give it its contextMeter role; the
// card opens while the pointer rests on the button or the button has
// keyboard focus. You supply the numbers, for example from the usage the AI
// SDK reports on the agent's message, and the limit of the model you use.
// Render the parts in your client entry, as ContextExample does: the server
// renders the button's text, and the card opens once the entry runs.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const demoStyles = css({ display: 'flex', justifyContent: 'center', paddingBlock: space(6) })
const statesStyles = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) })

const usageLabels = { input: 'Input', output: 'Output', reasoning: 'Reasoning', cachedInput: 'Cached input' }

export interface ContextExampleProps {
  usage?: ContextUsage & { limit: number }
}

const exampleUsage = { input: 8420, output: 1260, reasoning: 980, limit: 128_000 }

/** The shadcn example: 10,660 of 128,000 tokens, with input, output and reasoning rows. */
export const ContextExample = clientEntry(
  import.meta.url,
  function ContextExample(handle: Handle<ContextExampleProps>) {
    return () => {
      let { limit, ...usage }: ContextUsage & { limit: number } = handle.props.usage ?? exampleUsage
      let used = (usage.input ?? 0) + (usage.output ?? 0) + (usage.reasoning ?? 0)
      let percent = getContextPercent(used, limit)

      return (
        <div mix={demoStyles}>
          <hoverCard.Context>
            <button mix={contextMeter.trigger({ overLimit: isContextOverLimit(used, limit) })}>
              {percent === null ? 'Context' : `${percent}% context`}
            </button>
            <hoverCard.Portal>
              <div mix={contextMeter.content()}>
                <div mix={contextMeter.header()}>
                  <span mix={contextMeter.title()}>Context</span>
                  <span mix={contextMeter.used()}>
                    {formatTokens(used)} / {percent === null ? '?' : formatTokens(limit)}
                  </span>
                </div>
                {percent === null ? null : (
                  <div aria-label="Context used" mix={progress({ value: Math.min(percent, 100) })}>
                    <div mix={progress.indicator()} />
                  </div>
                )}
                <dl mix={contextMeter.body()}>
                  {contextUsageKinds.map((kind) =>
                    usage[kind] === undefined ? null : (
                      <div key={kind} data-kind={kind} mix={contextMeter.row()}>
                        <dt>{usageLabels[kind]}</dt>
                        <dd>{formatTokens(usage[kind])}</dd>
                      </div>
                    ),
                  )}
                </dl>
              </div>
            </hoverCard.Portal>
          </hoverCard.Context>
        </div>
      )
    }
  },
)

/**
 * Early, near the limit, past it, and without a known limit, each with the
 * model in the header and a footer with the cost so far.
 */
export const ContextLimits = clientEntry(import.meta.url, function ContextLimits() {
  let conversations: { id: string; used: number; max: number; usage: ContextUsage }[] = [
    { id: 'early', used: 3200, max: 200_000, usage: { input: 2900, output: 300 } },
    { id: 'near', used: 182_400, max: 200_000, usage: { input: 170_000, output: 9_800, cachedInput: 2_600 } },
    { id: 'over', used: 212_000, max: 200_000, usage: { input: 204_500, output: 7_500 } },
    { id: 'unknown', used: 5400, max: 0, usage: { input: 5000, output: 400 } },
  ]

  return () => (
    <div mix={statesStyles}>
      {conversations.map(({ id, used, max, usage }) => {
        let percent = getContextPercent(used, max)

        return (
          <hoverCard.Context key={id}>
            <button mix={contextMeter.trigger({ overLimit: isContextOverLimit(used, max) })}>
              {percent === null ? 'Context' : `${percent}% context`}
            </button>
            <hoverCard.Portal>
              <div mix={contextMeter.content()}>
                <div mix={contextMeter.header()}>
                  <span mix={contextMeter.title()}>
                    Context<span mix={contextMeter.model()}> · claude-sonnet-4-5</span>
                  </span>
                  <span mix={contextMeter.used()}>
                    {formatTokens(used)} / {percent === null ? '?' : formatTokens(max)}
                  </span>
                </div>
                {percent === null ? null : (
                  <div aria-label="Context used" mix={progress({ value: Math.min(percent, 100) })}>
                    <div mix={progress.indicator()} />
                  </div>
                )}
                <dl mix={contextMeter.body()}>
                  {contextUsageKinds.map((kind) =>
                    usage[kind] === undefined ? null : (
                      <div key={kind} data-kind={kind} mix={contextMeter.row()}>
                        <dt>{usageLabels[kind]}</dt>
                        <dd>{formatTokens(usage[kind])}</dd>
                      </div>
                    ),
                  )}
                </dl>
                <div mix={contextMeter.footer()}>
                  <span>Cost so far</span>
                  <span>${((used / 1_000_000) * 3).toFixed(2)}</span>
                </div>
              </div>
            </hoverCard.Portal>
          </hoverCard.Context>
        )
      })}
    </div>
  )
})
