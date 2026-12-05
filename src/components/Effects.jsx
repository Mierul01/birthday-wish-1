// Small React Bits-style effects (reactbits.dev) built on motion/react.
import { motion } from 'motion/react'

export function SplitText({ text, className = '', delay = 0, stagger = 0.045 }) {
  let n = 0
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} className="split-word" aria-hidden>
          {[...word].map((ch, i) => {
            const k = n++
            return (
              <motion.span
                key={i}
                style={{ display: 'inline-block' }}
                initial={{ y: '90%', opacity: 0, rotate: 8 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                transition={{ delay: delay + k * stagger, type: 'spring', stiffness: 240, damping: 20 }}
              >
                {ch}
              </motion.span>
            )
          })}
          {w < text.split(' ').length - 1 && ' '}
        </span>
      ))}
    </span>
  )
}

export function ShinyText({ children, className = '' }) {
  return <span className={`shiny ${className}`}>{children}</span>
}

// Gentle falling rose petals.
const PETALS = Array.from({ length: 8 }, (_, i) => ({
  left: (i * 37 + 6) % 100,
  delay: -((i * 1.9) % 14),
  dur: 11 + ((i * 7) % 8),
  size: 9 + ((i * 5) % 7),
  drift: ((i % 2 ? 1 : -1) * (30 + ((i * 13) % 60))),
  hue: i % 3,
}))

export function Petals() {
  return (
    <div className="petals" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className={`petal tone-${p.hue}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 0.8,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  )
}

// Twinkling star field, generated once.
const STARS = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 61.7) % 100,
  y: (i * 37.3) % 72,
  s: i % 9 === 0 ? 2.4 : i % 3 === 0 ? 1.6 : 1,
  d: (i % 7) * 0.6,
}))

export function Stars() {
  return (
    <div className="stars" aria-hidden>
      {STARS.map((st, i) => (
        <i key={i} style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, animationDelay: `${st.d}s` }} />
      ))}
    </div>
  )
}

// Layered hills at dusk for the Senja style, with a few lit windows of a small town.
export function Hills() {
  return (
    <svg className="hills" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden>
      <path d="M0,150 C180,90 330,120 480,140 C640,160 760,80 940,100 C1110,118 1260,150 1440,110 L1440,300 L0,300 Z" fill="#46507a" opacity=".55" />
      <path d="M0,200 C160,160 300,170 470,190 C640,210 780,150 960,165 C1140,180 1290,205 1440,180 L1440,300 L0,300 Z" fill="#2a3358" />
      <path d="M0,245 C200,225 380,235 560,248 C760,262 940,228 1120,236 C1260,242 1360,250 1440,244 L1440,300 L0,300 Z" fill="#161d38" />
      {[[210, 228], [236, 232], [520, 244], [1010, 230], [1046, 226], [1190, 238]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="5" height="5" fill="#ffcf7a" opacity=".85" />
      ))}
    </svg>
  )
}
