# message: scripted steps

Captured 2026-12-03T16:58:27.499Z with Chromium 156.0.8078.4, headless, by `node docs/component-parity/steps-254.ts message`. [steps.json](steps.json) holds every outcome.

- shadcn: https://ui.shadcn.com/docs/components/base/message, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4472/docs/components/message/, 033636f5

Each example runs on a fresh page in both sites, its steps in order. Outcomes are read once the step settles, at 1280×800 in the light theme; the pairs show every size and theme. "Same" compares focus, what is open, toasts, statuses, the target's state, the URL fragment, the selected tab, each transcript's first visible row and whether it sits at its end, and which properties a new row animates. Pixel offsets and an entrance's first frame and timing are listed but not compared.

| Example | Step | Same | shadcn | RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Actions | Click Copy | no | focus on button "Copy"; aria-label=Copy | focus on button "Copied"; status: Copied / Failed to send; aria-label=Copied | [desktop-light](steps/actions-1-desktop-light.webp), [desktop-dark](steps/actions-1-desktop-dark.webp), [mobile-light](steps/actions-1-mobile-light.webp), [mobile-dark](steps/actions-1-mobile-dark.webp) |
| Actions | Click Like | no | focus on button "Like"; aria-label=Like | focus on button "Like"; status: Copied / Failed to send; aria-pressed=true aria-label=Like | [desktop-light](steps/actions-2-desktop-light.webp), [desktop-dark](steps/actions-2-desktop-dark.webp), [mobile-light](steps/actions-2-mobile-light.webp), [mobile-dark](steps/actions-2-mobile-dark.webp) |
| Attachment | Click Download | yes | focus on button "Download"; aria-label=Download | focus on button "Download"; aria-label=Download | [desktop-light](steps/attachment-1-desktop-light.webp), [desktop-dark](steps/attachment-1-desktop-dark.webp), [mobile-light](steps/attachment-1-mobile-light.webp), [mobile-dark](steps/attachment-1-mobile-dark.webp) |
