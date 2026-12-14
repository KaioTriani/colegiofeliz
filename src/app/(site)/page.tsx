import { Hero } from '@/components/home/Hero'
import { Numeros, PorQue, BercarioDestaque, Atividades, FaixaCampanha, Instagram, ChamadaFinal } from '@/components/home/Secoes'
import { Segmentos } from '@/components/home/Segmentos'
import { Rotina } from '@/components/home/Rotina'
import { Mockups } from '@/components/home/Mockups'
import { Avaliacoes } from '@/components/home/Avaliacoes'
import { CenaEscola } from '@/components/home/CenaEscola'
import { Localizacao } from '@/components/site/Localizacao'
import { OndaGuia } from '@/components/motion/OndaGuia'
import s from './inicio.module.css'

export default function Inicio() {
  return (
    <>
      <Hero />
      <div className={s.guia}>
        <OndaGuia />
        <Numeros />
        <PorQue />
        <Segmentos />
        <BercarioDestaque />
        <Rotina />
        <Atividades />
        <Mockups />
        <Avaliacoes />
        <FaixaCampanha />
        <CenaEscola />
        <Instagram />
        <Localizacao />
        <ChamadaFinal />
      </div>
    </>
  )
}
