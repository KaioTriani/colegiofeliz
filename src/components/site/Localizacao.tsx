import { contato, mapa } from '@/content/escola'
import { Botao } from '@/components/ui/Botao'
import { AbertoAgora } from './AbertoAgora'
import { MapaInterativo } from './MapaInterativo'
import s from './Localizacao.module.css'

export function Localizacao({ titulo = true, autoMapa = false }: { titulo?: boolean; autoMapa?: boolean }) {
  return (
    <section className={`secao ${s.secao}`} aria-labelledby="local-t">
      <div className={`recipiente ${s.grade}`}>
        <div className={s.info}>
          {titulo ? (
            <>
              <p className="selo">Localização</p>
              <h2 id="local-t" className={s.h2} data-palavras="">
                Pertinho de você, no Parque do Sol
              </h2>
            </>
          ) : (
            <h2 id="local-t" className="sr-only">
              Endereço e mapa
            </h2>
          )}
          <AbertoAgora />
          <address className={s.endereco} data-revelar="sobe">
            <strong>{contato.endereco.rua}</strong>
            <span>
              {contato.endereco.bairro}, {contato.endereco.regiao}
            </span>
            <span>
              {contato.endereco.cidade} ({contato.endereco.uf}), CEP {contato.endereco.cep}
            </span>
          </address>
          <dl className={s.horario} data-revelar="sobe">
            <div>
              <dt>Segunda a sexta</dt>
              <dd>6h45 às 17h30</dd>
            </div>
            <div>
              <dt>Sábado e domingo</dt>
              <dd>Fechado</dd>
            </div>
          </dl>
          <p className={s.ref}>
            {mapa.referencia} <span className="marca-preview">a confirmar</span>
          </p>
          <div className={s.botoes} data-revelar="sobe">
            <Botao href={mapa.googleMaps} externo variante="primario">
              Como chegar: Google Maps
            </Botao>
            <Botao href={mapa.waze} externo variante="contorno">
              Abrir no Waze
            </Botao>
          </div>
        </div>
        <MapaInterativo auto={autoMapa} />
      </div>
    </section>
  )
}
