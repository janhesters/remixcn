# Measured differences

Run: 2026-12-03T16:52:26.130Z to 2026-12-03T16:55:16.089Z, chromium 156.0.8078.4, RemixCN at http://localhost:4541/. Desktop 1280×800 and mobile 390×844, light and dark. Each row compares the first element of its kind (data-slot, else tag) on both sites; colors in sRGB.

## carousel: demo (lead) (desktop, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 135px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `path` | 2 | 2 |
| `svg` | 2 | 2 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Next slide`. RemixCN: `div 12345` → `button Previous slide` → `button Next slide`.

## carousel: demo (lead) (desktop, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 135px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: demo (lead) (mobile, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 98px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 98px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: demo (lead) (mobile, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 98px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 98px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: size (desktop, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 103px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 60.6562px 0px 60.6719px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 60.6562px 0px 60.6719px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `path` | 2 | 2 |
| `svg` | 2 | 2 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Next slide`. RemixCN: `div 12345` → `button Previous slide` → `button Next slide`.

## carousel: size (desktop, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 103px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 60.6562px 0px 60.6719px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 60.6562px 0px 60.6719px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: size (mobile, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 48px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 48px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: size (mobile, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 48px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 48px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: spacing (desktop, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 103px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 4px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 64.6562px 0px 64.6719px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 64.6562px 0px 64.6719px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `path` | 2 | 2 |
| `svg` | 2 | 2 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Next slide`. RemixCN: `div 12345` → `button Previous slide` → `button Next slide`.

## carousel: spacing (desktop, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 103px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 0px 0px 0px 4px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 64.6562px 0px 64.6719px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 64.6562px 0px 64.6719px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: spacing (mobile, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 4px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 49px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 49px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: spacing (mobile, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 0px 0px 0px 4px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 49px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 49px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: orientation (desktop, light)

84 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 119px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 4px 0px 0px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content padding | 24px | 0px 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `path` | 2 | 2 |
| `svg` | 2 | 2 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Next slide`. RemixCN: `div 12345` → `button Previous slide` → `button Next slide`.

## carousel: orientation (desktop, dark)

88 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 119px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 4px 0px 0px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content padding | 24px | 0px 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: orientation (mobile, light)

85 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 4px 0px 0px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content padding | 24px | 0px 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: orientation (mobile, dark)

89 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 4px 0px 0px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content padding | 24px | 0px 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: api (desktop, light)

