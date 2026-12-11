const STROKE_STYLE = {
  stroke: '#1b1813',
  strokeWidth: 4,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
}

const STICKER_COLORS = ['#ffa6d0', '#8fd3ff', '#ffd94a', '#9fe8c4', '#c7b2ff']

/**
 * Smiling blob sticker placed on the front-right door of each cardboard box.
 */
export function SmileySticker({ className = '', fill = '#ffa6d0' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <path
        d="M50 8C72 6 94 22 92 48c-2 26-20 46-44 44C24 90 6 72 8 48 10 26 28 10 50 8Z"
        fill={fill}
        stroke="#1b1813"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="44" r="5" fill="#1b1813" />
      <circle cx="64" cy="44" r="5" fill="#1b1813" />
      <path
        d="M36 64c8 8 20 8 28 0"
        fill="none"
        stroke="#1b1813"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * Decorative doodle sticker placed on the top face of each cardboard box.
 */
export function TopSticker({ kind }) {
  const color = STICKER_COLORS[kind % 5]
  const variant = kind % 5

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {variant === 0 && (
        <path
          d="M50 8l11 26 28 3-21 19 6 28-24-14-24 14 6-28L11 37l28-3Z"
          fill={color}
          {...STROKE_STYLE}
        />
      )}

      {variant === 1 && (
        <>
          <circle cx="50" cy="50" r="38" fill={color} {...STROKE_STYLE} />
          <circle cx="38" cy="44" r="4" fill="#1b1813" />
          <circle cx="62" cy="44" r="4" fill="#1b1813" />
          <path d="M36 60c8 8 20 8 28 0" fill="none" {...STROKE_STYLE} />
        </>
      )}

      {variant === 2 && (
        <>
          <circle cx="50" cy="50" r="22" fill={color} {...STROKE_STYLE} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="50"
              y1="12"
              x2="50"
              y2="22"
              transform={`rotate(${angle} 50 50)`}
              {...STROKE_STYLE}
            />
          ))}
        </>
      )}

      {variant === 3 && (
        <>
          <rect
            x="12"
            y="22"
            width="76"
            height="56"
            rx="18"
            fill={color}
            {...STROKE_STYLE}
          />
          <path d="M26 50q8-12 16 0t16 0 16 0" fill="none" {...STROKE_STYLE} />
        </>
      )}

      {variant === 4 && (
        <>
          <g fill={color} {...STROKE_STYLE}>
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse
                key={angle}
                cx="50"
                cy="26"
                rx="13"
                ry="18"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}
          </g>
          <circle cx="50" cy="50" r="10" fill="#ffd94a" {...STROKE_STYLE} />
        </>
      )}
    </svg>
  )
}

/**
 * Playful doodle illustration inside Box 01 (Introduction).
 */
export function IntroDoodle() {
  return (
    <svg className="intro-doodle" viewBox="0 0 220 180" aria-hidden="true">
      <rect
        x="40"
        y="70"
        width="140"
        height="90"
        rx="6"
        fill="#ee6a2a"
        stroke="#1b1813"
        strokeWidth="4"
      />
      <path
        d="M40 70l30-24h80l30 24"
        fill="#c24f19"
        stroke="#1b1813"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="104"
        y="46"
        width="12"
        height="24"
        fill="#d6b88c"
        stroke="#1b1813"
        strokeWidth="3"
      />
      <circle cx="90" cy="110" r="5" fill="#1b1813" />
      <circle cx="130" cy="110" r="5" fill="#1b1813" />
      <path
        d="M92 130c10 9 26 9 36 0"
        fill="none"
        stroke="#1b1813"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M110 6v26M96 32h28l-6 14h-16Z"
        fill="#a3a7ae"
        stroke="#1b1813"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M24 40l6 12 12 2-9 9 2 12-11-6-11 6 2-12-9-9 12-2Z"
        fill="#ffd94a"
        stroke="#1b1813"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M186 36c10-6 20 6 10 14"
        fill="none"
        stroke="#e85b9d"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
