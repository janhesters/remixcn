import { css } from 'remix/component'
import type { Handle } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { button } from './button.tsx'
import {
  getMessageScroller,
  messageScroller,
  watchMessageScrollerScrollable,
  watchMessageScrollerVisibility,
} from './message-scroller.tsx'
import type { MessageScrollerDefaultScrollPosition } from './message-scroller.tsx'

interface Tag {
  name: string
  attributes: Map<string, string>
  index: number
}

function tags(html: string): Tag[] {
  return [...html.matchAll(/<([a-z][a-z0-9-]*)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*\/?>/g)].map((match) => ({
    name: match[1] ?? '',
    index: match.index,
    attributes: new Map(
      [...(match[2] ?? '').matchAll(/\s+([^\s=>]+)(?:="([^"]*)")?/g)].map(([, key, value]) => [key ?? '', value ?? '']),
    ),
  }))
}

function slots(html: string, slot: string) {
  return tags(html).filter((tag) => tag.attributes.get('data-slot') === slot)
}

function one(html: string, slot: string) {
  let [tag] = slots(html, slot)
  assert.ok(tag, `renders ${slot}`)
  return tag
}

const messages = [
  { id: 'm1', role: 'user', text: 'Can you move the invoice run to Friday?' },
  { id: 'm2', role: 'assistant', text: 'Done. The run starts Friday at 09:00.' },
  { id: 'm3', role: 'user', text: 'And send the reminder a day earlier.' },
]

function Transcript(
  handle: Handle<{
    position?: MessageScrollerDefaultScrollPosition
    viewport?: { tabIndex?: number; role?: 'region' | 'group' }
  }>,
) {
  return () => (
    <messageScroller.Context defaultScrollPosition={handle.props.position}>
      <div class="chat" mix={messageScroller.root()}>
        <div {...handle.props.viewport} mix={messageScroller.viewport()}>
          <div mix={messageScroller.content()}>
            {messages.map((message) => (
              <div
                key={message.id}
                mix={messageScroller.item({ messageId: message.id, scrollAnchor: message.role === 'user' })}
              >
                {message.text}
              </div>
            ))}
          </div>
        </div>
        <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toBottom()]}>↓</button>
        <button mix={[button({ variant: 'secondary', size: 'icon-sm' }), messageScroller.toTop()]}>↑</button>
      </div>
    </messageScroller.Context>
  )
}

