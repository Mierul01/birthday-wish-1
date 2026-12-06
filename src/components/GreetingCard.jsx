// "Kad" style: a folded paper greeting card on a pink table. Tap it and the
// cover swings open in 3D (sideways on wide screens, upwards on phones).
// Inside: the real cake to blow out on the left, a handwritten note on the right.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Mic, Sparkles } from 'lucide-react'
import Cake from './Cake.jsx'

// Flat-style cover drawing: a little cake between two flower sprigs.
function CoverArt() {
  const flower = (x, y, r, c) => (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.62} rx={r * 0.42} ry={r * 0.62} fill={c} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.32} fill="#f2b33d" />
    </g>
  )
  const buds = (x, y) =>
    [[0, 0], [5, -4], [-4, -6], [2, -10], [8, -9], [-7, -1]].map(([dx, dy], i) => (
      <circle key={`${x}${i}`} cx={x + dx} cy={y + dy} r="2.6" fill="#f2c230" />
    ))
  return (
    <svg className="cover-art" viewBox="0 0 220 200" aria-hidden>
      {/* sprigs */}
      <path d="M58,150 C50,120 44,96 30,70" stroke="#8aa77c" strokeWidth="2.4" fill="none" />
      <path d="M50,118 C40,112 32,114 24,108" stroke="#8aa77c" strokeWidth="2" fill="none" />
      <path d="M162,150 C170,118 178,98 192,76" stroke="#8aa77c" strokeWidth="2.4" fill="none" />
      <path d="M172,116 C184,110 192,112 198,104" stroke="#8aa77c" strokeWidth="2" fill="none" />
      <ellipse cx="40" cy="98" rx="10" ry="4.5" fill="#9fbc8f" transform="rotate(-40 40 98)" />
      <ellipse cx="182" cy="100" rx="10" ry="4.5" fill="#9fbc8f" transform="rotate(40 182 100)" />
      {flower(30, 68, 15, '#ef9aa8')}
      {flower(194, 74, 14, '#f4b8a0')}
      {flower(22, 108, 10, '#f7c6cf')}
      {buds(198, 104)}
      {buds(48, 84)}

      {/* plate and cake */}
      <ellipse cx="110" cy="166" rx="66" ry="9" fill="#e9dccf" />
      <rect x="62" y="116" width="96" height="48" rx="6" fill="#f6d7c6" />
      <path d="M62,124 h96 v6 c-6,0 -6,10 -12,10 s-6,-10 -12,-10 -6,14 -12,14 -6,-14 -12,-14 -6,8 -12,8 -6,-8 -12,-8 -6,12 -12,12 -6,-12 -12,-12z" fill="#ec8f94" />
      <rect x="62" y="116" width="96" height="10" rx="5" fill="#ec8f94" />
      <rect x="80" y="84" width="60" height="34" rx="5" fill="#fbeadf" />
      <path d="M80,90 h60 v4 c-5,0 -5,7 -10,7 s-5,-7 -10,-7 -5,10 -10,10 -5,-10 -10,-10 -5,6 -10,6 -5,-6 -10,-6z" fill="#fff" />
      {[96, 110, 124].map((x, i) => (
        <g key={x}>
          <rect x={x - 2.5} y="66" width="5" height="19" rx="1.5" fill={['#7fb8d8', '#f2b33d', '#ef9aa8'][i]} />
          <path d={`M${x},52 c5,6 4,11 0,13 c-4,-2 -5,-7 0,-13z`} fill="#f5a623" />
          <path d={`M${x},57 c2,3 2,6 0,7 c-2,-1 -2,-4 0,-7z`} fill="#fff3c4" />
        </g>
      ))}
      <circle cx="80" cy="146" r="3" fill="#fff" opacity=".8" />
      <circle cx="100" cy="150" r="3" fill="#fff" opacity=".8" />
      <circle cx="120" cy="146" r="3" fill="#fff" opacity=".8" />
      <circle cx="140" cy="150" r="3" fill="#fff" opacity=".8" />

      {/* confetti */}
      {[[70, 40, '#7fb8d8'], [150, 34, '#ef9aa8'], [176, 140, '#f2b33d'], [40, 150, '#7fb8d8'], [118, 26, '#9fbc8f']].map(([x, y, c], i) => (
        <rect key={i} x={x} y={y} width="6" height="3" rx="1" fill={c} transform={`rotate(${i * 37} ${x} ${y})`} />
      ))}
    </svg>
  )
}

