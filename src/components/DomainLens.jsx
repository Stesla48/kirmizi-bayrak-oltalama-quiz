import { useEffect, useId, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { describeUrl, parseUrlParts } from "../lib/urlParts.js"

// Senaryo linkleri gerçek sayfaya gitmez. Büyüteç açıksa yalnızca hover / odak / dokunuşta açılır.
export default function DomainLens({ href, text, className = "", isPhishing = false, enabled = false }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 8, left: 8, width: 320 })
  const btnRef = useRef(null)
  const popRef = useRef(null)
  const hideTimer = useRef(0)
  const id = useId()
  const parts = parseUrlParts(href)
  const kind = isPhishing ? "phish" : "safe"

  const cancelHide = () => window.clearTimeout(hideTimer.current)
  const scheduleHide = () => {
    cancelHide()
    hideTimer.current = window.setTimeout(() => setOpen(false), 180)
  }

  const place = () => {
    const node = btnRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const width = Math.min(340, window.innerWidth - 16)
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8)
    let top = rect.bottom + 8
    setPos({ top, left, width })
  }

  useEffect(() => () => cancelHide(), [])

  useEffect(() => {
    if (!enabled) setOpen(false)
  }, [enabled])

  useEffect(() => {
    if (!open || !enabled) return
    place()
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    const onDoc = (event) => {
      if (popRef.current?.contains(event.target) || btnRef.current?.contains(event.target)) return
      setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDoc)
    window.addEventListener("resize", place)
    window.addEventListener("scroll", place, true)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDoc)
      window.removeEventListener("resize", place)
      window.removeEventListener("scroll", place, true)
    }
  }, [open, enabled])

  useEffect(() => {
    if (!open || !enabled || !popRef.current || !btnRef.current) return
    const box = popRef.current.getBoundingClientRect()
    const rect = btnRef.current.getBoundingClientRect()
    let top = pos.top
    let left = pos.left
    if (box.bottom > window.innerHeight - 8) top = Math.max(8, rect.top - box.height - 8)
    if (box.right > window.innerWidth - 8) left = Math.max(8, window.innerWidth - box.width - 8)
    if (top !== pos.top || left !== pos.left) setPos((value) => ({ ...value, top, left }))
  }, [open, enabled, pos.top, pos.left])

  if (!enabled) {
    return (
      <button
        type="button"
        className={`msg-link lens-trigger lens-plain ${className}`.trim()}
        aria-label={`${text} — Bu bağlantı örnek içindir, açılmaz`}
      >
        {text}
      </button>
    )
  }

  return (
    <>
      <button
        type="button"
        ref={btnRef}
        className={`msg-link lens-trigger ${className}`.trim()}
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="dialog"
        aria-label={`${text} — Adresi incele: ${parts.host || href}`}
        onClick={() => {
          cancelHide()
          setOpen((value) => !value)
        }}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            cancelHide()
            setOpen(true)
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") scheduleHide()
        }}
        onFocus={() => {
          cancelHide()
          setOpen(true)
        }}
        onBlur={(event) => {
          if (!popRef.current?.contains(event.relatedTarget)) setOpen(false)
        }}
      >
        {text}
      </button>
      {open &&
        createPortal(
          <div
            ref={popRef}
            id={id}
            role="dialog"
            aria-label="Alan adı incelemesi"
            className={`lens-pop is-${kind}`}
            style={{ top: pos.top, left: pos.left, width: pos.width }}
            onPointerEnter={cancelHide}
            onPointerLeave={scheduleHide}
          >
            <p className="lens-kicker">{isPhishing ? "Şüpheli bağlantı" : "Güvenli bağlantı"}</p>
            <p className="lens-url">
              {parts.valid ? (
                <>
                  <span className="lens-bit">{parts.protocol}</span>
                  {parts.subdomain ? <span className="lens-bit">{parts.subdomain}.</span> : null}
                  <span className="lens-domain">{parts.domain}</span>
                  {parts.path ? <span className="lens-bit">{parts.path}</span> : null}
                </>
              ) : (
                <span className="lens-bit">{href}</span>
              )}
            </p>
            {!isPhishing && (
              <p className="lens-badge">
                <span aria-hidden="true">✓</span> Resmî alan adı
              </p>
            )}
            <p className="lens-note">{describeUrl(parts, isPhishing)}</p>
          </div>,
          document.body,
        )}
    </>
  )
}
