# Message Scroller beside shadcn's, before and after #1539

Captured 2026-12-23T17:02:19.572Z in Chromium 156.0.8078.4, headless. shadcn's build: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: fd40eca29. After: bae1ba451.

## Shared parts beside Nova

Reference: https://ui.shadcn.com/preview/base/message-scroller-example?preset=b0. RemixCN: the Keeping Context Visible demo.

| What | Size and theme | shadcn Nova | Before | After |
| --- | --- | --- | --- | --- |
| Card: radius | all | 14px | 14px | 14px |
| Card: fill | desktop light, mobile light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Card: fill | desktop dark, mobile dark | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Transcript: gap | all | 24px | 32px | 24px |
| Transcript: padding | all | 16px | 16px | 16px |
| Jump button: size | all | 28 × 28 | 28 × 28 | 28 × 28 |
| Jump button: radius | all | 8px | 8px | 8px |
| Jump button: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Jump button: border | desktop dark, mobile dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(245, 255, 255) at 10% | 1px rgb(245, 255, 255) at 10% |
| Jump button: fill | desktop light, mobile light | rgb(255, 255, 255) | rgb(255, 255, 255) | rgb(255, 255, 255) |
| Jump button: fill | desktop dark, mobile dark | rgb(10, 10, 10) | rgb(10, 10, 10) | rgb(10, 10, 10) |
| Jump button: shadow | all | none | none | none |
| Jump button: cursor | all | default | default | default |
| Card footer: padding | all | 16px | 16px | 16px |
| Card footer: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Card footer: border | desktop dark, mobile dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(245, 255, 255) at 10% | 1px rgb(245, 255, 255) at 10% |
| Card footer: fill | desktop light, mobile light | rgb(245, 245, 245) at 50% | rgb(245, 245, 245) at 50% | rgb(245, 245, 245) at 50% |
| Card footer: fill | desktop dark, mobile dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| Composer: radius | all | 10px | 10px | 10px |
| Composer: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Composer: border | desktop dark, mobile dark | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Composer: fill | desktop light, mobile light | transparent | transparent | transparent |
| Composer: fill | desktop dark, mobile dark | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| Composer: shadow | all | none | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px | rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| Composer addon: gap | all | 8px | 8px | 8px |
| Send: size | all | 32 × 32 | 32 × 32 | 32 × 32 |
| Send: radius | all | 10px | 10px | 10px |
| Send: border | all | 1px transparent | 1px transparent | 1px transparent |
| Send: fill | desktop light, mobile light | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Send: fill | desktop dark, mobile dark | rgb(229, 229, 229) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| Send: color | desktop light, mobile light | rgb(250, 250, 250) | rgb(250, 250, 250) | rgb(250, 250, 250) |
| Send: color | desktop dark, mobile dark | rgb(23, 23, 23) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| Send: shadow | all | none | none | none |
| Send: cursor | all | default | default | default |

## The demos' controls

Reference: https://ui.shadcn.com/docs/components/base/message-scroller, which draws them in Rhea. Presses land on the middle and just inside each edge: 1px, and 2px on the tabs, which share edges.

