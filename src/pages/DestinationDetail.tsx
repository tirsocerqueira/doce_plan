import { useEffect } from 'react'
import { useLocation, useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, MapPin, Clock, CalendarDays, Heart, Star } from 'lucide-react'
import MemoryDetails from '../components/MemoryDetails'
import MemoryPhotos from '../components/MemoryPhotos'
import { destinations, resolveDestinationId, spotifyPlaylists } from '../data/destinations'
import type { TripMemory, TripStatus } from '../types/destination'

const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

export default function DestinationDetail({ memories, update }: { memories: Record<string, TripMemory>; update: (id: string, patch: Partial<TripMemory>) => void }) {
  const { id } = useParams()
  const { hash } = useLocation()
  const resolvedId = resolveDestinationId(id || '')
  const destination = destinations.find(d => d.id === resolvedId)
  useEffect(() => {
    if (hash === '#recuerdo') document.getElementById('recuerdo')?.scrollIntoView()
  }, [id, hash])
  if (id && id !== resolvedId) return <Navigate to={`/destination/${resolvedId}${hash || ''}`} replace />
  if (!destination) return <div className="page"><h1>Destino no encontrado</h1><Link to="/calendar">Volver al calendario</Link></div>
  const memory = memories[destination.id]
  const status = memory?.status || 'pendiente'
  const setStatus = (next: TripStatus) => update(destination.id, { status: next })

  return (
    <div className="detail-page">
      <section className={`detail-hero${destination.id === 'a-coruna' ? ' detail-hero--a-coruna' : ''}${destination.id === 'cambados-illa-arousa' ? ' detail-hero--cambados' : ''}`}>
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
            <section className="content-section"><p className="eyebrow">Senderismo</p><h2>Ruta</h2>
              {destination.hikingRoutes.map(route => (
                <article className="route-card" key={route.name}>
                  <div className="route-card-header">
                    {route.schematic && <svg className="route-schematic" viewBox="0 0 64 64" role="img" aria-label={`Esquema de ${route.name}`}>
                      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeOpacity=".35"/>
                      <path d={route.schematic} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="40.9" cy="5" r="3" fill="#B88E69" stroke="#F2EFE8" strokeWidth="1.5"/>
                      <rect x="39.1" y="3.3" width="5.5" height="5.5" fill="#252820" stroke="#F2EFE8" strokeWidth="1.3"/>
                    </svg>}
                    <h3>{route.name}</h3>
                  </div>
                  <div className="route-stats"><span><small>Distancia</small>{route.distance}</span><span><small>Duración</small>{route.duration}</span><span><small>Desnivel</small>{route.elevation}</span><span><small>Dificultad</small>{route.difficulty}</span></div>
                  {!route.verified && <p className="warning">Datos técnicos pendientes de verificar.</p>}
                  {route.sourceUrl && <div className="route-links"><a href={route.sourceUrl} target="_blank" rel="noreferrer">Ver en Wikiloc →</a></div>}
                </article>
              ))}
            </section>
          )}

          <section className="content-section"><p className="eyebrow">Sabores y lugares</p><h2>Gastronomía</h2>
            {destination.gastronomyOptions?.length ? (
              <div className="gastronomy-list">{destination.gastronomyOptions.map(option => (
                <article className="gastronomy-option" key={option.name}>
                  <h3>{option.name}</h3>
                  <a href={option.url} target="_blank" rel="noreferrer">Ver en Google Maps →</a>
                </article>
              ))}</div>
            ) : <div className="chips"><span>Próximamente</span></div>}
          </section>

          <section className="content-section"><p className="eyebrow">Fotografiar</p><h2>Lugares especiales</h2>
            <div className="interest-grid">{destination.pointsOfInterest.map(place => <article key={place}><Heart size={16}/><span>{place}</span></article>)}</div>
          </section>

          <section id="recuerdo" className="content-section memory-editor"><p className="eyebrow">Nuestro recuerdo</p><h2>Recuerdos de la escapada</h2>
            <MemoryDetails visitDate={memory?.visitDate} notes={memory?.notes ?? ''}/>
            {memory?.status === 'completada' && <div className="memory-rating" aria-label={`Valoración: ${memory.rating || 0} de 5 estrellas`}>{[1,2,3,4,5].map(n => <Star key={n} size={16} fill={(memory.rating || 0) >= n ? 'currentColor' : 'none'}/>)}</div>}
            {memory?.status === 'completada' && <MemoryPhotos destination={destination} memory={memory} update={update}/>}
            <Link to="/memories" className="memory-detail-link">Volver a la ruta</Link>
          </section>
        </main>
        <aside className="detail-aside">
          <p className="eyebrow">Estado de la escapada</p>
          <div className="status-options">{(['pendiente','planificada','completada'] as TripStatus[]).map(s => <button key={s} className={status === s ? 'active' : ''} onClick={() => setStatus(s)}>{s}</button>)}</div>
          <div className="detail-links">
            <a className="maps-link" href={`https://www.google.com/maps/search/?api=1&query=${destination.coordinates[0]},${destination.coordinates[1]}`} target="_blank" rel="noreferrer"><MapPin size={14}/> Google Maps</a>
            <a className="spotify-link" href={spotifyPlaylists[destination.month - 1]} target="_blank" rel="noreferrer">
              <svg className="spotify-logo" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill="#F2EFE8"/>
                <path d="M6.1 8.9c3.9-1.2 8.8-.7 12 1.2M6.8 12c3.2-1 7.3-.6 10.3 1.1m-9.6 2c2.6-.7 5.7-.4 8.2.9" fill="none" stroke="#1DB954" strokeLinecap="round" strokeWidth="1.5"/>
              </svg>
              Playlist
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
