// RemixCN Typography: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import type { MixInput } from 'remix/component'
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
export function TypographyRtl() {
  return () => (
    <article dir="rtl" lang="ar" mix={typography()}>
      <h1>فرض الضرائب على الضحك: سجلات ضريبة النكتة</h1>
      <p data-variant="lead">
        في قديم الزمان، في أرض بعيدة، كان هناك ملك كسول جداً يقضي يومه كله مستلقياً على عرشه. في أحد الأيام، جاءه
        مستشاروه بمشكلة: المملكة كانت تنفد من المال.
      </p>
      <h2>خطة الملك</h2>
      <p>
        فكر الملك طويلاً وبجد، وأخيراً توصل إلى <a href="#">خطة عبقرية</a>: سيفرض ضريبة على النكات في المملكة.
      </p>
      <blockquote>"في النهاية،" قال، "الجميع يستمتع بنكتة جيدة، لذا من العدل أن يدفعوا مقابل هذا الامتياز."</blockquote>
      <h3>ضريبة النكتة</h3>
      <p>لم يكن رعايا الملك سعداء. تذمروا واشتكوا، لكن الملك كان حازماً:</p>
      <ul>
        <li>المستوى الأول من التورية: 5 قطع ذهبية</li>
        <li>المستوى الثاني من النكات: 10 قطع ذهبية</li>
        <li>المستوى الثالث من النكات القصيرة: 20 قطعة ذهبية</li>
      </ul>
      <p>
        نتيجة لذلك، توقف الناس عن رواية النكات، وغرقت المملكة في الكآبة. لكن كان هناك شخص واحد رفض أن تحبطه حماقة الملك:
        مهرج البلاط المسمى المازح.
      </p>
      <h3>ثورة المازح</h3>
      <p>
        بدأ المازح يتسلل إلى القلعة في منتصف الليل ويترك النكات في كل مكان: تحت وسادة الملك، في حسائه، حتى في المرحاض
        الملكي. كان الملك غاضباً، لكنه لم يستطع إيقاف المازح.
      </p>
      <p>
        وبعد ذلك، في يوم من الأيام، اكتشف سكان المملكة أن النكات التي تركها المازح كانت مضحكة جداً لدرجة أنهم لم
        يستطيعوا منع أنفسهم من الضحك. وبمجرد أن بدأوا بالضحك، لم يستطيعوا التوقف.
      </p>
      <h3>ثورة الشعب</h3>
      <p>
        شعر سكان المملكة بالبهجة من الضحك، وبدأوا في رواية النكات والتورية مرة أخرى، وسرعان ما أصبحت المملكة بأكملها
        جزءاً من النكتة.
      </p>
      <div role="region" aria-label="خزينة الملك وسعادة شعبه" tabIndex={0}>
        <table aria-label="خزينة الملك وسعادة شعبه">
          <thead>
            <tr>
              <th scope="col">خزينة الملك</th>
              <th scope="col">سعادة الشعب</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>فارغة</td>
              <td>فائضة</td>
            </tr>
            <tr>
              <td>متواضعة</td>
              <td>راضٍ</td>
            </tr>
            <tr>
              <td>ممتلئة</td>
              <td>منتشٍ</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        الملك، عندما رأى مدى سعادة رعاياه، أدرك خطأ طرقه وألغى ضريبة النكتة. أُعلن المازح بطلاً، وعاشت المملكة في سعادة
        دائمة.
      </p>
      <p>مغزى القصة هو: لا تستهن أبداً بقوة الضحك الجيد وكن دائماً حذراً من الأفكار السيئة.</p>
    </article>
  )
}