84 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |
| p | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `p` | 0 | 1 |
| `path` | 2 | 2 |
| `svg` | 2 | 2 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Next slide`. RemixCN: `div 12345` → `button Previous slide` → `button Next slide`.

## carousel: api (desktop, dark)

88 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |
| p | absent | present |

## carousel: api (mobile, light)

84 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 82px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 82px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |
| p | absent | present |

## carousel: api (mobile, dark)

88 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 82px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 82px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |
| p | absent | present |

## carousel: plugin (desktop, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 135px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-autoplay-toggle | absent | present |
| carousel-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-autoplay-toggle]` | 0 | 1 |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `path` | 2 | 3 |
| `svg` | 2 | 3 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `button data-state=playing`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Previous slide` → `button Next slide`. RemixCN: `div 12345` → `button Previous slide` → `button Next slide` → `button Stop slide rotation`.

## carousel: plugin (desktop, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 135px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-autoplay-toggle | absent | present |
| carousel-status | absent | present |

## carousel: plugin (mobile, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 74px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 82px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 82px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-autoplay-toggle | absent | present |
| carousel-status | absent | present |

## carousel: plugin (mobile, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 74px |
| carousel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 0px 0px 0px 16px | 0px |
| carousel-item fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 82px 0px | 0px |
| carousel-previous fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 82px 0px | 0px |
| carousel-next fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-autoplay-toggle | absent | present |
| carousel-status | absent | present |

## carousel: rtl (desktop, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 135px |
| carousel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 16px 0px 0px | 0px |
| carousel-item fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `button[data-slot=carousel-next]` | 1 | 1 |
| `button[data-slot=carousel-previous]` | 1 | 1 |
| `div[data-slot=card-content]` | 5 | 5 |
| `div[data-slot=card]` | 5 | 5 |
| `div[data-slot=carousel-content]` | 1 | 1 |
| `div[data-slot=carousel-gap]` | 0 | 1 |
| `div[data-slot=carousel-status]` | 0 | 1 |
| `div[data-slot=carousel-track]` | 0 | 1 |
| `div[role=group][data-slot=carousel-item]` | 5 | 5 |
| `div[role=region][data-slot=carousel]` | 1 | 1 |
| `path` | 2 | 2 |
| `svg` | 2 | 2 |

ARIA, roles and state only on shadcn: none. Only on RemixCN: `button aria-disabled=true`, `div aria-atomic=true`, `div aria-hidden=true`, `div aria-label=…`, `div aria-live=polite`, `svg aria-hidden=true`.

Tab order. shadcn: `button Next slide`. RemixCN: `div ١٢٣٤٥` → `button الشريحة السابقة` → `button الشريحة التالية`.

## carousel: rtl (desktop, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 135px |
| carousel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 15px | 16px |
| carousel lineHeight | 26.25px | 24px |
| carousel-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 15px | 16px |
| carousel-content lineHeight | 26.25px | 24px |
| carousel-item padding | 0px 16px 0px 0px | 0px |
| carousel-item fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 15px | 16px |
| carousel-item lineHeight | 26.25px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 162px 0px | 0px |
| carousel-previous fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 162px 0px | 0px |
| carousel-next fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: rtl (mobile, light)

83 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-item padding | 0px 16px 0px 0px | 0px |
| carousel-item fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| carousel-item color | rgb(0 0 0) | rgb(10 10 10) |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card color | rgb(0 0 0) | rgb(10 10 10) |
| card border | none | top 1px solid rgb(10 10 10 / 0.10), right 1px solid rgb(10 10 10 / 0.10), bottom 1px solid rgb(10 10 10 / 0.10), left 1px solid rgb(10 10 10 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card-content color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 98px 0px | 0px |
| carousel-previous fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| svg color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 98px 0px | 0px |
| carousel-next fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next color | rgb(0 0 0) | rgb(10 10 10) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: rtl (mobile, dark)

87 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| carousel margin | 0px | 0px 58px |
| carousel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel fontSize | 18.9px | 16px |
| carousel lineHeight | 33.075px | 24px |
| carousel-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-content fontSize | 18.9px | 16px |
| carousel-content lineHeight | 33.075px | 24px |
| carousel-item padding | 0px 16px 0px 0px | 0px |
| carousel-item fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-item fontSize | 18.9px | 16px |
| carousel-item lineHeight | 33.075px | 24px |
| card radius | 14px | 10px |
| card padding | 16px 0px | 24px 0px |
| card fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| card border | none | top 1px solid rgb(245 245 245 / 0.10), right 1px solid rgb(245 245 245 / 0.10), bottom 1px solid rgb(245 245 245 / 0.10), left 1px solid rgb(245 245 245 / 0.10) |
| card shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.984998 -0.00000956654 0.0000230074 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| card gap | 16px | 24px |
| card-content fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous radius | 3.35544e+07px | 9999px |
| carousel-previous padding | 0px | 4px 0px |
| carousel-previous margin | 98px 0px | 0px |
| carousel-previous fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-previous background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-previous border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-previous shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| svg fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next radius | 3.35544e+07px | 9999px |
| carousel-next padding | 0px | 4px 0px |
| carousel-next margin | 98px 0px | 0px |
| carousel-next fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| carousel-next background | rgb(255 255 255 / 0.04) | rgb(116 116 116 / 0.30) |
| carousel-next border | top 1px solid rgb(255 255 255 / 0.15), right 1px solid rgb(255 255 255 / 0.15), bottom 1px solid rgb(255 255 255 / 0.15), left 1px solid rgb(255 255 255 / 0.15) | top 1px solid rgb(115 115 115), right 1px solid rgb(115 115 115), bottom 1px solid rgb(115 115 115), left 1px solid rgb(115 115 115) |
| carousel-next shadow | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| carousel-track | absent | present |
| carousel-gap | absent | present |
| carousel-status | absent | present |

## carousel: loop (RemixCN extra) (desktop, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: loop (RemixCN extra) (desktop, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: loop (RemixCN extra) (mobile, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: loop (RemixCN extra) (mobile, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: invoices (RemixCN extra) (desktop, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: invoices (RemixCN extra) (desktop, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: invoices (RemixCN extra) (mobile, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## carousel: invoices (RemixCN extra) (mobile, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: demo (lead) (desktop, light)

29 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | left 1px solid rgb(134 134 134) |
| resizable-handle-icon | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=resizable-handle-icon]` | 0 | 2 |
| `div[data-slot=resizable-panel-group]` | 2 | 2 |
| `div[data-slot=resizable-panel]` | 4 | 4 |
| `div[role=separator][data-slot=resizable-handle]` | 2 | 2 |

