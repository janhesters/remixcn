# shadcn's popups, before and after #1489

Captured 2026-12-23T07:05:06.728Z in Chromium 156.0.8078.4, headless. shadcn: dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2. Before: ac6133cc5. After: 91593f400.

A motion reads how strong and large the popup shows, and how far it is from where it lands, beyond what shrinking toward its origin moves it.

## Changed, and the same as shadcn now

| Popup | Width and theme | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| popover: Lead | all | padding | 10px | 16px | 10px |
| popover: Lead | all | contentGap | 10px | 16px | 10px |
| popover: Lead | all | origin | 160px -4px | 160px 130px | 160px -4px |
| popover: Lead | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| popover: Lead | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| popover: Basic | all | padding | 10px | 16px | 10px |
| popover: Basic | all | contentGap | 10px | 16px | 10px |
| popover: Basic | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| popover: Basic | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| popover: Basic | phone light, phone dark | origin | 98px -4px | 144px 39px | 98px -4px |
| hover-card: Lead | all | padding | 10px | 16px | 10px |
| hover-card: Lead | all | origin | 124px -4px | 128px 59px | 124px -4px |
| hover-card: Lead | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| hover-card: Lead | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| hover-card: Sides, left | all | padding | 10px | 16px | 10px |
| hover-card: Sides, left | desktop light, desktop dark | opens | 100ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| hover-card: Sides, left | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| hover-card: Sides, top | all | padding | 10px | 16px | 10px |
| hover-card: Sides, top | all | opens | 100ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away |
| hover-card: Sides, top | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| hover-card: Sides, bottom | all | padding | 10px | 16px | 10px |
| hover-card: Sides, bottom | all | origin | 124px -4px | 128px 49px | 124px -4px |
| hover-card: Sides, bottom | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| hover-card: Sides, bottom | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| hover-card: Sides, right | all | padding | 10px | 16px | 10px |
| hover-card: Sides, right | desktop light, desktop dark | opens | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| hover-card: Sides, right | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| hover-card: Sides, left | phone light, phone dark | opens | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| hover-card: Sides, right | phone light, phone dark | side | bottom | left | bottom |
| hover-card: Sides, right | phone light, phone dark | left | 129px | 5px | 129px |
| hover-card: Sides, right | phone light, phone dark | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Lead | all | opens | 150ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Lead | all | closes | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| tooltip: Sides, left | desktop light, desktop dark | opens | 150ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Sides, left | all | closes | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| tooltip: Sides, top | all | opens | 150ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Sides, top | all | closes | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| tooltip: Sides, bottom | all | opens | 150ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Sides, bottom | all | closes | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| tooltip: Sides, right | desktop light, desktop dark | origin | -4px 14px | 47px 14px | -4px 14px |
| tooltip: Sides, right | desktop light, desktop dark | opens | 150ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Sides, right | all | closes | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 150ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| tooltip: Sides, left | phone light, phone dark | origin | -4px 14px | 47px 14px | -4px 14px |
| tooltip: Sides, left | phone light, phone dark | opens | 150ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| tooltip: Sides, right | phone light, phone dark | opens | 150ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 150ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| dropdown-menu: Lead | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| dropdown-menu: Lead | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| dropdown-menu: Submenu | desktop light, desktop dark | origin | 0px 17px | 62px 66px | 0px 17px |
| dropdown-menu: Submenu | desktop light, desktop dark | opens | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| dropdown-menu: Submenu | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| dropdown-menu: Submenu | phone light, phone dark | opens | 100ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 8px 0px away, halfway 80% strong, 99% large, 1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| context-menu: Lead | all | origin | 0px 0px | 96px 138px | 0px 0px |
| context-menu: Lead | all | opens | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| context-menu: Lead | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| context-menu: Submenu | all | origin | 0px 10px | 66px 84px | 0px 10px |
| context-menu: Submenu | all | opens | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| context-menu: Submenu | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| menubar: Lead | all | origin | 23px -8px | 82px 84px | 23px -8px |
| menubar: Lead | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| menubar: Lead | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| menubar: Submenu | all | origin | 0px 17px | 48px 47px | 0px 17px |
| menubar: Submenu | all | opens | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, -8px 0px away, halfway 80% strong, 99% large, -1.6px 0px away, to 100% strong, 100% large, 0px 0px away |
| menubar: Submenu | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| navigation-menu: Lead | all | opens | 350ms cubic-bezier(0.22, 1, 0.36, 1): from 0% strong, 90% large, 0px 0px away, halfway 96% strong, 99.6% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 350ms cubic-bezier(0.22, 1, 0.36, 1): from 0% strong, 90% large, 0px 0px away, halfway 96% strong, 99.6% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away |
| navigation-menu: Lead | all | closes | 150ms cubic-bezier(0.22, 1, 0.36, 1): from 100% strong, 100% large, 0px 0px away, halfway 4% strong, 90.4% large, 0px 0px away, to 0% strong, 90% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 150ms cubic-bezier(0.22, 1, 0.36, 1): from 100% strong, 100% large, 0px 0px away, halfway 4% strong, 90.4% large, 0px 0px away, to 0% strong, 90% large, 0px 0px away |
| select: Beside its trigger | desktop light, desktop dark | origin | 160px -4px | 160px 101px | 160px -4px |
| select: Beside its trigger | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| select: Beside its trigger | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| select: Lead, over its trigger | phone light, phone dark | origin | 96px -4px | 96px 115px | 96px -4px |
| combobox: Lead | all | opens | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| combobox: Lead | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |
| combobox: In a popup | all | closes | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 100% strong, 100% large, 0px 0px away, halfway 16% strong, 100% large, 0px 0px away, to 0% strong, 100% large, 0px 0px away | 100ms ease: from 100% strong, 100% large, 0px 0px away, halfway 20% strong, 96% large, 0px 0px away, to 0% strong, 95% large, 0px 0px away |

