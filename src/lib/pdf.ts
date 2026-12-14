'use client'

/**
 * PDFs da demonstração (declaração, resumo da rematrícula etc.), gerados no navegador.
 * Leva uma marca d'água de DEMONSTRAÇÃO: não são documentos oficiais.
 */
export type LinhaPdf = { rotulo?: string; valor: string } | { titulo: string }

export async function baixarPdf(nome: string, titulo: string, linhas: LinhaPdf[], assinatura?: string | null) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const L = 210
  // faixa marinho + onda ciano
  doc.setFillColor(11, 45, 107)
  doc.rect(0, 0, L, 34, 'F')
  doc.setFillColor(43, 182, 232)
  doc.rect(0, 34, L, 3, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.text('Colégio Feliz', 16, 16)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text('Vem ser feliz com a gente!', 16, 23)
  doc.text('Rua João Eufrázio Ribeiro, 196, Parque do Sol, João Pessoa (PB)', 16, 29)

  // marca d'água
  doc.setTextColor(235, 228, 214)
  doc.setFontSize(46)
  doc.setFont('helvetica', 'bold')
  doc.text('DEMONSTRAÇÃO', L / 2, 170, { align: 'center', angle: 32 })

  doc.setTextColor(10, 31, 71)
  doc.setFontSize(16)
  doc.text(titulo, 16, 50)
  let y = 62
  doc.setFontSize(11)
  for (const l of linhas) {
    if (y > 270) {
      doc.addPage()
      y = 20
    }
    if ('titulo' in l) {
      y += 3
      doc.setFont('helvetica', 'bold')
      doc.setTextColor(181, 29, 34)
      doc.text(l.titulo.toUpperCase(), 16, y)
      doc.setTextColor(10, 31, 71)
      y += 7
      continue
    }
    if (l.rotulo) {
      doc.setFont('helvetica', 'bold')
      doc.text(`${l.rotulo}:`, 16, y)
      doc.setFont('helvetica', 'normal')
      const txt = doc.splitTextToSize(l.valor, 120)
      doc.text(txt, 70, y)
      y += 6 * txt.length
    } else {
      doc.setFont('helvetica', 'normal')
      const txt = doc.splitTextToSize(l.valor, 178)
      doc.text(txt, 16, y)
      y += 6 * txt.length
    }
  }
  if (assinatura) {
    y = Math.max(y + 8, 230)
    doc.addImage(assinatura, 'PNG', 16, y, 60, 24)
    doc.line(16, y + 25, 90, y + 25)
    doc.setFontSize(9)
    doc.text('Assinatura do responsável', 16, y + 30)
  }
  doc.setFontSize(8)
  doc.setTextColor(90, 100, 130)
  doc.text('Documento de demonstração gerado pelo site do Colégio Feliz (prévia ZionHub). Sem validade oficial.', 16, 290)
  doc.save(`${nome}.pdf`)
}
