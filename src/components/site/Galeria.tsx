'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { espacos } from '@/content/estrutura'
import { Cena } from '@/components/ui/Ilustracoes'
import { corVar } from '@/components/ui/Grafismos'
import s from './Galeria.module.css'

/**
 * Galeria dos espaços: arrastar com o mouse, deslizar com o dedo, setas e teclado.
 * Os cartões inclinam conforme a distância do centro (efeito de leque).
 */
export function Galeria() {
  const trilho = useRef<HTMLUListElement>(null)
  const [atual, setAtual] = useState(0)

  useEffect(() => {
    const el = trilho.current
    if (!el) return
    let raf = 0
    const atualizar = () => {
      const centro = el.scrollLeft + el.clientWidth / 2
      let melhor = 0
      let menor = Infinity
      Array.from(el.children).forEach((c, i) => {
        const item = c as HTMLElement
        const meio = item.offsetLeft + item.offsetWidth / 2
        const d = (meio - centro) / el.clientWidth
        item.style.setProperty('--d', String(Math.max(-1, Math.min(1, d))))
        if (Math.abs(d) < menor) {
          menor = Math.abs(d)
          melhor = i
        }
      })
      setAtual(melhor)
    }
    const rolar = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(atualizar)
    }
    atualizar()
    el.addEventListener('scroll', rolar, { passive: true })
    window.addEventListener('resize', rolar)

    let x0 = 0
    let sl0 = 0
    let ativo = false
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      ativo = true
      x0 = e.clientX
      sl0 = el.scrollLeft
      el.classList.add(s.pegando)
    }
    const move = (e: PointerEvent) => {
      if (ativo) el.scrollLeft = sl0 - (e.clientX - x0) * 1.3
    }
    const up = () => {
      if (!ativo) return
      ativo = false
      el.classList.remove(s.pegando)
    }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      el.removeEventListener('scroll', rolar)
      window.removeEventListener('resize', rolar)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [])

  const ir = (i: number) => {
    const el = trilho.current
    const alvo = el?.children[Math.max(0, Math.min(espacos.length - 1, i))] as HTMLElement | undefined
    if (el && alvo) el.scrollTo({ left: alvo.offsetLeft - (el.clientWidth - alvo.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    <div className={s.galeria}>
      <ul
        ref={trilho}
        className={s.trilho}
        tabIndex={0}
        aria-label="Espaços da escola. Use as setas para navegar."
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') ir(atual + 1)
          if (e.key === 'ArrowLeft') ir(atual - 1)
        }}
      >
        {espacos.map((e, i) => (
          <li key={e.id} className={`${s.item} ${i === atual ? s.atual : ''}`} style={{ '--c': corVar[e.cor] } as React.CSSProperties}>
            <figure className={s.figura}>
              <div className={s.arte}>
                {e.foto ? <Image src={e.foto} alt={e.alt} fill sizes="(max-width: 900px) 80vw, 520px" /> : <Cena tipo={e.cena} className={s.cena} />}
                {!e.foto ? <span role="img" aria-label={e.alt} /> : null}
                <span className={`marca-preview ${s.tag}`}>ilustração, foto real em breve</span>
              </div>
              <figcaption>
                <strong>{e.nome}</strong>
                <span>{e.texto}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className={`recipiente ${s.controles}`}>
        <button type="button" onClick={() => ir(atual - 1)} disabled={atual === 0} aria-label="Espaço anterior">
          ←
        </button>
        <span className={s.contador} aria-live="polite">
          {String(atual + 1).padStart(2, '0')} / {String(espacos.length).padStart(2, '0')} · {espacos[atual].nome}
        </span>
        <button type="button" onClick={() => ir(atual + 1)} disabled={atual === espacos.length - 1} aria-label="Próximo espaço">
          →
        </button>
      </div>
    </div>
  )
}
