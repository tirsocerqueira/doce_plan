import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { destinations } from '../data/destinations'
import type { TripMemory } from '../types/destination'

const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

export default function MapPage({ memories }: { memories: Record<string, TripMemory> }) {
  const ref = useRef<HTMLDivElement>(null)
  const [country, setCountry] = useState('Todos')
  const [status, setStatus] = useState('Todos')

  useEffect(() => {
    if (!ref.current) return
    const map = L.map(ref.current, { scrollWheelZoom: false, zoomControl: false, zoomSnap: 0.25 })
    L.control.zoom({ position: 'topright' }).addTo(map)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map)
    const visibleDestinations = destinations
      .filter(d => country === 'Todos' || d.country === country)
      .filter(d => status === 'Todos' || (memories[d.id]?.status || 'pendiente') === status.toLowerCase())
    visibleDestinations.forEach(d => {
      const color = d.country === 'Galicia' ? '#777B62' : '#B88E69'
      const marker = L.divIcon({ className: 'custom-marker', html: `<span style="background:${color}">${d.month}</span>` })
      const month = monthNames[d.month - 1]
      const coordinates = d.coordinates.map(value => value.toFixed(4)).join(', ')
      L.marker(d.coordinates, { icon: marker }).addTo(map).bindPopup(`<div class="map-popup"><img src="${d.image}" alt=""><strong>${d.name}</strong><small>${month} · ${coordinates}</small><a href="#/destination/${d.id}">Ver escapada</a></div>`)
    })
    const bounds = visibleDestinations.length > 0
      ? L.latLngBounds(visibleDestinations.map(d => d.coordinates))
      : undefined
    const resize = () => map.invalidateSize()
    const frame = requestAnimationFrame(() => {
      map.invalidateSize()
      if (bounds) map.fitBounds(bounds, { padding: [20, 20], maxZoom: 9 })
      else map.setView([42.2, -8.1], 7)
    })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      map.remove()
    }
  }, [country, status, memories])

  return (
    <div className="page map-page">
      <header className="page-header"><p className="eyebrow">12 destinos</p><h1>Mapa de escapadas</h1></header>
      <div className="map-toolbar">
        <select value={country} onChange={e => setCountry(e.target.value)} aria-label="Filtrar por país"><option>Todos</option><option>Galicia</option><option>Portugal</option></select>
        <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filtrar por estado"><option>Todos</option><option>Pendiente</option><option>Planificada</option><option>Completada</option></select>
      </div>
      <div ref={ref} className="leaflet-map" />
      <div className="map-legend" aria-label="Leyenda del mapa">
        <span><i className="galicia-dot" /> Galicia</span>
        <span><i className="portugal-dot" /> Portugal</span>
        <small>El número indica el mes de la escapada</small>
      </div>
    </div>
  )
}
