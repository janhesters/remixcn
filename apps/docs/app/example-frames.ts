// The sizes of the examples' frames on the component pages, as shadcn's
// Base UI docs set them for the example each one matches (#1482). A frame is
// 18rem tall with 2.5rem around its example unless its page or its example
// says otherwise here. Every height is the least a frame takes: a longer
// example, larger text or a panel that opens makes it grow, never cut off.

/** A value, or one from each window width up: `xs` is 30rem, `sm` 40rem, `md` 48rem and `lg` 64rem. */
export type Stepped = string | { base: string; xs?: string; sm?: string; md?: string; lg?: string }

export interface FrameSize {
  /** The least height of the preview, with its padding. '0' fits it to the example. */
  height?: Stepped
  padding?: Stepped
  /** Gives the example the frame's whole height, so a list keeps its size while a search shortens it. */
  stretch?: true
  /** Fills the preview with the code box's light surface, as shadcn's conversation pages do. */
  surface?: true
}

interface PageFrames {
  /** Every example of the page that isn't named. */
  page?: FrameSize
  examples?: Record<string, FrameSize>
}

const fitted: FrameSize = { height: '0' }
const tall: FrameSize = { height: '24rem' }
const unpadded: FrameSize = { height: '24rem', padding: '0' }
const questions = (height: string): FrameSize => ({ height, padding: { base: '1rem', sm: '2rem' } })
const slides: FrameSize = { height: { base: '20rem', sm: '32rem' } }

