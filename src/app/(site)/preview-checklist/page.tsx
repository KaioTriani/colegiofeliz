import type { Metadata } from 'next'
import { itensPreview, materiaisPendentes } from '@/content/preview'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import s from '../paginas.module.css'

export const metadata: Metadata = {
  title: 'Checklist da prévia',
  robots: { index: false, follow: false },
}

export default function Checklist() {
  const itens = itensPreview()
  return (
    <>
      <CabecaPagina
        selo="Uso interno"
        titulo="O que a escola precisa confirmar"
        texto={`Esta página não aparece no menu. Lista tudo que está marcado como prévia no conteúdo (${itens.length} itens) e o material que falta.`}
      />
      <section className="secao" style={{ paddingTop: 30 }}>
        <div className={`recipiente ${s.pilha}`}>
          <h2 className={s.h2g}>Material a enviar</h2>
          <ol className={s.listaSimples}>
            {materiaisPendentes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
          <h2 className={s.h2g} style={{ marginTop: 40 }}>
            Conteúdo marcado como prévia
          </h2>
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table className={s.tabela}>
              <thead>
                <tr>
                  <th>Arquivo</th>
                  <th>Item</th>
                  <th>Caminho</th>
                </tr>
              </thead>
              <tbody>
                {itens.map((i, n) => (
                  <tr key={n}>
                    <td>{i.origem}</td>
                    <td>{i.rotulo}</td>
                    <td>
                      <code>{i.caminho}</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
