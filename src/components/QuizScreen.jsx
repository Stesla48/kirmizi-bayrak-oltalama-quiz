import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import EmailCard from "./EmailCard.jsx"
import SmsCard from "./SmsCard.jsx"
import TiltCard from "./TiltCard.jsx"
import TimerRing, { QUESTION_SECONDS } from "./TimerRing.jsx"

const LEVEL_LABEL = { kolay: "Kolay", orta: "Orta", zor: "Zor" }


function EndDialog({ onConfirm, onClose }) {
  const boxRef = useRef(null)
  const titleId = useId()
  const textId = useId()

  useEffect(() => {
    const prev = document.activeElement
    const root = boxRef.current
    const focusables = root ? [...root.querySelectorAll("button")] : []
    focusables[0]?.focus()

    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== "Tab" || focusables.length < 2) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      if (prev && typeof prev.focus === "function") prev.focus()
    }
  }, [onClose])

  return createPortal(
    <div className="dialog-backdrop" onClick={onClose} role="presentation">
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={textId}
        className="dialog-card"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id={titleId}>Tur şimdi bitsin mi?</h2>
        <p id={textId}>Tur sonlandırılacak ve ana sayfaya döneceksin. Bu turun skoru kaydedilmez.</p>
        <div className="dialog-actions">
          <button type="button" className="btn-cta" onClick={onConfirm}>
            <span>Evet, ana sayfaya dön</span>
          </button>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Vazgeç
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default function QuizScreen({
  question,
  index,
  total,
  score,
  selected,
  revealed,
  timedOut,
  difficulty,
  onAnswer,
  onTimeout,
  onNext,
  previewSeconds,
  streak = 0,
  onEndRound,
}) {
  const [hintFor, setHintFor] = useState(null)
  const isLast = index === total - 1
  const correct = !timedOut && selected !== null && selected === question.isPhishing
  const clues = question.isPhishing ? question.flags : question.trustSignals
  const highlight = revealed && difficulty !== "zor"
  const enableLens = revealed || difficulty === "kolay"
  const shownClues = revealed ? (difficulty === "zor" ? (clues || []).slice(0, 1) : clues) : []
  const hint = (clues && clues[0]) || null
  const [ending, setEnding] = useState(false)

  return (
    <section className="stage quiz-stage">
      <header className="quiz-top">
        <div className="quiz-brand">
          <span className="mini-flag" aria-hidden="true" />
          <span className="quiz-brand-name">Kırmızı Bayrak</span>
          <em className="quiz-level">{LEVEL_LABEL[difficulty] || "Orta"}</em>
        </div>
        <TimerRing
          seconds={QUESTION_SECONDS}
          running={!revealed && !ending && previewSeconds == null}
          resetKey={question.id}
          frozenValue={previewSeconds}
          onTimeout={onTimeout}
        />
        <div className="progress" role="progressbar" aria-label={`Senaryo ${index + 1} / ${total}`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={index + 1}>
          <b style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <div className="quiz-meta">
          <span className="quiz-scenario" aria-label={`Senaryo ${index + 1} / ${total}`}>
            <span className="quiz-scenario-label">Senaryo </span>
            {index + 1}/{total}
          </span>
          <span className="quiz-pill quiz-score">
            Skor <strong key={score}>{score}</strong>
          </span>
          <span className={`quiz-pill quiz-streak ${streak > 0 ? "is-hot" : ""}`} aria-label={`Art arda doğru: ${streak}`}>
            <svg viewBox="0 0 16 20" width="12" height="15" aria-hidden="true">
              <path d="M8 1s3 4 3 7c0 2-1.2 3.2-3 3.2S5 10 5 8c0-1.4.8-3 1.4-4C4.2 6 3 8.2 3 11c0 3 2.2 6 5 6s5-3 5-6c0-4-2.6-7.5-5-10z" fill="currentColor" />
            </svg>
            {streak}
          </span>
        </div>
      </header>

      <div key={question.id} className={`quiz-card-enter ${revealed ? (correct ? "is-hit" : "is-miss") : ""}`}>
        <p className="quiz-prompt">Bu mesaj güvenli mi, yoksa oltalama mı?</p>

        <TiltCard>
          {question.type === "email" ? (
            <EmailCard question={question} highlight={highlight} enableLens={enableLens} />
          ) : (
            <SmsCard question={question} highlight={highlight} enableLens={enableLens} />
          )}
        </TiltCard>
      </div>

      {!revealed && difficulty === "kolay" && (
        <div className="hint-box">
          {hintFor === question.id && hint ? (
            <p className="hint-card">
              <strong>İpucu:</strong> {hint.title}. {hint.detail}
            </p>
          ) : (
            <button type="button" className="btn-hint" onClick={() => setHintFor(question.id)}>
              İpucu göster
            </button>
          )}
        </div>
      )}

      {!revealed && (
        <div className="choice-row">
          <button type="button" className="btn-choice btn-phish" onClick={() => onAnswer(true)}>
            <em>⚠</em>
            <span>Oltalama</span>
          </button>
          <button type="button" className="btn-choice btn-safe" onClick={() => onAnswer(false)}>
            <em>✓</em>
            <span>Güvenli</span>
          </button>
        </div>
      )}

      {revealed && (
        <div className={`feedback ${correct ? "is-correct" : "is-wrong"}`}>
          <div className="feedback-banner">
            <span className="feedback-icon">{correct ? "✓" : "✕"}</span>
            <div>
              <strong>
                {correct ? "Doğru tespit" : timedOut ? "Süre doldu" : "Bu sefer kaçtı"}
              </strong>
              <p>{question.explanation}</p>
            </div>
          </div>

          {shownClues?.length > 0 && (
            <ul className="clue-list">
              {shownClues.map((clue, clueIndex) => (
                <li key={clue.id} style={{ "--delay": `${0.12 + clueIndex * 0.08}s` }}>
                  <strong>{clue.title}</strong>
                  <span>{clue.detail}</span>
                </li>
              ))}
            </ul>
          )}

          <button type="button" className="btn-cta btn-cta-next" onClick={onNext}>
            <span>{isLast ? "Sonucu Gör" : "Sonraki Senaryo"}</span>
          </button>
        </div>
      )}

      {onEndRound && !isLast && (
        <button type="button" className="btn-end-round" onClick={() => setEnding(true)}>
          Turu sonlandır
        </button>
      )}

      {ending && (
        <EndDialog
          onClose={() => setEnding(false)}
          onConfirm={() => {
            setEnding(false)
            onEndRound()
          }}
        />
      )}
    </section>
  )
}
