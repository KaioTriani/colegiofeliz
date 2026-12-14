'use client'

import { useEffect, useRef } from 'react'
import { carregarGsap, prefereMenosMovimento } from '@/lib/gsap'
import { quandoPronto } from '@/lib/carregamento'

/**
 * Onda guia: uma faixa ciano em SVG que liga as seções da Home, como nas artes do Instagram.
 * Dentro de cada seção ela corre pela margem (alternando lados) e cruza a tela
 * nos respiros entre seções. Ela se desenha conforme o scroll; as seções com fundo
 * próprio a escondem, como se a onda passasse por trás.
 */
export function OndaGuia() {
  const svg = useRef<SVGSVGElement>(null)
  const path = useRef<SVGPathElement>(null)

  useEffect(() => {
    const el = svg.current
    const area = el?.parentElement
    if (!el || !area || !path.current) return

    const montar = () => {
      const W = area.clientWidth
      const H = area.scrollHeight
      el.setAttribute('viewBox', `0 0 ${W} ${H}`)
      el.style.height = `${H}px`
      const secoes = Array.from(area.children).filter((c) => c !== el) as HTMLElement[]
      const margem = W < 700 ? 0.035 : 0.025
      const pts: [number, number][] = [[W * 0.5, 0]]
      let lado = 0
      const topoArea = area.getBoundingClientRect().top
      secoes.forEach((sec) => {
        const r = sec.getBoundingClientRect()
        const topo = r.top - topoArea
        const h = r.height
        const x = lado % 2 === 0 ? W * margem : W * (1 - margem)
        pts.push([x, topo + h * 0.3])
        pts.push([x, topo + h * 0.7])
        pts.push([W * (lado % 2 === 0 ? 0.62 : 0.38), topo + h])
        lado++
      })
      let d = `M${pts[0][0]} ${pts[0][1]}`
      for (let i = 1; i < pts.length; i++) {
        const [xa, ya] = pts[i - 1]
        const [xb, yb] = pts[i]
        const my = (ya + yb) / 2
        d += ` C${xa} ${my} ${xb} ${my} ${xb} ${yb}`
      }
      path.current!.setAttribute('d', d)
      return path.current!.getTotalLength()
    }

    let comp = montar()
    const p = path.current
    if (prefereMenosMovimento()) return
    p.style.strokeDasharray = `${comp}`
    p.style.strokeDashoffset = `${comp}`

    let st: { kill: () => void } | null = null
    let vivo = true
    let progresso = 0
    const aplicar = () => {
      p.style.strokeDasharray = `${comp}`
      p.style.strokeDashoffset = `${comp * (1 - progresso)}`
    }
    const cancelar = quandoPronto(() =>
      carregarGsap().then(({ ScrollTrigger }) => {
        if (!vivo) return
        st = ScrollTrigger.create({
          trigger: area,
          start: 'top 75%',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            progresso = self.progress
            aplicar()
          },
          onRefresh: () => {
            comp = montar()
            aplicar()
          },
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
    <svg
      ref={svg}
      aria-hidden="true"
      style={{ position: 'absolute', left: 0, top: 0, width: '100%', zIndex: 0, pointerEvents: 'none', overflow: 'visible' }}
      preserveAspectRatio="none"
    >
      <path ref={path} fill="none" stroke="var(--ciano)" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.9 }} />
    </svg>
  )
}
