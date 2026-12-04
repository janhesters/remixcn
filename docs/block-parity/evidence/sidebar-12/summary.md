# Sidebar 12: shadcn against RemixCN after

Chromium 156.0.8078.4 (shadcn) and 156.0.8078.4 (RemixCN). Colors as painted sRGB; font families left out.

## standalone-desktop-light

Focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: Toggle Sidebar → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, userMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 68.54000297704144ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 68.54000297704144ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, nextMonthMotion:

- shadcn: ["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"shadcnm@example.comOctober 2026SuMoTuWeT\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.310886554644057ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.310886554644057ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition translate 200ms linear","div[sidebar-inner] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"My Calendars\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Favorites\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Other\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 44.246384026872114ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, pointer, keyboardEnter, keyboardSpace, allOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | calendars | value | ["Personal: on","Work: on","Family: off"] | ["Personal: on (aria-pressed=true)","Work: on (aria-pressed=true)","Family: off (aria-pressed=false)"] |
| behavior | calendarAtRest | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-12"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-12","focus":"body \"AMAlex Morganalex@example.comAMAlex Morg\""} |
| behavior | weekdays | value | ["Su","Mo","Tu","We","Th","Fr","Sa"] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | shadcnm@example.com | AMAlex Morganalex@example.com |
| behavior | userImage | value | true | false |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | itemHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | userHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | dayPointerHover | value | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)","cursor":"auto"} | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)","cursor":"auto"} |
| behavior | dayPointer.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | dayKeyboard | value | {"startsOn":"page start","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button[sidebar-menu-button] \"New Calendar\""}} | {"startsOn":"page start","tabsToReachADay":6,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(23, 23, 23)","color":"rgb(250, 250, 250)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | nextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | nextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | nextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | monthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | pointerFocus | value | button[sidebar-group-label] "My Calendars" | summary[sidebar-group-label] "My Calendars" |
| behavior | labelFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | toggle | value | ["Personal: on","Work: on","Family: off"] | ["Personal: off (aria-pressed=false)","Work: on (aria-pressed=true)","Family: on (aria-pressed=true)"] |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":55,"page":0,"lastControlInView":false},"atEnd":{"scroller":55,"scrollerMax":55,"page":86,"lastControlInView":true},"afterExtraTurn":{"scroller":55,"scrollerMax":55,"page":86,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":100,"page":0,"lastControlInView":false},"atEnd":{"scroller":100,"scrollerMax":100,"page":86,"lastControlInView":true},"afterExtraTurn":{"scroller":100,"scrollerMax":100,"page":86,"lastControlInView":true}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userAvatar | border-radius | 10px | 9999px |
| rest | userAvatar | cursor | default | pointer |
| rest | userAvatar | overflow | hidden | visible |
| rest | userAvatar | text-align | left | start |
| rest | userAvatarText | shown | no | yes |
| rest | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | pickerGroup | height | 311.281px | 307.844px |
| rest | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | pickerGroup | box.height | 311.28 | 307.84 |
| rest | calendar | width | 255px | 251.156px |
| rest | calendar | height | 295.281px | 291.844px |
| rest | calendar | padding | 12px | 8px |
| rest | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| rest | calendar | overflow | visible | auto |
| rest | calendar | box.width | 255 | 251.16 |
| rest | calendar | box.height | 295.28 | 291.84 |
| rest | previous | width | 32px | 33.5938px |
| rest | previous | height | 32px | 33.5938px |
| rest | previous | padding | 0px 12px | 0px |
| rest | previous | gap | 8px | normal |
| rest | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-radius | 8px | 10px |
| rest | previous | cursor | default | pointer |
| rest | previous | box.x | 12 | 8 |
| rest | previous | box.y | 84 | 80 |
| rest | previous | box.width | 32 | 33.59 |
| rest | previous | box.height | 32 | 33.59 |
| rest | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | previousIcon | cursor | default | pointer |
| rest | previousIcon | box.x | 20 | 16.8 |
| rest | previousIcon | box.y | 92 | 88.8 |
| rest | next | width | 32px | 33.5938px |
| rest | next | height | 32px | 33.5938px |
| rest | next | padding | 0px 12px | 0px |
| rest | next | gap | 8px | normal |
| rest | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-radius | 8px | 10px |
| rest | next | cursor | default | pointer |
| rest | next | box.x | 211 | 209.56 |
| rest | next | box.y | 84 | 80 |
| rest | next | box.width | 32 | 33.59 |
| rest | next | box.height | 32 | 33.59 |
| rest | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | nextIcon | cursor | default | pointer |
| rest | nextIcon | box.x | 219 | 218.36 |
| rest | nextIcon | box.y | 92 | 88.8 |
| rest | grid | display | table | flex |
| rest | grid | width | 231px | 235.156px |
| rest | grid | height | 223.281px | 226.25px |
| rest | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | grid | box.x | 12 | 8 |
| rest | grid | box.y | 132 | 129.59 |
| rest | grid | box.width | 231 | 235.16 |
| rest | grid | box.height | 223.28 | 226.25 |
| rest | weekday | width | 33px | 33.5938px |
| rest | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | weekday | overflow | visible | hidden |
| rest | weekday | box.x | 12 | 8 |
| rest | weekday | box.y | 132 | 129.59 |
| rest | week | width | 231px | 235.156px |
| rest | week | height | 33px | 33.5938px |
| rest | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | week | box.x | 12 | 8 |
| rest | week | box.y | 158.28 | 155.88 |
| rest | week | box.width | 231 | 235.16 |
| rest | outsideDay | display | block | flex |
| rest | outsideDay | width | 33px | 33.5938px |
| rest | outsideDay | height | 33px | 33.5938px |
| rest | outsideDay | gap | normal | 4px |
| rest | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | outsideDay | border-radius | 0px | 8px |
| rest | outsideDay | cursor | auto | pointer |
| rest | outsideDay | box.x | 12 | 8 |
| rest | outsideDay | box.y | 158.28 | 155.88 |
| rest | day | display | block | flex |
| rest | day | width | 33px | 33.5938px |
| rest | day | height | 33px | 33.5938px |
| rest | day | gap | normal | 4px |
| rest | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | day | border-radius | 0px | 8px |
| rest | day | cursor | auto | pointer |
| rest | day | box.y | 199.28 | 197.47 |
| rest | today | display | block | flex |
| rest | today | width | 33px | 33.5938px |
| rest | today | height | 33px | 33.5938px |
| rest | today | gap | normal | 4px |
| rest | today | font-weight | 400 | 600 |
| rest | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| rest | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| rest | today | cursor | auto | pointer |
| rest | today | box.x | 144 | 142.38 |
| rest | today | box.y | 199.28 | 197.47 |
| rest | picked | display | block | flex |
| rest | picked | width | 33px | 33.5938px |
| rest | picked | height | 33px | 33.5938px |
| rest | picked | gap | normal | 4px |
| rest | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| rest | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| rest | picked | border-radius | 0px | 8px |
| rest | picked | cursor | auto | pointer |
| rest | picked | box.x | 45 | 41.59 |
| rest | picked | box.y | 240.28 | 239.06 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 383.28 | 379.84 |
| rest | listGroup | height | 136px | 152px |
| rest | listGroup | padding | 0px 8px | 8px |
| rest | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | listGroup | box.y | 392.28 | 388.84 |
| rest | listGroup | box.height | 136 | 152 |
| rest | label | gap | normal | 8px |
| rest | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | label | cursor | default | pointer |
| rest | label | text-align | center | start |
| rest | label | box.y | 392.28 | 396.84 |
| rest | closedLabel | gap | normal | 8px |
| rest | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | closedLabel | cursor | default | pointer |
| rest | closedLabel | text-align | center | start |
| rest | closedLabel | box.y | 545.28 | 565.84 |
| rest | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | chevron | box.y | 400.28 | 404.84 |
| rest | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| rest | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | closedChevron | cursor | default | pointer |
| rest | closedChevron | text-align | center | start |
| rest | closedChevron | box.y | 553.28 | 573.84 |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | box.y | 424.28 | 428.84 |
| rest | item | padding | 8px | 6px 8px |
| rest | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | item | cursor | default | pointer |
| rest | item | text-align | left | start |
| rest | item | box.y | 424.28 | 428.84 |
| rest | box | cursor | default | pointer |
| rest | box | text-align | left | start |
| rest | box | box.y | 432.28 | 436.84 |
| rest | boxCheck | cursor | default | pointer |
| rest | boxCheck | text-align | left | start |
| rest | boxCheck | box.y | 434.28 | 438.84 |
| rest | offBox | cursor | default | pointer |
| rest | offBox | text-align | left | start |
| rest | offBox | box.y | 504.28 | 508.84 |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendar | padding | 8px | 6px 8px |
| rest | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendar | cursor | default | pointer |
| rest | newCalendar | text-align | left | start |
| rest | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendarIcon | cursor | default | pointer |
| rest | newCalendarIcon | text-align | left | start |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | caption | display | block | flex |
| rest | caption | width | 98px | 235.156px |
| rest | caption | height | 20px | 33.5938px |
| rest | caption | padding | 0px | 0px 33.6px |
| rest | caption | font-weight | 500 | 400 |
| rest | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | caption | box.x | 78.5 | 8 |
| rest | caption | box.y | 90 | 80 |
| rest | caption | box.width | 98 | 235.16 |
| rest | caption | box.height | 20 | 33.59 |
| rest | captionLabel | display | block | flex |
| rest | captionLabel | width | 98px | 39.7812px |
| rest | captionLabel | height | 20px | 24px |
| rest | captionLabel | gap | normal | 4px |
| rest | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | captionLabel | border-radius | 0px | 8px |
| rest | captionLabel | box.y | 90 | 84.8 |
| rest | captionLabel | box.width | 98 | 39.78 |
| rest | captionLabel | box.height | 20 | 24 |
| rest | captionSelect | shown | no | yes |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | wrapper | box.y | 0 | -86 |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | box.y | 0 | -86 |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | visibility | visible | hidden |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | visibility | visible | hidden |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | user | visibility | visible | hidden |
| collapsed | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userAvatar | border-radius | 10px | 9999px |
| collapsed | userAvatar | cursor | default | pointer |
| collapsed | userAvatar | overflow | hidden | visible |
| collapsed | userAvatar | text-align | left | start |
| collapsed | userAvatar | visibility | visible | hidden |
| collapsed | userAvatarText | shown | no | yes |
| collapsed | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userText | visibility | visible | hidden |
| collapsed | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userName | visibility | visible | hidden |
| collapsed | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userEmail | visibility | visible | hidden |
| collapsed | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | userChevron | visibility | visible | hidden |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | visibility | visible | hidden |
| collapsed | pickerGroup | height | 311.281px | 307.844px |
| collapsed | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | pickerGroup | visibility | visible | hidden |
| collapsed | pickerGroup | box.height | 311.28 | 307.84 |
| collapsed | calendar | width | 255px | 251.156px |
| collapsed | calendar | height | 295.281px | 291.844px |
| collapsed | calendar | padding | 12px | 8px |
| collapsed | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| collapsed | calendar | overflow | visible | auto |
| collapsed | calendar | visibility | visible | hidden |
| collapsed | calendar | box.width | 255 | 251.16 |
| collapsed | calendar | box.height | 295.28 | 291.84 |
| collapsed | previous | width | 32px | 33.5938px |
| collapsed | previous | height | 32px | 33.5938px |
| collapsed | previous | padding | 0px 12px | 0px |
| collapsed | previous | gap | 8px | normal |
| collapsed | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-radius | 8px | 10px |
| collapsed | previous | cursor | default | pointer |
| collapsed | previous | visibility | visible | hidden |
| collapsed | previous | box.x | -244 | -248 |
| collapsed | previous | box.y | 84 | 80 |
| collapsed | previous | box.width | 32 | 33.59 |
| collapsed | previous | box.height | 32 | 33.59 |
| collapsed | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | previousIcon | cursor | default | pointer |
| collapsed | previousIcon | visibility | visible | hidden |
| collapsed | previousIcon | box.x | -236 | -239.2 |
| collapsed | previousIcon | box.y | 92 | 88.8 |
| collapsed | next | width | 32px | 33.5938px |
| collapsed | next | height | 32px | 33.5938px |
| collapsed | next | padding | 0px 12px | 0px |
| collapsed | next | gap | 8px | normal |
| collapsed | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-radius | 8px | 10px |
| collapsed | next | cursor | default | pointer |
| collapsed | next | visibility | visible | hidden |
| collapsed | next | box.x | -45 | -46.44 |
| collapsed | next | box.y | 84 | 80 |
| collapsed | next | box.width | 32 | 33.59 |
| collapsed | next | box.height | 32 | 33.59 |
| collapsed | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | nextIcon | cursor | default | pointer |
| collapsed | nextIcon | visibility | visible | hidden |
| collapsed | nextIcon | box.x | -37 | -37.64 |
| collapsed | nextIcon | box.y | 92 | 88.8 |
| collapsed | grid | display | table | flex |
| collapsed | grid | width | 231px | 235.156px |
| collapsed | grid | height | 223.281px | 226.25px |
| collapsed | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | grid | visibility | visible | hidden |
| collapsed | grid | box.x | -244 | -248 |
| collapsed | grid | box.y | 132 | 129.59 |
| collapsed | grid | box.width | 231 | 235.16 |
| collapsed | grid | box.height | 223.28 | 226.25 |
| collapsed | weekday | width | 33px | 33.5938px |
| collapsed | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | weekday | overflow | visible | hidden |
| collapsed | weekday | visibility | visible | hidden |
| collapsed | weekday | box.x | -244 | -248 |
| collapsed | weekday | box.y | 132 | 129.59 |
| collapsed | week | width | 231px | 235.156px |
| collapsed | week | height | 33px | 33.5938px |
| collapsed | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | week | visibility | visible | hidden |
| collapsed | week | box.x | -244 | -248 |
| collapsed | week | box.y | 158.28 | 155.88 |
| collapsed | week | box.width | 231 | 235.16 |
| collapsed | outsideDay | display | block | flex |
| collapsed | outsideDay | width | 33px | 33.5938px |
| collapsed | outsideDay | height | 33px | 33.5938px |
| collapsed | outsideDay | gap | normal | 4px |
| collapsed | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | outsideDay | border-radius | 0px | 8px |
| collapsed | outsideDay | cursor | auto | pointer |
| collapsed | outsideDay | visibility | visible | hidden |
| collapsed | outsideDay | box.x | -244 | -248 |
| collapsed | outsideDay | box.y | 158.28 | 155.88 |
| collapsed | day | display | block | flex |
| collapsed | day | width | 33px | 33.5938px |
| collapsed | day | height | 33px | 33.5938px |
| collapsed | day | gap | normal | 4px |
| collapsed | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | day | border-radius | 0px | 8px |
| collapsed | day | cursor | auto | pointer |
| collapsed | day | visibility | visible | hidden |
| collapsed | day | box.y | 199.28 | 197.47 |
| collapsed | today | display | block | flex |
| collapsed | today | width | 33px | 33.5938px |
| collapsed | today | height | 33px | 33.5938px |
| collapsed | today | gap | normal | 4px |
| collapsed | today | font-weight | 400 | 600 |
| collapsed | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| collapsed | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| collapsed | today | cursor | auto | pointer |
| collapsed | today | visibility | visible | hidden |
| collapsed | today | box.x | -112 | -113.62 |
| collapsed | today | box.y | 199.28 | 197.47 |
| collapsed | picked | display | block | flex |
| collapsed | picked | width | 33px | 33.5938px |
| collapsed | picked | height | 33px | 33.5938px |
| collapsed | picked | gap | normal | 4px |
| collapsed | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | picked | border-radius | 0px | 8px |
| collapsed | picked | cursor | auto | pointer |
| collapsed | picked | visibility | visible | hidden |
| collapsed | picked | box.x | -211 | -214.41 |
| collapsed | picked | box.y | 240.28 | 239.06 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | visibility | visible | hidden |
| collapsed | separator | box.y | 383.28 | 379.84 |
| collapsed | listGroup | height | 136px | 152px |
| collapsed | listGroup | padding | 0px 8px | 8px |
| collapsed | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | listGroup | visibility | visible | hidden |
| collapsed | listGroup | box.y | 392.28 | 388.84 |
| collapsed | listGroup | box.height | 136 | 152 |
| collapsed | label | gap | normal | 8px |
| collapsed | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | label | cursor | default | pointer |
| collapsed | label | text-align | center | start |
| collapsed | label | visibility | visible | hidden |
| collapsed | label | box.y | 392.28 | 396.84 |
| collapsed | closedLabel | gap | normal | 8px |
| collapsed | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | closedLabel | cursor | default | pointer |
| collapsed | closedLabel | text-align | center | start |
| collapsed | closedLabel | visibility | visible | hidden |
| collapsed | closedLabel | box.y | 545.28 | 565.84 |
| collapsed | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | chevron | visibility | visible | hidden |
| collapsed | chevron | box.y | 400.28 | 404.84 |
| collapsed | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| collapsed | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | closedChevron | cursor | default | pointer |
| collapsed | closedChevron | text-align | center | start |
| collapsed | closedChevron | visibility | visible | hidden |
| collapsed | closedChevron | box.y | 553.28 | 573.84 |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | visibility | visible | hidden |
| collapsed | menu | box.y | 424.28 | 428.84 |
| collapsed | item | padding | 8px | 6px 8px |
| collapsed | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | item | cursor | default | pointer |
| collapsed | item | text-align | left | start |
| collapsed | item | visibility | visible | hidden |
| collapsed | item | box.y | 424.28 | 428.84 |
| collapsed | box | cursor | default | pointer |
| collapsed | box | text-align | left | start |
| collapsed | box | visibility | visible | hidden |
| collapsed | box | box.y | 432.28 | 436.84 |
| collapsed | boxCheck | cursor | default | pointer |
| collapsed | boxCheck | text-align | left | start |
| collapsed | boxCheck | box.y | 434.28 | 438.84 |
| collapsed | offBox | cursor | default | pointer |
| collapsed | offBox | text-align | left | start |
| collapsed | offBox | visibility | visible | hidden |
| collapsed | offBox | box.y | 504.28 | 508.84 |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | footer | visibility | visible | hidden |
| collapsed | newCalendar | padding | 8px | 6px 8px |
| collapsed | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | newCalendar | cursor | default | pointer |
| collapsed | newCalendar | text-align | left | start |
| collapsed | newCalendar | visibility | visible | hidden |
| collapsed | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | newCalendarIcon | cursor | default | pointer |
| collapsed | newCalendarIcon | text-align | left | start |
| collapsed | newCalendarIcon | visibility | visible | hidden |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | rail | background-color | rgba(246, 246, 246, 0.11) | rgba(0, 0, 0, 0) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | box.y | 0 | -86 |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | breadcrumbPage | width | 94px | 84.8438px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.width | 94 | 84.84 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | body | box.y | 64 | -22 |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | box.y | 80 | -6 |
| collapsed | caption | display | block | flex |
| collapsed | caption | width | 98px | 235.156px |
| collapsed | caption | height | 20px | 33.5938px |
| collapsed | caption | padding | 0px | 0px 33.6px |
| collapsed | caption | font-weight | 500 | 400 |
| collapsed | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | caption | visibility | visible | hidden |
| collapsed | caption | box.x | -177.5 | -248 |
| collapsed | caption | box.y | 90 | 80 |
| collapsed | caption | box.width | 98 | 235.16 |
| collapsed | caption | box.height | 20 | 33.59 |
| collapsed | captionLabel | display | block | flex |
| collapsed | captionLabel | width | 98px | 39.7812px |
| collapsed | captionLabel | height | 20px | 24px |
| collapsed | captionLabel | gap | normal | 4px |
| collapsed | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | captionLabel | border-radius | 0px | 8px |
| collapsed | captionLabel | visibility | visible | hidden |
| collapsed | captionLabel | box.y | 90 | 84.8 |
| collapsed | captionLabel | box.width | 98 | 39.78 |
| collapsed | captionLabel | box.height | 20 | 24 |
| collapsed | captionSelect | shown | no | yes |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | user | padding | 8px | 6px 8px |
| pointer | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | user | cursor | default | pointer |
| pointer | user | text-align | left | start |
| pointer | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userAvatar | border-radius | 10px | 9999px |
| pointer | userAvatar | cursor | default | pointer |
| pointer | userAvatar | overflow | hidden | visible |
| pointer | userAvatar | text-align | left | start |
| pointer | userAvatarText | shown | no | yes |
| pointer | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userText | cursor | default | pointer |
| pointer | userText | text-align | left | start |
| pointer | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userName | cursor | default | pointer |
| pointer | userName | text-align | left | start |
| pointer | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userEmail | cursor | default | pointer |
| pointer | userEmail | text-align | left | start |
| pointer | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userChevron | cursor | default | pointer |
| pointer | userChevron | text-align | left | start |
| pointer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | pickerGroup | height | 311.281px | 307.844px |
| pointer | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | pickerGroup | box.height | 311.28 | 307.84 |
| pointer | calendar | width | 255px | 251.156px |
| pointer | calendar | height | 295.281px | 291.844px |
| pointer | calendar | padding | 12px | 8px |
| pointer | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| pointer | calendar | overflow | visible | auto |
| pointer | calendar | box.width | 255 | 251.16 |
| pointer | calendar | box.height | 295.28 | 291.84 |
| pointer | previous | width | 32px | 33.5938px |
| pointer | previous | height | 32px | 33.5938px |
| pointer | previous | padding | 0px 12px | 0px |
| pointer | previous | gap | 8px | normal |
| pointer | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-radius | 8px | 10px |
| pointer | previous | cursor | default | pointer |
| pointer | previous | box.x | 12 | 8 |
| pointer | previous | box.y | 84 | 80 |
| pointer | previous | box.width | 32 | 33.59 |
| pointer | previous | box.height | 32 | 33.59 |
| pointer | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | previousIcon | cursor | default | pointer |
| pointer | previousIcon | box.x | 20 | 16.8 |
| pointer | previousIcon | box.y | 92 | 88.8 |
| pointer | next | width | 32px | 33.5938px |
| pointer | next | height | 32px | 33.5938px |
| pointer | next | padding | 0px 12px | 0px |
| pointer | next | gap | 8px | normal |
| pointer | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-radius | 8px | 10px |
| pointer | next | cursor | default | pointer |
| pointer | next | box.x | 211 | 209.56 |
| pointer | next | box.y | 84 | 80 |
| pointer | next | box.width | 32 | 33.59 |
| pointer | next | box.height | 32 | 33.59 |
| pointer | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | nextIcon | cursor | default | pointer |
| pointer | nextIcon | box.x | 219 | 218.36 |
| pointer | nextIcon | box.y | 92 | 88.8 |
| pointer | grid | display | table | flex |
| pointer | grid | width | 231px | 235.156px |
| pointer | grid | height | 223.281px | 226.25px |
| pointer | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | grid | box.x | 12 | 8 |
| pointer | grid | box.y | 132 | 129.59 |
| pointer | grid | box.width | 231 | 235.16 |
| pointer | grid | box.height | 223.28 | 226.25 |
| pointer | weekday | width | 33px | 33.5938px |
| pointer | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | weekday | overflow | visible | hidden |
| pointer | weekday | box.x | 12 | 8 |
| pointer | weekday | box.y | 132 | 129.59 |
| pointer | week | width | 231px | 235.156px |
| pointer | week | height | 33px | 33.5938px |
| pointer | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | week | box.x | 12 | 8 |
| pointer | week | box.y | 158.28 | 155.88 |
| pointer | week | box.width | 231 | 235.16 |
| pointer | outsideDay | display | block | flex |
| pointer | outsideDay | width | 33px | 33.5938px |
| pointer | outsideDay | height | 33px | 33.5938px |
| pointer | outsideDay | gap | normal | 4px |
| pointer | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | outsideDay | border-radius | 0px | 8px |
| pointer | outsideDay | cursor | auto | pointer |
| pointer | outsideDay | box.x | 12 | 8 |
| pointer | outsideDay | box.y | 158.28 | 155.88 |
| pointer | day | display | block | flex |
| pointer | day | width | 33px | 33.5938px |
| pointer | day | height | 33px | 33.5938px |
| pointer | day | gap | normal | 4px |
| pointer | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | day | border-radius | 0px | 8px |
| pointer | day | cursor | auto | pointer |
| pointer | day | box.y | 199.28 | 197.47 |
| pointer | today | display | block | flex |
| pointer | today | width | 33px | 33.5938px |
| pointer | today | height | 33px | 33.5938px |
| pointer | today | gap | normal | 4px |
| pointer | today | font-weight | 400 | 600 |
| pointer | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| pointer | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| pointer | today | cursor | auto | pointer |
| pointer | today | box.x | 144 | 142.38 |
| pointer | today | box.y | 199.28 | 197.47 |
| pointer | picked | display | block | flex |
| pointer | picked | width | 33px | 33.5938px |
| pointer | picked | height | 33px | 33.5938px |
| pointer | picked | gap | normal | 4px |
| pointer | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | picked | border-radius | 0px | 8px |
| pointer | picked | cursor | auto | pointer |
| pointer | picked | box.x | 45 | 41.59 |
| pointer | picked | box.y | 240.28 | 239.06 |
| pointer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| pointer | separator | box.y | 383.28 | 379.84 |
| pointer | listGroup | height | 32px | 48px |
| pointer | listGroup | padding | 0px 8px | 8px |
| pointer | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | listGroup | box.y | 392.28 | 388.84 |
| pointer | listGroup | box.height | 32 | 48 |
| pointer | label | gap | normal | 8px |
| pointer | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | label | cursor | default | pointer |
| pointer | label | text-align | center | start |
| pointer | label | box.y | 441.28 | 461.84 |
| pointer | closedLabel | gap | normal | 8px |
| pointer | closedLabel | cursor | default | pointer |
| pointer | closedLabel | text-align | center | start |
| pointer | closedLabel | box.y | 392.28 | 396.84 |
| pointer | chevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| pointer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | chevron | box.y | 449.28 | 469.84 |
| pointer | closedChevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | closedChevron | box.y | 400.28 | 404.84 |
| pointer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menu | box.y | 473.28 | 493.84 |
| pointer | item | padding | 8px | 6px 8px |
| pointer | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | item | cursor | default | pointer |
| pointer | item | text-align | left | start |
| pointer | item | box.y | 473.28 | 493.84 |
| pointer | box | cursor | default | pointer |
| pointer | box | text-align | left | start |
| pointer | box | box.y | 481.28 | 501.84 |
| pointer | boxCheck | cursor | default | pointer |
| pointer | boxCheck | text-align | left | start |
| pointer | boxCheck | box.y | 483.28 | 503.84 |
| pointer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendar | padding | 8px | 6px 8px |
| pointer | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendar | cursor | default | pointer |
| pointer | newCalendar | text-align | left | start |
| pointer | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendarIcon | cursor | default | pointer |
| pointer | newCalendarIcon | text-align | left | start |
| pointer | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| pointer | breadcrumbPage | width | 94px | 84.8438px |
| pointer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumbPage | box.width | 94 | 84.84 |
| pointer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | caption | display | block | flex |
| pointer | caption | width | 98px | 235.156px |
| pointer | caption | height | 20px | 33.5938px |
| pointer | caption | padding | 0px | 0px 33.6px |
| pointer | caption | font-weight | 500 | 400 |
| pointer | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | caption | box.x | 78.5 | 8 |
| pointer | caption | box.y | 90 | 80 |
| pointer | caption | box.width | 98 | 235.16 |
| pointer | caption | box.height | 20 | 33.59 |
| pointer | captionLabel | display | block | flex |
| pointer | captionLabel | width | 98px | 39.7812px |
| pointer | captionLabel | height | 20px | 24px |
| pointer | captionLabel | gap | normal | 4px |
| pointer | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | captionLabel | border-radius | 0px | 8px |
| pointer | captionLabel | box.y | 90 | 84.8 |
| pointer | captionLabel | box.width | 98 | 39.78 |
| pointer | captionLabel | box.height | 20 | 24 |
| pointer | captionSelect | shown | no | yes |
| day picked | calendar | width | 255px | 251.156px |
| day picked | calendar | height | 295.281px | 291.844px |
| day picked | calendar | padding | 12px | 8px |
| day picked | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| day picked | calendar | overflow | visible | auto |
| day picked | calendar | box.width | 255 | 251.16 |
| day picked | calendar | box.height | 295.28 | 291.84 |
| day picked | previous | width | 32px | 33.5938px |
| day picked | previous | height | 32px | 33.5938px |
| day picked | previous | padding | 0px 12px | 0px |
| day picked | previous | gap | 8px | normal |
| day picked | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-radius | 8px | 10px |
| day picked | previous | cursor | default | pointer |
| day picked | previous | box.x | 12 | 8 |
| day picked | previous | box.y | 84 | 80 |
| day picked | previous | box.width | 32 | 33.59 |
| day picked | previous | box.height | 32 | 33.59 |
| day picked | next | width | 32px | 33.5938px |
| day picked | next | height | 32px | 33.5938px |
| day picked | next | padding | 0px 12px | 0px |
| day picked | next | gap | 8px | normal |
| day picked | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-radius | 8px | 10px |
| day picked | next | cursor | default | pointer |
| day picked | next | box.x | 211 | 209.56 |
| day picked | next | box.y | 84 | 80 |
| day picked | next | box.width | 32 | 33.59 |
| day picked | next | box.height | 32 | 33.59 |
| day picked | grid | display | table | flex |
| day picked | grid | width | 231px | 235.156px |
| day picked | grid | height | 223.281px | 226.25px |
| day picked | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | grid | box.x | 12 | 8 |
| day picked | grid | box.y | 132 | 129.59 |
| day picked | grid | box.width | 231 | 235.16 |
| day picked | grid | box.height | 223.28 | 226.25 |
| day picked | weekday | width | 33px | 33.5938px |
| day picked | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| day picked | weekday | overflow | visible | hidden |
| day picked | weekday | box.x | 12 | 8 |
| day picked | weekday | box.y | 132 | 129.59 |
| day picked | outsideDay | display | block | flex |
| day picked | outsideDay | width | 33px | 33.5938px |
| day picked | outsideDay | height | 33px | 33.5938px |
| day picked | outsideDay | gap | normal | 4px |
| day picked | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| day picked | outsideDay | border-radius | 0px | 8px |
| day picked | outsideDay | cursor | auto | pointer |
| day picked | outsideDay | box.x | 12 | 8 |
| day picked | outsideDay | box.y | 158.28 | 155.88 |
| day picked | day | display | block | flex |
| day picked | day | width | 33px | 33.5938px |
| day picked | day | height | 33px | 33.5938px |
| day picked | day | gap | normal | 4px |
| day picked | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | day | border-radius | 0px | 8px |
| day picked | day | cursor | auto | pointer |
| day picked | day | box.y | 199.28 | 197.47 |
| day picked | today | display | block | flex |
| day picked | today | width | 33px | 33.5938px |
| day picked | today | height | 33px | 33.5938px |
| day picked | today | gap | normal | 4px |
| day picked | today | font-weight | 400 | 600 |
| day picked | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| day picked | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| day picked | today | cursor | auto | pointer |
| day picked | today | box.x | 144 | 142.38 |
| day picked | today | box.y | 199.28 | 197.47 |
| day picked | picked | display | block | flex |
| day picked | picked | width | 33px | 33.5938px |
| day picked | picked | height | 33px | 33.5938px |
| day picked | picked | gap | normal | 4px |
| day picked | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | picked | border-radius | 0px | 8px |
| day picked | picked | cursor | auto | pointer |
| day picked | picked | box.x | 45 | 41.59 |
| day picked | picked | box.y | 240.28 | 239.06 |
| day picked | caption | display | block | flex |
| day picked | caption | width | 98px | 235.156px |
| day picked | caption | height | 20px | 33.5938px |
| day picked | caption | padding | 0px | 0px 33.6px |
| day picked | caption | font-weight | 500 | 400 |
| day picked | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | caption | box.x | 78.5 | 8 |
| day picked | caption | box.y | 90 | 80 |
| day picked | caption | box.width | 98 | 235.16 |
| day picked | caption | box.height | 20 | 33.59 |
| day picked | captionLabel | display | block | flex |
| day picked | captionLabel | width | 98px | 39.7812px |
| day picked | captionLabel | height | 20px | 24px |
| day picked | captionLabel | gap | normal | 4px |
| day picked | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | captionLabel | border-radius | 0px | 8px |
| day picked | captionLabel | box.y | 90 | 84.8 |
| day picked | captionLabel | box.width | 98 | 39.78 |
| day picked | captionLabel | box.height | 20 | 24 |
| day picked | hoveredOrFocused | width | 33px | 33.5938px |
| day picked | hoveredOrFocused | height | 33px | 33.5938px |
| day picked | hoveredOrFocused | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| day picked | chosenDay | shown | no | yes |
| day picked | captionSelect | shown | no | yes |
| next month | calendar | width | 255px | 251.156px |
| next month | calendar | height | 295.281px | 291.844px |
| next month | calendar | padding | 12px | 8px |
| next month | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| next month | calendar | overflow | visible | auto |
| next month | calendar | box.width | 255 | 251.16 |
| next month | calendar | box.height | 295.28 | 291.84 |
| next month | previous | width | 32px | 33.5938px |
| next month | previous | height | 32px | 33.5938px |
| next month | previous | padding | 0px 12px | 0px |
| next month | previous | gap | 8px | normal |
| next month | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-radius | 8px | 10px |
| next month | previous | cursor | default | pointer |
| next month | previous | box.x | 12 | 8 |
| next month | previous | box.y | 84 | 80 |
| next month | previous | box.width | 32 | 33.59 |
| next month | previous | box.height | 32 | 33.59 |
| next month | next | width | 32px | 33.5938px |
| next month | next | height | 32px | 33.5938px |
| next month | next | padding | 0px 12px | 0px |
| next month | next | gap | 8px | normal |
| next month | next | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-radius | 8px | 10px |
| next month | next | cursor | default | pointer |
| next month | next | box.x | 211 | 209.56 |
| next month | next | box.y | 84 | 80 |
| next month | next | box.width | 32 | 33.59 |
| next month | next | box.height | 32 | 33.59 |
| next month | grid | display | table | flex |
| next month | grid | width | 231px | 235.156px |
| next month | grid | height | 223.281px | 226.25px |
| next month | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | grid | box.x | 12 | 8 |
| next month | grid | box.y | 132 | 129.59 |
| next month | grid | box.width | 231 | 235.16 |
| next month | grid | box.height | 223.28 | 226.25 |
| next month | weekday | width | 33px | 33.5938px |
| next month | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| next month | weekday | overflow | visible | hidden |
| next month | weekday | box.x | 12 | 8 |
| next month | weekday | box.y | 132 | 129.59 |
| next month | caption | display | block | flex |
| next month | caption | width | 113px | 235.156px |
| next month | caption | height | 20px | 33.5938px |
| next month | caption | padding | 0px | 0px 33.6px |
| next month | caption | font-weight | 500 | 400 |
| next month | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | caption | box.x | 71 | 8 |
| next month | caption | box.y | 90 | 80 |
| next month | caption | box.width | 113 | 235.16 |
| next month | caption | box.height | 20 | 33.59 |
| next month | captionLabel | display | block | flex |
| next month | captionLabel | width | 113px | 42.9062px |
| next month | captionLabel | height | 20px | 24px |
| next month | captionLabel | gap | normal | 4px |
| next month | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | captionLabel | border-radius | 0px | 8px |
| next month | captionLabel | box.x | 71 | 76.55 |
| next month | captionLabel | box.y | 90 | 84.8 |
| next month | captionLabel | box.width | 113 | 42.91 |
| next month | captionLabel | box.height | 20 | 24 |
| next month | captionSelect | shown | no | yes |
| userMenu | menu | value | {"x":251,"y":8,"width":239,"height":242.5} | {"x":251,"y":8,"width":224,"height":222.5} |
| userMenu | bottomFromTriggerBottom | value | 195 | 175 |
| userMenu | endFromTriggerEnd | value | 243 | 228 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | triggerOpen | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| userMenu | itemFocus | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"none"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"rgb(115, 115, 115) solid 2px"} |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | userAvatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userAvatar | border-radius | 10px | 9999px |
| userMenu | userAvatar | cursor | default | pointer |
| userMenu | userAvatar | overflow | hidden | visible |
| userMenu | userAvatar | text-align | left | start |
| userMenu | userAvatarText | shown | no | yes |
| userMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | pickerGroup | height | 311.281px | 307.844px |
| userMenu | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | pickerGroup | box.height | 311.28 | 307.84 |
| userMenu | calendar | width | 255px | 251.156px |
| userMenu | calendar | height | 295.281px | 291.844px |
| userMenu | calendar | padding | 12px | 8px |
| userMenu | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| userMenu | calendar | overflow | visible | auto |
| userMenu | calendar | box.width | 255 | 251.16 |
| userMenu | calendar | box.height | 295.28 | 291.84 |
| userMenu | previous | width | 32px | 33.5938px |
| userMenu | previous | height | 32px | 33.5938px |
| userMenu | previous | padding | 0px 12px | 0px |
| userMenu | previous | gap | 8px | normal |
| userMenu | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-radius | 8px | 10px |
| userMenu | previous | cursor | default | pointer |
| userMenu | previous | box.x | 12 | 8 |
| userMenu | previous | box.y | 84 | 80 |
| userMenu | previous | box.width | 32 | 33.59 |
| userMenu | previous | box.height | 32 | 33.59 |
| userMenu | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | previousIcon | cursor | default | pointer |
| userMenu | previousIcon | box.x | 20 | 16.8 |
| userMenu | previousIcon | box.y | 92 | 88.8 |
| userMenu | next | width | 32px | 33.5938px |
| userMenu | next | height | 32px | 33.5938px |
| userMenu | next | padding | 0px 12px | 0px |
| userMenu | next | gap | 8px | normal |
| userMenu | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-radius | 8px | 10px |
| userMenu | next | cursor | default | pointer |
| userMenu | next | box.x | 211 | 209.56 |
| userMenu | next | box.y | 84 | 80 |
| userMenu | next | box.width | 32 | 33.59 |
| userMenu | next | box.height | 32 | 33.59 |
| userMenu | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | nextIcon | cursor | default | pointer |
| userMenu | nextIcon | box.x | 219 | 218.36 |
| userMenu | nextIcon | box.y | 92 | 88.8 |
| userMenu | grid | display | table | flex |
| userMenu | grid | width | 231px | 235.156px |
| userMenu | grid | height | 223.281px | 226.25px |
| userMenu | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | grid | box.x | 12 | 8 |
| userMenu | grid | box.y | 132 | 129.59 |
| userMenu | grid | box.width | 231 | 235.16 |
| userMenu | grid | box.height | 223.28 | 226.25 |
| userMenu | weekday | width | 33px | 33.5938px |
| userMenu | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | weekday | overflow | visible | hidden |
| userMenu | weekday | box.x | 12 | 8 |
| userMenu | weekday | box.y | 132 | 129.59 |
| userMenu | week | width | 231px | 235.156px |
| userMenu | week | height | 33px | 33.5938px |
| userMenu | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | week | box.x | 12 | 8 |
| userMenu | week | box.y | 158.28 | 155.88 |
| userMenu | week | box.width | 231 | 235.16 |
| userMenu | outsideDay | display | block | flex |
| userMenu | outsideDay | width | 33px | 33.5938px |
| userMenu | outsideDay | height | 33px | 33.5938px |
| userMenu | outsideDay | gap | normal | 4px |
| userMenu | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | outsideDay | border-radius | 0px | 8px |
| userMenu | outsideDay | cursor | auto | pointer |
| userMenu | outsideDay | box.x | 12 | 8 |
| userMenu | outsideDay | box.y | 158.28 | 155.88 |
| userMenu | day | display | block | flex |
| userMenu | day | width | 33px | 33.5938px |
| userMenu | day | height | 33px | 33.5938px |
| userMenu | day | gap | normal | 4px |
| userMenu | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | day | border-radius | 0px | 8px |
| userMenu | day | cursor | auto | pointer |
| userMenu | day | box.y | 199.28 | 197.47 |
| userMenu | today | display | block | flex |
| userMenu | today | width | 33px | 33.5938px |
| userMenu | today | height | 33px | 33.5938px |
| userMenu | today | gap | normal | 4px |
| userMenu | today | font-weight | 400 | 600 |
| userMenu | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| userMenu | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| userMenu | today | cursor | auto | pointer |
| userMenu | today | box.x | 144 | 142.38 |
| userMenu | today | box.y | 199.28 | 197.47 |
| userMenu | picked | display | block | flex |
| userMenu | picked | width | 33px | 33.5938px |
| userMenu | picked | height | 33px | 33.5938px |
| userMenu | picked | gap | normal | 4px |
| userMenu | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| userMenu | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| userMenu | picked | border-radius | 0px | 8px |
| userMenu | picked | cursor | auto | pointer |
| userMenu | picked | box.x | 45 | 41.59 |
| userMenu | picked | box.y | 240.28 | 239.06 |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | separator | box.y | 383.28 | 379.84 |
| userMenu | listGroup | height | 136px | 152px |
| userMenu | listGroup | padding | 0px 8px | 8px |
| userMenu | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | listGroup | box.y | 392.28 | 388.84 |
| userMenu | listGroup | box.height | 136 | 152 |
| userMenu | label | gap | normal | 8px |
| userMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | label | cursor | default | pointer |
| userMenu | label | text-align | center | start |
| userMenu | label | box.y | 392.28 | 396.84 |
| userMenu | closedLabel | gap | normal | 8px |
| userMenu | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | closedLabel | cursor | default | pointer |
| userMenu | closedLabel | text-align | center | start |
| userMenu | closedLabel | box.y | 545.28 | 565.84 |
| userMenu | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| userMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | center | start |
| userMenu | chevron | box.y | 400.28 | 404.84 |
| userMenu | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| userMenu | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | closedChevron | cursor | default | pointer |
| userMenu | closedChevron | text-align | center | start |
| userMenu | closedChevron | box.y | 553.28 | 573.84 |
| userMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | box.y | 424.28 | 428.84 |
| userMenu | item | padding | 8px | 6px 8px |
| userMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | item | cursor | default | pointer |
| userMenu | item | text-align | left | start |
| userMenu | item | box.y | 424.28 | 428.84 |
| userMenu | box | cursor | default | pointer |
| userMenu | box | text-align | left | start |
| userMenu | box | box.y | 432.28 | 436.84 |
| userMenu | boxCheck | cursor | default | pointer |
| userMenu | boxCheck | text-align | left | start |
| userMenu | boxCheck | box.y | 434.28 | 438.84 |
| userMenu | offBox | cursor | default | pointer |
| userMenu | offBox | text-align | left | start |
| userMenu | offBox | box.y | 504.28 | 508.84 |
| userMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendar | padding | 8px | 6px 8px |
| userMenu | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendar | cursor | default | pointer |
| userMenu | newCalendar | text-align | left | start |
| userMenu | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendarIcon | cursor | default | pointer |
| userMenu | newCalendarIcon | text-align | left | start |
| userMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| userMenu | breadcrumbPage | width | 94px | 84.8438px |
| userMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | breadcrumbPage | box.width | 94 | 84.84 |
| userMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdown | display | block | flex |
| userMenu | dropdown | width | 239px | 224px |
| userMenu | dropdown | height | 242.5px | 222.5px |
| userMenu | dropdown | margin | 0px | 0px 5px 5px 4px |
| userMenu | dropdown | font-size | 16px | 14px |
| userMenu | dropdown | line-height | 24px | 20px |
| userMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | dropdown | position | static | fixed |
| userMenu | dropdown | top | auto | 0px |
| userMenu | dropdown | box.width | 239 | 224 |
| userMenu | dropdown | box.height | 242.5 | 222.5 |
| userMenu | dropdownLabel | display | block | flex |
| userMenu | dropdownLabel | width | 229px | 214px |
| userMenu | dropdownLabel | padding | 0px | 6px 4px |
| userMenu | dropdownLabel | gap | normal | 8px |
| userMenu | dropdownLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownLabel | box.width | 229 | 214 |
| userMenu | dropdownAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownAvatar | border-radius | 10px | 9999px |
| userMenu | dropdownAvatar | overflow | hidden | visible |
| userMenu | dropdownAvatar | text-align | left | start |
| userMenu | dropdownItem | width | 229px | 214px |
| userMenu | dropdownItem | height | 32px | 28px |
| userMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| userMenu | dropdownItem | gap | 8px | 6px |
| userMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownItem | border-radius | 6px | 8px |
| userMenu | dropdownItem | box.width | 229 | 214 |
| userMenu | dropdownItem | box.height | 32 | 28 |
| userMenu | dropdownIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | dropdownIcon | box.x | 264 | 262 |
| userMenu | dropdownIcon | box.y | 75.5 | 73.5 |
| userMenu | dropdownSeparator | width | 237px | 222px |
| userMenu | dropdownSeparator | font-size | 16px | 14px |
| userMenu | dropdownSeparator | line-height | 24px | 20px |
| userMenu | dropdownSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | dropdownSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | dropdownSeparator | box.width | 237 | 222 |
| userMenu | caption | display | block | flex |
| userMenu | caption | width | 98px | 235.156px |
| userMenu | caption | height | 20px | 33.5938px |
| userMenu | caption | padding | 0px | 0px 33.6px |
| userMenu | caption | font-weight | 500 | 400 |
| userMenu | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | caption | box.x | 78.5 | 8 |
| userMenu | caption | box.y | 90 | 80 |
| userMenu | caption | box.width | 98 | 235.16 |
| userMenu | caption | box.height | 20 | 33.59 |
| userMenu | captionLabel | display | block | flex |
| userMenu | captionLabel | width | 98px | 39.7812px |
| userMenu | captionLabel | height | 20px | 24px |
| userMenu | captionLabel | gap | normal | 4px |
| userMenu | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | captionLabel | border-radius | 0px | 8px |
| userMenu | captionLabel | box.y | 90 | 84.8 |
| userMenu | captionLabel | box.width | 98 | 39.78 |
| userMenu | captionLabel | box.height | 20 | 24 |
| userMenu | captionSelect | shown | no | yes |

## standalone-desktop-dark

Focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: Toggle Sidebar → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, userMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 68.47100822767838ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, nextMonthMotion:

- shadcn: ["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"shadcnm@example.comOctober 2026SuMoTuWeT\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition translate 200ms linear","div[sidebar-inner] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"My Calendars\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Favorites\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Other\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 44.26480104751046ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, dayPointerHover, pointer, keyboardEnter, keyboardSpace, allOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | calendars | value | ["Personal: on","Work: on","Family: off"] | ["Personal: on (aria-pressed=true)","Work: on (aria-pressed=true)","Family: off (aria-pressed=false)"] |
| behavior | calendarAtRest | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-12"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-12","focus":"body \"AMAlex Morganalex@example.comAMAlex Morg\""} |
| behavior | weekdays | value | ["Su","Mo","Tu","We","Th","Fr","Sa"] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | shadcnm@example.com | AMAlex Morganalex@example.com |
| behavior | userImage | value | true | false |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | itemHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | userHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | dayPointer.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | dayKeyboard | value | {"startsOn":"page start","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button[sidebar-menu-button] \"New Calendar\""}} | {"startsOn":"page start","tabsToReachADay":6,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(229, 229, 229)","color":"rgb(23, 23, 23)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | nextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | nextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | nextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | monthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | pointerFocus | value | button[sidebar-group-label] "My Calendars" | summary[sidebar-group-label] "My Calendars" |
| behavior | labelFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | toggle | value | ["Personal: on","Work: on","Family: off"] | ["Personal: off (aria-pressed=false)","Work: on (aria-pressed=true)","Family: on (aria-pressed=true)"] |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":55,"page":0,"lastControlInView":false},"atEnd":{"scroller":55,"scrollerMax":55,"page":86,"lastControlInView":true},"afterExtraTurn":{"scroller":55,"scrollerMax":55,"page":86,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":100,"page":0,"lastControlInView":false},"atEnd":{"scroller":100,"scrollerMax":100,"page":86,"lastControlInView":true},"afterExtraTurn":{"scroller":100,"scrollerMax":100,"page":86,"lastControlInView":true}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | userAvatar | border-radius | 10px | 9999px |
| rest | userAvatar | cursor | default | pointer |
| rest | userAvatar | overflow | hidden | visible |
| rest | userAvatar | text-align | left | start |
| rest | userAvatarText | shown | no | yes |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | pickerGroup | height | 311.281px | 307.844px |
| rest | pickerGroup | box.height | 311.28 | 307.84 |
| rest | calendar | width | 255px | 251.156px |
| rest | calendar | height | 295.281px | 291.844px |
| rest | calendar | padding | 12px | 8px |
| rest | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| rest | calendar | overflow | visible | auto |
| rest | calendar | box.width | 255 | 251.16 |
| rest | calendar | box.height | 295.28 | 291.84 |
| rest | previous | width | 32px | 33.5938px |
| rest | previous | height | 32px | 33.5938px |
| rest | previous | padding | 0px 12px | 0px |
| rest | previous | gap | 8px | normal |
| rest | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-radius | 8px | 10px |
| rest | previous | cursor | default | pointer |
| rest | previous | box.x | 12 | 8 |
| rest | previous | box.y | 84 | 80 |
| rest | previous | box.width | 32 | 33.59 |
| rest | previous | box.height | 32 | 33.59 |
| rest | previousIcon | cursor | default | pointer |
| rest | previousIcon | box.x | 20 | 16.8 |
| rest | previousIcon | box.y | 92 | 88.8 |
| rest | next | width | 32px | 33.5938px |
| rest | next | height | 32px | 33.5938px |
| rest | next | padding | 0px 12px | 0px |
| rest | next | gap | 8px | normal |
| rest | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-radius | 8px | 10px |
| rest | next | cursor | default | pointer |
| rest | next | box.x | 211 | 209.56 |
| rest | next | box.y | 84 | 80 |
| rest | next | box.width | 32 | 33.59 |
| rest | next | box.height | 32 | 33.59 |
| rest | nextIcon | cursor | default | pointer |
| rest | nextIcon | box.x | 219 | 218.36 |
| rest | nextIcon | box.y | 92 | 88.8 |
| rest | grid | display | table | flex |
| rest | grid | width | 231px | 235.156px |
| rest | grid | height | 223.281px | 226.25px |
| rest | grid | box.x | 12 | 8 |
| rest | grid | box.y | 132 | 129.59 |
| rest | grid | box.width | 231 | 235.16 |
| rest | grid | box.height | 223.28 | 226.25 |
| rest | weekday | width | 33px | 33.5938px |
| rest | weekday | overflow | visible | hidden |
| rest | weekday | box.x | 12 | 8 |
| rest | weekday | box.y | 132 | 129.59 |
| rest | week | width | 231px | 235.156px |
| rest | week | height | 33px | 33.5938px |
| rest | week | box.x | 12 | 8 |
| rest | week | box.y | 158.28 | 155.88 |
| rest | week | box.width | 231 | 235.16 |
| rest | outsideDay | display | block | flex |
| rest | outsideDay | width | 33px | 33.5938px |
| rest | outsideDay | height | 33px | 33.5938px |
| rest | outsideDay | gap | normal | 4px |
| rest | outsideDay | border-radius | 0px | 8px |
| rest | outsideDay | cursor | auto | pointer |
| rest | outsideDay | box.x | 12 | 8 |
| rest | outsideDay | box.y | 158.28 | 155.88 |
| rest | day | display | block | flex |
| rest | day | width | 33px | 33.5938px |
| rest | day | height | 33px | 33.5938px |
| rest | day | gap | normal | 4px |
| rest | day | border-radius | 0px | 8px |
| rest | day | cursor | auto | pointer |
| rest | day | box.y | 199.28 | 197.47 |
| rest | today | display | block | flex |
| rest | today | width | 33px | 33.5938px |
| rest | today | height | 33px | 33.5938px |
| rest | today | gap | normal | 4px |
| rest | today | font-weight | 400 | 600 |
| rest | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| rest | today | cursor | auto | pointer |
| rest | today | box.x | 144 | 142.38 |
| rest | today | box.y | 199.28 | 197.47 |
| rest | picked | display | block | flex |
| rest | picked | width | 33px | 33.5938px |
| rest | picked | height | 33px | 33.5938px |
| rest | picked | gap | normal | 4px |
| rest | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| rest | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| rest | picked | border-radius | 0px | 8px |
| rest | picked | cursor | auto | pointer |
| rest | picked | box.x | 45 | 41.59 |
| rest | picked | box.y | 240.28 | 239.06 |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 383.28 | 379.84 |
| rest | listGroup | height | 136px | 152px |
| rest | listGroup | padding | 0px 8px | 8px |
| rest | listGroup | box.y | 392.28 | 388.84 |
| rest | listGroup | box.height | 136 | 152 |
| rest | label | gap | normal | 8px |
| rest | label | cursor | default | pointer |
| rest | label | text-align | center | start |
| rest | label | box.y | 392.28 | 396.84 |
| rest | closedLabel | gap | normal | 8px |
| rest | closedLabel | cursor | default | pointer |
| rest | closedLabel | text-align | center | start |
| rest | closedLabel | box.y | 545.28 | 565.84 |
| rest | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | chevron | box.y | 400.28 | 404.84 |
| rest | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| rest | closedChevron | cursor | default | pointer |
| rest | closedChevron | text-align | center | start |
| rest | closedChevron | box.y | 553.28 | 573.84 |
| rest | menu | box.y | 424.28 | 428.84 |
| rest | item | padding | 8px | 6px 8px |
| rest | item | cursor | default | pointer |
| rest | item | text-align | left | start |
| rest | item | box.y | 424.28 | 428.84 |
| rest | box | cursor | default | pointer |
| rest | box | text-align | left | start |
| rest | box | box.y | 432.28 | 436.84 |
| rest | boxCheck | cursor | default | pointer |
| rest | boxCheck | text-align | left | start |
| rest | boxCheck | box.y | 434.28 | 438.84 |
| rest | offBox | cursor | default | pointer |
| rest | offBox | text-align | left | start |
| rest | offBox | box.y | 504.28 | 508.84 |
| rest | newCalendar | padding | 8px | 6px 8px |
| rest | newCalendar | cursor | default | pointer |
| rest | newCalendar | text-align | left | start |
| rest | newCalendarIcon | cursor | default | pointer |
| rest | newCalendarIcon | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | caption | display | block | flex |
| rest | caption | width | 98px | 235.156px |
| rest | caption | height | 20px | 33.5938px |
| rest | caption | padding | 0px | 0px 33.6px |
| rest | caption | font-weight | 500 | 400 |
| rest | caption | box.x | 78.5 | 8 |
| rest | caption | box.y | 90 | 80 |
| rest | caption | box.width | 98 | 235.16 |
| rest | caption | box.height | 20 | 33.59 |
| rest | captionLabel | display | block | flex |
| rest | captionLabel | width | 98px | 39.7812px |
| rest | captionLabel | height | 20px | 24px |
| rest | captionLabel | gap | normal | 4px |
| rest | captionLabel | border-radius | 0px | 8px |
| rest | captionLabel | box.y | 90 | 84.8 |
| rest | captionLabel | box.width | 98 | 39.78 |
| rest | captionLabel | box.height | 20 | 24 |
| rest | captionSelect | shown | no | yes |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | wrapper | box.y | 0 | -86 |
| collapsed | gap | box.y | 0 | -86 |
| collapsed | inner | visibility | visible | hidden |
| collapsed | header | visibility | visible | hidden |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | user | visibility | visible | hidden |
| collapsed | userAvatar | border-radius | 10px | 9999px |
| collapsed | userAvatar | cursor | default | pointer |
| collapsed | userAvatar | overflow | hidden | visible |
| collapsed | userAvatar | text-align | left | start |
| collapsed | userAvatar | visibility | visible | hidden |
| collapsed | userAvatarText | shown | no | yes |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userText | visibility | visible | hidden |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userName | visibility | visible | hidden |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userEmail | visibility | visible | hidden |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | userChevron | visibility | visible | hidden |
| collapsed | content | visibility | visible | hidden |
| collapsed | pickerGroup | height | 311.281px | 307.844px |
| collapsed | pickerGroup | visibility | visible | hidden |
| collapsed | pickerGroup | box.height | 311.28 | 307.84 |
| collapsed | calendar | width | 255px | 251.156px |
| collapsed | calendar | height | 295.281px | 291.844px |
| collapsed | calendar | padding | 12px | 8px |
| collapsed | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| collapsed | calendar | overflow | visible | auto |
| collapsed | calendar | visibility | visible | hidden |
| collapsed | calendar | box.width | 255 | 251.16 |
| collapsed | calendar | box.height | 295.28 | 291.84 |
| collapsed | previous | width | 32px | 33.5938px |
| collapsed | previous | height | 32px | 33.5938px |
| collapsed | previous | padding | 0px 12px | 0px |
| collapsed | previous | gap | 8px | normal |
| collapsed | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-radius | 8px | 10px |
| collapsed | previous | cursor | default | pointer |
| collapsed | previous | visibility | visible | hidden |
| collapsed | previous | box.x | -244 | -248 |
| collapsed | previous | box.y | 84 | 80 |
| collapsed | previous | box.width | 32 | 33.59 |
| collapsed | previous | box.height | 32 | 33.59 |
| collapsed | previousIcon | cursor | default | pointer |
| collapsed | previousIcon | visibility | visible | hidden |
| collapsed | previousIcon | box.x | -236 | -239.2 |
| collapsed | previousIcon | box.y | 92 | 88.8 |
| collapsed | next | width | 32px | 33.5938px |
| collapsed | next | height | 32px | 33.5938px |
| collapsed | next | padding | 0px 12px | 0px |
| collapsed | next | gap | 8px | normal |
| collapsed | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-radius | 8px | 10px |
| collapsed | next | cursor | default | pointer |
| collapsed | next | visibility | visible | hidden |
| collapsed | next | box.x | -45 | -46.44 |
| collapsed | next | box.y | 84 | 80 |
| collapsed | next | box.width | 32 | 33.59 |
| collapsed | next | box.height | 32 | 33.59 |
| collapsed | nextIcon | cursor | default | pointer |
| collapsed | nextIcon | visibility | visible | hidden |
| collapsed | nextIcon | box.x | -37 | -37.64 |
| collapsed | nextIcon | box.y | 92 | 88.8 |
| collapsed | grid | display | table | flex |
| collapsed | grid | width | 231px | 235.156px |
| collapsed | grid | height | 223.281px | 226.25px |
| collapsed | grid | visibility | visible | hidden |
| collapsed | grid | box.x | -244 | -248 |
| collapsed | grid | box.y | 132 | 129.59 |
| collapsed | grid | box.width | 231 | 235.16 |
| collapsed | grid | box.height | 223.28 | 226.25 |
| collapsed | weekday | width | 33px | 33.5938px |
| collapsed | weekday | overflow | visible | hidden |
| collapsed | weekday | visibility | visible | hidden |
| collapsed | weekday | box.x | -244 | -248 |
| collapsed | weekday | box.y | 132 | 129.59 |
| collapsed | week | width | 231px | 235.156px |
| collapsed | week | height | 33px | 33.5938px |
| collapsed | week | visibility | visible | hidden |
| collapsed | week | box.x | -244 | -248 |
| collapsed | week | box.y | 158.28 | 155.88 |
| collapsed | week | box.width | 231 | 235.16 |
| collapsed | outsideDay | display | block | flex |
| collapsed | outsideDay | width | 33px | 33.5938px |
| collapsed | outsideDay | height | 33px | 33.5938px |
| collapsed | outsideDay | gap | normal | 4px |
| collapsed | outsideDay | border-radius | 0px | 8px |
| collapsed | outsideDay | cursor | auto | pointer |
| collapsed | outsideDay | visibility | visible | hidden |
| collapsed | outsideDay | box.x | -244 | -248 |
| collapsed | outsideDay | box.y | 158.28 | 155.88 |
| collapsed | day | display | block | flex |
| collapsed | day | width | 33px | 33.5938px |
| collapsed | day | height | 33px | 33.5938px |
| collapsed | day | gap | normal | 4px |
| collapsed | day | border-radius | 0px | 8px |
| collapsed | day | cursor | auto | pointer |
| collapsed | day | visibility | visible | hidden |
| collapsed | day | box.y | 199.28 | 197.47 |
| collapsed | today | display | block | flex |
| collapsed | today | width | 33px | 33.5938px |
| collapsed | today | height | 33px | 33.5938px |
| collapsed | today | gap | normal | 4px |
| collapsed | today | font-weight | 400 | 600 |
| collapsed | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| collapsed | today | cursor | auto | pointer |
| collapsed | today | visibility | visible | hidden |
| collapsed | today | box.x | -112 | -113.62 |
| collapsed | today | box.y | 199.28 | 197.47 |
| collapsed | picked | display | block | flex |
| collapsed | picked | width | 33px | 33.5938px |
| collapsed | picked | height | 33px | 33.5938px |
| collapsed | picked | gap | normal | 4px |
| collapsed | picked | border-radius | 0px | 8px |
| collapsed | picked | cursor | auto | pointer |
| collapsed | picked | visibility | visible | hidden |
| collapsed | picked | box.x | -211 | -214.41 |
| collapsed | picked | box.y | 240.28 | 239.06 |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | visibility | visible | hidden |
| collapsed | separator | box.y | 383.28 | 379.84 |
| collapsed | listGroup | height | 136px | 152px |
| collapsed | listGroup | padding | 0px 8px | 8px |
| collapsed | listGroup | visibility | visible | hidden |
| collapsed | listGroup | box.y | 392.28 | 388.84 |
| collapsed | listGroup | box.height | 136 | 152 |
| collapsed | label | gap | normal | 8px |
| collapsed | label | cursor | default | pointer |
| collapsed | label | text-align | center | start |
| collapsed | label | visibility | visible | hidden |
| collapsed | label | box.y | 392.28 | 396.84 |
| collapsed | closedLabel | gap | normal | 8px |
| collapsed | closedLabel | cursor | default | pointer |
| collapsed | closedLabel | text-align | center | start |
| collapsed | closedLabel | visibility | visible | hidden |
| collapsed | closedLabel | box.y | 545.28 | 565.84 |
| collapsed | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | chevron | visibility | visible | hidden |
| collapsed | chevron | box.y | 400.28 | 404.84 |
| collapsed | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| collapsed | closedChevron | cursor | default | pointer |
| collapsed | closedChevron | text-align | center | start |
| collapsed | closedChevron | visibility | visible | hidden |
| collapsed | closedChevron | box.y | 553.28 | 573.84 |
| collapsed | menu | visibility | visible | hidden |
| collapsed | menu | box.y | 424.28 | 428.84 |
| collapsed | item | padding | 8px | 6px 8px |
| collapsed | item | cursor | default | pointer |
| collapsed | item | text-align | left | start |
| collapsed | item | visibility | visible | hidden |
| collapsed | item | box.y | 424.28 | 428.84 |
| collapsed | box | cursor | default | pointer |
| collapsed | box | text-align | left | start |
| collapsed | box | visibility | visible | hidden |
| collapsed | box | box.y | 432.28 | 436.84 |
| collapsed | boxCheck | cursor | default | pointer |
| collapsed | boxCheck | text-align | left | start |
| collapsed | boxCheck | box.y | 434.28 | 438.84 |
| collapsed | offBox | cursor | default | pointer |
| collapsed | offBox | text-align | left | start |
| collapsed | offBox | visibility | visible | hidden |
| collapsed | offBox | box.y | 504.28 | 508.84 |
| collapsed | footer | visibility | visible | hidden |
| collapsed | newCalendar | padding | 8px | 6px 8px |
| collapsed | newCalendar | cursor | default | pointer |
| collapsed | newCalendar | text-align | left | start |
| collapsed | newCalendar | visibility | visible | hidden |
| collapsed | newCalendarIcon | cursor | default | pointer |
| collapsed | newCalendarIcon | text-align | left | start |
| collapsed | newCalendarIcon | visibility | visible | hidden |
| collapsed | rail | background-color | rgba(27, 27, 27, 0.11) | rgba(23, 23, 23, 0.44) |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inset | box.y | 0 | -86 |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | breadcrumbPage | width | 94px | 84.8438px |
| collapsed | breadcrumbPage | box.width | 94 | 84.84 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | body | box.y | 64 | -22 |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | box.y | 80 | -6 |
| collapsed | caption | display | block | flex |
| collapsed | caption | width | 98px | 235.156px |
| collapsed | caption | height | 20px | 33.5938px |
| collapsed | caption | padding | 0px | 0px 33.6px |
| collapsed | caption | font-weight | 500 | 400 |
| collapsed | caption | visibility | visible | hidden |
| collapsed | caption | box.x | -177.5 | -248 |
| collapsed | caption | box.y | 90 | 80 |
| collapsed | caption | box.width | 98 | 235.16 |
| collapsed | caption | box.height | 20 | 33.59 |
| collapsed | captionLabel | display | block | flex |
| collapsed | captionLabel | width | 98px | 39.7812px |
| collapsed | captionLabel | height | 20px | 24px |
| collapsed | captionLabel | gap | normal | 4px |
| collapsed | captionLabel | border-radius | 0px | 8px |
| collapsed | captionLabel | visibility | visible | hidden |
| collapsed | captionLabel | box.y | 90 | 84.8 |
| collapsed | captionLabel | box.width | 98 | 39.78 |
| collapsed | captionLabel | box.height | 20 | 24 |
| collapsed | captionSelect | shown | no | yes |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | user | padding | 8px | 6px 8px |
| pointer | user | cursor | default | pointer |
| pointer | user | text-align | left | start |
| pointer | userAvatar | border-radius | 10px | 9999px |
| pointer | userAvatar | cursor | default | pointer |
| pointer | userAvatar | overflow | hidden | visible |
| pointer | userAvatar | text-align | left | start |
| pointer | userAvatarText | shown | no | yes |
| pointer | userText | cursor | default | pointer |
| pointer | userText | text-align | left | start |
| pointer | userName | cursor | default | pointer |
| pointer | userName | text-align | left | start |
| pointer | userEmail | cursor | default | pointer |
| pointer | userEmail | text-align | left | start |
| pointer | userChevron | cursor | default | pointer |
| pointer | userChevron | text-align | left | start |
| pointer | pickerGroup | height | 311.281px | 307.844px |
| pointer | pickerGroup | box.height | 311.28 | 307.84 |
| pointer | calendar | width | 255px | 251.156px |
| pointer | calendar | height | 295.281px | 291.844px |
| pointer | calendar | padding | 12px | 8px |
| pointer | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| pointer | calendar | overflow | visible | auto |
| pointer | calendar | box.width | 255 | 251.16 |
| pointer | calendar | box.height | 295.28 | 291.84 |
| pointer | previous | width | 32px | 33.5938px |
| pointer | previous | height | 32px | 33.5938px |
| pointer | previous | padding | 0px 12px | 0px |
| pointer | previous | gap | 8px | normal |
| pointer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-radius | 8px | 10px |
| pointer | previous | cursor | default | pointer |
| pointer | previous | box.x | 12 | 8 |
| pointer | previous | box.y | 84 | 80 |
| pointer | previous | box.width | 32 | 33.59 |
| pointer | previous | box.height | 32 | 33.59 |
| pointer | previousIcon | cursor | default | pointer |
| pointer | previousIcon | box.x | 20 | 16.8 |
| pointer | previousIcon | box.y | 92 | 88.8 |
| pointer | next | width | 32px | 33.5938px |
| pointer | next | height | 32px | 33.5938px |
| pointer | next | padding | 0px 12px | 0px |
| pointer | next | gap | 8px | normal |
| pointer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-radius | 8px | 10px |
| pointer | next | cursor | default | pointer |
| pointer | next | box.x | 211 | 209.56 |
| pointer | next | box.y | 84 | 80 |
| pointer | next | box.width | 32 | 33.59 |
| pointer | next | box.height | 32 | 33.59 |
| pointer | nextIcon | cursor | default | pointer |
| pointer | nextIcon | box.x | 219 | 218.36 |
| pointer | nextIcon | box.y | 92 | 88.8 |
| pointer | grid | display | table | flex |
| pointer | grid | width | 231px | 235.156px |
| pointer | grid | height | 223.281px | 226.25px |
| pointer | grid | box.x | 12 | 8 |
| pointer | grid | box.y | 132 | 129.59 |
| pointer | grid | box.width | 231 | 235.16 |
| pointer | grid | box.height | 223.28 | 226.25 |
| pointer | weekday | width | 33px | 33.5938px |
| pointer | weekday | overflow | visible | hidden |
| pointer | weekday | box.x | 12 | 8 |
| pointer | weekday | box.y | 132 | 129.59 |
| pointer | week | width | 231px | 235.156px |
| pointer | week | height | 33px | 33.5938px |
| pointer | week | box.x | 12 | 8 |
| pointer | week | box.y | 158.28 | 155.88 |
| pointer | week | box.width | 231 | 235.16 |
| pointer | outsideDay | display | block | flex |
| pointer | outsideDay | width | 33px | 33.5938px |
| pointer | outsideDay | height | 33px | 33.5938px |
| pointer | outsideDay | gap | normal | 4px |
| pointer | outsideDay | border-radius | 0px | 8px |
| pointer | outsideDay | cursor | auto | pointer |
| pointer | outsideDay | box.x | 12 | 8 |
| pointer | outsideDay | box.y | 158.28 | 155.88 |
| pointer | day | display | block | flex |
| pointer | day | width | 33px | 33.5938px |
| pointer | day | height | 33px | 33.5938px |
| pointer | day | gap | normal | 4px |
| pointer | day | border-radius | 0px | 8px |
| pointer | day | cursor | auto | pointer |
| pointer | day | box.y | 199.28 | 197.47 |
| pointer | today | display | block | flex |
| pointer | today | width | 33px | 33.5938px |
| pointer | today | height | 33px | 33.5938px |
| pointer | today | gap | normal | 4px |
| pointer | today | font-weight | 400 | 600 |
| pointer | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| pointer | today | cursor | auto | pointer |
| pointer | today | box.x | 144 | 142.38 |
| pointer | today | box.y | 199.28 | 197.47 |
| pointer | picked | display | block | flex |
| pointer | picked | width | 33px | 33.5938px |
| pointer | picked | height | 33px | 33.5938px |
| pointer | picked | gap | normal | 4px |
| pointer | picked | border-radius | 0px | 8px |
| pointer | picked | cursor | auto | pointer |
| pointer | picked | box.x | 45 | 41.59 |
| pointer | picked | box.y | 240.28 | 239.06 |
| pointer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | separator | box.y | 383.28 | 379.84 |
| pointer | listGroup | height | 32px | 48px |
| pointer | listGroup | padding | 0px 8px | 8px |
| pointer | listGroup | box.y | 392.28 | 388.84 |
| pointer | listGroup | box.height | 32 | 48 |
| pointer | label | gap | normal | 8px |
| pointer | label | cursor | default | pointer |
| pointer | label | text-align | center | start |
| pointer | label | box.y | 441.28 | 461.84 |
| pointer | closedLabel | gap | normal | 8px |
| pointer | closedLabel | cursor | default | pointer |
| pointer | closedLabel | text-align | center | start |
| pointer | closedLabel | box.y | 392.28 | 396.84 |
| pointer | chevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | chevron | box.y | 449.28 | 469.84 |
| pointer | closedChevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | closedChevron | box.y | 400.28 | 404.84 |
| pointer | menu | box.y | 473.28 | 493.84 |
| pointer | item | padding | 8px | 6px 8px |
| pointer | item | cursor | default | pointer |
| pointer | item | text-align | left | start |
| pointer | item | box.y | 473.28 | 493.84 |
| pointer | box | cursor | default | pointer |
| pointer | box | text-align | left | start |
| pointer | box | box.y | 481.28 | 501.84 |
| pointer | boxCheck | cursor | default | pointer |
| pointer | boxCheck | text-align | left | start |
| pointer | boxCheck | box.y | 483.28 | 503.84 |
| pointer | newCalendar | padding | 8px | 6px 8px |
| pointer | newCalendar | cursor | default | pointer |
| pointer | newCalendar | text-align | left | start |
| pointer | newCalendarIcon | cursor | default | pointer |
| pointer | newCalendarIcon | text-align | left | start |
| pointer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | breadcrumbPage | width | 94px | 84.8438px |
| pointer | breadcrumbPage | box.width | 94 | 84.84 |
| pointer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | caption | display | block | flex |
| pointer | caption | width | 98px | 235.156px |
| pointer | caption | height | 20px | 33.5938px |
| pointer | caption | padding | 0px | 0px 33.6px |
| pointer | caption | font-weight | 500 | 400 |
| pointer | caption | box.x | 78.5 | 8 |
| pointer | caption | box.y | 90 | 80 |
| pointer | caption | box.width | 98 | 235.16 |
| pointer | caption | box.height | 20 | 33.59 |
| pointer | captionLabel | display | block | flex |
| pointer | captionLabel | width | 98px | 39.7812px |
| pointer | captionLabel | height | 20px | 24px |
| pointer | captionLabel | gap | normal | 4px |
| pointer | captionLabel | border-radius | 0px | 8px |
| pointer | captionLabel | box.y | 90 | 84.8 |
| pointer | captionLabel | box.width | 98 | 39.78 |
| pointer | captionLabel | box.height | 20 | 24 |
| pointer | captionSelect | shown | no | yes |
| day picked | calendar | width | 255px | 251.156px |
| day picked | calendar | height | 295.281px | 291.844px |
| day picked | calendar | padding | 12px | 8px |
| day picked | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| day picked | calendar | overflow | visible | auto |
| day picked | calendar | box.width | 255 | 251.16 |
| day picked | calendar | box.height | 295.28 | 291.84 |
| day picked | previous | width | 32px | 33.5938px |
| day picked | previous | height | 32px | 33.5938px |
| day picked | previous | padding | 0px 12px | 0px |
| day picked | previous | gap | 8px | normal |
| day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-radius | 8px | 10px |
| day picked | previous | cursor | default | pointer |
| day picked | previous | box.x | 12 | 8 |
| day picked | previous | box.y | 84 | 80 |
| day picked | previous | box.width | 32 | 33.59 |
| day picked | previous | box.height | 32 | 33.59 |
| day picked | next | width | 32px | 33.5938px |
| day picked | next | height | 32px | 33.5938px |
| day picked | next | padding | 0px 12px | 0px |
| day picked | next | gap | 8px | normal |
| day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-radius | 8px | 10px |
| day picked | next | cursor | default | pointer |
| day picked | next | box.x | 211 | 209.56 |
| day picked | next | box.y | 84 | 80 |
| day picked | next | box.width | 32 | 33.59 |
| day picked | next | box.height | 32 | 33.59 |
| day picked | grid | display | table | flex |
| day picked | grid | width | 231px | 235.156px |
| day picked | grid | height | 223.281px | 226.25px |
| day picked | grid | box.x | 12 | 8 |
| day picked | grid | box.y | 132 | 129.59 |
| day picked | grid | box.width | 231 | 235.16 |
| day picked | grid | box.height | 223.28 | 226.25 |
| day picked | weekday | width | 33px | 33.5938px |
| day picked | weekday | overflow | visible | hidden |
| day picked | weekday | box.x | 12 | 8 |
| day picked | weekday | box.y | 132 | 129.59 |
| day picked | outsideDay | display | block | flex |
| day picked | outsideDay | width | 33px | 33.5938px |
| day picked | outsideDay | height | 33px | 33.5938px |
| day picked | outsideDay | gap | normal | 4px |
| day picked | outsideDay | border-radius | 0px | 8px |
| day picked | outsideDay | cursor | auto | pointer |
| day picked | outsideDay | box.x | 12 | 8 |
| day picked | outsideDay | box.y | 158.28 | 155.88 |
| day picked | day | display | block | flex |
| day picked | day | width | 33px | 33.5938px |
| day picked | day | height | 33px | 33.5938px |
| day picked | day | gap | normal | 4px |
| day picked | day | border-radius | 0px | 8px |
| day picked | day | cursor | auto | pointer |
| day picked | day | box.y | 199.28 | 197.47 |
| day picked | today | display | block | flex |
| day picked | today | width | 33px | 33.5938px |
| day picked | today | height | 33px | 33.5938px |
| day picked | today | gap | normal | 4px |
| day picked | today | font-weight | 400 | 600 |
| day picked | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| day picked | today | cursor | auto | pointer |
| day picked | today | box.x | 144 | 142.38 |
| day picked | today | box.y | 199.28 | 197.47 |
| day picked | picked | display | block | flex |
| day picked | picked | width | 33px | 33.5938px |
| day picked | picked | height | 33px | 33.5938px |
| day picked | picked | gap | normal | 4px |
| day picked | picked | border-radius | 0px | 8px |
| day picked | picked | cursor | auto | pointer |
| day picked | picked | box.x | 45 | 41.59 |
| day picked | picked | box.y | 240.28 | 239.06 |
| day picked | caption | display | block | flex |
| day picked | caption | width | 98px | 235.156px |
| day picked | caption | height | 20px | 33.5938px |
| day picked | caption | padding | 0px | 0px 33.6px |
| day picked | caption | font-weight | 500 | 400 |
| day picked | caption | box.x | 78.5 | 8 |
| day picked | caption | box.y | 90 | 80 |
| day picked | caption | box.width | 98 | 235.16 |
| day picked | caption | box.height | 20 | 33.59 |
| day picked | captionLabel | display | block | flex |
| day picked | captionLabel | width | 98px | 39.7812px |
| day picked | captionLabel | height | 20px | 24px |
| day picked | captionLabel | gap | normal | 4px |
| day picked | captionLabel | border-radius | 0px | 8px |
| day picked | captionLabel | box.y | 90 | 84.8 |
| day picked | captionLabel | box.width | 98 | 39.78 |
| day picked | captionLabel | box.height | 20 | 24 |
| day picked | hoveredOrFocused | width | 33px | 33.5938px |
| day picked | hoveredOrFocused | height | 33px | 33.5938px |
| day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| day picked | chosenDay | shown | no | yes |
| day picked | captionSelect | shown | no | yes |
| next month | calendar | width | 255px | 251.156px |
| next month | calendar | height | 295.281px | 291.844px |
| next month | calendar | padding | 12px | 8px |
| next month | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| next month | calendar | overflow | visible | auto |
| next month | calendar | box.width | 255 | 251.16 |
| next month | calendar | box.height | 295.28 | 291.84 |
| next month | previous | width | 32px | 33.5938px |
| next month | previous | height | 32px | 33.5938px |
| next month | previous | padding | 0px 12px | 0px |
| next month | previous | gap | 8px | normal |
| next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-radius | 8px | 10px |
| next month | previous | cursor | default | pointer |
| next month | previous | box.x | 12 | 8 |
| next month | previous | box.y | 84 | 80 |
| next month | previous | box.width | 32 | 33.59 |
| next month | previous | box.height | 32 | 33.59 |
| next month | next | width | 32px | 33.5938px |
| next month | next | height | 32px | 33.5938px |
| next month | next | padding | 0px 12px | 0px |
| next month | next | gap | 8px | normal |
| next month | next | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-radius | 8px | 10px |
| next month | next | cursor | default | pointer |
| next month | next | box.x | 211 | 209.56 |
| next month | next | box.y | 84 | 80 |
| next month | next | box.width | 32 | 33.59 |
| next month | next | box.height | 32 | 33.59 |
| next month | grid | display | table | flex |
| next month | grid | width | 231px | 235.156px |
| next month | grid | height | 223.281px | 226.25px |
| next month | grid | box.x | 12 | 8 |
| next month | grid | box.y | 132 | 129.59 |
| next month | grid | box.width | 231 | 235.16 |
| next month | grid | box.height | 223.28 | 226.25 |
| next month | weekday | width | 33px | 33.5938px |
| next month | weekday | overflow | visible | hidden |
| next month | weekday | box.x | 12 | 8 |
| next month | weekday | box.y | 132 | 129.59 |
| next month | caption | display | block | flex |
| next month | caption | width | 113px | 235.156px |
| next month | caption | height | 20px | 33.5938px |
| next month | caption | padding | 0px | 0px 33.6px |
| next month | caption | font-weight | 500 | 400 |
| next month | caption | box.x | 71 | 8 |
| next month | caption | box.y | 90 | 80 |
| next month | caption | box.width | 113 | 235.16 |
| next month | caption | box.height | 20 | 33.59 |
| next month | captionLabel | display | block | flex |
| next month | captionLabel | width | 113px | 42.9062px |
| next month | captionLabel | height | 20px | 24px |
| next month | captionLabel | gap | normal | 4px |
| next month | captionLabel | border-radius | 0px | 8px |
| next month | captionLabel | box.x | 71 | 76.55 |
| next month | captionLabel | box.y | 90 | 84.8 |
| next month | captionLabel | box.width | 113 | 42.91 |
| next month | captionLabel | box.height | 20 | 24 |
| next month | captionSelect | shown | no | yes |
| userMenu | menu | value | {"x":251,"y":8,"width":239,"height":242.5} | {"x":251,"y":8,"width":224,"height":222.5} |
| userMenu | bottomFromTriggerBottom | value | 195 | 175 |
| userMenu | endFromTriggerEnd | value | 243 | 228 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| userMenu | itemFocus | value | {"background-color":"rgb(64, 64, 64)","color":"rgb(250, 250, 250)","outline":"none"} | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)","outline":"rgb(115, 115, 115) solid 2px"} |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | userAvatar | border-radius | 10px | 9999px |
| userMenu | userAvatar | cursor | default | pointer |
| userMenu | userAvatar | overflow | hidden | visible |
| userMenu | userAvatar | text-align | left | start |
| userMenu | userAvatarText | shown | no | yes |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | pickerGroup | height | 311.281px | 307.844px |
| userMenu | pickerGroup | box.height | 311.28 | 307.84 |
| userMenu | calendar | width | 255px | 251.156px |
| userMenu | calendar | height | 295.281px | 291.844px |
| userMenu | calendar | padding | 12px | 8px |
| userMenu | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| userMenu | calendar | overflow | visible | auto |
| userMenu | calendar | box.width | 255 | 251.16 |
| userMenu | calendar | box.height | 295.28 | 291.84 |
| userMenu | previous | width | 32px | 33.5938px |
| userMenu | previous | height | 32px | 33.5938px |
| userMenu | previous | padding | 0px 12px | 0px |
| userMenu | previous | gap | 8px | normal |
| userMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-radius | 8px | 10px |
| userMenu | previous | cursor | default | pointer |
| userMenu | previous | box.x | 12 | 8 |
| userMenu | previous | box.y | 84 | 80 |
| userMenu | previous | box.width | 32 | 33.59 |
| userMenu | previous | box.height | 32 | 33.59 |
| userMenu | previousIcon | cursor | default | pointer |
| userMenu | previousIcon | box.x | 20 | 16.8 |
| userMenu | previousIcon | box.y | 92 | 88.8 |
| userMenu | next | width | 32px | 33.5938px |
| userMenu | next | height | 32px | 33.5938px |
| userMenu | next | padding | 0px 12px | 0px |
| userMenu | next | gap | 8px | normal |
| userMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-radius | 8px | 10px |
| userMenu | next | cursor | default | pointer |
| userMenu | next | box.x | 211 | 209.56 |
| userMenu | next | box.y | 84 | 80 |
| userMenu | next | box.width | 32 | 33.59 |
| userMenu | next | box.height | 32 | 33.59 |
| userMenu | nextIcon | cursor | default | pointer |
| userMenu | nextIcon | box.x | 219 | 218.36 |
| userMenu | nextIcon | box.y | 92 | 88.8 |
| userMenu | grid | display | table | flex |
| userMenu | grid | width | 231px | 235.156px |
| userMenu | grid | height | 223.281px | 226.25px |
| userMenu | grid | box.x | 12 | 8 |
| userMenu | grid | box.y | 132 | 129.59 |
| userMenu | grid | box.width | 231 | 235.16 |
| userMenu | grid | box.height | 223.28 | 226.25 |
| userMenu | weekday | width | 33px | 33.5938px |
| userMenu | weekday | overflow | visible | hidden |
| userMenu | weekday | box.x | 12 | 8 |
| userMenu | weekday | box.y | 132 | 129.59 |
| userMenu | week | width | 231px | 235.156px |
| userMenu | week | height | 33px | 33.5938px |
| userMenu | week | box.x | 12 | 8 |
| userMenu | week | box.y | 158.28 | 155.88 |
| userMenu | week | box.width | 231 | 235.16 |
| userMenu | outsideDay | display | block | flex |
| userMenu | outsideDay | width | 33px | 33.5938px |
| userMenu | outsideDay | height | 33px | 33.5938px |
| userMenu | outsideDay | gap | normal | 4px |
| userMenu | outsideDay | border-radius | 0px | 8px |
| userMenu | outsideDay | cursor | auto | pointer |
| userMenu | outsideDay | box.x | 12 | 8 |
| userMenu | outsideDay | box.y | 158.28 | 155.88 |
| userMenu | day | display | block | flex |
| userMenu | day | width | 33px | 33.5938px |
| userMenu | day | height | 33px | 33.5938px |
| userMenu | day | gap | normal | 4px |
| userMenu | day | border-radius | 0px | 8px |
| userMenu | day | cursor | auto | pointer |
| userMenu | day | box.y | 199.28 | 197.47 |
| userMenu | today | display | block | flex |
| userMenu | today | width | 33px | 33.5938px |
| userMenu | today | height | 33px | 33.5938px |
| userMenu | today | gap | normal | 4px |
| userMenu | today | font-weight | 400 | 600 |
| userMenu | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| userMenu | today | cursor | auto | pointer |
| userMenu | today | box.x | 144 | 142.38 |
| userMenu | today | box.y | 199.28 | 197.47 |
| userMenu | picked | display | block | flex |
| userMenu | picked | width | 33px | 33.5938px |
| userMenu | picked | height | 33px | 33.5938px |
| userMenu | picked | gap | normal | 4px |
| userMenu | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| userMenu | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| userMenu | picked | border-radius | 0px | 8px |
| userMenu | picked | cursor | auto | pointer |
| userMenu | picked | box.x | 45 | 41.59 |
| userMenu | picked | box.y | 240.28 | 239.06 |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | separator | box.y | 383.28 | 379.84 |
| userMenu | listGroup | height | 136px | 152px |
| userMenu | listGroup | padding | 0px 8px | 8px |
| userMenu | listGroup | box.y | 392.28 | 388.84 |
| userMenu | listGroup | box.height | 136 | 152 |
| userMenu | label | gap | normal | 8px |
| userMenu | label | cursor | default | pointer |
| userMenu | label | text-align | center | start |
| userMenu | label | box.y | 392.28 | 396.84 |
| userMenu | closedLabel | gap | normal | 8px |
| userMenu | closedLabel | cursor | default | pointer |
| userMenu | closedLabel | text-align | center | start |
| userMenu | closedLabel | box.y | 545.28 | 565.84 |
| userMenu | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | center | start |
| userMenu | chevron | box.y | 400.28 | 404.84 |
| userMenu | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| userMenu | closedChevron | cursor | default | pointer |
| userMenu | closedChevron | text-align | center | start |
| userMenu | closedChevron | box.y | 553.28 | 573.84 |
| userMenu | menu | box.y | 424.28 | 428.84 |
| userMenu | item | padding | 8px | 6px 8px |
| userMenu | item | cursor | default | pointer |
| userMenu | item | text-align | left | start |
| userMenu | item | box.y | 424.28 | 428.84 |
| userMenu | box | cursor | default | pointer |
| userMenu | box | text-align | left | start |
| userMenu | box | box.y | 432.28 | 436.84 |
| userMenu | boxCheck | cursor | default | pointer |
| userMenu | boxCheck | text-align | left | start |
| userMenu | boxCheck | box.y | 434.28 | 438.84 |
| userMenu | offBox | cursor | default | pointer |
| userMenu | offBox | text-align | left | start |
| userMenu | offBox | box.y | 504.28 | 508.84 |
| userMenu | newCalendar | padding | 8px | 6px 8px |
| userMenu | newCalendar | cursor | default | pointer |
| userMenu | newCalendar | text-align | left | start |
| userMenu | newCalendarIcon | cursor | default | pointer |
| userMenu | newCalendarIcon | text-align | left | start |
| userMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | breadcrumbPage | width | 94px | 84.8438px |
| userMenu | breadcrumbPage | box.width | 94 | 84.84 |
| userMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | dropdown | display | block | flex |
| userMenu | dropdown | width | 239px | 224px |
| userMenu | dropdown | height | 242.5px | 222.5px |
| userMenu | dropdown | margin | 0px | 0px 5px 5px 4px |
| userMenu | dropdown | font-size | 16px | 14px |
| userMenu | dropdown | line-height | 24px | 20px |
| userMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | dropdown | position | static | fixed |
| userMenu | dropdown | top | auto | 0px |
| userMenu | dropdown | box.width | 239 | 224 |
| userMenu | dropdown | box.height | 242.5 | 222.5 |
| userMenu | dropdownLabel | display | block | flex |
| userMenu | dropdownLabel | width | 229px | 214px |
| userMenu | dropdownLabel | padding | 0px | 6px 4px |
| userMenu | dropdownLabel | gap | normal | 8px |
| userMenu | dropdownLabel | box.width | 229 | 214 |
| userMenu | dropdownAvatar | border-radius | 10px | 9999px |
| userMenu | dropdownAvatar | overflow | hidden | visible |
| userMenu | dropdownAvatar | text-align | left | start |
| userMenu | dropdownItem | width | 229px | 214px |
| userMenu | dropdownItem | height | 32px | 28px |
| userMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| userMenu | dropdownItem | gap | 8px | 6px |
| userMenu | dropdownItem | border-radius | 6px | 8px |
| userMenu | dropdownItem | box.width | 229 | 214 |
| userMenu | dropdownItem | box.height | 32 | 28 |
| userMenu | dropdownIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | dropdownIcon | box.x | 264 | 262 |
| userMenu | dropdownIcon | box.y | 75.5 | 73.5 |
| userMenu | dropdownSeparator | width | 237px | 222px |
| userMenu | dropdownSeparator | font-size | 16px | 14px |
| userMenu | dropdownSeparator | line-height | 24px | 20px |
| userMenu | dropdownSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | dropdownSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | dropdownSeparator | box.width | 237 | 222 |
| userMenu | caption | display | block | flex |
| userMenu | caption | width | 98px | 235.156px |
| userMenu | caption | height | 20px | 33.5938px |
| userMenu | caption | padding | 0px | 0px 33.6px |
| userMenu | caption | font-weight | 500 | 400 |
| userMenu | caption | box.x | 78.5 | 8 |
| userMenu | caption | box.y | 90 | 80 |
| userMenu | caption | box.width | 98 | 235.16 |
| userMenu | caption | box.height | 20 | 33.59 |
| userMenu | captionLabel | display | block | flex |
| userMenu | captionLabel | width | 98px | 39.7812px |
| userMenu | captionLabel | height | 20px | 24px |
| userMenu | captionLabel | gap | normal | 4px |
| userMenu | captionLabel | border-radius | 0px | 8px |
| userMenu | captionLabel | box.y | 90 | 84.8 |
| userMenu | captionLabel | box.width | 98 | 39.78 |
| userMenu | captionLabel | box.height | 20 | 24 |
| userMenu | captionSelect | shown | no | yes |

## standalone-tablet-light

Focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: Toggle Sidebar → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, userMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 68.51126875241322ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 68.51126875241322ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, nextMonthMotion:

- shadcn: ["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"shadcnm@example.comOctober 2026SuMoTuWeT\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.335113981046735ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.335113981046735ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition translate 200ms linear","div[sidebar-inner] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"My Calendars\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Favorites\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Other\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 44.17081489260175ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, pointer, keyboardEnter, keyboardSpace, allOpen, scrolled, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | calendars | value | ["Personal: on","Work: on","Family: off"] | ["Personal: on (aria-pressed=true)","Work: on (aria-pressed=true)","Family: off (aria-pressed=false)"] |
| behavior | calendarAtRest | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-12"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-12","focus":"body \"AMAlex Morganalex@example.comAMAlex Morg\""} |
| behavior | weekdays | value | ["Su","Mo","Tu","We","Th","Fr","Sa"] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | shadcnm@example.com | AMAlex Morganalex@example.com |
| behavior | userImage | value | true | false |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | itemHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | userHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | dayPointerHover | value | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)","cursor":"auto"} | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)","cursor":"auto"} |
| behavior | dayPointer.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | dayKeyboard | value | {"startsOn":"page start","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button[sidebar-menu-button] \"New Calendar\""}} | {"startsOn":"page start","tabsToReachADay":6,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(23, 23, 23)","color":"rgb(250, 250, 250)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | nextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | nextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | nextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | monthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | pointerFocus | value | button[sidebar-group-label] "My Calendars" | summary[sidebar-group-label] "My Calendars" |
| behavior | labelFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | toggle | value | ["Personal: on","Work: on","Family: off"] | ["Personal: off (aria-pressed=false)","Work: on (aria-pressed=true)","Family: on (aria-pressed=true)"] |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userAvatar | border-radius | 10px | 9999px |
| rest | userAvatar | cursor | default | pointer |
| rest | userAvatar | overflow | hidden | visible |
| rest | userAvatar | text-align | left | start |
| rest | userAvatarText | shown | no | yes |
| rest | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | pickerGroup | height | 311.281px | 307.844px |
| rest | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | pickerGroup | box.height | 311.28 | 307.84 |
| rest | calendar | width | 255px | 251.156px |
| rest | calendar | height | 295.281px | 291.844px |
| rest | calendar | padding | 12px | 8px |
| rest | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| rest | calendar | overflow | visible | auto |
| rest | calendar | box.width | 255 | 251.16 |
| rest | calendar | box.height | 295.28 | 291.84 |
| rest | previous | width | 32px | 33.5938px |
| rest | previous | height | 32px | 33.5938px |
| rest | previous | padding | 0px 12px | 0px |
| rest | previous | gap | 8px | normal |
| rest | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-radius | 8px | 10px |
| rest | previous | cursor | default | pointer |
| rest | previous | box.x | 12 | 8 |
| rest | previous | box.y | 84 | 80 |
| rest | previous | box.width | 32 | 33.59 |
| rest | previous | box.height | 32 | 33.59 |
| rest | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | previousIcon | cursor | default | pointer |
| rest | previousIcon | box.x | 20 | 16.8 |
| rest | previousIcon | box.y | 92 | 88.8 |
| rest | next | width | 32px | 33.5938px |
| rest | next | height | 32px | 33.5938px |
| rest | next | padding | 0px 12px | 0px |
| rest | next | gap | 8px | normal |
| rest | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-radius | 8px | 10px |
| rest | next | cursor | default | pointer |
| rest | next | box.x | 211 | 209.56 |
| rest | next | box.y | 84 | 80 |
| rest | next | box.width | 32 | 33.59 |
| rest | next | box.height | 32 | 33.59 |
| rest | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | nextIcon | cursor | default | pointer |
| rest | nextIcon | box.x | 219 | 218.36 |
| rest | nextIcon | box.y | 92 | 88.8 |
| rest | grid | display | table | flex |
| rest | grid | width | 231px | 235.156px |
| rest | grid | height | 223.281px | 226.25px |
| rest | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | grid | box.x | 12 | 8 |
| rest | grid | box.y | 132 | 129.59 |
| rest | grid | box.width | 231 | 235.16 |
| rest | grid | box.height | 223.28 | 226.25 |
| rest | weekday | width | 33px | 33.5938px |
| rest | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | weekday | overflow | visible | hidden |
| rest | weekday | box.x | 12 | 8 |
| rest | weekday | box.y | 132 | 129.59 |
| rest | week | width | 231px | 235.156px |
| rest | week | height | 33px | 33.5938px |
| rest | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | week | box.x | 12 | 8 |
| rest | week | box.y | 158.28 | 155.88 |
| rest | week | box.width | 231 | 235.16 |
| rest | outsideDay | display | block | flex |
| rest | outsideDay | width | 33px | 33.5938px |
| rest | outsideDay | height | 33px | 33.5938px |
| rest | outsideDay | gap | normal | 4px |
| rest | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | outsideDay | border-radius | 0px | 8px |
| rest | outsideDay | cursor | auto | pointer |
| rest | outsideDay | box.x | 12 | 8 |
| rest | outsideDay | box.y | 158.28 | 155.88 |
| rest | day | display | block | flex |
| rest | day | width | 33px | 33.5938px |
| rest | day | height | 33px | 33.5938px |
| rest | day | gap | normal | 4px |
| rest | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | day | border-radius | 0px | 8px |
| rest | day | cursor | auto | pointer |
| rest | day | box.y | 199.28 | 197.47 |
| rest | today | display | block | flex |
| rest | today | width | 33px | 33.5938px |
| rest | today | height | 33px | 33.5938px |
| rest | today | gap | normal | 4px |
| rest | today | font-weight | 400 | 600 |
| rest | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| rest | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| rest | today | cursor | auto | pointer |
| rest | today | box.x | 144 | 142.38 |
| rest | today | box.y | 199.28 | 197.47 |
| rest | picked | display | block | flex |
| rest | picked | width | 33px | 33.5938px |
| rest | picked | height | 33px | 33.5938px |
| rest | picked | gap | normal | 4px |
| rest | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| rest | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| rest | picked | border-radius | 0px | 8px |
| rest | picked | cursor | auto | pointer |
| rest | picked | box.x | 45 | 41.59 |
| rest | picked | box.y | 240.28 | 239.06 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 383.28 | 379.84 |
| rest | listGroup | height | 136px | 152px |
| rest | listGroup | padding | 0px 8px | 8px |
| rest | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | listGroup | box.y | 392.28 | 388.84 |
| rest | listGroup | box.height | 136 | 152 |
| rest | label | gap | normal | 8px |
| rest | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | label | cursor | default | pointer |
| rest | label | text-align | center | start |
| rest | label | box.y | 392.28 | 396.84 |
| rest | closedLabel | gap | normal | 8px |
| rest | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | closedLabel | cursor | default | pointer |
| rest | closedLabel | text-align | center | start |
| rest | closedLabel | box.y | 545.28 | 565.84 |
| rest | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | chevron | box.y | 400.28 | 404.84 |
| rest | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| rest | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | closedChevron | cursor | default | pointer |
| rest | closedChevron | text-align | center | start |
| rest | closedChevron | box.y | 553.28 | 573.84 |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | box.y | 424.28 | 428.84 |
| rest | item | padding | 8px | 6px 8px |
| rest | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | item | cursor | default | pointer |
| rest | item | text-align | left | start |
| rest | item | box.y | 424.28 | 428.84 |
| rest | box | cursor | default | pointer |
| rest | box | text-align | left | start |
| rest | box | box.y | 432.28 | 436.84 |
| rest | boxCheck | cursor | default | pointer |
| rest | boxCheck | text-align | left | start |
| rest | boxCheck | box.y | 434.28 | 438.84 |
| rest | offBox | cursor | default | pointer |
| rest | offBox | text-align | left | start |
| rest | offBox | box.y | 504.28 | 508.84 |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendar | padding | 8px | 6px 8px |
| rest | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendar | cursor | default | pointer |
| rest | newCalendar | text-align | left | start |
| rest | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendarIcon | cursor | default | pointer |
| rest | newCalendarIcon | text-align | left | start |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | caption | display | block | flex |
| rest | caption | width | 98px | 235.156px |
| rest | caption | height | 20px | 33.5938px |
| rest | caption | padding | 0px | 0px 33.6px |
| rest | caption | font-weight | 500 | 400 |
| rest | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | caption | box.x | 78.5 | 8 |
| rest | caption | box.y | 90 | 80 |
| rest | caption | box.width | 98 | 235.16 |
| rest | caption | box.height | 20 | 33.59 |
| rest | captionLabel | display | block | flex |
| rest | captionLabel | width | 98px | 39.7812px |
| rest | captionLabel | height | 20px | 24px |
| rest | captionLabel | gap | normal | 4px |
| rest | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | captionLabel | border-radius | 0px | 8px |
| rest | captionLabel | box.y | 90 | 84.8 |
| rest | captionLabel | box.width | 98 | 39.78 |
| rest | captionLabel | box.height | 20 | 24 |
| rest | captionSelect | shown | no | yes |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | visibility | visible | hidden |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | visibility | visible | hidden |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | user | visibility | visible | hidden |
| collapsed | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userAvatar | border-radius | 10px | 9999px |
| collapsed | userAvatar | cursor | default | pointer |
| collapsed | userAvatar | overflow | hidden | visible |
| collapsed | userAvatar | text-align | left | start |
| collapsed | userAvatar | visibility | visible | hidden |
| collapsed | userAvatarText | shown | no | yes |
| collapsed | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userText | visibility | visible | hidden |
| collapsed | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userName | visibility | visible | hidden |
| collapsed | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userEmail | visibility | visible | hidden |
| collapsed | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | userChevron | visibility | visible | hidden |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | visibility | visible | hidden |
| collapsed | pickerGroup | height | 311.281px | 307.844px |
| collapsed | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | pickerGroup | visibility | visible | hidden |
| collapsed | pickerGroup | box.height | 311.28 | 307.84 |
| collapsed | calendar | width | 255px | 251.156px |
| collapsed | calendar | height | 295.281px | 291.844px |
| collapsed | calendar | padding | 12px | 8px |
| collapsed | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| collapsed | calendar | overflow | visible | auto |
| collapsed | calendar | visibility | visible | hidden |
| collapsed | calendar | box.width | 255 | 251.16 |
| collapsed | calendar | box.height | 295.28 | 291.84 |
| collapsed | previous | width | 32px | 33.5938px |
| collapsed | previous | height | 32px | 33.5938px |
| collapsed | previous | padding | 0px 12px | 0px |
| collapsed | previous | gap | 8px | normal |
| collapsed | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-radius | 8px | 10px |
| collapsed | previous | cursor | default | pointer |
| collapsed | previous | visibility | visible | hidden |
| collapsed | previous | box.x | -244 | -248 |
| collapsed | previous | box.y | 84 | 80 |
| collapsed | previous | box.width | 32 | 33.59 |
| collapsed | previous | box.height | 32 | 33.59 |
| collapsed | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | previousIcon | cursor | default | pointer |
| collapsed | previousIcon | visibility | visible | hidden |
| collapsed | previousIcon | box.x | -236 | -239.2 |
| collapsed | previousIcon | box.y | 92 | 88.8 |
| collapsed | next | width | 32px | 33.5938px |
| collapsed | next | height | 32px | 33.5938px |
| collapsed | next | padding | 0px 12px | 0px |
| collapsed | next | gap | 8px | normal |
| collapsed | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-radius | 8px | 10px |
| collapsed | next | cursor | default | pointer |
| collapsed | next | visibility | visible | hidden |
| collapsed | next | box.x | -45 | -46.44 |
| collapsed | next | box.y | 84 | 80 |
| collapsed | next | box.width | 32 | 33.59 |
| collapsed | next | box.height | 32 | 33.59 |
| collapsed | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | nextIcon | cursor | default | pointer |
| collapsed | nextIcon | visibility | visible | hidden |
| collapsed | nextIcon | box.x | -37 | -37.64 |
| collapsed | nextIcon | box.y | 92 | 88.8 |
| collapsed | grid | display | table | flex |
| collapsed | grid | width | 231px | 235.156px |
| collapsed | grid | height | 223.281px | 226.25px |
| collapsed | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | grid | visibility | visible | hidden |
| collapsed | grid | box.x | -244 | -248 |
| collapsed | grid | box.y | 132 | 129.59 |
| collapsed | grid | box.width | 231 | 235.16 |
| collapsed | grid | box.height | 223.28 | 226.25 |
| collapsed | weekday | width | 33px | 33.5938px |
| collapsed | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | weekday | overflow | visible | hidden |
| collapsed | weekday | visibility | visible | hidden |
| collapsed | weekday | box.x | -244 | -248 |
| collapsed | weekday | box.y | 132 | 129.59 |
| collapsed | week | width | 231px | 235.156px |
| collapsed | week | height | 33px | 33.5938px |
| collapsed | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | week | visibility | visible | hidden |
| collapsed | week | box.x | -244 | -248 |
| collapsed | week | box.y | 158.28 | 155.88 |
| collapsed | week | box.width | 231 | 235.16 |
| collapsed | outsideDay | display | block | flex |
| collapsed | outsideDay | width | 33px | 33.5938px |
| collapsed | outsideDay | height | 33px | 33.5938px |
| collapsed | outsideDay | gap | normal | 4px |
| collapsed | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | outsideDay | border-radius | 0px | 8px |
| collapsed | outsideDay | cursor | auto | pointer |
| collapsed | outsideDay | visibility | visible | hidden |
| collapsed | outsideDay | box.x | -244 | -248 |
| collapsed | outsideDay | box.y | 158.28 | 155.88 |
| collapsed | day | display | block | flex |
| collapsed | day | width | 33px | 33.5938px |
| collapsed | day | height | 33px | 33.5938px |
| collapsed | day | gap | normal | 4px |
| collapsed | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | day | border-radius | 0px | 8px |
| collapsed | day | cursor | auto | pointer |
| collapsed | day | visibility | visible | hidden |
| collapsed | day | box.y | 199.28 | 197.47 |
| collapsed | today | display | block | flex |
| collapsed | today | width | 33px | 33.5938px |
| collapsed | today | height | 33px | 33.5938px |
| collapsed | today | gap | normal | 4px |
| collapsed | today | font-weight | 400 | 600 |
| collapsed | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| collapsed | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| collapsed | today | cursor | auto | pointer |
| collapsed | today | visibility | visible | hidden |
| collapsed | today | box.x | -112 | -113.62 |
| collapsed | today | box.y | 199.28 | 197.47 |
| collapsed | picked | display | block | flex |
| collapsed | picked | width | 33px | 33.5938px |
| collapsed | picked | height | 33px | 33.5938px |
| collapsed | picked | gap | normal | 4px |
| collapsed | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | picked | border-radius | 0px | 8px |
| collapsed | picked | cursor | auto | pointer |
| collapsed | picked | visibility | visible | hidden |
| collapsed | picked | box.x | -211 | -214.41 |
| collapsed | picked | box.y | 240.28 | 239.06 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | visibility | visible | hidden |
| collapsed | separator | box.y | 383.28 | 379.84 |
| collapsed | listGroup | height | 136px | 152px |
| collapsed | listGroup | padding | 0px 8px | 8px |
| collapsed | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | listGroup | visibility | visible | hidden |
| collapsed | listGroup | box.y | 392.28 | 388.84 |
| collapsed | listGroup | box.height | 136 | 152 |
| collapsed | label | gap | normal | 8px |
| collapsed | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | label | cursor | default | pointer |
| collapsed | label | text-align | center | start |
| collapsed | label | visibility | visible | hidden |
| collapsed | label | box.y | 392.28 | 396.84 |
| collapsed | closedLabel | gap | normal | 8px |
| collapsed | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | closedLabel | cursor | default | pointer |
| collapsed | closedLabel | text-align | center | start |
| collapsed | closedLabel | visibility | visible | hidden |
| collapsed | closedLabel | box.y | 545.28 | 565.84 |
| collapsed | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | chevron | visibility | visible | hidden |
| collapsed | chevron | box.y | 400.28 | 404.84 |
| collapsed | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| collapsed | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | closedChevron | cursor | default | pointer |
| collapsed | closedChevron | text-align | center | start |
| collapsed | closedChevron | visibility | visible | hidden |
| collapsed | closedChevron | box.y | 553.28 | 573.84 |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | visibility | visible | hidden |
| collapsed | menu | box.y | 424.28 | 428.84 |
| collapsed | item | padding | 8px | 6px 8px |
| collapsed | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | item | cursor | default | pointer |
| collapsed | item | text-align | left | start |
| collapsed | item | visibility | visible | hidden |
| collapsed | item | box.y | 424.28 | 428.84 |
| collapsed | box | cursor | default | pointer |
| collapsed | box | text-align | left | start |
| collapsed | box | visibility | visible | hidden |
| collapsed | box | box.y | 432.28 | 436.84 |
| collapsed | boxCheck | cursor | default | pointer |
| collapsed | boxCheck | text-align | left | start |
| collapsed | boxCheck | box.y | 434.28 | 438.84 |
| collapsed | offBox | cursor | default | pointer |
| collapsed | offBox | text-align | left | start |
| collapsed | offBox | visibility | visible | hidden |
| collapsed | offBox | box.y | 504.28 | 508.84 |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | footer | visibility | visible | hidden |
| collapsed | newCalendar | padding | 8px | 6px 8px |
| collapsed | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | newCalendar | cursor | default | pointer |
| collapsed | newCalendar | text-align | left | start |
| collapsed | newCalendar | visibility | visible | hidden |
| collapsed | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | newCalendarIcon | cursor | default | pointer |
| collapsed | newCalendarIcon | text-align | left | start |
| collapsed | newCalendarIcon | visibility | visible | hidden |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | rail | background-color | rgba(246, 246, 246, 0.11) | rgba(0, 0, 0, 0) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | breadcrumbPage | width | 94px | 84.8438px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.width | 94 | 84.84 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | caption | display | block | flex |
| collapsed | caption | width | 98px | 235.156px |
| collapsed | caption | height | 20px | 33.5938px |
| collapsed | caption | padding | 0px | 0px 33.6px |
| collapsed | caption | font-weight | 500 | 400 |
| collapsed | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | caption | visibility | visible | hidden |
| collapsed | caption | box.x | -177.5 | -248 |
| collapsed | caption | box.y | 90 | 80 |
| collapsed | caption | box.width | 98 | 235.16 |
| collapsed | caption | box.height | 20 | 33.59 |
| collapsed | captionLabel | display | block | flex |
| collapsed | captionLabel | width | 98px | 39.7812px |
| collapsed | captionLabel | height | 20px | 24px |
| collapsed | captionLabel | gap | normal | 4px |
| collapsed | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | captionLabel | border-radius | 0px | 8px |
| collapsed | captionLabel | visibility | visible | hidden |
| collapsed | captionLabel | box.y | 90 | 84.8 |
| collapsed | captionLabel | box.width | 98 | 39.78 |
| collapsed | captionLabel | box.height | 20 | 24 |
| collapsed | captionSelect | shown | no | yes |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | user | padding | 8px | 6px 8px |
| pointer | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | user | cursor | default | pointer |
| pointer | user | text-align | left | start |
| pointer | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userAvatar | border-radius | 10px | 9999px |
| pointer | userAvatar | cursor | default | pointer |
| pointer | userAvatar | overflow | hidden | visible |
| pointer | userAvatar | text-align | left | start |
| pointer | userAvatarText | shown | no | yes |
| pointer | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userText | cursor | default | pointer |
| pointer | userText | text-align | left | start |
| pointer | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userName | cursor | default | pointer |
| pointer | userName | text-align | left | start |
| pointer | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userEmail | cursor | default | pointer |
| pointer | userEmail | text-align | left | start |
| pointer | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userChevron | cursor | default | pointer |
| pointer | userChevron | text-align | left | start |
| pointer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | pickerGroup | height | 311.281px | 307.844px |
| pointer | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | pickerGroup | box.height | 311.28 | 307.84 |
| pointer | calendar | width | 255px | 251.156px |
| pointer | calendar | height | 295.281px | 291.844px |
| pointer | calendar | padding | 12px | 8px |
| pointer | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| pointer | calendar | overflow | visible | auto |
| pointer | calendar | box.width | 255 | 251.16 |
| pointer | calendar | box.height | 295.28 | 291.84 |
| pointer | previous | width | 32px | 33.5938px |
| pointer | previous | height | 32px | 33.5938px |
| pointer | previous | padding | 0px 12px | 0px |
| pointer | previous | gap | 8px | normal |
| pointer | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-radius | 8px | 10px |
| pointer | previous | cursor | default | pointer |
| pointer | previous | box.x | 12 | 8 |
| pointer | previous | box.y | 84 | 80 |
| pointer | previous | box.width | 32 | 33.59 |
| pointer | previous | box.height | 32 | 33.59 |
| pointer | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | previousIcon | cursor | default | pointer |
| pointer | previousIcon | box.x | 20 | 16.8 |
| pointer | previousIcon | box.y | 92 | 88.8 |
| pointer | next | width | 32px | 33.5938px |
| pointer | next | height | 32px | 33.5938px |
| pointer | next | padding | 0px 12px | 0px |
| pointer | next | gap | 8px | normal |
| pointer | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-radius | 8px | 10px |
| pointer | next | cursor | default | pointer |
| pointer | next | box.x | 211 | 209.56 |
| pointer | next | box.y | 84 | 80 |
| pointer | next | box.width | 32 | 33.59 |
| pointer | next | box.height | 32 | 33.59 |
| pointer | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | nextIcon | cursor | default | pointer |
| pointer | nextIcon | box.x | 219 | 218.36 |
| pointer | nextIcon | box.y | 92 | 88.8 |
| pointer | grid | display | table | flex |
| pointer | grid | width | 231px | 235.156px |
| pointer | grid | height | 223.281px | 226.25px |
| pointer | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | grid | box.x | 12 | 8 |
| pointer | grid | box.y | 132 | 129.59 |
| pointer | grid | box.width | 231 | 235.16 |
| pointer | grid | box.height | 223.28 | 226.25 |
| pointer | weekday | width | 33px | 33.5938px |
| pointer | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | weekday | overflow | visible | hidden |
| pointer | weekday | box.x | 12 | 8 |
| pointer | weekday | box.y | 132 | 129.59 |
| pointer | week | width | 231px | 235.156px |
| pointer | week | height | 33px | 33.5938px |
| pointer | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | week | box.x | 12 | 8 |
| pointer | week | box.y | 158.28 | 155.88 |
| pointer | week | box.width | 231 | 235.16 |
| pointer | outsideDay | display | block | flex |
| pointer | outsideDay | width | 33px | 33.5938px |
| pointer | outsideDay | height | 33px | 33.5938px |
| pointer | outsideDay | gap | normal | 4px |
| pointer | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | outsideDay | border-radius | 0px | 8px |
| pointer | outsideDay | cursor | auto | pointer |
| pointer | outsideDay | box.x | 12 | 8 |
| pointer | outsideDay | box.y | 158.28 | 155.88 |
| pointer | day | display | block | flex |
| pointer | day | width | 33px | 33.5938px |
| pointer | day | height | 33px | 33.5938px |
| pointer | day | gap | normal | 4px |
| pointer | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | day | border-radius | 0px | 8px |
| pointer | day | cursor | auto | pointer |
| pointer | day | box.y | 199.28 | 197.47 |
| pointer | today | display | block | flex |
| pointer | today | width | 33px | 33.5938px |
| pointer | today | height | 33px | 33.5938px |
| pointer | today | gap | normal | 4px |
| pointer | today | font-weight | 400 | 600 |
| pointer | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| pointer | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| pointer | today | cursor | auto | pointer |
| pointer | today | box.x | 144 | 142.38 |
| pointer | today | box.y | 199.28 | 197.47 |
| pointer | picked | display | block | flex |
| pointer | picked | width | 33px | 33.5938px |
| pointer | picked | height | 33px | 33.5938px |
| pointer | picked | gap | normal | 4px |
| pointer | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | picked | border-radius | 0px | 8px |
| pointer | picked | cursor | auto | pointer |
| pointer | picked | box.x | 45 | 41.59 |
| pointer | picked | box.y | 240.28 | 239.06 |
| pointer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| pointer | separator | box.y | 383.28 | 379.84 |
| pointer | listGroup | height | 32px | 48px |
| pointer | listGroup | padding | 0px 8px | 8px |
| pointer | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | listGroup | box.y | 392.28 | 388.84 |
| pointer | listGroup | box.height | 32 | 48 |
| pointer | label | gap | normal | 8px |
| pointer | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | label | cursor | default | pointer |
| pointer | label | text-align | center | start |
| pointer | label | box.y | 441.28 | 461.84 |
| pointer | closedLabel | gap | normal | 8px |
| pointer | closedLabel | cursor | default | pointer |
| pointer | closedLabel | text-align | center | start |
| pointer | closedLabel | box.y | 392.28 | 396.84 |
| pointer | chevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| pointer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | chevron | box.y | 449.28 | 469.84 |
| pointer | closedChevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | closedChevron | box.y | 400.28 | 404.84 |
| pointer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menu | box.y | 473.28 | 493.84 |
| pointer | item | padding | 8px | 6px 8px |
| pointer | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | item | cursor | default | pointer |
| pointer | item | text-align | left | start |
| pointer | item | box.y | 473.28 | 493.84 |
| pointer | box | cursor | default | pointer |
| pointer | box | text-align | left | start |
| pointer | box | box.y | 481.28 | 501.84 |
| pointer | boxCheck | cursor | default | pointer |
| pointer | boxCheck | text-align | left | start |
| pointer | boxCheck | box.y | 483.28 | 503.84 |
| pointer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendar | padding | 8px | 6px 8px |
| pointer | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendar | cursor | default | pointer |
| pointer | newCalendar | text-align | left | start |
| pointer | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendarIcon | cursor | default | pointer |
| pointer | newCalendarIcon | text-align | left | start |
| pointer | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| pointer | breadcrumbPage | width | 94px | 84.8438px |
| pointer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumbPage | box.width | 94 | 84.84 |
| pointer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | caption | display | block | flex |
| pointer | caption | width | 98px | 235.156px |
| pointer | caption | height | 20px | 33.5938px |
| pointer | caption | padding | 0px | 0px 33.6px |
| pointer | caption | font-weight | 500 | 400 |
| pointer | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | caption | box.x | 78.5 | 8 |
| pointer | caption | box.y | 90 | 80 |
| pointer | caption | box.width | 98 | 235.16 |
| pointer | caption | box.height | 20 | 33.59 |
| pointer | captionLabel | display | block | flex |
| pointer | captionLabel | width | 98px | 39.7812px |
| pointer | captionLabel | height | 20px | 24px |
| pointer | captionLabel | gap | normal | 4px |
| pointer | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | captionLabel | border-radius | 0px | 8px |
| pointer | captionLabel | box.y | 90 | 84.8 |
| pointer | captionLabel | box.width | 98 | 39.78 |
| pointer | captionLabel | box.height | 20 | 24 |
| pointer | captionSelect | shown | no | yes |
| day picked | calendar | width | 255px | 251.156px |
| day picked | calendar | height | 295.281px | 291.844px |
| day picked | calendar | padding | 12px | 8px |
| day picked | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| day picked | calendar | overflow | visible | auto |
| day picked | calendar | box.width | 255 | 251.16 |
| day picked | calendar | box.height | 295.28 | 291.84 |
| day picked | previous | width | 32px | 33.5938px |
| day picked | previous | height | 32px | 33.5938px |
| day picked | previous | padding | 0px 12px | 0px |
| day picked | previous | gap | 8px | normal |
| day picked | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-radius | 8px | 10px |
| day picked | previous | cursor | default | pointer |
| day picked | previous | box.x | 12 | 8 |
| day picked | previous | box.y | 84 | 80 |
| day picked | previous | box.width | 32 | 33.59 |
| day picked | previous | box.height | 32 | 33.59 |
| day picked | next | width | 32px | 33.5938px |
| day picked | next | height | 32px | 33.5938px |
| day picked | next | padding | 0px 12px | 0px |
| day picked | next | gap | 8px | normal |
| day picked | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-radius | 8px | 10px |
| day picked | next | cursor | default | pointer |
| day picked | next | box.x | 211 | 209.56 |
| day picked | next | box.y | 84 | 80 |
| day picked | next | box.width | 32 | 33.59 |
| day picked | next | box.height | 32 | 33.59 |
| day picked | grid | display | table | flex |
| day picked | grid | width | 231px | 235.156px |
| day picked | grid | height | 223.281px | 226.25px |
| day picked | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | grid | box.x | 12 | 8 |
| day picked | grid | box.y | 132 | 129.59 |
| day picked | grid | box.width | 231 | 235.16 |
| day picked | grid | box.height | 223.28 | 226.25 |
| day picked | weekday | width | 33px | 33.5938px |
| day picked | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| day picked | weekday | overflow | visible | hidden |
| day picked | weekday | box.x | 12 | 8 |
| day picked | weekday | box.y | 132 | 129.59 |
| day picked | outsideDay | display | block | flex |
| day picked | outsideDay | width | 33px | 33.5938px |
| day picked | outsideDay | height | 33px | 33.5938px |
| day picked | outsideDay | gap | normal | 4px |
| day picked | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| day picked | outsideDay | border-radius | 0px | 8px |
| day picked | outsideDay | cursor | auto | pointer |
| day picked | outsideDay | box.x | 12 | 8 |
| day picked | outsideDay | box.y | 158.28 | 155.88 |
| day picked | day | display | block | flex |
| day picked | day | width | 33px | 33.5938px |
| day picked | day | height | 33px | 33.5938px |
| day picked | day | gap | normal | 4px |
| day picked | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | day | border-radius | 0px | 8px |
| day picked | day | cursor | auto | pointer |
| day picked | day | box.y | 199.28 | 197.47 |
| day picked | today | display | block | flex |
| day picked | today | width | 33px | 33.5938px |
| day picked | today | height | 33px | 33.5938px |
| day picked | today | gap | normal | 4px |
| day picked | today | font-weight | 400 | 600 |
| day picked | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| day picked | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| day picked | today | cursor | auto | pointer |
| day picked | today | box.x | 144 | 142.38 |
| day picked | today | box.y | 199.28 | 197.47 |
| day picked | picked | display | block | flex |
| day picked | picked | width | 33px | 33.5938px |
| day picked | picked | height | 33px | 33.5938px |
| day picked | picked | gap | normal | 4px |
| day picked | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | picked | border-radius | 0px | 8px |
| day picked | picked | cursor | auto | pointer |
| day picked | picked | box.x | 45 | 41.59 |
| day picked | picked | box.y | 240.28 | 239.06 |
| day picked | caption | display | block | flex |
| day picked | caption | width | 98px | 235.156px |
| day picked | caption | height | 20px | 33.5938px |
| day picked | caption | padding | 0px | 0px 33.6px |
| day picked | caption | font-weight | 500 | 400 |
| day picked | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | caption | box.x | 78.5 | 8 |
| day picked | caption | box.y | 90 | 80 |
| day picked | caption | box.width | 98 | 235.16 |
| day picked | caption | box.height | 20 | 33.59 |
| day picked | captionLabel | display | block | flex |
| day picked | captionLabel | width | 98px | 39.7812px |
| day picked | captionLabel | height | 20px | 24px |
| day picked | captionLabel | gap | normal | 4px |
| day picked | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | captionLabel | border-radius | 0px | 8px |
| day picked | captionLabel | box.y | 90 | 84.8 |
| day picked | captionLabel | box.width | 98 | 39.78 |
| day picked | captionLabel | box.height | 20 | 24 |
| day picked | hoveredOrFocused | width | 33px | 33.5938px |
| day picked | hoveredOrFocused | height | 33px | 33.5938px |
| day picked | hoveredOrFocused | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| day picked | chosenDay | shown | no | yes |
| day picked | captionSelect | shown | no | yes |
| next month | calendar | width | 255px | 251.156px |
| next month | calendar | height | 295.281px | 291.844px |
| next month | calendar | padding | 12px | 8px |
| next month | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| next month | calendar | overflow | visible | auto |
| next month | calendar | box.width | 255 | 251.16 |
| next month | calendar | box.height | 295.28 | 291.84 |
| next month | previous | width | 32px | 33.5938px |
| next month | previous | height | 32px | 33.5938px |
| next month | previous | padding | 0px 12px | 0px |
| next month | previous | gap | 8px | normal |
| next month | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-radius | 8px | 10px |
| next month | previous | cursor | default | pointer |
| next month | previous | box.x | 12 | 8 |
| next month | previous | box.y | 84 | 80 |
| next month | previous | box.width | 32 | 33.59 |
| next month | previous | box.height | 32 | 33.59 |
| next month | next | width | 32px | 33.5938px |
| next month | next | height | 32px | 33.5938px |
| next month | next | padding | 0px 12px | 0px |
| next month | next | gap | 8px | normal |
| next month | next | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-radius | 8px | 10px |
| next month | next | cursor | default | pointer |
| next month | next | box.x | 211 | 209.56 |
| next month | next | box.y | 84 | 80 |
| next month | next | box.width | 32 | 33.59 |
| next month | next | box.height | 32 | 33.59 |
| next month | grid | display | table | flex |
| next month | grid | width | 231px | 235.156px |
| next month | grid | height | 223.281px | 226.25px |
| next month | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | grid | box.x | 12 | 8 |
| next month | grid | box.y | 132 | 129.59 |
| next month | grid | box.width | 231 | 235.16 |
| next month | grid | box.height | 223.28 | 226.25 |
| next month | weekday | width | 33px | 33.5938px |
| next month | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| next month | weekday | overflow | visible | hidden |
| next month | weekday | box.x | 12 | 8 |
| next month | weekday | box.y | 132 | 129.59 |
| next month | caption | display | block | flex |
| next month | caption | width | 113px | 235.156px |
| next month | caption | height | 20px | 33.5938px |
| next month | caption | padding | 0px | 0px 33.6px |
| next month | caption | font-weight | 500 | 400 |
| next month | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | caption | box.x | 71 | 8 |
| next month | caption | box.y | 90 | 80 |
| next month | caption | box.width | 113 | 235.16 |
| next month | caption | box.height | 20 | 33.59 |
| next month | captionLabel | display | block | flex |
| next month | captionLabel | width | 113px | 42.9062px |
| next month | captionLabel | height | 20px | 24px |
| next month | captionLabel | gap | normal | 4px |
| next month | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | captionLabel | border-radius | 0px | 8px |
| next month | captionLabel | box.x | 71 | 76.55 |
| next month | captionLabel | box.y | 90 | 84.8 |
| next month | captionLabel | box.width | 113 | 42.91 |
| next month | captionLabel | box.height | 20 | 24 |
| next month | captionSelect | shown | no | yes |
| userMenu | menu | value | {"x":251,"y":8,"width":239,"height":242.5} | {"x":251,"y":8,"width":224,"height":222.5} |
| userMenu | bottomFromTriggerBottom | value | 195 | 175 |
| userMenu | endFromTriggerEnd | value | 243 | 228 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | triggerOpen | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| userMenu | itemFocus | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"none"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"rgb(115, 115, 115) solid 2px"} |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | userAvatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userAvatar | border-radius | 10px | 9999px |
| userMenu | userAvatar | cursor | default | pointer |
| userMenu | userAvatar | overflow | hidden | visible |
| userMenu | userAvatar | text-align | left | start |
| userMenu | userAvatarText | shown | no | yes |
| userMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | pickerGroup | height | 311.281px | 307.844px |
| userMenu | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | pickerGroup | box.height | 311.28 | 307.84 |
| userMenu | calendar | width | 255px | 251.156px |
| userMenu | calendar | height | 295.281px | 291.844px |
| userMenu | calendar | padding | 12px | 8px |
| userMenu | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| userMenu | calendar | overflow | visible | auto |
| userMenu | calendar | box.width | 255 | 251.16 |
| userMenu | calendar | box.height | 295.28 | 291.84 |
| userMenu | previous | width | 32px | 33.5938px |
| userMenu | previous | height | 32px | 33.5938px |
| userMenu | previous | padding | 0px 12px | 0px |
| userMenu | previous | gap | 8px | normal |
| userMenu | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-radius | 8px | 10px |
| userMenu | previous | cursor | default | pointer |
| userMenu | previous | box.x | 12 | 8 |
| userMenu | previous | box.y | 84 | 80 |
| userMenu | previous | box.width | 32 | 33.59 |
| userMenu | previous | box.height | 32 | 33.59 |
| userMenu | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | previousIcon | cursor | default | pointer |
| userMenu | previousIcon | box.x | 20 | 16.8 |
| userMenu | previousIcon | box.y | 92 | 88.8 |
| userMenu | next | width | 32px | 33.5938px |
| userMenu | next | height | 32px | 33.5938px |
| userMenu | next | padding | 0px 12px | 0px |
| userMenu | next | gap | 8px | normal |
| userMenu | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-radius | 8px | 10px |
| userMenu | next | cursor | default | pointer |
| userMenu | next | box.x | 211 | 209.56 |
| userMenu | next | box.y | 84 | 80 |
| userMenu | next | box.width | 32 | 33.59 |
| userMenu | next | box.height | 32 | 33.59 |
| userMenu | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | nextIcon | cursor | default | pointer |
| userMenu | nextIcon | box.x | 219 | 218.36 |
| userMenu | nextIcon | box.y | 92 | 88.8 |
| userMenu | grid | display | table | flex |
| userMenu | grid | width | 231px | 235.156px |
| userMenu | grid | height | 223.281px | 226.25px |
| userMenu | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | grid | box.x | 12 | 8 |
| userMenu | grid | box.y | 132 | 129.59 |
| userMenu | grid | box.width | 231 | 235.16 |
| userMenu | grid | box.height | 223.28 | 226.25 |
| userMenu | weekday | width | 33px | 33.5938px |
| userMenu | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | weekday | overflow | visible | hidden |
| userMenu | weekday | box.x | 12 | 8 |
| userMenu | weekday | box.y | 132 | 129.59 |
| userMenu | week | width | 231px | 235.156px |
| userMenu | week | height | 33px | 33.5938px |
| userMenu | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | week | box.x | 12 | 8 |
| userMenu | week | box.y | 158.28 | 155.88 |
| userMenu | week | box.width | 231 | 235.16 |
| userMenu | outsideDay | display | block | flex |
| userMenu | outsideDay | width | 33px | 33.5938px |
| userMenu | outsideDay | height | 33px | 33.5938px |
| userMenu | outsideDay | gap | normal | 4px |
| userMenu | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | outsideDay | border-radius | 0px | 8px |
| userMenu | outsideDay | cursor | auto | pointer |
| userMenu | outsideDay | box.x | 12 | 8 |
| userMenu | outsideDay | box.y | 158.28 | 155.88 |
| userMenu | day | display | block | flex |
| userMenu | day | width | 33px | 33.5938px |
| userMenu | day | height | 33px | 33.5938px |
| userMenu | day | gap | normal | 4px |
| userMenu | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | day | border-radius | 0px | 8px |
| userMenu | day | cursor | auto | pointer |
| userMenu | day | box.y | 199.28 | 197.47 |
| userMenu | today | display | block | flex |
| userMenu | today | width | 33px | 33.5938px |
| userMenu | today | height | 33px | 33.5938px |
| userMenu | today | gap | normal | 4px |
| userMenu | today | font-weight | 400 | 600 |
| userMenu | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| userMenu | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| userMenu | today | cursor | auto | pointer |
| userMenu | today | box.x | 144 | 142.38 |
| userMenu | today | box.y | 199.28 | 197.47 |
| userMenu | picked | display | block | flex |
| userMenu | picked | width | 33px | 33.5938px |
| userMenu | picked | height | 33px | 33.5938px |
| userMenu | picked | gap | normal | 4px |
| userMenu | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| userMenu | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| userMenu | picked | border-radius | 0px | 8px |
| userMenu | picked | cursor | auto | pointer |
| userMenu | picked | box.x | 45 | 41.59 |
| userMenu | picked | box.y | 240.28 | 239.06 |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | separator | box.y | 383.28 | 379.84 |
| userMenu | listGroup | height | 136px | 152px |
| userMenu | listGroup | padding | 0px 8px | 8px |
| userMenu | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | listGroup | box.y | 392.28 | 388.84 |
| userMenu | listGroup | box.height | 136 | 152 |
| userMenu | label | gap | normal | 8px |
| userMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | label | cursor | default | pointer |
| userMenu | label | text-align | center | start |
| userMenu | label | box.y | 392.28 | 396.84 |
| userMenu | closedLabel | gap | normal | 8px |
| userMenu | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | closedLabel | cursor | default | pointer |
| userMenu | closedLabel | text-align | center | start |
| userMenu | closedLabel | box.y | 545.28 | 565.84 |
| userMenu | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| userMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | center | start |
| userMenu | chevron | box.y | 400.28 | 404.84 |
| userMenu | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| userMenu | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | closedChevron | cursor | default | pointer |
| userMenu | closedChevron | text-align | center | start |
| userMenu | closedChevron | box.y | 553.28 | 573.84 |
| userMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | box.y | 424.28 | 428.84 |
| userMenu | item | padding | 8px | 6px 8px |
| userMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | item | cursor | default | pointer |
| userMenu | item | text-align | left | start |
| userMenu | item | box.y | 424.28 | 428.84 |
| userMenu | box | cursor | default | pointer |
| userMenu | box | text-align | left | start |
| userMenu | box | box.y | 432.28 | 436.84 |
| userMenu | boxCheck | cursor | default | pointer |
| userMenu | boxCheck | text-align | left | start |
| userMenu | boxCheck | box.y | 434.28 | 438.84 |
| userMenu | offBox | cursor | default | pointer |
| userMenu | offBox | text-align | left | start |
| userMenu | offBox | box.y | 504.28 | 508.84 |
| userMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendar | padding | 8px | 6px 8px |
| userMenu | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendar | cursor | default | pointer |
| userMenu | newCalendar | text-align | left | start |
| userMenu | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendarIcon | cursor | default | pointer |
| userMenu | newCalendarIcon | text-align | left | start |
| userMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| userMenu | breadcrumbPage | width | 94px | 84.8438px |
| userMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | breadcrumbPage | box.width | 94 | 84.84 |
| userMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdown | display | block | flex |
| userMenu | dropdown | width | 239px | 224px |
| userMenu | dropdown | height | 242.5px | 222.5px |
| userMenu | dropdown | margin | 0px | 0px 5px 5px 4px |
| userMenu | dropdown | font-size | 16px | 14px |
| userMenu | dropdown | line-height | 24px | 20px |
| userMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | dropdown | position | static | fixed |
| userMenu | dropdown | top | auto | 0px |
| userMenu | dropdown | box.width | 239 | 224 |
| userMenu | dropdown | box.height | 242.5 | 222.5 |
| userMenu | dropdownLabel | display | block | flex |
| userMenu | dropdownLabel | width | 229px | 214px |
| userMenu | dropdownLabel | padding | 0px | 6px 4px |
| userMenu | dropdownLabel | gap | normal | 8px |
| userMenu | dropdownLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownLabel | box.width | 229 | 214 |
| userMenu | dropdownAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownAvatar | border-radius | 10px | 9999px |
| userMenu | dropdownAvatar | overflow | hidden | visible |
| userMenu | dropdownAvatar | text-align | left | start |
| userMenu | dropdownItem | width | 229px | 214px |
| userMenu | dropdownItem | height | 32px | 28px |
| userMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| userMenu | dropdownItem | gap | 8px | 6px |
| userMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownItem | border-radius | 6px | 8px |
| userMenu | dropdownItem | box.width | 229 | 214 |
| userMenu | dropdownItem | box.height | 32 | 28 |
| userMenu | dropdownIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | dropdownIcon | box.x | 264 | 262 |
| userMenu | dropdownIcon | box.y | 75.5 | 73.5 |
| userMenu | dropdownSeparator | width | 237px | 222px |
| userMenu | dropdownSeparator | font-size | 16px | 14px |
| userMenu | dropdownSeparator | line-height | 24px | 20px |
| userMenu | dropdownSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | dropdownSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | dropdownSeparator | box.width | 237 | 222 |
| userMenu | caption | display | block | flex |
| userMenu | caption | width | 98px | 235.156px |
| userMenu | caption | height | 20px | 33.5938px |
| userMenu | caption | padding | 0px | 0px 33.6px |
| userMenu | caption | font-weight | 500 | 400 |
| userMenu | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | caption | box.x | 78.5 | 8 |
| userMenu | caption | box.y | 90 | 80 |
| userMenu | caption | box.width | 98 | 235.16 |
| userMenu | caption | box.height | 20 | 33.59 |
| userMenu | captionLabel | display | block | flex |
| userMenu | captionLabel | width | 98px | 39.7812px |
| userMenu | captionLabel | height | 20px | 24px |
| userMenu | captionLabel | gap | normal | 4px |
| userMenu | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | captionLabel | border-radius | 0px | 8px |
| userMenu | captionLabel | box.y | 90 | 84.8 |
| userMenu | captionLabel | box.width | 98 | 39.78 |
| userMenu | captionLabel | box.height | 20 | 24 |
| userMenu | captionSelect | shown | no | yes |

## standalone-tablet-dark

Focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → AMAlex Morganalex@example.com.

Collapsed focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → outside the block → shadcnm@example.com. RemixCN: Toggle Sidebar → outside the block → Toggle Sidebar.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, userMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 68.53425744961123ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, nextMonthMotion:

- shadcn: ["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"shadcnm@example.comOctober 2026SuMoTuWeT\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.33107540358573ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.33107540358573ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition translate 200ms linear","div[sidebar-inner] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"My Calendars\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Favorites\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Other\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 44.15974770271502ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, dayPointerHover, pointer, keyboardEnter, keyboardSpace, allOpen, scrolled, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | calendars | value | ["Personal: on","Work: on","Family: off"] | ["Personal: on (aria-pressed=true)","Work: on (aria-pressed=true)","Family: off (aria-pressed=false)"] |
| behavior | calendarAtRest | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-12"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-12","focus":"body \"AMAlex Morganalex@example.comAMAlex Morg\""} |
| behavior | weekdays | value | ["Su","Mo","Tu","We","Th","Fr","Sa"] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | shadcnm@example.com | AMAlex Morganalex@example.com |
| behavior | userImage | value | true | false |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | itemHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | userHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | dayPointer.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | dayKeyboard | value | {"startsOn":"page start","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button[sidebar-menu-button] \"New Calendar\""}} | {"startsOn":"page start","tabsToReachADay":6,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(229, 229, 229)","color":"rgb(23, 23, 23)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | nextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | nextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | nextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | monthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | pointerFocus | value | button[sidebar-group-label] "My Calendars" | summary[sidebar-group-label] "My Calendars" |
| behavior | labelFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | toggle | value | ["Personal: on","Work: on","Family: off"] | ["Personal: off (aria-pressed=false)","Work: on (aria-pressed=true)","Family: on (aria-pressed=true)"] |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | userAvatar | border-radius | 10px | 9999px |
| rest | userAvatar | cursor | default | pointer |
| rest | userAvatar | overflow | hidden | visible |
| rest | userAvatar | text-align | left | start |
| rest | userAvatarText | shown | no | yes |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | pickerGroup | height | 311.281px | 307.844px |
| rest | pickerGroup | box.height | 311.28 | 307.84 |
| rest | calendar | width | 255px | 251.156px |
| rest | calendar | height | 295.281px | 291.844px |
| rest | calendar | padding | 12px | 8px |
| rest | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| rest | calendar | overflow | visible | auto |
| rest | calendar | box.width | 255 | 251.16 |
| rest | calendar | box.height | 295.28 | 291.84 |
| rest | previous | width | 32px | 33.5938px |
| rest | previous | height | 32px | 33.5938px |
| rest | previous | padding | 0px 12px | 0px |
| rest | previous | gap | 8px | normal |
| rest | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-radius | 8px | 10px |
| rest | previous | cursor | default | pointer |
| rest | previous | box.x | 12 | 8 |
| rest | previous | box.y | 84 | 80 |
| rest | previous | box.width | 32 | 33.59 |
| rest | previous | box.height | 32 | 33.59 |
| rest | previousIcon | cursor | default | pointer |
| rest | previousIcon | box.x | 20 | 16.8 |
| rest | previousIcon | box.y | 92 | 88.8 |
| rest | next | width | 32px | 33.5938px |
| rest | next | height | 32px | 33.5938px |
| rest | next | padding | 0px 12px | 0px |
| rest | next | gap | 8px | normal |
| rest | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-radius | 8px | 10px |
| rest | next | cursor | default | pointer |
| rest | next | box.x | 211 | 209.56 |
| rest | next | box.y | 84 | 80 |
| rest | next | box.width | 32 | 33.59 |
| rest | next | box.height | 32 | 33.59 |
| rest | nextIcon | cursor | default | pointer |
| rest | nextIcon | box.x | 219 | 218.36 |
| rest | nextIcon | box.y | 92 | 88.8 |
| rest | grid | display | table | flex |
| rest | grid | width | 231px | 235.156px |
| rest | grid | height | 223.281px | 226.25px |
| rest | grid | box.x | 12 | 8 |
| rest | grid | box.y | 132 | 129.59 |
| rest | grid | box.width | 231 | 235.16 |
| rest | grid | box.height | 223.28 | 226.25 |
| rest | weekday | width | 33px | 33.5938px |
| rest | weekday | overflow | visible | hidden |
| rest | weekday | box.x | 12 | 8 |
| rest | weekday | box.y | 132 | 129.59 |
| rest | week | width | 231px | 235.156px |
| rest | week | height | 33px | 33.5938px |
| rest | week | box.x | 12 | 8 |
| rest | week | box.y | 158.28 | 155.88 |
| rest | week | box.width | 231 | 235.16 |
| rest | outsideDay | display | block | flex |
| rest | outsideDay | width | 33px | 33.5938px |
| rest | outsideDay | height | 33px | 33.5938px |
| rest | outsideDay | gap | normal | 4px |
| rest | outsideDay | border-radius | 0px | 8px |
| rest | outsideDay | cursor | auto | pointer |
| rest | outsideDay | box.x | 12 | 8 |
| rest | outsideDay | box.y | 158.28 | 155.88 |
| rest | day | display | block | flex |
| rest | day | width | 33px | 33.5938px |
| rest | day | height | 33px | 33.5938px |
| rest | day | gap | normal | 4px |
| rest | day | border-radius | 0px | 8px |
| rest | day | cursor | auto | pointer |
| rest | day | box.y | 199.28 | 197.47 |
| rest | today | display | block | flex |
| rest | today | width | 33px | 33.5938px |
| rest | today | height | 33px | 33.5938px |
| rest | today | gap | normal | 4px |
| rest | today | font-weight | 400 | 600 |
| rest | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| rest | today | cursor | auto | pointer |
| rest | today | box.x | 144 | 142.38 |
| rest | today | box.y | 199.28 | 197.47 |
| rest | picked | display | block | flex |
| rest | picked | width | 33px | 33.5938px |
| rest | picked | height | 33px | 33.5938px |
| rest | picked | gap | normal | 4px |
| rest | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| rest | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| rest | picked | border-radius | 0px | 8px |
| rest | picked | cursor | auto | pointer |
| rest | picked | box.x | 45 | 41.59 |
| rest | picked | box.y | 240.28 | 239.06 |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 383.28 | 379.84 |
| rest | listGroup | height | 136px | 152px |
| rest | listGroup | padding | 0px 8px | 8px |
| rest | listGroup | box.y | 392.28 | 388.84 |
| rest | listGroup | box.height | 136 | 152 |
| rest | label | gap | normal | 8px |
| rest | label | cursor | default | pointer |
| rest | label | text-align | center | start |
| rest | label | box.y | 392.28 | 396.84 |
| rest | closedLabel | gap | normal | 8px |
| rest | closedLabel | cursor | default | pointer |
| rest | closedLabel | text-align | center | start |
| rest | closedLabel | box.y | 545.28 | 565.84 |
| rest | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | chevron | box.y | 400.28 | 404.84 |
| rest | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| rest | closedChevron | cursor | default | pointer |
| rest | closedChevron | text-align | center | start |
| rest | closedChevron | box.y | 553.28 | 573.84 |
| rest | menu | box.y | 424.28 | 428.84 |
| rest | item | padding | 8px | 6px 8px |
| rest | item | cursor | default | pointer |
| rest | item | text-align | left | start |
| rest | item | box.y | 424.28 | 428.84 |
| rest | box | cursor | default | pointer |
| rest | box | text-align | left | start |
| rest | box | box.y | 432.28 | 436.84 |
| rest | boxCheck | cursor | default | pointer |
| rest | boxCheck | text-align | left | start |
| rest | boxCheck | box.y | 434.28 | 438.84 |
| rest | offBox | cursor | default | pointer |
| rest | offBox | text-align | left | start |
| rest | offBox | box.y | 504.28 | 508.84 |
| rest | newCalendar | padding | 8px | 6px 8px |
| rest | newCalendar | cursor | default | pointer |
| rest | newCalendar | text-align | left | start |
| rest | newCalendarIcon | cursor | default | pointer |
| rest | newCalendarIcon | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | caption | display | block | flex |
| rest | caption | width | 98px | 235.156px |
| rest | caption | height | 20px | 33.5938px |
| rest | caption | padding | 0px | 0px 33.6px |
| rest | caption | font-weight | 500 | 400 |
| rest | caption | box.x | 78.5 | 8 |
| rest | caption | box.y | 90 | 80 |
| rest | caption | box.width | 98 | 235.16 |
| rest | caption | box.height | 20 | 33.59 |
| rest | captionLabel | display | block | flex |
| rest | captionLabel | width | 98px | 39.7812px |
| rest | captionLabel | height | 20px | 24px |
| rest | captionLabel | gap | normal | 4px |
| rest | captionLabel | border-radius | 0px | 8px |
| rest | captionLabel | box.y | 90 | 84.8 |
| rest | captionLabel | box.width | 98 | 39.78 |
| rest | captionLabel | box.height | 20 | 24 |
| rest | captionSelect | shown | no | yes |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inner | visibility | visible | hidden |
| collapsed | header | visibility | visible | hidden |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | user | visibility | visible | hidden |
| collapsed | userAvatar | border-radius | 10px | 9999px |
| collapsed | userAvatar | cursor | default | pointer |
| collapsed | userAvatar | overflow | hidden | visible |
| collapsed | userAvatar | text-align | left | start |
| collapsed | userAvatar | visibility | visible | hidden |
| collapsed | userAvatarText | shown | no | yes |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userText | visibility | visible | hidden |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userName | visibility | visible | hidden |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userEmail | visibility | visible | hidden |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | userChevron | visibility | visible | hidden |
| collapsed | content | visibility | visible | hidden |
| collapsed | pickerGroup | height | 311.281px | 307.844px |
| collapsed | pickerGroup | visibility | visible | hidden |
| collapsed | pickerGroup | box.height | 311.28 | 307.84 |
| collapsed | calendar | width | 255px | 251.156px |
| collapsed | calendar | height | 295.281px | 291.844px |
| collapsed | calendar | padding | 12px | 8px |
| collapsed | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| collapsed | calendar | overflow | visible | auto |
| collapsed | calendar | visibility | visible | hidden |
| collapsed | calendar | box.width | 255 | 251.16 |
| collapsed | calendar | box.height | 295.28 | 291.84 |
| collapsed | previous | width | 32px | 33.5938px |
| collapsed | previous | height | 32px | 33.5938px |
| collapsed | previous | padding | 0px 12px | 0px |
| collapsed | previous | gap | 8px | normal |
| collapsed | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-radius | 8px | 10px |
| collapsed | previous | cursor | default | pointer |
| collapsed | previous | visibility | visible | hidden |
| collapsed | previous | box.x | -244 | -248 |
| collapsed | previous | box.y | 84 | 80 |
| collapsed | previous | box.width | 32 | 33.59 |
| collapsed | previous | box.height | 32 | 33.59 |
| collapsed | previousIcon | cursor | default | pointer |
| collapsed | previousIcon | visibility | visible | hidden |
| collapsed | previousIcon | box.x | -236 | -239.2 |
| collapsed | previousIcon | box.y | 92 | 88.8 |
| collapsed | next | width | 32px | 33.5938px |
| collapsed | next | height | 32px | 33.5938px |
| collapsed | next | padding | 0px 12px | 0px |
| collapsed | next | gap | 8px | normal |
| collapsed | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-radius | 8px | 10px |
| collapsed | next | cursor | default | pointer |
| collapsed | next | visibility | visible | hidden |
| collapsed | next | box.x | -45 | -46.44 |
| collapsed | next | box.y | 84 | 80 |
| collapsed | next | box.width | 32 | 33.59 |
| collapsed | next | box.height | 32 | 33.59 |
| collapsed | nextIcon | cursor | default | pointer |
| collapsed | nextIcon | visibility | visible | hidden |
| collapsed | nextIcon | box.x | -37 | -37.64 |
| collapsed | nextIcon | box.y | 92 | 88.8 |
| collapsed | grid | display | table | flex |
| collapsed | grid | width | 231px | 235.156px |
| collapsed | grid | height | 223.281px | 226.25px |
| collapsed | grid | visibility | visible | hidden |
| collapsed | grid | box.x | -244 | -248 |
| collapsed | grid | box.y | 132 | 129.59 |
| collapsed | grid | box.width | 231 | 235.16 |
| collapsed | grid | box.height | 223.28 | 226.25 |
| collapsed | weekday | width | 33px | 33.5938px |
| collapsed | weekday | overflow | visible | hidden |
| collapsed | weekday | visibility | visible | hidden |
| collapsed | weekday | box.x | -244 | -248 |
| collapsed | weekday | box.y | 132 | 129.59 |
| collapsed | week | width | 231px | 235.156px |
| collapsed | week | height | 33px | 33.5938px |
| collapsed | week | visibility | visible | hidden |
| collapsed | week | box.x | -244 | -248 |
| collapsed | week | box.y | 158.28 | 155.88 |
| collapsed | week | box.width | 231 | 235.16 |
| collapsed | outsideDay | display | block | flex |
| collapsed | outsideDay | width | 33px | 33.5938px |
| collapsed | outsideDay | height | 33px | 33.5938px |
| collapsed | outsideDay | gap | normal | 4px |
| collapsed | outsideDay | border-radius | 0px | 8px |
| collapsed | outsideDay | cursor | auto | pointer |
| collapsed | outsideDay | visibility | visible | hidden |
| collapsed | outsideDay | box.x | -244 | -248 |
| collapsed | outsideDay | box.y | 158.28 | 155.88 |
| collapsed | day | display | block | flex |
| collapsed | day | width | 33px | 33.5938px |
| collapsed | day | height | 33px | 33.5938px |
| collapsed | day | gap | normal | 4px |
| collapsed | day | border-radius | 0px | 8px |
| collapsed | day | cursor | auto | pointer |
| collapsed | day | visibility | visible | hidden |
| collapsed | day | box.y | 199.28 | 197.47 |
| collapsed | today | display | block | flex |
| collapsed | today | width | 33px | 33.5938px |
| collapsed | today | height | 33px | 33.5938px |
| collapsed | today | gap | normal | 4px |
| collapsed | today | font-weight | 400 | 600 |
| collapsed | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| collapsed | today | cursor | auto | pointer |
| collapsed | today | visibility | visible | hidden |
| collapsed | today | box.x | -112 | -113.62 |
| collapsed | today | box.y | 199.28 | 197.47 |
| collapsed | picked | display | block | flex |
| collapsed | picked | width | 33px | 33.5938px |
| collapsed | picked | height | 33px | 33.5938px |
| collapsed | picked | gap | normal | 4px |
| collapsed | picked | border-radius | 0px | 8px |
| collapsed | picked | cursor | auto | pointer |
| collapsed | picked | visibility | visible | hidden |
| collapsed | picked | box.x | -211 | -214.41 |
| collapsed | picked | box.y | 240.28 | 239.06 |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | visibility | visible | hidden |
| collapsed | separator | box.y | 383.28 | 379.84 |
| collapsed | listGroup | height | 136px | 152px |
| collapsed | listGroup | padding | 0px 8px | 8px |
| collapsed | listGroup | visibility | visible | hidden |
| collapsed | listGroup | box.y | 392.28 | 388.84 |
| collapsed | listGroup | box.height | 136 | 152 |
| collapsed | label | gap | normal | 8px |
| collapsed | label | cursor | default | pointer |
| collapsed | label | text-align | center | start |
| collapsed | label | visibility | visible | hidden |
| collapsed | label | box.y | 392.28 | 396.84 |
| collapsed | closedLabel | gap | normal | 8px |
| collapsed | closedLabel | cursor | default | pointer |
| collapsed | closedLabel | text-align | center | start |
| collapsed | closedLabel | visibility | visible | hidden |
| collapsed | closedLabel | box.y | 545.28 | 565.84 |
| collapsed | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | chevron | visibility | visible | hidden |
| collapsed | chevron | box.y | 400.28 | 404.84 |
| collapsed | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| collapsed | closedChevron | cursor | default | pointer |
| collapsed | closedChevron | text-align | center | start |
| collapsed | closedChevron | visibility | visible | hidden |
| collapsed | closedChevron | box.y | 553.28 | 573.84 |
| collapsed | menu | visibility | visible | hidden |
| collapsed | menu | box.y | 424.28 | 428.84 |
| collapsed | item | padding | 8px | 6px 8px |
| collapsed | item | cursor | default | pointer |
| collapsed | item | text-align | left | start |
| collapsed | item | visibility | visible | hidden |
| collapsed | item | box.y | 424.28 | 428.84 |
| collapsed | box | cursor | default | pointer |
| collapsed | box | text-align | left | start |
| collapsed | box | visibility | visible | hidden |
| collapsed | box | box.y | 432.28 | 436.84 |
| collapsed | boxCheck | cursor | default | pointer |
| collapsed | boxCheck | text-align | left | start |
| collapsed | boxCheck | box.y | 434.28 | 438.84 |
| collapsed | offBox | cursor | default | pointer |
| collapsed | offBox | text-align | left | start |
| collapsed | offBox | visibility | visible | hidden |
| collapsed | offBox | box.y | 504.28 | 508.84 |
| collapsed | footer | visibility | visible | hidden |
| collapsed | newCalendar | padding | 8px | 6px 8px |
| collapsed | newCalendar | cursor | default | pointer |
| collapsed | newCalendar | text-align | left | start |
| collapsed | newCalendar | visibility | visible | hidden |
| collapsed | newCalendarIcon | cursor | default | pointer |
| collapsed | newCalendarIcon | text-align | left | start |
| collapsed | newCalendarIcon | visibility | visible | hidden |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | breadcrumbPage | width | 94px | 84.8438px |
| collapsed | breadcrumbPage | box.width | 94 | 84.84 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | caption | display | block | flex |
| collapsed | caption | width | 98px | 235.156px |
| collapsed | caption | height | 20px | 33.5938px |
| collapsed | caption | padding | 0px | 0px 33.6px |
| collapsed | caption | font-weight | 500 | 400 |
| collapsed | caption | visibility | visible | hidden |
| collapsed | caption | box.x | -177.5 | -248 |
| collapsed | caption | box.y | 90 | 80 |
| collapsed | caption | box.width | 98 | 235.16 |
| collapsed | caption | box.height | 20 | 33.59 |
| collapsed | captionLabel | display | block | flex |
| collapsed | captionLabel | width | 98px | 39.7812px |
| collapsed | captionLabel | height | 20px | 24px |
| collapsed | captionLabel | gap | normal | 4px |
| collapsed | captionLabel | border-radius | 0px | 8px |
| collapsed | captionLabel | visibility | visible | hidden |
| collapsed | captionLabel | box.y | 90 | 84.8 |
| collapsed | captionLabel | box.width | 98 | 39.78 |
| collapsed | captionLabel | box.height | 20 | 24 |
| collapsed | captionSelect | shown | no | yes |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] |
| pointer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | user | padding | 8px | 6px 8px |
| pointer | user | cursor | default | pointer |
| pointer | user | text-align | left | start |
| pointer | userAvatar | border-radius | 10px | 9999px |
| pointer | userAvatar | cursor | default | pointer |
| pointer | userAvatar | overflow | hidden | visible |
| pointer | userAvatar | text-align | left | start |
| pointer | userAvatarText | shown | no | yes |
| pointer | userText | cursor | default | pointer |
| pointer | userText | text-align | left | start |
| pointer | userName | cursor | default | pointer |
| pointer | userName | text-align | left | start |
| pointer | userEmail | cursor | default | pointer |
| pointer | userEmail | text-align | left | start |
| pointer | userChevron | cursor | default | pointer |
| pointer | userChevron | text-align | left | start |
| pointer | pickerGroup | height | 311.281px | 307.844px |
| pointer | pickerGroup | box.height | 311.28 | 307.84 |
| pointer | calendar | width | 255px | 251.156px |
| pointer | calendar | height | 295.281px | 291.844px |
| pointer | calendar | padding | 12px | 8px |
| pointer | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| pointer | calendar | overflow | visible | auto |
| pointer | calendar | box.width | 255 | 251.16 |
| pointer | calendar | box.height | 295.28 | 291.84 |
| pointer | previous | width | 32px | 33.5938px |
| pointer | previous | height | 32px | 33.5938px |
| pointer | previous | padding | 0px 12px | 0px |
| pointer | previous | gap | 8px | normal |
| pointer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-radius | 8px | 10px |
| pointer | previous | cursor | default | pointer |
| pointer | previous | box.x | 12 | 8 |
| pointer | previous | box.y | 84 | 80 |
| pointer | previous | box.width | 32 | 33.59 |
| pointer | previous | box.height | 32 | 33.59 |
| pointer | previousIcon | cursor | default | pointer |
| pointer | previousIcon | box.x | 20 | 16.8 |
| pointer | previousIcon | box.y | 92 | 88.8 |
| pointer | next | width | 32px | 33.5938px |
| pointer | next | height | 32px | 33.5938px |
| pointer | next | padding | 0px 12px | 0px |
| pointer | next | gap | 8px | normal |
| pointer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-radius | 8px | 10px |
| pointer | next | cursor | default | pointer |
| pointer | next | box.x | 211 | 209.56 |
| pointer | next | box.y | 84 | 80 |
| pointer | next | box.width | 32 | 33.59 |
| pointer | next | box.height | 32 | 33.59 |
| pointer | nextIcon | cursor | default | pointer |
| pointer | nextIcon | box.x | 219 | 218.36 |
| pointer | nextIcon | box.y | 92 | 88.8 |
| pointer | grid | display | table | flex |
| pointer | grid | width | 231px | 235.156px |
| pointer | grid | height | 223.281px | 226.25px |
| pointer | grid | box.x | 12 | 8 |
| pointer | grid | box.y | 132 | 129.59 |
| pointer | grid | box.width | 231 | 235.16 |
| pointer | grid | box.height | 223.28 | 226.25 |
| pointer | weekday | width | 33px | 33.5938px |
| pointer | weekday | overflow | visible | hidden |
| pointer | weekday | box.x | 12 | 8 |
| pointer | weekday | box.y | 132 | 129.59 |
| pointer | week | width | 231px | 235.156px |
| pointer | week | height | 33px | 33.5938px |
| pointer | week | box.x | 12 | 8 |
| pointer | week | box.y | 158.28 | 155.88 |
| pointer | week | box.width | 231 | 235.16 |
| pointer | outsideDay | display | block | flex |
| pointer | outsideDay | width | 33px | 33.5938px |
| pointer | outsideDay | height | 33px | 33.5938px |
| pointer | outsideDay | gap | normal | 4px |
| pointer | outsideDay | border-radius | 0px | 8px |
| pointer | outsideDay | cursor | auto | pointer |
| pointer | outsideDay | box.x | 12 | 8 |
| pointer | outsideDay | box.y | 158.28 | 155.88 |
| pointer | day | display | block | flex |
| pointer | day | width | 33px | 33.5938px |
| pointer | day | height | 33px | 33.5938px |
| pointer | day | gap | normal | 4px |
| pointer | day | border-radius | 0px | 8px |
| pointer | day | cursor | auto | pointer |
| pointer | day | box.y | 199.28 | 197.47 |
| pointer | today | display | block | flex |
| pointer | today | width | 33px | 33.5938px |
| pointer | today | height | 33px | 33.5938px |
| pointer | today | gap | normal | 4px |
| pointer | today | font-weight | 400 | 600 |
| pointer | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| pointer | today | cursor | auto | pointer |
| pointer | today | box.x | 144 | 142.38 |
| pointer | today | box.y | 199.28 | 197.47 |
| pointer | picked | display | block | flex |
| pointer | picked | width | 33px | 33.5938px |
| pointer | picked | height | 33px | 33.5938px |
| pointer | picked | gap | normal | 4px |
| pointer | picked | border-radius | 0px | 8px |
| pointer | picked | cursor | auto | pointer |
| pointer | picked | box.x | 45 | 41.59 |
| pointer | picked | box.y | 240.28 | 239.06 |
| pointer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | separator | box.y | 383.28 | 379.84 |
| pointer | listGroup | height | 32px | 48px |
| pointer | listGroup | padding | 0px 8px | 8px |
| pointer | listGroup | box.y | 392.28 | 388.84 |
| pointer | listGroup | box.height | 32 | 48 |
| pointer | label | gap | normal | 8px |
| pointer | label | cursor | default | pointer |
| pointer | label | text-align | center | start |
| pointer | label | box.y | 441.28 | 461.84 |
| pointer | closedLabel | gap | normal | 8px |
| pointer | closedLabel | cursor | default | pointer |
| pointer | closedLabel | text-align | center | start |
| pointer | closedLabel | box.y | 392.28 | 396.84 |
| pointer | chevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | chevron | box.y | 449.28 | 469.84 |
| pointer | closedChevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | closedChevron | box.y | 400.28 | 404.84 |
| pointer | menu | box.y | 473.28 | 493.84 |
| pointer | item | padding | 8px | 6px 8px |
| pointer | item | cursor | default | pointer |
| pointer | item | text-align | left | start |
| pointer | item | box.y | 473.28 | 493.84 |
| pointer | box | cursor | default | pointer |
| pointer | box | text-align | left | start |
| pointer | box | box.y | 481.28 | 501.84 |
| pointer | boxCheck | cursor | default | pointer |
| pointer | boxCheck | text-align | left | start |
| pointer | boxCheck | box.y | 483.28 | 503.84 |
| pointer | newCalendar | padding | 8px | 6px 8px |
| pointer | newCalendar | cursor | default | pointer |
| pointer | newCalendar | text-align | left | start |
| pointer | newCalendarIcon | cursor | default | pointer |
| pointer | newCalendarIcon | text-align | left | start |
| pointer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | breadcrumbPage | width | 94px | 84.8438px |
| pointer | breadcrumbPage | box.width | 94 | 84.84 |
| pointer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | caption | display | block | flex |
| pointer | caption | width | 98px | 235.156px |
| pointer | caption | height | 20px | 33.5938px |
| pointer | caption | padding | 0px | 0px 33.6px |
| pointer | caption | font-weight | 500 | 400 |
| pointer | caption | box.x | 78.5 | 8 |
| pointer | caption | box.y | 90 | 80 |
| pointer | caption | box.width | 98 | 235.16 |
| pointer | caption | box.height | 20 | 33.59 |
| pointer | captionLabel | display | block | flex |
| pointer | captionLabel | width | 98px | 39.7812px |
| pointer | captionLabel | height | 20px | 24px |
| pointer | captionLabel | gap | normal | 4px |
| pointer | captionLabel | border-radius | 0px | 8px |
| pointer | captionLabel | box.y | 90 | 84.8 |
| pointer | captionLabel | box.width | 98 | 39.78 |
| pointer | captionLabel | box.height | 20 | 24 |
| pointer | captionSelect | shown | no | yes |
| day picked | calendar | width | 255px | 251.156px |
| day picked | calendar | height | 295.281px | 291.844px |
| day picked | calendar | padding | 12px | 8px |
| day picked | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| day picked | calendar | overflow | visible | auto |
| day picked | calendar | box.width | 255 | 251.16 |
| day picked | calendar | box.height | 295.28 | 291.84 |
| day picked | previous | width | 32px | 33.5938px |
| day picked | previous | height | 32px | 33.5938px |
| day picked | previous | padding | 0px 12px | 0px |
| day picked | previous | gap | 8px | normal |
| day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-radius | 8px | 10px |
| day picked | previous | cursor | default | pointer |
| day picked | previous | box.x | 12 | 8 |
| day picked | previous | box.y | 84 | 80 |
| day picked | previous | box.width | 32 | 33.59 |
| day picked | previous | box.height | 32 | 33.59 |
| day picked | next | width | 32px | 33.5938px |
| day picked | next | height | 32px | 33.5938px |
| day picked | next | padding | 0px 12px | 0px |
| day picked | next | gap | 8px | normal |
| day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-radius | 8px | 10px |
| day picked | next | cursor | default | pointer |
| day picked | next | box.x | 211 | 209.56 |
| day picked | next | box.y | 84 | 80 |
| day picked | next | box.width | 32 | 33.59 |
| day picked | next | box.height | 32 | 33.59 |
| day picked | grid | display | table | flex |
| day picked | grid | width | 231px | 235.156px |
| day picked | grid | height | 223.281px | 226.25px |
| day picked | grid | box.x | 12 | 8 |
| day picked | grid | box.y | 132 | 129.59 |
| day picked | grid | box.width | 231 | 235.16 |
| day picked | grid | box.height | 223.28 | 226.25 |
| day picked | weekday | width | 33px | 33.5938px |
| day picked | weekday | overflow | visible | hidden |
| day picked | weekday | box.x | 12 | 8 |
| day picked | weekday | box.y | 132 | 129.59 |
| day picked | outsideDay | display | block | flex |
| day picked | outsideDay | width | 33px | 33.5938px |
| day picked | outsideDay | height | 33px | 33.5938px |
| day picked | outsideDay | gap | normal | 4px |
| day picked | outsideDay | border-radius | 0px | 8px |
| day picked | outsideDay | cursor | auto | pointer |
| day picked | outsideDay | box.x | 12 | 8 |
| day picked | outsideDay | box.y | 158.28 | 155.88 |
| day picked | day | display | block | flex |
| day picked | day | width | 33px | 33.5938px |
| day picked | day | height | 33px | 33.5938px |
| day picked | day | gap | normal | 4px |
| day picked | day | border-radius | 0px | 8px |
| day picked | day | cursor | auto | pointer |
| day picked | day | box.y | 199.28 | 197.47 |
| day picked | today | display | block | flex |
| day picked | today | width | 33px | 33.5938px |
| day picked | today | height | 33px | 33.5938px |
| day picked | today | gap | normal | 4px |
| day picked | today | font-weight | 400 | 600 |
| day picked | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| day picked | today | cursor | auto | pointer |
| day picked | today | box.x | 144 | 142.38 |
| day picked | today | box.y | 199.28 | 197.47 |
| day picked | picked | display | block | flex |
| day picked | picked | width | 33px | 33.5938px |
| day picked | picked | height | 33px | 33.5938px |
| day picked | picked | gap | normal | 4px |
| day picked | picked | border-radius | 0px | 8px |
| day picked | picked | cursor | auto | pointer |
| day picked | picked | box.x | 45 | 41.59 |
| day picked | picked | box.y | 240.28 | 239.06 |
| day picked | caption | display | block | flex |
| day picked | caption | width | 98px | 235.156px |
| day picked | caption | height | 20px | 33.5938px |
| day picked | caption | padding | 0px | 0px 33.6px |
| day picked | caption | font-weight | 500 | 400 |
| day picked | caption | box.x | 78.5 | 8 |
| day picked | caption | box.y | 90 | 80 |
| day picked | caption | box.width | 98 | 235.16 |
| day picked | caption | box.height | 20 | 33.59 |
| day picked | captionLabel | display | block | flex |
| day picked | captionLabel | width | 98px | 39.7812px |
| day picked | captionLabel | height | 20px | 24px |
| day picked | captionLabel | gap | normal | 4px |
| day picked | captionLabel | border-radius | 0px | 8px |
| day picked | captionLabel | box.y | 90 | 84.8 |
| day picked | captionLabel | box.width | 98 | 39.78 |
| day picked | captionLabel | box.height | 20 | 24 |
| day picked | hoveredOrFocused | width | 33px | 33.5938px |
| day picked | hoveredOrFocused | height | 33px | 33.5938px |
| day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| day picked | chosenDay | shown | no | yes |
| day picked | captionSelect | shown | no | yes |
| next month | calendar | width | 255px | 251.156px |
| next month | calendar | height | 295.281px | 291.844px |
| next month | calendar | padding | 12px | 8px |
| next month | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| next month | calendar | overflow | visible | auto |
| next month | calendar | box.width | 255 | 251.16 |
| next month | calendar | box.height | 295.28 | 291.84 |
| next month | previous | width | 32px | 33.5938px |
| next month | previous | height | 32px | 33.5938px |
| next month | previous | padding | 0px 12px | 0px |
| next month | previous | gap | 8px | normal |
| next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-radius | 8px | 10px |
| next month | previous | cursor | default | pointer |
| next month | previous | box.x | 12 | 8 |
| next month | previous | box.y | 84 | 80 |
| next month | previous | box.width | 32 | 33.59 |
| next month | previous | box.height | 32 | 33.59 |
| next month | next | width | 32px | 33.5938px |
| next month | next | height | 32px | 33.5938px |
| next month | next | padding | 0px 12px | 0px |
| next month | next | gap | 8px | normal |
| next month | next | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-radius | 8px | 10px |
| next month | next | cursor | default | pointer |
| next month | next | box.x | 211 | 209.56 |
| next month | next | box.y | 84 | 80 |
| next month | next | box.width | 32 | 33.59 |
| next month | next | box.height | 32 | 33.59 |
| next month | grid | display | table | flex |
| next month | grid | width | 231px | 235.156px |
| next month | grid | height | 223.281px | 226.25px |
| next month | grid | box.x | 12 | 8 |
| next month | grid | box.y | 132 | 129.59 |
| next month | grid | box.width | 231 | 235.16 |
| next month | grid | box.height | 223.28 | 226.25 |
| next month | weekday | width | 33px | 33.5938px |
| next month | weekday | overflow | visible | hidden |
| next month | weekday | box.x | 12 | 8 |
| next month | weekday | box.y | 132 | 129.59 |
| next month | caption | display | block | flex |
| next month | caption | width | 113px | 235.156px |
| next month | caption | height | 20px | 33.5938px |
| next month | caption | padding | 0px | 0px 33.6px |
| next month | caption | font-weight | 500 | 400 |
| next month | caption | box.x | 71 | 8 |
| next month | caption | box.y | 90 | 80 |
| next month | caption | box.width | 113 | 235.16 |
| next month | caption | box.height | 20 | 33.59 |
| next month | captionLabel | display | block | flex |
| next month | captionLabel | width | 113px | 42.9062px |
| next month | captionLabel | height | 20px | 24px |
| next month | captionLabel | gap | normal | 4px |
| next month | captionLabel | border-radius | 0px | 8px |
| next month | captionLabel | box.x | 71 | 76.55 |
| next month | captionLabel | box.y | 90 | 84.8 |
| next month | captionLabel | box.width | 113 | 42.91 |
| next month | captionLabel | box.height | 20 | 24 |
| next month | captionSelect | shown | no | yes |
| userMenu | menu | value | {"x":251,"y":8,"width":239,"height":242.5} | {"x":251,"y":8,"width":224,"height":222.5} |
| userMenu | bottomFromTriggerBottom | value | 195 | 175 |
| userMenu | endFromTriggerEnd | value | 243 | 228 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| userMenu | itemFocus | value | {"background-color":"rgb(64, 64, 64)","color":"rgb(250, 250, 250)","outline":"none"} | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)","outline":"rgb(115, 115, 115) solid 2px"} |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | userAvatar | border-radius | 10px | 9999px |
| userMenu | userAvatar | cursor | default | pointer |
| userMenu | userAvatar | overflow | hidden | visible |
| userMenu | userAvatar | text-align | left | start |
| userMenu | userAvatarText | shown | no | yes |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | pickerGroup | height | 311.281px | 307.844px |
| userMenu | pickerGroup | box.height | 311.28 | 307.84 |
| userMenu | calendar | width | 255px | 251.156px |
| userMenu | calendar | height | 295.281px | 291.844px |
| userMenu | calendar | padding | 12px | 8px |
| userMenu | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| userMenu | calendar | overflow | visible | auto |
| userMenu | calendar | box.width | 255 | 251.16 |
| userMenu | calendar | box.height | 295.28 | 291.84 |
| userMenu | previous | width | 32px | 33.5938px |
| userMenu | previous | height | 32px | 33.5938px |
| userMenu | previous | padding | 0px 12px | 0px |
| userMenu | previous | gap | 8px | normal |
| userMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-radius | 8px | 10px |
| userMenu | previous | cursor | default | pointer |
| userMenu | previous | box.x | 12 | 8 |
| userMenu | previous | box.y | 84 | 80 |
| userMenu | previous | box.width | 32 | 33.59 |
| userMenu | previous | box.height | 32 | 33.59 |
| userMenu | previousIcon | cursor | default | pointer |
| userMenu | previousIcon | box.x | 20 | 16.8 |
| userMenu | previousIcon | box.y | 92 | 88.8 |
| userMenu | next | width | 32px | 33.5938px |
| userMenu | next | height | 32px | 33.5938px |
| userMenu | next | padding | 0px 12px | 0px |
| userMenu | next | gap | 8px | normal |
| userMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-radius | 8px | 10px |
| userMenu | next | cursor | default | pointer |
| userMenu | next | box.x | 211 | 209.56 |
| userMenu | next | box.y | 84 | 80 |
| userMenu | next | box.width | 32 | 33.59 |
| userMenu | next | box.height | 32 | 33.59 |
| userMenu | nextIcon | cursor | default | pointer |
| userMenu | nextIcon | box.x | 219 | 218.36 |
| userMenu | nextIcon | box.y | 92 | 88.8 |
| userMenu | grid | display | table | flex |
| userMenu | grid | width | 231px | 235.156px |
| userMenu | grid | height | 223.281px | 226.25px |
| userMenu | grid | box.x | 12 | 8 |
| userMenu | grid | box.y | 132 | 129.59 |
| userMenu | grid | box.width | 231 | 235.16 |
| userMenu | grid | box.height | 223.28 | 226.25 |
| userMenu | weekday | width | 33px | 33.5938px |
| userMenu | weekday | overflow | visible | hidden |
| userMenu | weekday | box.x | 12 | 8 |
| userMenu | weekday | box.y | 132 | 129.59 |
| userMenu | week | width | 231px | 235.156px |
| userMenu | week | height | 33px | 33.5938px |
| userMenu | week | box.x | 12 | 8 |
| userMenu | week | box.y | 158.28 | 155.88 |
| userMenu | week | box.width | 231 | 235.16 |
| userMenu | outsideDay | display | block | flex |
| userMenu | outsideDay | width | 33px | 33.5938px |
| userMenu | outsideDay | height | 33px | 33.5938px |
| userMenu | outsideDay | gap | normal | 4px |
| userMenu | outsideDay | border-radius | 0px | 8px |
| userMenu | outsideDay | cursor | auto | pointer |
| userMenu | outsideDay | box.x | 12 | 8 |
| userMenu | outsideDay | box.y | 158.28 | 155.88 |
| userMenu | day | display | block | flex |
| userMenu | day | width | 33px | 33.5938px |
| userMenu | day | height | 33px | 33.5938px |
| userMenu | day | gap | normal | 4px |
| userMenu | day | border-radius | 0px | 8px |
| userMenu | day | cursor | auto | pointer |
| userMenu | day | box.y | 199.28 | 197.47 |
| userMenu | today | display | block | flex |
| userMenu | today | width | 33px | 33.5938px |
| userMenu | today | height | 33px | 33.5938px |
| userMenu | today | gap | normal | 4px |
| userMenu | today | font-weight | 400 | 600 |
| userMenu | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| userMenu | today | cursor | auto | pointer |
| userMenu | today | box.x | 144 | 142.38 |
| userMenu | today | box.y | 199.28 | 197.47 |
| userMenu | picked | display | block | flex |
| userMenu | picked | width | 33px | 33.5938px |
| userMenu | picked | height | 33px | 33.5938px |
| userMenu | picked | gap | normal | 4px |
| userMenu | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| userMenu | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| userMenu | picked | border-radius | 0px | 8px |
| userMenu | picked | cursor | auto | pointer |
| userMenu | picked | box.x | 45 | 41.59 |
| userMenu | picked | box.y | 240.28 | 239.06 |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | separator | box.y | 383.28 | 379.84 |
| userMenu | listGroup | height | 136px | 152px |
| userMenu | listGroup | padding | 0px 8px | 8px |
| userMenu | listGroup | box.y | 392.28 | 388.84 |
| userMenu | listGroup | box.height | 136 | 152 |
| userMenu | label | gap | normal | 8px |
| userMenu | label | cursor | default | pointer |
| userMenu | label | text-align | center | start |
| userMenu | label | box.y | 392.28 | 396.84 |
| userMenu | closedLabel | gap | normal | 8px |
| userMenu | closedLabel | cursor | default | pointer |
| userMenu | closedLabel | text-align | center | start |
| userMenu | closedLabel | box.y | 545.28 | 565.84 |
| userMenu | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | center | start |
| userMenu | chevron | box.y | 400.28 | 404.84 |
| userMenu | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| userMenu | closedChevron | cursor | default | pointer |
| userMenu | closedChevron | text-align | center | start |
| userMenu | closedChevron | box.y | 553.28 | 573.84 |
| userMenu | menu | box.y | 424.28 | 428.84 |
| userMenu | item | padding | 8px | 6px 8px |
| userMenu | item | cursor | default | pointer |
| userMenu | item | text-align | left | start |
| userMenu | item | box.y | 424.28 | 428.84 |
| userMenu | box | cursor | default | pointer |
| userMenu | box | text-align | left | start |
| userMenu | box | box.y | 432.28 | 436.84 |
| userMenu | boxCheck | cursor | default | pointer |
| userMenu | boxCheck | text-align | left | start |
| userMenu | boxCheck | box.y | 434.28 | 438.84 |
| userMenu | offBox | cursor | default | pointer |
| userMenu | offBox | text-align | left | start |
| userMenu | offBox | box.y | 504.28 | 508.84 |
| userMenu | newCalendar | padding | 8px | 6px 8px |
| userMenu | newCalendar | cursor | default | pointer |
| userMenu | newCalendar | text-align | left | start |
| userMenu | newCalendarIcon | cursor | default | pointer |
| userMenu | newCalendarIcon | text-align | left | start |
| userMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | breadcrumbPage | width | 94px | 84.8438px |
| userMenu | breadcrumbPage | box.width | 94 | 84.84 |
| userMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | dropdown | display | block | flex |
| userMenu | dropdown | width | 239px | 224px |
| userMenu | dropdown | height | 242.5px | 222.5px |
| userMenu | dropdown | margin | 0px | 0px 5px 5px 4px |
| userMenu | dropdown | font-size | 16px | 14px |
| userMenu | dropdown | line-height | 24px | 20px |
| userMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | dropdown | position | static | fixed |
| userMenu | dropdown | top | auto | 0px |
| userMenu | dropdown | box.width | 239 | 224 |
| userMenu | dropdown | box.height | 242.5 | 222.5 |
| userMenu | dropdownLabel | display | block | flex |
| userMenu | dropdownLabel | width | 229px | 214px |
| userMenu | dropdownLabel | padding | 0px | 6px 4px |
| userMenu | dropdownLabel | gap | normal | 8px |
| userMenu | dropdownLabel | box.width | 229 | 214 |
| userMenu | dropdownAvatar | border-radius | 10px | 9999px |
| userMenu | dropdownAvatar | overflow | hidden | visible |
| userMenu | dropdownAvatar | text-align | left | start |
| userMenu | dropdownItem | width | 229px | 214px |
| userMenu | dropdownItem | height | 32px | 28px |
| userMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| userMenu | dropdownItem | gap | 8px | 6px |
| userMenu | dropdownItem | border-radius | 6px | 8px |
| userMenu | dropdownItem | box.width | 229 | 214 |
| userMenu | dropdownItem | box.height | 32 | 28 |
| userMenu | dropdownIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | dropdownIcon | box.x | 264 | 262 |
| userMenu | dropdownIcon | box.y | 75.5 | 73.5 |
| userMenu | dropdownSeparator | width | 237px | 222px |
| userMenu | dropdownSeparator | font-size | 16px | 14px |
| userMenu | dropdownSeparator | line-height | 24px | 20px |
| userMenu | dropdownSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | dropdownSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | dropdownSeparator | box.width | 237 | 222 |
| userMenu | caption | display | block | flex |
| userMenu | caption | width | 98px | 235.156px |
| userMenu | caption | height | 20px | 33.5938px |
| userMenu | caption | padding | 0px | 0px 33.6px |
| userMenu | caption | font-weight | 500 | 400 |
| userMenu | caption | box.x | 78.5 | 8 |
| userMenu | caption | box.y | 90 | 80 |
| userMenu | caption | box.width | 98 | 235.16 |
| userMenu | caption | box.height | 20 | 33.59 |
| userMenu | captionLabel | display | block | flex |
| userMenu | captionLabel | width | 98px | 39.7812px |
| userMenu | captionLabel | height | 20px | 24px |
| userMenu | captionLabel | gap | normal | 4px |
| userMenu | captionLabel | border-radius | 0px | 8px |
| userMenu | captionLabel | box.y | 90 | 84.8 |
| userMenu | captionLabel | box.width | 98 | 39.78 |
| userMenu | captionLabel | box.height | 20 | 24 |
| userMenu | captionSelect | shown | no | yes |

## standalone-phone-light

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → AMAlex Morganalex@example.com.

Motion, drawerOpenMotion:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderBottomColor 4.8755196471271915ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderLeftColor 4.8755196471271915ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderRightColor 4.8755196471271915ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderTopColor 4.8755196471271915ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition boxShadow 4.8755196471271915ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition outlineWidth 4.8755196471271915ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerNextMonthMotion:

- shadcn: ["button \"Go to the Previous Month\": CSSTransition borderBottomColor 68.58776097304911ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderLeftColor 68.58776097304911ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderRightColor 68.58776097304911ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderTopColor 68.58776097304911ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition boxShadow 68.58776097304911ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition outlineWidth 68.58776097304911ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, calendars, calendarAtRest, userImage, focusOrder, drawerSection, drawerSectionKeyboard, drawerAllOpen, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | weekdays | value | [] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | null | AMAlex Morganalex@example.com |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_7_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\""} | {"tag":"dialog","role":null,"modal":null,"name":"c162-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["starts on button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | drawerDayHover | value | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)","cursor":"auto"} | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)","cursor":"auto"} |
| behavior | drawerDay.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | drawerDayKeyboard | value | {"startsOn":"previous month button","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""}} | {"startsOn":"previous month button","tabsToReachADay":4,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(23, 23, 23)","color":"rgb(250, 250, 250)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | drawerNextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerNextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | drawerNextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerMonthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":11,"page":0,"lastControlInView":false},"atEnd":{"scroller":11,"scrollerMax":11,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":11,"scrollerMax":11,"page":0,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":56,"page":0,"lastControlInView":false},"atEnd":{"scroller":56,"scrollerMax":56,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":56,"scrollerMax":56,"page":0,"lastControlInView":true}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | userAvatar | border-radius | 10px | 9999px |
| drawer | userAvatar | cursor | default | pointer |
| drawer | userAvatar | overflow | hidden | visible |
| drawer | userAvatar | text-align | left | start |
| drawer | userAvatarText | shown | no | yes |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | pickerGroup | height | 311.281px | 307.844px |
| drawer | pickerGroup | font-size | 16px | 14px |
| drawer | pickerGroup | line-height | 24px | 20px |
| drawer | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | pickerGroup | box.height | 311.28 | 307.84 |
| drawer | calendar | width | 255px | 251.156px |
| drawer | calendar | height | 295.281px | 291.844px |
| drawer | calendar | padding | 12px | 8px |
| drawer | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer | calendar | overflow | visible | auto |
| drawer | calendar | box.width | 255 | 251.16 |
| drawer | calendar | box.height | 295.28 | 291.84 |
| drawer | previous | width | 32px | 33.5938px |
| drawer | previous | height | 32px | 33.5938px |
| drawer | previous | padding | 0px 12px | 0px |
| drawer | previous | gap | 8px | normal |
| drawer | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-radius | 8px | 10px |
| drawer | previous | cursor | default | pointer |
| drawer | previous | box.x | 12 | 8 |
| drawer | previous | box.y | 84 | 80 |
| drawer | previous | box.width | 32 | 33.59 |
| drawer | previous | box.height | 32 | 33.59 |
| drawer | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | previousIcon | cursor | default | pointer |
| drawer | previousIcon | box.x | 20 | 16.8 |
| drawer | previousIcon | box.y | 92 | 88.8 |
| drawer | next | width | 32px | 33.5938px |
| drawer | next | height | 32px | 33.5938px |
| drawer | next | padding | 0px 12px | 0px |
| drawer | next | gap | 8px | normal |
| drawer | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-radius | 8px | 10px |
| drawer | next | cursor | default | pointer |
| drawer | next | box.x | 211 | 209.56 |
| drawer | next | box.y | 84 | 80 |
| drawer | next | box.width | 32 | 33.59 |
| drawer | next | box.height | 32 | 33.59 |
| drawer | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | nextIcon | cursor | default | pointer |
| drawer | nextIcon | box.x | 219 | 218.36 |
| drawer | nextIcon | box.y | 92 | 88.8 |
| drawer | grid | display | table | flex |
| drawer | grid | width | 231px | 235.156px |
| drawer | grid | height | 223.281px | 226.25px |
| drawer | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | grid | box.x | 12 | 8 |
| drawer | grid | box.y | 132 | 129.59 |
| drawer | grid | box.width | 231 | 235.16 |
| drawer | grid | box.height | 223.28 | 226.25 |
| drawer | weekday | width | 33px | 33.5938px |
| drawer | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | weekday | overflow | visible | hidden |
| drawer | weekday | box.x | 12 | 8 |
| drawer | weekday | box.y | 132 | 129.59 |
| drawer | week | width | 231px | 235.156px |
| drawer | week | height | 33px | 33.5938px |
| drawer | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | week | box.x | 12 | 8 |
| drawer | week | box.y | 158.28 | 155.88 |
| drawer | week | box.width | 231 | 235.16 |
| drawer | outsideDay | display | block | flex |
| drawer | outsideDay | width | 33px | 33.5938px |
| drawer | outsideDay | height | 33px | 33.5938px |
| drawer | outsideDay | gap | normal | 4px |
| drawer | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | outsideDay | border-radius | 0px | 8px |
| drawer | outsideDay | cursor | auto | pointer |
| drawer | outsideDay | box.x | 12 | 8 |
| drawer | outsideDay | box.y | 158.28 | 155.88 |
| drawer | day | display | block | flex |
| drawer | day | width | 33px | 33.5938px |
| drawer | day | height | 33px | 33.5938px |
| drawer | day | gap | normal | 4px |
| drawer | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | day | border-radius | 0px | 8px |
| drawer | day | cursor | auto | pointer |
| drawer | day | box.y | 199.28 | 197.47 |
| drawer | today | display | block | flex |
| drawer | today | width | 33px | 33.5938px |
| drawer | today | height | 33px | 33.5938px |
| drawer | today | gap | normal | 4px |
| drawer | today | font-weight | 400 | 600 |
| drawer | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawer | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawer | today | cursor | auto | pointer |
| drawer | today | box.x | 144 | 142.38 |
| drawer | today | box.y | 199.28 | 197.47 |
| drawer | picked | display | block | flex |
| drawer | picked | width | 33px | 33.5938px |
| drawer | picked | height | 33px | 33.5938px |
| drawer | picked | gap | normal | 4px |
| drawer | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| drawer | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| drawer | picked | border-radius | 0px | 8px |
| drawer | picked | cursor | auto | pointer |
| drawer | picked | box.x | 45 | 41.59 |
| drawer | picked | box.y | 240.28 | 239.06 |
| drawer | separator | font-size | 16px | 14px |
| drawer | separator | line-height | 24px | 20px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 383.28 | 379.84 |
| drawer | listGroup | height | 136px | 152px |
| drawer | listGroup | padding | 0px 8px | 8px |
| drawer | listGroup | font-size | 16px | 14px |
| drawer | listGroup | line-height | 24px | 20px |
| drawer | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | listGroup | box.y | 392.28 | 388.84 |
| drawer | listGroup | box.height | 136 | 152 |
| drawer | label | gap | normal | 8px |
| drawer | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | label | cursor | default | pointer |
| drawer | label | text-align | center | start |
| drawer | label | box.y | 392.28 | 396.84 |
| drawer | closedLabel | gap | normal | 8px |
| drawer | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | closedLabel | cursor | default | pointer |
| drawer | closedLabel | text-align | center | start |
| drawer | closedLabel | box.y | 545.28 | 565.84 |
| drawer | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 400.28 | 404.84 |
| drawer | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawer | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | closedChevron | cursor | default | pointer |
| drawer | closedChevron | text-align | center | start |
| drawer | closedChevron | box.y | 553.28 | 573.84 |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | box.y | 424.28 | 428.84 |
| drawer | item | padding | 8px | 6px 8px |
| drawer | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | item | cursor | default | pointer |
| drawer | item | text-align | left | start |
| drawer | item | box.y | 424.28 | 428.84 |
| drawer | box | cursor | default | pointer |
| drawer | box | text-align | left | start |
| drawer | box | box.y | 432.28 | 436.84 |
| drawer | boxCheck | cursor | default | pointer |
| drawer | boxCheck | text-align | left | start |
| drawer | boxCheck | box.y | 434.28 | 438.84 |
| drawer | offBox | cursor | default | pointer |
| drawer | offBox | text-align | left | start |
| drawer | offBox | box.y | 504.28 | 508.84 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendar | padding | 8px | 6px 8px |
| drawer | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendar | cursor | default | pointer |
| drawer | newCalendar | text-align | left | start |
| drawer | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendarIcon | cursor | default | pointer |
| drawer | newCalendarIcon | text-align | left | start |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | breadcrumbPage | width | 94px | 84.8438px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 94 | 84.84 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | caption | display | block | flex |
| drawer | caption | width | 98px | 235.156px |
| drawer | caption | height | 20px | 33.5938px |
| drawer | caption | padding | 0px | 0px 33.6px |
| drawer | caption | font-weight | 500 | 400 |
| drawer | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | caption | box.x | 78.5 | 8 |
| drawer | caption | box.y | 90 | 80 |
| drawer | caption | box.width | 98 | 235.16 |
| drawer | caption | box.height | 20 | 33.59 |
| drawer | captionLabel | display | block | flex |
| drawer | captionLabel | width | 98px | 39.7812px |
| drawer | captionLabel | height | 20px | 24px |
| drawer | captionLabel | gap | normal | 4px |
| drawer | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | captionLabel | border-radius | 0px | 8px |
| drawer | captionLabel | box.y | 90 | 84.8 |
| drawer | captionLabel | box.width | 98 | 39.78 |
| drawer | captionLabel | box.height | 20 | 24 |
| drawer | captionSelect | shown | no | yes |
| drawer day picked | calendar | width | 255px | 251.156px |
| drawer day picked | calendar | height | 295.281px | 291.844px |
| drawer day picked | calendar | padding | 12px | 8px |
| drawer day picked | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer day picked | calendar | overflow | visible | auto |
| drawer day picked | calendar | box.width | 255 | 251.16 |
| drawer day picked | calendar | box.height | 295.28 | 291.84 |
| drawer day picked | previous | width | 32px | 33.5938px |
| drawer day picked | previous | height | 32px | 33.5938px |
| drawer day picked | previous | padding | 0px 12px | 0px |
| drawer day picked | previous | gap | 8px | normal |
| drawer day picked | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-radius | 8px | 10px |
| drawer day picked | previous | cursor | default | pointer |
| drawer day picked | previous | box.x | 12 | 8 |
| drawer day picked | previous | box.y | 84 | 80 |
| drawer day picked | previous | box.width | 32 | 33.59 |
| drawer day picked | previous | box.height | 32 | 33.59 |
| drawer day picked | next | width | 32px | 33.5938px |
| drawer day picked | next | height | 32px | 33.5938px |
| drawer day picked | next | padding | 0px 12px | 0px |
| drawer day picked | next | gap | 8px | normal |
| drawer day picked | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-radius | 8px | 10px |
| drawer day picked | next | cursor | default | pointer |
| drawer day picked | next | box.x | 211 | 209.56 |
| drawer day picked | next | box.y | 84 | 80 |
| drawer day picked | next | box.width | 32 | 33.59 |
| drawer day picked | next | box.height | 32 | 33.59 |
| drawer day picked | grid | display | table | flex |
| drawer day picked | grid | width | 231px | 235.156px |
| drawer day picked | grid | height | 223.281px | 226.25px |
| drawer day picked | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | grid | box.x | 12 | 8 |
| drawer day picked | grid | box.y | 132 | 129.59 |
| drawer day picked | grid | box.width | 231 | 235.16 |
| drawer day picked | grid | box.height | 223.28 | 226.25 |
| drawer day picked | weekday | width | 33px | 33.5938px |
| drawer day picked | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer day picked | weekday | overflow | visible | hidden |
| drawer day picked | weekday | box.x | 12 | 8 |
| drawer day picked | weekday | box.y | 132 | 129.59 |
| drawer day picked | outsideDay | display | block | flex |
| drawer day picked | outsideDay | width | 33px | 33.5938px |
| drawer day picked | outsideDay | height | 33px | 33.5938px |
| drawer day picked | outsideDay | gap | normal | 4px |
| drawer day picked | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer day picked | outsideDay | border-radius | 0px | 8px |
| drawer day picked | outsideDay | cursor | auto | pointer |
| drawer day picked | outsideDay | box.x | 12 | 8 |
| drawer day picked | outsideDay | box.y | 158.28 | 155.88 |
| drawer day picked | day | display | block | flex |
| drawer day picked | day | width | 33px | 33.5938px |
| drawer day picked | day | height | 33px | 33.5938px |
| drawer day picked | day | gap | normal | 4px |
| drawer day picked | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | day | border-radius | 0px | 8px |
| drawer day picked | day | cursor | auto | pointer |
| drawer day picked | day | box.y | 199.28 | 197.47 |
| drawer day picked | today | display | block | flex |
| drawer day picked | today | width | 33px | 33.5938px |
| drawer day picked | today | height | 33px | 33.5938px |
| drawer day picked | today | gap | normal | 4px |
| drawer day picked | today | font-weight | 400 | 600 |
| drawer day picked | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawer day picked | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawer day picked | today | cursor | auto | pointer |
| drawer day picked | today | box.x | 144 | 142.38 |
| drawer day picked | today | box.y | 199.28 | 197.47 |
| drawer day picked | picked | display | block | flex |
| drawer day picked | picked | width | 33px | 33.5938px |
| drawer day picked | picked | height | 33px | 33.5938px |
| drawer day picked | picked | gap | normal | 4px |
| drawer day picked | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | picked | border-radius | 0px | 8px |
| drawer day picked | picked | cursor | auto | pointer |
| drawer day picked | picked | box.x | 45 | 41.59 |
| drawer day picked | picked | box.y | 240.28 | 239.06 |
| drawer day picked | caption | display | block | flex |
| drawer day picked | caption | width | 98px | 235.156px |
| drawer day picked | caption | height | 20px | 33.5938px |
| drawer day picked | caption | padding | 0px | 0px 33.6px |
| drawer day picked | caption | font-weight | 500 | 400 |
| drawer day picked | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | caption | box.x | 78.5 | 8 |
| drawer day picked | caption | box.y | 90 | 80 |
| drawer day picked | caption | box.width | 98 | 235.16 |
| drawer day picked | caption | box.height | 20 | 33.59 |
| drawer day picked | captionLabel | display | block | flex |
| drawer day picked | captionLabel | width | 98px | 39.7812px |
| drawer day picked | captionLabel | height | 20px | 24px |
| drawer day picked | captionLabel | gap | normal | 4px |
| drawer day picked | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | captionLabel | border-radius | 0px | 8px |
| drawer day picked | captionLabel | box.y | 90 | 84.8 |
| drawer day picked | captionLabel | box.width | 98 | 39.78 |
| drawer day picked | captionLabel | box.height | 20 | 24 |
| drawer day picked | hoveredOrFocused | width | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | height | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| drawer day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| drawer day picked | chosenDay | shown | no | yes |
| drawer day picked | captionSelect | shown | no | yes |
| drawer next month | calendar | width | 255px | 251.156px |
| drawer next month | calendar | height | 295.281px | 291.844px |
| drawer next month | calendar | padding | 12px | 8px |
| drawer next month | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer next month | calendar | overflow | visible | auto |
| drawer next month | calendar | box.width | 255 | 251.16 |
| drawer next month | calendar | box.height | 295.28 | 291.84 |
| drawer next month | previous | width | 32px | 33.5938px |
| drawer next month | previous | height | 32px | 33.5938px |
| drawer next month | previous | padding | 0px 12px | 0px |
| drawer next month | previous | gap | 8px | normal |
| drawer next month | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-radius | 8px | 10px |
| drawer next month | previous | cursor | default | pointer |
| drawer next month | previous | box.x | 12 | 8 |
| drawer next month | previous | box.y | 84 | 80 |
| drawer next month | previous | box.width | 32 | 33.59 |
| drawer next month | previous | box.height | 32 | 33.59 |
| drawer next month | next | width | 32px | 33.5938px |
| drawer next month | next | height | 32px | 33.5938px |
| drawer next month | next | padding | 0px 12px | 0px |
| drawer next month | next | gap | 8px | normal |
| drawer next month | next | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawer next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-radius | 8px | 10px |
| drawer next month | next | cursor | default | pointer |
| drawer next month | next | box.x | 211 | 209.56 |
| drawer next month | next | box.y | 84 | 80 |
| drawer next month | next | box.width | 32 | 33.59 |
| drawer next month | next | box.height | 32 | 33.59 |
| drawer next month | grid | display | table | flex |
| drawer next month | grid | width | 231px | 235.156px |
| drawer next month | grid | height | 223.281px | 226.25px |
| drawer next month | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | grid | box.x | 12 | 8 |
| drawer next month | grid | box.y | 132 | 129.59 |
| drawer next month | grid | box.width | 231 | 235.16 |
| drawer next month | grid | box.height | 223.28 | 226.25 |
| drawer next month | weekday | width | 33px | 33.5938px |
| drawer next month | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer next month | weekday | overflow | visible | hidden |
| drawer next month | weekday | box.x | 12 | 8 |
| drawer next month | weekday | box.y | 132 | 129.59 |
| drawer next month | caption | display | block | flex |
| drawer next month | caption | width | 113px | 235.156px |
| drawer next month | caption | height | 20px | 33.5938px |
| drawer next month | caption | padding | 0px | 0px 33.6px |
| drawer next month | caption | font-weight | 500 | 400 |
| drawer next month | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | caption | box.x | 71 | 8 |
| drawer next month | caption | box.y | 90 | 80 |
| drawer next month | caption | box.width | 113 | 235.16 |
| drawer next month | caption | box.height | 20 | 33.59 |
| drawer next month | captionLabel | display | block | flex |
| drawer next month | captionLabel | width | 113px | 42.9062px |
| drawer next month | captionLabel | height | 20px | 24px |
| drawer next month | captionLabel | gap | normal | 4px |
| drawer next month | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | captionLabel | border-radius | 0px | 8px |
| drawer next month | captionLabel | box.x | 71 | 76.55 |
| drawer next month | captionLabel | box.y | 90 | 84.8 |
| drawer next month | captionLabel | box.width | 113 | 42.91 |
| drawer next month | captionLabel | box.height | 20 | 24 |
| drawer next month | captionSelect | shown | no | yes |
| drawerUserMenu | menu | value | {"x":8,"y":60,"width":271,"height":242.5} | {"x":8,"y":60,"width":224,"height":222.5} |
| drawerUserMenu | bottomFromTriggerBottom | value | 247 | 227 |
| drawerUserMenu | endFromTriggerEnd | value | 0 | -47 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | triggerOpen | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| drawerUserMenu | itemFocus | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"none"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"rgb(115, 115, 115) solid 2px"} |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | userAvatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | userAvatar | cursor | default | pointer |
| drawerUserMenu | userAvatar | overflow | hidden | visible |
| drawerUserMenu | userAvatar | text-align | left | start |
| drawerUserMenu | userAvatarText | shown | no | yes |
| drawerUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | pickerGroup | height | 311.281px | 307.844px |
| drawerUserMenu | pickerGroup | font-size | 16px | 14px |
| drawerUserMenu | pickerGroup | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | pickerGroup | box.height | 311.28 | 307.84 |
| drawerUserMenu | calendar | width | 255px | 251.156px |
| drawerUserMenu | calendar | height | 295.281px | 291.844px |
| drawerUserMenu | calendar | padding | 12px | 8px |
| drawerUserMenu | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawerUserMenu | calendar | overflow | visible | auto |
| drawerUserMenu | calendar | box.width | 255 | 251.16 |
| drawerUserMenu | calendar | box.height | 295.28 | 291.84 |
| drawerUserMenu | previous | width | 32px | 33.5938px |
| drawerUserMenu | previous | height | 32px | 33.5938px |
| drawerUserMenu | previous | padding | 0px 12px | 0px |
| drawerUserMenu | previous | gap | 8px | normal |
| drawerUserMenu | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-radius | 8px | 10px |
| drawerUserMenu | previous | cursor | default | pointer |
| drawerUserMenu | previous | box.x | 12 | 8 |
| drawerUserMenu | previous | box.y | 84 | 80 |
| drawerUserMenu | previous | box.width | 32 | 33.59 |
| drawerUserMenu | previous | box.height | 32 | 33.59 |
| drawerUserMenu | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | previousIcon | cursor | default | pointer |
| drawerUserMenu | previousIcon | box.x | 20 | 16.8 |
| drawerUserMenu | previousIcon | box.y | 92 | 88.8 |
| drawerUserMenu | next | width | 32px | 33.5938px |
| drawerUserMenu | next | height | 32px | 33.5938px |
| drawerUserMenu | next | padding | 0px 12px | 0px |
| drawerUserMenu | next | gap | 8px | normal |
| drawerUserMenu | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-radius | 8px | 10px |
| drawerUserMenu | next | cursor | default | pointer |
| drawerUserMenu | next | box.x | 211 | 209.56 |
| drawerUserMenu | next | box.y | 84 | 80 |
| drawerUserMenu | next | box.width | 32 | 33.59 |
| drawerUserMenu | next | box.height | 32 | 33.59 |
| drawerUserMenu | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | nextIcon | cursor | default | pointer |
| drawerUserMenu | nextIcon | box.x | 219 | 218.36 |
| drawerUserMenu | nextIcon | box.y | 92 | 88.8 |
| drawerUserMenu | grid | display | table | flex |
| drawerUserMenu | grid | width | 231px | 235.156px |
| drawerUserMenu | grid | height | 223.281px | 226.25px |
| drawerUserMenu | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | grid | box.x | 12 | 8 |
| drawerUserMenu | grid | box.y | 132 | 129.59 |
| drawerUserMenu | grid | box.width | 231 | 235.16 |
| drawerUserMenu | grid | box.height | 223.28 | 226.25 |
| drawerUserMenu | weekday | width | 33px | 33.5938px |
| drawerUserMenu | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | weekday | overflow | visible | hidden |
| drawerUserMenu | weekday | box.x | 12 | 8 |
| drawerUserMenu | weekday | box.y | 132 | 129.59 |
| drawerUserMenu | week | width | 231px | 235.156px |
| drawerUserMenu | week | height | 33px | 33.5938px |
| drawerUserMenu | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | week | box.x | 12 | 8 |
| drawerUserMenu | week | box.y | 158.28 | 155.88 |
| drawerUserMenu | week | box.width | 231 | 235.16 |
| drawerUserMenu | outsideDay | display | block | flex |
| drawerUserMenu | outsideDay | width | 33px | 33.5938px |
| drawerUserMenu | outsideDay | height | 33px | 33.5938px |
| drawerUserMenu | outsideDay | gap | normal | 4px |
| drawerUserMenu | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | outsideDay | border-radius | 0px | 8px |
| drawerUserMenu | outsideDay | cursor | auto | pointer |
| drawerUserMenu | outsideDay | box.x | 12 | 8 |
| drawerUserMenu | outsideDay | box.y | 158.28 | 155.88 |
| drawerUserMenu | day | display | block | flex |
| drawerUserMenu | day | width | 33px | 33.5938px |
| drawerUserMenu | day | height | 33px | 33.5938px |
| drawerUserMenu | day | gap | normal | 4px |
| drawerUserMenu | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | day | border-radius | 0px | 8px |
| drawerUserMenu | day | cursor | auto | pointer |
| drawerUserMenu | day | box.y | 199.28 | 197.47 |
| drawerUserMenu | today | display | block | flex |
| drawerUserMenu | today | width | 33px | 33.5938px |
| drawerUserMenu | today | height | 33px | 33.5938px |
| drawerUserMenu | today | gap | normal | 4px |
| drawerUserMenu | today | font-weight | 400 | 600 |
| drawerUserMenu | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawerUserMenu | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawerUserMenu | today | cursor | auto | pointer |
| drawerUserMenu | today | box.x | 144 | 142.38 |
| drawerUserMenu | today | box.y | 199.28 | 197.47 |
| drawerUserMenu | picked | display | block | flex |
| drawerUserMenu | picked | width | 33px | 33.5938px |
| drawerUserMenu | picked | height | 33px | 33.5938px |
| drawerUserMenu | picked | gap | normal | 4px |
| drawerUserMenu | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | picked | border-radius | 0px | 8px |
| drawerUserMenu | picked | cursor | auto | pointer |
| drawerUserMenu | picked | box.x | 45 | 41.59 |
| drawerUserMenu | picked | box.y | 240.28 | 239.06 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | separator | box.y | 383.28 | 379.84 |
| drawerUserMenu | listGroup | height | 136px | 152px |
| drawerUserMenu | listGroup | padding | 0px 8px | 8px |
| drawerUserMenu | listGroup | font-size | 16px | 14px |
| drawerUserMenu | listGroup | line-height | 24px | 20px |
| drawerUserMenu | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | listGroup | box.y | 392.28 | 388.84 |
| drawerUserMenu | listGroup | box.height | 136 | 152 |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | label | cursor | default | pointer |
| drawerUserMenu | label | text-align | center | start |
| drawerUserMenu | label | box.y | 392.28 | 396.84 |
| drawerUserMenu | closedLabel | gap | normal | 8px |
| drawerUserMenu | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | closedLabel | cursor | default | pointer |
| drawerUserMenu | closedLabel | text-align | center | start |
| drawerUserMenu | closedLabel | box.y | 545.28 | 565.84 |
| drawerUserMenu | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawerUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | center | start |
| drawerUserMenu | chevron | box.y | 400.28 | 404.84 |
| drawerUserMenu | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawerUserMenu | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | closedChevron | cursor | default | pointer |
| drawerUserMenu | closedChevron | text-align | center | start |
| drawerUserMenu | closedChevron | box.y | 553.28 | 573.84 |
| drawerUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menu | box.y | 424.28 | 428.84 |
| drawerUserMenu | item | padding | 8px | 6px 8px |
| drawerUserMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | item | cursor | default | pointer |
| drawerUserMenu | item | text-align | left | start |
| drawerUserMenu | item | box.y | 424.28 | 428.84 |
| drawerUserMenu | box | cursor | default | pointer |
| drawerUserMenu | box | text-align | left | start |
| drawerUserMenu | box | box.y | 432.28 | 436.84 |
| drawerUserMenu | boxCheck | cursor | default | pointer |
| drawerUserMenu | boxCheck | text-align | left | start |
| drawerUserMenu | boxCheck | box.y | 434.28 | 438.84 |
| drawerUserMenu | offBox | cursor | default | pointer |
| drawerUserMenu | offBox | text-align | left | start |
| drawerUserMenu | offBox | box.y | 504.28 | 508.84 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendar | padding | 8px | 6px 8px |
| drawerUserMenu | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendar | cursor | default | pointer |
| drawerUserMenu | newCalendar | text-align | left | start |
| drawerUserMenu | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendarIcon | cursor | default | pointer |
| drawerUserMenu | newCalendarIcon | text-align | left | start |
| drawerUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | breadcrumbPage | width | 94px | 84.8438px |
| drawerUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | breadcrumbPage | box.width | 94 | 84.84 |
| drawerUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdown | display | block | flex |
| drawerUserMenu | dropdown | width | 271px | 224px |
| drawerUserMenu | dropdown | height | 242.5px | 222.5px |
| drawerUserMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerUserMenu | dropdown | font-size | 16px | 14px |
| drawerUserMenu | dropdown | line-height | 24px | 20px |
| drawerUserMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | dropdown | position | static | fixed |
| drawerUserMenu | dropdown | top | auto | 0px |
| drawerUserMenu | dropdown | box.width | 271 | 224 |
| drawerUserMenu | dropdown | box.height | 242.5 | 222.5 |
| drawerUserMenu | dropdownLabel | display | block | flex |
| drawerUserMenu | dropdownLabel | width | 261px | 214px |
| drawerUserMenu | dropdownLabel | padding | 0px | 6px 4px |
| drawerUserMenu | dropdownLabel | gap | normal | 8px |
| drawerUserMenu | dropdownLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownLabel | box.width | 261 | 214 |
| drawerUserMenu | dropdownAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | dropdownAvatar | overflow | hidden | visible |
| drawerUserMenu | dropdownAvatar | text-align | left | start |
| drawerUserMenu | dropdownItem | width | 261px | 214px |
| drawerUserMenu | dropdownItem | height | 32px | 28px |
| drawerUserMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | dropdownItem | gap | 8px | 6px |
| drawerUserMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownItem | border-radius | 6px | 8px |
| drawerUserMenu | dropdownItem | box.width | 261 | 214 |
| drawerUserMenu | dropdownItem | box.height | 32 | 28 |
| drawerUserMenu | dropdownIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownIcon | box.x | 21 | 19 |
| drawerUserMenu | dropdownIcon | box.y | 127.5 | 125.5 |
| drawerUserMenu | dropdownSeparator | width | 269px | 222px |
| drawerUserMenu | dropdownSeparator | font-size | 16px | 14px |
| drawerUserMenu | dropdownSeparator | line-height | 24px | 20px |
| drawerUserMenu | dropdownSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | dropdownSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | dropdownSeparator | box.width | 269 | 222 |
| drawerUserMenu | caption | display | block | flex |
| drawerUserMenu | caption | width | 98px | 235.156px |
| drawerUserMenu | caption | height | 20px | 33.5938px |
| drawerUserMenu | caption | padding | 0px | 0px 33.6px |
| drawerUserMenu | caption | font-weight | 500 | 400 |
| drawerUserMenu | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | caption | box.x | 78.5 | 8 |
| drawerUserMenu | caption | box.y | 90 | 80 |
| drawerUserMenu | caption | box.width | 98 | 235.16 |
| drawerUserMenu | caption | box.height | 20 | 33.59 |
| drawerUserMenu | captionLabel | display | block | flex |
| drawerUserMenu | captionLabel | width | 98px | 39.7812px |
| drawerUserMenu | captionLabel | height | 20px | 24px |
| drawerUserMenu | captionLabel | gap | normal | 4px |
| drawerUserMenu | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | captionLabel | border-radius | 0px | 8px |
| drawerUserMenu | captionLabel | box.y | 90 | 84.8 |
| drawerUserMenu | captionLabel | box.width | 98 | 39.78 |
| drawerUserMenu | captionLabel | box.height | 20 | 24 |
| drawerUserMenu | captionSelect | shown | no | yes |

## standalone-phone-dark

Focus order by name, the same on both: Toggle Sidebar → outside the block → Toggle Sidebar.

Drawer focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → AMAlex Morganalex@example.com.

Motion, drawerOpenMotion:

- shadcn: ["button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderBottomColor 4.875519647127197ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderLeftColor 4.875519647127197ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderRightColor 4.875519647127197ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition borderTopColor 4.875519647127197ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition boxShadow 4.875519647127197ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition outlineWidth 4.875519647127197ms cubic-bezier(0.4, 0, 0.2, 1)","div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerNextMonthMotion:

- shadcn: ["button \"Go to the Previous Month\": CSSTransition borderBottomColor 104.17521581583165ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderLeftColor 104.17521581583165ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderRightColor 104.17521581583165ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderTopColor 104.17521581583165ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition boxShadow 104.17521581583165ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition outlineWidth 104.17521581583165ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, calendars, calendarAtRest, userImage, focusOrder, drawerDayHover, drawerSection, drawerSectionKeyboard, drawerAllOpen, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | weekdays | value | [] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | null | AMAlex Morganalex@example.com |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_7_","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\""} | {"tag":"dialog","role":null,"modal":null,"name":"c162-title","box":{"x":0,"y":0,"width":288,"height":844},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["starts on button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | drawerDay.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | drawerDayKeyboard | value | {"startsOn":"previous month button","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""}} | {"startsOn":"previous month button","tabsToReachADay":4,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(229, 229, 229)","color":"rgb(23, 23, 23)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | drawerNextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerNextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | drawerNextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerMonthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":11,"page":0,"lastControlInView":false},"atEnd":{"scroller":11,"scrollerMax":11,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":11,"scrollerMax":11,"page":0,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":56,"page":0,"lastControlInView":false},"atEnd":{"scroller":56,"scrollerMax":56,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":56,"scrollerMax":56,"page":0,"lastControlInView":true}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | userAvatar | border-radius | 10px | 9999px |
| drawer | userAvatar | cursor | default | pointer |
| drawer | userAvatar | overflow | hidden | visible |
| drawer | userAvatar | text-align | left | start |
| drawer | userAvatarText | shown | no | yes |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | pickerGroup | height | 311.281px | 307.844px |
| drawer | pickerGroup | font-size | 16px | 14px |
| drawer | pickerGroup | line-height | 24px | 20px |
| drawer | pickerGroup | box.height | 311.28 | 307.84 |
| drawer | calendar | width | 255px | 251.156px |
| drawer | calendar | height | 295.281px | 291.844px |
| drawer | calendar | padding | 12px | 8px |
| drawer | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer | calendar | overflow | visible | auto |
| drawer | calendar | box.width | 255 | 251.16 |
| drawer | calendar | box.height | 295.28 | 291.84 |
| drawer | previous | width | 32px | 33.5938px |
| drawer | previous | height | 32px | 33.5938px |
| drawer | previous | padding | 0px 12px | 0px |
| drawer | previous | gap | 8px | normal |
| drawer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-radius | 8px | 10px |
| drawer | previous | cursor | default | pointer |
| drawer | previous | box.x | 12 | 8 |
| drawer | previous | box.y | 84 | 80 |
| drawer | previous | box.width | 32 | 33.59 |
| drawer | previous | box.height | 32 | 33.59 |
| drawer | previousIcon | cursor | default | pointer |
| drawer | previousIcon | box.x | 20 | 16.8 |
| drawer | previousIcon | box.y | 92 | 88.8 |
| drawer | next | width | 32px | 33.5938px |
| drawer | next | height | 32px | 33.5938px |
| drawer | next | padding | 0px 12px | 0px |
| drawer | next | gap | 8px | normal |
| drawer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-radius | 8px | 10px |
| drawer | next | cursor | default | pointer |
| drawer | next | box.x | 211 | 209.56 |
| drawer | next | box.y | 84 | 80 |
| drawer | next | box.width | 32 | 33.59 |
| drawer | next | box.height | 32 | 33.59 |
| drawer | nextIcon | cursor | default | pointer |
| drawer | nextIcon | box.x | 219 | 218.36 |
| drawer | nextIcon | box.y | 92 | 88.8 |
| drawer | grid | display | table | flex |
| drawer | grid | width | 231px | 235.156px |
| drawer | grid | height | 223.281px | 226.25px |
| drawer | grid | box.x | 12 | 8 |
| drawer | grid | box.y | 132 | 129.59 |
| drawer | grid | box.width | 231 | 235.16 |
| drawer | grid | box.height | 223.28 | 226.25 |
| drawer | weekday | width | 33px | 33.5938px |
| drawer | weekday | overflow | visible | hidden |
| drawer | weekday | box.x | 12 | 8 |
| drawer | weekday | box.y | 132 | 129.59 |
| drawer | week | width | 231px | 235.156px |
| drawer | week | height | 33px | 33.5938px |
| drawer | week | box.x | 12 | 8 |
| drawer | week | box.y | 158.28 | 155.88 |
| drawer | week | box.width | 231 | 235.16 |
| drawer | outsideDay | display | block | flex |
| drawer | outsideDay | width | 33px | 33.5938px |
| drawer | outsideDay | height | 33px | 33.5938px |
| drawer | outsideDay | gap | normal | 4px |
| drawer | outsideDay | border-radius | 0px | 8px |
| drawer | outsideDay | cursor | auto | pointer |
| drawer | outsideDay | box.x | 12 | 8 |
| drawer | outsideDay | box.y | 158.28 | 155.88 |
| drawer | day | display | block | flex |
| drawer | day | width | 33px | 33.5938px |
| drawer | day | height | 33px | 33.5938px |
| drawer | day | gap | normal | 4px |
| drawer | day | border-radius | 0px | 8px |
| drawer | day | cursor | auto | pointer |
| drawer | day | box.y | 199.28 | 197.47 |
| drawer | today | display | block | flex |
| drawer | today | width | 33px | 33.5938px |
| drawer | today | height | 33px | 33.5938px |
| drawer | today | gap | normal | 4px |
| drawer | today | font-weight | 400 | 600 |
| drawer | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawer | today | cursor | auto | pointer |
| drawer | today | box.x | 144 | 142.38 |
| drawer | today | box.y | 199.28 | 197.47 |
| drawer | picked | display | block | flex |
| drawer | picked | width | 33px | 33.5938px |
| drawer | picked | height | 33px | 33.5938px |
| drawer | picked | gap | normal | 4px |
| drawer | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| drawer | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| drawer | picked | border-radius | 0px | 8px |
| drawer | picked | cursor | auto | pointer |
| drawer | picked | box.x | 45 | 41.59 |
| drawer | picked | box.y | 240.28 | 239.06 |
| drawer | separator | font-size | 16px | 14px |
| drawer | separator | line-height | 24px | 20px |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 383.28 | 379.84 |
| drawer | listGroup | height | 136px | 152px |
| drawer | listGroup | padding | 0px 8px | 8px |
| drawer | listGroup | font-size | 16px | 14px |
| drawer | listGroup | line-height | 24px | 20px |
| drawer | listGroup | box.y | 392.28 | 388.84 |
| drawer | listGroup | box.height | 136 | 152 |
| drawer | label | gap | normal | 8px |
| drawer | label | cursor | default | pointer |
| drawer | label | text-align | center | start |
| drawer | label | box.y | 392.28 | 396.84 |
| drawer | closedLabel | gap | normal | 8px |
| drawer | closedLabel | cursor | default | pointer |
| drawer | closedLabel | text-align | center | start |
| drawer | closedLabel | box.y | 545.28 | 565.84 |
| drawer | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 400.28 | 404.84 |
| drawer | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawer | closedChevron | cursor | default | pointer |
| drawer | closedChevron | text-align | center | start |
| drawer | closedChevron | box.y | 553.28 | 573.84 |
| drawer | menu | box.y | 424.28 | 428.84 |
| drawer | item | padding | 8px | 6px 8px |
| drawer | item | cursor | default | pointer |
| drawer | item | text-align | left | start |
| drawer | item | box.y | 424.28 | 428.84 |
| drawer | box | cursor | default | pointer |
| drawer | box | text-align | left | start |
| drawer | box | box.y | 432.28 | 436.84 |
| drawer | boxCheck | cursor | default | pointer |
| drawer | boxCheck | text-align | left | start |
| drawer | boxCheck | box.y | 434.28 | 438.84 |
| drawer | offBox | cursor | default | pointer |
| drawer | offBox | text-align | left | start |
| drawer | offBox | box.y | 504.28 | 508.84 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | newCalendar | padding | 8px | 6px 8px |
| drawer | newCalendar | cursor | default | pointer |
| drawer | newCalendar | text-align | left | start |
| drawer | newCalendarIcon | cursor | default | pointer |
| drawer | newCalendarIcon | text-align | left | start |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | breadcrumbPage | width | 94px | 84.8438px |
| drawer | breadcrumbPage | box.width | 94 | 84.84 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | caption | display | block | flex |
| drawer | caption | width | 98px | 235.156px |
| drawer | caption | height | 20px | 33.5938px |
| drawer | caption | padding | 0px | 0px 33.6px |
| drawer | caption | font-weight | 500 | 400 |
| drawer | caption | box.x | 78.5 | 8 |
| drawer | caption | box.y | 90 | 80 |
| drawer | caption | box.width | 98 | 235.16 |
| drawer | caption | box.height | 20 | 33.59 |
| drawer | captionLabel | display | block | flex |
| drawer | captionLabel | width | 98px | 39.7812px |
| drawer | captionLabel | height | 20px | 24px |
| drawer | captionLabel | gap | normal | 4px |
| drawer | captionLabel | border-radius | 0px | 8px |
| drawer | captionLabel | box.y | 90 | 84.8 |
| drawer | captionLabel | box.width | 98 | 39.78 |
| drawer | captionLabel | box.height | 20 | 24 |
| drawer | captionSelect | shown | no | yes |
| drawer day picked | calendar | width | 255px | 251.156px |
| drawer day picked | calendar | height | 295.281px | 291.844px |
| drawer day picked | calendar | padding | 12px | 8px |
| drawer day picked | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer day picked | calendar | overflow | visible | auto |
| drawer day picked | calendar | box.width | 255 | 251.16 |
| drawer day picked | calendar | box.height | 295.28 | 291.84 |
| drawer day picked | previous | width | 32px | 33.5938px |
| drawer day picked | previous | height | 32px | 33.5938px |
| drawer day picked | previous | padding | 0px 12px | 0px |
| drawer day picked | previous | gap | 8px | normal |
| drawer day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-radius | 8px | 10px |
| drawer day picked | previous | cursor | default | pointer |
| drawer day picked | previous | box.x | 12 | 8 |
| drawer day picked | previous | box.y | 84 | 80 |
| drawer day picked | previous | box.width | 32 | 33.59 |
| drawer day picked | previous | box.height | 32 | 33.59 |
| drawer day picked | next | width | 32px | 33.5938px |
| drawer day picked | next | height | 32px | 33.5938px |
| drawer day picked | next | padding | 0px 12px | 0px |
| drawer day picked | next | gap | 8px | normal |
| drawer day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-radius | 8px | 10px |
| drawer day picked | next | cursor | default | pointer |
| drawer day picked | next | box.x | 211 | 209.56 |
| drawer day picked | next | box.y | 84 | 80 |
| drawer day picked | next | box.width | 32 | 33.59 |
| drawer day picked | next | box.height | 32 | 33.59 |
| drawer day picked | grid | display | table | flex |
| drawer day picked | grid | width | 231px | 235.156px |
| drawer day picked | grid | height | 223.281px | 226.25px |
| drawer day picked | grid | box.x | 12 | 8 |
| drawer day picked | grid | box.y | 132 | 129.59 |
| drawer day picked | grid | box.width | 231 | 235.16 |
| drawer day picked | grid | box.height | 223.28 | 226.25 |
| drawer day picked | weekday | width | 33px | 33.5938px |
| drawer day picked | weekday | overflow | visible | hidden |
| drawer day picked | weekday | box.x | 12 | 8 |
| drawer day picked | weekday | box.y | 132 | 129.59 |
| drawer day picked | outsideDay | display | block | flex |
| drawer day picked | outsideDay | width | 33px | 33.5938px |
| drawer day picked | outsideDay | height | 33px | 33.5938px |
| drawer day picked | outsideDay | gap | normal | 4px |
| drawer day picked | outsideDay | border-radius | 0px | 8px |
| drawer day picked | outsideDay | cursor | auto | pointer |
| drawer day picked | outsideDay | box.x | 12 | 8 |
| drawer day picked | outsideDay | box.y | 158.28 | 155.88 |
| drawer day picked | day | display | block | flex |
| drawer day picked | day | width | 33px | 33.5938px |
| drawer day picked | day | height | 33px | 33.5938px |
| drawer day picked | day | gap | normal | 4px |
| drawer day picked | day | border-radius | 0px | 8px |
| drawer day picked | day | cursor | auto | pointer |
| drawer day picked | day | box.y | 199.28 | 197.47 |
| drawer day picked | today | display | block | flex |
| drawer day picked | today | width | 33px | 33.5938px |
| drawer day picked | today | height | 33px | 33.5938px |
| drawer day picked | today | gap | normal | 4px |
| drawer day picked | today | font-weight | 400 | 600 |
| drawer day picked | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawer day picked | today | cursor | auto | pointer |
| drawer day picked | today | box.x | 144 | 142.38 |
| drawer day picked | today | box.y | 199.28 | 197.47 |
| drawer day picked | picked | display | block | flex |
| drawer day picked | picked | width | 33px | 33.5938px |
| drawer day picked | picked | height | 33px | 33.5938px |
| drawer day picked | picked | gap | normal | 4px |
| drawer day picked | picked | border-radius | 0px | 8px |
| drawer day picked | picked | cursor | auto | pointer |
| drawer day picked | picked | box.x | 45 | 41.59 |
| drawer day picked | picked | box.y | 240.28 | 239.06 |
| drawer day picked | caption | display | block | flex |
| drawer day picked | caption | width | 98px | 235.156px |
| drawer day picked | caption | height | 20px | 33.5938px |
| drawer day picked | caption | padding | 0px | 0px 33.6px |
| drawer day picked | caption | font-weight | 500 | 400 |
| drawer day picked | caption | box.x | 78.5 | 8 |
| drawer day picked | caption | box.y | 90 | 80 |
| drawer day picked | caption | box.width | 98 | 235.16 |
| drawer day picked | caption | box.height | 20 | 33.59 |
| drawer day picked | captionLabel | display | block | flex |
| drawer day picked | captionLabel | width | 98px | 39.7812px |
| drawer day picked | captionLabel | height | 20px | 24px |
| drawer day picked | captionLabel | gap | normal | 4px |
| drawer day picked | captionLabel | border-radius | 0px | 8px |
| drawer day picked | captionLabel | box.y | 90 | 84.8 |
| drawer day picked | captionLabel | box.width | 98 | 39.78 |
| drawer day picked | captionLabel | box.height | 20 | 24 |
| drawer day picked | hoveredOrFocused | width | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | height | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| drawer day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| drawer day picked | chosenDay | shown | no | yes |
| drawer day picked | captionSelect | shown | no | yes |
| drawer next month | calendar | width | 255px | 251.156px |
| drawer next month | calendar | height | 295.281px | 291.844px |
| drawer next month | calendar | padding | 12px | 8px |
| drawer next month | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer next month | calendar | overflow | visible | auto |
| drawer next month | calendar | box.width | 255 | 251.16 |
| drawer next month | calendar | box.height | 295.28 | 291.84 |
| drawer next month | previous | width | 32px | 33.5938px |
| drawer next month | previous | height | 32px | 33.5938px |
| drawer next month | previous | padding | 0px 12px | 0px |
| drawer next month | previous | gap | 8px | normal |
| drawer next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-radius | 8px | 10px |
| drawer next month | previous | cursor | default | pointer |
| drawer next month | previous | box.x | 12 | 8 |
| drawer next month | previous | box.y | 84 | 80 |
| drawer next month | previous | box.width | 32 | 33.59 |
| drawer next month | previous | box.height | 32 | 33.59 |
| drawer next month | next | width | 32px | 33.5938px |
| drawer next month | next | height | 32px | 33.5938px |
| drawer next month | next | padding | 0px 12px | 0px |
| drawer next month | next | gap | 8px | normal |
| drawer next month | next | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| drawer next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-radius | 8px | 10px |
| drawer next month | next | cursor | default | pointer |
| drawer next month | next | box.x | 211 | 209.56 |
| drawer next month | next | box.y | 84 | 80 |
| drawer next month | next | box.width | 32 | 33.59 |
| drawer next month | next | box.height | 32 | 33.59 |
| drawer next month | grid | display | table | flex |
| drawer next month | grid | width | 231px | 235.156px |
| drawer next month | grid | height | 223.281px | 226.25px |
| drawer next month | grid | box.x | 12 | 8 |
| drawer next month | grid | box.y | 132 | 129.59 |
| drawer next month | grid | box.width | 231 | 235.16 |
| drawer next month | grid | box.height | 223.28 | 226.25 |
| drawer next month | weekday | width | 33px | 33.5938px |
| drawer next month | weekday | overflow | visible | hidden |
| drawer next month | weekday | box.x | 12 | 8 |
| drawer next month | weekday | box.y | 132 | 129.59 |
| drawer next month | caption | display | block | flex |
| drawer next month | caption | width | 113px | 235.156px |
| drawer next month | caption | height | 20px | 33.5938px |
| drawer next month | caption | padding | 0px | 0px 33.6px |
| drawer next month | caption | font-weight | 500 | 400 |
| drawer next month | caption | box.x | 71 | 8 |
| drawer next month | caption | box.y | 90 | 80 |
| drawer next month | caption | box.width | 113 | 235.16 |
| drawer next month | caption | box.height | 20 | 33.59 |
| drawer next month | captionLabel | display | block | flex |
| drawer next month | captionLabel | width | 113px | 42.9062px |
| drawer next month | captionLabel | height | 20px | 24px |
| drawer next month | captionLabel | gap | normal | 4px |
| drawer next month | captionLabel | border-radius | 0px | 8px |
| drawer next month | captionLabel | box.x | 71 | 76.55 |
| drawer next month | captionLabel | box.y | 90 | 84.8 |
| drawer next month | captionLabel | box.width | 113 | 42.91 |
| drawer next month | captionLabel | box.height | 20 | 24 |
| drawer next month | captionSelect | shown | no | yes |
| drawerUserMenu | menu | value | {"x":8,"y":60,"width":271,"height":242.5} | {"x":8,"y":60,"width":224,"height":222.5} |
| drawerUserMenu | bottomFromTriggerBottom | value | 247 | 227 |
| drawerUserMenu | endFromTriggerEnd | value | 0 | -47 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| drawerUserMenu | itemFocus | value | {"background-color":"rgb(64, 64, 64)","color":"rgb(250, 250, 250)","outline":"none"} | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)","outline":"rgb(115, 115, 115) solid 2px"} |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | userAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | userAvatar | cursor | default | pointer |
| drawerUserMenu | userAvatar | overflow | hidden | visible |
| drawerUserMenu | userAvatar | text-align | left | start |
| drawerUserMenu | userAvatarText | shown | no | yes |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | height | 311.281px | 307.844px |
| drawerUserMenu | pickerGroup | font-size | 16px | 14px |
| drawerUserMenu | pickerGroup | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | box.height | 311.28 | 307.84 |
| drawerUserMenu | calendar | width | 255px | 251.156px |
| drawerUserMenu | calendar | height | 295.281px | 291.844px |
| drawerUserMenu | calendar | padding | 12px | 8px |
| drawerUserMenu | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawerUserMenu | calendar | overflow | visible | auto |
| drawerUserMenu | calendar | box.width | 255 | 251.16 |
| drawerUserMenu | calendar | box.height | 295.28 | 291.84 |
| drawerUserMenu | previous | width | 32px | 33.5938px |
| drawerUserMenu | previous | height | 32px | 33.5938px |
| drawerUserMenu | previous | padding | 0px 12px | 0px |
| drawerUserMenu | previous | gap | 8px | normal |
| drawerUserMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-radius | 8px | 10px |
| drawerUserMenu | previous | cursor | default | pointer |
| drawerUserMenu | previous | box.x | 12 | 8 |
| drawerUserMenu | previous | box.y | 84 | 80 |
| drawerUserMenu | previous | box.width | 32 | 33.59 |
| drawerUserMenu | previous | box.height | 32 | 33.59 |
| drawerUserMenu | previousIcon | cursor | default | pointer |
| drawerUserMenu | previousIcon | box.x | 20 | 16.8 |
| drawerUserMenu | previousIcon | box.y | 92 | 88.8 |
| drawerUserMenu | next | width | 32px | 33.5938px |
| drawerUserMenu | next | height | 32px | 33.5938px |
| drawerUserMenu | next | padding | 0px 12px | 0px |
| drawerUserMenu | next | gap | 8px | normal |
| drawerUserMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-radius | 8px | 10px |
| drawerUserMenu | next | cursor | default | pointer |
| drawerUserMenu | next | box.x | 211 | 209.56 |
| drawerUserMenu | next | box.y | 84 | 80 |
| drawerUserMenu | next | box.width | 32 | 33.59 |
| drawerUserMenu | next | box.height | 32 | 33.59 |
| drawerUserMenu | nextIcon | cursor | default | pointer |
| drawerUserMenu | nextIcon | box.x | 219 | 218.36 |
| drawerUserMenu | nextIcon | box.y | 92 | 88.8 |
| drawerUserMenu | grid | display | table | flex |
| drawerUserMenu | grid | width | 231px | 235.156px |
| drawerUserMenu | grid | height | 223.281px | 226.25px |
| drawerUserMenu | grid | box.x | 12 | 8 |
| drawerUserMenu | grid | box.y | 132 | 129.59 |
| drawerUserMenu | grid | box.width | 231 | 235.16 |
| drawerUserMenu | grid | box.height | 223.28 | 226.25 |
| drawerUserMenu | weekday | width | 33px | 33.5938px |
| drawerUserMenu | weekday | overflow | visible | hidden |
| drawerUserMenu | weekday | box.x | 12 | 8 |
| drawerUserMenu | weekday | box.y | 132 | 129.59 |
| drawerUserMenu | week | width | 231px | 235.156px |
| drawerUserMenu | week | height | 33px | 33.5938px |
| drawerUserMenu | week | box.x | 12 | 8 |
| drawerUserMenu | week | box.y | 158.28 | 155.88 |
| drawerUserMenu | week | box.width | 231 | 235.16 |
| drawerUserMenu | outsideDay | display | block | flex |
| drawerUserMenu | outsideDay | width | 33px | 33.5938px |
| drawerUserMenu | outsideDay | height | 33px | 33.5938px |
| drawerUserMenu | outsideDay | gap | normal | 4px |
| drawerUserMenu | outsideDay | border-radius | 0px | 8px |
| drawerUserMenu | outsideDay | cursor | auto | pointer |
| drawerUserMenu | outsideDay | box.x | 12 | 8 |
| drawerUserMenu | outsideDay | box.y | 158.28 | 155.88 |
| drawerUserMenu | day | display | block | flex |
| drawerUserMenu | day | width | 33px | 33.5938px |
| drawerUserMenu | day | height | 33px | 33.5938px |
| drawerUserMenu | day | gap | normal | 4px |
| drawerUserMenu | day | border-radius | 0px | 8px |
| drawerUserMenu | day | cursor | auto | pointer |
| drawerUserMenu | day | box.y | 199.28 | 197.47 |
| drawerUserMenu | today | display | block | flex |
| drawerUserMenu | today | width | 33px | 33.5938px |
| drawerUserMenu | today | height | 33px | 33.5938px |
| drawerUserMenu | today | gap | normal | 4px |
| drawerUserMenu | today | font-weight | 400 | 600 |
| drawerUserMenu | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawerUserMenu | today | cursor | auto | pointer |
| drawerUserMenu | today | box.x | 144 | 142.38 |
| drawerUserMenu | today | box.y | 199.28 | 197.47 |
| drawerUserMenu | picked | display | block | flex |
| drawerUserMenu | picked | width | 33px | 33.5938px |
| drawerUserMenu | picked | height | 33px | 33.5938px |
| drawerUserMenu | picked | gap | normal | 4px |
| drawerUserMenu | picked | border-radius | 0px | 8px |
| drawerUserMenu | picked | cursor | auto | pointer |
| drawerUserMenu | picked | box.x | 45 | 41.59 |
| drawerUserMenu | picked | box.y | 240.28 | 239.06 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | separator | box.y | 383.28 | 379.84 |
| drawerUserMenu | listGroup | height | 136px | 152px |
| drawerUserMenu | listGroup | padding | 0px 8px | 8px |
| drawerUserMenu | listGroup | font-size | 16px | 14px |
| drawerUserMenu | listGroup | line-height | 24px | 20px |
| drawerUserMenu | listGroup | box.y | 392.28 | 388.84 |
| drawerUserMenu | listGroup | box.height | 136 | 152 |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | cursor | default | pointer |
| drawerUserMenu | label | text-align | center | start |
| drawerUserMenu | label | box.y | 392.28 | 396.84 |
| drawerUserMenu | closedLabel | gap | normal | 8px |
| drawerUserMenu | closedLabel | cursor | default | pointer |
| drawerUserMenu | closedLabel | text-align | center | start |
| drawerUserMenu | closedLabel | box.y | 545.28 | 565.84 |
| drawerUserMenu | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | center | start |
| drawerUserMenu | chevron | box.y | 400.28 | 404.84 |
| drawerUserMenu | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawerUserMenu | closedChevron | cursor | default | pointer |
| drawerUserMenu | closedChevron | text-align | center | start |
| drawerUserMenu | closedChevron | box.y | 553.28 | 573.84 |
| drawerUserMenu | menu | box.y | 424.28 | 428.84 |
| drawerUserMenu | item | padding | 8px | 6px 8px |
| drawerUserMenu | item | cursor | default | pointer |
| drawerUserMenu | item | text-align | left | start |
| drawerUserMenu | item | box.y | 424.28 | 428.84 |
| drawerUserMenu | box | cursor | default | pointer |
| drawerUserMenu | box | text-align | left | start |
| drawerUserMenu | box | box.y | 432.28 | 436.84 |
| drawerUserMenu | boxCheck | cursor | default | pointer |
| drawerUserMenu | boxCheck | text-align | left | start |
| drawerUserMenu | boxCheck | box.y | 434.28 | 438.84 |
| drawerUserMenu | offBox | cursor | default | pointer |
| drawerUserMenu | offBox | text-align | left | start |
| drawerUserMenu | offBox | box.y | 504.28 | 508.84 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | newCalendar | padding | 8px | 6px 8px |
| drawerUserMenu | newCalendar | cursor | default | pointer |
| drawerUserMenu | newCalendar | text-align | left | start |
| drawerUserMenu | newCalendarIcon | cursor | default | pointer |
| drawerUserMenu | newCalendarIcon | text-align | left | start |
| drawerUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | breadcrumbPage | width | 94px | 84.8438px |
| drawerUserMenu | breadcrumbPage | box.width | 94 | 84.84 |
| drawerUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | dropdown | display | block | flex |
| drawerUserMenu | dropdown | width | 271px | 224px |
| drawerUserMenu | dropdown | height | 242.5px | 222.5px |
| drawerUserMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerUserMenu | dropdown | font-size | 16px | 14px |
| drawerUserMenu | dropdown | line-height | 24px | 20px |
| drawerUserMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | dropdown | position | static | fixed |
| drawerUserMenu | dropdown | top | auto | 0px |
| drawerUserMenu | dropdown | box.width | 271 | 224 |
| drawerUserMenu | dropdown | box.height | 242.5 | 222.5 |
| drawerUserMenu | dropdownLabel | display | block | flex |
| drawerUserMenu | dropdownLabel | width | 261px | 214px |
| drawerUserMenu | dropdownLabel | padding | 0px | 6px 4px |
| drawerUserMenu | dropdownLabel | gap | normal | 8px |
| drawerUserMenu | dropdownLabel | box.width | 261 | 214 |
| drawerUserMenu | dropdownAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | dropdownAvatar | overflow | hidden | visible |
| drawerUserMenu | dropdownAvatar | text-align | left | start |
| drawerUserMenu | dropdownItem | width | 261px | 214px |
| drawerUserMenu | dropdownItem | height | 32px | 28px |
| drawerUserMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | dropdownItem | gap | 8px | 6px |
| drawerUserMenu | dropdownItem | border-radius | 6px | 8px |
| drawerUserMenu | dropdownItem | box.width | 261 | 214 |
| drawerUserMenu | dropdownItem | box.height | 32 | 28 |
| drawerUserMenu | dropdownIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | dropdownIcon | box.x | 21 | 19 |
| drawerUserMenu | dropdownIcon | box.y | 127.5 | 125.5 |
| drawerUserMenu | dropdownSeparator | width | 269px | 222px |
| drawerUserMenu | dropdownSeparator | font-size | 16px | 14px |
| drawerUserMenu | dropdownSeparator | line-height | 24px | 20px |
| drawerUserMenu | dropdownSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | dropdownSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | dropdownSeparator | box.width | 269 | 222 |
| drawerUserMenu | caption | display | block | flex |
| drawerUserMenu | caption | width | 98px | 235.156px |
| drawerUserMenu | caption | height | 20px | 33.5938px |
| drawerUserMenu | caption | padding | 0px | 0px 33.6px |
| drawerUserMenu | caption | font-weight | 500 | 400 |
| drawerUserMenu | caption | box.x | 78.5 | 8 |
| drawerUserMenu | caption | box.y | 90 | 80 |
| drawerUserMenu | caption | box.width | 98 | 235.16 |
| drawerUserMenu | caption | box.height | 20 | 33.59 |
| drawerUserMenu | captionLabel | display | block | flex |
| drawerUserMenu | captionLabel | width | 98px | 39.7812px |
| drawerUserMenu | captionLabel | height | 20px | 24px |
| drawerUserMenu | captionLabel | gap | normal | 4px |
| drawerUserMenu | captionLabel | border-radius | 0px | 8px |
| drawerUserMenu | captionLabel | box.y | 90 | 84.8 |
| drawerUserMenu | captionLabel | box.width | 98 | 39.78 |
| drawerUserMenu | captionLabel | box.height | 20 | 24 |
| drawerUserMenu | captionSelect | shown | no | yes |

## gallery-desktop-light

Focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → leaves the frame for div role=separator[resizable-handle]. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → Width of the Sidebar 12 preview.

Collapsed focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Width of the Sidebar 12 preview.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, userMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 93.39374093318725ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 93.39374093318725ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, nextMonthMotion:

- shadcn: ["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"shadcnm@example.comOctober 2026SuMoTuWeT\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.383610056341592ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.383610056341592ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition translate 200ms linear","div[sidebar-inner] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"My Calendars\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Favorites\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Other\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 44.308977663649024ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, pointer, keyboardEnter, keyboardSpace, allOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | calendars | value | ["Personal: on","Work: on","Family: off"] | ["Personal: on (aria-pressed=true)","Work: on (aria-pressed=true)","Family: off (aria-pressed=false)"] |
| behavior | calendarAtRest | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-12"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-12","focus":"body \"AMAlex Morganalex@example.comAMAlex Morg\""} |
| behavior | weekdays | value | ["Su","Mo","Tu","We","Th","Fr","Sa"] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | shadcnm@example.com | AMAlex Morganalex@example.com |
| behavior | userImage | value | true | false |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 12 preview\""] |
| behavior | hover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | itemHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | userHover | value | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"default"} | {"color":"rgb(23, 23, 23)","background-color":"rgb(245, 245, 245)","cursor":"pointer"} |
| behavior | dayPointerHover | value | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)","cursor":"auto"} | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)","cursor":"auto"} |
| behavior | dayPointer.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | dayKeyboard | value | {"startsOn":"page start","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button[sidebar-menu-button] \"New Calendar\""}} | {"startsOn":"page start","tabsToReachADay":6,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(23, 23, 23)","color":"rgb(250, 250, 250)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | nextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | nextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | nextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | monthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | pointerFocus | value | button[sidebar-group-label] "My Calendars" | summary[sidebar-group-label] "My Calendars" |
| behavior | labelFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(161, 161, 161) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | toggle | value | ["Personal: on","Work: on","Family: off"] | ["Personal: off (aria-pressed=false)","Work: on (aria-pressed=true)","Family: on (aria-pressed=true)"] |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12358},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12358},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12358}} | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12373},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12613},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12853}} |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userAvatar | border-radius | 10px | 9999px |
| rest | userAvatar | cursor | default | pointer |
| rest | userAvatar | overflow | hidden | visible |
| rest | userAvatar | text-align | left | start |
| rest | userAvatarText | shown | no | yes |
| rest | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | pickerGroup | height | 311.281px | 307.844px |
| rest | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | pickerGroup | box.height | 311.28 | 307.84 |
| rest | calendar | width | 255px | 251.156px |
| rest | calendar | height | 295.281px | 291.844px |
| rest | calendar | padding | 12px | 8px |
| rest | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| rest | calendar | overflow | visible | auto |
| rest | calendar | box.width | 255 | 251.16 |
| rest | calendar | box.height | 295.28 | 291.84 |
| rest | previous | width | 32px | 33.5938px |
| rest | previous | height | 32px | 33.5938px |
| rest | previous | padding | 0px 12px | 0px |
| rest | previous | gap | 8px | normal |
| rest | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-radius | 8px | 10px |
| rest | previous | cursor | default | pointer |
| rest | previous | box.x | 12 | 8 |
| rest | previous | box.y | 84 | 80 |
| rest | previous | box.width | 32 | 33.59 |
| rest | previous | box.height | 32 | 33.59 |
| rest | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | previousIcon | cursor | default | pointer |
| rest | previousIcon | box.x | 20 | 16.8 |
| rest | previousIcon | box.y | 92 | 88.8 |
| rest | next | width | 32px | 33.5938px |
| rest | next | height | 32px | 33.5938px |
| rest | next | padding | 0px 12px | 0px |
| rest | next | gap | 8px | normal |
| rest | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-radius | 8px | 10px |
| rest | next | cursor | default | pointer |
| rest | next | box.x | 211 | 209.56 |
| rest | next | box.y | 84 | 80 |
| rest | next | box.width | 32 | 33.59 |
| rest | next | box.height | 32 | 33.59 |
| rest | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | nextIcon | cursor | default | pointer |
| rest | nextIcon | box.x | 219 | 218.36 |
| rest | nextIcon | box.y | 92 | 88.8 |
| rest | grid | display | table | flex |
| rest | grid | width | 231px | 235.156px |
| rest | grid | height | 223.281px | 226.25px |
| rest | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | grid | box.x | 12 | 8 |
| rest | grid | box.y | 132 | 129.59 |
| rest | grid | box.width | 231 | 235.16 |
| rest | grid | box.height | 223.28 | 226.25 |
| rest | weekday | width | 33px | 33.5938px |
| rest | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | weekday | overflow | visible | hidden |
| rest | weekday | box.x | 12 | 8 |
| rest | weekday | box.y | 132 | 129.59 |
| rest | week | width | 231px | 235.156px |
| rest | week | height | 33px | 33.5938px |
| rest | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | week | box.x | 12 | 8 |
| rest | week | box.y | 158.28 | 155.88 |
| rest | week | box.width | 231 | 235.16 |
| rest | outsideDay | display | block | flex |
| rest | outsideDay | width | 33px | 33.5938px |
| rest | outsideDay | height | 33px | 33.5938px |
| rest | outsideDay | gap | normal | 4px |
| rest | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| rest | outsideDay | border-radius | 0px | 8px |
| rest | outsideDay | cursor | auto | pointer |
| rest | outsideDay | box.x | 12 | 8 |
| rest | outsideDay | box.y | 158.28 | 155.88 |
| rest | day | display | block | flex |
| rest | day | width | 33px | 33.5938px |
| rest | day | height | 33px | 33.5938px |
| rest | day | gap | normal | 4px |
| rest | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | day | border-radius | 0px | 8px |
| rest | day | cursor | auto | pointer |
| rest | day | box.y | 199.28 | 197.47 |
| rest | today | display | block | flex |
| rest | today | width | 33px | 33.5938px |
| rest | today | height | 33px | 33.5938px |
| rest | today | gap | normal | 4px |
| rest | today | font-weight | 400 | 600 |
| rest | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| rest | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| rest | today | cursor | auto | pointer |
| rest | today | box.x | 144 | 142.38 |
| rest | today | box.y | 199.28 | 197.47 |
| rest | picked | display | block | flex |
| rest | picked | width | 33px | 33.5938px |
| rest | picked | height | 33px | 33.5938px |
| rest | picked | gap | normal | 4px |
| rest | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| rest | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| rest | picked | border-radius | 0px | 8px |
| rest | picked | cursor | auto | pointer |
| rest | picked | box.x | 45 | 41.59 |
| rest | picked | box.y | 240.28 | 239.06 |
| rest | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| rest | separator | box.y | 383.28 | 379.84 |
| rest | listGroup | height | 136px | 152px |
| rest | listGroup | padding | 0px 8px | 8px |
| rest | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | listGroup | box.y | 392.28 | 388.84 |
| rest | listGroup | box.height | 136 | 152 |
| rest | label | gap | normal | 8px |
| rest | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | label | cursor | default | pointer |
| rest | label | text-align | center | start |
| rest | label | box.y | 392.28 | 396.84 |
| rest | closedLabel | gap | normal | 8px |
| rest | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | closedLabel | cursor | default | pointer |
| rest | closedLabel | text-align | center | start |
| rest | closedLabel | box.y | 545.28 | 565.84 |
| rest | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| rest | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | chevron | box.y | 400.28 | 404.84 |
| rest | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| rest | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | closedChevron | cursor | default | pointer |
| rest | closedChevron | text-align | center | start |
| rest | closedChevron | box.y | 553.28 | 573.84 |
| rest | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | menu | box.y | 424.28 | 428.84 |
| rest | item | padding | 8px | 6px 8px |
| rest | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | item | cursor | default | pointer |
| rest | item | text-align | left | start |
| rest | item | box.y | 424.28 | 428.84 |
| rest | box | cursor | default | pointer |
| rest | box | text-align | left | start |
| rest | box | box.y | 432.28 | 436.84 |
| rest | boxCheck | cursor | default | pointer |
| rest | boxCheck | text-align | left | start |
| rest | boxCheck | box.y | 434.28 | 438.84 |
| rest | offBox | cursor | default | pointer |
| rest | offBox | text-align | left | start |
| rest | offBox | box.y | 504.28 | 508.84 |
| rest | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendar | padding | 8px | 6px 8px |
| rest | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendar | cursor | default | pointer |
| rest | newCalendar | text-align | left | start |
| rest | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | newCalendarIcon | cursor | default | pointer |
| rest | newCalendarIcon | text-align | left | start |
| rest | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | caption | display | block | flex |
| rest | caption | width | 98px | 235.156px |
| rest | caption | height | 20px | 33.5938px |
| rest | caption | padding | 0px | 0px 33.6px |
| rest | caption | font-weight | 500 | 400 |
| rest | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | caption | box.x | 78.5 | 8 |
| rest | caption | box.y | 90 | 80 |
| rest | caption | box.width | 98 | 235.16 |
| rest | caption | box.height | 20 | 33.59 |
| rest | captionLabel | display | block | flex |
| rest | captionLabel | width | 98px | 39.7812px |
| rest | captionLabel | height | 20px | 24px |
| rest | captionLabel | gap | normal | 4px |
| rest | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | captionLabel | border-radius | 0px | 8px |
| rest | captionLabel | box.y | 90 | 84.8 |
| rest | captionLabel | box.width | 98 | 39.78 |
| rest | captionLabel | box.height | 20 | 24 |
| rest | captionSelect | shown | no | yes |
| collapsed | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inner | visibility | visible | hidden |
| collapsed | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | header | visibility | visible | hidden |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | user | visibility | visible | hidden |
| collapsed | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userAvatar | border-radius | 10px | 9999px |
| collapsed | userAvatar | cursor | default | pointer |
| collapsed | userAvatar | overflow | hidden | visible |
| collapsed | userAvatar | text-align | left | start |
| collapsed | userAvatar | visibility | visible | hidden |
| collapsed | userAvatarText | shown | no | yes |
| collapsed | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userText | visibility | visible | hidden |
| collapsed | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userName | visibility | visible | hidden |
| collapsed | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userEmail | visibility | visible | hidden |
| collapsed | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | userChevron | visibility | visible | hidden |
| collapsed | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | content | visibility | visible | hidden |
| collapsed | pickerGroup | height | 311.281px | 307.844px |
| collapsed | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | pickerGroup | visibility | visible | hidden |
| collapsed | pickerGroup | box.height | 311.28 | 307.84 |
| collapsed | calendar | width | 255px | 251.156px |
| collapsed | calendar | height | 295.281px | 291.844px |
| collapsed | calendar | padding | 12px | 8px |
| collapsed | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| collapsed | calendar | overflow | visible | auto |
| collapsed | calendar | visibility | visible | hidden |
| collapsed | calendar | box.width | 255 | 251.16 |
| collapsed | calendar | box.height | 295.28 | 291.84 |
| collapsed | previous | width | 32px | 33.5938px |
| collapsed | previous | height | 32px | 33.5938px |
| collapsed | previous | padding | 0px 12px | 0px |
| collapsed | previous | gap | 8px | normal |
| collapsed | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-radius | 8px | 10px |
| collapsed | previous | cursor | default | pointer |
| collapsed | previous | visibility | visible | hidden |
| collapsed | previous | box.x | -244 | -248 |
| collapsed | previous | box.y | 84 | 80 |
| collapsed | previous | box.width | 32 | 33.59 |
| collapsed | previous | box.height | 32 | 33.59 |
| collapsed | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | previousIcon | cursor | default | pointer |
| collapsed | previousIcon | visibility | visible | hidden |
| collapsed | previousIcon | box.x | -236 | -239.2 |
| collapsed | previousIcon | box.y | 92 | 88.8 |
| collapsed | next | width | 32px | 33.5938px |
| collapsed | next | height | 32px | 33.5938px |
| collapsed | next | padding | 0px 12px | 0px |
| collapsed | next | gap | 8px | normal |
| collapsed | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-radius | 8px | 10px |
| collapsed | next | cursor | default | pointer |
| collapsed | next | visibility | visible | hidden |
| collapsed | next | box.x | -45 | -46.44 |
| collapsed | next | box.y | 84 | 80 |
| collapsed | next | box.width | 32 | 33.59 |
| collapsed | next | box.height | 32 | 33.59 |
| collapsed | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | nextIcon | cursor | default | pointer |
| collapsed | nextIcon | visibility | visible | hidden |
| collapsed | nextIcon | box.x | -37 | -37.64 |
| collapsed | nextIcon | box.y | 92 | 88.8 |
| collapsed | grid | display | table | flex |
| collapsed | grid | width | 231px | 235.156px |
| collapsed | grid | height | 223.281px | 226.25px |
| collapsed | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | grid | visibility | visible | hidden |
| collapsed | grid | box.x | -244 | -248 |
| collapsed | grid | box.y | 132 | 129.59 |
| collapsed | grid | box.width | 231 | 235.16 |
| collapsed | grid | box.height | 223.28 | 226.25 |
| collapsed | weekday | width | 33px | 33.5938px |
| collapsed | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | weekday | overflow | visible | hidden |
| collapsed | weekday | visibility | visible | hidden |
| collapsed | weekday | box.x | -244 | -248 |
| collapsed | weekday | box.y | 132 | 129.59 |
| collapsed | week | width | 231px | 235.156px |
| collapsed | week | height | 33px | 33.5938px |
| collapsed | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | week | visibility | visible | hidden |
| collapsed | week | box.x | -244 | -248 |
| collapsed | week | box.y | 158.28 | 155.88 |
| collapsed | week | box.width | 231 | 235.16 |
| collapsed | outsideDay | display | block | flex |
| collapsed | outsideDay | width | 33px | 33.5938px |
| collapsed | outsideDay | height | 33px | 33.5938px |
| collapsed | outsideDay | gap | normal | 4px |
| collapsed | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| collapsed | outsideDay | border-radius | 0px | 8px |
| collapsed | outsideDay | cursor | auto | pointer |
| collapsed | outsideDay | visibility | visible | hidden |
| collapsed | outsideDay | box.x | -244 | -248 |
| collapsed | outsideDay | box.y | 158.28 | 155.88 |
| collapsed | day | display | block | flex |
| collapsed | day | width | 33px | 33.5938px |
| collapsed | day | height | 33px | 33.5938px |
| collapsed | day | gap | normal | 4px |
| collapsed | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | day | border-radius | 0px | 8px |
| collapsed | day | cursor | auto | pointer |
| collapsed | day | visibility | visible | hidden |
| collapsed | day | box.y | 199.28 | 197.47 |
| collapsed | today | display | block | flex |
| collapsed | today | width | 33px | 33.5938px |
| collapsed | today | height | 33px | 33.5938px |
| collapsed | today | gap | normal | 4px |
| collapsed | today | font-weight | 400 | 600 |
| collapsed | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| collapsed | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| collapsed | today | cursor | auto | pointer |
| collapsed | today | visibility | visible | hidden |
| collapsed | today | box.x | -112 | -113.62 |
| collapsed | today | box.y | 199.28 | 197.47 |
| collapsed | picked | display | block | flex |
| collapsed | picked | width | 33px | 33.5938px |
| collapsed | picked | height | 33px | 33.5938px |
| collapsed | picked | gap | normal | 4px |
| collapsed | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | picked | border-radius | 0px | 8px |
| collapsed | picked | cursor | auto | pointer |
| collapsed | picked | visibility | visible | hidden |
| collapsed | picked | box.x | -211 | -214.41 |
| collapsed | picked | box.y | 240.28 | 239.06 |
| collapsed | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| collapsed | separator | visibility | visible | hidden |
| collapsed | separator | box.y | 383.28 | 379.84 |
| collapsed | listGroup | height | 136px | 152px |
| collapsed | listGroup | padding | 0px 8px | 8px |
| collapsed | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | listGroup | visibility | visible | hidden |
| collapsed | listGroup | box.y | 392.28 | 388.84 |
| collapsed | listGroup | box.height | 136 | 152 |
| collapsed | label | gap | normal | 8px |
| collapsed | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | label | cursor | default | pointer |
| collapsed | label | text-align | center | start |
| collapsed | label | visibility | visible | hidden |
| collapsed | label | box.y | 392.28 | 396.84 |
| collapsed | closedLabel | gap | normal | 8px |
| collapsed | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | closedLabel | cursor | default | pointer |
| collapsed | closedLabel | text-align | center | start |
| collapsed | closedLabel | visibility | visible | hidden |
| collapsed | closedLabel | box.y | 545.28 | 565.84 |
| collapsed | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| collapsed | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | chevron | visibility | visible | hidden |
| collapsed | chevron | box.y | 400.28 | 404.84 |
| collapsed | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| collapsed | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | closedChevron | cursor | default | pointer |
| collapsed | closedChevron | text-align | center | start |
| collapsed | closedChevron | visibility | visible | hidden |
| collapsed | closedChevron | box.y | 553.28 | 573.84 |
| collapsed | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | menu | visibility | visible | hidden |
| collapsed | menu | box.y | 424.28 | 428.84 |
| collapsed | item | padding | 8px | 6px 8px |
| collapsed | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | item | cursor | default | pointer |
| collapsed | item | text-align | left | start |
| collapsed | item | visibility | visible | hidden |
| collapsed | item | box.y | 424.28 | 428.84 |
| collapsed | box | cursor | default | pointer |
| collapsed | box | text-align | left | start |
| collapsed | box | visibility | visible | hidden |
| collapsed | box | box.y | 432.28 | 436.84 |
| collapsed | boxCheck | cursor | default | pointer |
| collapsed | boxCheck | text-align | left | start |
| collapsed | boxCheck | box.y | 434.28 | 438.84 |
| collapsed | offBox | cursor | default | pointer |
| collapsed | offBox | text-align | left | start |
| collapsed | offBox | visibility | visible | hidden |
| collapsed | offBox | box.y | 504.28 | 508.84 |
| collapsed | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | footer | visibility | visible | hidden |
| collapsed | newCalendar | padding | 8px | 6px 8px |
| collapsed | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | newCalendar | cursor | default | pointer |
| collapsed | newCalendar | text-align | left | start |
| collapsed | newCalendar | visibility | visible | hidden |
| collapsed | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | newCalendarIcon | cursor | default | pointer |
| collapsed | newCalendarIcon | text-align | left | start |
| collapsed | newCalendarIcon | visibility | visible | hidden |
| collapsed | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| collapsed | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| collapsed | breadcrumbPage | width | 94px | 84.8438px |
| collapsed | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | breadcrumbPage | box.width | 94 | 84.84 |
| collapsed | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | caption | display | block | flex |
| collapsed | caption | width | 98px | 235.156px |
| collapsed | caption | height | 20px | 33.5938px |
| collapsed | caption | padding | 0px | 0px 33.6px |
| collapsed | caption | font-weight | 500 | 400 |
| collapsed | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | caption | visibility | visible | hidden |
| collapsed | caption | box.x | -177.5 | -248 |
| collapsed | caption | box.y | 90 | 80 |
| collapsed | caption | box.width | 98 | 235.16 |
| collapsed | caption | box.height | 20 | 33.59 |
| collapsed | captionLabel | display | block | flex |
| collapsed | captionLabel | width | 98px | 39.7812px |
| collapsed | captionLabel | height | 20px | 24px |
| collapsed | captionLabel | gap | normal | 4px |
| collapsed | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| collapsed | captionLabel | border-radius | 0px | 8px |
| collapsed | captionLabel | visibility | visible | hidden |
| collapsed | captionLabel | box.y | 90 | 84.8 |
| collapsed | captionLabel | box.width | 98 | 39.78 |
| collapsed | captionLabel | box.height | 20 | 24 |
| collapsed | captionSelect | shown | no | yes |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 12 preview\""] |
| pointer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | user | padding | 8px | 6px 8px |
| pointer | user | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | user | cursor | default | pointer |
| pointer | user | text-align | left | start |
| pointer | userAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userAvatar | border-radius | 10px | 9999px |
| pointer | userAvatar | cursor | default | pointer |
| pointer | userAvatar | overflow | hidden | visible |
| pointer | userAvatar | text-align | left | start |
| pointer | userAvatarText | shown | no | yes |
| pointer | userText | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userText | cursor | default | pointer |
| pointer | userText | text-align | left | start |
| pointer | userName | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userName | cursor | default | pointer |
| pointer | userName | text-align | left | start |
| pointer | userEmail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userEmail | cursor | default | pointer |
| pointer | userEmail | text-align | left | start |
| pointer | userChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | userChevron | cursor | default | pointer |
| pointer | userChevron | text-align | left | start |
| pointer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | pickerGroup | height | 311.281px | 307.844px |
| pointer | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | pickerGroup | box.height | 311.28 | 307.84 |
| pointer | calendar | width | 255px | 251.156px |
| pointer | calendar | height | 295.281px | 291.844px |
| pointer | calendar | padding | 12px | 8px |
| pointer | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| pointer | calendar | overflow | visible | auto |
| pointer | calendar | box.width | 255 | 251.16 |
| pointer | calendar | box.height | 295.28 | 291.84 |
| pointer | previous | width | 32px | 33.5938px |
| pointer | previous | height | 32px | 33.5938px |
| pointer | previous | padding | 0px 12px | 0px |
| pointer | previous | gap | 8px | normal |
| pointer | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-radius | 8px | 10px |
| pointer | previous | cursor | default | pointer |
| pointer | previous | box.x | 12 | 8 |
| pointer | previous | box.y | 84 | 80 |
| pointer | previous | box.width | 32 | 33.59 |
| pointer | previous | box.height | 32 | 33.59 |
| pointer | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | previousIcon | cursor | default | pointer |
| pointer | previousIcon | box.x | 20 | 16.8 |
| pointer | previousIcon | box.y | 92 | 88.8 |
| pointer | next | width | 32px | 33.5938px |
| pointer | next | height | 32px | 33.5938px |
| pointer | next | padding | 0px 12px | 0px |
| pointer | next | gap | 8px | normal |
| pointer | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-radius | 8px | 10px |
| pointer | next | cursor | default | pointer |
| pointer | next | box.x | 211 | 209.56 |
| pointer | next | box.y | 84 | 80 |
| pointer | next | box.width | 32 | 33.59 |
| pointer | next | box.height | 32 | 33.59 |
| pointer | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | nextIcon | cursor | default | pointer |
| pointer | nextIcon | box.x | 219 | 218.36 |
| pointer | nextIcon | box.y | 92 | 88.8 |
| pointer | grid | display | table | flex |
| pointer | grid | width | 231px | 235.156px |
| pointer | grid | height | 223.281px | 226.25px |
| pointer | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | grid | box.x | 12 | 8 |
| pointer | grid | box.y | 132 | 129.59 |
| pointer | grid | box.width | 231 | 235.16 |
| pointer | grid | box.height | 223.28 | 226.25 |
| pointer | weekday | width | 33px | 33.5938px |
| pointer | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | weekday | overflow | visible | hidden |
| pointer | weekday | box.x | 12 | 8 |
| pointer | weekday | box.y | 132 | 129.59 |
| pointer | week | width | 231px | 235.156px |
| pointer | week | height | 33px | 33.5938px |
| pointer | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | week | box.x | 12 | 8 |
| pointer | week | box.y | 158.28 | 155.88 |
| pointer | week | box.width | 231 | 235.16 |
| pointer | outsideDay | display | block | flex |
| pointer | outsideDay | width | 33px | 33.5938px |
| pointer | outsideDay | height | 33px | 33.5938px |
| pointer | outsideDay | gap | normal | 4px |
| pointer | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| pointer | outsideDay | border-radius | 0px | 8px |
| pointer | outsideDay | cursor | auto | pointer |
| pointer | outsideDay | box.x | 12 | 8 |
| pointer | outsideDay | box.y | 158.28 | 155.88 |
| pointer | day | display | block | flex |
| pointer | day | width | 33px | 33.5938px |
| pointer | day | height | 33px | 33.5938px |
| pointer | day | gap | normal | 4px |
| pointer | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | day | border-radius | 0px | 8px |
| pointer | day | cursor | auto | pointer |
| pointer | day | box.y | 199.28 | 197.47 |
| pointer | today | display | block | flex |
| pointer | today | width | 33px | 33.5938px |
| pointer | today | height | 33px | 33.5938px |
| pointer | today | gap | normal | 4px |
| pointer | today | font-weight | 400 | 600 |
| pointer | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| pointer | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| pointer | today | cursor | auto | pointer |
| pointer | today | box.x | 144 | 142.38 |
| pointer | today | box.y | 199.28 | 197.47 |
| pointer | picked | display | block | flex |
| pointer | picked | width | 33px | 33.5938px |
| pointer | picked | height | 33px | 33.5938px |
| pointer | picked | gap | normal | 4px |
| pointer | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | picked | border-radius | 0px | 8px |
| pointer | picked | cursor | auto | pointer |
| pointer | picked | box.x | 45 | 41.59 |
| pointer | picked | box.y | 240.28 | 239.06 |
| pointer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| pointer | separator | box.y | 383.28 | 379.84 |
| pointer | listGroup | height | 32px | 48px |
| pointer | listGroup | padding | 0px 8px | 8px |
| pointer | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | listGroup | box.y | 392.28 | 388.84 |
| pointer | listGroup | box.height | 32 | 48 |
| pointer | label | gap | normal | 8px |
| pointer | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | label | cursor | default | pointer |
| pointer | label | text-align | center | start |
| pointer | label | box.y | 441.28 | 461.84 |
| pointer | closedLabel | gap | normal | 8px |
| pointer | closedLabel | cursor | default | pointer |
| pointer | closedLabel | text-align | center | start |
| pointer | closedLabel | box.y | 392.28 | 396.84 |
| pointer | chevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| pointer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | chevron | box.y | 449.28 | 469.84 |
| pointer | closedChevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | closedChevron | box.y | 400.28 | 404.84 |
| pointer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | menu | box.y | 473.28 | 493.84 |
| pointer | item | padding | 8px | 6px 8px |
| pointer | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | item | cursor | default | pointer |
| pointer | item | text-align | left | start |
| pointer | item | box.y | 473.28 | 493.84 |
| pointer | box | cursor | default | pointer |
| pointer | box | text-align | left | start |
| pointer | box | box.y | 481.28 | 501.84 |
| pointer | boxCheck | cursor | default | pointer |
| pointer | boxCheck | text-align | left | start |
| pointer | boxCheck | box.y | 483.28 | 503.84 |
| pointer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendar | padding | 8px | 6px 8px |
| pointer | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendar | cursor | default | pointer |
| pointer | newCalendar | text-align | left | start |
| pointer | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | newCalendarIcon | cursor | default | pointer |
| pointer | newCalendarIcon | text-align | left | start |
| pointer | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| pointer | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| pointer | breadcrumbPage | width | 94px | 84.8438px |
| pointer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | breadcrumbPage | box.width | 94 | 84.84 |
| pointer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | caption | display | block | flex |
| pointer | caption | width | 98px | 235.156px |
| pointer | caption | height | 20px | 33.5938px |
| pointer | caption | padding | 0px | 0px 33.6px |
| pointer | caption | font-weight | 500 | 400 |
| pointer | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | caption | box.x | 78.5 | 8 |
| pointer | caption | box.y | 90 | 80 |
| pointer | caption | box.width | 98 | 235.16 |
| pointer | caption | box.height | 20 | 33.59 |
| pointer | captionLabel | display | block | flex |
| pointer | captionLabel | width | 98px | 39.7812px |
| pointer | captionLabel | height | 20px | 24px |
| pointer | captionLabel | gap | normal | 4px |
| pointer | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| pointer | captionLabel | border-radius | 0px | 8px |
| pointer | captionLabel | box.y | 90 | 84.8 |
| pointer | captionLabel | box.width | 98 | 39.78 |
| pointer | captionLabel | box.height | 20 | 24 |
| pointer | captionSelect | shown | no | yes |
| day picked | calendar | width | 255px | 251.156px |
| day picked | calendar | height | 295.281px | 291.844px |
| day picked | calendar | padding | 12px | 8px |
| day picked | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| day picked | calendar | overflow | visible | auto |
| day picked | calendar | box.width | 255 | 251.16 |
| day picked | calendar | box.height | 295.28 | 291.84 |
| day picked | previous | width | 32px | 33.5938px |
| day picked | previous | height | 32px | 33.5938px |
| day picked | previous | padding | 0px 12px | 0px |
| day picked | previous | gap | 8px | normal |
| day picked | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-radius | 8px | 10px |
| day picked | previous | cursor | default | pointer |
| day picked | previous | box.x | 12 | 8 |
| day picked | previous | box.y | 84 | 80 |
| day picked | previous | box.width | 32 | 33.59 |
| day picked | previous | box.height | 32 | 33.59 |
| day picked | next | width | 32px | 33.5938px |
| day picked | next | height | 32px | 33.5938px |
| day picked | next | padding | 0px 12px | 0px |
| day picked | next | gap | 8px | normal |
| day picked | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-radius | 8px | 10px |
| day picked | next | cursor | default | pointer |
| day picked | next | box.x | 211 | 209.56 |
| day picked | next | box.y | 84 | 80 |
| day picked | next | box.width | 32 | 33.59 |
| day picked | next | box.height | 32 | 33.59 |
| day picked | grid | display | table | flex |
| day picked | grid | width | 231px | 235.156px |
| day picked | grid | height | 223.281px | 226.25px |
| day picked | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | grid | box.x | 12 | 8 |
| day picked | grid | box.y | 132 | 129.59 |
| day picked | grid | box.width | 231 | 235.16 |
| day picked | grid | box.height | 223.28 | 226.25 |
| day picked | weekday | width | 33px | 33.5938px |
| day picked | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| day picked | weekday | overflow | visible | hidden |
| day picked | weekday | box.x | 12 | 8 |
| day picked | weekday | box.y | 132 | 129.59 |
| day picked | outsideDay | display | block | flex |
| day picked | outsideDay | width | 33px | 33.5938px |
| day picked | outsideDay | height | 33px | 33.5938px |
| day picked | outsideDay | gap | normal | 4px |
| day picked | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| day picked | outsideDay | border-radius | 0px | 8px |
| day picked | outsideDay | cursor | auto | pointer |
| day picked | outsideDay | box.x | 12 | 8 |
| day picked | outsideDay | box.y | 158.28 | 155.88 |
| day picked | day | display | block | flex |
| day picked | day | width | 33px | 33.5938px |
| day picked | day | height | 33px | 33.5938px |
| day picked | day | gap | normal | 4px |
| day picked | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | day | border-radius | 0px | 8px |
| day picked | day | cursor | auto | pointer |
| day picked | day | box.y | 199.28 | 197.47 |
| day picked | today | display | block | flex |
| day picked | today | width | 33px | 33.5938px |
| day picked | today | height | 33px | 33.5938px |
| day picked | today | gap | normal | 4px |
| day picked | today | font-weight | 400 | 600 |
| day picked | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| day picked | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| day picked | today | cursor | auto | pointer |
| day picked | today | box.x | 144 | 142.38 |
| day picked | today | box.y | 199.28 | 197.47 |
| day picked | picked | display | block | flex |
| day picked | picked | width | 33px | 33.5938px |
| day picked | picked | height | 33px | 33.5938px |
| day picked | picked | gap | normal | 4px |
| day picked | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | picked | border-radius | 0px | 8px |
| day picked | picked | cursor | auto | pointer |
| day picked | picked | box.x | 45 | 41.59 |
| day picked | picked | box.y | 240.28 | 239.06 |
| day picked | caption | display | block | flex |
| day picked | caption | width | 98px | 235.156px |
| day picked | caption | height | 20px | 33.5938px |
| day picked | caption | padding | 0px | 0px 33.6px |
| day picked | caption | font-weight | 500 | 400 |
| day picked | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | caption | box.x | 78.5 | 8 |
| day picked | caption | box.y | 90 | 80 |
| day picked | caption | box.width | 98 | 235.16 |
| day picked | caption | box.height | 20 | 33.59 |
| day picked | captionLabel | display | block | flex |
| day picked | captionLabel | width | 98px | 39.7812px |
| day picked | captionLabel | height | 20px | 24px |
| day picked | captionLabel | gap | normal | 4px |
| day picked | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | captionLabel | border-radius | 0px | 8px |
| day picked | captionLabel | box.y | 90 | 84.8 |
| day picked | captionLabel | box.width | 98 | 39.78 |
| day picked | captionLabel | box.height | 20 | 24 |
| day picked | hoveredOrFocused | width | 33px | 33.5938px |
| day picked | hoveredOrFocused | height | 33px | 33.5938px |
| day picked | hoveredOrFocused | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| day picked | chosenDay | shown | no | yes |
| day picked | captionSelect | shown | no | yes |
| next month | calendar | width | 255px | 251.156px |
| next month | calendar | height | 295.281px | 291.844px |
| next month | calendar | padding | 12px | 8px |
| next month | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| next month | calendar | overflow | visible | auto |
| next month | calendar | box.width | 255 | 251.16 |
| next month | calendar | box.height | 295.28 | 291.84 |
| next month | previous | width | 32px | 33.5938px |
| next month | previous | height | 32px | 33.5938px |
| next month | previous | padding | 0px 12px | 0px |
| next month | previous | gap | 8px | normal |
| next month | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-radius | 8px | 10px |
| next month | previous | cursor | default | pointer |
| next month | previous | box.x | 12 | 8 |
| next month | previous | box.y | 84 | 80 |
| next month | previous | box.width | 32 | 33.59 |
| next month | previous | box.height | 32 | 33.59 |
| next month | next | width | 32px | 33.5938px |
| next month | next | height | 32px | 33.5938px |
| next month | next | padding | 0px 12px | 0px |
| next month | next | gap | 8px | normal |
| next month | next | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-radius | 8px | 10px |
| next month | next | cursor | default | pointer |
| next month | next | box.x | 211 | 209.56 |
| next month | next | box.y | 84 | 80 |
| next month | next | box.width | 32 | 33.59 |
| next month | next | box.height | 32 | 33.59 |
| next month | grid | display | table | flex |
| next month | grid | width | 231px | 235.156px |
| next month | grid | height | 223.281px | 226.25px |
| next month | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | grid | box.x | 12 | 8 |
| next month | grid | box.y | 132 | 129.59 |
| next month | grid | box.width | 231 | 235.16 |
| next month | grid | box.height | 223.28 | 226.25 |
| next month | weekday | width | 33px | 33.5938px |
| next month | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| next month | weekday | overflow | visible | hidden |
| next month | weekday | box.x | 12 | 8 |
| next month | weekday | box.y | 132 | 129.59 |
| next month | caption | display | block | flex |
| next month | caption | width | 113px | 235.156px |
| next month | caption | height | 20px | 33.5938px |
| next month | caption | padding | 0px | 0px 33.6px |
| next month | caption | font-weight | 500 | 400 |
| next month | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | caption | box.x | 71 | 8 |
| next month | caption | box.y | 90 | 80 |
| next month | caption | box.width | 113 | 235.16 |
| next month | caption | box.height | 20 | 33.59 |
| next month | captionLabel | display | block | flex |
| next month | captionLabel | width | 113px | 42.9062px |
| next month | captionLabel | height | 20px | 24px |
| next month | captionLabel | gap | normal | 4px |
| next month | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| next month | captionLabel | border-radius | 0px | 8px |
| next month | captionLabel | box.x | 71 | 76.55 |
| next month | captionLabel | box.y | 90 | 84.8 |
| next month | captionLabel | box.width | 113 | 42.91 |
| next month | captionLabel | box.height | 20 | 24 |
| next month | captionSelect | shown | no | yes |
| userMenu | menu | value | {"x":251,"y":8,"width":239,"height":242.5} | {"x":251,"y":8,"width":224,"height":222.5} |
| userMenu | bottomFromTriggerBottom | value | 195 | 175 |
| userMenu | endFromTriggerEnd | value | 243 | 228 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | triggerOpen | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| userMenu | itemFocus | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"none"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"rgb(115, 115, 115) solid 2px"} |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | gap | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | container | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inner | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | userAvatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userAvatar | border-radius | 10px | 9999px |
| userMenu | userAvatar | cursor | default | pointer |
| userMenu | userAvatar | overflow | hidden | visible |
| userMenu | userAvatar | text-align | left | start |
| userMenu | userAvatarText | shown | no | yes |
| userMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | pickerGroup | height | 311.281px | 307.844px |
| userMenu | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | pickerGroup | box.height | 311.28 | 307.84 |
| userMenu | calendar | width | 255px | 251.156px |
| userMenu | calendar | height | 295.281px | 291.844px |
| userMenu | calendar | padding | 12px | 8px |
| userMenu | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| userMenu | calendar | overflow | visible | auto |
| userMenu | calendar | box.width | 255 | 251.16 |
| userMenu | calendar | box.height | 295.28 | 291.84 |
| userMenu | previous | width | 32px | 33.5938px |
| userMenu | previous | height | 32px | 33.5938px |
| userMenu | previous | padding | 0px 12px | 0px |
| userMenu | previous | gap | 8px | normal |
| userMenu | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-radius | 8px | 10px |
| userMenu | previous | cursor | default | pointer |
| userMenu | previous | box.x | 12 | 8 |
| userMenu | previous | box.y | 84 | 80 |
| userMenu | previous | box.width | 32 | 33.59 |
| userMenu | previous | box.height | 32 | 33.59 |
| userMenu | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | previousIcon | cursor | default | pointer |
| userMenu | previousIcon | box.x | 20 | 16.8 |
| userMenu | previousIcon | box.y | 92 | 88.8 |
| userMenu | next | width | 32px | 33.5938px |
| userMenu | next | height | 32px | 33.5938px |
| userMenu | next | padding | 0px 12px | 0px |
| userMenu | next | gap | 8px | normal |
| userMenu | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-radius | 8px | 10px |
| userMenu | next | cursor | default | pointer |
| userMenu | next | box.x | 211 | 209.56 |
| userMenu | next | box.y | 84 | 80 |
| userMenu | next | box.width | 32 | 33.59 |
| userMenu | next | box.height | 32 | 33.59 |
| userMenu | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | nextIcon | cursor | default | pointer |
| userMenu | nextIcon | box.x | 219 | 218.36 |
| userMenu | nextIcon | box.y | 92 | 88.8 |
| userMenu | grid | display | table | flex |
| userMenu | grid | width | 231px | 235.156px |
| userMenu | grid | height | 223.281px | 226.25px |
| userMenu | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | grid | box.x | 12 | 8 |
| userMenu | grid | box.y | 132 | 129.59 |
| userMenu | grid | box.width | 231 | 235.16 |
| userMenu | grid | box.height | 223.28 | 226.25 |
| userMenu | weekday | width | 33px | 33.5938px |
| userMenu | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | weekday | overflow | visible | hidden |
| userMenu | weekday | box.x | 12 | 8 |
| userMenu | weekday | box.y | 132 | 129.59 |
| userMenu | week | width | 231px | 235.156px |
| userMenu | week | height | 33px | 33.5938px |
| userMenu | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | week | box.x | 12 | 8 |
| userMenu | week | box.y | 158.28 | 155.88 |
| userMenu | week | box.width | 231 | 235.16 |
| userMenu | outsideDay | display | block | flex |
| userMenu | outsideDay | width | 33px | 33.5938px |
| userMenu | outsideDay | height | 33px | 33.5938px |
| userMenu | outsideDay | gap | normal | 4px |
| userMenu | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| userMenu | outsideDay | border-radius | 0px | 8px |
| userMenu | outsideDay | cursor | auto | pointer |
| userMenu | outsideDay | box.x | 12 | 8 |
| userMenu | outsideDay | box.y | 158.28 | 155.88 |
| userMenu | day | display | block | flex |
| userMenu | day | width | 33px | 33.5938px |
| userMenu | day | height | 33px | 33.5938px |
| userMenu | day | gap | normal | 4px |
| userMenu | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | day | border-radius | 0px | 8px |
| userMenu | day | cursor | auto | pointer |
| userMenu | day | box.y | 199.28 | 197.47 |
| userMenu | today | display | block | flex |
| userMenu | today | width | 33px | 33.5938px |
| userMenu | today | height | 33px | 33.5938px |
| userMenu | today | gap | normal | 4px |
| userMenu | today | font-weight | 400 | 600 |
| userMenu | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| userMenu | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| userMenu | today | cursor | auto | pointer |
| userMenu | today | box.x | 144 | 142.38 |
| userMenu | today | box.y | 199.28 | 197.47 |
| userMenu | picked | display | block | flex |
| userMenu | picked | width | 33px | 33.5938px |
| userMenu | picked | height | 33px | 33.5938px |
| userMenu | picked | gap | normal | 4px |
| userMenu | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| userMenu | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| userMenu | picked | border-radius | 0px | 8px |
| userMenu | picked | cursor | auto | pointer |
| userMenu | picked | box.x | 45 | 41.59 |
| userMenu | picked | box.y | 240.28 | 239.06 |
| userMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | separator | box.y | 383.28 | 379.84 |
| userMenu | listGroup | height | 136px | 152px |
| userMenu | listGroup | padding | 0px 8px | 8px |
| userMenu | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | listGroup | box.y | 392.28 | 388.84 |
| userMenu | listGroup | box.height | 136 | 152 |
| userMenu | label | gap | normal | 8px |
| userMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | label | cursor | default | pointer |
| userMenu | label | text-align | center | start |
| userMenu | label | box.y | 392.28 | 396.84 |
| userMenu | closedLabel | gap | normal | 8px |
| userMenu | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | closedLabel | cursor | default | pointer |
| userMenu | closedLabel | text-align | center | start |
| userMenu | closedLabel | box.y | 545.28 | 565.84 |
| userMenu | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| userMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | center | start |
| userMenu | chevron | box.y | 400.28 | 404.84 |
| userMenu | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| userMenu | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | closedChevron | cursor | default | pointer |
| userMenu | closedChevron | text-align | center | start |
| userMenu | closedChevron | box.y | 553.28 | 573.84 |
| userMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | menu | box.y | 424.28 | 428.84 |
| userMenu | item | padding | 8px | 6px 8px |
| userMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | item | cursor | default | pointer |
| userMenu | item | text-align | left | start |
| userMenu | item | box.y | 424.28 | 428.84 |
| userMenu | box | cursor | default | pointer |
| userMenu | box | text-align | left | start |
| userMenu | box | box.y | 432.28 | 436.84 |
| userMenu | boxCheck | cursor | default | pointer |
| userMenu | boxCheck | text-align | left | start |
| userMenu | boxCheck | box.y | 434.28 | 438.84 |
| userMenu | offBox | cursor | default | pointer |
| userMenu | offBox | text-align | left | start |
| userMenu | offBox | box.y | 504.28 | 508.84 |
| userMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendar | padding | 8px | 6px 8px |
| userMenu | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendar | cursor | default | pointer |
| userMenu | newCalendar | text-align | left | start |
| userMenu | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | newCalendarIcon | cursor | default | pointer |
| userMenu | newCalendarIcon | text-align | left | start |
| userMenu | rail | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| userMenu | breadcrumbPage | width | 94px | 84.8438px |
| userMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | breadcrumbPage | box.width | 94 | 84.84 |
| userMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdown | display | block | flex |
| userMenu | dropdown | width | 239px | 224px |
| userMenu | dropdown | height | 242.5px | 222.5px |
| userMenu | dropdown | margin | 0px | 0px 5px 5px 4px |
| userMenu | dropdown | font-size | 16px | 14px |
| userMenu | dropdown | line-height | 24px | 20px |
| userMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| userMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | dropdown | position | static | fixed |
| userMenu | dropdown | top | auto | 0px |
| userMenu | dropdown | box.width | 239 | 224 |
| userMenu | dropdown | box.height | 242.5 | 222.5 |
| userMenu | dropdownLabel | display | block | flex |
| userMenu | dropdownLabel | width | 229px | 214px |
| userMenu | dropdownLabel | padding | 0px | 6px 4px |
| userMenu | dropdownLabel | gap | normal | 8px |
| userMenu | dropdownLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownLabel | box.width | 229 | 214 |
| userMenu | dropdownAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownAvatar | border-radius | 10px | 9999px |
| userMenu | dropdownAvatar | overflow | hidden | visible |
| userMenu | dropdownAvatar | text-align | left | start |
| userMenu | dropdownItem | width | 229px | 214px |
| userMenu | dropdownItem | height | 32px | 28px |
| userMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| userMenu | dropdownItem | gap | 8px | 6px |
| userMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownItem | border-radius | 6px | 8px |
| userMenu | dropdownItem | box.width | 229 | 214 |
| userMenu | dropdownItem | box.height | 32 | 28 |
| userMenu | dropdownIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| userMenu | dropdownIcon | box.x | 264 | 262 |
| userMenu | dropdownIcon | box.y | 75.5 | 73.5 |
| userMenu | dropdownSeparator | width | 237px | 222px |
| userMenu | dropdownSeparator | font-size | 16px | 14px |
| userMenu | dropdownSeparator | line-height | 24px | 20px |
| userMenu | dropdownSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | dropdownSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| userMenu | dropdownSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| userMenu | dropdownSeparator | box.width | 237 | 222 |
| userMenu | caption | display | block | flex |
| userMenu | caption | width | 98px | 235.156px |
| userMenu | caption | height | 20px | 33.5938px |
| userMenu | caption | padding | 0px | 0px 33.6px |
| userMenu | caption | font-weight | 500 | 400 |
| userMenu | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | caption | box.x | 78.5 | 8 |
| userMenu | caption | box.y | 90 | 80 |
| userMenu | caption | box.width | 98 | 235.16 |
| userMenu | caption | box.height | 20 | 33.59 |
| userMenu | captionLabel | display | block | flex |
| userMenu | captionLabel | width | 98px | 39.7812px |
| userMenu | captionLabel | height | 20px | 24px |
| userMenu | captionLabel | gap | normal | 4px |
| userMenu | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| userMenu | captionLabel | border-radius | 0px | 8px |
| userMenu | captionLabel | box.y | 90 | 84.8 |
| userMenu | captionLabel | box.width | 98 | 39.78 |
| userMenu | captionLabel | box.height | 20 | 24 |
| userMenu | captionSelect | shown | no | yes |

## gallery-desktop-dark

Focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → leaves the frame for div role=separator[resizable-handle]. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → Width of the Sidebar 12 preview.

Collapsed focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → Toggle Sidebar → leaves the frame for div role=separator[resizable-handle]. RemixCN: Toggle Sidebar → Width of the Sidebar 12 preview.

Motion, sectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, userMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"CNshadcnm@example.comUpgrade to ProAccou\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 83.89321154382189ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, nextMonthMotion:

- shadcn: ["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, collapse:

- shadcn: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"shadcnm@example.comOctober 2026SuMoTuWeT\": CSSTransition left 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition right 150ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 150ms linear","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 26.320979449150112ms cubic-bezier(0.4, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition color 26.320979449150112ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["div[sidebar-gap]: CSSTransition width 200ms linear","div[sidebar-container] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition translate 200ms linear","div[sidebar-inner] \"AMAlex Morganalex@example.comAMAlex Morg\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"My Calendars\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Favorites\": CSSTransition visibility 200ms linear","summary[sidebar-group-label] \"Other\": CSSTransition visibility 200ms linear","button[sidebar-rail] \"Toggle Sidebar\": CSSTransition translate 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-trigger] \"Toggle Sidebar\": CSSTransition backgroundColor 44.18187988556367ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, dayPointerHover, pointer, keyboardEnter, keyboardSpace, allOpen, reopened.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | calendars | value | ["Personal: on","Work: on","Family: off"] | ["Personal: on (aria-pressed=true)","Work: on (aria-pressed=true)","Family: off (aria-pressed=false)"] |
| behavior | calendarAtRest | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-12"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-12","focus":"body \"AMAlex Morganalex@example.comAMAlex Morg\""} |
| behavior | weekdays | value | ["Su","Mo","Tu","We","Th","Fr","Sa"] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | shadcnm@example.com | AMAlex Morganalex@example.com |
| behavior | userImage | value | true | false |
| behavior | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 12 preview\""] |
| behavior | hover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | itemHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | userHover | value | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"default"} | {"color":"rgb(250, 250, 250)","background-color":"rgb(38, 38, 38)","cursor":"pointer"} |
| behavior | dayPointer.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"body \"((a,b,c,d,e,f,g,h)=>{let i=document.docu\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | dayKeyboard | value | {"startsOn":"page start","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button[sidebar-menu-button] \"New Calendar\""}} | {"startsOn":"page start","tabsToReachADay":6,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(229, 229, 229)","color":"rgb(23, 23, 23)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | nextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | nextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | nextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | monthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | pointerFocus | value | button[sidebar-group-label] "My Calendars" | summary[sidebar-group-label] "My Calendars" |
| behavior | labelFocus | value | {"focused":true,"outline":"none","outline-offset":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(82, 82, 82) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px","background-color":"rgba(0, 0, 0, 0)"} | {"focused":true,"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgba(0, 0, 0, 0)"} |
| behavior | toggle | value | ["Personal: on","Work: on","Family: off"] | ["Personal: off (aria-pressed=false)","Work: on (aria-pressed=true)","Family: on (aria-pressed=true)"] |
| behavior | scrolled | value | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12358},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12358},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12358}} | {"input":"mouse wheel, 240px a turn","turns":0,"before":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12373},"atEnd":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12613},"afterExtraTurn":{"scroller":0,"scrollerMax":0,"page":0,"lastControlInView":true,"galleryPage":12853}} |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | user | padding | 8px | 6px 8px |
| rest | user | cursor | default | pointer |
| rest | user | text-align | left | start |
| rest | userAvatar | border-radius | 10px | 9999px |
| rest | userAvatar | cursor | default | pointer |
| rest | userAvatar | overflow | hidden | visible |
| rest | userAvatar | text-align | left | start |
| rest | userAvatarText | shown | no | yes |
| rest | userText | cursor | default | pointer |
| rest | userText | text-align | left | start |
| rest | userName | cursor | default | pointer |
| rest | userName | text-align | left | start |
| rest | userEmail | cursor | default | pointer |
| rest | userEmail | text-align | left | start |
| rest | userChevron | cursor | default | pointer |
| rest | userChevron | text-align | left | start |
| rest | pickerGroup | height | 311.281px | 307.844px |
| rest | pickerGroup | box.height | 311.28 | 307.84 |
| rest | calendar | width | 255px | 251.156px |
| rest | calendar | height | 295.281px | 291.844px |
| rest | calendar | padding | 12px | 8px |
| rest | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| rest | calendar | overflow | visible | auto |
| rest | calendar | box.width | 255 | 251.16 |
| rest | calendar | box.height | 295.28 | 291.84 |
| rest | previous | width | 32px | 33.5938px |
| rest | previous | height | 32px | 33.5938px |
| rest | previous | padding | 0px 12px | 0px |
| rest | previous | gap | 8px | normal |
| rest | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | previous | border-radius | 8px | 10px |
| rest | previous | cursor | default | pointer |
| rest | previous | box.x | 12 | 8 |
| rest | previous | box.y | 84 | 80 |
| rest | previous | box.width | 32 | 33.59 |
| rest | previous | box.height | 32 | 33.59 |
| rest | previousIcon | cursor | default | pointer |
| rest | previousIcon | box.x | 20 | 16.8 |
| rest | previousIcon | box.y | 92 | 88.8 |
| rest | next | width | 32px | 33.5938px |
| rest | next | height | 32px | 33.5938px |
| rest | next | padding | 0px 12px | 0px |
| rest | next | gap | 8px | normal |
| rest | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | next | border-radius | 8px | 10px |
| rest | next | cursor | default | pointer |
| rest | next | box.x | 211 | 209.56 |
| rest | next | box.y | 84 | 80 |
| rest | next | box.width | 32 | 33.59 |
| rest | next | box.height | 32 | 33.59 |
| rest | nextIcon | cursor | default | pointer |
| rest | nextIcon | box.x | 219 | 218.36 |
| rest | nextIcon | box.y | 92 | 88.8 |
| rest | grid | display | table | flex |
| rest | grid | width | 231px | 235.156px |
| rest | grid | height | 223.281px | 226.25px |
| rest | grid | box.x | 12 | 8 |
| rest | grid | box.y | 132 | 129.59 |
| rest | grid | box.width | 231 | 235.16 |
| rest | grid | box.height | 223.28 | 226.25 |
| rest | weekday | width | 33px | 33.5938px |
| rest | weekday | overflow | visible | hidden |
| rest | weekday | box.x | 12 | 8 |
| rest | weekday | box.y | 132 | 129.59 |
| rest | week | width | 231px | 235.156px |
| rest | week | height | 33px | 33.5938px |
| rest | week | box.x | 12 | 8 |
| rest | week | box.y | 158.28 | 155.88 |
| rest | week | box.width | 231 | 235.16 |
| rest | outsideDay | display | block | flex |
| rest | outsideDay | width | 33px | 33.5938px |
| rest | outsideDay | height | 33px | 33.5938px |
| rest | outsideDay | gap | normal | 4px |
| rest | outsideDay | border-radius | 0px | 8px |
| rest | outsideDay | cursor | auto | pointer |
| rest | outsideDay | box.x | 12 | 8 |
| rest | outsideDay | box.y | 158.28 | 155.88 |
| rest | day | display | block | flex |
| rest | day | width | 33px | 33.5938px |
| rest | day | height | 33px | 33.5938px |
| rest | day | gap | normal | 4px |
| rest | day | border-radius | 0px | 8px |
| rest | day | cursor | auto | pointer |
| rest | day | box.y | 199.28 | 197.47 |
| rest | today | display | block | flex |
| rest | today | width | 33px | 33.5938px |
| rest | today | height | 33px | 33.5938px |
| rest | today | gap | normal | 4px |
| rest | today | font-weight | 400 | 600 |
| rest | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| rest | today | cursor | auto | pointer |
| rest | today | box.x | 144 | 142.38 |
| rest | today | box.y | 199.28 | 197.47 |
| rest | picked | display | block | flex |
| rest | picked | width | 33px | 33.5938px |
| rest | picked | height | 33px | 33.5938px |
| rest | picked | gap | normal | 4px |
| rest | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| rest | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| rest | picked | border-radius | 0px | 8px |
| rest | picked | cursor | auto | pointer |
| rest | picked | box.x | 45 | 41.59 |
| rest | picked | box.y | 240.28 | 239.06 |
| rest | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | separator | box.y | 383.28 | 379.84 |
| rest | listGroup | height | 136px | 152px |
| rest | listGroup | padding | 0px 8px | 8px |
| rest | listGroup | box.y | 392.28 | 388.84 |
| rest | listGroup | box.height | 136 | 152 |
| rest | label | gap | normal | 8px |
| rest | label | cursor | default | pointer |
| rest | label | text-align | center | start |
| rest | label | box.y | 392.28 | 396.84 |
| rest | closedLabel | gap | normal | 8px |
| rest | closedLabel | cursor | default | pointer |
| rest | closedLabel | text-align | center | start |
| rest | closedLabel | box.y | 545.28 | 565.84 |
| rest | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| rest | chevron | cursor | default | pointer |
| rest | chevron | text-align | center | start |
| rest | chevron | box.y | 400.28 | 404.84 |
| rest | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| rest | closedChevron | cursor | default | pointer |
| rest | closedChevron | text-align | center | start |
| rest | closedChevron | box.y | 553.28 | 573.84 |
| rest | menu | box.y | 424.28 | 428.84 |
| rest | item | padding | 8px | 6px 8px |
| rest | item | cursor | default | pointer |
| rest | item | text-align | left | start |
| rest | item | box.y | 424.28 | 428.84 |
| rest | box | cursor | default | pointer |
| rest | box | text-align | left | start |
| rest | box | box.y | 432.28 | 436.84 |
| rest | boxCheck | cursor | default | pointer |
| rest | boxCheck | text-align | left | start |
| rest | boxCheck | box.y | 434.28 | 438.84 |
| rest | offBox | cursor | default | pointer |
| rest | offBox | text-align | left | start |
| rest | offBox | box.y | 504.28 | 508.84 |
| rest | newCalendar | padding | 8px | 6px 8px |
| rest | newCalendar | cursor | default | pointer |
| rest | newCalendar | text-align | left | start |
| rest | newCalendarIcon | cursor | default | pointer |
| rest | newCalendarIcon | text-align | left | start |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | caption | display | block | flex |
| rest | caption | width | 98px | 235.156px |
| rest | caption | height | 20px | 33.5938px |
| rest | caption | padding | 0px | 0px 33.6px |
| rest | caption | font-weight | 500 | 400 |
| rest | caption | box.x | 78.5 | 8 |
| rest | caption | box.y | 90 | 80 |
| rest | caption | box.width | 98 | 235.16 |
| rest | caption | box.height | 20 | 33.59 |
| rest | captionLabel | display | block | flex |
| rest | captionLabel | width | 98px | 39.7812px |
| rest | captionLabel | height | 20px | 24px |
| rest | captionLabel | gap | normal | 4px |
| rest | captionLabel | border-radius | 0px | 8px |
| rest | captionLabel | box.y | 90 | 84.8 |
| rest | captionLabel | box.width | 98 | 39.78 |
| rest | captionLabel | box.height | 20 | 24 |
| rest | captionSelect | shown | no | yes |
| collapsed | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | inner | visibility | visible | hidden |
| collapsed | header | visibility | visible | hidden |
| collapsed | user | padding | 8px | 6px 8px |
| collapsed | user | cursor | default | pointer |
| collapsed | user | text-align | left | start |
| collapsed | user | visibility | visible | hidden |
| collapsed | userAvatar | border-radius | 10px | 9999px |
| collapsed | userAvatar | cursor | default | pointer |
| collapsed | userAvatar | overflow | hidden | visible |
| collapsed | userAvatar | text-align | left | start |
| collapsed | userAvatar | visibility | visible | hidden |
| collapsed | userAvatarText | shown | no | yes |
| collapsed | userText | cursor | default | pointer |
| collapsed | userText | text-align | left | start |
| collapsed | userText | visibility | visible | hidden |
| collapsed | userName | cursor | default | pointer |
| collapsed | userName | text-align | left | start |
| collapsed | userName | visibility | visible | hidden |
| collapsed | userEmail | cursor | default | pointer |
| collapsed | userEmail | text-align | left | start |
| collapsed | userEmail | visibility | visible | hidden |
| collapsed | userChevron | cursor | default | pointer |
| collapsed | userChevron | text-align | left | start |
| collapsed | userChevron | visibility | visible | hidden |
| collapsed | content | visibility | visible | hidden |
| collapsed | pickerGroup | height | 311.281px | 307.844px |
| collapsed | pickerGroup | visibility | visible | hidden |
| collapsed | pickerGroup | box.height | 311.28 | 307.84 |
| collapsed | calendar | width | 255px | 251.156px |
| collapsed | calendar | height | 295.281px | 291.844px |
| collapsed | calendar | padding | 12px | 8px |
| collapsed | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| collapsed | calendar | overflow | visible | auto |
| collapsed | calendar | visibility | visible | hidden |
| collapsed | calendar | box.width | 255 | 251.16 |
| collapsed | calendar | box.height | 295.28 | 291.84 |
| collapsed | previous | width | 32px | 33.5938px |
| collapsed | previous | height | 32px | 33.5938px |
| collapsed | previous | padding | 0px 12px | 0px |
| collapsed | previous | gap | 8px | normal |
| collapsed | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | previous | border-radius | 8px | 10px |
| collapsed | previous | cursor | default | pointer |
| collapsed | previous | visibility | visible | hidden |
| collapsed | previous | box.x | -244 | -248 |
| collapsed | previous | box.y | 84 | 80 |
| collapsed | previous | box.width | 32 | 33.59 |
| collapsed | previous | box.height | 32 | 33.59 |
| collapsed | previousIcon | cursor | default | pointer |
| collapsed | previousIcon | visibility | visible | hidden |
| collapsed | previousIcon | box.x | -236 | -239.2 |
| collapsed | previousIcon | box.y | 92 | 88.8 |
| collapsed | next | width | 32px | 33.5938px |
| collapsed | next | height | 32px | 33.5938px |
| collapsed | next | padding | 0px 12px | 0px |
| collapsed | next | gap | 8px | normal |
| collapsed | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | next | border-radius | 8px | 10px |
| collapsed | next | cursor | default | pointer |
| collapsed | next | visibility | visible | hidden |
| collapsed | next | box.x | -45 | -46.44 |
| collapsed | next | box.y | 84 | 80 |
| collapsed | next | box.width | 32 | 33.59 |
| collapsed | next | box.height | 32 | 33.59 |
| collapsed | nextIcon | cursor | default | pointer |
| collapsed | nextIcon | visibility | visible | hidden |
| collapsed | nextIcon | box.x | -37 | -37.64 |
| collapsed | nextIcon | box.y | 92 | 88.8 |
| collapsed | grid | display | table | flex |
| collapsed | grid | width | 231px | 235.156px |
| collapsed | grid | height | 223.281px | 226.25px |
| collapsed | grid | visibility | visible | hidden |
| collapsed | grid | box.x | -244 | -248 |
| collapsed | grid | box.y | 132 | 129.59 |
| collapsed | grid | box.width | 231 | 235.16 |
| collapsed | grid | box.height | 223.28 | 226.25 |
| collapsed | weekday | width | 33px | 33.5938px |
| collapsed | weekday | overflow | visible | hidden |
| collapsed | weekday | visibility | visible | hidden |
| collapsed | weekday | box.x | -244 | -248 |
| collapsed | weekday | box.y | 132 | 129.59 |
| collapsed | week | width | 231px | 235.156px |
| collapsed | week | height | 33px | 33.5938px |
| collapsed | week | visibility | visible | hidden |
| collapsed | week | box.x | -244 | -248 |
| collapsed | week | box.y | 158.28 | 155.88 |
| collapsed | week | box.width | 231 | 235.16 |
| collapsed | outsideDay | display | block | flex |
| collapsed | outsideDay | width | 33px | 33.5938px |
| collapsed | outsideDay | height | 33px | 33.5938px |
| collapsed | outsideDay | gap | normal | 4px |
| collapsed | outsideDay | border-radius | 0px | 8px |
| collapsed | outsideDay | cursor | auto | pointer |
| collapsed | outsideDay | visibility | visible | hidden |
| collapsed | outsideDay | box.x | -244 | -248 |
| collapsed | outsideDay | box.y | 158.28 | 155.88 |
| collapsed | day | display | block | flex |
| collapsed | day | width | 33px | 33.5938px |
| collapsed | day | height | 33px | 33.5938px |
| collapsed | day | gap | normal | 4px |
| collapsed | day | border-radius | 0px | 8px |
| collapsed | day | cursor | auto | pointer |
| collapsed | day | visibility | visible | hidden |
| collapsed | day | box.y | 199.28 | 197.47 |
| collapsed | today | display | block | flex |
| collapsed | today | width | 33px | 33.5938px |
| collapsed | today | height | 33px | 33.5938px |
| collapsed | today | gap | normal | 4px |
| collapsed | today | font-weight | 400 | 600 |
| collapsed | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| collapsed | today | cursor | auto | pointer |
| collapsed | today | visibility | visible | hidden |
| collapsed | today | box.x | -112 | -113.62 |
| collapsed | today | box.y | 199.28 | 197.47 |
| collapsed | picked | display | block | flex |
| collapsed | picked | width | 33px | 33.5938px |
| collapsed | picked | height | 33px | 33.5938px |
| collapsed | picked | gap | normal | 4px |
| collapsed | picked | border-radius | 0px | 8px |
| collapsed | picked | cursor | auto | pointer |
| collapsed | picked | visibility | visible | hidden |
| collapsed | picked | box.x | -211 | -214.41 |
| collapsed | picked | box.y | 240.28 | 239.06 |
| collapsed | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | separator | visibility | visible | hidden |
| collapsed | separator | box.y | 383.28 | 379.84 |
| collapsed | listGroup | height | 136px | 152px |
| collapsed | listGroup | padding | 0px 8px | 8px |
| collapsed | listGroup | visibility | visible | hidden |
| collapsed | listGroup | box.y | 392.28 | 388.84 |
| collapsed | listGroup | box.height | 136 | 152 |
| collapsed | label | gap | normal | 8px |
| collapsed | label | cursor | default | pointer |
| collapsed | label | text-align | center | start |
| collapsed | label | visibility | visible | hidden |
| collapsed | label | box.y | 392.28 | 396.84 |
| collapsed | closedLabel | gap | normal | 8px |
| collapsed | closedLabel | cursor | default | pointer |
| collapsed | closedLabel | text-align | center | start |
| collapsed | closedLabel | visibility | visible | hidden |
| collapsed | closedLabel | box.y | 545.28 | 565.84 |
| collapsed | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| collapsed | chevron | cursor | default | pointer |
| collapsed | chevron | text-align | center | start |
| collapsed | chevron | visibility | visible | hidden |
| collapsed | chevron | box.y | 400.28 | 404.84 |
| collapsed | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| collapsed | closedChevron | cursor | default | pointer |
| collapsed | closedChevron | text-align | center | start |
| collapsed | closedChevron | visibility | visible | hidden |
| collapsed | closedChevron | box.y | 553.28 | 573.84 |
| collapsed | menu | visibility | visible | hidden |
| collapsed | menu | box.y | 424.28 | 428.84 |
| collapsed | item | padding | 8px | 6px 8px |
| collapsed | item | cursor | default | pointer |
| collapsed | item | text-align | left | start |
| collapsed | item | visibility | visible | hidden |
| collapsed | item | box.y | 424.28 | 428.84 |
| collapsed | box | cursor | default | pointer |
| collapsed | box | text-align | left | start |
| collapsed | box | visibility | visible | hidden |
| collapsed | box | box.y | 432.28 | 436.84 |
| collapsed | boxCheck | cursor | default | pointer |
| collapsed | boxCheck | text-align | left | start |
| collapsed | boxCheck | box.y | 434.28 | 438.84 |
| collapsed | offBox | cursor | default | pointer |
| collapsed | offBox | text-align | left | start |
| collapsed | offBox | visibility | visible | hidden |
| collapsed | offBox | box.y | 504.28 | 508.84 |
| collapsed | footer | visibility | visible | hidden |
| collapsed | newCalendar | padding | 8px | 6px 8px |
| collapsed | newCalendar | cursor | default | pointer |
| collapsed | newCalendar | text-align | left | start |
| collapsed | newCalendar | visibility | visible | hidden |
| collapsed | newCalendarIcon | cursor | default | pointer |
| collapsed | newCalendarIcon | text-align | left | start |
| collapsed | newCalendarIcon | visibility | visible | hidden |
| collapsed | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | padding | 0px | 4px 0px |
| collapsed | sidebarTrigger | gap | 8px | normal |
| collapsed | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| collapsed | sidebarTrigger | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | sidebarTriggerIcon | cursor | default | pointer |
| collapsed | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| collapsed | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| collapsed | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| collapsed | breadcrumbPage | width | 94px | 84.8438px |
| collapsed | breadcrumbPage | box.width | 94 | 84.84 |
| collapsed | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| collapsed | caption | display | block | flex |
| collapsed | caption | width | 98px | 235.156px |
| collapsed | caption | height | 20px | 33.5938px |
| collapsed | caption | padding | 0px | 0px 33.6px |
| collapsed | caption | font-weight | 500 | 400 |
| collapsed | caption | visibility | visible | hidden |
| collapsed | caption | box.x | -177.5 | -248 |
| collapsed | caption | box.y | 90 | 80 |
| collapsed | caption | box.width | 98 | 235.16 |
| collapsed | caption | box.height | 20 | 33.59 |
| collapsed | captionLabel | display | block | flex |
| collapsed | captionLabel | width | 98px | 39.7812px |
| collapsed | captionLabel | height | 20px | 24px |
| collapsed | captionLabel | gap | normal | 4px |
| collapsed | captionLabel | border-radius | 0px | 8px |
| collapsed | captionLabel | visibility | visible | hidden |
| collapsed | captionLabel | box.y | 90 | 84.8 |
| collapsed | captionLabel | box.width | 98 | 39.78 |
| collapsed | captionLabel | box.height | 20 | 24 |
| collapsed | captionSelect | shown | no | yes |
| collapsed | focusOrder | value | ["button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle]"] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for div role=separator[resizable-handle] \"Width of the Sidebar 12 preview\""] |
| pointer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | user | padding | 8px | 6px 8px |
| pointer | user | cursor | default | pointer |
| pointer | user | text-align | left | start |
| pointer | userAvatar | border-radius | 10px | 9999px |
| pointer | userAvatar | cursor | default | pointer |
| pointer | userAvatar | overflow | hidden | visible |
| pointer | userAvatar | text-align | left | start |
| pointer | userAvatarText | shown | no | yes |
| pointer | userText | cursor | default | pointer |
| pointer | userText | text-align | left | start |
| pointer | userName | cursor | default | pointer |
| pointer | userName | text-align | left | start |
| pointer | userEmail | cursor | default | pointer |
| pointer | userEmail | text-align | left | start |
| pointer | userChevron | cursor | default | pointer |
| pointer | userChevron | text-align | left | start |
| pointer | pickerGroup | height | 311.281px | 307.844px |
| pointer | pickerGroup | box.height | 311.28 | 307.84 |
| pointer | calendar | width | 255px | 251.156px |
| pointer | calendar | height | 295.281px | 291.844px |
| pointer | calendar | padding | 12px | 8px |
| pointer | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| pointer | calendar | overflow | visible | auto |
| pointer | calendar | box.width | 255 | 251.16 |
| pointer | calendar | box.height | 295.28 | 291.84 |
| pointer | previous | width | 32px | 33.5938px |
| pointer | previous | height | 32px | 33.5938px |
| pointer | previous | padding | 0px 12px | 0px |
| pointer | previous | gap | 8px | normal |
| pointer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | previous | border-radius | 8px | 10px |
| pointer | previous | cursor | default | pointer |
| pointer | previous | box.x | 12 | 8 |
| pointer | previous | box.y | 84 | 80 |
| pointer | previous | box.width | 32 | 33.59 |
| pointer | previous | box.height | 32 | 33.59 |
| pointer | previousIcon | cursor | default | pointer |
| pointer | previousIcon | box.x | 20 | 16.8 |
| pointer | previousIcon | box.y | 92 | 88.8 |
| pointer | next | width | 32px | 33.5938px |
| pointer | next | height | 32px | 33.5938px |
| pointer | next | padding | 0px 12px | 0px |
| pointer | next | gap | 8px | normal |
| pointer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | next | border-radius | 8px | 10px |
| pointer | next | cursor | default | pointer |
| pointer | next | box.x | 211 | 209.56 |
| pointer | next | box.y | 84 | 80 |
| pointer | next | box.width | 32 | 33.59 |
| pointer | next | box.height | 32 | 33.59 |
| pointer | nextIcon | cursor | default | pointer |
| pointer | nextIcon | box.x | 219 | 218.36 |
| pointer | nextIcon | box.y | 92 | 88.8 |
| pointer | grid | display | table | flex |
| pointer | grid | width | 231px | 235.156px |
| pointer | grid | height | 223.281px | 226.25px |
| pointer | grid | box.x | 12 | 8 |
| pointer | grid | box.y | 132 | 129.59 |
| pointer | grid | box.width | 231 | 235.16 |
| pointer | grid | box.height | 223.28 | 226.25 |
| pointer | weekday | width | 33px | 33.5938px |
| pointer | weekday | overflow | visible | hidden |
| pointer | weekday | box.x | 12 | 8 |
| pointer | weekday | box.y | 132 | 129.59 |
| pointer | week | width | 231px | 235.156px |
| pointer | week | height | 33px | 33.5938px |
| pointer | week | box.x | 12 | 8 |
| pointer | week | box.y | 158.28 | 155.88 |
| pointer | week | box.width | 231 | 235.16 |
| pointer | outsideDay | display | block | flex |
| pointer | outsideDay | width | 33px | 33.5938px |
| pointer | outsideDay | height | 33px | 33.5938px |
| pointer | outsideDay | gap | normal | 4px |
| pointer | outsideDay | border-radius | 0px | 8px |
| pointer | outsideDay | cursor | auto | pointer |
| pointer | outsideDay | box.x | 12 | 8 |
| pointer | outsideDay | box.y | 158.28 | 155.88 |
| pointer | day | display | block | flex |
| pointer | day | width | 33px | 33.5938px |
| pointer | day | height | 33px | 33.5938px |
| pointer | day | gap | normal | 4px |
| pointer | day | border-radius | 0px | 8px |
| pointer | day | cursor | auto | pointer |
| pointer | day | box.y | 199.28 | 197.47 |
| pointer | today | display | block | flex |
| pointer | today | width | 33px | 33.5938px |
| pointer | today | height | 33px | 33.5938px |
| pointer | today | gap | normal | 4px |
| pointer | today | font-weight | 400 | 600 |
| pointer | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| pointer | today | cursor | auto | pointer |
| pointer | today | box.x | 144 | 142.38 |
| pointer | today | box.y | 199.28 | 197.47 |
| pointer | picked | display | block | flex |
| pointer | picked | width | 33px | 33.5938px |
| pointer | picked | height | 33px | 33.5938px |
| pointer | picked | gap | normal | 4px |
| pointer | picked | border-radius | 0px | 8px |
| pointer | picked | cursor | auto | pointer |
| pointer | picked | box.x | 45 | 41.59 |
| pointer | picked | box.y | 240.28 | 239.06 |
| pointer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | separator | box.y | 383.28 | 379.84 |
| pointer | listGroup | height | 32px | 48px |
| pointer | listGroup | padding | 0px 8px | 8px |
| pointer | listGroup | box.y | 392.28 | 388.84 |
| pointer | listGroup | box.height | 32 | 48 |
| pointer | label | gap | normal | 8px |
| pointer | label | cursor | default | pointer |
| pointer | label | text-align | center | start |
| pointer | label | box.y | 441.28 | 461.84 |
| pointer | closedLabel | gap | normal | 8px |
| pointer | closedLabel | cursor | default | pointer |
| pointer | closedLabel | text-align | center | start |
| pointer | closedLabel | box.y | 392.28 | 396.84 |
| pointer | chevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| pointer | chevron | cursor | default | pointer |
| pointer | chevron | text-align | center | start |
| pointer | chevron | box.y | 449.28 | 469.84 |
| pointer | closedChevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| pointer | closedChevron | cursor | default | pointer |
| pointer | closedChevron | text-align | center | start |
| pointer | closedChevron | box.y | 400.28 | 404.84 |
| pointer | menu | box.y | 473.28 | 493.84 |
| pointer | item | padding | 8px | 6px 8px |
| pointer | item | cursor | default | pointer |
| pointer | item | text-align | left | start |
| pointer | item | box.y | 473.28 | 493.84 |
| pointer | box | cursor | default | pointer |
| pointer | box | text-align | left | start |
| pointer | box | box.y | 481.28 | 501.84 |
| pointer | boxCheck | cursor | default | pointer |
| pointer | boxCheck | text-align | left | start |
| pointer | boxCheck | box.y | 483.28 | 503.84 |
| pointer | newCalendar | padding | 8px | 6px 8px |
| pointer | newCalendar | cursor | default | pointer |
| pointer | newCalendar | text-align | left | start |
| pointer | newCalendarIcon | cursor | default | pointer |
| pointer | newCalendarIcon | text-align | left | start |
| pointer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | padding | 0px | 4px 0px |
| pointer | sidebarTrigger | gap | 8px | normal |
| pointer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| pointer | sidebarTrigger | cursor | default | pointer |
| pointer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | sidebarTriggerIcon | cursor | default | pointer |
| pointer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| pointer | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| pointer | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| pointer | breadcrumbPage | width | 94px | 84.8438px |
| pointer | breadcrumbPage | box.width | 94 | 84.84 |
| pointer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| pointer | caption | display | block | flex |
| pointer | caption | width | 98px | 235.156px |
| pointer | caption | height | 20px | 33.5938px |
| pointer | caption | padding | 0px | 0px 33.6px |
| pointer | caption | font-weight | 500 | 400 |
| pointer | caption | box.x | 78.5 | 8 |
| pointer | caption | box.y | 90 | 80 |
| pointer | caption | box.width | 98 | 235.16 |
| pointer | caption | box.height | 20 | 33.59 |
| pointer | captionLabel | display | block | flex |
| pointer | captionLabel | width | 98px | 39.7812px |
| pointer | captionLabel | height | 20px | 24px |
| pointer | captionLabel | gap | normal | 4px |
| pointer | captionLabel | border-radius | 0px | 8px |
| pointer | captionLabel | box.y | 90 | 84.8 |
| pointer | captionLabel | box.width | 98 | 39.78 |
| pointer | captionLabel | box.height | 20 | 24 |
| pointer | captionSelect | shown | no | yes |
| day picked | calendar | width | 255px | 251.156px |
| day picked | calendar | height | 295.281px | 291.844px |
| day picked | calendar | padding | 12px | 8px |
| day picked | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| day picked | calendar | overflow | visible | auto |
| day picked | calendar | box.width | 255 | 251.16 |
| day picked | calendar | box.height | 295.28 | 291.84 |
| day picked | previous | width | 32px | 33.5938px |
| day picked | previous | height | 32px | 33.5938px |
| day picked | previous | padding | 0px 12px | 0px |
| day picked | previous | gap | 8px | normal |
| day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | previous | border-radius | 8px | 10px |
| day picked | previous | cursor | default | pointer |
| day picked | previous | box.x | 12 | 8 |
| day picked | previous | box.y | 84 | 80 |
| day picked | previous | box.width | 32 | 33.59 |
| day picked | previous | box.height | 32 | 33.59 |
| day picked | next | width | 32px | 33.5938px |
| day picked | next | height | 32px | 33.5938px |
| day picked | next | padding | 0px 12px | 0px |
| day picked | next | gap | 8px | normal |
| day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| day picked | next | border-radius | 8px | 10px |
| day picked | next | cursor | default | pointer |
| day picked | next | box.x | 211 | 209.56 |
| day picked | next | box.y | 84 | 80 |
| day picked | next | box.width | 32 | 33.59 |
| day picked | next | box.height | 32 | 33.59 |
| day picked | grid | display | table | flex |
| day picked | grid | width | 231px | 235.156px |
| day picked | grid | height | 223.281px | 226.25px |
| day picked | grid | box.x | 12 | 8 |
| day picked | grid | box.y | 132 | 129.59 |
| day picked | grid | box.width | 231 | 235.16 |
| day picked | grid | box.height | 223.28 | 226.25 |
| day picked | weekday | width | 33px | 33.5938px |
| day picked | weekday | overflow | visible | hidden |
| day picked | weekday | box.x | 12 | 8 |
| day picked | weekday | box.y | 132 | 129.59 |
| day picked | outsideDay | display | block | flex |
| day picked | outsideDay | width | 33px | 33.5938px |
| day picked | outsideDay | height | 33px | 33.5938px |
| day picked | outsideDay | gap | normal | 4px |
| day picked | outsideDay | border-radius | 0px | 8px |
| day picked | outsideDay | cursor | auto | pointer |
| day picked | outsideDay | box.x | 12 | 8 |
| day picked | outsideDay | box.y | 158.28 | 155.88 |
| day picked | day | display | block | flex |
| day picked | day | width | 33px | 33.5938px |
| day picked | day | height | 33px | 33.5938px |
| day picked | day | gap | normal | 4px |
| day picked | day | border-radius | 0px | 8px |
| day picked | day | cursor | auto | pointer |
| day picked | day | box.y | 199.28 | 197.47 |
| day picked | today | display | block | flex |
| day picked | today | width | 33px | 33.5938px |
| day picked | today | height | 33px | 33.5938px |
| day picked | today | gap | normal | 4px |
| day picked | today | font-weight | 400 | 600 |
| day picked | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| day picked | today | cursor | auto | pointer |
| day picked | today | box.x | 144 | 142.38 |
| day picked | today | box.y | 199.28 | 197.47 |
| day picked | picked | display | block | flex |
| day picked | picked | width | 33px | 33.5938px |
| day picked | picked | height | 33px | 33.5938px |
| day picked | picked | gap | normal | 4px |
| day picked | picked | border-radius | 0px | 8px |
| day picked | picked | cursor | auto | pointer |
| day picked | picked | box.x | 45 | 41.59 |
| day picked | picked | box.y | 240.28 | 239.06 |
| day picked | caption | display | block | flex |
| day picked | caption | width | 98px | 235.156px |
| day picked | caption | height | 20px | 33.5938px |
| day picked | caption | padding | 0px | 0px 33.6px |
| day picked | caption | font-weight | 500 | 400 |
| day picked | caption | box.x | 78.5 | 8 |
| day picked | caption | box.y | 90 | 80 |
| day picked | caption | box.width | 98 | 235.16 |
| day picked | caption | box.height | 20 | 33.59 |
| day picked | captionLabel | display | block | flex |
| day picked | captionLabel | width | 98px | 39.7812px |
| day picked | captionLabel | height | 20px | 24px |
| day picked | captionLabel | gap | normal | 4px |
| day picked | captionLabel | border-radius | 0px | 8px |
| day picked | captionLabel | box.y | 90 | 84.8 |
| day picked | captionLabel | box.width | 98 | 39.78 |
| day picked | captionLabel | box.height | 20 | 24 |
| day picked | hoveredOrFocused | width | 33px | 33.5938px |
| day picked | hoveredOrFocused | height | 33px | 33.5938px |
| day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| day picked | chosenDay | shown | no | yes |
| day picked | captionSelect | shown | no | yes |
| next month | calendar | width | 255px | 251.156px |
| next month | calendar | height | 295.281px | 291.844px |
| next month | calendar | padding | 12px | 8px |
| next month | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| next month | calendar | overflow | visible | auto |
| next month | calendar | box.width | 255 | 251.16 |
| next month | calendar | box.height | 295.28 | 291.84 |
| next month | previous | width | 32px | 33.5938px |
| next month | previous | height | 32px | 33.5938px |
| next month | previous | padding | 0px 12px | 0px |
| next month | previous | gap | 8px | normal |
| next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | previous | border-radius | 8px | 10px |
| next month | previous | cursor | default | pointer |
| next month | previous | box.x | 12 | 8 |
| next month | previous | box.y | 84 | 80 |
| next month | previous | box.width | 32 | 33.59 |
| next month | previous | box.height | 32 | 33.59 |
| next month | next | width | 32px | 33.5938px |
| next month | next | height | 32px | 33.5938px |
| next month | next | padding | 0px 12px | 0px |
| next month | next | gap | 8px | normal |
| next month | next | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| next month | next | border-radius | 8px | 10px |
| next month | next | cursor | default | pointer |
| next month | next | box.x | 211 | 209.56 |
| next month | next | box.y | 84 | 80 |
| next month | next | box.width | 32 | 33.59 |
| next month | next | box.height | 32 | 33.59 |
| next month | grid | display | table | flex |
| next month | grid | width | 231px | 235.156px |
| next month | grid | height | 223.281px | 226.25px |
| next month | grid | box.x | 12 | 8 |
| next month | grid | box.y | 132 | 129.59 |
| next month | grid | box.width | 231 | 235.16 |
| next month | grid | box.height | 223.28 | 226.25 |
| next month | weekday | width | 33px | 33.5938px |
| next month | weekday | overflow | visible | hidden |
| next month | weekday | box.x | 12 | 8 |
| next month | weekday | box.y | 132 | 129.59 |
| next month | caption | display | block | flex |
| next month | caption | width | 113px | 235.156px |
| next month | caption | height | 20px | 33.5938px |
| next month | caption | padding | 0px | 0px 33.6px |
| next month | caption | font-weight | 500 | 400 |
| next month | caption | box.x | 71 | 8 |
| next month | caption | box.y | 90 | 80 |
| next month | caption | box.width | 113 | 235.16 |
| next month | caption | box.height | 20 | 33.59 |
| next month | captionLabel | display | block | flex |
| next month | captionLabel | width | 113px | 42.9062px |
| next month | captionLabel | height | 20px | 24px |
| next month | captionLabel | gap | normal | 4px |
| next month | captionLabel | border-radius | 0px | 8px |
| next month | captionLabel | box.x | 71 | 76.55 |
| next month | captionLabel | box.y | 90 | 84.8 |
| next month | captionLabel | box.width | 113 | 42.91 |
| next month | captionLabel | box.height | 20 | 24 |
| next month | captionSelect | shown | no | yes |
| userMenu | menu | value | {"x":251,"y":8,"width":239,"height":242.5} | {"x":251,"y":8,"width":224,"height":222.5} |
| userMenu | bottomFromTriggerBottom | value | 195 | 175 |
| userMenu | endFromTriggerEnd | value | 243 | 228 |
| userMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| userMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| userMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| userMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| userMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| userMenu | itemFocus | value | {"background-color":"rgb(64, 64, 64)","color":"rgb(250, 250, 250)","outline":"none"} | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)","outline":"rgb(115, 115, 115) solid 2px"} |
| userMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| userMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | user | padding | 8px | 6px 8px |
| userMenu | user | cursor | default | pointer |
| userMenu | user | text-align | left | start |
| userMenu | userAvatar | border-radius | 10px | 9999px |
| userMenu | userAvatar | cursor | default | pointer |
| userMenu | userAvatar | overflow | hidden | visible |
| userMenu | userAvatar | text-align | left | start |
| userMenu | userAvatarText | shown | no | yes |
| userMenu | userText | cursor | default | pointer |
| userMenu | userText | text-align | left | start |
| userMenu | userName | cursor | default | pointer |
| userMenu | userName | text-align | left | start |
| userMenu | userEmail | cursor | default | pointer |
| userMenu | userEmail | text-align | left | start |
| userMenu | userChevron | cursor | default | pointer |
| userMenu | userChevron | text-align | left | start |
| userMenu | pickerGroup | height | 311.281px | 307.844px |
| userMenu | pickerGroup | box.height | 311.28 | 307.84 |
| userMenu | calendar | width | 255px | 251.156px |
| userMenu | calendar | height | 295.281px | 291.844px |
| userMenu | calendar | padding | 12px | 8px |
| userMenu | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| userMenu | calendar | overflow | visible | auto |
| userMenu | calendar | box.width | 255 | 251.16 |
| userMenu | calendar | box.height | 295.28 | 291.84 |
| userMenu | previous | width | 32px | 33.5938px |
| userMenu | previous | height | 32px | 33.5938px |
| userMenu | previous | padding | 0px 12px | 0px |
| userMenu | previous | gap | 8px | normal |
| userMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | previous | border-radius | 8px | 10px |
| userMenu | previous | cursor | default | pointer |
| userMenu | previous | box.x | 12 | 8 |
| userMenu | previous | box.y | 84 | 80 |
| userMenu | previous | box.width | 32 | 33.59 |
| userMenu | previous | box.height | 32 | 33.59 |
| userMenu | previousIcon | cursor | default | pointer |
| userMenu | previousIcon | box.x | 20 | 16.8 |
| userMenu | previousIcon | box.y | 92 | 88.8 |
| userMenu | next | width | 32px | 33.5938px |
| userMenu | next | height | 32px | 33.5938px |
| userMenu | next | padding | 0px 12px | 0px |
| userMenu | next | gap | 8px | normal |
| userMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | next | border-radius | 8px | 10px |
| userMenu | next | cursor | default | pointer |
| userMenu | next | box.x | 211 | 209.56 |
| userMenu | next | box.y | 84 | 80 |
| userMenu | next | box.width | 32 | 33.59 |
| userMenu | next | box.height | 32 | 33.59 |
| userMenu | nextIcon | cursor | default | pointer |
| userMenu | nextIcon | box.x | 219 | 218.36 |
| userMenu | nextIcon | box.y | 92 | 88.8 |
| userMenu | grid | display | table | flex |
| userMenu | grid | width | 231px | 235.156px |
| userMenu | grid | height | 223.281px | 226.25px |
| userMenu | grid | box.x | 12 | 8 |
| userMenu | grid | box.y | 132 | 129.59 |
| userMenu | grid | box.width | 231 | 235.16 |
| userMenu | grid | box.height | 223.28 | 226.25 |
| userMenu | weekday | width | 33px | 33.5938px |
| userMenu | weekday | overflow | visible | hidden |
| userMenu | weekday | box.x | 12 | 8 |
| userMenu | weekday | box.y | 132 | 129.59 |
| userMenu | week | width | 231px | 235.156px |
| userMenu | week | height | 33px | 33.5938px |
| userMenu | week | box.x | 12 | 8 |
| userMenu | week | box.y | 158.28 | 155.88 |
| userMenu | week | box.width | 231 | 235.16 |
| userMenu | outsideDay | display | block | flex |
| userMenu | outsideDay | width | 33px | 33.5938px |
| userMenu | outsideDay | height | 33px | 33.5938px |
| userMenu | outsideDay | gap | normal | 4px |
| userMenu | outsideDay | border-radius | 0px | 8px |
| userMenu | outsideDay | cursor | auto | pointer |
| userMenu | outsideDay | box.x | 12 | 8 |
| userMenu | outsideDay | box.y | 158.28 | 155.88 |
| userMenu | day | display | block | flex |
| userMenu | day | width | 33px | 33.5938px |
| userMenu | day | height | 33px | 33.5938px |
| userMenu | day | gap | normal | 4px |
| userMenu | day | border-radius | 0px | 8px |
| userMenu | day | cursor | auto | pointer |
| userMenu | day | box.y | 199.28 | 197.47 |
| userMenu | today | display | block | flex |
| userMenu | today | width | 33px | 33.5938px |
| userMenu | today | height | 33px | 33.5938px |
| userMenu | today | gap | normal | 4px |
| userMenu | today | font-weight | 400 | 600 |
| userMenu | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| userMenu | today | cursor | auto | pointer |
| userMenu | today | box.x | 144 | 142.38 |
| userMenu | today | box.y | 199.28 | 197.47 |
| userMenu | picked | display | block | flex |
| userMenu | picked | width | 33px | 33.5938px |
| userMenu | picked | height | 33px | 33.5938px |
| userMenu | picked | gap | normal | 4px |
| userMenu | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| userMenu | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| userMenu | picked | border-radius | 0px | 8px |
| userMenu | picked | cursor | auto | pointer |
| userMenu | picked | box.x | 45 | 41.59 |
| userMenu | picked | box.y | 240.28 | 239.06 |
| userMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | separator | box.y | 383.28 | 379.84 |
| userMenu | listGroup | height | 136px | 152px |
| userMenu | listGroup | padding | 0px 8px | 8px |
| userMenu | listGroup | box.y | 392.28 | 388.84 |
| userMenu | listGroup | box.height | 136 | 152 |
| userMenu | label | gap | normal | 8px |
| userMenu | label | cursor | default | pointer |
| userMenu | label | text-align | center | start |
| userMenu | label | box.y | 392.28 | 396.84 |
| userMenu | closedLabel | gap | normal | 8px |
| userMenu | closedLabel | cursor | default | pointer |
| userMenu | closedLabel | text-align | center | start |
| userMenu | closedLabel | box.y | 545.28 | 565.84 |
| userMenu | chevron | margin | 0px 0px 0px 115px | 0px 0px 0px 112.625px |
| userMenu | chevron | cursor | default | pointer |
| userMenu | chevron | text-align | center | start |
| userMenu | chevron | box.y | 400.28 | 404.84 |
| userMenu | closedChevron | margin | 0px 0px 0px 142px | 0px 0px 0px 141.422px |
| userMenu | closedChevron | cursor | default | pointer |
| userMenu | closedChevron | text-align | center | start |
| userMenu | closedChevron | box.y | 553.28 | 573.84 |
| userMenu | menu | box.y | 424.28 | 428.84 |
| userMenu | item | padding | 8px | 6px 8px |
| userMenu | item | cursor | default | pointer |
| userMenu | item | text-align | left | start |
| userMenu | item | box.y | 424.28 | 428.84 |
| userMenu | box | cursor | default | pointer |
| userMenu | box | text-align | left | start |
| userMenu | box | box.y | 432.28 | 436.84 |
| userMenu | boxCheck | cursor | default | pointer |
| userMenu | boxCheck | text-align | left | start |
| userMenu | boxCheck | box.y | 434.28 | 438.84 |
| userMenu | offBox | cursor | default | pointer |
| userMenu | offBox | text-align | left | start |
| userMenu | offBox | box.y | 504.28 | 508.84 |
| userMenu | newCalendar | padding | 8px | 6px 8px |
| userMenu | newCalendar | cursor | default | pointer |
| userMenu | newCalendar | text-align | left | start |
| userMenu | newCalendarIcon | cursor | default | pointer |
| userMenu | newCalendarIcon | text-align | left | start |
| userMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | padding | 0px | 4px 0px |
| userMenu | sidebarTrigger | gap | 8px | normal |
| userMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| userMenu | sidebarTrigger | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | sidebarTriggerIcon | cursor | default | pointer |
| userMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| userMenu | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | breadcrumbPage | width | 94px | 84.8438px |
| userMenu | breadcrumbPage | box.width | 94 | 84.84 |
| userMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| userMenu | dropdown | display | block | flex |
| userMenu | dropdown | width | 239px | 224px |
| userMenu | dropdown | height | 242.5px | 222.5px |
| userMenu | dropdown | margin | 0px | 0px 5px 5px 4px |
| userMenu | dropdown | font-size | 16px | 14px |
| userMenu | dropdown | line-height | 24px | 20px |
| userMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| userMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| userMenu | dropdown | position | static | fixed |
| userMenu | dropdown | top | auto | 0px |
| userMenu | dropdown | box.width | 239 | 224 |
| userMenu | dropdown | box.height | 242.5 | 222.5 |
| userMenu | dropdownLabel | display | block | flex |
| userMenu | dropdownLabel | width | 229px | 214px |
| userMenu | dropdownLabel | padding | 0px | 6px 4px |
| userMenu | dropdownLabel | gap | normal | 8px |
| userMenu | dropdownLabel | box.width | 229 | 214 |
| userMenu | dropdownAvatar | border-radius | 10px | 9999px |
| userMenu | dropdownAvatar | overflow | hidden | visible |
| userMenu | dropdownAvatar | text-align | left | start |
| userMenu | dropdownItem | width | 229px | 214px |
| userMenu | dropdownItem | height | 32px | 28px |
| userMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| userMenu | dropdownItem | gap | 8px | 6px |
| userMenu | dropdownItem | border-radius | 6px | 8px |
| userMenu | dropdownItem | box.width | 229 | 214 |
| userMenu | dropdownItem | box.height | 32 | 28 |
| userMenu | dropdownIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| userMenu | dropdownIcon | box.x | 264 | 262 |
| userMenu | dropdownIcon | box.y | 75.5 | 73.5 |
| userMenu | dropdownSeparator | width | 237px | 222px |
| userMenu | dropdownSeparator | font-size | 16px | 14px |
| userMenu | dropdownSeparator | line-height | 24px | 20px |
| userMenu | dropdownSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| userMenu | dropdownSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| userMenu | dropdownSeparator | box.width | 237 | 222 |
| userMenu | caption | display | block | flex |
| userMenu | caption | width | 98px | 235.156px |
| userMenu | caption | height | 20px | 33.5938px |
| userMenu | caption | padding | 0px | 0px 33.6px |
| userMenu | caption | font-weight | 500 | 400 |
| userMenu | caption | box.x | 78.5 | 8 |
| userMenu | caption | box.y | 90 | 80 |
| userMenu | caption | box.width | 98 | 235.16 |
| userMenu | caption | box.height | 20 | 33.59 |
| userMenu | captionLabel | display | block | flex |
| userMenu | captionLabel | width | 98px | 39.7812px |
| userMenu | captionLabel | height | 20px | 24px |
| userMenu | captionLabel | gap | normal | 4px |
| userMenu | captionLabel | border-radius | 0px | 8px |
| userMenu | captionLabel | box.y | 90 | 84.8 |
| userMenu | captionLabel | box.width | 98 | 39.78 |
| userMenu | captionLabel | box.height | 20 | 24 |
| userMenu | captionSelect | shown | no | yes |

## gallery-tablet-light, against shadcn's frame-tablet-light

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → AMAlex Morganalex@example.com.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerNextMonthMotion:

- shadcn: ["button \"Go to the Previous Month\": CSSTransition borderBottomColor 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderLeftColor 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderRightColor 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderTopColor 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition boxShadow 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition outlineWidth 145.29786508563978ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, calendars, calendarAtRest, userImage, drawerSection, drawerSectionKeyboard, drawerAllOpen, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | weekdays | value | [] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | null | AMAlex Morganalex@example.com |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_7_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\""} | {"tag":"dialog","role":null,"modal":null,"name":"c162-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["starts on button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | drawerDayHover | value | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)","cursor":"auto"} | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)","cursor":"auto"} |
| behavior | drawerDay.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | drawerDayKeyboard | value | {"startsOn":"previous month button","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""}} | {"startsOn":"previous month button","tabsToReachADay":4,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(23, 23, 23)","color":"rgb(250, 250, 250)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | drawerNextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerNextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | drawerNextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerMonthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":38,"page":0,"lastControlInView":false},"atEnd":{"scroller":38,"scrollerMax":38,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":38,"scrollerMax":38,"page":0,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":83,"page":0,"lastControlInView":false,"galleryPage":11488},"atEnd":{"scroller":83,"scrollerMax":83,"page":0,"lastControlInView":true,"galleryPage":11488},"afterExtraTurn":{"scroller":83,"scrollerMax":83,"page":0,"lastControlInView":true,"galleryPage":11488}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | userAvatar | border-radius | 10px | 9999px |
| drawer | userAvatar | cursor | default | pointer |
| drawer | userAvatar | overflow | hidden | visible |
| drawer | userAvatar | text-align | left | start |
| drawer | userAvatarText | shown | no | yes |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | pickerGroup | height | 311.281px | 307.844px |
| drawer | pickerGroup | font-size | 16px | 14px |
| drawer | pickerGroup | line-height | 24px | 20px |
| drawer | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | pickerGroup | box.height | 311.28 | 307.84 |
| drawer | calendar | width | 255px | 251.156px |
| drawer | calendar | height | 295.281px | 291.844px |
| drawer | calendar | padding | 12px | 8px |
| drawer | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer | calendar | overflow | visible | auto |
| drawer | calendar | box.width | 255 | 251.16 |
| drawer | calendar | box.height | 295.28 | 291.84 |
| drawer | previous | width | 32px | 33.5938px |
| drawer | previous | height | 32px | 33.5938px |
| drawer | previous | padding | 0px 12px | 0px |
| drawer | previous | gap | 8px | normal |
| drawer | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-radius | 8px | 10px |
| drawer | previous | cursor | default | pointer |
| drawer | previous | box.x | 12 | 8 |
| drawer | previous | box.y | 84 | 80 |
| drawer | previous | box.width | 32 | 33.59 |
| drawer | previous | box.height | 32 | 33.59 |
| drawer | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | previousIcon | cursor | default | pointer |
| drawer | previousIcon | box.x | 20 | 16.8 |
| drawer | previousIcon | box.y | 92 | 88.8 |
| drawer | next | width | 32px | 33.5938px |
| drawer | next | height | 32px | 33.5938px |
| drawer | next | padding | 0px 12px | 0px |
| drawer | next | gap | 8px | normal |
| drawer | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-radius | 8px | 10px |
| drawer | next | cursor | default | pointer |
| drawer | next | box.x | 211 | 209.56 |
| drawer | next | box.y | 84 | 80 |
| drawer | next | box.width | 32 | 33.59 |
| drawer | next | box.height | 32 | 33.59 |
| drawer | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | nextIcon | cursor | default | pointer |
| drawer | nextIcon | box.x | 219 | 218.36 |
| drawer | nextIcon | box.y | 92 | 88.8 |
| drawer | grid | display | table | flex |
| drawer | grid | width | 231px | 235.156px |
| drawer | grid | height | 223.281px | 226.25px |
| drawer | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | grid | box.x | 12 | 8 |
| drawer | grid | box.y | 132 | 129.59 |
| drawer | grid | box.width | 231 | 235.16 |
| drawer | grid | box.height | 223.28 | 226.25 |
| drawer | weekday | width | 33px | 33.5938px |
| drawer | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | weekday | overflow | visible | hidden |
| drawer | weekday | box.x | 12 | 8 |
| drawer | weekday | box.y | 132 | 129.59 |
| drawer | week | width | 231px | 235.156px |
| drawer | week | height | 33px | 33.5938px |
| drawer | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | week | box.x | 12 | 8 |
| drawer | week | box.y | 158.28 | 155.88 |
| drawer | week | box.width | 231 | 235.16 |
| drawer | outsideDay | display | block | flex |
| drawer | outsideDay | width | 33px | 33.5938px |
| drawer | outsideDay | height | 33px | 33.5938px |
| drawer | outsideDay | gap | normal | 4px |
| drawer | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | outsideDay | border-radius | 0px | 8px |
| drawer | outsideDay | cursor | auto | pointer |
| drawer | outsideDay | box.x | 12 | 8 |
| drawer | outsideDay | box.y | 158.28 | 155.88 |
| drawer | day | display | block | flex |
| drawer | day | width | 33px | 33.5938px |
| drawer | day | height | 33px | 33.5938px |
| drawer | day | gap | normal | 4px |
| drawer | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | day | border-radius | 0px | 8px |
| drawer | day | cursor | auto | pointer |
| drawer | day | box.y | 199.28 | 197.47 |
| drawer | today | display | block | flex |
| drawer | today | width | 33px | 33.5938px |
| drawer | today | height | 33px | 33.5938px |
| drawer | today | gap | normal | 4px |
| drawer | today | font-weight | 400 | 600 |
| drawer | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawer | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawer | today | cursor | auto | pointer |
| drawer | today | box.x | 144 | 142.38 |
| drawer | today | box.y | 199.28 | 197.47 |
| drawer | picked | display | block | flex |
| drawer | picked | width | 33px | 33.5938px |
| drawer | picked | height | 33px | 33.5938px |
| drawer | picked | gap | normal | 4px |
| drawer | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| drawer | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| drawer | picked | border-radius | 0px | 8px |
| drawer | picked | cursor | auto | pointer |
| drawer | picked | box.x | 45 | 41.59 |
| drawer | picked | box.y | 240.28 | 239.06 |
| drawer | separator | font-size | 16px | 14px |
| drawer | separator | line-height | 24px | 20px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 383.28 | 379.84 |
| drawer | listGroup | height | 136px | 152px |
| drawer | listGroup | padding | 0px 8px | 8px |
| drawer | listGroup | font-size | 16px | 14px |
| drawer | listGroup | line-height | 24px | 20px |
| drawer | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | listGroup | box.y | 392.28 | 388.84 |
| drawer | listGroup | box.height | 136 | 152 |
| drawer | label | gap | normal | 8px |
| drawer | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | label | cursor | default | pointer |
| drawer | label | text-align | center | start |
| drawer | label | box.y | 392.28 | 396.84 |
| drawer | closedLabel | gap | normal | 8px |
| drawer | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | closedLabel | cursor | default | pointer |
| drawer | closedLabel | text-align | center | start |
| drawer | closedLabel | box.y | 545.28 | 565.84 |
| drawer | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 400.28 | 404.84 |
| drawer | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawer | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | closedChevron | cursor | default | pointer |
| drawer | closedChevron | text-align | center | start |
| drawer | closedChevron | box.y | 553.28 | 573.84 |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | box.y | 424.28 | 428.84 |
| drawer | item | padding | 8px | 6px 8px |
| drawer | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | item | cursor | default | pointer |
| drawer | item | text-align | left | start |
| drawer | item | box.y | 424.28 | 428.84 |
| drawer | box | cursor | default | pointer |
| drawer | box | text-align | left | start |
| drawer | box | box.y | 432.28 | 436.84 |
| drawer | boxCheck | cursor | default | pointer |
| drawer | boxCheck | text-align | left | start |
| drawer | boxCheck | box.y | 434.28 | 438.84 |
| drawer | offBox | cursor | default | pointer |
| drawer | offBox | text-align | left | start |
| drawer | offBox | box.y | 504.28 | 508.84 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendar | padding | 8px | 6px 8px |
| drawer | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendar | cursor | default | pointer |
| drawer | newCalendar | text-align | left | start |
| drawer | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendarIcon | cursor | default | pointer |
| drawer | newCalendarIcon | text-align | left | start |
| drawer | rail | shown | yes | no |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | breadcrumbPage | width | 94px | 84.8438px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 94 | 84.84 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | caption | display | block | flex |
| drawer | caption | width | 98px | 235.156px |
| drawer | caption | height | 20px | 33.5938px |
| drawer | caption | padding | 0px | 0px 33.6px |
| drawer | caption | font-weight | 500 | 400 |
| drawer | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | caption | box.x | 78.5 | 8 |
| drawer | caption | box.y | 90 | 80 |
| drawer | caption | box.width | 98 | 235.16 |
| drawer | caption | box.height | 20 | 33.59 |
| drawer | captionLabel | display | block | flex |
| drawer | captionLabel | width | 98px | 39.7812px |
| drawer | captionLabel | height | 20px | 24px |
| drawer | captionLabel | gap | normal | 4px |
| drawer | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | captionLabel | border-radius | 0px | 8px |
| drawer | captionLabel | box.y | 90 | 84.8 |
| drawer | captionLabel | box.width | 98 | 39.78 |
| drawer | captionLabel | box.height | 20 | 24 |
| drawer | captionSelect | shown | no | yes |
| drawer day picked | calendar | width | 255px | 251.156px |
| drawer day picked | calendar | height | 295.281px | 291.844px |
| drawer day picked | calendar | padding | 12px | 8px |
| drawer day picked | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer day picked | calendar | overflow | visible | auto |
| drawer day picked | calendar | box.width | 255 | 251.16 |
| drawer day picked | calendar | box.height | 295.28 | 291.84 |
| drawer day picked | previous | width | 32px | 33.5938px |
| drawer day picked | previous | height | 32px | 33.5938px |
| drawer day picked | previous | padding | 0px 12px | 0px |
| drawer day picked | previous | gap | 8px | normal |
| drawer day picked | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-radius | 8px | 10px |
| drawer day picked | previous | cursor | default | pointer |
| drawer day picked | previous | box.x | 12 | 8 |
| drawer day picked | previous | box.y | 84 | 80 |
| drawer day picked | previous | box.width | 32 | 33.59 |
| drawer day picked | previous | box.height | 32 | 33.59 |
| drawer day picked | next | width | 32px | 33.5938px |
| drawer day picked | next | height | 32px | 33.5938px |
| drawer day picked | next | padding | 0px 12px | 0px |
| drawer day picked | next | gap | 8px | normal |
| drawer day picked | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-radius | 8px | 10px |
| drawer day picked | next | cursor | default | pointer |
| drawer day picked | next | box.x | 211 | 209.56 |
| drawer day picked | next | box.y | 84 | 80 |
| drawer day picked | next | box.width | 32 | 33.59 |
| drawer day picked | next | box.height | 32 | 33.59 |
| drawer day picked | grid | display | table | flex |
| drawer day picked | grid | width | 231px | 235.156px |
| drawer day picked | grid | height | 223.281px | 226.25px |
| drawer day picked | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | grid | box.x | 12 | 8 |
| drawer day picked | grid | box.y | 132 | 129.59 |
| drawer day picked | grid | box.width | 231 | 235.16 |
| drawer day picked | grid | box.height | 223.28 | 226.25 |
| drawer day picked | weekday | width | 33px | 33.5938px |
| drawer day picked | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer day picked | weekday | overflow | visible | hidden |
| drawer day picked | weekday | box.x | 12 | 8 |
| drawer day picked | weekday | box.y | 132 | 129.59 |
| drawer day picked | outsideDay | display | block | flex |
| drawer day picked | outsideDay | width | 33px | 33.5938px |
| drawer day picked | outsideDay | height | 33px | 33.5938px |
| drawer day picked | outsideDay | gap | normal | 4px |
| drawer day picked | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer day picked | outsideDay | border-radius | 0px | 8px |
| drawer day picked | outsideDay | cursor | auto | pointer |
| drawer day picked | outsideDay | box.x | 12 | 8 |
| drawer day picked | outsideDay | box.y | 158.28 | 155.88 |
| drawer day picked | day | display | block | flex |
| drawer day picked | day | width | 33px | 33.5938px |
| drawer day picked | day | height | 33px | 33.5938px |
| drawer day picked | day | gap | normal | 4px |
| drawer day picked | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | day | border-radius | 0px | 8px |
| drawer day picked | day | cursor | auto | pointer |
| drawer day picked | day | box.y | 199.28 | 197.47 |
| drawer day picked | today | display | block | flex |
| drawer day picked | today | width | 33px | 33.5938px |
| drawer day picked | today | height | 33px | 33.5938px |
| drawer day picked | today | gap | normal | 4px |
| drawer day picked | today | font-weight | 400 | 600 |
| drawer day picked | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawer day picked | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawer day picked | today | cursor | auto | pointer |
| drawer day picked | today | box.x | 144 | 142.38 |
| drawer day picked | today | box.y | 199.28 | 197.47 |
| drawer day picked | picked | display | block | flex |
| drawer day picked | picked | width | 33px | 33.5938px |
| drawer day picked | picked | height | 33px | 33.5938px |
| drawer day picked | picked | gap | normal | 4px |
| drawer day picked | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | picked | border-radius | 0px | 8px |
| drawer day picked | picked | cursor | auto | pointer |
| drawer day picked | picked | box.x | 45 | 41.59 |
| drawer day picked | picked | box.y | 240.28 | 239.06 |
| drawer day picked | caption | display | block | flex |
| drawer day picked | caption | width | 98px | 235.156px |
| drawer day picked | caption | height | 20px | 33.5938px |
| drawer day picked | caption | padding | 0px | 0px 33.6px |
| drawer day picked | caption | font-weight | 500 | 400 |
| drawer day picked | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | caption | box.x | 78.5 | 8 |
| drawer day picked | caption | box.y | 90 | 80 |
| drawer day picked | caption | box.width | 98 | 235.16 |
| drawer day picked | caption | box.height | 20 | 33.59 |
| drawer day picked | captionLabel | display | block | flex |
| drawer day picked | captionLabel | width | 98px | 39.7812px |
| drawer day picked | captionLabel | height | 20px | 24px |
| drawer day picked | captionLabel | gap | normal | 4px |
| drawer day picked | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | captionLabel | border-radius | 0px | 8px |
| drawer day picked | captionLabel | box.y | 90 | 84.8 |
| drawer day picked | captionLabel | box.width | 98 | 39.78 |
| drawer day picked | captionLabel | box.height | 20 | 24 |
| drawer day picked | hoveredOrFocused | width | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | height | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| drawer day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| drawer day picked | chosenDay | shown | no | yes |
| drawer day picked | captionSelect | shown | no | yes |
| drawer next month | calendar | width | 255px | 251.156px |
| drawer next month | calendar | height | 295.281px | 291.844px |
| drawer next month | calendar | padding | 12px | 8px |
| drawer next month | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer next month | calendar | overflow | visible | auto |
| drawer next month | calendar | box.width | 255 | 251.16 |
| drawer next month | calendar | box.height | 295.28 | 291.84 |
| drawer next month | previous | width | 32px | 33.5938px |
| drawer next month | previous | height | 32px | 33.5938px |
| drawer next month | previous | padding | 0px 12px | 0px |
| drawer next month | previous | gap | 8px | normal |
| drawer next month | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-radius | 8px | 10px |
| drawer next month | previous | cursor | default | pointer |
| drawer next month | previous | box.x | 12 | 8 |
| drawer next month | previous | box.y | 84 | 80 |
| drawer next month | previous | box.width | 32 | 33.59 |
| drawer next month | previous | box.height | 32 | 33.59 |
| drawer next month | next | width | 32px | 33.5938px |
| drawer next month | next | height | 32px | 33.5938px |
| drawer next month | next | padding | 0px 12px | 0px |
| drawer next month | next | gap | 8px | normal |
| drawer next month | next | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawer next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-radius | 8px | 10px |
| drawer next month | next | cursor | default | pointer |
| drawer next month | next | box.x | 211 | 209.56 |
| drawer next month | next | box.y | 84 | 80 |
| drawer next month | next | box.width | 32 | 33.59 |
| drawer next month | next | box.height | 32 | 33.59 |
| drawer next month | grid | display | table | flex |
| drawer next month | grid | width | 231px | 235.156px |
| drawer next month | grid | height | 223.281px | 226.25px |
| drawer next month | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | grid | box.x | 12 | 8 |
| drawer next month | grid | box.y | 132 | 129.59 |
| drawer next month | grid | box.width | 231 | 235.16 |
| drawer next month | grid | box.height | 223.28 | 226.25 |
| drawer next month | weekday | width | 33px | 33.5938px |
| drawer next month | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer next month | weekday | overflow | visible | hidden |
| drawer next month | weekday | box.x | 12 | 8 |
| drawer next month | weekday | box.y | 132 | 129.59 |
| drawer next month | caption | display | block | flex |
| drawer next month | caption | width | 113px | 235.156px |
| drawer next month | caption | height | 20px | 33.5938px |
| drawer next month | caption | padding | 0px | 0px 33.6px |
| drawer next month | caption | font-weight | 500 | 400 |
| drawer next month | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | caption | box.x | 71 | 8 |
| drawer next month | caption | box.y | 90 | 80 |
| drawer next month | caption | box.width | 113 | 235.16 |
| drawer next month | caption | box.height | 20 | 33.59 |
| drawer next month | captionLabel | display | block | flex |
| drawer next month | captionLabel | width | 113px | 42.9062px |
| drawer next month | captionLabel | height | 20px | 24px |
| drawer next month | captionLabel | gap | normal | 4px |
| drawer next month | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | captionLabel | border-radius | 0px | 8px |
| drawer next month | captionLabel | box.x | 71 | 76.55 |
| drawer next month | captionLabel | box.y | 90 | 84.8 |
| drawer next month | captionLabel | box.width | 113 | 42.91 |
| drawer next month | captionLabel | box.height | 20 | 24 |
| drawer next month | captionSelect | shown | no | yes |
| drawerUserMenu | menu | value | {"x":8,"y":60,"width":271,"height":242.5} | {"x":8,"y":60,"width":224,"height":222.5} |
| drawerUserMenu | bottomFromTriggerBottom | value | 247 | 227 |
| drawerUserMenu | endFromTriggerEnd | value | 0 | -47 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | triggerOpen | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| drawerUserMenu | itemFocus | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"none"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"rgb(115, 115, 115) solid 2px"} |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | userAvatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | userAvatar | cursor | default | pointer |
| drawerUserMenu | userAvatar | overflow | hidden | visible |
| drawerUserMenu | userAvatar | text-align | left | start |
| drawerUserMenu | userAvatarText | shown | no | yes |
| drawerUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | pickerGroup | height | 311.281px | 307.844px |
| drawerUserMenu | pickerGroup | font-size | 16px | 14px |
| drawerUserMenu | pickerGroup | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | pickerGroup | box.height | 311.28 | 307.84 |
| drawerUserMenu | calendar | width | 255px | 251.156px |
| drawerUserMenu | calendar | height | 295.281px | 291.844px |
| drawerUserMenu | calendar | padding | 12px | 8px |
| drawerUserMenu | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawerUserMenu | calendar | overflow | visible | auto |
| drawerUserMenu | calendar | box.width | 255 | 251.16 |
| drawerUserMenu | calendar | box.height | 295.28 | 291.84 |
| drawerUserMenu | previous | width | 32px | 33.5938px |
| drawerUserMenu | previous | height | 32px | 33.5938px |
| drawerUserMenu | previous | padding | 0px 12px | 0px |
| drawerUserMenu | previous | gap | 8px | normal |
| drawerUserMenu | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-radius | 8px | 10px |
| drawerUserMenu | previous | cursor | default | pointer |
| drawerUserMenu | previous | box.x | 12 | 8 |
| drawerUserMenu | previous | box.y | 84 | 80 |
| drawerUserMenu | previous | box.width | 32 | 33.59 |
| drawerUserMenu | previous | box.height | 32 | 33.59 |
| drawerUserMenu | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | previousIcon | cursor | default | pointer |
| drawerUserMenu | previousIcon | box.x | 20 | 16.8 |
| drawerUserMenu | previousIcon | box.y | 92 | 88.8 |
| drawerUserMenu | next | width | 32px | 33.5938px |
| drawerUserMenu | next | height | 32px | 33.5938px |
| drawerUserMenu | next | padding | 0px 12px | 0px |
| drawerUserMenu | next | gap | 8px | normal |
| drawerUserMenu | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-radius | 8px | 10px |
| drawerUserMenu | next | cursor | default | pointer |
| drawerUserMenu | next | box.x | 211 | 209.56 |
| drawerUserMenu | next | box.y | 84 | 80 |
| drawerUserMenu | next | box.width | 32 | 33.59 |
| drawerUserMenu | next | box.height | 32 | 33.59 |
| drawerUserMenu | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | nextIcon | cursor | default | pointer |
| drawerUserMenu | nextIcon | box.x | 219 | 218.36 |
| drawerUserMenu | nextIcon | box.y | 92 | 88.8 |
| drawerUserMenu | grid | display | table | flex |
| drawerUserMenu | grid | width | 231px | 235.156px |
| drawerUserMenu | grid | height | 223.281px | 226.25px |
| drawerUserMenu | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | grid | box.x | 12 | 8 |
| drawerUserMenu | grid | box.y | 132 | 129.59 |
| drawerUserMenu | grid | box.width | 231 | 235.16 |
| drawerUserMenu | grid | box.height | 223.28 | 226.25 |
| drawerUserMenu | weekday | width | 33px | 33.5938px |
| drawerUserMenu | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | weekday | overflow | visible | hidden |
| drawerUserMenu | weekday | box.x | 12 | 8 |
| drawerUserMenu | weekday | box.y | 132 | 129.59 |
| drawerUserMenu | week | width | 231px | 235.156px |
| drawerUserMenu | week | height | 33px | 33.5938px |
| drawerUserMenu | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | week | box.x | 12 | 8 |
| drawerUserMenu | week | box.y | 158.28 | 155.88 |
| drawerUserMenu | week | box.width | 231 | 235.16 |
| drawerUserMenu | outsideDay | display | block | flex |
| drawerUserMenu | outsideDay | width | 33px | 33.5938px |
| drawerUserMenu | outsideDay | height | 33px | 33.5938px |
| drawerUserMenu | outsideDay | gap | normal | 4px |
| drawerUserMenu | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | outsideDay | border-radius | 0px | 8px |
| drawerUserMenu | outsideDay | cursor | auto | pointer |
| drawerUserMenu | outsideDay | box.x | 12 | 8 |
| drawerUserMenu | outsideDay | box.y | 158.28 | 155.88 |
| drawerUserMenu | day | display | block | flex |
| drawerUserMenu | day | width | 33px | 33.5938px |
| drawerUserMenu | day | height | 33px | 33.5938px |
| drawerUserMenu | day | gap | normal | 4px |
| drawerUserMenu | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | day | border-radius | 0px | 8px |
| drawerUserMenu | day | cursor | auto | pointer |
| drawerUserMenu | day | box.y | 199.28 | 197.47 |
| drawerUserMenu | today | display | block | flex |
| drawerUserMenu | today | width | 33px | 33.5938px |
| drawerUserMenu | today | height | 33px | 33.5938px |
| drawerUserMenu | today | gap | normal | 4px |
| drawerUserMenu | today | font-weight | 400 | 600 |
| drawerUserMenu | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawerUserMenu | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawerUserMenu | today | cursor | auto | pointer |
| drawerUserMenu | today | box.x | 144 | 142.38 |
| drawerUserMenu | today | box.y | 199.28 | 197.47 |
| drawerUserMenu | picked | display | block | flex |
| drawerUserMenu | picked | width | 33px | 33.5938px |
| drawerUserMenu | picked | height | 33px | 33.5938px |
| drawerUserMenu | picked | gap | normal | 4px |
| drawerUserMenu | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | picked | border-radius | 0px | 8px |
| drawerUserMenu | picked | cursor | auto | pointer |
| drawerUserMenu | picked | box.x | 45 | 41.59 |
| drawerUserMenu | picked | box.y | 240.28 | 239.06 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | separator | box.y | 383.28 | 379.84 |
| drawerUserMenu | listGroup | height | 136px | 152px |
| drawerUserMenu | listGroup | padding | 0px 8px | 8px |
| drawerUserMenu | listGroup | font-size | 16px | 14px |
| drawerUserMenu | listGroup | line-height | 24px | 20px |
| drawerUserMenu | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | listGroup | box.y | 392.28 | 388.84 |
| drawerUserMenu | listGroup | box.height | 136 | 152 |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | label | cursor | default | pointer |
| drawerUserMenu | label | text-align | center | start |
| drawerUserMenu | label | box.y | 392.28 | 396.84 |
| drawerUserMenu | closedLabel | gap | normal | 8px |
| drawerUserMenu | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | closedLabel | cursor | default | pointer |
| drawerUserMenu | closedLabel | text-align | center | start |
| drawerUserMenu | closedLabel | box.y | 545.28 | 565.84 |
| drawerUserMenu | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawerUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | center | start |
| drawerUserMenu | chevron | box.y | 400.28 | 404.84 |
| drawerUserMenu | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawerUserMenu | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | closedChevron | cursor | default | pointer |
| drawerUserMenu | closedChevron | text-align | center | start |
| drawerUserMenu | closedChevron | box.y | 553.28 | 573.84 |
| drawerUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menu | box.y | 424.28 | 428.84 |
| drawerUserMenu | item | padding | 8px | 6px 8px |
| drawerUserMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | item | cursor | default | pointer |
| drawerUserMenu | item | text-align | left | start |
| drawerUserMenu | item | box.y | 424.28 | 428.84 |
| drawerUserMenu | box | cursor | default | pointer |
| drawerUserMenu | box | text-align | left | start |
| drawerUserMenu | box | box.y | 432.28 | 436.84 |
| drawerUserMenu | boxCheck | cursor | default | pointer |
| drawerUserMenu | boxCheck | text-align | left | start |
| drawerUserMenu | boxCheck | box.y | 434.28 | 438.84 |
| drawerUserMenu | offBox | cursor | default | pointer |
| drawerUserMenu | offBox | text-align | left | start |
| drawerUserMenu | offBox | box.y | 504.28 | 508.84 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendar | padding | 8px | 6px 8px |
| drawerUserMenu | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendar | cursor | default | pointer |
| drawerUserMenu | newCalendar | text-align | left | start |
| drawerUserMenu | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendarIcon | cursor | default | pointer |
| drawerUserMenu | newCalendarIcon | text-align | left | start |
| drawerUserMenu | rail | shown | yes | no |
| drawerUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | breadcrumbPage | width | 94px | 84.8438px |
| drawerUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | breadcrumbPage | box.width | 94 | 84.84 |
| drawerUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdown | display | block | flex |
| drawerUserMenu | dropdown | width | 271px | 224px |
| drawerUserMenu | dropdown | height | 242.5px | 222.5px |
| drawerUserMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerUserMenu | dropdown | font-size | 16px | 14px |
| drawerUserMenu | dropdown | line-height | 24px | 20px |
| drawerUserMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | dropdown | position | static | fixed |
| drawerUserMenu | dropdown | top | auto | 0px |
| drawerUserMenu | dropdown | box.width | 271 | 224 |
| drawerUserMenu | dropdown | box.height | 242.5 | 222.5 |
| drawerUserMenu | dropdownLabel | display | block | flex |
| drawerUserMenu | dropdownLabel | width | 261px | 214px |
| drawerUserMenu | dropdownLabel | padding | 0px | 6px 4px |
| drawerUserMenu | dropdownLabel | gap | normal | 8px |
| drawerUserMenu | dropdownLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownLabel | box.width | 261 | 214 |
| drawerUserMenu | dropdownAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | dropdownAvatar | overflow | hidden | visible |
| drawerUserMenu | dropdownAvatar | text-align | left | start |
| drawerUserMenu | dropdownItem | width | 261px | 214px |
| drawerUserMenu | dropdownItem | height | 32px | 28px |
| drawerUserMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | dropdownItem | gap | 8px | 6px |
| drawerUserMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownItem | border-radius | 6px | 8px |
| drawerUserMenu | dropdownItem | box.width | 261 | 214 |
| drawerUserMenu | dropdownItem | box.height | 32 | 28 |
| drawerUserMenu | dropdownIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownIcon | box.x | 21 | 19 |
| drawerUserMenu | dropdownIcon | box.y | 127.5 | 125.5 |
| drawerUserMenu | dropdownSeparator | width | 269px | 222px |
| drawerUserMenu | dropdownSeparator | font-size | 16px | 14px |
| drawerUserMenu | dropdownSeparator | line-height | 24px | 20px |
| drawerUserMenu | dropdownSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | dropdownSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | dropdownSeparator | box.width | 269 | 222 |
| drawerUserMenu | caption | display | block | flex |
| drawerUserMenu | caption | width | 98px | 235.156px |
| drawerUserMenu | caption | height | 20px | 33.5938px |
| drawerUserMenu | caption | padding | 0px | 0px 33.6px |
| drawerUserMenu | caption | font-weight | 500 | 400 |
| drawerUserMenu | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | caption | box.x | 78.5 | 8 |
| drawerUserMenu | caption | box.y | 90 | 80 |
| drawerUserMenu | caption | box.width | 98 | 235.16 |
| drawerUserMenu | caption | box.height | 20 | 33.59 |
| drawerUserMenu | captionLabel | display | block | flex |
| drawerUserMenu | captionLabel | width | 98px | 39.7812px |
| drawerUserMenu | captionLabel | height | 20px | 24px |
| drawerUserMenu | captionLabel | gap | normal | 4px |
| drawerUserMenu | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | captionLabel | border-radius | 0px | 8px |
| drawerUserMenu | captionLabel | box.y | 90 | 84.8 |
| drawerUserMenu | captionLabel | box.width | 98 | 39.78 |
| drawerUserMenu | captionLabel | box.height | 20 | 24 |
| drawerUserMenu | captionSelect | shown | no | yes |

## gallery-tablet-dark, against shadcn's frame-tablet-dark

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → AMAlex Morganalex@example.com.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerNextMonthMotion:

- shadcn: ["button \"Go to the Previous Month\": CSSTransition borderBottomColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderLeftColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderRightColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderTopColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition boxShadow 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition outlineWidth 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, calendars, calendarAtRest, userImage, drawerDayHover, drawerSection, drawerSectionKeyboard, drawerAllOpen, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | weekdays | value | [] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | null | AMAlex Morganalex@example.com |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_7_","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\""} | {"tag":"dialog","role":null,"modal":null,"name":"c162-title","box":{"x":0,"y":0,"width":288,"height":817},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["starts on button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | drawerDay.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | drawerDayKeyboard | value | {"startsOn":"previous month button","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""}} | {"startsOn":"previous month button","tabsToReachADay":4,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(229, 229, 229)","color":"rgb(23, 23, 23)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | drawerNextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerNextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | drawerNextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerMonthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":38,"page":0,"lastControlInView":false},"atEnd":{"scroller":38,"scrollerMax":38,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":38,"scrollerMax":38,"page":0,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":0,"scrollerMax":83,"page":0,"lastControlInView":false,"galleryPage":11488},"atEnd":{"scroller":83,"scrollerMax":83,"page":0,"lastControlInView":true,"galleryPage":11488},"afterExtraTurn":{"scroller":83,"scrollerMax":83,"page":0,"lastControlInView":true,"galleryPage":11488}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | userAvatar | border-radius | 10px | 9999px |
| drawer | userAvatar | cursor | default | pointer |
| drawer | userAvatar | overflow | hidden | visible |
| drawer | userAvatar | text-align | left | start |
| drawer | userAvatarText | shown | no | yes |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | pickerGroup | height | 311.281px | 307.844px |
| drawer | pickerGroup | font-size | 16px | 14px |
| drawer | pickerGroup | line-height | 24px | 20px |
| drawer | pickerGroup | box.height | 311.28 | 307.84 |
| drawer | calendar | width | 255px | 251.156px |
| drawer | calendar | height | 295.281px | 291.844px |
| drawer | calendar | padding | 12px | 8px |
| drawer | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer | calendar | overflow | visible | auto |
| drawer | calendar | box.width | 255 | 251.16 |
| drawer | calendar | box.height | 295.28 | 291.84 |
| drawer | previous | width | 32px | 33.5938px |
| drawer | previous | height | 32px | 33.5938px |
| drawer | previous | padding | 0px 12px | 0px |
| drawer | previous | gap | 8px | normal |
| drawer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-radius | 8px | 10px |
| drawer | previous | cursor | default | pointer |
| drawer | previous | box.x | 12 | 8 |
| drawer | previous | box.y | 84 | 80 |
| drawer | previous | box.width | 32 | 33.59 |
| drawer | previous | box.height | 32 | 33.59 |
| drawer | previousIcon | cursor | default | pointer |
| drawer | previousIcon | box.x | 20 | 16.8 |
| drawer | previousIcon | box.y | 92 | 88.8 |
| drawer | next | width | 32px | 33.5938px |
| drawer | next | height | 32px | 33.5938px |
| drawer | next | padding | 0px 12px | 0px |
| drawer | next | gap | 8px | normal |
| drawer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-radius | 8px | 10px |
| drawer | next | cursor | default | pointer |
| drawer | next | box.x | 211 | 209.56 |
| drawer | next | box.y | 84 | 80 |
| drawer | next | box.width | 32 | 33.59 |
| drawer | next | box.height | 32 | 33.59 |
| drawer | nextIcon | cursor | default | pointer |
| drawer | nextIcon | box.x | 219 | 218.36 |
| drawer | nextIcon | box.y | 92 | 88.8 |
| drawer | grid | display | table | flex |
| drawer | grid | width | 231px | 235.156px |
| drawer | grid | height | 223.281px | 226.25px |
| drawer | grid | box.x | 12 | 8 |
| drawer | grid | box.y | 132 | 129.59 |
| drawer | grid | box.width | 231 | 235.16 |
| drawer | grid | box.height | 223.28 | 226.25 |
| drawer | weekday | width | 33px | 33.5938px |
| drawer | weekday | overflow | visible | hidden |
| drawer | weekday | box.x | 12 | 8 |
| drawer | weekday | box.y | 132 | 129.59 |
| drawer | week | width | 231px | 235.156px |
| drawer | week | height | 33px | 33.5938px |
| drawer | week | box.x | 12 | 8 |
| drawer | week | box.y | 158.28 | 155.88 |
| drawer | week | box.width | 231 | 235.16 |
| drawer | outsideDay | display | block | flex |
| drawer | outsideDay | width | 33px | 33.5938px |
| drawer | outsideDay | height | 33px | 33.5938px |
| drawer | outsideDay | gap | normal | 4px |
| drawer | outsideDay | border-radius | 0px | 8px |
| drawer | outsideDay | cursor | auto | pointer |
| drawer | outsideDay | box.x | 12 | 8 |
| drawer | outsideDay | box.y | 158.28 | 155.88 |
| drawer | day | display | block | flex |
| drawer | day | width | 33px | 33.5938px |
| drawer | day | height | 33px | 33.5938px |
| drawer | day | gap | normal | 4px |
| drawer | day | border-radius | 0px | 8px |
| drawer | day | cursor | auto | pointer |
| drawer | day | box.y | 199.28 | 197.47 |
| drawer | today | display | block | flex |
| drawer | today | width | 33px | 33.5938px |
| drawer | today | height | 33px | 33.5938px |
| drawer | today | gap | normal | 4px |
| drawer | today | font-weight | 400 | 600 |
| drawer | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawer | today | cursor | auto | pointer |
| drawer | today | box.x | 144 | 142.38 |
| drawer | today | box.y | 199.28 | 197.47 |
| drawer | picked | display | block | flex |
| drawer | picked | width | 33px | 33.5938px |
| drawer | picked | height | 33px | 33.5938px |
| drawer | picked | gap | normal | 4px |
| drawer | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| drawer | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| drawer | picked | border-radius | 0px | 8px |
| drawer | picked | cursor | auto | pointer |
| drawer | picked | box.x | 45 | 41.59 |
| drawer | picked | box.y | 240.28 | 239.06 |
| drawer | separator | font-size | 16px | 14px |
| drawer | separator | line-height | 24px | 20px |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 383.28 | 379.84 |
| drawer | listGroup | height | 136px | 152px |
| drawer | listGroup | padding | 0px 8px | 8px |
| drawer | listGroup | font-size | 16px | 14px |
| drawer | listGroup | line-height | 24px | 20px |
| drawer | listGroup | box.y | 392.28 | 388.84 |
| drawer | listGroup | box.height | 136 | 152 |
| drawer | label | gap | normal | 8px |
| drawer | label | cursor | default | pointer |
| drawer | label | text-align | center | start |
| drawer | label | box.y | 392.28 | 396.84 |
| drawer | closedLabel | gap | normal | 8px |
| drawer | closedLabel | cursor | default | pointer |
| drawer | closedLabel | text-align | center | start |
| drawer | closedLabel | box.y | 545.28 | 565.84 |
| drawer | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 400.28 | 404.84 |
| drawer | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawer | closedChevron | cursor | default | pointer |
| drawer | closedChevron | text-align | center | start |
| drawer | closedChevron | box.y | 553.28 | 573.84 |
| drawer | menu | box.y | 424.28 | 428.84 |
| drawer | item | padding | 8px | 6px 8px |
| drawer | item | cursor | default | pointer |
| drawer | item | text-align | left | start |
| drawer | item | box.y | 424.28 | 428.84 |
| drawer | box | cursor | default | pointer |
| drawer | box | text-align | left | start |
| drawer | box | box.y | 432.28 | 436.84 |
| drawer | boxCheck | cursor | default | pointer |
| drawer | boxCheck | text-align | left | start |
| drawer | boxCheck | box.y | 434.28 | 438.84 |
| drawer | offBox | cursor | default | pointer |
| drawer | offBox | text-align | left | start |
| drawer | offBox | box.y | 504.28 | 508.84 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | newCalendar | padding | 8px | 6px 8px |
| drawer | newCalendar | cursor | default | pointer |
| drawer | newCalendar | text-align | left | start |
| drawer | newCalendarIcon | cursor | default | pointer |
| drawer | newCalendarIcon | text-align | left | start |
| drawer | rail | shown | yes | no |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | breadcrumbPage | width | 94px | 84.8438px |
| drawer | breadcrumbPage | box.width | 94 | 84.84 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | caption | display | block | flex |
| drawer | caption | width | 98px | 235.156px |
| drawer | caption | height | 20px | 33.5938px |
| drawer | caption | padding | 0px | 0px 33.6px |
| drawer | caption | font-weight | 500 | 400 |
| drawer | caption | box.x | 78.5 | 8 |
| drawer | caption | box.y | 90 | 80 |
| drawer | caption | box.width | 98 | 235.16 |
| drawer | caption | box.height | 20 | 33.59 |
| drawer | captionLabel | display | block | flex |
| drawer | captionLabel | width | 98px | 39.7812px |
| drawer | captionLabel | height | 20px | 24px |
| drawer | captionLabel | gap | normal | 4px |
| drawer | captionLabel | border-radius | 0px | 8px |
| drawer | captionLabel | box.y | 90 | 84.8 |
| drawer | captionLabel | box.width | 98 | 39.78 |
| drawer | captionLabel | box.height | 20 | 24 |
| drawer | captionSelect | shown | no | yes |
| drawer day picked | calendar | width | 255px | 251.156px |
| drawer day picked | calendar | height | 295.281px | 291.844px |
| drawer day picked | calendar | padding | 12px | 8px |
| drawer day picked | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer day picked | calendar | overflow | visible | auto |
| drawer day picked | calendar | box.width | 255 | 251.16 |
| drawer day picked | calendar | box.height | 295.28 | 291.84 |
| drawer day picked | previous | width | 32px | 33.5938px |
| drawer day picked | previous | height | 32px | 33.5938px |
| drawer day picked | previous | padding | 0px 12px | 0px |
| drawer day picked | previous | gap | 8px | normal |
| drawer day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-radius | 8px | 10px |
| drawer day picked | previous | cursor | default | pointer |
| drawer day picked | previous | box.x | 12 | 8 |
| drawer day picked | previous | box.y | 84 | 80 |
| drawer day picked | previous | box.width | 32 | 33.59 |
| drawer day picked | previous | box.height | 32 | 33.59 |
| drawer day picked | next | width | 32px | 33.5938px |
| drawer day picked | next | height | 32px | 33.5938px |
| drawer day picked | next | padding | 0px 12px | 0px |
| drawer day picked | next | gap | 8px | normal |
| drawer day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-radius | 8px | 10px |
| drawer day picked | next | cursor | default | pointer |
| drawer day picked | next | box.x | 211 | 209.56 |
| drawer day picked | next | box.y | 84 | 80 |
| drawer day picked | next | box.width | 32 | 33.59 |
| drawer day picked | next | box.height | 32 | 33.59 |
| drawer day picked | grid | display | table | flex |
| drawer day picked | grid | width | 231px | 235.156px |
| drawer day picked | grid | height | 223.281px | 226.25px |
| drawer day picked | grid | box.x | 12 | 8 |
| drawer day picked | grid | box.y | 132 | 129.59 |
| drawer day picked | grid | box.width | 231 | 235.16 |
| drawer day picked | grid | box.height | 223.28 | 226.25 |
| drawer day picked | weekday | width | 33px | 33.5938px |
| drawer day picked | weekday | overflow | visible | hidden |
| drawer day picked | weekday | box.x | 12 | 8 |
| drawer day picked | weekday | box.y | 132 | 129.59 |
| drawer day picked | outsideDay | display | block | flex |
| drawer day picked | outsideDay | width | 33px | 33.5938px |
| drawer day picked | outsideDay | height | 33px | 33.5938px |
| drawer day picked | outsideDay | gap | normal | 4px |
| drawer day picked | outsideDay | border-radius | 0px | 8px |
| drawer day picked | outsideDay | cursor | auto | pointer |
| drawer day picked | outsideDay | box.x | 12 | 8 |
| drawer day picked | outsideDay | box.y | 158.28 | 155.88 |
| drawer day picked | day | display | block | flex |
| drawer day picked | day | width | 33px | 33.5938px |
| drawer day picked | day | height | 33px | 33.5938px |
| drawer day picked | day | gap | normal | 4px |
| drawer day picked | day | border-radius | 0px | 8px |
| drawer day picked | day | cursor | auto | pointer |
| drawer day picked | day | box.y | 199.28 | 197.47 |
| drawer day picked | today | display | block | flex |
| drawer day picked | today | width | 33px | 33.5938px |
| drawer day picked | today | height | 33px | 33.5938px |
| drawer day picked | today | gap | normal | 4px |
| drawer day picked | today | font-weight | 400 | 600 |
| drawer day picked | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawer day picked | today | cursor | auto | pointer |
| drawer day picked | today | box.x | 144 | 142.38 |
| drawer day picked | today | box.y | 199.28 | 197.47 |
| drawer day picked | picked | display | block | flex |
| drawer day picked | picked | width | 33px | 33.5938px |
| drawer day picked | picked | height | 33px | 33.5938px |
| drawer day picked | picked | gap | normal | 4px |
| drawer day picked | picked | border-radius | 0px | 8px |
| drawer day picked | picked | cursor | auto | pointer |
| drawer day picked | picked | box.x | 45 | 41.59 |
| drawer day picked | picked | box.y | 240.28 | 239.06 |
| drawer day picked | caption | display | block | flex |
| drawer day picked | caption | width | 98px | 235.156px |
| drawer day picked | caption | height | 20px | 33.5938px |
| drawer day picked | caption | padding | 0px | 0px 33.6px |
| drawer day picked | caption | font-weight | 500 | 400 |
| drawer day picked | caption | box.x | 78.5 | 8 |
| drawer day picked | caption | box.y | 90 | 80 |
| drawer day picked | caption | box.width | 98 | 235.16 |
| drawer day picked | caption | box.height | 20 | 33.59 |
| drawer day picked | captionLabel | display | block | flex |
| drawer day picked | captionLabel | width | 98px | 39.7812px |
| drawer day picked | captionLabel | height | 20px | 24px |
| drawer day picked | captionLabel | gap | normal | 4px |
| drawer day picked | captionLabel | border-radius | 0px | 8px |
| drawer day picked | captionLabel | box.y | 90 | 84.8 |
| drawer day picked | captionLabel | box.width | 98 | 39.78 |
| drawer day picked | captionLabel | box.height | 20 | 24 |
| drawer day picked | hoveredOrFocused | width | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | height | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| drawer day picked | hoveredOrFocused | box.y | 281.28 | 280.66 |
| drawer day picked | chosenDay | shown | no | yes |
| drawer day picked | captionSelect | shown | no | yes |
| drawer next month | calendar | width | 255px | 251.156px |
| drawer next month | calendar | height | 295.281px | 291.844px |
| drawer next month | calendar | padding | 12px | 8px |
| drawer next month | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer next month | calendar | overflow | visible | auto |
| drawer next month | calendar | box.width | 255 | 251.16 |
| drawer next month | calendar | box.height | 295.28 | 291.84 |
| drawer next month | previous | width | 32px | 33.5938px |
| drawer next month | previous | height | 32px | 33.5938px |
| drawer next month | previous | padding | 0px 12px | 0px |
| drawer next month | previous | gap | 8px | normal |
| drawer next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-radius | 8px | 10px |
| drawer next month | previous | cursor | default | pointer |
| drawer next month | previous | box.x | 12 | 8 |
| drawer next month | previous | box.y | 84 | 80 |
| drawer next month | previous | box.width | 32 | 33.59 |
| drawer next month | previous | box.height | 32 | 33.59 |
| drawer next month | next | width | 32px | 33.5938px |
| drawer next month | next | height | 32px | 33.5938px |
| drawer next month | next | padding | 0px 12px | 0px |
| drawer next month | next | gap | 8px | normal |
| drawer next month | next | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| drawer next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-radius | 8px | 10px |
| drawer next month | next | cursor | default | pointer |
| drawer next month | next | box.x | 211 | 209.56 |
| drawer next month | next | box.y | 84 | 80 |
| drawer next month | next | box.width | 32 | 33.59 |
| drawer next month | next | box.height | 32 | 33.59 |
| drawer next month | grid | display | table | flex |
| drawer next month | grid | width | 231px | 235.156px |
| drawer next month | grid | height | 223.281px | 226.25px |
| drawer next month | grid | box.x | 12 | 8 |
| drawer next month | grid | box.y | 132 | 129.59 |
| drawer next month | grid | box.width | 231 | 235.16 |
| drawer next month | grid | box.height | 223.28 | 226.25 |
| drawer next month | weekday | width | 33px | 33.5938px |
| drawer next month | weekday | overflow | visible | hidden |
| drawer next month | weekday | box.x | 12 | 8 |
| drawer next month | weekday | box.y | 132 | 129.59 |
| drawer next month | caption | display | block | flex |
| drawer next month | caption | width | 113px | 235.156px |
| drawer next month | caption | height | 20px | 33.5938px |
| drawer next month | caption | padding | 0px | 0px 33.6px |
| drawer next month | caption | font-weight | 500 | 400 |
| drawer next month | caption | box.x | 71 | 8 |
| drawer next month | caption | box.y | 90 | 80 |
| drawer next month | caption | box.width | 113 | 235.16 |
| drawer next month | caption | box.height | 20 | 33.59 |
| drawer next month | captionLabel | display | block | flex |
| drawer next month | captionLabel | width | 113px | 42.9062px |
| drawer next month | captionLabel | height | 20px | 24px |
| drawer next month | captionLabel | gap | normal | 4px |
| drawer next month | captionLabel | border-radius | 0px | 8px |
| drawer next month | captionLabel | box.x | 71 | 76.55 |
| drawer next month | captionLabel | box.y | 90 | 84.8 |
| drawer next month | captionLabel | box.width | 113 | 42.91 |
| drawer next month | captionLabel | box.height | 20 | 24 |
| drawer next month | captionSelect | shown | no | yes |
| drawerUserMenu | menu | value | {"x":8,"y":60,"width":271,"height":242.5} | {"x":8,"y":60,"width":224,"height":222.5} |
| drawerUserMenu | bottomFromTriggerBottom | value | 247 | 227 |
| drawerUserMenu | endFromTriggerEnd | value | 0 | -47 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| drawerUserMenu | itemFocus | value | {"background-color":"rgb(64, 64, 64)","color":"rgb(250, 250, 250)","outline":"none"} | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)","outline":"rgb(115, 115, 115) solid 2px"} |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | userAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | userAvatar | cursor | default | pointer |
| drawerUserMenu | userAvatar | overflow | hidden | visible |
| drawerUserMenu | userAvatar | text-align | left | start |
| drawerUserMenu | userAvatarText | shown | no | yes |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | height | 311.281px | 307.844px |
| drawerUserMenu | pickerGroup | font-size | 16px | 14px |
| drawerUserMenu | pickerGroup | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | box.height | 311.28 | 307.84 |
| drawerUserMenu | calendar | width | 255px | 251.156px |
| drawerUserMenu | calendar | height | 295.281px | 291.844px |
| drawerUserMenu | calendar | padding | 12px | 8px |
| drawerUserMenu | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawerUserMenu | calendar | overflow | visible | auto |
| drawerUserMenu | calendar | box.width | 255 | 251.16 |
| drawerUserMenu | calendar | box.height | 295.28 | 291.84 |
| drawerUserMenu | previous | width | 32px | 33.5938px |
| drawerUserMenu | previous | height | 32px | 33.5938px |
| drawerUserMenu | previous | padding | 0px 12px | 0px |
| drawerUserMenu | previous | gap | 8px | normal |
| drawerUserMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-radius | 8px | 10px |
| drawerUserMenu | previous | cursor | default | pointer |
| drawerUserMenu | previous | box.x | 12 | 8 |
| drawerUserMenu | previous | box.y | 84 | 80 |
| drawerUserMenu | previous | box.width | 32 | 33.59 |
| drawerUserMenu | previous | box.height | 32 | 33.59 |
| drawerUserMenu | previousIcon | cursor | default | pointer |
| drawerUserMenu | previousIcon | box.x | 20 | 16.8 |
| drawerUserMenu | previousIcon | box.y | 92 | 88.8 |
| drawerUserMenu | next | width | 32px | 33.5938px |
| drawerUserMenu | next | height | 32px | 33.5938px |
| drawerUserMenu | next | padding | 0px 12px | 0px |
| drawerUserMenu | next | gap | 8px | normal |
| drawerUserMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-radius | 8px | 10px |
| drawerUserMenu | next | cursor | default | pointer |
| drawerUserMenu | next | box.x | 211 | 209.56 |
| drawerUserMenu | next | box.y | 84 | 80 |
| drawerUserMenu | next | box.width | 32 | 33.59 |
| drawerUserMenu | next | box.height | 32 | 33.59 |
| drawerUserMenu | nextIcon | cursor | default | pointer |
| drawerUserMenu | nextIcon | box.x | 219 | 218.36 |
| drawerUserMenu | nextIcon | box.y | 92 | 88.8 |
| drawerUserMenu | grid | display | table | flex |
| drawerUserMenu | grid | width | 231px | 235.156px |
| drawerUserMenu | grid | height | 223.281px | 226.25px |
| drawerUserMenu | grid | box.x | 12 | 8 |
| drawerUserMenu | grid | box.y | 132 | 129.59 |
| drawerUserMenu | grid | box.width | 231 | 235.16 |
| drawerUserMenu | grid | box.height | 223.28 | 226.25 |
| drawerUserMenu | weekday | width | 33px | 33.5938px |
| drawerUserMenu | weekday | overflow | visible | hidden |
| drawerUserMenu | weekday | box.x | 12 | 8 |
| drawerUserMenu | weekday | box.y | 132 | 129.59 |
| drawerUserMenu | week | width | 231px | 235.156px |
| drawerUserMenu | week | height | 33px | 33.5938px |
| drawerUserMenu | week | box.x | 12 | 8 |
| drawerUserMenu | week | box.y | 158.28 | 155.88 |
| drawerUserMenu | week | box.width | 231 | 235.16 |
| drawerUserMenu | outsideDay | display | block | flex |
| drawerUserMenu | outsideDay | width | 33px | 33.5938px |
| drawerUserMenu | outsideDay | height | 33px | 33.5938px |
| drawerUserMenu | outsideDay | gap | normal | 4px |
| drawerUserMenu | outsideDay | border-radius | 0px | 8px |
| drawerUserMenu | outsideDay | cursor | auto | pointer |
| drawerUserMenu | outsideDay | box.x | 12 | 8 |
| drawerUserMenu | outsideDay | box.y | 158.28 | 155.88 |
| drawerUserMenu | day | display | block | flex |
| drawerUserMenu | day | width | 33px | 33.5938px |
| drawerUserMenu | day | height | 33px | 33.5938px |
| drawerUserMenu | day | gap | normal | 4px |
| drawerUserMenu | day | border-radius | 0px | 8px |
| drawerUserMenu | day | cursor | auto | pointer |
| drawerUserMenu | day | box.y | 199.28 | 197.47 |
| drawerUserMenu | today | display | block | flex |
| drawerUserMenu | today | width | 33px | 33.5938px |
| drawerUserMenu | today | height | 33px | 33.5938px |
| drawerUserMenu | today | gap | normal | 4px |
| drawerUserMenu | today | font-weight | 400 | 600 |
| drawerUserMenu | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawerUserMenu | today | cursor | auto | pointer |
| drawerUserMenu | today | box.x | 144 | 142.38 |
| drawerUserMenu | today | box.y | 199.28 | 197.47 |
| drawerUserMenu | picked | display | block | flex |
| drawerUserMenu | picked | width | 33px | 33.5938px |
| drawerUserMenu | picked | height | 33px | 33.5938px |
| drawerUserMenu | picked | gap | normal | 4px |
| drawerUserMenu | picked | border-radius | 0px | 8px |
| drawerUserMenu | picked | cursor | auto | pointer |
| drawerUserMenu | picked | box.x | 45 | 41.59 |
| drawerUserMenu | picked | box.y | 240.28 | 239.06 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | separator | box.y | 383.28 | 379.84 |
| drawerUserMenu | listGroup | height | 136px | 152px |
| drawerUserMenu | listGroup | padding | 0px 8px | 8px |
| drawerUserMenu | listGroup | font-size | 16px | 14px |
| drawerUserMenu | listGroup | line-height | 24px | 20px |
| drawerUserMenu | listGroup | box.y | 392.28 | 388.84 |
| drawerUserMenu | listGroup | box.height | 136 | 152 |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | cursor | default | pointer |
| drawerUserMenu | label | text-align | center | start |
| drawerUserMenu | label | box.y | 392.28 | 396.84 |
| drawerUserMenu | closedLabel | gap | normal | 8px |
| drawerUserMenu | closedLabel | cursor | default | pointer |
| drawerUserMenu | closedLabel | text-align | center | start |
| drawerUserMenu | closedLabel | box.y | 545.28 | 565.84 |
| drawerUserMenu | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | center | start |
| drawerUserMenu | chevron | box.y | 400.28 | 404.84 |
| drawerUserMenu | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawerUserMenu | closedChevron | cursor | default | pointer |
| drawerUserMenu | closedChevron | text-align | center | start |
| drawerUserMenu | closedChevron | box.y | 553.28 | 573.84 |
| drawerUserMenu | menu | box.y | 424.28 | 428.84 |
| drawerUserMenu | item | padding | 8px | 6px 8px |
| drawerUserMenu | item | cursor | default | pointer |
| drawerUserMenu | item | text-align | left | start |
| drawerUserMenu | item | box.y | 424.28 | 428.84 |
| drawerUserMenu | box | cursor | default | pointer |
| drawerUserMenu | box | text-align | left | start |
| drawerUserMenu | box | box.y | 432.28 | 436.84 |
| drawerUserMenu | boxCheck | cursor | default | pointer |
| drawerUserMenu | boxCheck | text-align | left | start |
| drawerUserMenu | boxCheck | box.y | 434.28 | 438.84 |
| drawerUserMenu | offBox | cursor | default | pointer |
| drawerUserMenu | offBox | text-align | left | start |
| drawerUserMenu | offBox | box.y | 504.28 | 508.84 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | newCalendar | padding | 8px | 6px 8px |
| drawerUserMenu | newCalendar | cursor | default | pointer |
| drawerUserMenu | newCalendar | text-align | left | start |
| drawerUserMenu | newCalendarIcon | cursor | default | pointer |
| drawerUserMenu | newCalendarIcon | text-align | left | start |
| drawerUserMenu | rail | shown | yes | no |
| drawerUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | breadcrumbPage | width | 94px | 84.8438px |
| drawerUserMenu | breadcrumbPage | box.width | 94 | 84.84 |
| drawerUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | dropdown | display | block | flex |
| drawerUserMenu | dropdown | width | 271px | 224px |
| drawerUserMenu | dropdown | height | 242.5px | 222.5px |
| drawerUserMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerUserMenu | dropdown | font-size | 16px | 14px |
| drawerUserMenu | dropdown | line-height | 24px | 20px |
| drawerUserMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | dropdown | position | static | fixed |
| drawerUserMenu | dropdown | top | auto | 0px |
| drawerUserMenu | dropdown | box.width | 271 | 224 |
| drawerUserMenu | dropdown | box.height | 242.5 | 222.5 |
| drawerUserMenu | dropdownLabel | display | block | flex |
| drawerUserMenu | dropdownLabel | width | 261px | 214px |
| drawerUserMenu | dropdownLabel | padding | 0px | 6px 4px |
| drawerUserMenu | dropdownLabel | gap | normal | 8px |
| drawerUserMenu | dropdownLabel | box.width | 261 | 214 |
| drawerUserMenu | dropdownAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | dropdownAvatar | overflow | hidden | visible |
| drawerUserMenu | dropdownAvatar | text-align | left | start |
| drawerUserMenu | dropdownItem | width | 261px | 214px |
| drawerUserMenu | dropdownItem | height | 32px | 28px |
| drawerUserMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | dropdownItem | gap | 8px | 6px |
| drawerUserMenu | dropdownItem | border-radius | 6px | 8px |
| drawerUserMenu | dropdownItem | box.width | 261 | 214 |
| drawerUserMenu | dropdownItem | box.height | 32 | 28 |
| drawerUserMenu | dropdownIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | dropdownIcon | box.x | 21 | 19 |
| drawerUserMenu | dropdownIcon | box.y | 127.5 | 125.5 |
| drawerUserMenu | dropdownSeparator | width | 269px | 222px |
| drawerUserMenu | dropdownSeparator | font-size | 16px | 14px |
| drawerUserMenu | dropdownSeparator | line-height | 24px | 20px |
| drawerUserMenu | dropdownSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | dropdownSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | dropdownSeparator | box.width | 269 | 222 |
| drawerUserMenu | caption | display | block | flex |
| drawerUserMenu | caption | width | 98px | 235.156px |
| drawerUserMenu | caption | height | 20px | 33.5938px |
| drawerUserMenu | caption | padding | 0px | 0px 33.6px |
| drawerUserMenu | caption | font-weight | 500 | 400 |
| drawerUserMenu | caption | box.x | 78.5 | 8 |
| drawerUserMenu | caption | box.y | 90 | 80 |
| drawerUserMenu | caption | box.width | 98 | 235.16 |
| drawerUserMenu | caption | box.height | 20 | 33.59 |
| drawerUserMenu | captionLabel | display | block | flex |
| drawerUserMenu | captionLabel | width | 98px | 39.7812px |
| drawerUserMenu | captionLabel | height | 20px | 24px |
| drawerUserMenu | captionLabel | gap | normal | 4px |
| drawerUserMenu | captionLabel | border-radius | 0px | 8px |
| drawerUserMenu | captionLabel | box.y | 90 | 84.8 |
| drawerUserMenu | captionLabel | box.width | 98 | 39.78 |
| drawerUserMenu | captionLabel | box.height | 20 | 24 |
| drawerUserMenu | captionSelect | shown | no | yes |

## gallery-phone-light, against shadcn's frame-phone-light

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → AMAlex Morganalex@example.com.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)","svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition color 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerNextMonthMotion:

- shadcn: ["button \"Go to the Previous Month\": CSSTransition borderBottomColor 26.20807732626285ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderLeftColor 26.20807732626285ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderRightColor 26.20807732626285ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderTopColor 26.20807732626285ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition boxShadow 26.20807732626285ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition outlineWidth 26.20807732626285ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition color 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, background, sections, calendars, calendarAtRest, userImage, drawerSection, drawerSectionKeyboard, drawerAllOpen, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | weekdays | value | [] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | null | AMAlex Morganalex@example.com |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_7_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\""} | {"tag":"dialog","role":null,"modal":null,"name":"c162-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(250, 250, 250)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgb(229, 229, 229)"},"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["starts on button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | drawerDayHover | value | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(0, 0, 0)","cursor":"auto"} | {"background-color":"rgba(0, 0, 0, 0)","color":"rgb(10, 10, 10)","cursor":"auto"} |
| behavior | drawerDay.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | drawerDayKeyboard | value | {"startsOn":"previous month button","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""}} | {"startsOn":"previous month button","tabsToReachADay":4,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(23, 23, 23)","color":"rgb(250, 250, 250)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | drawerNextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerNextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | drawerNextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerMonthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":78,"scrollerMax":182,"page":0,"lastControlInView":false},"atEnd":{"scroller":182,"scrollerMax":182,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":182,"scrollerMax":182,"page":0,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":123,"scrollerMax":227,"page":0,"lastControlInView":false,"galleryPage":9769},"atEnd":{"scroller":227,"scrollerMax":227,"page":0,"lastControlInView":true,"galleryPage":9769},"afterExtraTurn":{"scroller":227,"scrollerMax":227,"page":0,"lastControlInView":true,"galleryPage":9769}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| rest | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | userAvatar | border-radius | 10px | 9999px |
| drawer | userAvatar | cursor | default | pointer |
| drawer | userAvatar | overflow | hidden | visible |
| drawer | userAvatar | text-align | left | start |
| drawer | userAvatarText | shown | no | yes |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | pickerGroup | height | 311.281px | 307.844px |
| drawer | pickerGroup | font-size | 16px | 14px |
| drawer | pickerGroup | line-height | 24px | 20px |
| drawer | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | pickerGroup | box.height | 311.28 | 307.84 |
| drawer | calendar | width | 255px | 251.156px |
| drawer | calendar | height | 295.281px | 291.844px |
| drawer | calendar | padding | 12px | 8px |
| drawer | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer | calendar | overflow | visible | auto |
| drawer | calendar | box.width | 255 | 251.16 |
| drawer | calendar | box.height | 295.28 | 291.84 |
| drawer | previous | width | 32px | 33.5938px |
| drawer | previous | height | 32px | 33.5938px |
| drawer | previous | padding | 0px 12px | 0px |
| drawer | previous | gap | 8px | normal |
| drawer | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-radius | 8px | 10px |
| drawer | previous | cursor | default | pointer |
| drawer | previous | box.x | 12 | 8 |
| drawer | previous | box.y | 84 | 80 |
| drawer | previous | box.width | 32 | 33.59 |
| drawer | previous | box.height | 32 | 33.59 |
| drawer | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | previousIcon | cursor | default | pointer |
| drawer | previousIcon | box.x | 20 | 16.8 |
| drawer | previousIcon | box.y | 92 | 88.8 |
| drawer | next | width | 32px | 33.5938px |
| drawer | next | height | 32px | 33.5938px |
| drawer | next | padding | 0px 12px | 0px |
| drawer | next | gap | 8px | normal |
| drawer | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-radius | 8px | 10px |
| drawer | next | cursor | default | pointer |
| drawer | next | box.x | 211 | 209.56 |
| drawer | next | box.y | 84 | 80 |
| drawer | next | box.width | 32 | 33.59 |
| drawer | next | box.height | 32 | 33.59 |
| drawer | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | nextIcon | cursor | default | pointer |
| drawer | nextIcon | box.x | 219 | 218.36 |
| drawer | nextIcon | box.y | 92 | 88.8 |
| drawer | grid | display | table | flex |
| drawer | grid | width | 231px | 235.156px |
| drawer | grid | height | 223.281px | 226.25px |
| drawer | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | grid | box.x | 12 | 8 |
| drawer | grid | box.y | 132 | 129.59 |
| drawer | grid | box.width | 231 | 235.16 |
| drawer | grid | box.height | 223.28 | 226.25 |
| drawer | weekday | width | 33px | 33.5938px |
| drawer | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | weekday | overflow | visible | hidden |
| drawer | weekday | box.x | 12 | 8 |
| drawer | weekday | box.y | 132 | 129.59 |
| drawer | week | width | 231px | 235.156px |
| drawer | week | height | 33px | 33.5938px |
| drawer | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | week | box.x | 12 | 8 |
| drawer | week | box.y | 158.28 | 155.88 |
| drawer | week | box.width | 231 | 235.16 |
| drawer | outsideDay | display | block | flex |
| drawer | outsideDay | width | 33px | 33.5938px |
| drawer | outsideDay | height | 33px | 33.5938px |
| drawer | outsideDay | gap | normal | 4px |
| drawer | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer | outsideDay | border-radius | 0px | 8px |
| drawer | outsideDay | cursor | auto | pointer |
| drawer | outsideDay | box.x | 12 | 8 |
| drawer | outsideDay | box.y | 158.28 | 155.88 |
| drawer | day | display | block | flex |
| drawer | day | width | 33px | 33.5938px |
| drawer | day | height | 33px | 33.5938px |
| drawer | day | gap | normal | 4px |
| drawer | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | day | border-radius | 0px | 8px |
| drawer | day | cursor | auto | pointer |
| drawer | day | box.y | 199.28 | 197.47 |
| drawer | today | display | block | flex |
| drawer | today | width | 33px | 33.5938px |
| drawer | today | height | 33px | 33.5938px |
| drawer | today | gap | normal | 4px |
| drawer | today | font-weight | 400 | 600 |
| drawer | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawer | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawer | today | cursor | auto | pointer |
| drawer | today | box.x | 144 | 142.38 |
| drawer | today | box.y | 199.28 | 197.47 |
| drawer | picked | display | block | flex |
| drawer | picked | width | 33px | 33.5938px |
| drawer | picked | height | 33px | 33.5938px |
| drawer | picked | gap | normal | 4px |
| drawer | picked | color | rgb(0, 0, 0) | rgb(250, 250, 250) |
| drawer | picked | background-color | rgba(0, 0, 0, 0) | rgb(23, 23, 23) |
| drawer | picked | border-radius | 0px | 8px |
| drawer | picked | cursor | auto | pointer |
| drawer | picked | box.x | 45 | 41.59 |
| drawer | picked | box.y | 240.28 | 239.06 |
| drawer | separator | font-size | 16px | 14px |
| drawer | separator | line-height | 24px | 20px |
| drawer | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawer | separator | box.y | 383.28 | 379.84 |
| drawer | listGroup | height | 136px | 152px |
| drawer | listGroup | padding | 0px 8px | 8px |
| drawer | listGroup | font-size | 16px | 14px |
| drawer | listGroup | line-height | 24px | 20px |
| drawer | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | listGroup | box.y | 392.28 | 388.84 |
| drawer | listGroup | box.height | 136 | 152 |
| drawer | label | gap | normal | 8px |
| drawer | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | label | cursor | default | pointer |
| drawer | label | text-align | center | start |
| drawer | label | box.y | 392.28 | 396.84 |
| drawer | closedLabel | gap | normal | 8px |
| drawer | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | closedLabel | cursor | default | pointer |
| drawer | closedLabel | text-align | center | start |
| drawer | closedLabel | box.y | 545.28 | 565.84 |
| drawer | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawer | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 400.28 | 404.84 |
| drawer | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawer | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | closedChevron | cursor | default | pointer |
| drawer | closedChevron | text-align | center | start |
| drawer | closedChevron | box.y | 553.28 | 573.84 |
| drawer | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | menu | box.y | 424.28 | 428.84 |
| drawer | item | padding | 8px | 6px 8px |
| drawer | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | item | cursor | default | pointer |
| drawer | item | text-align | left | start |
| drawer | item | box.y | 424.28 | 428.84 |
| drawer | box | cursor | default | pointer |
| drawer | box | text-align | left | start |
| drawer | box | box.y | 432.28 | 436.84 |
| drawer | boxCheck | cursor | default | pointer |
| drawer | boxCheck | text-align | left | start |
| drawer | boxCheck | box.y | 434.28 | 438.84 |
| drawer | offBox | cursor | default | pointer |
| drawer | offBox | text-align | left | start |
| drawer | offBox | box.y | 504.28 | 508.84 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendar | padding | 8px | 6px 8px |
| drawer | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendar | cursor | default | pointer |
| drawer | newCalendar | text-align | left | start |
| drawer | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | newCalendarIcon | cursor | default | pointer |
| drawer | newCalendarIcon | text-align | left | start |
| drawer | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawer | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawer | breadcrumbPage | width | 94px | 84.8438px |
| drawer | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | breadcrumbPage | box.width | 94 | 84.84 |
| drawer | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | caption | display | block | flex |
| drawer | caption | width | 98px | 235.156px |
| drawer | caption | height | 20px | 33.5938px |
| drawer | caption | padding | 0px | 0px 33.6px |
| drawer | caption | font-weight | 500 | 400 |
| drawer | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | caption | box.x | 78.5 | 8 |
| drawer | caption | box.y | 90 | 80 |
| drawer | caption | box.width | 98 | 235.16 |
| drawer | caption | box.height | 20 | 33.59 |
| drawer | captionLabel | display | block | flex |
| drawer | captionLabel | width | 98px | 39.7812px |
| drawer | captionLabel | height | 20px | 24px |
| drawer | captionLabel | gap | normal | 4px |
| drawer | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer | captionLabel | border-radius | 0px | 8px |
| drawer | captionLabel | box.y | 90 | 84.8 |
| drawer | captionLabel | box.width | 98 | 39.78 |
| drawer | captionLabel | box.height | 20 | 24 |
| drawer | captionSelect | shown | no | yes |
| drawer day picked | calendar | width | 255px | 251.156px |
| drawer day picked | calendar | height | 295.281px | 291.844px |
| drawer day picked | calendar | padding | 12px | 8px |
| drawer day picked | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer day picked | calendar | overflow | visible | auto |
| drawer day picked | calendar | box.y | 71 | 17 |
| drawer day picked | calendar | box.width | 255 | 251.16 |
| drawer day picked | calendar | box.height | 295.28 | 291.84 |
| drawer day picked | previous | width | 32px | 33.5938px |
| drawer day picked | previous | height | 32px | 33.5938px |
| drawer day picked | previous | padding | 0px 12px | 0px |
| drawer day picked | previous | gap | 8px | normal |
| drawer day picked | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-radius | 8px | 10px |
| drawer day picked | previous | cursor | default | pointer |
| drawer day picked | previous | box.x | 12 | 8 |
| drawer day picked | previous | box.y | 83 | 25 |
| drawer day picked | previous | box.width | 32 | 33.59 |
| drawer day picked | previous | box.height | 32 | 33.59 |
| drawer day picked | next | width | 32px | 33.5938px |
| drawer day picked | next | height | 32px | 33.5938px |
| drawer day picked | next | padding | 0px 12px | 0px |
| drawer day picked | next | gap | 8px | normal |
| drawer day picked | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-radius | 8px | 10px |
| drawer day picked | next | cursor | default | pointer |
| drawer day picked | next | box.x | 211 | 209.56 |
| drawer day picked | next | box.y | 83 | 25 |
| drawer day picked | next | box.width | 32 | 33.59 |
| drawer day picked | next | box.height | 32 | 33.59 |
| drawer day picked | grid | display | table | flex |
| drawer day picked | grid | width | 231px | 235.156px |
| drawer day picked | grid | height | 223.281px | 226.25px |
| drawer day picked | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | grid | box.x | 12 | 8 |
| drawer day picked | grid | box.y | 131 | 74.59 |
| drawer day picked | grid | box.width | 231 | 235.16 |
| drawer day picked | grid | box.height | 223.28 | 226.25 |
| drawer day picked | weekday | width | 33px | 33.5938px |
| drawer day picked | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer day picked | weekday | overflow | visible | hidden |
| drawer day picked | weekday | box.x | 12 | 8 |
| drawer day picked | weekday | box.y | 131 | 74.59 |
| drawer day picked | outsideDay | display | block | flex |
| drawer day picked | outsideDay | width | 33px | 33.5938px |
| drawer day picked | outsideDay | height | 33px | 33.5938px |
| drawer day picked | outsideDay | gap | normal | 4px |
| drawer day picked | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer day picked | outsideDay | border-radius | 0px | 8px |
| drawer day picked | outsideDay | cursor | auto | pointer |
| drawer day picked | outsideDay | box.x | 12 | 8 |
| drawer day picked | outsideDay | box.y | 157.28 | 100.88 |
| drawer day picked | day | display | block | flex |
| drawer day picked | day | width | 33px | 33.5938px |
| drawer day picked | day | height | 33px | 33.5938px |
| drawer day picked | day | gap | normal | 4px |
| drawer day picked | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | day | border-radius | 0px | 8px |
| drawer day picked | day | cursor | auto | pointer |
| drawer day picked | day | box.y | 198.28 | 142.47 |
| drawer day picked | today | display | block | flex |
| drawer day picked | today | width | 33px | 33.5938px |
| drawer day picked | today | height | 33px | 33.5938px |
| drawer day picked | today | gap | normal | 4px |
| drawer day picked | today | font-weight | 400 | 600 |
| drawer day picked | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawer day picked | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawer day picked | today | cursor | auto | pointer |
| drawer day picked | today | box.x | 144 | 142.38 |
| drawer day picked | today | box.y | 198.28 | 142.47 |
| drawer day picked | picked | display | block | flex |
| drawer day picked | picked | width | 33px | 33.5938px |
| drawer day picked | picked | height | 33px | 33.5938px |
| drawer day picked | picked | gap | normal | 4px |
| drawer day picked | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | picked | border-radius | 0px | 8px |
| drawer day picked | picked | cursor | auto | pointer |
| drawer day picked | picked | box.x | 45 | 41.59 |
| drawer day picked | picked | box.y | 239.28 | 184.06 |
| drawer day picked | caption | display | block | flex |
| drawer day picked | caption | width | 98px | 235.156px |
| drawer day picked | caption | height | 20px | 33.5938px |
| drawer day picked | caption | padding | 0px | 0px 33.6px |
| drawer day picked | caption | font-weight | 500 | 400 |
| drawer day picked | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | caption | box.x | 78.5 | 8 |
| drawer day picked | caption | box.y | 89 | 25 |
| drawer day picked | caption | box.width | 98 | 235.16 |
| drawer day picked | caption | box.height | 20 | 33.59 |
| drawer day picked | captionLabel | display | block | flex |
| drawer day picked | captionLabel | width | 98px | 39.7812px |
| drawer day picked | captionLabel | height | 20px | 24px |
| drawer day picked | captionLabel | gap | normal | 4px |
| drawer day picked | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | captionLabel | border-radius | 0px | 8px |
| drawer day picked | captionLabel | box.y | 89 | 29.8 |
| drawer day picked | captionLabel | box.width | 98 | 39.78 |
| drawer day picked | captionLabel | box.height | 20 | 24 |
| drawer day picked | hoveredOrFocused | width | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | height | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| drawer day picked | hoveredOrFocused | box.y | 280.28 | 225.66 |
| drawer day picked | chosenDay | shown | no | yes |
| drawer day picked | captionSelect | shown | no | yes |
| drawer next month | calendar | width | 255px | 251.156px |
| drawer next month | calendar | height | 295.281px | 291.844px |
| drawer next month | calendar | padding | 12px | 8px |
| drawer next month | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawer next month | calendar | overflow | visible | auto |
| drawer next month | calendar | box.y | 71 | 72 |
| drawer next month | calendar | box.width | 255 | 251.16 |
| drawer next month | calendar | box.height | 295.28 | 291.84 |
| drawer next month | previous | width | 32px | 33.5938px |
| drawer next month | previous | height | 32px | 33.5938px |
| drawer next month | previous | padding | 0px 12px | 0px |
| drawer next month | previous | gap | 8px | normal |
| drawer next month | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-radius | 8px | 10px |
| drawer next month | previous | cursor | default | pointer |
| drawer next month | previous | box.x | 12 | 8 |
| drawer next month | previous | box.y | 83 | 80 |
| drawer next month | previous | box.width | 32 | 33.59 |
| drawer next month | previous | box.height | 32 | 33.59 |
| drawer next month | next | width | 32px | 33.5938px |
| drawer next month | next | height | 32px | 33.5938px |
| drawer next month | next | padding | 0px 12px | 0px |
| drawer next month | next | gap | 8px | normal |
| drawer next month | next | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawer next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-radius | 8px | 10px |
| drawer next month | next | cursor | default | pointer |
| drawer next month | next | box.x | 211 | 209.56 |
| drawer next month | next | box.y | 83 | 80 |
| drawer next month | next | box.width | 32 | 33.59 |
| drawer next month | next | box.height | 32 | 33.59 |
| drawer next month | grid | display | table | flex |
| drawer next month | grid | width | 231px | 235.156px |
| drawer next month | grid | height | 223.281px | 226.25px |
| drawer next month | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | grid | box.x | 12 | 8 |
| drawer next month | grid | box.y | 131 | 129.59 |
| drawer next month | grid | box.width | 231 | 235.16 |
| drawer next month | grid | box.height | 223.28 | 226.25 |
| drawer next month | weekday | width | 33px | 33.5938px |
| drawer next month | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawer next month | weekday | overflow | visible | hidden |
| drawer next month | weekday | box.x | 12 | 8 |
| drawer next month | weekday | box.y | 131 | 129.59 |
| drawer next month | caption | display | block | flex |
| drawer next month | caption | width | 113px | 235.156px |
| drawer next month | caption | height | 20px | 33.5938px |
| drawer next month | caption | padding | 0px | 0px 33.6px |
| drawer next month | caption | font-weight | 500 | 400 |
| drawer next month | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | caption | box.x | 71 | 8 |
| drawer next month | caption | box.y | 89 | 80 |
| drawer next month | caption | box.width | 113 | 235.16 |
| drawer next month | caption | box.height | 20 | 33.59 |
| drawer next month | captionLabel | display | block | flex |
| drawer next month | captionLabel | width | 113px | 42.9062px |
| drawer next month | captionLabel | height | 20px | 24px |
| drawer next month | captionLabel | gap | normal | 4px |
| drawer next month | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawer next month | captionLabel | border-radius | 0px | 8px |
| drawer next month | captionLabel | box.x | 71 | 76.55 |
| drawer next month | captionLabel | box.y | 89 | 84.8 |
| drawer next month | captionLabel | box.width | 113 | 42.91 |
| drawer next month | captionLabel | box.height | 20 | 24 |
| drawer next month | captionSelect | shown | no | yes |
| drawerUserMenu | menu | value | {"x":8,"y":60,"width":271,"height":242.5} | {"x":8,"y":60,"width":224,"height":222.5} |
| drawerUserMenu | bottomFromTriggerBottom | value | 247 | 227 |
| drawerUserMenu | endFromTriggerEnd | value | 0 | -47 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | triggerOpen | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(10, 10, 10)"} |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| drawerUserMenu | itemFocus | value | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"none"} | {"background-color":"rgb(245, 245, 245)","color":"rgb(23, 23, 23)","outline":"rgb(115, 115, 115) solid 2px"} |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | header | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | userAvatar | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | userAvatar | cursor | default | pointer |
| drawerUserMenu | userAvatar | overflow | hidden | visible |
| drawerUserMenu | userAvatar | text-align | left | start |
| drawerUserMenu | userAvatarText | shown | no | yes |
| drawerUserMenu | userText | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | color | rgb(23, 23, 23) | rgb(10, 10, 10) |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | content | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | pickerGroup | height | 311.281px | 307.844px |
| drawerUserMenu | pickerGroup | font-size | 16px | 14px |
| drawerUserMenu | pickerGroup | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | pickerGroup | box.y | 63 | 9 |
| drawerUserMenu | pickerGroup | box.height | 311.28 | 307.84 |
| drawerUserMenu | calendar | width | 255px | 251.156px |
| drawerUserMenu | calendar | height | 295.281px | 291.844px |
| drawerUserMenu | calendar | padding | 12px | 8px |
| drawerUserMenu | calendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | calendar | background-color | rgb(255, 255, 255) | rgba(0, 0, 0, 0) |
| drawerUserMenu | calendar | overflow | visible | auto |
| drawerUserMenu | calendar | box.y | 71 | 17 |
| drawerUserMenu | calendar | box.width | 255 | 251.16 |
| drawerUserMenu | calendar | box.height | 295.28 | 291.84 |
| drawerUserMenu | previous | width | 32px | 33.5938px |
| drawerUserMenu | previous | height | 32px | 33.5938px |
| drawerUserMenu | previous | padding | 0px 12px | 0px |
| drawerUserMenu | previous | gap | 8px | normal |
| drawerUserMenu | previous | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-radius | 8px | 10px |
| drawerUserMenu | previous | cursor | default | pointer |
| drawerUserMenu | previous | box.x | 12 | 8 |
| drawerUserMenu | previous | box.y | 83 | 25 |
| drawerUserMenu | previous | box.width | 32 | 33.59 |
| drawerUserMenu | previous | box.height | 32 | 33.59 |
| drawerUserMenu | previousIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | previousIcon | cursor | default | pointer |
| drawerUserMenu | previousIcon | box.x | 20 | 16.8 |
| drawerUserMenu | previousIcon | box.y | 91 | 33.8 |
| drawerUserMenu | next | width | 32px | 33.5938px |
| drawerUserMenu | next | height | 32px | 33.5938px |
| drawerUserMenu | next | padding | 0px 12px | 0px |
| drawerUserMenu | next | gap | 8px | normal |
| drawerUserMenu | next | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-radius | 8px | 10px |
| drawerUserMenu | next | cursor | default | pointer |
| drawerUserMenu | next | box.x | 211 | 209.56 |
| drawerUserMenu | next | box.y | 83 | 25 |
| drawerUserMenu | next | box.width | 32 | 33.59 |
| drawerUserMenu | next | box.height | 32 | 33.59 |
| drawerUserMenu | nextIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | nextIcon | cursor | default | pointer |
| drawerUserMenu | nextIcon | box.x | 219 | 218.36 |
| drawerUserMenu | nextIcon | box.y | 91 | 33.8 |
| drawerUserMenu | grid | display | table | flex |
| drawerUserMenu | grid | width | 231px | 235.156px |
| drawerUserMenu | grid | height | 223.281px | 226.25px |
| drawerUserMenu | grid | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | grid | box.x | 12 | 8 |
| drawerUserMenu | grid | box.y | 131 | 74.59 |
| drawerUserMenu | grid | box.width | 231 | 235.16 |
| drawerUserMenu | grid | box.height | 223.28 | 226.25 |
| drawerUserMenu | weekday | width | 33px | 33.5938px |
| drawerUserMenu | weekday | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | weekday | overflow | visible | hidden |
| drawerUserMenu | weekday | box.x | 12 | 8 |
| drawerUserMenu | weekday | box.y | 131 | 74.59 |
| drawerUserMenu | week | width | 231px | 235.156px |
| drawerUserMenu | week | height | 33px | 33.5938px |
| drawerUserMenu | week | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | week | box.x | 12 | 8 |
| drawerUserMenu | week | box.y | 157.28 | 100.88 |
| drawerUserMenu | week | box.width | 231 | 235.16 |
| drawerUserMenu | outsideDay | display | block | flex |
| drawerUserMenu | outsideDay | width | 33px | 33.5938px |
| drawerUserMenu | outsideDay | height | 33px | 33.5938px |
| drawerUserMenu | outsideDay | gap | normal | 4px |
| drawerUserMenu | outsideDay | color | rgb(115, 115, 115) | rgb(110, 111, 111) |
| drawerUserMenu | outsideDay | border-radius | 0px | 8px |
| drawerUserMenu | outsideDay | cursor | auto | pointer |
| drawerUserMenu | outsideDay | box.x | 12 | 8 |
| drawerUserMenu | outsideDay | box.y | 157.28 | 100.88 |
| drawerUserMenu | day | display | block | flex |
| drawerUserMenu | day | width | 33px | 33.5938px |
| drawerUserMenu | day | height | 33px | 33.5938px |
| drawerUserMenu | day | gap | normal | 4px |
| drawerUserMenu | day | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | day | border-radius | 0px | 8px |
| drawerUserMenu | day | cursor | auto | pointer |
| drawerUserMenu | day | box.y | 198.28 | 142.47 |
| drawerUserMenu | today | display | block | flex |
| drawerUserMenu | today | width | 33px | 33.5938px |
| drawerUserMenu | today | height | 33px | 33.5938px |
| drawerUserMenu | today | gap | normal | 4px |
| drawerUserMenu | today | font-weight | 400 | 600 |
| drawerUserMenu | today | color | rgb(250, 250, 250) | rgb(10, 10, 10) |
| drawerUserMenu | today | background-color | rgb(23, 23, 23) | rgb(245, 245, 245) |
| drawerUserMenu | today | cursor | auto | pointer |
| drawerUserMenu | today | box.x | 144 | 142.38 |
| drawerUserMenu | today | box.y | 198.28 | 142.47 |
| drawerUserMenu | picked | display | block | flex |
| drawerUserMenu | picked | width | 33px | 33.5938px |
| drawerUserMenu | picked | height | 33px | 33.5938px |
| drawerUserMenu | picked | gap | normal | 4px |
| drawerUserMenu | picked | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | picked | border-radius | 0px | 8px |
| drawerUserMenu | picked | cursor | auto | pointer |
| drawerUserMenu | picked | box.x | 45 | 41.59 |
| drawerUserMenu | picked | box.y | 239.28 | 184.06 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | separator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | separator | box.y | 382.28 | 324.84 |
| drawerUserMenu | listGroup | height | 136px | 152px |
| drawerUserMenu | listGroup | padding | 0px 8px | 8px |
| drawerUserMenu | listGroup | font-size | 16px | 14px |
| drawerUserMenu | listGroup | line-height | 24px | 20px |
| drawerUserMenu | listGroup | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | listGroup | box.y | 391.28 | 333.84 |
| drawerUserMenu | listGroup | box.height | 136 | 152 |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | label | cursor | default | pointer |
| drawerUserMenu | label | text-align | center | start |
| drawerUserMenu | label | box.y | 391.28 | 341.84 |
| drawerUserMenu | closedLabel | gap | normal | 8px |
| drawerUserMenu | closedLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | closedLabel | cursor | default | pointer |
| drawerUserMenu | closedLabel | text-align | center | start |
| drawerUserMenu | closedLabel | box.y | 544.28 | 510.84 |
| drawerUserMenu | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawerUserMenu | chevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | center | start |
| drawerUserMenu | chevron | box.y | 399.28 | 349.84 |
| drawerUserMenu | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawerUserMenu | closedChevron | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | closedChevron | cursor | default | pointer |
| drawerUserMenu | closedChevron | text-align | center | start |
| drawerUserMenu | closedChevron | box.y | 552.28 | 518.84 |
| drawerUserMenu | menu | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | menu | box.y | 423.28 | 373.84 |
| drawerUserMenu | item | padding | 8px | 6px 8px |
| drawerUserMenu | item | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | item | cursor | default | pointer |
| drawerUserMenu | item | text-align | left | start |
| drawerUserMenu | item | box.y | 423.28 | 373.84 |
| drawerUserMenu | box | cursor | default | pointer |
| drawerUserMenu | box | text-align | left | start |
| drawerUserMenu | box | box.y | 431.28 | 381.84 |
| drawerUserMenu | boxCheck | cursor | default | pointer |
| drawerUserMenu | boxCheck | text-align | left | start |
| drawerUserMenu | boxCheck | box.y | 433.28 | 383.84 |
| drawerUserMenu | offBox | cursor | default | pointer |
| drawerUserMenu | offBox | text-align | left | start |
| drawerUserMenu | offBox | box.y | 503.28 | 453.84 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | footer | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendar | padding | 8px | 6px 8px |
| drawerUserMenu | newCalendar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendar | cursor | default | pointer |
| drawerUserMenu | newCalendar | text-align | left | start |
| drawerUserMenu | newCalendarIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | newCalendarIcon | cursor | default | pointer |
| drawerUserMenu | newCalendarIcon | text-align | left | start |
| drawerUserMenu | inset | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | insetHeader | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | headerSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | headerSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | headerSeparator | border-left | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | breadcrumbPage | width | 94px | 84.8438px |
| drawerUserMenu | breadcrumbPage | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | breadcrumbPage | box.width | 94 | 84.84 |
| drawerUserMenu | body | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | tile | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdown | display | block | flex |
| drawerUserMenu | dropdown | width | 271px | 224px |
| drawerUserMenu | dropdown | height | 242.5px | 222.5px |
| drawerUserMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerUserMenu | dropdown | font-size | 16px | 14px |
| drawerUserMenu | dropdown | line-height | 24px | 20px |
| drawerUserMenu | dropdown | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdown | border-top | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-right | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-bottom | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | border-left | 1px solid rgb(229, 229, 229) | 1px solid rgba(10, 10, 10, 0.1) |
| drawerUserMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | dropdown | position | static | fixed |
| drawerUserMenu | dropdown | top | auto | 0px |
| drawerUserMenu | dropdown | box.width | 271 | 224 |
| drawerUserMenu | dropdown | box.height | 242.5 | 222.5 |
| drawerUserMenu | dropdownLabel | display | block | flex |
| drawerUserMenu | dropdownLabel | width | 261px | 214px |
| drawerUserMenu | dropdownLabel | padding | 0px | 6px 4px |
| drawerUserMenu | dropdownLabel | gap | normal | 8px |
| drawerUserMenu | dropdownLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownLabel | box.width | 261 | 214 |
| drawerUserMenu | dropdownAvatar | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | dropdownAvatar | overflow | hidden | visible |
| drawerUserMenu | dropdownAvatar | text-align | left | start |
| drawerUserMenu | dropdownItem | width | 261px | 214px |
| drawerUserMenu | dropdownItem | height | 32px | 28px |
| drawerUserMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | dropdownItem | gap | 8px | 6px |
| drawerUserMenu | dropdownItem | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownItem | border-radius | 6px | 8px |
| drawerUserMenu | dropdownItem | box.width | 261 | 214 |
| drawerUserMenu | dropdownItem | box.height | 32 | 28 |
| drawerUserMenu | dropdownIcon | color | rgb(115, 115, 115) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownIcon | box.x | 21 | 19 |
| drawerUserMenu | dropdownIcon | box.y | 127.5 | 125.5 |
| drawerUserMenu | dropdownSeparator | width | 269px | 222px |
| drawerUserMenu | dropdownSeparator | font-size | 16px | 14px |
| drawerUserMenu | dropdownSeparator | line-height | 24px | 20px |
| drawerUserMenu | dropdownSeparator | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | dropdownSeparator | background-color | rgb(229, 229, 229) | rgba(0, 0, 0, 0) |
| drawerUserMenu | dropdownSeparator | border-top | none | 1px solid rgb(229, 229, 229) |
| drawerUserMenu | dropdownSeparator | box.width | 269 | 222 |
| drawerUserMenu | caption | display | block | flex |
| drawerUserMenu | caption | width | 98px | 235.156px |
| drawerUserMenu | caption | height | 20px | 33.5938px |
| drawerUserMenu | caption | padding | 0px | 0px 33.6px |
| drawerUserMenu | caption | font-weight | 500 | 400 |
| drawerUserMenu | caption | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | caption | box.x | 78.5 | 8 |
| drawerUserMenu | caption | box.y | 89 | 25 |
| drawerUserMenu | caption | box.width | 98 | 235.16 |
| drawerUserMenu | caption | box.height | 20 | 33.59 |
| drawerUserMenu | captionLabel | display | block | flex |
| drawerUserMenu | captionLabel | width | 98px | 39.7812px |
| drawerUserMenu | captionLabel | height | 20px | 24px |
| drawerUserMenu | captionLabel | gap | normal | 4px |
| drawerUserMenu | captionLabel | color | rgb(0, 0, 0) | rgb(10, 10, 10) |
| drawerUserMenu | captionLabel | border-radius | 0px | 8px |
| drawerUserMenu | captionLabel | box.y | 89 | 29.8 |
| drawerUserMenu | captionLabel | box.width | 98 | 39.78 |
| drawerUserMenu | captionLabel | box.height | 20 | 24 |
| drawerUserMenu | captionSelect | shown | no | yes |

## gallery-phone-dark, against shadcn's frame-phone-dark

Focus order by name differs. shadcn: Toggle Sidebar → outside the block → Toggle Sidebar. RemixCN: Toggle Sidebar → Preview.

Drawer focus order by name differs. shadcn: shadcnm@example.com → Go to the Previous Month → Go to the Next Month → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → shadcnm@example.com. RemixCN: AMAlex Morganalex@example.com → Previous month → Next month → Month → Year → Monday, October 12, 2026 → My Calendars → Personal → Work → Family → Favorites → Other → New Calendar → AMAlex Morganalex@example.com.

Motion, drawerOpenMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 500ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)","button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerSectionMotion:

- shadcn: {"close":["svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"],"open":["button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)","svg: CSSTransition rotate 150ms cubic-bezier(0.4, 0, 0.2, 1)"]}
- RemixCN: {"close":["svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"],"open":["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","svg: CSSTransition rotate 100ms cubic-bezier(0, 0, 0.2, 1)"]}

Motion, drawerCloseMotion:

- shadcn: ["div[sheet-overlay]: CSSAnimation transform+filter+opacity 150ms linear","div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\": CSSAnimation transform+filter+opacity 300ms linear"]
- RemixCN: ["dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition display 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition overlay 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\": CSSTransition translate 200ms cubic-bezier(0.4, 0, 0.2, 1)","dialog[sidebar] \"SidebarDisplays the mobile sidebar.AMAle\"::backdrop: CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerUserMenuMotion:

- shadcn: ["div role=menu[dropdown-menu-content] \"shadcnm@example.comUpgrade to ProAccount\": CSSAnimation transform+filter+opacity 150ms linear"]
- RemixCN: ["button[sidebar-menu-button] \"AMAlex Morganalex@example.com\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)","div role=menu[dropdown-menu-content] \"AMAlex Morganalex@example.comUpgrade to \": CSSTransition opacity 100ms cubic-bezier(0, 0, 0.2, 1)"]

Motion, drawerNextMonthMotion:

- shadcn: ["button \"Go to the Previous Month\": CSSTransition borderBottomColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderLeftColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderRightColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition borderTopColor 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition boxShadow 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Previous Month\": CSSTransition outlineWidth 26.20807732626196ms cubic-bezier(0.4, 0, 0.2, 1)","button \"Go to the Next Month\": CSSTransition backgroundColor 150ms cubic-bezier(0.4, 0, 0.2, 1)"]
- RemixCN: ["button[calendar-next] \"Next month\": CSSTransition backgroundColor 100ms cubic-bezier(0, 0, 0.2, 1)"]

Same on both: frameShown, frameWidth, frameInnerWidth, sections, calendars, calendarAtRest, userImage, drawerDayHover, drawerSection, drawerSectionKeyboard, drawerAllOpen, drawerStillOpen, drawerClosed.

| State | Part | Property | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| behavior | background | value | rgb(255, 255, 255) | rgb(10, 10, 10) |
| behavior | weekdays | value | [] | ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"] |
| behavior | breadcrumb | value | October 2024 | October 2026 |
| behavior | user | value | null | AMAlex Morganalex@example.com |
| behavior | focusOrder | value | ["button[sidebar-trigger] \"Toggle Sidebar\"","body: the browser's own controls","wraps to stop 1, button[sidebar-trigger] \"Toggle Sidebar\""] | ["button[sidebar-trigger] \"Toggle Sidebar\"","leaves the frame for button role=tab[tabs-trigger] \"Preview\""] |
| behavior | drawer | value | {"tag":"div","role":"dialog","modal":null,"name":"radix-_r_7_","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[dropdown-menu-trigger] \"shadcnm@example.com\""} | {"tag":"dialog","role":null,"modal":null,"name":"c162-title","box":{"x":0,"y":0,"width":288,"height":673},"styles":{"width":"288px","background-color":"rgb(23, 23, 23)","padding":"0px","box-shadow":"rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.1) 0px 4px 6px -4px","border-right":"1px solid rgba(245, 255, 255, 0.1)"},"focus":"button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""} |
| behavior | drawerFocusOrder | value | ["starts on button[dropdown-menu-trigger] \"shadcnm@example.com\"","button \"Go to the Previous Month\"","button \"Go to the Next Month\"","button[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","button[sidebar-group-label] \"Favorites\"","button[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[dropdown-menu-trigger] \"shadcnm@example.com\""] | ["starts on button[sidebar-menu-button] \"AMAlex Morganalex@example.com\"","button[calendar-previous] \"Previous month\"","button[calendar-next] \"Next month\"","select[calendar-dropdown] \"Month\"","select[calendar-dropdown] \"Year\"","button[calendar-day-button] \"Monday, October 12, 2026\"","summary[sidebar-group-label] \"My Calendars\"","button[sidebar-menu-button] \"Personal\"","button[sidebar-menu-button] \"Work\"","button[sidebar-menu-button] \"Family\"","summary[sidebar-group-label] \"Favorites\"","summary[sidebar-group-label] \"Other\"","button[sidebar-menu-button] \"New Calendar\"","wraps to stop 1, button[sidebar-menu-button] \"AMAlex Morganalex@example.com\""] |
| behavior | drawerDay.calendar | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"div role=dialog[sidebar] \"SidebarDisplays the mobile sidebar.shadc\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""} |
| behavior | drawerDayKeyboard | value | {"startsOn":"previous month button","tabsToReachADay":null,"firstDay":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""}} | {"startsOn":"previous month button","tabsToReachADay":4,"firstDay":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-20","focus":"button[calendar-day-button] \"Tuesday, October 20, 2026\""},"focusStyles":{"outline":"rgb(115, 115, 115) solid 2px","outline-offset":"2px","box-shadow":"none","background-color":"rgb(229, 229, 229)","color":"rgb(23, 23, 23)"},"afterArrows":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-20"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterEnter":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""},"afterPageDown":{"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-28","focus":"button[calendar-day-button] \"Saturday, November 28, 2026\""},"afterPageUp":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-day-button] \"Wednesday, October 28, 2026\""}} |
| behavior | drawerNextMonth.calendar | value | {"month":"November 2026","caption":"November 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"November 2026","caption":null,"dropdowns":["Month=Nov","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-11-01","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerNextMonth.previousMonth | value | {"month":"September 2026","caption":"September 2026","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""} | {"month":"September 2026","caption":null,"dropdowns":["Month=Sep","Year=2026"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2026-09-01","focus":"button[calendar-previous] \"Previous month\""} |
| behavior | drawerNextMonth.backToOctober | value | {"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""} | {"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"button[calendar-next] \"Next month\""} |
| behavior | drawerMonthDropdown | value | {"dropdowns":false,"byArrows":"ten presses of the previous month button","after":{"month":"December 2025","caption":"December 2025","dropdowns":[],"chosen":[],"today":null,"dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Previous Month\""},"back":{"month":"October 2026","caption":"October 2026","dropdowns":[],"chosen":[],"today":"2026-10-08","dayButtons":0,"tabbableDay":null,"focus":"button \"Go to the Next Month\""}} | {"dropdowns":true,"focus":{"outline":"rgb(115, 115, 115) solid 2px","box-shadow":"none","border-top":"none","border-radius":"8px"},"after":{"month":"December 2025","caption":null,"dropdowns":["Month=Dec","Year=2025"],"chosen":[],"today":null,"dayButtons":35,"tabbableDay":"2025-12-01","focus":"select[calendar-dropdown] \"Month\""},"back":{"month":"October 2026","caption":null,"dropdowns":["Month=Oct","Year=2026"],"chosen":["2026-10-28"],"today":"2026-10-08","dayButtons":35,"tabbableDay":"2026-10-28","focus":"select[calendar-dropdown] \"Month\""}} |
| behavior | drawerScrolled | value | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":78,"scrollerMax":182,"page":0,"lastControlInView":false},"atEnd":{"scroller":182,"scrollerMax":182,"page":0,"lastControlInView":true},"afterExtraTurn":{"scroller":182,"scrollerMax":182,"page":0,"lastControlInView":true}} | {"input":"mouse wheel, 240px a turn","turns":1,"before":{"scroller":123,"scrollerMax":227,"page":0,"lastControlInView":false,"galleryPage":9769},"atEnd":{"scroller":227,"scrollerMax":227,"page":0,"lastControlInView":true,"galleryPage":9769},"afterExtraTurn":{"scroller":227,"scrollerMax":227,"page":0,"lastControlInView":true,"galleryPage":9769}} |
| behavior | drawerClosedFocus | value | body "((a,b,c,d,e,f,g,h)=>{let i=document.docu" | button[sidebar-trigger] "Toggle Sidebar" |
| rest | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | padding | 0px | 4px 0px |
| rest | sidebarTrigger | gap | 8px | normal |
| rest | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| rest | sidebarTrigger | cursor | default | pointer |
| rest | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | sidebarTriggerIcon | cursor | default | pointer |
| rest | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| rest | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| rest | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| rest | breadcrumbPage | width | 94px | 84.8438px |
| rest | breadcrumbPage | box.width | 94 | 84.84 |
| rest | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| rest | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | inner | shown | no | yes |
| drawer | header | font-size | 16px | 14px |
| drawer | header | line-height | 24px | 20px |
| drawer | user | padding | 8px | 6px 8px |
| drawer | user | cursor | default | pointer |
| drawer | user | text-align | left | start |
| drawer | userAvatar | border-radius | 10px | 9999px |
| drawer | userAvatar | cursor | default | pointer |
| drawer | userAvatar | overflow | hidden | visible |
| drawer | userAvatar | text-align | left | start |
| drawer | userAvatarText | shown | no | yes |
| drawer | userText | cursor | default | pointer |
| drawer | userText | text-align | left | start |
| drawer | userName | cursor | default | pointer |
| drawer | userName | text-align | left | start |
| drawer | userEmail | cursor | default | pointer |
| drawer | userEmail | text-align | left | start |
| drawer | userChevron | cursor | default | pointer |
| drawer | userChevron | text-align | left | start |
| drawer | content | font-size | 16px | 14px |
| drawer | content | line-height | 24px | 20px |
| drawer | pickerGroup | height | 311.281px | 307.844px |
| drawer | pickerGroup | font-size | 16px | 14px |
| drawer | pickerGroup | line-height | 24px | 20px |
| drawer | pickerGroup | box.height | 311.28 | 307.84 |
| drawer | calendar | width | 255px | 251.156px |
| drawer | calendar | height | 295.281px | 291.844px |
| drawer | calendar | padding | 12px | 8px |
| drawer | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer | calendar | overflow | visible | auto |
| drawer | calendar | box.width | 255 | 251.16 |
| drawer | calendar | box.height | 295.28 | 291.84 |
| drawer | previous | width | 32px | 33.5938px |
| drawer | previous | height | 32px | 33.5938px |
| drawer | previous | padding | 0px 12px | 0px |
| drawer | previous | gap | 8px | normal |
| drawer | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | previous | border-radius | 8px | 10px |
| drawer | previous | cursor | default | pointer |
| drawer | previous | box.x | 12 | 8 |
| drawer | previous | box.y | 84 | 80 |
| drawer | previous | box.width | 32 | 33.59 |
| drawer | previous | box.height | 32 | 33.59 |
| drawer | previousIcon | cursor | default | pointer |
| drawer | previousIcon | box.x | 20 | 16.8 |
| drawer | previousIcon | box.y | 92 | 88.8 |
| drawer | next | width | 32px | 33.5938px |
| drawer | next | height | 32px | 33.5938px |
| drawer | next | padding | 0px 12px | 0px |
| drawer | next | gap | 8px | normal |
| drawer | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | next | border-radius | 8px | 10px |
| drawer | next | cursor | default | pointer |
| drawer | next | box.x | 211 | 209.56 |
| drawer | next | box.y | 84 | 80 |
| drawer | next | box.width | 32 | 33.59 |
| drawer | next | box.height | 32 | 33.59 |
| drawer | nextIcon | cursor | default | pointer |
| drawer | nextIcon | box.x | 219 | 218.36 |
| drawer | nextIcon | box.y | 92 | 88.8 |
| drawer | grid | display | table | flex |
| drawer | grid | width | 231px | 235.156px |
| drawer | grid | height | 223.281px | 226.25px |
| drawer | grid | box.x | 12 | 8 |
| drawer | grid | box.y | 132 | 129.59 |
| drawer | grid | box.width | 231 | 235.16 |
| drawer | grid | box.height | 223.28 | 226.25 |
| drawer | weekday | width | 33px | 33.5938px |
| drawer | weekday | overflow | visible | hidden |
| drawer | weekday | box.x | 12 | 8 |
| drawer | weekday | box.y | 132 | 129.59 |
| drawer | week | width | 231px | 235.156px |
| drawer | week | height | 33px | 33.5938px |
| drawer | week | box.x | 12 | 8 |
| drawer | week | box.y | 158.28 | 155.88 |
| drawer | week | box.width | 231 | 235.16 |
| drawer | outsideDay | display | block | flex |
| drawer | outsideDay | width | 33px | 33.5938px |
| drawer | outsideDay | height | 33px | 33.5938px |
| drawer | outsideDay | gap | normal | 4px |
| drawer | outsideDay | border-radius | 0px | 8px |
| drawer | outsideDay | cursor | auto | pointer |
| drawer | outsideDay | box.x | 12 | 8 |
| drawer | outsideDay | box.y | 158.28 | 155.88 |
| drawer | day | display | block | flex |
| drawer | day | width | 33px | 33.5938px |
| drawer | day | height | 33px | 33.5938px |
| drawer | day | gap | normal | 4px |
| drawer | day | border-radius | 0px | 8px |
| drawer | day | cursor | auto | pointer |
| drawer | day | box.y | 199.28 | 197.47 |
| drawer | today | display | block | flex |
| drawer | today | width | 33px | 33.5938px |
| drawer | today | height | 33px | 33.5938px |
| drawer | today | gap | normal | 4px |
| drawer | today | font-weight | 400 | 600 |
| drawer | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawer | today | cursor | auto | pointer |
| drawer | today | box.x | 144 | 142.38 |
| drawer | today | box.y | 199.28 | 197.47 |
| drawer | picked | display | block | flex |
| drawer | picked | width | 33px | 33.5938px |
| drawer | picked | height | 33px | 33.5938px |
| drawer | picked | gap | normal | 4px |
| drawer | picked | color | rgb(250, 250, 250) | rgb(23, 23, 23) |
| drawer | picked | background-color | rgba(0, 0, 0, 0) | rgb(229, 229, 229) |
| drawer | picked | border-radius | 0px | 8px |
| drawer | picked | cursor | auto | pointer |
| drawer | picked | box.x | 45 | 41.59 |
| drawer | picked | box.y | 240.28 | 239.06 |
| drawer | separator | font-size | 16px | 14px |
| drawer | separator | line-height | 24px | 20px |
| drawer | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | separator | box.y | 383.28 | 379.84 |
| drawer | listGroup | height | 136px | 152px |
| drawer | listGroup | padding | 0px 8px | 8px |
| drawer | listGroup | font-size | 16px | 14px |
| drawer | listGroup | line-height | 24px | 20px |
| drawer | listGroup | box.y | 392.28 | 388.84 |
| drawer | listGroup | box.height | 136 | 152 |
| drawer | label | gap | normal | 8px |
| drawer | label | cursor | default | pointer |
| drawer | label | text-align | center | start |
| drawer | label | box.y | 392.28 | 396.84 |
| drawer | closedLabel | gap | normal | 8px |
| drawer | closedLabel | cursor | default | pointer |
| drawer | closedLabel | text-align | center | start |
| drawer | closedLabel | box.y | 545.28 | 565.84 |
| drawer | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawer | chevron | cursor | default | pointer |
| drawer | chevron | text-align | center | start |
| drawer | chevron | box.y | 400.28 | 404.84 |
| drawer | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawer | closedChevron | cursor | default | pointer |
| drawer | closedChevron | text-align | center | start |
| drawer | closedChevron | box.y | 553.28 | 573.84 |
| drawer | menu | box.y | 424.28 | 428.84 |
| drawer | item | padding | 8px | 6px 8px |
| drawer | item | cursor | default | pointer |
| drawer | item | text-align | left | start |
| drawer | item | box.y | 424.28 | 428.84 |
| drawer | box | cursor | default | pointer |
| drawer | box | text-align | left | start |
| drawer | box | box.y | 432.28 | 436.84 |
| drawer | boxCheck | cursor | default | pointer |
| drawer | boxCheck | text-align | left | start |
| drawer | boxCheck | box.y | 434.28 | 438.84 |
| drawer | offBox | cursor | default | pointer |
| drawer | offBox | text-align | left | start |
| drawer | offBox | box.y | 504.28 | 508.84 |
| drawer | footer | font-size | 16px | 14px |
| drawer | footer | line-height | 24px | 20px |
| drawer | newCalendar | padding | 8px | 6px 8px |
| drawer | newCalendar | cursor | default | pointer |
| drawer | newCalendar | text-align | left | start |
| drawer | newCalendarIcon | cursor | default | pointer |
| drawer | newCalendarIcon | text-align | left | start |
| drawer | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | padding | 0px | 4px 0px |
| drawer | sidebarTrigger | gap | 8px | normal |
| drawer | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer | sidebarTrigger | cursor | default | pointer |
| drawer | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | sidebarTriggerIcon | cursor | default | pointer |
| drawer | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawer | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawer | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawer | breadcrumbPage | width | 94px | 84.8438px |
| drawer | breadcrumbPage | box.width | 94 | 84.84 |
| drawer | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawer | caption | display | block | flex |
| drawer | caption | width | 98px | 235.156px |
| drawer | caption | height | 20px | 33.5938px |
| drawer | caption | padding | 0px | 0px 33.6px |
| drawer | caption | font-weight | 500 | 400 |
| drawer | caption | box.x | 78.5 | 8 |
| drawer | caption | box.y | 90 | 80 |
| drawer | caption | box.width | 98 | 235.16 |
| drawer | caption | box.height | 20 | 33.59 |
| drawer | captionLabel | display | block | flex |
| drawer | captionLabel | width | 98px | 39.7812px |
| drawer | captionLabel | height | 20px | 24px |
| drawer | captionLabel | gap | normal | 4px |
| drawer | captionLabel | border-radius | 0px | 8px |
| drawer | captionLabel | box.y | 90 | 84.8 |
| drawer | captionLabel | box.width | 98 | 39.78 |
| drawer | captionLabel | box.height | 20 | 24 |
| drawer | captionSelect | shown | no | yes |
| drawer day picked | calendar | width | 255px | 251.156px |
| drawer day picked | calendar | height | 295.281px | 291.844px |
| drawer day picked | calendar | padding | 12px | 8px |
| drawer day picked | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer day picked | calendar | overflow | visible | auto |
| drawer day picked | calendar | box.y | 71 | 17 |
| drawer day picked | calendar | box.width | 255 | 251.16 |
| drawer day picked | calendar | box.height | 295.28 | 291.84 |
| drawer day picked | previous | width | 32px | 33.5938px |
| drawer day picked | previous | height | 32px | 33.5938px |
| drawer day picked | previous | padding | 0px 12px | 0px |
| drawer day picked | previous | gap | 8px | normal |
| drawer day picked | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | previous | border-radius | 8px | 10px |
| drawer day picked | previous | cursor | default | pointer |
| drawer day picked | previous | box.x | 12 | 8 |
| drawer day picked | previous | box.y | 83 | 25 |
| drawer day picked | previous | box.width | 32 | 33.59 |
| drawer day picked | previous | box.height | 32 | 33.59 |
| drawer day picked | next | width | 32px | 33.5938px |
| drawer day picked | next | height | 32px | 33.5938px |
| drawer day picked | next | padding | 0px 12px | 0px |
| drawer day picked | next | gap | 8px | normal |
| drawer day picked | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer day picked | next | border-radius | 8px | 10px |
| drawer day picked | next | cursor | default | pointer |
| drawer day picked | next | box.x | 211 | 209.56 |
| drawer day picked | next | box.y | 83 | 25 |
| drawer day picked | next | box.width | 32 | 33.59 |
| drawer day picked | next | box.height | 32 | 33.59 |
| drawer day picked | grid | display | table | flex |
| drawer day picked | grid | width | 231px | 235.156px |
| drawer day picked | grid | height | 223.281px | 226.25px |
| drawer day picked | grid | box.x | 12 | 8 |
| drawer day picked | grid | box.y | 131 | 74.59 |
| drawer day picked | grid | box.width | 231 | 235.16 |
| drawer day picked | grid | box.height | 223.28 | 226.25 |
| drawer day picked | weekday | width | 33px | 33.5938px |
| drawer day picked | weekday | overflow | visible | hidden |
| drawer day picked | weekday | box.x | 12 | 8 |
| drawer day picked | weekday | box.y | 131 | 74.59 |
| drawer day picked | outsideDay | display | block | flex |
| drawer day picked | outsideDay | width | 33px | 33.5938px |
| drawer day picked | outsideDay | height | 33px | 33.5938px |
| drawer day picked | outsideDay | gap | normal | 4px |
| drawer day picked | outsideDay | border-radius | 0px | 8px |
| drawer day picked | outsideDay | cursor | auto | pointer |
| drawer day picked | outsideDay | box.x | 12 | 8 |
| drawer day picked | outsideDay | box.y | 157.28 | 100.88 |
| drawer day picked | day | display | block | flex |
| drawer day picked | day | width | 33px | 33.5938px |
| drawer day picked | day | height | 33px | 33.5938px |
| drawer day picked | day | gap | normal | 4px |
| drawer day picked | day | border-radius | 0px | 8px |
| drawer day picked | day | cursor | auto | pointer |
| drawer day picked | day | box.y | 198.28 | 142.47 |
| drawer day picked | today | display | block | flex |
| drawer day picked | today | width | 33px | 33.5938px |
| drawer day picked | today | height | 33px | 33.5938px |
| drawer day picked | today | gap | normal | 4px |
| drawer day picked | today | font-weight | 400 | 600 |
| drawer day picked | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawer day picked | today | cursor | auto | pointer |
| drawer day picked | today | box.x | 144 | 142.38 |
| drawer day picked | today | box.y | 198.28 | 142.47 |
| drawer day picked | picked | display | block | flex |
| drawer day picked | picked | width | 33px | 33.5938px |
| drawer day picked | picked | height | 33px | 33.5938px |
| drawer day picked | picked | gap | normal | 4px |
| drawer day picked | picked | border-radius | 0px | 8px |
| drawer day picked | picked | cursor | auto | pointer |
| drawer day picked | picked | box.x | 45 | 41.59 |
| drawer day picked | picked | box.y | 239.28 | 184.06 |
| drawer day picked | caption | display | block | flex |
| drawer day picked | caption | width | 98px | 235.156px |
| drawer day picked | caption | height | 20px | 33.5938px |
| drawer day picked | caption | padding | 0px | 0px 33.6px |
| drawer day picked | caption | font-weight | 500 | 400 |
| drawer day picked | caption | box.x | 78.5 | 8 |
| drawer day picked | caption | box.y | 89 | 25 |
| drawer day picked | caption | box.width | 98 | 235.16 |
| drawer day picked | caption | box.height | 20 | 33.59 |
| drawer day picked | captionLabel | display | block | flex |
| drawer day picked | captionLabel | width | 98px | 39.7812px |
| drawer day picked | captionLabel | height | 20px | 24px |
| drawer day picked | captionLabel | gap | normal | 4px |
| drawer day picked | captionLabel | border-radius | 0px | 8px |
| drawer day picked | captionLabel | box.y | 89 | 29.8 |
| drawer day picked | captionLabel | box.width | 98 | 39.78 |
| drawer day picked | captionLabel | box.height | 20 | 24 |
| drawer day picked | hoveredOrFocused | width | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | height | 33px | 33.5938px |
| drawer day picked | hoveredOrFocused | box.x | 78 | 75.19 |
| drawer day picked | hoveredOrFocused | box.y | 280.28 | 225.66 |
| drawer day picked | chosenDay | shown | no | yes |
| drawer day picked | captionSelect | shown | no | yes |
| drawer next month | calendar | width | 255px | 251.156px |
| drawer next month | calendar | height | 295.281px | 291.844px |
| drawer next month | calendar | padding | 12px | 8px |
| drawer next month | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawer next month | calendar | overflow | visible | auto |
| drawer next month | calendar | box.y | 71 | 72 |
| drawer next month | calendar | box.width | 255 | 251.16 |
| drawer next month | calendar | box.height | 295.28 | 291.84 |
| drawer next month | previous | width | 32px | 33.5938px |
| drawer next month | previous | height | 32px | 33.5938px |
| drawer next month | previous | padding | 0px 12px | 0px |
| drawer next month | previous | gap | 8px | normal |
| drawer next month | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | previous | border-radius | 8px | 10px |
| drawer next month | previous | cursor | default | pointer |
| drawer next month | previous | box.x | 12 | 8 |
| drawer next month | previous | box.y | 83 | 80 |
| drawer next month | previous | box.width | 32 | 33.59 |
| drawer next month | previous | box.height | 32 | 33.59 |
| drawer next month | next | width | 32px | 33.5938px |
| drawer next month | next | height | 32px | 33.5938px |
| drawer next month | next | padding | 0px 12px | 0px |
| drawer next month | next | gap | 8px | normal |
| drawer next month | next | background-color | rgba(64, 64, 64, 0.5) | rgba(38, 38, 38, 0.5) |
| drawer next month | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawer next month | next | border-radius | 8px | 10px |
| drawer next month | next | cursor | default | pointer |
| drawer next month | next | box.x | 211 | 209.56 |
| drawer next month | next | box.y | 83 | 80 |
| drawer next month | next | box.width | 32 | 33.59 |
| drawer next month | next | box.height | 32 | 33.59 |
| drawer next month | grid | display | table | flex |
| drawer next month | grid | width | 231px | 235.156px |
| drawer next month | grid | height | 223.281px | 226.25px |
| drawer next month | grid | box.x | 12 | 8 |
| drawer next month | grid | box.y | 131 | 129.59 |
| drawer next month | grid | box.width | 231 | 235.16 |
| drawer next month | grid | box.height | 223.28 | 226.25 |
| drawer next month | weekday | width | 33px | 33.5938px |
| drawer next month | weekday | overflow | visible | hidden |
| drawer next month | weekday | box.x | 12 | 8 |
| drawer next month | weekday | box.y | 131 | 129.59 |
| drawer next month | caption | display | block | flex |
| drawer next month | caption | width | 113px | 235.156px |
| drawer next month | caption | height | 20px | 33.5938px |
| drawer next month | caption | padding | 0px | 0px 33.6px |
| drawer next month | caption | font-weight | 500 | 400 |
| drawer next month | caption | box.x | 71 | 8 |
| drawer next month | caption | box.y | 89 | 80 |
| drawer next month | caption | box.width | 113 | 235.16 |
| drawer next month | caption | box.height | 20 | 33.59 |
| drawer next month | captionLabel | display | block | flex |
| drawer next month | captionLabel | width | 113px | 42.9062px |
| drawer next month | captionLabel | height | 20px | 24px |
| drawer next month | captionLabel | gap | normal | 4px |
| drawer next month | captionLabel | border-radius | 0px | 8px |
| drawer next month | captionLabel | box.x | 71 | 76.55 |
| drawer next month | captionLabel | box.y | 89 | 84.8 |
| drawer next month | captionLabel | box.width | 113 | 42.91 |
| drawer next month | captionLabel | box.height | 20 | 24 |
| drawer next month | captionSelect | shown | no | yes |
| drawerUserMenu | menu | value | {"x":8,"y":60,"width":271,"height":242.5} | {"x":8,"y":60,"width":224,"height":222.5} |
| drawerUserMenu | bottomFromTriggerBottom | value | 247 | 227 |
| drawerUserMenu | endFromTriggerEnd | value | 0 | -47 |
| drawerUserMenu | items | value | ["shadcnm@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] | ["AMAlex Morganalex@example.com","Upgrade to Pro","Account","Billing","Notifications","Log out"] |
| drawerUserMenu | roles | value | ["separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] | ["group","separator","group","menuitem","separator","group","menuitem","menuitem","menuitem","separator","menuitem"] |
| drawerUserMenu | focus | value | div role=menu[dropdown-menu-content] "shadcnm@example.comUpgrade to ProAccount" | div role=menu[dropdown-menu-content] "AMAlex Morganalex@example.comUpgrade to " |
| drawerUserMenu | afterArrowDown | value | div role=menuitem[dropdown-menu-item] "Upgrade to Pro" | button role=menuitem[dropdown-menu-item] "Upgrade to Pro" |
| drawerUserMenu | afterSecondArrowDown | value | div role=menuitem[dropdown-menu-item] "Account" | button role=menuitem[dropdown-menu-item] "Account" |
| drawerUserMenu | itemFocus | value | {"background-color":"rgb(64, 64, 64)","color":"rgb(250, 250, 250)","outline":"none"} | {"background-color":"rgb(38, 38, 38)","color":"rgb(250, 250, 250)","outline":"rgb(115, 115, 115) solid 2px"} |
| drawerUserMenu | afterEscape | value | button[dropdown-menu-trigger] "shadcnm@example.com" | button[sidebar-menu-button] "AMAlex Morganalex@example.com" |
| drawerUserMenu | wrapper | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | inner | shown | no | yes |
| drawerUserMenu | header | font-size | 16px | 14px |
| drawerUserMenu | header | line-height | 24px | 20px |
| drawerUserMenu | user | padding | 8px | 6px 8px |
| drawerUserMenu | user | cursor | default | pointer |
| drawerUserMenu | user | text-align | left | start |
| drawerUserMenu | userAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | userAvatar | cursor | default | pointer |
| drawerUserMenu | userAvatar | overflow | hidden | visible |
| drawerUserMenu | userAvatar | text-align | left | start |
| drawerUserMenu | userAvatarText | shown | no | yes |
| drawerUserMenu | userText | cursor | default | pointer |
| drawerUserMenu | userText | text-align | left | start |
| drawerUserMenu | userName | cursor | default | pointer |
| drawerUserMenu | userName | text-align | left | start |
| drawerUserMenu | userEmail | cursor | default | pointer |
| drawerUserMenu | userEmail | text-align | left | start |
| drawerUserMenu | userChevron | cursor | default | pointer |
| drawerUserMenu | userChevron | text-align | left | start |
| drawerUserMenu | content | font-size | 16px | 14px |
| drawerUserMenu | content | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | height | 311.281px | 307.844px |
| drawerUserMenu | pickerGroup | font-size | 16px | 14px |
| drawerUserMenu | pickerGroup | line-height | 24px | 20px |
| drawerUserMenu | pickerGroup | box.y | 63 | 9 |
| drawerUserMenu | pickerGroup | box.height | 311.28 | 307.84 |
| drawerUserMenu | calendar | width | 255px | 251.156px |
| drawerUserMenu | calendar | height | 295.281px | 291.844px |
| drawerUserMenu | calendar | padding | 12px | 8px |
| drawerUserMenu | calendar | background-color | rgb(10, 10, 10) | rgba(0, 0, 0, 0) |
| drawerUserMenu | calendar | overflow | visible | auto |
| drawerUserMenu | calendar | box.y | 71 | 17 |
| drawerUserMenu | calendar | box.width | 255 | 251.16 |
| drawerUserMenu | calendar | box.height | 295.28 | 291.84 |
| drawerUserMenu | previous | width | 32px | 33.5938px |
| drawerUserMenu | previous | height | 32px | 33.5938px |
| drawerUserMenu | previous | padding | 0px 12px | 0px |
| drawerUserMenu | previous | gap | 8px | normal |
| drawerUserMenu | previous | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | previous | border-radius | 8px | 10px |
| drawerUserMenu | previous | cursor | default | pointer |
| drawerUserMenu | previous | box.x | 12 | 8 |
| drawerUserMenu | previous | box.y | 83 | 25 |
| drawerUserMenu | previous | box.width | 32 | 33.59 |
| drawerUserMenu | previous | box.height | 32 | 33.59 |
| drawerUserMenu | previousIcon | cursor | default | pointer |
| drawerUserMenu | previousIcon | box.x | 20 | 16.8 |
| drawerUserMenu | previousIcon | box.y | 91 | 33.8 |
| drawerUserMenu | next | width | 32px | 33.5938px |
| drawerUserMenu | next | height | 32px | 33.5938px |
| drawerUserMenu | next | padding | 0px 12px | 0px |
| drawerUserMenu | next | gap | 8px | normal |
| drawerUserMenu | next | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | next | border-radius | 8px | 10px |
| drawerUserMenu | next | cursor | default | pointer |
| drawerUserMenu | next | box.x | 211 | 209.56 |
| drawerUserMenu | next | box.y | 83 | 25 |
| drawerUserMenu | next | box.width | 32 | 33.59 |
| drawerUserMenu | next | box.height | 32 | 33.59 |
| drawerUserMenu | nextIcon | cursor | default | pointer |
| drawerUserMenu | nextIcon | box.x | 219 | 218.36 |
| drawerUserMenu | nextIcon | box.y | 91 | 33.8 |
| drawerUserMenu | grid | display | table | flex |
| drawerUserMenu | grid | width | 231px | 235.156px |
| drawerUserMenu | grid | height | 223.281px | 226.25px |
| drawerUserMenu | grid | box.x | 12 | 8 |
| drawerUserMenu | grid | box.y | 131 | 74.59 |
| drawerUserMenu | grid | box.width | 231 | 235.16 |
| drawerUserMenu | grid | box.height | 223.28 | 226.25 |
| drawerUserMenu | weekday | width | 33px | 33.5938px |
| drawerUserMenu | weekday | overflow | visible | hidden |
| drawerUserMenu | weekday | box.x | 12 | 8 |
| drawerUserMenu | weekday | box.y | 131 | 74.59 |
| drawerUserMenu | week | width | 231px | 235.156px |
| drawerUserMenu | week | height | 33px | 33.5938px |
| drawerUserMenu | week | box.x | 12 | 8 |
| drawerUserMenu | week | box.y | 157.28 | 100.88 |
| drawerUserMenu | week | box.width | 231 | 235.16 |
| drawerUserMenu | outsideDay | display | block | flex |
| drawerUserMenu | outsideDay | width | 33px | 33.5938px |
| drawerUserMenu | outsideDay | height | 33px | 33.5938px |
| drawerUserMenu | outsideDay | gap | normal | 4px |
| drawerUserMenu | outsideDay | border-radius | 0px | 8px |
| drawerUserMenu | outsideDay | cursor | auto | pointer |
| drawerUserMenu | outsideDay | box.x | 12 | 8 |
| drawerUserMenu | outsideDay | box.y | 157.28 | 100.88 |
| drawerUserMenu | day | display | block | flex |
| drawerUserMenu | day | width | 33px | 33.5938px |
| drawerUserMenu | day | height | 33px | 33.5938px |
| drawerUserMenu | day | gap | normal | 4px |
| drawerUserMenu | day | border-radius | 0px | 8px |
| drawerUserMenu | day | cursor | auto | pointer |
| drawerUserMenu | day | box.y | 198.28 | 142.47 |
| drawerUserMenu | today | display | block | flex |
| drawerUserMenu | today | width | 33px | 33.5938px |
| drawerUserMenu | today | height | 33px | 33.5938px |
| drawerUserMenu | today | gap | normal | 4px |
| drawerUserMenu | today | font-weight | 400 | 600 |
| drawerUserMenu | today | background-color | rgb(20, 71, 230) | rgb(38, 38, 38) |
| drawerUserMenu | today | cursor | auto | pointer |
| drawerUserMenu | today | box.x | 144 | 142.38 |
| drawerUserMenu | today | box.y | 198.28 | 142.47 |
| drawerUserMenu | picked | display | block | flex |
| drawerUserMenu | picked | width | 33px | 33.5938px |
| drawerUserMenu | picked | height | 33px | 33.5938px |
| drawerUserMenu | picked | gap | normal | 4px |
| drawerUserMenu | picked | border-radius | 0px | 8px |
| drawerUserMenu | picked | cursor | auto | pointer |
| drawerUserMenu | picked | box.x | 45 | 41.59 |
| drawerUserMenu | picked | box.y | 239.28 | 184.06 |
| drawerUserMenu | separator | font-size | 16px | 14px |
| drawerUserMenu | separator | line-height | 24px | 20px |
| drawerUserMenu | separator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | separator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | separator | box.y | 382.28 | 324.84 |
| drawerUserMenu | listGroup | height | 136px | 152px |
| drawerUserMenu | listGroup | padding | 0px 8px | 8px |
| drawerUserMenu | listGroup | font-size | 16px | 14px |
| drawerUserMenu | listGroup | line-height | 24px | 20px |
| drawerUserMenu | listGroup | box.y | 391.28 | 333.84 |
| drawerUserMenu | listGroup | box.height | 136 | 152 |
| drawerUserMenu | label | gap | normal | 8px |
| drawerUserMenu | label | cursor | default | pointer |
| drawerUserMenu | label | text-align | center | start |
| drawerUserMenu | label | box.y | 391.28 | 341.84 |
| drawerUserMenu | closedLabel | gap | normal | 8px |
| drawerUserMenu | closedLabel | cursor | default | pointer |
| drawerUserMenu | closedLabel | text-align | center | start |
| drawerUserMenu | closedLabel | box.y | 544.28 | 510.84 |
| drawerUserMenu | chevron | margin | 0px 0px 0px 147px | 0px 0px 0px 144.625px |
| drawerUserMenu | chevron | cursor | default | pointer |
| drawerUserMenu | chevron | text-align | center | start |
| drawerUserMenu | chevron | box.y | 399.28 | 349.84 |
| drawerUserMenu | closedChevron | margin | 0px 0px 0px 174px | 0px 0px 0px 173.422px |
| drawerUserMenu | closedChevron | cursor | default | pointer |
| drawerUserMenu | closedChevron | text-align | center | start |
| drawerUserMenu | closedChevron | box.y | 552.28 | 518.84 |
| drawerUserMenu | menu | box.y | 423.28 | 373.84 |
| drawerUserMenu | item | padding | 8px | 6px 8px |
| drawerUserMenu | item | cursor | default | pointer |
| drawerUserMenu | item | text-align | left | start |
| drawerUserMenu | item | box.y | 423.28 | 373.84 |
| drawerUserMenu | box | cursor | default | pointer |
| drawerUserMenu | box | text-align | left | start |
| drawerUserMenu | box | box.y | 431.28 | 381.84 |
| drawerUserMenu | boxCheck | cursor | default | pointer |
| drawerUserMenu | boxCheck | text-align | left | start |
| drawerUserMenu | boxCheck | box.y | 433.28 | 383.84 |
| drawerUserMenu | offBox | cursor | default | pointer |
| drawerUserMenu | offBox | text-align | left | start |
| drawerUserMenu | offBox | box.y | 503.28 | 453.84 |
| drawerUserMenu | footer | font-size | 16px | 14px |
| drawerUserMenu | footer | line-height | 24px | 20px |
| drawerUserMenu | newCalendar | padding | 8px | 6px 8px |
| drawerUserMenu | newCalendar | cursor | default | pointer |
| drawerUserMenu | newCalendar | text-align | left | start |
| drawerUserMenu | newCalendarIcon | cursor | default | pointer |
| drawerUserMenu | newCalendarIcon | text-align | left | start |
| drawerUserMenu | inset | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | insetHeader | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | padding | 0px | 4px 0px |
| drawerUserMenu | sidebarTrigger | gap | 8px | normal |
| drawerUserMenu | sidebarTrigger | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTrigger | border-top | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-right | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-bottom | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | border-left | none | 1px solid rgba(0, 0, 0, 0) |
| drawerUserMenu | sidebarTrigger | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | sidebarTriggerIcon | cursor | default | pointer |
| drawerUserMenu | sidebarTriggerIcon | icon | 69ebb62c | 778029c7 |
| drawerUserMenu | headerSeparator | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | headerSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | headerSeparator | border-left | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | breadcrumbPage | width | 94px | 84.8438px |
| drawerUserMenu | breadcrumbPage | box.width | 94 | 84.84 |
| drawerUserMenu | body | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | tile | color | rgb(255, 255, 255) | rgb(250, 250, 250) |
| drawerUserMenu | dropdown | display | block | flex |
| drawerUserMenu | dropdown | width | 271px | 224px |
| drawerUserMenu | dropdown | height | 242.5px | 222.5px |
| drawerUserMenu | dropdown | margin | 0px | 4px 5px 5px 0px |
| drawerUserMenu | dropdown | font-size | 16px | 14px |
| drawerUserMenu | dropdown | line-height | 24px | 20px |
| drawerUserMenu | dropdown | border-top | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-right | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-bottom | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | border-left | 1px solid rgba(245, 255, 255, 0.1) | 1px solid rgba(245, 245, 245, 0.1) |
| drawerUserMenu | dropdown | box-shadow | rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px | rgba(0, 0, 0, 0.1) 0px 4px 6px -1px, rgba(0, 0, 0, 0.1) 0px 2px 4px -2px |
| drawerUserMenu | dropdown | position | static | fixed |
| drawerUserMenu | dropdown | top | auto | 0px |
| drawerUserMenu | dropdown | box.width | 271 | 224 |
| drawerUserMenu | dropdown | box.height | 242.5 | 222.5 |
| drawerUserMenu | dropdownLabel | display | block | flex |
| drawerUserMenu | dropdownLabel | width | 261px | 214px |
| drawerUserMenu | dropdownLabel | padding | 0px | 6px 4px |
| drawerUserMenu | dropdownLabel | gap | normal | 8px |
| drawerUserMenu | dropdownLabel | box.width | 261 | 214 |
| drawerUserMenu | dropdownAvatar | border-radius | 10px | 9999px |
| drawerUserMenu | dropdownAvatar | overflow | hidden | visible |
| drawerUserMenu | dropdownAvatar | text-align | left | start |
| drawerUserMenu | dropdownItem | width | 261px | 214px |
| drawerUserMenu | dropdownItem | height | 32px | 28px |
| drawerUserMenu | dropdownItem | padding | 6px 8px | 4px 6px |
| drawerUserMenu | dropdownItem | gap | 8px | 6px |
| drawerUserMenu | dropdownItem | border-radius | 6px | 8px |
| drawerUserMenu | dropdownItem | box.width | 261 | 214 |
| drawerUserMenu | dropdownItem | box.height | 32 | 28 |
| drawerUserMenu | dropdownIcon | color | rgb(161, 161, 161) | rgb(250, 250, 250) |
| drawerUserMenu | dropdownIcon | box.x | 21 | 19 |
| drawerUserMenu | dropdownIcon | box.y | 127.5 | 125.5 |
| drawerUserMenu | dropdownSeparator | width | 269px | 222px |
| drawerUserMenu | dropdownSeparator | font-size | 16px | 14px |
| drawerUserMenu | dropdownSeparator | line-height | 24px | 20px |
| drawerUserMenu | dropdownSeparator | background-color | rgba(245, 255, 255, 0.1) | rgba(0, 0, 0, 0) |
| drawerUserMenu | dropdownSeparator | border-top | none | 1px solid rgba(245, 255, 255, 0.1) |
| drawerUserMenu | dropdownSeparator | box.width | 269 | 222 |
| drawerUserMenu | caption | display | block | flex |
| drawerUserMenu | caption | width | 98px | 235.156px |
| drawerUserMenu | caption | height | 20px | 33.5938px |
| drawerUserMenu | caption | padding | 0px | 0px 33.6px |
| drawerUserMenu | caption | font-weight | 500 | 400 |
| drawerUserMenu | caption | box.x | 78.5 | 8 |
| drawerUserMenu | caption | box.y | 89 | 25 |
| drawerUserMenu | caption | box.width | 98 | 235.16 |
| drawerUserMenu | caption | box.height | 20 | 33.59 |
| drawerUserMenu | captionLabel | display | block | flex |
| drawerUserMenu | captionLabel | width | 98px | 39.7812px |
| drawerUserMenu | captionLabel | height | 20px | 24px |
| drawerUserMenu | captionLabel | gap | normal | 4px |
| drawerUserMenu | captionLabel | border-radius | 0px | 8px |
| drawerUserMenu | captionLabel | box.y | 89 | 29.8 |
| drawerUserMenu | captionLabel | box.width | 98 | 39.78 |
| drawerUserMenu | captionLabel | box.height | 20 | 24 |
| drawerUserMenu | captionSelect | shown | no | yes |