const isPhone = () => window.matchMedia('(max-width: 720px)').matches

// Soft watercolour wash behind the note: blurred blooms of colour in the corners
// and a faint flower sprig, light enough that the writing stays easy to read.
function NoteWash() {
  return (
    <svg className="note-wash" viewBox="0 0 300 414" preserveAspectRatio="none" aria-hidden>
      <defs>
        <filter id="wash-blur" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id="sprig-blur">
          <feGaussianBlur stdDeviation="0.8" />
        </filter>
      </defs>
      <g filter="url(#wash-blur)">
        <ellipse cx="290" cy="20" rx="100" ry="72" fill="#f7a8bb" opacity=".85" />
        <ellipse cx="226" cy="0" rx="52" ry="36" fill="#ffd2a8" opacity=".85" />
        <ellipse cx="6" cy="404" rx="104" ry="74" fill="#ffc9a8" opacity=".85" />
        <ellipse cx="84" cy="420" rx="56" ry="34" fill="#f7a8bb" opacity=".55" />
        <ellipse cx="304" cy="290" rx="40" ry="66" fill="#bfe0f5" opacity=".5" />
        <ellipse cx="-4" cy="170" rx="30" ry="50" fill="#d8ecc8" opacity=".45" />
      </g>
      <g filter="url(#sprig-blur)" opacity=".45" transform="translate(14 22) scale(.95)">
        <path d="M0,70 C4,40 10,20 22,0" stroke="#7f9e72" strokeWidth="2.2" fill="none" />
        <ellipse cx="8" cy="40" rx="9" ry="4" fill="#8fae80" transform="rotate(-50 8 40)" />
        <ellipse cx="16" cy="22" rx="8" ry="3.6" fill="#8fae80" transform="rotate(40 16 22)" />
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="22" cy="-8" rx="5" ry="8" fill="#ef8fa2" transform={`rotate(${a} 22 0)`} />
        ))}
        <circle cx="22" cy="0" r="3.4" fill="#f2b33d" />
      </g>
    </svg>
  )
}

