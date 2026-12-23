# shadcn's control states, before and after #1487

Captured 2026-12-23T05:25:04.979Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: 332eb139f. After: 9c9585619.

## Changed, and the same as shadcn now

| Part and state | Width and theme | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| button: default, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: default, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: default, invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| button: default, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: default, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: default, invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| button: default, invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| button: default, invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: default, disabled, rest | all | cursor | default | not-allowed | default |
| button: default, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: default, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: outline, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: outline, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: outline, invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| button: outline, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: outline, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: outline, invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| button: outline, invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| button: outline, invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: outline, disabled, rest | all | cursor | default | not-allowed | default |
| button: outline, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: outline, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: destructive, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: destructive, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: destructive, invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| button: destructive, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: destructive, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: destructive, invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| button: destructive, invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| button: destructive, invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: destructive, disabled, rest | all | cursor | default | not-allowed | default |
| button: destructive, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| button: destructive, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| button: default, invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| button: default, invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| button: default, invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| button: default, invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| button: outline, invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| button: outline, invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| button: outline, invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| button: outline, invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| button: destructive, invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| button: destructive, invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| button: destructive, invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| button: destructive, invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| input: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| input: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| input: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| input: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| input: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input: Disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| input: Disabled, rest | all | cursor | default | not-allowed | default |
| input: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| input: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| input: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| input: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| input: Disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| textarea: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| textarea: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| textarea: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| textarea: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| textarea: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| textarea: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| textarea: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| textarea: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| textarea: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| textarea: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| textarea: Disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| textarea: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| textarea: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| textarea: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| textarea: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| textarea: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| textarea: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| textarea: Disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| checkbox: Basic, rest | all | duration | 0.15s | 0.1s | 0.15s |
| checkbox: Basic, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| checkbox: Basic, focus | all | duration | 0.15s | 0.1s | 0.15s |
| checkbox: Basic, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| checkbox: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| checkbox: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| checkbox: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| checkbox: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| checkbox: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| checkbox: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| checkbox: Invalid, checked | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| checkbox: Invalid, checked | all | duration | 0.15s | 0.1s | 0.15s |
| checkbox: Invalid, checked | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| checkbox: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| checkbox: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| checkbox: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| checkbox: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| checkbox: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| checkbox: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| checkbox: Invalid, checked | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| checkbox: Invalid, checked | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| radio-group: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| radio-group: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| radio-group: Invalid, checked | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| radio-group: Disabled, rest | all | cursor | default | not-allowed | default |
| radio-group: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| radio-group: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| radio-group: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| radio-group: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| radio-group: Invalid, checked | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| radio-group: Invalid, checked | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| switch: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| switch: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| switch: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| switch: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| switch: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| switch: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| switch: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| switch: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| switch: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| switch: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| switch: Invalid, checked | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| switch: Invalid, checked | all | duration | 0.15s | 0.1s | 0.15s |
| switch: Invalid, checked | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| switch: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| switch: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| switch: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| switch: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| switch: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| switch: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| switch: Invalid, checked | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| switch: Invalid, checked | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| select: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| select: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| select: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| select: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| select: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| select: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| select: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| select: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| select: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| select: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| select: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| select: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| select: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| select: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| select: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| select: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| native-select: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| native-select: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| native-select: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| native-select: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| native-select: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| native-select: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| native-select: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| native-select: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| native-select: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| native-select: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| native-select: Disabled, rest | all | cursor | default | not-allowed | default |
| native-select: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| native-select: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| native-select: Invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| native-select: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| native-select: Invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| native-select: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| combobox: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| combobox: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| combobox: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| combobox: Disabled, rest | all | opacity | 0.5 | 1 | 0.5 |
| combobox: Disabled, rest | all | cursor | default | not-allowed | default |
| combobox: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Chips, invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| combobox: Chips, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Chips, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Chips, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| combobox: Chips, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| combobox: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| combobox: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| combobox: Disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| combobox: Chips, invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| combobox: Chips, invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| input-group: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Rest, focus | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Rest, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| input-group: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| input-group: Invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| input-group: Disabled, rest | all | opacity | 0.5 | 1 | 0.5 |
| input-group: Disabled, rest | all | cursor | default | not-allowed | default |
| input-group: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled, control, rest | all | opacity | 0.25 | 0.5 | 0.25 |
| input-group: Disabled, control, rest | all | cursor | default | not-allowed | default |
| input-group: Disabled, control, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled, control, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled textarea, group, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| input-group: Disabled textarea, group, rest | all | opacity | 0.5 | 1 | 0.5 |
| input-group: Disabled textarea, group, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled textarea, group, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled textarea, control, rest | all | opacity | 0.25 | 0.5 | 0.25 |
| input-group: Disabled textarea, control, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled textarea, control, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled button, group, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled button, group, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled button, control, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled button, control, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Disabled button, button, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-group: Disabled button, button, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| input-group: Invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| input-group: Invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| input-group: Disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| input-group: Disabled textarea, group, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| input-otp: Invalid, slot, rest | all | duration | 0.15s | 0.1s | 0.15s |
| input-otp: Invalid, slot, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| toggle: Outline, rest | all | duration | 0.15s | 0.1s | 0.15s |
| toggle: Outline, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| toggle: Outline, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| toggle: Outline, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| toggle: Outline, invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| toggle: Outline, invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| toggle: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| toggle: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| tabs: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| tabs: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| tabs: Disabled, rest | all | cursor | default | not-allowed | default |
| tabs: Disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| tabs: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| accordion: Disabled, rest | all | cursor | default | not-allowed | default |
| badge: Rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| badge: Rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| badge: Invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| badge: Invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| calendar: Booked day, rest | all | cursor | default | not-allowed | default |
| calendar: Booked day, rest | all | duration | 0.15s | 0.1s | 0.15s |
| calendar: Booked day, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| field: Input, rest, rest | all | duration | 0.15s | 0.1s | 0.15s |
| field: Input, rest, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| field: Input, invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| field: Input, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| field: Input, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| field: Input, invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| field: Input, invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| field: Input, invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| field: Input, disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| field: Input, disabled, rest | all | cursor | default | not-allowed | default |
| field: Input, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| field: Input, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| field: Input, invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| field: Input, invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| field: Input, invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| field: Input, invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| field: Input, disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| label: Input, disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| label: Input, disabled, rest | all | cursor | default | not-allowed | default |
| label: Input, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| label: Input, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| label: Input, disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| spinner: Input Group, disabled, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | rgb(229, 229, 229) at 50% |
| spinner: Input Group, disabled, rest | all | opacity | 0.5 | 1 | 0.5 |
| spinner: Input Group, disabled, rest | all | cursor | default | not-allowed | default |
| spinner: Input Group, disabled, rest | all | duration | 0.15s | 0.1s | 0.15s |
| spinner: Input Group, disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| spinner: Input Group, disabled, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 12% |
| date-picker: Trigger, invalid, rest | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| date-picker: Trigger, invalid, rest | all | duration | 0.15s | 0.1s | 0.15s |
| date-picker: Trigger, invalid, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| date-picker: Trigger, invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | none | rgb(230, 0, 10) at 20% 0px 0px 0px 3px |
| date-picker: Trigger, invalid, focus | all | duration | 0.15s | 0.1s | 0.15s |
| date-picker: Trigger, invalid, focus | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0.4, 0, 0.2, 1) |
| date-picker: Trigger, invalid, rest | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| date-picker: Trigger, invalid, rest | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |
| date-picker: Trigger, invalid, focus | desktop dark, mobile dark | border | rgb(255, 100, 102) at 50% | rgb(255, 100, 103) | rgb(255, 100, 102) at 50% |
| date-picker: Trigger, invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px |

