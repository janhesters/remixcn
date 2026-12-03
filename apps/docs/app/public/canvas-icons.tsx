// The icons of the Create editor's default canvas that the home gallery
// doesn't draw yet. RemixCN draws them itself on Icon's 24 by 24 grid, as
// AGENTS.md asks, and every icon library choice shows them until the icon
// libraries' drawings have documented redistribution rights (#264).
import type { Handle } from 'remix/component'

import { Icon } from '../../../../registry/lib/icons.tsx'
import type { IconProps } from '../../../../registry/lib/icons.tsx'

/** An icon of stroke paths on Icon's 24 by 24 grid. */
function drawn(paths: string[]) {
  return function DrawnIcon(handle: Handle<IconProps>) {
    return () => (
      <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </Icon>
    )
  }
}

export const PlusIcon = drawn(['M12 5v14M5 12h14'])
export const CirclePlusIcon = drawn(['M12 20.5a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17Z', 'M12 8.5v7M8.5 12h7'])
export const AudioLinesIcon = drawn(['M3.5 10v4M7.5 6.5v11M12 4v16M16.5 8v8M20.5 10.5v3'])
export const CameraIcon = drawn(['M3.5 8.5h3.5l2-2.5h6l2 2.5h3.5v11h-17v-11Z', 'M12 16.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z'])
export const CarIcon = drawn([
  'M4.5 16.5v-4l2-5h11l2 5v4h-15Z',
  'M4.5 12.5h15',
  'M7.5 16.5v2M16.5 16.5v2',
  'M8 14.5h.01M16 14.5h.01',
])
export const CloudIcon = drawn(['M7 18.5h10.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18.5Z'])
export const CoffeeIcon = drawn([
  'M4.5 9.5h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5v-5Z',
  'M16.5 11h1.5a2.5 2.5 0 0 1 0 5h-2',
  'M8.5 3.5v3M12.5 3.5v3',
])
export const FileChartIcon = drawn(['M6 3.5h8l4 4v13H6v-17Z', 'M14 3.5v4h4', 'M9.5 17v-3M12 17v-5M14.5 17v-2'])
export const GaugeIcon = drawn([
  'M4 17.5a8.5 8.5 0 1 1 16 0',
  'm12 14 3.5-4.5',
  'M12 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
])
export const ImageIcon = drawn([
  'M4 4.5h16v15H4v-15Z',
  'M9 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  'm4 17 5-5 4 4 2.5-2.5L20 18',
])
export const DashboardIcon = drawn(['M4 4h7v9H4V4Z', 'M13 4h7v5h-7V4Z', 'M13 11h7v9h-7v-9Z', 'M4 15h7v5H4v-5Z'])
export const RefreshIcon = drawn([
  'M19.5 11a7.5 7.5 0 0 0-13.3-4.3L4.5 8.5',
  'M4.5 4v4.5H9',
  'M4.5 13a7.5 7.5 0 0 0 13.3 4.3l1.7-1.8',
  'M19.5 20v-4.5H15',
])
export const ShoppingCartIcon = drawn([
  'M3 4h2.5l2.2 10.5h10.3l2-7.5H6.5',
  'M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM17 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
])
export const SunIcon = drawn([
  'M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z',
  'M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4',
])
export const ThermometerIcon = drawn(['M10 14.5v-10a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0Z', 'M12 17.5v-6'])
export const TimerIcon = drawn(['M10 2.5h4M12 2.5v2.5', 'M12 21a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z', 'm12 13 3-3'])
export const TvIcon = drawn(['M3.5 7h17v11.5h-17V7Z', 'm8.5 3 3.5 4 3.5-4'])
export const VolumeIcon = drawn([
  'M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z',
  'M15.5 9a4 4 0 0 1 0 6',
  'M18 6.5a7.5 7.5 0 0 1 0 11',
])
export const MessageSquareIcon = drawn(['M4 5h16v11H9l-5 4V5Z'])
