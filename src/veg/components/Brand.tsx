type BrandProps = {
  tone?: 'dark' | 'light'
}

export function Brand({ tone = 'dark' }: BrandProps) {
  const primary = tone === 'light' ? '#f8f3e7' : '#1e4632'
  const soft = tone === 'light' ? 'rgba(248,243,231,0.72)' : '#4f5f48'

  return (
    <span className="flex items-center gap-2.5">
      <svg
        width="38"
        height="38"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="22" cy="22" r="21" stroke={primary} strokeWidth="1.5" opacity="0.35" />
        {/* Andean peaks */}
        <path
          d="M8 30 L16 17 L21 24 L28 12 L36 30 Z"
          fill="none"
          stroke={primary}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Sprout */}
        <path d="M22 33 L22 24" stroke="#c25b39" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M22 26 C18 25 16.5 22 17 19 C20 19.5 22 21.5 22 26 Z"
          fill="#4a7c47"
        />
        <path
          d="M22 24 C25.5 23 27.5 20.5 27.5 17.5 C24 18 22 20 22 24 Z"
          fill="#e0a428"
        />
      </svg>
      <span className="leading-none">
        <span
          className="vv-display block text-[1.15rem] font-semibold tracking-tight"
          style={{ color: primary }}
        >
          Sumaq Chakra
        </span>
        <span
          className="vv-label block text-[0.52rem]"
          style={{ color: soft, letterSpacing: '0.24em' }}
        >
          Valle Sagrado
        </span>
      </span>
    </span>
  )
}