ARIA, roles and state only on shadcn: `div aria-controls=_R_1k3aanpfknqbr6lb_`, `div aria-controls=_R_vk3aanpfknqbr6lb_`. Only on RemixCN: `div aria-controls=nested-one`, `div aria-controls=nested-two`, `div aria-hidden=true`, `div aria-label=…`.

Tab order. shadcn: `div[role=separator]` → `div[role=separator]`. RemixCN: `div[role=separator] Resize one` → `div[role=separator] Resize two`.

## resizable: demo (lead) (desktop, dark)

32 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | left 1px solid rgb(115 115 115) |
| resizable-handle-icon | absent | present |

## resizable: demo (lead) (mobile, light)

30 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | left 1px solid rgb(134 134 134) |
| resizable-handle-icon | absent | present |

## resizable: demo (lead) (mobile, dark)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | left 1px solid rgb(115 115 115) |
| resizable-handle-icon | absent | present |

## resizable: vertical (desktop, light)

29 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | top 1px solid rgb(134 134 134) |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=resizable-panel-group]` | 1 | 1 |
| `div[data-slot=resizable-panel]` | 2 | 2 |
| `div[role=separator][data-slot=resizable-handle]` | 1 | 1 |

ARIA, roles and state only on shadcn: `div aria-controls=_R_1lnaanpfknqbr6lb_`. Only on RemixCN: `div aria-controls=vertical-header`, `div aria-label=…`.

Tab order. shadcn: `div[role=separator]`. RemixCN: `div[role=separator] Resize the header`.

## resizable: vertical (desktop, dark)

32 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | top 1px solid rgb(115 115 115) |

## resizable: vertical (mobile, light)

30 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | top 1px solid rgb(134 134 134) |

## resizable: vertical (mobile, dark)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | top 1px solid rgb(115 115 115) |

## resizable: handle (desktop, light)

29 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | left 1px solid rgb(134 134 134) |
| resizable-handle-icon | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=resizable-handle-icon]` | 0 | 1 |
| `div[data-slot=resizable-panel-group]` | 1 | 1 |
| `div[data-slot=resizable-panel]` | 2 | 2 |
| `div[role=separator][data-slot=resizable-handle]` | 1 | 1 |

ARIA, roles and state only on shadcn: `div aria-controls=_R_1m3aanpfknqbr6lb_`. Only on RemixCN: `div aria-controls=handle-sidebar`, `div aria-hidden=true`, `div aria-label=…`.

Tab order. shadcn: `div[role=separator]`. RemixCN: `div[role=separator] Resize the sidebar`.

## resizable: handle (desktop, dark)

32 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | left 1px solid rgb(115 115 115) |
| resizable-handle-icon | absent | present |

## resizable: handle (mobile, light)

