import { useEffect, useState } from "react"
import HistoryChart from "./HistoryChart.jsx"

const DIFFICULTY_OPTIONS = [
  { id: "kolay", label: "Kolay", note: "İpucu butonu; linke gelince büyüteç" },
  { id: "orta", label: "Orta", note: "Büyüteç yalnızca cevaptan sonra" },
  { id: "zor", label: "Zor", note: "Daha az açıklama; büyüteç cevaptan sonra" },
]

function CountUp({ value, suffix = "" }) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setShown(value)
      return
    }
    let step = 0
    const total = 10
    const timer = setInterval(() => {
      step += 1
      const t = step / total
      const eased = 1 - (1 - t) * (1 - t)
      setShown(Math.round(value * eased))
      if (step >= total) clearInterval(timer)
    }, 60)
    return () => clearInterval(timer)
  }, [value])

  return (
    <>
      {shown}
      {suffix}
    </>
  )
}

export default function StartScreen({ onStart, bestScore, gameSize, poolSize, difficulty, onDifficulty, history = [] }) {
  return (
    <section className="stage start-stage">
      <div className="hero-mark" aria-hidden="true">
        <div className="hero-shield">
          <svg viewBox="0 0 120 140" className="shield-svg">
            <defs>
              <linearGradient id="shield-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="rgba(62, 240, 200, 0.35)" />
                <stop offset="55%" stopColor="rgba(18, 28, 42, 0.9)" />
                <stop offset="100%" stopColor="rgba(177, 140, 255, 0.35)" />
              </linearGradient>
            </defs>
            <path
              className="shield-body"
              d="M60 8 L108 28 V70 C108 104 86 124 60 132 C34 124 12 104 12 70 V28 Z"
              fill="url(#shield-fill)"
              stroke="rgba(62, 240, 200, 0.85)"
              strokeWidth="2.4"
            />
            <path
              className="shield-scan"
              d="M22 48 H98"
              stroke="rgba(62, 240, 200, 0.9)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <svg className="hero-flag" viewBox="0 0 64 64" fill="none">
            <path d="M16 8v48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M18 10h32l-8 11 8 11H18V10z" fill="#ff4d6d" />
          </svg>
        </div>
      </div>

      <p className="eyebrow">Siber farkındalık eğitimi</p>
      <h1 className="hero-title">
        Kırmızı
        <br />
        Bayrak
      </h1>
      <p className="hero-lead">
        Sahte e-posta ve SMS’lerdeki tuzakları yakala. Her turda {poolSize} farklı
        örnekten karışık {gameSize} senaryo gelir; çıkan sorular, havuz bitene kadar tekrar
        etmez. Mesaj güvenli mi, yoksa bir oltalama mı? Kararını ver, kırmızı
        bayrakları birlikte açıklarız.
      </p>

      <ul className="hero-stats">
        <li>
          <strong>
            <CountUp value={gameSize} />
          </strong>
          <span>senaryo / tur</span>
        </li>
        <li>
          <strong>
            <CountUp value={poolSize} />
          </strong>
          <span>farklı örnek</span>
        </li>
        <li>
          <strong>
            <CountUp value={30} suffix=" sn" />
          </strong>
          <span>süre / soru</span>
        </li>
      </ul>

      <fieldset className="difficulty">
        <legend>Zorluk seç</legend>
        <div className="difficulty-row">
          {DIFFICULTY_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`difficulty-btn ${difficulty === option.id ? "is-on" : ""}`}
              onClick={() => onDifficulty(option.id)}
              aria-pressed={difficulty === option.id}
            >
              <strong>{option.label}</strong>
              <span>{option.note}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <button type="button" className="btn-cta" onClick={() => onStart(difficulty)}>
        <span>Eğitime Başla</span>
      </button>

      {bestScore > 0 && (
        <p className="hero-best">
          En yüksek skorun: <strong>{bestScore}/{gameSize}</strong>
        </p>
      )}

      <HistoryChart history={history} compact />

      <p className="hero-note">
        Örnekler eğitim içindir ve hayalîdir. Gerçek kurumlarla bağlantısı yoktur.
      </p>
    </section>
  )
}
