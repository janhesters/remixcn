// A client entry of the Message Scroller fixture only: two transcripts in the
// smallest composition, without a root() frame, so the tests can check the
// viewport's own focus ring and each button's name. One button shows words,
// the other an arrow.
import { clientEntry } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { messageScroller } from '#remixcn/ui/message-scroller.tsx'

const messages = Array.from({ length: 8 }, (_, index) => ({
  id: `message-${index + 1}`,
  text: `Message ${index + 1}: the export ran and wrote its rows to the shared folder.`,
}))

export const PlainTranscripts = clientEntry(import.meta.url, function PlainTranscripts() {
  return () => (
    <>
      {[
        { name: 'words', label: 'Jump to latest' },
        { name: 'arrow', label: '↓' },
      ].map(({ name, label }) => (
        <div key={name} data-example={name} style="position: relative; height: 12rem; margin: 2rem">
          <messageScroller.Context>
            <div aria-label={`Transcript with ${name}`} mix={messageScroller.viewport()}>
              <div mix={messageScroller.content()}>
                {messages.map((message) => (
                  <div key={message.id} mix={messageScroller.item()}>
                    {message.text}
                  </div>
                ))}
              </div>
            </div>
            <button mix={[button({ variant: 'secondary' }), messageScroller.toBottom()]}>{label}</button>
          </messageScroller.Context>
        </div>
      ))}
    </>
  )
})
