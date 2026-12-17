import type { DocsPage } from '../page.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'

const sections = {
  model: { id: 'components', title: 'Components are Remix components' },
  props: { id: 'props', title: 'Props are element props' },
  mix: { id: 'mixins', title: 'Mixins: styles, events and refs' },
  events: { id: 'events', title: 'Events and controlled state' },
  navigation: { id: 'navigation', title: 'Navigation and frame reloads' },
  refs: { id: 'refs', title: 'Refs' },
  entries: { id: 'client-entries', title: 'Client entries' },
  react: { id: 'not-react', title: 'Not React' },
}

export const page: DocsPage = {
  path: 'docs/remix-components/',
  title: 'Remix components, events and refs',
  navTitle: 'Remix components',
  summary:
    "How RemixCN components use Remix 3's own component model: element props, mixins, DOM events, refs and client entries.",
  seo: { title: 'How RemixCN uses Remix 3 components, events and refs' },
  keywords: [
    'remix/component',
    'handle',
    'mix',
    'on',
    'ref',
    'css',
    'events',
    'custom events',
    'controlled',
    'uncontrolled',
    'clientEntry',
    'hydration',
    'pending',
    'reloadStart',
    'FrameReloadStartEvent',
    'react',
    'asChild',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.model}>
        <P>
          An entry gives you mixins for the elements you render, such as <Code>button()</Code> or <Code>bubble()</Code>,
          and a Remix 3 component from <Code>remix/component</Code> only where an element can't hold it, such as a
          Context its parts share: a function that gets a <Code>handle</Code> and returns a render function. The server
          renders both to HTML, and in the browser they run inside the client entry that renders them.{' '}
          <Code>node_modules/remix/guides/04-rendering-ui.md</Code> and <Code>05-interactivity.md</Code> in your app
          explain the model.
        </P>
      </Section>
      <Section {...sections.props}>
        <P>
          A part takes the props of the native element it renders, such as <Code>{"Props<'button'>"}</Code>, and adds
          its own. Its API table on the component page says which element, which props it adds, and which it keeps for
          itself. Attributes go through to the element: <Code>id</Code>, <Code>name</Code>, <Code>aria-*</Code>,{' '}
          <Code>data-*</Code> and <Code>form</Code> work as on the element. Use HTML's names: <Code>for</Code> on a
          label and <Code>class</Code>, as Remix does.
        </P>
        <P>
          A part may also build on another part and take its props. Its table then lists only the props it adds, and the
          other part's section lists the ones it inherits. On Stack Trace's page, for example,{' '}
          <A to="docs/ai-elements/stack-trace/#api-stacktrace">StackTrace</A> takes the props of StackTraceDetail, and{' '}
          <A to="docs/ai-elements/stack-trace/#api-stacktracedetail">its section</A> lists them, the stack and its
          labels among them.
        </P>
      </Section>
      <Section {...sections.mix}>
        <P>
          Each part forwards <Code>mix</Code> to its element, so the mixins of <Code>remix/component</Code> reach it:{' '}
          <Code>css()</Code> for styles, <Code>on()</Code> for events and <Code>ref()</Code> for the element itself.
          Pass one or a list.
        </P>
        <Snippet
          title="TSX"
          code={`import { css, on } from 'remix/component'
import { button } from '#remixcn/ui/button.tsx'

<button
  mix={[
    button({ variant: 'outline' }),
    css({ width: '100%' }),
    on('click', () => {
      saved = true
      void handle.update()
    }),
  ]}
>
  Save draft
</button>`}
          label="mixins on a button"
        />
        <P>
          An entry with a native look gives it as a mixin, such as <Code>button()</Code>, so you render the element: a
          link keeps its role and navigation while it looks like a button,{' '}
          <Code>{'<a href="/invoices" mix={button()}>'}</Code>. This is where shadcn uses <Code>asChild</Code>.
        </P>
        <P>
          An entry with several parts gives each role as a mixin of its namespace, such as Bubble's and Marker's in a
          thread: a separator, a group of two bubbles, one with a named reaction, and a status:
        </P>
        <Snippet
          title="TSX"
          code={`import { CheckIcon } from '#remixcn/lib/icons.tsx'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { marker } from '#remixcn/ui/marker.tsx'

<section aria-label="Invoice 42">
  <div mix={marker({ variant: 'separator' })}>
    <span mix={marker.content()}>Today</span>
  </div>
  <div mix={bubble.group()}>
    <div mix={bubble({ variant: 'muted', align: 'end' })}>
      <p mix={bubble.content()}>Is invoice 42 paid?</p>
    </div>
    <div mix={bubble({ variant: 'muted', align: 'end' })}>
      <p mix={bubble.content()}>It was due on Friday.</p>
      <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
        <span>👍</span>
      </div>
    </div>
  </div>
  <div role="status" mix={marker()}>
    <span mix={marker.icon()}>
      <CheckIcon />
    </span>
    <span mix={marker.content()}>Invoice 42 paid</span>
  </div>
</section>`}
          label="roles on a thread's elements"
        />
        <P>
          The <A to="docs/components/bubble/">Bubble</A> and <A to="docs/components/marker/">Marker</A> pages show every
          example.
        </P>
        <P>
          The behavior widgets share, such as dismissal, focus and keyboard navigation, comes as{' '}
          <A to="docs/utils/mixins/">mixins</A> for your own elements too.
        </P>
      </Section>
      <Section {...sections.events}>
        <P>
          A control built on a native element dispatches the element's own events: a checkbox or a switch sends{' '}
          <Code>change</Code>, an input sends <Code>input</Code>, a form sends <Code>submit</Code>. To control one, pass
          its value and update it from the event:
        </P>
        <Snippet
          title="TSX"
          code={`<Switch
  checked={enabled}
  mix={on('change', (event) => {
    enabled = event.currentTarget.checked
    void handle.update()
  })}
/>`}
          label="a controlled switch"
        />
        <P>
          A composite part without one native element, such as Toggle Group, Accordion or Tabs, dispatches a typed DOM
          event that bubbles, such as <Code>ToggleGroupChangeEvent</Code>. Listen with its mixin,{' '}
          <Code>onToggleGroupChange((event) =&gt; …)</Code>, and read <Code>event.value</Code>. Most are cancelable:{' '}
          <Code>event.preventDefault()</Code> keeps the current state. They take the place of shadcn's{' '}
          <Code>onValueChange</Code>. A component that builds its elements from data, such as Calendar, dispatches them
          from its root, so you listen in its <Code>mix</Code> with <Code>onCalendarChange()</Code>. Parts that run only
          inside your client entry, such as Dropdown Menu and Menubar, may also take Base UI's callbacks, such as{' '}
          <Code>onValueChange</Code> and <Code>onOpenChange</Code>. Each component page lists its events, callbacks and
          their fields.
        </P>
        <P>
          Without a value prop, a part keeps its own state from <Code>defaultValue</Code>, <Code>defaultChecked</Code>{' '}
          or <Code>defaultOpen</Code>, and the event still tells you about each change.
        </P>
      </Section>
      <Section {...sections.navigation}>
        <P>
          Native links and form submissions dispatch <Code>rmx:navigation</Code> when Remix intercepts them. Mix{' '}
          <Code>pending()</Code> from <Code>#remixcn/lib/navigation.ts</Code> onto a link, submit button, or form to set{' '}
          <Code>data-pending</Code> and <Code>aria-busy="true"</Code> while its own navigation runs, until{' '}
          <Code>event.finished</Code> settles.
        </P>
        <P>
          An independent <Code>frame.reload()</Code> dispatches no <Code>rmx:navigation</Code> event. Listen to{' '}
          <Code>reloadStart</Code> on the frame handle and follow <Code>FrameReloadStartEvent.finished</Code> to track
          completion, cancellation, or failure:
        </P>
        <Snippet
          title="TSX"
          code={`import { clientEntry, on } from 'remix/component'
import type { FrameReloadStartEvent, Handle } from 'remix/component'

export const RefreshStatus = clientEntry(import.meta.url, function RefreshStatus(handle: Handle) {
  let reloading = false
  let status = ''
  let active: FrameReloadStartEvent | undefined

  handle.frame.addEventListener(
    'reloadStart',
    (event) => {
      active = event
      reloading = true
      status = 'Refreshing…'
      void handle.update()

      void event.finished.then(
        (reloadSignal) => {
          if (active !== event || handle.signal.aborted) return
          reloading = false
          status = reloadSignal.aborted ? 'Refresh cancelled' : 'Up to date'
          void handle.update()
        },
        () => {
          if (active !== event || handle.signal.aborted) return
          reloading = false
          status = 'Refresh failed'
          void handle.update()
        },
      )
    },
    { signal: handle.signal },
  )

  return () => (
    <div>
      <button
        type="button"
        aria-busy={reloading ? 'true' : undefined}
        mix={on('click', () => void handle.frame.reload())}
      >
        Refresh
      </button>
      <span role="status">{status}</span>
    </div>
  )
})`}
          label="following an independent frame reload with reloadStart"
        />
      </Section>
      <Section {...sections.refs}>
        <P>
          There's no <Code>forwardRef</Code>. Pass <Code>ref()</Code> with <Code>mix</Code>: it calls you with the
          element once it's in the document, and with a signal that aborts when it leaves.
        </P>
        <Snippet
          title="TSX"
          code={`import { ref } from 'remix/component'
import { input } from '#remixcn/ui/input.tsx'

<input
  name="email"
  mix={[
    input(),
    ref((element, signal) => {
      element.focus()
      signal.addEventListener('abort', () => console.log('removed'))
    }),
  ]}
/>`}
          label="a ref mixin"
        />
      </Section>
      <Section {...sections.entries}>
        <P>
          <Code>clientEntry(import.meta.url, Component)</Code> marks a component that hydrates in the browser. Remix
          serializes an entry's own props to JSON and renders plain (non-entry) component children on the server to
          static HTML. Since Remix 3.4 (and on pinned Remix 3.5), a nested <Code>clientEntry()</Code> passed in props or
          children hydrates independently, keeps its state across outer updates and frame reloads, loads dynamically
          when rendered later (such as inside a closed dialog or portal), and reads context set via{' '}
          <Code>handle.context.set()</Code> on the outer entry during server rendering:
        </P>
        <Snippet
          title="TSX"
          code={`import { clientEntry, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

export const CounterButton = clientEntry(import.meta.url, function CounterButton(handle: Handle<{ label: string }>) {
  let count = 0
  return () => (
    <button
      type="button"
      mix={on('click', () => {
        count++
        void handle.update()
      })}
    >
      {handle.props.label}: {count}
    </button>
  )
})

export const PanelShell = clientEntry(
  import.meta.url,
  function PanelShell(handle: Handle<{ title: string; children?: RemixNode }>) {
    let open = true
    handle.context.set({ title: handle.props.title })
    return () => (
      <section>
        <button
          type="button"
          mix={on('click', () => {
            open = !open
            void handle.update()
          })}
        >
          {open ? 'Hide' : 'Show'} {handle.props.title}
        </button>
        {open ? <div>{handle.props.children}</div> : null}
      </section>
    )
  },
)

// Server-rendered: PanelShell and CounterButton hydrate independently.
// <PanelShell title="Billing"><CounterButton label="Approvals" /></PanelShell>`}
          label="nested client entries hydrating independently on Remix 3.5"
        />
        <List>
          <li>
            Parts that take your mixins or callback functions, or plain compound parts whose non-entry children share
            live updates, stay plain components rather than entries themselves. Put them in a component of yours that
            you mark with <Code>clientEntry(...)</Code>, as every example on these pages does.
          </li>
          <li>
            Give an entry only serializable props: strings, numbers, booleans, arrays, plain objects, and nested{' '}
            <Code>clientEntry()</Code> elements. Keep functions and mixins inside the entry.
          </li>
          <li>
            The server's HTML must work without the entry: links navigate, forms submit, and each component page says
            what works before its script runs.
          </li>
        </List>
      </Section>
      <Section {...sections.react}>
        <P>
          RemixCN has no React version and works with no React library, shadcn plugin, Tailwind setup or headless UI
          kit. It adapts shadcn/ui's design and Base UI's behavior to Remix's own components: there are no hooks,
          providers, <Code>asChild</Code> or <Code>className</Code> props. The{' '}
          <A to="docs/installation/">Installation</A> page shows the native Remix setup it needs.
        </P>
      </Section>
    </>
  ),
}
