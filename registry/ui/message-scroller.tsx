// RemixCN Message Scroller: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
export {
  getMessageScroller,
  messageScroller,
  watchMessageScrollerScrollable,
  watchMessageScrollerVisibility,
} from '#remixcn/lib/message-scroller-mixins.tsx'
export type {
  MessageScrollerApi,
  MessageScrollerContextProps,
  MessageScrollerDefaultScrollPosition,
  MessageScrollerItemOptions,
  MessageScrollerJumpOptions,
  MessageScrollerScrollable,
  MessageScrollerScrollAlign,
  MessageScrollerScrollOptions,
  MessageScrollerViewportOptions,
  MessageScrollerVisibility,
} from '#remixcn/lib/message-scroller-mixins.tsx'
export { onScrollFollowChange, ScrollFollowChangeEvent } from '#remixcn/lib/scroll-follow.ts'
export type { ScrollFollowCause } from '#remixcn/lib/scroll-follow.ts'
