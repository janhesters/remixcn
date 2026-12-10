import * as examples from '../../../../../registry/examples/tooltip-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'tooltip',
  keywords: ['hint', 'title', 'hover', 'describe', 'help text', 'tooltipTrigger'],
  usage: `import { buttonVariants } from '#remixcn/ui/button.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '#remixcn/ui/tooltip.tsx'

<Tooltip>
  <TooltipTrigger mix={buttonVariants({ variant: 'outline' })}>Archive</TooltipTrigger>
  <TooltipContent>Moves the invoice to the archive</TooltipContent>
</Tooltip>`,
  usageNotes: () => (
    <P>
      Keep it to text: a tooltip only describes its trigger, and nothing in it takes focus. Use a Popover for links or
      buttons. <Code>tooltipTrigger()</Code> makes any focusable element the trigger, such as a link or a button that
      stays focusable while disabled. A <Code>TooltipProvider</Code> is optional.
    </P>
  ),
  examples: { module: examples },
  keyboard: [
    ['Tab', 'Focusing the trigger opens the tooltip at once.'],
    ['Escape', 'Closes it.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The trigger's <Code>aria-describedby</Code> points at the tooltip's text, which stays in the document while
        hidden, so the description is there before it opens, in the server HTML too.
      </li>
      <li>
        Hover and keyboard focus open it; Escape and a press elsewhere close it, and it stays closed until the pointer
        or focus leaves the trigger and comes back. Touch never opens it.
      </li>
      <li>
        The pointer can move onto it without closing it, unless <Code>disableHoverablePopup</Code> is set or{' '}
        <Code>trackCursorAxis</Code> is <Code>'both'</Code>: then it sits under the pointer, which passes through it.
        With <Code>trackCursorAxis</Code>, keyboard focus still opens it at the trigger.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The trigger works and keeps its description, but the tooltip doesn't show until the parts run inside your client
      entry.
    </P>
  ),
})
