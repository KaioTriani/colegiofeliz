'use client'

import { useEffect, useRef, useState } from 'react'
import { carregarGsap, prefereMenosMovimento } from '@/lib/gsap'
import { quandoPronto } from '@/lib/carregamento'
import { Botao, Seta } from '@/components/ui/Botao'
import { Estrela } from '@/components/ui/Grafismos'
import s from './Mockups.module.css'

/**
 * Mockups com as telas REAIS do site: um celular em CSS 3D que gira com o scroll
 * (Área do Aluno, em iframe) e um notebook cuja tampa abre mostrando a Rematrícula.
 * Os iframes só carregam quando a seção chega perto da tela.
 */
export function Mockups() {
  const secao = useRef<HTMLElement>(null)
  const celular = useRef<HTMLDivElement>(null)
  const tampa = useRef<HTMLDivElement>(null)
  const [carregar, setCarregar] = useState(false)

  useEffect(() => {
    const el = secao.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setCarregar(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (prefereMenosMovimento()) return
    let ctx: { revert: () => void } | null = null
    let vivo = true
    const cancelar = quandoPronto(() =>
      carregarGsap().then(({ gsap }) => {
        if (!vivo || !secao.current) return
        ctx = gsap.context(() => {
          gsap.fromTo(
            celular.current,
            { rotateY: -42, rotateX: 14, rotateZ: -6, y: 60 },
            {
              rotateY: 22,
              rotateX: -4,
              rotateZ: 3,
              y: -40,
              ease: 'none',
              scrollTrigger: { trigger: secao.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
            },
          )
          gsap.fromTo(
            tampa.current,
            { rotateX: -88 },
            { rotateX: -8, ease: 'power2.out', scrollTrigger: { trigger: tampa.current, start: 'top 95%', end: 'top 45%', scrub: 0.6 } },
          )
        }, secao.current)
      }),
    )
    return () => {
      vivo = false
      cancelar()
      ctx?.revert()
    }
  }, [])

  return (
    <section ref={secao} className={`secao ${s.secao}`} aria-labelledby="mock-t">
      <Estrela className={s.est1} />
      <Estrela className={s.est2} cor="var(--ciano)" />
      <div className={`recipiente ${s.grade}`}>
        <div className={s.texto}>
          <p className="selo">Área do Aluno</p>
          <h2 id="mock-t" className={s.h2}>
            A escola inteira <span className="destaque-amarelo">no seu celular</span>
          </h2>
          <p>
            Agenda do bebê com sono, mamadas e fotos do dia, recados da professora, boletim, cardápio, autorizações de passeio em um toque e o
            financeiro. E a rematrícula 2027 sem sair de casa.
          </p>
          <ul className={s.lista}>
            <li>Diário do dia com fotos</li>
            <li>Boletim e relatório de desenvolvimento</li>
            <li>Autorizar passeio em um toque</li>
            <li>Rematrícula 2027 com assinatura no dedo</li>
          </ul>
          <div className={s.botoes}>
            <Botao href="/area-do-aluno" variante="amarelo" icone={<Seta />}>
              Ver demonstração
            </Botao>
            <Botao href="/area-do-aluno/rematricula?demo=1" variante="contorno">
              Rematrícula 2027
            </Botao>
          </div>
          <p className={s.aviso}>Demonstração com dados fictícios. Nada é enviado.</p>
        </div>

        <div className={s.cena}>
          <div className={s.notebook} aria-hidden="true">
            <div ref={tampa} className={s.tampa}>
              <div className={s.telaNote}>
                {carregar ? (
                  <iframe src="/area-do-aluno/rematricula?demo=1&mockup=1" title="Tela da rematrícula 2027" loading="lazy" tabIndex={-1} />
                ) : null}
              </div>
            </div>
            <div className={s.base} />
          </div>

          <div className={s.palcoCel}>
            <div ref={celular} className={s.celular}>
              <div className={s.lateral} aria-hidden="true" />
              <div className={s.frente}>
                <div className={s.ilha} aria-hidden="true" />
                <div className={s.tela}>
                  {carregar ? (
                    <iframe src="/area-do-aluno/painel?demo=1&mockup=1" title="Tela do painel da Área do Aluno (demonstração)" loading="lazy" />
                  ) : null}
                </div>
              </div>
              <div className={s.costas} aria-hidden="true">
                <span>Colégio Feliz</span>
              </div>
            </div>
            <div className={s.sombra} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
