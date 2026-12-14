import { Header } from '@/components/site/Header'
import { Rodape } from '@/components/site/Rodape'
import { BarraInferior } from '@/components/site/BarraInferior'
import { WhatsFlutuante } from '@/components/site/WhatsFlutuante'
import { MotionRoot } from '@/components/motion/MotionRoot'
import { Loader } from '@/components/motion/Loader'
import { Transicao } from '@/components/motion/Transicao'
import { CursorEstrelas } from '@/components/motion/CursorEstrelas'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#conteudo" className="pular-link">
        Pular para o conteúdo
      </a>
      <noscript>
        <style>{`[data-loader]{display:none!important}`}</style>
      </noscript>
      <div data-loader="">
        <Loader />
      </div>
      <Header />
      <main id="conteudo">{children}</main>
      <Rodape />
      <BarraInferior />
      <WhatsFlutuante />
      <Transicao />
      <CursorEstrelas />
      <MotionRoot />
    </>
  )
}
