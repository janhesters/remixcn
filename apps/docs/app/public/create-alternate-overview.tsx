// The alternate canvas's cards that show the preset itself, after the Style
// Overview, Typography Specimen, Icon Preview Grid and UI Elements cards of
// shadcn/create's preview block (MIT, Copyright (c) 2023 shadcn; SOURCES.md
// names the files). They read the style and fonts from the preset the frame
// shows, and every action stays in the frame.
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { XIcon } from '../../../../registry/lib/icons.tsx'
import { pressGap, visuallyHidden } from '../../../../registry/lib/styles.ts'
import { alertDialog } from '../../../../registry/ui/alert-dialog.tsx'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { buttonGroup } from '../../../../registry/ui/button-group.tsx'
import { card } from '../../../../registry/ui/card.tsx'
import { checkbox } from '../../../../registry/ui/checkbox.tsx'
import { dialog, onDialogChange } from '../../../../registry/ui/dialog.tsx'
import { menu } from '../../../../registry/ui/dropdown-menu.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import { inputGroup } from '../../../../registry/ui/input-group.tsx'
import { item } from '../../../../registry/ui/item.tsx'
import { radio, radioGroup } from '../../../../registry/ui/radio-group.tsx'
import { select } from '../../../../registry/ui/select.tsx'
import { slider } from '../../../../registry/ui/slider.tsx'
import { switchControl } from '../../../../registry/ui/switch.tsx'
import { textarea } from '../../../../registry/ui/textarea.tsx'
import { ChevronUpIcon, SearchIcon, previewIcons } from './create-alternate-icons.tsx'
import { keptOnCard, presetLabels, underLyraMira, underLyraMiraSera, underSera } from './create-alternate-preset.ts'
import { framePreset } from './create-canvas.tsx'
import { followPreset } from './create-preset.ts'
import { Status } from './showcase-cards.tsx'

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })
const compact = underLyraMira

const styles = {
  overview: css({ display: 'flex', flexDirection: 'column', gap: space(6), [compact]: { gap: space(4) } }),
  // As wide as its longest item, since its button is a small icon.
  actionsMenu: css({ width: 'max-content' }),
  titles: css({ display: 'flex', flexDirection: 'column', gap: space(1) }),
  styleTitle: css({
    margin: 0,
    fontFamily: 'var(--font-heading, var(--font-sans))',
    ...text('2xl'),
    fontWeight: 500,
    [underLyraMiraSera]: text('lg'),
    [underSera]: { fontWeight: 600, letterSpacing: '0.025em', textTransform: 'uppercase' },
  }),
  pangram: css({
    margin: 0,
    ...text('base'),
    color: 'var(--muted-foreground)',
    overflow: 'hidden',
    display: '-webkit-box',
    '--line-clamp': '2',
    WebkitLineClamp: 'var(--line-clamp)',
    WebkitBoxOrient: 'vertical',
    [underLyraMiraSera]: text('sm'),
  }),
  swatches: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
    gap: space(3),
    margin: 0,
    padding: 0,
    listStyle: 'none',
  }),
  swatch: css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: space(2) }),
  chip: css({
    position: 'relative',
    width: '100%',
    aspectRatio: '1',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--swatch)',
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      border: '1px solid var(--border)',
      mixBlendMode: 'darken',
    },
    '@media (prefers-color-scheme: dark)': { '&::after': { mixBlendMode: 'lighten' } },
    [underSera]: { borderRadius: 0 },
  }),
  hidden: css(visuallyHidden),
  swatchName: css({
    ...visuallyHidden,
    '@media (width >= 48rem)': {
      position: 'static',
      width: 'auto',
      height: 'auto',
      clipPath: 'none',
      whiteSpace: 'nowrap',
      maxWidth: space(14),
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.6rem',
      [compact]: { maxWidth: space(10) },
    },
  }),
  specimen: css({ display: 'flex', flexDirection: 'column', gap: space(2) }),
  fonts: css({
    margin: 0,
    ...text('xs'),
    fontWeight: 500,
    textTransform: 'uppercase',
    color: 'var(--muted-foreground)',
  }),
  specimenHeading: css({
    margin: 0,
    fontFamily: 'var(--font-heading, var(--font-sans))',
    ...text('2xl'),
    fontWeight: 500,
    [underSera]: { ...text('lg'), fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' },
  }),
  body: css({ margin: 0, ...text('sm'), lineHeight: 1.625, color: 'var(--muted-foreground)' }),
  full: css({ width: '100%' }),
  pair: css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: space(3) }),
  message: css({ minHeight: space(24), resize: 'none' }),
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
    placeItems: 'center',
    gap: space(4),
    margin: 0,
    padding: 0,
    listStyle: 'none',
  }),
  iconCell: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: space(8),
    height: space(8),
    borderRadius: 'var(--radius-md)',
    boxShadow: '0 0 0 1px var(--border)',
    '& svg': { width: '1rem', height: '1rem' },
    [underSera]: { borderRadius: 0 },
  }),
  elements: css({ display: 'flex', flexDirection: 'column', gap: space(6) }),
  stack: css({ display: 'flex', flexDirection: 'column', gap: space(4) }),
  wrap: css({ display: 'flex', flexWrap: 'wrap', gap: space(2) }),
  row: css({ display: 'flex', alignItems: 'center', gap: space(2) }),
  rowWide: css({ display: 'flex', alignItems: 'center', gap: space(4) }),
  controls: css({ display: 'flex', alignItems: 'center', gap: space(2), ...pressGap('inline', space(2)) }),
  choices: css({
    display: 'flex',
    flexShrink: 0,
    gap: space(3),
    width: 'fit-content',
    marginInlineStart: 'auto',
    ...pressGap('inline', space(3)),
  }),
  pushEnd: css({ marginInlineStart: 'auto' }),
  noResize: css({ resize: 'none' }),
  wideActions: css({ display: 'none', '@media (width >= 48rem)': { display: 'flex' } }),
  wideLabel: css({
    display: 'none',
    '@media (width >= 48rem)': { display: 'inline' },
    [underSera]: { display: 'none' },
  }),
  narrowLabel: css({ '@media (width >= 48rem)': { display: 'none' }, [underSera]: { display: 'inline' } }),
  groupLabel: css({ [underSera]: { display: 'none' } }),
  groupShort: css({ display: 'none', [underSera]: { display: 'inline' } }),
}

