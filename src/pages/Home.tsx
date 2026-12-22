import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { costaDaVelaImage, destinations } from '../data/destinations'
import DestinationCard from '../components/DestinationCard'
import type { TripMemory } from '../types/destination'

const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

export default function Home({ memories }: { memories: Record<string, TripMemory> }) {
  const completed = destinations.filter(d => memories[d.id]?.status === 'completada').length
  const next = destinations.find(d => memories[d.id]?.status !== 'completada') || destinations[0]

  return (
    <div className="page home-page">
      <section className="hero">
        <img src={costaDaVelaImage} alt="Costa da Vela" />
        <div className="hero-content">
          <p className="hero-kicker">42° 15′ N · 8° 48′ O</p>
          <h1>Por el camino</h1>
          <p className="hero-subtitle">12 escapadas entre Galicia y el norte de Portugal.</p>
        </div>
        <Link to="/map" className="hero-index">Mapa de los viajes <ArrowRight size={15}/></Link>
      </section>

      <section className="editorial-intro">
        <p className="folio">Nº 01 / Una ruta propia</p>
        <p>Doce escapadas para descubrir lugares nuevos, compartir momentos y guardar recuerdos que nos acompañen mucho después de volver a casa. <em>{completed} de 12 escapadas ya forman parte de nuestra historia.</em></p>
      </section>

      <section className="section next-section">
        <div className="section-heading"><p className="eyebrow">Siguiente parada</p><span className="rule-caption">Cuaderno de ruta</span></div>
        <Link className="next-card" to={`/destination/${next.id}`}>
          <img src={next.image} alt={next.name}/>
          <div className="next-card-content">
            <p className="eyebrow">{String(next.month).padStart(2,'0')} / {monthNames[next.month-1]} · {next.country}</p>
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
          {destinations.slice(0, 6).map(destination => <DestinationCard key={destination.id} destination={destination} memory={memories[destination.id]}/>)}
        </div>
      </section>
      <section className="section diary-preview">
        <div className="section-heading"><p className="eyebrow">Resumen del diario</p><span className="rule-caption">{completed === 0 ? 'Aún por escribir' : `${completed} capítulos escritos`}</span></div>
        <Link to="/memories" className="diary-link">
          <span>Notas, fotografías y pequeñas historias de viaje.</span>
          <span>Consultar el diario <ArrowRight size={15}/></span>
        </Link>
      </section>
    </div>
  )
}
