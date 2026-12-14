'use client'

import { useEffect, useRef } from 'react'
import { atualizarTarefa, marcarPronto, progressoTotal, registrarTarefa } from '@/lib/carregamento'
import { prefereMenosMovimento } from '@/lib/gsap'
import { caminhoOlhoD, caminhoOlhoE, caminhoSorriso, coresFeliz, letrasFeliz } from '@/components/marca/Logo'
import { getLenis } from './MotionRoot'
import s from './Loader.module.css'

/**
 * Loading: o sorriso se desenha em traço, um olho pisca, as letras de "Feliz"
 * caem coloridas e quicam, a porcentagem é real (fontes, imagens e cena 3D).
 * No fim, a onda ciano varre a tela e revela o hero. Teto de 2,5 s; com cache, bem mais curto.
 */
export function Loader() {
  const raiz = useRef<HTMLDivElement>(null)
  const pct = useRef<HTMLSpanElement>(null)
  const onda = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const html = document.documentElement
    const visto = sessionStorage.getItem('cf-visto') === '1'
    const reduzido = prefereMenosMovimento()
    if (visto) el.classList.add(s.rapido)
    const MIN = visto ? 250 : 1250
    const MAX = visto ? 800 : 1800
    const inicio = performance.now()
    html.style.overflow = 'hidden'
    getLenis()?.stop()

    registrarTarefa('fontes')
    registrarTarefa('imagens')
    document.fonts?.ready.then(() => atualizarTarefa('fontes', 1)).catch(() => atualizarTarefa('fontes', 1))
    const imgs = Array.from(document.images).filter((i) => i.loading !== 'lazy')
    let ok = 0
    const contar = () => atualizarTarefa('imagens', imgs.length ? ++ok / imgs.length : 1)
    if (!imgs.length) atualizarTarefa('imagens', 1)
    imgs.forEach((i) => (i.complete ? contar() : (i.addEventListener('load', contar, { once: true }), i.addEventListener('error', contar, { once: true }))))

    let mostrado = 0
    let raf = 0
    let fim = false
    let ultimo = inicio

    const liberar = () => {
      html.style.overflow = ''
      getLenis()?.start()
      sessionStorage.setItem('cf-visto', '1')
      el.style.display = 'none'
    }

    const finalizar = () => {
      marcarPronto()
      if (reduzido || !onda.current?.animate) {
        el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250 }).finished.then(liberar, liberar)
        return
      }
      const dur = visto ? 620 : 760
      // a onda sobe, cobre a tela e segue: no meio do caminho o fundo do loading some
      const varredura = onda.current.animate(
        [{ transform: 'translateY(0)' }, { transform: 'translateY(-260vh)' }],
        { duration: dur, easing: 'cubic-bezier(0.7, 0, 0.25, 1)', fill: 'forwards' },
      )
      window.setTimeout(() => el.classList.add(s.vazado), dur * 0.42)
      varredura.finished.then(liberar, liberar)
    }

    const loop = (agora: number) => {
      const dt = Math.min(64, agora - ultimo)
      ultimo = agora
      const dec = agora - inicio
      let real = progressoTotal()
      if (dec > MAX) real = 1
      const alvo = Math.min(real, dec < MIN ? 0.93 : 1) * 100
      mostrado += (alvo - mostrado) * Math.min(1, dt / 110)
      if (alvo >= 100 && mostrado > 99.3) mostrado = 100
      if (pct.current) pct.current.textContent = String(Math.floor(mostrado))
      if (mostrado >= 100 && !fim) {
        fim = true
        finalizar()
        return
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    // trava: se os quadros pararem (aba em segundo plano), libera mesmo assim
    const trava = window.setTimeout(() => {
      if (el.style.display === 'none') return
      cancelAnimationFrame(raf)
      marcarPronto()
      liberar()
    }, MAX + 2500)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(trava)
    }
  }, [])

  return (
    <div ref={raiz} className={s.loader} role="status" aria-live="polite" aria-label="Carregando o site do Colégio Feliz">
      <div className={s.conteudo}>
        <svg className={s.marca} viewBox="0 0 170 170" aria-hidden="true">
          <circle cx="85" cy="85" r="80" fill="#fff" />
          <g transform="translate(17 10)" fill="none" stroke="#111" strokeLinecap="round" strokeLinejoin="round">
            <path className={s.olho} d={caminhoOlhoE} strokeWidth="9" />
            <path className={`${s.olho} ${s.pisca}`} d={caminhoOlhoD} strokeWidth="9" />
            <path className={s.sorriso} d={caminhoSorriso} strokeWidth="10" pathLength={1} />
          </g>
        </svg>
        <p className={s.colegio}>Colégio</p>
        <p className={s.feliz} aria-hidden="true">
          {letrasFeliz.map((l, i) => (
            <span key={i} style={{ color: coresFeliz[i], animationDelay: `${0.55 + i * 0.09}s` }}>
              {l}
            </span>
          ))}
        </p>
        <p className={s.pct}>
          <span ref={pct}>0</span>%
        </p>
      </div>
      <div ref={onda} className={s.onda} aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 120 L0 70 C 240 0, 480 120, 720 60 S 1200 0, 1440 50 L1440 120 Z" fill="#2bb6e8" />
        </svg>
        <div className={s.ondaCorpo} />
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0 0 L0 50 C 240 120, 520 10, 760 70 S 1200 120, 1440 60 L1440 0 Z" fill="#2bb6e8" />
        </svg>
      </div>
    </div>
  )
}
