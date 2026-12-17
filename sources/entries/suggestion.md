| RemixCN file | Upstream | What changed |
| --- | --- | --- |
| `registry/examples/suggestion.tsx` | At the shadcn/ui commit: `apps/v4/content/docs/ai-elements/base/suggestion.mdx` and its demo `apps/v4/examples/base/suggestion-demo.tsx` | Exposes `suggestions()`, `suggestion()` and their event from `registry/lib/suggestion-mixins.tsx`, which holds the port (#1235), and composes them in the demo with Button, as the page does. A label wider than the row wraps, as Button's do. The demo's replies are invented. `docs/components/suggestion.md` maps every part. |
