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
            <Code>remix@3.3.0</Code>, and the CLI refuses an app on another major version.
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
          run, also when a script never loads. Native controls stay native: a select or combobox is a native select
          until its script runs. Each component page has a <strong>Without JavaScript</strong> section that says what
          works before its script, and these docs show their own examples the same way. See{' '}
          <A to="docs/installation/#client-entries">Start the browser runtime</A> for what makes them interactive.
        </P>
      </Section>
    </>
  ),
}
