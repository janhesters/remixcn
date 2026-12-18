// The alternate canvas's workspace cards, after the Codespaces, Environment
// Variables, Invite Team, Activate Agent Dialog, Observability, Skeleton
// Loading, No Team Members, Contributors, File Upload, Usage, Shortcuts,
// Anomaly Alert and Not Found cards of shadcn/create's preview block (MIT,
// Copyright (c) 2023 shadcn; SOURCES.md names the files). Their names,
// addresses, people and images are invented, and each action says on the
// card what it would do: nothing leaves the frame, and a copy button copies
// only the card's own example text.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { portrait } from '../../../../registry/examples/avatar-example.tsx'
import { visuallyHidden } from '../../../../registry/lib/styles.ts'
import { alert } from '../../../../registry/ui/alert.tsx'
import { avatar } from '../../../../registry/ui/avatar.tsx'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import { menu } from '../../../../registry/ui/dropdown-menu.tsx'
import { empty } from '../../../../registry/ui/empty.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import { inputGroup } from '../../../../registry/ui/input-group.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { kbd } from '../../../../registry/ui/kbd.tsx'
import { select } from '../../../../registry/ui/select.tsx'
import { separator } from '../../../../registry/ui/separator.tsx'
import { skeleton } from '../../../../registry/ui/skeleton.tsx'
import { Spinner } from '../../../../registry/ui/spinner.tsx'
import { tabs } from '../../../../registry/ui/tabs.tsx'
import { tooltip } from '../../../../registry/ui/tooltip.tsx'
import {
  CheckIcon,
  CircleCheckIcon,
  CopyIcon,
  DownloadIcon,
  InfoIcon,
  ContainerIcon,
  MoreIcon,
  MonitorIcon,
  PlusIcon,
  SearchIcon,
  ServerIcon,
  ShareIcon,
  UploadCloudIcon,
  ZapIcon,
} from './create-alternate-icons.tsx'
import { keptOnCard, underSera } from './create-alternate-preset.ts'
import { Status } from './showcase-cards.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })

