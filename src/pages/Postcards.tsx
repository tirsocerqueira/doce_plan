import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { destinations } from '../data/destinations'
import { getPhoto } from '../services/indexedDB'
import type { TripMemory } from '../types/destination'

interface Postcard {
  id: string
  destinationId: string
  destinationName: string
  month: number
  visitDate: string
  url: string
}

const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

export default function Postcards({ memories }: { memories: Record<string, TripMemory> }) {
  const [postcards, setPostcards] = useState<Postcard[]>([])
  const [photoError, setPhotoError] = useState('')

  useEffect(() => {
    let active = true
    const objectUrls: string[] = []

    const loadPostcards = async () => {
      setPostcards([])
      setPhotoError('')
      const loaded: Postcard[] = []
      let missingPhoto = false

      try {
        const orderedDestinations = [...destinations].sort((a, b) => a.month - b.month)
        for (const destination of orderedDestinations) {
          const memory = memories[destination.id]
          for (const id of memory?.photoIds || []) {
            const blob = await getPhoto(id)
            if (!active) return
            if (!blob) {
              missingPhoto = true
              continue
            }
            const url = URL.createObjectURL(blob)
            objectUrls.push(url)
            loaded.push({
              id,
              destinationId: destination.id,
              destinationName: destination.name,
              month: destination.month,
              visitDate: memory.visitDate,
              url,
            })
          }
        }

        if (active) {
          setPostcards(loaded)
          if (missingPhoto) setPhotoError('No se encontraron algunas fotografías guardadas.')
        }
      } catch (error) {
        console.error('No se pudieron cargar las postales', error)
        if (active) setPhotoError('No se pudieron cargar las fotografías. Vuelve a intentarlo más tarde.')
      }
    }

    void loadPostcards()
    return () => {
      active = false
      objectUrls.forEach(URL.revokeObjectURL)
    }
  }, [memories])

  return (
    <div className="page postcards-page">
      <header className="page-header">
        <h1>Postales</h1>
        <p>Las fotos que hacemos en cada escapada, reunidas en una galería.</p>
      </header>
      {photoError && <p role="alert">{photoError}</p>}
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
