import { useEffect, useRef } from "react"

const GLYPHS = "0123456789ABCDEF01#*<>[]"

function isLightTheme() {
  return document.documentElement.dataset.theme === "light"
}

function isReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function isCompact() {
  return window.innerWidth < 900 || window.matchMedia("(pointer: coarse)").matches
}

// Arkada akan hex / matris sütunları. rAF ile çizilir, metnin altında soluk kalır.
function CodeRain() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d", { alpha: true })
    let raf = 0
    let boot = 0
    let last = 0
    let running = false
    const state = { cols: [], gap: 24, font: 15, w: 0, h: 0 }

    const colors = () =>
      isLightTheme()
        ? {
            head: "rgba(10, 90, 78, 0.92)",
            mid: "rgba(11, 107, 92, 0.45)",
            fade: isCompact() ? "rgba(232, 238, 243, 0.12)" : "rgba(232, 238, 243, 0.18)",
          }
        : {
            head: "rgba(160, 255, 220, 0.95)",
            mid: "rgba(62, 240, 200, 0.42)",
            fade: isCompact() ? "rgba(5, 7, 11, 0.1)" : "rgba(5, 7, 11, 0.14)",
          }

    const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0]

    const layout = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const compact = isCompact()
      const gap = compact ? 28 : 22
      const font = compact ? 13 : 15
      const count = Math.ceil(w / gap)
      state.gap = gap
      state.font = font
      state.w = w
      state.h = h
      state.cols = Array.from({ length: count }, () => ({
        y: Math.random() * h,
        speed: (compact ? 0.55 : 0.85) + Math.random() * (compact ? 0.7 : 1.15),
      }))
    }

    const paintFont = () => {
      ctx.font = `600 ${state.font}px "IBM Plex Mono", ui-monospace, monospace`
      ctx.textAlign = "center"
      ctx.textBaseline = "top"
    }

    const drawStatic = () => {
      const { w, h, gap, font, cols } = state
      const pal = colors()
      ctx.clearRect(0, 0, w, h)
      paintFont()
      const step = font + 6
      for (let i = 0; i < cols.length; i += 1) {
        const x = i * gap + gap / 2
        for (let row = 0, y = (i * 11) % step; y < h; y += step, row += 1) {
          if ((row + i) % 2 === 1) continue
          ctx.fillStyle = row % 5 === 0 ? pal.head : pal.mid
          ctx.fillText(GLYPHS[(row * 17 + i * 9) % GLYPHS.length], x, y)
        }
      }
    }

    const tick = (now) => {
      if (!running) return
      raf = requestAnimationFrame(tick)
      if (now - last < 33) return
      last = now
      const { w, h, gap, font, cols } = state
      const pal = colors()
      ctx.fillStyle = pal.fade
      ctx.fillRect(0, 0, w, h)
      paintFont()
      const step = font + 4
      const tail = isCompact() ? 8 : 3
      for (let i = 0; i < cols.length; i += 1) {
        const col = cols[i]
        const x = i * gap + gap / 2
        ctx.fillStyle = pal.head
        ctx.fillText(glyph(), x, col.y)
        ctx.fillStyle = pal.mid
        for (let t = 1; t <= tail; t += 1) {
          ctx.globalAlpha = Math.max(0.16, 1 - t / (tail + 0.6))
          ctx.fillText(glyph(), x, col.y - step * t)
        }
        ctx.globalAlpha = 1
        col.y += col.speed * (font * 0.7)
        if (col.y > h + step * (tail + 1)) col.y = -Math.random() * 90
      }
    }

    const stop = () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const start = () => {
      stop()
      if (isReducedMotion()) {
        drawStatic()
        return
      }
      running = true
      raf = requestAnimationFrame(tick)
    }

    const onResize = () => {
      layout()
      if (isReducedMotion() || document.hidden) drawStatic()
    }

    const onVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    const themeWatch = new MutationObserver(() => {
      ctx.clearRect(0, 0, state.w, state.h)
      if (!running) drawStatic()
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })

    layout()
    boot = window.setTimeout(start, 160)
    window.addEventListener("resize", onResize, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      window.clearTimeout(boot)
      stop()
      window.removeEventListener("resize", onResize)
      document.removeEventListener("visibilitychange", onVisibility)
      themeWatch.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="scene-code" aria-hidden="true" />
}

// Siber sahne. İmleç ışığını state ile değil ref + rAF ile hemen takip ettiriyorum.
export default function Background() {
  const spotRef = useRef(null)
  const pos = useRef({ x: null, y: null })
  const frame = useRef(0)

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches
    if (coarse) {
      if (spotRef.current) spotRef.current.style.display = "none"
      return
    }

    const apply = () => {
      frame.current = 0
      const node = spotRef.current
      if (!node || pos.current.x == null) return
      // clientX/Y zaten görüntü alanı pikseli; sabit sahne ile aynı referans.
      node.style.setProperty("--x", `${pos.current.x}px`)
      node.style.setProperty("--y", `${pos.current.y}px`)
    }

    const onMove = (event) => {
      pos.current = { x: event.clientX, y: event.clientY }
      if (!frame.current) frame.current = requestAnimationFrame(apply)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [])

  return (
    <div className="scene fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <div className="scene-grid" />
      <CodeRain />
      <div className="scene-floor" />
      <div className="scene-orb scene-orb-a" />
      <div className="scene-orb scene-orb-b" />
      <div className="scene-orb scene-orb-c" />
      <div className="scene-spot" ref={spotRef} />
      <div className="scene-horizon" />
      <div className="scene-vignette" />
      <div className="scene-scan" />
    </div>
  )
}
