/**
 * Why a measured row of #1518 still reads another value than shadcn's, by the
 * rows it covers. Each is equal to the eye, larger to press, or a value the
 * two pages can't share.
 */
export const kept: { ids: string[]; reason: string }[] = [
  {
    ids: ['docs-pages-818ed', 'docs-pages-0521f'],
    reason: 'shadcn pads and spaces a box inside its header, RemixCN the header itself, by the same 24px and 8px.',
  },
  {
    ids: ['docs-pages-f2b22', 'docs-pages-18d17', 'docs-pages-cfd19'],
    reason: 'The button holds one icon in a fixed square, so its padding and gap change nothing on screen.',
  },
  {
    ids: ['docs-pages-0ab6f', 'docs-pages-b35a8', 'docs-pages-2c8fe'],
    reason:
      "RemixCN draws the Neutral theme's own foreground, rgb(10, 10, 10). shadcn's site sets pure black over it (decision 8).",
  },
  {
    ids: ['docs-pages-12665'],
    reason:
      "The button is shadcn's 256 by 32px with its 12px start. Its end keeps 6px, since it shows the shortcut's keys there, which shadcn's button doesn't have.",
  },
  {
    ids: ['docs-pages-47af5', 'docs-pages-62903', 'docs-pages-955a0'],
    reason: "RemixCN's control takes a press on a slightly larger area than shadcn's.",
  },
  {
    ids: [
      'docs-pages-cb867',
      'docs-pages-e387f',
      'docs-pages-c5b98',
      'docs-pages-edf25',
      'docs-pages-b0464',
      'docs-pages-fb512',
      'docs-pages-191e2',
    ],
    reason:
      "The row compares shadcn's link of the section in view with RemixCN's link at rest. In the same state both are 500 in the foreground color in view, and 400 and muted at rest, which darkens under the pointer.",
  },
  {
    ids: ['docs-pages-dfb89', 'docs-pages-28a3a'],
    reason: 'The browser rounds the same line height to another ten-thousandth of a pixel.',
  },
  {
    ids: ['docs-pages-0d266'],
    reason: "The tabs keep shadcn's 24px between them. The 0px is between rows, which large text on a phone may need.",
  },
  {
    ids: ['docs-pages-8fa38'],
    reason: "The row is shadcn's 30px high with its 8px at each side. Its text is centered in that height either way.",
  },
  {
    ids: ['docs-pages-8d426', 'docs-pages-1b1f8'],
    reason:
      "shadcn leaves 44px at the dialog's end for a bar it places there. RemixCN's bar takes its own room, so both dialogs are 512 by 408px with the same parts in the same places.",
  },
  {
    ids: ['docs-pages-3b7c5', 'docs-pages-cb46f', 'docs-pages-b5d5c', 'docs-pages-8cd44'],
    reason:
      "The row reads the dialog's first text, on shadcn's page a group's heading. RemixCN draws its headings the same, 12px over 16px and muted, but its dialog's first text is a result.",
  },
  {
    ids: ['docs-pages-9ed50', 'docs-pages-a86fe'],
    reason:
      "The field's box is shadcn's 36px with its 8px corners. The row reads the input inside RemixCN's 1px border, which has none of its own.",
  },
  {
    ids: ['docs-pages-4c0d5'],
    reason: 'Both end at the same fill and rgb(250, 250, 250) text. RemixCN starts from it, so only the fill changes.',
  },
  {
    ids: ['docs-pages-dd0f5', 'docs-pages-da149', 'docs-pages-2753f'],
    reason:
      "The menu fills the window below the header, and shadcn pads and spaces a box inside it. RemixCN's menu does it itself, by the same 24px and 48px between groups.",
  },
]
