// Builds a component's reference page from the catalog, the registry and the
// component's own source: its title, summary, install commands and file list,
// its parts with their typed props and events, its credits, and its examples'
// descriptions. A page module adds only what the source can't say: a usage
// snippet, the examples it shows, and its keyboard, form and no-JavaScript notes.
import { css } from 'remix/component'
import type { Handle, RemixNode, SerializableObject } from 'remix/component'

import { table } from '../../../registry/ui/table.tsx'
import { exportedNames, readModuleApi } from './api.ts'
import type {
  BaseDoc,
  MemberDoc,
  MixinDoc,
  ModuleApi,
  NamespaceDoc,
  PartDoc,
  PropsDoc,
  ReexportDoc,
  RoleDoc,
} from './api.ts'
import { isBunHmr } from './bun-hmr.ts'
import { namespace, registryMappingLine, shadcnAddCommand, shadcnUrlCommand } from './install.ts'
import { frameSizes } from './example-frames.ts'
import type { FrameSize } from './example-frames.ts'
import { translatedExamples } from './example-languages.ts'
import type { DocsPage } from './page.ts'
import {
  aliasImports,
  componentReference,
  installedSources,
  installNames,
  manualItems,
  referenceSummary,
  referencePath,
  repositoryFile,
} from './reference.ts'
import type { ComponentReference, InstalledSource } from './reference.ts'
import { manualHref } from './site.ts'
import {
  A,
  Code,
  Example,
  ExampleFrame,
  ExamplePreview,
  FileSource,
  InstallMethods,
  List,
  P,
  ReferenceTable,
  Section,
  Snippet,
} from './ui.tsx'
import type { ExampleStep } from './ui.tsx'

export interface ExamplesSpec {
  /** The component's example module, such as `import * as examples from '…/checkbox-example.tsx'`. */
  module: Record<string, unknown>
  /** Examples the page leaves out, such as one that opens a modal dialog as the page loads. */
  exclude?: string[]
  /** Exports to show as examples whose names don't start with the component's, such as Form's `InvoiceForm`. */
  include?: string[]
  /**
   * The exports to show, in this order, for a file whose parts start with the
   * component's name too, such as an AI Elements pattern's `PlanIcon` beside
   * its `PlanDemo`. The other exports are its parts.
   */
  only?: string[]
  /** The props an example needs, such as the action of its form. */
  props?: Record<string, SerializableObject>
  /** Headings that differ from the export's name without the component's. */
  titles?: Record<string, string>
  /** Descriptions of examples without a doc comment, or that say it differently. */
  descriptions?: Record<string, string>
  /** For examples that fill the window in an app, such as a Sidebar layout: the height of the preview that contains them. */
  contained?: string
  /**
   * The example that opens the page, before its Installation, as Base UI's
   * docs open theirs: the first one it shows unless this names another, such
   * as the one that matches Base UI's demo. false keeps every example under
   * Examples, for a page whose Base UI reference has no preview, as Direction's.
   */
  lead?: string | false
  /**
   * Examples that fill their preview's width, as a progress bar or a table
   * needs, instead of sitting in its middle at their own width: true for every
   * example of the page, or their names.
   */
  fill?: true | string[]
  /**
   * Examples that open panels, such as an accordion's, that sit at the top of
   * their preview at a steady width, as shadcn's align="start" previews do,
   * so a trigger stays where it was while its panel opens below it (#231):
   * true for every example of the page, or their names.
   */
  alignStart?: true | string[]
  /**
   * Examples at the bottom of their preview from 40rem and at its top below
   * that, as shadcn's align="end" previews are, so a questionnaire's buttons
   * stay put while its questions change height: true for every example of the
   * page, or their names.
   */
  alignEnd?: true | string[]
  /** The numbered steps that build an example, by its name. The last one shows it. */
  steps?: Record<string, ExampleStep[]>
  /**
   * Widths of examples that their own content sizes, by name, such as
   * Marker's links and buttons at 24rem, as shadcn's demo is, so a panel they
   * open can't widen them and move their trigger sideways (#231).
   */
  widths?: Record<string, string>
  /**
   * The examples that match demos of the Base UI reference page, in the order
   * it shows them. They trade places among themselves, so each keeps its
   * heading and link, and the RemixCN examples between them stay where they are.
   */
  order?: string[]
  /**
   * Earlier example ids that still answer, by example name, such as
   * `example-with-content` for the demo that took its place, so a published
   * link lands on the closest example after one is removed (#248).
   */
  anchors?: Record<string, string[]>
}

export interface ComponentPageContent {
  /** The catalog entry, such as `radio-group`. */
  name: string
  /**
   * The page's name where shadcn/ui's differs from the catalog's title, such
   * as Message for AI Elements' Message, which the catalog and the registry
   * call AI Message to keep it apart from the base Message (#237). Its
   * examples keep the names the catalog's title gives them.
   */
  title?: string
  keywords?: string[]
  /** The imports and markup a typical use needs. */
  usage: string
  /** What the usage snippet shows, and the choices behind it. */
  usageNotes?: () => RemixNode
  examples: ExamplesSpec
  /** The keys the component answers to, and what each does. */
  keyboard?: Array<[keys: string, action: string]>
  /** Focus, roles and what the component announces. */
  accessibility: () => RemixNode
  /** How it takes part in a native form. */
  forms?: () => RemixNode
  /** What works before its script runs, and what needs it. */
  withoutJavaScript: () => RemixNode
  /** Loading, empty and error states, and the edge cases a user of the component meets. */
  edgeCases?: () => RemixNode
  /**
   * The upstream packages the port does without, such as `recharts`, each with
   * what takes its place: a native feature, or a part of RemixCN's own.
   */
  replaces?: Array<[upstream: string, instead: string]>
  /** Catalog entries to read next, such as the recipe built on a component. */
  related?: string[]
  /** What the examples need on the page outside their previews, such as the Toaster that shows their toasts. */
  extras?: () => RemixNode
}