## Still different from shadcn

| Part and state | Width and theme | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| button: default, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| button: default, rest | all | cursor | default | pointer | pointer |
| button: default, invalid, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| button: default, invalid, rest | all | cursor | default | pointer | pointer |
| button: default, invalid, focus | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| button: default, invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| button: default, invalid, focus | all | cursor | default | pointer | pointer |
| button: default, disabled, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| button: outline, rest | all | cursor | default | pointer | pointer |
| button: outline, invalid, rest | all | cursor | default | pointer | pointer |
| button: outline, invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| button: outline, invalid, focus | all | cursor | default | pointer | pointer |
| button: destructive, rest | all | cursor | default | pointer | pointer |
| button: destructive, invalid, rest | all | cursor | default | pointer | pointer |
| button: destructive, invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| button: destructive, invalid, focus | all | cursor | default | pointer | pointer |
| button: default, invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| button: outline, invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| button: destructive, invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| input: Rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| input: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| input: Disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| input: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| textarea: Rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| textarea: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| textarea: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| textarea: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| textarea: Disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| textarea: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| textarea: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| textarea: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| checkbox: Basic, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| checkbox: Basic, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| checkbox: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| checkbox: Invalid, checked | desktop light, mobile light | border | rgb(0, 0, 0) | rgb(231, 0, 11) | rgb(231, 0, 11) |
| checkbox: Invalid, checked | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| checkbox: Disabled, rest | all | cursor | default | not-allowed | not-allowed |
| checkbox: Basic, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| checkbox: Basic, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| checkbox: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| radio-group: Rest, focus | desktop light, mobile light | border | rgb(161, 161, 161) | rgb(229, 229, 229) | rgb(229, 229, 229) |
| radio-group: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| radio-group: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| radio-group: Invalid, rest | desktop light, mobile light | border | rgb(0, 0, 0) | rgb(231, 0, 11) | rgb(231, 0, 11) |
| radio-group: Invalid, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| radio-group: Invalid, focus | desktop light, mobile light | border | rgb(0, 0, 0) | rgb(231, 0, 11) | rgb(231, 0, 11) |
| radio-group: Invalid, focus | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| radio-group: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| radio-group: Invalid, checked | desktop light, mobile light | border | rgb(0, 0, 0) | rgb(231, 0, 11) | rgb(231, 0, 11) |
| radio-group: Invalid, checked | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| radio-group: Disabled, rest | all | opacity | 1 | 0.5 | 0.5 |
| radio-group: Rest, focus | desktop dark, mobile dark | border | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | rgb(255, 255, 255) at 15% |
| radio-group: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| radio-group: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| radio-group: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| switch: Rest, focus | desktop light, mobile light | border | rgb(161, 161, 161) | transparent | transparent |
| switch: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | none | none |
| switch: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| switch: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| switch: Invalid, checked | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| switch: Rest, focus | desktop dark, mobile dark | border | rgb(115, 115, 115) | transparent | transparent |
| switch: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | none | none |
| switch: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| switch: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| select: Rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| select: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| select: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| select: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| select: Disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| select: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| select: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| select: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| native-select: Rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| native-select: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| native-select: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| native-select: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| native-select: Disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| native-select: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| native-select: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| native-select: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| combobox: Rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| combobox: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| combobox: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| combobox: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| combobox: Disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| combobox: Chips, disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| combobox: Chips, disabled, rest | all | opacity | 1 | 0.5 | 0.5 |
| combobox: Chips, disabled, rest | all | cursor | default | not-allowed | not-allowed |
| combobox: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| combobox: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| combobox: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| input-group: Rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input-group: Rest, focus | desktop light, mobile light | ring | rgb(161, 161, 161) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input-group: Rest, focus | desktop light, mobile light | outline | none | 2px rgb(161, 161, 161) | 2px rgb(161, 161, 161) |
| input-group: Invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| input-group: Disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input-group: Disabled textarea, group, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input-group: Disabled button, group, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input-group: Disabled button, group, rest | desktop light, mobile light | fill | rgb(229, 229, 229) at 50% | transparent | transparent |
| input-group: Disabled button, group, rest | all | opacity | 0.5 | 1 | 1 |
| input-group: Disabled button, control, rest | all | opacity | 0.5 | 1 | 1 |
| input-group: Disabled button, addon, rest | all | opacity | 0.5 | 1 | 1 |
| input-group: Disabled button, button, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| input-group: Disabled button, button, rest | all | opacity | 0.25 | 0.5 | 0.5 |
| input-group: Disabled button, button, rest | all | cursor | text | not-allowed | default |
| input-group: Rest, focus | desktop dark, mobile dark | ring | rgb(116, 116, 116) at 50% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| input-group: Rest, focus | desktop dark, mobile dark | outline | none | 2px rgb(115, 115, 115) | 2px rgb(115, 115, 115) |
| input-group: Invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| input-group: Disabled button, group, rest | desktop dark, mobile dark | fill | rgb(255, 255, 255) at 12% | rgb(255, 255, 255) at 4% | rgb(255, 255, 255) at 4% |
| input-otp: Invalid, slot, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| toggle: Outline, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| toggle: Outline, invalid, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| toggle: Outline, invalid, focus | desktop light, mobile light | ring | rgb(230, 0, 10) at 20% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| toggle: Outline, invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| toggle: Disabled, rest | all | border | none | transparent | transparent |
| toggle: Outline, invalid, focus | desktop dark, mobile dark | ring | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| toggle: Outline, invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| tabs: Rest, rest | all | cursor | default | pointer | pointer |
| accordion: Disabled, rest | all | duration | 0.15s | 0s | 0s |
| accordion: Disabled, rest | all | curve | cubic-bezier(0.4, 0, 0.2, 1) | ease | ease |
| badge: Rest, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| badge: Invalid, rest | desktop light, mobile light | fill | rgb(0, 0, 0) | rgb(23, 23, 23) | rgb(23, 23, 23) |
| slider: Disabled, rest | all | opacity | 1 | 0.5 | 0.5 |
| slider: Disabled, rest | all | cursor | default | not-allowed | not-allowed |
| calendar: Booked day, rest | all | opacity | 0.5 | 1 | 1 |
| field: Input, rest, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| field: Input, invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| field: Input, disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| field: Input, invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |
| label: Input, disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| spinner: Input Group, disabled, rest | all | ring | none | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(0, 0, 0) at 5% 0px 1px 2px 0px |
| date-picker: Trigger, invalid, rest | all | cursor | default | pointer | pointer |
| date-picker: Trigger, invalid, focus | desktop light, mobile light | outline | none | 2px rgb(231, 0, 11) | 2px rgb(231, 0, 11) |
| date-picker: Trigger, invalid, focus | all | cursor | default | pointer | pointer |
| date-picker: Trigger, invalid, focus | desktop dark, mobile dark | outline | none | 2px rgb(255, 100, 103) | 2px rgb(255, 100, 103) |

