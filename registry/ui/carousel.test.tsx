import { Fragment } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  autoplayRuns,
  carousel,
  carouselKeyStep,
  carouselSnaps,
  defaultCarouselMessages,
  nearestSnap,
  stepSnap,
} from './carousel.tsx'

type Attributes = Map<string, string>

/** Reads every opening tag's attributes, in document order, without the style tags css() adds. */
function tags(html: string) {
  let body = html.replace(/<style[^>]*>[\s\S]*?<\/style>/g, '')
  return [...body.matchAll(/<([a-z][\w-]*)(\s[^>]*)?>/g)].map(([, name, source = '']) => {
    let attributes: Attributes = new Map(
      [...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, key, value]) => [key, value ?? '']),
    )
    return { name, attributes }
  })
}

function slots(html: string, slot: string) {
  return tags(html)
    .filter((tag) => tag.attributes.get('data-slot') === slot)
    .map((tag) => tag.attributes)
}

function only(html: string, slot: string) {
  let found = slots(html, slot)
  assert.equal(found.length, 1, `expected one ${slot}`)
  return found[0] as Attributes
}

const slide = (start: number, size: number) => ({ start, size })

describe('carouselSnaps', () => {
  it('snaps each full-width slide to its own start', () => {
    let snaps = carouselSnaps([slide(0, 300), slide(316, 300), slide(632, 300)], 300, 632, 'start')

    assert.deepEqual(snaps, [
      { position: 0, slides: [0] },
      { position: 316, slides: [1] },
      { position: 632, slides: [2] },
    ])
  })

  it('merges the slides that the end of the scroll range reaches together, with several slides in view', () => {
    let slides = [0, 110, 220, 330, 440].map((start) => slide(start, 100))

    assert.deepEqual(carouselSnaps(slides, 320, 220, 'start'), [
      { position: 0, slides: [0] },
      { position: 110, slides: [1] },
      { position: 220, slides: [2, 3, 4] },
    ])
    assert.deepEqual(carouselSnaps(slides, 320, 220, 'center'), [
      { position: 0, slides: [0, 1] },
      { position: 110, slides: [2] },
      { position: 220, slides: [3, 4] },
    ])
    assert.deepEqual(carouselSnaps(slides, 320, 220, 'end'), [
      { position: 0, slides: [0, 1, 2] },
      { position: 110, slides: [3] },
      { position: 220, slides: [4] },
    ])
  })

  it('gives slides that all fit one snap, and none without slides', () => {
    assert.deepEqual(carouselSnaps([slide(0, 100), slide(110, 100)], 320, 0, 'center'), [
      { position: 0, slides: [0, 1] },
    ])
    assert.deepEqual(carouselSnaps([], 320, 0, 'start'), [])
  })

  it('treats positions less than a pixel apart as one snap', () => {
    let snaps = carouselSnaps([slide(0, 100), slide(219.6, 100), slide(329.6, 100)], 320, 220, 'start')

    assert.deepEqual(snaps, [
      { position: 0, slides: [0] },
      { position: 219.6, slides: [1, 2] },
    ])
  })
})

describe('nearestSnap', () => {
  let snaps = [0, 110, 220].map((position, index) => ({ position, slides: [index] }))

  it('picks the snap closest to a scroll position, the earlier one on a tie', () => {
    assert.equal(nearestSnap(snaps, 0), 0)
    assert.equal(nearestSnap(snaps, 54), 0)
    assert.equal(nearestSnap(snaps, 55), 0)
    assert.equal(nearestSnap(snaps, 56), 1)
    assert.equal(nearestSnap(snaps, 400), 2)
  })

  it('answers 0 without snaps', () => {
    assert.equal(nearestSnap([], 120), 0)
  })
})

