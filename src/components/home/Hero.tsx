'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { hero } from '@/content/home'
import { linkWhats, mensagens } from '@/content/escola'
import { Botao, Seta } from '@/components/ui/Botao'
import { Estrela, Sublinhado } from '@/components/ui/Grafismos'
import { quandoPronto } from '@/lib/carregamento'
import s from './Hero.module.css'

const HeroCena = dynamic(() => import('@/components/three/HeroCena'), { ssr: false })

const torre = [
  { l: 'F', c: '#e3262b', t: '#fff', r: 4 },
  { l: 'E', c: '#1f63d6', t: '#fff', r: -3 },
  { l: 'L', c: '#ffc928', t: '#0b2d6b', r: 6 },
  { l: 'I', c: '#2db34a', t: '#fff', r: -4 },
  { l: 'Z', c: '#2bb6e8', t: '#0b2d6b', r: 2 },
]

/** Sem WebGL, com pouca memória ou com menos movimento: fica a torre ilustrada. */
function podeUsar3D() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const nav = navigator as Navigator & { deviceMemory?: number }
  if ((nav.deviceMemory ?? 4) <= 2 || (navigator.hardwareConcurrency ?? 4) <= 2) return false
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export function Hero() {
  const [usar3D, setUsar3D] = useState(false)
  const [cenaPronta, setCenaPronta] = useState(false)
  const [toque, setToque] = useState(false)

  useEffect(() => {
    const ehToque = window.matchMedia('(hover: none)').matches
    setToque(ehToque)
    if (!podeUsar3D()) return
    const idle = (window as Window & { requestIdleCallback?: (f: () => void, o?: object) => number }).requestIdleCallback
    const ligar = () => {
      if (idle) idle(() => setUsar3D(true), { timeout: 1200 })
      else window.setTimeout(() => setUsar3D(true), 300)
    }
    if (!ehToque) return quandoPronto(ligar)
    // no celular a torre ilustrada abre a página e o 3D entra no primeiro toque ou rolagem,
    // assim o processador fica livre enquanto a página carrega
    const eventos = ['pointerdown', 'touchstart', 'scroll', 'keydown'] as const
    let feito = false
    const primeiro = () => {
      if (feito) return
      feito = true
      eventos.forEach((ev) => window.removeEventListener(ev, primeiro))
      ligar()
    }
    const cancelar = quandoPronto(() => eventos.forEach((ev) => window.addEventListener(ev, primeiro, { passive: true, once: true })))
    return () => {
      cancelar()
      eventos.forEach((ev) => window.removeEventListener(ev, primeiro))
    }
  }, [])

  return (
    <section className={s.hero} aria-labelledby="hero-titulo">
      <div className={s.fundo} aria-hidden="true">
        <Estrela className={`${s.est} ${s.e1}`} />
        <Estrela className={`${s.est} ${s.e2}`} cor="var(--ciano)" />
        <Estrela className={`${s.est} ${s.e3}`} />
      </div>

      <div className={s.palco}>
        <div className={`${s.torre} ${cenaPronta ? s.some : ''}`} aria-hidden="true">
          {torre.map((b, i) => (
            <span key={b.l} style={{ background: b.c, color: b.t, rotate: `${b.r}deg`, animationDelay: `${0.15 + (4 - i) * 0.08}s` }}>
              {b.l}
            </span>
          ))}
        </div>
        {usar3D ? (
          <div className={`${s.canvas} ${cenaPronta ? s.mostra : ''}`}>
            <HeroCena aoPronto={() => setTimeout(() => setCenaPronta(true), 80)} />
          </div>
        ) : null}
        {usar3D ? (
          <p className={s.dica} aria-hidden="true">
            <span className={s.mao}>☝</span> {toque ? hero.dicaToque : hero.dica}
          </p>
        ) : null}
      </div>

      <div className={`recipiente ${s.conteudo}`}>
        <p className="selo" data-revelar="escala" data-intro="">
          <Estrela className={s.seloEst} cor="var(--marinho)" /> {hero.selo}
        </p>
        <h1 id="hero-titulo" className={s.titulo} data-palavras="" data-intro="">
          <span className="sr-only">Colégio Feliz: </span>
          {hero.titulo.map((linha, i) => (
            <span key={i} className={s.linha}>
              <span className="palavra-mask">
                <span className={linha === hero.destaque ? s.feliz : undefined}>
                  {linha}
                  {linha === hero.destaque ? <Sublinhado className={s.sub} /> : null}
                </span>
              </span>
            </span>
          ))}
        </h1>
        <p className={s.texto}>
          {hero.texto}
        </p>
        <div className={s.ctas} data-revelar="sobe" data-intro="" data-atraso="0.4">
          <Botao href={hero.ctaPrincipal.href} variante="amarelo" grande icone={<Seta />}>
            {hero.ctaPrincipal.rotulo}
          </Botao>
          <Botao href={linkWhats(mensagens.visita)} externo variante="contorno" grande>
            {hero.ctaVisita.rotulo}
          </Botao>
        </div>
      </div>

      <svg className={s.onda} viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
        <path className={s.ondaCiano} d="M0 60 C 260 0, 520 130, 820 70 S 1260 10, 1440 50 L1440 140 L0 140 Z" />
        <path d="M0 100 C 300 50, 560 150, 880 100 S 1300 60, 1440 96 L1440 140 L0 140 Z" fill="var(--creme)" />
      </svg>
    </section>
  )
}
