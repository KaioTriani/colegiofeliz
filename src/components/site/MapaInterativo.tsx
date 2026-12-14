'use client'

import { useState } from 'react'
import { mapa } from '@/content/escola'
import { Estrela } from '@/components/ui/Grafismos'
import s from './Localizacao.module.css'

/**
 * Mapa do Google carregado só quando a pessoa pede (ou ao chegar perto, no desktop):
 * o embed é pesado e não deve pesar no carregamento do celular.
 */
export function MapaInterativo({ auto = false }: { auto?: boolean }) {
  const [ativo, setAtivo] = useState(auto)
  return (
    <div className={s.mapa} data-revelar="escala">
      {ativo ? (
        <iframe
          src={mapa.embed}
          title="Mapa com a localização do Colégio Feliz no Parque do Sol, João Pessoa"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" className={s.capaMapa} onClick={() => setAtivo(true)}>
          <svg viewBox="0 0 400 300" className={s.ruas} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
            <rect width="400" height="300" fill="#e8f4ea" />
            <path d="M-10 90 C 100 70, 200 120, 410 80" stroke="#fff" strokeWidth="22" fill="none" />
            <path d="M120 -10 C 140 100, 100 200, 150 310" stroke="#fff" strokeWidth="16" fill="none" />
            <path d="M-10 220 C 150 200, 260 250, 410 210" stroke="#fff" strokeWidth="14" fill="none" />
            <path d="M290 -10 L 260 310" stroke="#fff" strokeWidth="12" fill="none" />
            <rect x="170" y="140" width="70" height="44" rx="8" fill="#cde9d3" />
            <rect x="30" y="120" width="60" height="70" rx="8" fill="#d9eef8" />
          </svg>
          <span className={s.pino} aria-hidden="true">
            <Estrela className={s.pinoEst} />
          </span>
          <span className={s.capaTexto}>Toque para abrir o mapa</span>
        </button>
      )}
    </div>
  )
}
