import { Shell } from '@/components/area/Shell'
import { Rematricula } from '@/components/area/Rematricula'

export const metadata = { title: 'Rematrícula 2027' }

export default function PaginaRematricula() {
  return (
    <Shell secao="rematricula">
      <Rematricula />
    </Shell>
  )
}
