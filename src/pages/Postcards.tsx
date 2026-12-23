import { Link } from 'react-router-dom'
import type { TripMemory } from '../types/destination'
import { monthNames, usePostcards } from '../hooks/usePostcards'

export default function Postcards({ memories }: { memories: Record<string, TripMemory> }) {
  const { postcards, error } = usePostcards(memories)

  return (
    <div className="page postcards-page">
      <header className="page-header">
        <h1>Postales</h1>
        <p>Las fotos que hacemos en cada escapada, reunidas en una galería.</p>
      </header>
      {error && <p role="alert">{error}</p>}
      {postcards.length > 0 ? (
        <div className="postcards-grid">
          {postcards.map(postcard => (
            <Link className="postcard" key={`${postcard.destinationId}-${postcard.id}`} to={`/destination/${postcard.destinationId}#recuerdo`}>
              <div className="postcard-image">
                <img src={postcard.url} alt={`Postal de ${postcard.destinationName}`} loading="lazy" />
                <span>{monthNames[postcard.month - 1]}</span>
              </div>
              <div className="postcard-caption">
                <p className="eyebrow">{postcard.visitDate || 'Escapada'}</p>
                <h2>{postcard.destinationName}</h2>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state postcards-empty">
          <p className="eyebrow">Nuestra colección</p>
          <h2>Aún no hay postales</h2>
          <p>Cuando añadamos fotos a los recuerdos de nuestras escapadas, aparecerán aquí.</p>
          <Link className="text-link" to="/memories">Ir a la Ruta →</Link>
        </div>
      )}
    </div>
  )
}
