import { json, rewriteOption } from '../install.ts'
import type { DocsPage } from '../page.ts'
import {
  appImports,
  buildCommand,
  builtFiles,
  builtItems,
  checkedWith,
  cliSetup,
  exampleNamespace,
  installCommands,
  installedFiles,
  remixcnCommand,
  remixcnConfig,
  renderCommand,
  renderedButton,
  renderFile,
  renderScript,
  serveCommand,
  servedUrl,
  serveScript,
  shadcnConfig,
  sourceFiles,
  sourceTree,
  typecheckCommand,
} from '../registry-example.ts'
import { A, Code, H3, List, P, ReferenceTable, Section, Snippet } from '../ui.tsx'

const sections = {
  overview: { id: 'overview', title: 'What you build' },
  files: { id: 'source-files', title: 'Write the source files' },
  build: { id: 'build', title: 'Build the payloads' },
  serve: { id: 'serve', title: 'Serve the folder' },
  remixcn: { id: 'install-with-remixcn', title: 'Install with remixcn' },
  shadcn: { id: 'install-with-shadcn', title: "Install with shadcn's CLI" },
  installed: { id: 'installed-files', title: 'The installed files' },
  render: { id: 'type-check-and-render', title: 'Type-check and render' },
}

const source = (path: string) => sourceFiles.find((file) => file.path === path)!.content
const commands = installCommands()
const payload = builtFiles().get('button.json')!

