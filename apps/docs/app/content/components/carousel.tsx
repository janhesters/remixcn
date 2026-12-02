import * as examples from '../../../../../registry/examples/carousel-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'carousel',
  keywords: ['slider', 'slides', 'gallery', 'scroll snap', 'autoplay', 'embla', 'swipe'],
  usage: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '#remixcn/ui/carousel.tsx'

<Carousel aria-label="Featured invoices">
  <CarouselContent>
    <CarouselItem>…</CarouselItem>
    <CarouselItem>…</CarouselItem>
    <CarouselItem>…</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
  usageNotes: () => (
    <>
      <P>
        The slides sit in a native scroll container with CSS scroll snapping. In the browser, inside your client entry,
        Carousel measures the snap positions, turns the buttons on, hides the scrollbar, and adds the keys, the mouse
        drag, autoplay and the announcements.
      </P>
      <P>
        Set <Code>--carousel-slides</Code> for the slides that fit the view, <Code>--carousel-gap</Code> for the space
        between them, or <Code>--carousel-item-size</Code> for one size, in place of shadcn's basis classes and negative
        margins. A part of yours reads <Code>handle.context.get(Carousel)</Code> in place of <Code>useCarousel()</Code>.
      </P>
    </>
  ),
  examples: { fill: true, module: examples },
  keyboard: [
    ['Arrow Left, Arrow Right', 'One snap back or on in a horizontal carousel, swapped in right-to-left text.'],
    ['Arrow Up, Arrow Down', 'One snap back or on in a vertical carousel.'],
    ['Tab', 'Every slide stays in the tab order; focus in a slide out of view scrolls it in and selects it.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Carousel is a region with <Code>aria-roledescription="carousel"</Code>, and it needs <Code>aria-label</Code> or{' '}
        <Code>aria-labelledby</Code>; the type asks for one. Each slide is a group named by its position, such as “2 of
        5”, counted on the server.
      </li>
      <li>
        After a change you make, a live region says “Slide 2 of 5” once the scroll stops. Autoplay says nothing, so a
        screen reader isn't interrupted.
      </li>
      <li>
        The arrow keys stay with fields and widgets inside a slide that use them, and keys with a modifier stay the
        browser's.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The slides scroll natively with the scrollbar, touch, a trackpad and the keyboard, and stop at each slide. The
      buttons and the autoplay toggle render natively disabled, and nothing rotates.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Autoplay is off unless you pass <Code>autoplay</Code>. It pauses while a mouse is over the carousel, while focus
        is inside, while the page is hidden, and while reduced motion is preferred.
      </li>
      <li>
        <Code>loop</Code> scrolls back across the slides from the last to the first. A touch or wheel scroll still stops
        at the ends, since native scrolling can't move slides around as Embla does.
      </li>
      <li>
        Slides that come, go or change size are measured again, and the selected one stays in view. Removing the
        carousel removes its listeners, observers and timers.
      </li>
    </List>
  ),
  replaces: [
    [
      'embla-carousel-react',
      'Native scroll snapping, with Carousel’s own keys, drag, autoplay and a typed API through context.',
    ],
  ],
  related: ['scroll-area', 'button', 'card'],
})
