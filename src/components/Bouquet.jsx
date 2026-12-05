// A wrapped bouquet in SVG: layered roses (petals shaded towards the heart),
// tulips, baby's breath, eucalyptus and leaves in kraft paper with a satin bow.
import { useId } from 'react'

const ROSE_TONES = {
  red: ['#ff8a9a', '#d61f45', '#6e0618'],
  blush: ['#ffe4e8', '#f4a7b5', '#b85a70'],
  peach: ['#ffe7cf', '#f9b98a', '#c46a3d'],
  cream: ['#fffdf6', '#f3e3c4', '#b99a6a'],
}

function petal(r) {
  return `M0,0 C${r * 0.62},${-r * 0.18} ${r * 0.72},${-r * 0.92} 0,${-r} C${-r * 0.72},${-r * 0.92} ${-r * 0.62},${-r * 0.18} 0,0 Z`
}

function Rose({ x, y, r, tone, rot = 0, uid, sway = 0 }) {
  const [light, mid, dark] = ROSE_TONES[tone]
  const gid = `${uid}-rose-${tone}`
  const layers = [
    { n: 6, s: 1, off: 0 },
    { n: 5, s: 0.78, off: 30 },
    { n: 5, s: 0.58, off: 8 },
    { n: 4, s: 0.4, off: 50 },
  ]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}><g className="head" style={{ '--d': `${sway}s` }}>
      <defs>
        <radialGradient id={gid} gradientUnits="userSpaceOnUse" cx="0" cy="0" r={r}>
          <stop offset="0" stopColor={dark} />
          <stop offset=".55" stopColor={mid} />
          <stop offset="1" stopColor={light} />
        </radialGradient>
      </defs>
      <ellipse cx="2" cy={r * 0.25} rx={r * 0.95} ry={r * 0.85} fill="rgba(0,0,0,.28)" />
      {layers.map((L, li) => (
        <g key={li}>
          {Array.from({ length: L.n }, (_, i) => {
            const a = L.off + (360 / L.n) * i
            const pr = r * L.s
            return (
              <g key={i} transform={`rotate(${a})`}>
                <path d={petal(pr)} fill={`url(#${gid})`} stroke={dark} strokeOpacity=".35" strokeWidth=".8" />
                <path d={petal(pr)} fill={`url(#${uid}-shade)`} />
                <path d={`M${-pr * 0.42},${-pr * 0.86} Q0,${-pr * 1.04} ${pr * 0.42},${-pr * 0.86}`} fill="none"
                  stroke="#fff" strokeOpacity=".4" strokeWidth={Math.max(pr * 0.06, 0.8)} strokeLinecap="round" />
              </g>
            )
          })}
        </g>
      ))}
      {/* Tight bud at the heart */}
      <circle r={r * 0.2} fill={dark} />
      <path d={`M${-r * 0.16},${r * 0.04} a${r * 0.17},${r * 0.15} 0 1 1 ${r * 0.3},${-r * 0.02} a${r * 0.1},${r * 0.09} 0 1 1 ${-r * 0.16},${-r * 0.07}`}
        fill="none" stroke={mid} strokeWidth={r * 0.05} strokeLinecap="round" />
    </g></g>
  )
}

function Tulip({ x, y, s = 1, rot = 0, colour, uid, sway = 0 }) {
  const gid = `${uid}-tulip-${colour}`
  const c = colour === 'coral' ? ['#ffd26e', '#ff8a6a', '#e8455a'] : ['#fff0a0', '#ffc6d3', '#f26d8f']
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><g className="head" style={{ '--d': `${sway}s` }}>
      <defs>
        <linearGradient id={gid} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={c[0]} />
          <stop offset=".35" stopColor={c[1]} />
          <stop offset="1" stopColor={c[2]} />
        </linearGradient>
      </defs>
      <path d="M0,-34 C-14,-30 -20,-14 -16,2 C-12,14 12,14 16,2 C20,-14 14,-30 0,-34 Z" fill={`url(#${gid})`} />
      <path d="M-15,-30 C-24,-16 -20,4 -8,12 C2,6 4,-14 -15,-30 Z" fill={`url(#${gid})`} stroke="rgba(120,20,40,.25)" />
      <path d="M15,-30 C24,-16 20,4 8,12 C-2,6 -4,-14 15,-30 Z" fill={`url(#${gid})`} stroke="rgba(120,20,40,.25)" />
      <path d="M0,-38 C-10,-24 -11,0 0,13 C11,0 10,-24 0,-38 Z" fill={`url(#${gid})`} stroke="rgba(120,20,40,.3)" />
      <path d="M-3,-30 C-6,-18 -6,-4 -2,6" stroke="#fff" strokeOpacity=".45" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g></g>
  )
}