## Overlays

How the overlay behind an open panel fades in, at 1280×800 in light.

| Panel | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| alert-dialog | duration | 0.1s | 0.1s | 0.1s |
| alert-dialog | curve | ease | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) |
| dialog | duration | 0.1s | 0.1s | 0.1s |
| dialog | curve | ease | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) |
| drawer | duration | 0.45s | 0.4s | 0.4s |
| drawer | curve | cubic-bezier(0.32, 0.72, 0, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) |
| sheet | duration | 0.15s | 0.1s | 0.1s |
| sheet | curve | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) | cubic-bezier(0, 0, 0.2, 1) |

## With more contrast, after

| Part and state | Theme | border | ring | fill | outline | opacity |
| --- | --- | --- | --- | --- | --- | --- |
| button: default, rest | light | transparent | none | rgb(23, 23, 23) | none | 1 |
| button: default, invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | none | 1 |
| button: default, invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | 2px rgb(225, 0, 0) | 1 |
| button: default, disabled, rest | light | transparent | none | rgb(23, 23, 23) | none | 0.5 |
| button: outline, rest | light | rgb(229, 229, 229) | none | rgb(255, 255, 255) | none | 1 |
| button: outline, invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(255, 255, 255) | none | 1 |
| button: outline, invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(255, 255, 255) | 2px rgb(225, 0, 0) | 1 |
| button: outline, disabled, rest | light | rgb(229, 229, 229) | none | rgb(255, 255, 255) | none | 0.5 |
| button: destructive, rest | light | transparent | none | rgb(216, 0, 0) at 10% | none | 1 |
| button: destructive, invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(216, 0, 0) at 10% | none | 1 |
| button: destructive, invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(216, 0, 0) at 10% | 2px rgb(225, 0, 0) | 1 |
| button: destructive, disabled, rest | light | transparent | none | rgb(216, 0, 0) at 10% | none | 0.5 |
| button: default, rest | dark | transparent | none | rgb(229, 229, 229) | none | 1 |
| button: default, invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | none | 1 |
| button: default, invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | 2px rgb(255, 100, 103) | 1 |
| button: default, disabled, rest | dark | transparent | none | rgb(229, 229, 229) | none | 0.5 |
| button: outline, rest | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | none | 1 |
| button: outline, invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| button: outline, invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| button: outline, disabled, rest | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | none | 0.5 |
| button: destructive, rest | dark | transparent | none | rgb(255, 100, 105) at 20% | none | 1 |
| button: destructive, invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 105) at 20% | none | 1 |
| button: destructive, invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(255, 100, 105) at 20% | 2px rgb(255, 100, 103) | 1 |
| button: destructive, disabled, rest | dark | transparent | none | rgb(255, 100, 105) at 20% | none | 0.5 |
| input: Rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| input: Rest, focus | light | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(115, 115, 115) | 1 |
| input: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| input: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| input: Disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| input: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| input: Rest, focus | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| input: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| input: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| input: Disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| textarea: Rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| textarea: Rest, focus | light | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(115, 115, 115) | 1 |
| textarea: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| textarea: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| textarea: Disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| textarea: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| textarea: Rest, focus | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| textarea: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| textarea: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| textarea: Disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| checkbox: Basic, rest | light | rgb(134, 134, 134) | none | transparent | none | 1 |
| checkbox: Basic, focus | light | rgb(115, 115, 115) | none | transparent | 2px rgb(115, 115, 115) | 1 |
| checkbox: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| checkbox: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| checkbox: Invalid, checked | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | none | 1 |
| checkbox: Disabled, rest | light | rgb(134, 134, 134) | none | transparent | none | 0.5 |
| checkbox: Basic, rest | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | none | 1 |
| checkbox: Basic, focus | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| checkbox: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| checkbox: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| checkbox: Invalid, checked | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | none | 1 |
| checkbox: Disabled, rest | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | none | 0.5 |
| radio-group: Rest, rest | light | rgb(134, 134, 134) | none | transparent | none | 1 |
| radio-group: Rest, focus | light | rgb(134, 134, 134) | none | transparent | 2px rgb(115, 115, 115) | 1 |
| radio-group: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | none | 1 |
| radio-group: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | 2px rgb(225, 0, 0) | 1 |
| radio-group: Invalid, checked | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | none | 1 |
| radio-group: Disabled, rest | light | rgb(134, 134, 134) | none | transparent | none | 0.5 |
| radio-group: Rest, rest | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | none | 1 |
| radio-group: Rest, focus | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| radio-group: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | none | 1 |
| radio-group: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | 2px rgb(255, 100, 103) | 1 |
| radio-group: Invalid, checked | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | none | 1 |
| radio-group: Disabled, rest | dark | rgb(115, 115, 115) | none | rgb(116, 116, 116) at 30% | none | 0.5 |
| switch: Rest, rest | light | transparent | none | rgb(134, 134, 134) | none | 1 |
| switch: Rest, focus | light | transparent | none | rgb(134, 134, 134) | 2px rgb(115, 115, 115) | 1 |
| switch: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(134, 134, 134) | none | 1 |
| switch: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(134, 134, 134) | 2px rgb(225, 0, 0) | 1 |
| switch: Invalid, checked | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(23, 23, 23) | none | 1 |
| switch: Disabled, rest | light | transparent | none | rgb(134, 134, 134) | none | 0.5 |
| switch: Rest, rest | dark | transparent | none | rgb(115, 115, 115) at 80% | none | 1 |
| switch: Rest, focus | dark | transparent | none | rgb(115, 115, 115) at 80% | 2px rgb(115, 115, 115) | 1 |
| switch: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(115, 115, 115) at 80% | none | 1 |
| switch: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(115, 115, 115) at 80% | 2px rgb(255, 100, 103) | 1 |
| switch: Invalid, checked | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(229, 229, 229) | none | 1 |
| switch: Disabled, rest | dark | transparent | none | rgb(115, 115, 115) at 80% | none | 0.5 |
| select: Rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| select: Rest, focus | light | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(115, 115, 115) | 1 |
| select: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| select: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| select: Disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 0.5 |
| select: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| select: Rest, focus | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| select: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| select: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| select: Disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 0.5 |
| native-select: Rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| native-select: Rest, focus | light | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(115, 115, 115) | 1 |
| native-select: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| native-select: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| native-select: Disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 0.5 |
| native-select: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| native-select: Rest, focus | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| native-select: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| native-select: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| native-select: Disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 0.5 |
| combobox: Rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| combobox: Rest, focus | light | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(115, 115, 115) | 1 |
| combobox: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| combobox: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| combobox: Disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| combobox: Chips, invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| combobox: Chips, disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 0.5 |
| combobox: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| combobox: Rest, focus | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| combobox: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| combobox: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| combobox: Disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| combobox: Chips, invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(114, 114, 114) at 15% | none | 1 |
| combobox: Chips, disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(114, 114, 114) at 15% | none | 0.5 |
| input-group: Rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| input-group: Rest, focus | light | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(115, 115, 115) | 1 |
| input-group: Invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| input-group: Invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| input-group: Disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| input-group: Disabled, control, rest | light | none | none | transparent | none | 0.25 |
| input-group: Disabled, addon, rest | light | none | none | transparent | none | 0.5 |
| input-group: Disabled textarea, group, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| input-group: Disabled textarea, control, rest | light | none | none | transparent | none | 0.25 |
| input-group: Disabled textarea, addon, rest | light | none | none | transparent | none | 0.5 |
| input-group: Disabled button, group, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| input-group: Disabled button, control, rest | light | none | none | transparent | none | 1 |
| input-group: Disabled button, addon, rest | light | none | none | transparent | none | 1 |
| input-group: Disabled button, button, rest | light | transparent | none | rgb(23, 23, 23) | none | 0.5 |
| input-group: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| input-group: Rest, focus | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | 2px rgb(115, 115, 115) | 1 |
| input-group: Invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| input-group: Invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| input-group: Disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| input-group: Disabled, control, rest | dark | none | none | transparent | none | 0.25 |
| input-group: Disabled, addon, rest | dark | none | none | transparent | none | 0.5 |
| input-group: Disabled textarea, group, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| input-group: Disabled textarea, control, rest | dark | none | none | transparent | none | 0.25 |
| input-group: Disabled textarea, addon, rest | dark | none | none | transparent | none | 0.5 |
| input-group: Disabled button, group, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| input-group: Disabled button, control, rest | dark | none | none | transparent | none | 1 |
| input-group: Disabled button, addon, rest | dark | none | none | transparent | none | 1 |
| input-group: Disabled button, button, rest | dark | transparent | none | rgb(229, 229, 229) | none | 0.5 |
| input-otp: Rest, rest | light | none | none | transparent | none | 1 |
| input-otp: Invalid, group, rest | light | none | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| input-otp: Invalid, slot, rest | light | rgb(225, 0, 0) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| input-otp: Disabled, rest | light | none | none | transparent | none | 0.5 |
| input-otp: Rest, rest | dark | none | none | transparent | none | 1 |
| input-otp: Invalid, group, rest | dark | none | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | transparent | none | 1 |
| input-otp: Invalid, slot, rest | dark | rgb(255, 100, 103) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| input-otp: Disabled, rest | dark | none | none | transparent | none | 0.5 |
| toggle: Outline, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| toggle: Outline, invalid, rest | light | rgb(225, 0, 0) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| toggle: Outline, invalid, focus | light | rgb(225, 0, 0) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(225, 0, 0) | 1 |
| toggle: Disabled, rest | light | transparent | none | transparent | none | 0.5 |
| toggle: Outline, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| toggle: Outline, invalid, rest | dark | rgb(255, 100, 103) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| toggle: Outline, invalid, focus | dark | rgb(255, 100, 103) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | 2px rgb(255, 100, 103) | 1 |
| toggle: Disabled, rest | dark | transparent | none | transparent | none | 0.5 |
| tabs: Rest, rest | light | transparent | rgb(0, 0, 0) at 10% 0px 1px 3px 0px and rgb(0, 0, 0) at 10% 0px 1px 2px -1px | rgb(255, 255, 255) | none | 1 |
| tabs: Disabled, rest | light | transparent | none | transparent | none | 0.5 |
| tabs: Rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 10% 0px 1px 3px 0px and rgb(0, 0, 0) at 10% 0px 1px 2px -1px | rgb(116, 116, 116) at 30% | none | 1 |
| tabs: Disabled, rest | dark | transparent | none | transparent | none | 0.5 |
| accordion: Disabled, rest | light | transparent | none | transparent | none | 0.5 |
| accordion: Disabled, rest | dark | transparent | none | transparent | none | 0.5 |
| badge: Rest, rest | light | transparent | none | rgb(23, 23, 23) | none | 1 |
| badge: Invalid, rest | light | rgb(225, 0, 0) | none | rgb(23, 23, 23) | none | 1 |
| badge: Rest, rest | dark | transparent | none | rgb(229, 229, 229) | none | 1 |
| badge: Invalid, rest | dark | rgb(255, 100, 103) | none | rgb(229, 229, 229) | none | 1 |
| slider: Disabled, rest | light | none | none | transparent | none | 0.5 |
| slider: Disabled, rest | dark | none | none | transparent | none | 0.5 |
| calendar: Booked day, rest | light | none | none | transparent | none | 1 |
| calendar: Booked day, rest | dark | none | none | transparent | none | 1 |
| field: Input, rest, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | transparent | none | 1 |
| field: Input, invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | none | 1 |
| field: Input, invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | transparent | 2px rgb(225, 0, 0) | 1 |
| field: Input, disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| field: Input, rest, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(116, 116, 116) at 30% | none | 1 |
| field: Input, invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| field: Input, invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |
| field: Input, disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| label: Input, disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| label: Input, disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| spinner: Input Group, disabled, rest | light | rgb(134, 134, 134) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(133, 133, 133) at 50% | none | 0.5 |
| spinner: Input Group, disabled, rest | dark | rgb(115, 115, 115) | rgb(0, 0, 0) at 5% 0px 1px 2px 0px | rgb(115, 115, 115) at 80% | none | 0.5 |
| date-picker: Trigger, invalid, rest | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(255, 255, 255) | none | 1 |
| date-picker: Trigger, invalid, focus | light | rgb(225, 0, 0) | rgb(225, 0, 0) at 20% 0px 0px 0px 3px | rgb(255, 255, 255) | 2px rgb(225, 0, 0) | 1 |
| date-picker: Trigger, invalid, rest | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | none | 1 |
| date-picker: Trigger, invalid, focus | dark | rgb(255, 100, 103) | rgb(255, 100, 103) at 40% 0px 0px 0px 3px | rgb(116, 116, 116) at 30% | 2px rgb(255, 100, 103) | 1 |