const styles = {
  hidden: css(visuallyHidden),
  // A colored preset's --primary is checked only as a 3:1 boundary, so the link takes the card's text color, 4.5:1 in every preset.
  homeLink: css({ color: 'var(--card-foreground)' }),
  full: css({ width: '100%' }),
  stack: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  stack2: css({ display: 'flex', flexDirection: 'column', gap: space(2) }),
  stack3: css({ display: 'flex', flexDirection: 'column', gap: space(3) }),
  row: css({ display: 'flex', alignItems: 'center', gap: space(2) }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  grow: css({ flex: '1 1 0', minWidth: 0 }),
  header: css({ paddingInline: space(1), paddingBlockStart: space(2) }),
  bleed: css({ marginInline: `calc(var(--spacing) * -2)`, marginBlock: space(2), width: 'auto' }),
  emptyPadded: css({ padding: space(4) }),
  smallLink: css({
    ...text('xs'),
    color: 'var(--muted-foreground)',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  }),
  footnote: css({ margin: 0, padding: space(1.5), ...text('xs'), color: 'var(--muted-foreground)' }),
  strong: css({ fontWeight: 500 }),
  lineTabs: css({ justifyContent: 'flex-start', width: '100%', borderBlockEnd: '1px solid var(--border)' }),
  remotes: css({
    padding: space(2),
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    backgroundColor: 'color-mix(in oklab, var(--muted) 30%, transparent)',
  }),
  tightField: css({ gap: space(2) }),
  hiddenLabel: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
  menuWidth: css({ width: space(56) }),
  openWith: css({ display: 'flex', flexDirection: 'column' }),
  startAligned: css({ justifyContent: 'flex-start', gap: space(1.5) }),
  variable: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    paddingInline: space(2.5),
    paddingBlock: space(2),
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 0 0 1px var(--border)',
    fontFamily: 'var(--font-mono)',
    ...text('xs'),
  }),
  variableValue: css({ marginInlineStart: 'auto', color: 'var(--muted-foreground)', overflowWrap: 'anywhere' }),
  role: css({ width: space(24), flexShrink: 0 }),
  inlineLink: css({ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '4px' }),
  feature: css({ paddingInline: 0 }),
  featureIcon: css({
    alignSelf: 'flex-start',
    color: 'var(--primary)',
    '& svg': { width: '1.25rem', height: '1.25rem' },
  }),
  featureText: css({
    display: 'inline',
    lineHeight: 1.625,
    fontWeight: 400,
    color: 'var(--muted-foreground)',
    '& strong': { fontWeight: 500, color: 'var(--foreground)' },
  }),
  credit: css({ backgroundColor: 'var(--chart-1)', color: 'var(--chart-5)' }),
  agentFooter: css({ justifyContent: 'flex-end', gap: space(2) }),
  agentCancel: css({ [underSera]: { display: 'none' } }),
  agentEnable: css({ [underSera]: { width: '100%' } }),
  photoCard: css({ position: 'relative', width: '100%', maxWidth: '28rem', overflow: 'hidden', paddingBlockStart: 0 }),
  photoTint: css({
    position: 'absolute',
    inset: 0,
    zIndex: 3,
    aspectRatio: '16 / 9',
    backgroundColor: 'var(--primary)',
    opacity: 0.5,
    mixBlendMode: 'color',
    pointerEvents: 'none',
  }),
  photo: css({
    position: 'relative',
    zIndex: 2,
    display: 'block',
    width: '100%',
    aspectRatio: '16 / 9',
    objectFit: 'cover',
    filter: 'brightness(0.6) grayscale(1)',
  }),
  skeletonHead: css({ display: 'flex', alignItems: 'center', gap: space(3) }),
  skeletonLines: css({ display: 'flex', flex: '1 1 0', flexDirection: 'column', gap: space(2) }),
  circle: css({ width: space(10), height: space(10), borderRadius: '9999px' }),
  line: (height: number, width: string) => css({ height: space(height), width }),
  tallEmpty: (height: number) => css({ height: space(height) }),
  bordered: css({ border: '1px solid var(--border)' }),
  grayscale: css({ filter: 'grayscale(1)' }),
  people: css({ display: 'flex', flexWrap: 'wrap', gap: space(2), margin: 0, padding: 0, listStyle: 'none' }),
  textLink: css({ ...text('sm'), color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '4px' }),
  usageCard: css({ width: '100%', maxWidth: '24rem', gap: space(4) }),
  usageTitle: css({ paddingInline: space(1), ...text('sm') }),
  usageGroup: css({ gap: 0 }),
  usageItem: css({ paddingInline: 0 }),
  gauge: css({ color: 'var(--primary)', '& svg': { transform: 'rotate(-90deg)' } }),
  usageName: css({ display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  usageValue: css({
    fontFamily: 'var(--font-mono)',
    ...text('xs'),
    fontWeight: 500,
    color: 'var(--muted-foreground)',
    fontVariantNumeric: 'tabular-nums',
  }),
  shortcutsTitle: css({ margin: 0, ...text('sm'), fontWeight: 500 }),
  shortcuts: css({ gap: space(2), color: 'var(--muted-foreground)' }),
  shortcut: css({ border: 0, padding: 0 }),
  shortcutLabel: css({ fontWeight: 400 }),
  keys: css({ display: 'flex', gap: space(1) }),
  search: css({ width: '75%' }),
}

/** Says on the card what a demo action would do, and returns the mixin that says it on a click. */
function sayer(handle: Handle) {
  let message = ''
  let say = (text: string) => {
    message = text
    void handle.update()
  }
  return {
    message: () => message,
    say,
    on: (text: string) =>
      on<HTMLElement>('click', (event) => {
        if (event.currentTarget instanceof HTMLAnchorElement) event.preventDefault()
        say(text)
      }),
  }
}

/**
 * A read-only field of example text with a copy button, which copies only
 * that text and says whether the browser let it.
 */
function CopyField(
  handle: Handle<{ id: string; label: string; value: string; hideLabel?: boolean; description?: RemixNode }>,
) {
  let state: 'idle' | 'copied' | 'failed' = 'idle'

  return () => {
    let { id, label, value, hideLabel, description } = handle.props
    return (
      <div mix={[field(), hideLabel ? styles.tightField : undefined]}>
        <label for={id} mix={[field.label(), hideLabel ? styles.hiddenLabel : undefined]}>
          {label}
        </label>
        <div mix={inputGroup()}>
          <input id={id} readOnly defaultValue={value} mix={inputGroup.control()} />
          <div mix={inputGroup.addon({ align: 'inline-end' })}>
            <button
              aria-label={state === 'copied' ? `Copied ${label}` : `Copy ${label}`}
              mix={[
                inputGroup.button({ size: 'icon-xs' }),
                on('click', async (_event, signal) => {
                  try {
                    await navigator.clipboard.writeText(value)
                    state = 'copied'
                  } catch {
                    state = 'failed'
                  }
                  if (!signal.aborted) void handle.update()
                }),
              ]}
            >
              {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
            </button>
          </div>
        </div>
        <p role="status" mix={field.description()}>
          {state === 'copied'
            ? 'Copied to the clipboard.'
            : state === 'failed'
              ? 'The browser refused the clipboard. Select the text and copy it yourself.'
              : description}
        </p>
      </div>
    )
  }
}

const remotes = [
  {
    value: 'https',
    tab: 'HTTPS',
    label: 'HTTPS URL',
    text: 'https://git.example.com/acme/ui.git',
    description: 'Clone using the web URL.',
  },
  {
    value: 'ssh',
    tab: 'SSH',
    label: 'SSH URL',
    text: 'git@git.example.com:acme/ui.git',
    description: 'Use a password-protected SSH key.',
  },
  {
    value: 'cli',
    tab: 'CLI',
    label: 'CLI Command',
    text: 'acme repo clone acme/ui',
    description: 'Work fast with the command line.',
  },
]

/**
 * Codespaces and Local tabs: an empty list of codespaces whose Create button
 * spins for two seconds, and the remotes to clone, each with a copy button.
 */
export const CodespacesCard = clientEntry(import.meta.url, function CodespacesCard(handle: Handle) {
  let creating = false
  let say = sayer(handle)

  return () => {
    let id = handle.id
    return (
      <div mix={card()}>
        <div mix={card.content()}>
          <tabs.Context defaultValue="codespaces">
            <div mix={tabs.root()}>
              <div mix={[tabs.list(), styles.full]}>
                <button mix={tabs.tab({ value: 'codespaces' })}>Codespaces</button>
                <button mix={tabs.tab({ value: 'local' })}>Local</button>
              </div>
              <div mix={tabs.panel({ value: 'codespaces' })}>
                <div mix={[item({ size: 'sm' }), styles.header]}>
                  <div mix={item.content()}>
                    <div mix={item.title()}>Codespaces</div>
                    <p mix={item.description()}>Your workspaces in the cloud</p>
                  </div>
                  <div mix={item.actions()}>
                    <tooltip.Context>
                      <button
                        type="button"
                        aria-label="New codespace"
                        mix={[
                          button({ variant: 'ghost', size: 'icon-sm' }),
                          say.on('A codespace on main starts in an app. This preview starts nothing.'),
                          tooltip.trigger(),
                        ]}
                      >
                        <PlusIcon />
                      </button>
                      <tooltip.Portal>
                        <div mix={tooltip.content({ side: 'bottom' })}>Create a codespace on main</div>
                      </tooltip.Portal>
                    </tooltip.Context>
                    <menu.Context>
                      <button
                        aria-label="Codespace options"
                        mix={[button({ variant: 'ghost', size: 'icon-sm' }), menu.trigger()]}
                      >
                        <MoreIcon />
                      </button>
                      <div mix={[menu.content({ align: 'end' }), styles.menuWidth]}>
                        <div mix={menu.group()}>
                          <button mix={menu.item()}>
                            <PlusIcon />
                            New with options...
                          </button>
                          <button mix={menu.item()}>
                            <ContainerIcon />
                            Configure container
                          </button>
                          <button mix={menu.item()}>
                            <ZapIcon />
                            Set up prebuilds
                          </button>
                        </div>
                        <hr mix={menu.separator()} />
                        <div mix={menu.group()}>
                          <button mix={menu.item()}>
                            <ServerIcon />
                            Manage codespaces
                          </button>
                          <button mix={menu.item()}>
                            <ShareIcon />
                            Share deep link
                          </button>
                          <button mix={menu.item()}>
                            <InfoIcon />
                            What are codespaces?
                          </button>
                        </div>
                      </div>
                    </menu.Context>
                  </div>
                </div>
                <div mix={[separator(), styles.bleed]} />
                <div mix={[empty(), styles.emptyPadded]}>
                  <div mix={empty.header()}>
                    <div mix={empty.media({ variant: 'icon' })}>
                      <ServerIcon />
                    </div>
                    <div mix={empty.title()}>No codespaces</div>
                    <div mix={empty.description()}>You don't have any codespaces with this repository checked out</div>
                  </div>
                  <div mix={empty.content()}>
                    <button
                      disabled={creating}
                      mix={[
                        button({ size: 'sm', focusableWhenDisabled: true }),
                        on('click', async (_event, signal) => {
                          creating = true
                          void handle.update()
                          await new Promise((resolve) => setTimeout(resolve, 2000))
                          if (signal.aborted) return
                          creating = false
                          void handle.update()
                        }),
                      ]}
                    >
                      {creating ? <Spinner decorative data-icon="inline-start" /> : null}
                      {creating ? 'Creating Codespace…' : 'Create Codespace'}
                    </button>
                    <a
                      href="#learn-more"
                      mix={[
                        styles.smallLink,
                        say.on('Codespaces are explained in an app’s docs. This preview links nowhere.'),
                      ]}
                    >
                      Learn more about codespaces
                    </a>
                  </div>
                </div>
                <div mix={[separator(), styles.bleed]} />
                <p mix={styles.footnote}>
                  Codespace usage for this repository is paid for by <span mix={styles.strong}>acme</span>.
                </p>
              </div>
              <div mix={tabs.panel({ value: 'local' })}>
                <tabs.Context defaultValue="https">
                  <div mix={tabs.root()}>
                    <div mix={[tabs.list({ variant: 'line' }), styles.lineTabs]}>
                      {remotes.map((remote) => (
                        <button key={remote.value} mix={tabs.tab({ value: remote.value })}>
                          {remote.tab}
                        </button>
                      ))}
                    </div>
                    <div mix={styles.remotes}>
                      {remotes.map((remote) => (
                        <div key={remote.value} mix={tabs.panel({ value: remote.value })}>
                          <CopyField
                            id={`${id}-${remote.value}`}
                            label={remote.label}
                            value={remote.text}
                            hideLabel
                            description={remote.description}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </tabs.Context>
                <div mix={[separator(), styles.bleed]} />
                <div mix={styles.openWith}>
                  <button
                    mix={[
                      button({ variant: 'ghost', size: 'sm' }),
                      styles.startAligned,
                      say.on('The desktop app opens the repository in an app. This preview opens nothing.'),
                    ]}
                  >
                    <MonitorIcon data-icon="inline-start" />
                    Open with Desktop
                  </button>
                  <button
                    mix={[
                      button({ variant: 'ghost', size: 'sm' }),
                      styles.startAligned,
                      say.on('The ZIP downloads in an app. This preview downloads nothing.'),
                    ]}
                  >
                    <DownloadIcon data-icon="inline-start" />
                    Download ZIP
                  </button>
                </div>
              </div>
            </div>
          </tabs.Context>
          <Status message={say.message()} />
        </div>
      </div>
    )
  }
})

const variables = [
  { key: 'DATABASE_URL', masked: true },
  { key: 'PUBLIC_API_URL', masked: false },
  { key: 'PAYMENTS_SECRET', masked: true },
]

/** Three of a project's eight production variables, two of them masked, with Edit and Deploy. */
export const EnvironmentVariables = clientEntry(import.meta.url, function EnvironmentVariables(handle: Handle) {
  let say = sayer(handle)

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.title()}>Environment Variables</div>
        <div mix={card.description()}>Production · 8 variables</div>
      </div>
      <div mix={[card.content(), styles.stack2]}>
        {variables.map((variable) => (
          <div key={variable.key} mix={styles.variable}>
            <span mix={styles.strong}>{variable.key}</span>
            <span mix={styles.variableValue}>
              {variable.masked ? (
                <>
                  <span aria-hidden="true">••••••••</span>
                  <span mix={styles.hiddenLabel}>hidden</span>
                </>
              ) : (
                'https://api.example.com'
              )}
            </span>
          </div>
        ))}
        <Status message={say.message()} />
      </div>
      <div mix={card.footer()}>
        <button
          mix={[
            button({ variant: 'outline' }),
            say.on('The variables open for editing in an app. This preview changes nothing.'),
          ]}
        >
          Edit
        </button>
        <button mix={[button(), styles.pushEnd, say.on('Production deploys in an app. This preview deploys nothing.')]}>
          Deploy
        </button>
      </div>
    </div>
  )
})

const roles = [
  { label: 'Admin', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Viewer', value: 'viewer' },
]

/** Two invites, each an address and a role, Add another, the invite link to copy, and Send Invites. */
export const InviteTeam = clientEntry(import.meta.url, function InviteTeam(handle: Handle) {
  let invites = [
    { key: 1, email: 'alex@example.com', role: 'editor' },
    { key: 2, email: 'sam@example.com', role: 'viewer' },
  ]
  let next = 3
  let message = ''
  let added: HTMLInputElement | undefined
  let fields = new Map<number, HTMLInputElement>()

  return () => {
    let id = handle.id
    return (
      <div mix={card()}>
        <div mix={card.header()}>
          <div mix={card.title()}>Invite Team</div>
          <div mix={card.description()}>Add members to your workspace</div>
        </div>
        <div mix={[card.content(), styles.stack]}>
          <div mix={styles.stack3}>
            {invites.map((invite, index) => (
              <div key={invite.key} mix={styles.row}>
                <input
                  type="email"
                  aria-label={`Email ${index + 1}`}
                  autocomplete="off"
                  defaultValue={invite.email}
                  placeholder="name@example.com"
                  mix={[input(), styles.grow, ref((node) => void fields.set(invite.key, node as HTMLInputElement))]}
                />
                <select.Context defaultValue={invite.role}>
                  <button aria-label={`Role ${index + 1}`} mix={[select.trigger(), styles.role]}>
                    <span mix={select.value()} />
                  </button>
                  <select.Portal>
                    <div mix={select.content({ alignItemWithTrigger: false, align: 'end' })}>
                      <div mix={select.scrollButton({ direction: 'up' })} />
                      <div mix={select.group()}>
                        {roles.map((role) => (
                          <div key={role.value} mix={select.item({ value: role.value })}>
                            {role.label}
                          </div>
                        ))}
                      </div>
                      <div mix={select.scrollButton({ direction: 'down' })} />
                    </div>
                  </select.Portal>
                  <select mix={select.hiddenInput()}>
                    <select.Options />
                  </select>
                </select.Context>
              </div>
            ))}
          </div>
          <button
            mix={[
              button({ variant: 'outline' }),
              on<HTMLElement>('click', async () => {
                let key = next++
                invites = [...invites, { key, email: '', role: 'viewer' }]
                await handle.update()
                added = fields.get(key)
                added?.focus()
              }),
            ]}
          >
            <PlusIcon data-icon="inline-start" />
            Add another
          </button>
          <div mix={separator()} />
          <CopyField id={`${id}-link`} label="Or share invite link" value="https://app.example.com/invite/x8f2k" />
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <button
            mix={[
              button(),
              styles.full,
              on<HTMLElement>('click', () => {
                let count = [...fields.values()].filter((field) => field.isConnected && field.value.trim()).length
                message = `${count} ${count === 1 ? 'invite' : 'invites'} would go out from an app. This preview sends nothing.`
                void handle.update()
              }),
            ]}
          >
            Send Invites
          </button>
        </div>
      </div>
    )
  }
})

const agentFeatures: { id: string; content: RemixNode }[] = [
  {
    id: 'code-reviews',
    content: (
      <>
        <strong>Code reviews</strong> with full codebase context to catch <strong>hard-to-find</strong> bugs.
      </>
    ),
  },
  {
    id: 'code-suggestions',
    content: (
      <>
        <strong>Code suggestions</strong> validated in sandboxes before you merge.
      </>
    ),
  },
  {
    id: 'root-cause',
    content: (
      <>
        <strong>Root-cause analysis</strong> for production issues with deployment context.{' '}
        <span mix={[badge({ variant: 'secondary' }), styles.credit]}>Requires Observability Plus</span>
      </>
    ),
  },
]

/** A card laid out as a dialog that offers an agent: its terms, three features, a credit note, Cancel and Enable. */
export const ActivateAgentDialog = clientEntry(import.meta.url, function ActivateAgentDialog(handle: Handle) {
  let say = sayer(handle)
  let terms = say.on('The terms open in an app. This preview links nowhere.')

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.title()}>Ship faster & safer with Acme Agent</div>
        <div mix={card.description()}>
          Your use is subject to Acme's{' '}
          <a href="#terms" mix={[styles.inlineLink, terms]}>
            Public Beta Agreement
          </a>{' '}
          and{' '}
          <a href="#ai-terms" mix={[styles.inlineLink, terms]}>
            AI Product Terms
          </a>
          .
        </div>
      </div>
      <div mix={[card.content(), styles.stack]}>
        <div role="list" mix={[item.group(), css({ gap: 0 })]}>
          {agentFeatures.map((feature) => (
            <div key={feature.id} role="listitem" mix={[item({ size: 'xs' }), styles.feature]}>
              <div mix={[item.media({ variant: 'icon' }), styles.featureIcon]}>
                <CircleCheckIcon />
              </div>
              <div mix={item.content()}>
                <div mix={[item.title(), styles.featureText]}>{feature.content}</div>
              </div>
            </div>
          ))}
        </div>
        <div mix={alert()}>
          <div mix={alert.description()}>
            Pro teams get $100 in Acme Agent trial credit for 2 weeks after activation.
          </div>
        </div>
        <Status message={say.message()} />
      </div>
      <div mix={[card.footer(), styles.agentFooter]}>
        <button mix={[button({ variant: 'outline' }), styles.agentCancel, say.on('The agent stays off.')]}>
          Cancel
        </button>
        <button
          mix={[
            button(),
            styles.agentEnable,
            say.on('The agent and its credits turn on in an app. This preview charges nothing.'),
          ]}
        >
          Enable with $100 credits
        </button>
      </div>
    </div>
  )
})

// An invented picture for the observability notice: hills under a sky, drawn here.
const observabilityImage = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ca3af"/><stop offset="1" stop-color="#e5e7eb"/></linearGradient></defs><rect width="640" height="360" fill="url(#s)"/><circle cx="470" cy="110" r="46" fill="#f9fafb"/><path d="M0 250 120 170l90 60 110-90 140 110 90-50 90 60v140H0Z" fill="#6b7280"/><path d="M0 300 140 240l120 50 130-70 130 80 120-40v140H0Z" fill="#374151"/></svg>',
)}`

/** A notice with a picture under the primary color, its message, Create Query and a Warning badge. */
export const ObservabilityCard = clientEntry(import.meta.url, function ObservabilityCard(handle: Handle) {
  let say = sayer(handle)

  return () => (
    <div mix={[card(), styles.photoCard]}>
      <div aria-hidden="true" mix={styles.photoTint} />
      <img src={observabilityImage} alt="Gray hills under a pale sky" mix={styles.photo} />
      <div mix={card.header()}>
        <div mix={card.title()}>Observability Plus is replacing Monitoring</div>
        <div mix={card.description()}>
          Switch to the improved way to explore your data, with natural language. Monitoring will no longer be available
          on the Pro plan in November, 2025
        </div>
      </div>
      <div mix={card.footer()}>
        <button mix={[button(), say.on('A query opens in an app. This preview queries nothing.')]}>
          Create Query <PlusIcon data-icon="inline-end" />
        </button>
        <span mix={[badge({ variant: 'secondary' }), styles.pushEnd]}>Warning</span>
      </div>
      <div mix={card.content()}>
        <Status message={say.message()} />
      </div>
    </div>
  )
})

/** A card's loading state: an avatar, two lines of a title, three of text, and two buttons. */
export function SkeletonLoading() {
  return () => (
    <div aria-busy="true" mix={card()}>
      <div mix={[card.content(), styles.stack]}>
        <span mix={styles.hidden}>Loading</span>
        <div mix={styles.skeletonHead}>
          <div aria-hidden="true" mix={[skeleton(), styles.circle]} />
          <div mix={styles.skeletonLines}>
            <div aria-hidden="true" mix={[skeleton(), styles.line(4, '75%')]} />
            <div aria-hidden="true" mix={[skeleton(), styles.line(3, '50%')]} />
          </div>
        </div>
        <div mix={styles.stack2}>
          <div aria-hidden="true" mix={[skeleton(), styles.line(3, '100%')]} />
          <div aria-hidden="true" mix={[skeleton(), styles.line(3, '100%')]} />
          <div aria-hidden="true" mix={[skeleton(), styles.line(3, '80%')]} />
        </div>
        <div mix={styles.row}>
          <div aria-hidden="true" mix={[skeleton(), styles.line(8, space(20))]} />
          <div aria-hidden="true" mix={[skeleton(), styles.line(8, space(20))]} />
        </div>
      </div>
    </div>
  )
}

const team = [
  { name: 'Mira Okafor', initials: 'MO', photo: portrait('#4f46e5') },
  { name: 'Tobias Lind', initials: 'TL', photo: portrait('#0f766e') },
  { name: 'Ines Varga', initials: 'IV', photo: portrait('#b45309') },
]

/** An empty team with three invented portraits and Invite Members. */
export const NoTeamMembers = clientEntry(import.meta.url, function NoTeamMembers(handle: Handle) {
  let say = sayer(handle)

  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <div mix={[empty(), styles.tallEmpty(56), styles.bordered]}>
          <div mix={empty.header()}>
            <div mix={empty.media()}>
              <div mix={[avatar.group(), styles.grayscale]}>
                {team.map((person) => (
                  <span key={person.initials} mix={avatar({ size: 'lg' })}>
                    <img src={person.photo} alt={person.name} mix={avatar.image()} />
                    <span mix={avatar.fallback()}>{person.initials}</span>
                  </span>
                ))}
              </div>
            </div>
            <div mix={empty.title()}>No Team Members</div>
            <div mix={empty.description()}>Invite your team to collaborate on this project.</div>
          </div>
          <div mix={empty.content()}>
            <button
              mix={[button({ size: 'sm' }), say.on('Invitations go out from an app. This preview invites no one.')]}
            >
              Invite Members
            </button>
            <Status message={say.message()} />
          </div>
        </div>
      </div>
    </div>
  )
})

const contributorColors = ['#4f46e5', '#0f766e', '#b45309', '#be123c', '#7c3aed', '#0369a1', '#15803d', '#a16207']

const contributors = [
  'Mira Okafor',
  'Tobias Lind',
  'Ines Varga',
  'Kofi Mensah',
  'Lena Brandt',
  'Ravi Iyer',
  'Sofia Moreau',
  'Jonas Keller',
  'Amara Nwosu',
  'Pavel Novak',
  'Yuki Sato',
  'Elena Ruiz',
  'Noah Becker',
  'Hana Kim',
  'Omar Haddad',
  'Clara Weiss',
].map((name, index) => ({
  name,
  initial: name.charAt(0),
  // Every third person shows the fallback initial, as an avatar whose picture never arrived.
  photo: index % 3 === 2 ? undefined : portrait(contributorColors[index % contributorColors.length]!),
}))

/** Sixteen of 312 contributors as avatars, some with only an initial, and a link to the rest. */
export const Contributors = clientEntry(import.meta.url, function Contributors(handle: Handle) {
  let say = sayer(handle)

  return () => (
    <div mix={[card(), css({ maxWidth: '24rem' })]}>
      <div mix={card.header()}>
        <div mix={card.title()}>
          Contributors <span mix={badge({ variant: 'secondary' })}>312</span>
        </div>
      </div>
      <div mix={card.content()}>
        <ul aria-label="Contributors" mix={styles.people}>
          {contributors.map((person) => (
            <li key={person.name}>
              <span mix={[avatar(), styles.grayscale]}>
                {person.photo ? <img src={person.photo} alt={person.name} mix={avatar.image()} /> : null}
                <span aria-label={person.name} mix={avatar.fallback()}>
                  {person.initial}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <Status message={say.message()} />
      </div>
      <div mix={card.footer()}>
        <a
          href="#contributors"
          mix={[styles.textLink, say.on('The full list opens in an app. This preview links nowhere.')]}
        >
          + 810 contributors
        </a>
      </div>
    </div>
  )
})

/** The most a file may weigh to upload, in bytes: the 10MB the card advertises. */
const uploadLimit = 10_000_000

/** Splits the picked files by the limit, from their names and sizes alone. */
function sortUploads(files: readonly { name: string; size: number }[]) {
  return {
    chosen: files.filter((file) => file.size <= uploadLimit).map((file) => file.name),
    skipped: files.filter((file) => file.size > uploadLimit).map((file) => file.name),
  }
}

/** What the card says about one selection: the files chosen, then the ones skipped and why. */
function uploadStatus({ chosen, skipped }: { chosen: readonly string[]; skipped: readonly string[] }) {
  if (!chosen.length && !skipped.length) return 'No file chosen.'
  return [
    chosen.length ? `Chosen: ${chosen.join(', ')}.` : 'No file chosen.',
    skipped.length ? `Skipped, over 10MB: ${skipped.join(', ')}.` : '',
    'This preview uploads nothing.',
  ]
    .filter(Boolean)
    .join(' ')
}

/**
 * An empty upload area. Browse Files opens the browser's own picker, and the
 * card names the files chosen and the ones it skipped for weighing over
 * 10MB, from their names and sizes; nothing is read or uploaded.
 */
export const FileUpload = clientEntry(import.meta.url, function FileUpload(handle: Handle) {
  let picker: HTMLInputElement | undefined
  let message = ''

  return () => (
    <div mix={card()}>
      <div mix={card.header()}>
        <div mix={card.title()}>File Upload</div>
        <div mix={card.description()}>Browse files on your device</div>
      </div>
      <div mix={card.content()}>
        <div mix={[empty(), styles.bordered]}>
          <div mix={empty.header()}>
            <div mix={empty.media({ variant: 'icon' })}>
              <UploadCloudIcon />
            </div>
            <div mix={empty.title()}>Upload files</div>
            <div mix={empty.description()}>PNG, JPG, PDF up to 10MB</div>
          </div>
          <div mix={empty.content()}>
            <input
              type="file"
              multiple
              accept=".png,.jpg,.jpeg,.pdf"
              hidden
              tabIndex={-1}
              mix={[
                ref((node) => void (picker = node as HTMLInputElement)),
                on('change', (event) => {
                  message = uploadStatus(sortUploads([...(event.currentTarget.files ?? [])]))
                  event.currentTarget.value = ''
                  void handle.update()
                }),
              ]}
            />
            <button mix={[button(), on<HTMLElement>('click', () => picker?.click())]}>Browse Files</button>
            <Status message={message} />
          </div>
        </div>
      </div>
    </div>
  )
})

const usage = [
  { name: 'Edge Requests', value: '$1.83K', percentage: 67.34 },
  { name: 'Fast Data Transfer', value: '$952.51', percentage: 52.18 },
  { name: 'Monitoring data points', value: '$901.20', percentage: 89.42 },
  { name: 'Web Analytics Events', value: '$603.71', percentage: 45.67 },
  { name: 'ISR Writes', value: '524.52K / 2M', percentage: 26.23 },
  { name: 'Function Duration', value: '5.11 GB Hrs / 1K GB Hrs', percentage: 5.11 },
]

const gaugeRadius = 42.5
const gaugeLength = 2 * Math.PI * gaugeRadius

/** A 16px ring filled to a share, as upstream draws it. */
function CircularGauge(handle: Handle<{ percentage: number }>) {
  return () => {
    let share = Math.min(Math.max(handle.props.percentage, 0), 100)
    let filled = (share / 100) * gaugeLength
    return (
      <svg aria-hidden="true" fill="none" width="16" height="16" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={gaugeRadius}
          stroke="currentColor"
          stroke-width="12"
          stroke-linecap="round"
          opacity="0.2"
          style={{ strokeDasharray: `${gaugeLength} ${gaugeLength}` }}
        />
        <circle
          cx="50"
          cy="50"
          r={gaugeRadius}
          stroke="currentColor"
          stroke-width="12"
          stroke-linecap="round"
          style={{ strokeDasharray: `${filled} ${gaugeLength}` }}
        />
      </svg>
    )
  }
}

/** Six resources of a billing cycle, each with a gauge of its share and its amount. */
export function UsageCard() {
  return () => (
    <div mix={[card(), styles.usageCard]}>
      <div mix={card.header()}>
        <div mix={[card.title(), styles.usageTitle]}>5 days remaining in cycle</div>
      </div>
      <div mix={card.content()}>
        <div role="list" mix={[item.group(), styles.usageGroup]}>
          {usage.map((entry) => (
            <div key={entry.name} role="listitem" mix={[item({ size: 'xs' }), styles.usageItem]}>
              <div mix={[item.media({ variant: 'icon' }), styles.gauge]}>
                <CircularGauge percentage={entry.percentage} />
              </div>
              <div mix={item.content()}>
                <div mix={[item.title(), styles.usageName]}>
                  {entry.name}
                  <span mix={styles.hiddenLabel}>, {Math.round(entry.percentage)}% used</span>
                </div>
              </div>
              <div mix={item.actions()}>
                <span mix={styles.usageValue}>{entry.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const shortcuts = [
  { label: 'Search', keys: ['⌘', 'K'] },
  { label: 'Quick Actions', keys: ['⌘', 'J'] },
  { label: 'New File', keys: ['⌘', 'N'] },
  { label: 'Save', keys: ['⌘', 'S'] },
  { label: 'Toggle Sidebar', keys: ['⌘', 'B'] },
]

/** Five shortcuts with their keys. None of them is bound. */
export function Shortcuts() {
  return () => (
    <div mix={card()}>
      <div mix={[card.content(), styles.stack3]}>
        <p mix={styles.shortcutsTitle}>Shortcuts</p>
        <div role="list" data-size="xs" mix={[item.group(), styles.shortcuts]}>
          {shortcuts.flatMap(({ label, keys }, index) => [
            index > 0 ? <div key={`${label}-separator`} mix={item.separator()} /> : null,
            <div key={label} role="listitem" mix={[item({ size: 'xs' }), styles.shortcut]}>
              <div mix={item.header()}>
                <div mix={[item.title(), styles.shortcutLabel]}>{label}</div>
                <div mix={item.actions()}>
                  <span mix={styles.keys}>
                    {keys.map((key) => (
                      <kbd key={key} mix={kbd()}>
                        {key}
                      </kbd>
                    ))}
                  </span>
                </div>
              </div>
            </div>,
          ])}
        </div>
      </div>
    </div>
  )
}

/** An empty state that offers an upgrade. */
export const AnomalyAlert = clientEntry(import.meta.url, function AnomalyAlert(handle: Handle) {
  let say = sayer(handle)

  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <div mix={[empty(), styles.tallEmpty(48)]}>
          <div mix={empty.header()}>
            <div mix={empty.title()}>Get alerted for anomalies</div>
            <div mix={empty.description()}>Automatically monitor your projects for anomalies and get notified.</div>
          </div>
          <div mix={empty.content()}>
            <button mix={[button(), say.on('The upgrade happens in an app. This preview charges nothing.')]}>
              Upgrade to Observability Plus
            </button>
            <Status message={say.message()} />
          </div>
        </div>
      </div>
    </div>
  )
})

/** A not-found page: a search field with its key, which searches nothing, and a link home. */
export const NotFound = clientEntry(import.meta.url, function NotFound(handle: Handle) {
  let say = sayer(handle)

  return () => (
    <div mix={card()}>
      <div mix={card.content()}>
        <div mix={[empty(), styles.tallEmpty(72)]}>
          <div mix={empty.header()}>
            <div mix={empty.title()}>404 - Not Found</div>
            <div mix={empty.description()}>
              The page you're looking for doesn't exist. Try searching for what you need below.
            </div>
          </div>
          <div mix={empty.content()}>
            <form
              role="search"
              method={keptOnCard}
              mix={[
                styles.search,
                on<HTMLFormElement>('submit', (event) => {
                  event.preventDefault()
                  let query = String(new FormData(event.currentTarget).get('q') ?? '').trim()
                  say.say(query ? `An app would search its pages for “${query}”.` : 'Type what you’re looking for.')
                }),
              ]}
            >
              <div mix={inputGroup()}>
                <input
                  name="q"
                  aria-label="Search pages"
                  autocomplete="off"
                  placeholder="Try searching for pages..."
                  mix={inputGroup.control()}
                />
                <div mix={inputGroup.addon()}>
                  <SearchIcon />
                </div>
                <div mix={inputGroup.addon({ align: 'inline-end' })}>
                  <kbd mix={kbd()}>/</kbd>
                </div>
              </div>
            </form>
            <button
              mix={[
                button({ variant: 'link' }),
                styles.homeLink,
                say.on('The homepage opens in an app. This preview stays here.'),
              ]}
            >
              Go to homepage
            </button>
            <Status message={say.message()} />
          </div>
        </div>
      </div>
    </div>
  )
})
