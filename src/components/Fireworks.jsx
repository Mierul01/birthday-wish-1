// Canvas fireworks with simple physics: rockets with spark trails, then shells that
// burst into peony, ring, willow, palm or crackle patterns. Particles keep a short
// trail, slow down with air drag, fall with gravity and fade out.
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

const COLOURS = [
  { h: 348, s: 90, l: 66 }, // rose
  { h: 40, s: 100, l: 62 }, // gold
  { h: 198, s: 95, l: 66 }, // sky blue
  { h: 155, s: 75, l: 60 }, // mint
  { h: 18, s: 100, l: 63 }, // coral
  { h: 52, s: 100, l: 80 }, // champagne
  { h: 330, s: 85, l: 72 }, // pink
]
const TYPES = ['peony', 'peony', 'ring', 'willow', 'palm', 'crackle', 'peony2']
const MAX_PARTICLES = 2200
const rand = (a, b) => a + Math.random() * (b - a)
// On a light background, sparks are drawn in deeper colours so they still show.
const toLight = (c) => ({ h: c.h, s: Math.min(c.s + 5, 100), l: Math.max(Math.min(c.l - 18, 50), 40) })
const pick = (arr) => arr[(Math.random() * arr.length) | 0]

function Fireworks({ auto = false, rate = 1300, light = false }, ref) {
  const canvasRef = useRef(null)
  const state = useRef({ rockets: [], parts: [], flashes: [], w: 0, h: 0, raf: 0, running: false })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const s = state.current
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      s.w = canvas.clientWidth
      s.h = canvas.clientHeight
      canvas.width = s.w * dpr
      canvas.height = s.h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const frame = () => {
      const { w, h } = s
      // Fade the previous frame instead of clearing it: this leaves the light trails.
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = s.light ? 'source-over' : 'lighter'

      // Bursts light up the sky for a moment.
      if (s.light) s.flashes.length = 0
      s.flashes = s.flashes.filter((f) => {
        f.a *= 0.86
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r)
        g.addColorStop(0, `hsla(${f.c.h},${f.c.s}%,85%,${f.a})`)
        g.addColorStop(1, `hsla(${f.c.h},${f.c.s}%,60%,0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
        return f.a > 0.02
      })

      s.rockets = s.rockets.filter((r) => {
        r.px = r.x
        r.py = r.y
        r.vy += 0.045
        r.x += r.vx
        r.y += r.vy
        r.wob += 0.3
        // Spark trail behind the rising shell.
        if (s.parts.length < MAX_PARTICLES && Math.random() < 0.45) {
          s.parts.push({
            x: r.x + rand(-1, 1), y: r.y + 2, vx: rand(-0.4, 0.4), vy: rand(0.4, 1.4),
            life: 0.7, decay: rand(0.06, 0.1), size: rand(0.5, 1), drag: 0.94, g: 0.02,
            c: s.light ? { h: 30, s: 95, l: 50 } : { h: 38, s: 100, l: 70 }, trail: [], twinkle: false,
          })
        }
        ctx.strokeStyle = s.light ? 'hsla(28,90%,48%,0.9)' : 'hsla(45,100%,88%,0.95)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(r.px, r.py)
        ctx.lineTo(r.x, r.y)
        ctx.stroke()
        if (r.vy >= -0.6 || r.y <= r.ty) {
          explode(r.x, r.y, r.type, r.c)
          return false
        }
        return true
      })

      s.parts = s.parts.filter((p) => {
        p.trail.push(p.x, p.y)
        if (p.trail.length > (p.tl || 8)) p.trail.splice(0, 2)
        p.vx *= p.drag
        p.vy = p.vy * p.drag + p.g
        p.x += p.vx
        p.y += p.vy
        p.life -= p.decay

        let a = Math.max(p.life, 0)
        const size = s.light ? p.size * 1.4 : p.size
        if (p.twinkle && p.life < 0.55) a *= Math.random() < 0.5 ? 0.15 : 1.2
        const l = p.l2 ? p.c.l + (1 - p.life) * 10 : p.c.l

        if (p.trail.length > 2) {
          ctx.strokeStyle = `hsla(${p.c.h},${p.c.s}%,${l}%,${a * (s.light ? 0.75 : 0.55)})`
          ctx.lineWidth = size
          ctx.beginPath()
          ctx.moveTo(p.trail[0], p.trail[1])
          for (let i = 2; i < p.trail.length; i += 2) ctx.lineTo(p.trail[i], p.trail[i + 1])
          ctx.lineTo(p.x, p.y)
          ctx.stroke()
        }
        // Soft halo plus a hot white-ish core gives each spark its glow.
        ctx.fillStyle = `hsla(${p.c.h},${p.c.s}%,${l}%,${a * (s.light ? 0.14 : 0.22)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, size * 3.2, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `hsla(${p.c.h},${p.c.s}%,${s.light ? l + 6 : Math.min(l + 22, 96)}%,${a})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2)
        ctx.fill()
        return p.life > 0 && p.y < h + 40
      })

      if (s.rockets.length || s.parts.length || s.flashes.length || s.auto) {
        s.raf = requestAnimationFrame(frame)
      } else {
        ctx.clearRect(0, 0, w, h)
        s.running = false
      }
    }

    const start = () => {
      if (!s.running) {
        s.running = true
        s.raf = requestAnimationFrame(frame)
      }
    }

    function explode(x, y, type, c) {
      const scale = Math.min(Math.max(s.w / 900, 0.55), 1.1) * 0.85
      const c2 = Math.random() < 0.35 ? pick(COLOURS) : c
      s.flashes.push({ x, y, r: 100 * scale, a: 0.2, c })
      // Each spark needs its own trail array.
      const add = (p) => s.parts.length < MAX_PARTICLES && s.parts.push({ ...p, c: s.light ? toLight(p.c) : p.c, trail: [] })
      const base = { drag: 0.965, g: 0.045, twinkle: false }

      if (type === 'ring') {
        const n = 70
        const tilt = rand(0.35, 1)
        const rot = rand(0, Math.PI)
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2
          const sp = 5.2 * scale
          const ox = Math.cos(a) * sp
          const oy = Math.sin(a) * sp * tilt
          add({ ...base, x, y, vx: ox * Math.cos(rot) - oy * Math.sin(rot), vy: ox * Math.sin(rot) + oy * Math.cos(rot),
            life: 1, decay: rand(0.011, 0.016), size: 1.6, c, tl: 10 })
        }
        for (let i = 0; i < 30; i++) {
          const a = rand(0, Math.PI * 2), sp = rand(0, 1.6) * scale
          add({ ...base, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: 0.02, size: 1.2, c: c2, tl: 4 })
        }
      } else if (type === 'willow') {
        const gold = { h: 40, s: 95, l: 58 }
        for (let i = 0; i < 90; i++) {
          const a = rand(0, Math.PI * 2), sp = Math.sqrt(Math.random()) * 4.6 * scale
          add({ ...base, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: rand(0.005, 0.008),
            drag: 0.955, g: 0.028, size: 1.3, c: gold, tl: 26, twinkle: Math.random() < 0.3, l2: true })
        }
      } else if (type === 'palm') {
        const arms = 9
        for (let k = 0; k < arms; k++) {
          const a = (k / arms) * Math.PI * 2 + rand(-0.1, 0.1)
          for (let j = 0; j < 9; j++) {
            const sp = (3 + j * 0.42) * scale
            add({ ...base, x, y, vx: Math.cos(a) * sp + rand(-0.15, 0.15), vy: Math.sin(a) * sp - 0.6,
              life: 1, decay: rand(0.009, 0.013), size: 1.8 - j * 0.08, c: j > 5 ? { h: 40, s: 100, l: 66 } : c, tl: 14 })
          }
        }
      } else if (type === 'crackle') {
        for (let i = 0; i < 80; i++) {
          const a = rand(0, Math.PI * 2), sp = Math.sqrt(Math.random()) * 5 * scale
          add({ ...base, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: rand(0.012, 0.02),
            size: 1.3, c: { h: 50, s: 30, l: 92 }, tl: 6, twinkle: true })
        }
      } else {
        // Peony: an even sphere of stars; peony2 has a second colour core.
        const n = 95
        for (let i = 0; i < n; i++) {
          const a = rand(0, Math.PI * 2)
          const sp = (Math.cbrt(Math.random()) * 5.6 + 0.4) * scale
          const inner = type === 'peony2' && sp < 3.2 * scale
          add({ ...base, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: rand(0.01, 0.017),
            size: rand(1.3, 2), c: inner ? c2 : c, tl: 9, twinkle: Math.random() < 0.15 })
        }
      }
    }

    s.launch = (xFrac, yFrac, opts = {}) => {
      const { w, h } = s
      const x = (xFrac ?? rand(0.12, 0.88)) * w
      const ty = (yFrac ?? rand(0.1, 0.38)) * h
      const startX = x + rand(-60, 60)
      const dist = h - ty
      s.rockets.push({
        x: startX, y: h + 4, px: startX, py: h + 4, ty,
        vx: (x - startX) / 70, vy: -Math.sqrt(2 * 0.045 * dist) * 1.02, wob: 0,
        type: opts.type || pick(TYPES), c: opts.c || pick(COLOURS),
      })
      start()
    }
    s.start = start

    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(s.raf)
        s.running = false
      } else if (s.auto || s.parts.length) start()
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(s.raf)
      s.running = false
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  useEffect(() => {
    state.current.light = light
  }, [light])

  // Steady show in the background while `auto` is on.
  useEffect(() => {
    const s = state.current
    s.auto = auto
    if (!auto) return
    s.start?.()
    let t
    const loop = () => {
      if (!document.hidden) {
        const side = () => (Math.random() < 0.5 ? rand(0.05, 0.27) : rand(0.73, 0.95))
        s.launch?.(side(), rand(0.08, 0.3))
      }
      t = setTimeout(loop, rate * rand(0.7, 1.3))
    }
    t = setTimeout(loop, 300)
    return () => clearTimeout(t)
  }, [auto, rate])

  useImperativeHandle(ref, () => ({
    launch: (...a) => state.current.launch?.(...a),
    // Grand finale: a quick volley across the whole sky.
    finale: () => {
      const s = state.current
      for (let i = 0; i < 10; i++) {
        setTimeout(() => s.launch?.(0.08 + (i % 7) * 0.14 + rand(-0.04, 0.04), rand(0.06, 0.26)), i * 200)
      }
    },
  }))

  return <canvas ref={canvasRef} className="fireworks" aria-hidden />
}

export default forwardRef(Fireworks)
