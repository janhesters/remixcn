DB-Eric III: Category page evidence for janhesters/remixcn#238, round 2.

Each `blocks-<category>-<size>-<scheme>.png` shows, left to right: ui.shadcn.com/blocks/<category>, the live remixcn.com/blocks/<category>/ (current main), and this PR's build. All were captured headless in Chromium on 3 Dec 2026.

The measurements and focus order below were read at 1280×800 in light. The proposed column was measured after the round-2 tab-height fix.

## Sidebar

| | shadcn | this PR |
| --- | --- | --- |
| Heading | Building Blocks for the Web, 48px / 600 | Building Blocks for the Web, 48px / 600 |
| Category link | 16px, 28px tall, 16px padding, top 465px | 16px, 28px tall, 16px padding, top 465px |
| View tab | 12px, 24px in a 32px list | 12px, 24px in a 32px list |
| First frame | 1186×930 | 1186×928, 930 tall after the round-2 fix |
| Blocks on the page | 16 | 16 |

Focus order from the top of the page, without the header:

- shadcn: Trace, Code Block and AI Elements [a] → Browse Blocks [a] → View Components [a] → Featured [a] → Sidebar [a] → Login [a] → Signup [a] → Browse all blocks [a] → Preview [tab] → A simple sidebar with navigation grouped [a] → Desktop [radio] → Open in New Tab [a]
- this PR: Skip to content [a] → AI Elements for chat and agents [a] → Browse Blocks [a] → View Components [a] → Featured [a] → Sidebar [a] → Login [a] → Signup [a] → Browse all blocks [a] → Preview [tab] → A simple sidebar with navigation grouped [a] → Desktop [button]

## Login

| | shadcn | this PR |
| --- | --- | --- |
| Heading | Building Blocks for the Web, 48px / 600 | Building Blocks for the Web, 48px / 600 |
| Category link | 16px, 28px tall, 16px padding, top 465px | 16px, 28px tall, 16px padding, top 465px |
| View tab | 12px, 24px in a 32px list | 12px, 24px in a 32px list |
| First frame | 1186×930 | 1186×928, 930 tall after the round-2 fix |
| Blocks on the page | 5 | 5 |

Focus order from the top of the page, without the header:

- shadcn: Trace, Code Block and AI Elements [a] → Browse Blocks [a] → View Components [a] → Featured [a] → Sidebar [a] → Login [a] → Signup [a] → Browse all blocks [a] → Preview [tab] → A simple login form [a] → Desktop [radio] → Open in New Tab [a]
- this PR: Skip to content [a] → AI Elements for chat and agents [a] → Browse Blocks [a] → View Components [a] → Featured [a] → Sidebar [a] → Login [a] → Signup [a] → Browse all blocks [a] → Preview [tab] → A simple login form [a] → Desktop [button]

## Signup

| | shadcn | this PR |
| --- | --- | --- |
| Heading | Building Blocks for the Web, 48px / 600 | Building Blocks for the Web, 48px / 600 |
| Category link | 16px, 28px tall, 16px padding, top 465px | 16px, 28px tall, 16px padding, top 465px |
| View tab | 12px, 24px in a 32px list | 12px, 24px in a 32px list |
| First frame | 1186×930 | 1186×928, 930 tall after the round-2 fix |
| Blocks on the page | 5 | 5 |

Focus order from the top of the page, without the header:

- shadcn: Trace, Code Block and AI Elements [a] → Browse Blocks [a] → View Components [a] → Featured [a] → Sidebar [a] → Login [a] → Signup [a] → Browse all blocks [a] → Preview [tab] → A simple signup form [a] → Desktop [radio] → Open in New Tab [a]
- this PR: Skip to content [a] → AI Elements for chat and agents [a] → Browse Blocks [a] → View Components [a] → Featured [a] → Sidebar [a] → Login [a] → Signup [a] → Browse all blocks [a] → Preview [tab] → A simple signup form [a] → Desktop [button]

Intentional differences:

- This PR has a Skip to content link.
- The width buttons are buttons with `aria-pressed`, where shadcn uses radios.
- The announcement names RemixCN's own feature.
- The live site still shows the old docs page, with its sidebar, breadcrumbs and Copy Page.
