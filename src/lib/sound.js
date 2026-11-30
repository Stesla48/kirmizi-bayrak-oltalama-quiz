// Kısa sesleri Web Audio API ile üretiyorum; ek bir ses dosyası yok.

let context = null
let enabled = true

function getContext() {
  const Audio = window.AudioContext || window.webkitAudioContext
  if (!Audio) return null
  if (!context) context = new Audio()
  if (context.state === "suspended") context.resume()
  return context
}

export function setSoundOn(on) {
  enabled = Boolean(on)
  if (enabled) getContext()
}

export function isSoundOn() {
  return enabled
}

// Kullanıcı tıklayınca tarayıcı sesi açar (otomatik oynatma engeli).
export function unlockSound() {
  if (!enabled) return
  getContext()
}

function tone({ freq, dur = 0.12, type = "sine", gain = 0.07, slide = 0 }) {
  if (!enabled) return
  const audio = getContext()
  if (!audio) return
  const osc = audio.createOscillator()
  const amp = audio.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, audio.currentTime)
  if (slide) {
    osc.frequency.linearRampToValueAtTime(freq + slide, audio.currentTime + dur)
  }
  amp.gain.setValueAtTime(gain, audio.currentTime)
  amp.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur)
  osc.connect(amp)
  amp.connect(audio.destination)
  osc.start()
  osc.stop(audio.currentTime + dur)
}

export function playSound(kind) {
  if (kind === "correct") {
    tone({ freq: 520, dur: 0.09, gain: 0.06 })
    setTimeout(() => tone({ freq: 740, dur: 0.14, gain: 0.06 }), 90)
    return
  }
  if (kind === "wrong") {
    tone({ freq: 240, dur: 0.2, type: "square", gain: 0.04, slide: -80 })
    return
  }
  if (kind === "timeout") {
    tone({ freq: 300, dur: 0.16, type: "triangle", gain: 0.05, slide: -140 })
    return
  }
  if (kind === "tick") {
    tone({ freq: 880, dur: 0.05, type: "square", gain: 0.03 })
    return
  }
  tone({ freq: 420, dur: 0.05, gain: 0.035 })
}