export const componentSections = {
  installation: { id: 'installation', title: 'Installation' },
  usage: { id: 'usage', title: 'Usage' },
  examples: { id: 'examples', title: 'Examples' },
  api: { id: 'api-reference', title: 'API reference' },
  accessibility: { id: 'keyboard-and-focus', title: 'Keyboard and focus' },
  forms: { id: 'forms', title: 'Forms' },
  withoutJavaScript: { id: 'without-javascript', title: 'Without JavaScript' },
  edgeCases: { id: 'loading-errors-and-edge-cases', title: 'Loading, errors and edge cases' },
  replaces: { id: 'in-place-of-upstream-packages', title: 'In place of upstream packages' },
  related: { id: 'related', title: 'Related' },
  credits: { id: 'credits', title: 'Source and credits' },
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const styles = {
  part: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(3) }),
  h3: css({
    margin: 0,
    fontSize: 'var(--text-base)',
    lineHeight: 'var(--text-base--line-height)',
    fontWeight: 600,
    overflowWrap: 'anywhere',
    scrollMarginBlockStart: space(20),
  }),
  h4: css({
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    fontWeight: 600,
  }),
  // Table cells keep to one line by default; reference text wraps instead.
  cell: css({ whiteSpace: 'normal', verticalAlign: 'top', minWidth: '6rem', '& code': { overflowWrap: 'anywhere' } }),
  files: css({ '& code, & a': { overflowWrap: 'anywhere' } }),
}

/** The PascalCase name examples start with, such as `RadioGroup` or `InputOTP`. */
export function exportPrefix(title: string): string {
  return title
    .split(/\s+/)
    .map((word) => word[0]!.toUpperCase() + word.slice(1))
    .join('')
}

/** A heading for an example export, such as `With icons` for `TabsWithIcons`. */
export function exampleTitle(title: string, name: string): string {
  let prefix = exportPrefix(title)
  let rest = name.startsWith(prefix) ? name.slice(prefix.length) : name
  if (rest === '') return title
  let words = rest
    .replace(/Rtl/g, 'RightToLeft')
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(' ')
  return words
    .map((word, index) => (/^[A-Z]{2,}$/.test(word) ? word : index === 0 ? word : word.toLowerCase()))
    .join(' ')
}

/** A doc comment's text, with its `code` spans as inline code. */
export function docText(text: string): RemixNode[] {
  return text.split(/`([^`]+)`/).map((piece, index) => (index % 2 === 1 ? <Code key={index}>{piece}</Code> : piece))
}

/** A slug for ids, such as `with-icons`. */
function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function joinCode(names: string[]): RemixNode[] {
  return names.flatMap((name, index) => [
    index === 0 ? '' : index === names.length - 1 ? ' and ' : ', ',
    <Code key={name}>{name}</Code>,
  ])
}

/** The part a props type belongs to, such as `ChartRoot` for `ChartRootProps`. */
function partOfProps(type: string): string {
  return type.replace(/<.*$/s, '').replace(/Props$/, '')
}

function BaseSentence(handle: Handle<{ bases: BaseDoc[] }>) {
  return () => {
    let { bases } = handle.props
    if (bases.length === 0) return null
    let forwards = bases.some((base) => base.element !== undefined)
    // Nearly every part says this, so its Markdown twin keeps it short.
    let twin = bases.flatMap((base, index) => [
      index === 0 ? 'Props of ' : ', and of ',
      <span key={index}>
        <Code>{base.element !== undefined ? `<${base.element}>` : partOfProps(base.type!)}</Code>
        {base.omit.length > 0 ? <> except {joinCode(base.omit)}</> : null}
      </span>,
    ])
    return (
      <P
        twin={
          <>
            {twin}
            {forwards ? (
              <>
                , forwarded with <Code>mix</Code>.
              </>
            ) : (
              ', passed on.'
            )}
          </>
        }
      >
        {bases.flatMap((base, index) => {
          let subject =
            base.element !== undefined ? (
              <>
                the props of <Code>{`<${base.element}>`}</Code>
              </>
            ) : (
              <>
                the props of <Code>{partOfProps(base.type!)}</Code>
              </>
            )
          let except = base.omit.length > 0 ? <> except {joinCode(base.omit)}</> : null
          return [
            index === 0 ? 'Takes ' : ', and ',
            <span key={index}>
              {subject}
              {except}
            </span>,
          ]
        })}
        {forwards ? (
          <>
            {', and forwards them, with '}
            <Code>mix</Code>
            {', to its element.'}
          </>
        ) : (
          ', and passes them on.'
        )}
      </P>
    )
  }
}

function MembersTable(handle: Handle<{ label: string; members: MemberDoc[]; heading: string }>) {
  return () => {
    let { label, members, heading } = handle.props
    return (
      <div role="region" aria-label={label} tabIndex={0} mix={table.container()}>
        <table mix={table()}>
          <thead mix={table.header()}>
            <tr mix={table.row()}>
              <th scope="col" mix={table.head()}>
                {heading}
              </th>
              <th scope="col" mix={table.head()}>
                Type
              </th>
              <th scope="col" mix={table.head()}>
                Description
              </th>
            </tr>
          </thead>
          <tbody mix={table.body()}>
            {members.map((member) => (
              <tr key={member.name} mix={table.row()}>
                <td mix={[table.cell(), styles.cell]}>
                  <Code>{`${member.name}${member.optional ? '?' : ''}`}</Code>
                </td>
                <td mix={[table.cell(), styles.cell]}>
                  <Code>{member.type}</Code>
                </td>
                <td mix={[table.cell(), styles.cell]}>
                  {docText(member.description || (member.optional ? 'Optional.' : 'Required.'))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

function PropsBlock(handle: Handle<{ part: string; props: PropsDoc }>) {
  return () => {
    let { part, props } = handle.props
    return (
      <>
        <BaseSentence bases={props.bases} />
        {props.members.length > 0 ? (
          <MembersTable label={`${part} props`} heading="Prop" members={props.members} />
        ) : null}
      </>
    )
  }
}

/** What the reference says about a part under its heading: its description, its kind and its props. */
function PartDetails(handle: Handle<{ part: PartDoc; label: string; shapeHeading: 'h4' | 'h5' }>) {
  return () => {
    let { part, label, shapeHeading: ShapeHeading } = handle.props
    let empty = part.props.bases.length === 0 && part.props.members.length === 0 && part.oneOf.length === 0
    return (
      <>
        {part.description ? <P>{docText(part.description)}</P> : null}
        {part.clientEntry ? (
          <P>
            A client entry: it hydrates on its own, so you can render it from server markup. Its props must serialize to
            JSON.
          </P>
        ) : null}
        {part.alias ? (
          <P>
            The same part as <A href={`#api-${slug(part.alias)}`}>{part.alias}</A>, under another name, with the same
            props.
          </P>
        ) : null}
        <PropsBlock part={label} props={part.props} />
        {part.oneOf.length > 0 ? <P>It also takes the props of one of these shapes:</P> : null}
        {part.oneOf.map((shape) => (
          <div key={shape.name} mix={styles.part}>
            <ShapeHeading mix={styles.h4}>
              With <Code>{shape.name}</Code>
            </ShapeHeading>
            <PropsBlock part={`${label}, ${shape.name},`} props={shape} />
          </div>
        ))}
        {empty ? <P>It takes no props.</P> : null}
      </>
    )
  }
}

