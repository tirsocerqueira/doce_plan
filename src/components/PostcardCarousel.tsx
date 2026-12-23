import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { monthNames, type Postcard } from '../hooks/usePostcards'

export default function PostcardCarousel({ postcards }: { postcards: Postcard[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [scrollState, setScrollState] = useState({ previous: false, next: false })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const updateScrollState = () => {
      setScrollState({
        previous: track.scrollLeft > 1,
        next: track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
      })
    }

    updateScrollState()
    track.addEventListener('scroll', updateScrollState, { passive: true })
    const observer = new ResizeObserver(updateScrollState)
    observer.observe(track)
    return () => {
      track.removeEventListener('scroll', updateScrollState)
      observer.disconnect()
    }
  }, [postcards.length])

  const move = (direction: -1 | 1) => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <div className="postcard-carousel">
      {postcards.length > 0 ? (
        <>
          <div className="postcard-carousel-toolbar">
            <p className="eyebrow">{String(postcards.length).padStart(2, '0')} {postcards.length === 1 ? 'postal' : 'postales'}</p>
            <div className="postcard-carousel-controls">
              <button type="button" onClick={() => move(-1)} disabled={!scrollState.previous} aria-label="Postales anteriores"><ChevronLeft size={17}/></button>
              <button type="button" onClick={() => move(1)} disabled={!scrollState.next} aria-label="Postales siguientes"><ChevronRight size={17}/></button>
            </div>
          </div>
          <div className="postcard-carousel-track" ref={trackRef} onScroll={() => {
            const track = trackRef.current
            if (track) setScrollState({ previous: track.scrollLeft > 1, next: track.scrollLeft + track.clientWidth < track.scrollWidth - 1 })
          }}>
            {postcards.map(postcard => (
              <Link className="postcard-slide" key={`${postcard.destinationId}-${postcard.id}`} to={`/destination/${postcard.destinationId}#recuerdo`}>
                <div className="postcard-slide-image">
                  <img src={postcard.url} alt={`Postal de ${postcard.destinationName}`} loading="lazy"/>
                  <span>{monthNames[postcard.month - 1]}</span>
                </div>
                <div className="postcard-slide-caption">
                  <p className="eyebrow">{postcard.visitDate || 'Escapada'}</p>
                  <h3>{postcard.destinationName}</h3>
                </div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <div className="postcard-carousel-empty">
          <p>Las fotos de nuestras escapadas aparecerán aquí.</p>
          <Link to="/memories">Ver la Ruta →</Link>
        </div>
      )}
    </div>
  )
}