const frames: Record<string, PageFrames> = {
  accordion: {
    page: { height: '18.75rem' },
    examples: {
      AccordionMultiple: { height: '28.125rem' },
      AccordionCard: { height: '27.1875rem' },
      AccordionRtl: { height: '18rem' },
    },
  },
  alert: { page: { height: { base: '0', sm: '18rem' }, padding: '1.5rem' } },
  'alert-dialog': { page: { height: '14rem' } },
  'aspect-ratio': { examples: { AspectRatioPortrait: tall, AspectRatioRtl: tall } },
  attachment: { page: { ...fitted, surface: true } },
  breadcrumb: {
    examples: {
      BreadcrumbDemo: { padding: '0.5rem' },
      BreadcrumbCollapsed: { padding: '0.5rem' },
      BreadcrumbRtl: { padding: '0.5rem' },
    },
  },
  bubble: { page: fitted },
  calendar: {
    page: tall,
    examples: {
      CalendarRange: { height: { base: '36rem', md: '24rem' } },
      CalendarWithPresets: { height: '40.625rem' },
      CalendarWithTime: { height: '37.5rem' },
      CalendarCustomDays: { height: '35rem' },
      CalendarPersian: { height: '25rem' },
    },
  },
  card: {
    page: tall,
    examples: {
      CardDemo: { height: '30rem' },
      CardSpacing: { height: '34rem' },
      CardImage: { height: '32rem' },
      CardRtl: { height: '30rem' },
    },
  },
  carousel: {
    examples: {
      CarouselBasic: slides,
      CarouselVertical: { height: '32rem' },
      CarouselWithApi: { height: { base: '18rem', sm: '32rem' } },
      CarouselAutoplay: { height: { base: '18rem', sm: '32rem' } },
      CarouselRightToLeft: slides,
    },
  },
  chart: {
    examples: {
      // The card is the frame: its own edges and the page's are one.
      ChartBarInteractiveExample: { height: { base: '0', lg: '25.25rem' }, padding: '0' },
      ChartStepBars: { height: '20rem' },
      ChartStepGrid: { height: '20rem' },
      ChartStepAxis: { height: '20rem' },
      ChartStepTooltip: { height: '20rem' },
      ChartStepLegend: { height: '20rem' },
      ChartRtlExample: { height: '23rem' },
    },
  },
  checkbox: {
    examples: {
      CheckboxDemo: { height: '20rem' },
      CheckboxSelectAll: { padding: { base: '1rem', md: '2rem' } },
      CheckboxRtl: { height: '20rem' },
    },
  },
  'code-block': { page: fitted },
  collapsible: { examples: { CollapsibleFileTree: { height: '36rem' } } },
  command: {
    examples: {
      CommandInline: { height: '24.5rem', stretch: true },
      CommandRtl: { height: '24.5rem', stretch: true },
    },
  },
  'data-table': { page: { height: '0', padding: { base: '2.5rem 1rem', md: '2.5rem 2rem' } } },
  direction: { page: fitted },
  empty: {
    page: unpadded,
    examples: {
      EmptyOutline: { height: '24rem', padding: { base: '1.5rem', md: '2.5rem' } },
      EmptyBackground: { ...unpadded, stretch: true },
      EmptyRtl: {},
    },
  },
  field: {
    examples: {
      FieldDemo: { height: { base: '50rem', md: '53.125rem' }, padding: '1.5rem' },
      FieldCheckboxes: { height: '32rem' },
      FieldGroupExample: tall,
      FieldRtl: { height: '0', padding: '1.5rem' },
      FieldResponsive: {
        height: { base: '40.625rem', md: '31.25rem' },
        padding: { base: '1.5rem', md: '2.5rem' },
      },
    },
  },
  'hover-card': { page: { height: '20rem' }, examples: { HoverCardSides: { height: '22rem' } } },
  input: { examples: { InputGrid: { padding: '1.5rem' }, InputForm: { height: '32rem' } } },
  'input-group': {
    examples: {
      InputGroupDemo: { height: '26rem' },
      InputGroupInlineStart: { height: '12rem' },
      InputGroupInlineEnd: { height: '12rem' },
      InputGroupBlockStart: tall,
      InputGroupBlockEnd: { height: '26rem' },
      InputGroupIcon: { height: '20rem' },
      InputGroupTextAddons: { height: '20rem' },
      InputGroupKbd: { height: '10rem' },
      InputGroupDropdown: { height: '14rem' },
      InputGroupSpinner: { height: '20rem' },
      InputGroupCodeEditor: tall,
      InputGroupCustom: { height: '14rem' },
      InputGroupRtl: { height: '30rem' },
    },
  },
  'input-otp': { examples: { InputOTPForm: { height: '30rem' } } },
  item: {
    examples: {
      ItemVariantExample: tall,
      ItemSizeExample: tall,
      ItemGroupWithActions: tall,
      ItemHeaderExample: tall,
    },
  },
  label: { examples: { LabelInField: { height: '44rem' } } },
  marker: { page: fitted },
  message: { page: fitted },
  'message-scroller': {
    page: { height: '0', padding: { base: '1rem', xs: '2rem', sm: '4rem 2.5rem' }, surface: true },
  },
  // On a phone shadcn's list spills over its frame's padding. Ours wraps, so it takes that room as its own (#1505).
  'navigation-menu': { page: { height: '24rem', padding: { base: '1rem', sm: '2.5rem' } } },
  questionnaire: {
    page: questions('32.5rem'),
    examples: {
      QuestionnaireDemo: questions('35rem'),
      QuestionnaireMultiple: questions('26.25rem'),
      QuestionnaireFreeform: questions('26.25rem'),
      QuestionnaireShortcuts: { ...questions('30rem'), stretch: true },
      QuestionnaireControlled: { ...questions('32.5rem'), stretch: true },
      QuestionnaireNavigationState: questions('30rem'),
      QuestionnaireCard: questions('35rem'),
      QuestionnaireDialog: questions('20rem'),
    },
  },
  resizable: { examples: { ResizableNested: { height: '20rem' } } },
  'scroll-area': {
    examples: { ScrollAreaVertical: tall, ScrollAreaHorizontal: fitted, ScrollAreaRightToLeft: fitted },
  },
  skeleton: { examples: { SkeletonCard: { height: '20rem' } } },
  table: { examples: { TableDemo: { height: '30rem' }, TableRtl: fitted } },
  tabs: { examples: { TabsDemo: tall } },
  trace: { page: fitted },
}

/** The frame size of a component's example. It throws for a name in the table that the page doesn't show. */
export function frameSizes(component: string, shown: string[]): (example: string) => FrameSize {
  let { page = {}, examples = {} } = frames[component] ?? {}
  for (let name of Object.keys(examples)) {
    if (!shown.includes(name)) throw new Error(`example-frames.ts: ${component} shows no example ${name}`)
  }
  return (example) => examples[example] ?? page
}
