// Keeps a component example on its page. The examples' forms and links point
// at an app's routes, which a static site doesn't have, and Remix's runtime
// would navigate the whole page in place, resetting every other example. The
// preview that holds an example catches every submit and link click in it
// that the example left to the browser, says where it would have gone, and
// leaves the other examples and the page alone. A link to a heading of this
// page is the one it lets the browser follow, since that heading is really
// there and following it moves only the page's scroll (#1515). It listens as the event
// bubbles out of the example, so the example's own handlers run first: a
// submit its callback takes or a tap that opens a card is the example's, and
// the preview stays out of it. Remix's runtime navigates only for an event
// nobody canceled. The preview renders its example inert, as the server
// writes it, and lets go of it once its listeners are on, so nothing in it
// acts before the preview catches it. A Ctrl or ⌘ press inside the preview
// stays the example's and the browser's, not the page's.
//
// An example that is a client entry of its own runs in `GuardedExample`, an
// entry that takes it as a child and still lets it hydrate on its own. A
// plain example can't cross an entry's boundary as a child: Remix serializes
// only css() mixins in an entry's props. So each example module gets one
// client entry for its plain examples, which `examplePreviewEntry()` makes:
// it renders an example by its export name inside the preview, so the
// example's own mixins run in the browser. Its ID is the example module's URL
// with `previewExport` as its name, which the site's browser entry builds
// with this same function from the module it loads.
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode, SerializableObject } from 'remix/component'

import { fragmentTarget } from './keep-target.ts'
import { keepShortcutFromPage } from './page-keys.ts'
import { previewExport } from './preview-entry.ts'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  // The upper part of the example's frame, 18rem tall with 2.5rem around the
  // example, which sits in its middle. The frame sets the custom properties
  // where shadcn's docs give an example another size (#1482). A taller example
  // makes it grow. An example that opens panels sits at its top instead, so it
  // grows downward (#231). With large text on a narrow window, the padding
  // stops at an eighth of the window, which leaves the example its room.
  preview: css({
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gridTemplateRows: 'var(--docs-preview-row, auto)',
    alignContent: 'center',
    justifyItems: 'center',
    minHeight: 'var(--docs-preview-height, 18rem)',
    padding: `var(--docs-preview-padding, min(${space(10)}, 12.5vw))`,
    backgroundColor: 'var(--docs-preview-fill, transparent)',
    '&[data-align="start"]': { alignContent: 'start' },
    // At the top of a narrow screen, as shadcn's align="end" previews are.
    '&[data-align="end"]': { alignContent: 'start', '@media (width >= 40rem)': { alignContent: 'end' } },
    // An example a little taller than its room uses the padding before the
    // preview grows, down to 1rem, as shadcn's fixed heights show theirs.
    '& > [data-docs-canvas]': {
      alignSelf: 'var(--docs-canvas-align, center)',
      marginBlock: `var(--docs-canvas-spill, ${space(-6)})`,
    },
    '&[data-align="start"] > [data-docs-canvas]': { alignSelf: 'start', marginBlockStart: 0 },
    '&[data-align="end"] > [data-docs-canvas]': { alignSelf: 'var(--docs-canvas-align, auto)', marginBlock: 0 },
  }),
  // The example takes the width it needs, up to the panel's. A field group or
  // an alert sizes itself by its container, so it has no width of its own to
  // give: an example with one takes at least the width of a form.
  canvas: css({
    minWidth: 0,
    maxWidth: '100%',
    '&:has([data-slot="field-group"], [data-slot="checkbox-group"], [data-slot="alert"])': {
      minWidth: 'min(100%, 32rem)',
    },
    // A lone button or link sits in the middle whatever the page's line height,
    // as in shadcn's flex previews, not on a text line that is taller than it.
    ':where(:not([data-align="start"])) > &:has(> :is(button, a, span))': {
      display: 'flex',
      flexDirection: 'column',
    },
    // At the top, the canvas takes the panel's width and centers the example
    // in it, so an example sized as a share of its container, such as one of
    // 100% up to 32rem, keeps its width when a panel's text shows.
    ':where([data-align="start"]) > &': {
      justifySelf: 'stretch',
      display: 'grid',
      gridTemplateColumns: 'minmax(0, 1fr)',
      justifyItems: 'center',
    },
  }),
  fill: css({ justifySelf: 'stretch', minWidth: 0 }),
  // Shows at once without scripting, and after two seconds while the preview
  // still hasn't let go, such as when its script never loads.
  pendingNote: css({
    '@keyframes remixcn-docs-pending-note': {
      to: { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
    },
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    position: 'absolute',
    insetInline: 0,
    visibility: 'hidden',
    height: 0,
    overflow: 'hidden',
    ':where([data-pending]) > &': { animation: 'remixcn-docs-pending-note 0s 2s forwards' },
    '@media (scripting: none)': { position: 'static', visibility: 'visible', height: 'auto', overflow: 'visible' },
  }),
  status: css({
    margin: 0,
    marginBlockStart: space(4),
    minHeight: 'var(--text-sm--line-height)',
    color: 'var(--muted-foreground)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    overflowWrap: 'anywhere',
    // Empty, it takes no room but stays a live region, so its first message is announced.
    '&:empty': {
      position: 'absolute',
      width: '1px',
      height: '1px',
      minHeight: 0,
      marginBlockStart: 0,
      overflow: 'hidden',
      clipPath: 'inset(50%)',
    },
  }),
}

