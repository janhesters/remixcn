import { exitCodes } from '../../../../packages/cli/src/errors.ts'
import { registryItemSchemaUrl, registrySchemaUrl } from '../../../../packages/cli/src/registry.ts'
import { registryUrl, rewriteOption, shadcnComponentsJson } from '../install.ts'
import type { DocsPage } from '../page.ts'
import { buildMistakes, checkedWith, exampleNamespace, servedUrl } from '../registry-example.ts'
import { A, Code, List, P, ReferenceTable, Section } from '../ui.tsx'

const sections = {
  schemas: { id: 'schemas', title: 'Which schemas does a registry follow?' },
  urls: { id: 'url-templates', title: 'How do registry URLs work?' },
  dependencies: { id: 'dependency-urls', title: 'Why do served items name their dependencies by URL?' },
  namespaces: { id: 'namespaces', title: 'Can my registry use its own namespace?' },
  targets: { id: 'targets', title: 'Where do the files land?' },
  licenses: { id: 'license-files', title: 'Why does every item install license files?' },
  build: { id: 'build-errors', title: 'What does the registry build refuse?' },
  resolution: { id: 'resolution-errors', title: "Why doesn't an item or an import resolve?" },
  overwrite: { id: 'overwrite', title: 'What happens when a file already exists?' },
}

const itemUrl = `${servedUrl()}button.json`

const targets: Array<[path: string, target: string, lands: string]> = [
  ['registry/ui/<file>', '@ui/<file>', 'aliases.ui, such as app/ui/public/components/ui/'],
  ['registry/lib/<file>', '@lib/<file>', 'aliases.lib, such as app/ui/public/lib/'],
  ['registry/examples/<file>', '@components/<file>', 'aliases.components, such as app/ui/public/components/'],
  ['registry/blocks/<block>/<file>', '@components/blocks/<block>/<file>', 'app/ui/public/components/blocks/<block>/'],
  ['LICENSE, THIRD_PARTY_NOTICES.md', '@lib/remixcn/<file>', 'app/ui/public/lib/remixcn/'],
]

const resolutionErrors: Array<[says: string, fix: string]> = [
  [
    `Unknown registry "@other". Make sure it is defined under "registries" in your components.json or package.json file`,
    'Map the namespace in components.json, or add the item by its URL.',
  ],
  [
    `The item at ${servedUrl()}buton.json was not found. It may not exist at the registry.`,
    'Check the name. When a dependency is missing, rebuild with the --url you serve the folder at.',
  ],
  [
    'Invalid configuration found',
    "components.json lacks one of shadcn's settings, such as style or tailwind, or holds a field it doesn't know. Use the components.json Installation shows.",
  ],
  [
    'TS2877, from TypeScript after the install, on each #remixcn/ import',
    `Delete "${rewriteOption}" from tsconfig.json.`,
  ],
]

