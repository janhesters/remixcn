DB-Eric I: Focus evidence for ticket #1095

Dialog's "With form" example on the Dialog fixture page. Focus is on the Username field (keyboard Tab from Name). Then a render hides that field, by its inline style (`display: none`) or by a class on its field (`.gone { display: none }`). Two animation frames and 100 ms later, the active element is read and the open dialog is captured.

- `before-*`: main at e483d57, without the fix. Focus falls to the page body; no control in the dialog has the ring.
- `after-*`: the PR's change. Focus moves to the Name field in the open dialog, which shows the ring.

`before.json` and `after.json` hold the active element each engine reported.