/** The names of a form's password fields, whose values the page never shows. */
function passwordNames(form: HTMLFormElement): Set<string> {
  let names = [...form.elements].flatMap((control) =>
    control instanceof HTMLInputElement && control.type === 'password' && control.name ? [control.name] : [],
  )
  return new Set(names)
}

/** Describes what a form sends: its fields as name=value, files by their name, and a password as hidden. */
function describeSubmission(data: FormData, hidden: Set<string>): string {
  let fields = [...data].map(([name, value]) => {
    if (hidden.has(name)) return `${name}=(hidden)`
    return `${name}=${typeof value === 'string' ? value : value.name}`
  })
  return fields.length === 0 ? 'no fields' : fields.join(', ')
}

/** Whether a link leads to a heading of the page it's on, which the browser can follow without leaving the page. */
function leadsToHeading(link: HTMLAnchorElement): boolean {
  if (!link.getAttribute('href')?.startsWith('#')) return false
  return fragmentTarget(link.ownerDocument, link.hash)?.matches('h1, h2, h3, h4, h5, h6') ?? false
}

export interface PreviewOptions {
  /** Fills the preview's width instead of sitting in its middle. */
  fill?: boolean
  /** Puts the example at the top of its preview, at a width its content doesn't change. */
  alignStart?: boolean
  /** Puts the example at the bottom of its preview from 40rem, and at its top below that. */
  alignEnd?: boolean
  /** A width for an example that its own content sizes, up to the preview's. */
  width?: string
  /** The height of a preview that contains an example made to fill the window. */
  contained?: string
  /** Says what the note shows until the example runs, such as where its source is. */
  note?: string
}

function canvasStyles({ fill = false, width, contained }: PreviewOptions) {
  if (contained !== undefined) return css({ height: contained })
  if (width !== undefined) {
    return css({
      // A frame that stretches its example lays it out as a grid, so the example fills its height.
      display: 'var(--docs-canvas-display, block)',
      gridTemplateColumns: 'minmax(0, 1fr)',
      justifySelf: 'center',
      width: `min(100%, ${width})`,
      minWidth: 0,
    })
  }
  return fill ? styles.fill : styles.canvas
}

/**
 * The preview an example runs in, with its guard: inert, with a note that
 * says it runs with JavaScript, until its listeners are on. The popups the
 * example opens render inside it (`data-portal-container`), so it still sees
 * their links and forms. Render it inside the client entry that renders the
 * example, so its listeners and its example run in the same tree.
 */
