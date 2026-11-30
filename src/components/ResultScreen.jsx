import { useEffect, useMemo, useState } from "react"
import { questions } from "../data/questions.js"
import { rankFor } from "../lib/ranks.js"
import { buildReport, formatCardDate, formatRatio, formatSeconds } from "../lib/report.js"
import HistoryChart from "./HistoryChart.jsx"

const LEVEL_LABEL = { kolay: "Kolay", orta: "Orta", zor: "Zor" }

const CONFETTI_COLORS = ["#3ef0c8", "#f5c16c", "#b18cff", "#ff4d6d", "#ffffff"]


const TIP_CARDS = [
  {
    title: "Gönderen adresi",
    text: "İsme değil, e-posta adresine veya kısa koda bak. Kurum adı taklit edilebilir.",
    icon: "from",
  },
  {
    title: "Alan adı",
    text: "Linkteki asıl alan adını oku. Kelimeler güven verse de kayıtlı adres farklı olabilir.",
    icon: "domain",
  },
  {
    title: "Aciliyet dili",
    text: "“Hemen”, “son dakika”, “hesabın kapanacak” baskısı, düşünmene zaman bırakmamak içindir.",
    icon: "urgent",
  },
  {
    title: "Kişisel bilgi veya kod",
    text: "Banka, kargo veya resmi kurum şifreni, SMS kodunu ya da kart numaranı mesajla istemez.",
    icon: "key",
  },
  {
    title: "Beklenmedik ek veya ödeme",
    text: "Sipariş etmediğin fatura, gümrük ücreti veya IBAN isteği çoğu zaman tuzaktır.",
    icon: "pay",
  },
]

