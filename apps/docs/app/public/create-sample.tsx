// The Create editor's style sample: a small interactive page of RemixCN
// components that shows every choice of a preset, before the full canvases
// land. The theme, base color, chart color, radius, fonts and menu choices
// reach it through the tokens the frame sets, and it names the style and the
// icon library, which RemixCN's single component base stores in the preset.
// Its icons are drawn by the preset's icon library, and its text in the
// preset's local fonts, through create-assets.css. Its Read the docs link
// opens the docs landing page in the editor's window, not inside the frame.
import { clientEntry, css, on, ref } from 'remix/component'
import type { Handle } from 'remix/component'

import { defaultPreset, fontOptions, parsePresetCode } from '../../../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../../../packages/cli/src/preset.ts'
import { resolvePreset } from '../../../../packages/cli/src/preset-theme.ts'
import { badge } from '../../../../registry/ui/badge.tsx'
import { button } from '../../../../registry/ui/button.tsx'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../../registry/ui/card.tsx'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
  dropdownMenuCheckedChangeType,
} from '../../../../registry/ui/dropdown-menu.tsx'
import { field } from '../../../../registry/ui/field.tsx'
import { input } from '../../../../registry/ui/input.tsx'
import { presetAppliedType } from './create-canvas.tsx'
import { presetIcon } from './preset-icon.tsx'

const PlusIcon = presetIcon('plus')
const ChevronDownIcon = presetIcon('chevron-down')
const SearchIcon = presetIcon('search')
const SettingsIcon = presetIcon('settings')

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  page: css({
    boxSizing: 'border-box',
    minHeight: '100svh',
    display: 'grid',
    placeItems: 'center',
    padding: space(6),
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    '@media (width < 30rem)': { padding: space(3) },
  }),
  card: css({ width: 'min(100%, 32rem)' }),
  grid: css({ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(5) }),
  row: css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: space(2) }),
  facts: css({
    display: 'grid',
    gridTemplateColumns: 'max-content minmax(0, 1fr)',
    gap: `${space(1)} ${space(4)}`,
    margin: 0,
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    '& dt': { color: 'var(--muted-foreground)' },
    '& dd': { margin: 0, fontWeight: 500, overflowWrap: 'anywhere' },
  }),
  chart: css({
    display: 'flex',
    alignItems: 'flex-end',
    gap: space(2),
    height: space(24),
    padding: space(3),
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--muted)',
  }),
  bar: css({ flex: '1 1 0', minWidth: 0, borderRadius: 'var(--radius-sm)' }),
  menu: css({ minWidth: '12rem' }),
}

const bars = [
  { token: 'chart-1', height: '90%' },
  { token: 'chart-2', height: '65%' },
  { token: 'chart-3', height: '75%' },
  { token: 'chart-4', height: '45%' },
  { token: 'chart-5', height: '30%' },
]

function shownPreset(): PresetConfig {
  let code = document.documentElement.dataset.preset
  let parsed = code ? parsePresetCode(code) : undefined
  return parsed?.ok ? parsed.config : defaultPreset
}

export interface CreateSampleProps {
  /** The docs landing page's URL, which the footer's link opens. */
  docs: string
}

export const CreateSample = clientEntry(import.meta.url, function CreateSample(handle: Handle<CreateSampleProps>) {
  let config = defaultPreset
  let notifications = true

  let follow = ref((_node, signal) => {
    config = shownPreset()
    void handle.update()
    window.addEventListener(
      presetAppliedType,
      (event) => {
        config = (event as CustomEvent<PresetConfig>).detail
        void handle.update()
      },
      { signal },
    )
  })

  return () => {
    let resolved = resolvePreset(config)
    let heading = resolved.fonts.headingInherits ? resolved.fonts.body : resolved.fonts.heading
    let radius = resolved.radius === 'default' ? 'Default' : resolved.radius
    let headingFont = fontOptions.find((font) => font.value === heading.value)?.label ?? heading.label

    return (
      <main
        data-create-sample=""
        data-style={config.style}
        data-icon-library={config.iconLibrary}
        mix={[styles.page, follow]}
      >
        <Card mix={styles.card}>
          <CardHeader>
            <CardTitle level={1}>Ship your design system</CardTitle>
            <CardDescription>
              <span data-create-sample-style="">{resolved.style.label}</span>: {resolved.style.description}
            </CardDescription>
          </CardHeader>
          <CardContent mix={styles.grid}>
            <div mix={field()}>
              <label for="create-sample-name" mix={field.label()}>
                Project name
              </label>
              <input
                id="create-sample-name"
                name="project"
                placeholder="Acme dashboard"
                autocomplete="off"
                mix={input()}
              />
              <p mix={field.description()}>The preset applies to every component you add.</p>
            </div>
            <div mix={styles.row}>
              <button mix={button()}>
                <PlusIcon data-icon="inline-start" />
                Create project
              </button>
              <button mix={button({ variant: 'secondary' })}>
                <SearchIcon data-icon="inline-start" />
                Preview
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger mix={button({ variant: 'outline' })}>
                  <SettingsIcon data-icon="inline-start" />
                  Options
                  <ChevronDownIcon data-icon="inline-end" />
                </DropdownMenuTrigger>
                <DropdownMenuContent mix={styles.menu}>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>Project</DropdownMenuLabel>
                    <DropdownMenuItem>
                      Rename <DropdownMenuShortcut>F2</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>Duplicate</DropdownMenuItem>
                    <DropdownMenuCheckboxItem
                      checked={notifications}
                      mix={on(dropdownMenuCheckedChangeType, (event) => {
                        notifications = event.checked
                        void handle.update()
                      })}
                    >
                      Notifications
                    </DropdownMenuCheckboxItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div mix={styles.row}>
              <span mix={badge()}>Theme</span>
              <span mix={badge({ variant: 'secondary' })}>Base color</span>
              <span mix={badge({ variant: 'outline' })}>Radius {radius}</span>
            </div>
            <div role="img" aria-label="The five chart colors" data-create-sample-chart="" mix={styles.chart}>
              {bars.map((bar) => (
                <span
                  key={bar.token}
                  mix={styles.bar}
                  style={{ height: bar.height, backgroundColor: `var(--${bar.token})` }}
                />
              ))}
            </div>
            <dl mix={styles.facts}>
              <dt>Style</dt>
              <dd>{resolved.style.label}</dd>
              <dt>Heading</dt>
              <dd>{headingFont}</dd>
              <dt>Font</dt>
              <dd>{resolved.fonts.body.label}</dd>
              <dt>Icon library</dt>
              <dd data-create-sample-icons="">{resolved.iconLibrary.label}</dd>
              <dt>Menu</dt>
              <dd>
                {resolved.menu.label}, {resolved.menu.accent === 'bold' ? 'bold' : 'subtle'} accent
              </dd>
            </dl>
          </CardContent>
          <CardFooter mix={styles.row}>
            <button mix={button({ variant: 'ghost' })}>Cancel</button>
            <a href={handle.props.docs} target="_top" mix={button({ variant: 'link' })}>
              Read the docs
            </a>
          </CardFooter>
        </Card>
      </main>
    )
  }
})
