import type { DocsPage } from '../page.ts'
import { A, Code, List, P, Section } from '../ui.tsx'

const sections = {
  checks: { id: 'what-is-checked', title: 'What is checked' },
  pages: { id: 'per-component', title: 'For each component' },
  gaps: { id: 'what-is-not', title: 'What is not' },
}

export const page: DocsPage = {
  path: 'docs/accessibility/',
  title: 'Accessibility',
  summary: 'What RemixCN checks for each component, and what it leaves to you.',
  seo: {
    title: 'Accessibility of RemixCN components',
    description:
      'What RemixCN checks for each Remix 3 UI component: roles, keyboard use, visible focus, more contrast on request, reduced motion and forced colors, and what it leaves to you.',
  },
  keywords: ['a11y', 'wcag', 'keyboard', 'screen reader', 'contrast', 'focus'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.checks}>
        <List>
          <li>Native elements and ARIA roles, keyboard use and visible focus, in Chromium, Firefox and WebKit.</li>
          <li>
            The default colors are shadcn's, and some of them miss WCAG's ratios, such as control borders and muted text
            on a gray surface. For readers who ask their system for more contrast, the theme switches to stronger ones:
            text at 4.5:1 or more, focus rings and control borders at 3:1 or more, in light and dark themes.
          </li>
          <li>Pages that fit 320px without scrolling sideways, also with text at 200%.</li>
          <li>Reduced motion, forced colors and right-to-left text.</li>
          <li>axe-core's WCAG 2.2 A and AA rules on every example page, with more contrast asked for.</li>
        </List>
      </Section>
      <Section {...sections.pages}>
        <P>
          Each <A to="docs/components/">component page</A> has a <strong>Keyboard and focus</strong> section with its
          keys, roles and the labels you supply, a <strong>Forms</strong> section where it takes part in a form, and a{' '}
          <strong>Without JavaScript</strong> section. Your part is the content: name icon-only buttons with{' '}
          <Code>aria-label</Code>, connect a label to its control with <Code>for</Code>, and keep heading levels in
          order.
        </P>
      </Section>
      <Section {...sections.gaps}>
        <P>
          Screen readers aren't tested, so how they announce a component isn't claimed. Each component's notes list what
          wasn't checked. None of this is an accessibility certification: check your own app with the people who use it.
        </P>
      </Section>
    </>
  ),
}
