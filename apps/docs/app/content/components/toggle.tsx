import * as examples from '../../../../../registry/examples/toggle-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'toggle',
  keywords: ['pressed', 'toggle button', 'bold', 'formatting', 'aria-pressed', 'toggleStyles', 'onToggleChange'],
  usage: `import { onToggleChange, toggle } from '#remixcn/ui/toggle.tsx'

<button
  aria-label="Bold"
  mix={[toggle({ defaultPressed: true, variant: 'outline' }), onToggleChange((event) => setBold(event.pressed))]}
>
  <BoldIcon />
</button>`,
  usageNotes: () => (
    <>
      <P>
        <Code>toggle()</Code> makes the button you render a toggle. It handles presses, so render the button inside a
        client entry of your app. <Code>pressed</Code> makes it controlled: it changes only when its owner renders the
        new value.
      </P>
      <P>
        Remix UI also has a <Code>toggle()</Code>, which makes a switch. This one is Base UI's Toggle: a button with{' '}
        <Code>aria-pressed</Code>, not a <Code>role="switch"</Code>. For an on and off setting in a form, use Switch.
      </P>
    </>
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
        Your <Code>{'<button>'}</Code> gets <Code>type="button"</Code> and <Code>aria-pressed="true"</Code> or{' '}
        <Code>"false"</Code>, also in the server's HTML. Name an icon-only toggle with <Code>aria-label</Code>.
      </li>
      <li>
        A pressed toggle has the muted background, as in shadcn. Readers who ask for more contrast also get a bar along
        its bottom edge, and forced colors draw a thick highlight border there.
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
