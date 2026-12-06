// Background for the Kad styles: a bunting garland, glossy balloons at the corners,
// soft out-of-focus lights and a little confetti on the table. Kept to the edges so
// the card stays the only thing in the middle.

const FLAG_COLOURS = ['#f26d8f', '#f7b267', '#8cc8ec', '#fff4e4', '#9fcfa8']

// Points along one swag of string (a quadratic curve) with a flag hanging at each.
function Swag({ x0, x1, sag, y = 6, count, offset = 0 }) {
  const cx = (x0 + x1) / 2
  const pt = (t) => {
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t ** 2 * x1
    const yy = (1 - t) ** 2 * y + 2 * (1 - t) * t * (y + sag * 2) + t ** 2 * y
    return [x, yy]
  }
  const flags = []
  for (let i = 1; i < count; i++) {
    const t = i / count
    const [x, fy] = pt(t)
    const [xa, ya] = pt(t - 0.012)
    const [xb, yb] = pt(t + 0.012)
    const ang = (Math.atan2(yb - ya, xb - xa) * 180) / Math.PI
    flags.push(
      <g key={i} transform={`translate(${x} ${fy}) rotate(${ang})`}>
        <path d="M-15,0 L15,0 L0,34 Z" fill={FLAG_COLOURS[(i + offset) % FLAG_COLOURS.length]} />
        <path d="M-15,0 L0,34 L0,0 Z" fill="#000" opacity=".06" />
      </g>,
    )
  }
  return (
    <g>
      <path d={`M${x0},${y} Q${cx},${y + sag * 2} ${x1},${y}`} stroke="#b97a8a" strokeWidth="1.6" fill="none" />
      {flags}
    </g>
  )
}

function Balloon({ colour, id }) {
  const [light, mid, dark] = colour
  return (
    <svg viewBox="0 0 120 240" className="balloon-svg" aria-hidden>
      <defs>
        <radialGradient id={id} cx=".34" cy=".3" r=".8">
          <stop offset="0" stopColor={light} />
          <stop offset=".55" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <path d="M60,146 C54,170 70,190 58,212 C50,226 62,234 60,240" stroke="rgba(120,90,100,.55)" strokeWidth="1.3" fill="none" />
      <path d="M60,8 C92,8 112,36 112,70 C112,106 86,136 62,142 L58,142 C34,136 8,106 8,70 C8,36 28,8 60,8 Z" fill={`url(#${id})`} />
      <path d="M54,141 L66,141 L63,148 L57,148 Z" fill={dark} />
      <ellipse cx="38" cy="44" rx="11" ry="19" fill="#fff" opacity=".55" transform="rotate(28 38 44)" />
      <ellipse cx="32" cy="72" rx="3" ry="6" fill="#fff" opacity=".35" transform="rotate(20 32 72)" />
    </svg>
  )
}

const BALLOONS = [
  { side: 'left', x: '2%', y: '16%', size: 112, c: ['#ffc2d1', '#f26d8f', '#b8325a'], d: 0 },
  { side: 'left', x: '9%', y: '30%', size: 86, c: ['#fff7ee', '#f3dcc4', '#c9a27c'], d: -2.2 },
  { side: 'left', x: '-1%', y: '40%', size: 74, c: ['#ffe2a8', '#f2c45a', '#c08a1c'], d: -4 },
  { side: 'right', x: '3%', y: '14%', size: 104, c: ['#cfeaff', '#8cc8ec', '#3f86b8'], d: -1.1 },
  { side: 'right', x: '10%', y: '29%', size: 82, c: ['#ffc2d1', '#f26d8f', '#b8325a'], d: -3.1 },
  { side: 'right', x: '0%', y: '42%', size: 70, c: ['#ffd9c2', '#f7a76c', '#c8662a'], d: -5 },
]

const LIGHTS = Array.from({ length: 12 }, (_, i) => ({
  left: (i * 41 + 7) % 100,
  top: (i * 29 + 11) % 88,
  size: 26 + ((i * 17) % 50),
}))

const CONFETTI = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 47 + 3) % 100,
  top: 68 + ((i * 37) % 29) + ((i * 7) % 3) * 0.7,
  rot: (i * 53) % 180,
  c: FLAG_COLOURS[i % 5],
  round: i % 3 === 0,
}))

export default function PartyDecor() {
  return (
    <div className="party" aria-hidden>
      <div className="party-table" />
      {LIGHTS.map((l, i) => (
        <span key={i} className="bokeh" style={{ left: `${l.left}%`, top: `${l.top}%`, width: l.size, height: l.size }} />
      ))}
      {CONFETTI.map((c, i) => (
        <span
          key={i}
          className={`confetti ${c.round ? 'round' : ''}`}
          style={{ left: `${c.left}%`, top: `${c.top}%`, background: c.c, transform: `rotate(${c.rot}deg)` }}
        />
      ))}
      <svg className="bunting" viewBox="0 0 1440 110" preserveAspectRatio="xMidYMin slice">
        <Swag x0={-20} x1={720} sag={34} count={11} />
        <Swag x0={720} x1={1460} sag={34} count={11} offset={2} />
      </svg>
      {BALLOONS.map((b, i) => (
        <div
          key={i}
          className={`balloon ${b.side}`}
          style={{ [b.side]: b.x, top: b.y, width: b.size, animationDelay: `${b.d}s` }}
        >
          <Balloon colour={b.c} id={`bl${i}`} />
        </div>
      ))}
    </div>
  )
}
