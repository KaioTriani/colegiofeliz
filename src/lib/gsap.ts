'use client'

import type { gsap as GsapNs } from 'gsap'
import type { ScrollTrigger as ScrollTriggerNs } from 'gsap/ScrollTrigger'

export type Gsap = typeof GsapNs
export type ScrollTriggerT = typeof ScrollTriggerNs
type Modulos = { gsap: Gsap; ScrollTrigger: ScrollTriggerT }

let promessa: Promise<Modulos> | null = null
let carregado: Modulos | null = null

/**
 * O GSAP é baixado sob demanda, depois da primeira pintura, para não disputar
 * a rede e a CPU com o conteúdo inicial no celular.
 */
export function carregarGsap(): Promise<Modulos> {
  if (!promessa) {
    promessa = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
      g.gsap.registerPlugin(st.ScrollTrigger)
      carregado = { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger }
      return carregado
    })
  }
  return promessa
}

/** Módulos já carregados, ou null se ainda não chegaram. */
export function gsapCarregado() {
  return carregado
}

export function prefereMenosMovimento() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
