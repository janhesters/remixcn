# dashboard-01: capture summary

Captured 2026-12-04T02:34:50.126Z in Chromium with reduced motion.

## Builds

```json
{
  "shadcn": {
    "standalone": "https://ui.shadcn.com/view/new-york-v4/dashboard-01",
    "gallery": "https://ui.shadcn.com/blocks"
  },
  "before": {
    "standalone": "http://localhost:4462/blocks/view/dashboard-01/",
    "gallery": "http://localhost:4462/blocks/",
    "build": "6e2e23f"
  },
  "after": {
    "standalone": "http://localhost:4461/blocks/view/dashboard-01/",
    "gallery": "http://localhost:4461/blocks/",
    "build": "e872857"
  }
}
```

## Fit of the figures

| View | shadcn | RemixCN before | RemixCN after |
| --- | --- | --- | --- |
| standalone-desktop-light | one line each | one line each | one line each |
| gallery-desktop-light | frame 1186px, one line each | frame 1186px, one line each | frame 1186px, one line each |
| standalone-desktop-dark | one line each | one line each | one line each |
| gallery-desktop-dark | frame 1186px, one line each | frame 1186px, one line each | frame 1186px, one line each |
| standalone-tablet-light | one line each | one line each | one line each |
| gallery-tablet-light | still image 718×449, alt "dashboard-01" | frame 718px, one line each | frame 718px, one line each |
| standalone-tablet-dark | one line each | one line each | one line each |
| gallery-tablet-dark | still image 718×449, alt "dashboard-01" | frame 718px, one line each | frame 718px, one line each |
| standalone-phone-light | one line each | one line each | one line each |
| gallery-phone-light | still image 340×213, alt "dashboard-01" | frame 340px, one line each | frame 340px, one line each |
| standalone-phone-dark | one line each | one line each | one line each |
| gallery-phone-dark | still image 340×213, alt "dashboard-01" | frame 340px, one line each | frame 340px, one line each |

## Frames compared with shadcn's still image

Where shadcn's gallery shows its still image, each RemixCN frame is brought to the state that image shows before its screenshot.

