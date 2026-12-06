// Two-tier buttercream cake drawn in SVG: cylinder shading, ganache drips with
// round drop tips, piped pearls and rosettes, strawberries, gold flecks, the name
// piped on the side, and candles whose flames flicker and smoke when blown out.
import { useMemo } from 'react'

const CANDLES = [
  { x: 146, y: 168, h: 50, c: 'pink' },
  { x: 173, y: 160, h: 54, c: 'blue' },
  { x: 200, y: 156, h: 56, c: 'gold' },
  { x: 227, y: 160, h: 54, c: 'blue' },
  { x: 254, y: 168, h: 50, c: 'pink' },
]
const CANDLE_COLOURS = {
  pink: ['#ffd1dc', '#f2708a'],
  blue: ['#d9f0ff', '#5fb2e8'],
  gold: ['#fff1c9', '#e9b23f'],
}

// Seeded random so the drips and flecks stay put between renders.
function rng(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

// Top ellipse plus a band down the front edge with drips hanging off it.
function dripPath(cx, cy, rx, ry, band, drips) {
  const edge = (x) => cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2))
  const pts = []
  const steps = 120
  for (let i = steps; i >= 0; i--) {
    const x = cx - rx + (2 * rx * i) / steps
    let extra = 0
    for (const d of drips) {
      const dx = (x - d.x) / d.w
      if (Math.abs(dx) < 1) extra = Math.max(extra, d.l * Math.sqrt(1 - dx * dx))
    }
    // Thin the band near the far sides, where the edge turns away from us.
    const side = Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2))
    pts.push([x, edge(x) + band * side + extra * side])
  }
  let d = `M${cx - rx},${cy} A${rx},${ry} 0 0 1 ${cx + rx},${cy} `
  d += pts.map(([x, y]) => `L${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  return d + ' Z'
}

function makeDrips(seed, cx, rx, count, maxLen) {
  const r = rng(seed)
  const out = []
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count
    const x = cx - rx * 0.92 + t * rx * 1.84 + (r() - 0.5) * 8
    out.push({ x, w: 5 + r() * 4, l: 6 + r() * maxLen })
  }
  return out
}

function Strawberry({ x, y, s = 1, rot = 0 }) {
  const seeds = []
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 3 + (r % 2); c++)
      seeds.push([-7 + c * 5 + (r % 2 ? -2.5 : 0) + 2, -4 + r * 5])
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="1" cy="17" rx="10" ry="3" fill="rgba(60,20,10,.25)" />
      <path d="M0,-10 C11,-12 15,-1 11,6 C8,12 3,16 0,18 C-3,16 -8,12 -11,6 C-15,-1 -11,-12 0,-10 Z" fill="url(#berry)" />
      {seeds.map(([sx, sy], i) => (
        <ellipse key={i} cx={sx} cy={sy} rx="0.9" ry="1.4" fill="#ffe7a3" opacity=".85" />
      ))}
      <path d="M-4,-6 C-6,-8 -5,-11 -3,-10" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M0,-10 L-9,-15 L-4,-10 L-6,-17 L0,-11 L5,-17 L4,-10 L10,-14 L2,-9 Z" fill="url(#leafG)" />
      <path d="M0,-11 L1,-18" stroke="#3f7d2c" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  )
}

function Rosette({ x, y, r = 9, tone = 'cream' }) {
  const id = tone === 'cream' ? 'creamBall' : 'pinkBall'
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy={r * 0.55} rx={r} ry={r * 0.35} fill="rgba(90,50,30,.18)" />
      <circle r={r} fill={`url(#${id})`} />
      <path d={`M${-r * 0.7},0 a${r * 0.7},${r * 0.55} 0 1 1 ${r * 1.1},${r * 0.3} a${r * 0.45},${r * 0.35} 0 1 1 ${-r * 0.6},${-r * 0.4}`}
        fill="none" stroke="rgba(120,70,50,.22)" strokeWidth="1.1" />
      <ellipse cx={-r * 0.3} cy={-r * 0.4} rx={r * 0.35} ry={r * 0.2} fill="#fff" opacity=".6" />
    </g>
  )
}

