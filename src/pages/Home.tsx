import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { costaDaVelaImage, destinations } from '../data/destinations'
import DestinationCard from '../components/DestinationCard'
import PostcardCarousel from '../components/PostcardCarousel'
import { usePostcards } from '../hooks/usePostcards'
import type { TripMemory } from '../types/destination'

const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

export default function Home({ memories }: { memories: Record<string, TripMemory> }) {
  const completed = destinations.filter(d => memories[d.id]?.status === 'completada').length
  const next = destinations.find(d => memories[d.id]?.status !== 'completada') || destinations[0]
  const { postcards, error: postcardError } = usePostcards(memories)

  return (
    <div className="page home-page">
      <section className="hero">
        <img src={costaDaVelaImage} alt="Costa da Vela" />
        <div className="hero-content">
          <p className="hero-kicker">42° 15′ N · 8° 48′ O</p>
          <h1>Por el camino</h1>
          <p className="hero-subtitle">Galicia y Portugal en 12 escapadas.</p>
        </div>
        <Link to="/map" className="hero-index">Mapa de los viajes <ArrowRight size={15}/></Link>
      </section>

      <section className="editorial-intro">
        <p className="folio">Nº 01 / Nuestra ruta</p>
        <p>Descubrimos un destino distinto cada mes, de enero a diciembre. <em>{completed === 0 ? 'Aún no completamos ninguna escapada.' : `Ya completamos ${completed} de 12 escapadas.`}</em></p>
      </section>

      <section className="section next-section">
        <div className="section-heading"><p className="eyebrow">Nuestra siguiente parada</p><span className="rule-caption">Cuaderno de ruta</span></div>
        <Link className="next-card" to={`/destination/${next.id}`}>
          <img src={next.image} alt={next.name}/>
          <div className="next-card-content">
            <p className="eyebrow">{String(next.month).padStart(2,'0')} / {monthNames[next.month-1]} · {next.country}</p>
            {memories[next.id]?.status === 'planificada' && <span className="next-card-status">Escapada planificada</span>}
            <h2>{next.name}</h2>
            <p>{next.description}</p>
            <div className="next-meta"><span>{next.distanceFromVigo} desde Vigo</span><span>{next.estimatedDrivingTime} en coche</span></div>
            <span className="text-link">Ver detalles <ArrowRight size={16}/></span>
          </div>
        </Link>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><p className="eyebrow">El año por delante</p><h2>Calendario de destinos</h2></div>
          <Link to="/calendar" className="text-link">Ver los 12 <ArrowRight size={16}/></Link>
        </div>
        <div className="destination-grid">
          {destinations.filter(destination => destination.id !== next.id).slice(0, 6).map(destination => <DestinationCard key={destination.id} destination={destination} memory={memories[destination.id]}/>)}
        </div>
      </section>
      <section className="section diary-preview">
        <div className="section-heading"><p className="eyebrow">Resumen de la ruta</p><span className="rule-caption">{completed === 0 ? 'Aún no guardamos recuerdos' : `Ya completamos ${completed} ${completed === 1 ? 'escapada' : 'escapadas'}`}</span></div>
        {postcardError && <p role="alert">{postcardError}</p>}
        <PostcardCarousel postcards={postcards}/>
      </section>
    </div>
  )
}
