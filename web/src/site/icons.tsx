import type { ReactNode } from "react"

const paths = {
  cross: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  car: <path d="M3 16v-4l2.5-6h13L21 12v4zM3 12h18M6 16v3M18 16v3" />,
  bulb: <path d="M9 18h6M10 21h4M8 15a6 6 0 1 1 8 0z" />,
  truck: (
    <>
      <path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z" />
      <circle cx="6.5" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </>
  ),
  window: <path d="M4 20V9l6-5h10v16zM4 12h16" />,
  bump: <path d="M12 3l10 18H2zM12 10v5M12 18v.01" />,
  check: <path d="M4 12l5 5L20 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  whatsapp: (
    <>
      <path d="M4 20l1.3-3.900A8 8 0 1 1 8 19z" />
      <path d="M9 9.500c.3 2 1.8 3.8 4 4.700l1.2-1.2 2 1-.4 1.600c-3.5.2-7.3-3.3-7.6-7l1.6-.5 1 2z" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

const YELLOW = "#FFCC00"
const INK = "#1D1F22"

const carBody = (
  <g fill={INK}>
    <path d="M31 48 36.5 33.5Q38 30 42 30H58Q62 30 63.5 33.5L69 48Z" />
    <rect x="25.5" y="44" width="49" height="21.5" rx="8" />
    <rect x="29.5" y="60" width="9.5" height="11" rx="3" />
    <rect x="61" y="60" width="9.5" height="11" rx="3" />
  </g>
)

/** The logo's symbol: a friendly car on a road sign ("mitra" means friend). */
export function Mark() {
  return (
    <svg className="mk" aria-hidden="true" viewBox="0 0 100 100">
      <rect x="16" y="16" width="68" height="68" rx="11" transform="rotate(45 50 50)" fill={YELLOW} />
      <rect x="20.5" y="20.5" width="59" height="59" rx="7.5" transform="rotate(45 50 50)" fill="none" stroke={INK} strokeWidth="4" />
      <g transform="translate(50 50) scale(.84) translate(-50 -50.5)">
        {carBody}
        <path fill={YELLOW} d="M37.5 44.5 41 35.5H59L62.5 44.5Z" />
        <circle cx="35" cy="52.5" r="4" fill={YELLOW} />
        <circle cx="65" cy="52.5" r="4" fill={YELLOW} />
        <path d="M43 54Q50 62 57 54" fill="none" stroke={YELLOW} strokeWidth="3.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** The symbol for tiny sizes: no inner border and no smile. public/favicon.svg is the same drawing. */
export function MiniMark() {
  return (
    <svg className="mini" aria-hidden="true" viewBox="0 0 100 100">
      <rect x="16" y="16" width="68" height="68" rx="9" transform="rotate(45 50 50)" fill={YELLOW} />
      <g transform="translate(50 50) scale(1.02) translate(-50 -50.5)">
        {carBody}
        <g fill={YELLOW}>
          <path d="M39 43.5 42 36H58L61 43.5Z" />
          <circle cx="36" cy="54" r="5" />
          <circle cx="64" cy="54" r="5" />
        </g>
      </g>
    </svg>
  )
}

export function Logo() {
  return (
    <a className="lock" href="#top" aria-label="Carmitra by WeSafeQR, home">
      <Mark />
      <span>
        Carmitra<small>by WeSafeQR</small>
      </span>
    </a>
  )
}
