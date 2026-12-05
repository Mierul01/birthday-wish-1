// Opening screen: a sealed envelope. Tapping the wax seal lifts the flap,
// slides the card out and then hands over to the main card.
import { useState } from 'react'
import { motion } from 'motion/react'
import { Heart } from 'lucide-react'

export default function Envelope({ name, onOpen, reduce }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    setTimeout(onOpen, reduce ? 50 : 1500)
  }

  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.5 } }}
    >
      <motion.div
        className={`envelope ${opening ? 'open' : ''}`}
        initial={{ y: 30, opacity: 0, rotate: -3 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="env-back" />
        <div className="env-letter">
          <span>Happy Birthday</span>
        </div>
        <div className="env-front">
          <p className="env-to">For {name}</p>
        </div>
        <div className="env-flap" />
        <button className="seal" onClick={open} aria-label="Open the card">
          <Heart size={22} fill="currentColor" strokeWidth={1.5} />
        </button>
      </motion.div>
      <motion.p
        className="intro-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ delay: opening ? 0 : 0.8 }}
      >
        Tap the seal to open
      </motion.p>
    </motion.div>
  )
}
