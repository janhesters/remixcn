# Batch #253: Input, Input Group, Input OTP and Textarea

[#253](https://github.com/janhesters/remixcn/issues/253) compares these four components with shadcn's Base UI reference and ports the reference's examples in its order. Each component's page explains its result:

- [Input](../../input.md)
- [Input Group](../../input-group.md)
- [Input OTP](../../input-otp.md)
- [Textarea](../../textarea.md)

Form is a RemixCN-only companion page, and the same batch checks it. Its check is in [Input](../../input.md#form-companion-page).

## What's here

- [`specs.ts`](specs.ts) maps each reference example to its RemixCN example and lists the parts the capture measures. Each example's root is the first child of the preview that renders, so shadcn's `<noscript>` before its Input OTP is skipped. `PARITY_PHASE=baseline` maps the examples the public site shipped before this batch, so the baseline run reproduces.
- [`interactions.ts`](interactions.ts) scripts the same steps on both sites for every example, in light and dark at 1280×800 and 390×844:
  - hover over the control;
  - Tab from just before the example, and the focus ring it draws;
  - typing, plus a Backspace in a one-time code;
  - in a textarea, four more lines and the size change;
  - in an input group, a press on its first addon and where focus goes;
  - opening each popover or menu trigger in turn, then Escape and where focus goes back; the first trigger's screenshot is `popup-open`, the next `popup-open-2`;
  - in an example with a form or a submit button, the submits typing caused, then a submit with valid made-up values, the fields it sent and the preview's status line, and its reset or Cancel button and the values it leaves. Its screenshots after each are `submitted` and `reset`.

  It counts only the animations on the example and on a popup it opened, never another example's. It writes each component's `interactions.json` and interaction screenshot pairs.
- [`form-companion.ts`](form-companion.ts) checks the Form companion page: each preview, once it hydrated, with no `inert` left on it or inside it, InvoiceForm's submit and Reset, the install command, Usage, View Code and a direct link.

## Rerun it

Baseline, against the public sites:

```sh
PARITY_PHASE=baseline bun run parity:capture input
node docs/component-parity/batches/253/interactions.ts --evidence docs/component-parity/evidence --phase baseline
```

Fix, against the Pages build of a commit:

```sh
bun run build:site && PORT=4753 bun run preview:site
bun run parity:capture input --remixcn http://localhost:4753 --ref <commit>
node docs/component-parity/batches/253/interactions.ts --evidence docs/component-parity/evidence --phase fix --remixcn http://localhost:4753 --ref <commit>
```

Swap `input` for `input-group`, `input-otp` or `textarea`; `interactions.ts --only input,textarea` runs only the components it names. Copy each run's `capture.json`, `summary.md` and `pairs/` into `evidence/<component>/`, or into `evidence/<component>/baseline/` for the baseline.
