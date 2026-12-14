'use client'

import { useEffect, useRef, useState } from 'react'
import s from './rematricula.module.css'

/** Assinatura com o dedo ou o mouse num canvas. Devolve a imagem em PNG (data URL). */
export function Assinatura({ valor, aoMudar }: { valor: string | null; aoMudar: (png: string | null) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [vazio, setVazio] = useState(!valor)

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const r = c.getBoundingClientRect()
    c.width = r.width * dpr
    c.height = r.height * dpr
    const g = c.getContext('2d')!
    g.scale(dpr, dpr)
    g.lineCap = 'round'
    g.lineJoin = 'round'
    g.strokeStyle = '#0b2d6b'
    g.lineWidth = 3
    if (valor) {
      const img = new Image()
      img.onload = () => g.drawImage(img, 0, 0, r.width, r.height)
      img.src = valor
    }
    let desenhando = false
    let ultimo: [number, number] | null = null
    const pos = (e: PointerEvent): [number, number] => {
      const b = c.getBoundingClientRect()
      return [e.clientX - b.left, e.clientY - b.top]
    }
    const down = (e: PointerEvent) => {
      e.preventDefault()
      c.setPointerCapture(e.pointerId)
      desenhando = true
      ultimo = pos(e)
      g.beginPath()
      g.arc(ultimo[0], ultimo[1], 1.2, 0, Math.PI * 2)
      g.fillStyle = '#0b2d6b'
      g.fill()
    }
    const move = (e: PointerEvent) => {
      if (!desenhando || !ultimo) return
      const p = pos(e)
      g.beginPath()
      g.moveTo(ultimo[0], ultimo[1])
      const mx = (ultimo[0] + p[0]) / 2
      const my = (ultimo[1] + p[1]) / 2
      g.quadraticCurveTo(ultimo[0], ultimo[1], mx, my)
      g.lineTo(p[0], p[1])
      g.stroke()
      ultimo = p
    }
    const up = () => {
      if (!desenhando) return
      desenhando = false
      ultimo = null
      setVazio(false)
      aoMudar(c.toDataURL('image/png'))
    }
    c.addEventListener('pointerdown', down)
    c.addEventListener('pointermove', move)
    c.addEventListener('pointerup', up)
    c.addEventListener('pointercancel', up)
    return () => {
      c.removeEventListener('pointerdown', down)
      c.removeEventListener('pointermove', move)
      c.removeEventListener('pointerup', up)
      c.removeEventListener('pointercancel', up)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const limpar = () => {
    const c = canvas.current
    if (!c) return
    c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
    setVazio(true)
    aoMudar(null)
  }

  return (
    <div className={s.assinatura}>
      <canvas ref={canvas} className={s.canvas} aria-label="Área para assinar com o dedo ou o mouse" role="img" />
      {vazio ? (
        <span className={s.assineAqui} aria-hidden="true">
          Assine aqui com o dedo
        </span>
      ) : null}
      <span className={s.linhaAssinatura} aria-hidden="true" />
      <button type="button" className={s.limpar} onClick={limpar}>
        Limpar
      </button>
    </div>
  )
}
