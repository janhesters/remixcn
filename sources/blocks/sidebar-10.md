| RemixCN file | Upstream | What changed |
| --- | --- | --- |
| `registry/blocks/sidebar-10/` | At the shadcn/ui commit: `apps/v4/registry/bases/base/blocks/sidebar-10/` | Built on RemixCN's Sidebar and the components its item lists, with the Lucide icons the block names, in `icons.tsx`, in place of the icon placeholder. Links point at `#` and forms keep their data on the page, so the demo writes nothing. The page actions open in a Popover only when pressed; upstream opens it as the page loads. The star is a toggle button with `aria-pressed`, and the workspaces open as native `<details>`. |
