// RemixCN Direction: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Direction is plain HTML: write dir and lang on the element that holds the
// text, such as <div dir="rtl" lang="ar">, and the browser lays out its
// subtree, logical properties and :dir() selectors from it, also before any
// script runs. In the browser, directionOf(element) reads the direction an
// element takes from itself and its ancestors.
export { directionOf } from '#remixcn/lib/styles.ts'
export type { Direction } from '#remixcn/lib/styles.ts'
