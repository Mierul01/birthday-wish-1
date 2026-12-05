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
