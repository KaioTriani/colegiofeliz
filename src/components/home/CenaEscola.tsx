'use client'

import { useEffect, useRef, useState } from 'react'
import { fardamento } from '@/content/home'
import { linkWhats, mensagens } from '@/content/escola'
import { Logo } from '@/components/marca/Logo'
import { Botao } from '@/components/ui/Botao'
import { Estrela } from '@/components/ui/Grafismos'
import s from './CenaEscola.module.css'

function Camisa({ costas = false }: { costas?: boolean }) {
  return (
    <svg viewBox="0 0 300 320" className={s.camisaSvg} aria-hidden="true">
      <path
        d="M98 20 L60 34 L10 86 L44 128 L74 104 L74 300 L226 300 L226 104 L256 128 L290 86 L240 34 L202 20 C 190 44, 110 44, 98 20Z"
        fill="#fff"
        stroke="#0b2d6b"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      {/* gola e punhos marinho, vivo vermelho */}
      <path d={costas ? 'M98 20 C 120 30, 180 30, 202 20' : 'M98 20 C 110 44, 190 44, 202 20'} fill="none" stroke="#0b2d6b" strokeWidth="14" strokeLinecap="round" />
      <path d="M14 82 L48 124" stroke="#0b2d6b" strokeWidth="16" />
      <path d="M286 82 L252 124" stroke="#0b2d6b" strokeWidth="16" />
      <path d="M24 94 L52 128" stroke="#e3262b" strokeWidth="4" />
      <path d="M276 94 L248 128" stroke="#e3262b" strokeWidth="4" />
      <path d="M74 286 H226" stroke="#0b2d6b" strokeWidth="12" />
      <path d="M74 276 H226" stroke="#e3262b" strokeWidth="4" />
      {costas ? (
        <>
          <text x="150" y="150" textAnchor="middle" fontFamily="var(--font-titulo)" fontWeight="800" fontSize="44">
            <tspan fill="#e3262b">F</tspan>
            <tspan fill="#1f63d6">e</tspan>
            <tspan fill="#e0a100">l</tspan>
            <tspan fill="#2db34a">i</tspan>
            <tspan fill="#e3262b">z</tspan>
          </text>
          <text x="150" y="182" textAnchor="middle" fontFamily="var(--font-titulo)" fontWeight="700" fontSize="13" fill="#0b2d6b">
            Vem ser feliz com a gente!
          </text>
          <path d="M100 210 C 130 228, 170 228, 200 210" fill="none" stroke="#2bb6e8" strokeWidth="8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M150 50 V300" stroke="#e3262b" strokeWidth="3" strokeDasharray="1 0" opacity="0" />
          <path d="M74 214 C 120 190, 180 236, 226 206 L226 236 C 180 266, 120 220, 74 244Z" fill="#2bb6e8" opacity="0.9" />
        </>
      )}
    </svg>
  )
}

export function CenaEscola() {
  const roupa = useRef<HTMLDivElement>(null)
  const poster = useRef<HTMLDivElement>(null)
  const [angulo, setAngulo] = useState(-18)
  const ang = useRef(-18)
  const arrastando = useRef(false)

  // gira sozinho devagar até alguém pegar
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let tocado = false
    let visivel = false
    const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting))
    if (roupa.current) io.observe(roupa.current)
    const loop = () => {
      if (visivel && !arrastando.current && !tocado) {
        ang.current += 0.25
        setAngulo(ang.current)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    const parar = () => (tocado = true)
    roupa.current?.addEventListener('pointerdown', parar)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [])

  const pegar = (e: React.PointerEvent) => {
    arrastando.current = true
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    let x = e.clientX
    const mover = (ev: PointerEvent) => {
      ang.current += (ev.clientX - x) * 0.6
      x = ev.clientX
      setAngulo(ang.current)
    }
    const soltar = () => {
      arrastando.current = false
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerup', soltar)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
  }

  const girarPara = (a: number) => {
    ang.current = a
    setAngulo(a)
  }

  // cartaz acompanha o mouse
  const inclinar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !poster.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    poster.current.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg) rotate(-2deg)`
  }

  return (
    <section className={`secao ${s.secao}`} aria-labelledby="cena-t">
      <div className="recipiente">
        <h2 id="cena-t" className="sr-only">
          Cartaz das matrículas e novo fardamento 2027
        </h2>
        <div className={s.grade}>
          <div className={s.parede} onPointerMove={inclinar} onPointerLeave={() => poster.current && (poster.current.style.transform = '')} data-revelar="sobe">
            <div className={s.tijolos} aria-hidden="true" />
            <div ref={poster} className={s.poster}>
              <span className={s.fitaA} aria-hidden="true" />
              <span className={s.fitaB} aria-hidden="true" />
              <div className={s.posterConteudo}>
                <Estrela className={s.pEst1} />
                <Estrela className={s.pEst2} />
                <p className={`campanha ${s.pTitulo}`}>
                  Matrículas
                  <br />
                  <span>abertas</span>
                </p>
                <p className={`campanha ${s.pAno}`}>2027</p>
                <p className={s.pDesc}>16% de desconto na matrícula</p>
                <svg className={s.pOnda} viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 30 C 60 0, 120 60, 180 28 S 270 10, 300 26 L300 60 L0 60Z" fill="#2bb6e8" />
                </svg>
                <Logo className={s.pLogo} />
              </div>
            </div>
            <p className={s.legenda}>Cartaz da campanha, como aparece no mural da escola.</p>
          </div>

          <div className={s.fardamento} data-revelar="sobe" data-atraso="0.15">
            <div className={s.arara} aria-hidden="true" />
            <div
              ref={roupa}
              className={s.roupaCaixa}
              onPointerDown={pegar}
              role="img"
              aria-label="Camisa do novo fardamento 2027: branca com gola e punhos azul-marinho e detalhes vermelhos. Arraste para girar."
            >
              <svg className={s.cabide} viewBox="0 0 200 80" aria-hidden="true">
                <path d="M100 6 a10 10 0 1 1 10 10 v8 L188 68 H12 L100 24" fill="none" stroke="#8a6a3c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className={s.roupa} style={{ transform: `rotateY(${angulo}deg)` }}>
                <div className={s.face}>
                  <Camisa />
                  <Logo className={s.brasao} />
                </div>
                <div className={`${s.face} ${s.verso}`}>
                  <Camisa costas />
                </div>
              </div>
            </div>
            <div className={s.fardTexto}>
              <h3>
                {fardamento.titulo} <span className="marca-preview">modelo ilustrativo</span>
              </h3>
              <p>{fardamento.texto}</p>
              <div className={s.botoesGiro}>
                <button type="button" onClick={() => girarPara(0)}>
                  Frente
                </button>
                <button type="button" onClick={() => girarPara(180)}>
                  Costas
                </button>
              </div>
              <Botao href={linkWhats(mensagens.fardamento)} externo variante="contorno">
                Saber tamanhos e valores
              </Botao>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
