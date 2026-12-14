'use client'

import { useState } from 'react'
import { escola, linkWhats } from '@/content/escola'
import { turmas } from '@/content/matriculas'
import { mascaraTelefone, telefoneValido } from '@/lib/mascaras'
import { Botao, IconeWhats } from '@/components/ui/Botao'
import s from './Formularios.module.css'

type Dados = { responsavel: string; telefone: string; crianca: string; turma: string; turno: string; irmaos: boolean; mensagem: string }

/**
 * Pré-matrícula / contato: nada vai para servidor. Ao enviar, abre o WhatsApp
 * da escola com a mensagem já preenchida.
 */
export function PreMatricula({ modo = 'matricula' }: { modo?: 'matricula' | 'contato' }) {
  const [d, setD] = useState<Dados>({ responsavel: '', telefone: '', crianca: '', turma: '', turno: '', irmaos: false, mensagem: '' })
  const [erros, setErros] = useState<Partial<Record<keyof Dados, string>>>({})
  const [enviado, setEnviado] = useState(false)
  const set = <K extends keyof Dados>(k: K, v: Dados[K]) => setD((x) => ({ ...x, [k]: v }))

  const enviar = (e: React.FormEvent) => {
    e.preventDefault()
    const er: typeof erros = {}
    if (d.responsavel.trim().length < 3) er.responsavel = 'Escreva seu nome.'
    if (!telefoneValido(d.telefone)) er.telefone = 'Telefone com DDD, por favor.'
    if (modo === 'matricula' && d.crianca.trim().length < 2) er.crianca = 'Escreva o nome da criança.'
    if (modo === 'contato' && d.mensagem.trim().length < 3) er.mensagem = 'Escreva sua mensagem.'
    setErros(er)
    if (Object.keys(er).length) {
      const primeiro = document.getElementById(`pm-${Object.keys(er)[0]}`)
      primeiro?.focus()
      return
    }
    const linhas =
      modo === 'matricula'
        ? [
            `Olá, ${escola.nome}! Quero fazer a pré-matrícula 2027.`,
            `Responsável: ${d.responsavel}`,
            `Telefone: ${d.telefone}`,
            `Criança: ${d.crianca}`,
            d.turma ? `Turma: ${d.turma}` : '',
            d.turno ? `Turno: ${d.turno}` : '',
            d.irmaos ? 'Tenho outro filho na escola (benefício para irmãos).' : '',
            d.mensagem ? `Obs.: ${d.mensagem}` : '',
          ]
        : [`Olá, ${escola.nome}! Sou ${d.responsavel} (${d.telefone}).`, d.mensagem]
    window.open(linkWhats(linhas.filter(Boolean).join('\n')), '_blank', 'noopener')
    setEnviado(true)
  }

  const erroDe = (k: keyof Dados) =>
    erros[k] ? (
      <span className={s.erro} id={`pm-${k}-erro`}>
        {erros[k]}
      </span>
    ) : null

  return (
    <form className={s.form} onSubmit={enviar} noValidate>
      <div className={s.grade2}>
        <label className={s.campo}>
          <span>Seu nome</span>
          <input
            id="pm-responsavel"
            autoComplete="name"
            value={d.responsavel}
            onChange={(e) => set('responsavel', e.target.value)}
            aria-invalid={Boolean(erros.responsavel)}
            aria-describedby={erros.responsavel ? 'pm-responsavel-erro' : undefined}
          />
          {erroDe('responsavel')}
        </label>
        <label className={s.campo}>
          <span>WhatsApp</span>
          <input
            id="pm-telefone"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(83) 90000-0000"
            value={d.telefone}
            onChange={(e) => set('telefone', mascaraTelefone(e.target.value))}
            aria-invalid={Boolean(erros.telefone)}
            aria-describedby={erros.telefone ? 'pm-telefone-erro' : undefined}
          />
          {erroDe('telefone')}
        </label>
      </div>
      {modo === 'matricula' ? (
        <>
          <label className={s.campo}>
            <span>Nome da criança</span>
            <input
              id="pm-crianca"
              value={d.crianca}
              onChange={(e) => set('crianca', e.target.value)}
              aria-invalid={Boolean(erros.crianca)}
              aria-describedby={erros.crianca ? 'pm-crianca-erro' : undefined}
            />
            {erroDe('crianca')}
          </label>
          <div className={s.grade2}>
            <label className={s.campo}>
              <span>Turma desejada</span>
              <select value={d.turma} onChange={(e) => set('turma', e.target.value)}>
                <option value="">Ainda não sei</option>
                {turmas.map((t) => (
                  <option key={t.nome}>{t.nome}</option>
                ))}
              </select>
            </label>
            <fieldset className={s.turnos}>
              <legend>Turno</legend>
              {['Manhã', 'Tarde', 'Integral'].map((t) => (
                <label key={t} className={s.chip}>
                  <input type="radio" name="turno" value={t} checked={d.turno === t} onChange={() => set('turno', t)} />
                  <span>{t}</span>
                </label>
              ))}
            </fieldset>
          </div>
          <label className={s.check}>
            <input type="checkbox" checked={d.irmaos} onChange={(e) => set('irmaos', e.target.checked)} />
            <span>Já tenho filho no Colégio Feliz (benefício para irmãos)</span>
          </label>
        </>
      ) : null}
      <label className={s.campo}>
        <span>{modo === 'contato' ? 'Mensagem' : 'Alguma observação? (opcional)'}</span>
        <textarea
          id="pm-mensagem"
          rows={3}
          value={d.mensagem}
          onChange={(e) => set('mensagem', e.target.value)}
          aria-invalid={Boolean(erros.mensagem)}
          aria-describedby={erros.mensagem ? 'pm-mensagem-erro' : undefined}
        />
        {erroDe('mensagem')}
      </label>
      <div className={s.enviar}>
        <Botao type="submit" variante="whats" grande icone={<IconeWhats />}>
          {modo === 'matricula' ? 'Enviar pré-matrícula no WhatsApp' : 'Enviar no WhatsApp'}
        </Botao>
        <p className={s.nota}>Abre o WhatsApp com a mensagem pronta. Nada fica salvo no site.</p>
      </div>
      {enviado ? (
        <p className={s.ok} role="status">
          Prontinho! Se o WhatsApp não abriu, chame no (83) 98861-1291.
        </p>
      ) : null}
    </form>
  )
}
