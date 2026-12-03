// RemixCN Typography: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

// Styles for long-form text, as mixins for native elements. Nothing here
// styles an element you don't give a style to, so copying this file never
// restyles the rest of your app: <h2 mix={typography.h2}>Payment terms</h2>.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: string) => ({ fontSize: `var(--text-${size})`, lineHeight: `var(--text-${size}--line-height)` })
// Headings keep clear of a sticky header when a link scrolls to them.
const heading = { margin: 0, scrollMarginBlockStart: space(20), letterSpacing: '-0.025em', textWrap: 'balance' }
const cell = {
  paddingInline: space(4),
  paddingBlock: space(2),
  border: '1px solid var(--border)',
  textAlign: 'start',
  '&[data-align="center"]': { textAlign: 'center' },
  '&[data-align="end"]': { textAlign: 'end' },
}
const lead = { margin: 0, ...text('xl'), color: 'var(--muted-foreground)' }

export const typography = {
  h1: css({ ...heading, ...text('4xl'), fontWeight: 800 }),
  h2: css({
    ...heading,
    ...text('3xl'),
    fontWeight: 600,
    marginBlockStart: space(10),
    paddingBlockEnd: space(2),
    borderBlockEnd: '1px solid var(--border)',
    '&:first-child': { marginBlockStart: 0 },
  }),
  h3: css({ ...heading, ...text('2xl'), fontWeight: 600, marginBlockStart: space(8) }),
  h4: css({ ...heading, ...text('xl'), fontWeight: 600 }),
  p: css({ margin: 0, lineHeight: space(7), '&:not(:first-child)': { marginBlockStart: space(6) } }),
  lead: css(lead),
  large: css({ ...text('lg'), fontWeight: 600 }),
  small: css({ fontSize: 'var(--text-sm)', lineHeight: 1, fontWeight: 500 }),
  muted: css({ margin: 0, ...text('sm'), color: 'var(--muted-foreground)' }),
  link: css({ color: 'var(--primary)', fontWeight: 500, textDecoration: 'underline', textUnderlineOffset: '4px' }),
  blockquote: css({
    marginBlock: `${space(6)} 0`,
    marginInline: 0,
    paddingInlineStart: space(6),
    borderInlineStart: '2px solid var(--border)',
    fontStyle: 'italic',
  }),
  list: css({
    marginBlock: space(6),
    marginInline: `${space(6)} 0`,
    padding: 0,
    listStyleType: 'disc',
    '& > li': { marginBlockStart: space(2) },
  }),
  inlineCode: css({
    position: 'relative',
    paddingInline: '0.3rem',
    paddingBlock: '0.2rem',
    borderRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
    ...text('sm'),
    fontWeight: 600,
    // A long name, such as a package path, breaks at 320px with text at 200% rather than widen the page.
    overflowWrap: 'anywhere',
  }),
  // A wide table scrolls sideways inside this region instead of the page.
  // Give it tabindex="0", role="region" and a name, so a keyboard can scroll it.
  tableRegion: css({ marginBlock: space(6), width: '100%', overflowX: 'auto' }),
  table: css({
    width: '100%',
    borderCollapse: 'collapse',
    '& > caption': { ...text('sm'), paddingBlockEnd: space(2), color: 'var(--muted-foreground)', textAlign: 'start' },
  }),
  tr: css({
    margin: 0,
    padding: 0,
    borderBlockStart: '1px solid var(--border)',
    '&:nth-child(even)': { backgroundColor: 'var(--muted)' },
  }),
  th: css({ ...cell, fontWeight: 700 }),
  td: css(cell),
}

// One rule for the article's lead, so its spacing doesn't depend on which of
// typography.lead and typography.p first renders on the page.
const articleLead = css({ ...lead, '&:not(:first-child)': { marginBlockStart: space(6) } })

const centered = css({ textAlign: 'center' })

export function TypographyH1() {
  return () => <h1 mix={[typography.h1, centered]}>Taxing Laughter: The Joke Tax Chronicles</h1>
}

export function TypographyH2() {
  return () => <h2 mix={typography.h2}>The People of the Kingdom</h2>
}

export function TypographyH3() {
  return () => <h3 mix={typography.h3}>The Joke Tax</h3>
}

export function TypographyH4() {
  return () => <h4 mix={typography.h4}>People stopped telling jokes</h4>
}

export function TypographyP() {
  return () => (
    <p mix={typography.p}>
      The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax.
    </p>
  )
}

export function TypographyBlockquote() {
  return () => (
    <blockquote mix={typography.blockquote}>
      "After all," he said, "everyone enjoys a good joke, so it's only fair that they should pay for the privilege."
    </blockquote>
  )
}

