import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'

import { carousel, onCarouselSelect } from '#remixcn/ui/carousel.tsx'
import type { CarouselApi } from '#remixcn/ui/carousel.tsx'

// Carousels that registry/ui/carousel.test.browser.tsx imports into a frame of
// its own with test/frame.ts, so resizing the frame resizes their window.

export interface FramedCarousel {
  container: HTMLElement
  /** The carousel's API, once it ran. */
  api(): CarouselApi | undefined
  /** The index of every select event, in order. */
  events: number[]
  cleanup(): void
}

function mount(node: (props: { setApi: (api: CarouselApi) => void; events: number[] }) => RemixNode): FramedCarousel {
  let api: CarouselApi | undefined
  let events: number[] = []
  let { container, cleanup } = render(node({ setApi: (value) => (api = value), events }))
  return { container, api: () => api, events, cleanup }
}

/** Five slides in a carousel half the window wide, with the 1rem gap. */
export function mountHalfWindowCarousel() {
  return mount(({ setApi, events }) => (
    <div mix={css({ '--spacing': '0.25rem', width: '50vw' })}>
      <carousel.Context setApi={setApi}>
        <div aria-label="Invoices" mix={[carousel.root(), onCarouselSelect((event) => void events.push(event.index))]}>
          <div mix={carousel.content()}>
            {[1, 2, 3, 4, 5].map((number) => (
              <div key={number} mix={carousel.item()}>
                {number}
              </div>
            ))}
          </div>
        </div>
      </carousel.Context>
    </div>
  ))
}

/**
 * Three 90px slides in a 300px carousel without a gap, whose content widens its
 * gap to 30px in a window 500px wide or narrower.
 */
export function mountNarrowWindowGapCarousel() {
  return mount(({ setApi }) => (
    <div mix={css({ '--spacing': '0.25rem', width: '300px', fontSize: '16px' })}>
      <carousel.Context align="start" setApi={setApi}>
        <div
          aria-label="Invoices"
          mix={[carousel.root(), css({ '--carousel-item-size': '90px', '--carousel-gap': '0px' })]}
        >
          <div mix={[carousel.content(), css({ '@media (max-width: 500px)': { gap: '30px' } })]}>
            {[1, 2, 3].map((number) => (
              <div key={number} mix={carousel.item()}>
                {number}
              </div>
            ))}
          </div>
          <button mix={carousel.next()}>Next</button>
        </div>
      </carousel.Context>
    </div>
  ))
}