## Still different from shadcn

| Popup | Width and theme | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| popover: Lead | all | box | 320×230 | 320×260 | 320×248 |
| popover: Lead | all | edge | 1px ring | 1px border | 1px border |
| popover: Basic | all | box | 288×62 | 288×78 | 288×64 |
| popover: Basic | desktop light, desktop dark | left | 580px | 584px | 584px |
| popover: Basic | all | edge | 1px ring | 1px border | 1px border |
| popover: Basic | desktop light, desktop dark | origin | 61px -4px | 144px 39px | 56px -4px |
| hover-card: Lead | all | box | 256×104 | 256×118 | 256×106 |
| hover-card: Lead | all | contentGap | 2px | normal | normal |
| hover-card: Lead | all | edge | 1px ring | 1px border | 1px border |
| hover-card: Sides, left | all | box | 256×84 | 256×98 | 256×86 |
| hover-card: Sides, left | desktop light, desktop dark | left | 254px | 263px | 263px |
| hover-card: Sides, left | all | edge | 1px ring | 1px border | 1px border |
| hover-card: Sides, left | desktop light, desktop dark | origin | 260px 38px | 128px 49px | 260px 39px |
| hover-card: Sides, top | all | box | 256×84 | 256×98 | 256×86 |
| hover-card: Sides, top | desktop light, desktop dark | left | 473px | 474px | 474px |
| hover-card: Sides, top | all | edge | 1px ring | 1px border | 1px border |
| hover-card: Sides, top | all | origin | 124px 88px | 128px 49px | 124px 90px |
| hover-card: Sides, bottom | all | box | 256×84 | 256×98 | 256×86 |
| hover-card: Sides, bottom | desktop light, desktop dark | left | 541px | 538px | 538px |
| hover-card: Sides, bottom | all | edge | 1px ring | 1px border | 1px border |
| hover-card: Sides, right | desktop light, desktop dark | box | 256×84 | 256×98 | 256×86 |
| hover-card: Sides, right | desktop light, desktop dark | left | 770px | 761px | 761px |
| hover-card: Sides, right | all | edge | 1px ring | 1px border | 1px border |
| hover-card: Sides, right | desktop light, desktop dark | origin | -4px 38px | 128px 49px | -4px 39px |
| hover-card: Sides, left | phone light, phone dark | left | 123px | 127px | 127px |
| hover-card: Sides, left | phone light, phone dark | origin | -4px 38px | 128px 49px | -4px 39px |
| hover-card: Sides, top | phone light, phone dark | left | 28px | 29px | 29px |
| hover-card: Sides, bottom | phone light, phone dark | left | 96px | 93px | 93px |
| hover-card: Sides, right | phone light, phone dark | box | 256×84 | 248.8×98 | 256×86 |
| hover-card: Sides, right | phone light, phone dark | origin | 164px -4px | 124px 49px | 156px -4px |
| tooltip: Lead | all | box | 102×28 | 94.7×28 | 94.7×28 |
| tooltip: Lead | desktop light, desktop dark | left | 589px | 593px | 593px |
| tooltip: Lead | all | origin | 51px 32px | 47px 14px | 47px 32px |
| tooltip: Sides, left | all | box | 102×28 | 94.7×28 | 94.7×28 |
| tooltip: Sides, left | desktop light, desktop dark | left | 408px | 424px | 424px |
| tooltip: Sides, left | desktop light, desktop dark | origin | 106px 14px | 47px 14px | 99px 14px |
| tooltip: Sides, top | all | box | 102×28 | 94.7×28 | 94.7×28 |
| tooltip: Sides, top | desktop light, desktop dark | left | 546px | 551px | 551px |
| tooltip: Sides, top | all | origin | 51px 32px | 47px 14px | 47px 32px |
| tooltip: Sides, bottom | all | box | 102×28 | 94.7×28 | 94.7×28 |
| tooltip: Sides, bottom | all | origin | 51px -4px | 47px 14px | 47px -4px |
| tooltip: Sides, right | all | box | 102×28 | 94.7×28 | 94.7×28 |
| tooltip: Sides, right | desktop light, desktop dark | left | 770px | 761px | 761px |
| tooltip: Lead | phone light, phone dark | left | 144px | 148px | 148px |
| tooltip: Sides, left | phone light, phone dark | left | 123px | 127px | 127px |
| tooltip: Sides, top | phone light, phone dark | left | 101px | 106px | 106px |
| tooltip: Sides, right | phone light, phone dark | left | 158px | 159px | 159px |
| tooltip: Sides, right | phone light, phone dark | origin | 106px 14px | 47px 14px | 99px 14px |
| dropdown-menu: Lead | desktop light, desktop dark | box | 160×339 | 160×335 | 160×335 |
| dropdown-menu: Lead | desktop light, desktop dark | left | 611px | 612px | 612px |
| dropdown-menu: Lead | all | edge | 1px ring | 1px border | 1px border |
| dropdown-menu: Lead | desktop light, desktop dark | origin | 30px -4px | 80px 168px | 28px -4px |
| dropdown-menu: Submenu | all | box | 128×129 | 124.9×131 | 124.9×131 |
| dropdown-menu: Submenu | all | gap | -124px | -120px | -120px |
| dropdown-menu: Submenu | all | edge | 1px ring | 1px border | 1px border |
| dropdown-menu: Lead | phone light, phone dark | box | 160×339 | 160×341 | 160×341 |
| dropdown-menu: Lead | phone light, phone dark | left | 166px | 167px | 167px |
| dropdown-menu: Lead | phone light, phone dark | origin | 30px -4px | 80px 171px | 28px -4px |
| dropdown-menu: Submenu | phone light, phone dark | left | 42px | 47px | 47px |
| dropdown-menu: Submenu | phone light, phone dark | origin | 128px 17px | 62px 66px | 125px 17px |
| context-menu: Lead | all | box | 192×274 | 192×276 | 192×276 |
| context-menu: Lead | all | edge | 1px ring | 1px border | 1px border |
| context-menu: Submenu | all | box | 144×166 | 131.7×168 | 131.7×168 |
| context-menu: Submenu | desktop light, desktop dark | left | 641px | 624px | 624px |
| context-menu: Submenu | all | edge | 1px ring | 1px border | 1px border |
| context-menu: Lead | phone light, phone dark | gap | -239px | -287px | -287px |
| context-menu: Lead | phone light, phone dark | left | 86px | 62px | 62px |
| context-menu: Submenu | phone light, phone dark | left | 226px | 185px | 185px |
| menubar: Lead | all | box | 144×186 | 164.4×168 | 164.4×168 |
| menubar: Lead | desktop light, desktop dark | left | 496px | 497px | 497px |
| menubar: Lead | all | edge | 1px ring | 1px border | 1px border |
| menubar: Submenu | all | box | 128×92 | 96×94 | 96×94 |
| menubar: Submenu | desktop light, desktop dark | left | 636px | 620px | 620px |
| menubar: Submenu | all | edge | 1px ring | 1px border | 1px border |
| menubar: Lead | phone light, phone dark | left | 65px | 52px | 52px |
| menubar: Submenu | phone light, phone dark | left | 205px | 175px | 175px |
| navigation-menu: Lead | desktop light, desktop dark | box | 392×170 | 404×180 | 404×180 |
| navigation-menu: Lead | desktop light, desktop dark | left | 431px | 421px | 421px |
| navigation-menu: Lead | all | edge | 1px ring | 1px border | 1px border |
| navigation-menu: Lead | desktop light, desktop dark | origin | 71px -8px | 202px 90px | 70px -8px |
| navigation-menu: Lead | all | keyboard | focus inside | focus on its trigger | focus on its trigger |
| navigation-menu: Lead | phone light, phone dark | box | 380×170 | 380×180 | 380×180 |
| navigation-menu: Lead | phone light, phone dark | origin | 113px -8px | 190px 90px | 137px -8px |
| select: Lead, over its trigger | desktop light, desktop dark | align | center | none | none |
| select: Lead, over its trigger | desktop light, desktop dark | box | 192×200 | 194×230 | 194×230 |
| select: Lead, over its trigger | desktop light, desktop dark | left | 545px | 542px | 542px |
| select: Lead, over its trigger | all | edge | 1px ring | 1px border | 1px border |
| select: Lead, over its trigger | desktop light, desktop dark | origin | 96px 42px | 97px 115px | 97px 115px |
| select: Lead, over its trigger | all | keyboard | focus inside | focus on its trigger | focus on its trigger |
| select: Beside its trigger | desktop light, desktop dark | box | 320×176 | 320×202 | 320×202 |
| select: Beside its trigger | desktop light, desktop dark | left | 480px | 384px | 384px |
| select: Beside its trigger | all | edge | 1px ring | 1px border | 1px border |
| select: Beside its trigger | all | keyboard | focus inside | focus on its trigger | focus on its trigger |
| select: Lead, over its trigger | phone light, phone dark | box | 192×200 | 192×230 | 192×230 |
| select: Beside its trigger | phone light, phone dark | box | 260×176 | 308×202 | 308×202 |
| select: Beside its trigger | phone light, phone dark | left | 65px | 41px | 41px |
| select: Beside its trigger | phone light, phone dark | origin | 130px -4px | 154px 101px | 154px -4px |
| combobox: Lead | all | align | start | center | center |
| combobox: Lead | desktop light, desktop dark | box | 235×148 | 227×170 | 227×170 |
| combobox: Lead | all | gap | 6px | 7px | 7px |
| combobox: Lead | desktop light, desktop dark | left | 523px | 527px | 527px |
| combobox: Lead | all | edge | 1px ring | 1px border | 1px border |
| combobox: Lead | desktop light, desktop dark | origin | 104px -6px | 114px 85px | 114px -6px |
| combobox: In a popup | all | side | top | bottom | bottom |
| combobox: In a popup | all | edge | 1px ring | 1px border | 1px border |
| combobox: In a popup | all | origin | 128px 294px | 142px 144px | 128px -6px |
| combobox: In a popup | all | opens | 100ms ease: from 0% strong, 95% large, 0px 8px away, halfway 80% strong, 99% large, 0px 1.6px away, to 100% strong, 100% large, 0px 0px away | 100ms cubic-bezier(0, 0, 0.2, 1): from 0% strong, 100% large, 0px 0px away, halfway 84% strong, 100% large, 0px 0px away, to 100% strong, 100% large, 0px 0px away | 100ms ease: from 0% strong, 95% large, 0px -8px away, halfway 80% strong, 99% large, 0px -1.6px away, to 100% strong, 100% large, 0px 0px away |
| combobox: Lead | phone light, phone dark | box | 259×148 | 253×170 | 253×170 |
| combobox: Lead | phone light, phone dark | left | 66px | 69px | 69px |
| combobox: Lead | phone light, phone dark | origin | 115px -6px | 127px 85px | 127px -6px |