describe('stepSnap', () => {
  it('stops at the ends of a bounded carousel', () => {
    assert.equal(stepSnap(0, -1, 3, false), 0)
    assert.equal(stepSnap(1, 1, 3, false), 2)
    assert.equal(stepSnap(2, 1, 3, false), 2)
  })

  it('wraps around the ends of a looping carousel', () => {
    assert.equal(stepSnap(0, -1, 3, true), 2)
    assert.equal(stepSnap(2, 1, 3, true), 0)
    assert.equal(stepSnap(0, 1, 1, true), 0)
  })

  it('keeps index 0 without snaps', () => {
    assert.equal(stepSnap(0, 1, 0, true), 0)
  })
})

describe('carouselKeyStep', () => {
  it('follows the arrows of a horizontal carousel, swapped in right-to-left text', () => {
    assert.equal(carouselKeyStep('ArrowLeft', 'horizontal', 'ltr'), -1)
    assert.equal(carouselKeyStep('ArrowRight', 'horizontal', 'ltr'), 1)
    assert.equal(carouselKeyStep('ArrowLeft', 'horizontal', 'rtl'), 1)
    assert.equal(carouselKeyStep('ArrowRight', 'horizontal', 'rtl'), -1)
    assert.equal(carouselKeyStep('ArrowDown', 'horizontal', 'ltr'), undefined)
  })

  it('follows Up and Down in a vertical carousel, and Left and Right as in a row', () => {
    assert.equal(carouselKeyStep('ArrowUp', 'vertical', 'rtl'), -1)
    assert.equal(carouselKeyStep('ArrowDown', 'vertical', 'ltr'), 1)
    assert.equal(carouselKeyStep('ArrowLeft', 'vertical', 'ltr'), -1)
    assert.equal(carouselKeyStep('ArrowRight', 'vertical', 'ltr'), 1)
    assert.equal(carouselKeyStep('ArrowRight', 'vertical', 'rtl'), -1)
    assert.equal(carouselKeyStep('Enter', 'vertical', 'ltr'), undefined)
  })
})

describe('autoplayRuns', () => {
  let ready = {
    enabled: true,
    playing: true,
    ready: true,
    snapCount: 3,
    hovered: false,
    focused: false,
    hidden: false,
    reducedMotion: false,
  }

  it('runs only while it is on, playing and nothing pauses it', () => {
    assert.equal(autoplayRuns(ready), true)
    for (let key of ['enabled', 'playing', 'ready'] as const)
      assert.equal(autoplayRuns({ ...ready, [key]: false }), false)
    for (let key of ['hovered', 'focused', 'hidden', 'reducedMotion'] as const) {
      assert.equal(autoplayRuns({ ...ready, [key]: true }), false, key)
    }
  })

  it('never runs with a single snap', () => {
    assert.equal(autoplayRuns({ ...ready, snapCount: 1 }), false)
  })
})

describe('defaultCarouselMessages', () => {
  it('names a slide by its position and announces what a change shows', () => {
    assert.equal(defaultCarouselMessages.slide(2, 5), '2 of 5')
    assert.equal(defaultCarouselMessages.selected(2, 2, 5), 'Slide 2 of 5')
    assert.equal(defaultCarouselMessages.selected(2, 4, 5), 'Slides 2 to 4 of 5')
  })
})

function Invoice(handle: Handle<{ number: number }>) {
  return () => <div mix={carousel.item()}>Invoice {handle.props.number}</div>
}

