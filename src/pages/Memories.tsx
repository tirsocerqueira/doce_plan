import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { destinations } from '../data/destinations'
import type { TripMemory } from '../types/destination'
import { getPhoto } from '../services/indexedDB'
import MemoryDetails from '../components/MemoryDetails'

export default function Memories({ memories }: { memories: Record<string, TripMemory> }) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [urls, setUrls] = useState<Record<string,string>>({})
  const [photoError, setPhotoError] = useState(false)
  const [connectorLayout, setConnectorLayout] = useState<{ width: number; height: number; paths: string[] }>({ width: 0, height: 0, paths: [] })
  const monthNames = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']
  const orderedDestinations = [...destinations].sort((a, b) => a.month - b.month)

  useLayoutEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const updateConnectors = () => {
      const bounds = timeline.getBoundingClientRect()
      const items = Array.from(timeline.querySelectorAll<HTMLElement>('.memory-timeline-item'))
      const cards = items.map(item => item.querySelector<HTMLElement>('.memory-card, .memory-placeholder'))
      const paths: string[] = []

      for (let index = 0; index < cards.length - 1; index++) {
        const current = cards[index]
        const next = cards[index + 1]
        if (!current || !next) continue
        const currentBounds = current.getBoundingClientRect()
        const nextBounds = next.getBoundingClientRect()
        const startX = currentBounds.left - bounds.left
        const endX = nextBounds.right - bounds.left
        const startY = currentBounds.top + currentBounds.height / 2 - bounds.top
        const endY = nextBounds.top + nextBounds.height / 2 - bounds.top
        const gapHeight = nextBounds.top - currentBounds.bottom
        const viewportGutter = Math.min(bounds.left + startX, window.innerWidth - bounds.left - endX)
        const outwardX = Math.min(Math.abs(endX - startX) * 0.3, 48, viewportGutter)
        const control1X = startX - outwardX
        const control2X = endX + outwardX
        const currentBottom = currentBounds.bottom - bounds.top
        const nextTop = nextBounds.top - bounds.top
        const curveDepth = gapHeight * 2.5

        paths.push(`M ${startX} ${startY} Q ${control1X} ${startY}, ${control1X} ${currentBottom} C ${control1X} ${currentBottom + curveDepth}, ${control2X} ${nextTop - curveDepth}, ${control2X} ${nextTop} Q ${control2X} ${endY}, ${endX} ${endY}`)
      }

      setConnectorLayout(previous => {
        if (previous.width === bounds.width && previous.height === bounds.height && previous.paths.length === paths.length && previous.paths.every((path, index) => path === paths[index])) return previous
        return { width: bounds.width, height: bounds.height, paths }
      })
    }

    updateConnectors()
    const observer = new ResizeObserver(updateConnectors)
    observer.observe(timeline)
    timeline.querySelectorAll('.memory-timeline-item').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [memories])

  useEffect(() => {
    let active = true
    const next: Record<string,string> = {}
    const load = async () => {
      setUrls({})
      setPhotoError(false)
      try {
        const completed = destinations.filter(d => memories[d.id]?.status === 'completada')
        let missingPhoto = false
        for (const d of completed) for (const id of memories[d.id]?.photoIds || []) {
          const blob = await getPhoto(id)
          if (!active) return
          if (blob) next[id] = URL.createObjectURL(blob)
          else missingPhoto = true
        }
        if (active) {
          setUrls(next)
          setPhotoError(missingPhoto)
        }
      } catch (error) {
        console.error('No se pudieron cargar las fotografías', error)
        if (active) setPhotoError(true)
      }
    }
    load()
    return () => { active=false; Object.values(next).forEach(URL.revokeObjectURL) }
  }, [memories])

  return (
    <div className="page">
      <header className="page-header"><h1>La Ruta</h1><p>Aquí reunimos las escapadas de este año, mes a mes.</p></header>
      {photoError && <p role="alert">No conseguimos cargar algunas fotografías; tendremos que revisar los recuerdos afectados.</p>}
      <div className="memory-timeline" ref={timelineRef}>
        {connectorLayout.paths.length > 0 && <svg className="memory-timeline-connectors" viewBox={`0 0 ${connectorLayout.width} ${connectorLayout.height}`} preserveAspectRatio="none" aria-hidden="true">
          {connectorLayout.paths.map((path, index) => <path key={index} d={path} vectorEffect="non-scaling-stroke" />)}
        </svg>}
        {orderedDestinations.map(d => {
        const memory=memories[d.id]
        const isCompleted = memory?.status === 'completada'
        const isPlanned = memory?.status === 'planificada'
        return <article className={`memory-timeline-item${isCompleted ? ' completed' : ''}${isPlanned ? ' planned' : ''}`} key={d.id}>
          <div className="memory-timeline-marker"><span>{String(d.month).padStart(2, '0')}</span></div>
          {isCompleted ? <Link className="memory-card" to={`/destination/${d.id}#recuerdo`}>
            <span className="memory-trip-stamp" aria-label={`Escapada completada: ${d.name}`}>
              <small>DOCE · {String(d.month).padStart(2, '0')}</small>
              <strong>{monthNames[d.month - 1]}</strong>
              <b>Escapada completada</b>
            </span>
            <div className="memory-cover">{memory.photoIds?.[0] && urls[memory.photoIds[0]] ? <img src={urls[memory.photoIds[0]]} alt={d.name}/> : <img src={d.image} alt={d.name}/>}</div>
            <div className="memory-body"><p className="eyebrow">{monthNames[d.month - 1]} · {memory.visitDate || d.name}</p><h2>{d.name}</h2><MemoryDetails visitDate={memory.visitDate}/><div className="memory-rating">{[1,2,3,4,5].map(n=><Star key={n} size={14} fill={(memory.rating||0)>=n?'currentColor':'none'}/>)}</div><p>{memory.notes || 'Aún no añadimos notas.'}</p>
            <div className="memory-photos">{memory.photoIds?.map(id=><div key={id} className="memory-thumb">{urls[id] && <img src={urls[id]} alt=""/>}</div>)}</div>
            <span className="memory-open">Ver recuerdo →</span></div>
          </Link> : <Link className="memory-placeholder" to={`/destination/${d.id}#recuerdo`}>
            <div className="memory-placeholder-image"><img src={d.image} alt="" loading="lazy"/><span>{monthNames[d.month - 1]}</span></div>
            <span className={`memory-placeholder-status${isPlanned ? ' planned' : ''}`}>{isPlanned ? 'Escapada planificada' : 'Recuerdo por completar'}</span>
            <div className="memory-placeholder-body"><p className="eyebrow">{monthNames[d.month - 1]}</p><h2>{d.name}</h2><MemoryDetails visitDate={memory?.visitDate}/><span className="memory-open">Ver recuerdo →</span></div>
          </Link>}
        </article>
      })}</div>
    </div>
  )
}