## The same before and after

| Popup | Width and theme | Property | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| popover: Lead | all | side | bottom | bottom | bottom |
| popover: Lead | all | align | center | center | center |
| popover: Lead | all | gap | 4px | 4px | 4px |
| popover: Lead | desktop light, desktop dark | left | 480px | 480px | 480px |
| popover: Lead | all | corner | 10px | 10px | 10px |
| popover: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| popover: Lead | all | moved | 0px | 0px | 0px |
| popover: Lead | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| popover: Lead | all | keyboard | focus inside | focus inside | focus inside |
| popover: Basic | all | side | bottom | bottom | bottom |
| popover: Basic | all | align | start | start | start |
| popover: Basic | all | gap | 4px | 4px | 4px |
| popover: Basic | all | corner | 10px | 10px | 10px |
| popover: Basic | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| popover: Basic | all | moved | 0px | 0px | 0px |
| popover: Basic | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| popover: Basic | all | keyboard | focus inside | focus inside | focus inside |
| popover: Lead | phone light, phone dark | left | 35px | 35px | 35px |
| popover: Basic | phone light, phone dark | left | 97px | 97px | 97px |
| hover-card: Lead | all | side | bottom | bottom | bottom |
| hover-card: Lead | all | align | center | center | center |
| hover-card: Lead | all | gap | 4px | 4px | 4px |
| hover-card: Lead | desktop light, desktop dark | left | 516px | 516px | 516px |
| hover-card: Lead | all | corner | 10px | 10px | 10px |
| hover-card: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| hover-card: Lead | all | moved | 0px | 0px | 0px |
| hover-card: Lead | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| hover-card: Lead | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| hover-card: Sides, left | desktop light, desktop dark | side | left | left | left |
| hover-card: Sides, left | all | align | center | center | center |
| hover-card: Sides, left | all | gap | 4px | 4px | 4px |
| hover-card: Sides, left | all | contentGap | normal | normal | normal |
| hover-card: Sides, left | all | corner | 10px | 10px | 10px |
| hover-card: Sides, left | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| hover-card: Sides, left | all | moved | 0px | 0px | 0px |
| hover-card: Sides, left | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| hover-card: Sides, left | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| hover-card: Sides, top | all | side | top | top | top |
| hover-card: Sides, top | all | align | center | center | center |
| hover-card: Sides, top | all | gap | 4px | 4px | 4px |
| hover-card: Sides, top | all | contentGap | normal | normal | normal |
| hover-card: Sides, top | all | corner | 10px | 10px | 10px |
| hover-card: Sides, top | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| hover-card: Sides, top | all | moved | 0px | 0px | 0px |
| hover-card: Sides, top | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| hover-card: Sides, top | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| hover-card: Sides, bottom | all | side | bottom | bottom | bottom |
| hover-card: Sides, bottom | all | align | center | center | center |
| hover-card: Sides, bottom | all | gap | 4px | 4px | 4px |
| hover-card: Sides, bottom | all | contentGap | normal | normal | normal |
| hover-card: Sides, bottom | all | corner | 10px | 10px | 10px |
| hover-card: Sides, bottom | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| hover-card: Sides, bottom | all | moved | 0px | 0px | 0px |
| hover-card: Sides, bottom | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| hover-card: Sides, bottom | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| hover-card: Sides, right | desktop light, desktop dark | side | right | right | right |
| hover-card: Sides, right | all | align | center | center | center |
| hover-card: Sides, right | all | gap | 4px | 4px | 4px |
| hover-card: Sides, right | all | contentGap | normal | normal | normal |
| hover-card: Sides, right | all | corner | 10px | 10px | 10px |
| hover-card: Sides, right | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| hover-card: Sides, right | all | moved | 0px | 0px | 0px |
| hover-card: Sides, right | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| hover-card: Sides, right | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| hover-card: Lead | phone light, phone dark | left | 71px | 71px | 71px |
| hover-card: Sides, left | phone light, phone dark | side | right | right | right |
| tooltip: Lead | all | side | top | top | top |
| tooltip: Lead | all | align | center | center | center |
| tooltip: Lead | all | gap | 4px | 4px | 4px |
| tooltip: Lead | all | padding | 6px 12px | 6px 12px | 6px 12px |
| tooltip: Lead | all | contentGap | 6px | 6px | 6px |
| tooltip: Lead | all | corner | 8px | 8px | 8px |
| tooltip: Lead | all | edge | none | none | none |
| tooltip: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| tooltip: Lead | all | moved | 0px | 0px | 0px |
| tooltip: Lead | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| tooltip: Lead | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| tooltip: Sides, left | desktop light, desktop dark | side | left | left | left |
| tooltip: Sides, left | all | align | center | center | center |
| tooltip: Sides, left | all | gap | 4px | 4px | 4px |
| tooltip: Sides, left | all | padding | 6px 12px | 6px 12px | 6px 12px |
| tooltip: Sides, left | all | contentGap | 6px | 6px | 6px |
| tooltip: Sides, left | all | corner | 8px | 8px | 8px |
| tooltip: Sides, left | all | edge | none | none | none |
| tooltip: Sides, left | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| tooltip: Sides, left | all | moved | 0px | 0px | 0px |
| tooltip: Sides, left | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| tooltip: Sides, left | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| tooltip: Sides, top | all | side | top | top | top |
| tooltip: Sides, top | all | align | center | center | center |
| tooltip: Sides, top | all | gap | 4px | 4px | 4px |
| tooltip: Sides, top | all | padding | 6px 12px | 6px 12px | 6px 12px |
| tooltip: Sides, top | all | contentGap | 6px | 6px | 6px |
| tooltip: Sides, top | all | corner | 8px | 8px | 8px |
| tooltip: Sides, top | all | edge | none | none | none |
| tooltip: Sides, top | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| tooltip: Sides, top | all | moved | 0px | 0px | 0px |
| tooltip: Sides, top | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| tooltip: Sides, top | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| tooltip: Sides, bottom | all | side | bottom | bottom | bottom |
| tooltip: Sides, bottom | all | align | center | center | center |
| tooltip: Sides, bottom | all | gap | 4px | 4px | 4px |
| tooltip: Sides, bottom | desktop light, desktop dark | left | 614px | 614px | 614px |
| tooltip: Sides, bottom | all | padding | 6px 12px | 6px 12px | 6px 12px |
| tooltip: Sides, bottom | all | contentGap | 6px | 6px | 6px |
| tooltip: Sides, bottom | all | corner | 8px | 8px | 8px |
| tooltip: Sides, bottom | all | edge | none | none | none |
| tooltip: Sides, bottom | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| tooltip: Sides, bottom | all | moved | 0px | 0px | 0px |
| tooltip: Sides, bottom | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| tooltip: Sides, bottom | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| tooltip: Sides, right | desktop light, desktop dark | side | right | right | right |
| tooltip: Sides, right | all | align | center | center | center |
| tooltip: Sides, right | all | gap | 4px | 4px | 4px |
| tooltip: Sides, right | all | padding | 6px 12px | 6px 12px | 6px 12px |
| tooltip: Sides, right | all | contentGap | 6px | 6px | 6px |
| tooltip: Sides, right | all | corner | 8px | 8px | 8px |
| tooltip: Sides, right | all | edge | none | none | none |
| tooltip: Sides, right | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| tooltip: Sides, right | all | moved | 0px | 0px | 0px |
| tooltip: Sides, right | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| tooltip: Sides, right | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| tooltip: Sides, left | phone light, phone dark | side | right | right | right |
| tooltip: Sides, bottom | phone light, phone dark | left | 169px | 169px | 169px |
| tooltip: Sides, right | phone light, phone dark | side | left | left | left |
| dropdown-menu: Lead | all | side | bottom | bottom | bottom |
| dropdown-menu: Lead | all | align | start | start | start |
| dropdown-menu: Lead | all | gap | 4px | 4px | 4px |
| dropdown-menu: Lead | all | padding | 4px | 4px | 4px |
| dropdown-menu: Lead | all | contentGap | normal | normal | normal |
| dropdown-menu: Lead | all | corner | 10px | 10px | 10px |
| dropdown-menu: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| dropdown-menu: Lead | all | moved | 0px | 0px | 0px |
| dropdown-menu: Lead | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| dropdown-menu: Lead | all | keyboard | focus inside | focus inside | focus inside |
| dropdown-menu: Submenu | desktop light, desktop dark | side | right | right | right |
| dropdown-menu: Submenu | all | align | start | start | start |
| dropdown-menu: Submenu | desktop light, desktop dark | left | 735px | 735px | 735px |
| dropdown-menu: Submenu | all | padding | 4px | 4px | 4px |
| dropdown-menu: Submenu | all | contentGap | normal | normal | normal |
| dropdown-menu: Submenu | all | corner | 10px | 10px | 10px |
| dropdown-menu: Submenu | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| dropdown-menu: Submenu | all | moved | 0px | 0px | 0px |
| dropdown-menu: Submenu | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| dropdown-menu: Submenu | all | keyboard | focus inside | focus inside | focus inside |
| dropdown-menu: Submenu | phone light, phone dark | side | left | left | left |
| context-menu: Lead | all | side | right | right | right |
| context-menu: Lead | all | align | start | start | start |
| context-menu: Lead | desktop light, desktop dark | gap | -299px | -299px | -299px |
| context-menu: Lead | desktop light, desktop dark | left | 501px | 501px | 501px |
| context-menu: Lead | all | padding | 4px | 4px | 4px |
| context-menu: Lead | all | contentGap | normal | normal | normal |
| context-menu: Lead | all | corner | 10px | 10px | 10px |
| context-menu: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| context-menu: Lead | all | moved | 0px | 0px | 0px |
| context-menu: Lead | all | focusAfterEscape | elsewhere | elsewhere | elsewhere |
| context-menu: Lead | all | keyboard | not read | not read | not read |
| context-menu: Submenu | all | side | right | right | right |
| context-menu: Submenu | all | align | start | start | start |
| context-menu: Submenu | all | gap | 0px | 0px | 0px |
| context-menu: Submenu | all | padding | 4px | 4px | 4px |
| context-menu: Submenu | all | contentGap | normal | normal | normal |
| context-menu: Submenu | all | corner | 10px | 10px | 10px |
| context-menu: Submenu | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| context-menu: Submenu | all | moved | 0px | 0px | 0px |
| context-menu: Submenu | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| context-menu: Submenu | all | keyboard | not read | not read | not read |
| menubar: Lead | all | side | bottom | bottom | bottom |
| menubar: Lead | all | align | start | start | start |
| menubar: Lead | all | gap | 8px | 8px | 8px |
| menubar: Lead | all | padding | 4px | 4px | 4px |
| menubar: Lead | all | contentGap | normal | normal | normal |
| menubar: Lead | all | corner | 10px | 10px | 10px |
| menubar: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| menubar: Lead | all | moved | 0px | 0px | 0px |
| menubar: Lead | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| menubar: Lead | all | keyboard | focus inside | focus inside | focus inside |
| menubar: Submenu | all | side | right | right | right |
| menubar: Submenu | all | align | start | start | start |
| menubar: Submenu | all | gap | 0px | 0px | 0px |
| menubar: Submenu | all | padding | 4px | 4px | 4px |
| menubar: Submenu | all | contentGap | normal | normal | normal |
| menubar: Submenu | all | corner | 10px | 10px | 10px |
| menubar: Submenu | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| menubar: Submenu | all | moved | 0px | 0px | 0px |
| menubar: Submenu | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| menubar: Submenu | all | keyboard | focus inside | focus inside | focus inside |
| navigation-menu: Lead | all | side | bottom | bottom | bottom |
| navigation-menu: Lead | all | align | start | start | start |
| navigation-menu: Lead | all | gap | 8px | 8px | 8px |
| navigation-menu: Lead | all | padding | 0px | 0px | 0px |
| navigation-menu: Lead | all | contentGap | normal | normal | normal |
| navigation-menu: Lead | all | corner | 10px | 10px | 10px |
| navigation-menu: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| navigation-menu: Lead | all | moved | 0px | 0px | 0px |
| navigation-menu: Lead | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| navigation-menu: Lead | phone light, phone dark | left | 5px | 5px | 5px |
| select: Lead, over its trigger | desktop light, desktop dark | side | none | none | none |
| select: Lead, over its trigger | desktop light, desktop dark | gap | over it | over it | over it |
| select: Lead, over its trigger | all | padding | 0px | 0px | 0px |
| select: Lead, over its trigger | all | contentGap | normal | normal | normal |
| select: Lead, over its trigger | all | corner | 10px | 10px | 10px |
| select: Lead, over its trigger | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| select: Lead, over its trigger | all | moved | 0px | 0px | 0px |
| select: Lead, over its trigger | all | opens | at once | at once | at once |
| select: Lead, over its trigger | all | closes | at once | at once | at once |
| select: Lead, over its trigger | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| select: Beside its trigger | all | side | bottom | bottom | bottom |
| select: Beside its trigger | all | align | center | center | center |
| select: Beside its trigger | all | gap | 4px | 4px | 4px |
| select: Beside its trigger | all | padding | 0px | 0px | 0px |
| select: Beside its trigger | all | contentGap | normal | normal | normal |
| select: Beside its trigger | all | corner | 10px | 10px | 10px |
| select: Beside its trigger | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| select: Beside its trigger | all | moved | 0px | 0px | 0px |
| select: Beside its trigger | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| select: Lead, over its trigger | phone light, phone dark | side | bottom | bottom | bottom |
| select: Lead, over its trigger | phone light, phone dark | align | center | center | center |
| select: Lead, over its trigger | phone light, phone dark | gap | 4px | 4px | 4px |
| select: Lead, over its trigger | phone light, phone dark | left | 99px | 99px | 99px |
| combobox: Lead | all | side | bottom | bottom | bottom |
| combobox: Lead | all | padding | 0px | 0px | 0px |
| combobox: Lead | all | contentGap | normal | normal | normal |
| combobox: Lead | all | corner | 10px | 10px | 10px |
| combobox: Lead | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| combobox: Lead | all | moved | 0px | 0px | 0px |
| combobox: Lead | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| combobox: Lead | all | keyboard | focus on its trigger | focus on its trigger | focus on its trigger |
| combobox: In a popup | all | align | start | start | start |
| combobox: In a popup | all | box | 284×288 | 284×288 | 284×288 |
| combobox: In a popup | all | gap | 6px | 6px | 6px |
| combobox: In a popup | desktop light, desktop dark | left | 512px | 512px | 512px |
| combobox: In a popup | all | padding | 0px | 0px | 0px |
| combobox: In a popup | all | contentGap | normal | normal | normal |
| combobox: In a popup | all | corner | 10px | 10px | 10px |
| combobox: In a popup | all | hits | 5 of 5 | 5 of 5 | 5 of 5 |
| combobox: In a popup | all | moved | 0px | 0px | 0px |
| combobox: In a popup | all | focusAfterEscape | on its trigger | on its trigger | on its trigger |
| combobox: In a popup | all | keyboard | focus inside | focus inside | focus inside |
| combobox: In a popup | phone light, phone dark | left | 67px | 67px | 67px |

