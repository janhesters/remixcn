import * as examples from '../../../../../registry/examples/input-group-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'input-group',
  keywords: ['addon', 'prefix', 'suffix', 'input', 'search', 'icon', 'button'],
  usage: `import { inputGroup } from '#remixcn/ui/input-group.tsx'

<div mix={inputGroup()}>
  <input id="website" name="website" placeholder="acme.example" mix={inputGroup.control()} />
  <div mix={inputGroup.addon()}>
    <span mix={inputGroup.text()}>https://</span>
  </div>
  <div mix={inputGroup.addon({ align: 'inline-end' })}>
    <button type="submit" mix={inputGroup.button()}>Check</button>
  </div>
</div>`,
  usageNotes: () => (
    <P>
      Keyboard focus and screen readers follow the order you write the parts in; <Code>align</Code> moves only the look.
      Add <Code>data-slot="input-group-control"</Code> to your own control, such as a native select, so the group draws
      its ring and a press on the group or an addon focuses it.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, the four alignments, then Icon to RTL. RemixCN's own examples follow.
    lead: 'InputGroupDemo',
    order: [
      'InputGroupInlineStart',
      'InputGroupInlineEnd',
      'InputGroupBlockStart',
      'InputGroupBlockEnd',
      'InputGroupIcon',
      'InputGroupTextAddons',
      'InputGroupButtons',
      'InputGroupKbd',
      'InputGroupDropdown',
      'InputGroupSpinner',
      'InputGroupCodeEditor',
      'InputGroupCustom',
      'InputGroupRtl',
    ],
    module: examples,
    titles: {
      InputGroupInlineStart: 'inline-start',
      InputGroupInlineEnd: 'inline-end',
      InputGroupBlockStart: 'block-start',
      InputGroupBlockEnd: 'block-end',
      InputGroupTextAddons: 'Text',
      InputGroupButtons: 'Button',
      InputGroupCodeEditor: 'Textarea',
      InputGroupCustom: 'Custom Input',
      InputGroupRtl: 'RTL',
    },
    widths: {
      InputGroupDemo: '20rem',
      ...Object.fromEntries(
        [
          'InputGroupInlineStart',
          'InputGroupInlineEnd',
          'InputGroupBlockStart',
          'InputGroupBlockEnd',
          'InputGroupIcon',
          'InputGroupTextAddons',
          'InputGroupButtons',
          'InputGroupKbd',
          'InputGroupDropdown',
          'InputGroupSpinner',
          'InputGroupCustom',
          'InputGroupRtl',
        ].map((name) => [name, '24rem']),
      ),
      InputGroupCodeEditor: '28rem',
    },
    props: { InputGroupInCard: { action: '/invoices' }, InputGroupSearchForm: { action: '/search' } },
  },
  keyboard: [['Tab', 'Moves through the control and the addons’ buttons in the order they’re written.']],
  accessibility: () => (
    <List>
      <li>
        Set <Code>aria-invalid</Code> and <Code>aria-describedby</Code> on the control, as on a plain Input.
      </li>
      <li>A press on the group or an addon's text focuses the control; a press on its buttons doesn't.</li>
      <li>
        Hide addon text that repeats the control's label with <Code>aria-hidden="true"</Code>, or name the addon.
      </li>
      <li>The ring and border are on the group, also in forced colors.</li>
    </List>
  ),
  forms: () => (
    <P>
      The group adds no form of its own. Its buttons are <Code>type="button"</Code> unless you say otherwise, and Enter
      and submit buttons send their form.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The control, its addons and form submission work before any script runs. Buttons that copy, count or clear need
      your client entry.
    </P>
  ),
})
