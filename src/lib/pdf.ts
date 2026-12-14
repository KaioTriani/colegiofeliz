'use client'

/**
 * PDFs da demonstração (declaração, resumo da rematrícula etc.), gerados no navegador.
 * Leva uma marca d'água de DEMONSTRAÇÃO: não são documentos oficiais.
 *
 * Gerador próprio e enxuto (texto, retângulos, linha e a imagem da assinatura), sem
 * bibliotecas: mantém o build leve no servidor da Hostinger.
 */
export type LinhaPdf = { rotulo?: string; valor: string } | { titulo: string }

type Cor = [number, number, number]
const MM = 72 / 25.4
const LARGURA = 595.28
const ALTURA = 841.89

/* ---------- texto em WinAnsi (Helvetica padrão do PDF) ---------- */

const trocas: Record<string, string> = {
  '–': '-', '—': '-', '−': '-', '‘': '\x91', '’': '\x92',
  '“': '\x93', '”': '\x94', '•': '\x95', '…': '\x85', '€': '\x80',
}
function winAnsi(t: string) {
  let s = ''
  for (const ch of t.normalize('NFC')) {
    const c = ch.charCodeAt(0)
    s += trocas[ch] ?? (c < 256 ? ch : '?')
  }
  return s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

let ctxMedida: CanvasRenderingContext2D | null = null
function largura(texto: string, tamanho: number, negrito: boolean) {
  ctxMedida ??= document.createElement('canvas').getContext('2d')
  if (!ctxMedida) return texto.length * tamanho * 0.52
  ctxMedida.font = `${negrito ? 'bold ' : ''}${tamanho}px Helvetica, Arial, sans-serif`
  return ctxMedida.measureText(texto).width
}
function quebrar(texto: string, maxMm: number, tamanho: number, negrito: boolean) {
  const max = maxMm * MM
  const linhas: string[] = []
  let atual = ''
  for (const p of texto.split(/\s+/)) {
    const teste = atual ? `${atual} ${p}` : p
    if (atual && largura(teste, tamanho, negrito) > max) {
      linhas.push(atual)
      atual = p
    } else atual = teste
  }
  linhas.push(atual)
  return linhas
}

/* ---------- páginas ---------- */

class Pagina {
  ops: string[] = []
  private c = (cor: Cor) => cor.map((v) => (v / 255).toFixed(3)).join(' ')
  private y = (mm: number) => (ALTURA - mm * MM).toFixed(2)

  ret(x: number, y: number, w: number, h: number, cor: Cor) {
    this.ops.push(`${this.c(cor)} rg ${(x * MM).toFixed(2)} ${this.y(y + h)} ${(w * MM).toFixed(2)} ${(h * MM).toFixed(2)} re f`)
  }
  texto(t: string, x: number, y: number, tam: number, cor: Cor, negrito = false, angulo = 0) {
    const f = negrito ? 'F2' : 'F1'
    const a = (angulo * Math.PI) / 180
    const m = `${Math.cos(a).toFixed(4)} ${Math.sin(a).toFixed(4)} ${(-Math.sin(a)).toFixed(4)} ${Math.cos(a).toFixed(4)}`
    this.ops.push(`BT /${f} ${tam} Tf ${this.c(cor)} rg ${m} ${(x * MM).toFixed(2)} ${this.y(y)} Tm (${winAnsi(t)}) Tj ET`)
  }
  linha(x1: number, y1: number, x2: number, y2: number, cor: Cor) {
    this.ops.push(`${this.c(cor)} RG 0.6 w ${(x1 * MM).toFixed(2)} ${this.y(y1)} m ${(x2 * MM).toFixed(2)} ${this.y(y2)} l S`)
  }
  imagem(x: number, y: number, w: number, h: number) {
    this.ops.push(`q ${(w * MM).toFixed(2)} 0 0 ${(h * MM).toFixed(2)} ${(x * MM).toFixed(2)} ${this.y(y + h)} cm /Im1 Do Q`)
  }
}

/* ---------- assinatura: PNG do canvas vira JPEG (embutido direto no PDF) ---------- */

async function assinaturaJpeg(dataUrl: string) {
  const img = new Image()
  img.src = dataUrl
  await img.decode()
  const cv = document.createElement('canvas')
  cv.width = img.naturalWidth
  cv.height = img.naturalHeight
  const ctx = cv.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, cv.width, cv.height)
  ctx.drawImage(img, 0, 0)
  const b64 = cv.toDataURL('image/jpeg', 0.92).split(',')[1]
  const bin = atob(b64)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return { bytes, w: cv.width, h: cv.height }
}

/* ---------- montagem do arquivo ---------- */

const latin1 = (s: string) => Uint8Array.from(s, (ch) => ch.charCodeAt(0) & 0xff)

