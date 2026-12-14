'use client'

import Link from 'next/link'
import type { PointerEvent, ReactNode } from 'react'
import s from './Botao.module.css'

type Variante = 'primario' | 'amarelo' | 'claro' | 'contorno' | 'whats'

type Base = { children: ReactNode; variante?: Variante; className?: string; icone?: ReactNode; grande?: boolean }
type ComoLink = Base & { href: string; externo?: boolean; onClick?: () => void; type?: never; disabled?: never }
type ComoBotao = Base & { href?: undefined; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; externo?: never }

/** Onda de toque visível (feedback no celular) */
export function ondaToque(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const tam = Math.max(r.width, r.height) * 2.2
  const onda = document.createElement('span')
  onda.className = 'toque-onda'
  onda.style.width = onda.style.height = `${tam}px`
  onda.style.left = `${e.clientX - r.left - tam / 2}px`
  onda.style.top = `${e.clientY - r.top - tam / 2}px`
  el.appendChild(onda)
  window.setTimeout(() => onda.remove(), 600)
}

export function Botao(props: ComoLink | ComoBotao) {
  const { children, variante = 'primario', className, icone, grande } = props
  const cls = [s.botao, s[variante], grande ? s.grande : '', 'toque', className].filter(Boolean).join(' ')
  const conteudo = (
    <>
      <span className={s.rotulo}>{children}</span>
      {icone ? <span className={s.icone} aria-hidden="true">{icone}</span> : null}
    </>
  )
  if (props.href !== undefined) {
    if (props.externo) {
      return (
        <a href={props.href} className={cls} target="_blank" rel="noopener noreferrer" onPointerDown={ondaToque} onClick={props.onClick}>
          {conteudo}
        </a>
      )
    }
    return (
      <Link href={props.href} className={cls} onPointerDown={ondaToque} onClick={props.onClick}>
        {conteudo}
      </Link>
    )
  }
  return (
    <button type={props.type ?? 'button'} className={cls} onPointerDown={ondaToque} onClick={props.onClick} disabled={props.disabled}>
      {conteudo}
    </button>
  )
}

export const Seta = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const IconeWhats = ({ tam = 20 }: { tam?: number }) => (
  <svg viewBox="0 0 32 32" width={tam} height={tam} fill="currentColor" aria-hidden="true">
    <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.3c-2.1 0-4.1-.6-5.9-1.6l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.8C5.1 9.9 10 5.2 16 5.2s10.9 4.7 10.9 10.6S22 26.3 16 26.3zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.8-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4z" />
  </svg>
)