function TipIcon({ name }) {
  if (name === "from") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 7 12 13 20 7" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    )
  }
  if (name === "domain") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 12h16M12 4c2.5 3 2.5 13 0 16M12 4c-2.5 3-2.5 13 0 16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }
  if (name === "urgent") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M12 4 20 19H4L12 4z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M12 10v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="16.2" r="0.9" fill="currentColor" />
      </svg>
    )
  }
  if (name === "key") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="8" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M11 12h9v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M16 12v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <rect x="5" y="7" width="14" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 7V6a4 4 0 0 1 8 0v1" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function TipCards() {
  return (
    <section className="tip-board" aria-labelledby="tip-title">
      <h3 id="tip-title">Oltalamayı anlamanın 5 yolu</h3>
      <ul>
        {TIP_CARDS.map((card) => (
          <li key={card.title} className="tip-card">
            <span className="tip-icon">
              <TipIcon name={card.icon} />
            </span>
            <div>
              <strong>{card.title}</strong>
              <p>{card.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Confetti() {
  const bits = Array.from({ length: 28 }, (_, i) => ({
    x: (i * 37) % 100,
    delay: `${(i % 10) * 0.1}s`,
    size: 6 + (i % 5) * 2,
    color: CONFETTI_COLORS[i % 5],
    duration: `${2.3 + (i % 6) * 0.22}s`,
    kind: i % 3 === 0 ? "dot" : "bar",
  }))

  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((bit, index) => (
        <i
          key={index}
          className={bit.kind}
          style={{
            "--x": `${bit.x}%`,
            "--d": bit.delay,
            "--s": `${bit.size}px`,
            "--c": bit.color,
            "--t": bit.duration,
          }}
        />
      ))}
    </div>
  )
}

function Bar({ percent, label }) {
  const value = Math.max(0, Math.min(100, percent))
  return (
    <span className="score-bar-wrap">
      <span className="score-bar" aria-hidden="true">
        <span className="score-bar-fill" style={{ width: `${value}%` }} />
      </span>
      <span className="score-bar-pct">{label}</span>
    </span>
  )
}

function ScoreBoard({ score, total, rank, report, difficulty, dateText }) {
  const percent = total ? Math.round((score / total) * 100) : 0
  const categories = [
    { label: "E-posta", ...report.email },
    { label: "SMS", ...report.sms },
    ...(report.flags || []),
  ].filter((row) => row.total > 0)

  return (
    <section className="score-board">
      <header className="score-board-head">
        <p className="score-board-score">
          <strong>
            {score}/{total}
          </strong>
          <span>%{percent}</span>
        </p>
        <p className="score-board-rank">{rank.title}</p>
      </header>

      <table className="score-table">
        <caption>Tur özeti</caption>
        <tbody>
          <tr>
            <th scope="row">Doğru</th>
            <td>{score}</td>
          </tr>
          <tr>
            <th scope="row">Yanlış</th>
            <td>{total - score}</td>
          </tr>
          <tr>
            <th scope="row">Oltalama yakalandı</th>
            <td>{formatRatio(report.phishing)}</td>
          </tr>
          <tr>
            <th scope="row">Güvenli doğru tanındı</th>
            <td>{formatRatio(report.safe)}</td>
          </tr>
          <tr>
            <th scope="row">Ortalama cevap süresi</th>
            <td>{formatSeconds(report.avgSeconds)}</td>
          </tr>
          <tr>
            <th scope="row">En iyi seri</th>
            <td>{report.bestStreak}</td>
          </tr>
          <tr>
            <th scope="row">Zorluk</th>
            <td>{LEVEL_LABEL[difficulty] || "Orta"}</td>
          </tr>
          <tr>
            <th scope="row">Tarih</th>
            <td>{dateText}</td>
          </tr>
        </tbody>
      </table>

      <table className="score-table score-table-cats">
        <caption>Kategori dökümü</caption>
        <thead>
          <tr>
            <th scope="col">Kategori</th>
            <th scope="col">Sonuç</th>
            <th scope="col">Oran</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((row) => {
            const pct = Math.round((row.correct / row.total) * 100)
            return (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  {row.correct}/{row.total}
                </td>
                <td>
                  <Bar percent={pct} label={`%${pct}`} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {report.summary ? <p className="score-board-note">{report.summary}</p> : null}
    </section>
  )
}

export default function ResultScreen({
  score,
  total,
  answers,
  bestScore,
  difficulty,
  retrying,
  history = [],
  onRestart,
  onRetry,
}) {
  const [shown, setShown] = useState(0)
  const rank = rankFor(score, total)
  const celebrate = score / total >= 0.75
  const radius = 86
  const circle = 2 * Math.PI * radius
  const offset = circle * (1 - shown / total)
  const report = useMemo(() => buildReport(answers, questions), [answers])
  const wrongCount = answers.filter((item) => !item.correct).length
  const dateText = useMemo(() => formatCardDate(), [])

  useEffect(() => {
    let frame
    const start = performance.now()
    const run = (now) => {
      const t = Math.min(1, (now - start) / 1100)
      const eased = 1 - (1 - t) ** 3
      setShown(eased * score)
      if (t < 1) frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [score])

  const recap = useMemo(
    () =>
      answers.map((answer) => {
        const question = questions.find((item) => item.id === answer.id)
        return { ...answer, type: question?.type, subject: question?.subject || question?.contactName }
      }),
    [answers],
  )

  if (total === 0) {
    return (
      <section className="stage result-stage">
        <p className="eyebrow">Tur sonlandı</p>
        <h2 className="result-title">Henüz soru cevaplanmadı</h2>
        <p className="hero-lead result-lead">
          Bu turda bir senaryoya yanıt vermedin. İstersen yeni bir tura başlayabilirsin.
        </p>
        <HistoryChart history={history} />
        <TipCards />
        <div className="result-actions">
          <button type="button" className="btn-cta" onClick={onRestart}>
            <span>Yeni tur</span>
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="stage result-stage">
      {celebrate && <Confetti />}

      <p className="eyebrow">{retrying ? "Tekrar turu bitti" : "Eğitim tamamlandı"}</p>

      <div className={`rank-badge is-${rank.crest}`}>
        <span className="rank-crest" aria-hidden="true">
          {rank.crest === "gözcü" && "★"}
          {rank.crest === "dikkat" && "◆"}
          {rank.crest === "gelisiyor" && "▲"}
          {rank.crest === "olta" && "⚑"}
        </span>
        <h2 className="result-title">{rank.title}</h2>
      </div>
      <p className="hero-lead result-lead">{rank.text}</p>

      <div className="ring-wrap">
        <svg className="score-ring" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3ef0c8" />
              <stop offset="50%" stopColor="#fff6c8" />
              <stop offset="100%" stopColor="#b18cff" />
            </linearGradient>
          </defs>
          <circle className="ring-bg" cx="100" cy="100" r={radius} />
          <circle
            className="ring-fg"
            cx="100"
            cy="100"
            r={radius}
            stroke="url(#ring-grad)"
            strokeDasharray={circle}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="ring-label">
          <strong>{Math.round(shown)}</strong>
          <span>/{total}</span>
        </div>
      </div>

      <p className="result-best">
        {retrying ? "Bu bir tekrar turuydu; en yüksek skor yalnızca tam turlarda güncellenir." : null}
        {!retrying && bestScore > 0 ? (
          <>
            En yüksek skorun: <strong>{bestScore}/{total >= 10 ? total : 10}</strong>
          </>
        ) : null}
      </p>

      <ScoreBoard
        score={score}
        total={total}
        rank={rank}
        report={report}
        difficulty={difficulty}
        dateText={dateText}
      />

      <HistoryChart history={history} />

      <TipCards />

      <ul className="recap">
        {recap.map((item, index) => (
          <li key={`${item.id}-${index}`} className={item.correct ? "ok" : "no"} style={{ "--delay": `${0.15 + index * 0.05}s` }}>
            <b>{index + 1}</b>
            <span>{item.type === "email" ? "E-posta" : "SMS"}</span>
            <em>{item.correct ? "Doğru" : item.timedOut ? "Süre" : "Yanlış"}</em>
          </li>
        ))}
      </ul>

      <div className="result-actions">
        {wrongCount > 0 && onRetry && (
          <button type="button" className="btn-cta" onClick={onRetry}>
            <span>Yanlışları tekrar çöz</span>
          </button>
        )}
        <button type="button" className={wrongCount > 0 ? "btn-secondary" : "btn-cta"} onClick={onRestart}>
          {wrongCount > 0 ? "Yeni tur" : <span>Yeni tur</span>}
        </button>
      </div>
    </section>
  )
}