function Leaf({ x, y, len, rot, uid, tone = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0,0 C${len * 0.3},${-len * 0.18} ${len * 0.75},${-len * 0.16} ${len},0 C${len * 0.75},${len * 0.16} ${len * 0.3},${len * 0.2} 0,0 Z`}
        fill={`url(#${uid}-leaf${tone})`} />
      <path d={`M0,0 Q${len * 0.5},${-len * 0.02} ${len * 0.96},0`} stroke="#d9f2c2" strokeOpacity=".5" strokeWidth="1" fill="none" />
    </g>
  )
}

function Eucalyptus({ x, y, len, rot, uid }) {
  const pairs = 6
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M0,0 Q${len * 0.5},-6 ${len},-2`} stroke="#6d7f6a" strokeWidth="1.6" fill="none" />
      {Array.from({ length: pairs }, (_, i) => {
        const t = (i + 1) / (pairs + 0.5)
        const r = 9 - i * 0.8
        return (
          <g key={i}>
            <circle cx={len * t} cy={-r - 1} r={r} fill={`url(#${uid}-euc)`} />
            <circle cx={len * t + 4} cy={r - 2} r={r * 0.92} fill={`url(#${uid}-euc)`} />
          </g>
        )
      })}
    </g>
  )
}

function BabysBreath({ x, y, rot, s = 1 }) {
  const tips = [[-18, -40], [-6, -52], [8, -46], [20, -34], [-26, -22], [26, -14], [0, -30]]
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {tips.map(([tx, ty], i) => (
        <path key={i} d={`M0,0 Q${tx * 0.3},${ty * 0.6} ${tx},${ty}`} stroke="#8aa57f" strokeWidth=".9" fill="none" />
      ))}
      {tips.map(([tx, ty], i) =>
        [[0, 0], [4, -3], [-4, -2], [2, 4], [-3, 4]].map(([dx, dy], j) => (
          <g key={`${i}-${j}`}>
            <circle cx={tx + dx} cy={ty + dy} r="2.6" fill="#fffdf8" />
            <circle cx={tx + dx} cy={ty + dy} r="0.9" fill="#e9dfc8" />
          </g>
        )),
      )}
    </g>
  )
}

