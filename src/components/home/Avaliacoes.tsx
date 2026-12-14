import { buscarAvaliacoesGoogle } from '@/lib/google-avaliacoes'
import { depoimentos, seloRecomendam } from '@/content/depoimentos'
import { mapa } from '@/content/escola'
import { Botao } from '@/components/ui/Botao'
import { Carrossel, type Cartao } from './Carrossel'
import s from './Avaliacoes.module.css'

/**
 * Avaliações. Hoje a escola não tem avaliações no Google, então mostramos depoimentos
 * de DEMONSTRAÇÃO (marcados como prévia). Quando houver GOOGLE_PLACES_API_KEY e
 * GOOGLE_PLACE_ID, as avaliações reais do Google entram no lugar automaticamente.
 */
export async function Avaliacoes() {
  const google = await buscarAvaliacoesGoogle()
  const cartoes: Cartao[] = google
    ? google.avaliacoes.map((a, i) => ({ nome: a.autor, relacao: `Google, ${a.quando}`, texto: a.texto, estrelas: a.nota, cor: (['azul', 'vermelho', 'verde', 'amarelo', 'ciano'] as const)[i % 5] }))
    : depoimentos.map((d) => ({ ...d }))
  const nota = google ? google.nota : seloRecomendam.nota

  return (
    <section className={`secao ${s.secao}`} aria-labelledby="aval-t">
      <div className={`recipiente ${s.topo}`}>
        <div className={s.cabeca}>
          <p className="selo">{google ? 'Avaliações do Google' : 'Depoimentos'}</p>
          <h2 id="aval-t" className={s.h2} data-palavras="">
            Pais que recomendam
          </h2>
          {!google ? (
            <p className={s.aviso}>
              <span className="marca-preview">prévia</span> Depoimentos de demonstração. Serão trocados por avaliações reais das famílias.
            </p>
          ) : null}
        </div>
        <div className={s.selo} data-revelar="escala" aria-label={`Nota ${nota.toLocaleString('pt-BR')} de 5${google ? ' no Google' : ' (demonstração)'}`}>
          <svg viewBox="0 0 200 200" className={s.seloGiro} aria-hidden="true">
            <defs>
              <path id="circ-selo" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
            </defs>
            <text fontFamily="var(--font-campanha)" fontWeight="800" fontSize="17" letterSpacing="3" fill="#0b2d6b">
              <textPath href="#circ-selo">PAIS QUE RECOMENDAM • VEM SER FELIZ • </textPath>
            </text>
          </svg>
          <span className={s.nota}>{nota.toLocaleString('pt-BR', { minimumFractionDigits: 1 })}</span>
          <span className={s.estrelas} aria-hidden="true">
            ★★★★★
          </span>
        </div>
      </div>
      <Carrossel cartoes={cartoes} />
      <div className={`recipiente ${s.rodape}`}>
        <p>Sua família estuda aqui? Conte como é para outras famílias.</p>
        <Botao href={mapa.avaliarGoogle} externo variante="primario">
          Avalie o Colégio Feliz no Google
        </Botao>
      </div>
    </section>
  )
}