## With reduced motion and in forced colors, after

| Popup | Width and theme | Reduced motion opens | Edge in forced colors |
| --- | --- | --- | --- |
| popover: Lead | desktop light | at once | 1px border |
| popover: Basic | desktop light | at once | 1px border |
| popover: Lead | desktop dark | at once | 1px border |
| popover: Basic | desktop dark | at once | 1px border |
| popover: Lead | phone light | at once | 1px border |
| popover: Basic | phone light | at once | 1px border |
| popover: Lead | phone dark | at once | 1px border |
| popover: Basic | phone dark | at once | 1px border |
| hover-card: Lead | desktop light | at once | 1px border |
| hover-card: Sides, left | desktop light | at once | 1px border |
| hover-card: Sides, top | desktop light | at once | 1px border |
| hover-card: Sides, bottom | desktop light | at once | 1px border |
| hover-card: Sides, right | desktop light | at once | 1px border |
| hover-card: Lead | desktop dark | at once | 1px border |
| hover-card: Sides, left | desktop dark | at once | 1px border |
| hover-card: Sides, top | desktop dark | at once | 1px border |
| hover-card: Sides, bottom | desktop dark | at once | 1px border |
| hover-card: Sides, right | desktop dark | at once | 1px border |
| hover-card: Lead | phone light | at once | 1px border |
| hover-card: Sides, left | phone light | at once | 1px border |
| hover-card: Sides, top | phone light | at once | 1px border |
| hover-card: Sides, bottom | phone light | at once | 1px border |
| hover-card: Sides, right | phone light | at once | 1px border |
| hover-card: Lead | phone dark | at once | 1px border |
| hover-card: Sides, left | phone dark | at once | 1px border |
| hover-card: Sides, top | phone dark | at once | 1px border |
| hover-card: Sides, bottom | phone dark | at once | 1px border |
| hover-card: Sides, right | phone dark | at once | 1px border |
| tooltip: Lead | desktop light | at once | none |
| tooltip: Sides, left | desktop light | at once | none |
| tooltip: Sides, top | desktop light | at once | none |
| tooltip: Sides, bottom | desktop light | at once | none |
| tooltip: Sides, right | desktop light | at once | none |
| tooltip: Lead | desktop dark | at once | none |
| tooltip: Sides, left | desktop dark | at once | none |
| tooltip: Sides, top | desktop dark | at once | none |
| tooltip: Sides, bottom | desktop dark | at once | none |
| tooltip: Sides, right | desktop dark | at once | none |
| tooltip: Lead | phone light | at once | none |
| tooltip: Sides, left | phone light | at once | none |
| tooltip: Sides, top | phone light | at once | none |
| tooltip: Sides, bottom | phone light | at once | none |
| tooltip: Sides, right | phone light | at once | none |
| tooltip: Lead | phone dark | at once | none |
| tooltip: Sides, left | phone dark | at once | none |
| tooltip: Sides, top | phone dark | at once | none |
| tooltip: Sides, bottom | phone dark | at once | none |
| tooltip: Sides, right | phone dark | at once | none |
| dropdown-menu: Lead | desktop light | at once | 1px border |
| dropdown-menu: Submenu | desktop light | at once | 1px border |
| dropdown-menu: Lead | desktop dark | at once | 1px border |
| dropdown-menu: Submenu | desktop dark | at once | not read |
| dropdown-menu: Lead | phone light | at once | 1px border |
| dropdown-menu: Submenu | phone light | at once | 1px border |
| dropdown-menu: Lead | phone dark | at once | 1px border |
| dropdown-menu: Submenu | phone dark | at once | 1px border |
| context-menu: Lead | desktop light | at once | 1px border |
| context-menu: Submenu | desktop light | at once | 1px border |
| context-menu: Lead | desktop dark | at once | 1px border |
| context-menu: Submenu | desktop dark | at once | 1px border |
| context-menu: Lead | phone light | at once | 1px border |
| context-menu: Submenu | phone light | at once | 1px border |
| context-menu: Lead | phone dark | at once | 1px border |
| context-menu: Submenu | phone dark | at once | 1px border |
| menubar: Lead | desktop light | at once | 1px border |
| menubar: Submenu | desktop light | at once | not read |
| menubar: Lead | desktop dark | at once | 1px border |
| menubar: Submenu | desktop dark | at once | not read |
| menubar: Lead | phone light | at once | 1px border |
| menubar: Submenu | phone light | at once | 1px border |
| menubar: Lead | phone dark | at once | 1px border |
| menubar: Submenu | phone dark | at once | 1px border |
| navigation-menu: Lead | desktop light | at once | 1px border |
| navigation-menu: Lead | desktop dark | at once | 1px border |
| navigation-menu: Lead | phone light | at once | 1px border |
| navigation-menu: Lead | phone dark | at once | 1px border |
| select: Lead, over its trigger | desktop light | at once | 1px border |
| select: Beside its trigger | desktop light | at once | 1px border |
| select: Lead, over its trigger | desktop dark | at once | 1px border |
| select: Beside its trigger | desktop dark | at once | 1px border |
| select: Lead, over its trigger | phone light | at once | 1px border |
| select: Beside its trigger | phone light | at once | 1px border |
| select: Lead, over its trigger | phone dark | at once | 1px border |
| select: Beside its trigger | phone dark | at once | 1px border |
| combobox: Lead | desktop light | at once | 1px border |
| combobox: In a popup | desktop light | at once | 1px border |
| combobox: Lead | desktop dark | at once | 1px border |
| combobox: In a popup | desktop dark | at once | 1px border |
| combobox: Lead | phone light | at once | 1px border |
| combobox: In a popup | phone light | at once | 1px border |
| combobox: Lead | phone dark | at once | 1px border |
| combobox: In a popup | phone dark | at once | 1px border |
