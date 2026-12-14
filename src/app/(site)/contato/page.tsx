import type { Metadata } from 'next'
import { contato, linkWhats, mensagens } from '@/content/escola'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import { PreMatricula } from '@/components/site/PreMatricula'
import { IconeWhats } from '@/components/ui/Botao'
import s from './contato.module.css'
import p from '../paginas.module.css'

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Fale com o Colégio Feliz pelo WhatsApp (83) 98861-1291, Instagram @colegiofeliz ou pelo formulário.',
  alternates: { canonical: '/contato' },
}

export default function Contato() {
  const canais = [
    { rotulo: 'WhatsApp', valor: contato.whatsapp.exibicao, href: linkWhats(mensagens.geral), cor: '#157a3f', externo: true },
    { rotulo: 'Instagram', valor: contato.instagram.usuario, href: contato.instagram.href, cor: '#e3262b', externo: true },
    { rotulo: 'E-mail', valor: contato.email.valor, href: `mailto:${contato.email.valor}`, cor: '#1f63d6', externo: false, preview: true },
    { rotulo: 'Linktree', valor: 'linktr.ee/colegiofeliz', href: contato.linktree, cor: '#0b2d6b', externo: true },
  ]
  return (
    <>
      <CabecaPagina selo="Contato" titulo="Fala com a gente!" destaques={['gente!']} texto="A resposta mais rápida é pelo WhatsApp, de segunda a sexta, das 6h45 às 17h30." />
      <section className="secao" style={{ paddingTop: 30 }} aria-labelledby="canais-t">
        <div className={`recipiente ${p.duas}`}>
          <div className={p.pilha}>
            <h2 id="canais-t" className={p.h2g}>
              Canais
            </h2>
            <ul className={s.canais}>
              {canais.map((c, i) => (
                <li key={c.rotulo} data-revelar="esquerda" data-atraso={String(i * 0.07)}>
                  <a href={c.href} target={c.externo ? '_blank' : undefined} rel={c.externo ? 'noopener noreferrer' : undefined} style={{ '--c': c.cor } as React.CSSProperties}>
                    <span className={s.icone} aria-hidden="true">
                      {c.rotulo === 'WhatsApp' ? <IconeWhats tam={26} /> : c.rotulo.charAt(0)}
                    </span>
                    <span>
                      <strong>{c.rotulo}</strong>
                      <span>
                        {c.valor} {c.preview ? <span className="marca-preview">a confirmar</span> : null}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <address className={s.endereco}>
              {contato.endereco.linha}
              <br />
              {contato.horario.texto}
            </address>
          </div>
          <div className={p.pilha}>
            <h2 className={p.h2g}>Mande uma mensagem</h2>
            <div style={{ width: '100%' }}>
              <PreMatricula modo="contato" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
