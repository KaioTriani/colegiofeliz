'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { prefereMenosMovimento } from '@/lib/gsap'
import { getLenis } from './MotionRoot'

/**
 * Transição entre páginas: a onda ciano sobe e cobre a tela, a rota troca
 * e a onda continua subindo, revelando a página nova.
 */
export function Transicao() {
  const router = useRouter()
  const pathname = usePathname()
  const onda = useRef<HTMLDivElement>(null)
  const esperando = useRef<((v?: unknown) => void) | null>(null)

  useEffect(() => {
    esperando.current?.()
    esperando.current = null
  }, [pathname])

  useEffect(() => {
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement).closest('a')
      if (!a || a.target === '_blank' || a.hasAttribute('download') || a.dataset.semTransicao !== undefined) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || url.pathname === location.pathname) return
      if (url.pathname.startsWith('/area-do-aluno') && location.pathname.startsWith('/area-do-aluno')) return
      if (prefereMenosMovimento() || !onda.current) return
      e.preventDefault()
      const el = onda.current
      el.style.display = 'block'
      const sobe = el.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], {
        duration: 420,
        easing: 'cubic-bezier(0.7, 0, 0.3, 1)',
        fill: 'forwards',
      })
      sobe.finished.then(() => {
        const trocou = new Promise((r) => (esperando.current = r))
        router.push(url.pathname + url.search + url.hash)
        Promise.race([trocou, new Promise((r) => setTimeout(r, 1500))]).then(() => {
          getLenis()?.scrollTo(0, { immediate: true })
          window.scrollTo(0, 0)
          const sai = el.animate([{ transform: 'translateY(0%)' }, { transform: 'translateY(-100%)' }], {
            duration: 520,
            delay: 60,
            easing: 'cubic-bezier(0.7, 0, 0.3, 1)',
            fill: 'forwards',
          })
          sai.finished.then(() => (el.style.display = 'none'))
        })
      })
    }
    document.addEventListener('click', clique)
    return () => document.removeEventListener('click', clique)
  }, [router])

  return (
    <div
      ref={onda}
      aria-hidden="true"
      style={{ position: 'fixed', inset: '-90px 0', zIndex: 250, display: 'none', pointerEvents: 'none', transform: 'translateY(100%)' }}
    >
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width: '100%', height: 90 }}>
        <path d="M0 90 L0 50 C 240 0, 480 90, 720 45 S 1200 0, 1440 40 L1440 90 Z" fill="#2bb6e8" />
      </svg>
      <div style={{ background: '#2bb6e8', height: 'calc(100% - 180px)', marginBlock: -1 }} />
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width: '100%', height: 90 }}>
        <path d="M0 0 L0 40 C 240 90, 520 10, 760 50 S 1200 90, 1440 45 L1440 0 Z" fill="#2bb6e8" />
      </svg>
    </div>
  )
}