30 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | left 1px solid rgb(134 134 134) |
| resizable-handle-icon | absent | present |

## resizable: handle (mobile, dark)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-handle fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | left 1px solid rgb(115 115 115) |
| resizable-handle-icon | absent | present |

## resizable: rtl (desktop, light)

29 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | right 1px solid rgb(134 134 134) |
| resizable-handle-icon | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=resizable-handle-icon]` | 0 | 2 |
| `div[data-slot=resizable-panel-group]` | 2 | 2 |
| `div[data-slot=resizable-panel]` | 4 | 4 |
| `div[role=separator][data-slot=resizable-handle]` | 2 | 2 |

ARIA, roles and state only on shadcn: `div aria-controls=_R_3v6faanpfknqbr6lb_`, `div aria-controls=_R_f6faanpfknqbr6lb_`. Only on RemixCN: `div aria-controls=rtl-one`, `div aria-controls=rtl-two`, `div aria-hidden=true`, `div aria-label=…`.

Tab order. shadcn: `div[role=separator]` → `div[role=separator]`. RemixCN: `div[role=separator] تغيير حجم واحد` → `div[role=separator] تغيير حجم اثنان`.

## resizable: rtl (desktop, dark)

32 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group margin | 0px | 0px 103px |
| resizable-panel-group fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 15px | 16px |
| resizable-panel-group lineHeight | 26.25px | 24px |
| resizable-panel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 15px | 16px |
| resizable-panel lineHeight | 26.25px | 24px |
| resizable-handle fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 15px | 16px |
| resizable-handle lineHeight | 26.25px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | right 1px solid rgb(115 115 115) |
| resizable-handle-icon | absent | present |

## resizable: rtl (mobile, light)

30 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel-group color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-panel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-panel color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle color | rgb(0 0 0) | rgb(10 10 10) |
| resizable-handle background | rgb(229 229 229) | transparent |
| resizable-handle border | none | right 1px solid rgb(134 134 134) |
| resizable-handle-icon | absent | present |

## resizable: rtl (mobile, dark)

33 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| resizable-panel-group radius | 10px | 6px |
| resizable-panel-group fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel-group fontSize | 18.9px | 16px |
| resizable-panel-group lineHeight | 33.075px | 24px |
| resizable-panel fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-panel fontSize | 18.9px | 16px |
| resizable-panel lineHeight | 33.075px | 24px |
| resizable-handle fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| resizable-handle fontSize | 18.9px | 16px |
| resizable-handle lineHeight | 33.075px | 24px |
| resizable-handle background | rgb(245 255 255 / 0.10) | transparent |
| resizable-handle border | none | right 1px solid rgb(115 115 115) |
| resizable-handle-icon | absent | present |

## resizable: ResizableHorizontal (RemixCN extra) (desktop, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableHorizontal (RemixCN extra) (desktop, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableHorizontal (RemixCN extra) (mobile, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableHorizontal (RemixCN extra) (mobile, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableControlled (RemixCN extra) (desktop, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableControlled (RemixCN extra) (desktop, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableControlled (RemixCN extra) (mobile, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableControlled (RemixCN extra) (mobile, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableCollapsible (RemixCN extra) (desktop, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableCollapsible (RemixCN extra) (desktop, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableCollapsible (RemixCN extra) (mobile, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## resizable: ResizableCollapsible (RemixCN extra) (mobile, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## scroll-area: demo (lead) (desktop, light)

53 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 15px | 16px |
| scroll-area lineHeight | 26.25px | 24px |
| scroll-area color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 15px | 16px |
| scroll-area-viewport lineHeight | 26.25px | 24px |
| scroll-area-viewport color | rgb(0 0 0) | rgb(10 10 10) |
| h4 fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| h4 color | rgb(0 0 0) | rgb(10 10 10) |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 15px | 16px |
| scroll-area-scrollbar lineHeight | 26.25px | 24px |
| scroll-area-scrollbar color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 15px | 16px |
| scroll-area-thumb lineHeight | 26.25px | 24px |
| scroll-area-thumb color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb background | rgb(229 229 229) | rgb(134 134 134) |
| scroll-area-content | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=scroll-area-content]` | 0 | 1 |
| `div[data-slot=scroll-area-scrollbar]` | 1 | 1 |
| `div[data-slot=scroll-area-thumb]` | 1 | 1 |
| `div[data-slot=scroll-area]` | 0 | 1 |
| `div[role=presentation][data-slot=scroll-area-viewport]` | 1 | 0 |
| `div[role=presentation][data-slot=scroll-area]` | 1 | 0 |
| `div[role=region][data-slot=scroll-area-viewport]` | 0 | 1 |
| `div[role=separator][data-slot=separator]` | 50 | 0 |
| `h4` | 1 | 1 |
| `hr` | 0 | 50 |