function Part(handle: Handle<{ part: PartDoc }>) {
  return () => {
    let { part } = handle.props
    let id = `api-${slug(part.name)}`
    return (
      <section aria-labelledby={id} mix={styles.part}>
        <h3 id={id} mix={styles.h3}>
          <Code>{part.name}</Code>
        </h3>
        <PartDetails part={part} label={part.name} shapeHeading="h4" />
      </section>
    )
  }
}

/** How a mixin is called, such as `dialog.trigger()` or `button(options?)`. */
function mixinCall(mixin: MixinDoc, path: string): string {
  return `${path}(${mixin.args.map((arg) => `${arg.name}${arg.optional ? '?' : ''}`).join(', ')})`
}

/** The registry file a module alias names, such as `registry/lib/button.ts` for `#remixcn/lib/button.ts`. */
function registryPath(from: string): string {
  return from.replace(/^#remixcn\/(ui|lib)\//, 'registry/$1/')
}

/** What the reference says about a mixin under its heading: how to attach it, where it comes from, and what it takes. */
function MixinDetails(handle: Handle<{ mixin: MixinDoc; call: string }>) {
  return () => {
    let { mixin, call } = handle.props
    let anyElement = mixin.host === 'Element' || mixin.host === 'HTMLElement'
    let { options } = mixin
    let noOptions =
      mixin.args.length === 0 || (options !== undefined && options.bases.length === 0 && options.members.length === 0)
    return (
      <>
        {mixin.description ? <P>{docText(mixin.description)}</P> : null}
        {anyElement ? null : (
          <P>
            It attaches to an <Code>{mixin.host}</Code>.
          </P>
        )}
        {mixin.from ? (
          <P>
            Shared from <A href={repositoryFile(registryPath(mixin.from))}>{registryPath(mixin.from)}</A>, which
            installs with this entry.
          </P>
        ) : null}
        {noOptions ? <P>It takes no options.</P> : null}
        {!noOptions && options ? (
          <>
            <P>
              Its <Code>{options.argument}</Code> argument, of type <Code>{options.type}</Code>, takes:
            </P>
            {options.bases.length > 0 ? (
              <P>
                The members of{' '}
                {joinCode(
                  options.bases.map((base) =>
                    base.element !== undefined ? `Props<'${base.element}'>` : (base.type ?? ''),
                  ),
                )}
                {options.bases.some((base) => base.omit.length > 0)
                  ? [' except ', ...joinCode(options.bases.flatMap((base) => base.omit))]
                  : null}
                .
              </P>
            ) : null}
            {options.members.length > 0 ? (
              <MembersTable label={`${call} options`} heading="Option" members={options.members} />
            ) : null}
          </>
        ) : null}
        {!noOptions && !options ? (
          <MembersTable label={`${call} arguments`} heading="Argument" members={mixin.args} />
        ) : null}
      </>
    )
  }
}

function Mixin(handle: Handle<{ mixin: MixinDoc }>) {
  return () => {
    let { mixin } = handle.props
    let id = `api-${slug(mixin.name)}`
    return (
      <section aria-labelledby={id} mix={styles.part}>
        <h3 id={id} mix={styles.h3}>
          <Code>{mixin.name}</Code>
        </h3>
        <MixinDetails mixin={mixin} call={mixinCall(mixin, mixin.name)} />
      </section>
    )
  }
}

/** A role's name as a caller writes it, such as `dialog.trigger()` or `dialog.Context`. */
function roleName(namespace: NamespaceDoc, role: RoleDoc): string {
  let path = `${namespace.name}.${role.name}`
  return role.mixin ? mixinCall(role.mixin, path) : path
}

function Namespace(handle: Handle<{ namespace: NamespaceDoc }>) {
  return () => {
    let { namespace } = handle.props
    let id = `api-${slug(namespace.name)}`
    let roleId = (role: RoleDoc) => `api-${slug(`${namespace.name}-${role.name}`)}`
    return (
      <section aria-labelledby={id} mix={styles.part}>
        <h3 id={id} mix={styles.h3}>
          <Code>{namespace.name}</Code>
        </h3>
        {namespace.description ? <P>{docText(namespace.description)}</P> : null}
        {namespace.call ? (
          <P>
            Call it as <Code>{mixinCall(namespace.call, namespace.name)}</Code> for the element it styles.
          </P>
        ) : null}
        {namespace.call ? (
          <MixinDetails
            mixin={{ ...namespace.call, description: '' }}
            call={mixinCall(namespace.call, namespace.name)}
          />
        ) : null}
        <P>
          Its members:{' '}
          {namespace.roles.flatMap((role, index) => [
            index === 0 ? '' : index === namespace.roles.length - 1 ? ' and ' : ', ',
            <A key={role.name} href={`#${roleId(role)}`}>
              <Code>{roleName(namespace, role)}</Code>
            </A>,
          ])}
          .
        </P>
        {namespace.roles.map((role) => (
          <div key={role.name} mix={styles.part}>
            <h4 id={roleId(role)} mix={styles.h4}>
              <Code>{roleName(namespace, role)}</Code>
            </h4>
            {role.mixin ? (
              <MixinDetails mixin={{ ...role.mixin, description: role.description }} call={roleName(namespace, role)} />
            ) : role.part ? (
              <PartDetails
                part={{ ...role.part, description: role.description }}
                label={roleName(namespace, role)}
                shapeHeading="h5"
              />
            ) : (
              <P>{docText(role.description || 'A value.')}</P>
            )}
          </div>
        ))}
      </section>
    )
  }
}

function NamesTable(
  handle: Handle<{ label: string; heading: string; rows: Array<{ name: string; description: string }> }>,
) {
  return () => (
    <div role="region" aria-label={handle.props.label} tabIndex={0} mix={table.container()}>
      <table mix={table()}>
        <thead mix={table.header()}>
          <tr mix={table.row()}>
            <th scope="col" mix={table.head()}>
              {handle.props.heading}
            </th>
            <th scope="col" mix={table.head()}>
              Description
            </th>
          </tr>
        </thead>
        <tbody mix={table.body()}>
          {handle.props.rows.map((row) => (
            <tr key={row.name} mix={table.row()}>
              <td mix={[table.cell(), styles.cell]}>
                <Code>{row.name}</Code>
              </td>
              <td mix={[table.cell(), styles.cell]}>{docText(row.description || '—')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Where a re-exported name is documented: its source module's page, at its part or event, or its table. */
interface ReexportLink extends ReexportDoc {
  title: string
  to: string
}

function reexportLinks(reexports: ReexportDoc[]): ReexportLink[] {
  return reexports.map((reexport) => {
    let match = /^#remixcn\/ui\/([a-z0-9-]+)\.tsx$/.exec(reexport.from)
    if (!match) throw new Error(`The docs can't link ${reexport.name} from ${reexport.from}`)
    let source = componentReference(match[1]!)
    let api = readModuleApi(source.target)
    let anchor = [
      ...api.parts,
      ...api.mixins,
      ...api.namespaces,
      ...api.events,
      ...api.events.flatMap((event) => (event.listener ? [event.listener] : [])),
    ].some((entry) => entry.name === reexport.original)
      ? `api-${slug(reexport.original)}`
      : [...api.functions, ...api.values].some((entry) => entry.name === reexport.original)
        ? 'api-functions-and-values'
        : undefined
    if (!anchor) throw new Error(`${source.target} documents no ${reexport.original}`)
    return { ...reexport, title: source.title, to: `docs/components/${source.name}/#${anchor}` }
  })
}

function Reexports(handle: Handle<{ links: ReexportLink[]; title: string }>) {
  return () => {
    let { links, title } = handle.props
    let sources = [...new Set(links.map((link) => link.title))]
    return (
      <>
        {sources.map((source) => {
          let id = `api-from-${slug(source)}`
          return (
            <section key={source} aria-labelledby={id} mix={styles.part}>
              <h3 id={id} mix={styles.h3}>
                From {source}
              </h3>
              <P>
                {title} passes these on from {source}. They take the same props and dispatch the same events.
              </P>
              <div role="region" aria-label={`${title} parts from ${source}`} tabIndex={0} mix={table.container()}>
                <table mix={table()}>
                  <thead mix={table.header()}>
                    <tr mix={table.row()}>
                      <th scope="col" mix={table.head()}>
                        Export
                      </th>
                      <th scope="col" mix={table.head()}>
                        Documented as
                      </th>
                    </tr>
                  </thead>
                  <tbody mix={table.body()}>
                    {links
                      .filter((link) => link.title === source)
                      .map((link) => (
                        <tr key={link.name} mix={table.row()}>
                          <td mix={[table.cell(), styles.cell]}>
                            <Code>{link.name}</Code>
                          </td>
                          <td mix={[table.cell(), styles.cell]}>
                            <A to={link.to}>{link.original}</A>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </section>
          )
        })}
      </>
    )
  }
}

/** The API reference of a module, from what `readModuleApi` read in its source. */
export function ApiReference(
  handle: Handle<{ api: ModuleApi; reference: Pick<ComponentReference, 'target' | 'title'> }>,
) {
  return () => {
    let { api, reference } = handle.props
    let others = [...api.functions, ...api.values]
    let partProps = new Set(api.parts.map((part) => `${part.name}Props`))
    let types = api.types.filter((type) => !partProps.has(type.name))
    return (
      <>
        <P>
          Generated from <A href={repositoryFile(reference.target)}>{reference.target}</A>.
          {api.parts.length > 0 ? (
            <>
              {' '}
              Each part names the element whose props it takes and passes your <Code>mix</Code> to it, so your{' '}
              <Code>css()</Code>, <Code>on()</Code> and <Code>ref()</Code> mixins reach that element. A part that takes
              another part's props lists only its own.
            </>
          ) : null}
        </P>
        {api.mixins.length > 0 || api.namespaces.length > 0 ? (
          <P>
            Pass a mixin to the <Code>mix</Code> prop of an element you render, beside your own{' '}
            <A to="docs/remix-components/#mixins">mixins</A>. A namespace groups a widget's role mixins, and the Context
            part where they share state.
          </P>
        ) : null}
        {api.parts.map((part) => (
          <Part key={part.name} part={part} />
        ))}
        {api.mixins.map((mixin) => (
          <Mixin key={mixin.name} mixin={mixin} />
        ))}
        {api.namespaces.map((namespace) => (
          <Namespace key={namespace.name} namespace={namespace} />
        ))}
        {api.events.map((event) => {
          let id = `api-${slug(event.name)}`
          let listener = event.listener
          let listenerId = listener ? `api-${slug(listener.name)}` : ''
          return [
            <section key={event.name} aria-labelledby={id} mix={styles.part}>
              <h3 id={id} mix={styles.h3}>
                <Code>{event.name}</Code>
              </h3>
              {event.description ? <P>{docText(event.description)}</P> : null}
              {event.listener ? (
                <P>
                  Its type is <Code>{event.type}</Code>, as <Code>{event.typeConstant}</Code> holds it. Listen with{' '}
                  <Code>{`${event.listener.name}((event) => …)`}</Code> in the <Code>mix</Code> of the element or an
                  ancestor: it bubbles.
                </P>
              ) : (
                <P>
                  Its type is <Code>{event.type}</Code>, exported as <Code>{event.typeConstant}</Code>. Listen with{' '}
                  <Code>{`on(${event.typeConstant}, (event) => …)`}</Code>.
                </P>
              )}
              {event.fields.length > 0 ? (
                <MembersTable label={`${event.name} fields`} heading="Field" members={event.fields} />
              ) : null}
            </section>,
            listener ? (
              <section key={listener.name} aria-labelledby={listenerId} mix={styles.part}>
                <h3 id={listenerId} mix={styles.h3}>
                  <Code>{listener.name}</Code>
                </h3>
                {listener.description ? <P>{docText(listener.description)}</P> : null}
                <P>
                  A mixin: <Code>{`${listener.name}(listener)`}</Code> calls <Code>listener</Code> with each{' '}
                  <Code>{event.name}</Code> on the element it's mixed into or inside it.
                </P>
              </section>
            ) : null,
          ]
        })}
        {api.reexports.length > 0 ? <Reexports links={reexportLinks(api.reexports)} title={reference.title} /> : null}
        {others.length > 0 ? (
          <section aria-labelledby="api-functions-and-values" mix={styles.part}>
            <h3 id="api-functions-and-values" mix={styles.h3}>
              Functions and values
            </h3>
            <NamesTable label={`${reference.title} functions and values`} heading="Export" rows={others} />
          </section>
        ) : null}
        {types.length > 0 ? (
          <section aria-labelledby="api-types" mix={styles.part}>
            <h3 id="api-types" mix={styles.h3}>
              Types
            </h3>
            <NamesTable label={`${reference.title} types`} heading="Type" rows={types} />
          </section>
        ) : null}
      </>
    )
  }
}

function Installation(
  handle: Handle<{ reference: ComponentReference; installs: string[]; sources: InstalledSource[] }>,
) {
  return () => {
    let { reference, installs, sources } = handle.props
    let extra = installs.slice(1)
    let alsoUsed =
      extra.length > 0
        ? `, and ${extra.map((name) => manualItems.find((item) => item.name === name)?.title ?? name).join(' and ')}, which the usage below uses too,`
        : ''
    return (
      <InstallMethods
        id="installation-method"
        label="Installation method"
        methods={[
          {
            value: 'command',
            title: 'Command',
            panel: 'installation-command',
            content: (
              <>
                <P
                  twin={
                    <>
                      Once your app is <A to="docs/installation/#shadcn">set up for shadcn's CLI</A>, add{' '}
                      {reference.title} and everything it imports{alsoUsed} by name:
                    </>
                  }
                >
                  Add {reference.title} and everything it imports{alsoUsed} with shadcn's CLI. Set up your Remix app's
                  root once, as the <A to="docs/installation/#shadcn">installation guide</A> shows:{' '}
                  <Code>components.json</Code> with shadcn's settings and RemixCN's aliases, the import aliases in{' '}
                  <Code>package.json</Code> and <Code>tsconfig.json</Code>. Then add {extra.length > 0 ? 'them' : 'it'}{' '}
                  by name:
                </P>
                <Snippet title="Terminal" code={shadcnAddCommand(installs)} label="the shadcn install command" />
                <P
                  twin={
                    <>
                      If shadcn's CLI doesn't know <Code>{namespace}</Code>,{' '}
                      <A to="docs/installation/#map-registry" document>
                        map it by hand
                      </A>
                      , or add the items by URL:
                    </>
                  }
                >
                  shadcn's CLI finds <Code>{namespace}</Code> in its registry directory. Once the install succeeds, it
                  saves the mapping in <Code>components.json</Code>, as <Code>{registryMappingLine}</Code> under{' '}
                  <Code>registries</Code>, so later commands read it from there. If it says it doesn't know the
                  registry,{' '}
                  <A to="docs/installation/#map-registry" document>
                    map it by hand
                  </A>
                  . Or add the same items by their URLs, which needs no mapping; the rest of the setup stays the same:
                </P>
                <Snippet
                  title="Terminal"
                  code={shadcnUrlCommand(installs)}
                  label="the shadcn install command with URLs"
                />
                <P
                  twin={
                    <>
                      Then <A to="docs/installation/#theme">link the theme</A> and{' '}
                      <A to="docs/installation/#client-entries">start the browser runtime</A>.
                    </>
                  }
                >
                  Then <A to="docs/installation/#theme">link the theme</A> and{' '}
                  <A to="docs/installation/#client-entries">start the browser runtime</A>, as the guide goes on to show.
                  You own the copied source from then on.
                </P>
              </>
            ),
          },
          {
            value: 'manual',
            title: 'Manual',
            panel: 'installation-manual',
            content: (
              <>
                <P
                  twin={
                    <>
                      Copy each file to the path above it, as <A to="docs/installation/#manual">Manual</A> explains.
                    </>
                  }
                >
                  Copy each file to the path above it, in a Remix 3 app. Your app needs nothing else: the files import
                  only <Code>remix/component</Code> and each other, by relative paths. A file marked Shared, such as the
                  theme and the license texts, goes to the same path for every component that uses it: skip it if you
                  copied it already.
                </P>
                {sources.map((file) => (
                  <FileSource
                    key={file.path}
                    path={file.installsTo}
                    code={file.code}
                    {...(file.item === reference.name
                      ? {}
                      : { shared: { item: file.item, href: manualHref(file.item) } })}
                  />
                ))}
                <P
                  twin={
                    <>
                      Keep each file's license header and the license texts. Then{' '}
                      <A to="docs/installation/#theme">link the theme</A> and{' '}
                      <A to="docs/installation/#client-entries">start the browser runtime</A>.
                    </>
                  }
                >
                  If you put a file somewhere else, update the relative imports that reach it. Keep each file's license
                  header, and the license texts beside the files. Then{' '}
                  <A to="docs/installation/#theme">link the theme</A> and{' '}
                  <A to="docs/installation/#client-entries">start the browser runtime</A>, as the installation guide
                  shows.
                </P>
              </>
            ),
          },
        ]}
      />
    )
  }
}

function Credits(handle: Handle<{ reference: ComponentReference }>) {
  return () => {
    let { reference } = handle.props
    let { upstream } = reference
    return (
      <List>
        <li>
          Source: <A href={repositoryFile(reference.target)}>{reference.target}</A>
          {reference.exampleTarget ? (
            <>
              , examples: <A href={repositoryFile(reference.exampleTarget)}>{reference.exampleTarget}</A>
            </>
          ) : null}
          .
        </li>
        <li mix={styles.files}>
          Registry item: <Code>{`@remixcn/${reference.name}`}</Code>, served at{' '}
          <A href={reference.payload}>{reference.payload}</A>
          {reference.dependencies.length > 0 ? (
            <>, with {joinCode(reference.dependencies.map((name) => `@remixcn/${name}`))}</>
          ) : null}
          .
        </li>
        <li>
          The composition notes and the source and behavior map, with every upstream prop and what it became:{' '}
          <A href={repositoryFile(reference.notes)}>{reference.notes}</A>.
        </li>
        {reference.kind === 'pattern' ? (
          <li>
            Adapted from the <A href={upstream.docs}>{reference.title} page</A> of shadcn/ui's AI Elements, its{' '}
            <A href={upstream.source}>source</A>
            {upstream.example ? (
              <>
                {' '}
                and its <A href={upstream.example}>demo</A>
              </>
            ) : null}
            . shadcn/ui is MIT licensed; <A to="docs/licenses/">Licenses and credits</A> lists its notice.
          </li>
        ) : (
          <li>
            Adapted from shadcn/ui's <A href={upstream.source}>{reference.title} source</A> and{' '}
            <A href={upstream.docs}>docs</A>
            {upstream.behavior ? (
              <>
                , with the behavior of <A href={upstream.behavior}>Base UI's {reference.title}</A>
              </>
            ) : null}
            . shadcn/ui and Base UI are MIT licensed; <A to="docs/licenses/">Licenses and credits</A> lists their
            notices.
          </li>
        )}
      </List>
    )
  }
}

function Replaces(handle: Handle<{ title: string; replaces: Array<[upstream: string, instead: string]> }>) {
  return () => {
    let { title, replaces } = handle.props
    return (
      <>
        <P>
          shadcn's {title} builds on these packages. RemixCN installs none of them: your app needs only{' '}
          <Code>remix</Code>.
        </P>
        <ReferenceTable
          label={`${title} upstream packages`}
          columns={['Upstream', 'In RemixCN']}
          rows={replaces.map(([upstream, instead]) => [<Code>{upstream}</Code>, docText(instead)])}
        />
      </>
    )
  }
}

interface ResolvedExample {
  name: string
  /** Its heading's id, such as `example-with-icons`. */
  id: string
  /** Whether it fills its preview's width. */
  fill: boolean
  /** Whether it sits at the top of its preview, at a steady width. */
  alignStart: boolean
  /** Whether it sits at the bottom of its preview from 40rem. */
  alignEnd: boolean
  /** Its width in its preview, when its own content would size it. */
  width?: string
  /** The size of its frame. */
  frame: FrameSize
  /** The steps that build it. */
  steps?: ExampleStep[]
  /** Whether readers pick its language. */
  languages: boolean
  /** Earlier ids it answers to. */
  anchors: string[]
  title: string
  description: string
  // The example module, whose preview entry renders this export with its props.
  module: Record<string, unknown>
  props: SerializableObject
}

/**
 * The examples of a page: every export of the example file named after the
 * component, such as `TabsWithIcons`, apart from the ones it leaves out, in
 * the file's order. Fails on an example without a description, and on one
 * whose required props the page doesn't give.
 */
function readExamples(reference: ComponentReference, file: string, spec: ExamplesSpec): ResolvedExample[] {
  let prefix = exportPrefix(reference.title)
  let exported = readModuleApi(file).parts
  let parts = spec.only
    ? spec.only.flatMap((name) => exported.filter((part) => part.name === name))
    : exported.filter(
        (part) =>
          spec.include?.includes(part.name) ||
          (part.name.startsWith(prefix) && /^[A-Z]/.test(part.name.slice(prefix.length) || 'X')),
      )
  for (let name of [
    ...(spec.only ?? []),
    ...(spec.exclude ?? []),
    ...(spec.include ?? []),
    ...Object.keys(spec.props ?? {}),
    ...(typeof spec.lead === 'string' ? [spec.lead] : []),
    ...(Array.isArray(spec.fill) ? spec.fill : []),
    ...(Array.isArray(spec.alignStart) ? spec.alignStart : []),
    ...(Array.isArray(spec.alignEnd) ? spec.alignEnd : []),
    ...Object.keys(spec.steps ?? {}),
    ...Object.keys(spec.widths ?? {}),
    ...(spec.order ?? []),
    ...Object.keys(spec.anchors ?? {}),
  ]) {
    if (!parts.some((part) => part.name === name)) throw new Error(`${file} has no example ${name}`)
  }
  let shown = parts.filter((part) => !spec.exclude?.includes(part.name))
  if (typeof spec.lead === 'string' && !shown.some((part) => part.name === spec.lead)) {
    throw new Error(`${reference.name}: the lead example ${spec.lead} is one the page leaves out`)
  }
  for (let name of spec.order ?? []) {
    if (spec.order!.indexOf(name) !== spec.order!.lastIndexOf(name)) {
      throw new Error(`${reference.name}: the order names ${name} twice`)
    }
    if (spec.exclude?.includes(name))
      throw new Error(`${reference.name}: the order names ${name}, which the page leaves out`)
  }
  if (shown.length === 0) {
    throw new Error(
      `${reference.name}: ${file} has no example to show. Name exports that don't start with ${prefix} in examples.include.`,
    )
  }
  let sizeOf = frameSizes(
    reference.name,
    shown.map((part) => part.name),
  )
  let translated = translatedExamples[reference.name]
  if (translated !== undefined && !shown.some((part) => part.name === translated)) {
    throw new Error(`example-languages.ts: ${reference.name} shows no example ${translated}`)
  }
  let resolved = shown.map((part) => {
    let props = spec.props?.[part.name] ?? {}
    let missing = part.props.members.filter(
      (member) => !member.optional && member.name !== 'children' && !(member.name in props),
    )
    if (missing.length > 0) {
      throw new Error(`${reference.name}: ${part.name} needs ${missing.map((member) => member.name).join(', ')}`)
    }
    let description = spec.descriptions?.[part.name] ?? part.description
    if (description === '') throw new Error(`${reference.name}: ${part.name} needs a description`)
    if (typeof spec.module[part.name] !== 'function') throw new Error(`${file} doesn't export ${part.name}`)
    let title = spec.titles?.[part.name] ?? exampleTitle(reference.title, part.name)
    return {
      name: part.name,
      id: `example-${slug(title)}`,
      fill: spec.fill === true || (spec.fill?.includes(part.name) ?? false),
      alignStart: spec.alignStart === true || (spec.alignStart?.includes(part.name) ?? false),
      alignEnd: spec.alignEnd === true || (spec.alignEnd?.includes(part.name) ?? false),
      ...(spec.steps?.[part.name] === undefined ? {} : { steps: spec.steps[part.name] }),
      ...(spec.widths?.[part.name] === undefined ? {} : { width: spec.widths[part.name] }),
      languages: part.name === translated,
      // An example that fills a window fills its frame, at its own height.
      frame: spec.contained === undefined ? sizeOf(part.name) : { height: '0', padding: '0' },
      anchors: spec.anchors?.[part.name] ?? [],
      title,
      description,
      module: spec.module,
      props,
    }
  })
  let ids = resolved.map((example) => example.id)
  let earlier = resolved.flatMap((example) => example.anchors)
  for (let id of earlier) {
    if (ids.includes(id) || earlier.indexOf(id) !== earlier.lastIndexOf(id)) {
      throw new Error(`${reference.name}: the earlier id ${id} names another example too`)
    }
  }
  return resolved
}

/**
 * The examples in the page's order: the ones `order` names take the places
 * they hold in the file among themselves, in its order, and the others stay.
 */
export function arrangeExamples<T extends { name: string }>(examples: T[], order: string[] = []): T[] {
  let slots = examples.flatMap((example, index) => (order.includes(example.name) ? [index] : []))
  let arranged = [...examples]
  order.forEach((name, at) => {
    arranged[slots[at]!] = examples.find((example) => example.name === name)!
  })
  return arranged
}

function ShownExample(
  handle: Handle<{ example: ResolvedExample; file: string; contained?: string; lead?: boolean; anchor?: string }>,
) {
  return () => {
    let { example, file, contained, lead = false, anchor } = handle.props
    return (
      <Example
        id={example.id}
        title={example.title}
        description={docText(example.description)}
        file={file}
        name={example.name}
        lead={lead}
        fill={example.fill}
        alignStart={example.alignStart}
        alignEnd={example.alignEnd}
        {...(example.steps === undefined ? {} : { steps: example.steps })}
        {...(example.width === undefined ? {} : { width: example.width })}
        frame={example.frame}
        languages={example.languages}
        {...(anchor === undefined ? {} : { anchor })}
        {...(example.anchors.length === 0 ? {} : { anchors: example.anchors })}
        {...(contained === undefined ? {} : { contained })}
        module={example.module}
        props={example.props}
      />
    )
  }
}

/**
 * The search title of a reference page names what it is for someone looking
 * for it: a component, a recipe or an AI Elements pattern for Remix V3.
 */
export function referenceSearchTitle(reference: Pick<ComponentReference, 'title' | 'kind' | 'target'>): string {
  if (reference.kind === 'pattern') return `${reference.title} - AI Elements for Remix V3`
  return reference.target.startsWith('registry/ui/')
    ? `${reference.title} component for Remix V3`
    : `${reference.title} recipe for Remix V3`
}

/**
 * A component's reference page, from its catalog entry, its registry item, its
 * source and `content`. Under `bun run docs:dev`, an accepted edit replaces a
 * component without running its page's module again, so each render reads the
 * API, Manual files and examples from the source anew.
 */
export function componentPage(content: ComponentPageContent): DocsPage {
  let page = readComponentPage(content)
  if (!isBunHmr) return page
  return {
    ...page,
    Content: (handle) => readComponentPage(content).Content(handle),
    Canvas: (handle) => readComponentPage(content).Canvas!(handle),
  }
}

function readComponentPage(content: ComponentPageContent): DocsPage {
  let catalogReference = componentReference(content.name)
  let reference = content.title ? { ...catalogReference, title: content.title } : catalogReference
  let exampleFile = reference.exampleTarget ?? reference.target
  let examples = readExamples(catalogReference, exampleFile, content.examples)
  let installs = installNames(content.name, content.usage)
  let sources = installedSources(installs)
  let moduleApi = readModuleApi(reference.target)
  // A recipe that is its own example file documents its parts, not the examples it shows, in the API reference.
  let shown = new Set(examples.map((example) => example.name))
  let api =
    exampleFile === reference.target
      ? { ...moduleApi, parts: moduleApi.parts.filter((part) => !shown.has(part.name)) }
      : moduleApi
  let related = (content.related ?? []).map(componentReference)
  let leadName = content.examples.lead === false ? undefined : (content.examples.lead ?? examples[0]!.name)
  let lead = examples.find((example) => example.name === leadName)
  let below = arrangeExamples(examples, content.examples.order).filter((example) => example !== lead)
  let s = componentSections
  let sections = [
    s.installation,
    s.usage,
    ...(below.length > 0
      ? [{ ...s.examples, subsections: below.map((example) => ({ id: example.id, title: example.title })) }]
      : []),
    s.api,
    s.accessibility,
    ...(content.forms ? [s.forms] : []),
    s.withoutJavaScript,
    ...(content.edgeCases ? [s.edgeCases] : []),
    ...(content.replaces ? [s.replaces] : []),
    ...(related.length > 0 ? [s.related] : []),
    s.credits,
  ]
  let exportNames = exportedNames(api)

  return {
    path: referencePath(content.name),
    title: reference.title,
    summary: referenceSummary(reference),
    seo: { title: referenceSearchTitle(reference), description: reference.description },
    keywords: [...new Set([content.name, ...(content.keywords ?? []), ...exportNames])],
    sections,
    reference: {
      name: content.name,
      examples: examples.map((example) => example.name),
      ...(lead ? { lead: lead.name } : {}),
      exampleFile,
      usage: content.usage,
      installs,
      files: sources.map((file) => file.path),
      replaces: (content.replaces ?? []).map(([upstream]) => upstream),
      related: related.map((entry) => entry.name),
    },
    Canvas: () => () => (
      <>
        {[...(lead ? [lead] : []), ...below].map((example) => (
          <section key={example.name} aria-labelledby={example.id} data-docs-example={example.name} mix={styles.part}>
            <h2 id={example.id} mix={styles.h3}>
              {example.title}
            </h2>
            <ExampleFrame size={example.frame}>
              <ExamplePreview
                module={example.module}
                file={exampleFile}
                name={example.name}
                props={example.props}
                fill={example.fill}
                alignStart={example.alignStart}
                alignEnd={example.alignEnd}
                {...(example.width === undefined ? {} : { width: example.width })}
                note="This example runs with JavaScript."
                {...(content.examples.contained === undefined ? {} : { contained: content.examples.contained })}
              />
            </ExampleFrame>
          </section>
        ))}
        {content.extras?.()}
      </>
    ),
    Content: () => () => (
      <>
        {lead ? (
          <ShownExample
            example={lead}
            file={exampleFile}
            contained={content.examples.contained}
            lead
            // With no other example, the lead keeps the page's Examples link.
            {...(below.length === 0 ? { anchor: s.examples.id } : {})}
          />
        ) : null}
        <Section {...s.installation}>
          <Installation reference={reference} installs={installs} sources={sources} />
        </Section>
        <Section {...s.usage}>
          <Snippet title="Usage" code={content.usage} label="the usage example" />
          {content.usageNotes?.()}
          {aliasImports(content.usage).length > 0 ? (
            <P
              twin={
                <>
                  Its <Code>#remixcn/</Code> imports need the{' '}
                  <A to="docs/installation/#shadcn">installation guide's aliases</A>, or relative paths after a{' '}
                  <A to="docs/installation/#manual">copy by hand</A>.
                </>
              }
            >
              The snippet imports through the <Code>#remixcn/</Code> aliases, which shadcn's CLI keeps with the{' '}
              <A to="docs/installation/#shadcn">installation guide's setup</A>. After a copy by hand, import by relative
              paths, as <A to="docs/installation/#manual">Manual</A> explains.
            </P>
          ) : null}
        </Section>
        {below.length > 0 ? (
          <Section {...s.examples}>
            <P
              twin={
                <>
                  Examples run as <A to="docs/browser-support/#without-javascript">previews</A>.
                </>
              }
            >
              Each example runs on its own. Their forms and links stay on this page and say what they would send. View
              Code shows an example's source.
            </P>
            {below.map((example) => (
              <ShownExample
                key={example.name}
                example={example}
                file={exampleFile}
                contained={content.examples.contained}
              />
            ))}
          </Section>
        ) : null}
        <Section {...s.api}>
          <ApiReference api={api} reference={reference} />
        </Section>
        <Section {...s.accessibility}>
          {content.keyboard && content.keyboard.length > 0 ? (
            <div role="region" aria-label={`${reference.title} keys`} tabIndex={0} mix={table.container()}>
              <table mix={table()}>
                <thead mix={table.header()}>
                  <tr mix={table.row()}>
                    <th scope="col" mix={table.head()}>
                      Key
                    </th>
                    <th scope="col" mix={table.head()}>
                      What it does
                    </th>
                  </tr>
                </thead>
                <tbody mix={table.body()}>
                  {content.keyboard.map(([keys, action]) => (
                    <tr key={keys} mix={table.row()}>
                      <td mix={[table.cell(), styles.cell]}>{keys}</td>
                      <td mix={[table.cell(), styles.cell]}>{action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {content.accessibility()}
        </Section>
        {content.forms ? <Section {...s.forms}>{content.forms()}</Section> : null}
        <Section {...s.withoutJavaScript}>{content.withoutJavaScript()}</Section>
        {content.edgeCases ? <Section {...s.edgeCases}>{content.edgeCases()}</Section> : null}
        {content.replaces ? (
          <Section {...s.replaces}>
            <Replaces title={reference.title} replaces={content.replaces} />
          </Section>
        ) : null}
        {related.length > 0 ? (
          <Section {...s.related}>
            <List>
              {related.map((entry) => (
                <li key={entry.name}>
                  <A to={referencePath(entry.name)}>{entry.title}</A>: {entry.description}
                </li>
              ))}
            </List>
          </Section>
        ) : null}
        <Section {...s.credits} unsearched>
          <Credits reference={reference} />
        </Section>
        {content.extras?.()}
      </>
    ),
  }
}
