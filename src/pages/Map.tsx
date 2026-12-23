import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { destinations } from '../data/destinations'
import type { TripMemory } from '../types/destination'

const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const statusNames: Record<string, string> = {
  pendiente: 'Pendiente',
  planificada: 'Planificada',
  completada: 'Completada',
}

export default function MapPage({ memories }: { memories: Record<string, TripMemory> }) {
  const ref = useRef<HTMLDivElement>(null)
  const [country, setCountry] = useState('Todos')
  const [status, setStatus] = useState('Todos')

  useEffect(() => {
    if (!ref.current) return
    const map = L.map(ref.current, { scrollWheelZoom: false, zoomControl: false, zoomSnap: 0.25 })
    L.control.zoom({ position: 'topright' }).addTo(map)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map)
    const markersLayer = L.layerGroup().addTo(map)
    const visibleDestinations = destinations
      .filter(d => country === 'Todos' || d.country === country)
      .filter(d => status === 'Todos' || (memories[d.id]?.status || 'pendiente') === status.toLowerCase())
    const renderMarkers = () => {
      markersLayer.clearLayers()
      const groups: { destinations: typeof visibleDestinations; point: L.Point }[] = []
      visibleDestinations.forEach(destination => {
        const point = map.latLngToLayerPoint(destination.coordinates)
        const group = groups.find(candidate => candidate.point.distanceTo(point) < 44)
        if (group) group.destinations.push(destination)
        else groups.push({ destinations: [destination], point })
      })

      groups.forEach(group => {
        if (group.destinations.length > 1) {
          const bounds = L.latLngBounds(group.destinations.map(destination => destination.coordinates))
          const icon = L.divIcon({
            className: 'cluster-marker',
            html: `<span>${group.destinations.length}</span>`,
            iconSize: [42, 42],
            iconAnchor: [21, 21],
          })
          L.marker(bounds.getCenter(), {
            icon,
            title: `${group.destinations.length} escapadas cercanas. Acercar el mapa.`,
          }).addTo(markersLayer).on('click', () => {
            map.fitBounds(bounds, { padding: [36, 36], maxZoom: Math.min(16, map.getZoom() + 3) })
          })
          return
        }

        const destination = group.destinations[0]
        const destinationStatus = memories[destination.id]?.status || 'pendiente'
        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<span class="status-${destinationStatus}">${destination.month}</span>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        })
        const month = monthNames[destination.month - 1]
        const statusName = statusNames[destinationStatus] || statusNames.pendiente
        const marker = L.marker(destination.coordinates, {
          icon,
          title: `${destination.name} · ${month} · ${statusName}`,
        }).addTo(markersLayer)
        marker.bindPopup(
          `<div class="map-popup"><img src="${destination.image}" alt=""><strong>${destination.name}</strong><small>${month} · ${statusName}</small><p>${destination.distanceFromVigo} · ${destination.estimatedDrivingTime} en coche</p><a href="#/destination/${destination.id}">Ver detalles <span aria-hidden="true">→</span></a></div>`,
        )
      })
    }
    map.on('zoomend', renderMarkers)
    const bounds = visibleDestinations.length > 0
      ? L.latLngBounds(visibleDestinations.map(d => d.coordinates))
      : undefined
    const resize = () => map.invalidateSize()
    const frame = requestAnimationFrame(() => {
      map.invalidateSize()
      if (bounds) map.fitBounds(bounds, { padding: [20, 20], maxZoom: 9 })
      else map.setView([42.2, -8.1], 7)
      renderMarkers()
    })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      map.off('zoomend', renderMarkers)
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
        <div className="map-legend-group"><span className="map-legend-title">Estado</span><span><i className="status-dot status-pendiente" /> Pendiente</span><span><i className="status-dot status-planificada" /> Planificada</span><span><i className="status-dot status-completada" /> Completada</span></div>
        <small>El número indica el mes de la escapada</small>
      </div>
    </div>
  )
}