## In forced colors, after

| Part and state | Theme | border | ring | fill | outline | opacity |
| --- | --- | --- | --- | --- | --- | --- |
| button: default, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| button: default, invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| button: default, invalid, focus | light | rgb(5, 0, 73) at 80% | none | rgb(255, 255, 255) | 2px rgb(5, 0, 73) at 80% | 1 |
| button: default, disabled, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) | none | 0.5 |
| button: outline, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| button: outline, invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| button: outline, invalid, focus | light | rgb(5, 0, 73) at 80% | none | rgb(255, 255, 255) | 2px rgb(5, 0, 73) at 80% | 1 |
| button: outline, disabled, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) | none | 0.5 |
| button: destructive, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 10% | none | 1 |
| button: destructive, invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 10% | none | 1 |
| button: destructive, invalid, focus | light | rgb(5, 0, 73) at 80% | none | rgb(255, 255, 255) at 10% | 2px rgb(5, 0, 73) at 80% | 1 |
| button: destructive, disabled, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) at 10% | none | 0.5 |
| button: default, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | none | 1 |
| button: default, invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | none | 1 |
| button: default, invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) | 2px rgb(0, 230, 255) at 80% | 1 |
| button: default, disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) | none | 0.5 |
| button: outline, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| button: outline, invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| button: outline, invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| button: outline, disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 4% | none | 0.5 |
| button: destructive, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 20% | none | 1 |
| button: destructive, invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 20% | none | 1 |
| button: destructive, invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 20% | 2px rgb(0, 230, 255) at 80% | 1 |
| button: destructive, disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 20% | none | 0.5 |
| input: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| input: Rest, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| input: Invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| input: Invalid, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| input: Disabled, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| input: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| input: Rest, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| input: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| input: Invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| input: Disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| textarea: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| textarea: Rest, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| textarea: Invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| textarea: Invalid, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| textarea: Disabled, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| textarea: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| textarea: Rest, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| textarea: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| textarea: Invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| textarea: Disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| checkbox: Basic, rest | light | none | none | transparent | none | 1 |
| checkbox: Basic, focus | light | none | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| checkbox: Invalid, rest | light | none | none | transparent | none | 1 |
| checkbox: Invalid, focus | light | none | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| checkbox: Invalid, checked | light | none | none | rgb(255, 255, 255) | none | 1 |
| checkbox: Disabled, rest | light | none | none | transparent | none | 0.5 |
| checkbox: Basic, rest | dark | none | none | rgb(0, 0, 0) at 4% | none | 1 |
| checkbox: Basic, focus | dark | none | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| checkbox: Invalid, rest | dark | none | none | rgb(0, 0, 0) at 4% | none | 1 |
| checkbox: Invalid, focus | dark | none | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| checkbox: Invalid, checked | dark | none | none | rgb(0, 0, 0) | none | 1 |
| checkbox: Disabled, rest | dark | none | none | rgb(0, 0, 0) at 4% | none | 0.5 |
| radio-group: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| radio-group: Rest, focus | light | rgb(0, 0, 0) | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| radio-group: Invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| radio-group: Invalid, focus | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | 2px rgb(5, 0, 73) at 80% | 1 |
| radio-group: Invalid, checked | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| radio-group: Disabled, rest | light | rgb(96, 0, 0) | none | transparent | none | 0.5 |
| radio-group: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| radio-group: Rest, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| radio-group: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | none | 1 |
| radio-group: Invalid, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | 2px rgb(0, 230, 255) at 80% | 1 |
| radio-group: Invalid, checked | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | none | 1 |
| radio-group: Disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 4% | none | 0.5 |
| switch: Rest, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| switch: Rest, focus | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | 2px rgb(5, 0, 73) at 80% | 1 |
| switch: Invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| switch: Invalid, focus | light | rgb(5, 0, 73) at 80% | none | rgb(255, 255, 255) | 2px rgb(5, 0, 73) at 80% | 1 |
| switch: Invalid, checked | light | rgb(5, 0, 73) at 80% | none | rgb(255, 255, 255) | none | 1 |
| switch: Disabled, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 0.5 |
| switch: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 1 |
| switch: Rest, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | 2px rgb(0, 230, 255) at 80% | 1 |
| switch: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 1 |
| switch: Invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 12% | 2px rgb(0, 230, 255) at 80% | 1 |
| switch: Invalid, checked | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) | none | 1 |
| switch: Disabled, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| select: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| select: Rest, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| select: Invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| select: Invalid, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| select: Disabled, rest | light | rgb(96, 0, 0) | none | transparent | none | 0.5 |
| select: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| select: Rest, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| select: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| select: Invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| select: Disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 4% | none | 0.5 |
| native-select: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| native-select: Rest, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| native-select: Invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| native-select: Invalid, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| native-select: Disabled, rest | light | rgb(96, 0, 0) | none | transparent | none | 0.5 |
| native-select: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| native-select: Rest, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| native-select: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| native-select: Invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| native-select: Disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 4% | none | 0.5 |
| combobox: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| combobox: Rest, focus | light | rgb(0, 0, 0) | none | transparent | 2px rgb(0, 0, 0) | 1 |
| combobox: Invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| combobox: Invalid, focus | light | rgb(0, 0, 0) | none | transparent | 2px rgb(0, 0, 0) | 1 |
| combobox: Disabled, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| combobox: Chips, invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| combobox: Chips, disabled, rest | light | rgb(0, 0, 0) | none | transparent | none | 0.5 |
| combobox: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| combobox: Rest, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | 2px rgb(255, 255, 255) | 1 |
| combobox: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| combobox: Invalid, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | 2px rgb(255, 255, 255) | 1 |
| combobox: Disabled, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| combobox: Chips, invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| combobox: Chips, disabled, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 0.5 |
| input-group: Rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| input-group: Rest, focus | light | rgb(0, 0, 0) | none | transparent | 2px rgb(0, 0, 0) | 1 |
| input-group: Invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| input-group: Invalid, focus | light | rgb(0, 0, 0) | none | transparent | 2px rgb(0, 0, 0) | 1 |
| input-group: Disabled, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| input-group: Disabled, control, rest | light | none | none | transparent | none | 0.25 |
| input-group: Disabled, addon, rest | light | none | none | transparent | none | 0.5 |
| input-group: Disabled textarea, group, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| input-group: Disabled textarea, control, rest | light | none | none | transparent | none | 0.25 |
| input-group: Disabled textarea, addon, rest | light | none | none | transparent | none | 0.5 |
| input-group: Disabled button, group, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| input-group: Disabled button, control, rest | light | none | none | transparent | none | 1 |
| input-group: Disabled button, addon, rest | light | none | none | transparent | none | 1 |
| input-group: Disabled button, button, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) | none | 0.5 |
| input-group: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| input-group: Rest, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | 2px rgb(255, 255, 255) | 1 |
| input-group: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| input-group: Invalid, focus | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | 2px rgb(255, 255, 255) | 1 |
| input-group: Disabled, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| input-group: Disabled, control, rest | dark | none | none | transparent | none | 0.25 |
| input-group: Disabled, addon, rest | dark | none | none | transparent | none | 0.5 |
| input-group: Disabled textarea, group, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| input-group: Disabled textarea, control, rest | dark | none | none | transparent | none | 0.25 |
| input-group: Disabled textarea, addon, rest | dark | none | none | transparent | none | 0.5 |
| input-group: Disabled button, group, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| input-group: Disabled button, control, rest | dark | none | none | transparent | none | 1 |
| input-group: Disabled button, addon, rest | dark | none | none | transparent | none | 1 |
| input-group: Disabled button, button, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) | none | 0.5 |
| input-otp: Rest, rest | light | none | none | transparent | none | 1 |
| input-otp: Invalid, group, rest | light | none | none | transparent | none | 1 |
| input-otp: Invalid, slot, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| input-otp: Disabled, rest | light | none | none | transparent | none | 0.5 |
| input-otp: Rest, rest | dark | none | none | transparent | none | 1 |
| input-otp: Invalid, group, rest | dark | none | none | transparent | none | 1 |
| input-otp: Invalid, slot, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| input-otp: Disabled, rest | dark | none | none | transparent | none | 0.5 |
| toggle: Outline, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| toggle: Outline, invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| toggle: Outline, invalid, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| toggle: Disabled, rest | light | rgb(96, 0, 0) | none | transparent | none | 0.5 |
| toggle: Outline, rest | dark | rgb(255, 255, 255) | none | transparent | none | 1 |
| toggle: Outline, invalid, rest | dark | rgb(255, 255, 255) | none | transparent | none | 1 |
| toggle: Outline, invalid, focus | dark | rgb(0, 230, 255) at 80% | none | transparent | 2px rgb(0, 230, 255) at 80% | 1 |
| toggle: Disabled, rest | dark | rgb(63, 242, 63) | none | transparent | none | 0.5 |
| tabs: Rest, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| tabs: Disabled, rest | light | rgb(96, 0, 0) | none | transparent | none | 0.5 |
| tabs: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| tabs: Disabled, rest | dark | rgb(63, 242, 63) | none | transparent | none | 0.5 |
| accordion: Disabled, rest | light | rgb(96, 0, 0) | none | transparent | none | 0.5 |
| accordion: Disabled, rest | dark | rgb(63, 242, 63) | none | transparent | none | 0.5 |
| badge: Rest, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| badge: Invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| badge: Rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | none | 1 |
| badge: Invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) | none | 1 |
| slider: Disabled, rest | light | none | none | transparent | none | 0.5 |
| slider: Disabled, rest | dark | none | none | transparent | none | 0.5 |
| calendar: Booked day, rest | light | none | none | transparent | none | 1 |
| calendar: Booked day, rest | dark | none | none | transparent | none | 1 |
| field: Input, rest, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| field: Input, invalid, rest | light | rgb(0, 0, 0) | none | transparent | none | 1 |
| field: Input, invalid, focus | light | rgb(5, 0, 73) at 80% | none | transparent | 2px rgb(5, 0, 73) at 80% | 1 |
| field: Input, disabled, rest | light | rgb(96, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| field: Input, rest, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| field: Input, invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| field: Input, invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |
| field: Input, disabled, rest | dark | rgb(63, 242, 63) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| label: Input, disabled, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| label: Input, disabled, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| spinner: Input Group, disabled, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) at 50% | none | 0.5 |
| spinner: Input Group, disabled, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 12% | none | 0.5 |
| date-picker: Trigger, invalid, rest | light | rgb(0, 0, 0) | none | rgb(255, 255, 255) | none | 1 |
| date-picker: Trigger, invalid, focus | light | rgb(5, 0, 73) at 80% | none | rgb(255, 255, 255) | 2px rgb(5, 0, 73) at 80% | 1 |
| date-picker: Trigger, invalid, rest | dark | rgb(255, 255, 255) | none | rgb(0, 0, 0) at 4% | none | 1 |
| date-picker: Trigger, invalid, focus | dark | rgb(0, 230, 255) at 80% | none | rgb(0, 0, 0) at 4% | 2px rgb(0, 230, 255) at 80% | 1 |

