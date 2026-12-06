# The #410 block sweep

Every block's page against shadcn's live New York v4 view, on [main at e41a89e9](https://github.com/janhesters/remixcn/commit/e41a89e9) and on this PR's code at [bacf3bec](https://github.com/janhesters/remixcn/commit/bacf3bec). Both sides' clocks read 2026-10-08 12:00, the day RemixCN's previews call today (`blockToday`), so a calendar opens on the same month on both. `bun run parity:blocks-sweep` measures the first visible part of each data-slot and each calendar's month and today. The last column compares RemixCN's two snapshots value by value. [The component sweep](../component-parity/sweep-410.md#blocks) sums it up.

## dashboard-01

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 1616 / 1528 | no | none / none | sidebar-menu 6/5, sidebar-menu-button 14/15, sidebar-menu-action 0/3, card 5/4, table-head 9/19, table-cell 90/80 | 102 | none |
| desktop-dark | 1616 / 1528 | no | none / none | sidebar-menu 6/5, sidebar-menu-button 14/15, sidebar-menu-action 0/3, card 5/4, table-head 9/19, table-cell 90/80 | 84 | none |
| tablet-light | 2012 / 1906 | no | none / none | sidebar-menu 6/5, sidebar-menu-button 14/15, sidebar-menu-action 0/3, card 5/4, table-head 9/19, table-cell 90/80 | 81 | none |
| tablet-dark | 2012 / 1906 | no | none / none | sidebar-menu 6/5, sidebar-menu-button 14/15, sidebar-menu-action 0/3, card 5/4, table-head 9/19, table-cell 90/80 | 64 | none |
| phone-light | 1956 / 1850 | no | none / none | card 5/4, table-head 9/19, table-cell 90/80 | 68 | none |
| phone-dark | 1956 / 1850 | no | none / none | card 5/4, table-head 9/19, table-cell 90/80 | 61 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | height | `1615.5px` | `1527.5px` |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | height | `48px` | `52px` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | height | `672px` | `668px` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | height | `32px` | `36px` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | height | `32px` | `36px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | height | `1599.5px` | `1511.5px` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-inset | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | height | `184px` | `173px` |
| card | padding | `24px 0px` | `16px 0px 0px` |
| card | gap | `24px` | `16px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| card-header | height | `64px` | `60px` |
| card-header | border-radius | `0px` | `14px 14px 0px 0px` |
| card-header | padding | `0px 24px` | `0px 16px` |
| card-header | gap | `8px` | `4px` |
| card-header | font-size | `16px` | `14px` |
| card-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-title | width | `326px` | `346.95px` |
| card-title | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-description | width | `326px` | `346.95px` |
| card-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-footer | height | `46px` | `79px` |
| card-footer | padding | `0px 24px` | `16px` |
| card-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-footer | background-color | `rgba(0, 0, 0, 0)` | `rgba(245, 245, 245, 0.5)` |
| card-footer | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| button | border-radius | `8px` | `10px` |
| button | padding | `0px` | `4px 0px` |
| button | gap | `8px` | `normal` |
| button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| button | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `none` |
| badge | width | `76px` | `75.05px` |
| badge | height | `22px` | `20px` |
| badge | border-radius | `3.35544e+07px` | `999px` |
| badge | padding | `2px 8px` | `0px 8px` |
| badge | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| tabs-list | width | `521px` | `474.31px` |
| tabs-list | height | `36px` | `32px` |
| tabs-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| tabs-trigger | width | `68px` | `58.36px` |
| tabs-trigger | height | `29px` | `26px` |
| tabs-trigger | padding | `4px 8px` | `2px 6px` |
| tabs-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| tabs-trigger | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` |
| toggle-group | width | `361px` | `338.94px` |
| toggle-group | border-radius | `8px` | `10px` |
| toggle-group | font-size | `16px` | `14px` |
| toggle-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| toggle-group | box-shadow | `none` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| toggle-group-item | width | `130px` | `121.94px` |
| toggle-group-item | border-radius | `8px 0px 0px 8px` | `10px 0px 0px 10px` |
| toggle-group-item | padding | `0px 16px` | `1px 16px` |
| toggle-group-item | gap | `8px` | `4px` |
| toggle-group-item | color | `rgb(23, 23, 23)` | `rgb(10, 10, 10)` |
| toggle-group-item | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| toggle-group-item | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `rgb(10, 10, 10) 0px -2px 0px 0px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| select-trigger | padding | `8px 12px` | `4px 8px 4px 10px` |
| select-trigger | gap | `8px` | `6px` |
| select-trigger | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| select-trigger | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| select-trigger | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| checkbox | border-radius | `4px` | `8px` |
| checkbox | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| checkbox | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| checkbox | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `none` |
| table | width | `1011px` | `990.66px` |
| table | height | `569.5px` | `529.5px` |
| table | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| table-head | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| table-cell | height | `53px` | `48.5px` |
| table-cell | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| chart | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## login-01

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 53 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 43 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 53 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 43 | none |
| phone-light | 844 / 844 | no | none / none | none | 54 | none |
| phone-dark | 844 / 844 | no | none / none | none | 44 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| card | height | `426.25px` | `396.25px` |
| card | padding | `24px 0px` | `16px 0px` |
| card | gap | `24px` | `16px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `none` |
| card-header | height | `44px` | `46px` |
| card-header | border-radius | `0px` | `14px 14px 0px 0px` |
| card-header | padding | `0px 24px` | `0px 16px` |
| card-header | gap | `8px` | `4px` |
| card-header | font-size | `16px` | `14px` |
| card-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-title | width | `334px` | `350px` |
| card-title | height | `16px` | `22px` |
| card-title | font-weight | `600` | `500` |
| card-title | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-description | width | `334px` | `350px` |
| card-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| card-content | height | `308.25px` | `300.25px` |
| card-content | padding | `0px 24px` | `0px 16px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field | width | `334px` | `350px` |
| field | font-size | `16px` | `14px` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | width | `334px` | `350px` |
| field-group | height | `308.25px` | `300.25px` |
| field-group | font-size | `16px` | `14px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | width | `334px` | `350px` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | width | `334px` | `350px` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| input | width | `334px` | `350px` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | width | `334px` | `350px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## login-02

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 22 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 21 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 22 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 21 | none |
| phone-light | 844 / 844 | no | none / none | none | 22 | none |
| phone-dark | 844 / 844 | no | none / none | none | 21 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `320px` | `101.41px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | height | `440.25px` | `432.25px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## login-03

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 59 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 51 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 59 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 51 | none |
| phone-light | 844 / 844 | no | none / none | none | 59 | none |
| phone-dark | 844 / 844 | no | none / none | none | 51 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `334px` | `116.41px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| card | height | `534.25px` | `494.25px` |
| card | padding | `24px 0px` | `16px 0px` |
| card | gap | `24px` | `16px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `none` |
| card-header | height | `56px` | `52px` |
| card-header | border-radius | `0px` | `14px 14px 0px 0px` |
| card-header | padding | `0px 24px` | `0px 16px` |
| card-header | gap | `8px` | `4px` |
| card-header | font-size | `16px` | `14px` |
| card-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-title | width | `334px` | `350px` |
| card-title | font-weight | `600` | `500` |
| card-title | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-description | width | `334px` | `350px` |
| card-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| card-content | height | `404.25px` | `392.25px` |
| card-content | padding | `0px 24px` | `0px 16px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field | width | `334px` | `350px` |
| field | height | `84px` | `76px` |
| field | font-size | `16px` | `14px` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | width | `334px` | `350px` |
| field-group | height | `404.25px` | `392.25px` |
| field-group | font-size | `16px` | `14px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | width | `334px` | `350px` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | width | `334px` | `350px` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | width | `334px` | `350px` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | width | `334px` | `350px` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | width | `334px` | `350px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 12px` | `4px 10px 4px 8px` |
| button | gap | `8px` | `6px` |
| button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| button | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `none` |

## login-04

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 37 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 30 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 37 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 30 | none |
| phone-light | 844 / 844 | no | none / none | none | 37 | none |
| phone-dark | 844 / 844 | no | none / none | none | 30 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `383px` | `132.91px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| card | height | `530.25px` | `518.25px` |
| card | gap | `24px` | `0px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `none` |
| card-content | height | `528.25px` | `516.25px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field | font-size | `16px` | `14px` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | height | `464.25px` | `452.25px` |
| field-group | font-size | `16px` | `14px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## login-05

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 23 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 22 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 23 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 22 | none |
| phone-light | 844 / 844 | no | none / none | none | 23 | none |
| phone-dark | 844 / 844 | no | none / none | none | 22 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `384px` | `176.22px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | height | `352.25px` | `344.25px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | width | `208px` | `198.05px` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## sidebar-01

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 25/26 | 33 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 25/26 | 22 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 25/26 | 33 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 25/26 | 22 | none |
| phone-light | 1592 / 1592 | no | none / none | none | 13 | none |
| phone-dark | 1592 / 1592 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | height | `32px` | `48px` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-radius | `8px` | `10px` |
| sidebar-input | padding | `4px 12px 4px 32px` | `4px 10px 4px 32px` |
| sidebar-input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| sidebar-input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |

## sidebar-02

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 1616 / 1616 | no | none / none | sidebar-group-label 5/0, sidebar-menu-button 26/27 | 32 | none |
| desktop-dark | 1616 / 1616 | no | none / none | sidebar-group-label 5/0, sidebar-menu-button 26/27 | 22 | none |
| tablet-light | 1616 / 1616 | no | none / none | sidebar-group-label 5/0, sidebar-menu-button 26/27 | 32 | none |
| tablet-dark | 1616 / 1616 | no | none / none | sidebar-group-label 5/0, sidebar-menu-button 26/27 | 22 | none |
| phone-light | 1616 / 1616 | no | none / none | none | 14 | none |
| phone-dark | 1616 / 1616 | no | none / none | none | 12 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | height | `32px` | `48px` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-radius | `8px` | `10px` |
| sidebar-input | padding | `4px 12px 4px 32px` | `4px 10px 4px 32px` |
| sidebar-input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| sidebar-input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | height | `63px` | `16px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |

## sidebar-03

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | separator 0/1 | 25 | none |
| desktop-dark | 800 / 800 | no | none / none | separator 0/1 | 14 | none |
| tablet-light | 1024 / 1024 | no | none / none | separator 0/1 | 25 | none |
| tablet-dark | 1024 / 1024 | no | none / none | separator 0/1 | 14 | none |
| phone-light | 1592 / 1592 | no | none / none | separator 0/1 | 11 | none |
| phone-dark | 1592 / 1592 | no | none / none | separator 0/1 | 9 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## sidebar-04

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 26 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 16 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 26 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 16 | none |
| phone-light | 1576 / 1576 | no | none / none | none | 13 | none |
| phone-dark | 1576 / 1576 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |

## sidebar-05

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 1/6, sidebar-menu-sub-button 12/26 | 32 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 1/6, sidebar-menu-sub-button 12/26 | 21 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 1/6, sidebar-menu-sub-button 12/26 | 32 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 1/6, sidebar-menu-sub-button 12/26 | 21 | none |
| phone-light | 1592 / 1592 | no | none / none | none | 13 | none |
| phone-dark | 1592 / 1592 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-radius | `8px` | `10px` |
| sidebar-input | padding | `4px 12px 4px 32px` | `4px 10px 4px 32px` |
| sidebar-input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| sidebar-input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |

## sidebar-06

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 1/5 | 64 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 1/5 | 47 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 1/5 | 64 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 1/5 | 47 | none |
| phone-light | 1592 / 1592 | no | none / none | none | 13 | none |
| phone-dark | 1592 / 1592 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | height | `528px` | `540.75px` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | height | `208px` | `195.25px` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | width | `197px` | `205px` |
| sidebar-input | border-radius | `8px` | `10px` |
| sidebar-input | padding | `4px 12px` | `4px 10px` |
| sidebar-input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| sidebar-input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| card | height | `184px` | `171.25px` |
| card | padding | `16px 0px` | `12px 0px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| card-header | height | `68px` | `63.25px` |
| card-header | border-radius | `0px` | `14px 14px 0px 0px` |
| card-header | padding | `0px 16px` | `0px 12px` |
| card-header | gap | `8px` | `4px` |
| card-header | font-size | `16px` | `14px` |
| card-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-title | width | `197px` | `205px` |
| card-title | height | `20px` | `19.25px` |
| card-title | font-weight | `600` | `500` |
| card-title | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-description | width | `197px` | `205px` |
| card-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| card-content | padding | `0px 16px` | `0px 12px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| button | width | `197px` | `205px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `0px 12px` | `4px 10px` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| button | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |

## sidebar-07

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 4/10, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/3 | 33 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 4/10, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/3 | 19 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 4/10, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/3 | 33 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 4/10, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/3 | 19 | none |
| phone-light | 1576 / 1576 | no | none / none | none | 13 | none |
| phone-dark | 1576 / 1576 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | height | `32px` | `48px` |
| sidebar-menu-button | padding | `8px 32px 8px 8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | border-radius | `10px` | `9999px` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## sidebar-08

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7 | 32 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7 | 19 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7 | 32 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7 | 19 | none |
| phone-light | 1576 / 1576 | no | none / none | none | 13 | none |
| phone-dark | 1576 / 1576 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-inset | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | border-radius | `10px` | `9999px` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## sidebar-09

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 1613 / 1613 | no | none / none | sidebar-menu-button 6/7 | 30 | none |
| desktop-dark | 1613 / 1613 | no | none / none | sidebar-menu-button 6/7 | 19 | none |
| tablet-light | 1613 / 1613 | no | none / none | sidebar-menu-button 6/7 | 30 | none |
| tablet-dark | 1613 / 1613 | no | none / none | sidebar-menu-button 6/7 | 19 | none |
| phone-light | 1613 / 1613 | no | none / none | none | 13 | none |
| phone-dark | 1613 / 1613 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-radius | `8px` | `10px` |
| sidebar-input | padding | `4px 12px` | `4px 10px` |
| sidebar-input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| sidebar-input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `138px` | `128.73px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `138px` | `128.73px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `69px` | `68.48px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `35px` | `34.25px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## sidebar-10

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 39/40, sidebar-menu-sub-button 0/15, sidebar-menu-action 5/20, button 1/2 | 34 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 39/40, sidebar-menu-sub-button 0/15, sidebar-menu-action 5/20, button 1/2 | 23 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 39/40, sidebar-menu-sub-button 0/15, sidebar-menu-action 5/20, button 1/2 | 34 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 39/40, sidebar-menu-sub-button 0/15, sidebar-menu-action 5/20, button 1/2 | 23 | none |
| phone-light | 844 / 844 | no | none / none | button 1/2 | 27 | none |
| phone-dark | 844 / 844 | no | none / none | button 1/2 | 20 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | width | `239px` | `122.36px` |
| sidebar-menu-button | padding | `8px` | `6px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-action | width | `20px` | `24px` |
| sidebar-menu-action | height | `20px` | `24px` |
| sidebar-menu-action | font-size | `14px` | `16px` |
| sidebar-menu-action | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `240px` | `231.64px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `240px` | `231.64px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `240px` | `231.64px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| button | padding | `0px` | `4px 0px` |
| button | gap | `8px` | `normal` |
| button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## sidebar-11

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 27 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 16 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 27 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 16 | none |
| phone-light | 1592 / 1592 | no | none / none | none | 13 | none |
| phone-dark | 1592 / 1592 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 32px 6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-badge | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `225px` | `199.89px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `225px` | `199.89px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `81px` | `76.28px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `65px` | `60.7px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |

## sidebar-12

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 886 / 886 | no | October 2026, today 8 / October 2026, today 8 | sidebar-menu 3/5, sidebar-menu-button 4/10 | 34 | none |
| desktop-dark | 886 / 886 | no | October 2026, today 8 / October 2026, today 8 | sidebar-menu 3/5, sidebar-menu-button 4/10 | 21 | none |
| tablet-light | 1024 / 1024 | no | October 2026, today 8 / October 2026, today 8 | sidebar-menu 3/5, sidebar-menu-button 4/10 | 34 | none |
| tablet-dark | 1024 / 1024 | no | October 2026, today 8 / October 2026, today 8 | sidebar-menu 3/5, sidebar-menu-button 4/10 | 21 | none |
| phone-light | 7560 / 7560 | no | none / none | none | 13 | none |
| phone-dark | 7560 / 7560 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | height | `311.28px` | `307.84px` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | height | `32px` | `48px` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `94px` | `84.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `94px` | `84.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `94px` | `84.84px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | border-radius | `10px` | `9999px` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| calendar | width | `255px` | `251.16px` |
| calendar | height | `295.28px` | `291.84px` |
| calendar | padding | `12px` | `8px` |
| calendar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| calendar | background-color | `rgb(255, 255, 255)` | `rgba(0, 0, 0, 0)` |

## sidebar-13

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 24 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 16 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 24 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 16 | none |
| phone-light | 844 / 844 | no | none / none | none | 8 | none |
| phone-dark | 844 / 844 | no | none / none | none | 6 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | font-size | `16px` | `14px` |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | font-size | `16px` | `14px` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | font-size | `16px` | `14px` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `209px` | `195.66px` |
| breadcrumb | font-size | `16px` | `14px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `209px` | `195.66px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `53px` | `50.59px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `122px` | `119.06px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## sidebar-14

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 26 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 15 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 26 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 15 | none |
| phone-light | 1592 / 1592 | no | none / none | none | 11 | none |
| phone-dark | 1592 / 1592 | no | none / none | none | 9 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | height | `18px` | `20px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## sidebar-15

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 1000 / 1000 | no | October 2026, today 8 / October 2026, today 8 | sidebar-group-label 5/2, sidebar-menu-button 30/32, sidebar-menu-action 5/15 | 39 | none |
| desktop-dark | 1000 / 1000 | no | October 2026, today 8 / October 2026, today 8 | sidebar-group-label 5/2, sidebar-menu-button 30/32, sidebar-menu-action 5/15 | 25 | none |
| tablet-light | 1224 / 1224 | no | none / none | sidebar-menu-button 26/27, sidebar-menu-action 5/15 | 31 | none |
| tablet-dark | 1224 / 1224 | no | none / none | sidebar-menu-button 26/27, sidebar-menu-action 5/15 | 20 | none |
| phone-light | 1044 / 1044 | no | none / none | none | 13 | none |
| phone-dark | 1044 / 1044 | no | none / none | none | 11 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | height | `440px` | `620px` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | width | `239px` | `122.36px` |
| sidebar-menu-button | padding | `8px` | `6px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-action | width | `20px` | `24px` |
| sidebar-menu-action | height | `20px` | `24px` |
| sidebar-menu-action | font-size | `14px` | `16px` |
| sidebar-menu-action | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | padding | `0px` | `4px 0px` |
| sidebar-trigger | gap | `8px` | `normal` |
| sidebar-trigger | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-trigger | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-rail | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `240px` | `231.64px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `240px` | `231.64px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `240px` | `231.64px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | border-radius | `10px` | `9999px` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| calendar | width | `255px` | `251.16px` |
| calendar | height | `295.28px` | `291.84px` |
| calendar | padding | `12px` | `8px` |
| calendar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| calendar | background-color | `rgb(255, 255, 255)` | `rgba(0, 0, 0, 0)` |

## sidebar-16

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7, sidebar-trigger 0/1, button 1/0 | 33 | none |
| desktop-dark | 800 / 800 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7, sidebar-trigger 0/1, button 1/0 | 21 | none |
| tablet-light | 1024 / 1024 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7, sidebar-trigger 0/1, button 1/0 | 33 | none |
| tablet-dark | 1024 / 1024 | no | none / none | sidebar-menu-button 11/12, sidebar-menu-sub-button 3/14, sidebar-menu-action 0/7, sidebar-trigger 0/1, button 1/0 | 21 | none |
| phone-light | 1585 / 1585 | no | none / none | sidebar-trigger 0/1, button 1/0 | 9 | none |
| phone-dark | 1585 / 1585 | no | none / none | sidebar-trigger 0/1, button 1/0 | 10 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| sidebar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-footer | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-group-label | gap | `normal` | `8px` |
| sidebar-group-label | color | `rgba(0, 0, 0, 0.7)` | `rgba(10, 10, 10, 0.7)` |
| sidebar-menu | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-button | padding | `8px` | `6px 8px` |
| sidebar-menu-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-menu-sub-button | padding | `0px 8px` | `4px 8px` |
| sidebar-menu-sub-button | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | width | `233px` | `221px` |
| sidebar-input | border-radius | `8px` | `10px` |
| sidebar-input | padding | `4px 12px 4px 28px` | `4px 10px 4px 28px` |
| sidebar-input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| sidebar-input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| sidebar-input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px` | `none` |
| sidebar-inset | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb | width | `263px` | `247.84px` |
| breadcrumb | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| breadcrumb-list | width | `263px` | `247.84px` |
| breadcrumb-list | gap | `10px` | `6px` |
| breadcrumb-list | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-link | width | `139px` | `134.67px` |
| breadcrumb-link | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| breadcrumb-page | width | `90px` | `87.17px` |
| breadcrumb-page | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | height | `56px` | `16px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| avatar | border-radius | `10px` | `9999px` |
| avatar | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |

## signup-01

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 836 / 800 | no | none / none | none | 54 | none |
| desktop-dark | 836 / 800 | no | none / none | none | 44 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 54 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 44 | none |
| phone-light | 844 / 844 | no | none / none | none | 53 | none |
| phone-dark | 844 / 844 | no | none / none | none | 43 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| card | height | `756px` | `706px` |
| card | padding | `24px 0px` | `16px 0px` |
| card | gap | `24px` | `16px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `none` |
| card-header | height | `64px` | `46px` |
| card-header | border-radius | `0px` | `14px 14px 0px 0px` |
| card-header | padding | `0px 24px` | `0px 16px` |
| card-header | gap | `8px` | `4px` |
| card-header | font-size | `16px` | `14px` |
| card-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-title | width | `334px` | `350px` |
| card-title | height | `16px` | `22px` |
| card-title | font-weight | `600` | `500` |
| card-title | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-description | width | `334px` | `350px` |
| card-description | height | `40px` | `20px` |
| card-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| card-content | height | `618px` | `610px` |
| card-content | padding | `0px 24px` | `0px 16px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field | width | `334px` | `350px` |
| field | font-size | `16px` | `14px` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | width | `334px` | `350px` |
| field-group | height | `618px` | `610px` |
| field-group | font-size | `16px` | `14px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | width | `334px` | `350px` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | width | `334px` | `350px` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| input | width | `334px` | `350px` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | width | `334px` | `350px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## signup-02

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 870 / 862 | no | none / none | none | 22 | none |
| desktop-dark | 870 / 862 | no | none / none | none | 21 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 22 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 21 | none |
| phone-light | 844 / 844 | no | none / none | none | 22 | none |
| phone-dark | 844 / 844 | no | none / none | none | 21 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `320px` | `101.41px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | height | `750px` | `742px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## signup-03

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 51 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 41 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 51 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 41 | none |
| phone-light | 844 / 844 | no | none / none | none | 52 | none |
| phone-dark | 844 / 844 | no | none / none | none | 42 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| card | height | `517.75px` | `485.75px` |
| card | padding | `24px 0px` | `16px 0px` |
| card | gap | `24px` | `16px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `none` |
| card-header | height | `56px` | `52px` |
| card-header | border-radius | `0px` | `14px 14px 0px 0px` |
| card-header | padding | `0px 24px` | `0px 16px` |
| card-header | gap | `8px` | `4px` |
| card-header | font-size | `16px` | `14px` |
| card-header | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-title | width | `334px` | `350px` |
| card-title | font-weight | `600` | `500` |
| card-title | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card-description | width | `334px` | `350px` |
| card-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| card-content | height | `387.75px` | `383.75px` |
| card-content | padding | `0px 24px` | `0px 16px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field | width | `334px` | `350px` |
| field | font-size | `16px` | `14px` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | width | `334px` | `350px` |
| field-group | height | `387.75px` | `383.75px` |
| field-group | font-size | `16px` | `14px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | width | `334px` | `350px` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | width | `334px` | `350px` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| input | width | `334px` | `350px` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | width | `334px` | `350px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## signup-04

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 37 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 30 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 37 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 30 | none |
| phone-light | 844 / 844 | no | none / none | none | 37 | none |
| phone-dark | 844 / 844 | no | none / none | none | 30 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `383px` | `132.91px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| card | height | `612.5px` | `604.5px` |
| card | gap | `24px` | `0px` |
| card | font-size | `16px` | `14px` |
| card | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| card | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgba(10, 10, 10, 0.1)` |
| card | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | `none` |
| card-content | height | `610.5px` | `602.5px` |
| card-content | font-size | `16px` | `14px` |
| card-content | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field | font-size | `16px` | `14px` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | height | `546.5px` | `538.5px` |
| field-group | font-size | `16px` | `14px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |

## signup-05

| Window and theme | Page height, shadcn / RemixCN | Scrolls sideways | Calendars, shadcn / RemixCN | Slots that differ in count | Values that differ from shadcn | RemixCN values that changed in this PR |
| --- | --- | --- | --- | --- | --- | --- |
| desktop-light | 800 / 800 | no | none / none | none | 23 | none |
| desktop-dark | 800 / 800 | no | none / none | none | 22 | none |
| tablet-light | 1024 / 1024 | no | none / none | none | 23 | none |
| tablet-dark | 1024 / 1024 | no | none / none | none | 22 | none |
| phone-light | 844 / 844 | no | none / none | none | 23 | none |
| phone-dark | 844 / 844 | no | none / none | none | 22 | none |

At 1280×800 in light, the first visible part of each slot:

| Slot | Property | shadcn | RemixCN |
| --- | --- | --- | --- |
| separator | width | `384px` | `176.22px` |
| separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| separator | background-color | `rgb(229, 229, 229)` | `rgba(0, 0, 0, 0)` |
| separator | border-top | `none` | `1px solid rgb(229, 229, 229)` |
| field | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-group | height | `352.25px` | `344.25px` |
| field-group | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-label | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| field-description | width | `216px` | `208.59px` |
| field-description | color | `rgb(115, 115, 115)` | `rgb(110, 111, 111)` |
| field-separator | gap | `normal` | `8px` |
| field-separator | color | `rgb(0, 0, 0)` | `rgb(110, 111, 111)` |
| input | border-radius | `8px` | `10px` |
| input | padding | `4px 12px` | `4px 10px` |
| input | color | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` |
| input | border-top | `1px solid rgb(229, 229, 229)` | `1px solid rgb(134, 134, 134)` |
| input | box-shadow | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` | `rgba(0, 0, 0, 0.05) 0px 1px 2px 0px` |
| button | height | `36px` | `32px` |
| button | border-radius | `8px` | `10px` |
| button | padding | `8px 16px` | `4px 10px` |
| button | gap | `8px` | `6px` |
| button | background-color | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` |
| button | border-top | `none` | `1px solid rgba(0, 0, 0, 0)` |
