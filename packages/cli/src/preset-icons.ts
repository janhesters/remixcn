// The icon libraries a preset may name, and the drawing each one gives every
// icon role of Create's canvases: the roles and their glyph names follow the
// IconPlaceholder props of shadcn/ui's preview cards (MIT, Copyright (c) 2023
// shadcn) at the commit SOURCES.md pins, and the drawings are the pinned
// releases' own data in preset-icon-glyphs.ts, which scripts/preset-assets.ts
// writes. Create and explicit preset installs use them (C-3684); every other
// RemixCN page and install draws RemixCN's own icons.
// Browser-safe: it imports only its own modules.
import { presetIconGlyphs } from './preset-icon-glyphs.ts'
import type { PresetIconLibrary } from './preset.ts'

/** One SVG element of a drawing: its tag and its attributes, written as SVG writes them. */
export type PresetIconNode = readonly [tag: string, attributes: Readonly<Record<string, string>>]

/** Where a library's drawings come from, and the attributes its renderer gives them. */
export interface PresetIconLibrarySource {
  package: string
  version: string
  license: string
  /** The release's license and notice texts, from the repository root. */
  notices: readonly string[]
  /**
   * The attributes that wrap a drawing on RemixCN's Icon, whose SVG strokes in
   * the text color, 2 wide, with round caps and joins on a 24 by 24 grid: the
   * paint and scale the library's own renderer sets instead.
   */
  group: Readonly<Record<string, string>>
}

