import { Stamp } from 'lucide-react'
import { destinations } from '../data/destinations'
import type { TripMemory } from '../types/destination'

export default function Passport({ memories }: { memories: Record<string, TripMemory> }) {
  return (
    <div className="page">
      <header className="page-header passport-header"><div><p className="eyebrow">Colección personal</p><h1>Nuestro pasaporte</h1><p>Cada escapada completada deja una huella en nuestro libro de viajes.</p></div><Stamp size={44}/></header>
      <div className="passport-grid">{destinations.map(d => {
        const memory = memories[d.id]
        const unlocked = memory?.status === 'completada'
        return <article key={d.id} className={`passport-stamp ${unlocked ? 'unlocked' : 'locked'}`}>
          <div className="stamp-inner"><span className="stamp-number">{String(d.month).padStart(2,'0')}</span>{unlocked ? <><img src={d.image} alt="" /><strong>{d.name}</strong><small>{memory.visitDate || 'Escapada completada'} · {d.country}</small></> : <><Stamp size={34}/><strong>Por descubrir</strong><small>{d.name}</small></>}</div>
        </article>
      })}</div>
    </div>
  )
}
