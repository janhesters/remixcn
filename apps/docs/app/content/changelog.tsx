import type { RemixNode } from 'remix/component'

import type { DocsPage } from '../page.ts'
import { repository } from '../site.ts'
import { A, Code, List, P, Section } from '../ui.tsx'
import type { SectionInfo } from '../ui.tsx'

/** A change readers of the site or users of the components can see, with the pull requests that made it. */
export interface ChangelogEntry {
  /** The day its last pull request merged into main, in UTC, as `YYYY-MM-DD`. */
  day: string
  change: RemixNode
  prs: number[]
}

/** The user-facing changes on main, newest day first, from the merged pull requests (#449). */
export const entries: ChangelogEntry[] = [
  {
    day: '2026-12-27',
    change: "A tap outside an open Select no longer leaves the keyboard's focus mark on it",
    prs: [1664],
  },
  {
    day: '2026-12-27',
    change: 'A tapped Item that is a link no longer keeps its hover fill on a touch screen',
    prs: [1663],
  },
  {
    day: '2026-12-27',
    change:
      "The contents of Sheet, Dialog and Alert Dialog, of Trace's sheet and of Command's dialog, stay in place while the panel closes",
    prs: [1662],
  },
  {
    day: '2026-12-27',
    change: 'Tapped choices in Questionnaire no longer keep their hover fill on a touch screen',
    prs: [1661],
  },
  {
    day: '2026-12-26',
    change: "Carousel's Vertical example fills the width of a phone's preview, as shadcn's does",
    prs: [1630],
  },
  {
    day: '2026-12-26',
    change: "Trace's examples leave the same space between the steps and the answer as shadcn's",
    prs: [1629],
  },
  {
    day: '2026-12-26',
    change: "Data Table's Previous and Next links line up with the rest of its footer on phones",
    prs: [1628],
  },
  {
    day: '2026-12-24',
    change: "Carousel's examples keep Previous and Next beside the slides on a phone, as shadcn's do",
    prs: [1624],
  },
  {
    day: '2026-12-24',
    change: "Direction's login example no longer leaves an empty space below its buttons",
    prs: [1623],
  },
  {
    day: '2026-12-24',
    change:
      "Examples in the docs draw Trace's, Marker's and Code Block's icons as Lucide does, and their links to a heading on the page take you there",
    prs: [1598],
  },
  {
    day: '2026-12-24',
    change:
      "The chart gallery's negative chart names every month, its Tooltip charts read from the first row by keyboard, and its interactive charts' dates are closer to shadcn's",
    prs: [1619],
  },
  {
    day: '2026-12-24',
    change:
      "The chart gallery's axis labels, the negative chart's scale and the interactive charts' dates follow shadcn's",
    prs: [1617],
  },
  {
    day: '2026-12-24',
    change:
      'Tapping outside an open popover on a touch screen gives keyboard focus back to its button, so Tab goes on from there',
    prs: [1614],
  },
  {
    day: '2026-12-24',
    change:
      "A context menu opened near the window's edge stays under the pointer, and letting go of the press that opened it never picks an item",
    prs: [1604],
  },
  {
    day: '2026-12-24',
    change:
      'Clicking outside an open list, menu or popover in the docs examples gives keyboard focus back to its control, so Tab goes on from there',
    prs: [1597],
  },
  {
    day: '2026-12-24',
    change:
      "Chart's examples place their axis labels as shadcn's do, and the negative bar example uses the same scale, from −300 to 300",
    prs: [1615],
  },
  {
    day: '2026-12-24',
    change:
      "Item's examples draw their icons as Lucide does, and the check in the right-to-left example stands upright",
    prs: [1611],
  },
  {
    day: '2026-12-24',
    change:
      "Pagination's Previous and Next arrows line up on a phone as shadcn's do, and the list is no longer taller than shadcn's",
    prs: [1603],
  },
  {
    day: '2026-12-24',
    change: "Chart's interactive bar example uses the same scale as shadcn's, from 0 to 600 for both series",
    prs: [1612],
  },
  {
    day: '2026-12-24',
    change:
      "Message's examples use Lucide's icons for Like, Dislike, Retry, files, images and downloads, as shadcn's do",
    prs: [1609],
  },
  { day: '2026-12-24', change: "Attachment's examples draw Lucide's icons, as shadcn's do", prs: [1610] },
  {
    day: '2026-12-24',
    change:
      "Drawer opens, closes and settles after a swipe with the same timing as shadcn/ui's, with a slimmer swipe handle and a tighter header",
    prs: [1601],
  },
  {
    day: '2026-12-24',
    change: "The section chevrons in Sidebar 02 turn on the same curve as shadcn/ui's",
    prs: [1602],
  },
  { day: '2026-12-24', change: 'Sidebar 11 highlights the open file in its file tree, in light and dark', prs: [1600] },
  {
    day: '2026-12-24',
    change: "Dialog and Alert Dialog open and close on the same curve as shadcn/ui's, and Command's dialog with them",
    prs: [1596],
  },
  {
    day: '2026-12-24',
    change:
      "Following Sidebar 01's current sample link again keeps keyboard focus on it, so Tab goes on to the next page",
    prs: [1595],
  },
  {
    day: '2026-12-24',
    change:
      "Badge's examples use Lucide's icons, and the text of an outline or ghost badge that is a link turns muted under the mouse, as in shadcn's Nova style",
    prs: [1593],
  },
  {
    day: '2026-12-24',
    change:
      'Read each right-to-left example in Arabic, Hebrew or English, with a note about its translation. Carousel also keeps its slide when the text direction turns',
    prs: [1583],
  },
  {
    day: '2026-12-24',
    change:
      "The docs' text, installation tabs, header, search and phone menu match shadcn's sizes, and small buttons are easier to tap",
    prs: [1578],
  },
  {
    day: '2026-12-23',
    change:
      "Pagination's rows-per-page example opens the same Select list as shadcn's, and its Previous and Next links keep a full line of text height on a phone",
    prs: [1582],
  },
  {
    day: '2026-12-23',
    change:
      "Field's labels, controls, fieldsets and choice cards have the tighter spacing of shadcn's Nova style, and Field's Select example shows RemixCN's Select",
    prs: [1581],
  },
  {
    day: '2026-12-23',
    change:
      "Combobox matches shadcn's Nova style: a shorter box for chips, Home and End in a popup's search, and taps that leave the on-screen keyboard closed",
    prs: [1579],
  },
  {
    day: '2026-12-23',
    change:
      "Questionnaire's buttons and typed answers are easier to tap on a phone, and Reset keeps focus on its button. Chart fits more dates on its axis, and its docs number the steps to a first chart",
    prs: [1580],
  },
  {
    day: '2026-12-23',
    change:
      "Navigation Menu has shadcn's Nova sizes, Enter opens a panel and moves to its first link, the arrow keys stop at both ends, and the panel glides between buttons",
    prs: [1573],
  },
  {
    day: '2026-12-23',
    change:
      "Message Scroller's examples have shadcn's 32px Add files button, equally wide tabs and Lucide icons, and its messages, also in Chat, sit 24px apart",
    prs: [1577],
  },
  {
    day: '2026-12-23',
    change:
      "Card matches shadcn's Nova style more closely: its edge has shadcn's color in dark, and its examples use the shared fields and shadcn's footer spacing",
    prs: [1575],
  },
  {
    day: '2026-12-23',
    change:
      "Empty's description links and Learn More take presses a little beyond their text, and its examples match shadcn's Nova spacing and Lucide icons",
    prs: [1576],
  },
  {
    day: '2026-12-23',
    change:
      "Native Select matches shadcn's Nova style: it is 32px tall, or 28px small, without a shadow, its chevron sits closer to the edge, and a tap leaves no hover color behind",
    prs: [1574],
  },
  {
    day: '2026-12-23',
    change:
      "Input Group matches shadcn's Nova style: it is 32px tall without a shadow, its addons take presses as far as shadcn's, and its examples use Lucide's icons",
    prs: [1570],
  },
  {
    day: '2026-12-23',
    change:
      "Collapsible and File Tree open and close at once and draw Lucide's icons, as in shadcn, and File Tree's rows have the size of Nova's small button",
    prs: [1572],
  },
  {
    day: '2026-12-23',
    change:
      "Input OTP matches shadcn's Nova style: its slots are 32px square without a shadow, only the separator stands between groups, and an invalid code is outlined in red on every side",
    prs: [1571],
  },
  {
    day: '2026-12-23',
    change:
      "Data Table has the buttons, spacing and footer of shadcn's Nova style, and shows its rows per page and page count only when there's more than one page",
    prs: [1568],
  },
  {
    day: '2026-12-23',
    change:
      "Select matches the sizes of shadcn's Nova style, its focus ring shows for the keyboard only, and its highlight goes when the mouse leaves the list. Combobox's options are 28px tall too",
    prs: [1559],
  },
  {
    day: '2026-12-23',
    change:
      "The examples in the docs match shadcn's Nova style: each preview and its numbered code share one frame, with 40px around the example, and Command's menu keeps its height while a search shortens its list",
    prs: [1552],
  },
  {
    day: '2026-12-23',
    change:
      "Breadcrumb's Collapsed example is as tall as its text, and its button to show the hidden levels keeps its 24px size",
    prs: [1569],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        In menus, Accordion and Tabs, the keyboard now reaches disabled items, as in shadcn, radio items keep their menu
        open unless you set <Code>closeOnClick</Code>, menus take their button's width, and Menubar and Tabs have Nova's
        sizes
      </>
    ),
    prs: [1567],
  },
  {
    day: '2026-12-23',
    change:
      'Date Picker\'s text field takes and shows written dates such as "June 1, 2026", and a new Natural Language Picker reads "tomorrow", "in 2 days" and "next week"',
    prs: [1566],
  },
  {
    day: '2026-12-23',
    change:
      "Resizable's lines take a press at least as far beside them as shadcn's, and one drag moves both lines where two nested groups meet",
    prs: [1561],
  },
  {
    day: '2026-12-23',
    change:
      "Textarea matches shadcn's Nova style: it no longer has a small shadow, and its text, fill and border fade together",
    prs: [1565],
  },
  {
    day: '2026-12-23',
    change:
      "Command's search field, example icons and Space key match shadcn's, and a palette opened by touch focuses its search",
    prs: [1564],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        Keys in an Input Group have 5px corners and Typography's inline code 4px, as in shadcn's Nova style, unless your
        app sets <Code>--radius-sm</Code>
      </>
    ),
    prs: [1560],
  },
  {
    day: '2026-12-23',
    change:
      "Attachment matches shadcn's Nova style: a card you can press shows the default cursor, cards with media have even padding, and a row of cards lines up with its edge",
    prs: [1549],
  },
  {
    day: '2026-12-23',
    change:
      "Dialog matches shadcn's Nova style: its 1px edge takes no room, so a dialog sized by its content is 2px shorter and the content 2px wider, and its description uses the whole width. Forced colors still show the edge",
    prs: [1558],
  },
  {
    day: '2026-12-23',
    change:
      "Code Block has the room, icon size and floating actions of shadcn's Nova style, Wrap shows the same output unwrapped and wrapped, and Diff has a button that copies the patch",
    prs: [1556],
  },
  {
    day: '2026-12-23',
    change:
      "Alert's action sits in the same corner as shadcn's, stays beside the text on a phone, and still never covers it",
    prs: [1554],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        Toggle and Toggle Group match the sizes and pressed look of shadcn's Nova style, a vertical group also takes the
        Left and Right keys, and your own <Code>css()</Code> on a group's item now wins
      </>
    ),
    prs: [1555],
  },
  {
    day: '2026-12-23',
    change:
      "Sidebar's rows, drawer edge, sub-lists, cursors and narrow layout match shadcn's Nova style, in the component and its blocks",
    prs: [1551],
  },
  {
    day: '2026-12-23',
    change:
      "Item matches shadcn's Nova style: a default item has 10px and 12px padding and a 10px gap instead of 14px, 16px and 14px, the description of an extra small one sits on an 18px line, and a focused item's border takes the ring's color",
    prs: [1546],
  },
  {
    day: '2026-12-23',
    change:
      "Carousel's autoplay stays stopped once the mouse leaves it or a finger touched it, as in shadcn's Plugins example, until someone presses its start button, a vertical carousel also moves with Left and Right, and the Vertical and Autoplay examples have the height of shadcn's",
    prs: [1548],
  },
  {
    day: '2026-12-23',
    change:
      "Checkbox, Radio Group and Switch take a press or a tap in the area around them that shadcn's take, 12px to each side and 8px above and below, also without JavaScript, radio choices sit 8px apart and share the gap between them, Checkbox's corner is 4px, and choice cards pad 10px, as in shadcn's Nova style",
    prs: [1529],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        Calendar matches shadcn's Nova style: rounder days, a range with round ends on every row, two-letter English
        weekday names, dimmed booked days, two-digit week numbers and the default cursor. With{' '}
        <Code>{'calendarSystem="persian"'}</Code> it shows Persian months, and its values stay Gregorian days. A page
        rendered on an earlier day no longer shows two todays
      </>
    ),
    prs: [1542],
  },
  {
    day: '2026-12-23',
    change:
      "Sheet matches shadcn's Nova style: the close button sits 12px from the corner instead of 16px, the title and description are 2px apart instead of 6px, the description takes the sheet's whole width, and the page behind it dims over 150ms",
    prs: [1530],
  },
  {
    day: '2026-12-23',
    change:
      "Slider takes the mouse and a finger as shadcn's does: a press up to 13px from a thumb's middle takes the thumb without moving it, a slanted touch drags it instead of scrolling the page, and a disabled slider shows the default cursor",
    prs: [1541],
  },
  {
    day: '2026-12-23',
    change:
      "Input matches shadcn's Nova style: every type is 32px tall instead of 36px, or 38px for a file, without a shadow, and it still grows with larger text. The file button is 24px tall with 4px before the file's name. Inputs in fields, dialogs, blocks and Sidebar's search follow it",
    prs: [1527],
  },
  {
    day: '2026-12-23',
    change:
      "Spinner draws Lucide's loader-circle, as shadcn's Nova style does, in place of a ring with a shorter arc. It still stops for reduced motion",
    prs: [1531],
  },
  {
    day: '2026-12-23',
    change:
      "Bubble matches shadcn's Nova style: a reaction row is 24px tall instead of 26px, a bubble that is a button shows the browser's own cursor, and a ghost bubble's text has Nova's 1px around it",
    prs: [1525],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        Popovers, hover cards, tooltips, menus and lists fade, grow and slide in from their trigger as shadcn's do, and
        popovers and hover cards have its 10px padding. On a phone, one without room beside its trigger opens below it
        at its own width, which <Code>collisionAvoidance</Code>'s <Code>fallbackAxisSide</Code> controls
      </>
    ),
    prs: [1532],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        Buttons show the default cursor, as shadcn's do, and links with <Code>button()</Code> keep the pointer. A small
        button takes the line height of the text around it, an open outline button keeps its resting fill in dark, group
        text loses its shadow, and a popover's or a select's trigger that ends a Button Group has round end corners
        again. For the pointer over buttons, <Code>@layer app</Code> can say{' '}
        <Code>{'button:not(:disabled, [aria-disabled="true"]) { cursor: pointer }'}</Code>
      </>
    ),
    prs: [1526],
  },
  {
    day: '2026-12-23',
    change: (
      <>
        Control states follow shadcn's Nova style: an invalid control has a soft red ring, a disabled text field a muted
        fill, disabled controls the default cursor, and colors change over 150ms, the new default of{' '}
        <Code>--duration-fast</Code>. Popups and dialogs take two thirds of that token, so they still open in 100ms
      </>
    ),
    prs: [1524],
  },
  {
    day: '2026-12-23',
    change:
      "The default colors are shadcn's Neutral theme, value for value: control borders and fields, muted text, the destructive color, the focus color, and the parts that mix them, such as the outline button in dark and shimmering text. The former, stronger ones, which keep WCAG 2.2 AA's ratios, now show when a reader's system asks for more contrast",
    prs: [1523],
  },
  {
    day: '2026-12-23',
    change:
      "The home page's cards line up at every width up to 1440px, its small sidebars stand two by two, the login card has its Forgot? back, and the sample dates and figures follow shadcn's",
    prs: [1522],
  },
  {
    day: '2026-12-22',
    change: "A link in the docs sidebar takes the mouse across its whole row, as shadcn's does, not only over its name",
    prs: [1484],
  },
  {
    day: '2026-12-20',
    change: (
      <>
        The registry's API is mixins first: you render your own elements and give them their look and behavior through{' '}
        <Code>mix</Code>, such as <Code>button()</Code> on a <Code>{'<button>'}</Code>, in place of wrapper components.
        A Context component holds the state a widget's parts share, where they need one. Menus, and modal dialogs
        without a Portal, stay where you render them
      </>
    ),
    prs: [1279, 1282, 1303, 1309, 1327, 1346, 1349, 1411, 1410],
  },
  {
    day: '2026-12-17',
    change:
      'RemixCN now tests against Remix 3.5.0: Sheet keeps its sticky corner close button and hover state inside @remix-run/component 1.5’s shared @layer rmx, your css() still styles over Button’s disabled and icon states, Separator’s orientations and Field’s rows there, Combobox, Command, Select and Carousel leave without an error when the page changes around them, Trace and Message Scroller keep their live regions when a list clears or another thread replaces it, pending() also marks native links while Remix navigates, and the docs site adds prefetching, in-flight request sharing, Back/Forward cache reuse, data-rmx-preserve-attrs for theme stability, graceful local server shutdown, and updated nested clientEntry and Frame reloadStart guides',
    prs: [1383],
  },
  {
    day: '2026-12-10',
    change:
      'A Button that stays focusable while disabled ignores a pointer press: its pointerdown, mousedown and click no longer reach your mixins, while keys, hover and focus still do, so a tooltip can say why it waits',
    prs: [1056],
  },
  {
    day: '2026-12-09',
    change: 'File Tree takes selectedPath={null} for no selected file, so an owner can clear the selection',
    prs: [997],
  },
  {
    day: '2026-12-09',
    change:
      "The Login blocks' Your routes guide lists the fields and props each block uses, with Login 05's email alone and no forgotPasswordHref, and gives the files that connect Login 01 or Login 05 to /login in a remix new app: the route, a sign-in check, a signed session cookie, a controller in the starter's Document that checks the post and keeps the user in the session before it redirects, and a router that refuses sign-in posts from other sites",
    prs: [993],
  },
  {
    day: '2026-12-09',
    change:
      "A tap on another Menubar button switches menus, as Base UI's does, shortcut keys such as ⌘E keep their order in right-to-left text, and a Navigation Menu panel shows only over its background while it resizes",
    prs: [971],
  },
  {
    day: '2026-12-09',
    change:
      "Create's style sample draws its settings glyph on the Options menu's button, without a separate settings button that took a keyboard stop and did nothing",
    prs: [990],
  },
  {
    day: '2026-12-09',
    change:
      "Prompt Input moves focus to its cleared field when a press on Send sends, Context marks a conversation over its limit from the token counts also while the share rounds to 100, and Attachment keeps a short name's actions beside it at its natural width",
    prs: [966],
  },
  {
    day: '2026-12-09',
    change:
      "Chat turns off Send and holds every reply's Retry while the agent answers, as AI Elements' Chat does, keeps Stop disabled until its script runs, and offers only Retry on a reply without text; Prompt Input gains sendDisabled and AI Message retryDisabled",
    prs: [959],
  },
  {
    day: '2026-12-08',
    change:
      "Dialog, Alert Dialog, Sheet, Drawer and Command Dialog render their dialogs through Remix 3.4.0's Portal once their client entry runs, at the end of the body or of the dialog, popover or form around them, and stay in place in server HTML, without JavaScript, and when the browser opened or took input in them first",
    prs: [833],
  },
  {
    day: '2026-12-08',
    change:
      "Select and Combobox render their lists through Remix 3.4.0's Portal once their client entry runs, at the end of the body or of the dialog, popover or form around their trigger or input, while the native select, the trigger and a search outside the popup stay where they are, a search inside the Combobox's popup moves with it, and the lists stay inline in server HTML and without JavaScript",
    prs: [835],
  },
  {
    day: '2026-12-08',
    change:
      "Dropdown Menu, Context Menu, Menubar and Navigation Menu render their menus and panels through Remix 3.4.0's Portal once their client entry runs, a submenu at the end of its menu, and stay inline in server HTML and without JavaScript",
    prs: [834],
  },
  {
    day: '2026-12-08',
    change:
      "Popover, Hover Card and Tooltip render their popups through Remix 3.4.0's Portal once their client entry runs, at the end of the body or of the dialog, popover or form around their trigger, and stay inline in server HTML and without JavaScript",
    prs: [831],
  },
  {
    day: '2026-12-07',
    change:
      "Adding an item by its @remixcn name needs no registries entry in components.json: shadcn's registry directory lists RemixCN, and the Installation guide's troubleshooting shows the mapping for when the CLI can't find it",
    prs: [745],
  },
  {
    day: '2026-12-07',
    change:
      "Every install instruction uses shadcn's CLI with the @remixcn registry, by name or by URL, and the CLI and MCP guides document shadcn's commands and MCP server",
    prs: [738],
  },
  {
    day: '2026-12-06',
    change: 'Registry items are built and tested with Remix 3.4.0',
    prs: [736],
  },
  {
    day: '2026-12-04',
    change: 'The Forms guide, which builds a form with browser and server checks in a Remix 3 app',
    prs: [466],
  },
  {
    day: '2026-12-04',
    change: 'The home page has a Copy prompt for your agent button, which copies setup steps for a coding assistant',
    prs: [506],
  },
  {
    day: '2026-12-04',
    change:
      "The examples of Button, Button Group, Card, Code Block, Empty, Hover Card, Input, Input Group, Input OTP, Popover, Questionnaire, Separator, Skeleton, Spinner, Textarea, Toast, Toggle, Toggle Group, Tooltip and Trace match shadcn's",
    prs: [306, 311, 346, 316, 310],
  },
  {
    day: '2026-12-04',
    change: "The Dashboard 01, Login 02 to 05, Signup 02 to 04, and Sidebar 02, 11, 13 and 16 blocks match shadcn's",
    prs: [420, 488, 493, 489, 490, 498, 497, 509, 430, 474, 481, 483],
  },
  {
    day: '2026-12-04',
    change: (
      <>
        A Popover trigger can open on hover, with <Code>openOnHover</Code> and configurable delays
      </>
    ),
    prs: [461],
  },
  {
    day: '2026-12-04',
    change: (
      <>
        Checkbox, Switch and Radio Group take <Code>readOnly</Code>: the control keeps its value, stays focusable, and
        its form still submits it
      </>
    ),
    prs: [458],
  },
  {
    day: '2026-12-04',
    change: 'Code Block and Attachment Group fade their edges while more content lies beyond them',
    prs: [459],
  },
  {
    day: '2026-12-04',
    change: "A password manager's badge no longer covers Input OTP's last slot",
    prs: [463],
  },
  {
    day: '2026-12-04',
    change: 'The docs search no longer opens with the slash key; Ctrl+K and ⌘K still open it',
    prs: [507],
  },
  {
    day: '2026-12-03',
    change: (
      <>
        AI assistants can read the docs: every page has a Markdown version, and the site serves <Code>llms.txt</Code>{' '}
        and <Code>llms-full.txt</Code>
      </>
    ),
    prs: [418],
  },
  {
    day: '2026-12-03',
    change: 'Every page has its own search title, description and share image, and the site has its own icons',
    prs: [414],
  },
  {
    day: '2026-12-03',
    change:
      'Blocks has a full-width gallery. Each block has a toolbar to switch between preview and code, try phone, tablet and desktop widths, and copy its add command',
    prs: [413],
  },
  {
    day: '2026-12-03',
    change:
      'Create, a preset editor after shadcn/create: pick a style, colors, fonts, icons and radius, preview them live, and share the preset as a link',
    prs: [293],
  },
  {
    day: '2026-12-03',
    change: "Create's two canvases from shadcn/create: its default canvas of 33 cards and its preview block's 31 cards",
    prs: [352, 349],
  },
  {
    day: '2026-12-03',
    change: "Create's previews load each preset's fonts and icon library",
    prs: [382],
  },
  {
    day: '2026-12-03',
    change: 'The Login, Signup and Dashboard blocks',
    prs: [214, 282, 224],
  },
  {
    day: '2026-12-03',
    change:
      "The default look matches shadcn's: the Nova style with the Neutral theme, Lucide icons, Inter first in the font stack, and its radii and title sizes",
    prs: [260],
  },
  {
    day: '2026-12-03',
    change:
      "The examples of Attachment, Avatar, Badge, Breadcrumb, Bubble, Calendar, Carousel, Checkbox, Collapsible, Data Table, Date Picker, Dialog, Direction, Drawer, Field, Item, Kbd, Label, Marker, Message, Message Scroller, Pagination, Radio Group, Resizable, Scroll Area, Sheet, Sidebar, Switch, Table, Tabs and Typography match shadcn's",
    prs: [280, 287, 288, 291, 305, 307, 308, 320],
  },
  {
    day: '2026-12-03',
    change:
      "The getting-started guides and the AI Elements introduction follow shadcn's, and the Components index is a compact list of names",
    prs: [299, 302, 261],
  },
  {
    day: '2026-12-03',
    change: 'The sidebar keeps Components highlighted while you read a component page',
    prs: [301],
  },
  {
    day: '2026-12-03',
    change: (
      <>
        Every address points to https://remixcn.com/: the <Code>$schema</Code> that <Code>remixcn init</Code> writes,{' '}
        <Code>remixcn --help</Code>, the MCP server, the package metadata and the header of every installed file
      </>
    ),
    prs: [296, 297],
  },
  {
    day: '2026-12-03',
    change:
      "A popup anchored inside a phone's Sidebar sheet, such as a version picker, shows instead of staying hidden",
    prs: [334],
  },
  {
    day: '2026-12-03',
    change: (
      <>
        A Field Group's controls no longer fade in from unthemed colors while <Code>theme.css</Code> loads, and stay
        visible and focusable when it fails to load
      </>
    ),
    prs: [312, 322],
  },
  {
    day: '2026-12-02',
    change: 'The docs and the registry are published at https://remixcn.com/',
    prs: [171],
  },
  {
    day: '2026-12-02',
    change: (
      <>
        shadcn's CLI installs RemixCN items, by name as <Code>@remixcn/button</Code> or by URL as{' '}
        <Code>https://remixcn.com/r/button.json</Code>
      </>
    ),
    prs: [195],
  },
  {
    day: '2026-12-02',
    change: 'The Blocks section, starting with the Sidebar blocks',
    prs: [209],
  },
  {
    day: '2026-12-02',
    change: 'Every AI Elements pattern has its own docs page',
    prs: [193],
  },
  {
    day: '2026-12-02',
    change: 'The home page has a hero and a gallery of examples built from the components',
    prs: [258],
  },
  {
    day: '2026-12-02',
    change:
      'Component pages open with a live preview, and each example keeps its source behind View Code. Installation shows the command and every file to copy by hand',
    prs: [194, 202],
  },
  {
    day: '2026-12-02',
    change: 'The docs search finds text and headings inside articles, and Copy Page copies an article as Markdown',
    prs: [204, 210],
  },
  {
    day: '2026-12-02',
    change: 'Code in the docs is colored by its language',
    prs: [281],
  },
  {
    day: '2026-12-02',
    change: "The docs header and sidebar follow shadcn's, with the new Typeset and Skills guides",
    prs: [270],
  },
  {
    day: '2026-12-02',
    change:
      "The docs reading column follows shadcn's, the navigation stays in view, and each page links the previous and next ones",
    prs: [200, 191, 199],
  },
  {
    day: '2026-12-02',
    change: 'The Right to left guide, and the registry examples and FAQ',
    prs: [189, 211],
  },
  {
    day: '2026-12-02',
    change: (
      <>
        Installed components compile in apps that turn on TypeScript's <Code>noUncheckedIndexedAccess</Code>
      </>
    ),
    prs: [203],
  },
  {
    day: '2026-12-02',
    change: "An Accordion's or other disclosure's trigger stays still while its panel opens",
    prs: [268],
  },
  {
    day: '2026-12-02',
    change: "The Typography example's lead paragraph keeps its spacing beside other examples",
    prs: [227],
  },
  {
    day: '2026-12-01',
    change: 'Registry items are built and tested with Remix 3.3.0',
    prs: [130],
  },
  {
    day: '2026-12-01',
    change: "Context Menu, Menubar and Navigation Menu, which share Dropdown Menu's parts",
    prs: [164],
  },
  {
    day: '2026-12-01',
    change:
      'A reference page for each core component, with its install command, usage, examples, API and keyboard notes, and the getting-started guides',
    prs: [166],
  },
  {
    day: '2026-12-01',
    change:
      'The AI Elements patterns: AI Message, Chain of Thought, Chat, Checkpoint, Confirmation, Context, File Tree, Inline Citation, Model Selector, Plan, Prompt Input, Queue, Reasoning, Sources, Stack Trace, Subagent, Suggestion, Task, Terminal, Test Results and Tool',
    prs: [151, 150, 149, 153, 154, 155, 156, 159],
  },
  {
    day: '2026-12-01',
    change: 'Table, the Data Table recipe and the Form recipe',
    prs: [147, 146],
  },
  {
    day: '2026-12-01',
    change: 'Chart, drawn as native SVG with its data readable to screen readers',
    prs: [71],
  },
  {
    day: '2026-12-01',
    change: "Enter on a popup Combobox's trigger moves focus to its search",
    prs: [143],
  },
  {
    day: '2026-12-01',
    change: 'Keyboard focus moves into a menu that shows only after its first frame',
    prs: [162],
  },
  {
    day: '2026-11-30',
    change: 'Combobox, editable and with several values',
    prs: [79],
  },
  {
    day: '2026-11-30',
    change: 'The landing page, built from the components',
    prs: [81],
  },
  {
    day: '2026-11-26',
    change: "The theme keeper, which applies a saved light or dark theme before the page's first paint",
    prs: [85],
  },
  {
    day: '2026-11-26',
    change: (
      <>
        An installed Dropdown Menu compiles with TypeScript's <Code>noUncheckedIndexedAccess</Code>
      </>
    ),
    prs: [106],
  },
  {
    day: '2026-11-25',
    change: 'Dropdown Menu',
    prs: [86],
  },
  {
    day: '2026-10-30',
    change:
      'Accordion, Collapsible, Tabs and Pagination; Popover, Hover Card and Tooltip; Checkbox, Radio Group, Switch, Toggle and Toggle Group',
    prs: [51, 54, 46],
  },
  {
    day: '2026-10-30',
    change:
      'The Field family and the native text controls, Input Group and Input OTP, Select, Command and Command Dialog, and Questionnaire',
    prs: [60, 67, 70, 66, 68],
  },
  {
    day: '2026-10-30',
    change:
      'Calendar and Date Picker without date libraries, Carousel, Drawer, Sidebar, Toast with a Sonner-compatible entry, and Trace',
    prs: [69, 56, 63, 73, 57, 74],
  },
  {
    day: '2026-10-30',
    change: 'Attachment, Bubble, Marker, Message and Message Scroller',
    prs: [59, 58],
  },
  {
    day: '2026-10-30',
    change: "Carousel's autoplay stays silent for screen readers when its scroll settles late",
    prs: [78],
  },
  {
    day: '2026-10-30',
    change: 'The first version of the docs site',
    prs: [80],
  },
  {
    day: '2026-10-29',
    change:
      'The theme tokens and styles every component reads, and the shared helpers for focus, dismissal and positioning',
    prs: [41, 42],
  },
  {
    day: '2026-10-29',
    change:
      'Button and Button Group, Slider, Resizable and Scroll Area, Dialog, Alert Dialog and Sheet, Code Block, and 15 display and feedback families from Alert to Typography',
    prs: [45, 48, 49, 53, 55, 52],
  },
  {
    day: '2026-10-29',
    change: (
      <>
        The registry in shadcn's format, the <Code>remixcn</Code> command line, which copies items into a Remix 3 app,
        and its MCP server
      </>
    ),
    prs: [44, 47, 50],
  },
]

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** A day's heading and its id, such as "December 3, 2026" and `december-3-2026`. */
export function daySection(day: string): SectionInfo {
  let [year, month, date] = day.split('-').map(Number) as [number, number, number]
  let title = `${months[month - 1]} ${date}, ${year}`
  return { id: title.toLowerCase().replace(/,? /g, '-'), title }
}

