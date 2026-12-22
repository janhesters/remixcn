import type { DocsPage } from '../page.ts'
import { A, Code, List, P, Section } from '../ui.tsx'

const sections = {
  license: { id: 'license', title: 'License' },
  credits: { id: 'credits', title: 'Credits' },
  copies: { id: 'your-copies', title: 'In your copies' },
}

export const page: DocsPage = {
  path: 'docs/licenses/',
  title: 'Licenses and credits',
  summary: "RemixCN is MIT licensed. It adapts shadcn/ui, Base UI, input-otp and Lucide's icons, and builds on Remix.",
  seo: { title: 'RemixCN licenses and credits' },
  keywords: ['license', 'mit', 'credits', 'notices', 'shadcn', 'base ui', 'remix'],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.license}>
        <P>
          RemixCN is MIT licensed, Copyright (c) 2026 Jan Hesters:{' '}
          <A href="https://github.com/janhesters/remixcn/blob/main/LICENSE">LICENSE</A>. Every component you copy by
          hand keeps its license header, and shadcn's CLI installs the license texts with it.
        </P>
      </Section>
      <Section {...sections.credits}>
        <P>
          RemixCN adapts <A href="https://github.com/shadcn-ui/ui">shadcn/ui</A> (MIT, Copyright (c) 2023 shadcn) and
          the accessible behavior of <A href="https://github.com/mui/base-ui">Base UI</A> (MIT, Copyright (c) 2019
          Material-UI SAS), and builds on <A href="https://github.com/remix-run/remix">Remix</A> (MIT, Copyright (c)
          2025 Shopify Inc.). Input OTP adapts <A href="https://github.com/guilhermerodz/input-otp">input-otp</A> (MIT,
          Copyright (c) 2024 Guilherme Rodz), and the icons use{' '}
          <A href="https://github.com/lucide-icons/lucide">Lucide</A>'s paths (ISC). The Create editor, presets and
          Dashboard 01 also use the fonts and icon libraries the notices list.{' '}
          <A href="https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md">THIRD_PARTY_NOTICES.md</A>{' '}
          holds their license texts, and{' '}
          <A href="https://github.com/janhesters/remixcn/blob/main/SOURCES.md">SOURCES.md</A> lists what comes from
          where.
        </P>
      </Section>
      <Section {...sections.copies}>
        <List>
          <li>
            Every registry file starts with a header that names it, RemixCN's license, and the projects it adapts. A
            copy by hand keeps it; shadcn's CLI leaves it out of TypeScript files. Keep it when you have it.
          </li>
          <li>
            shadcn's CLI installs <Code>LICENSE</Code> and <Code>THIRD_PARTY_NOTICES.md</Code> in{' '}
            <Code>app/ui/public/lib/remixcn/</Code>, with every item. Copy both when you install by hand.
          </li>
          <li>
            Each component page ends with its sources: the shadcn/ui file, docs and example it adapts, and the Base UI
            behavior it follows.
          </li>
        </List>
      </Section>
    </>
  ),
}
