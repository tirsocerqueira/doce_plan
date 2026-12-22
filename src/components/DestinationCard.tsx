import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Destination, TripMemory } from '../types/destination'

const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

export default function DestinationCard({ destination, memory }: { destination: Destination; memory?: TripMemory }) {
  const status = memory?.status || 'pendiente'
  return (
    <Link to={`/destination/${destination.id}`} className={`destination-card${destination.id === 'cambados-illa-arousa' ? ' destination-card--cambados' : ''}`}>
      <div className="card-image">
        <img src={destination.image} alt="" loading="lazy" />
        <span className={`status-badge ${status}`}>{status}</span>
        <span className="month-badge">{String(destination.month).padStart(2, '0')}</span>
      </div>
      <div className="card-body">
        <div>
          <p className="eyebrow">{monthNames[destination.month - 1]} · {destination.country}</p>
          <h3>{destination.name}</h3>
          <p className="card-description">{destination.description}</p>
        </div>
        <div className="card-meta"><span><MapPin size={14} /> {destination.distanceFromVigo}</span><ArrowUpRight size={18} /></div>
      </div>
    </Link>
  )
}