/** The days that have entries, newest first, each with its entries in their order. */
export function changelogDays(list: ChangelogEntry[] = entries): Array<{ day: string; entries: ChangelogEntry[] }> {
  let days = [...new Set(list.map((entry) => entry.day))].toSorted().toReversed()
  return days.map((day) => ({ day, entries: list.filter((entry) => entry.day === day) }))
}

export const pullRequestUrl = (number: number) => `${repository}/pull/${number}`

const status = { id: 'release-status', title: 'Release status' }

/** The entry's pull requests as links after its text, such as "(#44, #47)". */
const pullRequestLinks = (prs: number[]): RemixNode[] => [
  ' (',
  ...prs.flatMap((number, index) => [...(index === 0 ? [] : [', ']), <A href={pullRequestUrl(number)}>#{number}</A>]),
  ')',
]

export const page: DocsPage = {
  path: 'docs/changelog/',
  title: 'Changelog',
  summary: 'What changed in RemixCN, newest first, with the pull request behind each change.',
  seo: { title: 'RemixCN changelog' },
  keywords: ['changelog', 'changes', 'updates', 'releases', 'release notes', 'news', 'history', 'version'],
  sections: [status, ...changelogDays().map(({ day }) => daySection(day))],
  Content: () => () => (
    <>
      <Section {...status}>
        <P>
          RemixCN ships through its registry at https://remixcn.com/r/, which shadcn's CLI installs from. It publishes
          no npm package, and none is planned: the <Code>remixcn</Code> package prepared as version 0.1.0 (
          <A href={pullRequestUrl(369)}>#369</A>) was never published. The repository has no release tags.
        </P>
        <P>
          The site and the registry at https://remixcn.com/ are deployed by hand from a reviewed commit on main, as{' '}
          <A href={`${repository}/blob/main/docs/release.md`}>the release steps</A> describe, so they may not show the
          newest changes yet. Each date is the day the change merged into main, in UTC.
        </P>
      </Section>
      {changelogDays().map(({ day, entries: changes }) => (
        <Section {...daySection(day)}>
          <List>
            {changes.map((entry) => (
              <li>
                {entry.change}
                {pullRequestLinks(entry.prs)}
              </li>
            ))}
          </List>
        </Section>
      ))}
    </>
  ),
}