export const page: DocsPage = {
  path: 'docs/registry/examples/',
  title: 'Registry examples',
  navTitle: 'Examples',
  summary:
    'Build a small registry with remixcn build: a Button that imports a helper, served from a local folder and installed into a Remix 3 app with remixcn or shadcn.',
  seo: { title: 'Build a shadcn registry for Remix 3' },
  keywords: [
    'registry',
    'example',
    'walkthrough',
    'remixcn build',
    'registry.json',
    'catalog.json',
    'payload',
    'serve',
    'shadcn add',
    'registryDependencies',
    'helper',
  ],
  sections: Object.values(sections),
  Content: () => () => (
    <>
      <Section {...sections.overview}>
        <P>
          This walkthrough builds the smallest registry with an item that imports a helper. It starts where the{' '}
          <A to="docs/registry/#build-a-registry">Registry guide's Build a registry</A> section ends. You write four
          items:
        </P>
        <List>
          <li>
            <Code>button</Code>, a component that imports <Code>cx</Code>;
          </li>
          <li>
            <Code>cx</Code>, a helper that joins class names;
          </li>
          <li>
            <Code>theme</Code>, the tokens the button reads;
          </li>
          <li>
            <Code>licenses</Code>, the license texts every item installs.
          </li>
        </List>
        <P>
          You build it with <Code>remixcn build</Code>, serve it on your machine, and install Button into a Remix 3 app
          with <Code>remixcn add</Code> or with shadcn's CLI. Each install brings all four items. The app then
          type-checks and renders the button with its helper.
        </P>
        <P>
          RemixCN's tests follow these steps with the same files and commands, in a clean folder and a fresh Remix app:
          remix {checkedWith.remix}, shadcn {checkedWith.shadcn}, TypeScript {checkedWith.typescript}, and Node{' '}
          {checkedWith.node} or later.
        </P>
      </Section>
      <Section {...sections.files}>
        <P>The registry is a folder with this layout:</P>
        <Snippet title="my-registry/" code={sourceTree} label="the registry's files" />
        <H3 id="registry-json">registry.json</H3>
        <P>
          It lists every item in shadcn's registry format. Each file has a <Code>path</Code> in the folder, a{' '}
          <Code>type</Code>, and a <Code>target</Code> in the app. <Code>registryDependencies</Code> names the items of
          the same registry as <Code>@remixcn/name</Code>.
        </P>
        <Snippet title="registry.json" code={source('registry.json')} label="the example registry.json" />
        <H3 id="catalog-json">registry/catalog.json</H3>
        <P>
          <Code>remixcn build</Code> also reads this catalog. It gives each component or helper its title, its kind, the
          upstream file it adapts, and its file. The build copies <Code>source</Code> into the item's <Code>meta</Code>.
          The <Code>licenses</Code> item ships no registry file, so it needs no entry.
        </P>
        <Snippet title="registry/catalog.json" code={source('registry/catalog.json')} label="the example catalog" />
        <H3 id="sources">The source</H3>
        <P>
          The component imports the helper through the <Code>#remixcn/lib/</Code> alias and <Code>remix/component</Code>
          , nothing else. Each file starts with its license header.
        </P>
        <Snippet title="registry/ui/button.tsx" code={source('registry/ui/button.tsx')} label="the Button source" />
        <Snippet title="registry/lib/cx.ts" code={source('registry/lib/cx.ts')} label="the cx helper" />
        <Snippet title="registry/lib/theme.css" code={source('registry/lib/theme.css')} label="the theme" />
        <H3 id="license-files">The license files</H3>
        <P>
          <Code>LICENSE</Code> holds your license, and <Code>THIRD_PARTY_NOTICES.md</Code> the license texts of the code
          you adapted. The <Code>licenses</Code> item installs both beside the helpers. Put your own texts in them; the
          build needs both files to exist.
        </P>
        <Snippet title="LICENSE" code={source('LICENSE')} label="the example LICENSE" />
        <Snippet
          title="THIRD_PARTY_NOTICES.md"
          code={source('THIRD_PARTY_NOTICES.md')}
          label="the example THIRD_PARTY_NOTICES.md"
        />
      </Section>
      <Section {...sections.build}>
        <P>
          remixcn isn't on npm yet, so run it from a clone of its repository. It uses only Node's built-ins, so the
          clone needs no install, and Node {checkedWith.node} or later runs its TypeScript as it is. Clone it beside
          your registry, and keep its path in <Code>REMIXCN</Code>:
        </P>
        <Snippet title="Terminal" code={cliSetup} label="get remixcn" />
        <P>
          Every <Code>{remixcnCommand}</Code> command below runs that executable. Then run the build in the registry's
          folder. <Code>--url</Code> names where you serve the output, so each dependency can name its payload by URL:
        </P>
        <Snippet title="Terminal" code={buildCommand()} label="the build command" />
        <P>
          It prints{' '}
          <Code>
            ✓ Built {builtItems.length} items: {builtItems.join(', ')}
          </Code>{' '}
          and writes <Code>dist/r/registry.json</Code>, the index, and one payload per item. This is{' '}
          <Code>dist/r/button.json</Code>: the item, each file's content, its dependencies as URLs, and the{' '}
          <Code>meta</Code> the build adds.
        </P>
        <Snippet title="dist/r/button.json" code={payload} label="the Button payload" />
        <P>
          A mistake stops the build before it writes anything. The <A to="docs/registry/faq/#build-errors">FAQ</A> lists
          the common ones.
        </P>
      </Section>
      <Section {...sections.serve}>
        <P>
          Any static host serves the folder, such as GitHub Pages. To try it on your machine, save this script as{' '}
          <Code>serve.mjs</Code>. It uses only Node's built-ins and serves the payloads at <Code>{servedUrl()}</Code>:
        </P>
        <Snippet title="serve.mjs" code={serveScript} label="the serve script" />
        <Snippet title="Terminal" code={serveCommand} label="the serve command" />
        <P>
          <Code>remixcn</Code> loads plain <Code>http://</Code> only from <Code>localhost</Code>, <Code>127.0.0.1</Code>{' '}
          and <Code>[::1]</Code>, so a registry on another host needs HTTPS. shadcn's CLI loads this local URL too.
        </P>
      </Section>
      <Section {...sections.remixcn}>
        <P>
          Set up a Remix 3 app for <Code>remixcn</Code> by hand, with the <Code>components.json</Code> and aliases the{' '}
          <A to="docs/installation/#components-json">Installation guide</A> shows. Skip <Code>remixcn init</Code> here:
          it installs RemixCN's theme where this registry's theme lands too, and the next install would stop on that
          conflict. Map the <Code>#remixcn/</Code> aliases in <Code>package.json</Code>:
        </P>
        <Snippet title="package.json" code={json({ imports: appImports })} label="the import aliases" />
        <P>
          Then add your registry to <Code>components.json</Code> under a namespace of your choice, here{' '}
          <Code>{exampleNamespace}</Code>:
        </P>
        <Snippet title="components.json" code={json(remixcnConfig())} label="components.json for remixcn" />
        <P>Install Button by its name in the namespace, or by its payload's URL. Both install the same files:</P>
        <Snippet
          title="Terminal"
          code={`${commands.remixcn.namespaced}\n${commands.remixcn.url}`}
          label="the remixcn add commands"
        />
        <P>
          The first command creates five files. The second finds them up to date and changes nothing.{' '}
          <Code>remixcn add</Code> rewrites the <Code>#remixcn/lib/cx.ts</Code> import to a relative path and keeps each
          file's license header.
        </P>
      </Section>
      <Section {...sections.shadcn}>
        <P>
          Or use an app set up for shadcn's CLI, as the <A to="docs/installation/#shadcn">Installation guide</A> shows:
          the same <Code>package.json</Code> aliases, <Code>{`"${rewriteOption}"`}</Code> deleted from{' '}
          <Code>tsconfig.json</Code>, and shadcn's <Code>components.json</Code> with your namespace:
        </P>
        <Snippet title="components.json" code={json(shadcnConfig())} label="components.json for shadcn" />
        <Snippet
          title="Terminal"
          code={`${commands.shadcn.namespaced}\n${commands.shadcn.url}`}
          label="the shadcn add commands"
        />
        <P>
          The URL form needs no <Code>{exampleNamespace}</Code> entry: shadcn's CLI follows the dependency URLs in the
          payload. It keeps the <Code>#remixcn/lib/cx.ts</Code> import, which the aliases resolve, and drops the
          comments at the top of each TypeScript file, its license header among them. Your <Code>package.json</Code>{' '}
          stays as it was.
        </P>
      </Section>
      <Section {...sections.installed}>
        <P>Both installers put the same files in the same places:</P>
        <ReferenceTable
          label="The installed files"
          columns={['Item', 'Source', 'Installed at']}
          rows={installedFiles.map((file) => [
            <Code>{file.item}</Code>,
            <Code>{file.source}</Code>,
            <Code>{file.path}</Code>,
          ])}
        />
        <List>
          <li>
            The theme and the license texts are <Code>registry:file</Code>, so both copy them byte for byte.
          </li>
          <li>
            With <Code>remixcn add</Code>, <Code>button.tsx</Code> imports <Code>'../../lib/cx.ts'</Code>, and every
            file keeps its header.
          </li>
          <li>
            With shadcn's CLI, <Code>button.tsx</Code> imports <Code>'#remixcn/lib/cx.ts'</Code>, and the TypeScript
            files start at their first line of code, without the license header.
          </li>
        </List>
      </Section>
      <Section {...sections.render}>
        <P>Type-check the app:</P>
        <Snippet title="Terminal" code={typecheckCommand} label="the type-check command" />
        <P>
          Then render the button on the server. After <Code>remixcn add</Code>, import it by its relative path:
        </P>
        <Snippet title={renderFile} code={renderScript('remixcn')} label="the render script for remixcn" />
        <P>After shadcn's CLI, import it through the alias:</P>
        <Snippet title={renderFile} code={renderScript('shadcn')} label="the render script for shadcn" />
        <Snippet title="Terminal" code={renderCommand} label="the render command" />
        <P>
          It prints the style tag of the button's <Code>css()</Code>, then the button, whose classes <Code>cx</Code>{' '}
          joined:
        </P>
        <Snippet title="Output" code={renderedButton} label="the rendered button" language="html" />
        <P>
          In an app, render it in a route as any other component, and link the theme first in <Code>{'<head>'}</Code>,
          as the <A to="docs/installation/#theme">Installation guide</A> shows. The{' '}
          <A to="docs/registry/faq/">Registry FAQ</A> answers what this walkthrough leaves out.
        </P>
      </Section>
    </>
  ),
}
