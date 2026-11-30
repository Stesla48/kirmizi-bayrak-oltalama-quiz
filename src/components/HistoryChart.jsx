import { useId } from "react"

const LEVEL = { kolay: "Kolay", orta: "Orta", zor: "Zor" }

// Monoton kübik eğri (Fritsch–Carlson); az sayıda turda da yumuşak durur.
function monotoneCubicPath(points) {
  const n = points.length
  if (n === 0) return ""
  if (n === 1) return `M ${points[0].x} ${points[0].y}`

  const dx = []
  const m = []
  for (let i = 0; i < n - 1; i++) {
    dx[i] = points[i + 1].x - points[i].x
    const dy = points[i + 1].y - points[i].y
    m[i] = dx[i] === 0 ? 0 : dy / dx[i]
  }

  const t = [m[0]]
  for (let i = 1; i < n - 1; i++) {
    t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2
  }
  t[n - 1] = m[n - 2]

  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(m[i]) < 1e-8) {
      t[i] = 0
      t[i + 1] = 0
    } else {
      const a = t[i] / m[i]
      const b = t[i + 1] / m[i]
      const s = a * a + b * b
      if (s > 9) {
        const scale = 3 / Math.sqrt(s)
        t[i] = scale * a * m[i]
        t[i + 1] = scale * b * m[i]
      }
    }
  }

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[i]
    const p1 = points[i + 1]
    const c1x = p0.x + dx[i] / 3
    const c1y = p0.y + (t[i] * dx[i]) / 3
    const c2x = p1.x - dx[i] / 3
    const c2y = p1.y - (t[i + 1] * dx[i]) / 3
    d += ` C ${c1x} ${c1y} ${c2x} ${c2y} ${p1.x} ${p1.y}`
  }
  return d
}

export default function HistoryChart({ history, compact = false }) {
  const gradId = useId().replace(/:/g, "")
  if (!Array.isArray(history) || history.length === 0) return null

  const last = history.slice(-12)
  const percents = last.map((item) => (item.total > 0 ? item.score / item.total : 0))
  const width = 320
  const height = compact ? 92 : 118
  const padX = 18
  const padTop = 18
  const padBottom = 14
  const plotW = width - padX * 2
  const plotH = height - padTop - padBottom
  const gap = last.length <= 1 ? 0 : Math.min(plotW / Math.max(last.length - 1, 1), 56)
  const startX = last.length === 1 ? width / 2 : padX + (plotW - gap * (last.length - 1)) / 2
  const points = percents.map((value, index) => ({
    x: startX + index * gap,
    y: padTop + (1 - value) * plotH,
    item: last[index],
    value,
  }))
  const line = monotoneCubicPath(points)
  const baseY = padTop + plotH
  const area =
    points.length === 1
      ? ""
      : `${line} L ${points[points.length - 1].x} ${baseY} L ${points[0].x} ${baseY} Z`
  const summary = `Son ${last.length} tur: ${last.map((item) => `${item.score}/${item.total}`).join(", ")}.`
  const grid = [0, 0.5, 1]

  return (
    <figure className={`history-chart ${compact ? "is-compact" : ""}`}>
      <figcaption>İlerleme geçmişi</figcaption>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img" aria-label={summary}>
        <defs>
          <linearGradient id={`${gradId}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" className="history-fill-start" />
            <stop offset="100%" className="history-fill-end" />
          </linearGradient>
        </defs>
        {grid.map((ratio) => {
          const y = padTop + (1 - ratio) * plotH
          return <line key={ratio} className="history-grid" x1={padX} x2={width - padX} y1={y} y2={y} />
        })}
        {area && <path className="history-area" d={area} fill={`url(#${gradId}-fill)`} />}
        <path className="history-path" d={line} pathLength="1" fill="none" />
        {points.map((point, index) => (
          <g key={`${point.item.date}-${index}`} className="history-point" style={{ "--delay": `${0.12 + index * 0.06}s` }}>
            <title>{`${point.item.score}/${point.item.total} · ${LEVEL[point.item.difficulty] || "Orta"}`}</title>
            <circle className="history-dot" cx={point.x} cy={point.y} r={compact ? 3.2 : 3.6} />
            <text className="history-label" x={point.x} y={Math.max(9, point.y - 8)} textAnchor="middle">
              {point.item.score}/{point.item.total}
            </text>
          </g>
        ))}
      </svg>
      <p className="history-summary">{summary}</p>
    </figure>
  )
}