function montarPdf(paginas: Pagina[], img: { bytes: Uint8Array; w: number; h: number } | null) {
  const partes: Uint8Array[] = []
  const offsets: number[] = []
  let total = 0
  const add = (p: Uint8Array) => {
    partes.push(p)
    total += p.length
  }
  const obj = (n: number, corpo: string | Uint8Array[], ) => {
    offsets[n] = total
    if (typeof corpo === 'string') add(latin1(`${n} 0 obj\n${corpo}\nendobj\n`))
    else {
      add(latin1(`${n} 0 obj\n`))
      corpo.forEach(add)
      add(latin1('\nendobj\n'))
    }
  }

  add(latin1('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'))
  // 1 catálogo, 2 páginas, 3 e 4 fontes, 5 imagem, depois pares página/conteúdo
  const primeira = 6
  const kids = paginas.map((_, i) => `${primeira + i * 2} 0 R`).join(' ')
  obj(1, '<< /Type /Catalog /Pages 2 0 R >>')
  obj(2, `<< /Type /Pages /Kids [${kids}] /Count ${paginas.length} >>`)
  obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
  obj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
  if (img) {
    obj(5, [
      latin1(`<< /Type /XObject /Subtype /Image /Width ${img.w} /Height ${img.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.bytes.length} >>\nstream\n`),
      img.bytes,
      latin1('\nendstream'),
    ])
  } else obj(5, '<< >>')

  paginas.forEach((p, i) => {
    const n = primeira + i * 2
    const recursos = `<< /Font << /F1 3 0 R /F2 4 0 R >>${img ? ' /XObject << /Im1 5 0 R >>' : ''} >>`
    obj(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${LARGURA} ${ALTURA}] /Resources ${recursos} /Contents ${n + 1} 0 R >>`)
    const conteudo = latin1(p.ops.join('\n'))
    obj(n + 1, [latin1(`<< /Length ${conteudo.length} >>\nstream\n`), conteudo, latin1('\nendstream')])
  })

  const qtd = primeira + paginas.length * 2
  const xref = total
  let tabela = `xref\n0 ${qtd}\n0000000000 65535 f \n`
  for (let n = 1; n < qtd; n++) tabela += `${String(offsets[n]).padStart(10, '0')} 00000 n \n`
  add(latin1(`${tabela}trailer\n<< /Size ${qtd} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`))

  const saida = new Uint8Array(total)
  let pos = 0
  for (const p of partes) {
    saida.set(p, pos)
    pos += p.length
  }
  return saida
}

/* ---------- API usada pelas telas ---------- */

const MARINHO: Cor = [11, 45, 107]
const CIANO: Cor = [43, 182, 232]
const BRANCO: Cor = [255, 255, 255]
const TINTA: Cor = [10, 31, 71]
const VERMELHO: Cor = [181, 29, 34]

export async function baixarPdf(nome: string, titulo: string, linhas: LinhaPdf[], assinatura?: string | null) {
  const paginas = [new Pagina()]
  let pg = paginas[0]

  // faixa marinho + onda ciano
  pg.ret(0, 0, 210, 34, MARINHO)
  pg.ret(0, 34, 210, 3, CIANO)
  pg.texto('Colégio Feliz', 16, 16, 18, BRANCO, true)
  pg.texto('Vem ser feliz com a gente!', 16, 23, 10, BRANCO)
  pg.texto('Rua João Eufrázio Ribeiro, 196, Parque do Sol, João Pessoa (PB)', 16, 29, 10, BRANCO)

  // marca d'água centralizada e inclinada
  const marca = 'DEMONSTRAÇÃO'
  const lw = largura(marca, 46, true) / MM
  const ang = 32
  const rad = (ang * Math.PI) / 180
  pg.texto(marca, 105 - (lw / 2) * Math.cos(rad), 170 + (lw / 2) * Math.sin(rad), 46, [235, 228, 214], true, ang)

  pg.texto(titulo, 16, 50, 16, TINTA, true)
  let y = 62
  for (const l of linhas) {
    if (y > 270) {
      pg = new Pagina()
      paginas.push(pg)
      y = 20
    }
    if ('titulo' in l) {
      y += 3
      pg.texto(l.titulo.toUpperCase(), 16, y, 11, VERMELHO, true)
      y += 7
      continue
    }
    if (l.rotulo) {
      pg.texto(`${l.rotulo}:`, 16, y, 11, TINTA, true)
      const txt = quebrar(l.valor, 120, 11, false)
      txt.forEach((t, i) => pg.texto(t, 70, y + i * 6, 11, TINTA))
      y += 6 * txt.length
    } else {
      const txt = quebrar(l.valor, 178, 11, false)
      txt.forEach((t, i) => pg.texto(t, 16, y + i * 6, 11, TINTA))
      y += 6 * txt.length
    }
  }

  let img: Awaited<ReturnType<typeof assinaturaJpeg>> = null
  if (assinatura) {
    img = await assinaturaJpeg(assinatura).catch(() => null)
    if (img) {
      y = Math.max(y + 8, 230)
      if (y > 255) {
        pg = new Pagina()
        paginas.push(pg)
        y = 20
      }
      pg.imagem(16, y, 60, 24)
      pg.linha(16, y + 25, 90, y + 25, TINTA)
      pg.texto('Assinatura do responsável', 16, y + 30, 9, TINTA)
    }
  }
  pg.texto('Documento de demonstração gerado pelo site do Colégio Feliz (prévia ZionHub). Sem validade oficial.', 16, 290, 8, [90, 100, 130])

  const bytes = montarPdf(paginas, img)
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `${nome}.pdf`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
