import type { Metadata } from 'next'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import { Localizacao } from '@/components/site/Localizacao'

export const metadata: Metadata = {
  title: 'Localização e horário',
  description: 'Colégio Feliz: Rua João Eufrázio Ribeiro, 196, Parque do Sol (Gramame), João Pessoa (PB). Segunda a sexta, das 6h45 às 17h30. Como chegar pelo Google Maps e Waze.',
  alternates: { canonical: '/localizacao' },
}

export default function PaginaLocalizacao() {
  return (
    <>
      <CabecaPagina selo="Localização" titulo="Venha tomar um café com a gente" destaques={['café']} texto="Parque do Sol, região de Gramame, zona sul de João Pessoa. Segunda a sexta, das 6h45 às 17h30." />
      <Localizacao titulo={false} autoMapa />
    </>
  )
}
