'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/marca/Logo'
import { menu } from '@/content/nav'
import { contato, linkWhats, mensagens } from '@/content/escola'
import { Estrela } from '@/components/ui/Grafismos'
import s from './Header.module.css'

export function Header() {
  const pathname = usePathname()
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  useEffect(() => setAberto(false), [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? 'hidden' : ''
    if (!aberto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [aberto])

  const ativo = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <header className={`${s.header} ${rolou ? s.rolou : ''} ${aberto ? s.aberto : ''}`}>
      <div className={s.barra}>
        <Link href="/" className={s.logo} aria-label="Colégio Feliz, página inicial">
          <Logo variante="horizontal" className={s.logoSvg} />
        </Link>
        <nav className={s.nav} aria-label="Principal">
          <ul>
            {menu.slice(1).map((i) => (
              <li key={i.href}>
                <Link href={i.href} className={s.link} aria-current={ativo(i.href) ? 'page' : undefined}>
                  {i.rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.acoes}>
          <Link href="/area-do-aluno" className={s.area}>
            Área do Aluno
          </Link>
          <button
            type="button"
            className={s.menuBtn}
            aria-expanded={aberto}
            aria-controls="menu-celular"
            onClick={() => setAberto((v) => !v)}
          >
            <span className="sr-only">{aberto ? 'Fechar menu' : 'Abrir menu'}</span>
            <span className={s.hamb} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id="menu-celular" className={s.painel} hidden={!aberto}>
        <ul>
          {menu.map((i, n) => (
            <li key={i.href} style={{ '--i': n } as React.CSSProperties}>
              <Link href={i.href} aria-current={ativo(i.href) ? 'page' : undefined}>
                {i.rotulo}
                <Estrela className={s.estrelaMenu} />
              </Link>
            </li>
          ))}
        </ul>
        <a className={s.whatsMenu} href={linkWhats(mensagens.geral)} target="_blank" rel="noopener noreferrer">
          WhatsApp {contato.whatsapp.exibicao}
        </a>
      </div>
    </header>
  )
}