function Candle({ x, y, h, c, i, blown }) {
  const [light, dark] = CANDLE_COLOURS[c]
  const top = y - h
  return (
    <g>
      <rect x={x - 5} y={top} width="10" height={h} rx="2" fill={`url(#candle-${c})`} />
      <rect x={x - 5} y={top} width="10" height={h} rx="2" fill="url(#stripes)" opacity=".55" />
      <rect x={x - 5} y={top} width="10" height={h} rx="2" fill="url(#cyl)" />
      <ellipse cx={x} cy={top} rx="5" ry="1.8" fill={light} />
      <path d={`M${x + 2},${top} q2,4 0.6,8 q-1,2 -1.8,0 q-0.4,-4 1.2,-8z`} fill={light} opacity=".9" />
      <path d={`M${x},${top} q-1,-4 0.4,-8`} stroke="#2b1d14" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <g className={`flame ${blown ? 'out' : ''}`} style={{ animationDelay: `${i * -0.17}s` }}>
        <ellipse cx={x} cy={top - 18} rx="16" ry="20" fill="url(#halo)" />
        <path d={`M${x},${top - 30} C${x + 7},${top - 20} ${x + 7},${top - 10} ${x},${top - 6} C${x - 7},${top - 10} ${x - 7},${top - 20} ${x},${top - 30} Z`} fill="url(#flameOuter)" />
        <path d={`M${x},${top - 22} C${x + 3.5},${top - 16} ${x + 3.6},${top - 10} ${x},${top - 8} C${x - 3.6},${top - 10} ${x - 3.5},${top - 16} ${x},${top - 22} Z`} fill="url(#flameCore)" />
        <ellipse cx={x} cy={top - 8} rx="2.4" ry="2" fill="#6fa8ff" opacity=".7" />
      </g>
      {blown && (
        <g className="smoke" style={{ animationDelay: `${i * 0.08}s` }}>
          <path d={`M${x},${top - 8} c-6,-10 6,-16 0,-26 c-6,-10 6,-16 0,-28`} />
        </g>
      )}
    </g>
  )
}