export default function GreetingCard({ card, opened, onOpen, onClose, blown, onBlow, listening, onMic, reduce, dark }) {
  // Phones show one page at a time: the cake first, then the note once the wish is made.
  const [atNote, setAtNote] = useState(false)

  // The message must never need scrolling: if a short screen cannot fit it, shrink
  // the text a little at a time until it does.
  const noteRef = useRef(null)
  useLayoutEffect(() => {
    const el = noteRef.current
    if (!el) return
    const fit = () => {
      let f = 1
      el.style.setProperty('--fit', f)
      while (el.scrollHeight > el.clientHeight + 1 && f > 0.7) {
        f -= 0.03
        el.style.setProperty('--fit', f.toFixed(2))
      }
    }
    fit()
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [card])

  // Each step (open card, then the note on phones) is a browser history entry, so the
  // phone's Back button steps back through the card and finally closes it.
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    // A reload keeps the old history entry; start from a closed card.
    if (history.state?.card) history.replaceState(null, '')
    const onPop = (e) => {
      const step = e.state?.card
      if (step === 'note') setAtNote(true)
      else if (step === 'open') setAtNote(false)
      else {
        setAtNote(false)
        closeRef.current()
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    if (opened && !history.state?.card) history.pushState({ card: 'open' }, '')
  }, [opened])

  const showNote = () => {
    if (!isPhone()) return
    if (history.state?.card !== 'note') history.pushState({ card: 'note' }, '')
    setAtNote(true)
  }
  useEffect(() => {
    if (!blown || !opened) return
    const t = setTimeout(showNote, 1800)
    return () => clearTimeout(t)
  }, [blown, opened])

  const go = (note) => (e) => {
    e.stopPropagation()
    if (note) showNote()
    else if (history.state?.card === 'note') history.back()
    else setAtNote(false)
  }
  // Tapping the card opens it; tapping the open card closes it. Ignore taps while
  // the cover is still swinging open, so a quick double tap does not shut it again.
  const openedAt = useRef(0)
  const toggle = (e) => {
    if (!opened) {
      openedAt.current = Date.now()
      onOpen()
    } else if (Date.now() - openedAt.current > 1200) close(e)
  }
  const close = (e) => {
    e.stopPropagation()
    const depth = history.state?.card === 'note' ? 2 : history.state?.card === 'open' ? 1 : 0
    if (depth) history.go(-depth)
    else {
      setAtNote(false)
      onClose()
    }
  }

  return (
    <div className={`gc-stage ${dark ? 'dark' : ''}`}>
      <motion.div
        className="gc-wrap"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`gc ${opened ? 'open' : ''} ${atNote ? 'at-note' : ''} ${reduce ? 'still' : ''}`}
          onClick={toggle}
          role="button"
          tabIndex={0}
          aria-label={opened ? 'Close the birthday card' : 'Open the birthday card'}
          onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggle(e))}
        >
          {/* Right-hand (or lower) inside page: the handwritten note */}
          <div className="gc-page gc-inside">
            <NoteWash />
            <div className="note" ref={noteRef}>
              <p className="note-title">{card.title || 'Happy Birthday'}</p>
              <p className="note-to">
                {card.to || `To ${card.name}`}
                {card.hearts && <span className="note-hearts"> {card.hearts}</span>}
                {card.age && <span className="note-age"> · {card.age}</span>}
              </p>
              {card.wishes.map((w, i) => (
                <motion.p
                  key={i}
                  className="note-line"
                  initial={false}
                  animate={opened ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ delay: opened ? 0.9 + i * 0.25 : 0, duration: 0.5 }}
                >
                  {w}
                </motion.p>
              ))}
              <motion.p
                className="note-from"
                initial={false}
                animate={opened ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: opened ? 0.9 + card.wishes.length * 0.25 : 0 }}
              >
                - {card.from}
              </motion.p>
              <button className="page-nav" onClick={go(false)}>
                <ArrowLeft size={15} /> back to the cake
              </button>
            </div>
          </div>

          {/* The cover: front art, and the cake on its back */}
          <div className="gc-cover">
            <div className="gc-page face front">
              <p className="cover-title">Happy Birthday</p>
              <CoverArt />
              <p className="cover-for">for {card.name}</p>
            </div>
            <div className="gc-page face back">
              <div className="gc-cake">
                <Cake name={card.name} blown={blown} onBlow={onBlow} />
              </div>
              {!blown ? (
                <div className="gc-actions">
                  <button className="btn-primary small" onClick={(e) => (e.stopPropagation(), onBlow())}>
                    Blow out the candles
                  </button>
                  <button className={`btn-quiet small ${listening ? 'live' : ''}`} onClick={(e) => (e.stopPropagation(), onMic())}>
                    <Mic size={14} /> {listening ? 'Blow now…' : 'or blow into the mic'}
                  </button>
                </div>
              ) : (
                <div className="gc-actions">
                  <p className="gc-wished">
                    <Sparkles size={15} /> Candles out!
                  </p>
                  <button className="page-nav" onClick={go(true)}>
                    read your message <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
      <p className="gc-hint">{opened ? 'Tap the card to close it' : 'Tap the card to open it'}</p>
    </div>
  )
}
