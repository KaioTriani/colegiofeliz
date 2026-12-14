'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import type Lenis from 'lenis'
import { carregarGsap, prefereMenosMovimento, type Gsap, type ScrollTriggerT } from '@/lib/gsap'
import { jaPronto, quandoPronto } from '@/lib/carregamento'

let lenisGlobal: Lenis | null = null
export const getLenis = () => lenisGlobal

/**
 * Raiz do movimento: Lenis + ScrollTrigger e animações declarativas por atributo.
 *  data-revelar="sobe | escala | esquerda | direita | giro | quica"   entrada ao rolar
 *  data-atraso="0.2"                                                  atraso da entrada
 *  data-palavras                                                      título palavra por palavra
 *  data-contador="16"                                                 número que conta
 *  data-traco                                                         path SVG que se desenha
 *  data-parallax="0.15"                                               desloca no scroll
 *  data-intro                                                         entra quando o loading termina
 */
export function MotionRoot() {
  const pathname = usePathname()

  useEffect(() => {
    const html = document.documentElement
    html.classList.add('motion-ok')
    if (prefereMenosMovimento()) {
      html.classList.remove('js-motion')
      return
    }
    let vivo = true
    let limpar = () => {}
    // rolagem suave só com mouse/trackpad; no toque a rolagem nativa já é a melhor
    const suave = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    Promise.all([carregarGsap(), suave ? import('lenis') : Promise.resolve(null)])
      .then(([{ gsap, ScrollTrigger }, mod]) => {
        if (!vivo) return
        limpar = ligarLenis(mod?.default ?? null, gsap, ScrollTrigger)
      })
      .catch(() => html.classList.remove('js-motion'))
    return () => {
      vivo = false
      limpar()
    }
  }, [])

  // animações em loop só rodam nas seções visíveis
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) e.target.removeAttribute('data-pausado')
          else e.target.setAttribute('data-pausado', '')
        }),
      { rootMargin: '120px 0px' },
    )
    const alvos = document.querySelectorAll('main section, footer')
    alvos.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      alvos.forEach((el) => el.removeAttribute('data-pausado'))
    }
  }, [pathname])

  useEffect(() => {
    if (prefereMenosMovimento()) {
      document.querySelectorAll<HTMLElement>('[data-contador]').forEach((el) => {
        el.textContent = el.dataset.contador ?? ''
      })
      return
    }
    let ctx: { revert: () => void } | null = null
    let vivo = true
    const cancelar = quandoPronto(() => {
      carregarGsap().then(({ gsap, ScrollTrigger }) => {
        if (vivo) requestAnimationFrame(() => (ctx = iniciarAnimacoes(gsap, ScrollTrigger)))
      })
    })
    return () => {
      vivo = false
      cancelar()
      ctx?.revert()
    }
  }, [pathname])

  return null
}

function ligarLenis(LenisCls: typeof Lenis | null, gsap: Gsap, ScrollTrigger: ScrollTriggerT) {
  const lenis = LenisCls ? new LenisCls({ lerp: 0.12, wheelMultiplier: 1 }) : null
  lenisGlobal = lenis
  const tick = (t: number) => lenis?.raf(t * 1000)
  if (lenis) {
    if (!jaPronto()) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }
  let espera = 0
  let altura = document.body.offsetHeight
  const ro = new ResizeObserver(() => {
    clearTimeout(espera)
    espera = window.setTimeout(() => {
      // só recalcula quando a altura da página mudou de verdade
      const nova = document.body.offsetHeight
      if (Math.abs(nova - altura) < 2) return
      altura = nova
      lenis?.resize()
      ScrollTrigger.refresh()
    }, 250)
  })
  ro.observe(document.body)
  return () => {
    ro.disconnect()
    clearTimeout(espera)
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenisGlobal = null
  }
}

function iniciarAnimacoes(gsap: Gsap, ScrollTrigger: ScrollTriggerT) {
  // entradas no scroll usam um único IntersectionObserver: sem centenas de gatilhos para recalcular
  const pendentes = new Map<Element, gsap.core.Tween[]>()
  const io = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return
        pendentes.get(e.target)?.forEach((tw) => tw.restart(true))
        pendentes.delete(e.target)
        io.unobserve(e.target)
      }),
    { rootMargin: '0px 0px -8% 0px' },
  )
  const aoVer = (el: Element, tw: gsap.core.Tween, intro: boolean) => {
    if (intro) return
    tw.pause(0)
    pendentes.set(el, [...(pendentes.get(el) ?? []), tw])
    io.observe(el)
  }

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-palavras]').forEach((el) => {
      const palavras = el.querySelectorAll('.palavra-mask > span')
      const intro = el.hasAttribute('data-intro')
      const tw = gsap.fromTo(
        palavras,
        { yPercent: 110, y: 0, rotate: 6 },
        { yPercent: 0, y: 0, rotate: 0, duration: 0.9, ease: 'back.out(1.7)', stagger: 0.07, delay: intro ? 0.1 : 0 },
      )
      aoVer(el, tw, intro)
    })

    gsap.utils.toArray<HTMLElement>('[data-revelar]').forEach((el) => {
      const tipo = el.dataset.revelar
      const intro = el.hasAttribute('data-intro')
      const atraso = Number(el.dataset.atraso ?? 0) + (intro ? 0.3 : 0)
      const base = { opacity: 1, duration: 0.95, ease: 'expo.out', delay: atraso }
      const de: Record<string, gsap.TweenVars> = {
        escala: { opacity: 0, scale: 0.8, rotate: -3 },
        esquerda: { opacity: 0, x: -48 },
        direita: { opacity: 0, x: 48 },
        giro: { opacity: 0, rotateY: -50, transformPerspective: 1200, transformOrigin: '0% 50%' },
        quica: { opacity: 0, y: -60, scale: 0.9 },
        sobe: { opacity: 0, y: 40 },
      }
      const para: Record<string, gsap.TweenVars> = {
        escala: { scale: 1, rotate: 0, ease: 'back.out(1.6)' },
        esquerda: { x: 0 },
        direita: { x: 0 },
        giro: { rotateY: 0, ease: 'power3.out', clearProps: 'transform' },
        quica: { y: 0, scale: 1, ease: 'bounce.out', duration: 1.1 },
        sobe: { y: 0 },
      }
      const t = tipo && de[tipo] ? tipo : 'sobe'
      aoVer(el, gsap.fromTo(el, de[t], { ...base, ...para[t] }), intro)
    })

    gsap.utils.toArray<HTMLElement>('[data-contador]').forEach((el) => {
      const alvo = Number(el.dataset.contador)
      const obj = { v: 0 }
      el.textContent = '0'
      const tw = gsap.to(obj, {
        v: alvo,
        duration: 1.8,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = String(Math.round(obj.v))
        },
      })
      aoVer(el, tw, false)
    })

    gsap.utils.toArray<SVGPathElement>('[data-traco]').forEach((p) => {
      const len = p.getTotalLength()
      const tw = gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' })
      aoVer(p, tw, false)
    })

    // parallax continua no ScrollTrigger porque acompanha o scroll quadro a quadro
    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const f = Number(el.dataset.parallax ?? 0.15)
      gsap.fromTo(
        el,
        { yPercent: -f * 100 },
        { yPercent: f * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
    })
  })
  ScrollTrigger.refresh()
  return {
    revert: () => {
      io.disconnect()
      pendentes.clear()
      ctx.revert()
    },
  }
}
