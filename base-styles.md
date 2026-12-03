# Base styles on both sites

Run: 2026-12-03T16:52:26.130Z to 2026-12-03T16:55:16.089Z, chromium 156.0.8078.4. shadcn: https://ui.shadcn.com/ (Base UI pages, Nova, Neutral). RemixCN: the submitted commit's Pages build at http://localhost:4541/. Desktop 1280×800 and mobile 390×844, light and dark, reduced motion. Each cell reads shadcn → RemixCN, or one value when both match. Fonts name the first family; colors are sRGB.

## carousel

| Example | Element | Property | desktop, light | desktop, dark | mobile, light | mobile, dark |
| --- | --- | --- | --- | --- | --- | --- |
| demo (lead) | slide number | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| demo (lead) | slide number | fontSize | 36px | 36px | 36px | 36px |
| demo (lead) | slide number | lineHeight | 40px | 40px | 40px | 40px |
| demo (lead) | slide number | fontWeight | 600 | 600 | 600 | 600 |
| demo (lead) | slide number | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |
| demo (lead) | card | radius | 14px → **10px** | 14px → **10px** | 14px → **10px** | 14px → **10px** |
| demo (lead) | card | padding | 16px 0px → **24px 0px** | 16px 0px → **24px 0px** | 16px 0px → **24px 0px** | 16px 0px → **24px 0px** |
| demo (lead) | card | gap | 16px → **24px** | 16px → **24px** | 16px → **24px** | 16px → **24px** |
| demo (lead) | card | background | rgb(255 255 255) | rgb(23 23 23) | rgb(255 255 255) | rgb(23 23 23) |
| demo (lead) | card | border | none → **1px solid rgb(10 10 10 / 0.10)** | none → **1px solid rgb(245 245 245 / 0.10)** | none → **1px solid rgb(10 10 10 / 0.10)** | none → **1px solid rgb(245 245 245 / 0.10)** |
| demo (lead) | card | shadow | oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** | oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** | oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** | oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** |
| demo (lead) | card content | padding | 24px | 24px | 24px | 24px |
| size | card content | padding | 24px | 24px | 24px | 24px |
| size | slide number | fontSize | 30px | 30px | 30px | 30px |
| size | slide number | lineHeight | 36px | 36px | 36px | 36px |
| size | slide number | fontWeight | 600 | 600 | 600 | 600 |
| spacing | card content | padding | 24px | 24px | 24px | 24px |
| spacing | slide number | fontSize | 24px | 24px | 24px | 24px |
| spacing | slide number | lineHeight | 32px | 32px | 32px | 32px |
| spacing | slide number | fontWeight | 600 | 600 | 600 | 600 |
| demo (lead) | Previous button | size | 28×28px → **32×32px** | 28×28px → **32×32px** | 28×28px → **32×32px** | 28×28px → **32×32px** |
| demo (lead) | Previous button | radius | 3.35544e+07px → **9999px** | 3.35544e+07px → **9999px** | 3.35544e+07px → **9999px** | 3.35544e+07px → **9999px** |
| demo (lead) | Previous button | background | rgb(255 255 255) | rgb(255 255 255 / 0.04) → **rgb(116 116 116 / 0.30)** | rgb(255 255 255) | rgb(255 255 255 / 0.04) → **rgb(116 116 116 / 0.30)** |
| demo (lead) | Previous button | border | 1px solid rgb(229 229 229) | 1px solid rgb(255 255 255 / 0.15) → **1px solid rgb(115 115 115)** | 1px solid rgb(229 229 229) | 1px solid rgb(255 255 255 / 0.15) → **1px solid rgb(115 115 115)** |
| demo (lead) | Previous button | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |
| demo (lead) | Previous button | shadow | none → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** | none → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** | none → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** | none → **rgba(0, 0, 0, 0.05) 0px 1px 2px 0px** |

## resizable

