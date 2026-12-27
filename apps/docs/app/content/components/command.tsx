import * as examples from '../../../../../registry/examples/command-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'command',
  keywords: ['command palette', 'command menu', 'cmdk', 'search', 'filter', 'launcher', 'spotlight'],
  usage: `import { SearchIcon } from '#remixcn/lib/icons.tsx'
import { command, onCommandSelect } from '#remixcn/ui/command.tsx'

<command.Context label="Search commands">
  <div mix={[command.root(), onCommandSelect((event) => run(event.value))]}>
    <div mix={command.inputGroup()}>
      <SearchIcon />
      <input placeholder="Type a command or search…" mix={command.input()} />
    </div>
    <div mix={command.list()}>
      <p mix={command.empty()}>No results found.</p>
      <div mix={command.group({ heading: 'Suggestions' })}>
        <div mix={command.item()}>Calendar</div>
        <div mix={command.item()}>Calculator</div>
      </div>
      <div mix={command.separator()} />
      <div mix={command.group({ heading: 'Settings' })}>
        <div mix={command.item({ keywords: ['account'] })}>
          <span>Profile</span>
          <span mix={command.shortcut()}>⌘P</span>
        </div>
      </div>
    </div>
  </div>
</command.Context>`,
  usageNotes: () => (
    <>
      <P>
        You render each element and mix in its role. <Code>command.Context</Code> holds the search and the highlight
        that its input, list, groups and items share, and renders nothing. An item's value is its text, without its
        shortcut, unless you pass <Code>value</Code>. A group draws its <Code>heading</Code> itself and takes it as its
        name.
      </P>
      <P>
        Nothing runs by itself: Enter or a click on an item sends a <Code>CommandSelectEvent</Code> from it, which{' '}
        <Code>onCommandSelect()</Code> hears on the item or any element around it, and Command adds no global key. A
        click or key handler of yours that comes before the role in <Code>mix</Code> cancels it with{' '}
        <Code>preventDefault()</Code>. <Code>command.shortcut()</Code> is text. The parts run in the browser inside your
        client entry.
      </P>
      <P>
        For a palette, put <Code>command.dialog()</Code> on a <Code>{'<dialog>'}</Code> in a{' '}
        <A to="docs/components/dialog/">Dialog</A> Context, with a title for its name, as the Basic example does. The
        command starts afresh each time the dialog opens.
      </P>
    </>
  ),
  // As wide as the docs' lead and RTL example, which fill their preview up to 24rem.
  examples: { widths: { CommandInline: '24rem', CommandRtl: '24rem' }, module: examples },
  keyboard: [
    ['Arrow Down, Arrow Up', 'The next or previous item, past disabled ones. With loop, they wrap at the ends.'],
    ['Home, End', 'The first or last item. In the input they don’t move the caret, as in cmdk.'],
    ['Ctrl+N or Ctrl+J, Ctrl+P or Ctrl+K', 'Down or up, unless vimBindings is false.'],
    ['Meta+Arrow Down, Meta+Arrow Up', 'The last or first item.'],
    ['Alt+Arrow Down, Alt+Arrow Up', 'The first item of the next or previous group.'],
    ['Enter', 'Selects the highlighted item, with a CommandSelectEvent. It never sends a form around the command.'],
    ['Escape', 'In command.dialog(), closes the dialog and returns focus to its trigger.'],
  ],
  accessibility: () => (
    <List>
      <li>
        <Code>command.input()</Code> makes your native input a combobox. Focus stays in it, and{' '}
        <Code>aria-activedescendant</Code> points at the highlighted option of the listbox. A press on a command before
        the input has focus moves focus to the list, which takes the same keys.
      </li>
      <li>
        Each group is a <Code>role="group"</Code> named by its heading, which it draws for the eye only. While a search
        sorts the list, each option carries <Code>aria-posinset</Code> and <Code>aria-setsize</Code> in the order on
        screen.
      </li>
      <li>The empty state is announced by a status. Keys during an input method composition stay with it.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders every item, nothing highlighted, a hidden empty state and a disabled input, so a page whose
      script never runs shows the commands without promising a search. A palette's <Code>dialog.trigger()</Code> carries
      invoker commands, so in browsers with them the dialog opens before your script runs and its commands show.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Scores run from 0, which hides an item, to 1 for the whole value; a keyword scores a little less than the same
        match on the value. Pass <Code>filter</Code> to score your way, or <Code>shouldFilter={'{false}'}</Code> and
        render only the items that match, as the Your filter example does.
      </li>
      <li>
        Items that come, go or change during a search keep the highlight on a live item. A list whose items all leave
        has no highlight, and Enter runs nothing.
      </li>
      <li>Items your styles hide never light up or run, also when they match the search.</li>
    </List>
  ),
  replaces: [
    [
      'cmdk',
      'Command’s own filter, `defaultCommandFilter`, and the shared active-descendant helper of `composite.ts`.',
    ],
  ],
  related: ['dialog', 'combobox', 'kbd'],
})
