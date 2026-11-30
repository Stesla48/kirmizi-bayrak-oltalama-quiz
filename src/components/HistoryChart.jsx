const LEVEL = { kolay: "Kolay", orta: "Orta", zor: "Zor" }

export default function HistoryChart({ history, compact = false }) {
  if (!Array.isArray(history) || history.length === 0) return null
  const last = history.slice(-12)
  const percents = last.map((item) => (item.total > 0 ? item.score / item.total : 0))
  const width = 280
  const height = compact ? 72 : 96
  const pad = 8
  const gap = (width - pad * 2) / last.length
  const summary = `Son ${last.length} tur: ${last.map((item) => `${item.score}/${item.total}`).join(", ")}.`

  return (
    <figure className={`history-chart ${compact ? "is-compact" : ""}`}>
      <figcaption>İlerleme geçmişi</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img" aria-label={summary}>
        {last.map((item, index) => {
          const maxBar = height - pad * 2
          const h = Math.max(3, percents[index] * maxBar)
          const x = pad + index * gap + gap * 0.18
          const y = height - pad - h
          const w = Math.max(6, gap * 0.64)
          return (
            <rect
              key={`${item.date}-${index}`}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="3"
              className="history-bar"
            >
              <title>{`${item.score}/${item.total} · ${LEVEL[item.difficulty] || "Orta"}`}</title>
            </rect>
          )
        })}
        {percents.length > 1 && (
          <polyline
            className="history-line"
            fill="none"
            points={percents
              .map((value, index) => {
                const x = pad + index * gap + gap * 0.5
                const y = height - pad - Math.max(3, value * (height - pad * 2))
                return `${x},${y}`
              })
              .join(" ")}
          />
        )}
      </svg>
      <p className="history-summary">{summary}</p>
    </figure>
  )
}