ARIA, roles and state only on shadcn: `div aria-orientation=horizontal`, `div role=presentation`, `div role=separator`. Only on RemixCN: `div aria-hidden=true`, `div aria-label=…`, `div role=region`.

Tab order. shadcn: `div[role=presentation] Tagsv1.2.0-beta.50v1.2.0-beta.49v1.2.0-b`. RemixCN: `div[role=region] Tags`.

## scroll-area: demo (lead) (desktop, dark)

58 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 15px | 16px |
| scroll-area lineHeight | 26.25px | 24px |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 15px | 16px |
| scroll-area-viewport lineHeight | 26.25px | 24px |
| h4 fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 15px | 16px |
| scroll-area-scrollbar lineHeight | 26.25px | 24px |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 15px | 16px |
| scroll-area-thumb lineHeight | 26.25px | 24px |
| scroll-area-thumb background | rgb(245 255 255 / 0.10) | rgb(115 115 115) |
| scroll-area-content | absent | present |

## scroll-area: demo (lead) (mobile, light)

53 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 18.9px | 16px |
| scroll-area lineHeight | 33.075px | 24px |
| scroll-area color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 18.9px | 16px |
| scroll-area-viewport lineHeight | 33.075px | 24px |
| scroll-area-viewport color | rgb(0 0 0) | rgb(10 10 10) |
| h4 fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| h4 color | rgb(0 0 0) | rgb(10 10 10) |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 18.9px | 16px |
| scroll-area-scrollbar lineHeight | 33.075px | 24px |
| scroll-area-scrollbar color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 18.9px | 16px |
| scroll-area-thumb lineHeight | 33.075px | 24px |
| scroll-area-thumb color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb background | rgb(229 229 229) | rgb(134 134 134) |
| scroll-area-content | absent | present |

## scroll-area: demo (lead) (mobile, dark)

58 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 18.9px | 16px |
| scroll-area lineHeight | 33.075px | 24px |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 18.9px | 16px |
| scroll-area-viewport lineHeight | 33.075px | 24px |
| h4 fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 18.9px | 16px |
| scroll-area-scrollbar lineHeight | 33.075px | 24px |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 18.9px | 16px |
| scroll-area-thumb lineHeight | 33.075px | 24px |
| scroll-area-thumb background | rgb(245 255 255 / 0.10) | rgb(115 115 115) |
| scroll-area-content | absent | present |

## scroll-area: horizontal-demo (desktop, light)

