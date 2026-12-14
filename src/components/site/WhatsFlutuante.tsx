'use client'

import { linkWhats, mensagens } from '@/content/escola'
import { IconeWhats } from '@/components/ui/Botao'
import s from './WhatsFlutuante.module.css'

/** Botão flutuante do WhatsApp: no celular fica acima da barra inferior, sem cobri-la. */
export function WhatsFlutuante() {
  return (
    <a className={s.botao} href={linkWhats(mensagens.geral)} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp do Colégio Feliz">
      <IconeWhats tam={30} />
      <span className={s.balao}>Fale com a gente</span>
    </a>
  )
}
