import * as examples from '../../../../../registry/examples/combobox-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'combobox',
  keywords: ['autocomplete', 'typeahead', 'search', 'filter', 'chips', 'multiple', 'async'],
  usage: `import { field } from '#remixcn/ui/field.tsx'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '#remixcn/ui/combobox.tsx'

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']

<div mix={field()}>
  <label for="framework" mix={field.label()}>Framework</label>
  <Combobox name="framework" items={frameworks}>
    <ComboboxInput id="framework" placeholder="Select a framework" />
    <ComboboxContent>
      <ComboboxEmpty>No items found.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</div>`,
  usageNotes: () => (
    <P>
      The input's text is a search, never a value: typing filters <Code>items</Code>, and choosing an item writes its
      label into the input. The parts run in the browser inside your client entry, so put the combobox in a component
      you mark with <Code>clientEntry(...)</Code>. Combobox sends no request of its own: to load results, use{' '}
      <Code>onInputValueChange</Code> and its signal, as the async example does. For a fixed list without a search, use{' '}
      <A to="docs/components/select/">Select</A>.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: [
      'ComboboxMultiple',
      'ComboboxWithClear',
      'ComboboxWithGroups',
      'ComboboxWithCustomItems',
      'ComboboxInvalid',
      'ComboboxDisabled',
      'ComboboxAutoHighlight',
      'ComboboxInPopup',
      'ComboboxInputAddon',
      'ComboboxRtl',
    ],
    // As wide as the docs' examples, which fill their preview up to a maximum width.
    widths: { ComboboxMultiple: '20rem', ComboboxInPopup: '16rem', ComboboxRtl: '20rem' },
    // Groups took in the example with groups and a separator, so its earlier link lands on Groups (#249).
    anchors: { ComboboxWithGroups: ['example-with-groups-and-separator'] },
    module: examples,
  },
  keyboard: [
    ['Typing', 'Opens the list and filters it.'],
    ['Arrow Down, Arrow Up', 'Open the list, or move the highlight. With loopFocus, the highlight passes the input.'],
    ['Alt+Arrow Down', 'Opens the list without a highlight.'],
    ['Enter', 'Chooses the highlighted item. Without one, the list closes and the form may submit.'],
    ['Escape', 'Closes the list. On a closed combobox, clears the value and the text.'],
    ['Tab, Shift+Tab', 'Close the list and move on.'],
    ['Backspace in an empty input', 'Removes the last chip of a multiple combobox.'],
    ['Arrow Left, Arrow Right', 'Move between the chips and back to the input, mirrored in right-to-left text.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Focus stays in the input, an editable combobox with list autocomplete, and <Code>aria-activedescendant</Code>{' '}
        points at the highlighted item, as the WAI-ARIA Authoring Practices describe.
      </li>
      <li>
        The control's <Code>id</Code>, <Code>aria-label</Code>, <Code>aria-describedby</Code> and{' '}
        <Code>aria-invalid</Code> go to whichever control shows, so a <Code>{'<label for>'}</Code> names both the native
        select and the input.
      </li>
      <li>Keys during an input method composition belong to it: the search waits for the committed text.</li>
    </List>
  ),
  forms: () => (
    <P>
      Give <Code>Combobox</Code> a <Code>name</Code>, and the form gets the chosen values from a native select, in the
      order they were chosen. A required combobox without a choice blocks the form, before and after the script runs. A{' '}
      <Code>name</Code> on <Code>ComboboxInput</Code> sends the text too, but only once the script runs, so prefer it on{' '}
      <Code>Combobox</Code>.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders a native <Code>{'<select>'}</Code>, or <Code>{'<select multiple>'}</Code>, with an option for
      every item of <Code>items</Code> and the chosen options selected. The input, the chips and the trigger wait
      hidden. Without JavaScript, and while the script loads, that select is the control. A choice made in it before the
      script runs becomes the value. Results you load as the user types need the script.
    </P>
  ),
})
