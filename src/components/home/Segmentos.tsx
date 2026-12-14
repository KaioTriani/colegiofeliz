'use client'

import Link from 'next/link'
import { useState } from 'react'
import { segmentos } from '@/content/ensino'
import { Palavras } from '@/components/motion/Palavras'
import { corVar } from '@/components/ui/Grafismos'
import { Blocos, Lapis, Movel } from '@/components/ui/Ilustracoes'
import s from './Segmentos.module.css'

const arte = { movel: <Movel className={s.movel} />, blocos: <Blocos className={s.svg} />, lapis: <Lapis className={s.svg} /> }

export function Segmentos() {
  const [virados, setVirados] = useState<Record<string, boolean>>({})
  return (
    <section className={`secao ${s.secao}`} aria-labelledby="seg-t">
      <div className="recipiente">
        <div className={s.cabeca}>
          <p className="selo">Segmentos</p>
          <h2 id="seg-t" className={s.h2} data-palavras="">
            <Palavras texto="Do berço ao 5º ano, no mesmo abraço" destaques={['abraço']} />
          </h2>
          <p className={s.dica}>Toque nos cartões para virar.</p>
        </div>
        <ul className={s.lista}>
          {segmentos.map((seg, i) => {
            const virado = Boolean(virados[seg.id])
            return (
              <li key={seg.id} className={s.item} data-revelar="giro" data-atraso={String(i * 0.12)} style={{ '--c': corVar[seg.cor] } as React.CSSProperties}>
                <button
                  type="button"
                  className={`${s.carta} ${virado ? s.virado : ''}`}
                  aria-pressed={virado}
                  aria-label={`${seg.nome}: ${virado ? 'mostrar frente' : 'ver detalhes'}`}
                  onClick={() => setVirados((v) => ({ ...v, [seg.id]: !v[seg.id] }))}
                >
                  <span className={s.frente}>
                    <span className={s.arte}>{arte[seg.ilustracao]}</span>
                    <span className={s.nome}>{seg.nome}</span>
                    <span className={s.faixa}>
                      {seg.faixa} {seg.faixaPreview ? <span className="marca-preview">a confirmar</span> : null}
                    </span>
                    <span className={s.chamada}>{seg.chamada}</span>
                    <span className={s.virar} aria-hidden="true">
                      ↻
                    </span>
                  </span>
                  <span className={s.verso}>
                    <span className={s.nomeVerso}>{seg.nome}</span>
                    <span className={s.listaVerso}>
                      {seg.verso.map((v) => (
                        <span key={v}>{v}</span>
                      ))}
                    </span>
                    <span className={s.versoLink}>Saiba mais em Ensino</span>
                  </span>
                </button>
                <Link href={`/ensino#${seg.id}`} className="sr-only">
                  Saiba mais sobre {seg.nome}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
