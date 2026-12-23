// RemixCN Typography: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { Handle, MixInput } from 'remix/component'
import { typographyMixin } from '#remixcn/lib/typography-mixin.ts'

/**
 * Styles the long-form text inside the element you render, such as
 * `<article mix={typography()}><h1>Invoices</h1><p>…</p></article>`: its
 * headings, paragraphs, links, quotes, lists, inline code, small text and
 * tables, as shadcn's Typography styles them. You write native elements, so
 * they keep their roles. A paragraph takes `data-variant="lead"`, `"large"` or
 * `"muted"` for those styles. Nothing outside the element changes, and no
 * component inside it does either: an element with data-slot, as every
 * RemixCN part has, and everything in it keep their own styles.
 *
 * Remix orders each `css()` rule by where the page first renders it. A rule
 * made for one element of the text, mixed in on that element, first renders
 * after the scope's, so it wins, but a rule that another element rendered
 * first loses. To change the text for sure, use the style attribute, a rule
 * in `@layer app`, or a token such as `--text-3xl` on the element.
 */
export function typography(): MixInput<HTMLElement> {
  return typographyMixin()
}

/** The four heading levels in order, each with the size, weight and space above it that the scope gives it. */
export function TypographyHeadings() {
  return () => (
    <div mix={typography()}>
      <h1>Taxing Laughter: The Joke Tax Chronicles</h1>
      <h2>The People of the Kingdom</h2>
      <h3>The Joke Tax</h3>
      <h4>People stopped telling jokes</h4>
    </div>
  )
}

/** A lead, large text, small text, muted text and inline code: `data-variant` picks the styles no element has. */
export function TypographyText() {
  return () => (
    <div mix={typography()}>
      <p data-variant="lead">A modal dialog that interrupts the user with important content and expects a response.</p>
      <p data-variant="large">Are you absolutely sure?</p>
      <p>
        <small>Email address</small>
      </p>
      <p data-variant="muted">Enter your email address.</p>
      <p>
        Import the mixins from <code>remix/component</code>.
      </p>
    </div>
  )
}

/**
 * A table with column headers, in a region that scrolls on a narrow screen.
 * The region is named for screen readers and the keyboard can reach it.
 * shadcn's table has no caption, so the table carries the name too, for
 * readers who move by table.
 */