export const presetIconLibraries: Readonly<Record<PresetIconLibrary, PresetIconLibrarySource>> = {
  lucide: {
    package: 'lucide-react',
    version: '0.474.0',
    license: 'ISC, with Feather’s MIT license for the icons Lucide derives from Feather',
    notices: ['registry/presets/icons/lucide/LICENSE', 'registry/presets/icons/lucide/FEATHER-LICENSE'],
    group: {},
  },
  tabler: {
    package: '@tabler/icons',
    version: '3.34.1',
    license: 'MIT',
    notices: ['registry/presets/icons/tabler/LICENSE'],
    group: {},
  },
  hugeicons: {
    package: '@hugeicons/core-free-icons',
    version: '1.2.1',
    license: 'MIT',
    notices: ['registry/presets/icons/hugeicons/LICENSE.md'],
    group: { 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter' },
  },
  phosphor: {
    package: '@phosphor-icons/react',
    version: '2.1.10',
    license: 'MIT',
    notices: ['registry/presets/icons/phosphor/LICENSE'],
    group: { fill: 'currentColor', stroke: 'none', transform: 'scale(0.09375)' },
  },
  remixicon: {
    package: 'remixicon',
    version: '4.7.0',
    license: 'Apache-2.0',
    notices: ['registry/presets/icons/remixicon/License'],
    group: { fill: 'currentColor', stroke: 'none' },
  },
}

type RoleNames = Readonly<Record<PresetIconLibrary, string>>

const names = (lucide: string, tabler: string, hugeicons: string, phosphor: string, remixicon: string): RoleNames => ({
  lucide,
  tabler,
  hugeicons,
  phosphor,
  remixicon,
})

/**
 * Each role's glyph in every library, as upstream's cards name them. A role
 * is one place an icon means the same thing, so two roles may share a Lucide
 * glyph and differ in another library, as upstream's cards do.
 */
export const presetIconRoles = {
  // Canvas 01, the cards of upstream's preview-02 block.
  activity: names('ActivityIcon', 'IconActivity', 'ActivityIcon', 'ActivityIcon', 'RiPulseLine'),
  add: names('PlusIcon', 'IconPlus', 'Add01Icon', 'PlusIcon', 'RiAddLine'),
  'alert-circle': names(
    'AlertCircleIcon',
    'IconAlertCircle',
    'AlertCircleIcon',
    'WarningCircleIcon',
    'RiErrorWarningLine',
  ),
  'arrow-left-right': names(
    'ArrowLeftRightIcon',
    'IconArrowsLeftRight',
    'ArrowDataTransferHorizontalIcon',
    'ArrowsLeftRightIcon',
    'RiArrowLeftRightLine',
  ),
  'arrow-right-item': names(
    'ArrowRightIcon',
    'IconArrowRight',
    'ArrowRight01Icon',
    'ArrowRightIcon',
    'RiArrowRightLine',
  ),
  'audio-lines': names(
    'AudioLinesIcon',
    'IconPlayerRecordFilled',
    'AudioWave01Icon',
    'RecordIcon',
    'RiRecordCircleLine',
  ),
  bank: names('Building2Icon', 'IconBuildingBank', 'BankIcon', 'BankIcon', 'RiBankLine'),
  bell: names('BellIcon', 'IconBell', 'Notification03Icon', 'BellIcon', 'RiBellLine'),
  'book-open': names('BookOpenIcon', 'IconBook', 'BookOpen02Icon', 'BookOpenIcon', 'RiBookOpenLine'),
  calendar: names('CalendarIcon', 'IconCalendar', 'Calendar03Icon', 'CalendarIcon', 'RiCalendarLine'),
  camera: names('CameraIcon', 'IconCamera', 'Camera01Icon', 'CameraIcon', 'RiCameraLine'),
  car: names('CarIcon', 'IconCar', 'Car01Icon', 'CarIcon', 'RiCarLine'),
  'circle-help': names('CircleHelpIcon', 'IconHelp', 'HelpCircleIcon', 'QuestionIcon', 'RiQuestionLine'),
  'circle-plus': names('CirclePlusIcon', 'IconCirclePlus', 'PlusSignCircleIcon', 'PlusCircleIcon', 'RiAddCircleLine'),
  cloud: names('CloudIcon', 'IconCloud', 'CloudUploadIcon', 'CloudIcon', 'RiCloudLine'),
  coffee: names('CoffeeIcon', 'IconCoffee', 'CoffeeIcon', 'CoffeeIcon', 'RiCupLine'),
  'credit-card': names('CreditCardIcon', 'IconCreditCard', 'CreditCardIcon', 'CreditCardIcon', 'RiBankCardLine'),
  'file-bar-chart': names(
    'FileBarChartIcon',
    'IconReportAnalytics',
    'ChartBarLineIcon',
    'ChartBarIcon',
    'RiBarChartLine',
  ),
  'file-text': names('FileTextIcon', 'IconFileText', 'File02Icon', 'FileTextIcon', 'RiFileTextLine'),
  gauge: names('GaugeIcon', 'IconGauge', 'Settings01Icon', 'GaugeIcon', 'RiDashboardLine'),
  globe: names('GlobeIcon', 'IconWorld', 'Globe02Icon', 'GlobeIcon', 'RiGlobalLine'),
  image: names('ImageIcon', 'IconPhoto', 'Image01Icon', 'ImageIcon', 'RiImageLine'),
  'layout-dashboard': names(
    'LayoutDashboardIcon',
    'IconLayoutDashboard',
    'DashboardSquare01Icon',
    'SquaresFourIcon',
    'RiDashboardLine',
  ),
  lock: names('LockIcon', 'IconLock', 'SquareLock02Icon', 'LockKeyIcon', 'RiLockLine'),
  'lock-keyhole': names('LockKeyholeIcon', 'IconLock', 'SquareLock02Icon', 'LockKeyIcon', 'RiLockLine'),
  'message-square': names('MessageSquareIcon', 'IconMessage', 'Message01Icon', 'ChatIcon', 'RiChat1Line'),
  'more-vertical': names(
    'MoreHorizontalIcon',
    'IconDotsVertical',
    'MoreVerticalCircle01Icon',
    'DotsThreeIcon',
    'RiMore2Line',
  ),
  paintbrush: names('PaintbrushIcon', 'IconPalette', 'PaintBoardIcon', 'PaletteIcon', 'RiPaletteLine'),
  'pie-chart': names('PieChartIcon', 'IconChartPie', 'PieChartIcon', 'ChartPieIcon', 'RiPieChartLine'),
  refresh: names('RefreshCwIcon', 'IconRefresh', 'RepeatIcon', 'ArrowsClockwiseIcon', 'RiRefreshLine'),
  repeat: names('RepeatIcon', 'IconRepeat', 'RepeatIcon', 'RepeatIcon', 'RiRepeatLine'),
  shield: names('ShieldIcon', 'IconShield', 'ShieldIcon', 'ShieldIcon', 'RiShieldLine'),
  'shopping-cart': names(
    'ShoppingCartIcon',
    'IconShoppingCart',
    'ShoppingCart01Icon',
    'ShoppingCartIcon',
    'RiShoppingCartLine',
  ),
  sun: names('SunIcon', 'IconSun', 'Sun03Icon', 'SunIcon', 'RiSunLine'),
  target: names('TargetIcon', 'IconTarget', 'Target02Icon', 'TargetIcon', 'RiFocus3Line'),
  thermometer: names(
    'ThermometerIcon',
    'IconThermometer',
    'ThermometerWarmIcon',
    'ThermometerIcon',
    'RiThermometerLine',
  ),
  timer: names('TimerIcon', 'IconClock', 'Clock03Icon', 'TimerIcon', 'RiTimerLine'),
  'trending-up': names('TrendingUpIcon', 'IconTrendingUp', 'AnalyticsUpIcon', 'TrendUpIcon', 'RiLineChartLine'),
  tv: names('TvIcon', 'IconDeviceTv', 'Tv01Icon', 'TelevisionIcon', 'RiTvLine'),
  user: names('UserIcon', 'IconUser', 'UserIcon', 'UserIcon', 'RiUserLine'),
  volume: names('Volume2Icon', 'IconVolume', 'VolumeHighIcon', 'SpeakerHighIcon', 'RiVolumeUpLine'),
  wallet: names('WalletIcon', 'IconWallet', 'Wallet01Icon', 'WalletIcon', 'RiWalletLine'),
  x: names('XIcon', 'IconX', 'Cancel01Icon', 'XIcon', 'RiCloseLine'),
  // Canvas 02, the cards of upstream's preview block (#265).
  'check-circle': names(
    'CheckCircle2Icon',
    'IconCircleCheckFilled',
    'CheckmarkCircle02Icon',
    'CheckCircleIcon',
    'RiCheckboxCircleLine',
  ),
  'chevron-up': names('ChevronUpIcon', 'IconChevronUp', 'ArrowUp01Icon', 'CaretUpIcon', 'RiArrowUpSLine'),
  container: names('ContainerIcon', 'IconBox', 'CubeIcon', 'CubeIcon', 'RiBox1Line'),
  download: names('DownloadIcon', 'IconDownload', 'DownloadIcon', 'DownloadIcon', 'RiDownloadLine'),
  info: names('InfoIcon', 'IconInfoCircle', 'AlertCircleIcon', 'InfoIcon', 'RiInformationLine'),
  monitor: names('MonitorIcon', 'IconDeviceDesktop', 'ComputerIcon', 'MonitorIcon', 'RiComputerLine'),
  'more-horizontal-outline': names(
    'MoreHorizontalIcon',
    'IconDots',
    'MoreHorizontalCircle01Icon',
    'DotsThreeOutlineIcon',
    'RiMoreLine',
  ),
  server: names('ServerIcon', 'IconServer', 'ServerStackIcon', 'HardDrivesIcon', 'RiHardDriveLine'),
  'share-out': names('ShareIcon', 'IconShare2', 'Share03Icon', 'ShareIcon', 'RiShareLine'),
  terminal: names('TerminalIcon', 'IconTerminal', 'ComputerTerminal01Icon', 'TerminalIcon', 'RiTerminalBoxLine'),
  'upload-cloud': names(
    'UploadCloudIcon',
    'IconCloudUpload',
    'CloudUploadIcon',
    'CloudArrowUpIcon',
    'RiUploadCloudLine',
  ),
  zap: names('ZapIcon', 'IconBolt', 'ZapIcon', 'LightningIcon', 'RiFlashlightLine'),
  // The Icon Preview Grid of upstream's preview block, which Canvas 02 shows, in its order. Payments in
  // Canvas 01 shares its menu and chevron icons, and Canvas 02 its copy, plus and search icons.
  copy: names('CopyIcon', 'IconCopy', 'Copy01Icon', 'CopyIcon', 'RiFileCopyLine'),
  'circle-alert': names(
    'CircleAlertIcon',
    'IconExclamationCircle',
    'AlertCircleIcon',
    'WarningCircleIcon',
    'RiErrorWarningLine',
  ),
  trash: names('TrashIcon', 'IconTrash', 'Delete02Icon', 'TrashIcon', 'RiDeleteBinLine'),
  share: names('ShareIcon', 'IconShare', 'Share03Icon', 'ShareIcon', 'RiShareLine'),
  'shopping-bag': names('ShoppingBagIcon', 'IconShoppingBag', 'ShoppingBag01Icon', 'BagIcon', 'RiShoppingBagLine'),
  'more-horizontal': names(
    'MoreHorizontalIcon',
    'IconDots',
    'MoreHorizontalCircle01Icon',
    'DotsThreeIcon',
    'RiMoreLine',
  ),
  loader: names('Loader2Icon', 'IconLoader', 'Loading03Icon', 'SpinnerIcon', 'RiLoaderLine'),
  plus: names('PlusIcon', 'IconPlus', 'PlusSignIcon', 'PlusIcon', 'RiAddLine'),
  minus: names('MinusIcon', 'IconMinus', 'MinusSignIcon', 'MinusIcon', 'RiSubtractLine'),
  'arrow-left': names('ArrowLeftIcon', 'IconArrowLeft', 'ArrowLeft02Icon', 'ArrowLeftIcon', 'RiArrowLeftLine'),
  'arrow-right': names('ArrowRightIcon', 'IconArrowRight', 'ArrowRight02Icon', 'ArrowRightIcon', 'RiArrowRightLine'),
  check: names('CheckIcon', 'IconCheck', 'Tick02Icon', 'CheckIcon', 'RiCheckLine'),
  'chevron-down': names('ChevronDownIcon', 'IconChevronDown', 'ArrowDown01Icon', 'CaretDownIcon', 'RiArrowDownSLine'),
  'chevron-right': names(
    'ChevronRightIcon',
    'IconChevronRight',
    'ArrowRight01Icon',
    'CaretRightIcon',
    'RiArrowRightSLine',
  ),
  search: names('SearchIcon', 'IconSearch', 'Search01Icon', 'MagnifyingGlassIcon', 'RiSearchLine'),
  settings: names('SettingsIcon', 'IconSettings', 'Settings01Icon', 'GearIcon', 'RiSettingsLine'),
  // RemixCN's components: the icons of registry/lib/icons.tsx that no canvas draws, as upstream's base
  // components and their examples name them (#266).
  'chevron-left': names('ChevronLeftIcon', 'IconChevronLeft', 'ArrowLeft01Icon', 'CaretLeftIcon', 'RiArrowLeftSLine'),
  'arrow-down': names('ArrowDownIcon', 'IconArrowDown', 'ArrowDown02Icon', 'ArrowDownIcon', 'RiArrowDownLine'),
  'circle-check': names(
    'CircleCheckIcon',
    'IconCircleCheck',
    'CheckmarkCircle02Icon',
    'CheckCircleIcon',
    'RiCheckboxCircleLine',
  ),
  'info-circle': names('InfoIcon', 'IconInfoCircle', 'InformationCircleIcon', 'InfoIcon', 'RiInformationLine'),
  'triangle-alert': names('TriangleAlertIcon', 'IconAlertTriangle', 'Alert02Icon', 'WarningIcon', 'RiErrorWarningLine'),
  'octagon-x': names(
    'OctagonXIcon',
    'IconAlertOctagon',
    'MultiplicationSignCircleIcon',
    'XCircleIcon',
    'RiCloseCircleLine',
  ),
  clock: names('ClockIcon', 'IconClock', 'Clock01Icon', 'ClockIcon', 'RiTimeLine'),
} as const satisfies Record<string, RoleNames>

export type PresetIconRole = keyof typeof presetIconRoles

export const presetIconRoleNames = Object.keys(presetIconRoles) as PresetIconRole[]

/** The roles of the Icon Preview Grid, in its order. */
export const presetIconGridRoles: readonly PresetIconRole[] = [
  'copy',
  'circle-alert',
  'trash',
  'share',
  'shopping-bag',
  'more-horizontal',
  'loader',
  'plus',
  'minus',
  'arrow-left',
  'arrow-right',
  'check',
  'chevron-down',
  'chevron-right',
  'search',
  'settings',
]

/**
 * The role each icon of registry/lib/icons.tsx draws, so a preset's icon
 * library can supply RemixCN's components with the same exports (C-3684).
 */
export const presetComponentIcons = {
  CheckIcon: 'check',
  ChevronDownIcon: 'chevron-down',
  ChevronLeftIcon: 'chevron-left',
  ChevronRightIcon: 'chevron-right',
  XIcon: 'x',
  MinusIcon: 'minus',
  CircleAlertIcon: 'circle-alert',
  CopyIcon: 'copy',
  EllipsisIcon: 'more-horizontal',
  ArrowDownIcon: 'arrow-down',
  SearchIcon: 'search',
  CircleCheckIcon: 'circle-check',
  InfoIcon: 'info-circle',
  TriangleAlertIcon: 'triangle-alert',
  OctagonXIcon: 'octagon-x',
  LoaderIcon: 'loader',
  CalendarIcon: 'calendar',
  ClockIcon: 'clock',
} as const satisfies Record<string, PresetIconRole>

/** What draws a role in a library: the glyph's name, the library's wrapping attributes and the glyph's elements. */
export interface PresetIconDrawing {
  library: PresetIconLibrary
  glyph: string
  group: Readonly<Record<string, string>>
  nodes: readonly PresetIconNode[]
}

/** The drawing a role gets in a library, for RemixCN's Icon to render inside a group of the library's attributes. */
export function presetIconDrawing(role: PresetIconRole, library: PresetIconLibrary): PresetIconDrawing {
  let glyph = presetIconRoles[role][library]
  let glyphs: Readonly<Record<string, readonly PresetIconNode[]>> = presetIconGlyphs[library]
  let nodes = Object.hasOwn(glyphs, glyph) ? glyphs[glyph] : undefined
  if (!nodes) throw new Error(`${library} has no drawing named ${glyph} for the ${role} icon.`)
  return { library, glyph, group: presetIconLibraries[library].group, nodes }
}