const swatchTokens = [
  '--background',
  '--foreground',
  '--primary',
  '--secondary',
  '--muted',
  '--accent',
  '--border',
  '--chart-1',
  '--chart-2',
  '--chart-3',
  '--chart-4',
  '--chart-5',
]

/** The style's title and the heading font, a pangram, and twelve of the preset's colors. */
export const StyleOverview = clientEntry(import.meta.url, function StyleOverview(handle: Handle) {
  let shown = followPreset(handle, framePreset)

  return () => {
    let labels = presetLabels(shown.preset())
    return (
      <div data-create-style-overview="" mix={[card(), shown.follow]}>
        <div mix={[card.content(), styles.overview]}>
          <div mix={styles.titles}>
            <p data-create-style-title="" mix={styles.styleTitle}>
              {labels.style} - {labels.heading ?? labels.body}
            </p>
            <p mix={styles.pangram}>
              Designers love packing quirky glyphs into test phrases. This is a preview of the typography styles.
            </p>
          </div>
          <ul aria-label="Colors" mix={styles.swatches}>
            {swatchTokens.map((token) => (
              <li key={token} mix={styles.swatch}>
                <span aria-hidden="true" mix={styles.chip} style={{ '--swatch': `var(${token})` }} />
                <span mix={styles.swatchName}>{token}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    )
  }
})

const categories = [
  { label: 'General', value: 'general' },
  { label: 'Bug Report', value: 'bug' },
  { label: 'Feature Request', value: 'feature' },
  { label: 'Improvement', value: 'improvement' },
]

/**
 * The heading and body fonts with a heading and two paragraphs in them, and a
 * Share Feedback dialog whose Submit closes it and says what it would send.
 */
export const TypographySpecimen = clientEntry(import.meta.url, function TypographySpecimen(handle: Handle) {
  let shown = followPreset(handle, framePreset)
  let open = false
  let message = ''

  return () => {
    let labels = presetLabels(shown.preset())
    let id = handle.id
    return (
      <div data-create-typography-specimen="" mix={[card(), shown.follow]}>
        <div mix={[card.content(), styles.specimen]}>
          <p data-create-font-labels="" mix={styles.fonts}>
            {labels.heading ?? 'Inherit'} - {labels.body}
          </p>
          <p mix={styles.specimenHeading}>Designing with rhythm and hierarchy.</p>
          <p mix={styles.body}>
            A strong body style keeps long-form content readable and balances the visual weight of headings.
          </p>
          <p mix={styles.body}>Thoughtful spacing and cadence help paragraphs scan quickly without feeling dense.</p>
          <Status message={message} />
        </div>
        <div mix={card.footer()}>
          <dialog.Context open={open}>
            <button mix={[button({ variant: 'outline' }), styles.full, dialog.trigger()]}>Share Feedback</button>
            <dialog
              mix={[
                dialog.content(),
                onDialogChange((event) => {
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              <form
                method={keptOnCard}
                mix={on<HTMLFormElement>('submit', (event) => {
                  event.preventDefault()
                  let data = new FormData(event.currentTarget)
                  let category = categories.find((entry) => entry.value === data.get('category'))?.label ?? 'General'
                  message = `Feedback in ${category} stays in this preview. Nothing was sent.`
                  open = false
                  void handle.update()
                })}
              >
                <div mix={dialog.header()}>
                  <h2 mix={dialog.title()}>Share Feedback</h2>
                  <p mix={dialog.description()}>Let us know how we can improve your experience.</p>
                </div>
                <div mix={field.group()}>
                  <div mix={styles.pair}>
                    <div mix={field()}>
                      <label for={`${id}-name`} mix={field.label()}>
                        Name
                      </label>
                      <input id={`${id}-name`} name="name" autocomplete="off" placeholder="Your name" mix={input()} />
                    </div>
                    <div mix={field()}>
                      <label for={`${id}-email`} mix={field.label()}>
                        Email
                      </label>
                      <input
                        id={`${id}-email`}
                        name="email"
                        type="email"
                        autocomplete="off"
                        placeholder="you@example.com"
                        mix={input()}
                      />
                    </div>
                  </div>
                  <div mix={field()}>
                    <label for={`${id}-category`} mix={field.label()}>
                      Category
                    </label>
                    <select.Context name="category" defaultValue="general">
                      <button id={`${id}-category`} mix={[select.trigger(), styles.full]}>
                        <span mix={select.value()} />
                      </button>
                      <select.Portal>
                        <div mix={select.content()}>
                          <div mix={select.scrollButton({ direction: 'up' })} />
                          <div mix={select.group()}>
                            {categories.map((entry) => (
                              <div key={entry.value} mix={select.item({ value: entry.value })}>
                                {entry.label}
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
                  <div mix={field()}>
                    <label for={`${id}-message`} mix={field.label()}>
                      Message
                    </label>
                    <textarea
                      id={`${id}-message`}
                      name="message"
                      placeholder="Tell us what's on your mind..."
                      mix={[textarea(), styles.message]}
                    />
                  </div>
                </div>
                <div mix={dialog.footer()}>
                  <button mix={[button({ variant: 'outline' }), dialog.close()]}>Cancel</button>
                  <button type="submit" mix={button()}>
                    Submit
                  </button>
                </div>
              </form>
              <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), dialog.close({ corner: true })]}>
                <XIcon />
                <span mix={styles.hidden}>Close</span>
              </button>
            </dialog>
          </dialog.Context>
        </div>
      </div>
    )
  }
})

/** Sixteen icons, each in a square, drawn by the canvas for every icon library. */
export const IconPreviewGrid = clientEntry(import.meta.url, function IconPreviewGrid(handle: Handle) {
  let shown = followPreset(handle, framePreset)

  return () => (
    <div data-create-icon-grid="" data-icon-library={shown.preset().iconLibrary} mix={[card(), shown.follow]}>
      <div mix={card.content()}>
        <ul aria-label="Icons" mix={styles.grid}>
          {previewIcons.map(({ name, Icon }) => (
            <li key={name} mix={styles.iconCell}>
              <Icon label={name} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
})

/**
 * Buttons, a setting row, a slider, a field and a message, badges and
 * choices, an alert dialog and a button group with its menu above it, as the
 * canvas's own UI Elements card shows them.
 */
export const UiElements = clientEntry(import.meta.url, function UiElements(handle: Handle) {
  let message = ''
  let say = (text: string) => () => {
    message = text
    void handle.update()
  }
  let alertOpen = false
  let setAlertOpen = (next: boolean) => void ((alertOpen = next), handle.update())

  return () => (
    <div mix={[card(), styles.full]}>
      <div mix={[card.content(), styles.elements]}>
        <div mix={styles.stack}>
          <div mix={styles.wrap}>
            <button mix={button()}>Button</button>
            <button mix={button({ variant: 'secondary' })}>Secondary</button>
            <button mix={button({ variant: 'outline' })}>Outline</button>
            <button mix={button({ variant: 'ghost' })}>Ghost</button>
          </div>
          <div mix={item({ variant: 'outline' })}>
            <div mix={item.content()}>
              <div mix={item.title()}>Two-factor authentication</div>
              <p mix={item.description()}>Verify via email or phone number.</p>
            </div>
            <div mix={[item.actions(), styles.wideActions]}>
              <button
                mix={[
                  button({ variant: 'secondary', size: 'sm' }),
                  on('click', say('Two-factor authentication turns on in an app. This preview changes nothing.')),
                ]}
              >
                Enable
              </button>
            </div>
          </div>
        </div>
        <slider.Context defaultValue={500} min={0} max={1000} step={10}>
          <div mix={slider.root()}>
            <div mix={slider.track()}>
              <div mix={slider.range()} />
            </div>
            <input type="range" aria-label="Slider" mix={slider.thumb()} />
          </div>
        </slider.Context>
        <div mix={field.group()}>
          <div mix={field()}>
            <div mix={inputGroup()}>
              <input aria-label="Name" autocomplete="off" placeholder="Name" mix={inputGroup.control()} />
              <div mix={inputGroup.addon({ align: 'inline-end' })}>
                <span mix={inputGroup.text()}>
                  <SearchIcon />
                </span>
              </div>
            </div>
          </div>
          <div mix={field()}>
            <textarea aria-label="Message" placeholder="Message" mix={[textarea(), styles.noResize]} />
          </div>
        </div>
        <div mix={styles.controls}>
          <div mix={styles.row}>
            <span mix={badge()}>Badge</span>
            <span mix={badge({ variant: 'secondary' })}>Secondary</span>
            <span mix={badge({ variant: 'outline' })}>Outline</span>
          </div>
          <div role="radiogroup" aria-label="Fruit" mix={[radioGroup(), styles.choices]}>
            <input
              type="radio"
              name="create-alternate-fruit"
              value="apple"
              defaultChecked
              aria-label="Apple"
              mix={radio()}
            />
            <input type="radio" name="create-alternate-fruit" value="banana" aria-label="Banana" mix={radio()} />
          </div>
          <div mix={styles.controls}>
            <input type="checkbox" defaultChecked aria-label="Email alerts" mix={checkbox()} />
            <input type="checkbox" aria-label="Text alerts" mix={checkbox()} />
          </div>
        </div>
        <div mix={styles.rowWide}>
          <dialog.Context role="alertdialog" open={alertOpen}>
            <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>
              <span mix={styles.wideLabel}>Alert Dialog</span>
              <span mix={styles.narrowLabel}>Dialog</span>
            </button>
            <dialog
              mix={[
                alertDialog.content({ size: 'sm' }),
                onDialogChange((event) => {
                  if (event.target === event.currentTarget) setAlertOpen(event.open)
                }),
              ]}
            >
              <div mix={alertDialog.header()}>
                <h2 mix={dialog.title()}>Allow accessory to connect?</h2>
                <p mix={dialog.description()}>
                  Do you want to allow the USB accessory to connect to this device and your data?
                </p>
              </div>
              <div mix={alertDialog.footer()}>
                <button autofocus mix={[button({ variant: 'outline' }), dialog.close()]}>
                  Don't allow
                </button>
                <button
                  mix={[
                    button(),
                    alertDialog.action(),
                    on('click', say('The accessory may connect. This preview connects nothing.')),
                    on('click', () => setAlertOpen(false)),
                  ]}
                >
                  Allow
                </button>
              </div>
            </dialog>
          </dialog.Context>
          <div mix={buttonGroup()}>
            <button mix={button({ variant: 'outline' })}>
              <span mix={styles.groupLabel}>Button Group</span>
              <span mix={styles.groupShort}>Group</span>
            </button>
            <menu.Context>
              <button
                aria-label="Conversation actions"
                mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}
              >
                <ChevronUpIcon />
              </button>
              <div mix={[menu.content({ align: 'end', side: 'top' }), styles.actionsMenu]}>
                <div mix={menu.group()}>
                  <div mix={menu.label()}>Quick Actions</div>
                  <button mix={menu.item()}>Mute Conversation</button>
                  <button mix={menu.item()}>Mark as Read</button>
                  <button mix={menu.item()}>Block User</button>
                </div>
                <hr mix={menu.separator()} />
                <div mix={menu.group()}>
                  <div mix={menu.label()}>Conversation</div>
                  <button mix={menu.item()}>Share Conversation</button>
                  <button mix={menu.item()}>Copy Conversation</button>
                  <button mix={menu.item()}>Report Conversation</button>
                </div>
                <hr mix={menu.separator()} />
                <div mix={menu.group()}>
                  <button mix={menu.item({ variant: 'destructive' })}>Delete Conversation</button>
                </div>
              </div>
            </menu.Context>
          </div>
          <input
            type="checkbox"
            role="switch"
            defaultChecked
            aria-label="Notifications"
            mix={[switchControl(), styles.pushEnd]}
          />
        </div>
        <Status message={message} />
      </div>
    </div>
  )
})