40 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 15px | 16px |
| scroll-area lineHeight | 26.25px | 24px |
| scroll-area color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 15px | 16px |
| scroll-area-viewport lineHeight | 26.25px | 24px |
| scroll-area-viewport color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 15px | 16px |
| scroll-area-scrollbar lineHeight | 26.25px | 24px |
| scroll-area-scrollbar color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 15px | 16px |
| scroll-area-thumb lineHeight | 26.25px | 24px |
| scroll-area-thumb color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb background | rgb(229 229 229) | rgb(134 134 134) |
| scroll-area-content | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=scroll-area-content]` | 0 | 1 |
| `div[data-slot=scroll-area-scrollbar]` | 1 | 1 |
| `div[data-slot=scroll-area-thumb]` | 1 | 2 |
| `div[data-slot=scroll-area]` | 0 | 1 |
| `div[role=img]` | 0 | 3 |
| `div[role=presentation][data-slot=scroll-area-viewport]` | 1 | 0 |
| `div[role=presentation][data-slot=scroll-area]` | 1 | 0 |
| `div[role=region][data-slot=scroll-area-viewport]` | 0 | 1 |
| `figure` | 3 | 3 |
| `img` | 3 | 0 |

ARIA, roles and state only on shadcn: `div role=presentation`. Only on RemixCN: `div aria-hidden=true`, `div aria-label=…`, `div role=img`, `div role=region`.

Tab order. shadcn: `div[role=presentation] Photo by Ornella BinniPhoto by Tom Byrom`. RemixCN: `div[role=region] Photos`.

## scroll-area: horizontal-demo (desktop, dark)

44 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 15px | 16px |
| scroll-area lineHeight | 26.25px | 24px |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 15px | 16px |
| scroll-area-viewport lineHeight | 26.25px | 24px |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 15px | 16px |
| scroll-area-scrollbar lineHeight | 26.25px | 24px |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 15px | 16px |
| scroll-area-thumb lineHeight | 26.25px | 24px |
| scroll-area-thumb background | rgb(245 255 255 / 0.10) | rgb(115 115 115) |
| scroll-area-content | absent | present |

## scroll-area: horizontal-demo (mobile, light)

40 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 18.9px | 16px |
| scroll-area lineHeight | 33.075px | 24px |
| scroll-area color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 18.9px | 16px |
| scroll-area-viewport lineHeight | 33.075px | 24px |
| scroll-area-viewport color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 18.9px | 16px |
| scroll-area-scrollbar lineHeight | 33.075px | 24px |
| scroll-area-scrollbar color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 18.9px | 16px |
| scroll-area-thumb lineHeight | 33.075px | 24px |
| scroll-area-thumb color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb background | rgb(229 229 229) | rgb(134 134 134) |
| scroll-area-content | absent | present |

## scroll-area: horizontal-demo (mobile, dark)

44 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 18.9px | 16px |
| scroll-area lineHeight | 33.075px | 24px |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 18.9px | 16px |
| scroll-area-viewport lineHeight | 33.075px | 24px |
| scroll-area-scrollbar fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 18.9px | 16px |
| scroll-area-scrollbar lineHeight | 33.075px | 24px |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | Geist, "Geist Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 18.9px | 16px |
| scroll-area-thumb lineHeight | 33.075px | 24px |
| scroll-area-thumb background | rgb(245 255 255 / 0.10) | rgb(115 115 115) |
| scroll-area-content | absent | present |

## scroll-area: rtl (desktop, light)

53 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 15px | 16px |
| scroll-area lineHeight | 26.25px | 24px |
| scroll-area color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 15px | 16px |
| scroll-area-viewport lineHeight | 26.25px | 24px |
| scroll-area-viewport color | rgb(0 0 0) | rgb(10 10 10) |
| h4 fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| h4 color | rgb(0 0 0) | rgb(10 10 10) |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 15px | 16px |
| scroll-area-scrollbar lineHeight | 26.25px | 24px |
| scroll-area-scrollbar color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 15px | 16px |
| scroll-area-thumb lineHeight | 26.25px | 24px |
| scroll-area-thumb color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb background | rgb(229 229 229) | rgb(134 134 134) |
| scroll-area-content | absent | present |

Structure (count of each tag, role and data-slot):

| Element | shadcn | RemixCN |
| --- | --- | --- |
| `div[data-slot=scroll-area-content]` | 0 | 1 |
| `div[data-slot=scroll-area-scrollbar]` | 1 | 1 |
| `div[data-slot=scroll-area-thumb]` | 1 | 1 |
| `div[data-slot=scroll-area]` | 0 | 1 |
| `div[role=presentation][data-slot=scroll-area-viewport]` | 1 | 0 |
| `div[role=presentation][data-slot=scroll-area]` | 1 | 0 |
| `div[role=region][data-slot=scroll-area-viewport]` | 0 | 1 |
| `div[role=separator][data-slot=separator]` | 50 | 0 |
| `h4` | 1 | 1 |
| `hr` | 0 | 50 |

ARIA, roles and state only on shadcn: `div aria-orientation=horizontal`, `div role=presentation`, `div role=separator`. Only on RemixCN: `div aria-hidden=true`, `div aria-label=…`, `div role=region`.

Tab order. shadcn: `div[role=presentation] العلاماتv1.2.0-beta.50v1.2.0-beta.49v1.2`. RemixCN: `div[role=region] العلامات`.

## scroll-area: rtl (desktop, dark)

58 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 15px | 16px |
| scroll-area lineHeight | 26.25px | 24px |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 15px | 16px |
| scroll-area-viewport lineHeight | 26.25px | 24px |
| h4 fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 15px | 16px |
| scroll-area-scrollbar lineHeight | 26.25px | 24px |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 15px | 16px |
| scroll-area-thumb lineHeight | 26.25px | 24px |
| scroll-area-thumb background | rgb(245 255 255 / 0.10) | rgb(115 115 115) |
| scroll-area-content | absent | present |

## scroll-area: rtl (mobile, light)

53 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 18.9px | 16px |
| scroll-area lineHeight | 33.075px | 24px |
| scroll-area color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 18.9px | 16px |
| scroll-area-viewport lineHeight | 33.075px | 24px |
| scroll-area-viewport color | rgb(0 0 0) | rgb(10 10 10) |
| h4 fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| h4 color | rgb(0 0 0) | rgb(10 10 10) |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 18.9px | 16px |
| scroll-area-scrollbar lineHeight | 33.075px | 24px |
| scroll-area-scrollbar color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 18.9px | 16px |
| scroll-area-thumb lineHeight | 33.075px | 24px |
| scroll-area-thumb color | rgb(0 0 0) | rgb(10 10 10) |
| scroll-area-thumb background | rgb(229 229 229) | rgb(134 134 134) |
| scroll-area-content | absent | present |

## scroll-area: rtl (mobile, dark)

58 properties equal. Differences:

| Element and property | shadcn | RemixCN |
| --- | --- | --- |
| scroll-area radius | 8px | 4px |
| scroll-area fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area fontSize | 18.9px | 16px |
| scroll-area lineHeight | 33.075px | 24px |
| scroll-area-viewport radius | 8px | 4px |
| scroll-area-viewport fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-viewport fontSize | 18.9px | 16px |
| scroll-area-viewport lineHeight | 33.075px | 24px |
| h4 fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| separator | present | absent |
| scroll-area-scrollbar fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-scrollbar fontSize | 18.9px | 16px |
| scroll-area-scrollbar lineHeight | 33.075px | 24px |
| scroll-area-thumb radius | 3.35544e+07px | 9999px |
| scroll-area-thumb fontFamily | "Noto Sans Arabic", "Noto Sans Arabic Fallback" | ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji" |
| scroll-area-thumb fontSize | 18.9px | 16px |
| scroll-area-thumb lineHeight | 33.075px | 24px |
| scroll-area-thumb background | rgb(245 255 255 / 0.10) | rgb(115 115 115) |
| scroll-area-content | absent | present |

## scroll-area: both axes (RemixCN extra) (desktop, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## scroll-area: both axes (RemixCN extra) (desktop, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## scroll-area: both axes (RemixCN extra) (mobile, light)

No pair to measure: shadcn has no counterpart; RemixCN measured.

## scroll-area: both axes (RemixCN extra) (mobile, dark)

No pair to measure: shadcn has no counterpart; RemixCN measured.
