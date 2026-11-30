import { useEffect, useRef, useState } from "react"

export const QUESTION_SECONDS = 30

// Her soruya 30 saniye veriyorum. Sayı, SVG metin olarak dairenin tam ortasında durur.
export default function TimerRing({
  seconds = QUESTION_SECONDS,
  running,
  resetKey,
  frozenValue,
  onTimeout,
}) {
  const [left, setLeft] = useState(frozenValue ?? seconds)
  const done = useRef(false)
  const onTimeoutRef = useRef(onTimeout)

  useEffect(() => {
    onTimeoutRef.current = onTimeout
  }, [onTimeout])

  useEffect(() => {
    if (frozenValue != null) {
      setLeft(frozenValue)
      return
    }
    if (!running) return
    done.current = false
    setLeft(seconds)
    const start = performance.now()
    let frame
    const tick = (now) => {
      const remain = Math.max(0, seconds - (now - start) / 1000)
      setLeft(remain)
      if (remain <= 0) {
        if (!done.current) {
          done.current = true
          onTimeoutRef.current?.()
        }
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [running, seconds, resetKey, frozenValue])

  const radius = 16
  const circle = 2 * Math.PI * radius
  const ratio = Math.max(0, Math.min(1, left / seconds))
  const urgent = left <= 8 && frozenValue == null
  const shown = Math.ceil(left)

  return (
    <div
      className={`timer-ring ${urgent ? "is-urgent" : ""}`}
      role="timer"
      aria-label={`Kalan süre ${shown} saniye`}
    >
      <svg className="timer-dial" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
        <circle className="timer-bg" cx="20" cy="20" r={radius} />
        <circle
          className="timer-fg"
          cx="20"
          cy="20"
          r={radius}
          strokeDasharray={circle}
          strokeDashoffset={circle * (1 - ratio)}
        />
      </svg>
      <svg className="timer-label" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
        <text
          x="20"
          y="20"
          textAnchor="middle"
          dominantBaseline="central"
          className="timer-count"
        >
          {shown}
        </text>
      </svg>
    </div>
  )
}
