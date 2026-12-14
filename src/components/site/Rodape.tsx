import Link from 'next/link'
import { Logo } from '@/components/marca/Logo'
import { contato, linkWhats, mensagens } from '@/content/escola'
import { menu } from '@/content/nav'
import { Estrela, OndaFaixa } from '@/components/ui/Grafismos'
import s from './Rodape.module.css'

export function Rodape() {
  return (
    <footer className={s.rodape}>
      <OndaFaixa className={s.onda} cor="var(--marinho-900)" />
      <div className={`recipiente ${s.grade}`}>
        <div className={s.marca}>
          <Logo className={s.logo} />
          <p className={s.slogan}>Vem ser feliz com a gente!</p>
        </div>
        <div>
          <h2 className={s.titulo}>Onde estamos</h2>
          <address className={s.texto}>
            {contato.endereco.rua}
            <br />
            {contato.endereco.bairro}, {contato.endereco.regiao}
            <br />
            {contato.endereco.cidade} ({contato.endereco.uf}), CEP {contato.endereco.cep}
          </address>
          <p className={s.texto}>{contato.horario.texto}</p>
        </div>
        <div>
          <h2 className={s.titulo}>Fale com a gente</h2>
          <ul className={s.lista}>
            <li>
              <a href={linkWhats(mensagens.geral)} target="_blank" rel="noopener noreferrer">
                WhatsApp {contato.whatsapp.exibicao}
              </a>
            </li>
            <li>
              <a href={contato.instagram.href} target="_blank" rel="noopener noreferrer">
                Instagram {contato.instagram.usuario}
              </a>
            </li>
            <li>
              <a href={`mailto:${contato.email.valor}`}>{contato.email.valor}</a> <span className="marca-preview">a confirmar</span>
            </li>
            <li>
              <a href={contato.linktree} target="_blank" rel="noopener noreferrer">
                Linktree
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label="Rodapé">
          <h2 className={s.titulo}>Navegue</h2>
          <ul className={s.lista}>
            {menu.map((i) => (
              <li key={i.href}>
                <Link href={i.href}>{i.rotulo}</Link>
              </li>
            ))}
            <li>
              <Link href="/area-do-aluno">Área do Aluno</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className={`recipiente ${s.base}`}>
        <p>© 2026 Colégio Feliz. Todos os direitos reservados.</p>
        <p>
          <Estrela className={s.estrela} /> Prévia criada pela ZionHub
        </p>
      </div>
    </footer>
  )
}
