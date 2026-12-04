import * as examples from '../../../../../registry/examples/command-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'command',
  keywords: ['command palette', 'command menu', 'cmdk', 'search', 'filter', 'launcher', 'spotlight'],
  usage: `import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '#remixcn/ui/command.tsx'

<Command label="Search commands">
  <CommandInput placeholder="Type a command or search…" />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem onSelect={openCalendar}>Calendar</CommandItem>
      <CommandItem onSelect={openCalculator}>Calculator</CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem keywords={['account']} onSelect={openProfile}>
        <span>Profile</span>
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
  usageNotes: () => (
    <>
      <P>
        Anatomy: an optional <Code>CommandDialog</Code> holds one <Code>Command</Code>, which holds its{' '}
        <Code>CommandInput</Code> and a <Code>CommandList</Code> of <Code>CommandEmpty</Code>, <Code>CommandGroup</Code>
        s of <Code>CommandItem</Code>s with an optional <Code>CommandShortcut</Code>, and <Code>CommandSeparator</Code>
        s.
      </P>
      <P>
        Nothing runs by itself: Enter or a click calls the item's <Code>onSelect</Code>, and Command adds no global key.{' '}
        <Code>CommandShortcut</Code> is text. The parts run in the browser inside your client entry, since{' '}
        <Code>onSelect</Code>, <Code>filter</Code> and your mixins can't cross into an entry's JSON props. For a
        palette, put the Command in <Code>CommandDialog</Code> and keep its <Code>open</Code> state, as the Basic
        example does.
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
    ['Enter', 'Runs the highlighted item’s onSelect. It never sends a form around the command.'],
    ['Escape', 'In a CommandDialog, closes the dialog and returns focus to its trigger.'],
  ],
  accessibility: () => (
    <List>
      <li>
        <Code>CommandInput</Code> is a native input with the combobox role. Focus stays in it, and{' '}
        <Code>aria-activedescendant</Code> points at the highlighted option of the listbox.
      </li>
      <li>
        Each group is a <Code>role="group"</Code> named by its heading. While a search sorts the list, each option
        carries <Code>aria-posinset</Code> and <Code>aria-setsize</Code> in the order on screen.
      </li>
      <li>The empty state is announced by a status. Keys during an input method composition stay with it.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders every item, nothing highlighted, no empty state and a disabled input, so a page whose script
      never runs shows the commands without promising a search. A button that opens a <Code>CommandDialog</Code> does
      nothing before your script runs, so the examples disable theirs until then. For a palette that opens before
      hydration, compose <A to="docs/components/dialog/">Dialog</A> and a Command yourself.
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
