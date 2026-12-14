'use client'

import { useEffect, useRef } from 'react'
import { rotinaIntegral } from '@/content/ensino'
import { carregarGsap, prefereMenosMovimento } from '@/lib/gsap'
import { quandoPronto } from '@/lib/carregamento'
import s from './Rotina.module.css'

const INICIO = rotinaIntegral.momentos[0].minutos
const FIM = rotinaIntegral.momentos[rotinaIntegral.momentos.length - 1].minutos

const icones: Record<string, React.ReactNode> = {
  chegada: <path d="M10 40 V18 L26 8 L42 18 V40 Z M20 40 V28 H32 V40" />,
  lanche: <path d="M14 20 H38 L35 42 H17 Z M18 20 C 18 10, 34 10, 34 20 M26 8 V4" />,
  aula: <path d="M8 12 H44 V34 H8 Z M14 20 H30 M14 26 H24 M20 34 L16 44 M32 34 L36 44" />,
  almoco: <path d="M26 42 A16 16 0 1 1 26.1 42 M26 18 A8 8 0 1 1 25.9 18 M8 8 V20 M5 8 V14 M11 8 V14 M44 8 C 40 14, 40 20, 44 22 V44" />,
  descanso: <path d="M30 8 A16 16 0 1 0 44 30 A12 12 0 1 1 30 8 Z M8 10 H16 L8 18 H16" />,
  oficinas: <path d="M10 38 L30 18 L36 24 L16 44 Z M30 18 L36 8 L44 16 L36 24 M8 10 H18 M13 5 V15" />,
  bale: <path d="M26 6 A5 5 0 1 1 25.9 6 M26 16 V30 M26 20 L14 14 M26 20 L40 12 M26 30 L18 44 M26 30 L38 38 M18 28 Q26 24 34 28 Q26 34 18 28" />,
  saida: <path d="M8 26 H34 M26 16 L36 26 L26 36 M40 8 V44" />,
}

function angulos(min: number) {
  const h = (min / 60) % 12
  return { hora: h * 30, minuto: (min % 60) * 6 }
}

function formatar(min: number) {
  const h = Math.floor(min / 60)
  const m = Math.round(min % 60)
  return `${h}h${String(m).padStart(2, '0')}`
}

export function Rotina() {
  const secao = useRef<HTMLElement>(null)
  const ponteiroH = useRef<SVGGElement>(null)
  const ponteiroM = useRef<SVGGElement>(null)
  const hora = useRef<HTMLSpanElement>(null)
  const itens = useRef<(HTMLLIElement | null)[]>([])
  const barra = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const aplicar = (p: number) => {
      const min = INICIO + (FIM - INICIO) * p
      const a = angulos(min)
      ponteiroH.current?.setAttribute('transform', `rotate(${a.hora} 100 100)`)
      ponteiroM.current?.setAttribute('transform', `rotate(${a.minuto} 100 100)`)
      if (hora.current) hora.current.textContent = formatar(min)
      if (barra.current) barra.current.style.transform = `scaleY(${p})`
      let ativo = 0
      rotinaIntegral.momentos.forEach((m, i) => {
        if (min >= m.minutos - 1) ativo = i
      })
      itens.current.forEach((el, i) => {
        if (!el) return
        el.classList.toggle(s.ativo, i === ativo)
        el.classList.toggle(s.passado, i < ativo)
      })
    }
    aplicar(0)
    if (prefereMenosMovimento()) return
    let st: { kill: () => void } | null = null
    let vivo = true
    const cancelar = quandoPronto(() =>
      carregarGsap().then(({ ScrollTrigger }) => {
        if (!vivo || !secao.current) return
        st = ScrollTrigger.create({
          trigger: secao.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3.2}`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => aplicar(self.progress),
        })
      }),
    )
    return () => {
      vivo = false
      cancelar()
      st?.kill()
    }
  }, [])

  return (
    <section ref={secao} className={s.secao} aria-labelledby="rotina-t">
      <div className={`recipiente ${s.grade}`}>
        <div className={s.esquerda}>
          <p className="selo">Integral</p>
          <h2 id="rotina-t" className={s.h2}>
            Um dia inteiro bem cuidado
          </h2>
          <p className={s.sub}>
            Das 6h45 às 17h30. Role e acompanhe o relógio. <span className="marca-preview">horários a confirmar</span>
          </p>
          <div className={s.relogioCaixa}>
            <svg className={s.relogio} viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="92" fill="#fff" stroke="#0b2d6b" strokeWidth="8" />
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="100"
                  y1="18"
                  x2="100"
                  y2={i % 3 === 0 ? 34 : 28}
                  stroke={i % 3 === 0 ? '#e3262b' : '#0b2d6b'}
                  strokeWidth={i % 3 === 0 ? 6 : 4}
                  strokeLinecap="round"
                  transform={`rotate(${i * 30} 100 100)`}
                />
              ))}
              <g ref={ponteiroH}>
                <line x1="100" y1="100" x2="100" y2="56" stroke="#0b2d6b" strokeWidth="10" strokeLinecap="round" />
              </g>
              <g ref={ponteiroM}>
                <line x1="100" y1="100" x2="100" y2="34" stroke="#2bb6e8" strokeWidth="6" strokeLinecap="round" />
              </g>
              <circle cx="100" cy="100" r="9" fill="#ffc928" stroke="#0b2d6b" strokeWidth="4" />
            </svg>
            <span ref={hora} className={`campanha ${s.hora}`}>
              6h45
            </span>
          </div>
        </div>
        <div className={s.direita}>
          <div className={s.trilho} aria-hidden="true">
            <div ref={barra} className={s.barra} />
          </div>
          <ol className={s.lista}>
            {rotinaIntegral.momentos.map((m, i) => (
              <li
                key={m.titulo}
                ref={(el) => {
                  itens.current[i] = el
                }}
                className={s.item}
              >
                <span className={s.icone} aria-hidden="true">
                  <svg viewBox="0 0 52 52">{icones[m.icone]}</svg>
                </span>
                <span className={s.texto}>
                  <span className={s.horaItem}>{m.hora}</span>
                  <strong>{m.titulo}</strong>
                  <span className={s.desc}>{m.texto}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
