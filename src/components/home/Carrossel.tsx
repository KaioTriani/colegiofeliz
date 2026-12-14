'use client'

import { useEffect, useRef, useState } from 'react'
import { corVar } from '@/components/ui/Grafismos'
import s from './Avaliacoes.module.css'

export type Cartao = {
  nome: string
  relacao: string
  texto: string
  estrelas: number
  cor: keyof typeof corVar
  preview?: boolean
}

/** Carrossel com arraste (mouse e dedo), setas e encaixe por cartão. */
export function Carrossel({ cartoes }: { cartoes: Cartao[] }) {
  const trilho = useRef<HTMLUListElement>(null)
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    const el = trilho.current
    if (!el) return
    let x0 = 0
    let sl0 = 0
    let arrastando = false
    let moveu = false
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      arrastando = true
      moveu = false
      x0 = e.clientX
      sl0 = el.scrollLeft
      el.classList.add(s.pegando)
    }
    const move = (e: PointerEvent) => {
      if (!arrastando) return
      const dx = e.clientX - x0
      if (Math.abs(dx) > 4) moveu = true
      el.scrollLeft = sl0 - dx
    }
    const up = () => {
      if (!arrastando) return
      arrastando = false
      el.classList.remove(s.pegando)
    }
    const clique = (e: MouseEvent) => {
      if (moveu) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    const rolar = () => {
      const w = (el.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1
      setAtual(Math.round(el.scrollLeft / (w + 18)))
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    el.addEventListener('click', clique, true)
    el.addEventListener('scroll', rolar, { passive: true })
    return () => {
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('click', clique, true)
      el.removeEventListener('scroll', rolar)
    }
  }, [])

  const ir = (i: number) => {
    const el = trilho.current
    const alvo = el?.children[Math.max(0, Math.min(cartoes.length - 1, i))] as HTMLElement | undefined
    if (el && alvo) el.scrollTo({ left: alvo.offsetLeft - el.offsetLeft - 4, behavior: 'smooth' })
  }

  return (
    <div className={s.carrossel}>
      <ul ref={trilho} className={s.trilho} aria-label="Depoimentos" tabIndex={0}>
        {cartoes.map((c, i) => (
          <li key={i} className={s.cartao} style={{ '--c': corVar[c.cor], '--r': `${[-1.5, 1, -0.6, 1.4, -1][i % 5]}deg` } as React.CSSProperties}>
            <span className={s.aspas} aria-hidden="true">
              “
            </span>
            <span className={s.estrelasCartao} aria-label={`${c.estrelas} de 5 estrelas`}>
              {'★'.repeat(c.estrelas)}
              <span className={s.apagadas}>{'★'.repeat(5 - c.estrelas)}</span>
            </span>
            <blockquote>{c.texto}</blockquote>
            <p className={s.autor}>
              <span className={s.avatar} aria-hidden="true">
                {c.nome.charAt(0)}
              </span>
              <span>
                <strong>{c.nome}</strong>
                <span>{c.relacao}</span>
              </span>
            </p>
          </li>
        ))}
      </ul>
      <div className={`recipiente ${s.controles}`}>
        <button type="button" className={s.seta} onClick={() => ir(atual - 1)} aria-label="Depoimento anterior" disabled={atual <= 0}>
          ←
        </button>
        <div className={s.pontos} aria-hidden="true">
          {cartoes.map((_, i) => (
            <span key={i} className={i === atual ? s.pontoAtivo : undefined} />
          ))}
        </div>
        <button type="button" className={s.seta} onClick={() => ir(atual + 1)} aria-label="Próximo depoimento" disabled={atual >= cartoes.length - 1}>
          →
        </button>
      </div>
    </div>
  )
}
