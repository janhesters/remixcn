// RemixCN Dashboard 01: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { badge } from '#remixcn/ui/badge.tsx'
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'

import { TrendingDownIcon, TrendingUpIcon } from '#remixcn/components/blocks/dashboard-01/icons.tsx'

// Sample data: put your own figures here.
interface Metric {
  label: string
  value: string
  change: string
  trend: 'up' | 'down'
  summary: string
  detail: string
}

const metrics: Metric[] = [
  {
    label: 'Total Revenue',
    value: '$1,250.00',
    change: '+12.5%',
    trend: 'up',
    summary: 'Trending up this month',
    detail: 'Visitors for the last 6 months',
  },
  {
    label: 'New Customers',
    value: '1,234',
    change: '-20%',
    trend: 'down',
    summary: 'Down 20% this period',
    detail: 'Acquisition needs attention',
  },
  {
    label: 'Active Accounts',
    value: '45,678',
    change: '+12.5%',
    trend: 'up',
    summary: 'Strong user retention',
    detail: 'Engagement exceed targets',
  },
  {
    label: 'Growth Rate',
    value: '4.5%',
    change: '+4.5%',
    trend: 'up',
    summary: 'Steady performance increase',
    detail: 'Meets growth projections',
  },
]

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const styles = {
  // One column, two from 36rem of the page's width, four from 64rem.
  grid: css({
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: space(4),
    paddingInline: space(4),
    '@media (width >= 64rem)': { paddingInline: space(6) },
    '@container dashboard-main (width >= 36rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
    '@container dashboard-main (width >= 64rem)': { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
  }),
  // A faint wash of the primary color in the light theme, as in shadcn, and a flat card in the dark one.
  card: css({
    containerType: 'inline-size',
    containerName: 'dashboard-card',
    backgroundImage:
      'linear-gradient(to top, light-dark(color-mix(in oklab, var(--primary) 5%, var(--card)), var(--card)), var(--card))',
    boxShadow: 'var(--shadow-xs)',
  }),
  // The figure stays on one line, as in shadcn, once its card has room for it beside the badge;
  // a narrower card, such as at 320px with larger text, lets it wrap rather than scroll the page.
  header: css({
    '@container dashboard-card (width >= 14rem)': { gridTemplateColumns: 'minmax(min-content, 1fr) auto' },
  }),
  value: css({
    fontSize: 'var(--text-2xl)',
    lineHeight: 'var(--text-2xl--line-height)',
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
    '@container dashboard-card (width >= 14rem)': { whiteSpace: 'nowrap', overflowWrap: 'normal' },
    '@container dashboard-card (width >= 15.625rem)': {
      fontSize: 'var(--text-3xl)',
      lineHeight: 'var(--text-3xl--line-height)',
    },
  }),
  badge: css({ '& svg': { width: '0.75rem', height: '0.75rem' } }),
  footer: css({ flexDirection: 'column', alignItems: 'flex-start', gap: space(1.5), fontSize: 'var(--text-sm)' }),
  summary: css({
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    margin: 0,
    fontWeight: 500,
    '& svg': { flexShrink: 0, width: '1rem', height: '1rem' },
  }),
  detail: css({ margin: 0, color: 'var(--muted-foreground)' }),
}

function Trend(handle: Handle<{ trend: Metric['trend'] }>) {
  return () => (handle.props.trend === 'up' ? <TrendingUpIcon /> : <TrendingDownIcon />)
}

/** Four figures, each with its change, a summary and a detail. */
export function SectionCards() {
  return () => (
    <div data-slot="section-cards" mix={styles.grid}>
      {metrics.map((metric) => (
        <Card key={metric.label} mix={styles.card}>
          <CardHeader mix={styles.header}>
            <CardDescription>{metric.label}</CardDescription>
            <CardTitle mix={styles.value}>{metric.value}</CardTitle>
            <CardAction>
              <span mix={[badge({ variant: 'outline' }), styles.badge]}>
                <Trend trend={metric.trend} />
                {metric.change}
              </span>
            </CardAction>
          </CardHeader>
          <CardFooter mix={styles.footer}>
            <p mix={styles.summary}>
              {metric.summary} <Trend trend={metric.trend} />
            </p>
            <p mix={styles.detail}>{metric.detail}</p>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
