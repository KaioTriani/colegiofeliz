const digitos = (v: string) => v.replace(/\D/g, '')

export function mascaraCPF(v: string) {
  const d = digitos(v).slice(0, 11)
  return d
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

export function mascaraTelefone(v: string) {
  const d = digitos(v).slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

export function mascaraCEP(v: string) {
  const d = digitos(v).slice(0, 8)
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d
}

export function cpfValido(v: string) {
  const d = digitos(v)
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false
  const calc = (n: number) => {
    let soma = 0
    for (let i = 0; i < n; i++) soma += Number(d[i]) * (n + 1 - i)
    const r = (soma * 10) % 11
    return r === 10 ? 0 : r
  }
  return calc(9) === Number(d[9]) && calc(10) === Number(d[10])
}

export function telefoneValido(v: string) {
  const d = digitos(v)
  return d.length === 10 || d.length === 11
}

export type EnderecoViaCep = { logradouro: string; bairro: string; localidade: string; uf: string }

/** Busca o endereço pelo CEP na API pública ViaCEP. */
export async function buscarCEP(cep: string): Promise<EnderecoViaCep | null> {
  const d = digitos(cep)
  if (d.length !== 8) return null
  try {
    const r = await fetch(`https://viacep.com.br/ws/${d}/json/`)
    if (!r.ok) return null
    const j = (await r.json()) as EnderecoViaCep & { erro?: boolean }
    return j.erro ? null : j
  } catch {
    return null
  }
}
