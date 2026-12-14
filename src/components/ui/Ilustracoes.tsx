/**
 * Ilustrações próprias da marca (sem fotos de crianças): traço grosso, cores do logo.
 * Servem de prévia até a escola enviar fotos autorizadas.
 */
import s from './Ilustracoes.module.css'

/** Móbile de berço em CSS 3D: gira devagar, as peças balançam. */
export function Movel({ className }: { className?: string }) {
  const pecas = [
    { tipo: 'estrela', cor: '#ffc928' },
    { tipo: 'lua', cor: '#2bb6e8' },
    { tipo: 'nuvem', cor: '#ffffff' },
    { tipo: 'coracao', cor: '#e3262b' },
    { tipo: 'estrela', cor: '#2db34a' },
  ]
  return (
    <div className={`${s.movel} ${className ?? ''}`} aria-hidden="true">
      <div className={s.haste} />
      <div className={s.giro}>
        <div className={s.aro} />
        {pecas.map((p, i) => (
          <div key={i} className={s.braco} style={{ transform: `rotateY(${i * 72}deg) translateZ(var(--raio))` }}>
            <div className={s.fio} style={{ height: `${34 + (i % 2) * 18}px` }} />
            <div className={s.peca} style={{ animationDelay: `${i * -0.6}s` }}>
              <Peca tipo={p.tipo} cor={p.cor} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Peca({ tipo, cor }: { tipo: string; cor: string }) {
  const d: Record<string, string> = {
    estrela: 'M20 2 C21.6 13 27 18.4 38 20 C27 21.6 21.6 27 20 38 C18.4 27 13 21.6 2 20 C13 18.4 18.4 13 20 2Z',
    lua: 'M26 4 A16 16 0 1 0 36 28 A13 13 0 1 1 26 4Z',
    nuvem: 'M10 30 A8 8 0 0 1 10 14 A10 10 0 0 1 28 10 A8 8 0 0 1 32 30Z',
    coracao: 'M20 35 C 4 24, 2 12, 11 8 C 16 6, 19 9, 20 12 C 21 9, 24 6, 29 8 C 38 12, 36 24, 20 35Z',
  }
  return (
    <svg viewBox="0 0 40 40">
      <path d={d[tipo]} fill={cor} stroke="#0b2d6b" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

export function Blocos({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 160" aria-hidden="true">
      <g stroke="#0b2d6b" strokeWidth="4" strokeLinejoin="round">
        <rect x="30" y="96" width="50" height="50" rx="8" fill="#e3262b" className={s.pula} />
        <rect x="86" y="96" width="50" height="50" rx="8" fill="#ffc928" className={s.pula} style={{ animationDelay: '0.2s' }} />
        <rect x="58" y="40" width="50" height="50" rx="8" fill="#1f63d6" className={s.pula} style={{ animationDelay: '0.4s' }} />
        <path d="M150 146 L172 104 L194 146Z" fill="#2db34a" className={s.pula} style={{ animationDelay: '0.6s' }} />
      </g>
      <g fill="#fff" fontFamily="var(--font-titulo)" fontWeight="800" fontSize="34" textAnchor="middle">
        <text x="55" y="133">A</text>
        <text x="111" y="133" fill="#0b2d6b">B</text>
        <text x="83" y="77">C</text>
      </g>
    </svg>
  )
}

export function Lapis({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 160" aria-hidden="true">
      <path d="M16 120 C 50 80, 80 140, 120 96 S 170 70, 186 92" fill="none" stroke="#2bb6e8" strokeWidth="7" strokeLinecap="round" className={s.escreve} />
      <g className={s.lapis}>
        <g transform="rotate(-38 120 70)">
          <rect x="60" y="56" width="100" height="28" rx="4" fill="#ffc928" stroke="#0b2d6b" strokeWidth="4" />
          <rect x="146" y="56" width="18" height="28" rx="3" fill="#e3262b" stroke="#0b2d6b" strokeWidth="4" />
          <path d="M60 56 L36 70 L60 84Z" fill="#fde3b0" stroke="#0b2d6b" strokeWidth="4" strokeLinejoin="round" />
          <path d="M44 65 L36 70 L44 75Z" fill="#0b2d6b" />
        </g>
      </g>
    </svg>
  )
}

/** Cenas da galeria de estrutura. */
export function Cena({ tipo, className }: { tipo: string; className?: string }) {
  const c = {
    sala: (
      <>
        <rect x="40" y="40" width="220" height="110" rx="10" fill="#1d7a33" stroke="#0b2d6b" strokeWidth="6" />
        <text x="150" y="105" textAnchor="middle" fill="#fff" fontFamily="var(--font-titulo)" fontWeight="800" fontSize="40">
          A B C
        </text>
        <rect x="60" y="190" width="80" height="14" rx="7" fill="#ffc928" stroke="#0b2d6b" strokeWidth="5" />
        <rect x="170" y="190" width="80" height="14" rx="7" fill="#e3262b" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M70 204v36M130 204v36M180 204v36M240 204v36" stroke="#0b2d6b" strokeWidth="6" strokeLinecap="round" />
        <g transform="translate(280 150)" stroke="#0b2d6b" strokeWidth="4">
          <rect width="16" height="90" fill="#1f63d6" />
          <rect x="18" width="16" height="90" fill="#e3262b" />
          <rect x="36" y="6" width="16" height="84" fill="#2db34a" transform="rotate(8 44 90)" />
        </g>
      </>
    ),
    bercario: (
      <>
        <rect x="60" y="150" width="180" height="80" rx="10" fill="#fff" stroke="#0b2d6b" strokeWidth="6" />
        <path d="M80 150v80M110 150v80M140 150v80M170 150v80M200 150v80M230 150v80" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M150 20v40M100 60h100" stroke="#0b2d6b" strokeWidth="5" strokeLinecap="round" />
        <path d="M100 60v26M150 60v34M200 60v24" stroke="#0b2d6b" strokeWidth="3" />
        <circle cx="100" cy="94" r="12" fill="#ffc928" stroke="#0b2d6b" strokeWidth="4" />
        <path d="M140 100 a12 12 0 1 0 18 12 a9 9 0 1 1 -18 -12z" fill="#2bb6e8" stroke="#0b2d6b" strokeWidth="4" />
        <circle cx="200" cy="92" r="11" fill="#e3262b" stroke="#0b2d6b" strokeWidth="4" />
        <rect x="270" y="170" width="70" height="60" rx="30" fill="#ffd6d6" stroke="#0b2d6b" strokeWidth="5" />
      </>
    ),
    patio: (
      <>
        <circle cx="300" cy="60" r="30" fill="#ffc928" />
        <path d="M60 230 L60 90 L120 90 L120 230" fill="none" stroke="#0b2d6b" strokeWidth="7" strokeLinejoin="round" />
        <path d="M60 120 H120 M60 150 H120 M60 180 H120" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M120 90 C 170 100, 190 200, 250 230" fill="none" stroke="#e3262b" strokeWidth="22" strokeLinecap="round" />
        <path d="M120 90 C 170 100, 190 200, 250 230" fill="none" stroke="#0b2d6b" strokeWidth="4" strokeDasharray="4 30" />
        <path d="M280 230 L300 110 L360 110 L380 230" fill="none" stroke="#0b2d6b" strokeWidth="6" />
        <path d="M318 110 v70 M342 110 v70" stroke="#0b2d6b" strokeWidth="3" />
        <rect x="312" y="180" width="36" height="10" rx="4" fill="#1f63d6" stroke="#0b2d6b" strokeWidth="3" />
      </>
    ),
    refeitorio: (
      <>
        <rect x="40" y="150" width="320" height="18" rx="9" fill="#ffc928" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M80 168v70M320 168v70" stroke="#0b2d6b" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="130" cy="140" rx="40" ry="10" fill="#fff" stroke="#0b2d6b" strokeWidth="5" />
        <ellipse cx="270" cy="140" rx="40" ry="10" fill="#fff" stroke="#0b2d6b" strokeWidth="5" />
        <circle cx="200" cy="112" r="22" fill="#e3262b" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M200 90 q6 -14 18 -10" stroke="#1d7a33" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="170" cy="126" r="12" fill="#2db34a" stroke="#0b2d6b" strokeWidth="4" />
        <circle cx="232" cy="124" r="14" fill="#ff9f1c" stroke="#0b2d6b" strokeWidth="4" />
      </>
    ),
    danca: (
      <>
        <rect x="40" y="40" width="150" height="170" rx="10" fill="#cfeffc" stroke="#0b2d6b" strokeWidth="6" />
        <path d="M70 70 L110 110 M120 60 L160 100" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <path d="M20 150 H220" stroke="#0b2d6b" strokeWidth="7" strokeLinecap="round" />
        <rect x="220" y="180" width="160" height="50" rx="6" fill="#2db34a" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M220 205 H380 M300 180 V230" stroke="#1d7a33" strokeWidth="4" />
        <path d="M290 120 q20 -40 40 0" fill="#e3262b" stroke="#0b2d6b" strokeWidth="4" />
      </>
    ),
    entrada: (
      <>
        <rect x="150" y="50" width="140" height="180" rx="8" fill="#fff" stroke="#0b2d6b" strokeWidth="6" />
        <rect x="175" y="90" width="90" height="140" rx="6" fill="#2bb6e8" stroke="#0b2d6b" strokeWidth="5" />
        <path d="M30 230 L150 190 L150 230Z" fill="#ffc928" stroke="#0b2d6b" strokeWidth="5" strokeLinejoin="round" />
        <path d="M40 222 L150 186" stroke="#0b2d6b" strokeWidth="4" />
        <g transform="translate(320 150)">
          <circle r="26" fill="#1f63d6" />
          <path d="M-6 -14 a4 4 0 1 0 0.1 0 M-6 -6 v14 h14 l6 12 M-14 0 a14 14 0 1 0 22 14" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
        <text x="220" y="76" textAnchor="middle" fontFamily="var(--font-titulo)" fontWeight="800" fontSize="18" fill="#0b2d6b">
          Colégio Feliz
        </text>
      </>
    ),
  } as Record<string, React.ReactNode>
  return (
    <svg className={className} viewBox="0 0 400 260" aria-hidden="true">
      {c[tipo]}
    </svg>
  )
}
