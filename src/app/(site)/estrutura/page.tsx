import type { Metadata } from 'next'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import { Galeria } from '@/components/site/Galeria'
import { Botao } from '@/components/ui/Botao'
import { contato, linkWhats, mensagens } from '@/content/escola'
import s from '../paginas.module.css'

export const metadata: Metadata = {
  title: 'Estrutura',
  description: 'Conheça os espaços do Colégio Feliz: berçário, salas de aula, pátio, refeitório, sala de balé e judô e entrada acessível para cadeirantes.',
  alternates: { canonical: '/estrutura' },
}

export default function Estrutura() {
  return (
    <>
      <CabecaPagina selo="Estrutura" titulo="Espaços feitos na medida delas" destaques={['medida']} texto="Arraste para o lado e passeie pela escola. As fotos oficiais entram assim que a escola enviar." />
      <section className="secao" aria-label="Galeria dos espaços" style={{ paddingTop: 20 }}>
        <Galeria />
      </section>
      <section className="secao" aria-labelledby="acess-t" style={{ paddingTop: 0 }}>
        <div className="recipiente">
          <div className={s.caixaMarinho}>
            <div className={s.pilha}>
              <p className="selo">Acessibilidade</p>
              <h2 id="acess-t" className={s.h2g}>
                Todo mundo entra
              </h2>
              <p style={{ maxWidth: '56ch', opacity: 0.9 }}>
                {contato.acessibilidade.texto}, com acesso sem degraus também para carrinhos de bebê. Na visita mostramos o caminho até cada sala.{' '}
                <span className="marca-preview">a confirmar</span>
              </p>
              <Botao href={linkWhats(mensagens.visita)} externo variante="amarelo">
                Agendar uma visita
              </Botao>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
