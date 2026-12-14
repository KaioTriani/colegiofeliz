'use client'

import { useEffect, useState } from 'react'
import { contato } from '@/content/escola'
import s from './Localizacao.module.css'

type Estado = { aberto: boolean; texto: string }

/** Calcula no fuso de João Pessoa (UTC-3, sem horário de verão). */
function calcular(): Estado {
  const { dias, abre, fecha, fuso } = contato.horario
  const partes = new Intl.DateTimeFormat('en-US', { timeZone: fuso, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date())
  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? '0'
  const mapa: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  const dia = mapa[get('weekday')] ?? 0
  const min = (Number(get('hour')) % 24) * 60 + Number(get('minute'))
  const a = abre.h * 60 + abre.m
  const f = fecha.h * 60 + fecha.m
  const util = (dias as readonly number[]).includes(dia)
  if (util && min >= a && min < f) {
    const falta = f - min
    return { aberto: true, texto: falta <= 60 ? `Aberto agora, fecha em ${falta} min` : 'Aberto agora, até 17h30' }
  }
  if (util && min < a) return { aberto: false, texto: 'Fechado agora, abre hoje às 6h45' }
  const amanhaUtil = (dias as readonly number[]).includes((dia + 1) % 7)
  return { aberto: false, texto: amanhaUtil ? 'Fechado agora, abre amanhã às 6h45' : 'Fechado agora, abre segunda às 6h45' }
}

export function AbertoAgora() {
  const [estado, setEstado] = useState<Estado | null>(null)
  useEffect(() => {
    setEstado(calcular())
    const id = window.setInterval(() => setEstado(calcular()), 60_000)
    return () => clearInterval(id)
  }, [])
  return (
    <p className={`${s.status} ${estado?.aberto ? s.aberto : s.fechado}`} aria-live="polite">
      <span className={s.luz} aria-hidden="true" />
      {estado ? estado.texto : contato.horario.texto}
    </p>
  )
}
