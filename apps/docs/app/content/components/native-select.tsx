import * as examples from '../../../../../registry/examples/native-select-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'native-select',
  keywords: ['select', 'dropdown', 'option', 'optgroup', 'picker', 'form'],
  usage: `import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from '#remixcn/ui/native-select.tsx'

<NativeSelect id="country" name="country" defaultValue="ch">
  <NativeSelectOption value="at">Austria</NativeSelectOption>
  <NativeSelectOption value="ch">Switzerland</NativeSelectOption>
</NativeSelect>`,
  usageNotes: () => (
    <P>
      Remix's server writes no selected option for a <Code>{'<select>'}</Code>'s value. NativeSelect writes it on the
      options, so the page shows the right choice before any script runs. For a styled list with search, see{' '}
      <A to="docs/components/select/">Select</A> and <A to="docs/components/combobox/">Combobox</A>.
    </P>
  ),
  examples: { module: examples },
  keyboard: [['Tab, arrows, letters', 'The browser’s own select keys.']],
  accessibility: () => (
    <List>
      <li>It's the native control, with the platform's own list on phones and screen readers.</li>
      <li>
        Mark an error with <Code>aria-invalid</Code> and name it in <Code>aria-describedby</Code>. The chevron takes no
        clicks and mirrors in right-to-left text.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      It submits, validates and resets natively. A choice made before hydration stays, and a controlled value returns
      when its owner declines a change. <Code>multiple</Code> shows a list box without the chevron.
    </P>
  ),
  withoutJavaScript: () => <P>NativeSelect needs no script: the server writes the selected option.</P>,
})