export default function Cake({ name, blown, onBlow }) {
  const drips = useMemo(
    () => ({
      top: dripPath(200, 168, 90, 17, 6, makeDrips(7, 200, 90, 9, 22)),
      bottom: dripPath(200, 258, 140, 26, 7, makeDrips(19, 200, 140, 13, 26)),
    }),
    [],
  )
  const flecks = useMemo(() => {
    const r = rng(42)
    return Array.from({ length: 26 }, () => [72 + r() * 256, 300 + r() * 50, 0.6 + r() * 1.3])
  }, [])
  const nameSize = Math.min(44, 300 / Math.max(name.length * 0.55, 1))

  return (
    <svg
      className={`cake ${blown ? 'is-blown' : ''}`}
      viewBox="0 60 400 380"
      role="img"
      aria-label={blown ? 'Birthday cake with the candles blown out' : 'Birthday cake with five lit candles'}
      onClick={(e) => {
        // Blowing the candles should not also count as a tap that closes the card.
        if (blown) return
        e.stopPropagation()
        onBlow?.()
      }}
    >
      <defs>
        <linearGradient id="sideCream" x1="0" x2="1">
          <stop offset="0" stopColor="#d9b99a" />
          <stop offset=".18" stopColor="#f3e2cd" />
          <stop offset=".38" stopColor="#fffaf2" />
          <stop offset=".62" stopColor="#f5e6d3" />
          <stop offset=".9" stopColor="#d5b392" />
          <stop offset="1" stopColor="#bf9b7a" />
        </linearGradient>
        <linearGradient id="sidePink" x1="0" x2="1">
          <stop offset="0" stopColor="#d98d98" />
          <stop offset=".2" stopColor="#f6c3c9" />
          <stop offset=".4" stopColor="#ffe6e8" />
          <stop offset=".65" stopColor="#f7c8cd" />
          <stop offset="1" stopColor="#c97884" />
        </linearGradient>
        <linearGradient id="ganache" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f58aa0" />
          <stop offset=".55" stopColor="#e2566f" />
          <stop offset="1" stopColor="#b8304a" />
        </linearGradient>
        <linearGradient id="whiteDrip" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#efe3d6" />
        </linearGradient>
        <radialGradient id="topPink" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffb3c1" />
          <stop offset="1" stopColor="#e5637b" />
        </radialGradient>
        <radialGradient id="topWhite" cx=".4" cy=".35" r=".8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1e4d6" />
        </radialGradient>
        <radialGradient id="berry" cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#ff7b86" />
          <stop offset=".45" stopColor="#e11d3a" />
          <stop offset="1" stopColor="#7d0a1a" />
        </radialGradient>
        <linearGradient id="leafG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fd06a" />
          <stop offset="1" stopColor="#2f6e22" />
        </linearGradient>
        <radialGradient id="creamBall" cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#f7ead8" />
          <stop offset="1" stopColor="#d8bd9c" />
        </radialGradient>
        <radialGradient id="pinkBall" cx=".35" cy=".3" r=".75">
          <stop offset="0" stopColor="#ffe3e8" />
          <stop offset=".6" stopColor="#f4a3b2" />
          <stop offset="1" stopColor="#c9677b" />
        </radialGradient>
        <radialGradient id="pearl" cx=".35" cy=".3" r=".7">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#f3e6cf" />
          <stop offset="1" stopColor="#c9a874" />
        </radialGradient>
        <linearGradient id="plate" x1="0" x2="1">
          <stop offset="0" stopColor="#9aa6b8" />
          <stop offset=".3" stopColor="#eef2f8" />
          <stop offset=".5" stopColor="#ffffff" />
          <stop offset=".8" stopColor="#c6cfdc" />
          <stop offset="1" stopColor="#7f8aa0" />
        </linearGradient>
        <linearGradient id="cyl" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".28" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".35" />
          <stop offset=".6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
        <pattern id="stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <rect width="3.2" height="8" fill="#fff" />
        </pattern>
        {Object.entries(CANDLE_COLOURS).map(([k, [l, d]]) => (
          <linearGradient key={k} id={`candle-${k}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={l} />
            <stop offset="1" stopColor={d} />
          </linearGradient>
        ))}
        <radialGradient id="flameOuter" cx=".5" cy=".7" r=".6">
          <stop offset="0" stopColor="#fff6c8" />
          <stop offset=".45" stopColor="#ffc23d" />
          <stop offset=".85" stopColor="#ff7a1a" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="flameCore" cx=".5" cy=".65" r=".6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#fff1a8" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#ffd27a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffb040" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="warm" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffbd5c" stopOpacity=".38" />
          <stop offset="1" stopColor="#ffbd5c" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#000" floodOpacity=".45" />
        </filter>
      </defs>

      {/* Candle light spilling over the cake */}
      <ellipse className="warm-light" cx="200" cy="150" rx="210" ry="170" fill="url(#warm)" />

      <g filter="url(#soft)">
        {/* Stand */}
        <path d="M178,382 C180,400 168,414 140,420 L260,420 C232,414 220,400 222,382 Z" fill="url(#plate)" />
        <ellipse cx="200" cy="421" rx="66" ry="9" fill="url(#plate)" />
        <ellipse cx="200" cy="372" rx="176" ry="30" fill="#8792a8" />
        <ellipse cx="200" cy="366" rx="176" ry="30" fill="url(#plate)" />
        <ellipse cx="200" cy="364" rx="168" ry="26" fill="#f4f6fa" opacity=".6" />

        {/* Bottom tier */}
        <path d="M60,258 L60,356 A140,26 0 0 0 340,356 L340,258 Z" fill="url(#sideCream)" />
        <ellipse cx="200" cy="258" rx="140" ry="26" fill="url(#topPink)" />
        <path d={drips.bottom} fill="url(#ganache)" />
        <path d="M66,262 A136,24 0 0 0 334,262" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="2" />
        {flecks.map(([fx, fy, fr], i) => (
          <circle key={i} cx={fx} cy={fy} r={fr} fill="#e8c15c" opacity=".85" />
        ))}
        <text x="200" y="333" textAnchor="middle" className="cake-name" fontSize={nameSize}>
          {name}
        </text>
        {Array.from({ length: 23 }, (_, i) => {
          const t = Math.PI - (i / 22) * Math.PI
          return <circle key={i} cx={200 + 136 * Math.cos(t)} cy={356 + 24 * Math.sin(t)} r="6.2" fill="url(#pearl)" />
        })}

        {/* Top tier */}
        <path d="M110,168 L110,252 A90,17 0 0 0 290,252 L290,168 Z" fill="url(#sidePink)" />
        <ellipse cx="200" cy="168" rx="90" ry="17" fill="url(#topWhite)" />
        <path d={drips.top} fill="url(#whiteDrip)" />
        {Array.from({ length: 15 }, (_, i) => {
          const t = Math.PI - (i / 14) * Math.PI
          return <circle key={i} cx={200 + 88 * Math.cos(t)} cy={252 + 16 * Math.sin(t)} r="4.6" fill="url(#pearl)" />
        })}

        {/* Rosettes and berries on the bottom tier's top */}
        <Rosette x={88} y={262} r={9} tone="cream" />
        <Rosette x={312} y={262} r={9} tone="cream" />
        <Strawberry x={92} y={252} s={0.9} rot={-18} />
        <Strawberry x={306} y={250} s={0.9} rot={16} />
        <Rosette x={122} y={274} r={8} tone="cream" />
        <Rosette x={278} y={274} r={8} tone="cream" />

        {/* Back candles sit behind the front berries */}
        {CANDLES.map((c, i) => (
          <Candle key={i} {...c} i={i} blown={blown} />
        ))}
        <Rosette x={128} y={178} r={7.5} tone="pink" />
        <Rosette x={272} y={178} r={7.5} tone="pink" />
        <Strawberry x={200} y={178} s={0.85} rot={4} />
        <Rosette x={164} y={182} r={6.5} tone="pink" />
        <Rosette x={236} y={182} r={6.5} tone="pink" />
      </g>
    </svg>
  )
}
