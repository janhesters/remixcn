import * as examples from '../../../../../registry/examples/toggle-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'toggle',
  keywords: ['pressed', 'toggle button', 'bold', 'formatting', 'aria-pressed', 'toggleStyles'],
  usage: `import { on } from 'remix/component'
import { Toggle, toggleChangeType } from '#remixcn/ui/toggle.tsx'

<Toggle aria-label="Bold" mix={on(toggleChangeType, (event) => setBold(event.pressed))}>
  <BoldIcon />
</Toggle>`,
  usageNotes: () => (
    <P>
      Toggle handles presses, so render it inside a client entry of your app. It isn't an entry itself, so it can take
      your mixins. <Code>pressed</Code> makes it controlled: it changes only when its owner renders the new value.
    </P>
  ),
  examples: {
    // Base UI's demo leads, then its examples in its order, then RemixCN's own (#242).
    lead: 'ToggleDemo',
    module: examples,
    titles: { ToggleRtl: 'Right to left' },
    descriptions: {
      ToggleBasic: 'Icon toggles for bold, italic and underline, bold pressed from the start.',
      ToggleOutline: 'Outline toggles with an icon and a label.',
      ToggleSizes: 'The small, default and large sizes.',
      ToggleDisabled: 'A disabled toggle in each variant.',
      ToggleWithIcon: 'Toggles with an icon before their label, pressed and not.',
    },
  },
  keyboard: [
    ['Tab', 'Moves focus to the toggle.'],
    ['Enter, Space', 'Presses or releases it.'],
  ],
  accessibility: () => (
    <List>
      <li>
        A <Code>{'<button type="button">'}</Code> with <Code>aria-pressed="true"</Code> or <Code>"false"</Code>.
      </li>
      <li>
        A pressed toggle shows a bar along its bottom edge besides the muted background, so the state doesn't rest on
        color. In forced colors the bar is a thick highlight border.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      A toggle never submits a form and adds no value to it. To send its state, render a hidden input from the pressed
      state.
    </P>
  ),
  withoutJavaScript: () => (
    <P>Before the browser runs it, a toggle shows its server-rendered pressed state but doesn't change it.</P>
  ),
})