export function TypographyTable() {
  return () => (
    <div mix={typography()}>
      <div role="region" aria-label="The king's treasury and his people's happiness" tabIndex={0}>
        <table aria-label="The king's treasury and his people's happiness">
          <thead>
            <tr>
              <th scope="col">King's Treasury</th>
              <th scope="col">People's happiness</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empty</td>
              <td>Overflowing</td>
            </tr>
            <tr>
              <td>Modest</td>
              <td>Satisfied</td>
            </tr>
            <tr>
              <td>Full</td>
              <td>Ecstatic</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** A page of long-form text that uses the heading, paragraph, link, quote, list and table styles. */
export function TypographyDemo() {
  return () => (
    <article mix={typography()}>
      <h1>Taxing Laughter: The Joke Tax Chronicles</h1>
      <p data-variant="lead">
        Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne. One
        day, his advisors came to him with a problem: the kingdom was running out of money.
      </p>
      <h2>The King's Plan</h2>
      <p>
        The king thought long and hard, and finally came up with <a href="#">a brilliant plan</a>: he would tax the
        jokes in the kingdom.
      </p>
      <blockquote>
        "After all," he said, "everyone enjoys a good joke, so it's only fair that they should pay for the privilege."
      </blockquote>
      <h3>The Joke Tax</h3>
      <p>The king's subjects were not amused. They grumbled and complained, but the king was firm:</p>
      <ul>
        <li>1st level of puns: 5 gold coins</li>
        <li>2nd level of jokes: 10 gold coins</li>
        <li>3rd level of one-liners : 20 gold coins</li>
      </ul>
      <p>
        As a result, people stopped telling jokes, and the kingdom fell into a gloom. But there was one person who
        refused to let the king's foolishness get him down: a court jester named Jokester.
      </p>
      <h3>Jokester's Revolt</h3>
      <p>
        Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under
        the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop
        Jokester.
      </p>
      <p>
        And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they
        couldn't help but laugh. And once they started laughing, they couldn't stop.
      </p>
      <h3>The People's Rebellion</h3>
      <p>
        The people of the kingdom, feeling uplifted by the laughter, started to tell jokes and puns again, and soon the
        entire kingdom was in on the joke.
      </p>
      <div role="region" aria-label="The king's treasury and his people's happiness" tabIndex={0}>
        <table aria-label="The king's treasury and his people's happiness">
          <thead>
            <tr>
              <th scope="col">King's Treasury</th>
              <th scope="col">People's happiness</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Empty</td>
              <td>Overflowing</td>
            </tr>
            <tr>
              <td>Modest</td>
              <td>Satisfied</td>
            </tr>
            <tr>
              <td>Full</td>
              <td>Ecstatic</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax.
        Jokester was declared a hero, and the kingdom lived happily ever after.
      </p>
      <p>
        The moral of the story is: never underestimate the power of a good laugh and always be careful of bad ideas.
      </p>
    </article>
  )
}

/** The same page in Arabic, right to left: the quote's border and the list's indent move to the right. */
export function TypographyRtl(handle: Handle<{ language?: 'ar' | 'he' | 'en' }>) {
  let translations = {
    ar: {
      tableLabel: 'خزينة الملك وسعادة شعبه',
      title: 'فرض الضرائب على الضحك: سجلات ضريبة النكتة',
      leadParagraph:
        'في قديم الزمان، في أرض بعيدة، كان هناك ملك كسول جداً يقضي يومه كله مستلقياً على عرشه. في أحد الأيام، جاءه مستشاروه بمشكلة: المملكة كانت تنفد من المال.',
      kingsPlan: 'خطة الملك',
      kingThought: 'فكر الملك طويلاً وبجد، وأخيراً توصل إلى',
      brilliantPlan: 'خطة عبقرية',
      taxJokes: ': سيفرض ضريبة على النكات في المملكة.',
      blockquote: '"في النهاية،" قال، "الجميع يستمتع بنكتة جيدة، لذا من العدل أن يدفعوا مقابل هذا الامتياز."',
      jokeTax: 'ضريبة النكتة',
      subjectsNotAmused: 'لم يكن رعايا الملك سعداء. تذمروا واشتكوا، لكن الملك كان حازماً:',
      level1: 'المستوى الأول من التورية: 5 قطع ذهبية',
      level2: 'المستوى الثاني من النكات: 10 قطع ذهبية',
      level3: 'المستوى الثالث من النكات القصيرة: 20 قطعة ذهبية',
      stoppedTelling:
        'نتيجة لذلك، توقف الناس عن رواية النكات، وغرقت المملكة في الكآبة. لكن كان هناك شخص واحد رفض أن تحبطه حماقة الملك: مهرج البلاط المسمى المازح.',
      jokestersRevolt: 'ثورة المازح',
      sneaking:
        'بدأ المازح يتسلل إلى القلعة في منتصف الليل ويترك النكات في كل مكان: تحت وسادة الملك، في حسائه، حتى في المرحاض الملكي. كان الملك غاضباً، لكنه لم يستطع إيقاف المازح.',
      discovered:
        'وبعد ذلك، في يوم من الأيام، اكتشف سكان المملكة أن النكات التي تركها المازح كانت مضحكة جداً لدرجة أنهم لم يستطيعوا منع أنفسهم من الضحك. وبمجرد أن بدأوا بالضحك، لم يستطيعوا التوقف.',
      peoplesRebellion: 'ثورة الشعب',
      uplifted:
        'شعر سكان المملكة بالبهجة من الضحك، وبدأوا في رواية النكات والتورية مرة أخرى، وسرعان ما أصبحت المملكة بأكملها جزءاً من النكتة.',
      kingsTreasury: 'خزينة الملك',
      peoplesHappiness: 'سعادة الشعب',
      empty: 'فارغة',
      overflowing: 'فائضة',
      modest: 'متواضعة',
      satisfied: 'راضٍ',
      full: 'ممتلئة',
      ecstatic: 'منتشٍ',
      realized:
        'الملك، عندما رأى مدى سعادة رعاياه، أدرك خطأ طرقه وألغى ضريبة النكتة. أُعلن المازح بطلاً، وعاشت المملكة في سعادة دائمة.',
      moral: 'مغزى القصة هو: لا تستهن أبداً بقوة الضحك الجيد وكن دائماً حذراً من الأفكار السيئة.',
    },
    he: {
      tableLabel: 'אוצר המלך ואושר עמו',
      title: 'מיסוי הצחוק: כרוניקות מס הבדיחה',
      leadParagraph:
        'היה היה פעם, בארץ רחוקה, מלך עצלן מאוד שבילה את כל היום בהתרווחות על כס מלכותו. יום אחד, יועציו באו אליו עם בעיה: הממלכה נגמר לה הכסף.',
      kingsPlan: 'התוכנית של המלך',
      kingThought: 'המלך חשב ארוכות וקשות, ולבסוף העלה',
      brilliantPlan: 'תוכנית גאונית',
      taxJokes: ': הוא ימסה את הבדיחות בממלכה.',
      blockquote: '"אחרי הכל," אמר, "כולם נהנים מבדיחה טובה, אז זה רק הוגן שישלמו על הזכות הזו."',
      jokeTax: 'מס הבדיחה',
      subjectsNotAmused: 'נתיני המלך לא היו מרוצים. הם התלוננו והתרעמו, אבל המלך היה נחוש:',
      level1: 'רמה ראשונה של משחקי מילים: 5 מטבעות זהב',
      level2: 'רמה שנייה של בדיחות: 10 מטבעות זהב',
      level3: 'רמה שלישית של חידודים: 20 מטבעות זהב',
      stoppedTelling:
        'כתוצאה מכך, אנשים הפסיקו לספר בדיחות, והממלכה שקעה בעצב. אבל היה אדם אחד שסירב לתת לטיפשות המלך להפיל אותו: ליצן חצר בשם הבדחן.',
      jokestersRevolt: 'המרד של הבדחן',
      sneaking:
        'הבדחן התחיל להתגנב לטירה באמצע הלילה ולהשאיר בדיחות בכל מקום: מתחת לכרית המלך, במרק שלו, אפילו בשירותים המלכותיים. המלך היה זועם, אבל הוא לא הצליח לעצור את הבדחן.',
      discovered:
        'ואז, יום אחד, תושבי הממלכה גילו שהבדיחות שהבדחן השאיר היו כל כך מצחיקות שהם לא יכלו להתאפק מלצחוק. וברגע שהתחילו לצחוק, הם לא יכלו להפסיק.',
      peoplesRebellion: 'המרד של העם',
      uplifted:
        'תושבי הממלכה, שהרגישו מרוממים מהצחוק, התחילו לספר בדיחות ומשחקי מילים שוב, ובקרוב כל הממלכה הייתה חלק מהבדיחה.',
      kingsTreasury: 'אוצר המלך',
      peoplesHappiness: 'אושר העם',
      empty: 'ריק',
      overflowing: 'גדוש',
      modest: 'צנוע',
      satisfied: 'מרוצה',
      full: 'מלא',
      ecstatic: 'אקסטטי',
      realized:
        'המלך, כשראה כמה מאושרים נתיניו, הבין את טעותו וביטל את מס הבדיחה. הבדחן הוכרז כגיבור, והממלכה חיה באושר לנצח.',
      moral: 'המוסר של הסיפור הוא: לעולם אל תזלזל בכוח של צחוק טוב ותמיד היזהר מרעיונות רעים.',
    },
    en: {
      tableLabel: "The king's treasury and his people's happiness",
      title: 'Taxing Laughter: The Joke Tax Chronicles',
      leadParagraph:
        'Once upon a time, in a far-off land, there was a very lazy king who spent all day lounging on his throne. One day, his advisors came to him with a problem: the kingdom was running out of money.',
      kingsPlan: "The King's Plan",
      kingThought: 'The king thought long and hard, and finally came up with',
      brilliantPlan: 'a brilliant plan',
      taxJokes: ': he would tax the jokes in the kingdom.',
      blockquote:
        '"After all," he said, "everyone enjoys a good joke, so it\'s only fair that they should pay for the privilege."',
      jokeTax: 'The Joke Tax',
      subjectsNotAmused: "The king's subjects were not amused. They grumbled and complained, but the king was firm:",
      level1: '1st level of puns: 5 gold coins',
      level2: '2nd level of jokes: 10 gold coins',
      level3: '3rd level of one-liners: 20 gold coins',
      stoppedTelling:
        "As a result, people stopped telling jokes, and the kingdom fell into a gloom. But there was one person who refused to let the king's foolishness get him down: a court jester named Jokester.",
      jokestersRevolt: "Jokester's Revolt",
      sneaking:
        "Jokester began sneaking into the castle in the middle of the night and leaving jokes all over the place: under the king's pillow, in his soup, even in the royal toilet. The king was furious, but he couldn't seem to stop Jokester.",
      discovered:
        "And then, one day, the people of the kingdom discovered that the jokes left by Jokester were so funny that they couldn't help but laugh. And once they started laughing, they couldn't stop.",
      peoplesRebellion: "The People's Rebellion",
      uplifted:
        'The people of the kingdom, feeling uplifted by the laughter, started to tell jokes and puns again, and soon the entire kingdom was in on the joke.',
      kingsTreasury: "King's Treasury",
      peoplesHappiness: "People's happiness",
      empty: 'Empty',
      overflowing: 'Overflowing',
      modest: 'Modest',
      satisfied: 'Satisfied',
      full: 'Full',
      ecstatic: 'Ecstatic',
      realized:
        'The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax. Jokester was declared a hero, and the kingdom lived happily ever after.',
      moral:
        'The moral of the story is: never underestimate the power of a good laugh and always be careful of bad ideas.',
    },
  }

  return () => {
    let { language = 'ar' } = handle.props
    let text = translations[language]

    return (
      <article dir={language === 'en' ? 'ltr' : 'rtl'} lang={language} mix={typography()}>
        <h1>{text.title}</h1>
        <p data-variant="lead">{text.leadParagraph}</p>
        <h2>{text.kingsPlan}</h2>
        <p>
          {text.kingThought} <a href="#">{text.brilliantPlan}</a>
          {text.taxJokes}
        </p>
        <blockquote>{text.blockquote}</blockquote>
        <h3>{text.jokeTax}</h3>
        <p>{text.subjectsNotAmused}</p>
        <ul>
          <li>{text.level1}</li>
          <li>{text.level2}</li>
          <li>{text.level3}</li>
        </ul>
        <p>{text.stoppedTelling}</p>
        <h3>{text.jokestersRevolt}</h3>
        <p>{text.sneaking}</p>
        <p>{text.discovered}</p>
        <h3>{text.peoplesRebellion}</h3>
        <p>{text.uplifted}</p>
        <div role="region" aria-label={text.tableLabel} tabIndex={0}>
          <table aria-label={text.tableLabel}>
            <thead>
              <tr>
                <th scope="col">{text.kingsTreasury}</th>
                <th scope="col">{text.peoplesHappiness}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{text.empty}</td>
                <td>{text.overflowing}</td>
              </tr>
              <tr>
                <td>{text.modest}</td>
                <td>{text.satisfied}</td>
              </tr>
              <tr>
                <td>{text.full}</td>
                <td>{text.ecstatic}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{text.realized}</p>
        <p>{text.moral}</p>
      </article>
    )
  }
}
