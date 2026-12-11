import type { DocsPage } from '../page.ts'
import { A, Code, List, P, Section } from '../ui.tsx'

const sections = {
  runtime: { id: 'runtime', title: 'Runtime' },
  browsers: { id: 'browsers', title: 'Browsers' },
  platform: { id: 'platform-features', title: 'Platform features' },
  without: { id: 'without-javascript', title: 'Without JavaScript' },
}

export const page: DocsPage = {
  path: 'docs/browser-support/',
  title: 'Browser and runtime support',
  navTitle: 'Browser support',
  summary:
    'The Remix and Node versions RemixCN supports, the browsers it is tested in, and what works before scripts run.',
  seo: { title: 'RemixCN browser, Remix and Node support' },
  keywords: [
    'browsers',
    'chromium',
    'chrome',
    'firefox',
    'safari',
    'webkit',
    'node',
    'remix 3',
    'versions',
    'popover',
    'anchor positioning',
    'no javascript',
    'progressive enhancement',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.runtime}>
        <List>
          <li>
            <strong>Remix.</strong> Remix 3. Each registry item records the version it was built with,{' '}
            <Code>remix@3.4.0</Code>, and the CLI refuses an app on another major version.
          </li>
          <li>
            <strong>Node.</strong> 24.3.0 or later, to run the CLI and to render on the server. CI tests the oldest
            supported version and the newest LTS release.
          </li>
          <li>
            <strong>Dependencies.</strong> None at runtime besides <Code>remix</Code>. The components use only{' '}
            <Code>remix/component</Code> and Web APIs, and run in the browser, never Node built-ins.
          </li>
        </List>
      </Section>
      <Section {...sections.browsers}>
        <P>
          Every component's browser and end-to-end tests run in Chromium, Firefox and WebKit, through Playwright 1.64.1,
          for every pull request. That covers the engines of Chrome, Edge, Firefox and Safari. It isn't a test in those
          browsers themselves: Safari, phones and screen readers weren't run, and each component's notes say what wasn't
          checked.
        </P>
      </Section>
      <Section {...sections.platform}>
        <P>RemixCN prefers what the browser already does, and adds a script only for what it lacks:</P>
        <List>
          <li>
            Dialogs and sheets are native <Code>{'<dialog>'}</Code> elements. Popovers, hover cards, tooltips and menus
            use the <Code>popover</Code> attribute and the top layer.
          </li>
          <li>
            Popups sit beside their trigger with CSS anchor positioning, and with a measured position where a browser
            lacks it.
          </li>
          <li>
            Colors use <Code>light-dark()</Code>, and styles use cascade layers. Animations use{' '}
            <Code>@starting-style</Code> and stop with reduced motion.
          </li>
          <li>Where a browser supports invoker commands, a dialog's trigger opens it before any script runs.</li>
        </List>
      </Section>
      <Section {...sections.without}>
        <P>
          The server renders every component to HTML, so a page reads, navigates and submits its forms before scripts
          run, also when a script never loads. In your app, these keep working without a script:
        </P>
        <List>
          <li>
            Native controls: inputs, text areas, checkboxes, radios, switches and sliders type, check, validate, submit
            and reset as the browser's own. A select or combobox is a native select until its script runs.
          </li>
          <li>Links, and forms with their submit and reset buttons.</li>
          <li>
            Popovers and dropdown menus open from their trigger with <Code>popovertarget</Code>, in the middle of the
            screen, and dialogs open and close from their buttons where the browser supports invoker commands.
          </li>
        </List>
        <P>
          Parts that need a script, such as tabs, accordions and tooltips, show the state the server rendered and wait
          for it. Each component page has a <strong>Without JavaScript</strong> section that says exactly what works
          before its script. See <A to="docs/installation/#client-entries">Start the browser runtime</A> for what makes
          them interactive.
        </P>
        <P>The previews on these docs work differently:</P>
        <List>
          <li>
            <strong>Before a preview starts.</strong> The server renders each example inert, so nothing in it takes
            focus, submits or follows a link, which could move this page or reload it and reset the other examples.
            Without JavaScript, or when the script is two seconds late, a note says the example runs with JavaScript.
          </li>
          <li>
            <strong>Once it starts.</strong> The preview stops each primary click on a link and each form submit the
            example leaves to the browser, and says below it where the link goes or what the form would send, with
            passwords hidden. A middle click still opens the link in a new tab. Some destinations are placeholders:{' '}
            <Code>#</Code> is the top of this page, and an app route such as <Code>/echo</Code> doesn't exist here.
            Others exist: Marker's <A to="docs/components/marker/#example-links-and-buttons">Links and buttons</A>{' '}
            example links to its own heading, which the preview names instead of scrolling to. What an example handles
            itself, such as a toast button or a form its own code sends, runs as in your app.
          </li>
        </List>
        <P>
          Read a component's <strong>Without JavaScript</strong> section, not its preview, for how it behaves in your
          app.
        </P>
      </Section>
    </>
  ),
}
