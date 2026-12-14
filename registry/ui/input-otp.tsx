// RemixCN Input OTP: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and input-otp (MIT, Copyright (c) 2024 Guilherme Rodz).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
export {
  InputOTPChangeEvent,
  InputOTPCompleteEvent,
  inputOTP,
  onInputOTPChange,
  onInputOTPComplete,
  REGEXP_ONLY_CHARS,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
  sanitizeOTP,
} from '#remixcn/lib/input-otp-mixins.tsx'
export type {
  InputOTPChangeReason,
  InputOTPContextProps,
  InputOTPInputOptions,
  InputOTPSlotState,
  InputOTPState,
} from '#remixcn/lib/input-otp-mixins.tsx'
