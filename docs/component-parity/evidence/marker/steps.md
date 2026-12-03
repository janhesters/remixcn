# marker: scripted steps

Captured 2026-12-03T16:51:40.702Z with Chromium 156.0.8078.4, headless, by `node docs/component-parity/steps-254.ts marker`. [steps.json](steps.json) holds every outcome.

- shadcn: https://ui.shadcn.com/docs/components/base/marker, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4472/docs/components/marker/, 033636f5

Each example runs on a fresh page in both sites, its steps in order. Outcomes are read once the step settles, at 1280×800 in the light theme; the pairs show every size and theme. "Same" compares focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. Pixel offsets and an entrance's first frame and timing are listed but not compared.

| Example | Step | Same | shadcn | RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Links and Buttons | Enter on View the pull request | no | focus on the page; URL fragment #links-and-buttons | focus on a "View the pull request"; status: The example's link stayed on this page. It goes to #example-links-and-buttons. | [desktop-light](steps/links-and-buttons-1-desktop-light.webp), [desktop-dark](steps/links-and-buttons-1-desktop-dark.webp), [mobile-light](steps/links-and-buttons-1-mobile-light.webp), [mobile-dark](steps/links-and-buttons-1-mobile-dark.webp) |
| Links and Buttons | Enter on Revert this change | no | focus on button "Revert this change"; URL fragment #links-and-buttons; toast: You clicked the revert button | focus on button "Revert this change"; toast: You clicked the revert button; status: The example's link stayed on this page. It goes to #example-links-and-buttons. | [desktop-light](steps/links-and-buttons-2-desktop-light.webp), [desktop-dark](steps/links-and-buttons-2-desktop-dark.webp), [mobile-light](steps/links-and-buttons-2-mobile-light.webp), [mobile-dark](steps/links-and-buttons-2-mobile-dark.webp) |