| View | Site | Started as | Brought to | Read right after the screenshot |
| --- | --- | --- | --- | --- |
| gallery-tablet-light | RemixCN before | {"range":"Last 7 days","firstLabel":"Jun 23"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 1"} |
| gallery-tablet-light | RemixCN after | {"range":"Last 7 days","firstLabel":"Jun 24"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 1"} |
| gallery-tablet-dark | RemixCN before | {"range":"Last 7 days","firstLabel":"Jun 23"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 1"} |
| gallery-tablet-dark | RemixCN after | {"range":"Last 7 days","firstLabel":"Jun 24"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 1"} |
| gallery-phone-light | RemixCN before | {"range":"Last 7 days","firstLabel":"Jun 24"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 2"} |
| gallery-phone-light | RemixCN after | {"range":"Last 7 days","firstLabel":"Jun 25"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 3"} |
| gallery-phone-dark | RemixCN before | {"range":"Last 7 days","firstLabel":"Jun 24"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 2"} |
| gallery-phone-dark | RemixCN after | {"range":"Last 7 days","firstLabel":"Jun 25"} | Last 30 days | {"range":"Last 30 days","firstLabel":"Jun 3"} |

## Computed style differences from shadcn

Font families differ on purpose, since RemixCN loads no font (R-1228), and are left out.

### standalone-desktop-light

Started as: shadcn {"range":"Last 3 months","firstLabel":"Apr 9"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 1"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 9"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 3 months","firstLabel":"Apr 9"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 1"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 9"}.

RemixCN before: 45 part(s) differ

- sidebar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- company-link: height 32px → 36px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; background-color rgb(0, 0, 0) → rgb(23, 23, 23); aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: color rgb(0, 0, 0) → rgb(10, 10, 10); filter grayscale(1) → none
- inset: height 1599.5px → 1551.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 984×1600 → 288,8 984×1552
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 369,20 86×24 → 369,20 81×24
- github-link: missing on RemixCN
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 460×184 → 312,80 460×173
- card-description: width 326px → 347px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 337,105 326×20 → 329,97 347×20
- card-title: width 326px → 347px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,133 326×36 → 329,121 347×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 671,105 76×22 → 680,97 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 680,110 12×12 → 689,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 313,193 458×46 → 313,173 458×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 936×392 → 312,466 936×370
- chart-title: width 517px → 607.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,513 517×16 → 329,483 607×22
- range-item: width 130px → 105.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 8px; gap 8px → 4px; color rgb(23, 23, 23) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 862,513 130×36 → 940,483 106×36
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,605 886×250 → 337,569 886×250
- tabs-list: width 521px → 474.3px; height 36px → 32px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 312,904 521×36 → 312,860 474×32
- tab: width 68px → 58.4px; height 29px → 26px; padding 4px 8px → 2px 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; aria aria-controls aria-selected=true data-state=active → aria-controls aria-selected=true data-active=; box 315,908 68×29 → 315,863 58×26
- tab-badge: border-radius 3.35544e+07px → 9999px; padding 2px 4px → 0px 4px; background-color rgba(116, 116, 116, 0.3) → rgba(109, 113, 113, 0.3); box 520,912 20×20 → 498,866 20×20
- columns-button: width 204px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 908,906 204×32 → 1034,862 101×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1120,906 128×32 → 1143,862 105×28
- table-frame: height 571.5px → 619.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → none; border-right 1px solid rgb(229, 229, 229) → none; border-bottom 1px solid rgb(229, 229, 229) → none; border-left 1px solid rgb(229, 229, 229) → none; box 312,964 936×572 → 312,916 936×620
- table-head: width 1011px → 982.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 313,965 1011×40 → 313,917 983×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 381,965 314×40 → 381,917 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 313,1005 1011×53 → 313,958 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1024 16×16 → 321,977 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1018 28×28 → 345,970 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1014 80×36 → 389,968 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 703,1021 85×22 → 681,974 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 847,1021 93×22 → 825,973 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1016 64×32 → 928,966 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1387 152×32 → 1088,1339 152×32
- selection-count: width 424px → 488.9px; color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → span; box 328,1558 424×20 → 312,1510 489×20
- rows-per-page: missing on RemixCN
- page-number: width 73px → 71.6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 975,1558 73×20 → 995,1510 72×20
- next-page: missing on RemixCN

RemixCN after: 45 part(s) differ

- sidebar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- company-link: height 32px → 36px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; background-color rgb(0, 0, 0) → rgb(23, 23, 23); aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- inset: height 1599.5px → 1511.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 984×1600 → 288,8 984×1512
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 369,20 86×24 → 369,20 81×24
- github-link: width 71px → 61.8px; height 32px → 28px; padding 0px 12px → 2px 10px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); box 1177,16 71×32 → 1186,18 62×28
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 460×184 → 312,80 460×173
- card-description: width 326px → 347px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 337,105 326×20 → 329,97 347×20
- card-title: width 326px → 347px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,133 326×36 → 329,121 347×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 671,105 76×22 → 680,97 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 680,110 12×12 → 689,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 313,193 458×46 → 313,173 458×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 936×392 → 312,466 936×370
- chart-title: width 517px → 559.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,513 517×16 → 329,483 559×22
- range-item: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; color rgb(23, 23, 23) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 862,513 130×36 → 892,483 122×36
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,605 886×250 → 337,569 886×250
- tabs-list: width 521px → 474.3px; height 36px → 32px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 312,904 521×36 → 312,860 474×32
- tab: width 68px → 58.4px; height 29px → 26px; padding 4px 8px → 2px 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; aria aria-controls aria-selected=true data-state=active → aria-controls aria-selected=true data-active=; box 315,908 68×29 → 315,863 58×26
- tab-badge: border-radius 3.35544e+07px → 9999px; padding 2px 4px → 0px 4px; background-color rgba(116, 116, 116, 0.3) → rgba(109, 113, 113, 0.3); box 520,912 20×20 → 498,866 20×20
- columns-button: width 204px → 164.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 908,906 204×32 → 970,862 165×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1120,906 128×32 → 1143,862 105×28
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 312,964 936×572 → 312,916 936×532
- table-head: width 1011px → 990.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 313,965 1011×40 → 313,917 991×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 381,965 314×40 → 389,917 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 313,1005 1011×53 → 313,958 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1024 16×16 → 365,974 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1018 28×28 → 321,968 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1014 80×36 → 397,966 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 703,1021 85×22 → 689,972 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 847,1021 93×22 → 833,971 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1016 64×32 → 936,966 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1387 152×32 → 1096,1309 152×32
- selection-count: width 424px → 434.2px; color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → p; role  → status; box 328,1558 424×20 → 328,1470 434×20
- rows-per-page: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 863,1552 80×32 → 864,1464 80×32
- page-number: width 73px → 71.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 975,1558 73×20 → 976,1470 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1160,1552 32×32 → 1160,1464 32×32

Focus order matches shadcn: no. First difference at stop 4: shadcn button[sidebar-menu-button] "Dashboard", RemixCN a[sidebar-menu-button] "Dashboard". Accessibility tree matches: no.

### gallery-desktop-light

Started as: shadcn {"range":"Last 3 months","firstLabel":"Apr 7"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 4"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 8"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 3 months","firstLabel":"Apr 7"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 4"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 8"}.

RemixCN before: 43 part(s) differ

- sidebar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- company-link: height 32px → 36px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; background-color rgb(0, 0, 0) → rgb(23, 23, 23); aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: color rgb(0, 0, 0) → rgb(10, 10, 10); filter grayscale(1) → none
- inset: height 1595.5px → 1551.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 890×1596 → 288,8 890×1552
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 369,20 86×24 → 369,20 81×24
- github-link: missing on RemixCN
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 413×184 → 312,80 413×173
- card-description: width 279px → 300px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 337,105 279×20 → 329,97 300×20
- card-title: width 279px → 300px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,133 279×36 → 329,121 300×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 624,105 76×22 → 633,97 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 633,110 12×12 → 642,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 313,193 411×46 → 313,173 411×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 842×392 → 312,466 842×370
- chart-title: width 423px → 513.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,513 423×16 → 329,483 513×22
- range-item: width 130px → 105.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 8px; gap 8px → 4px; color rgb(23, 23, 23) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 768,513 130×36 → 846,483 106×36
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,605 792×250 → 337,569 792×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 312,904 96×32 → 312,860 86×32
- columns-button: width 204px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 814,904 204×32 → 940,862 101×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1026,904 128×32 → 1049,862 105×28
- table-frame: height 571.5px → 619.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → none; border-right 1px solid rgb(229, 229, 229) → none; border-bottom 1px solid rgb(229, 229, 229) → none; border-left 1px solid rgb(229, 229, 229) → none; box 312,960 842×572 → 312,916 842×620
- table-head: width 1011px → 982.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 313,961 1011×40 → 313,917 983×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 381,961 314×40 → 381,917 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 313,1001 1011×53 → 313,958 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1020 16×16 → 321,977 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1014 28×28 → 345,970 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1010 80×36 → 389,968 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 703,1017 85×22 → 681,974 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 847,1017 93×22 → 825,973 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1012 64×32 → 928,966 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1383 152×32 → 1088,1339 152×32
- selection-count: width 330px → 394.9px; color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → span; box 328,1554 330×20 → 312,1510 395×20
- rows-per-page: missing on RemixCN
- page-number: width 73px → 71.6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 881,1554 73×20 → 901,1510 72×20
- next-page: missing on RemixCN

RemixCN after: 43 part(s) differ

- sidebar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- company-link: height 32px → 36px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; background-color rgb(0, 0, 0) → rgb(23, 23, 23); aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- inset: height 1595.5px → 1511.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 890×1596 → 288,8 890×1512
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 369,20 86×24 → 369,20 81×24
- github-link: width 71px → 61.8px; height 32px → 28px; padding 0px 12px → 2px 10px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); box 1083,16 71×32 → 1092,18 62×28
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 413×184 → 312,80 413×173
- card-description: width 279px → 300px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 337,105 279×20 → 329,97 300×20
- card-title: width 279px → 300px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,133 279×36 → 329,121 300×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 624,105 76×22 → 633,97 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 633,110 12×12 → 642,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 313,193 411×46 → 313,173 411×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 842×392 → 312,466 842×370
- chart-title: width 423px → 465.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,513 423×16 → 329,483 465×22
- range-item: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; color rgb(23, 23, 23) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 768,513 130×36 → 798,483 122×36
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 337,605 792×250 → 337,569 792×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 312,904 96×32 → 312,860 86×32
- columns-button: width 204px → 164.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 814,904 204×32 → 876,862 165×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1026,904 128×32 → 1049,862 105×28
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 312,960 842×572 → 312,916 842×532
- table-head: width 1011px → 990.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 313,961 1011×40 → 313,917 991×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 381,961 314×40 → 389,917 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 313,1001 1011×53 → 313,958 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1020 16×16 → 365,974 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1014 28×28 → 321,968 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1010 80×36 → 397,966 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 703,1017 85×22 → 689,972 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 847,1017 93×22 → 833,971 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1012 64×32 → 936,966 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1383 152×32 → 1096,1309 152×32
- selection-count: width 330px → 340.2px; color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → p; role  → status; box 328,1554 330×20 → 328,1470 340×20
- rows-per-page: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 769,1548 80×32 → 770,1464 80×32
- page-number: width 73px → 71.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 881,1554 73×20 → 882,1470 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1066,1548 32×32 → 1066,1464 32×32

Focus order matches shadcn: no. First difference at stop 4: shadcn button[sidebar-menu-button] "Dashboard", RemixCN a[sidebar-menu-button] "Dashboard". Accessibility tree matches: no.

### standalone-desktop-dark

Started as: shadcn {"range":"Last 3 months","firstLabel":"Apr 9"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 1"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 9"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 3 months","firstLabel":"Apr 9"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 1"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 9"}.

RemixCN before: 44 part(s) differ

- company-link: height 32px → 36px; aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: filter grayscale(1) → none
- inset: height 1599.5px → 1551.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 984×1600 → 288,8 984×1552
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 369,20 86×24 → 369,20 81×24
- github-link: missing on RemixCN
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 460×184 → 312,80 460×173
- card-description: width 326px → 347px; box 337,105 326×20 → 329,97 347×20
- card-title: width 326px → 347px; box 337,133 326×36 → 329,121 347×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 671,105 76×22 → 680,97 75×20
- card-badge-icon: aria  → aria-hidden=true; box 680,110 12×12 → 689,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 313,193 458×46 → 313,173 458×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 936×392 → 312,466 936×370
- chart-title: width 517px → 607.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 337,513 517×16 → 329,483 607×22
- range-item: width 130px → 105.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 8px; gap 8px → 4px; background-color rgb(64, 64, 64) → rgb(38, 38, 38); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 862,513 130×36 → 940,483 106×36
- chart: box 337,605 886×250 → 337,569 886×250
- tabs-list: width 521px → 474.3px; height 36px → 32px; box 312,904 521×36 → 312,860 474×32
- tab: width 68px → 58.4px; height 29px → 26px; padding 4px 8px → 2px 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; aria aria-controls aria-selected=true data-state=active → aria-controls aria-selected=true data-active=; box 315,908 68×29 → 315,863 58×26
- tab-badge: border-radius 3.35544e+07px → 9999px; padding 2px 4px → 0px 4px; box 520,912 20×20 → 498,866 20×20
- columns-button: width 204px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 908,906 204×32 → 1034,862 101×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1120,906 128×32 → 1143,862 105×28
- table-frame: height 571.5px → 619.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top 1px solid rgba(245, 255, 255, 0.1) → none; border-right 1px solid rgba(245, 255, 255, 0.1) → none; border-bottom 1px solid rgba(245, 255, 255, 0.1) → none; border-left 1px solid rgba(245, 255, 255, 0.1) → none; box 312,964 936×572 → 312,916 936×620
- table-head: width 1011px → 982.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 313,965 1011×40 → 313,917 983×40
- header-cell: width 314px → 292px; box 381,965 314×40 → 381,917 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 313,1005 1011×53 → 313,958 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1024 16×16 → 321,977 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1018 28×28 → 345,970 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1014 80×36 → 389,968 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 703,1021 85×22 → 681,974 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 847,1021 93×22 → 825,973 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1016 64×32 → 928,966 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1387 152×32 → 1088,1339 152×32
- selection-count: width 424px → 488.9px; tag div → span; box 328,1558 424×20 → 312,1510 489×20
- rows-per-page: missing on RemixCN
- page-number: width 73px → 71.6px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 975,1558 73×20 → 995,1510 72×20
- next-page: missing on RemixCN

RemixCN after: 43 part(s) differ

- company-link: height 32px → 36px; aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- inset: height 1599.5px → 1511.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 984×1600 → 288,8 984×1512
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 369,20 86×24 → 369,20 81×24
- github-link: width 71px → 61.8px; height 32px → 28px; padding 0px 12px → 2px 10px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); box 1177,16 71×32 → 1186,18 62×28
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 460×184 → 312,80 460×173
- card-description: width 326px → 347px; box 337,105 326×20 → 329,97 347×20
- card-title: width 326px → 347px; box 337,133 326×36 → 329,121 347×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 671,105 76×22 → 680,97 75×20
- card-badge-icon: aria  → aria-hidden=true; box 680,110 12×12 → 689,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 313,193 458×46 → 313,173 458×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 936×392 → 312,466 936×370
- chart-title: width 517px → 559.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 337,513 517×16 → 329,483 559×22
- range-item: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; background-color rgb(64, 64, 64) → rgb(38, 38, 38); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 862,513 130×36 → 892,483 122×36
- chart: box 337,605 886×250 → 337,569 886×250
- tabs-list: width 521px → 474.3px; height 36px → 32px; box 312,904 521×36 → 312,860 474×32
- tab: width 68px → 58.4px; height 29px → 26px; padding 4px 8px → 2px 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; aria aria-controls aria-selected=true data-state=active → aria-controls aria-selected=true data-active=; box 315,908 68×29 → 315,863 58×26
- tab-badge: border-radius 3.35544e+07px → 9999px; padding 2px 4px → 0px 4px; box 520,912 20×20 → 498,866 20×20
- columns-button: width 204px → 164.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 908,906 204×32 → 970,862 165×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1120,906 128×32 → 1143,862 105×28
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 312,964 936×572 → 312,916 936×532
- table-head: width 1011px → 990.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 313,965 1011×40 → 313,917 991×40
- header-cell: width 314px → 292px; box 381,965 314×40 → 389,917 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 313,1005 1011×53 → 313,958 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1024 16×16 → 365,974 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1018 28×28 → 321,968 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1014 80×36 → 397,966 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 703,1021 85×22 → 689,972 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 847,1021 93×22 → 833,971 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1016 64×32 → 936,966 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1387 152×32 → 1096,1309 152×32
- selection-count: width 424px → 434.2px; tag div → p; role  → status; box 328,1558 424×20 → 328,1470 434×20
- rows-per-page: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 863,1552 80×32 → 864,1464 80×32
- page-number: width 73px → 71.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 975,1558 73×20 → 976,1470 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1160,1552 32×32 → 1160,1464 32×32

Focus order matches shadcn: no. First difference at stop 4: shadcn button[sidebar-menu-button] "Dashboard", RemixCN a[sidebar-menu-button] "Dashboard". Accessibility tree matches: no.

### gallery-desktop-dark

Started as: shadcn {"range":"Last 3 months","firstLabel":"Apr 7"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 4"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 8"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 3 months","firstLabel":"Apr 7"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 4"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 8"}.

RemixCN before: 42 part(s) differ

- company-link: height 32px → 36px; aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: filter grayscale(1) → none
- inset: height 1595.5px → 1551.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 890×1596 → 288,8 890×1552
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 369,20 86×24 → 369,20 81×24
- github-link: missing on RemixCN
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 413×184 → 312,80 413×173
- card-description: width 279px → 300px; box 337,105 279×20 → 329,97 300×20
- card-title: width 279px → 300px; box 337,133 279×36 → 329,121 300×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 624,105 76×22 → 633,97 75×20
- card-badge-icon: aria  → aria-hidden=true; box 633,110 12×12 → 642,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 313,193 411×46 → 313,173 411×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 842×392 → 312,466 842×370
- chart-title: width 423px → 513.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 337,513 423×16 → 329,483 513×22
- range-item: width 130px → 105.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 8px; gap 8px → 4px; background-color rgb(64, 64, 64) → rgb(38, 38, 38); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 768,513 130×36 → 846,483 106×36
- chart: box 337,605 792×250 → 337,569 792×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 312,904 96×32 → 312,860 86×32
- columns-button: width 204px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 814,904 204×32 → 940,862 101×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1026,904 128×32 → 1049,862 105×28
- table-frame: height 571.5px → 619.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top 1px solid rgba(245, 255, 255, 0.1) → none; border-right 1px solid rgba(245, 255, 255, 0.1) → none; border-bottom 1px solid rgba(245, 255, 255, 0.1) → none; border-left 1px solid rgba(245, 255, 255, 0.1) → none; box 312,960 842×572 → 312,916 842×620
- table-head: width 1011px → 982.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 313,961 1011×40 → 313,917 983×40
- header-cell: width 314px → 292px; box 381,961 314×40 → 381,917 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 313,1001 1011×53 → 313,958 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1020 16×16 → 321,977 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1014 28×28 → 345,970 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1010 80×36 → 389,968 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 703,1017 85×22 → 681,974 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 847,1017 93×22 → 825,973 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1012 64×32 → 928,966 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1383 152×32 → 1088,1339 152×32
- selection-count: width 330px → 394.9px; tag div → span; box 328,1554 330×20 → 312,1510 395×20
- rows-per-page: missing on RemixCN
- page-number: width 73px → 71.6px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 881,1554 73×20 → 901,1510 72×20
- next-page: missing on RemixCN

RemixCN after: 41 part(s) differ

- company-link: height 32px → 36px; aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- inset: height 1595.5px → 1511.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 890×1596 → 288,8 890×1512
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 369,20 86×24 → 369,20 81×24
- github-link: width 71px → 61.8px; height 32px → 28px; padding 0px 12px → 2px 10px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); box 1083,16 71×32 → 1092,18 62×28
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 312,80 413×184 → 312,80 413×173
- card-description: width 279px → 300px; box 337,105 279×20 → 329,97 300×20
- card-title: width 279px → 300px; box 337,133 279×36 → 329,121 300×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 624,105 76×22 → 633,97 75×20
- card-badge-icon: aria  → aria-hidden=true; box 633,110 12×12 → 642,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 313,193 411×46 → 313,173 411×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 312,488 842×392 → 312,466 842×370
- chart-title: width 423px → 465.1px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 337,513 423×16 → 329,483 465×22
- range-item: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; background-color rgb(64, 64, 64) → rgb(38, 38, 38); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 768,513 130×36 → 798,483 122×36
- chart: box 337,605 792×250 → 337,569 792×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 312,904 96×32 → 312,860 86×32
- columns-button: width 204px → 164.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 814,904 204×32 → 876,862 165×28
- add-section: width 128px → 105px; height 32px → 28px; padding 0px 10px → 2px 10px 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1026,904 128×32 → 1049,862 105×28
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 312,960 842×572 → 312,916 842×532
- table-head: width 1011px → 990.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 313,961 1011×40 → 313,917 991×40
- header-cell: width 314px → 292px; box 381,961 314×40 → 389,917 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 313,1001 1011×53 → 313,958 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 365,1020 16×16 → 365,974 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 321,1014 28×28 → 321,968 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 389,1010 80×36 → 397,966 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 703,1017 85×22 → 689,972 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 847,1017 93×22 → 833,971 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 956,1012 64×32 → 936,966 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1116,1383 152×32 → 1096,1309 152×32
- selection-count: width 330px → 340.2px; tag div → p; role  → status; box 328,1554 330×20 → 328,1470 340×20
- rows-per-page: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 769,1548 80×32 → 770,1464 80×32
- page-number: width 73px → 71.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 881,1554 73×20 → 882,1470 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 1066,1548 32×32 → 1066,1464 32×32

Focus order matches shadcn: no. First difference at stop 4: shadcn button[sidebar-menu-button] "Dashboard", RemixCN a[sidebar-menu-button] "Dashboard". Accessibility tree matches: no.

### standalone-tablet-light

Started as: shadcn {"range":"Last 3 months","firstLabel":"Apr 19"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 11"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 19"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 3 months","firstLabel":"Apr 19"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 11"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 19"}.

RemixCN before: 42 part(s) differ

- sidebar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- company-link: height 32px → 36px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; background-color rgb(0, 0, 0) → rgb(23, 23, 23); aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: color rgb(0, 0, 0) → rgb(10, 10, 10); filter grayscale(1) → none
- inset: height 1995.5px → 1977.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 472×1996 → 288,8 472×1978
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 353,20 86×24 → 353,20 81×24
- github-link: missing on RemixCN
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 304,80 440×184 → 304,80 440×173
- card-description: width 306px → 327px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 329,105 306×20 → 321,97 327×20
- card-title: width 306px → 327px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 329,133 306×36 → 321,121 327×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 643,105 76×22 → 652,97 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 652,110 12×12 → 661,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 305,193 438×46 → 305,173 438×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 304,888 440×392 → 304,844 440×370
- chart-title: width 222px → 242px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 329,913 222×16 → 321,861 242×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 559,913 160×32 → 567,861 160×32
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 329,1005 390×250 → 329,947 390×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 304,1304 96×32 → 304,1238 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 572,1304 126×32 → 604,1240 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 667.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → none; border-right 1px solid rgb(229, 229, 229) → none; border-bottom 1px solid rgb(229, 229, 229) → none; border-left 1px solid rgb(229, 229, 229) → none; box 304,1360 440×572 → 304,1294 440×668
- table-head: width 1011px → 982.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 305,1361 1011×40 → 305,1295 983×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 373,1361 314×40 → 373,1295 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 305,1401 1011×53 → 305,1336 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 357,1420 16×16 → 313,1355 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 313,1414 28×28 → 337,1348 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 381,1410 80×36 → 381,1346 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 695,1417 85×22 → 673,1352 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 839,1417 93×22 → 817,1351 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 948,1412 64×32 → 920,1344 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1108,1783 152×32 → 1080,1717 152×32
- selection-count: width auto → 261.8px; height auto → 20px; color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → span; box 0,0 0×0 → 304,1888 262×20
- page-number: width 73px → 71.6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 320,1954 73×20 → 491,1936 72×20
- next-page: missing on RemixCN

RemixCN after: 42 part(s) differ

- sidebar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- company-link: height 32px → 36px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; background-color rgb(0, 0, 0) → rgb(23, 23, 23); aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; color rgba(0, 0, 0, 0.7) → rgba(10, 10, 10, 0.7); aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: color rgb(0, 0, 0) → rgb(10, 10, 10)
- inset: height 1995.5px → 1889.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 472×1996 → 288,8 472×1890
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 353,20 86×24 → 353,20 81×24
- github-link: width 71px → 61.8px; height 32px → 28px; padding 0px 12px → 2px 10px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); box 673,16 71×32 → 682,18 62×28
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 304,80 440×184 → 304,80 440×173
- card-description: width 306px → 327px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 329,105 306×20 → 321,97 327×20
- card-title: width 306px → 327px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 329,133 306×36 → 321,121 327×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 643,105 76×22 → 652,97 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 652,110 12×12 → 661,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 305,193 438×46 → 305,173 438×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 304,888 440×392 → 304,844 440×370
- chart-title: width 222px → 242px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 329,913 222×16 → 321,861 242×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 559,913 160×32 → 567,861 160×32
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 329,1005 390×250 → 329,947 390×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 304,1304 96×32 → 304,1238 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 572,1304 126×32 → 604,1240 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 304,1360 440×572 → 304,1294 440×532
- table-head: width 1011px → 990.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 305,1361 1011×40 → 305,1295 991×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 373,1361 314×40 → 381,1295 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 305,1401 1011×53 → 305,1336 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 357,1420 16×16 → 357,1352 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 313,1414 28×28 → 313,1346 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 381,1410 80×36 → 389,1344 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 695,1417 85×22 → 681,1350 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 839,1417 93×22 → 825,1349 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 948,1412 64×32 → 928,1344 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1108,1783 152×32 → 1088,1687 152×32
- selection-count: color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → p; role  → status
- page-number: width 73px → 71.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 320,1954 73×20 → 320,1848 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 696,1948 32×32 → 696,1842 32×32

Focus order matches shadcn: no. First difference at stop 4: shadcn button[sidebar-menu-button] "Dashboard", RemixCN a[sidebar-menu-button] "Dashboard". Accessibility tree matches: no.

### standalone-tablet-dark

Started as: shadcn {"range":"Last 3 months","firstLabel":"Apr 19"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 11"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 19"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 3 months","firstLabel":"Apr 19"}, RemixCN before {"range":"Last 3 months","firstLabel":"Apr 11"}, RemixCN after {"range":"Last 3 months","firstLabel":"Apr 19"}.

RemixCN before: 41 part(s) differ

- company-link: height 32px → 36px; aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- avatar: filter grayscale(1) → none
- inset: height 1995.5px → 1977.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 472×1996 → 288,8 472×1978
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 353,20 86×24 → 353,20 81×24
- github-link: missing on RemixCN
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 304,80 440×184 → 304,80 440×173
- card-description: width 306px → 327px; box 329,105 306×20 → 321,97 327×20
- card-title: width 306px → 327px; box 329,133 306×36 → 321,121 327×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 643,105 76×22 → 652,97 75×20
- card-badge-icon: aria  → aria-hidden=true; box 652,110 12×12 → 661,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 305,193 438×46 → 305,173 438×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 304,888 440×392 → 304,844 440×370
- chart-title: width 222px → 242px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 329,913 222×16 → 321,861 242×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 559,913 160×32 → 567,861 160×32
- chart: box 329,1005 390×250 → 329,947 390×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 304,1304 96×32 → 304,1238 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 572,1304 126×32 → 604,1240 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 667.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top 1px solid rgba(245, 255, 255, 0.1) → none; border-right 1px solid rgba(245, 255, 255, 0.1) → none; border-bottom 1px solid rgba(245, 255, 255, 0.1) → none; border-left 1px solid rgba(245, 255, 255, 0.1) → none; box 304,1360 440×572 → 304,1294 440×668
- table-head: width 1011px → 982.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 305,1361 1011×40 → 305,1295 983×40
- header-cell: width 314px → 292px; box 373,1361 314×40 → 373,1295 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 305,1401 1011×53 → 305,1336 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 357,1420 16×16 → 313,1355 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 313,1414 28×28 → 337,1348 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 381,1410 80×36 → 381,1346 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 695,1417 85×22 → 673,1352 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 839,1417 93×22 → 817,1351 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 948,1412 64×32 → 920,1344 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1108,1783 152×32 → 1080,1717 152×32
- selection-count: width auto → 261.8px; height auto → 20px; tag div → span; box 0,0 0×0 → 304,1888 262×20
- page-number: width 73px → 71.6px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 320,1954 73×20 → 491,1936 72×20
- next-page: missing on RemixCN

RemixCN after: 40 part(s) differ

- company-link: height 32px → 36px; aria data-active=false → ; box 16,16 256×32 → 16,16 256×36
- quick-create: padding 8px → 6px 8px; aria data-active=false data-state=closed → ; box 16,64 216×32 → 16,68 216×32
- inbox: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 240,64 32×32 → 240,68 32×32
- nav-dashboard: padding 8px → 6px 8px; tag button → a; aria data-active=false data-state=closed → ; box 16,104 256×32 → 16,108 256×32
- nav-icon: aria  → aria-hidden=true; box 24,112 16×16 → 24,116 16×16
- documents-label: gap normal → 8px; box 16,304 256×32 → 16,308 256×32
- nav-more: padding 8px → 6px 8px; aria data-active=false → ; box 16,444 256×32 → 16,448 256×32
- account-button: padding 8px → 6px 8px; aria aria-expanded=false aria-haspopup=menu data-active=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu
- inset: height 1995.5px → 1889.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px; box 288,8 472×1996 → 288,8 472×1890
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=true
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 353,20 86×24 → 353,20 81×24
- github-link: width 71px → 61.8px; height 32px → 28px; padding 0px 12px → 2px 10px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); box 673,16 71×32 → 682,18 62×28
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 304,80 440×184 → 304,80 440×173
- card-description: width 306px → 327px; box 329,105 306×20 → 321,97 327×20
- card-title: width 306px → 327px; box 329,133 306×36 → 321,121 327×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 643,105 76×22 → 652,97 75×20
- card-badge-icon: aria  → aria-hidden=true; box 652,110 12×12 → 661,101 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 305,193 438×46 → 305,173 438×79
- chart-card: height 392px → 370px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 304,888 440×392 → 304,844 440×370
- chart-title: width 222px → 242px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 329,913 222×16 → 321,861 242×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 559,913 160×32 → 567,861 160×32
- chart: box 329,1005 390×250 → 329,947 390×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 304,1304 96×32 → 304,1238 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 572,1304 126×32 → 604,1240 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 304,1360 440×572 → 304,1294 440×532
- table-head: width 1011px → 990.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 305,1361 1011×40 → 305,1295 991×40
- header-cell: width 314px → 292px; box 373,1361 314×40 → 381,1295 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 305,1401 1011×53 → 305,1336 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 357,1420 16×16 → 357,1352 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 313,1414 28×28 → 313,1346 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 381,1410 80×36 → 389,1344 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 695,1417 85×22 → 681,1350 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 839,1417 93×22 → 825,1349 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 948,1412 64×32 → 928,1344 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 1108,1783 152×32 → 1088,1687 152×32
- selection-count: tag div → p; role  → status
- page-number: width 73px → 71.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 320,1954 73×20 → 320,1848 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 696,1948 32×32 → 696,1842 32×32

Focus order matches shadcn: no. First difference at stop 4: shadcn button[sidebar-menu-button] "Dashboard", RemixCN a[sidebar-menu-button] "Dashboard". Accessibility tree matches: no.

### standalone-phone-light

Started as: shadcn {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN before {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN after {"range":"Last 7 days","firstLabel":"Jun 24"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN before {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN after {"range":"Last 7 days","firstLabel":"Jun 24"}.

RemixCN before: 31 part(s) differ

- inset: height 1955.5px → 1925.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 0,0 390×1956 → 0,0 390×1926
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=false aria-haspopup=dialog
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 65,12 86×24 → 65,12 81×24
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 16,64 358×184 → 16,64 358×173
- card-description: width 224px → 245px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 41,89 224×20 → 33,81 245×20
- card-title: width 224px → 245px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 41,117 224×36 → 33,105 245×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 273,89 76×22 → 282,81 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 282,94 12×12 → 291,85 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 17,177 356×46 → 17,157 356×79
- chart-card: height 384px → 362px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 16,864 358×384 → 16,820 358×362
- chart-title: width 140px → 160px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 41,889 140×16 → 33,837 160×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 189,889 160×32 → 197,837 160×32
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 25,973 340×250 → 25,915 340×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 16,1264 96×32 → 16,1198 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 202,1264 126×32 → 234,1200 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 655.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → none; border-right 1px solid rgb(229, 229, 229) → none; border-bottom 1px solid rgb(229, 229, 229) → none; border-left 1px solid rgb(229, 229, 229) → none; box 16,1320 358×572 → 16,1254 358×656
- table-head: width 1011px → 982.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 17,1321 1011×40 → 17,1255 983×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 85,1321 314×40 → 85,1255 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 17,1361 1011×53 → 17,1296 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 69,1380 16×16 → 25,1315 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 25,1374 28×28 → 49,1308 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 93,1370 80×36 → 93,1306 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 407,1377 85×22 → 385,1312 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 551,1377 93×22 → 529,1311 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 660,1372 64×32 → 632,1304 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 820,1743 152×32 → 792,1677 152×32
- selection-count: width auto → 358px; height auto → 20px; color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → span; box 0,0 0×0 → 16,1842 358×20
- page-number: width 73px → 71.6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 32,1914 73×20 → 216,1884 72×20
- next-page: missing on RemixCN

RemixCN after: 31 part(s) differ

- inset: height 1955.5px → 1849.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 0,0 390×1956 → 0,0 390×1850
- header: color rgb(0, 0, 0) → rgb(10, 10, 10)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=false aria-haspopup=dialog
- page-title: width 86px → 80.9px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 65,12 86×24 → 65,12 81×24
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-image linear-gradient(to top, rgba(0, 0, 0, 0.05) 0%, rgb(255, 255, 255) 100%) → linear-gradient(to top, rgb(242, 242, 242), rgb(255, 255, 255)); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 16,64 358×184 → 16,64 358×173
- card-description: width 224px → 245px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 41,89 224×20 → 33,81 245×20
- card-title: width 224px → 245px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 41,117 224×36 → 33,105 245×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 273,89 76×22 → 282,81 75×20
- card-badge-icon: color rgb(0, 0, 0) → rgb(10, 10, 10); aria  → aria-hidden=true; box 282,94 12×12 → 291,85 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); background-color rgba(0, 0, 0, 0) → rgba(245, 245, 245, 0.5); border-top none → 1px solid rgb(229, 229, 229); box 17,177 356×46 → 17,157 356×79
- chart-card: height 384px → 362px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 16,864 358×384 → 16,820 358×362
- chart-title: width 140px → 160px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 41,889 140×16 → 33,837 160×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 189,889 160×32 → 197,837 160×32
- chart: color rgb(0, 0, 0) → rgb(10, 10, 10); box 25,973 340×250 → 25,915 340×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 16,1264 96×32 → 16,1198 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 202,1264 126×32 → 234,1200 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 16,1320 358×572 → 16,1254 358×532
- table-head: width 1011px → 990.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 17,1321 1011×40 → 17,1255 991×40
- header-cell: width 314px → 292px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 85,1321 314×40 → 93,1255 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria data-state=false → ; box 17,1361 1011×53 → 17,1296 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 69,1380 16×16 → 69,1312 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 25,1374 28×28 → 25,1306 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 93,1370 80×36 → 101,1304 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 407,1377 85×22 → 393,1310 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); box 551,1377 93×22 → 537,1309 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 660,1372 64×32 → 640,1304 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(115, 115, 115) → rgb(110, 111, 111); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 820,1743 152×32 → 800,1647 152×32
- selection-count: color rgb(115, 115, 115) → rgb(110, 111, 111); tag div → p; role  → status
- page-number: width 73px → 71.7px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → p; role  → status; box 32,1914 73×20 → 32,1808 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(0, 0, 0) → rgb(10, 10, 10); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 326,1908 32×32 → 326,1802 32×32

Focus order matches shadcn: no. First difference at stop 2: shadcn button[role=combobox][select-trigger] "Select a value", RemixCN button[role=combobox][select-trigger] "Time range". Accessibility tree matches: no.

### standalone-phone-dark

Started as: shadcn {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN before {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN after {"range":"Last 7 days","firstLabel":"Jun 24"}, then each was brought to the same state.

Read again right after the screenshot: shadcn {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN before {"range":"Last 7 days","firstLabel":"Jun 24"}, RemixCN after {"range":"Last 7 days","firstLabel":"Jun 24"}.

RemixCN before: 31 part(s) differ

- inset: height 1955.5px → 1925.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 0,0 390×1956 → 0,0 390×1926
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=false aria-haspopup=dialog
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 65,12 86×24 → 65,12 81×24
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 16,64 358×184 → 16,64 358×173
- card-description: width 224px → 245px; box 41,89 224×20 → 33,81 245×20
- card-title: width 224px → 245px; box 41,117 224×36 → 33,105 245×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 273,89 76×22 → 282,81 75×20
- card-badge-icon: aria  → aria-hidden=true; box 282,94 12×12 → 291,85 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 17,177 356×46 → 17,157 356×79
- chart-card: height 384px → 362px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 16,864 358×384 → 16,820 358×362
- chart-title: width 140px → 160px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 41,889 140×16 → 33,837 160×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 189,889 160×32 → 197,837 160×32
- chart: box 25,973 340×250 → 25,915 340×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 16,1264 96×32 → 16,1198 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 202,1264 126×32 → 234,1200 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 655.5px; border-radius 10px → none; gap normal → 16px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top 1px solid rgba(245, 255, 255, 0.1) → none; border-right 1px solid rgba(245, 255, 255, 0.1) → none; border-bottom 1px solid rgba(245, 255, 255, 0.1) → none; border-left 1px solid rgba(245, 255, 255, 0.1) → none; box 16,1320 358×572 → 16,1254 358×656
- table-head: width 1011px → 982.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 17,1321 1011×40 → 17,1255 983×40
- header-cell: width 314px → 292px; box 85,1321 314×40 → 85,1255 292×40
- row: width 1011px → 982.7px; height 53px → 52.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 17,1361 1011×53 → 17,1296 983×53
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 69,1380 16×16 → 25,1315 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 25,1374 28×28 → 49,1308 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 93,1370 80×36 → 93,1306 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 407,1377 85×22 → 385,1312 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 551,1377 93×22 → 529,1311 87×20
- target-input: height 32px → 36px; border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 660,1372 64×32 → 632,1304 64×36
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 820,1743 152×32 → 792,1677 152×32
- selection-count: width auto → 358px; height auto → 20px; tag div → span; box 0,0 0×0 → 16,1842 358×20
- page-number: width 73px → 71.6px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 32,1914 73×20 → 216,1884 72×20
- next-page: missing on RemixCN

RemixCN after: 31 part(s) differ

- inset: height 1955.5px → 1849.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 0,0 390×1956 → 0,0 390×1850
- header: color rgb(255, 255, 255) → rgb(250, 250, 250)
- sidebar-trigger: padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria  → aria-controls aria-expanded=false aria-haspopup=dialog
- page-title: width 86px → 80.9px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 65,12 86×24 → 65,12 81×24
- card: height 184px → 173px; padding 24px 0px → 16px 0px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; background-image linear-gradient(to top, rgba(235, 235, 235, 0.05) 0%, rgb(23, 23, 23) 100%) → linear-gradient(to top, rgb(23, 23, 23), rgb(23, 23, 23)); border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; box 16,64 358×184 → 16,64 358×173
- card-description: width 224px → 245px; box 41,89 224×20 → 33,81 245×20
- card-title: width 224px → 245px; box 41,117 224×36 → 33,105 245×36
- card-badge: width 76px → 75px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 8px → 0px 8px; box 273,89 76×22 → 282,81 75×20
- card-badge-icon: aria  → aria-hidden=true; box 282,94 12×12 → 291,85 12×12
- card-footer: height 46px → 79px; padding 0px 24px → 16px; background-color rgba(0, 0, 0, 0) → rgba(38, 38, 38, 0.5); border-top none → 1px solid rgba(245, 255, 255, 0.1); box 17,177 356×46 → 17,157 356×79
- chart-card: height 384px → 362px; padding 24px 0px → 16px 0px; gap 24px → 16px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → none; box 16,864 358×384 → 16,820 358×362
- chart-title: width 140px → 160px; height 16px → 22px; font-weight 600 → 500; line-height 16px → 22px; box 41,889 140×16 → 33,837 160×22
- range-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false aria-label=Select a value data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox aria-label=Time range; box 189,889 160×32 → 197,837 160×32
- chart: box 25,973 340×250 → 25,915 340×250
- view-select: width 96px → 86.4px; padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 16,1264 96×32 → 16,1198 86×32
- columns-button: width 126px → 100.5px; height 32px → 28px; padding 0px 10px → 2px 6px; gap 6px → 4px; font-size 14px → 12.8px; line-height 20px → 18.3px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; aria aria-expanded=false aria-haspopup=menu data-state=closed → aria-controls aria-expanded=false aria-haspopup=menu; box 202,1264 126×32 → 234,1200 101×28
- add-section: missing on shadcn
- table-frame: height 571.5px → 531.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 16,1320 358×572 → 16,1254 358×532
- table-head: width 1011px → 990.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); box 17,1321 1011×40 → 17,1255 991×40
- header-cell: width 314px → 292px; box 85,1321 314×40 → 93,1255 292×40
- row: width 1011px → 990.7px; height 53px → 48.5px; color rgb(255, 255, 255) → rgb(250, 250, 250); aria data-state=false → ; box 17,1361 1011×53 → 17,1296 991×49
- row-checkbox: border-radius 4px → 8px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=false aria-label=Select row data-state=unchecked → aria-label=Select Cover page; box 69,1380 16×16 → 69,1312 16×16
- drag-handle: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); role button → ; aria aria-describedby aria-disabled=false aria-roledescription=sortable → aria-describedby aria-label=Reorder Cover page aria-pressed=false; box 25,1374 28×28 → 25,1306 28×28
- row-header-button: width 80px → 74.4px; height 36px → 32px; border-radius 8px → 10px; padding 8px 0px → 4px 0px; gap 8px → 6px; border-top none → 1px solid rgba(0, 0, 0, 0); border-right none → 1px solid rgba(0, 0, 0, 0); border-bottom none → 1px solid rgba(0, 0, 0, 0); border-left none → 1px solid rgba(0, 0, 0, 0); aria aria-expanded=false aria-haspopup=dialog data-state=closed → aria-controls aria-expanded=false aria-haspopup=dialog; box 93,1370 80×36 → 101,1304 74×32
- type-badge: width 85px → 76px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 407,1377 85×22 → 393,1310 76×20
- status-badge: width 93px → 86.7px; height 22px → 20px; border-radius 3.35544e+07px → 999px; padding 2px 6px → 0px 6px; box 551,1377 93×22 → 537,1309 87×20
- target-input: border-radius 8px → 10px; padding 4px 12px → 4px 10px; color rgb(255, 255, 255) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; box 660,1372 64×32 → 640,1304 64×32
- reviewer-select: padding 8px 12px → 4px 8px 4px 10px; gap 8px → 6px; background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; aria aria-autocomplete=none aria-controls aria-expanded=false data-state=closed → aria-controls aria-expanded=false aria-haspopup=listbox; box 820,1743 152×32 → 800,1647 152×32
- selection-count: tag div → p; role  → status
- page-number: width 73px → 71.7px; color rgb(255, 255, 255) → rgb(250, 250, 250); tag div → p; role  → status; box 32,1914 73×20 → 32,1808 72×20
- next-page: border-radius 8px → 10px; padding 0px → 4px 0px; gap 8px → normal; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgba(255, 255, 255, 0.04) → rgba(116, 116, 116, 0.3); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; box 326,1908 32×32 → 326,1802 32×32

Focus order matches shadcn: no. First difference at stop 2: shadcn button[role=combobox][select-trigger] "Select a value", RemixCN button[role=combobox][select-trigger] "Time range". Accessibility tree matches: no.

## States

### quick-create-hover-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body
- RemixCN before: focus on body
- RemixCN after: focus on body

### account-menu-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "shadcnm@example.comAccountBillin"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "AMAlex Morganalex@example.comAcc"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Alex Morganalex@example.comAccou"; items ["Account","Billing","Notifications","Log out"]

- menu: width 256px → 224px; height 201.5px → 184.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-labelledby aria-orientation=vertical data-open=; box 276,583 256×202 → 276,600 224×185
- menu-item: width 246px → 214px; height 32px → 28px; border-radius 6px → 8px; padding 6px 8px → 4px 6px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → button; box 281,643 246×32 → 281,658 214×28
- menu-avatar: font-size 14px → 12px; line-height 20px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 285,595 32×32 → 285,611 32×32

### account-menu-gallery-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "shadcnm@example.comAccountBillin"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "AMAlex Morganalex@example.comAcc"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Alex Morganalex@example.comAccou"; items ["Account","Billing","Notifications","Log out"]

- menu: width 256px → 224px; height 201.5px → 184.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-labelledby aria-orientation=vertical data-open=; box 276,783 256×202 → 276,800 224×185
- menu-item: width 246px → 214px; height 32px → 28px; border-radius 6px → 8px; padding 6px 8px → 4px 6px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → button; box 281,843 246×32 → 281,858 214×28
- menu-avatar: font-size 14px → 12px; line-height 20px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 285,795 32×32 → 285,811 32×32

### account-menu-enter-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### account-menu-enter-gallery-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### account-menu-space-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### account-menu-escape-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[dropdown-menu-trigger] "shadcnm@example.com"
- RemixCN before: focus on button[sidebar-menu-button] "AMAlex Morganalex@example.com"
- RemixCN after: focus on button[sidebar-menu-button] "Alex Morganalex@example.com"

### document-menu-keyboard-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Open"; items ["Open","Share","Delete"]
- RemixCN before: focus on a[role=menuitem][dropdown-menu-link-item] "Open"; items ["Open","Share","Delete"]
- RemixCN after: focus on a[role=menuitem][dropdown-menu-link-item] "Open"; items ["Open","Share","Delete"]

### document-menu-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "OpenShareDelete"
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Data Library"
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Data Library"

- menu: height 115px → 103px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Data Library aria-labelledby aria-orientation=vertical data-open=; box 272,342 128×115 → 272,344 128×103

### sidebar-collapsed-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[sidebar-trigger] "Toggle Sidebar"
- RemixCN before: focus on button[sidebar-trigger] "Toggle Sidebar"
- RemixCN after: focus on button[sidebar-trigger] "Toggle Sidebar"

### range-30-days-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 6","Jun 9","Jun 12","Jun 15","Jun 18","Jun 21","Jun 24","Jun 27","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""

- range-item-on: width 121px → 112.4px; padding 0px 16px → 1px 16px; gap 8px → 4px; color rgb(23, 23, 23) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 992,433 121×36 → 1014,448 112×36
- range-item-off: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; role radio → ; aria aria-checked=false data-state=off → aria-pressed=false data-state=off; box 862,433 130×36 → 892,448 122×36

### range-30-days-gallery-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""

- range-item-on: width 121px → 112.4px; padding 0px 16px → 1px 16px; gap 8px → 4px; color rgb(23, 23, 23) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 898,513 121×36 → 920,483 112×36
- range-item-off: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-right 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); border-left 1px solid rgb(229, 229, 229) → 1px solid rgb(134, 134, 134); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; role radio → ; aria aria-checked=false data-state=off → aria-pressed=false data-state=off; box 768,513 130×36 → 798,483 122×36

### range-7-days-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 7 days"; description "Total for the last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip ""

### range-keyboard-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 6","Jun 9","Jun 12","Jun 15","Jun 18","Jun 21","Jun 24","Jun 27","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""

### chart-tooltip-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 9","Apr 16","Apr 24","May 1","May 8","May 15","May 23","May 31","Jun 7","Jun 14","Jun 21","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN before: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 1","Apr 6","Apr 11","Apr 16","Apr 21","Apr 26","May 1","May 6","May 11","May 16","May 21","May 26","May 31","Jun 5","Jun 10","Jun 15","Jun 20","Jun 25","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN after: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 9","Apr 17","Apr 25","May 3","May 11","May 19","May 27","Jun 4","Jun 12","Jun 20","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"

### chart-tooltip-gallery-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 7","Apr 15","Apr 23","May 1","May 9","May 17","May 26","Jun 3","Jun 11","Jun 19","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN before: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 4","Apr 9","Apr 15","Apr 21","Apr 27","May 3","May 8","May 14","May 20","May 26","Jun 1","Jun 6","Jun 12","Jun 18","Jun 24","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN after: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 8","Apr 17","Apr 26","May 5","May 14","May 23","Jun 1","Jun 10","Jun 19","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"

### chart-tooltip-30-days-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 6","Jun 9","Jun 12","Jun 15","Jun 18","Jun 21","Jun 24","Jun 27","Jun 30"]; tooltip "Jun 18 Mobile 170 Desktop 107"
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip "Jun 18 Mobile 170 Desktop 107"
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip "Jun 18 Mobile 170 Desktop 107"

### chart-tooltip-7-days-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 7 days"; description "Total for the last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"
- RemixCN before: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"
- RemixCN after: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"

### chart-keyboard-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on svg[role=application] "Jun 24Jun 25Jun 26Jun 27Jun 28Ju"; description "Total for the last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 25 Mobile 190 Desktop 141"
- RemixCN before: focus on div[role=application][chart-surface] "Jun 23Jun 24Jun 25Jun 26Jun 27Ju"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 25 Mobile 190 Desktop 141"
- RemixCN after: focus on div[role=application][chart-surface] "Jun 24Jun 25Jun 26Jun 27Jun 28Ju"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 25 Mobile 190 Desktop 141"

### columns-menu-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "typestatustargetlimitreviewer"; items ["Type","Status","Target","Limit","Reviewer"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Section Type","Status","Target","Limit","Reviewer"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Type","Status","Target","Limit","Reviewer"]

- menu: height 170px → 150px; border-radius 8px → 10px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Columns aria-labelledby aria-orientation=vertical data-open=; box 888,452 224×170 → 911,418 224×150

### columns-menu-gallery-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "typestatustargetlimitreviewer"; items ["Type","Status","Target","Limit","Reviewer"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Section Type","Status","Target","Limit","Reviewer"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Type","Status","Target","Limit","Reviewer"]

- menu: height 170px → 101px; border-radius 8px → 10px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Columns aria-labelledby aria-orientation=vertical data-open=; box 794,730 224×170 → 817,894 224×101

### rows-selected-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=checkbox][checkbox] "Select row"
- RemixCN before: focus on input[checkbox] "Select Table of contents"
- RemixCN after: focus on input[checkbox] "Select Table of contents"

- checked: border-radius 4px → 8px; color rgb(250, 250, 250) → rgb(10, 10, 10); background-color rgb(0, 0, 0) → rgb(23, 23, 23); border-top 1px solid rgb(0, 0, 0) → 1px solid rgb(23, 23, 23); border-right 1px solid rgb(0, 0, 0) → 1px solid rgb(23, 23, 23); border-bottom 1px solid rgb(0, 0, 0) → 1px solid rgb(23, 23, 23); border-left 1px solid rgb(0, 0, 0) → 1px solid rgb(23, 23, 23); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=true aria-label=Select row data-state=checked → aria-label=Select Cover page; box 365,208 16×16 → 365,246 16×16

### page-2-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[button] "Go to next page"; page "Page 2 of 7"
- RemixCN before: focus on a[pagination-link] "Next"; page "Page 2 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 2 of 7"

### pager-keyboard-desktop-light

shadcn opened, RemixCN before didn't open (locator.scrollIntoViewIfNeeded: Timeout 15000ms exceeded.), RemixCN after opened

- shadcn: focus on body; page "Page 1 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 1 of 7"

### pager-keyboard-gallery-desktop-light

shadcn opened, RemixCN before didn't open (locator.scrollIntoViewIfNeeded: Timeout 15000ms exceeded.), RemixCN after opened

- shadcn: focus on body; page "Page 1 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 1 of 7"

### row-drawer-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[drawer-trigger] "Cover page"
- RemixCN before: focus on dialog[drawer-popup] "Cover pageShowing total visitors"
- RemixCN after: focus on dialog[drawer-popup] "Cover pageShowing total visitors"

- drawer: border-radius none → 14px 0px 0px 14px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → dialog; role dialog → ; aria aria-describedby aria-labelledby data-state=open → aria-describedby aria-labelledby data-open=

### row-drawer-gallery-desktop-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[drawer-trigger] "Cover page"
- RemixCN before: focus on dialog[drawer-popup] "Cover pageShowing total visitors"
- RemixCN after: focus on dialog[drawer-popup] "Cover pageShowing total visitors"

- drawer: border-radius none → 14px 0px 0px 14px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → dialog; role dialog → ; aria aria-describedby aria-labelledby data-state=open → aria-describedby aria-labelledby data-open=

### quick-create-hover-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body
- RemixCN before: focus on body
- RemixCN after: focus on body

### account-menu-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "shadcnm@example.comAccountBillin"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "AMAlex Morganalex@example.comAcc"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Alex Morganalex@example.comAccou"; items ["Account","Billing","Notifications","Log out"]

- menu: width 256px → 224px; height 201.5px → 184.5px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-labelledby aria-orientation=vertical data-open=; box 276,583 256×202 → 276,600 224×185
- menu-item: width 246px → 214px; height 32px → 28px; border-radius 6px → 8px; padding 6px 8px → 4px 6px; gap 8px → 6px; tag div → button; box 281,643 246×32 → 281,658 214×28
- menu-avatar: font-size 14px → 12px; line-height 20px → 16px; box 285,595 32×32 → 285,611 32×32

### account-menu-gallery-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "shadcnm@example.comAccountBillin"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "AMAlex Morganalex@example.comAcc"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Alex Morganalex@example.comAccou"; items ["Account","Billing","Notifications","Log out"]

- menu: width 256px → 224px; height 201.5px → 184.5px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-labelledby aria-orientation=vertical data-open=; box 276,783 256×202 → 276,800 224×185
- menu-item: width 246px → 214px; height 32px → 28px; border-radius 6px → 8px; padding 6px 8px → 4px 6px; gap 8px → 6px; tag div → button; box 281,843 246×32 → 281,858 214×28
- menu-avatar: font-size 14px → 12px; line-height 20px → 16px; box 285,795 32×32 → 285,811 32×32

### account-menu-enter-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### account-menu-enter-gallery-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### account-menu-space-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### account-menu-escape-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[dropdown-menu-trigger] "shadcnm@example.com"
- RemixCN before: focus on button[sidebar-menu-button] "AMAlex Morganalex@example.com"
- RemixCN after: focus on button[sidebar-menu-button] "Alex Morganalex@example.com"

### document-menu-keyboard-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Open"; items ["Open","Share","Delete"]
- RemixCN before: focus on a[role=menuitem][dropdown-menu-link-item] "Open"; items ["Open","Share","Delete"]
- RemixCN after: focus on a[role=menuitem][dropdown-menu-link-item] "Open"; items ["Open","Share","Delete"]

### document-menu-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "OpenShareDelete"
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Data Library"
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Data Library"

- menu: height 115px → 103px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Data Library aria-labelledby aria-orientation=vertical data-open=; box 272,342 128×115 → 272,344 128×103

### sidebar-collapsed-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[sidebar-trigger] "Toggle Sidebar"
- RemixCN before: focus on button[sidebar-trigger] "Toggle Sidebar"
- RemixCN after: focus on button[sidebar-trigger] "Toggle Sidebar"

### range-30-days-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 6","Jun 9","Jun 12","Jun 15","Jun 18","Jun 21","Jun 24","Jun 27","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""

- range-item-on: width 121px → 112.4px; padding 0px 16px → 1px 16px; gap 8px → 4px; background-color rgb(64, 64, 64) → rgb(38, 38, 38); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 992,433 121×36 → 1014,448 112×36
- range-item-off: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; role radio → ; aria aria-checked=false data-state=off → aria-pressed=false data-state=off; box 862,433 130×36 → 892,448 122×36

### range-30-days-gallery-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""

- range-item-on: width 121px → 112.4px; padding 0px 16px → 1px 16px; gap 8px → 4px; background-color rgb(64, 64, 64) → rgb(38, 38, 38); border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → rgb(250, 250, 250) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px; role radio → ; aria aria-checked=true data-state=on → aria-pressed=true data-state=on; box 898,513 121×36 → 920,483 112×36
- range-item-off: width 130px → 121.9px; border-radius 8px 0px 0px 8px → 10px 0px 0px 10px; padding 0px 16px → 1px 16px; gap 8px → 4px; border-top 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-right 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-bottom 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); border-left 1px solid rgba(255, 255, 255, 0.15) → 1px solid rgb(115, 115, 115); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px → none; role radio → ; aria aria-checked=false data-state=off → aria-pressed=false data-state=off; box 768,513 130×36 → 798,483 122×36

### range-7-days-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 7 days"; description "Total for the last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip ""

### range-keyboard-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 6","Jun 9","Jun 12","Jun 15","Jun 18","Jun 21","Jun 24","Jun 27","Jun 30"]; tooltip ""
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip ""
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip ""

### chart-tooltip-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 9","Apr 16","Apr 24","May 1","May 8","May 15","May 23","May 31","Jun 7","Jun 14","Jun 21","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN before: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 1","Apr 6","Apr 11","Apr 16","Apr 21","Apr 26","May 1","May 6","May 11","May 16","May 21","May 26","May 31","Jun 5","Jun 10","Jun 15","Jun 20","Jun 25","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN after: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 9","Apr 17","Apr 25","May 3","May 11","May 19","May 27","Jun 4","Jun 12","Jun 20","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"

### chart-tooltip-gallery-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 7","Apr 15","Apr 23","May 1","May 9","May 17","May 26","Jun 3","Jun 11","Jun 19","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN before: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 4","Apr 9","Apr 15","Apr 21","Apr 27","May 3","May 8","May 14","May 20","May 26","Jun 1","Jun 6","Jun 12","Jun 18","Jun 24","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"
- RemixCN after: focus on body; description "Total for the last 3 months"; range "Last 3 months"; labels ["Apr 8","Apr 17","Apr 26","May 5","May 14","May 23","Jun 1","Jun 10","Jun 19","Jun 30"]; tooltip "May 25 Mobile 250 Desktop 201"

### chart-tooltip-30-days-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 30 days"; description "Total for the last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 6","Jun 9","Jun 12","Jun 15","Jun 18","Jun 21","Jun 24","Jun 27","Jun 30"]; tooltip "Jun 18 Mobile 170 Desktop 107"
- RemixCN before: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["May 31","Jun 2","Jun 4","Jun 6","Jun 8","Jun 10","Jun 12","Jun 14","Jun 16","Jun 18","Jun 20","Jun 22","Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip "Jun 18 Mobile 170 Desktop 107"
- RemixCN after: focus on button[toggle-group-item] "Last 30 days"; description "Total for the last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 5","Jun 8","Jun 11","Jun 14","Jun 17","Jun 20","Jun 23","Jun 26","Jun 30"]; tooltip "Jun 18 Mobile 170 Desktop 107"

### chart-tooltip-7-days-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=radio][toggle-group-item] "Last 7 days"; description "Total for the last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"
- RemixCN before: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"
- RemixCN after: focus on button[toggle-group-item] "Last 7 days"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"

### chart-keyboard-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on svg[role=application] "Jun 24Jun 25Jun 26Jun 27Jun 28Ju"; description "Total for the last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 25 Mobile 190 Desktop 141"
- RemixCN before: focus on div[role=application][chart-surface] "Jun 23Jun 24Jun 25Jun 26Jun 27Ju"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 23","Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 25 Mobile 190 Desktop 141"
- RemixCN after: focus on div[role=application][chart-surface] "Jun 24Jun 25Jun 26Jun 27Jun 28Ju"; description "Total for the last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 25","Jun 26","Jun 27","Jun 28","Jun 29","Jun 30"]; tooltip "Jun 25 Mobile 190 Desktop 141"

### columns-menu-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "typestatustargetlimitreviewer"; items ["Type","Status","Target","Limit","Reviewer"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Section Type","Status","Target","Limit","Reviewer"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Type","Status","Target","Limit","Reviewer"]

- menu: height 170px → 150px; border-radius 8px → 10px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Columns aria-labelledby aria-orientation=vertical data-open=; box 888,452 224×170 → 911,418 224×150

### columns-menu-gallery-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "typestatustargetlimitreviewer"; items ["Type","Status","Target","Limit","Reviewer"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Section Type","Status","Target","Limit","Reviewer"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Type","Status","Target","Limit","Reviewer"]

- menu: height 170px → 101px; border-radius 8px → 10px; font-size 16px → 14px; line-height 24px → 20px; border-top 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-right 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-bottom 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); border-left 1px solid rgba(245, 255, 255, 0.1) → 1px solid rgba(245, 245, 245, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Columns aria-labelledby aria-orientation=vertical data-open=; box 794,730 224×170 → 817,894 224×101

### rows-selected-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=checkbox][checkbox] "Select row"
- RemixCN before: focus on input[checkbox] "Select Table of contents"
- RemixCN after: focus on input[checkbox] "Select Table of contents"

- checked: border-radius 4px → 8px; color rgb(23, 23, 23) → rgb(250, 250, 250); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px → none; tag button → input; role checkbox → ; aria aria-checked=true aria-label=Select row data-state=checked → aria-label=Select Cover page; box 365,208 16×16 → 365,246 16×16

### page-2-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[button] "Go to next page"; page "Page 2 of 7"
- RemixCN before: focus on a[pagination-link] "Next"; page "Page 2 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 2 of 7"

### pager-keyboard-desktop-dark

shadcn opened, RemixCN before didn't open (locator.scrollIntoViewIfNeeded: Timeout 15000ms exceeded.), RemixCN after opened

- shadcn: focus on body; page "Page 1 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 1 of 7"

### pager-keyboard-gallery-desktop-dark

shadcn opened, RemixCN before didn't open (locator.scrollIntoViewIfNeeded: Timeout 15000ms exceeded.), RemixCN after opened

- shadcn: focus on body; page "Page 1 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 1 of 7"

### row-drawer-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[drawer-trigger] "Cover page"
- RemixCN before: focus on dialog[drawer-popup] "Cover pageShowing total visitors"
- RemixCN after: focus on dialog[drawer-popup] "Cover pageShowing total visitors"

- drawer: border-radius none → 14px 0px 0px 14px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgb(10, 10, 10) → rgb(23, 23, 23); tag div → dialog; role dialog → ; aria aria-describedby aria-labelledby data-state=open → aria-describedby aria-labelledby data-open=

### row-drawer-gallery-desktop-dark

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[drawer-trigger] "Cover page"
- RemixCN before: focus on dialog[drawer-popup] "Cover pageShowing total visitors"
- RemixCN after: focus on dialog[drawer-popup] "Cover pageShowing total visitors"

- drawer: border-radius none → 14px 0px 0px 14px; font-size 16px → 14px; line-height 24px → 20px; color rgb(255, 255, 255) → rgb(250, 250, 250); background-color rgb(10, 10, 10) → rgb(23, 23, 23); tag div → dialog; role dialog → ; aria aria-describedby aria-labelledby data-state=open → aria-describedby aria-labelledby data-open=

### account-menu-tablet-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "shadcnm@example.comAccountBillin"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "AMAlex Morganalex@example.comAcc"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Alex Morganalex@example.comAccou"; items ["Account","Billing","Notifications","Log out"]

- menu: width 256px → 224px; height 201.5px → 184.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-labelledby aria-orientation=vertical data-open=; box 276,807 256×202 → 276,824 224×185
- menu-item: width 246px → 214px; height 32px → 28px; border-radius 6px → 8px; padding 6px 8px → 4px 6px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → button; box 281,867 246×32 → 281,882 214×28
- menu-avatar: font-size 14px → 12px; line-height 20px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 285,819 32×32 → 285,835 32×32

### account-menu-enter-tablet-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on button[role=menuitem][dropdown-menu-item] "Account"; items ["Account","Billing","Notifications","Log out"]

### sidebar-sheet-tablet-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[sidebar-trigger] "Toggle Sidebar"
- RemixCN before: focus on button[sidebar-trigger] "Toggle Sidebar"
- RemixCN after: focus on button[sidebar-trigger] "Toggle Sidebar"

### range-select-open-tablet-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=option][select-item] "Last 3 months"; options ["Last 3 months","Last 30 days","Last 7 days"]
- RemixCN before: focus on button[role=combobox][select-trigger] "Time range"; options ["Last 3 months","Last 30 days","Last 7 days"]
- RemixCN after: focus on button[role=combobox][select-trigger] "Time range"; options ["Last 3 months","Last 30 days","Last 7 days"]

- option: width 149.3px → 158px; border-radius 10px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-labelledby aria-selected=false data-state=unchecked → aria-selected=false; box 565,689 149×32 → 570,704 158×32

### range-select-30-days-tablet-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=combobox][select-trigger] "Select a value"; description "Last 3 months"; range "Last 30 days"; labels ["Jun 5","Jun 11","Jun 17","Jun 23","Jun 30"]; tooltip ""
- RemixCN before: focus on button[role=combobox][select-trigger] "Time range"; description "Last 30 days"; range "Last 30 days"; labels ["Jun 2","Jun 6","Jun 10","Jun 14","Jun 18","Jun 22","Jun 26","Jun 30"]; tooltip ""
- RemixCN after: focus on button[role=combobox][select-trigger] "Time range"; description "Last 30 days"; range "Last 30 days"; labels ["Jun 4","Jun 10","Jun 16","Jun 22","Jun 30"]; tooltip ""

### columns-menu-tablet-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "typestatustargetlimitreviewer"; items ["Type","Status","Target","Limit","Reviewer"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Section Type","Status","Target","Limit","Reviewer"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Type","Status","Target","Limit","Reviewer"]

- menu: height 170px → 150px; border-radius 8px → 10px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Columns aria-labelledby aria-orientation=vertical data-open=; box 474,560 224×170 → 480,530 224×150

### account-menu-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "shadcnm@example.comAccountBillin"; items ["Account","Billing","Notifications","Log out"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "AMAlex Morganalex@example.comAcc"; items ["Account","Billing","Notifications","Log out"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Alex Morganalex@example.comAccou"; items ["Account","Billing","Notifications","Log out"]

- menu: width 271px → 224px; height 201.5px → 184.5px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-labelledby aria-orientation=vertical data-open=; box 8,583 271×202 → 55,600 224×185
- menu-item: width 261px → 214px; height 32px → 28px; border-radius 6px → 8px; padding 6px 8px → 4px 6px; gap 8px → 6px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → button; box 13,643 261×32 → 60,658 214×28
- menu-avatar: font-size 14px → 12px; line-height 20px → 16px; color rgb(0, 0, 0) → rgb(10, 10, 10); box 17,595 32×32 → 64,611 32×32

### sidebar-sheet-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[sidebar-menu-button] "Quick Create"
- RemixCN before: focus on a[sidebar-menu-button] "Acme Inc."
- RemixCN after: focus on a[sidebar-menu-button] "Acme Inc."

### range-select-open-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=option][select-item] "Last 7 days"; options ["Last 3 months","Last 30 days","Last 7 days"]
- RemixCN before: focus on button[role=combobox][select-trigger] "Time range"; options ["Last 3 months","Last 30 days","Last 7 days"]
- RemixCN after: focus on button[role=combobox][select-trigger] "Time range"; options ["Last 3 months","Last 30 days","Last 7 days"]

- option: width 149.3px → 158px; border-radius 10px → 8px; color rgb(0, 0, 0) → rgb(10, 10, 10); aria aria-labelledby aria-selected=false data-state=unchecked → aria-selected=false; box 195,251 149×32 → 200,468 158×32

### range-select-30-days-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=combobox][select-trigger] "Select a value"; description "Last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 9","Jun 15","Jun 22","Jun 30"]; tooltip ""
- RemixCN before: focus on button[role=combobox][select-trigger] "Time range"; description "Last 30 days"; range "Last 30 days"; labels ["Jun 1","Jun 5","Jun 10","Jun 15","Jun 20","Jun 25","Jun 30"]; tooltip ""
- RemixCN after: focus on button[role=combobox][select-trigger] "Time range"; description "Last 30 days"; range "Last 30 days"; labels ["Jun 7","Jun 14","Jun 21","Jun 30"]; tooltip ""

### range-select-keyboard-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[role=combobox][select-trigger] "Select a value"; description "Last 3 months"; range "Last 30 days"; labels ["Jun 3","Jun 9","Jun 15","Jun 22","Jun 30"]; tooltip ""
- RemixCN before: focus on button[role=combobox][select-trigger] "Time range"; description "Last 30 days"; range "Last 30 days"; labels ["Jun 1","Jun 5","Jun 10","Jun 15","Jun 20","Jun 25","Jun 30"]; tooltip ""
- RemixCN after: focus on button[role=combobox][select-trigger] "Time range"; description "Last 30 days"; range "Last 30 days"; labels ["Jun 7","Jun 14","Jun 21","Jun 30"]; tooltip ""

### chart-tooltip-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on body; description "Last 3 months"; range "Last 7 days"; labels ["Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"
- RemixCN before: focus on body; description "Last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"
- RemixCN after: focus on body; description "Last 7 days"; range "Last 7 days"; labels ["Jun 24","Jun 26","Jun 28","Jun 30"]; tooltip "Jun 27 Mobile 490 Desktop 448"

### columns-menu-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on div[role=menu][dropdown-menu-content] "typestatustargetlimitreviewer"; items ["Type","Status","Target","Limit","Reviewer"]
- RemixCN before: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Section Type","Status","Target","Limit","Reviewer"]
- RemixCN after: focus on div[role=menu][dropdown-menu-content] "Columns"; items ["Type","Status","Target","Limit","Reviewer"]

- menu: height 170px → 150px; border-radius 8px → 10px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); border-top 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-right 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-bottom 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); border-left 1px solid rgb(229, 229, 229) → 1px solid rgba(10, 10, 10, 0.1); box-shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px → rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px; aria aria-labelledby aria-orientation=vertical data-state=open → aria-label=Columns aria-labelledby aria-orientation=vertical data-open=; box 104,470 224×170 → 110,440 224×150

### page-2-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[button] "Go to next page"; page "Page 2 of 7"
- RemixCN before: focus on a[pagination-link] "Next"; page "Page 2 of 7"
- RemixCN after: focus on button[button] "Go to next page"; page "Page 2 of 7"

### row-drawer-phone-light

shadcn opened, RemixCN before opened, RemixCN after opened

- shadcn: focus on button[drawer-trigger] "Cover page"
- RemixCN before: focus on dialog[drawer-popup] "Cover pageShowing total visitors"
- RemixCN after: focus on dialog[drawer-popup] "Cover pageShowing total visitors"

- drawer: height 513px → 465px; border-radius 10px 10px 0px 0px → 14px 14px 0px 0px; font-size 16px → 14px; line-height 24px → 20px; color rgb(0, 0, 0) → rgb(10, 10, 10); tag div → dialog; role dialog → ; aria aria-describedby aria-labelledby data-state=open → aria-describedby aria-labelledby data-open=; box 0,331 390×513 → 0,379 390×465
