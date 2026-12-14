'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Logo } from '@/components/marca/Logo'
import { Estrela } from '@/components/ui/Grafismos'
import { useDemo } from './Demo'
import s from './area.module.css'

/**
 * Login de DEMONSTRAÇÃO. Os campos não são lidos, guardados nem enviados:
 * qualquer botão só abre a demonstração com dados fictícios.
 */
export function Login() {
  const { entrar, logado, pronto } = useDemo()
  const router = useRouter()
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (pronto && logado) router.replace('/area-do-aluno/painel')
  }, [pronto, logado, router])

  const abrirDemo = () => {
    form.current?.reset()
    entrar()
    router.push('/area-do-aluno/painel')
  }

  return (
    <main className={s.login}>
      <div className={s.loginFundo} aria-hidden="true">
        <Estrela className={s.le1} />
        <Estrela className={s.le2} cor="var(--ciano)" />
        <Estrela className={s.le3} />
      </div>
      <div className={s.loginCartao}>
        <Link href="/" className={s.loginLogo} aria-label="Voltar ao site do Colégio Feliz">
          <Logo className={s.loginLogoSvg} />
        </Link>
        <h1>Área do Aluno</h1>
        <p className={s.loginSub}>Agenda, diário, boletim e financeiro na palma da mão.</p>
        <form
          ref={form}
          className={s.loginForm}
          onSubmit={(e) => {
            e.preventDefault()
            abrirDemo()
          }}
          autoComplete="off"
        >
          <label className={s.campo}>
            <span>Matrícula</span>
            <input name="matricula-demo" inputMode="numeric" placeholder="Ex.: 2026-0000" autoComplete="off" />
          </label>
          <label className={s.campo}>
            <span>Senha</span>
            <input name="senha-demo" type="password" placeholder="••••••" autoComplete="off" />
          </label>
          <button type="submit" className={s.btnSecundario}>
            Entrar
          </button>
        </form>
        <div className={s.ou}>
          <span>ou</span>
        </div>
        <button type="button" className={s.btnPrincipal} onClick={abrirDemo}>
          Entrar na demonstração
        </button>
        <p className={s.loginAviso}>
          Demonstração com dados fictícios. Nenhuma matrícula ou senha é lida ou enviada: os dois botões apenas abrem a demonstração.
        </p>
        <Link href="/" className={s.voltar}>
          ← Voltar ao site
        </Link>
      </div>
    </main>
  )
}
