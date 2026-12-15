import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { reasoning, ReasoningLine } from '#remixcn/components/reasoning.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

interface ThinkingProps {
  text: string
  streaming: boolean
  seconds?: number
}

export const Thinking = clientEntry(import.meta.url, function Thinking(handle: Handle<ThinkingProps>) {
  // The reader's choice. Until they make one, the row is open while it streams.
  let choice: boolean | undefined
  let streaming = false
  // A listener around the row may still cancel the change, so the choice counts once the dispatch is over.
  let onChoice = onCollapsibleChange((event) => {
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { text, seconds } = handle.props
    // A new stream starts with the row following it again.
    if (handle.props.streaming && !streaming) choice = undefined
    streaming = handle.props.streaming

    let line = <ReasoningLine streaming={streaming} seconds={seconds} />
    if (!text) return <div mix={reasoning({ streaming })}>{line}</div>

    return (
      <collapsible.Context open={choice ?? streaming}>
        <div mix={reasoning({ streaming })}>
          <button mix={[reasoning.trigger({ streaming, seconds }), collapsible.trigger(), onChoice]}>{line}</button>
          <div mix={[reasoning.content(), collapsible.panel()]}>{text}</div>
        </div>
      </collapsible.Context>
    )
  }
})