export function TypographyList() {
  return () => (
    <ul mix={typography.list}>
      <li>1st level of puns: 5 gold coins</li>
      <li>2nd level of jokes: 10 gold coins</li>
      <li>3rd level of one-liners : 20 gold coins</li>
    </ul>
  )
}

export function TypographyInlineCode() {
  return () => <code mix={typography.inlineCode}>remix/component</code>
}

export function TypographyLead() {
  return () => (
    <p mix={typography.lead}>A modal dialog that interrupts the user with important content and expects a response.</p>
  )
}

export function TypographyLarge() {
  return () => <div mix={typography.large}>Are you absolutely sure?</div>
}

export function TypographySmall() {
  return () => <small mix={typography.small}>Email address</small>
}

export function TypographyMuted() {
  return () => <p mix={typography.muted}>Enter your email address.</p>
}

interface TreasuryText {
  name: string
  treasury: string
  happiness: string
  rows: Array<[string, string]>
}

const treasury: TreasuryText = {
  name: "The king's treasury and his people's happiness",
  treasury: "King's Treasury",
  happiness: "People's happiness",
  rows: [
    ['Empty', 'Overflowing'],
    ['Modest', 'Satisfied'],
    ['Full', 'Ecstatic'],
  ],
}

// A wide table scrolls in its own region, named for screen readers, which the keyboard can reach.
function TreasuryTable(handle: Handle<{ text: TreasuryText }>) {
  return () => {
    let { text } = handle.props
    return (
      <div role="region" aria-label={text.name} tabIndex={0} mix={typography.tableRegion}>
        {/* shadcn's table has no caption, so the table carries the name too, for readers who move by table. */}
        <table aria-label={text.name} mix={typography.table}>
          <thead>
            <tr mix={typography.tr}>
              <th scope="col" mix={typography.th}>
                {text.treasury}
              </th>
              <th scope="col" mix={typography.th}>
                {text.happiness}
              </th>
            </tr>
          </thead>
          <tbody>
            {text.rows.map(([king, people]) => (
              <tr key={king} mix={typography.tr}>
                <td mix={typography.td}>{king}</td>
                <td mix={typography.td}>{people}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
}

/** A table with column headers, in a region that scrolls on a narrow screen. */
export function TypographyTable() {
  return () => <TreasuryTable text={treasury} />
}

interface ArticleText {
  title: string
  lead: string
  plan: string
  thought: string
  link: string
  taxJokes: string
  quote: string
  jokeTax: string
  notAmused: string
  levels: [string, string, string]
  stopped: string
  revolt: string
  sneaking: string
  discovered: string
  rebellion: string
  uplifted: string
  treasury: TreasuryText
  realized: string
  moral: string
}

const english: ArticleText = {
  title: 'Taxing Laughter: The Joke Tax Chronicles',
  lead: 'Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne. One day, his advisors came to him with a problem: the kingdom was running out of money.',
  plan: "The King's Plan",
  thought: 'The king thought long and hard, and finally came up with',
  link: 'a brilliant plan',
  taxJokes: ': he would tax the jokes in the kingdom.',
  quote:
    '"After all," he said, "everyone enjoys a good joke, so it\'s only fair that they should pay for the privilege."',
  jokeTax: 'The Joke Tax',
  notAmused: "The king's subjects were not amused. They grumbled and complained, but the king was firm:",
  levels: [
    '1st level of puns: 5 gold coins',
    '2nd level of jokes: 10 gold coins',
    '3rd level of one-liners : 20 gold coins',
  ],
  stopped:
    "As a result, people stopped telling jokes, and the kingdom fell into a gloom. But there was one person who refused to let the king's foolishness get him down: a court jester named Jokester.",
  revolt: "Jokester's Revolt",
  sneaking:
    "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop Jokester.",
  discovered:
    "And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started laughing, they couldn't stop.",
  rebellion: "The People's Rebellion",
  uplifted:
    'The people of the kingdom, feeling uplifted by the laughter, started to tell jokes and puns again, and soon the entire kingdom was in on the joke.',
  treasury,
  realized:
    'The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax. Jokester was declared a hero, and the kingdom lived happily ever after.',
  moral: 'The moral of the story is: never underestimate the power of a good laugh and always be careful of bad ideas.',
}

const arabic: ArticleText = {
  title: 'فرض الضرائب على الضحك: سجلات ضريبة النكتة',
  lead: 'في قديم الزمان، في أرض بعيدة، كان هناك ملك كسول جداً يقضي يومه كله مستلقياً على عرشه. في أحد الأيام، جاءه مستشاروه بمشكلة: المملكة كانت تنفد من المال.',
  plan: 'خطة الملك',
  thought: 'فكر الملك طويلاً وبجد، وأخيراً توصل إلى',
  link: 'خطة عبقرية',
  taxJokes: ': سيفرض ضريبة على النكات في المملكة.',
  quote: '"في النهاية،" قال، "الجميع يستمتع بنكتة جيدة، لذا من العدل أن يدفعوا مقابل هذا الامتياز."',
  jokeTax: 'ضريبة النكتة',
  notAmused: 'لم يكن رعايا الملك سعداء. تذمروا واشتكوا، لكن الملك كان حازماً:',
  levels: [
    'المستوى الأول من التورية: 5 قطع ذهبية',
    'المستوى الثاني من النكات: 10 قطع ذهبية',
    'المستوى الثالث من النكات القصيرة: 20 قطعة ذهبية',
  ],
  stopped:
    'نتيجة لذلك، توقف الناس عن رواية النكات، وغرقت المملكة في الكآبة. لكن كان هناك شخص واحد رفض أن تحبطه حماقة الملك: مهرج البلاط المسمى المازح.',
  revolt: 'ثورة المازح',
  sneaking:
    'بدأ المازح يتسلل إلى القلعة في منتصف الليل ويترك النكات في كل مكان: تحت وسادة الملك، في حسائه، حتى في المرحاض الملكي. كان الملك غاضباً، لكنه لم يستطع إيقاف المازح.',
  discovered:
    'وبعد ذلك، في يوم من الأيام، اكتشف سكان المملكة أن النكات التي تركها المازح كانت مضحكة جداً لدرجة أنهم لم يستطيعوا منع أنفسهم من الضحك. وبمجرد أن بدأوا بالضحك، لم يستطيعوا التوقف.',
  rebellion: 'ثورة الشعب',
  uplifted:
    'شعر سكان المملكة بالبهجة من الضحك، وبدأوا في رواية النكات والتورية مرة أخرى، وسرعان ما أصبحت المملكة بأكملها جزءاً من النكتة.',
  treasury: {
    name: 'خزينة الملك وسعادة شعبه',
    treasury: 'خزينة الملك',
    happiness: 'سعادة الشعب',
    rows: [
      ['فارغة', 'فائضة'],
      ['متواضعة', 'راضٍ'],
      ['ممتلئة', 'منتشٍ'],
    ],
  },
  realized:
    'الملك، عندما رأى مدى سعادة رعاياه، أدرك خطأ طرقه وألغى ضريبة النكتة. أُعلن المازح بطلاً، وعاشت المملكة في سعادة دائمة.',
  moral: 'مغزى القصة هو: لا تستهن أبداً بقوة الضحك الجيد وكن دائماً حذراً من الأفكار السيئة.',
}

function Article(handle: Handle<{ text: ArticleText; dir?: 'rtl'; lang?: string }>) {
  return () => {
    let { text: t, dir, lang } = handle.props
    return (
      <article dir={dir} lang={lang}>
        <h1 mix={typography.h1}>{t.title}</h1>
        <p mix={articleLead}>{t.lead}</p>
        <h2 mix={typography.h2}>{t.plan}</h2>
        <p mix={typography.p}>
          {t.thought}{' '}
          <a href="#" mix={typography.link}>
            {t.link}
          </a>
          {t.taxJokes}
        </p>
        <blockquote mix={typography.blockquote}>{t.quote}</blockquote>
        <h3 mix={typography.h3}>{t.jokeTax}</h3>
        <p mix={typography.p}>{t.notAmused}</p>
        <ul mix={typography.list}>
          {t.levels.map((level) => (
            <li key={level}>{level}</li>
          ))}
        </ul>
        <p mix={typography.p}>{t.stopped}</p>
        <h3 mix={typography.h3}>{t.revolt}</h3>
        <p mix={typography.p}>{t.sneaking}</p>
        <p mix={typography.p}>{t.discovered}</p>
        <h3 mix={typography.h3}>{t.rebellion}</h3>
        <p mix={typography.p}>{t.uplifted}</p>
        <TreasuryTable text={t.treasury} />
        <p mix={typography.p}>{t.realized}</p>
        <p mix={typography.p}>{t.moral}</p>
      </article>
    )
  }
}

/** A page of long-form text that uses the heading, paragraph, link, quote, list and table styles. */
export function TypographyDemo() {
  return () => <Article text={english} />
}

/** The same page in Arabic, right to left: the quote's border and the list's indent move to the right. */
export function TypographyRtl() {
  return () => <Article text={arabic} dir="rtl" lang="ar" />
}
