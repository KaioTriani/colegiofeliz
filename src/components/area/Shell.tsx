'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/marca/Logo'
import { filhos, responsavel } from '@/data/area-aluno'
import { AvatarIlustrado } from '@/components/ui/AvatarIlustrado'
import { abasCelular, iconesArea, secoes, type SecaoId } from './secoes'
import { useDemo, useFilho } from './Demo'
import s from './area.module.css'

function Icone({ nome }: { nome: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={iconesArea[nome]} />
    </svg>
  )
}

export function Shell({ secao, children }: { secao: SecaoId | 'rematricula'; children: React.ReactNode }) {
  const { logado, pronto, sair, trocarFilho } = useDemo()
  const filho = useFilho()
  const router = useRouter()
  const [mais, setMais] = useState(false)

  useEffect(() => {
    if (pronto && !logado) router.replace('/area-do-aluno')
  }, [pronto, logado, router])

  useEffect(() => setMais(false), [secao])

  if (!pronto || !logado) {
    return (
      <div className={s.carregandoArea} role="status">
        Abrindo a Área do Aluno...
      </div>
    )
  }

  const titulo = secao === 'rematricula' ? 'Rematrícula 2027' : secoes.find((x) => x.id === secao)?.titulo

  return (
    <div className={s.app}>
      <a href="#area-conteudo" className="pular-link">
        Pular para o conteúdo
      </a>
      <header className={s.topo}>
        <Link href="/" className={s.topoLogo} aria-label="Voltar ao site do Colégio Feliz">
          <Logo variante="horizontal" className={s.topoLogoSvg} />
        </Link>
        <span className={s.demoTag}>Demonstração</span>
        <div className={s.topoUsuario}>
          <span className={s.ola}>
            Olá, <strong>{responsavel.nome.split(' ')[0]}</strong>
          </span>
          <button
            type="button"
            className={s.sair}
            onClick={() => {
              sair()
              router.push('/area-do-aluno')
            }}
          >
            Sair
          </button>
        </div>
      </header>

      <div className={s.filhos} role="group" aria-label="Escolha o filho">
        {filhos.map((f, i) => (
          <button key={f.id} type="button" className={`${s.filhoChip} ${f.id === filho.id ? s.filhoAtivo : ''}`} aria-pressed={f.id === filho.id} onClick={() => trocarFilho(f.id)}>
            <AvatarIlustrado cor={f.cor} indice={i + 1} className={s.filhoAvatar} />
            <span>
              <strong>{f.apelido}</strong>
              <span>
                {f.turma} · {f.turno}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className={s.corpo}>
        <nav className={s.lateral} aria-label="Seções da Área do Aluno">
          <ul>
            {secoes.map((x) => (
              <li key={x.id}>
                <Link href={`/area-do-aluno/${x.id}`} className={s.lateralLink} aria-current={x.id === secao ? 'page' : undefined}>
                  <Icone nome={x.icone} />
                  {x.rotulo}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/area-do-aluno/rematricula" className={`${s.lateralLink} ${s.lateralRenovar}`} aria-current={secao === 'rematricula' ? 'page' : undefined}>
                <Icone nome="renovar" />
                Rematrícula 2027
              </Link>
            </li>
          </ul>
        </nav>

        <main id="area-conteudo" className={s.conteudo} key={`${secao}-${filho.id}`}>
          <h1 className={s.tituloTela}>{titulo}</h1>
          {children}
        </main>
      </div>

      <nav className={s.abas} aria-label="Atalhos da Área do Aluno">
        {abasCelular.map((id) => {
          const x = secoes.find((y) => y.id === id)!
          return (
            <Link key={id} href={`/area-do-aluno/${id}`} className={s.aba} aria-current={id === secao ? 'page' : undefined}>
              <Icone nome={x.icone} />
              <span>{x.rotulo}</span>
            </Link>
          )
        })}
        <button type="button" className={s.aba} aria-expanded={mais} aria-controls="area-mais" onClick={() => setMais((v) => !v)}>
          <Icone nome="mais" />
          <span>Mais</span>
        </button>
      </nav>

      {mais ? (
        <div className={s.maisFundo} onClick={() => setMais(false)}>
          <div id="area-mais" className={s.maisPainel} onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Todas as seções">
            <span className={s.alca} aria-hidden="true" />
            <div className={s.maisGrade}>
              {secoes.map((x) => (
                <Link key={x.id} href={`/area-do-aluno/${x.id}`} className={s.maisItem} aria-current={x.id === secao ? 'page' : undefined}>
                  <Icone nome={x.icone} />
                  <span>{x.rotulo}</span>
                </Link>
              ))}
              <Link href="/area-do-aluno/rematricula" className={`${s.maisItem} ${s.maisRenovar}`}>
                <Icone nome="renovar" />
                <span>Rematrícula</span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