## With reduced motion, after

| Part and state | Theme | duration |
| --- | --- | --- |
| button: default, rest | light | 0s |
| button: default, invalid, rest | light | 0s |
| button: default, invalid, focus | light | 0s |
| button: default, disabled, rest | light | 0s |
| button: outline, rest | light | 0s |
| button: outline, invalid, rest | light | 0s |
| button: outline, invalid, focus | light | 0s |
| button: outline, disabled, rest | light | 0s |
| button: destructive, rest | light | 0s |
| button: destructive, invalid, rest | light | 0s |
| button: destructive, invalid, focus | light | 0s |
| button: destructive, disabled, rest | light | 0s |
| button: default, rest | dark | 0s |
| button: default, invalid, rest | dark | 0s |
| button: default, invalid, focus | dark | 0s |
| button: default, disabled, rest | dark | 0s |
| button: outline, rest | dark | 0s |
| button: outline, invalid, rest | dark | 0s |
| button: outline, invalid, focus | dark | 0s |
| button: outline, disabled, rest | dark | 0s |
| button: destructive, rest | dark | 0s |
| button: destructive, invalid, rest | dark | 0s |
| button: destructive, invalid, focus | dark | 0s |
| button: destructive, disabled, rest | dark | 0s |
| input: Rest, rest | light | 0s |
| input: Rest, focus | light | 0s |
| input: Invalid, rest | light | 0s |
| input: Invalid, focus | light | 0s |
| input: Disabled, rest | light | 0s |
| input: Rest, rest | dark | 0s |
| input: Rest, focus | dark | 0s |
| input: Invalid, rest | dark | 0s |
| input: Invalid, focus | dark | 0s |
| input: Disabled, rest | dark | 0s |
| textarea: Rest, rest | light | 0s |
| textarea: Rest, focus | light | 0s |
| textarea: Invalid, rest | light | 0s |
| textarea: Invalid, focus | light | 0s |
| textarea: Disabled, rest | light | 0s |
| textarea: Rest, rest | dark | 0s |
| textarea: Rest, focus | dark | 0s |
| textarea: Invalid, rest | dark | 0s |
| textarea: Invalid, focus | dark | 0s |
| textarea: Disabled, rest | dark | 0s |
| checkbox: Basic, rest | light | 0s |
| checkbox: Basic, focus | light | 0s |
| checkbox: Invalid, rest | light | 0s |
| checkbox: Invalid, focus | light | 0s |
| checkbox: Invalid, checked | light | 0s |
| checkbox: Disabled, rest | light | 0s |
| checkbox: Basic, rest | dark | 0s |
| checkbox: Basic, focus | dark | 0s |
| checkbox: Invalid, rest | dark | 0s |
| checkbox: Invalid, focus | dark | 0s |
| checkbox: Invalid, checked | dark | 0s |
| checkbox: Disabled, rest | dark | 0s |
| radio-group: Rest, rest | light | 0s |
| radio-group: Rest, focus | light | 0s |
| radio-group: Invalid, rest | light | 0s |
| radio-group: Invalid, focus | light | 0s |
| radio-group: Invalid, checked | light | 0s |
| radio-group: Disabled, rest | light | 0s |
| radio-group: Rest, rest | dark | 0s |
| radio-group: Rest, focus | dark | 0s |
| radio-group: Invalid, rest | dark | 0s |
| radio-group: Invalid, focus | dark | 0s |
| radio-group: Invalid, checked | dark | 0s |
| radio-group: Disabled, rest | dark | 0s |
| switch: Rest, rest | light | 0s |
| switch: Rest, focus | light | 0s |
| switch: Invalid, rest | light | 0s |
| switch: Invalid, focus | light | 0s |
| switch: Invalid, checked | light | 0s |
| switch: Disabled, rest | light | 0s |
| switch: Rest, rest | dark | 0s |
| switch: Rest, focus | dark | 0s |
| switch: Invalid, rest | dark | 0s |
| switch: Invalid, focus | dark | 0s |
| switch: Invalid, checked | dark | 0s |
| switch: Disabled, rest | dark | 0s |
| select: Rest, rest | light | 0s |
| select: Rest, focus | light | 0s |
| select: Invalid, rest | light | 0s |
| select: Invalid, focus | light | 0s |
| select: Disabled, rest | light | 0s |
| select: Rest, rest | dark | 0s |
| select: Rest, focus | dark | 0s |
| select: Invalid, rest | dark | 0s |
| select: Invalid, focus | dark | 0s |
| select: Disabled, rest | dark | 0s |
| native-select: Rest, rest | light | 0s |
| native-select: Rest, focus | light | 0s |
| native-select: Invalid, rest | light | 0s |
| native-select: Invalid, focus | light | 0s |
| native-select: Disabled, rest | light | 0s |
| native-select: Rest, rest | dark | 0s |
| native-select: Rest, focus | dark | 0s |
| native-select: Invalid, rest | dark | 0s |
| native-select: Invalid, focus | dark | 0s |
| native-select: Disabled, rest | dark | 0s |
| combobox: Rest, rest | light | 0s |
| combobox: Rest, focus | light | 0s |
| combobox: Invalid, rest | light | 0s |
| combobox: Invalid, focus | light | 0s |
| combobox: Disabled, rest | light | 0s |
| combobox: Chips, invalid, rest | light | 0s |
| combobox: Chips, disabled, rest | light | 0s |
| combobox: Rest, rest | dark | 0s |
| combobox: Rest, focus | dark | 0s |
| combobox: Invalid, rest | dark | 0s |
| combobox: Invalid, focus | dark | 0s |
| combobox: Disabled, rest | dark | 0s |
| combobox: Chips, invalid, rest | dark | 0s |
| combobox: Chips, disabled, rest | dark | 0s |
| input-group: Rest, rest | light | 0s |
| input-group: Rest, focus | light | 0s |
| input-group: Invalid, rest | light | 0s |
| input-group: Invalid, focus | light | 0s |
| input-group: Disabled, rest | light | 0s |
| input-group: Disabled, control, rest | light | 0s |
| input-group: Disabled, addon, rest | light | 0s |
| input-group: Disabled textarea, group, rest | light | 0s |
| input-group: Disabled textarea, control, rest | light | 0s |
| input-group: Disabled textarea, addon, rest | light | 0s |
| input-group: Disabled button, group, rest | light | 0s |
| input-group: Disabled button, control, rest | light | 0s |
| input-group: Disabled button, addon, rest | light | 0s |
| input-group: Disabled button, button, rest | light | 0s |
| input-group: Rest, rest | dark | 0s |
| input-group: Rest, focus | dark | 0s |
| input-group: Invalid, rest | dark | 0s |
| input-group: Invalid, focus | dark | 0s |
| input-group: Disabled, rest | dark | 0s |
| input-group: Disabled, control, rest | dark | 0s |
| input-group: Disabled, addon, rest | dark | 0s |
| input-group: Disabled textarea, group, rest | dark | 0s |
| input-group: Disabled textarea, control, rest | dark | 0s |
| input-group: Disabled textarea, addon, rest | dark | 0s |
| input-group: Disabled button, group, rest | dark | 0s |
| input-group: Disabled button, control, rest | dark | 0s |
| input-group: Disabled button, addon, rest | dark | 0s |
| input-group: Disabled button, button, rest | dark | 0s |
| input-otp: Rest, rest | light | 0s |
| input-otp: Invalid, group, rest | light | 0s |
| input-otp: Invalid, slot, rest | light | 0s |
| input-otp: Disabled, rest | light | 0s |
| input-otp: Rest, rest | dark | 0s |
| input-otp: Invalid, group, rest | dark | 0s |
| input-otp: Invalid, slot, rest | dark | 0s |
| input-otp: Disabled, rest | dark | 0s |
| toggle: Outline, rest | light | 0s |
| toggle: Outline, invalid, rest | light | 0s |
| toggle: Outline, invalid, focus | light | 0s |
| toggle: Disabled, rest | light | 0s |
| toggle: Outline, rest | dark | 0s |
| toggle: Outline, invalid, rest | dark | 0s |
| toggle: Outline, invalid, focus | dark | 0s |
| toggle: Disabled, rest | dark | 0s |
| tabs: Rest, rest | light | 0s |
| tabs: Disabled, rest | light | 0s |
| tabs: Rest, rest | dark | 0s |
| tabs: Disabled, rest | dark | 0s |
| accordion: Disabled, rest | light | 0s |
| accordion: Disabled, rest | dark | 0s |
| badge: Rest, rest | light | 0s |
| badge: Invalid, rest | light | 0s |
| badge: Rest, rest | dark | 0s |
| badge: Invalid, rest | dark | 0s |
| slider: Disabled, rest | light | 0s |
| slider: Disabled, rest | dark | 0s |
| calendar: Booked day, rest | light | 0s |
| calendar: Booked day, rest | dark | 0s |
| field: Input, rest, rest | light | 0s |
| field: Input, invalid, rest | light | 0s |
| field: Input, invalid, focus | light | 0s |
| field: Input, disabled, rest | light | 0s |
| field: Input, rest, rest | dark | 0s |
| field: Input, invalid, rest | dark | 0s |
| field: Input, invalid, focus | dark | 0s |
| field: Input, disabled, rest | dark | 0s |
| label: Input, disabled, rest | light | 0s |
| label: Input, disabled, rest | dark | 0s |
| spinner: Input Group, disabled, rest | light | 0s |
| spinner: Input Group, disabled, rest | dark | 0s |
| date-picker: Trigger, invalid, rest | light | 0s |
| date-picker: Trigger, invalid, focus | light | 0s |
| date-picker: Trigger, invalid, rest | dark | 0s |
| date-picker: Trigger, invalid, focus | dark | 0s |
