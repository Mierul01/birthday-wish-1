// "Happy Birthday to You" (public domain melody) played as a soft music box
// with Web Audio, so the card needs no audio file.
const N = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 }
const TUNE = [
  ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
  ['G4', 0.75], ['G4', 0.25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
  ['G4', 0.75], ['G4', 0.25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
  ['F5', 0.75], ['F5', 0.25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 3],
]

let ctx
let master
let playing = null

export function playTune(onEnd) {
  stopTune()
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  master = ctx.createGain()
  master.gain.value = 0.22

  // A short echo makes it feel like it plays in a room.
  const delay = ctx.createDelay()
  delay.delayTime.value = 0.22
  const fb = ctx.createGain()
  fb.gain.value = 0.25
  delay.connect(fb).connect(delay)
  master.connect(ctx.destination)
  master.connect(delay)
  delay.connect(ctx.destination)

  const beat = 0.42
  let t = ctx.currentTime + 0.1
  for (const [note, len] of TUNE) {
    const f = N[note]
    for (const [mult, vol, type] of [[1, 0.6, 'sine'], [2, 0.18, 'sine'], [3, 0.06, 'triangle']]) {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = type
      o.frequency.value = f * mult
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(vol, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(len * beat * 1.6, 0.6))
      o.connect(g).connect(master)
      o.start(t)
      o.stop(t + len * beat * 1.7 + 0.1)
    }
    t += len * beat
  }
  const ms = (t - ctx.currentTime) * 1000 + 400
  playing = setTimeout(() => {
    playing = null
    onEnd?.()
  }, ms)
}

export function stopTune() {
  if (playing) clearTimeout(playing)
  playing = null
  if (master && ctx) {
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.05)
    master = null
  }
}