describe('messageScroller on the server', () => {
  it('renders every row inside a labelled, focusable region and a log', async () => {
    let html = await renderToString(<Transcript />)

    let root = one(html, 'message-scroller')
    let viewport = one(html, 'message-scroller-viewport')
    let content = one(html, 'message-scroller-content')
    assert.ok(root.index < viewport.index && viewport.index < content.index)
    assert.match(root.attributes.get('class') ?? '', /chat/)
    assert.equal(viewport.attributes.get('role'), 'region')
    assert.equal(viewport.attributes.get('aria-label'), 'Messages')
    assert.equal(viewport.attributes.get('tabindex'), '0')
    assert.equal(content.attributes.get('role'), 'log')
    assert.equal(content.attributes.get('aria-relevant'), 'additions')

    let items = slots(html, 'message-scroller-item')
    assert.deepEqual(
      items.map((item) => [item.attributes.get('data-message-id'), item.attributes.get('data-scroll-anchor')]),
      [
        ['m1', 'true'],
        ['m2', 'false'],
        ['m3', 'true'],
      ],
    )
    for (let message of messages) assert.ok(html.includes(message.text))
  })

  it("adds no spacer node to the log: the room below a new turn is the content's ::after", async () => {
    let html = await renderToString(<Transcript />)

    let content = one(html, 'message-scroller-content')
    assert.equal(content.attributes.has('data-spacer'), false)
    assert.equal(slots(html, 'message-scroller-spacer').length, 0)
    assert.equal(tags(html).filter((tag) => tag.index > content.index && tag.attributes.has('aria-hidden')).length, 0)
    assert.match(html, /::after/)
  })

  it('hides the viewport until the browser opens it at the end or the last turn, but not at the start', async () => {
    for (let position of [undefined, 'end', 'last-anchor'] as const) {
      let html = await renderToString(<Transcript position={position} />)
      assert.equal(one(html, 'message-scroller').attributes.has('data-pending-scroll'), true, position)
      assert.equal(one(html, 'message-scroller-viewport').attributes.has('data-pending-scroll'), true, position)
    }

    let html = await renderToString(<Transcript position="start" />)
    assert.equal(one(html, 'message-scroller').attributes.has('data-pending-scroll'), false)
    assert.equal(one(html, 'message-scroller-viewport').attributes.has('data-pending-scroll'), false)
  })

  it('shows a hidden viewport without JavaScript, and after two seconds when its script never runs', async () => {
    let html = await renderToString(<Transcript />)

    assert.match(html, /@media \(scripting: none\)/)
    assert.match(html, /@keyframes remixcn-message-scroller-reveal/)
    assert.match(html, /animation: remixcn-message-scroller-reveal 0s 2s forwards/)
  })

  it('renders the jump buttons hidden, inert, named and out of the tab order until the browser measures', async () => {
    let html = await renderToString(<Transcript />)

    let buttons = slots(html, 'message-scroller-button')
    assert.deepEqual(
      buttons.map((button) => button.attributes.get('data-direction')),
      ['end', 'start'],
    )
    assert.deepEqual(
      buttons.map((button) => button.attributes.get('aria-label')),
      ['Scroll to end', 'Scroll to start'],
    )
    for (let button of buttons) {
      assert.equal(button.name, 'button')
      assert.equal(button.attributes.get('type'), 'button')
      assert.equal(button.attributes.get('data-active'), 'false')
      assert.equal(button.attributes.has('inert'), true)
      assert.equal(button.attributes.get('tabindex'), '-1')
      assert.equal(button.attributes.get('data-variant'), 'secondary')
      assert.equal(button.attributes.get('data-size'), 'icon-sm')
    }
  })

  it('lets the caller name the viewport, the log and the button, and add attributes and mixins to every element', async () => {
    let html = await renderToString(
      <messageScroller.Context>
        <div data-testid="frame" mix={[messageScroller.root(), css({ height: '30rem' })]}>
          <div aria-labelledby="chat-title" id="messages" mix={messageScroller.viewport()}>
            <div role="feed" aria-relevant="additions text" aria-busy="true" mix={messageScroller.content()}>
              <div data-testid="row" mix={messageScroller.item()}>
                Row
              </div>
            </div>
          </div>
          <button
            type="submit"
            aria-label="Newest messages"
            mix={[button({ variant: 'outline', size: 'icon' }), messageScroller.toBottom()]}
          >
            New
          </button>
        </div>
      </messageScroller.Context>,
    )

    assert.equal(one(html, 'message-scroller').attributes.get('data-testid'), 'frame')
    assert.match(html, /height: 30rem/)
    let viewport = one(html, 'message-scroller-viewport')
    assert.equal(viewport.attributes.get('aria-labelledby'), 'chat-title')
    assert.equal(viewport.attributes.has('aria-label'), false)
    assert.equal(viewport.attributes.get('id'), 'messages')
    let content = one(html, 'message-scroller-content')
    assert.equal(content.attributes.get('role'), 'feed')
    assert.equal(content.attributes.get('aria-relevant'), 'additions text')
    assert.equal(content.attributes.get('aria-busy'), 'true')
    let item = one(html, 'message-scroller-item')
    assert.equal(item.attributes.get('data-testid'), 'row')
    assert.equal(item.attributes.get('data-scroll-anchor'), 'false')
    assert.equal(item.attributes.has('data-message-id'), false)
    let jump = one(html, 'message-scroller-button')
    assert.equal(jump.attributes.get('data-variant'), 'outline')
    assert.equal(jump.attributes.get('aria-label'), 'Newest messages')
    assert.equal(jump.attributes.get('type'), 'submit')
  })

  it('keeps the viewport out of the tab order only when the caller asks', async () => {
    let html = await renderToString(<Transcript viewport={{ tabIndex: -1, role: 'group' }} />)

    assert.equal(one(html, 'message-scroller-viewport').attributes.get('tabindex'), '-1')
    assert.equal(one(html, 'message-scroller-viewport').attributes.get('role'), 'group')
  })

  it('gives the helpers an empty state on the server', async () => {
    function Status(handle: Handle) {
      return () => {
        let scroller = getMessageScroller(handle)
        let { start, end } = watchMessageScrollerScrollable(handle)
        let { currentAnchorId, visibleMessageIds } = watchMessageScrollerVisibility(handle)
        return (
          <output>
            {String(start)} {String(end)} {String(currentAnchorId)} {visibleMessageIds.length}{' '}
            {typeof scroller.scrollToMessage}
          </output>
        )
      }
    }

    let html = await renderToString(
      <messageScroller.Context>
        <Status />
      </messageScroller.Context>,
    )

    assert.match(html, /<output>false false null 0 function<\/output>/)
  })

  it('fails the render when a helper is outside messageScroller.Context', async () => {
    function Orphan(handle: Handle) {
      return () => {
        getMessageScroller(handle)
        return null
      }
    }
    await assert.rejects(renderToString(<Orphan />), /getMessageScroller must sit inside messageScroller.Context/)
  })
})
