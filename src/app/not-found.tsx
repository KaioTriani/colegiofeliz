import Link from 'next/link'

export default function NaoEncontrado() {
  return (
    <main style={{ minHeight: '100svh', display: 'grid', placeItems: 'center', background: 'var(--marinho)', color: '#fff', textAlign: 'center', padding: 24 }}>
      <div style={{ display: 'grid', gap: 16, justifyItems: 'center' }}>
        <p style={{ fontFamily: 'var(--font-campanha)', fontWeight: 800, fontSize: '6rem', lineHeight: 1, color: 'var(--amarelo)' }}>404</p>
        <h1 style={{ fontSize: '2rem' }}>Ops, essa página foi brincar no recreio.</h1>
        <Link href="/" style={{ color: 'var(--amarelo)', fontWeight: 800, minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
          Voltar para o início
        </Link>
      </div>
    </main>
  )
}
