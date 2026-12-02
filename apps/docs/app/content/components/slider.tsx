import * as examples from '../../../../../registry/examples/slider-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'slider',
  keywords: ['range', 'range slider', 'volume', 'price', 'thumb', 'SliderRoot'],
  usage: `import { Slider } from '#remixcn/ui/slider.tsx'

<Slider aria-label="Volume" defaultValue={50} />
<Slider name="price" thumbLabels={['Minimum price', 'Maximum price']} defaultValue={[200, 800]} max={1000} step={10} />`,
  usageNotes: () => (
    <P>
      In server-rendered UI, render <Code>Slider</Code>: it's a client entry and hydrates by itself. Inside a component
      that already hydrates, render <Code>SliderRoot</Code>, which takes mixins such as <Code>onSliderChange()</Code>.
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
        Each thumb is a native range input with its value and range. Name a single thumb with <Code>aria-label</Code>,
        and each thumb of a range with <Code>thumbLabels</Code>.
      </li>
      <li>
        A press on the track moves the nearest thumb there and focuses it. A drag keeps going outside the track, and a
        canceled one puts the thumb back.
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
      script runs; the filled range stays where the server drew it, and a press on the track moves nothing. Once it
      runs, the slider takes over the values the user set.
    </P>
  ),
})