export default function Bouquet({ mirror = false, variant = 'a' }) {
  const uid = useId().replace(/:/g, '')
  const roses =
    variant === 'a'
      ? [
          { x: 96, y: 128, r: 40, tone: 'red', rot: 10, sway: 0 },
          { x: 162, y: 104, r: 36, tone: 'blush', rot: -20, sway: -1.1 },
          { x: 138, y: 178, r: 33, tone: 'peach', rot: 40, sway: -2.2 },
          { x: 70, y: 196, r: 26, tone: 'blush', rot: 5, sway: -0.6 },
        ]
      : [
          { x: 100, y: 112, r: 38, tone: 'blush', rot: 15, sway: -0.4 },
          { x: 166, y: 134, r: 40, tone: 'red', rot: -8, sway: -1.6 },
          { x: 118, y: 184, r: 30, tone: 'cream', rot: 30, sway: -2.4 },
          { x: 190, y: 196, r: 24, tone: 'peach', rot: 0, sway: -0.9 },
        ]

  return (
    <svg className={`bouquet ${mirror ? 'mirror' : ''}`} viewBox="0 0 260 420" aria-hidden>
      <defs>
        <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset=".7" stopColor="#000" stopOpacity=".08" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf0`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d7a34" />
          <stop offset=".5" stopColor="#5fa04a" />
          <stop offset="1" stopColor="#2a5a26" />
        </linearGradient>
        <linearGradient id={`${uid}-leaf1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f6330" />
          <stop offset="1" stopColor="#4c8a3d" />
        </linearGradient>
        <radialGradient id={`${uid}-euc`} cx=".35" cy=".35" r=".8">
          <stop offset="0" stopColor="#b9cbb4" />
          <stop offset="1" stopColor="#6f8a73" />
        </radialGradient>
        <linearGradient id={`${uid}-paper`} x1="0" x2="1">
          <stop offset="0" stopColor="#a7774c" />
          <stop offset=".35" stopColor="#d9b48a" />
          <stop offset=".55" stopColor="#e6c49d" />
          <stop offset="1" stopColor="#9a6c43" />
        </linearGradient>
        <linearGradient id={`${uid}-paperBack`} x1="0" x2="1">
          <stop offset="0" stopColor="#7d5634" />
          <stop offset="1" stopColor="#b88c60" />
        </linearGradient>
        <linearGradient id={`${uid}-satin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9fb3" />
          <stop offset=".45" stopColor="#e0415f" />
          <stop offset=".6" stopColor="#f7718b" />
          <stop offset="1" stopColor="#a51f3c" />
        </linearGradient>
        <linearGradient id={`${uid}-stem`} x1="0" x2="1">
          <stop offset="0" stopColor="#3f6b2e" />
          <stop offset="1" stopColor="#6c9b4c" />
        </linearGradient>
      </defs>

      <g className="sway">
        {/* Back wrap */}
        <path d="M18,206 L70,170 L130,196 L190,166 L244,204 L172,380 L88,380 Z" fill={`url(#${uid}-paperBack)`} />

        {/* Greens behind the flowers */}
        <Eucalyptus x={110} y={250} len={110} rot={-128} uid={uid} />
        <Eucalyptus x={150} y={250} len={104} rot={-50} uid={uid} />
        <Leaf x={120} y={240} len={86} rot={-158} uid={uid} />
        <Leaf x={140} y={236} len={90} rot={-20} uid={uid} tone={1} />
        <Leaf x={128} y={230} len={78} rot={-110} uid={uid} tone={1} />
        <Leaf x={134} y={232} len={80} rot={-72} uid={uid} />

        {/* Stems gathering at the tie */}
        {[[96, 128], [162, 104], [138, 178], [70, 196], [44, 150], [214, 150], [130, 60]].map(([sx, sy], i) => (
          <path key={i} d={`M${sx},${sy} Q${(sx + 130) / 2 + (i % 2 ? 6 : -6)},${(sy + 330) / 2} 130,340`}
            stroke={`url(#${uid}-stem)`} strokeWidth="3.2" fill="none" />
        ))}

        <BabysBreath x={128} y={92} rot={-8} s={1.1} />
        <BabysBreath x={204} y={176} rot={38} s={0.85} />
        <BabysBreath x={46} y={186} rot={-40} s={0.8} />

        <Tulip x={44} y={150} rot={-24} colour="coral" uid={uid} sway={-1.4} />
        <Tulip x={214} y={150} rot={22} s={0.95} colour="pink" uid={uid} sway={-0.3} />

        {roses.map((r, i) => (
          <Rose key={i} {...r} uid={uid} />
        ))}

        {/* Front wrap with folds */}
        <path d="M30,232 C70,214 96,250 130,236 C164,250 196,214 230,232 L170,384 L90,384 Z" fill={`url(#${uid}-paper)`} />
        <path d="M30,232 C70,214 96,250 130,236 C164,250 196,214 230,232" fill="none" stroke="#f3dcbf" strokeWidth="2" opacity=".7" />
        <path d="M130,238 L128,384" stroke="#8a5e38" strokeOpacity=".35" strokeWidth="1.4" />
        <path d="M80,228 L106,384" stroke="#8a5e38" strokeOpacity=".22" strokeWidth="1.2" />
        <path d="M182,228 L152,384" stroke="#fff" strokeOpacity=".18" strokeWidth="2" />

        {/* Satin bow */}
        <path d="M122,318 C112,340 106,372 96,404 L112,398 L118,410 C124,372 128,344 130,322 Z" fill={`url(#${uid}-satin)`} />
        <path d="M138,318 C150,340 158,370 168,402 L152,398 L148,410 C140,372 134,344 130,322 Z" fill={`url(#${uid}-satin)`} />
        <path d="M130,316 C110,290 78,292 82,312 C84,330 112,328 130,318 Z" fill={`url(#${uid}-satin)`} />
        <path d="M130,316 C150,290 182,292 178,312 C176,330 148,328 130,318 Z" fill={`url(#${uid}-satin)`} />
        <path d="M94,306 C104,300 116,306 124,314" stroke="#fff" strokeOpacity=".5" strokeWidth="2" fill="none" strokeLinecap="round" />
        <ellipse cx="130" cy="318" rx="9" ry="8" fill="#c52d4c" />
        <ellipse cx="128" cy="315" rx="4" ry="3" fill="#ff9fb3" opacity=".7" />
      </g>
    </svg>
  )
}
