import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export const alt = 'Colégio Feliz: Matrículas 2027 abertas'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0b2d6b', color: '#fff', position: 'relative' }}>
        <div style={{ display: 'flex', fontSize: 34, color: '#2bb6e8', fontWeight: 700 }}>Colégio Feliz · Parque do Sol, João Pessoa</div>
        <div style={{ display: 'flex', fontSize: 96, fontWeight: 800, lineHeight: 1, marginTop: 20 }}>Matrículas 2027</div>
        <div style={{ display: 'flex', fontSize: 96, fontWeight: 800, lineHeight: 1, color: '#ffc928' }}>abertas</div>
        <div style={{ display: 'flex', fontSize: 34, marginTop: 30 }}>Berçário, Infantil e Fundamental I · Manhã, tarde e integral</div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 70, background: '#2bb6e8', display: 'flex' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 70, height: 14, background: '#e3262b', display: 'flex' }} />
      </div>
    ),
    size,
  )
}
