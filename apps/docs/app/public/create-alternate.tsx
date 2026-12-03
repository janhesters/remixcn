// The Create editor's alternate canvas, Canvas 02, after the preview block of
// shadcn/create that upstream's canvas switcher labels 02 (MIT, Copyright (c)
// 2023 shadcn; SOURCES.md names the files): its 31 cards in seven columns, on
// a wide grid the frame scrolls sideways, as upstream lays them out. UI
// Elements sits in the first column below 48rem and in the second from it,
// so it shows once at every width. Each card follows the preset the frame
// shows through the tokens, and the cards that name its style or fonts read
// it themselves.
import { css } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { canvasLayout } from './canvas-01-kit.tsx'
import {
  AnalyticsCard,
  BarChartCard,
  PieChartCard,
  SleepReport,
  Visitors,
  WeeklyFitnessSummary,
} from './create-alternate-charts.tsx'
import {
  BookAppointment,
  ContributionsActivity,
  FeedbackForm,
  GithubProfile,
  Invoice,
  ReportBug,
  ShippingAddress,
} from './create-alternate-forms.tsx'
import { IconPreviewGrid, StyleOverview, TypographySpecimen, UiElements } from './create-alternate-overview.tsx'
import { LiveWaveformCard } from './create-alternate-waveform.tsx'
import {
  ActivateAgentDialog,
  AnomalyAlert,
  CodespacesCard,
  Contributors,
  EnvironmentVariables,
  FileUpload,
  InviteTeam,
  NoTeamMembers,
  NotFound,
  ObservabilityCard,
  Shortcuts,
  SkeletonLoading,
  UsageCard,
} from './create-alternate-workspace.tsx'

/** The canvas's name in the editor's URL, as upstream's `item` names its block. */
export const alternateCanvasName = 'preview'

export const alternateCanvasTitle = 'Canvas 02'

/** Where a card shows: always, only below 48rem, or only from 48rem, as upstream's UI Elements does. */
type Placement = 'always' | 'narrow' | 'wide'

/** A card of the canvas: its name, its upstream file in `preview/cards/`, and its column, from 1 to 7. */
export interface AlternateCard {
  name: string
  upstream: string
  column: number
  placement: Placement
  render: () => RemixNode
}

const card = (
  name: string,
  column: number,
  render: () => RemixNode,
  placement: Placement = 'always',
): AlternateCard => ({
  name,
  upstream: `${name}.tsx`,
  column,
  placement,
  render,
})

/**
 * Every mount of upstream's `preview/index.tsx`, column by column in its
 * order: 32 mounts of 31 cards, since UI Elements mounts in two places.
 */
export const alternateCards: readonly AlternateCard[] = [
  card('style-overview', 1, () => <StyleOverview />),
  card('typography-specimen', 1, () => <TypographySpecimen />),
  card('ui-elements', 1, () => <UiElements />, 'narrow'),
  card('codespaces-card', 1, () => <CodespacesCard />),
  card('invoice', 1, () => <Invoice />),
  card('icon-preview-grid', 2, () => <IconPreviewGrid />),
  card('ui-elements', 2, () => <UiElements />, 'wide'),
  card('observability-card', 2, () => <ObservabilityCard />),
  card('shipping-address', 2, () => <ShippingAddress />),
  card('environment-variables', 3, () => <EnvironmentVariables />),
  card('bar-chart-card', 3, () => <BarChartCard />),
  card('invite-team', 3, () => <InviteTeam />),
  card('activate-agent-dialog', 3, () => <ActivateAgentDialog />),
  card('skeleton-loading', 4, () => <SkeletonLoading />),
  card('pie-chart-card', 4, () => <PieChartCard />),
  card('no-team-members', 4, () => <NoTeamMembers />),
  card('report-bug', 4, () => <ReportBug />),
  card('contributors', 4, () => <Contributors />),
  card('feedback-form', 5, () => <FeedbackForm />),
  card('book-appointment', 5, () => <BookAppointment />),
  card('sleep-report', 5, () => <SleepReport />),
  card('github-profile', 5, () => <GithubProfile />),
  card('weekly-fitness-summary', 6, () => <WeeklyFitnessSummary />),
  card('file-upload', 6, () => <FileUpload />),
  card('analytics-card', 6, () => <AnalyticsCard />),
  card('usage-card', 6, () => <UsageCard />),
  card('shortcuts', 6, () => <Shortcuts />),
  card('anomaly-alert', 7, () => <AnomalyAlert />),
  card('live-waveform', 7, () => <LiveWaveformCard />),
  card('visitors', 7, () => <Visitors />),
  card('contributions-activity', 7, () => <ContributionsActivity />),
  card('not-found', 7, () => <NotFound />),
]

const columns = [1, 2, 3, 4, 5, 6, 7]
const styles = {
  ...canvasLayout,
  narrow: css({ '@media (width >= 48rem)': { display: 'none' } }),
  wide: css({ display: 'none', '@media (width >= 48rem)': { display: 'flex', width: '100%' } }),
}

/** The cell of one mount, named for its card, and hidden where upstream hides it. */
function Cell(handle: Handle<{ entry: AlternateCard }>) {
  return () => {
    let { entry } = handle.props
    return (
      <div
        data-create-card={entry.name}
        data-create-placement={entry.placement === 'always' ? undefined : entry.placement}
        mix={entry.placement === 'narrow' ? styles.narrow : entry.placement === 'wide' ? styles.wide : undefined}
      >
        {entry.render()}
      </div>
    )
  }
}

/** The whole canvas, as its preview page renders it. */
export function AlternateCanvas() {
  return () => (
    <main data-create-alternate-canvas="" mix={styles.shell}>
      <h1 mix={styles.heading}>{alternateCanvasTitle}</h1>
      <div mix={styles.row}>
        <div data-slot="capture-target" mix={styles.grid}>
          {columns.map((column) => (
            <div key={column} data-create-column={column} mix={styles.column}>
              {alternateCards
                .filter((entry) => entry.column === column)
                .map((entry) => (
                  <Cell key={`${entry.name}-${entry.placement}`} entry={entry} />
                ))}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
