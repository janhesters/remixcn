import type { DocsPage } from '../page.ts'
import { A, Code, List, P, Section, Snippet } from '../ui.tsx'

const sections = {
  setup: { id: 'set-up', title: 'Set up' },
  testing: { id: 'testing', title: 'Testing' },
  docs: { id: 'docs', title: 'Documenting a component' },
  rules: { id: 'rules', title: 'The rules every change keeps' },
}

export const page: DocsPage = {
  path: 'docs/contributing/',
  title: 'Contributing',
  summary: 'How to work on RemixCN: the workspace, its checks and the contracts every change keeps.',
  seo: { title: 'Contributing to RemixCN' },
  keywords: ['contribute', 'bun', 'checks', 'tests', 'testing', 'playwright', 'docs', 'AGENTS.md'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.setup}>
        <Snippet title="Terminal" code={'bun install --frozen-lockfile\nbun run check'} label="the setup commands" />
        <P>
          <Code>bun run check</Code> runs every check, from formatting to the browser tests in Chromium, Firefox and
          WebKit. CI runs the same checks for every pull request.
        </P>
      </Section>
      <Section {...sections.testing}>
        <P>
          Each check is a lane that runs alone, so you run only what your change touches. Tests sit beside the code they
          test.
        </P>
        <Snippet
          title="Terminal"
          code={
            'bun run typecheck\nbun run test\nbun run check test browser --project chromium\nbun run check e2e --project firefox\nbun run check:components'
          }
          label="the test commands"
        />
        <List>
          <li>
            <Code>*.test.ts</Code> runs on the server: logic, server HTML, the registry and the CLI, which{' '}
            <Code>test/cli.test.ts</Code> packs and installs into a clean Remix app.
          </li>
          <li>
            <Code>*.test.browser.tsx</Code> runs a component in Chromium, Firefox and WebKit, with real keyboard and
            pointer input.
          </li>
          <li>
            <Code>*.test.e2e.ts</Code> serves a fixture app or this site locally and drives it as a user would: with
            JavaScript, without it, and with a script that never loads. <Code>test/accessibility.ts</Code> runs
            axe-core's WCAG 2.2 A and AA rules on a page.
          </li>
          <li>
            Browsers need Playwright's builds: <Code>bunx playwright install chromium firefox webkit</Code>.
          </li>
        </List>
      </Section>
      <Section {...sections.docs}>
        <P>
          A component page is a short module in <Code>apps/docs/app/content/components/</Code>. The page reads
          everything else from the source: the title and summary from the catalog and the registry, the files an install
          copies, the API tables from each mixin's options, each namespace's roles, each component's props, and their
          JSDoc and events, and the examples from the example file's exports and their JSDoc. A renamed prop or a new
          example shows up without an edit, and a missing description fails the build.
        </P>
      </Section>
      <Section {...sections.rules}>
        <List>
          <li>
            Components import only <Code>remix/component</Code> and each other, and add no dependency.
          </li>
          <li>Native elements first: links, buttons and forms work before any script runs.</li>
          <li>Tests with invented data, in real browsers, for every behavior a change adds.</li>
        </List>
        <P>
          <A href="https://github.com/janhesters/remixcn/blob/main/AGENTS.md">AGENTS.md</A> describes the layout, the
          commands and every contract.
        </P>
      </Section>
    </>
  ),
}
