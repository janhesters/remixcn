import * as examples from '../../../../../registry/examples/slider-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'slider',
  keywords: ['range', 'range slider', 'volume', 'price', 'thumb', 'mixin', 'onSliderChange'],
  usage: `import { slider } from '#remixcn/ui/slider.tsx'

<slider.Context defaultValue={[200, 800]} max={1000} step={10}>
  <div aria-label="Price range" mix={slider.root()}>
    <div mix={slider.track()}>
      <div mix={slider.range()} />
    </div>
    <input type="range" name="price" aria-label="Minimum price" mix={slider.thumb(0)} />
    <input type="range" name="price" aria-label="Maximum price" mix={slider.thumb(1)} />
  </div>
</slider.Context>`,
  usageNotes: () => (
    <P>
      You render each element and mix in its role, one <Code>{'<input type="range">'}</Code> per value.{' '}
      <Code>slider.Context</Code> holds the values, and its parts run in the browser inside your own client entry, where{' '}
      <Code>onSliderChange()</Code> on the root or an ancestor hears each change.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['SliderRange', 'SliderMultiple', 'SliderVertical', 'SliderControlled', 'SliderDisabled', 'SliderRtl'],
    fill: true,
    module: examples,
    props: { SliderPriceForm: { action: '/products' } },
  },
  keyboard: [
    ['Arrow Right, Arrow Up', 'One step up. In right-to-left text, Arrow Right moves down.'],
    ['Arrow Left, Arrow Down', 'One step down. In right-to-left text, Arrow Left moves up.'],
    ['Shift with an arrow, Page Up, Page Down', 'One large step.'],
    ['Home, End', 'To the lowest or highest value the thumb may take.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each thumb is your native range input with its value and range. Give each one its name, such as{' '}
        <Code>aria-label</Code>. A root of several thumbs that you name becomes a group.
      </li>
      <li>
        A press on or just beside a thumb takes it where it is, and a press on the track moves the nearest thumb there.
        A drag keeps going outside the track, and a canceled one puts the thumb back. A finger on a thumb or the track
        drags at any angle, and the page still scrolls from beside them.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      Each thumb submits its value under <Code>name</Code>, and a reset restores <Code>defaultValue</Code>. Without
      JavaScript the thumbs of a range can pass each other, so sort or check them on the server, for example with{' '}
      <Code>normalizeSliderValues</Code>.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders one native range input per thumb. Keys, dragging a thumb, forms and reset work before any
      script runs; the filled range stays where the server drew it, and a press on the track moves nothing. Once it runs
      inside your client entry, the slider takes over the values the user set.
    </P>
  ),
})