| What | Size and theme | shadcn docs | Before | After |
| --- | --- | --- | --- | --- |
| Add files, Lead preview: size | all | 32 × 32 | 28 × 28 | 32 × 32 |
| Add files, Lead preview: radius | all | 18px | 8px | 10px |
| Add files, Lead preview: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Add files, Lead preview: border | desktop dark, mobile dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Add files, Lead preview: cursor | all | default | default | default |
| Add files, Lead preview: presses that reach it | all | 5 of 5 | 5 of 5 | 5 of 5 |
| Add files, Keeping Context Visible: size | all | 32 × 32 | 28 × 28 | 32 × 32 |
| Add files, Keeping Context Visible: radius | all | 18px | 8px | 10px |
| Add files, Keeping Context Visible: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Add files, Keeping Context Visible: border | desktop dark, mobile dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Add files, Keeping Context Visible: cursor | all | default | default | default |
| Add files, Keeping Context Visible: presses that reach it | all | 5 of 5 | 5 of 5 | 5 of 5 |
| Add files, Following the Live Edge: size | all | 32 × 32 | 28 × 28 | 32 × 32 |
| Add files, Following the Live Edge: radius | all | 18px | 8px | 10px |
| Add files, Following the Live Edge: border | desktop light, mobile light | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) | 1px rgb(229, 229, 229) |
| Add files, Following the Live Edge: border | desktop dark, mobile dark | 1px rgb(245, 255, 255) at 10% | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Add files, Following the Live Edge: cursor | all | default | default | default |
| Add files, Following the Live Edge: presses that reach it | all | 5 of 5 | 5 of 5 | 5 of 5 |
| Add files, Following the Live Edge: its menu | desktop light, desktop dark | click: 4 items, Enter: 4 items, Space: 4 items. Escape gives focus back | click: 4 items, Enter: 4 items, Space: 4 items. Escape gives focus back | click: 4 items, Enter: 4 items, Space: 4 items. Escape gives focus back |
| Add files, Following the Live Edge: its menu | mobile light, mobile dark | tap: 4 items, Enter: 4 items, Space: 4 items. Escape gives focus back | tap: 4 items, Enter: 4 items, Space: 4 items. Escape gives focus back | tap: 4 items, Enter: 4 items, Space: 4 items. Escape gives focus back |
| Tab start: size | desktop light, desktop dark | 112.66 × 25 | 101.94 × 25 | 114.66 × 25 |
| Tab start: size | mobile light, mobile dark | 84 × 25 | 76.61 × 25 | 89.33 × 25 |
| Tab start: radius | all | 18px | 8px | 8px |
| Tab start: border | all | 1px transparent | 1px transparent | 1px transparent |
| Tab start: cursor | all | default | default | default |
| Tab end: size | desktop light, desktop dark | 112.67 × 25 | 98.08 × 25 | 114.67 × 25 |
| Tab end: size | mobile light, mobile dark | 84 × 25 | 72.75 × 25 | 89.34 × 25 |
| Tab end: radius | all | 18px | 8px | 8px |
| Tab end: border | all | 1px transparent | 1px transparent | 1px transparent |
| Tab end: cursor | all | default | default | default |
| Tab last-anchor: size | desktop light, desktop dark | 112.67 × 25 | 143.98 × 25 | 114.67 × 25 |
| Tab last-anchor: size | mobile light, mobile dark | 94 × 25 | 118.64 × 25 | 89.33 × 25 |
| Tab last-anchor: radius | all | 18px | 8px | 8px |
| Tab last-anchor: border | desktop light, mobile light | 1px transparent | 1px transparent | 1px transparent |
| Tab last-anchor: border | desktop dark, mobile dark | 1px transparent | 1px rgb(255, 255, 255) at 15% | 1px rgb(255, 255, 255) at 15% |
| Tab last-anchor: cursor | all | default | default | default |
| Tab end: presses that reach it | all | 5 of 5 | 5 of 5 | 5 of 5 |
| Tab end: selected by a press | all | true | true | true |
| Outline button: size | all | 36 × 36 | 36 × 36 | 36 × 36 |
| Outline button: radius | all | 8px | 8px | 8px |
| Outline button: border | all | none | 1px transparent | 1px transparent |
| Outline button: cursor | all | default | pointer | default |

## Tab order and focus

