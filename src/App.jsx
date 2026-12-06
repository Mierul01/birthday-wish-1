import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Mic, Music, Palette, Pause, Sparkles, Wind } from 'lucide-react'
import { card } from './config.js'
import Fireworks from './components/Fireworks.jsx'
import Cake from './components/Cake.jsx'
import Bouquet from './components/Bouquet.jsx'
import Envelope from './components/Envelope.jsx'
import GreetingCard from './components/GreetingCard.jsx'
import PartyDecor from './components/PartyDecor.jsx'
import { Hills, Petals, ShinyText, SplitText, Stars } from './components/Effects.jsx'
import { playTune, stopTune } from './music.js'

const rise = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
})

const STYLES = { kad: 'Kad', kadgelap: 'Kad Gelap', malam: 'Malam', senja: 'Senja' }
const ORDER = Object.keys(STYLES)
function firstStyle() {
  const q = new URLSearchParams(window.location.search).get('style')
  if (q in STYLES) return q
  try {
    const saved = localStorage.getItem('card-style')
    if (saved in STYLES) return saved
  } catch {
    /* storage blocked */
  }
  return 'kad'
}

export default function App() {
  const [look, setLook] = useState(firstStyle)
  const switchLook = () => {
    const next = ORDER[(ORDER.indexOf(look) + 1) % ORDER.length]
    setLook(next)
    try {
      localStorage.setItem('card-style', next)
    } catch {
      /* storage blocked */
    }
  }
  const reduce = useReducedMotion()
  const fw = useRef(null)
  const [opened, setOpened] = useState(false)
  const [blown, setBlown] = useState(false)
  const [music, setMusic] = useState(false)
  const [listening, setListening] = useState(false)
  const micRef = useRef(null)

  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })

  const onOpen = () => {
    setOpened(true)
    try {
      playTune(() => setMusic(false))
      setMusic(true)
    } catch {
      /* audio not available */
    }
    if (!reduce) setTimeout(() => fw.current?.finale(), 500)
  }

  const onClose = () => {
    setOpened(false)
    stopTune()
    setMusic(false)
    stopMic()
  }

  const blow = () => {
    if (blown) return
    setBlown(true)
    stopMic()
    setTimeout(() => fw.current?.finale(), 450)
    setTimeout(() => fw.current?.finale(), 3200)
  }

  const toggleMusic = () => {
    if (music) {
      stopTune()
      setMusic(false)
    } else {
      playTune(() => setMusic(false))
      setMusic(true)
    }
  }

  // Optional: blow into the microphone to put the candles out.
  const stopMic = () => {
    const m = micRef.current
    if (!m) return
    cancelAnimationFrame(m.raf)
    m.stream.getTracks().forEach((t) => t.stop())
    m.ctx.close()
    micRef.current = null
    setListening(false)
  }
  const startMic = async () => {
    if (listening) return stopMic()
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ctx = new AudioContext()
      const an = ctx.createAnalyser()
      an.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(an)
      const buf = new Uint8Array(an.fftSize)
      let loud = 0
      const m = { stream, ctx, raf: 0 }
      micRef.current = m
      setListening(true)
      const tick = () => {
        an.getByteTimeDomainData(buf)
        let sum = 0
        for (const v of buf) sum += ((v - 128) / 128) ** 2
        const rms = Math.sqrt(sum / buf.length)
        loud = rms > 0.18 ? loud + 1 : Math.max(0, loud - 1)
        if (loud > 8) return blow()
        m.raf = requestAnimationFrame(tick)
      }
      tick()
    } catch {
      setListening(false)
    }
  }
  useEffect(() => () => stopMic(), [])

  // Tap anywhere in the sky for one more firework.
  const skyTap = (e) => {
    if (!opened || e.target.closest('button, .letter, .cake, .paper, .gc')) return
    fw.current?.launch(e.clientX / window.innerWidth, Math.min(e.clientY / window.innerHeight, 0.5))
  }

  const switcher = (
    <button className="style-switch" onClick={switchLook}>
      <Palette size={16} /> {STYLES[ORDER[(ORDER.indexOf(look) + 1) % ORDER.length]]}
    </button>
  )
  const musicBtn = (
    <button className="music" onClick={toggleMusic} aria-label={music ? 'Stop the song' : 'Play the birthday song'}>
      {music ? <Pause size={18} /> : <Music size={18} />}
    </button>
  )

  if (look === 'kad' || look === 'kadgelap') {
    const dark = look === 'kadgelap'
    return (
      <div className={`page theme-kad ${dark ? 'dark' : ''}`} onPointerDown={skyTap}>
        {dark && <Stars />}
        <PartyDecor />
        <Fireworks ref={fw} light={!dark} auto={opened && !reduce} rate={blown ? 1500 : 2600} />
        <GreetingCard card={card} opened={opened} onOpen={onOpen} onClose={onClose} blown={blown} onBlow={blow}
          listening={listening} onMic={startMic} reduce={reduce} dark={dark} />
        {opened && musicBtn}
        {switcher}
      </div>
    )
  }

  return (
    <div className={`page theme-${look}`} onPointerDown={skyTap}>
      <div className="sky" aria-hidden />
      <Stars />
      {look === 'senja' && <Hills />}
      <Fireworks ref={fw} auto={opened && !reduce} rate={blown ? 1500 : 2600} />
      {opened && !reduce && <Petals />}

      <AnimatePresence>{!opened && <Envelope key="intro" name={card.name} onOpen={onOpen} reduce={reduce} />}</AnimatePresence>

      {opened && (
        <main className="card">
          <div className={look === 'senja' ? 'paper' : 'stack'}>
          <header className="hero">
            <motion.p className="kicker" {...rise(0)}>
              <ShinyText>{today} · a little card for you</ShinyText>
            </motion.p>
            <h1>
              <SplitText text="Happy Birthday" delay={0.1} />
            </h1>
            <motion.p className="name" {...rise(0.45)}>
              {card.name}
              {card.age && <span className="age">{card.age}</span>}
            </motion.p>
          </header>

          <section className="scene">
            <motion.div className="bq left" initial={{ opacity: 0, y: 60, rotate: -8 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <Bouquet variant="a" />
            </motion.div>
            <motion.div className="cake-wrap" initial={{ opacity: 0, y: 40, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
              <Cake name={card.name} blown={blown} onBlow={blow} />
              <div className="table-glow" />
            </motion.div>
            <motion.div className="bq right" initial={{ opacity: 0, y: 60, rotate: 8 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <Bouquet variant="b" mirror />
            </motion.div>
          </section>

          <motion.div className="actions" {...rise(0.6)}>
            <AnimatePresence mode="wait">
              {!blown ? (
                <motion.div key="wish" className="actions-row" exit={{ opacity: 0, y: -10 }}>
                  <button className="btn-primary" onClick={blow}>
                    <Wind size={18} /> Make a wish &amp; blow the candles
                  </button>
                  <button className={`btn-quiet ${listening ? 'live' : ''}`} onClick={startMic}>
                    <Mic size={16} /> {listening ? 'Listening… blow now' : 'Or blow into the mic'}
                  </button>
                </motion.div>
              ) : (
                <motion.p key="done" className="wished" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <Sparkles size={18} /> Wish made. Tap the sky for more fireworks.
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {blown && (
              <motion.section
                className="letter"
                initial={{ opacity: 0, y: 40, rotate: -1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="letter-to">Dear {card.name},</p>
                {card.wishes.map((w, i) => (
                  <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + i * 0.15 }}>
                    {w}
                  </motion.p>
                ))}
                <p className="letter-from">With love, {card.from}</p>
                <svg className="doodle" viewBox="0 0 40 40" aria-hidden>
                  <path d="M20 34 C6 24 4 14 11 10 C15 8 19 10 20 14 C21 10 25 8 29 10 C36 14 34 24 20 34 Z" fill="#f2708a" />
                </svg>
              </motion.section>
            )}
          </AnimatePresence>
          </div>

          {musicBtn}
        </main>
      )}

      {switcher}
    </div>
  )
}
