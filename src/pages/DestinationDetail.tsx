import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Clock, CalendarDays, Heart, Check, Star } from 'lucide-react'
import { destinations } from '../data/destinations'
import type { TripMemory, TripStatus } from '../types/destination'

const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

export default function DestinationDetail({ memories, update }: { memories: Record<string, TripMemory>; update: (id: string, patch: Partial<TripMemory>) => void }) {
  const { id } = useParams()
  const destination = destinations.find(d => d.id === id)
  if (!destination) return <div className="page"><h1>Destino no encontrado</h1><Link to="/calendar">Volver al calendario</Link></div>
  const memory = memories[destination.id]
  const status = memory?.status || 'pendiente'
  const setStatus = (next: TripStatus) => update(destination.id, { status: next })

  return (
    <div className="detail-page">
      <section className="detail-hero">
        <img src={destination.image} alt={destination.name} />
        <div className="detail-overlay" />
        <Link to="/calendar" className="back-button"><ArrowLeft size={18}/> Volver</Link>
        <div className="detail-title">
          <p className="eyebrow">{monthNames[destination.month-1]} · {destination.country}</p>
          <h1>{destination.name}</h1>
          <p>{destination.description}</p>
        </div>
      </section>
      <div className="detail-layout">
        <main>
          <section className="detail-info">
            <div><MapPin/><span>Desde Vigo</span><strong>{destination.distanceFromVigo}</strong></div>
            <div><Clock/><span>En coche</span><strong>{destination.estimatedDrivingTime}</strong></div>
            <div><CalendarDays/><span>Duración</span><strong>{destination.duration}</strong></div>
          </section>

          <section className="content-section">
            <p className="eyebrow">Plan recomendado</p><h2>Itinerario</h2>
            <div className="timeline">
              {destination.itinerary.map((stop, i) => (
                <article key={stop.name}>
                  <span className="timeline-dot">{i+1}</span>
                  <div><p className="eyebrow">{stop.time} · {stop.location}</p><h3>{stop.name}</h3><p>{stop.description}</p></div>
                </article>
              ))}
            </div>
          </section>

          {destination.hikingRoutes.length > 0 && (
            <section className="content-section"><p className="eyebrow">Senderismo</p><h2>Rutas</h2>
              {destination.hikingRoutes.map(route => <article className="route-card" key={route.name}><h3>{route.name}</h3><div className="route-stats"><span><small>Distancia</small>{route.distance}</span><span><small>Duración</small>{route.duration}</span><span><small>Desnivel</small>{route.elevation}</span><span><small>Dificultad</small>{route.difficulty}</span></div>{!route.verified && <p className="warning">Datos técnicos pendientes de verificar.</p>}</article>)}
            </section>
          )}

          <section className="content-section"><p className="eyebrow">Sabores y lugares</p><h2>Gastronomía y especialidades</h2>
            <div className="chips">{destination.restaurants.map(r => <span key={r}>{r}</span>)}</div>
            <h3>Consejos útiles</h3><ul className="tip-list">{destination.tips.map(t => <li key={t}><Check size={16}/>{t}</li>)}</ul>
          </section>

          <section className="content-section"><p className="eyebrow">Fotografiar</p><h2>Lugares especiales</h2>
            <div className="interest-grid">{destination.pointsOfInterest.map(place => <article key={place}><Heart size={16}/><span>{place}</span></article>)}</div>
          </section>

          <section className="content-section memory-editor"><p className="eyebrow">Nuestro recuerdo</p><h2>Anota esta escapada</h2>
            <label>Fecha de visita<input type="date" value={memory?.visitDate || ''} onChange={e => update(destination.id,{visitDate:e.target.value})}/></label>
            <label>Notas<textarea value={memory?.notes || ''} onChange={e => update(destination.id,{notes:e.target.value})} placeholder="Qué vimos, dónde comimos, qué nos sorprendió..."/></label>
            <div className="rating"><span>Valoración</span>{[1,2,3,4,5].map(n => <button key={n} onClick={() => update(destination.id,{rating:n})} aria-label={`${n} estrellas`}><Star size={20} fill={(memory?.rating || 0) >= n ? 'currentColor' : 'none'}/></button>)}</div>
          </section>
        </main>
        <aside className="detail-aside">
          <p className="eyebrow">Estado de la escapada</p>
          <div className="status-options">{(['pendiente','planificada','completada'] as TripStatus[]).map(s => <button key={s} className={status === s ? 'active' : ''} onClick={() => setStatus(s)}>{s}</button>)}</div>
          <div className="aside-facts"><span><small>Mejor época</small><strong>{destination.bestTime}</strong></span><span><small>Tipo</small><strong>{destination.type}</strong></span><span><small>Dificultad</small><strong>{destination.difficulty}</strong></span></div>
          <a className="maps-link" href={`https://www.google.com/maps/search/?api=1&query=${destination.coordinates[0]},${destination.coordinates[1]}`} target="_blank" rel="noreferrer">Abrir en Google Maps</a>
        </aside>
      </div>
    </div>
  )
}