| Example | Element | Property | desktop, light | desktop, dark | mobile, light | mobile, dark |
| --- | --- | --- | --- | --- | --- | --- |
| demo (lead) | panel label | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| demo (lead) | panel label | fontSize | 15px → **16px** | 15px → **16px** | 18.9px → **16px** | 18.9px → **16px** |
| demo (lead) | panel label | lineHeight | 26.25px → **24px** | 26.25px → **24px** | 33.075px → **24px** | 33.075px → **24px** |
| demo (lead) | panel label | fontWeight | 600 | 600 | 600 | 600 |
| demo (lead) | panel label | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |
| demo (lead) | panel group | radius | 10px → **6px** | 10px → **6px** | 10px → **6px** | 10px → **6px** |
| demo (lead) | panel group | border | 1px solid rgb(229 229 229) | 1px solid rgb(245 255 255 / 0.10) | 1px solid rgb(229 229 229) | 1px solid rgb(245 255 255 / 0.10) |
| demo (lead) | panel group | background | transparent | transparent | transparent | transparent |
| demo (lead) | handle | size | 1×238px → **1×200px** | 1×238px → **1×200px** | 1×238px → **1×200px** | 1×238px → **1×200px** |
| demo (lead) | handle | background | rgb(229 229 229) → **transparent** | rgb(245 255 255 / 0.10) → **transparent** | rgb(229 229 229) → **transparent** | rgb(245 255 255 / 0.10) → **transparent** |
| demo (lead) | handle | border | none → **left 1px solid rgb(134 134 134)** | none → **left 1px solid rgb(115 115 115)** | none → **left 1px solid rgb(134 134 134)** | none → **left 1px solid rgb(115 115 115)** |
| vertical | panel label | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| vertical | panel label | fontSize | 15px → **16px** | 15px → **16px** | 18.9px → **16px** | 18.9px → **16px** |
| vertical | panel label | lineHeight | 26.25px → **24px** | 26.25px → **24px** | 33.075px → **24px** | 33.075px → **24px** |
| vertical | panel label | fontWeight | 600 | 600 | 600 | 600 |
| vertical | panel label | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |
| handle | panel label | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| handle | panel label | fontSize | 15px → **16px** | 15px → **16px** | 18.9px → **16px** | 18.9px → **16px** |
| handle | panel label | lineHeight | 26.25px → **24px** | 26.25px → **24px** | 33.075px → **24px** | 33.075px → **24px** |
| handle | panel label | fontWeight | 600 | 600 | 600 | 600 |
| handle | panel label | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |

## scroll-area

| Example | Element | Property | desktop, light | desktop, dark | mobile, light | mobile, dark |
| --- | --- | --- | --- | --- | --- | --- |
| demo (lead) | heading | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| demo (lead) | heading | fontSize | 14px | 14px | 14px | 14px |
| demo (lead) | heading | lineHeight | 14px | 14px | 14px | 14px |
| demo (lead) | heading | fontWeight | 500 | 500 | 500 | 500 |
| demo (lead) | heading | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |
| demo (lead) | tag | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| demo (lead) | tag | fontSize | 14px | 14px | 14px | 14px |
| demo (lead) | tag | lineHeight | 20px | 20px | 20px | 20px |
| demo (lead) | tag | fontWeight | 400 | 400 | 400 | 400 |
| demo (lead) | tag | color | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) | rgb(0 0 0) → **rgb(10 10 10)** | rgb(250 250 250) |
| demo (lead) | area | radius | 8px → **4px** | 8px → **4px** | 8px → **4px** | 8px → **4px** |
| demo (lead) | area | border | 1px solid rgb(229 229 229) | 1px solid rgb(245 255 255 / 0.10) | 1px solid rgb(229 229 229) | 1px solid rgb(245 255 255 / 0.10) |
| demo (lead) | area | background | transparent | transparent | transparent | transparent |
| demo (lead) | separator | size | 158×1px | 158×1px | 158×1px | 158×1px |
| demo (lead) | separator | background | rgb(229 229 229) → **transparent** | rgb(245 255 255 / 0.10) → **transparent** | rgb(229 229 229) → **transparent** | rgb(245 255 255 / 0.10) → **transparent** |
| demo (lead) | separator | border | none → **1px solid rgb(229 229 229)** | none → **1px solid rgb(245 255 255 / 0.10)** | none → **1px solid rgb(229 229 229)** | none → **1px solid rgb(245 255 255 / 0.10)** |
| demo (lead) | thumb | radius | 3.35544e+07px → **9999px** | 3.35544e+07px → **9999px** | 3.35544e+07px → **9999px** | 3.35544e+07px → **9999px** |
| demo (lead) | thumb | background | rgb(229 229 229) → **rgb(134 134 134)** | rgb(245 255 255 / 0.10) → **rgb(115 115 115)** | rgb(229 229 229) → **rgb(134 134 134)** | rgb(245 255 255 / 0.10) → **rgb(115 115 115)** |
| horizontal-demo | caption | fontFamily | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** | Geist → **ui-sans-serif** |
| horizontal-demo | caption | fontSize | 12px | 12px | 12px | 12px |
| horizontal-demo | caption | lineHeight | 16px | 16px | 16px | 16px |
| horizontal-demo | caption | fontWeight | 400 | 400 | 400 | 400 |
| horizontal-demo | caption | color | rgb(115 115 115) → **rgb(110 111 111)** | rgb(161 161 161) | rgb(115 115 115) → **rgb(110 111 111)** | rgb(161 161 161) |
| horizontal-demo | picture frame | radius | 8px → **4px** | 8px → **4px** | 8px → **4px** | 8px → **4px** |

140 cells match and 144 differ.
