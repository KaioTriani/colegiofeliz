'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { barraInferior } from '@/content/nav'
import { linkWhats, mensagens } from '@/content/escola'
import { IconeWhats, ondaToque } from '@/components/ui/Botao'
import s from './BarraInferior.module.css'

const icones = {
  casa: <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />,
  livro: <path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5zM12 6v13.5" />,
  estrela: <path d="M12 2.5c.8 6 3.5 8.7 9.5 9.5-6 .8-8.7 3.5-9.5 9.5-.8-6-3.5-8.7-9.5-9.5 6-.8 8.7-3.5 9.5-9.5z" />,
  mochila: <path d="M7 8a5 5 0 0 1 10 0v12H7zM9.5 8V6.5a2.5 2.5 0 0 1 5 0V8M7 13h10M10 16h4" />,
}

/** Barra inferior fixa no celular: Início, Ensino, Matrícula, Área do Aluno e WhatsApp. */
export function BarraInferior() {
  const pathname = usePathname()
  return (
    <nav className={s.barra} aria-label="Atalhos">
      {barraInferior.map((i) => {
        const ativo = i.href === '/' ? pathname === '/' : pathname.startsWith(i.href)
        return (
          <Link key={i.href} href={i.href} className={`${s.item} toque`} aria-current={ativo ? 'page' : undefined} onPointerDown={ondaToque}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {icones[i.icone]}
            </svg>
            <span>{i.rotulo}</span>
          </Link>
        )
      })}
      <a className={`${s.item} ${s.whats} toque`} href={linkWhats(mensagens.geral)} target="_blank" rel="noopener noreferrer" onPointerDown={ondaToque}>
        <IconeWhats tam={22} />
        <span>WhatsApp</span>
      </a>
    </nav>
  )
}