export function GuardedPreview(handle: Handle<PreviewOptions & { children?: RemixNode }>) {
  let ready = false
  let message = ''

  // The first render matches the server's inert preview; once it's committed,
  // its listeners are on, so it lets go.
  handle.queueTask(() => {
    ready = true
    void handle.update()
  })

  let say = (next: string) => {
    // Clears first, so the same message twice is announced twice.
    message = ''
    void handle.update().then(() => {
      message = next
      void handle.update()
    })
  }

  let guardSubmit = on<HTMLDivElement, 'submit'>('submit', (event) => {
    if (event.defaultPrevented) return
    let form = event.target as HTMLFormElement
    event.preventDefault()
    say(
      `The example's form stayed on this page. It would send ${describeSubmission(new FormData(form, event.submitter), passwordNames(form))}.`,
    )
  })

  let guardLinks = on<HTMLDivElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    let link = event.target instanceof Element ? event.target.closest('a[href]') : null
    if (!(link instanceof HTMLAnchorElement)) return
    if (leadsToHeading(link)) {
      // What it said about an earlier link or form no longer holds.
      message = ''
      void handle.update()
      return
    }
    event.preventDefault()
    say(`The example's link stayed on this page. It goes to ${link.getAttribute('href')}.`)
  })

  let keepShortcuts = on<HTMLDivElement, 'keydown'>('keydown', keepShortcutFromPage)

  return () => {
    let {
      alignStart = false,
      alignEnd = false,
      contained,
      note = 'This example runs with JavaScript. View Code shows its source.',
      children,
    } = handle.props
    return (
      <div
        data-docs-preview=""
        data-portal-container=""
        data-pending={ready ? undefined : ''}
        data-align={alignStart ? 'start' : alignEnd ? 'end' : undefined}
        mix={[styles.preview, keepShortcuts, guardSubmit, guardLinks]}
      >
        <div
          data-docs-canvas=""
          data-docs-contained={contained === undefined ? undefined : ''}
          inert={!ready}
          mix={canvasStyles(handle.props)}
        >
          {children}
        </div>
        <p data-docs-pending-note="" mix={styles.pendingNote}>
          {note}
        </p>
        <p role="status" data-docs-example-status="" mix={styles.status}>
          {message}
        </p>
      </div>
    )
  }
}

/**
 * The preview of an example that is a client entry of its own: the example
 * crosses this entry's boundary as a nested entry, with its own serialized
 * props, and hydrates on its own inside it. Its preview loads with this
 * module, so it guards the example even while the example's own module is
 * late or never loads.
 */
export const GuardedExample = clientEntry(
  import.meta.url,
  function GuardedExample(handle: Handle<PreviewOptions & { children?: RemixNode }>) {
    return () => {
      let { children, ...options } = handle.props
      return <GuardedPreview {...options}>{children}</GuardedPreview>
    }
  },
)

/** What a preview entry takes: the example's export name, its props and the preview's options, all plain data. */
export interface ExamplePreviewEntryProps extends PreviewOptions {
  example: string
  props?: SerializableObject
}

type ExampleComponent = (handle: Handle<Record<string, unknown>>) => () => RemixNode

const previewEntries = new WeakMap<object, (handle: Handle<ExamplePreviewEntryProps>) => () => RemixNode>()

/**
 * The client entry that renders a plain example of `module`, by its export
 * name, in its preview, so its mixins run in the browser. One per module, on
 * the server and in the browser alike; `moduleUrl` is the module's own URL,
 * which names the entry.
 */
export function examplePreviewEntry(module: Record<string, unknown>, moduleUrl: string) {
  let entry = previewEntries.get(module)
  if (entry) return entry
  entry = clientEntry(
    `${moduleUrl}#${previewExport}`,
    function DocsExamplePreview(handle: Handle<ExamplePreviewEntryProps>) {
      return () => {
        let { example, props = {}, ...options } = handle.props
        let Example = module[example]
        if (typeof Example !== 'function') throw new Error(`${moduleUrl} doesn't export ${example}`)
        let Shown = Example as ExampleComponent
        return (
          <GuardedPreview {...options}>
            <Shown {...props} />
          </GuardedPreview>
        )
      }
    },
  )
  previewEntries.set(module, entry)
  return entry
}
