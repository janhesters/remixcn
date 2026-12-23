import * as examples from '../../../../../registry/examples/combobox-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'combobox',
  keywords: ['autocomplete', 'typeahead', 'search', 'filter', 'chips', 'multiple', 'async'],
  usage: `import { combobox, onComboboxChange } from '#remixcn/ui/combobox.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']

<div mix={field()}>
  <label for="framework" mix={field.label()}>Framework</label>
  <combobox.Context name="framework" items={frameworks}>
    <div mix={[inputGroup(), combobox.box(), onComboboxChange((event) => console.log(event.value))]}>
      <input id="framework" placeholder="Select a framework" mix={[inputGroup.control(), combobox.input()]} />
      <div mix={inputGroup.addon({ align: 'inline-end' })}>
        <button aria-label="Show suggestions" mix={combobox.toggle()} />
      </div>
    </div>
    <combobox.Portal>
      <div mix={combobox.content()}>
        <div mix={combobox.empty()}>No items found.</div>
        <div mix={combobox.list()}>
          {frameworks.map((framework) => (
            <div key={framework} mix={combobox.item(framework)}>{framework}</div>
          ))}
        </div>
        <div mix={combobox.status()} />
      </div>
    </combobox.Portal>
    <select mix={combobox.hiddenInput()}>
      <combobox.Options />
    </select>
  </combobox.Context>
</div>`,
  usageNotes: () => (
    <>
      <P>
        You render every element and give it its role with a mixin: <Code>combobox.input()</Code> on a text input,{' '}
        <Code>combobox.content()</Code> on the popup and <Code>combobox.item()</Code> on each item.{' '}
        <Code>combobox.Context</Code> holds the items, the value and the open state, and renders nothing. Render every
        item: those that don't match the search hide. Render the native <Code>{'<select>'}</Code> with{' '}
        <Code>combobox.hiddenInput()</Code> and <Code>{'<combobox.Options />'}</Code> last: it holds the form value, and
        is the control until the script runs.
      </P>
      <P>
        The input's text is a search, never a value: choosing an item writes its label into the input.{' '}
        <Code>onComboboxChange()</Code> hears each proposed value and <Code>onComboboxInputChange()</Code> each new
        text, on the input or an element around it. <Code>onComboboxOpenChange()</Code> goes on the popup. All three can
        cancel the change. The behavior runs inside your client entry, so put the combobox in a component you mark with{' '}
        <Code>clientEntry(...)</Code>.
      </P>
      <P>
        Combobox sends no request of its own: to load results, listen for <Code>onComboboxInputChange()</Code> and pass
        the event's <Code>signal</Code> to your request, as the async example does. For a fixed list without a search,
        use <A to="docs/components/select/">Select</A>.
      </P>
    </>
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
    ['Enter', 'Chooses the highlighted item. Without one, the list closes and the form may submit.'],
    ['Escape', 'Closes the list. On a closed combobox, clears the value and the text.'],
    ['Home, End', "Move the caret. In a popup's search, highlight the first or the last item."],
    ['Tab, Shift+Tab', 'Close the list and move on.'],
    ['Backspace in an empty input', 'Removes the last chip of a multiple combobox.'],
    ['Arrow Left, Arrow Right', 'Move between the chips and back to the input, mirrored in right-to-left text.'],
    [
      'Arrow Down, Arrow Up on the chevron a tap left focus on',
      'Open the list and go on in the input. Enter and Space open and close it.',
    ],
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
      <li>
        Put one empty element with <Code>combobox.status()</Code> in the popup. It's the live region that says how many
        items match once a search rests, or reads the text of <Code>combobox.empty()</Code>.
      </li>
      <li>
        Name the buttons of <Code>combobox.toggle()</Code> and <Code>combobox.clear()</Code> with{' '}
        <Code>aria-label</Code>. <Code>combobox.chipRemove()</Code> names itself after its item.
      </li>
      <li>Keys during an input method composition belong to it: the search waits for the committed text.</li>
    </List>
  ),
  forms: () => (
    <P>
      Give <Code>combobox.Context</Code> a <Code>name</Code>, and the form gets the chosen values from the native select
      that <Code>combobox.hiddenInput()</Code> gives that name, in the order they were chosen. A required combobox
      without a choice blocks the form, before and after the script runs. A choice dispatches <Code>input</Code> and{' '}
      <Code>change</Code>, so <Code>new FormData(form)</Code> sees it, and a form reset returns to the default value. A{' '}
      <Code>name</Code> on your input sends the text too, but only once the script runs, so prefer it on the Context.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders your native <Code>{'<select>'}</Code>, or a multiple one, with an option for every item of{' '}
      <Code>items</Code> and the chosen options selected, through <Code>{'<combobox.Options />'}</Code>. The input, the
      chips and the trigger wait hidden. Without JavaScript, and while the script loads, that select is the control. A
      choice made in it before the script runs becomes the value. Results you load as the user types need the script.
      Rendered outside a client entry, a combobox stays native.
    </P>
  ),
})
