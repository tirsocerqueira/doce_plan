import { useState } from 'react'
import { destinations } from '../data/destinations'
import DestinationCard from '../components/DestinationCard'
import type { TripMemory } from '../types/destination'

export default function Calendar({ memories }: { memories: Record<string, TripMemory> }) {
  const [filter, setFilter] = useState('Todas')
  const filters = ['Todas','Galicia','Portugal','Pendientes','Planificadas','Completadas']
  const filtered = destinations.filter(d => {
    if (filter === 'Galicia' || filter === 'Portugal') return d.country === filter
    if (filter === 'Pendientes') return (memories[d.id]?.status || 'pendiente') === 'pendiente'
    if (filter === 'Planificadas') return memories[d.id]?.status === 'planificada'
    if (filter === 'Completadas') return memories[d.id]?.status === 'completada'
    return true
  })
  return (
    <div className="page">
      <header className="page-header"><p className="eyebrow">Plan del año</p><h1>Las 12 escapadas</h1><p>Una aventura cada mes, desde Vigo hasta Galicia y el norte de Portugal.</p></header>
      <div className="filters">{filters.map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)}>{f}</button>)}</div>
      <div className="destination-grid">{filtered.map(d => <DestinationCard key={d.id} destination={d} memory={memories[d.id]}/>)}</div>
    </div>
  )
}
