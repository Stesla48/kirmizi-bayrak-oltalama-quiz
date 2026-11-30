import { useRef } from "react"

// Kartın imlece hafifçe eğilmesi. Dokunmatikte ve azaltılmış harekette kapalı.
export default function TiltCard({ children }) {
  const ref = useRef(null)

  const onMove = (event) => {
    if (event.pointerType === "touch") return
    const node = ref.current
    if (!node) return
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return
    const box = node.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    node.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg) translateY(-4px)`
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  return (
    <div className="tilt-wrap" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} onPointerCancel={onLeave}>
      {children}
    </div>
  )
}