| What | Size and theme | shadcn docs | Before | After |
| --- | --- | --- | --- | --- |
| Anchoring Turns: Tab stops | all | Anchor user messages → Send Message | Reset anchored turns → Anchor user messages → Send Message | Reset anchored turns → Anchor user messages → Send Message |
| Group Chat: Tab stops | all | transcript → Add Rocky | Reset conversation → transcript → Add Rocky | Reset conversation → transcript → Add Rocky |
| Keeping Context Visible: where it opens | desktop light, desktop dark | 31px above the end, jump button on | at the end, jump button off | at the end, jump button off |
| Keeping Context Visible: where it opens | mobile light, mobile dark | 144px above the end, jump button on | at the end, jump button off | at the end, jump button off |
| Keeping Context Visible: Tab stops | all | Reset context example → transcript → Scroll to end → Add files → input → Send | Reset context example → transcript → Add files → Previous context peek → Send | Reset context example → transcript → Add files → Previous context peek → Send |
| Following the Live Edge: Tab stops | all | Add files → Send | Reset stream → Add files → Send | Reset stream → Add files → Send |
| Opening Saved Threads: where it opens | desktop light, desktop dark | at the end, jump button off | 99px above the end, jump button on | 91px above the end, jump button on |
| Opening Saved Threads: where it opens | mobile light, mobile dark | 59px above the end, jump button on | 168px above the end, jump button on | 160px above the end, jump button on |
| Opening Saved Threads: Tab stops | desktop light, desktop dark | transcript → last-anchor | transcript → Scroll to end → last-anchor | transcript → Scroll to end → last-anchor |
| Opening Saved Threads: Tab stops | mobile light, mobile dark | transcript → Scroll to end → last-anchor | transcript → Scroll to end → last-anchor | transcript → Scroll to end → last-anchor |
| Loading Earlier Messages: Tab stops | all | transcript → Load History | Reset loaded messages → transcript → Load History | Reset loaded messages → transcript → Load History |
| Animating New Messages: Tab stops | all | Animation preset → Send Message | Reset animated messages → Animation preset → Send Message | Reset animated messages → Animation preset → Send Message |
| Tracking the Reader's Position: Tab stops | all | transcript → Open transcript outline | transcript → Open transcript outline → Review the incident handoff and  → What was the customer impact? → What actions are open? → Give me the follow-up checklist. | transcript → Open transcript outline → Review the incident handoff and  → What was the customer impact? → What actions are open? → Give me the follow-up checklist. |
| Reset with nothing to reset | all | takes no focus, so no tooltip | takes focus, and its tooltip shows | takes focus, and its tooltip shows |
| Reset pressed with Enter | all | focus on the page, then Tab to Add files | focus on Reset stream, then Tab to Add files | focus on Reset stream, then Tab to Add files |
| Outline from the keyboard | desktop light, desktop dark | Tab leaves it, so no question can be reached | Tab to “Review the incident handoff and ”, and Enter scrolls the transcript -641px | Tab to “Review the incident handoff and ”, and Enter scrolls the transcript -585px |
| Outline from the keyboard | mobile light, mobile dark | Tab leaves it, so no question can be reached | Tab to “Review the incident handoff and ”, and Enter scrolls the transcript -823px | Tab to “Review the incident handoff and ”, and Enter scrolls the transcript -767px |

## In forced colors

| What | Size and theme | shadcn docs | Before | After |
| --- | --- | --- | --- | --- |
| Add files | desktop light, mobile light | 32 × 32, border 1px rgb(0, 0, 0) | 28 × 28, border 1px rgb(0, 0, 0) | 32 × 32, border 1px rgb(0, 0, 0) |
| Add files | desktop dark, mobile dark | 32 × 32, border 1px rgb(255, 255, 255) | 28 × 28, border 1px rgb(255, 255, 255) | 32 × 32, border 1px rgb(255, 255, 255) |
| Send | desktop light, mobile light | 32 × 32, border 1px rgb(0, 0, 0) | 32 × 32, border 1px rgb(0, 0, 0) | 32 × 32, border 1px rgb(0, 0, 0) |
| Send | desktop dark, mobile dark | 32 × 32, border 1px rgb(255, 255, 255) | 32 × 32, border 1px rgb(255, 255, 255) | 32 × 32, border 1px rgb(255, 255, 255) |
