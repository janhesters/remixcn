import * as examples from '../../../../../registry/examples/native-select-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'native-select',
  keywords: ['select', 'dropdown', 'option', 'optgroup', 'picker', 'form'],
  usage: `import { nativeSelect } from '#remixcn/ui/native-select.tsx'

<select id="country" name="country" mix={nativeSelect()}>
  <option value="at">Austria</option>
  <option value="ch" mix={nativeSelect.option({ selected: true })}>
    Switzerland
  </option>
</select>`,
  usageNotes: () => (
    <P>
      Your <Code>{'<option>'}</Code> and <Code>{'<optgroup>'}</Code> elements stay plain. Mark the option a form starts
      on with <Code>nativeSelect.option({'{ selected: true }'})</Code>: the page shows and submits it before any script
      runs, and a form reset returns to it, on every Remix 3 release. For a choice its owner controls, pass{' '}
      <Code>value</Code> on the select. For a styled list with search, see <A to="docs/components/select/">Select</A>{' '}
      and <A to="docs/components/combobox/">Combobox</A>.
    </P>
  ),
  examples: { module: examples },
  keyboard: [['Tab, arrows, letters', 'The browser’s own select keys.']],
  accessibility: () => (
    <List>
      <li>It's the native control, with the platform's own list on phones and screen readers.</li>
      <li>
        Mark an error with <Code>aria-invalid</Code>, which <Code>nativeSelect()</Code> writes as the string Remix 3
        needs, and name it in <Code>aria-describedby</Code>. The chevron is part of the select's background, so it takes
        no clicks of its own and mirrors in right-to-left text. In forced colors, the browser draws its own arrow.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      It submits, validates and resets natively, and a disabled <Code>{'<optgroup>'}</Code> disables its options. A
      choice made before the script runs stays, and once it runs, a new starting option, such as the one a refused form
      sent, becomes what a reset returns to. A controlled <Code>value</Code> shows the owner's choice once the script
      runs, and comes back when the owner declines a change. <Code>multiple</Code> shows a list box without the chevron.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      It needs no script: the browser shows the option <Code>nativeSelect.option()</Code> marks, and submits and resets
      it.
    </P>
  ),
})