export const page: DocsPage = {
  path: 'docs/registry/faq/',
  title: 'Registry FAQ',
  navTitle: 'FAQ',
  summary:
    "Answers about RemixCN registries: schemas, URL templates, dependency URLs, targets, license files, and the errors the build and shadcn's CLI give.",
  seo: { title: 'RemixCN registry FAQ' },
  keywords: [
    'registry',
    'faq',
    'questions',
    'schema',
    'url template',
    '{name}',
    'registryDependencies',
    'target',
    'license',
    'error',
    'overwrite',
    'conflict',
    'namespace',
    'shadcn',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.schemas}>
        <P>A registry built with RemixCN's registry build has three kinds of JSON, each with its own schema:</P>
        <List>
          <li>
            <strong>registry.json and the payloads</strong> follow shadcn's <A href={registrySchemaUrl}>registry</A> and{' '}
            <A href={registryItemSchemaUrl}>registry item</A> schemas, which the build names in <Code>$schema</Code>.
            RemixCN's tests check its own index and every payload with shadcn {checkedWith.shadcn}'s schemas. RemixCN
            ships a subset: the item fields the <A to="docs/registry/#item-format">Registry guide</A> lists, and no
            others.
          </li>
          <li>
            <strong>registry/catalog.json</strong> is RemixCN's own, and no shadcn tool reads it: a{' '}
            <Code>namespace</Code>, a <Code>homepage</Code>, <Code>entries</Code> and <Code>helpers</Code> with each
            item's name, title, kind, source and target, and, when a registry has them, <Code>patterns</Code> and{' '}
            <Code>blocks</Code>. The <A to="docs/registry/examples/#catalog-json">walkthrough</A> shows one.
          </li>
          <li>
            <strong>components.json</strong> in the app follows{' '}
            <A href={shadcnComponentsJson.$schema}>shadcn's schema</A>, with <Code>style</Code> and{' '}
            <Code>tailwind</Code>, as <A to="docs/installation/#shadcn">Installation</A> shows. shadcn's CLI refuses a
            field it doesn't know.
          </li>
        </List>
      </Section>
      <Section {...sections.urls}>
        <P>
          <Code>registries</Code> in <Code>components.json</Code> maps a namespace to a URL template.{' '}
          <Code>{'{name}'}</Code> becomes the item's name, so <Code>{exampleNamespace}/button</Code> with{' '}
          <Code>{`${servedUrl()}{name}.json`}</Code> loads <Code>{itemUrl}</Code>. RemixCN's own entry is{' '}
          <Code>{registryUrl}</Code>.
        </P>
        <P>
          RemixCN's tests use shadcn's CLI with a plain <Code>{'{name}'}</Code> template, by namespace and by URL. Its
          other forms, such as an object with headers, are shadcn's, and RemixCN doesn't check them.
        </P>
      </Section>
      <Section {...sections.dependencies}>
        <P>
          So an item installs from its URL alone. In <Code>registry.json</Code>, a dependency is{' '}
          <Code>@remixcn/name</Code>. The build writes it as the URL of that item's payload under <Code>--url</Code>,
          which defaults to <Code>r/</Code> under the registry's homepage. With <Code>--url {servedUrl()}</Code>,{' '}
          <Code>@remixcn/cx</Code> becomes <Code>{servedUrl()}cx.json</Code>.
        </P>
        <List>
          <li>
            shadcn's CLI follows those URLs, so <Code>npx shadcn@latest add {itemUrl}</Code> installs the whole graph
            without a <Code>registries</Code> entry.
          </li>
          <li>
            Build for the URL you serve at. A payload built for another URL names dependencies that aren't there, and
            the install stops on the first one.
          </li>
        </List>
      </Section>
      <Section {...sections.namespaces}>
        <P>
          Yes, in the app. The namespace is the app's name for a registry: any <Code>@name</Code> in{' '}
          <Code>components.json</Code> can point at your build, as <Code>{exampleNamespace}</Code> does in the{' '}
          <A to="docs/registry/examples/#install-with-shadcn">walkthrough</A>.
        </P>
        <List>
          <li>
            In the registry, <Code>name</Code> is the catalog's <Code>namespace</Code> without its <Code>@</Code>.
          </li>
          <li>
            <Code>registryDependencies</Code> name items of the same <Code>registry.json</Code> as{' '}
            <Code>@remixcn/name</Code>, and source imports them through the <Code>#remixcn/</Code> aliases, whatever the
            namespace. The build turns each dependency into a URL, so shadcn's CLI never reads that prefix.
          </li>
          <li>
            An item can depend only on items of its own <Code>registry.json</Code>. The build refuses any other
            dependency.
          </li>
        </List>
      </Section>
      <Section {...sections.targets}>
        <P>
          Each file's target is a placeholder for a directory of the app. The build gives each source folder one target,
          and refuses any other:
        </P>
        <ReferenceTable
          label="Targets"
          columns={['Source', 'Target', 'Lands in']}
          rows={targets.map(([path, target, lands]) => [<Code>{path}</Code>, <Code>{target}</Code>, lands])}
        />
        <List>
          <li>
            shadcn's CLI resolves the aliases through the <Code>package.json</Code> imports Installation shows, and puts
            the files at these paths.
          </li>
          <li>
            One registry can't install two files at one target, apart from RemixCN's icon library items, which replace
            each other's <Code>icons.tsx</Code>. Two registries can, such as two themes at{' '}
            <Code>app/ui/public/lib/theme.css</Code>: the second install then meets a file that differs, as{' '}
            <A href="#overwrite">below</A>.
          </li>
        </List>
      </Section>
      <Section {...sections.licenses}>
        <P>
          So the code arrives with its license. One item, <Code>licenses</Code>, ships <Code>LICENSE</Code> and{' '}
          <Code>THIRD_PARTY_NOTICES.md</Code> as <Code>registry:file</Code> to <Code>@lib/remixcn/</Code>.
        </P>
        <List>
          <li>
            Every item with source must reach it through its <Code>registryDependencies</Code>, directly or through a
            dependency. No other item may ship either file.
          </li>
          <li>
            shadcn's CLI copies them byte for byte, as every <Code>registry:file</Code>.
          </li>
          <li>
            It drops the comments at the top of each TypeScript file, the license header among them. The license texts
            still arrive.
          </li>
        </List>
      </Section>
      <Section {...sections.build}>
        <P>
          The registry build checks everything first. On a mistake, it lists each problem, writes nothing and exits with
          the <Code>REGISTRY</Code> error (exit code {exitCodes.REGISTRY}). These come from the{' '}
          <A to="docs/registry/examples/">walkthrough's</A> registry, each with one mistake:
        </P>
        <ReferenceTable
          label="Build errors"
          columns={['Mistake', 'The build says', 'Fix']}
          rows={buildMistakes.map(({ mistake, says, fix }) => [mistake, <Code>{says}</Code>, fix])}
        />
        <P>
          Give the build an output folder of its own. It replaces the whole folder, so every JSON file already in it
          goes, also one the build didn't write. A folder that holds anything else, such as an HTML page or a folder
          other than the build's own <Code>presets</Code>, stops the build with the <Code>CONFLICT</Code> error (exit
          code {exitCodes.CONFLICT}), and stays as it was. The{' '}
          <A to="docs/registry/#build-a-registry">Registry guide</A> lists every check.
        </P>
      </Section>
      <Section {...sections.resolution}>
        <P>shadcn's CLI and TypeScript say why:</P>
        <ReferenceTable
          label="Resolution errors"
          columns={['It says', 'Fix']}
          rows={resolutionErrors.map(([says, fix]) => [<Code>{says}</Code>, fix])}
        />
        <P>
          The <A to="docs/cli/#troubleshooting">CLI page</A> lists more.
        </P>
      </Section>
      <Section {...sections.overwrite}>
        <List>
          <li>shadcn's CLI leaves a file that matches the registry as it is, so running it again changes nothing.</li>
          <li>
            It asks about each file that differs, such as{' '}
            <Code>The file cx.ts already exists. Would you like to overwrite?</Code>, also with <Code>--yes</Code>.
            Without an answer, it keeps your file. <Code>--overwrite</Code> replaces it without asking, and{' '}
            <Code>--dry-run</Code> shows every change first.
          </li>
        </List>
      </Section>
    </>
  ),
}
