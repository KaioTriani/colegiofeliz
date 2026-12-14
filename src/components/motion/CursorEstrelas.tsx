'use client'

import { useEffect } from 'react'

const cores = ['#ffc928', '#2bb6e8', '#e3262b', '#2db34a']
const forma =
  'M20 0 C21.6 12.4 27.6 18.4 40 20 C27.6 21.6 21.6 27.6 20 40 C18.4 27.6 12.4 21.6 0 20 C12.4 18.4 18.4 12.4 20 0Z'

/** Estrelinhas que saem do cursor (só no desktop, com mouse, sem pedido de menos movimento). */
export function CursorEstrelas() {
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let ultX = 0
    let ultY = 0
    let ultT = 0
    let n = 0
    const mover = (e: PointerEvent) => {
      const agora = performance.now()
      const dist = Math.hypot(e.clientX - ultX, e.clientY - ultY)
      if (agora - ultT < 45 || dist < 22) return
      ultX = e.clientX
      ultY = e.clientY
      ultT = agora
      const tam = 8 + Math.random() * 10
      const ns = 'http://www.w3.org/2000/svg'
      const svg = document.createElementNS(ns, 'svg')
      svg.setAttribute('viewBox', '0 0 40 40')
      svg.setAttribute('aria-hidden', 'true')
      const p = document.createElementNS(ns, 'path')
      p.setAttribute('d', forma)
      p.setAttribute('fill', cores[n++ % cores.length])
      svg.appendChild(p)
      Object.assign(svg.style, {
        position: 'fixed',
        left: `${e.clientX - tam / 2}px`,
        top: `${e.clientY - tam / 2}px`,
        width: `${tam}px`,
        height: `${tam}px`,
        pointerEvents: 'none',
        zIndex: '400',
      })
      document.body.appendChild(svg)
      const dx = (Math.random() - 0.5) * 50
      const dy = 20 + Math.random() * 40
      svg
        .animate(
          [
            { transform: 'translate(0,0) scale(0) rotate(0deg)', opacity: 1 },
            { transform: `translate(${dx * 0.4}px, ${-10}px) scale(1) rotate(60deg)`, opacity: 1, offset: 0.25 },
            { transform: `translate(${dx}px, ${dy}px) scale(0.2) rotate(180deg)`, opacity: 0 },
          ],
          { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
        )
        .finished.then(() => svg.remove(), () => svg.remove())
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => window.removeEventListener('pointermove', mover)
  }, [])
  return null
}
