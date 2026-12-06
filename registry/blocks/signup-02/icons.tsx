// RemixCN Signup 02: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// Icon paths from Lucide 0.474.0 (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'

// The block's own pictures: Lucide's Gallery Vertical End, which shadcn's
// block names for the logo, and the filled GitHub mark of shadcn's block, on
// Icon's 24 by 24 grid, and shadcn's placeholder image for the cover. Replace
// them with your app's icons and image as you like.

/** Rows of a gallery, the logo of a made-up company. */
export function GalleryIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path d="M7 2h10" />
      <path d="M5 6h14" />
      <rect width="18" height="12" x="3" y="10" rx="2" />
    </Icon>
  )
}

export function GitHubIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon label={handle.props.label} data-icon={handle.props['data-icon']}>
      <path
        fill="currentColor"
        stroke="none"
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </Icon>
  )
}

const tone = (light: string, dark: string) => `light-dark(${light}, ${dark})`

// shadcn's placeholder.svg, drawn inline so the block ships no image file. Each
// color's dark value is the light one at the 20% brightness shadcn's
// dark:brightness-[0.2] filter gives it; every color is a gray, so its
// grayscale filter changes nothing.
const coverStyle = css({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  '& [data-tone="base"]': { fill: tone('#eaeaea', '#2f2f2f') },
  '& [data-tone="disc"]': { fill: tone('#fafafa', '#323232') },
  '& [data-tone="hub"]': { fill: tone('#ffffff', '#333333') },
  '& [data-tone="ink"]': { fill: tone('#666666', '#141414') },
  '& [data-tone="line"]': { stroke: tone('#c9c9c9', '#282828') },
  '& stop': { stopColor: tone('#c9c9c9', '#282828') },
})

function Fade(handle: Handle<{ id: string; x1: string; x2: string; y1: string; y2: string }>) {
  return () => {
    let { id, x1, x2, y1, y2 } = handle.props
    return (
      <linearGradient id={id} x1={x1} x2={x2} y1={y1} y2={y2} gradientUnits="userSpaceOnUse">
        <stop stop-opacity="0" />
        <stop offset=".208" />
        <stop offset=".792" />
        <stop offset="1" stop-opacity="0" />
      </linearGradient>
    )
  }
}

/**
 * The cover's picture: shadcn's placeholder, filling its box as object-fit: cover would. Its gradients and clip
 * take ids from its own handle, so each cover on a page draws with its own definitions and theme.
 */
export function CoverImage(handle: Handle) {
  let id = (name: string) => `signup-02-cover-${handle.id}-${name}`
  let ref = (name: string) => `url(#${id(name)})`
  return () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 1200"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      mix={coverStyle}
    >
      <rect data-tone="base" width="1200" height="1200" rx="3" />
      <g opacity=".5">
        <g opacity=".5">
          <path
            data-tone="disc"
            d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"
          />
          <path
            data-tone="line"
            stroke-width="2.418"
            d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"
          />
        </g>
        <path
          stroke={ref('a')}
          stroke-width="2.418"
          d="M0-1.209h553.581"
          transform="scale(1 -1) rotate(45 1163.11 91.165)"
        />
        <path stroke={ref('b')} stroke-width="2.418" d="M404.846 598.671h391.726" />
        <path stroke={ref('c')} stroke-width="2.418" d="M599.5 795.742V404.017" />
        <path stroke={ref('d')} stroke-width="2.418" d="m795.717 796.597-391.441-391.44" />
        <path
          data-tone="hub"
          d="M600.709 656.704c-31.384 0-56.825-25.441-56.825-56.824 0-31.384 25.441-56.825 56.825-56.825 31.383 0 56.824 25.441 56.824 56.825 0 31.383-25.441 56.824-56.824 56.824Z"
        />
        <g clip-path={ref('e')}>
          <path
            data-tone="ink"
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M616.426 586.58h-31.434v16.176l3.553-3.554.531-.531h9.068l.074-.074 8.463-8.463h2.565l7.18 7.181V586.58Zm-15.715 14.654 3.698 3.699 1.283 1.282-2.565 2.565-1.282-1.283-5.2-5.199h-6.066l-5.514 5.514-.073.073v2.876a2.418 2.418 0 0 0 2.418 2.418h26.598a2.418 2.418 0 0 0 2.418-2.418v-8.317l-8.463-8.463-7.181 7.181-.071.072Zm-19.347 5.442v4.085a6.045 6.045 0 0 0 6.046 6.045h26.598a6.044 6.044 0 0 0 6.045-6.045v-7.108l1.356-1.355-1.282-1.283-.074-.073v-17.989h-38.689v23.43l-.146.146.146.147Z"
          />
        </g>
        <path
          data-tone="line"
          stroke-width="2.418"
          d="M600.709 656.704c-31.384 0-56.825-25.441-56.825-56.824 0-31.384 25.441-56.825 56.825-56.825 31.383 0 56.824 25.441 56.824 56.825 0 31.383-25.441 56.824-56.824 56.824Z"
        />
      </g>
      <defs>
        <Fade id={id('a')} x1="554.061" x2="-.48" y1=".083" y2=".087" />
        <Fade id={id('b')} x1="796.912" x2="404.507" y1="599.963" y2="599.965" />
        <Fade id={id('c')} x1="600.792" x2="600.794" y1="403.677" y2="796.082" />
        <Fade id={id('d')} x1="404.85" x2="796.972" y1="403.903" y2="796.02" />
        <clipPath id={id('e')}>
          <path d="M581.364 580.535h38.689v38.689h-38.689z" />
        </clipPath>
      </defs>
    </svg>
  )
}
