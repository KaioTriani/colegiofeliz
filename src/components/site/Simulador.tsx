'use client'

import { useState } from 'react'
import { anoLetivo, moeda, sugerirTurma, turmasPreview, type Sugestao } from '@/content/matriculas'
import { linkWhats } from '@/content/escola'
import { Botao, IconeWhats } from '@/components/ui/Botao'
import { Estrela } from '@/components/ui/Grafismos'
import s from './Formularios.module.css'

/** "Qual turma para o meu filho?": a data de nascimento vira a turma sugerida para 2027. */
export function Simulador() {
  const [data, setData] = useState('')
  const [res, setRes] = useState<Sugestao | null>(null)
  const [chave, setChave] = useState(0)

  const calcular = (v: string) => {
    setData(v)
    if (!v || v.length < 10) return setRes(null)
    const [a, m, d] = v.split('-').map(Number)
    if (!a || a < 2010 || a > anoLetivo) return setRes(null)
    setRes(sugerirTurma(new Date(a, m - 1, d)))
    setChave((k) => k + 1)
  }

  return (
    <div className={s.simulador}>
      <div className={s.simTopo}>
        <h3>Qual turma para o meu filho?</h3>
        <p>Coloque a data de nascimento e veja a turma sugerida para {anoLetivo}.</p>
      </div>
      <label className={s.campo}>
        <span>Data de nascimento da criança</span>
        <input type="date" value={data} onChange={(e) => calcular(e.target.value)} min="2012-01-01" max={`${anoLetivo}-12-31`} />
      </label>
      <div className={s.resultado} aria-live="polite">
        {res === null ? (
          <p className={s.vazio}>A turma aparece aqui.</p>
        ) : res.tipo === 'turma' ? (
          <div key={chave} className={s.cartaoTurma}>
            <Estrela className={s.estTurma} />
            <span className={s.rotuloTurma}>Turma sugerida em {anoLetivo}</span>
            <strong className="campanha">{res.turma.nome}</strong>
            <span>
              {res.turma.segmento} · {res.idade} {res.idade === 1 ? 'ano' : 'anos'} até 31/03/{anoLetivo}
            </span>
            <span className={s.valores}>
              Mensalidade ilustrativa: manhã ou tarde {moeda(res.turma.mensalidade.manha)}, integral {moeda(res.turma.mensalidade.integral)}{' '}
              {turmasPreview ? <span className="marca-preview">valores de exemplo</span> : null}
            </span>
            <Botao
              href={linkWhats(`Olá, Colégio Feliz! Meu filho(a) nasceu em ${data.split('-').reverse().join('/')} e o site sugeriu a turma ${res.turma.nome} para ${anoLetivo}. Tem vaga?`)}
              externo
              variante="whats"
              icone={<IconeWhats />}
            >
              Perguntar sobre a vaga
            </Botao>
          </div>
        ) : res.tipo === 'cedo' ? (
          <div key={chave} className={s.cartaoTurma}>
            <strong className="campanha">Berçário em breve</strong>
            <span>O berçário recebe bebês a partir de 4 meses. Fale com a gente para reservar a vaga.</span>
          </div>
        ) : (
          <div key={chave} className={s.cartaoTurma}>
            <strong className="campanha">Acima do 5º ano</strong>
            <span>O Colégio Feliz atende até o 5º ano do Fundamental. Fale com a gente se tiver irmãos menores.</span>
          </div>
        )}
      </div>
    </div>
  )
}