describe('carousel on the server', () => {
  it('renders a named region of slides with their positions, and controls that wait for the browser', async () => {
    let html = await renderToString(
      <carousel.Context>
        <div aria-label="Invoices" mix={carousel.root()}>
          <div mix={carousel.content()}>
            <div mix={carousel.item()}>One</div>
            <div mix={carousel.item()}>Two</div>
            <div mix={carousel.item()}>Three</div>
          </div>
          <button mix={carousel.previous()} />
          <button mix={carousel.next()} />
        </div>
      </carousel.Context>,
    )

    let root = only(html, 'carousel')
    assert.equal(root.get('role'), 'region')
    assert.equal(root.get('aria-roledescription'), 'carousel')
    assert.equal(root.get('aria-label'), 'Invoices')
    assert.equal(root.get('data-orientation'), 'horizontal')
    assert.equal(root.has('data-ready'), false)

    // The content scrolls natively and takes keyboard focus, so it works before the script runs.
    let content = only(html, 'carousel-content')
    assert.equal(content.get('tabindex'), '0')
    assert.equal(content.get('data-orientation'), 'horizontal')

    let items = slots(html, 'carousel-item')
    assert.deepEqual(
      items.map((item) => [item.get('role'), item.get('aria-roledescription'), item.get('aria-label')]),
      [
        ['group', 'slide', '1 of 3'],
        ['group', 'slide', '2 of 3'],
        ['group', 'slide', '3 of 3'],
      ],
    )

    let previous = only(html, 'carousel-previous')
    let next = only(html, 'carousel-next')
    assert.ok(previous.has('disabled'))
    assert.ok(next.has('disabled'))
    assert.equal(previous.get('type'), 'button')
    assert.equal(previous.get('aria-label'), 'Previous slide')
    assert.equal(next.get('aria-label'), 'Next slide')

    // The live region joins the root once it runs: the server's page has nothing to announce.
    assert.equal(slots(html, 'carousel-status').length, 0)
  })

  it('counts slides from arrays, fragments and components that render an item', async () => {
    let html = await renderToString(
      <carousel.Context>
        <div aria-labelledby="heading" mix={carousel.root()}>
          <div mix={carousel.content()}>
            {[1, 2].map((number) => (
              <div key={number} mix={carousel.item()}>
                Invoice {number}
              </div>
            ))}
            <Fragment>
              <Invoice number={3} />
            </Fragment>
            <div aria-label="Summary" mix={carousel.item()}>
              All invoices
            </div>
          </div>
        </div>
      </carousel.Context>,
    )

    assert.equal(only(html, 'carousel').get('aria-labelledby'), 'heading')
    assert.deepEqual(
      slots(html, 'carousel-item').map((item) => item.get('aria-label')),
      ['1 of 4', '2 of 4', '3 of 4', 'Summary'],
    )
  })

  it('names the slides of content your own component renders, from the count you give it', async () => {
    function SlideList(handle: Handle<{ count?: number }>) {
      return () => (
        <div mix={carousel.content({ count: handle.props.count })}>
          <div mix={carousel.item()}>One</div>
          <div mix={carousel.item()}>Two</div>
        </div>
      )
    }
    let names = async (list: RemixNode) =>
      slots(
        await renderToString(
          <carousel.Context>
            <div aria-label="Invoices" mix={carousel.root()}>
              {list}
            </div>
          </carousel.Context>,
        ),
        'carousel-item',
      ).map((item) => item.get('aria-label'))

    assert.deepEqual(await names(<SlideList count={2} />), ['1 of 2', '2 of 2'])
    // The Context can't see inside a component, so without a count the names wait for the browser.
    assert.deepEqual(await names(<SlideList />), [undefined, undefined])
  })

  it('keeps the counts of nested carousels apart', async () => {
    let html = await renderToString(
      <carousel.Context>
        <div aria-label="Outer" mix={carousel.root()}>
          <div mix={carousel.content()}>
            <div mix={carousel.item()}>
              <carousel.Context>
                <div aria-label="Inner" mix={carousel.root()}>
                  <div mix={carousel.content()}>
                    <div mix={carousel.item()}>A</div>
                    <div mix={carousel.item()}>B</div>
                    <div mix={carousel.item()}>C</div>
                  </div>
                </div>
              </carousel.Context>
            </div>
            <div mix={carousel.item()}>Two</div>
          </div>
        </div>
      </carousel.Context>,
    )

    assert.deepEqual(
      slots(html, 'carousel-item').map((item) => item.get('aria-label')),
      ['1 of 2', '1 of 3', '2 of 3', '3 of 3', '2 of 2'],
    )
  })

  it('takes the messages for slide names and button names, and leaves a name you give', async () => {
    let html = await renderToString(
      <carousel.Context
        messages={{
          slide: (position, count) => `${position} von ${count}`,
          previous: 'Vorherige Folie',
          next: 'Nächste Folie',
        }}
      >
        <div aria-label="Rechnungen" dir="ltr" lang="de" mix={carousel.root()}>
          <div mix={carousel.content()}>
            <div mix={carousel.item()}>Eins</div>
            <div mix={carousel.item()}>Zwei</div>
          </div>
          <button mix={carousel.previous()} />
          <button aria-label="Weiter" mix={carousel.next()} />
        </div>
      </carousel.Context>,
    )

    assert.deepEqual(
      slots(html, 'carousel-item').map((item) => item.get('aria-label')),
      ['1 von 2', '2 von 2'],
    )
    assert.equal(only(html, 'carousel-previous').get('aria-label'), 'Vorherige Folie')
    assert.equal(only(html, 'carousel-next').get('aria-label'), 'Weiter')
  })

  it('marks every part with the orientation and each slide with its alignment', async () => {
    let html = await renderToString(
      <carousel.Context orientation="vertical" align="start">
        <div aria-label="Reminders" mix={carousel.root()}>
          <div mix={carousel.content()}>
            <div mix={carousel.item()}>One</div>
          </div>
          <button mix={carousel.previous()} />
          <button mix={carousel.next()} />
        </div>
      </carousel.Context>,
    )

    for (let slot of ['carousel', 'carousel-content', 'carousel-item', 'carousel-previous', 'carousel-next']) {
      assert.equal(only(html, slot).get('data-orientation'), 'vertical', slot)
    }
    assert.equal(only(html, 'carousel-item').get('data-align'), 'start')
  })

  it('aligns slides in the center by default, as Embla does', async () => {
    let html = await renderToString(
      <carousel.Context>
        <div aria-label="Reminders" mix={carousel.root()}>
          <div mix={carousel.content()}>
            <div mix={carousel.item()}>One</div>
          </div>
        </div>
      </carousel.Context>,
    )

    assert.equal(only(html, 'carousel-item').get('data-align'), 'center')
  })

  it("keeps the caller's own attributes on the elements it renders", async () => {
    let html = await renderToString(
      <carousel.Context>
        <section id="invoices" aria-label="Invoices" class="wide" data-test="root" mix={carousel.root()}>
          <div class="track" data-test="content" mix={carousel.content()}>
            <div id="first" data-test="item" mix={carousel.item()}>
              One
            </div>
          </div>
        </section>
      </carousel.Context>,
    )

    let root = only(html, 'carousel')
    assert.equal(root.get('id'), 'invoices')
    assert.equal(root.get('data-test'), 'root')
    assert.ok(root.get('class')?.split(' ').includes('wide'))

    let content = only(html, 'carousel-content')
    assert.equal(content.get('data-test'), 'content')
    assert.ok(content.get('class')?.split(' ').includes('track'))
    assert.ok(html.includes('<div'))

    let item = only(html, 'carousel-item')
    assert.equal(item.get('id'), 'first')
    assert.equal(item.get('data-test'), 'item')
  })

  it('renders the autoplay toggle disabled and named until the browser runs it', async () => {
    let html = await renderToString(
      <carousel.Context autoplay>
        <div aria-label="Offers" mix={carousel.root()}>
          <div mix={carousel.content()}>
            <div mix={carousel.item()}>One</div>
            <div mix={carousel.item()}>Two</div>
          </div>
          <button mix={carousel.autoplayToggle()} />
        </div>
      </carousel.Context>,
    )

    let toggle = only(html, 'carousel-autoplay-toggle')
    assert.ok(toggle.has('disabled'))
    assert.equal(toggle.get('type'), 'button')
    assert.equal(toggle.get('aria-label'), 'Stop slide rotation')
    assert.equal(toggle.get('data-state'), 'playing')
    assert.equal(only(html, 'carousel').has('data-autoplay'), false)
  })

  it('renders no slides or snaps for empty content', async () => {
    let html = await renderToString(
      <carousel.Context>
        <div aria-label="Nothing yet" mix={carousel.root()}>
          <div mix={carousel.content()}>{null}</div>
        </div>
      </carousel.Context>,
    )

    assert.equal(slots(html, 'carousel-item').length, 0)
    assert.equal(only(html, 'carousel-content').get('tabindex'), '0')
  })
})
